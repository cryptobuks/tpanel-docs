#!/usr/bin/env node
/**
 * 对 tags 与 keywords 完全重复(子集)的文件，按路径分类替换 tags 为更具语义的分类标签。
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TARGETS = ['docs', 'versioned_docs/version-10.0', 'versioned_docs/version-domain'];

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (e.isFile() && e.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function parseFm(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return null;
  return { raw: m[0], body: m[1], rest: src.slice(m[0].length) };
}

function getArrayField(body, name) {
  const re = new RegExp(`^${name}:\\s*\\[(.*)\\]\\s*$`, 'm');
  const m = body.match(re);
  if (!m) return null;
  // Split by comma, accounting for quoted strings
  const items = [];
  let cur = '';
  let inQuote = null;
  for (const ch of m[1]) {
    if (inQuote) {
      if (ch === inQuote) { inQuote = null; cur += ch; continue; }
      cur += ch; continue;
    }
    if (ch === '"' || ch === "'") { inQuote = ch; cur += ch; continue; }
    if (ch === ',') { items.push(cur.trim()); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim()) items.push(cur.trim());
  return items.map(s => s.replace(/^["']|["']$/g, ''));
}

function categoryTags(rel) {
  // rel is like docs/foo/bar.md or versioned_docs/version-10.0/foo/bar.md
  // Strip leading prefix
  const r = rel
    .replace(/^docs\//, '')
    .replace(/^versioned_docs\/version-10\.0\//, '')
    .replace(/^versioned_docs\/version-domain\//, '');
  const seg = r.split('/');
  // Mapping rules (specific first)
  if (seg[0] === 'faq') return ['常见问题 FAQ', '故障排查'];
  if (seg[0] === 'notices') return ['官方公告'];
  if (seg[0] === 'policies') return ['政策与协议'];
  if (seg[0] === 'practical-tutorials') return ['实战教程'];
  if (seg[0] === 'purchase-guides') return ['购买指南'];
  if (seg[0] === 'getting-started') return ['快速入门'];
  if (seg[0] === 'update-log') return ['更新日志'];
  if (seg[0] === 'user-guide') {
    if (seg[1] === 'config') {
      if (seg[2] === 'alarm') return ['告警通知'];
      if (seg[2] === 'backup') return ['备份还原'];
      if (seg[2] === 'safe') return ['面板安全'];
      if (seg[2] === 'common') return ['面板基础设置'];
      return ['面板设置'];
    }
    if (seg[1] === 'crontab') return ['计划任务'];
    if (seg[1] === 'database') {
      if (seg[2] === 'mysql') return ['MySQL 数据库'];
      if (seg[2] === 'mongodb') return ['MongoDB 数据库'];
      if (seg[2] === 'sqlite') return ['SQLite 数据库'];
      if (seg[2] === 'sqlserver') return ['SQL Server 数据库'];
      return ['数据库管理'];
    }
    if (seg[1] === 'docker') return ['Docker 容器'];
    if (seg[1] === 'domain') return ['域名管理'];
    if (seg[1] === 'ftp') return ['FTP 管理'];
    if (seg[1] === 'home') return ['面板首页'];
    if (seg[1] === 'security') {
      if (seg[2] === 'firewall') return ['系统防火墙'];
      if (seg[2] === 'safe-detect') return ['安全检测'];
      if (seg[2] === 'server-safe') return ['服务器安全'];
      if (seg[2] === 'ssh') return ['SSH 管理'];
      return ['服务器安全'];
    }
    if (seg[1] === 'site') {
      if (seg[2] === 'php') {
        if (seg[3] === 'site-config') return ['站点配置'];
        return ['PHP 站点'];
      }
      return ['网站管理'];
    }
    if (seg[1] === 'soft') return ['软件商店'];
    if (seg[1] === 'ssl') return ['SSL 证书'];
    if (seg[1] === 'xterm') return ['终端 / AI'];
    if (seg[1] === 'dns') {
      if (seg[2] === 'record-setup') return ['DNS 解析记录'];
      return ['DNS 管理'];
    }
    if (seg[1] === 'domain-security') return ['域名安全'];
  }
  if (seg[0] === 'api') return ['API 接口'];
  return ['面板使用'];
}

function isFullDup(tags, keywords) {
  if (!tags || !tags.length) return false;
  const kw = new Set((keywords || []).map(s => s.toLowerCase()));
  return tags.every(t => kw.has(t.toLowerCase()));
}

let fixed = 0;
const all = [];
for (const t of TARGETS) walk(path.join(ROOT, t), all);
for (const file of all) {
  const src = fs.readFileSync(file, 'utf8');
  const fm = parseFm(src);
  if (!fm) continue;
  const tags = getArrayField(fm.body, 'tags');
  const kw = getArrayField(fm.body, 'keywords');
  if (!isFullDup(tags, kw)) continue;
  const rel = path.relative(ROOT, file);
  const newTags = categoryTags(rel);
  // Replace tags line, preserve formatting
  const newBody = fm.body.replace(/^tags:\s*\[.*\]\s*$/m, `tags: [${newTags.join(', ')}]`);
  const newSrc = `---\n${newBody}\n---\n${fm.rest}`;
  fs.writeFileSync(file, newSrc);
  fixed++;
  console.log(`fixed ${rel} -> [${newTags.join(', ')}]`);
}
console.log(`\nTotal fixed: ${fixed}`);
