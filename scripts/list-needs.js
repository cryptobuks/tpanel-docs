#!/usr/bin/env node
// List files in target dirs that have short/missing description, with their current frontmatter snippet
const fs = require('fs');
const path = require('path');

const targets = process.argv.slice(2);
if (targets.length === 0) {
  console.error('usage: list-needs.js <dir1> <dir2> ...');
  process.exit(1);
}

function walk(dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, results);
    else if (/\.mdx?$/.test(entry.name)) results.push(p);
  }
  return results;
}

const items = [];
for (const t of targets) {
  for (const f of walk(t)) {
    const text = fs.readFileSync(f, 'utf8');
    const fmM = text.match(/^---\n([\s\S]*?)\n---/);
    if (!fmM) {
      items.push({ file: f, status: 'NO_FM', desc: '', keywords: false });
      continue;
    }
    const fm = fmM[1];
    const descM = fm.match(/^description:\s*(.+)$/m);
    const desc = descM ? descM[1].replace(/^['"]|['"]$/g, '').trim() : '';
    const hasKw = /^keywords:/m.test(fm);
    const hasTag = /^tags:/m.test(fm);
    const hasTitle = /^title:/m.test(fm);
    const needsWork = !desc || desc.length < 30 || !hasKw || !hasTag || !hasTitle;
    if (needsWork) {
      items.push({
        file: f,
        descLen: desc.length,
        desc,
        hasKw,
        hasTag,
        hasTitle,
      });
    }
  }
}

console.log(`Total to fix: ${items.length}`);
for (const it of items) {
  console.log(`${it.file} | descLen=${it.descLen} | kw=${it.hasKw} tag=${it.hasTag} title=${it.hasTitle} | "${it.desc}"`);
}
