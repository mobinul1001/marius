import { art } from '../art.mjs';
import { HOTELS, MAPS, EXTRA_OFFERS } from './data.mjs';

export const BLOG_CSS = `<style>
.art{max-width:780px}.art h2{margin:34px 0 14px;font-size:clamp(1.45rem,2.8vw,1.95rem)}.art h3{margin:24px 0 8px;font-size:1.22rem}
.art p,.art li{color:var(--mut)}.art p{max-width:none}.art ul,.art ol{margin:0 0 16px;padding-left:20px}.art li{margin-bottom:7px}.art a:not(.btn){color:var(--gold)}.art b,.art strong{color:#fff}
.art .tw{overflow-x:auto;margin:6px 0 20px}.art table{border-collapse:collapse;width:100%;font-size:.93rem;min-width:420px}.art th,.art td{border:1px solid var(--line);padding:9px 11px;text-align:left;color:var(--txt)}.art th{background:var(--glass);color:var(--gold)}
.hl{display:grid;gap:10px;margin:8px 0 22px}.hl>div{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;background:var(--glass);border:1px solid var(--line);border-radius:14px;padding:13px 16px}
.hl b{display:block;color:#fff}.hl small{color:var(--mut)}.hl nav{display:flex;flex-wrap:wrap;gap:8px}.hl .btn{padding:8px 15px;font-size:.86rem}
.art .offers{margin:14px 0 24px}.art .offer h3{margin-top:0}
.mapbox{margin:26px 0;background:var(--glass);border:1px solid var(--line);border-radius:18px;padding:12px}.mapbox h3{margin:2px 4px 10px}.mapbox iframe{display:block;width:100%;height:428px;border:0;border-radius:12px;background:#fff}.mapbox small{display:block;margin:8px 4px 0;color:var(--mut)}
.faq details{background:var(--glass);border:1px solid var(--line);border-radius:14px;padding:12px 16px;margin-bottom:10px}.faq summary{cursor:pointer;font-weight:700;color:#fff}.faq p{margin:10px 0 0}
.meta{font-size:.86rem;color:var(--mut);margin:0 0 18px}
.rel a{display:block;padding:6px 0}
</style>`;

const DISC = '<p class="disc">Affiliate disclosure: some links and the map on this page are partner links (GetYourGuide, Booking.com, Hotels.com, Trip.com and Stay22). If you book through them we may earn a small commission at no extra cost to you. Prices, availability and resort rules change, so confirm them on the booking page before you pay.</p>';

