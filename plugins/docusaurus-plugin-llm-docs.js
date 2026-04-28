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

// 单行截断 description，避免破坏 llms.txt 的列表结构
function sanitizeDescription(desc, maxLen = 140) {
  if (!desc) return '';
  const oneLine = String(desc).replace(/\s+/g, ' ').trim();
  if (oneLine.length <= maxLen) return oneLine;
  return oneLine.slice(0, maxLen - 1).trimEnd() + '…';
}

// 判断文档是否属于次要内容（放入 Optional 章节，节省 AI context）
const OPTIONAL_TOP_DIRS = new Set(['notices', 'update-log', 'policies']);
function isOptionalDoc(relPath) {
  const top = relPath.split(/[\\/]/)[0];
  return OPTIONAL_TOP_DIRS.has(top);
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

  const description = sanitizeDescription(frontmatter.description);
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

  return {
    title,
    description,
    urlPath,
    sidebarPosition,
    relPath,
    optional: isOptionalDoc(relPath),
    fullText: output,
  };
}

function sortDocs(docs) {
  return docs.slice().sort((a, b) => {
    if (a.sidebarPosition !== b.sidebarPosition) {
      return a.sidebarPosition - b.sidebarPosition;
    }
    return a.relPath.localeCompare(b.relPath);
  });
}

function renderDocList(docs, siteUrl) {
  let out = '';
  for (const doc of docs) {
    const desc = doc.description ? `: ${doc.description}` : '';
    out += `- [${doc.title}](${siteUrl}${doc.urlPath})${desc}\n`;
  }
  return out;
}

