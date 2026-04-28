#!/usr/bin/env node
// enrich-frontmatter.js
// 为缺 title / 描述过短 / 缺 keywords / 缺 tags 的文档自动补足 frontmatter。
// 规则：
// - title 若缺：取首个 H1（# xxx）；若无 H1 则取 sidebar_label / 文件名。
// - description 若 < 60 字 或 不含「宝塔面板」/「BT Panel」品牌锚点：
//     重写为「在宝塔面板（BT Panel）<topicHint>中{H1Topic}的操作指南。<原 desc>本文提供操作步骤、参数说明与常见问题，帮助用户在面板中高效完成相关运维任务。」
//     压缩去重并截断 80–140 字。
// - keywords 若缺或 < 3：补 [宝塔面板, BT Panel, <目录映射词>, <H1 关键词>]
// - tags 若缺：补 [<目录映射词>, <H1 关键词>]
// 输入：传入文件路径 list（绝对或相对均可）。
// 安全：保留 sidebar_position / sidebar_label / slug 等其他字段。

const fs = require('fs');
const path = require('path');

const DIR_TAG = {
  'user-guide/site': '网站管理',
  'user-guide/config': '面板配置',
  'user-guide/security': '安全防护',
  'user-guide/docker': 'Docker',
  'user-guide/database': '数据库',
  'user-guide/ftp': 'FTP',
  'user-guide/ssl': 'SSL证书',
  'user-guide/soft': '软件商店',
  'user-guide/domain': '域名',
  'user-guide/xterm': '终端',
  'user-guide/home': '首页',
  'user-guide/crontab': '计划任务',
  'user-guide/geo': '地理位置',
  'user-guide': '面板使用',
  'faq': '常见问题',
  'api': 'API',
  'practical-tutorials': '实战教程',
};
const DIR_HINT = {
  'user-guide/site': '网站管理',
  'user-guide/config': '面板配置',
  'user-guide/security': '安全防护',
  'user-guide/docker': 'Docker 容器管理',
  'user-guide/database': '数据库管理',
  'user-guide/ftp': 'FTP 管理',
  'user-guide/ssl': 'SSL 证书管理',
  'user-guide/soft': '软件商店',
  'user-guide/domain': '域名管理',
  'user-guide/xterm': 'SSH 终端',
  'user-guide/home': '面板首页',
  'user-guide/crontab': '计划任务',
  'user-guide/geo': '服务器地理位置',
  'user-guide': '面板使用',
  'faq': '常见问题排查',
  'api': 'API 接口',
  'practical-tutorials': '实战教程',
};

