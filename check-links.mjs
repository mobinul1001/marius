/* Verifies that every affiliate link in dist/ is copied exactly from the Stay22 CSV, and that no direct GetYourGuide link slipped in.
   usage: node check-links.mjs blog/owner-links.txt */
import fs from 'fs';
import path from 'path';
const csv = fs.readFileSync(process.argv[2], 'utf8');
const allowed = new Set([...csv.matchAll(/https:\/\/(?:getyourguide|booking|hotelscom|trip)\.stay22\.com\/marc\/[A-Za-z0-9_-]+/g)].map(m => m[0]));
const files = []; (function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })('dist');
let bad = 0, total = 0; const seen = new Set();
for (const f of files) {
  const h = fs.readFileSync(f, 'utf8');
  for (const m of h.matchAll(/href="([^"]*(?:stay22|getyourguide)[^"]*)"/g)) {
    total++; seen.add(m[1]);
    const tag = h.slice(h.lastIndexOf('<a ', m.index), h.indexOf('>', m.index));
    if (!allowed.has(m[1])) { console.log('NOT IN CSV:', f, m[1]); bad++; }
    if (!/rel="sponsored noopener"/.test(tag) || !/target="_blank"/.test(tag)) { console.log('MISSING rel/target:', f, m[1]); bad++; }
  }
}
import('./links.mjs').then(({ LINKS }) => {
  const miss = LINKS.filter(l => !seen.has(l.url)); miss.forEach(l => { console.log('NEVER USED:', l.key); bad++; });
  console.log(`checked ${total} affiliate hrefs in ${files.length} pages, ${seen.size} distinct, ${LINKS.length} expected, problems: ${bad}`);
  process.exit(bad ? 1 : 0);
});
