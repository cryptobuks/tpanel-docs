#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, results);
    else if (/\.mdx?$/.test(entry.name)) results.push(p);
  }
  return results;
}

const all = [...walk('docs'), ...walk('versioned_docs')];

const stats = {
  total: all.length,
  noFrontmatter: 0,
  noTitle: 0,
  noDescription: 0,
  shortDescription: 0,
  noKeywords: 0,
  noTags: 0,
  emptyAlt: 0,
  emptyAltFiles: 0,
};

const samples = { noDescription: [], shortDescription: [], emptyAlt: [] };

for (const file of all) {
  const text = fs.readFileSync(file, 'utf8');
  const fmMatch = text.match(/^---\n([\s\S]*?)\n---/);
  if (!fmMatch) {
    stats.noFrontmatter++;
    continue;
  }
  const fm = fmMatch[1];
  const body = text.slice(fmMatch[0].length);

  if (!/^title:/m.test(fm)) stats.noTitle++;

  const descMatch = fm.match(/^description:\s*(.+)$/m);
  if (!descMatch) {
    stats.noDescription++;
    if (samples.noDescription.length < 8) samples.noDescription.push(file);
  } else {
    const d = descMatch[1].replace(/^['"]|['"]$/g, '').trim();
    if (d.length < 30) {
      stats.shortDescription++;
      if (samples.shortDescription.length < 10) samples.shortDescription.push(`${file} :: ${d}`);
    }
  }

  if (!/^keywords:/m.test(fm)) stats.noKeywords++;
  if (!/^tags:/m.test(fm)) stats.noTags++;

  const emptyAltCount = (body.match(/!\[\]\(/g) || []).length;
  if (emptyAltCount > 0) {
    stats.emptyAlt += emptyAltCount;
    stats.emptyAltFiles++;
    if (samples.emptyAlt.length < 8) samples.emptyAlt.push(`${file} x${emptyAltCount}`);
  }
}

console.log(JSON.stringify(stats, null, 2));
console.log('\n--- short description samples ---');
samples.shortDescription.forEach((s) => console.log(s));
console.log('\n--- no description samples ---');
samples.noDescription.forEach((s) => console.log(s));
console.log('\n--- empty alt samples ---');
samples.emptyAlt.forEach((s) => console.log(s));
