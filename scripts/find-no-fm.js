#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
function walk(d, r = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, r);
    else if (/\.mdx?$/.test(e.name)) r.push(p);
  }
  return r;
}
const all = [...walk('docs'), ...walk('versioned_docs')];
for (const f of all) {
  const t = fs.readFileSync(f, 'utf8');
  if (!/^---\n/.test(t)) console.log('NO_FM:', f);
}
