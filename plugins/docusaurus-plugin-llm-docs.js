const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const fg = require('fast-glob');

const DOC_SOURCES = [
  { dir: 'docs', outDir: '', label: '宝塔面板文档（正式版）' },
  { dir: 'versioned_docs/version-10.0', outDir: '10.0', label: '宝塔面板文档（10.0 LTS）' },
  { dir: 'versioned_docs/version-domain', outDir: 'domain', label: '域名服务文档' },
];

// ── 内容清洗 ──────────────────────────────────────────────

function cleanContent(raw, siteUrl) {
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

  // 补全图片和链接中以 / 开头的相对路径为绝对 URL
  text = text.replace(/(!?\[[^\]]*\])\((\/[^)]+)\)/g, (match, label, urlPath) => {
    return `${label}(${siteUrl}${urlPath})`;
  });

  // 补全相对路径引用 static 目录的图片（如 ../../static/img/foo.png → siteUrl/img/foo.png）
  text = text.replace(/(!?\[[^\]]*\])\((?:\.\.\/)*static\/((?:img|file)\/[^)]+)\)/g, (match, label, assetPath) => {
    return `${label}(${siteUrl}/${assetPath})`;
  });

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

function processFile(filePath, source, siteDir, outDir, siteUrl) {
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

  const cleaned = cleanContent(content, siteUrl);

  let output = `# ${title}\n\n`;
  if (description) {
    output += `> ${description}\n\n`;
  }
  output += cleaned + '\n';

  const outRelPath = relPath.replace(/\.mdx?$/, '.md.txt');
  const outSubDir = source.outDir ? path.join(outDir, source.outDir) : outDir;
  const outPath = path.join(outSubDir, outRelPath);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, output, 'utf-8');

  const prefix = source.outDir ? `/${source.outDir}` : '';
  const urlPath = `${prefix}/${outRelPath}`.replace(/\/+/g, '/');

  return { title, description, urlPath, sidebarPosition, relPath };
}

function generateIndex(allDocs, siteUrl, outDir) {
  let output = `# 宝塔产品文档索引\n\n`;
  output += `> 面向 AI 的文档入口，涵盖宝塔面板、域名服务、版本文档及相关插件与扩展能力文档，请按需读取下列 Markdown 文件。\n\n`;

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
            const info = processFile(file, source, siteDir, outDir, siteUrl);
            docs.push(info);
          } catch (err) {
            console.error(`[llm-docs] 处理失败: ${file}\n  ${err.message}`);
          }
        }

        allSections.push({ label: source.label, docs });
        totalCount += docs.length;
      }

      generateIndex(allSections, siteUrl, outDir);

      // 生成按版本分组的扁平 md 文件（独立于 build 目录）
      const llmsDir = path.join(siteDir, 'llms-docs');
      const VERSION_DIRS = [
        { label: 'latest', sources: ['docs'] },
        { label: '10.0', sources: ['versioned_docs/version-10.0'] },
        { label: 'domain', sources: ['versioned_docs/version-domain'] },
      ];

      for (const ver of VERSION_DIRS) {
        const verDir = path.join(llmsDir, ver.label);
        fs.mkdirSync(verDir, { recursive: true });

        const matchingSources = DOC_SOURCES.filter((s) => ver.sources.includes(s.dir));
        for (const source of matchingSources) {
          const srcDir = path.join(siteDir, source.dir);
          if (!fs.existsSync(srcDir)) continue;

          const files = await fg(['**/*.md', '**/*.mdx'], {
            cwd: srcDir,
            absolute: true,
            ignore: ['**/node_modules/**'],
          });

          for (const file of files) {
            try {
              const raw = fs.readFileSync(file, 'utf-8');
              const { data: frontmatter, content } = matter(raw);
              const relPath = path.relative(srcDir, file);

              let title = frontmatter.title;
              if (!title) {
                const headingMatch = content.match(/^#\s+(.+)$/m);
                title = headingMatch ? headingMatch[1].trim() : formatFileName(relPath);
              }
              const description = frontmatter.description || '';
              const cleaned = cleanContent(content, siteUrl);

              let output = `# ${title}\n\n`;
              if (description) output += `> ${description}\n\n`;
              output += cleaned + '\n';

              // 扁平化文件名：getting-started/quick-installation.md → getting-started-quick-installation.md
              const flatName = relPath.replace(/\.mdx?$/, '.md').replace(/[\\/]/g, '-');
              fs.writeFileSync(path.join(verDir, flatName), output, 'utf-8');
            } catch (err) {
              console.error(`[llm-docs] 扁平 md 生成失败: ${file}\n  ${err.message}`);
            }
          }
        }

        const fileCount = fs.readdirSync(verDir).length;
        console.log(`[llm-docs] llms/${ver.label}/: ${fileCount} 个文件`);
      }

      console.log(`[llm-docs] 完成！共处理 ${totalCount} 篇文档`);
    },
  };
};
