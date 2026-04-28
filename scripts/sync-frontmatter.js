#!/usr/bin/env node
// sync-frontmatter.js: 把 docs/<path> 的 frontmatter 同步覆盖到 versioned_docs/version-10.0/<path>
// 用法: node scripts/sync-frontmatter.js <relPath1> <relPath2> ...
// 若给定的是 docs/ 路径，则 latest=arg；v10 = arg 替换 docs -> versioned_docs/version-10.0
const fs = require('fs');
const path = require('path');

function extractFrontmatter(content) {
  const m = content.match(/^---\n([\s\S]*?)\n---\n?/);
  return m ? { fm: m[0], rest: content.slice(m[0].length) } : null;
}

let ok = 0, miss = 0, skip = 0;
for (const arg of process.argv.slice(2)) {
  let latest = arg;
  if (!latest.startsWith('docs/')) {
    console.error('skip (not docs/):', arg); skip++; continue;
  }
  const v10 = latest.replace(/^docs\//, 'versioned_docs/version-10.0/');
  if (!fs.existsSync(latest) || !fs.existsSync(v10)) {
    console.error('miss:', latest, '<->', v10); miss++; continue;
  }
  const latestC = fs.readFileSync(latest, 'utf8');
  const v10C = fs.readFileSync(v10, 'utf8');
  const lf = extractFrontmatter(latestC);
  const vf = extractFrontmatter(v10C);
  if (!lf) { console.error('latest has no fm:', latest); miss++; continue; }
  // 若 v10 没有 frontmatter，则在文件最前插入；否则覆盖
  const newC = lf.fm + (vf ? vf.rest : '\n' + v10C);
  fs.writeFileSync(v10, newC);
  ok++;
}
console.error(`done. ok=${ok} miss=${miss} skip=${skip}`);