export function renderBlog({ out, posts, layout, mkL, offer, esc, SITE, BRAND }) {
  const bySlug = Object.fromEntries(posts.map(p => [p.slug, p]));
  const L = mkL(1);
  const inline = t => esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\[([^\]]+)\]\((post|page):([a-z0-9/-]*)\)/g, (m, text, kind, target) => {
      if (kind === 'post' && !bySlug[target]) throw new Error('Unknown post link: ' + target);
      return `<a href="${L(kind === 'post' ? 'blog/' + target : target)}">${text}</a>`;
    });
  const hotelList = keys => `<div class="hl">${keys.map(k => { const h = HOTELS[k]; if (!h) throw new Error('Unknown hotel: ' + k);
    const b = [['booking', 'Booking.com'], ['hotels', 'Hotels.com'], ['trip', 'Trip.com']].filter(([f]) => h[f])
      .map(([f, n], i) => `<a class="btn ${i ? 'btn-line' : 'btn-gold'}" href="${h[f]}" target="_blank" rel="sponsored noopener">${n} →</a>`).join('');
    return `<div><span><b>${esc(h.name)}</b><small>${esc(h.area)}</small></span><nav aria-label="Check rates at ${esc(h.name)}">${b}</nav></div>`; }).join('')}</div>`;
  const extraOffer = o => `<article class="offer"><div><h3>${esc(o.title)}</h3><p>${esc(o.blurb)}</p></div><div><a class="btn btn-gold" href="${o.url}" target="_blank" rel="sponsored noopener">Check price and availability →</a><span class="via">Opens GetYourGuide in a new tab</span></div></article>`;
  const map = k => { const m = MAPS[k]; if (!m) throw new Error('Unknown map: ' + k);
    return `<div class="mapbox"><h3>${esc(m.label)}</h3><iframe title="${esc(m.label)} on a Booking.com map" src="https://www.stay22.com/embed/${m.id}" loading="lazy"></iframe><small>Drag and zoom the map to compare prices for your own dates.</small></div>`; };
  const block = b => {
    let m;
    if ((m = b.match(/^\{\{hotels:([^}]+)\}\}$/))) return hotelList(m[1].split(','));
    if ((m = b.match(/^\{\{offers:([^}]+)\}\}$/))) return `<div class="offers">${m[1].split(',').map(k => EXTRA_OFFERS[k] ? extraOffer(EXTRA_OFFERS[k]) : offer(k)).join('')}</div>`;
    if ((m = b.match(/^\{\{map:([a-z]+)\}\}$/))) return map(m[1]);
    if (b.startsWith('### ')) return `<h3>${inline(b.slice(4))}</h3>`;
    if (b.startsWith('## ')) return `<h2>${inline(b.slice(3))}</h2>`;
    const lines = b.split('\n');
    if (lines[0].startsWith('|')) { const rows = lines.map(l => l.replace(/^\||\|$/g, '').split('|').map(c => inline(c.trim())));
      return `<div class="tw"><table><thead><tr>${rows[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
    if (lines[0].startsWith('- ')) return `<ul>${lines.map(l => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
    if (/^\d+\. /.test(lines[0])) return `<ol>${lines.map(l => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
    return `<p>${inline(b)}</p>`;
  };
  const words = p => (p.body + ' ' + p.faq.flat().join(' ')).replace(/\{\{[^}]+\}\}/g, ' ').replace(/\]\((post|page):[^)]*\)/g, ' ').replace(/[|#*\[\]-]/g, ' ').split(/\s+/).filter(Boolean).length;
  const counts = [];
  const card = (p, l) => `<a class="card" href="${l('blog/' + p.slug)}">${art(p.art, 'ph')}<div><small>${esc(p.kicker)}</small><h3>${esc(p.h1)}</h3><p>${esc(p.desc)}</p></div></a>`;

  for (const p of posts) {
    const n = words(p); counts.push([p.slug, n]);
    const blocks = p.body.trim().split(/\n\s*\n/).map(s => s.trim());
    if (!blocks.some(b => b.startsWith('{{map:'))) throw new Error('No map in ' + p.slug);
    const url = SITE + '/blog/' + p.slug;
    const rel = p.related.map(s => { if (!bySlug[s]) throw new Error('Unknown related post: ' + s); return card(bySlug[s], L); }).join('');
    out[`blog/${p.slug}.html`] = layout({
      path: 'blog/' + p.slug, depth: 1, title: p.title, desc: p.desc, h1: esc(p.h1), kicker: p.kicker, lead: p.lead,
      crumbs: [['Home', L('')], ['Blog', L('blog')], [p.h1, '']], cta: '', current: 'blog', heroArt: p.art, compact: true,
      schema: [{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.h1, description: p.desc, url, mainEntityOfPage: url, datePublished: p.date, dateModified: p.date, author: { '@type': 'Organization', name: BRAND }, publisher: { '@type': 'Organization', name: BRAND } },
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') } })) }],
      bodyHtml: `${BLOG_CSS}<div class="wrap art"><p class="meta">By ${BRAND} · Updated December 2026 · ${Math.ceil(n / 220)} min read</p>${blocks.map(block).join('\n')}<h2>Frequently asked questions</h2><div class="faq">${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${inline(a)}</p></details>`).join('')}</div>${DISC}</div><div class="wrap" style="padding-top:0"><h2>Read next</h2><div class="cards">${rel}</div></div>`,
    });
  }

  const L0 = mkL(0);
  const groups = [['Day passes', 'daypass'], ['Where to stay', 'stay'], ['Getting from the airport', 'transfer']];
  out['blog.html'] = layout({
    path: 'blog', depth: 0, title: 'Saint Lucia Travel Blog by a Local Taxi Service', desc: 'Guides from a Castries taxi service: resort day passes, choosing a place to stay and getting from the airport to your resort in Saint Lucia.',
    h1: 'Saint Lucia travel blog', kicker: 'Notes from the road', lead: 'Day passes, places to stay and airport routes, written by the people who drive them.',
    crumbs: [['Home', L0('')], ['Blog', '']], cta: '', current: 'blog', heroArt: 'tours', compact: true,
    schema: [{ '@context': 'https://schema.org', '@type': 'Blog', name: BRAND + ' blog', url: SITE + '/blog' }],
    bodyHtml: groups.map(([name, g]) => `<div class="wrap" style="padding-bottom:0"><h2>${name}</h2><div class="cards">${posts.filter(p => p.group === g).map(p => card(p, L0)).join('')}</div></div>`).join(''),
  });
  console.log('blog posts:', posts.length, 'shortest', Math.min(...counts.map(c => c[1])), 'words');
  for (const [s, n] of counts) if (n < 1500) console.log('UNDER 1500:', s, n);
}