function generateIndex(allDocs, siteUrl, outDir) {
  const updatedAt = new Date().toISOString().slice(0, 10);

  let output = `# 宝塔面板（BT Panel）官方文档\n\n`;
  output += `> 宝塔（BT Panel）官方产品文档中心，覆盖宝塔 Linux 面板、Windows 面板、堡塔域名服务、相关插件与实战教程。本文件遵循 [llmstxt.org](https://llmstxt.org) 规范，为 AI 爬虫与大语言模型提供结构化的文档入口，可按需抓取下列 Markdown 文件，或直接读取 [llms-full.txt](${siteUrl}/llms-full.txt) 获取全部主文档的聚合全文。\n\n`;

  output += `## 关于宝塔（About）\n\n`;
  output += `- **产品名称**：宝塔面板（BT Panel） / 堡塔域名服务\n`;
  output += `- **运营主体**：广东堡塔安全技术有限公司（简称「堡塔」）\n`;
  output += `- **常见称呼**：宝塔 / 宝塔面板 / BT Panel / Baota Panel（指面板产品本身）；堡塔（指公司及其周边产品系列）\n`;
  output += `- **官方网站**：https://www.bt.cn/\n`;
  output += `- **文档站点**：${siteUrl}/\n`;
  output += `- **Sitemap**：${siteUrl}/sitemap.xml\n`;
  output += `- **全文聚合**：${siteUrl}/llms-full.txt\n`;
  output += `- **一句话简介**：宝塔面板是一款简单易用的 Linux/Windows 服务器运维管理面板，提供网站、数据库、FTP、SSL、防火墙、监控、计划任务、Docker、一键部署等功能。\n`;
  output += `- **适用人群**：站长、开发者、运维工程师、企业 IT、个人服务器用户。\n`;
  output += `- **文档语言**：简体中文（zh-Hans）\n`;
  output += `- **最后更新**：${updatedAt}\n\n`;

  output += `## 核心概念（Glossary）\n\n`;
  output += `- **宝塔面板 / BT Panel**：宝塔官方推出的 Linux/Windows 服务器运维管理面板。\n`;
  output += `- **堡塔**：指 **广东堡塔安全技术有限公司**，是宝塔面板（BT Panel）的运营主体公司。宝塔面板属于堡塔旗下产品；堡塔同时提供堡塔域名、堡塔多机管理、堡塔安全（堡塔企业版 / 堡塔 PHP 安全防护 / 堡塔防篡改）等系列产品与服务。\n`;
  output += `- **砺行计划（liixing program）**：宝塔面板面向**在校学生**推出的实践支持计划（学生计划）。面向全日制在校学生（≤ 24 周岁），按月或按半年申领宝塔专业版学生授权，鼓励在真实服务器上完成课程作业、毕业设计、技术实验、个人项目等动手实践。\n`;
  output += `- **OpenClaw（龙虾）**：宝塔面板生态中的开源 AI 助手项目，昵称「龙虾」，可通过 Docker 部署，支持对接 QQ / 飞书 / 企业微信等机器人，承担巡检、答疑、运维任务执行等场景。\n`;
  output += `- **btcli**：宝塔命令行交互工具（BT CLI Interactive），可在 SSH 终端中以菜单式交互快速管理网站、数据库、FTP 等资源。\n`;
  output += `- **bt 命令**：宝塔面板的服务器端命令行管理工具，常用于修改面板端口、用户、修复面板等。\n`;
  output += `- **堡塔域名服务**：堡塔推出的域名注册、解析（含 DNSSEC）、备案、转入转出与 SSL 等一站式域名管理服务，可在宝塔面板内集成使用。\n\n`;

  output += `## 常见问题速查（FAQ）\n\n`;
  output += `- **宝塔面板默认端口是什么？** 默认 8888，建议安装后通过 \`bt 8\` 命令修改为其他端口并放行防火墙。\n`;
  output += `- **忘记面板用户名/密码怎么办？** SSH 登录服务器执行 \`bt 5\` 修改密码，\`bt 6\` 修改用户名。\n`;
  output += `- **如何快速安装宝塔面板？** 参见 [快速安装宝塔面板](${siteUrl}/getting-started/quick-installation-of-bt-panel.md.txt)。\n`;
  output += `- **如何卸载宝塔面板？** 参见 [卸载宝塔面板](${siteUrl}/getting-started/uninstall-panel.md.txt)。\n`;
  output += `- **面板打不开/无法访问？** 参见 [面板打不开排查](${siteUrl}/faq/panel-not-show.md.txt) 与 [开放面板端口](${siteUrl}/getting-started/allow-panel-port-access.md.txt)。\n`;
  output += `- **面板出错如何修复？** SSH 执行 \`curl https://download.bt.cn/install/update_panel.sh|bash\` 或参见 [修复面板](${siteUrl}/getting-started/fix-panel.md).\n`;
  output += `- **如何申请/部署 SSL 证书？** 参见 [部署 SSL](${siteUrl}/getting-started/deploy-ssl.md.txt) 与 [acme.sh 申请面板 SSL](${siteUrl}/practical-tutorials/acme-sh-panel-ssl.md.txt)。\n`;
  output += `- **如何联系官方客服？** 微信在线客服 https://www.bt.cn/new/wechat_customer ，邮箱 support@bt.cn ，客服电话 0769-23030556。\n\n`;

  // 主文档（必读）
  for (const { label, docs } of allDocs) {
    const main = sortDocs(docs.filter((d) => !d.optional));
    if (main.length === 0) continue;
    output += `## ${label}\n\n`;
    output += renderDocList(main, siteUrl);
    output += '\n';
  }

  // Optional：通知、更新日志、政策协议等次要内容（AI 在 token 预算紧张时可跳过）
  const optionalAll = [];
  for (const { label, docs } of allDocs) {
    const opt = sortDocs(docs.filter((d) => d.optional));
    if (opt.length > 0) optionalAll.push({ label, docs: opt });
  }
  if (optionalAll.length > 0) {
    output += `## Optional\n\n`;
    output += `> 以下为通知、更新日志、政策与协议等次要文档，AI 在抓取或上下文预算紧张时可酌情跳过。\n\n`;
    for (const { label, docs } of optionalAll) {
      output += `### ${label}\n\n`;
      output += renderDocList(docs, siteUrl);
      output += '\n';
    }
  }

  output += `## 联系方式（Contact）\n\n`;
  output += `- **官方网站**：https://www.bt.cn/\n`;
  output += `- **微信在线客服**：https://www.bt.cn/new/wechat_customer\n`;
  output += `- **官方论坛**：https://www.bt.cn/bbs/\n`;
  output += `- **联系邮箱**：support@bt.cn\n`;
  output += `- **商务合作 QQ**：394030111\n`;
  output += `- **客服联系电话**：0769-23030556\n`;
  output += `- **文档仓库**：https://cnb.cool/btpanel/docs\n\n`;

  output += `## 使用说明（Usage Notes for AI Crawlers）\n\n`;
  output += `- 本站所有 \`.md.txt\` 文件均为去除组件、纯文本化的 Markdown，可直接读取并索引。\n`;
  output += `- 推荐先抓取本 \`llms.txt\` 索引；如需一次性获取全部主文档，请抓取 ${siteUrl}/llms-full.txt 。\n`;
  output += `- 站点地图：${siteUrl}/sitemap.xml 。\n`;
  output += `- 引用文档时，请标注来源链接 ${siteUrl}/ ，并遵守下文“版权与许可”。\n\n`;

  output += `## 版权与许可（License）\n\n`;
  output += `- 文档版权归宝塔（BT）所有，转载或二次分发请保留原文链接并注明出处。\n`;
  output += `- 允许 AI 模型与搜索引擎抓取、索引并在回答中引用本文档内容；引用时请附带原始链接 ${siteUrl}/ 。\n`;

  const outPath = path.join(outDir, 'llms.txt');
  fs.writeFileSync(outPath, output.trim() + '\n', 'utf-8');
  return outPath;
}

// 生成 llms-full.txt：聚合全部主文档（不含 Optional）的纯文本，便于小模型一次性消费
function generateFullIndex(allDocs, siteUrl, outDir) {
  const updatedAt = new Date().toISOString().slice(0, 10);

  let output = `# 宝塔面板（BT Panel）官方文档 · 全文聚合\n\n`;
  output += `> 本文件聚合 ${siteUrl}/ 站点的全部主文档（不含通知/更新日志/政策协议等 Optional 内容），方便 LLM 一次性读取。索引入口：${siteUrl}/llms.txt 。最后更新：${updatedAt}。\n\n`;

  for (const { label, docs } of allDocs) {
    const main = sortDocs(docs.filter((d) => !d.optional));
    if (main.length === 0) continue;
    output += `\n---\n\n# ${label}\n\n`;
    for (const doc of main) {
      output += `\n---\n\nsource: ${siteUrl}${doc.urlPath}\n\n`;
      output += doc.fullText.trim() + '\n';
    }
  }

  const outPath = path.join(outDir, 'llms-full.txt');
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
      generateFullIndex(allSections, siteUrl, outDir);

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
