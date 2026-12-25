import fs from 'fs';
for (const f of fs.readdirSync(new URL('.', import.meta.url)).filter(f => f.startsWith('posts-')).sort()) {
  const m = await import('./' + f);
  for (const p of m.default) { const n = (p.body + ' ' + p.faq.flat().join(' ')).replace(/\{\{[^}]+\}\}/g, ' ').replace(/\]\((post|page):[^)]*\)/g, ' ').replace(/[|#*\[\]-]/g, ' ').split(/\s+/).filter(Boolean).length; console.log(n < 1500 ? 'SHORT' : 'ok   ', n, p.slug); }
}