function dirKey(file) {
  // strip docs/ or versioned_docs/version-xxx/ (with or without leading path)
  let p = file.replace(/^(?:.*?\/)?(?:docs|versioned_docs\/version-[^/]+)\//, '');
  // try longer key first
  const segs = p.split('/');
  for (let i = Math.min(2, segs.length - 1); i >= 1; i--) {
    const key = segs.slice(0, i).join('/');
    if (DIR_TAG[key]) return key;
  }
  return segs[0];
}

function parseFrontmatter(content) {
  const m = content.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { fm: null, body: content, raw: '' };
  const lines = m[1].split('\n');
  const obj = {};
  const order = [];
  for (const line of lines) {
    const mm = line.match(/^([A-Za-z0-9_]+)\s*:\s*(.*)$/);
    if (mm) {
      obj[mm[1]] = mm[2];
      order.push(mm[1]);
    }
  }
  return { fm: obj, order, body: content.slice(m[0].length), raw: m[0] };
}

function findH1(body) {
  // skip blank lines, grab first '# xxx' line
  for (const line of body.split('\n')) {
    const m = line.match(/^#\s+(.+?)\s*$/);
    if (m) return m[1].trim();
  }
  return null;
}

function unquote(s) {
  if (!s) return s;
  s = s.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

function chineseLen(s) {
  // count Chinese chars + ascii words approx — but just count Chinese chars + words
  let n = 0;
  for (const ch of s) {
    if (/[\u4e00-\u9fa5]/.test(ch)) n++;
    else if (/[a-zA-Z0-9]/.test(ch)) n += 0.5;
  }
  return Math.round(n);
}

function buildDescription(origDesc, h1, dirHint) {
  origDesc = (origDesc || '').replace(/\s+/g, ' ').trim();
  const hasBrand = /宝塔面板|BT Panel/.test(origDesc);
  if (origDesc && hasBrand && chineseLen(origDesc) >= 30) return origDesc;
  const topic = h1 || dirHint;
  const base = `宝塔面板（BT Panel）${dirHint}模块「${topic}」操作指南`;
  let extra = origDesc ? `${origDesc}` : '';
  if (extra && /^[，。、]/.test(extra)) extra = extra.slice(1);
  if (extra && !/[。.！？]$/.test(extra)) extra += '。';
  let desc = `${base}。${extra}本文介绍操作步骤、参数说明与注意事项，帮助用户在面板中高效完成相关运维任务。`;
  desc = desc.replace(/。+/g, '。').replace(/\s+/g, ' ');
  // truncate if too long (over 140 zh chars)
  if (chineseLen(desc) > 140) {
    // crude truncate by chars
    let out = '';
    for (const ch of desc) {
      out += ch;
      if (chineseLen(out) >= 130) break;
    }
    desc = out.replace(/[，、；]?$/, '。');
  }
  return desc;
}

function topicKeywords(h1) {
  if (!h1) return [];
  // grab Chinese phrases or English words longer than 1
  const words = [];
  const en = h1.match(/[A-Za-z][A-Za-z0-9.+/_-]+/g) || [];
  for (const w of en) if (w.length >= 2) words.push(w);
  // chinese: split by punctuation
  const cn = h1.replace(/[A-Za-z0-9.+/_-]+/g, ' ').split(/[\s,，、。\-—_/()（）「」【】《》：:!?！？]+/).filter(Boolean);
  for (const c of cn) if (c.length >= 2 && c.length <= 8) words.push(c);
  return [...new Set(words)].slice(0, 4);
}

function parseListField(v) {
  if (!v) return null;
  v = v.trim();
  if (v.startsWith('[') && v.endsWith(']')) {
    return v.slice(1, -1).split(',').map(s => unquote(s.trim())).filter(Boolean);
  }
  return null;
}

function formatList(arr) {
  return '[' + arr.map(s => /[,\[\]"':\s#]/.test(s) ? JSON.stringify(s) : s).join(', ') + ']';
}

function rebuildFrontmatter(file, content) {
  const { fm, body } = parseFrontmatter(content);
  if (!fm) return null;
  const h1 = findH1(body);
  const dKey = dirKey(file);
  const dirTag = DIR_TAG[dKey] || '面板使用';
  const dirHint = DIR_HINT[dKey] || '面板使用';

  // title
  if (!fm.title || !unquote(fm.title)) {
    fm.title = h1 ? JSON.stringify(h1) : JSON.stringify(dirHint);
  }
  // description
  const origDesc = unquote(fm.description || '');
  const newDesc = buildDescription(origDesc, h1, dirHint);
  fm.description = newDesc;

  // keywords
  const kwArr = parseListField(fm.keywords) || [];
  const kwSet = new Set(kwArr);
  ['宝塔面板', 'BT Panel', dirTag, ...topicKeywords(h1)].forEach(k => k && kwSet.add(k));
  fm.keywords = formatList([...kwSet].slice(0, 10));

  // tags
  const tagArr = parseListField(fm.tags) || [];
  const tagSet = new Set(tagArr);
  [dirTag, ...topicKeywords(h1)].forEach(t => t && tagSet.add(t));
  fm.tags = formatList([...tagSet].slice(0, 6));

  // serialize keeping order, then append new fields
  const order = ['sidebar_position', 'sidebar_label', 'title', 'description', 'keywords', 'tags', 'slug'];
  const known = new Set(order);
  const lines = [];
  for (const k of order) if (fm[k] !== undefined) lines.push(`${k}: ${fm[k]}`);
  for (const k of Object.keys(fm)) if (!known.has(k)) lines.push(`${k}: ${fm[k]}`);
  return `---\n${lines.join('\n')}\n---\n${body.startsWith('\n') ? '' : ''}${body}`;
}

let ok = 0, skip = 0;
for (const f of process.argv.slice(2)) {
  try {
    const content = fs.readFileSync(f, 'utf8');
    const out = rebuildFrontmatter(f, content);
    if (!out) { console.error('skip (no fm):', f); skip++; continue; }
    fs.writeFileSync(f, out);
    ok++;
  } catch (e) {
    console.error('err:', f, e.message); skip++;
  }
}
console.error(`done. ok=${ok} skip=${skip}`);
