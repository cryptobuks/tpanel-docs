const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const fg = require('fast-glob');

const DOC_SOURCES = [
  { dir: 'docs', outDir: 'docs', label: 'Docs (latest)' },
  { dir: 'versioned_docs/version-10.0', outDir: 'docs/10.0', label: 'Docs (10.0)' },
  { dir: 'versioned_docs/version-domain', outDir: 'docs/domain', label: 'Docs (domain)' },
];

// ── 内容清洗 ──────────────────────────────────────────────

function cleanContent(raw) {
  const codeBlocks = [];
  let text = raw.replace(/^(`{3,})[^\n]*\n[\s\S]*?\n\1\s*$/gm, (match) => {
    const idx = codeBlocks.length;
    codeBlocks.push(match);
    return `__CODE_BLOCK_${idx}__`;
  });

  text = text.replace(/^import\s+.*$/gm, '');
  text = text.replace(/^export\s+.*$/gm, '');
  text = text.replace(/<[A-Z][A-Za-z]*\b[^>]*\/>/g, '');
  text = text.replace(/<\/?[A-Z][A-Za-z]*\b[^>]*>/g, '');
  text = text.replace(/^:::(\w+)\[([^\]]+)\]\s*$/gm, '> **$2**');
  text = text.replace(/^:::(\w+)\s*$/gm, '');
  text = text.replace(/\n{3,}/g, '\n\n');

  for (let i = 0; i < codeBlocks.length; i++) {
    text = text.replace(`__CODE_BLOCK_${i}__`, codeBlocks[i]);
  }

  return text.trim();
}

function formatFileName(relPath) {
  const name = path.basename(relPath, path.extname(relPath));
  return name
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function processFile(filePath, source, siteDir, outDir) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data: frontmatter, content } = matter(raw);

  const srcDir = path.join(siteDir, source.dir);
  const relPath = path.relative(srcDir, filePath);

  let title = frontmatter.title;
  if (!title) {
    const headingMatch = content.match(/^#\s+(.+)$/m);
    title = headingMatch ? headingMatch[1].trim() : formatFileName(relPath);
  }

  const description = frontmatter.description || '';
  const sidebarPosition = frontmatter.sidebar_position ?? Infinity;

  const cleaned = cleanContent(content);

  let output = `# ${title}\n\n`;
  if (description) {
    output += `> ${description}\n\n`;
  }
  output += cleaned + '\n';

  const outRelPath = relPath.replace(/\.mdx?$/, '.md.txt');
  const outPath = path.join(outDir, source.outDir, outRelPath);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, output, 'utf-8');

  const urlPath = `/${source.outDir}/${outRelPath}`.replace(/\/+/g, '/');

  return { title, description, urlPath, sidebarPosition, relPath };
}

function generateIndex(allDocs, siteUrl, outDir) {
  let output = `# ${siteUrl} 文档索引\n\n`;
  output += `> 面向 AI 的文档入口，请按需读取下列 Markdown 文件\n\n`;

  for (const { label, docs } of allDocs) {
    if (docs.length === 0) continue;
    output += `## ${label}\n\n`;

    docs.sort((a, b) => {
      if (a.sidebarPosition !== b.sidebarPosition) {
        return a.sidebarPosition - b.sidebarPosition;
      }
      return a.relPath.localeCompare(b.relPath);
    });

    for (const doc of docs) {
      const desc = doc.description ? `: ${doc.description}` : '';
      output += `- [${doc.title}](${siteUrl}${doc.urlPath})${desc}\n`;
    }
    output += '\n';
  }

  const outPath = path.join(outDir, 'llms.txt');
  fs.writeFileSync(outPath, output.trim() + '\n', 'utf-8');
  return outPath;
}

module.exports = function pluginLlmDocs() {
  return {
    name: 'docusaurus-plugin-llm-docs',

    async postBuild({ siteDir, outDir, siteConfig }) {
      const siteUrl = siteConfig.url;
      console.log('[llm-docs] 生成 AI 友好文档...');

      const allSections = [];
      let totalCount = 0;

      for (const source of DOC_SOURCES) {
        const srcDir = path.join(siteDir, source.dir);
        if (!fs.existsSync(srcDir)) {
          console.log(`[llm-docs] 目录不存在，跳过: ${source.dir}`);
          continue;
        }

        const files = await fg(['**/*.md', '**/*.mdx'], {
          cwd: srcDir,
          absolute: true,
          ignore: ['**/node_modules/**'],
        });

        console.log(`[llm-docs] ${source.dir}: ${files.length} 个文件`);

        const docs = [];
        for (const file of files) {
          try {
            const info = processFile(file, source, siteDir, outDir);
            docs.push(info);
          } catch (err) {
            console.error(`[llm-docs] 处理失败: ${file}\n  ${err.message}`);
          }
        }

        allSections.push({ label: source.label, docs });
        totalCount += docs.length;
      }

      generateIndex(allSections, siteUrl, outDir);
      console.log(`[llm-docs] 完成！共处理 ${totalCount} 篇文档`);
    },
  };
};
