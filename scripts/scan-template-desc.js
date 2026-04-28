#!/usr/bin/env node
// scripts/scan-template-desc.js
// 扫描所有文档，识别「模板化描述」与质量问题，输出报告。
const fs = require('fs');
const path = require('path');

function walk(d, r = []) {
  if (!fs.existsSync(d)) return r;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, r);
    else if (/\.mdx?$/.test(e.name)) r.push(p);
  }
  return r;
}

function fm(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return null;
  const obj = {};
  for (const line of m[1].split('\n')) {
    const mm = line.match(/^([A-Za-z0-9_]+)\s*:\s*(.*)$/);
    if (mm) obj[mm[1]] = mm[2];
  }
  return obj;
}

function unq(s) {
  if (!s) return '';
  s = s.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'")))
    return s.slice(1, -1);
  return s;
}

function zhLen(s) {
  let n = 0;
  for (const ch of s) {
    if (/[\u4e00-\u9fa5]/.test(ch)) n++;
    else if (/[A-Za-z0-9]/.test(ch)) n += 0.5;
  }
  return Math.round(n);
}

const TEMPLATE_PATTERNS = [
  /操作步骤、参数说明与注意事项/,
  /帮助用户在面板中高效完成相关运维任务/,
  /模块「.+」操作指南/,
  /本文介绍操作步骤、参数说明与常见问题/,
  /操作步骤、参数说明与常见问题/,
];

const all = [...walk('docs'), ...walk('versioned_docs')];
const issues = { template: [], short: [], long: [], dupKwTag: [], noFm: [] };

for (const f of all) {
  const t = fs.readFileSync(f, 'utf8');
  const o = fm(t);
  if (!o) { issues.noFm.push(f); continue; }
  const desc = unq(o.description || '');
  const kw = unq(o.keywords || '');
  const tags = unq(o.tags || '');
  if (TEMPLATE_PATTERNS.some(p => p.test(desc))) issues.template.push(f);
  const len = zhLen(desc);
  if (len < 50) issues.short.push(`${f} (len=${len})`);
  if (len > 110) issues.long.push(`${f} (len=${len})`);
  // dup kw vs tags
  const kwArr = (kw.match(/\[(.*)\]/) || [, ''])[1].split(',').map(s => unq(s.trim())).filter(Boolean);
  const tgArr = (tags.match(/\[(.*)\]/) || [, ''])[1].split(',').map(s => unq(s.trim())).filter(Boolean);
  const dups = tgArr.filter(t => kwArr.includes(t));
  if (dups.length === tgArr.length && tgArr.length > 0) issues.dupKwTag.push(`${f} | tags=${tgArr.join(',')}`);
}

console.log('=== summary ===');
console.log('total:', all.length);
console.log('noFm:', issues.noFm.length);
console.log('template:', issues.template.length);
console.log('short(<50zh):', issues.short.length);
console.log('long(>110zh):', issues.long.length);
console.log('tags⊆keywords (fully dup):', issues.dupKwTag.length);

const arg = process.argv[2];
if (arg && issues[arg]) {
  console.log(`\n--- ${arg} (${issues[arg].length}) ---`);
  for (const x of issues[arg]) console.log(x);
}
