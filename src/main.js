import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/* Edit these three values for the real business                       */
/* ------------------------------------------------------------------ */
const CONFIG = {
  brand: 'Marius Taxi and Tours',
  whatsapp: '17584614616',      // digits only, with country code (758 = Saint Lucia). Same as the phone: confirm it has WhatsApp
  phone: '+1 758 461 4616',
  rating: { score: '5.0', count: 62, label: 'Google reviews' },
  fares: {},                // e.g. { 'uvf-rodney': 'US$ 60', 'slu-rodney': 'US$ 25' }
  email: '',                // shown in the contact line when set
  hours: '',                // e.g. 'Every day, 6am to 10pm'
  pickup: '',               // e.g. 'Rodney Bay, near the marina'
  reviews: [],              // real ones only: [{ name: 'Sam, UK', text: '...', stars: 5 }]
  drivers: []               // [{ name: 'Marcus', note: 'Driving since 2012. English and French.' }]
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const audio = { on: false, ctx: null, rain: null, sea: null };
function startAudio() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
  if (!audio.ctx) {
    const ctx = audio.ctx = new AC(), len = ctx.sampleRate * 3, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0); let l = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; l = (l + .02 * w) / 1.02; d[i] = l * 3.5 + w * .15; }
    const mk = (type, f, q) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ctx.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(ctx.destination); s.start(); return { g, fl }; };
    const sea = mk('lowpass', 520, .6), rn = mk('highpass', 2200, .4);
    audio.sea = sea.g.gain; audio.rain = rn.g.gain;
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .11; lg.gain.value = 260; lfo.connect(lg); lg.connect(sea.fl.frequency); lfo.start();
  }
  audio.ctx.resume(); return true;
}
const isMobile = matchMedia('(max-width: 760px)').matches || /Mobi|Android/i.test(navigator.userAgent);
const root = document.documentElement;

/* ------------------------------------------------------------------ */
/* Brand text + contact links                                          */
/* ------------------------------------------------------------------ */
$$('[data-fare]').forEach(e => { const v = (CONFIG.fares || {})[e.dataset.fare]; e.textContent = v || 'Ask for a quote'; });
{
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  $$('[data-rating]').forEach(e => { const r = CONFIG.rating; e.innerHTML = r ? '<span class="stars" aria-hidden="true">★★★★★</span> <b>' + r.score + '</b> · ' + r.count + ' ' + r.label : ''; e.hidden = !r; });
  const tr = $('#trust');
  if (tr && (CONFIG.reviews.length || CONFIG.drivers.length)) {
    let h = '';
    if (CONFIG.reviews.length) h += '<h3>What guests say</h3><div class="cards three">' + CONFIG.reviews.slice(0, 3).map(r => '<article class="card"><div class="stars">' + '★'.repeat(r.stars || 5) + '</div><p>' + esc(r.text) + '</p><small>' + esc(r.name) + '</small></article>').join('') + '</div>';
    if (CONFIG.drivers.length) h += '<h3>Your drivers</h3><div class="cards three">' + CONFIG.drivers.slice(0, 3).map(d => '<article class="card"><b class="dn">' + esc(d.name) + '</b><p>' + esc(d.note || '') + '</p></article>').join('') + '</div>';
    tr.innerHTML = h; tr.hidden = false;
  }
  const ct = $('#contactLine');
  if (ct) { const bits = []; if (CONFIG.email) bits.push('Email <a href="mailto:' + esc(CONFIG.email) + '">' + esc(CONFIG.email) + '</a>'); if (CONFIG.hours) bits.push(esc(CONFIG.hours)); if (CONFIG.pickup) bits.push('Office: ' + esc(CONFIG.pickup)); ct.innerHTML = bits.join(' · '); ct.hidden = !bits.length; }
}
$$('[data-brand]').forEach(e => (e.textContent = CONFIG.brand));
$$('[data-phone]').forEach(e => (e.textContent = CONFIG.phone));
$$('[data-tel]').forEach(e => (e.href = 'tel:+' + CONFIG.whatsapp));
$$('[data-wa]').forEach(e => { e.href = 'https://wa.me/' + CONFIG.whatsapp; e.target = '_blank'; e.rel = 'noopener'; });
$('#yr').textContent = new Date().getFullYear();

/* ------------------------------------------------------------------ */
/* Sections: one keyframe each                                         */
/* ------------------------------------------------------------------ */
const AP_T = .108;
const secs = $$('.sec');
const LABELS = [
  'Sunrise · Airport arrival',
  'Morning · Hewanorra (UVF) arrivals',
  'Late morning · George F. L. Charles (SLU)',
  'Midday · Rodney Bay & Castries',
  'Midday · Cruise ship pickup',
  'Midday · Arriving at your resort',
  'Midday · Waterfall in the rainforest',
  'Midday · Hiking trail & viewpoint',
  'Afternoon · Soufrière & the Pitons',
  'Afternoon · Birdwatching',
  'Afternoon · Catamaran cruise',
  'Afternoon · Snorkel & scuba',
  'Afternoon · Zipline & adventure',
  'Afternoon · Horseback on the beach',
  'Afternoon · Creole lunch',
  'Afternoon · A passing shower',
  'Late afternoon · Seafood and a rainbow',
  'Afternoon · Sulphur Springs mud baths',
  'Late afternoon · Cocoa estate tour',
  'Late afternoon · Marigot Bay',
  'Golden hour · Honeymoon drive',
  'Sunset · Dinner on the terrace',
  'Dusk · Roadside viewpoint',
  'Night · Friday jump-up, Gros Islet',
  'Night · Back at your hotel',
  'Night · Fleet & fares',
  'Night · The beach'
];

const KF = [
  /* arrive: sunrise */
  { t: .05, oy: 0, oym: .42, llm: .05, sl: 1, cd: 11.5, ch: 3.6, cl: -.6, la: 22, ll: 6, lh: 2.6, ox: .15,
    top: '#33457d', mid: '#ef8a5f', bot: '#ffd7a1', fog: '#f1c397', fd: .0068,
    hs: 1.1, hSky: '#ffd2aa', hGnd: '#47553b', sun: 2.3, sunC: '#ffc58a', el: .13,
    stars: 0, lamps: .7, cloud: '#ffd8bf', cloudO: .8, glow: 1, spark: 1.2 },
  /* airport meet & greet: morning */
  { t: AP_T, oy: 0, oym: .3, llm: .5, sl: 1.05, cd: 8.5, ch: 3.2, cl: 6, la: 2, ll: -16, lh: 2.4, ox: .12,
    top: '#3f73c0', mid: '#9ccdf0', bot: '#fde8c8', fog: '#efdcc4', fd: .0055,
    hs: 1.5, hSky: '#ffe9cf', hGnd: '#566b44', sun: 3.0, sunC: '#fff0d0', el: .38,
    stars: 0, lamps: .2, cloud: '#fff2e4', cloudO: .85, glow: .5, spark: 1.1 },
  /* airport 2 (SLU): late morning */
  { t: .19, oy: 0, oym: .3, llm: .5, sl: 1.1, cd: 8.5, ch: 3.4, cl: 6, la: 8, ll: -19, lh: 3, ox: .12,
    top: '#3a78c8', mid: '#9fd2f0', bot: '#fbe9c8', fog: '#e8ddc6', fd: .0052,
    hs: 1.6, hSky: '#ffeccf', hGnd: '#566f44', sun: 3.2, sunC: '#fff0d0', el: .5,
    stars: 0, lamps: .15, cloud: '#fff4e6', cloudO: .85, glow: .3, spark: 1.1 },
  /* services: midday town */
  { t: .27, cd: 17, ch: 8.5, cl: -1.5, la: 22, ll: 7, lh: 2, ox: .24, oy: .22, oym: .3, llm: .2, sl: 1.1,
    top: '#2c78cf', mid: '#79c3ee', bot: '#d9f1ff', fog: '#cdeaf6', fd: .0052,
    hs: 1.7, hSky: '#eaf6ff', hGnd: '#587a45', sun: 3.3, sunC: '#fff2d6', el: .75,
    stars: 0, lamps: .15, cloud: '#ffffff', cloudO: .9, glow: .1, spark: 1.0 },
  /* cruise pickup */
  { t: .325, oy: 0, oym: .3, llm: .5, sl: 1.1, cd: 10, ch: 5.2, cl: -4.5, la: 0, ll: 26, lh: 5.5, ox: .04,
    top: '#2677cf', mid: '#7cc4ee', bot: '#d9f1ff', fog: '#cdeaf6', fd: .0045,
    hs: 1.7, hSky: '#eaf6ff', hGnd: '#587a45', sun: 3.3, sunC: '#fff2d6', el: .72,
    stars: 0, lamps: .1, cloud: '#ffffff', cloudO: .9, glow: .1, spark: 1.1 },
  /* resort arrival */
  { t: .385, oy: 0, oym: .3, llm: .5, sl: 1.05, cd: 9, ch: 4.4, cl: 6, la: 4, ll: -26, lh: 4.5, ox: -.1,
    top: '#2e6fc0', mid: '#8cc6ee', bot: '#ffe3b8', fog: '#f3dcb8', fd: .005,
    hs: 1.5, hSky: '#fff0d8', hGnd: '#566f45', sun: 3.2, sunC: '#ffe2b0', el: .5,
    stars: 0, lamps: .4, cloud: '#ffffff', cloudO: .9, glow: .4, spark: 1.1 },
  /* waterfall */
  { t: .435, oy: 0, oym: .3, llm: .5, sl: 1.05, cd: 12, ch: 6.5, cl: 6, la: 4, ll: -30, lh: 2.5, ox: -.2,
    top: '#2f6fb8', mid: '#8ec3e0', bot: '#dbeedd', fog: '#b9d6c4', fd: .0078,
    hs: 1.3, hSky: '#e6f2e8', hGnd: '#3f6a3c', sun: 2.4, sunC: '#fff0cf', el: .6,
    stars: 0, lamps: .1, cloud: '#ffffff', cloudO: .8, glow: .1, spark: .9 },
  /* hiking */
  { t: .47, oy: 0, oym: .3, llm: .5, sl: 1.1, cd: 9, ch: 5, cl: 6, la: 4, ll: -30, lh: 13, ox: .1,
    top: '#1f6cc4', mid: '#69b9ea', bot: '#cfeeff', fog: '#c4e6f4', fd: .0046,
    hs: 1.7, hSky: '#e4f4ff', hGnd: '#4f7a42', sun: 3.4, sunC: '#fff0cf', el: .6,
    stars: 0, lamps: .1, cloud: '#ffffff', cloudO: .92, glow: .1, spark: 1.1 },
  /* explore: the Pitons */
  { t: .5, cd: 13, ch: 4.6, cl: 2.2, la: 30, ll: 54, lh: 20, ox: .1, oy: .17, oym: .28, llm: .5, sl: 1.1,
    top: '#1f6cc4', mid: '#69b9ea', bot: '#cfeeff', fog: '#c4e6f4', fd: .0042,
    hs: 1.7, hSky: '#e4f4ff', hGnd: '#4f7a42', sun: 3.4, sunC: '#fff0cf', el: .62,
    stars: 0, lamps: .1, cloud: '#ffffff', cloudO: .92, glow: .1, spark: 1.1 },
  /* birdwatching */
  { t: .565, oy: 0, oym: .3, llm: .5, sl: 1, cd: 8, ch: 3.6, cl: 6, la: 2, ll: -24, lh: 9, ox: -.1,
    top: '#3b7fc8', mid: '#a3d3ea', bot: '#ffe9bc', fog: '#dfe6c6', fd: .0058,
    hs: 1.55, hSky: '#fff2d6', hGnd: '#527a40', sun: 2.9, sunC: '#ffe0a8', el: .34,
    stars: 0, lamps: .25, cloud: '#fff1dc', cloudO: .85, glow: .4, spark: 1.0 },
  /* catamaran */
  { gt: .09, oy: 0, oym: .3, llm: .5, sl: 1.15, cd: 9, ch: 5, cl: -4.5, la: 8, ll: 26, lh: 3, ox: .1,
    top: '#1c6fcf', mid: '#5fb8ee', bot: '#cfeeff', fog: '#c7e6f4', fd: .0045,
    hs: 1.7, hSky: '#e8f4ff', hGnd: '#587a45', sun: 3.4, sunC: '#fff2d6', el: .62,
    stars: 0, lamps: .1, cloud: '#ffffff', cloudO: .92, glow: .1, spark: 1.5 },
  /* snorkel */
  { gt: .22, oy: 0, oym: .3, llm: .5, sl: 1.15, cd: 9, ch: 5, cl: -4.5, la: 6, ll: 26, lh: 2, ox: -.1,
    top: '#1a73d1', mid: '#58bdf0', bot: '#d4f1ff', fog: '#c9e8f4', fd: .0042,
    hs: 1.75, hSky: '#eaf6ff', hGnd: '#587a45', sun: 3.5, sunC: '#fff2d6', el: .66,
    stars: 0, lamps: .1, cloud: '#ffffff', cloudO: .9, glow: .1, spark: 1.6 },
  /* zipline */
  { gt: .35, oy: 0, oym: .3, llm: .5, sl: 1.1, cd: 9, ch: 5.5, cl: 6, la: 2, ll: -22, lh: 11, ox: .1,
    top: '#2276cc', mid: '#6fc0ec', bot: '#d6f0e0', fog: '#c6e4d4', fd: .0052,
    hs: 1.6, hSky: '#e6f4ea', hGnd: '#4f7a42', sun: 3.2, sunC: '#fff0cf', el: .55,
    stars: 0, lamps: .1, cloud: '#ffffff', cloudO: .88, glow: .1, spark: 1.0 },
  /* horseback */
  { gt: .48, oy: 0, oym: .3, llm: .5, sl: 1.1, cd: 9, ch: 4.2, cl: -4.5, la: 8, ll: 26, lh: 1.4, ox: -.1,
    top: '#2d78c8', mid: '#86c8ea', bot: '#ffe8c0', fog: '#ecdcbc', fd: .005,
    hs: 1.6, hSky: '#fff0d8', hGnd: '#587a45', sun: 3.1, sunC: '#ffe6b8', el: .42,
    stars: 0, lamps: .15, cloud: '#fff6e8', cloudO: .88, glow: .3, spark: 1.4 },
  /* creole lunch */
  { gt: .61, oy: 0, oym: .3, llm: .5, sl: 1.05, cd: 9, ch: 4, cl: 6, la: 2, ll: -24, lh: 3, ox: -.12,
    top: '#2f7ac6', mid: '#8fcdea', bot: '#ffe9c0', fog: '#ead9b8', fd: .005,
    hs: 1.6, hSky: '#fff0d8', hGnd: '#587a45', sun: 3.1, sunC: '#ffe6b8', el: .5,
    stars: 0, lamps: .15, cloud: '#ffffff', cloudO: .85, glow: .2, spark: 1.0 },
  /* weather: a passing shower */
  { gt: .74, oy: 0, oym: .3, llm: .5, sl: .6, cd: 9, ch: 4.5, cl: -4.5, la: 6, ll: 18, lh: 3, ox: .1, rain: 1,
    top: '#37414f', mid: '#667282', bot: '#a8b2be', fog: '#8a95a2', fd: .0105,
    hs: .85, hSky: '#b8c2cc', hGnd: '#3a4a3a', sun: .5, sunC: '#e8e0d0', el: .32,
    stars: 0, lamps: .5, cloud: '#6f7888', cloudO: 1, glow: 0, spark: .2 },
  /* seafood and a rainbow */
  { gt: .87, oy: 0, oym: .3, llm: .5, sl: 1, cd: 9, ch: 5, cl: -4.5, la: 8, ll: 26, lh: 9, ox: .1, bow: 1,
    top: '#3578b8', mid: '#9cc8e0', bot: '#ffd8a8', fog: '#e6c9a8', fd: .0058,
    hs: 1.3, hSky: '#ffe8cc', hGnd: '#527a40', sun: 2.8, sunC: '#ffd9a0', el: .2,
    stars: 0, lamps: .5, cloud: '#f4d8c0', cloudO: .85, glow: .8, spark: 1.5 },
  /* Sulphur Springs */
  { t: .635, oy: 0, oym: .3, llm: .5, sl: 1, cd: 9, ch: 5, cl: 4, la: 6, ll: -30, lh: 3.5, ox: -.1,
    top: '#4a86c8', mid: '#9fc7e0', bot: '#e8e1c8', fog: '#d9d6bf', fd: .0068,
    hs: 1.5, hSky: '#f2ecd8', hGnd: '#6a6b4a', sun: 2.7, sunC: '#fff0c8', el: .55,
    stars: 0, lamps: .1, cloud: '#f4efe4', cloudO: .85, glow: .2, spark: .8 },
  /* cocoa estate */
  { t: .7, oy: 0, oym: .3, llm: .5, sl: 1, cd: 9, ch: 4.2, cl: 4, la: 6, ll: -28, lh: 3.8, ox: .1,
    top: '#3a7fc4', mid: '#a6d4e8', bot: '#ffe7b5', fog: '#e8dcb0', fd: .0062,
    hs: 1.6, hSky: '#fff1d2', hGnd: '#5c7a3f', sun: 3, sunC: '#ffd9a0', el: .33,
    stars: 0, lamps: .3, cloud: '#ffeccf', cloudO: .8, glow: .6, spark: 1.0 },
  /* · marigot bay */
  { t: .75, oy: 0, oym: .3, llm: .5, sl: 1.1, cd: 9, ch: 5.2, cl: -4.5, la: 8, ll: 26, lh: .8, ox: .1,
    top: '#2f78c6', mid: '#8fd0ea', bot: '#ffe6b8', fog: '#d8e8dc', fd: .0048,
    hs: 1.55, hSky: '#fff0d8', hGnd: '#4f7a45', sun: 3.1, sunC: '#ffdca0', el: .28,
    stars: 0, lamps: .4, cloud: '#fff4e4', cloudO: .85, glow: .5, spark: 1.3 },
  /* honeymoon: golden hour */
  { t: .775, oy: 0, oym: .3, llm: .5, sl: .85, cd: 8, ch: 3, cl: -4.5, la: 10, ll: 22, lh: 3.2, ox: -.1,
    top: '#4a4f98', mid: '#ff9f7a', bot: '#ffd1a0', fog: '#f0b69a', fd: .006,
    hs: 1.2, hSky: '#ffd4c0', hGnd: '#4d4a45', sun: 2.6, sunC: '#ffb48a', el: .12,
    stars: .1, lamps: .95, cloud: '#ffc4b0', cloudO: .75, glow: 1.2, spark: 1.4 },
  /* sunset dinner terrace */
  { t: .806, oy: 0, oym: .3, llm: .5, sl: .8, cd: 9, ch: 4, cl: 6, la: 2, ll: -24, lh: 3.2, ox: -.12,
    top: '#3a4a8c', mid: '#f08a68', bot: '#ffc890', fog: '#d89a86', fd: .0062,
    hs: 1.0, hSky: '#ffd2b8', hGnd: '#4a4545', sun: 2.2, sunC: '#ff9a6a', el: .09,
    stars: .2, lamps: .9, cloud: '#f0a890', cloudO: .72, glow: 1.1, spark: 1.4 },
  /* how it works: dusk viewpoint */
  { t: .84, cd: -5, ch: 2.6, cl: -17, la: 0, ll: 14, lh: 4, ox: .17, oy: 0, oym: .2, llm: .3, sl: .7,
    top: '#2a3f86', mid: '#e9856a', bot: '#ffc18a', fog: '#c98a7e', fd: .0066,
    hs: 1.0, hSky: '#ffc9a8', hGnd: '#3d3a40', sun: 2.0, sunC: '#ff9a6a', el: .07,
    stars: .35, lamps: .8, cloud: '#e8a090', cloudO: .7, glow: 1.1, spark: 1.5 },
  /* · friday jump-up */
  { t: .877, oy: 0, oym: .3, llm: .5, sl: .35, cd: 8.5, ch: 3.2, cl: 6, la: 2, ll: -17, lh: 2.6, ox: .12,
    top: '#0a1230', mid: '#2a2a66', bot: '#6b3b6e', fog: '#3a2a50', fd: .0072,
    hs: .75, hSky: '#8a7fc0', hGnd: '#1d1830', sun: .6, sunC: '#ff7a5a', el: .04,
    stars: .8, lamps: 1, cloud: '#6a5a8a', cloudO: .5, glow: 1.4, spark: 1.4 },
  /* hotel: back at the door */
  { t: .915, oy: 0, oym: .3, llm: .5, sl: .3, cd: 9, ch: 4.6, cl: 6, la: 4, ll: -26, lh: 4.5, ox: -.12,
    top: '#04081c', mid: '#1a1650', bot: '#3e2460', fog: '#201838', fd: .0078,
    hs: .8, hSky: '#8a80c0', hGnd: '#1a1628', sun: .5, sunC: '#ff7a5a', el: .03,
    stars: 1, lamps: 1, cloud: '#5a4a7a', cloudO: .45, glow: 1.3, spark: 1.4 },
  /* · fleet & fares */
  { t: .94, oy: 0, oym: .2, llm: .3, sl: .35, cd: 11, ch: 3.4, cl: -7, la: 16, ll: 18, lh: 3.4, ox: 0,
    top: '#070d26', mid: '#241f55', bot: '#5a3470', fog: '#2e2347', fd: .0075,
    hs: .7, hSky: '#7a70b0', hGnd: '#1a1628', sun: .4, sunC: '#ff7a5a', el: .03,
    stars: .9, lamps: 1, cloud: '#5a4a7a', cloudO: .45, glow: 1.3, spark: 1.5 },
  /* book: dusk at the beach */
  { t: .965, cd: 12, ch: 3.2, cl: -6.5, la: 16, ll: 16, lh: 3.4, ox: -.15, oy: 0, oym: .2, llm: .3, sl: .32,
    top: '#050a1e', mid: '#1e1a4e', bot: '#4e2c68', fog: '#281e42', fd: .0074,
    hs: .85, hSky: '#a88cc0', hGnd: '#2a2438', sun: 1.2, sunC: '#ff8a5e', el: .035,
    stars: .95, lamps: 1, cloud: '#9a6f9f', cloudO: .6, glow: 1.3, spark: 1.6 }
];
const NUM = ['rain', 'bow', 'llm', 'oy', 'oym', 'sl', 't', 'cd', 'ch', 'cl', 'la', 'll', 'lh', 'ox', 'fd', 'hs', 'sun', 'el', 'stars', 'lamps', 'cloudO', 'glow', 'spark'];
const COL = ['top', 'mid', 'bot', 'fog', 'hSky', 'hGnd', 'sunC', 'cloud'];
KF.forEach(k => { k.rain = k.rain || 0; k.bow = k.bow || 0; });
KF.forEach(k => COL.forEach(c => (k[c] = new THREE.Color(k[c]))));
const cur = {};
NUM.forEach(n => (cur[n] = 0));
COL.forEach(c => (cur[c] = new THREE.Color()));
function sample(s) {
  const i = Math.min(KF.length - 2, Math.floor(s));
  const f = smooth(clamp(s - i, 0, 1));
  const a = KF[i], b = KF[i + 1];
  NUM.forEach(n => (cur[n] = lerp(a[n], b[n], f)));
  COL.forEach(c => cur[c].lerpColors(a[c], b[c], f));
  return cur;
}

/* scroll position -> continuous section index (0..4) */
let centers = [];
function measure() {
  centers = secs.map(el => { const r = el.getBoundingClientRect(); return r.top + scrollY + r.height / 2; });
}
function targetS() {
  const y = scrollY + innerHeight / 2;
  if (y <= centers[0]) return 0;
  for (let i = 0; i < centers.length - 1; i++) {
    if (y <= centers[i + 1]) return i + (y - centers[i]) / (centers[i + 1] - centers[i]);
  }
  return centers.length - 1;
}

/* ------------------------------------------------------------------ */
/* World: a road along the island, with five stops                      */
/* ------------------------------------------------------------------ */
const BASE = [[0, 0], [28, -130], [-12, -270], [-48, -410], [-6, -550], [44, -690], [18, -820], [-18, -950], [-40, -1090], [0, -1230], [40, -1370], [20, -1500]];
const LOLD = new THREE.CatmullRomCurve3(BASE.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', .5).getLength();
/* the road gets one long detour after u = G0 that hosts the extra tour stops */
const G0 = .59, GAPZ = 560;
const ctrl = [];
BASE.slice(0, 7).forEach(([x, z]) => ctrl.push([x, z]));
[[62, 0], [-30, 0], [58, 0], [-26, 0]].forEach(([x], k) => ctrl.push([x, -820 - GAPZ * (k + 1) / 5]));
BASE.slice(7).forEach(([x, z]) => ctrl.push([x, z - GAPZ]));
const curve = new THREE.CatmullRomCurve3(ctrl.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', .5);
const LNEW = curve.getLength();
const U = LNEW / LOLD, E = U - 1;
const PATH_LEN = LOLD;
const LS = PATH_LEN / 950;
const uOf = t => (t >= 100 ? t - 100 : t <= G0 ? t : t + E);
const tOldOf = u => (u <= G0 ? u : u >= G0 + E ? u - E : 100 + u);
const GU = f => 100 + G0 + f * E;
KF.forEach(k => { k.t = k.gt !== undefined ? uOf(GU(k.gt)) : uOf(k.t); });
const NF = Math.round(1400 * U);
const FX = new Float32Array(NF + 1), FZ = new Float32Array(NF + 1), TX = new Float32Array(NF + 1), TZ = new Float32Array(NF + 1);
for (let i = 0; i <= NF; i++) {
  const u = i / NF, p = curve.getPointAt(u), g = curve.getTangentAt(u);
  FX[i] = p.x; FZ[i] = p.z;
  const l = Math.hypot(g.x, g.z) || 1; TX[i] = g.x / l; TZ[i] = g.z / l;
}
const F = { px: 0, pz: 0, tx: 0, tz: -1, rx: 1, rz: 0 };
function frame(t, o = F) { return frameU(uOf(t), o); }
function frameU(u, o = F) {
  const f = clamp(u / U, 0, 1) * NF, i = Math.min(NF - 1, Math.floor(f)), k = f - i;
  o.px = lerp(FX[i], FX[i + 1], k); o.pz = lerp(FZ[i], FZ[i + 1], k);
  let tx = lerp(TX[i], TX[i + 1], k), tz = lerp(TZ[i], TZ[i + 1], k);
  const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
  o.tx = tx; o.tz = tz; o.rx = -tz; o.rz = tx;   /* right-hand vector */
  return o;
}

/* coast distance from road centre (right-hand side) along the route */
const COAST = [[0, 42], [.12, 46], [.2, 27], [.34, 25], [.4, 62], [.5, 66], [.62, 78], [.7, 60], [.75, 34], [.82, 30], [1, 28]];
const ZONES = [[.085, .15], [.17, .215], [.36, .445], [.60, .66], [.68, .74], [.866, .89], [.555, .575], [.795, .817], [.90, .935], [GU(.61) - .02, GU(.61) + .02]];
const inZone = t => ZONES.some(z => t > z[0] - .01 && t < z[1] + .01);
function flatAt(t) { let f = 0; for (const z of ZONES) f = Math.max(f, smooth(clamp((t - z[0]) / .012, 0, 1)) * smooth(clamp((z[1] - t) / .012, 0, 1))); return f; }
const GAPC = [[0, 0], [.1, 38], [.22, 28], [.5, 24], [.78, 26], [.9, 38], [1, 0]];
function coastAt(t) {
  if (t >= 100) { const g = clamp((t - 100 - G0) / E, 0, 1), c0 = coastAt(G0); for (let i = 0; i < GAPC.length - 1; i++) if (g <= GAPC[i + 1][0]) { const a = GAPC[i], b = GAPC[i + 1], f = smooth((g - a[0]) / (b[0] - a[0])), va = a[1] || c0, vb = b[1] || c0; return lerp(va, vb, f); } return c0; }
  for (let i = 0; i < COAST.length - 1; i++) {
    if (t <= COAST[i + 1][0]) { const f = (t - COAST[i][0]) / (COAST[i + 1][0] - COAST[i][0]); return lerp(COAST[i][1], COAST[i + 1][1], smooth(clamp(f, 0, 1))); }
  }
  return COAST[COAST.length - 1][1];
}
const YB = [100, 58, 24, 7, 1.2, .15, 0, .15, .12, .04, -1.15, -3.8];
const AMP = [34, 22, 10, 3, .5, 0, 0, 0, 0, 0, 0, 0];
const NODE_COL = ['#2b6535', '#33773b', '#3d893e', '#4c9845', '#5aa84d', '#6db35b', '#555', '#555', '#6fb356', '#e9d8a8', '#d7c38d', '#8c7a58'].map(c => new THREE.Color(c));
const nz = (t0, i) => { const t = t0 >= 100 ? G0 : t0; return Math.sin(t * 37 + i * 1.7) * .55 + Math.sin(t * 83 - i * 2.3 + 1.3) * .3 + Math.sin(t * 151 + i * .9) * .15; };
function lats(t) { const c = coastAt(t); return [-340, -210, -120, -55, -22, -11, 0, 11, Math.max(c - 14, 12), Math.max(c - 2, 13.5), c + 5, c + 60]; }
const nodeY = (t, i) => { const y = YB[i] + nz(t, i) * AMP[i]; return i >= 3 && i <= 5 ? lerp(y, i === 5 ? .15 : .05, flatAt(t)) : y; };
function heightAt(lat, t) {
  const L = lats(t);
  if (lat <= L[0]) return nodeY(t, 0);
  for (let j = 0; j < L.length - 1; j++) {
    if (lat <= L[j + 1]) { const f = (lat - L[j]) / (L[j + 1] - L[j]); return lerp(nodeY(t, j), nodeY(t, j + 1), f); }
  }
  return nodeY(t, L.length - 1);
}
const V = new THREE.Vector3();
function ground(t, lat, out = V) {
  frame(t);
  out.set(F.px + F.rx * lat, heightAt(lat, t), F.pz + F.rz * lat);
  return out;
}
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd = mulberry(20251);

/* ------------------------------------------------------------------ */
/* Renderer + scene                                                    */
/* ------------------------------------------------------------------ */
const canvas = $('#scene');
let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: false, powerPreference: 'high-performance' });
  if (!renderer.getContext()) throw 0;
} catch (e) { renderer = null; root.classList.add('no-webgl'); }

let S = 0;                       /* damped section position */
let tgtS = 0;
let world = null;

if (renderer) {
  let pr = Math.min(devicePixelRatio || 1, isMobile ? 1.5 : 1.75);
  renderer.setPixelRatio(pr);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xf1c397, .006);
  const camera = new THREE.PerspectiveCamera(isMobile ? 62 : 54, 1, .2, 1500);

  /* canvas-drawn textures */
  function tex(w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const glowTex = tex(64, 64, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); r.addColorStop(0, 'rgba(255,230,160,1)'); r.addColorStop(.25, 'rgba(255,200,90,.55)'); r.addColorStop(1, 'rgba(255,170,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  const discTex = tex(128, 128, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.2, 'rgba(255,255,255,1)'); r.addColorStop(.32, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  const cloudTex = tex(256, 96, (g, w, h) => { for (let i = 0; i < 9; i++) { const x = 40 + i * 22 + rnd() * 10, y = 50 + (rnd() - .5) * 20, rr = 22 + rnd() * 18; const r = g.createRadialGradient(x, y, 0, x, y, rr); r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); } });
  const shadowTex = tex(64, 64, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); r.addColorStop(0, 'rgba(0,0,0,.6)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  const taxiTex = tex(512, 248, (g, w, h) => { g.fillStyle = '#ffc53d'; g.fillRect(0, 0, w, h); g.fillStyle = '#0a1f33'; g.textAlign = 'center'; g.font = '800 104px Arial'; g.fillText('MARIUS', w / 2, 104); g.fillRect(70, 126, w - 140, 6); g.font = '800 92px Arial'; g.fillText('TAXI', w / 2, 224); });
  const taxiSideTex = tex(128, 128, (g, w, h) => { g.fillStyle = '#ffc53d'; g.fillRect(0, 0, w, h); g.fillStyle = '#0a1f33'; g.textAlign = 'center'; g.font = '800 34px Arial'; g.fillText('MARIUS', w / 2, 52); g.fillRect(14, 62, w - 28, 3); g.fillText('TAXI', w / 2, 100); });


  /* ---- shared helpers for the extra scenes ---- */
  const anim = [], fairy = [], weatherClouds = [];
  let bowGrp = null;
  let resortMat = null;
  const lm = c => new THREE.MeshLambertMaterial({ color: c });
  function bx(w, h, d, c, x, y, z, parent, mat) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || lm(c)); m.position.set(x, y, z); if (parent) parent.add(m); return m; }
  function cyl(r1, r2, h, c, x, y, z, parent) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 8), lm(c)); m.position.set(x, y, z); parent.add(m); return m; }
  function gp(t, lat) { ground(t, lat); return { x: V.x, y: V.y, z: V.z, yaw: Math.atan2(F.tx, F.tz), rx: F.rx, rz: F.rz, tx: F.tx, tz: F.tz }; }
  /* f = metres forward, i = metres inland (to the left of the road) */
  function offs(c, f, i) { return [c.x + c.tx * f - c.rx * i, c.z + c.tz * f - c.rz * i]; }
  const face = (dx, dz) => Math.atan2(dx, dz);
  function signTex(w, h, l1, l2, bg, fg, ac) {
    return tex(w, h, (g, w_, h_) => {
      g.fillStyle = bg; g.fillRect(0, 0, w_, h_); g.strokeStyle = ac; g.lineWidth = 8; g.strokeRect(6, 6, w_ - 12, h_ - 12);
      g.fillStyle = fg; g.textAlign = 'center';
      const fit = (txt, wt, size) => { let z = size; g.font = wt + ' ' + z + 'px Arial'; const mw = w_ - 36; const m = g.measureText(txt).width; if (m > mw) { z = Math.floor(z * mw / m); g.font = wt + ' ' + z + 'px Arial'; } return z; };
      fit(l1, 800, Math.floor(h_ * (l2 ? .36 : .46))); g.fillText(l1, w_ / 2, l2 ? h_ * .5 : h_ * .64);
      if (l2) { g.fillStyle = ac; fit(l2, 600, Math.floor(h_ * .19)); g.fillText(l2, w_ / 2, h_ * .78); }
    });
  }
  const heartTex = tex(64, 64, g => { g.fillStyle = '#ff5c8a'; g.beginPath(); g.moveTo(32, 56); g.bezierCurveTo(2, 36, 6, 8, 24, 10); g.bezierCurveTo(30, 11, 32, 16, 32, 19); g.bezierCurveTo(32, 16, 34, 11, 40, 10); g.bezierCurveTo(58, 8, 62, 36, 32, 56); g.fill(); });
  const puffTex = tex(64, 64, (g, w, h) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(.5, 'rgba(255,255,255,.4)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  const barTex = tex(128, 192, (g, w, h) => { g.fillStyle = '#4a2a18'; g.fillRect(0, 0, w, h); for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) { g.fillStyle = '#6b3d22'; g.fillRect(8 + x * 38, 8 + y * 46, 34, 40); g.fillStyle = '#8a5230'; g.fillRect(8 + x * 38, 8 + y * 46, 34, 6); g.fillStyle = '#3a2012'; g.fillRect(8 + x * 38, 42 + y * 46, 34, 6); } });
  function person(shirt, pants, skin, o = {}) {
    const g = new THREE.Group();
    if (o.dress) { const sk = new THREE.Mesh(new THREE.ConeGeometry(.4, 1, 14), lm(shirt)); sk.position.y = .55; g.add(sk); }
    else [-.1, .1].forEach(x => bx(.16, .8, .18, pants, x, .4, 0, g));
    bx(.5, .62, .28, shirt, 0, 1.1, 0, g);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(.15, 12, 10), lm(skin)); hd.position.y = 1.6; g.add(hd);
    const hr = new THREE.Mesh(new THREE.SphereGeometry(.165, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), lm(o.hair || '#2b1d14')); hr.position.y = 1.62; g.add(hr);
    const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * .33, 1.38, 0); bx(.11, .56, .11, o.dress ? skin : shirt, 0, -.28, 0, a); g.add(a); return a; });
    if (o.hat) { const h1 = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .03, 14), lm(o.hat)); h1.position.y = 1.73; g.add(h1); const h2 = new THREE.Mesh(new THREE.CylinderGeometry(.14, .16, .12, 12), lm(o.hat)); h2.position.y = 1.79; g.add(h2); }
    g.userData.arms = arms; return g;
  }
  function suitcase(c, s = 1) { const g = new THREE.Group(); bx(.5 * s, .7 * s, .28 * s, c, 0, .35 * s, 0, g); bx(.04, .25 * s, .04, 0x222222, 0, .82 * s, 0, g); return g; }
  function idle(o, y0, ph) { anim.push(time => { o.position.y = y0 + Math.abs(Math.sin(time * 2.1 + ph)) * .02; }); }
  const NOPALM = [[.09, .15], [.36, .43], [.43, .53], [.62, .66], [.69, .73], [.765, .805], [.815, .895], [.725, .775], [.3, .35], [.165, .215], [.42, .48], [.55, .58], [.795, .817], [.90, .935]];

  /* lights */
  const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
  scene.add(hemi);
  const sunL = new THREE.DirectionalLight(0xffffff, 2);
  scene.add(sunL);
  const SUN_AZ = new THREE.Vector3(.55, 0, -.83).normalize();   /* sun sets over the sea, ahead-right */
  const sunDir = new THREE.Vector3();

  /* sky dome */
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunC: { value: new THREE.Color() }, glowI: { value: 1 } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform vec3 top; uniform vec3 mid; uniform vec3 bot; uniform vec3 sunDir; uniform vec3 sunC; uniform float glowI; varying vec3 vDir;
      void main(){ vec3 d = normalize(vDir); float h = clamp(d.y,0.0,1.0);
        vec3 c = mix(bot, mid, smoothstep(0.0,0.16,h)); c = mix(c, top, smoothstep(0.1,0.65,h));
        float g = max(dot(d, normalize(sunDir)),0.0); c += sunC * (pow(g,10.0)*0.32 + pow(g,80.0)*0.55) * glowI;
        gl_FragColor = vec4(c,1.0);
        #include <colorspace_fragment>
      }`
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 24, 16), skyMat);
  sky.renderOrder = -3; scene.add(sky);

  const sunDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: discTex, fog: false, transparent: true, depthWrite: false }));
  sunDisc.renderOrder = -2; scene.add(sunDisc);

  /* stars */
  const sp = [];
  for (let i = 0; i < 650; i++) { const a = rnd() * Math.PI * 2, k = Math.acos(.12 + rnd() * .88), r = 820; sp.push(Math.sin(k) * Math.cos(a) * r, Math.cos(k) * r, Math.sin(k) * Math.sin(a) * r); }
  const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xdfeaff, size: 1.6, sizeAttenuation: false, transparent: true, fog: false, depthWrite: false }));
  stars.renderOrder = -2; scene.add(stars);

  /* clouds */
  const clouds = new THREE.Group(); const cl = [];
  for (let i = 0; i < (isMobile ? 9 : 16); i++) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, fog: false, transparent: true, depthWrite: false }));
    const a = rnd() * Math.PI * 2, r = 330 + rnd() * 220;
    m.position.set(Math.cos(a) * r, 80 + rnd() * 110, Math.sin(a) * r);
    m.scale.set(190 + rnd() * 110, 56 + rnd() * 30, 1); clouds.add(m); cl.push(m);
  }
  scene.add(clouds);
  const RN = isMobile ? 700 : 1500, rpos = new Float32Array(RN * 6);
  for (let i = 0; i < RN; i++) { const x = (rnd() - .5) * 80, y = -6 + rnd() * 40, z = (rnd() - .5) * 80; rpos.set([x, y, z, x - .2, y - 1.5, z + .1], i * 6); }
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rpos, 3));
  const rainMat = new THREE.LineBasicMaterial({ color: 0xd6e4f4, transparent: true, opacity: 0, depthWrite: false, fog: false });
  const rain = new THREE.LineSegments(rainGeo, rainMat); rain.frustumCulled = false; rain.visible = false; scene.add(rain);

  /* ---- ribbon helper ---- */
  function ribbon(segs, nCols, posFn, colFn, mat, tStart = 0, tEnd = 1) {
    const pos = [], col = [], idx = [];
    const full = tStart === 0 && tEnd === 1;
    if (full) segs = Math.round(segs * U);
    for (let s = 0; s <= segs; s++) {
      const uu = lerp(0, U, s / segs), t = full ? tOldOf(uu) : lerp(tStart, tEnd, s / segs);
      if (full) frameU(uu); else frame(t);
      for (let j = 0; j < nCols; j++) {
        const [lat, y] = posFn(t, j);
        pos.push(F.px + F.rx * lat, y, F.pz + F.rz * lat);
        if (colFn) { const c = colFn(t, j); col.push(c.r, c.g, c.b); }
      }
      if (s < segs) for (let j = 0; j < nCols - 1; j++) { const a = s * nCols + j, b = a + 1, c = a + nCols, d = c + 1; idx.push(a, b, c, b, d, c); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    if (colFn) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); scene.add(m); return m;
  }

  /* ---- land ---- */
  ribbon(isMobile ? 480 : 700, 12,
    (t, j) => [lats(t)[j], nodeY(t, j)],
    (t, j) => NODE_COL[j],
    new THREE.MeshLambertMaterial({ vertexColors: true }));

  /* ---- sea ---- */
  const seaMat = new THREE.ShaderMaterial({
    fog: false,
    uniforms: { cA: { value: new THREE.Color() }, cB: { value: new THREE.Color() }, uFog: { value: new THREE.Color() }, uFogD: { value: .006 }, uTime: { value: 0 }, uSpark: { value: 1 }, uSun: { value: new THREE.Color() }, camPos: { value: new THREE.Vector3() }, uLight: { value: 1 } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform vec3 cA; uniform vec3 cB; uniform vec3 uFog; uniform float uFogD; uniform float uTime; uniform float uSpark; uniform vec3 uSun; uniform vec3 camPos; uniform float uLight; varying vec3 vW;
      void main(){ float d = distance(vW, camPos);
        vec3 col = mix(cA, cB, smoothstep(30.0, 260.0, d)) * uLight; col = mix(col, uFog, 0.22);
        float s = sin(vW.x*0.33+uTime*1.1)*sin(vW.z*0.27-uTime*0.8) + sin(vW.x*0.85-uTime*1.6)*sin(vW.z*0.72+uTime*1.2);
        s = pow(max(s*0.5,0.0), 5.0);
        col += uSun * s * uSpark * 0.55 * smoothstep(15.0, 220.0, d);
        float f = 1.0 - exp(-uFogD*uFogD*d*d); col = mix(col, uFog, f);
        gl_FragColor = vec4(col,1.0);
        #include <colorspace_fragment>
      }`
  });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(3200, 5200), seaMat);
  sea.rotation.x = -Math.PI / 2; sea.position.set(0, -1, -1100); scene.add(sea);

  /* shallow water + foam ribbons */
  const shallowMat = new THREE.MeshBasicMaterial({ color: 0x38d6c4, transparent: true, opacity: .55, depthWrite: false });
  ribbon(isMobile ? 300 : 460, 3, (t, j) => { const c = coastAt(t); return [[c + 3, -.97], [c + 22, -.97], [c + 48, -.97]][j]; }, null, shallowMat);
  const foamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6, depthWrite: false });
  ribbon(isMobile ? 300 : 460, 2, (t, j) => { const c = coastAt(t); return [[c + 3.2, -.93], [c + 4.6, -.93]][j]; }, null, foamMat);

  /* ---- road ---- */
  const roadMat = new THREE.MeshLambertMaterial({ color: 0x3a3d44 });
  ribbon(isMobile ? 480 : 700, 2, (t, j) => [[-4, .035], [4, .035]][j], null, roadMat);
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xf2f2ee });
  [-3.5, 3.5].forEach(o => ribbon(isMobile ? 480 : 700, 2, (t, j) => [[o - .09, .05], [o + .09, .05]][j], null, lineMat));
  const dashN = Math.floor(PATH_LEN * U / 7);
  const dashes = new THREE.InstancedMesh(new THREE.BoxGeometry(.2, .02, 2.6), new THREE.MeshBasicMaterial({ color: 0xffc53d }), dashN);
  { const o = new THREE.Object3D(); for (let i = 0; i < dashN; i++) { frameU((i + .5) / dashN * U); o.position.set(F.px, .06, F.pz); o.rotation.set(0, Math.atan2(F.tx, F.tz), 0); o.updateMatrix(); dashes.setMatrixAt(i, o.matrix); } }
  scene.add(dashes);

  /* ---- palms ---- */
  function addPalms(list) {
    const n = list.length;
    const trunkG = new THREE.CylinderGeometry(.13, .26, 1, 6); trunkG.translate(0, .5, 0);
    const frondG = new THREE.ConeGeometry(.5, 3.8, 4); frondG.translate(0, 1.9, 0);
    const trunks = new THREE.InstancedMesh(trunkG, new THREE.MeshLambertMaterial({ color: 0x7b5b3d }), n);
    const fronds = new THREE.InstancedMesh(frondG, new THREE.MeshLambertMaterial({ color: 0x2f8a3f, side: THREE.DoubleSide }), n * 7);
    const o = new THREE.Object3D(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(), top = new THREE.Vector3(), ax = new THREE.Vector3();
    let fi = 0;
    list.forEach((p, i) => {
      const h = p.h, ang = p.ang, lean = p.lean;
      const dx = Math.cos(ang), dz = Math.sin(ang);
      ax.set(dz, 0, -dx);
      q.setFromAxisAngle(ax, lean);
      o.position.set(p.x, p.y, p.z); o.quaternion.copy(q); o.scale.set(1, h, 1); o.updateMatrix(); trunks.setMatrixAt(i, o.matrix);
      top.set(0, 1, 0).applyQuaternion(q).multiplyScalar(h).add(o.position);
      for (let k = 0; k < 7; k++) {
        const a = k / 7 * Math.PI * 2 + rnd() * .5, e = .5 - rnd() * .85;
        d.set(Math.cos(e) * Math.cos(a), Math.sin(e), Math.cos(e) * Math.sin(a));
        o.position.copy(top); o.quaternion.setFromUnitVectors(up, d); o.scale.set(1, .85 + rnd() * .5, .3); o.updateMatrix(); fronds.setMatrixAt(fi++, o.matrix);
      }
    });
    scene.add(trunks, fronds);
  }
  const palms = [];
  function palmAt(t, lat, leanTo) {
    ground(t, lat);
    const toSea = Math.atan2(F.rz, F.rx);
    palms.push({ x: V.x, y: V.y, z: V.z, h: 6 + rnd() * 5, ang: leanTo ? toSea + (rnd() - .5) * .8 : rnd() * 6.28, lean: (leanTo ? .18 + rnd() * .22 : rnd() * .12) });
  }
  const PN = Math.round((isMobile ? 70 : 150) * LS);
  for (let i = 0; i < PN; i++) {
    const t = .01 + rnd() * .97, c = coastAt(t);
    if (rnd() < .6) { if (!((t > .765 && t < .805) || (t > .305 && t < .35))) palmAt(t, c - 3 - rnd() * 9, true); }
    else if (!NOPALM.some(z => t > z[0] && t < z[1])) palmAt(t, (rnd() < .5 ? -1 : 1) * (8.5 + rnd() * 4), false);
  }
  /* guard: never inside road, never in the sea */
  for (let i = palms.length - 1; i >= 0; i--) if (palms[i].y < -.3) palms.splice(i, 1);
  addPalms(palms);

  /* ---- hill trees ---- */
  {
    const n = Math.round((isMobile ? 160 : 380) * LS);
    const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ color: 0xffffff }), n);
    const o = new THREE.Object3D(), c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const t = rnd(), lat = -(26 + Math.pow(rnd(), .8) * 190);
      if (inZone(t) && lat > -80) { i--; continue; }
      ground(t, lat);
      const s = 2.5 + rnd() * 4;
      o.position.set(V.x, V.y + s * .7, V.z); o.scale.set(s, s * (1 + rnd() * .6), s); o.rotation.set(rnd(), rnd() * 6, rnd()); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
      c.setHSL(.27 + rnd() * .06, .5, .16 + rnd() * .1); im.setColorAt(i, c);
    }
    scene.add(im);
  }

  /* ---- town houses (stop 2) ---- */
  {
    const n = Math.round((isMobile ? 46 : 84) * LS);
    const body = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), new THREE.MeshLambertMaterial({ color: 0xffffff }), n);
    const roofG = new THREE.ConeGeometry(.72, 1, 4); roofG.rotateY(Math.PI / 4); roofG.translate(0, .5, 0);
    const roof = new THREE.InstancedMesh(roofG, new THREE.MeshLambertMaterial({ color: 0xffffff }), n);
    const pal = ['#ff8fa3', '#ffd166', '#4cc9c0', '#ff9f68', '#f4f1ea', '#7fb7ff', '#b8e986'].map(c => new THREE.Color(c));
    const rpal = ['#b5453a', '#2e5e8c', '#6b6f73', '#8a3b3b'].map(c => new THREE.Color(c));
    const o = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const t = .225 + rnd() * .075, c = coastAt(t);
      const side = rnd() < .5 ? 1 : -1;
      const lat = side > 0 ? 12 + rnd() * Math.max(2, c - 26) : -(13 + rnd() * 28);
      ground(t, lat);
      if (V.y < -.2) { i--; continue; }
      const w = 3.6 + rnd() * 3, d = 3.6 + rnd() * 3, h = 2.6 + rnd() * 2.2, rh = 1.6 + rnd() * 1.2;
      const yaw = Math.atan2(F.tx, F.tz) + (rnd() < .3 ? .3 * (rnd() - .5) : 0);
      o.position.set(V.x, V.y, V.z); o.rotation.set(0, yaw, 0); o.scale.set(w, h, d); o.updateMatrix(); body.setMatrixAt(i, o.matrix); body.setColorAt(i, pal[(rnd() * pal.length) | 0]);
      o.position.y = V.y + h; o.scale.set(w * 1.12, rh, d * 1.12); o.updateMatrix(); roof.setMatrixAt(i, o.matrix); roof.setColorAt(i, rpal[(rnd() * rpal.length) | 0]);
    }
    scene.add(body, roof);
  }

  /* pier + boats */
  const boats = [];
  {
    const t = .3, c = coastAt(t); ground(t, c + 14); frame(t);
    const pier = new THREE.Mesh(new THREE.BoxGeometry(3.2, .4, 42), new THREE.MeshLambertMaterial({ color: 0x8a6a48 }));
    pier.position.set(V.x, -.55, V.z); pier.rotation.y = Math.atan2(F.rx, F.rz); scene.add(pier);
    const hullM = [0xffffff, 0x1d4ed8, 0xff6b57, 0xffc53d].map(c => new THREE.MeshLambertMaterial({ color: c }));
    const sailM = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    for (let i = 0; i < 7; i++) {
      const g = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(1.6, .7, 5), hullM[i % 4]); hull.position.y = .1; g.add(hull);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, 6, 5), new THREE.MeshLambertMaterial({ color: 0xdddddd })); mast.position.y = 3.3; g.add(mast);
      if (i % 2 === 0) { const tri = new THREE.Mesh(new THREE.BufferGeometry(), sailM); tri.geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 6, 0, 0, .8, 0, 0, .8, -2.6], 3)); tri.geometry.computeVertexNormals(); g.add(tri); }
      const tt = .24 + rnd() * .06; ground(tt, coastAt(tt) + 14 + rnd() * 26);
      g.position.set(V.x, -.8, V.z); g.rotation.y = rnd() * 6; g.userData = { ph: rnd() * 6, y: -.8 }; scene.add(g); boats.push(g);
    }
  }

  /* ---- stop 1: airport arrivals ---- */
  const AP = .108;
  const plane = new THREE.Group();
  {
    const c = gp(.118, -28);
    const term = new THREE.Group(); term.position.set(c.x, c.y, c.z); term.rotation.y = c.yaw; scene.add(term);
    const glassEm = new THREE.MeshLambertMaterial({ color: 0x1b3a55, emissive: 0x16405e });
    bx(14, 7, 66, 0xf2efe9, 0, 3.5, 0, term);
    bx(.4, 2.8, 62, 0, -7.1, 2.4, 0, term, glassEm);
    bx(16, .5, 68, 0x2f3b46, -1, 7.25, 0, term);
    bx(13, .35, 36, 0xf8f8f4, -13.5, 4.9, -8, term);
    [-25, -10, 5].forEach(z => cyl(.22, .22, 4.8, 0xdedad0, -19.6, 2.4, z, term));
    const board = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.2), new THREE.MeshBasicMaterial({ map: signTex(512, 128, 'HEWANORRA · UVF', 'International arrivals', '#0a1f33', '#ffffff', '#ffc53d') }));
    board.position.set(-7.5, 5.9, -15); board.rotation.y = -Math.PI / 2; term.add(board);
    cyl(1.2, 1.6, 22, 0xe8e4dc, 2, 11, 42, term);
    const cab = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.1, 3.2, 12), glassEm); cab.position.set(2, 23.6, 42); term.add(cab);
    ribbon(30, 2, (tt, j) => [[-4.4, .06], [-21, .06]][j], null, lm(0x9a9da3), .088, .15);
    ribbon(30, 2, (tt, j) => [[-4.4, .075], [-4.9, .075]][j], null, new THREE.MeshBasicMaterial({ color: 0xfff1c0 }), .088, .15);

    /* people at the kerb: driver with name sign, arriving couple, luggage */
    const ct = gp(AP, 0), ry = face(ct.rx, ct.rz);
    const put = (o, f, i, rot) => { const [x, z] = offs(ct, f, i); o.position.set(x, .07, z); o.rotation.y = rot; scene.add(o); return o; };
    const drv = person('#1d4ed8', '#1b2430', '#8d5524', { hair: '#111' });
    drv.userData.arms.forEach(a => (a.rotation.x = -1.15));
    const sg = new THREE.Group();
    cyl(.02, .02, 1.6, 0x333333, 0, 1.05, .4, sg);
    const sb = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .9), new THREE.MeshBasicMaterial({ map: signTex(256, 154, 'WELCOME', 'to Saint Lucia', '#ffffff', '#0a1f33', '#18b7a6'), side: THREE.DoubleSide }));
    sb.position.set(0, 1.55, .42); sg.add(sb); drv.add(sg);
    put(drv, 2.8, 7.4, ry); idle(drv, .07, 0);
    const man = person('#f4f1ea', '#c9b79c', '#e0ac69', { hair: '#5b3a1e' });
    const wom = person('#ff8fa3', 0, '#f1c9a5', { dress: true, hair: '#3a2a1a', hat: '#f3e3b5' });
    put(man, -.2, 8.9, ry + .3); put(wom, -1.3, 9, ry + .15); idle(man, .07, 1.3); idle(wom, .07, 2.4);
    put(suitcase('#c4372b'), -2.7, 9.6, ry - .3); put(suitcase('#1d4ed8', 1.1), -3.6, 8.7, ry + .2); put(suitcase('#ffc53d', .85), -2.2, 8.4, ry);

    /* plane circling over the bay */
    const wm = lm(0xffffff), bm = lm(0x1d4ed8);
    const fus = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, 7, 10), wm); fus.rotation.x = Math.PI / 2; plane.add(fus);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(.55, 1.5, 10), wm); nose.rotation.x = -Math.PI / 2; nose.position.z = -4.2; plane.add(nose);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(10, .14, 1.5), wm); wing.position.z = .3; plane.add(wing);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(.14, 1.5, 1.3), bm); fin.position.set(0, .9, 3.1); plane.add(fin);
    const stab = new THREE.Mesh(new THREE.BoxGeometry(3.2, .1, .8), wm); stab.position.z = 3.2; plane.add(stab);
    plane.scale.setScalar(1.7); scene.add(plane);
  }
  const planeC = new THREE.Vector3();
  ground(.125, 80, planeC);

  /* ---- Pitons (stop 3) ---- */
  const birds = [];
  const pitonC = new THREE.Vector3();
  {
    function piton(R, H, seed) {
      const g = new THREE.ConeGeometry(R, H, 30, 18, true); g.translate(0, H / 2, 0);
      const p = g.attributes.position, cols = [];
      const r = mulberry(seed), ph = r() * 6;
      const cA = new THREE.Color('#123d22'), cB = new THREE.Color('#25692f'), cC = new THREE.Color('#4a8f3e'), rock = new THREE.Color('#7b7a68'), c = new THREE.Color();
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), f = y / H;
        const n = 1 + Math.sin(a * 5 + f * 7 + ph) * .08 + Math.sin(a * 11 - f * 13) * .05 + Math.sin(a * 3 + ph) * .06 + Math.sin(a * 17 + f * 4) * .035 * f;
        p.setX(i, x * n); p.setZ(i, z * n);
        /* steeper summit */
        const cur = 1 - Math.pow(f, 2.2) * .0; p.setY(i, y * cur);
        c.copy(cA).lerp(cB, smooth(clamp(f * 1.5, 0, 1))).lerp(cC, smooth(clamp((f - .55) * 2, 0, 1)));
        const streak = Math.sin(a * 22 + f * 3) * .5 + .5; c.multiplyScalar(.7 + streak * .5 + Math.sin(a * 41 + f * 9) * .08);
        if (f > .88 && Math.sin(a * 6 + ph) > .3) c.lerp(rock, .45);
        cols.push(c.r, c.g, c.b);
      }
      g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.computeVertexNormals();
      return new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
    }
    const gros = piton(40, 112, 3), petit = piton(32, 96, 8);
    ground(.545, 118, pitonC); gros.position.set(pitonC.x, -6, pitonC.z);
    { const q = gp(.545, 118); petit.position.set(q.x + q.tx * 80 - q.rx * 14, -6, q.z + q.tz * 80 - q.rz * 14); }
    scene.add(gros, petit);
    pitonC.set((gros.position.x + petit.position.x) / 2, 70, (gros.position.z + petit.position.z) / 2);
    /* birds */
    const bm = new THREE.MeshBasicMaterial({ color: 0x1b2530, side: THREE.DoubleSide });
    const bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .5, -1.5, .25, -.05, 0, 0, -.5, 0, 0, .5, 0, 0, -.5, 1.5, .25, -.05], 3));
    for (let i = 0; i < 8; i++) { const b = new THREE.Mesh(bg, bm); b.userData = { r: 55 + rnd() * 60, a: rnd() * 6.28, s: .25 + rnd() * .2, y: 40 + rnd() * 55, ph: rnd() * 6 }; scene.add(b); birds.push(b); }
  }

  /* ---- viewpoint: banana plants + fence (stop 4) ---- */
  {
    const n = 22;
    const stemG = new THREE.CylinderGeometry(.12, .2, 3, 6); stemG.translate(0, 1.5, 0);
    const stems = new THREE.InstancedMesh(stemG, new THREE.MeshLambertMaterial({ color: 0x6f9a3d }), n);
    const leafG = new THREE.BoxGeometry(.9, .03, 3.2); leafG.translate(0, 0, 1.6);
    const leaves = new THREE.InstancedMesh(leafG, new THREE.MeshLambertMaterial({ color: 0x3f9b3b, side: THREE.DoubleSide }), n * 6);
    const o = new THREE.Object3D(); let li = 0;
    for (let i = 0; i < n; i++) {
      const t = .82 + rnd() * .04; ground(t, -(11 + rnd() * 7));
      o.position.set(V.x, V.y, V.z); o.rotation.set(0, 0, 0); o.scale.set(1, .9 + rnd() * .7, 1); o.updateMatrix(); stems.setMatrixAt(i, o.matrix);
      const top = V.y + 3 * o.scale.y;
      for (let k = 0; k < 6; k++) { o.position.set(V.x, top, V.z); o.rotation.set(-(.3 + rnd() * .5), k / 6 * 6.28 + rnd() * .5, 0, 'YXZ'); o.scale.set(1, 1, .8 + rnd() * .5); o.updateMatrix(); leaves.setMatrixAt(li++, o.matrix); }
    }
    scene.add(stems, leaves);
    /* fence posts + rail on ocean side of the pull-off */
    const pn = 20, posts = new THREE.InstancedMesh(new THREE.BoxGeometry(.18, 1.1, .18).translate(0, .55, 0), new THREE.MeshLambertMaterial({ color: 0x8a6a48 }), pn);
    for (let i = 0; i < pn; i++) { const t = .828 + i * .0016; ground(t, 9.5); o.position.set(V.x, V.y, V.z); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); o.updateMatrix(); posts.setMatrixAt(i, o.matrix); }
    scene.add(posts);
    ribbon(20, 2, (t, j) => [[9.5, .95], [9.5, 1.05]][j], null, new THREE.MeshLambertMaterial({ color: 0x8a6a48, side: THREE.DoubleSide }), .828, .828 + 19 * .0016);
  }

  /* ---- beach (stop 5): umbrellas, lamps ---- */
  {
    const n = 7, o = new THREE.Object3D();
    const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(.04, .04, 2.4, 5).translate(0, 1.2, 0), new THREE.MeshLambertMaterial({ color: 0xdddddd }), n);
    const tops = new THREE.InstancedMesh(new THREE.ConeGeometry(1.6, .6, 8).translate(0, 2.55, 0), new THREE.MeshLambertMaterial({ color: 0xffffff }), n);
    for (let i = 0; i < n; i++) {
      const t = .93 + rnd() * .04; ground(t, coastAt(t) - 5 - rnd() * 4);
      o.position.set(V.x, V.y, V.z); o.rotation.set(0, 0, (rnd() - .5) * .15); o.updateMatrix(); poles.setMatrixAt(i, o.matrix); tops.setMatrixAt(i, o.matrix); tops.setColorAt(i, new THREE.Color(i % 2 ? '#ff6b57' : '#fff4df'));
    }
    scene.add(poles, tops);
  }
  /* ---- stop 3: resort arrival ---- */
  {
    const c = gp(.385, -44);
    const rg = new THREE.Group(); rg.position.set(c.x, c.y, c.z); rg.rotation.y = c.yaw; scene.add(rg);
    const w = (x, z) => offs(c, z, x);
    const drawWin = lit => (g, w_, h_) => { g.fillStyle = lit ? '#000' : '#f3e8d2'; g.fillRect(0, 0, w_, h_); const r = mulberry(7); for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) { const on = r() < .55; if (lit) { if (on) { g.fillStyle = '#ffd9a0'; g.fillRect(8 + x * 30, 10 + y * 40, 20, 26); } } else { g.fillStyle = '#7fa6c4'; g.fillRect(8 + x * 30, 10 + y * 40, 20, 26); g.fillStyle = '#e9dfca'; g.fillRect(8 + x * 30, 22 + y * 40, 20, 2); } } };
    resortMat = new THREE.MeshLambertMaterial({ map: tex(128, 128, drawWin(false)), emissiveMap: tex(128, 128, drawWin(true)), emissive: 0xffffff, emissiveIntensity: .3 });
    [[-17, 16, 11], [0, 16, 13], [17, 16, 11]].forEach(([z, len, h]) => { bx(14, h, len, 0xffffff, 0, h / 2, z, rg, resortMat); bx(14.8, .6, len + .8, 0x4a4f55, 0, h + .3, z, rg); });
    bx(11, .5, 10, 0xffffff, -11.5, 5.2, 0, rg);
    [[-16.5, -4.5], [-16.5, 4.5], [-7, -4.5], [-7, 4.5]].forEach(([x, z]) => cyl(.35, .35, 5, 0xf4f0e6, x, 2.5, z, rg));
    bx(.3, 3.6, 6, 0, -7.1, 1.8, 0, rg, new THREE.MeshLambertMaterial({ color: 0x1b3a55, emissive: 0x16405e }));
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.8), new THREE.MeshBasicMaterial({ map: signTex(512, 115, 'RESORT & SPA', 0, '#12304d', '#ffffff', '#ffc53d') }));
    sg.position.set(-17.3, 6.3, 0); sg.rotation.y = -Math.PI / 2; rg.add(sg);
    bx(22, .06, 7.5, 0x4b4e54, -28, .07, 0, rg); bx(10, .06, 16, 0x5a5d63, -22, .075, 0, rg);
    bx(18, .08, 12, 0xe9dcc0, -24, .06, 18, rg);
    bx(13, .1, 8, 0, -24, .12, 18, rg, new THREE.MeshLambertMaterial({ color: 0x38d6c4, emissive: 0x0d6b66 }));
    for (let i = 0; i < 5; i++) bx(.8, .25, 2, i % 2 ? 0xffd166 : 0xffffff, -29 + i * 2.4, .3, 13.2, rg);
    /* palms and lights */
    const rp = [];
    [[-35, -9], [-35, 10], [-35, 22], [-14, 11], [-14, -11], [-26, 27], [-30, -22]].forEach(([x, z]) => { const [px, pz] = w(x, z); rp.push({ x: px, y: c.y, z: pz, h: 6 + rnd() * 3, ang: rnd() * 6.28, lean: .06 + rnd() * .08 }); });
    addPalms(rp);
    for (let x = -38; x <= -18; x += 2.5) [-4.1, 4.1].forEach(z => { const [px, pz] = w(x, z); fairy.push(px, .55, pz); });
    /* bellhop with cart */
    const bh = person('#c4372b', '#1b2430', '#6b4226'); const [bxp, bzp] = w(-14.6, 3.2); bh.position.set(bxp, c.y + .07, bzp); bh.rotation.y = face(c.rx, c.rz) + .4; scene.add(bh); idle(bh, c.y + .07, .7);
    const cart = new THREE.Group(); bx(1.3, .08, .8, 0xc8a24a, 0, .45, 0, cart); bx(.06, 1.2, .06, 0xc8a24a, -.6, 1, 0, cart); bx(.06, 1.2, .06, 0xc8a24a, .6, 1, 0, cart);
    const s1 = suitcase('#1d4ed8', 1.1); s1.position.set(-.3, .5, 0); cart.add(s1); const s2 = suitcase('#ffc53d', .9); s2.position.set(.35, .5, 0); cart.add(s2);
    const [cxp, czp] = w(-15.8, 3.8); cart.position.set(cxp, c.y + .05, czp); cart.rotation.y = face(c.tx, c.tz) + Math.PI / 2; scene.add(cart);
  }

  /* ---- stop 5: Sulphur Springs, the drive-in volcano ---- */
  {
    const cv = gp(.635, -42);
    const wv = (f, i) => offs(cv, f, i);
    const fg = new THREE.CircleGeometry(30, 48); fg.rotateX(-Math.PI / 2);
    { const p = fg.attributes.position, cols = [], a = new THREE.Color('#a39c88'), y = new THREE.Color('#d7c24a'), gr = new THREE.Color('#5aa84d'), c = new THREE.Color();
      for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getZ(i)) / 30, an = Math.atan2(p.getZ(i), p.getX(i)); const n = Math.sin(an * 5 + r * 9) * .5 + .5; c.copy(a).lerp(y, n * .55 * (1 - r * .4)); if (r > .8) c.lerp(gr, (r - .8) / .2); cols.push(c.r, c.g, c.b); }
      fg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); }
    const fl = new THREE.Mesh(fg, new THREE.MeshLambertMaterial({ vertexColors: true })); fl.position.set(cv.x, cv.y + .08, cv.z); scene.add(fl);
    const pools = [[-8, -6, 5], [6, -9, 4.2], [3, 7, 5.5], [-13, 6, 3.4], [13, 9, 3.2], [-3, -1, 3]];
    const rimM = lm(0x8a7f6a), mudM = new THREE.MeshStandardMaterial({ color: 0x4f4a44, roughness: .25, metalness: .1 });
    const bubG = new THREE.SphereGeometry(1, 10, 8), bubM = new THREE.MeshStandardMaterial({ color: 0x6e6760, roughness: .3 });
    pools.forEach(([f, i, r], pi) => {
      const [px, pz] = wv(f, i);
      const rim = new THREE.Mesh(new THREE.CircleGeometry(r * 1.18, 28), rimM); rim.rotation.x = -Math.PI / 2; rim.position.set(px, cv.y + .11, pz); scene.add(rim);
      const mud = new THREE.Mesh(new THREE.CircleGeometry(r, 28), mudM); mud.rotation.x = -Math.PI / 2; mud.position.set(px, cv.y + .13, pz); scene.add(mud);
      for (let b = 0; b < 4; b++) {
        const m = new THREE.Mesh(bubG, bubM), a = rnd() * 6.28, d = rnd() * r * .7, ph = rnd(), sp = .35 + rnd() * .3, sz = .22 + rnd() * .35;
        const bxp = px + Math.cos(a) * d, bzp = pz + Math.sin(a) * d; scene.add(m);
        anim.push(time => { const u = (time * sp + ph) % 1, s = u < .78 ? u / .78 : Math.max(0, 1 - (u - .78) / .1); m.visible = s > .02; m.scale.setScalar(Math.max(.001, s * sz)); m.position.set(bxp, cv.y + .14 + s * sz * .3, bzp); });
      }
      for (let s = 0; s < 3; s++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, transparent: true, depthWrite: false, opacity: 0 })), ph = rnd(), ox = (rnd() - .5) * r;
        scene.add(sp);
        anim.push(time => { const u = (time * .1 + ph) % 1; sp.position.set(px + ox + u * 4, cv.y + .6 + u * 13, pz); const sc = 3 + u * 8; sp.scale.set(sc, sc, 1); sp.material.opacity = Math.sin(Math.min(u * 6, 1) * 1.57) * (1 - u) * .5; });
      }
    });
    const rc = ['#d6bf3b', '#8b8678', '#e6dca0', '#a39c88'].map(x => new THREE.Color(x));
    { const n = 30, im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), lm(0xffffff), n), o = new THREE.Object3D();
      for (let i = 0; i < n; i++) { const a = rnd() * 6.28, d = 9 + rnd() * 18, [x, z] = wv(Math.cos(a) * d, Math.sin(a) * d), s = .5 + rnd() * 1.6; o.position.set(x, cv.y + s * .3, z); o.scale.set(s * 1.3, s * .8, s); o.rotation.set(rnd(), rnd() * 6, rnd()); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, rc[(rnd() * 4) | 0]); }
      scene.add(im); }
    /* scarred caldera wall behind */
    { const R = 58, H = 44, g = new THREE.ConeGeometry(R, H, 28, 12, true); g.translate(0, H / 2, 0);
      const p = g.attributes.position, cols = [], c = new THREE.Color(), a = new THREE.Color('#4d6b3a'), b = new THREE.Color('#8a8458'), y = new THREE.Color('#c9b84a');
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), yy = p.getY(i), z = p.getZ(i), an = Math.atan2(z, x), f = yy / H; const n = 1 + Math.sin(an * 5 + f * 6) * .08 + Math.sin(an * 11 - f * 9) * .05; p.setX(i, x * n); p.setZ(i, z * n); c.copy(a).lerp(b, smooth(clamp(f * 1.6, 0, 1))); const sc = Math.sin(an * 7 + 2) * .5 + .5; c.lerp(y, sc * smooth(clamp((f - .25) * 2, 0, 1)) * .8); cols.push(c.r, c.g, c.b); }
      g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); const q = gp(.635, -128); m.position.set(q.x, q.y - 2, q.z); scene.add(m); }
    /* boardwalk + sign */
    const wk = gp(.635, -17.5); const walk = bx(2.8, .14, 25, 0x8a6a48, 0, .1, 0, null); walk.position.set(wk.x, wk.y + .1, wk.z); walk.rotation.y = Math.atan2(wk.rx, wk.rz); scene.add(walk);
    const sgp = gp(.628, -6.6); const post = cyl(.08, .08, 2.6, 0x6b4f33, 0, 1.3, 0, new THREE.Group()); post.parent = null; post.position.set(sgp.x, sgp.y + 1.3, sgp.z); scene.add(post);
    const sgn = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.5), new THREE.MeshBasicMaterial({ map: signTex(512, 182, 'SULPHUR SPRINGS', 'The drive-in volcano', '#4b3b22', '#ffffff', '#ffc53d'), side: THREE.DoubleSide })); sgn.position.set(sgp.x, sgp.y + 2.4, sgp.z); sgn.rotation.y = face(sgp.rx, sgp.rz); scene.add(sgn);
    /* two people covered in mud */
    [[10.6, -9.4, .5], [6.5, -13.8, 2.2]].forEach(([f, i, r], k) => { const pr = person('#9b8f80', '#9b8f80', '#9b8f80', { hair: '#7a6f60' }); const [x, z] = wv(f, i); pr.position.set(x, cv.y + .1, z); pr.rotation.y = face(cv.rx, cv.rz) + r; pr.userData.arms.forEach((a, j) => (a.rotation.z = (j ? -1 : 1) * .5)); scene.add(pr); idle(pr, cv.y + .1, k * 1.7); });
  }

  /* ---- stop 6: cocoa estate ---- */
  {
    const cc = gp(.715, -46);
    const hg = new THREE.Group(); hg.position.set(cc.x, cc.y, cc.z); hg.rotation.y = cc.yaw; scene.add(hg);
    bx(10, 5, 16, 0xb98a5a, 0, 2.5, 0, hg);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(.72, 1, 4).rotateY(Math.PI / 4), lm(0xa33a2c)); roof.scale.set(11.2, 3.4, 18); roof.position.y = 6.7; hg.add(roof);
    bx(4, .3, 16, 0x7b5b3d, -7, .15, 0, hg); bx(4.6, .2, 16.6, 0xa33a2c, -7.2, 3.6, 0, hg);
    for (let z = -6; z <= 6; z += 3) cyl(.14, .14, 3.4, 0x6b4f33, -8.9, 1.8, z, hg);
    [-5, 5].forEach(z => bx(.1, 1.3, 1.6, 0x2a2f33, -5.05, 2.6, z, hg)); bx(.1, 2.4, 1.3, 0x5a3a22, -5.05, 1.3, 0, hg);
    const sgn = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), new THREE.MeshBasicMaterial({ map: signTex(512, 128, 'CACAO ESTATE', 'Tree-to-bar tours', '#3a2012', '#ffffff', '#ffc53d') })); sgn.position.set(-9.4, 4.5, 0); sgn.rotation.y = -Math.PI / 2; hg.add(sgn);
    /* cocoa trees in rows */
    const rows = [-13, -19, -25, -30], pts = [];
    rows.forEach(lat => { const dt = 5 / PATH_LEN; for (let t = .689; t < .742; t += dt) { if (Math.abs((t - .715) * PATH_LEN) < 3.5) continue; pts.push([t + (rnd() - .5) * .0008, lat + (rnd() - .5) * 1.2]); } });
    const n = pts.length, o = new THREE.Object3D(), col = new THREE.Color();
    const tr = new THREE.InstancedMesh(new THREE.CylinderGeometry(.12, .17, 1, 6).translate(0, .5, 0), lm(0x6b4a2e), n);
    const cn = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), lm(0xffffff), n);
    const pd = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), lm(0xffffff), n * 7);
    const pc = ['#f2b705', '#e8741a', '#c4372b', '#7aa33a', '#f2b705'].map(x => new THREE.Color(x)); let pi = 0;
    pts.forEach(([t, lat], i) => {
      ground(t, lat); const x = V.x, y = V.y, z = V.z;
      o.position.set(x, y, z); o.rotation.set(0, 0, 0); o.scale.set(1, 2.4, 1); o.updateMatrix(); tr.setMatrixAt(i, o.matrix);
      o.position.set(x, y + 3.1, z); o.scale.set(1.9, 1.3, 1.9); o.updateMatrix(); cn.setMatrixAt(i, o.matrix); col.setHSL(.3 + rnd() * .05, .55, .2 + rnd() * .08); cn.setColorAt(i, col);
      for (let k = 0; k < 7; k++) { const a = rnd() * 6.28; o.position.set(x + Math.cos(a) * .22, y + 1.1 + rnd() * 1.3, z + Math.sin(a) * .22); o.scale.set(.13, .22, .13); o.rotation.set(rnd() * .4, 0, rnd() * .4); o.updateMatrix(); pd.setMatrixAt(pi, o.matrix); pd.setColorAt(pi++, pc[(rnd() * 5) | 0]); }
    });
    pd.count = pi; scene.add(tr, cn, pd);
    /* drying trays */
    [-5.5, 0, 5.5].forEach(z => { bx(2.4, .5, 4.6, 0x8a6a48, -12.5, .25, z, hg); bx(2.0, .12, 4.2, 0x4a2e1d, -12.5, .56, z, hg); });
    /* dirt path from the road */
    const pth = gp(.715, -21); const dirt = bx(4, .05, 34, 0x8a6a48, 0, 0, 0, null); dirt.position.set(pth.x, pth.y + .06, pth.z); dirt.rotation.y = Math.atan2(pth.rx, pth.rz); scene.add(dirt);
    /* the giant chocolate bar at the roadside */
    { const g = gp(.707, -7.2), bar = new THREE.Group(); const side = lm(0x4a2a18), fr = new THREE.MeshLambertMaterial({ map: barTex });
      const m = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.2, .45), [side, side, side, side, fr, fr]); m.position.y = 2.3; bar.add(m);
      bx(2.24, .9, .5, 0xffc53d, 0, 4.0, 0, bar); cyl(.1, .1, .7, 0x6b4f33, -.7, .35, 0, bar); cyl(.1, .1, .7, 0x6b4f33, .7, .35, 0, bar);
      bar.position.set(g.x, g.y, g.z); bar.rotation.y = face(g.rx, g.rz); scene.add(bar); anim.push(time => { bar.rotation.y = face(g.rx, g.rz) + Math.sin(time * .9) * .12; bar.position.y = g.y + Math.sin(time * 1.4) * .06; }); }
    /* pickers */
    [[-16, 3.5, '#3f7d2f'], [-22, -4, '#c4372b']].forEach(([lat, f, sh], k) => { const [x, z] = offs(gp(.715, 0), f, -lat); const pr = person(sh, '#5a4a38', '#6b4226', { hat: '#e0c070' }); pr.position.set(x, 0, z); pr.rotation.y = face(cc.rx, cc.rz) + (k ? 2.4 : .6); scene.add(pr); idle(pr, ground(.715, lat).y, k * 2.1); });
  }

  /* ---- stop 7: honeymoon cabana on the beach ---- */
  const honeyG = new THREE.Group();
  {
    const hc = gp(.785, 25);
    const cg = new THREE.Group(); cg.position.set(hc.x, hc.y, hc.z); cg.rotation.y = hc.yaw; scene.add(cg);
    const w = (x, z) => offs(hc, z, x);
    [[-2.8, -2.8], [-2.8, 2.8], [2.8, -2.8], [2.8, 2.8]].forEach(([x, z]) => cyl(.08, .08, 3.4, 0xffffff, x, 1.7, z, cg));
    bx(6.4, .18, 6.4, 0xffffff, 0, 3.5, 0, cg);
    const cm = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: .6, side: THREE.DoubleSide });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3), cm); back.position.set(2.8, 1.9, 0); back.rotation.y = Math.PI / 2; cg.add(back);
    [-2.8, 2.8].forEach(z => { const s = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3), cm); s.position.set(0, 1.9, z); cg.add(s); });
    bx(3.6, .45, 2.8, 0xfaf7f0, .3, .5, 0, cg);
    [[1.5, -.7, 0xff9fb6], [1.5, .7, 0xffffff], [1.5, 0, 0xff5c8a]].forEach(([x, z, c]) => bx(.5, .25, .8, c, x, .85, z, cg));
    [[-1.8, 2], [-1.8, -2]].forEach(([x, z]) => { cyl(.1, .1, .4, 0xffe0a0, x, .2, z, cg); });
    /* roof-edge fairy lights */
    for (let k = 0; k <= 24; k++) { const u = k / 24 * 4, e = Math.floor(u) % 4, f = u - Math.floor(u); const pts = [[-3.2, -3.2], [-3.2, 3.2], [3.2, 3.2], [3.2, -3.2]]; const a = pts[e], b = pts[(e + 1) % 4]; const [x, z] = w(lerp(a[0], b[0], f), lerp(a[1], b[1], f)); fairy.push(x, hc.y + 3.35 - Math.sin(f * Math.PI) * .25, z); }
    /* swags to two palms */
    const hp = [];
    [-7, 7].forEach(z => { const [px, pz] = w(-7, z); hp.push({ x: px, y: hc.y, z: pz, h: 7.5, ang: Math.atan2(hc.rz, hc.rx), lean: .2 }); for (let k = 0; k <= 14; k++) { const f = k / 14, [x, zz] = w(lerp(-3.2, -7, f), lerp(z > 0 ? 3.2 : -3.2, z, f)); fairy.push(x, hc.y + lerp(3.4, 5.4, f) - Math.sin(f * Math.PI) * .6, zz); } });
    addPalms(hp);
    /* petal trail from the taxi to the cabana */
    { const n = 150, im = new THREE.InstancedMesh(new THREE.PlaneGeometry(.22, .14).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide }), n), o = new THREE.Object3D();
      const pc = ['#ff5c8a', '#ffd1dc', '#ffffff', '#c4372b', '#ff9fb6'].map(x => new THREE.Color(x));
      for (let i = 0; i < n; i++) { const u = rnd(), lat = lerp(.4, 22.5, u) + (rnd() - .5) * 1.8, t = lerp(.775, .785, u) + (rnd() - .5) * 2.4 / PATH_LEN; ground(t, lat); o.position.set(V.x, V.y + .1, V.z); o.rotation.set(0, rnd() * 6.28, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, pc[(rnd() * 5) | 0]); }
      scene.add(im); }
    /* lanterns along the trail */
    for (let k = 0; k < 8; k++) { const u = (k + .5) / 8, g = gp(lerp(.776, .784, u), lerp(2.4, 21, u) + (k % 2 ? 1.6 : -1.6)); const l = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .4, 8), new THREE.MeshBasicMaterial({ color: 0xffe0a0 })); l.position.set(g.x, g.y + .25, g.z); scene.add(l); fairy.push(g.x, g.y + .5, g.z); }
    /* the couple, watching the sea */
    const man = person('#1f2a44', '#1f2a44', '#c68642', { hair: '#111' }), wom = person('#ffffff', 0, '#f1c9a5', { dress: true, hair: '#3a2a1a' });
    const [mx, mz] = w(-4.4, -.35), [wx, wz] = w(-4.4, .45), fy = face(hc.rx, hc.rz);
    man.position.set(mx, hc.y + .07, mz); man.rotation.y = fy; wom.position.set(wx, hc.y + .07, wz); wom.rotation.y = fy;
    man.userData.arms[1].rotation.x = -.5; scene.add(man, wom); idle(man, hc.y + .07, 0); idle(wom, hc.y + .07, 1.1);
    /* floating hearts */
    for (let k = 0; k < 16; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex, transparent: true, depthWrite: false, opacity: 0 })), ph = rnd(), sw = rnd() * 6, ds = .4 + rnd() * .5; scene.add(s);
      anim.push(time => { const u = (time * .1 + ph) % 1, [x, z] = w(-1 + Math.sin(time * 1.2 + sw) * 1.6, Math.cos(time * .9 + sw) * 2.2); s.position.set(x, hc.y + 1.5 + u * 12, z); const sc = (.8 + u * .9) * ds * 2.2; s.scale.set(sc, sc, 1); s.material.opacity = Math.sin(u * Math.PI) * .9; }); }
  }

  /* ---- stop 8: Marigot Bay harbour ---- */
  {
    const tM = .75, cM = coastAt(tM);
    const wm = (f, i) => { const g = gp(tM, 0); return offs(g, f, i); };
    const hullC = [0xffffff, 0xf4f1ea, 0x1d4ed8, 0xff6b57, 0xffc53d, 0x18b7a6];
    const sailM = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    const mastM = lm(0xdddddd);
    for (let i = 0; i < 10; i++) {
      const g = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(1.7, .75, 5.4), lm(hullC[i % 6])); hull.position.y = .12; g.add(hull);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.2, .6, 1.8), lm(0xf8f8f4)); cab.position.set(0, .7, -.4); g.add(cab);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, 6.2, 5), mastM); mast.position.y = 3.4; g.add(mast);
      if (i % 3 !== 2) { const tri = new THREE.Mesh(new THREE.BufferGeometry(), sailM); tri.geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 6.2, 0, 0, .9, 0, 0, .9, -2.7], 3)); tri.geometry.computeVertexNormals(); g.add(tri); }
      const tt = tM - .014 + (i % 5) * .007 + rnd() * .003; ground(tt, coastAt(tt) + 12 + (i < 5 ? 0 : 16) + rnd() * 8);
      g.position.set(V.x, -.8, V.z); g.rotation.y = rnd() * 6; g.userData = { ph: rnd() * 6, y: -.8 }; scene.add(g); boats.push(g);
    }
    /* wooden jetty with lantern posts */
    { const c = gp(tM, cM - 6), jt = new THREE.Mesh(new THREE.BoxGeometry(3, .35, 30), lm(0x8a6a48)); jt.position.set(c.x, -.45, c.z); jt.rotation.y = Math.atan2(c.rx, c.rz); scene.add(jt);
      for (let k = 0; k < 5; k++) { const u = -12 + k * 6, g2 = gp(tM, cM + 9 + u); const p = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1.5, 6), lm(0x5a4028)); p.position.set(g2.x, .2, g2.z); scene.add(p); fairy.push(g2.x, 1.1, g2.z); } }
    /* pastel waterfront cafes */
    const pastel = ['#f7b5c2', '#ffd27a', '#8fd3c8', '#a6c8f2', '#f4a259'];
    [[-.026, 11, 0], [-.019, 12, 1], [.022, 11, 2], [.03, 12, 3]].forEach(([dt, d, k]) => {
      const c = gp(tM + dt, cM - d), hg = new THREE.Group(); hg.position.set(c.x, c.y, c.z); hg.rotation.y = c.yaw; scene.add(hg);
      bx(5.4, 3.2, 6, pastel[k], 0, 1.6, 0, hg);
      const rf = new THREE.Mesh(new THREE.ConeGeometry(.72, 1, 4).rotateY(Math.PI / 4), lm(0xb23a2e)); rf.scale.set(8, 2.2, 8.4); rf.position.y = 4.2; hg.add(rf);
      bx(5.6, .15, 2.2, k % 2 ? 0xffffff : 0xc4372b, 3.4, 2.7, 0, hg); bx(.1, 1.1, 1.5, 0x2a2f33, 2.74, 1.6, -1.6, hg); bx(.1, 1.1, 1.5, 0x2a2f33, 2.74, 1.6, 1.6, hg);
      fairy.push(...offs(c, 0, -3.4).slice(0, 1), c.y + 2.5, offs(c, 0, -3.4)[1]);
    });
    /* road sign */
    { const g = gp(tM - .02, 7.2); const post = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 3, 6), lm(0x6b4f33)); post.position.set(g.x, g.y + 1.5, g.z); scene.add(post);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.4), new THREE.MeshBasicMaterial({ map: signTex(512, 163, 'MARIGOT BAY', 'Harbour & beach', '#0f4c5c', '#ffffff', '#ffc53d'), side: THREE.DoubleSide }));
      sg.position.set(g.x, g.y + 3, g.z); sg.rotation.y = face(-g.rx, -g.rz); scene.add(sg); }
    /* green headlands that cup the bay */
    [[-.045, 150, 48, 46], [.045, 140, 56, 50]].forEach(([dt, d, r, h]) => { const c = gp(tM + dt, cM + d); const g = new THREE.ConeGeometry(r, h, 18, 6); const p = g.attributes.position, cols = [], cc = new THREE.Color(); const a = new THREE.Color('#3c7a3a'), b = new THREE.Color('#6fae4e');
      for (let i = 0; i < p.count; i++) { const f = (p.getY(i) + h / 2) / h; const n = 1 + Math.sin(Math.atan2(p.getZ(i), p.getX(i)) * 4 + f * 5) * .09; p.setX(i, p.getX(i) * n); p.setZ(i, p.getZ(i) * n); cc.copy(a).lerp(b, f); cols.push(cc.r, cc.g, cc.b); }
      g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.position.set(c.x, -4 + h / 2, c.z); scene.add(m); });
    /* two people on the jetty */
    { const c = gp(tM, cM - 3); [['#ff8fa3', '#f1c9a5', true], ['#2d5f9a', '#c68642', false]].forEach(([sh, sk, dr], k) => { const pr = person(sh, '#1b2430', sk, { dress: dr, hat: dr ? '#f3e3b5' : null }); const [x, z] = offs(c, k * 1.1 - .4, 0); pr.position.set(x, -.25, z); pr.rotation.y = face(c.rx, c.rz); scene.add(pr); idle(pr, -.25, k); }); }
  }

  /* ---- stop 10: Friday night jump-up ---- */
  {
    const tJ = .877, c = gp(tJ, -22);
    const jg = new THREE.Group(); jg.position.set(c.x, c.y + .06, c.z); jg.rotation.y = c.yaw; scene.add(jg);
    const w = (x, z) => offs(c, z, -x);               /* local x: +inland, z: forward */
    bx(26, .05, 36, 0x3f4248, 3, 0, 0, jg);
    const sc = [0xc4372b, 0xffc53d, 0x2f9e62, 0x18b7a6, 0xe8741a, 0xe0507a];
    for (let k = 0; k < 6; k++) {
      const z = -13 + k * 5.2;
      bx(1.4, 1, 3.4, 0x6b4a2e, -2, .5, z, jg);
      [[-1, -1.7], [-1, 1.7], [-3, -1.7], [-3, 1.7]].forEach(([x, dz]) => cyl(.07, .07, 2.6, 0x4a3a2a, x - 0, 1.3, z + dz, jg));
      const aw = bx(2.8, .12, 3.8, sc[k], -2.5, 2.7, z, jg); aw.rotation.z = -.22;
      bx(.1, 1.2, 3.2, 0xffe6b0, -.6, 1.6, z, jg, new THREE.MeshBasicMaterial({ color: 0xffd58a }));
      const [fx, fz] = w(-3, z); fairy.push(fx, c.y + 2.5, fz);
    }
    /* grills and smoke */
    [-8, 7.5].forEach(z => { cyl(.5, .45, .9, 0x23262b, -5, .45, z, jg); bx(.8, .05, .8, 0xff6a1a, -5, .93, z, jg, new THREE.MeshBasicMaterial({ color: 0xff7a22 }));
      for (let s = 0; s < 3; s++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, transparent: true, depthWrite: false, opacity: 0, color: 0xb8b8c0 })), ph = rnd(); scene.add(sp);
        const [gx, gz] = w(-5, z); anim.push(time => { const u = (time * .22 + ph) % 1; sp.position.set(gx + u * 1.2, c.y + 1.2 + u * 6, gz); const q = 1 + u * 3.5; sp.scale.set(q, q, 1); sp.material.opacity = Math.sin(u * Math.PI) * .38; }); } });
    /* DJ stage, speakers, truss, banner */
    bx(6.5, .7, 10, 0x1d1f24, 9, .35, 0, jg);
    [-4.6, 4.6].forEach(z => { bx(1.3, 2.6, 1.3, 0x15171b, 7.6, 2, z, jg); cyl(.42, .42, .06, 0x6b6f78, 6.93, 1.5, z, jg).rotation.z = Math.PI / 2; });
    [-4.8, 4.8].forEach(z => cyl(.12, .12, 5.8, 0x888c94, 7, 3.6, z, jg)); bx(.2, .2, 10, 0x888c94, 7, 6.4, 0, jg);
    bx(1.6, 1.1, 2.2, 0x23262b, 9.5, 1.25, 0, jg);
    const ban = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 1.9), new THREE.MeshBasicMaterial({ map: signTex(512, 128, 'JUMP-UP', 'Friday night · Gros Islet', '#1a0f35', '#ffffff', '#ff5c8a'), side: THREE.DoubleSide }));
    ban.position.set(6.8, 5.3, 0); ban.rotation.y = -Math.PI / 2; jg.add(ban);
    const gc = [0xff2d95, 0x22d3ee, 0xffd23a, 0x8b5cf6];
    gc.forEach((col, k) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); sp.position.set(6, 6, -4.2 + k * 2.8); jg.add(sp);
      anim.push(time => { const q = 5 + Math.sin(time * 3.2 + k * 1.7) * 2.2; sp.scale.set(q, q, 1); sp.material.opacity = .55 + Math.sin(time * 3.2 + k * 1.7) * .35; }); });
    /* string lights and bunting across the plaza */
    for (let r = 0; r < 4; r++) { const z0 = -12 + r * 8; for (let k = 0; k <= 14; k++) { const f = k / 14, x = lerp(-3, 7, f), y = 4.4 + Math.sin(f * Math.PI) * -.55 + r * .05, [px, pz] = w(x, z0); fairy.push(px, c.y + y, pz); } }
    { const n = 60, im = new THREE.InstancedMesh(new THREE.PlaneGeometry(.4, .55), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }), n), o = new THREE.Object3D();
      const pc = ['#ff5c8a', '#ffd23a', '#22d3ee', '#7ddc5a', '#ffffff'].map(x => new THREE.Color(x));
      for (let i = 0; i < n; i++) { const r = i % 3, f = (i / 3 | 0) / 20, x = lerp(-3, 7, f), y = 4.2 + Math.sin(f * Math.PI) * -.55, [px, pz] = w(x, -10 + r * 10); o.position.set(px, c.y + y, pz); o.rotation.set(0, c.yaw, Math.PI); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, pc[i % 5]); }
      scene.add(im); }
    /* the crowd */
    const shirts = ['#ff5c8a', '#ffd23a', '#22d3ee', '#7ddc5a', '#ffffff', '#e8741a', '#8b5cf6'], skins = ['#6b4226', '#8d5524', '#c68642', '#f1c9a5', '#4a2e1b'];
    for (let k = 0; k < 16; k++) {
      const dr = k % 3 === 0, pr = person(shirts[k % 7], '#1b2430', skins[k % 5], { dress: dr, hair: '#1a1210' });
      const x = 2 + rnd() * 3.8, z = -7 + rnd() * 14; pr.position.set(x, 0, z); pr.rotation.y = Math.PI / 2 + (rnd() - .5) * .5; jg.add(pr);
      const ph = rnd() * 6, sp = 3.4 + rnd() * 1.6;
      anim.push(time => { pr.position.y = Math.abs(Math.sin(time * sp + ph)) * .16; pr.userData.arms.forEach((a, j) => (a.rotation.z = (j ? -1 : 1) * (2.4 + Math.sin(time * sp * .5 + ph + j) * .5))); });
    }
    for (let k = 0; k < 5; k++) { const pr = person(shirts[(k + 2) % 7], '#27303d', skins[(k + 1) % 5], { hair: '#1a1210' }); pr.position.set(-4.3 + rnd() * .5, 0, -12 + k * 5.4 + (rnd() - .5)); pr.rotation.y = Math.PI / 2; jg.add(pr); idle(pr, 0, k); }
    /* tiki torches along the road edge */
    for (let k = 0; k < 8; k++) { const z = -15 + k * 4.2, [px, pz] = w(-9.5, z), s = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.8, 5), lm(0x5a4028)); s.position.set(px, c.y + .9, pz); scene.add(s); fairy.push(px, c.y + 1.9, pz); }
  }

  /* ---- stop 3: cruise ship pickup ---- */
  {
    const tC = .325, cC = coastAt(tC), g0 = gp(tC, 0);
    /* the ship */
    const sg = gp(tC, cC + 66), ship = new THREE.Group(); ship.position.set(sg.x, 0, sg.z); ship.rotation.y = sg.yaw; scene.add(ship);
    const white = 0xf6f6f2, navy = 0x1c3a68;
    bx(13, 5, 80, white, 0, 1.5, 0, ship); bx(13.2, 1.3, 80.2, navy, 0, -.2, 0, ship);
    const bow = new THREE.Mesh(new THREE.ConeGeometry(6.5, 14, 4).rotateY(Math.PI / 4), lm(white)); bow.rotation.x = Math.PI / 2; bow.scale.set(1, 1, .5); bow.position.set(0, 1.5, 46); ship.add(bow);
    [[11, 2.6, 66, 5.3], [10, 2.6, 56, 7.9], [8.6, 2.6, 46, 10.5], [6.4, 2.4, 30, 13]].forEach(([wd, h, ln, y], k) => {
      bx(wd, h, ln, white, 0, y, -4 + k * 1.5, ship); bx(wd + .08, .55, ln + .08, 0x2a4a7a, 0, y + .2, -4 + k * 1.5, ship);
      for (let z = -ln / 2 + 3; z < ln / 2 - 2; z += 4.2) { const bl = bx(wd + .12, .22, 2.2, 0xcfe6f5, 0, y - .55, z - 4 + k * 1.5, ship); void bl; }
    });
    cyl(1.8, 2.1, 5, 0xffc53d, 0, 17, -6, ship); cyl(1.85, 1.85, .8, 0x1c3a68, 0, 19.2, -6, ship); cyl(.15, .15, 5, 0xdddddd, 0, 17, 16, ship);
    [[-2, 8], [2, 8], [-2, -24], [2, -24]].forEach(([x, z]) => bx(.6, .35, 3, 0xff6b57, x * 3.2, 3.2, z, ship));
    const nm = new THREE.Mesh(new THREE.PlaneGeometry(18, 2.4), new THREE.MeshBasicMaterial({ map: signTex(512, 68, 'CARIBBEAN STAR', 0, '#0000', '#ffffff', '#ffc53d'), transparent: true })); nm.position.set(6.7, 3.4, -4); nm.rotation.y = Math.PI / 2; ship.add(nm);
    ship.userData.y0 = 0; anim.push(time => { ship.position.y = Math.sin(time * .5) * .08; ship.rotation.z = Math.sin(time * .4) * .004; });
    /* quay and walkway */
    { const c = gp(tC + .01, cC + 34), q = new THREE.Mesh(new THREE.BoxGeometry(5, .45, 62), lm(0xb8b2a2)); q.position.set(c.x, -.5, c.z); q.rotation.y = Math.atan2(c.rx, c.rz); scene.add(q);
      for (let k = 0; k < 7; k++) { const p = gp(tC + .01, cC + 8 + k * 8), b = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 1.2, 6), lm(0x3a3a40)); b.position.set(p.x, .1, p.z); scene.add(b); fairy.push(p.x, 1.2, p.z); }
      const wk = gp(tC + .01, (cC + 6 + 10) / 2 + 2), wlen = cC - 6, w2 = new THREE.Mesh(new THREE.BoxGeometry(2.6, .06, wlen), lm(0xd2c3a2)); w2.position.set(wk.x, wk.y + .08, wk.z); w2.rotation.y = Math.atan2(wk.rx, wk.rz); scene.add(w2); }
    /* kerb pick-up bay */
    const bay = gp(tC, 11), bg = new THREE.Group(); bg.position.set(bay.x, bay.y, bay.z); bg.rotation.y = bay.yaw; scene.add(bg);
    [[-2.2, -2.2], [-2.2, 2.2], [2.2, -2.2], [2.2, 2.2]].forEach(([x, z]) => cyl(.07, .07, 2.8, 0xffffff, x, 1.4, z, bg));
    const rf = new THREE.Mesh(new THREE.BoxGeometry(5.6, .12, 5.6), lm(0x18b7a6)); rf.position.y = 2.9; bg.add(rf); bx(5.7, .13, 1.1, 0xffffff, 0, 2.91, 0, bg);
    const bn = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.2), new THREE.MeshBasicMaterial({ map: signTex(512, 128, 'SHORE TOURS', 'Cruise pickup · ask for your driver', '#0f4c5c', '#ffffff', '#ffc53d'), side: THREE.DoubleSide })); bn.position.set(0, 2.2, -2.3); bn.rotation.y = Math.PI; bg.add(bn);
    fairy.push(...[-2.2, 2.2].flatMap(z => { const [x, zz] = offs(bay, z, 0); return [x, bay.y + 2.7, zz]; }));
    const hats = ['#f3e3b5', '#ffffff', '#ff8fa3', '#e0c070', '#7ddc5a', '#22d3ee'], sh = ['#ff5c8a', '#22d3ee', '#ffd23a', '#ffffff', '#7ddc5a', '#e8741a'], sk = ['#f1c9a5', '#e0ac69', '#8d5524', '#f1c9a5', '#c68642', '#f1c9a5'];
    for (let k = 0; k < 7; k++) { const dr = k % 2 === 0, pr = person(sh[k % 6], '#c9b79c', sk[k % 6], { dress: dr, hat: hats[k % 6], hair: '#3a2a1a' }); const [x, z] = offs(bay, -3.2 + k * 1.05, -8.2 - (k % 2) * 1.2); pr.position.set(x, bay.y + .07, z); pr.rotation.y = face(bay.rx, bay.rz) + (k % 3 - 1) * .4; scene.add(pr); idle(pr, bay.y + .07, k * .9); if (k === 2) pr.userData.arms[1].rotation.x = -1.4; }
    [['#c4372b', -2.8], ['#1d4ed8', -1.2], ['#ffc53d', 1.4]].forEach(([c0, f]) => { const sc = suitcase(c0); const [x, z] = offs(bay, f, -9.9); sc.position.set(x, bay.y + .07, z); sc.rotation.y = face(bay.rx, bay.rz) + .4; scene.add(sc); });
    const dv = person('#18b7a6', '#1b2430', '#6b4226', { hair: '#111' }); dv.userData.arms.forEach(a => (a.rotation.x = -1.15));
    const ds = new THREE.Group(); cyl(.02, .02, 1.6, 0x333333, 0, 1.05, .4, ds); const dsb = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .9), new THREE.MeshBasicMaterial({ map: signTex(256, 144, 'CRUISE', 'Shore tours', '#ffffff', '#0a1f33', '#18b7a6'), side: THREE.DoubleSide })); dsb.position.set(0, 1.55, .42); ds.add(dsb); dv.add(ds);
    { const [x, z] = offs(bay, 1.6, -6.5); dv.position.set(x, bay.y + .07, z); dv.rotation.y = face(bay.rx, bay.rz); scene.add(dv); idle(dv, bay.y + .07, 0); }
  }

  /* ---- stop 2: George F. L. Charles (SLU), the small city airport ---- */
  {
    const tA = .19, c = gp(tA, -26);
    const g = new THREE.Group(); g.position.set(c.x, c.y, c.z); g.rotation.y = c.yaw; scene.add(g);
    const glass = new THREE.MeshLambertMaterial({ color: 0x1b3a55, emissive: 0x16405e });
    bx(9, 4.6, 30, 0xf4efe4, 0, 2.3, 0, g); bx(.3, 2.2, 26, 0, -4.6, 2, 0, g, glass); bx(10, .4, 32, 0x2f6b86, -.5, 4.8, 0, g);
    bx(7, .3, 20, 0xffffff, -7.6, 3.6, -3, g); [-12, -3, 6].forEach(z => cyl(.2, .2, 3.6, 0xe0dccf, -10.8, 1.8, z, g));
    const bd = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 2.1), new THREE.MeshBasicMaterial({ map: signTex(512, 128, 'GEORGE F. L. CHARLES', 'SLU · Castries', '#0f4c5c', '#ffffff', '#ffc53d') })); bd.position.set(-4.9, 5.9, 11); bd.rotation.y = -Math.PI / 2; g.add(bd);
    cyl(.9, 1.2, 14, 0xe8e4dc, 2, 7, 20, g); const cab = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 1.7, 2.6, 10), glass); cab.position.set(2, 15.3, 20); g.add(cab);
    bx(26, .06, 20, 0x6c6f75, 14, .04, 4, g);               /* apron */
    bx(.3, .06, 20, 0xffd23a, 5, .08, 4, g);
    /* parked turboprop */
    const pl = new THREE.Group(), wh = lm(0xffffff), bl = lm(0x1d4ed8);
    const fus = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 14, 12), wh); fus.rotation.x = Math.PI / 2; pl.add(fus);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(1.2, 2.4, 12), wh); nose.rotation.x = Math.PI / 2; nose.position.z = 8.2; pl.add(nose);
    bx(1.25, .3, 13.8, 0x1d4ed8, 0, -.2, 0, pl).scale.x = 1.02; bx(18, .25, 2.6, 0xf5f5f5, 0, 1.3, 1, pl);
    [-4.6, 4.6].forEach(x => { bx(1.1, 1.1, 2.6, 0xe9e9e9, x, .9, 2.4, pl); const pr = new THREE.Mesh(new THREE.BoxGeometry(.1, 2.6, .25), lm(0x222222)); pr.position.set(x, .9, 3.8); pl.add(pr); anim.push(tm => { pr.rotation.z = tm * 18; }); });
    bx(.25, 2.8, 2.2, 0x1d4ed8, 0, 2.3, -6.4, pl); bx(5, .2, 1.4, 0xf5f5f5, 0, 1.6, -6.4, pl);
    for (let z = -4; z <= 5; z += 1.5) bx(.05, .4, .5, 0x1b3a55, 1.22, .35, z, pl), bx(.05, .4, .5, 0x1b3a55, -1.22, .35, z, pl);
    pl.position.set(10, 1.35, 29); pl.rotation.y = Math.PI * .5 + .15; pl.scale.setScalar(.8); g.add(pl);
    /* people at the kerb */
    const rr = gp(tA, 0), ry = face(rr.rx, rr.rz);
    const put = (o, f, i, rot) => { const [x, z] = offs(rr, f, i); o.position.set(x, rr.y + .07, z); o.rotation.y = rot; scene.add(o); return o; };
    const drv = person('#c4372b', '#1b2430', '#6b4226', { hair: '#111' }); drv.userData.arms.forEach(a => (a.rotation.x = -1.15));
    const sg = new THREE.Group(); cyl(.02, .02, 1.6, 0x333333, 0, 1.05, .4, sg); const sb = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .9), new THREE.MeshBasicMaterial({ map: signTex(256, 154, 'WELCOME', 'to Saint Lucia', '#ffffff', '#0a1f33', '#18b7a6'), side: THREE.DoubleSide })); sb.position.set(0, 1.55, .42); sg.add(sb); drv.add(sg);
    put(drv, 2.4, 7.2, ry); idle(drv, rr.y + .07, 0);
    const a = person('#8fd3c8', '#27303d', '#f1c9a5', { hair: '#5b3a1e' }), b = person('#ffd27a', 0, '#c68642', { dress: true, hair: '#1a1210', hat: '#f3e3b5' }), ch = person('#ff8fa3', 0, '#f1c9a5', { dress: true, hair: '#6b4a2a' }); ch.scale.setScalar(.6);
    put(a, -.3, 8.8, ry + .3); put(b, -1.3, 8.9, ry + .15); put(ch, -.8, 8.6, ry + .2); idle(a, rr.y + .07, 1); idle(b, rr.y + .07, 2); idle(ch, rr.y + .07, .4);
    put(suitcase('#1d4ed8'), -2.6, 9.4, ry - .3); put(suitcase('#ffc53d', .85), -3.4, 8.7, ry + .2);
  }

  /* ---- stop 6: waterfall in the rainforest ---- */
  {
    const tW = .435, c = gp(tW, -30), g = new THREE.Group(); g.position.set(c.x, c.y, c.z); g.rotation.y = c.yaw; scene.add(g);
    const wg = new THREE.BoxGeometry(14, 28, 46, 1, 16, 22), p = wg.attributes.position, cols = [], cc = new THREE.Color(), dk = new THREE.Color('#6b726a'), ms = new THREE.Color('#4f8f42'), lt = new THREE.Color('#5d9a45');
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = Math.sin(y * .55 + z * .35) * .9 + Math.sin(y * 1.3 - z * .7) * .5 + Math.sin(z * .9) * .5; if (x < 0) p.setX(i, x - n * .9); const f = (y + 14) / 28, m = Math.max(0, Math.sin(z * .45 + y * .3) * .5 + .5); cc.copy(dk).lerp(ms, clamp(f * 1.1 + m * .35 - .15, 0, 1)); if (f > .93) cc.copy(lt); cols.push(cc.r, cc.g, cc.b); }
    wg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); wg.computeVertexNormals();
    const wall = new THREE.Mesh(wg, new THREE.MeshLambertMaterial({ vertexColors: true })); wall.position.set(13.5, 14, 0); g.add(wall);
    /* falling water, a scrolling stripe texture */
    const wt = tex(64, 256, (gx, w, h) => { gx.fillStyle = '#cfeaf0'; gx.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { gx.fillStyle = `rgba(255,255,255,${.35 + rnd() * .5})`; gx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 14 + rnd() * 50); } for (let i = 0; i < 40; i++) { gx.fillStyle = 'rgba(120,170,190,.35)'; gx.fillRect(rnd() * w, rnd() * h, 2, 20 + rnd() * 40); } });
    wt.wrapT = THREE.RepeatWrapping; wt.repeat.set(1, 2); wt.needsUpdate = true;
    const fall = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 22), new THREE.MeshBasicMaterial({ map: wt, transparent: true, opacity: .93 })); fall.position.set(5.9, 14.5, 0); fall.rotation.y = -Math.PI / 2; g.add(fall);
    anim.push(tm => { wt.offset.y = -tm * .9; });
    const pool = new THREE.Mesh(new THREE.CircleGeometry(13, 40), new THREE.MeshBasicMaterial({ color: 0x36c4b4 })); pool.rotation.x = -Math.PI / 2; pool.position.set(-4, .16, 0); g.add(pool);
    const rim = new THREE.Mesh(new THREE.RingGeometry(13, 14.6, 40), lm(0x6c7068)); rim.rotation.x = -Math.PI / 2; rim.position.set(-4, .09, 0); g.add(rim);
    for (let k = 0; k < 18; k++) { const a = rnd() * 6.28, d = 10 + rnd() * 3, s = .6 + rnd() * 1.5, m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), lm(rnd() < .5 ? 0x555a55 : 0x6b6f66)); m.position.set(-1 + Math.cos(a) * d, s * .4, Math.sin(a) * d); m.scale.set(s * 1.3, s * .8, s); m.rotation.set(rnd(), rnd() * 6, rnd()); g.add(m); }
    for (let s = 0; s < 7; s++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, transparent: true, depthWrite: false, opacity: 0 })), ph = rnd(); g.add(sp); anim.push(tm => { const u = (tm * .16 + ph) % 1; sp.position.set(4 - u * 3, 1.5 + u * 7, (ph - .5) * 7); const q = 5 + u * 8; sp.scale.set(q, q, 1); sp.material.opacity = Math.sin(u * Math.PI) * .38; }); }
    /* ferns and flowers */
    { const n = 80, im = new THREE.InstancedMesh(new THREE.ConeGeometry(.9, 2.4, 6).translate(0, 1.2, 0), lm(0xffffff), n), o = new THREE.Object3D(), gc = ['#2f7a35', '#3f9a3f', '#256a2c', '#5aae4a'].map(x => new THREE.Color(x));
      for (let i = 0; i < n; i++) { const a = rnd() * 6.28, d = 11 + rnd() * 9; let x = -1 + Math.cos(a) * d, z = Math.sin(a) * d; if (x < -14) x = -14 + rnd() * 3; o.position.set(x, 0, z); o.scale.setScalar(.7 + rnd() * 1.2); o.rotation.y = rnd() * 6; o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, gc[(rnd() * 4) | 0]); }
      g.add(im); }
    for (let k = 0; k < 9; k++) { const x = -9 + rnd() * 6, z = -14 + rnd() * 28; cyl(.05, .05, 1.6, 0x2f7a35, x, .8, z, g); const f = new THREE.Mesh(new THREE.ConeGeometry(.3, .8, 6), lm(k % 2 ? 0xe0302c : 0xffc53d)); f.position.set(x, 1.8, z); f.rotation.z = Math.PI; g.add(f); }
    /* stepping stones, a rope rail and two swimmers' towels/people */
    for (let k = 0; k < 8; k++) bx(1.2, .12, 1, 0x7b7f78, -17 + k * 1.9, .1, 12.5 + Math.sin(k) * .6, g);
    [[-5.5, -3.2, 2.4, '#ff8fa3', true], [-5.6, 3.8, 3.9, '#2d5f9a', false]].forEach(([x, z, r, sh, dr], k) => { const pr = person(sh, '#1b2430', k ? '#8d5524' : '#f1c9a5', { dress: dr, hair: '#2b1d14' }); pr.position.set(x, .1, z); pr.rotation.y = Math.PI / 2 + (k ? .3 : -.3); pr.userData.arms.forEach((a, j) => (a.rotation.z = (j ? -1 : 1) * 2.6)); g.add(pr); idle(pr, .1, k * 1.6); });
    const sgn = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.3), new THREE.MeshBasicMaterial({ map: signTex(512, 150, 'WATERFALL STOP', 'Rainforest walk · swim', '#1f4d2c', '#ffffff', '#ffc53d'), side: THREE.DoubleSide })); const sp = gp(tW - .007, -8); cyl(.08, .08, 2.8, 0x6b4f33, sp.x, sp.y + 1.4, sp.z, scene); sgn.position.set(sp.x, sp.y + 2.7, sp.z); sgn.rotation.y = face(sp.rx, sp.rz); scene.add(sgn);
  }

  /* ---- stop 7: hiking trail up the hill ---- */
  {
    const tH = .47, pts = [];
    const N = 34; for (let k = 0; k <= N; k++) { const u = k / N; pts.push([tH + Math.sin(u * 8.5) * .0075 + u * .003, -13 - 52 * u]); }
    const n = pts.length - 1, im = new THREE.InstancedMesh(new THREE.BoxGeometry(1.5, .14, 1.9), lm(0xffffff), n * 2), o = new THREE.Object3D(), sc = ['#9b8462', '#8a7556', '#a99673'].map(x => new THREE.Color(x));
    const P = pts.map(([t, l]) => { const q = gp(t, l); return new THREE.Vector3(q.x, q.y, q.z); });
    for (let k = 0; k < n; k++) for (let j = 0; j < 2; j++) { const a = P[k], b = P[k + 1], f = j * .5; o.position.set(lerp(a.x, b.x, f), lerp(a.y, b.y, f) + .1, lerp(a.z, b.z, f)); o.rotation.set(0, Math.atan2(b.x - a.x, b.z - a.z), 0); o.updateMatrix(); im.setMatrixAt(k * 2 + j, o.matrix); im.setColorAt(k * 2 + j, sc[(k + j) % 3]); }
    scene.add(im);
    /* trailhead */
    const th = gp(tH - .004, -9.6), sg = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.4), new THREE.MeshBasicMaterial({ map: signTex(512, 163, 'HIKING TRAIL', 'Viewpoint · ask your driver', '#3b4d1f', '#ffffff', '#ffc53d'), side: THREE.DoubleSide })); cyl(.08, .08, 3, 0x6b4f33, th.x, th.y + 1.5, th.z, scene); sg.position.set(th.x, th.y + 2.9, th.z); sg.rotation.y = face(th.rx, th.rz); scene.add(sg);
    for (let k = 0; k < 6; k++) { const q = gp(tH - .002 + k * .0012, -11 - k * 1.4), s = bx(2.4, .22, .9, 0x8a6a48, 0, 0, 0); s.position.set(q.x, q.y + .2 + k * .22, q.z); s.rotation.y = Math.atan2(q.rx, q.rz); scene.add(s); }
    /* lookout */
    const top = P[n], lk = new THREE.Group(); lk.position.set(top.x, top.y + .1, top.z); lk.rotation.y = Math.atan2(top.tx || 0, top.tz || 1); scene.add(lk);
    const tp = gp(pts[n][0], pts[n][1]); lk.rotation.y = tp.yaw;
    bx(8, .3, 6, 0x8a6a48, 0, .15, 0, lk); [[-3.8, -2.8], [-3.8, 2.8], [3.8, -2.8], [3.8, 2.8]].forEach(([x, z]) => cyl(.07, .07, 1.2, 0x6b4f33, x, .8, z, lk)); bx(8, .1, .1, 0x6b4f33, 0, 1.4, -2.8, lk); bx(8, .1, .1, 0x6b4f33, 0, 1.4, 2.8, lk); bx(.1, .1, 5.6, 0x6b4f33, 3.8, 1.4, 0, lk);
    cyl(.05, .05, 4.5, 0xdddddd, -3.6, 2.5, -2.6, lk); const fl = bx(1.6, .9, .04, 0xffc53d, -2.8, 4.4, -2.6, lk); anim.push(tm => { fl.rotation.y = Math.sin(tm * 2) * .25; });
    fairy.push(top.x, top.y + 1.6, top.z);
    /* hikers with packs and poles */
    [[.12, '#e8741a', '#27303d'], [.34, '#18b7a6', '#3a2a1a'], [.58, '#e0507a', '#27303d']].forEach(([u, sh, pn], k) => {
      const i0 = Math.floor(u * n), a = P[i0], b = P[i0 + 1], pr = person(sh, pn, ['#f1c9a5', '#8d5524', '#c68642'][k], { hat: ['#f3e3b5', '#ffffff', '#e0c070'][k], hair: '#2b1d14' });
      bx(.42, .62, .22, k % 2 ? '#c4372b' : '#2d5f9a', 0, 1.15, -.24, pr); cyl(.02, .02, 1.5, 0x444444, .38, .8, .1, pr).rotation.x = .15;
      pr.position.set(a.x, a.y + .16, a.z); pr.rotation.y = Math.atan2(b.x - a.x, b.z - a.z); scene.add(pr); idle(pr, a.y + .16, k * 1.3); });
  }

  /* ---- stop 9: birdwatching in the forest ---- */
  {
    const tB = .565, c = gp(tB, -26), g = new THREE.Group(); g.position.set(c.x, c.y, c.z); g.rotation.y = c.yaw; scene.add(g);
    /* viewing platform */
    bx(8, .3, 6, 0x8a6a48, -6, 2.4, 0, g); [[-9.6, -2.6], [-9.6, 2.6], [-2.4, -2.6], [-2.4, 2.6]].forEach(([x, z]) => cyl(.15, .15, 2.4, 0x6b4f33, x, 1.2, z, g));
    [-2.7, 2.7].forEach(z => bx(8, .1, .1, 0x6b4f33, -6, 3.5, z, g)); bx(.1, .1, 5.4, 0x6b4f33, -9.9, 3.5, 0, g); bx(.1, .1, 5.4, 0x6b4f33, -2.1, 3.5, 0, g);
    for (let k = 0; k < 6; k++) bx(2.2, .12, .8, 0x8a6a48, -11.4, .14 + k * .4, 0, g).rotation.z = 0;
    bx(8.4, .25, 6.4, 0x2f6b3a, -6, 5.8, 0, g); [[-9.6, -2.6], [-9.6, 2.6], [-2.4, -2.6], [-2.4, 2.6]].forEach(([x, z]) => cyl(.1, .1, 3.4, 0x6b4f33, x, 4.1, z, g));
    const sgn = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.3), new THREE.MeshBasicMaterial({ map: signTex(512, 133, 'BIRDWATCHING', 'Quiet forest hides', '#1f4d2c', '#ffffff', '#ffc53d') })); sgn.position.set(-10.2, 6.5, 0); sgn.rotation.y = -Math.PI / 2; g.add(sgn);
    const watchers = [[-6.6, -1.1, '#2d5f9a', false], [-5.8, 1, '#c4372b', true]].map(([x, z, sh, dr], k) => { const pr = person(sh, '#3a3a2a', k ? '#c68642' : '#f1c9a5', { dress: dr, hat: '#d9c58a', hair: '#2b1d14' }); pr.position.set(x, 2.55, z); pr.rotation.y = Math.PI / 2 - .2 + k * .3; pr.userData.arms.forEach(a => (a.rotation.x = -1.9)); g.add(pr); return pr; });
    watchers.forEach((w, k) => anim.push(tm => { w.rotation.y = Math.PI / 2 - .2 + k * .3 + Math.sin(tm * .5 + k * 2) * .25; }));
    /* tall tree with the parrot */
    cyl(.7, 1, 12, 0x6b4a2e, 6, 6, -3, g);
    [[6, 13, -3, 5], [3, 11, -4, 3.4], [9, 11.5, -2, 3.6], [6, 15.5, -4, 3.2]].forEach(([x, y, z, r], k) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), lm(['#2f7a35', '#3f9a3f', '#256a2c', '#5aae4a'][k])); m.position.set(x, y, z); g.add(m); });
    cyl(.1, .14, 7, 0x6b4a2e, -.8, 6.5, -2, g).rotation.z = 0;
    const perch = cyl(.12, .12, 3.6, 0x5a3b22, -1.4, 6.9, -2, g); perch.rotation.x = Math.PI / 2;
    const pa = new THREE.Group(); pa.position.set(-1.4, 7.5, -2); pa.rotation.y = -Math.PI / 2; pa.scale.setScalar(2.6); g.add(pa);
    const body = new THREE.Mesh(new THREE.SphereGeometry(.45, 12, 10), lm(0x2d9b3c)); body.scale.set(.9, 1.2, .9); pa.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.28, 12, 10), lm(0x2d9b3c)); head.position.set(0, .62, .08); pa.add(head);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(.285, 12, 8, 0, 6.28, 0, 1.2), lm(0x2a6fdb)); cap.position.copy(head.position); pa.add(cap);
    const ch = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), lm(0xe0302c)); ch.position.set(.14, .55, .22); pa.add(ch); const ch2 = ch.clone(); ch2.position.x = -.14; pa.add(ch2);
    const bk = new THREE.Mesh(new THREE.ConeGeometry(.09, .22, 6), lm(0xe8a030)); bk.rotation.x = Math.PI / 2; bk.position.set(0, .56, .38); pa.add(bk);
    bx(.22, .9, .1, 0x1f7a30, 0, -.8, -.18, pa).rotation.x = .25; bx(.16, .3, .08, 0xe0302c, 0, -1.2, -.24, pa);
    anim.push(tm => { head.rotation.y = Math.sin(tm * 1.3) * .5; cap.rotation.y = head.rotation.y; });
    /* heliconia and ferns */
    for (let k = 0; k < 16; k++) { const x = -14 + rnd() * 12, z = -16 + rnd() * 32; if (x > -11.5 && x < -1 && Math.abs(z) < 4.2) continue; cyl(.05, .06, 1.8, 0x2f7a35, x, .9, z, g); const f = new THREE.Mesh(new THREE.ConeGeometry(.28, .9, 6), lm(k % 3 ? 0xe0302c : 0xffc53d)); f.position.set(x, 1.9, z); f.rotation.z = Math.PI; g.add(f); }
    /* birds on the wing */
    const bm = [0xffffff, 0x2b2f3a, 0xf4f1ea, 0x8a5a2a].map(x => new THREE.MeshLambertMaterial({ color: x, side: THREE.DoubleSide }));
    for (let k = 0; k < 14; k++) { const b = new THREE.Group(), m = bm[k % 4], bd = new THREE.Mesh(new THREE.SphereGeometry(.28, 8, 6), m); bd.scale.set(.7, .6, 1.5); b.add(bd);
      const wl = new THREE.Group(), wr = new THREE.Group(); [wl, wr].forEach((w, j) => { const wm = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .45), m); wm.rotation.x = -Math.PI / 2; wm.position.x = (j ? 1 : -1) * .55; w.add(wm); b.add(w); });
      b.scale.setScalar(1.7); g.add(b); const R = 8 + rnd() * 14, sp = (.14 + rnd() * .12) * (k % 2 ? 1 : -1), ph = rnd() * 6.28, h0 = 9 + rnd() * 10, cx = 3 + rnd() * 6, cz = (rnd() - .5) * 10, fs = 8 + rnd() * 5;
      anim.push(tm => { const a = tm * sp + ph, x = cx + Math.cos(a) * R * .7, z = cz + Math.sin(a) * R, y = h0 + Math.sin(a * 2) * 1.2; b.position.set(x, y, z); b.rotation.y = Math.atan2(-Math.sin(a) * R * .7 * Math.sign(sp), Math.cos(a) * R * Math.sign(sp)); const f = Math.sin(tm * fs + ph) * .7; wl.rotation.z = f; wr.rotation.z = -f; }); }
  }

  /* ================= the detour: extra tour stops ================= */
  const GP = (f, lat) => gp(GU(f), lat);
  function grp(t, lat) { const c = gp(t, lat), g = new THREE.Group(); g.position.set(c.x, c.y, c.z); g.rotation.y = c.yaw; scene.add(g); return [g, c]; }
  const wpos = (c, x, z) => offs(c, z, x);              /* local x = inland, z = forward */
  function cable(a, b, r, col, parent) { const d = new THREE.Vector3().subVectors(b, a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 5), lm(col)); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); parent.add(m); return m; }
  const skins = ['#f1c9a5', '#e0ac69', '#c68642', '#8d5524', '#6b4226'], tees = ['#ff5c8a', '#22d3ee', '#ffd23a', '#7ddc5a', '#ffffff', '#e8741a', '#8b5cf6', '#2d5f9a'];
  const sandY = -.2;

  /* --- catamaran cruise --- */
  { const tc = GU(.09), cc = coastAt(tc), [g, c] = grp(tc, cc - 2);
    const cat = new THREE.Group(); cat.position.set(-28, -.7, 0); g.add(cat);
    [-2.5, 2.5].forEach(x => { bx(1.4, 1.1, 16, 0xffffff, x, .35, 0, cat); bx(1.45, .35, 16.05, 0x1d4ed8, x, -.1, 0, cat); const bw = new THREE.Mesh(new THREE.ConeGeometry(.7, 3, 4).rotateY(Math.PI / 4), lm(0xffffff)); bw.rotation.x = Math.PI / 2; bw.position.set(x, .35, 9.4); bw.scale.set(1, 1, .6); cat.add(bw); });
    bx(7.4, .3, 10, 0x9a7a52, 0, 1.1, -1, cat); bx(5.6, .06, 3.6, 0x1b3a68, 0, 1.28, 5.6, cat);
    cyl(.12, .16, 17, 0xdddddd, 0, 10, 1.5, cat);
    { const sl = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide })); sl.geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 17.5, 1.2, 0, 2.2, 1.2, 0, 2.2, -7.8], 3)); sl.geometry.computeVertexNormals(); cat.add(sl);
      const st = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0x1d4ed8, side: THREE.DoubleSide })); st.geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 9, 1.2, 0, 6.6, 1.2, 0, 6.6, -2.1, 0, 9, 1.2, 0, 6.6, -2.1, 0, 9, -2.4], 3)); cat.add(st); }
    cyl(.05, .05, 8, 0xdddddd, 0, 2.6, -3.4, cat).rotation.x = Math.PI / 2;
    for (let k = 0; k < 7; k++) { const pr = person(tees[(k + 2) % 8], '#e9e2d0', skins[k % 5], { dress: k % 3 === 0, hat: k % 2 ? '#f3e3b5' : null, hair: '#2b1d14' }); pr.position.set(-2.4 + (k % 4) * 1.6, 1.25, -4.5 + (k / 4 | 0) * 2.4 + (k > 3 ? 3 : 0)); pr.rotation.y = Math.PI * .5 + (k % 3 - 1) * .5; if (k === 1 || k === 4) pr.userData.arms[1].rotation.z = 2.5; cat.add(pr); }
    anim.push(tm => { cat.position.y = -.7 + Math.sin(tm * 1.1) * .12; cat.rotation.z = Math.sin(tm * .8) * .03; cat.rotation.x = Math.sin(tm * .9) * .015; });
    bx(40, .35, 3, 0x8a6a48, -15, -.45, 0, g); for (let k = 0; k < 6; k++) { cyl(.1, .1, 1.4, 0x5a4028, -4 - k * 6, .2, 2, g); fairy.push(...wpos(c, -4 - k * 6, 2).flatMap((v, i) => i ? [c.y + 1.2, v] : [v]).slice(0, 3)); }
    { const sg = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.4), new THREE.MeshBasicMaterial({ map: signTex(512, 143, 'CATAMARAN', 'Sail · swim · sunset', '#0f4c5c', '#ffffff', '#ffc53d'), side: THREE.DoubleSide })); const q = GP(.07, 8); sg.position.set(q.x, q.y + 3, q.z); sg.rotation.y = face(-q.rx, -q.rz); cyl(.08, .08, 3, 0x6b4f33, q.x, q.y + 1.5, q.z, scene); scene.add(sg); }
    for (let k = 0; k < 3; k++) { const b = new THREE.Group(); bx(1.4, .7, 4.4, [0xff6b57, 0xffc53d, 0x18b7a6][k], 0, .1, 0, b); cyl(.04, .05, 5.4, 0xdddddd, 0, 3, 0, b); const [bxp, bzp] = wpos(c, -52 - k * 9, -30 + k * 28); b.position.set(bxp, -.8, bzp); b.rotation.y = rnd() * 6; b.userData = { ph: rnd() * 6, y: -.8 }; scene.add(b); boats.push(b); }
  }

  /* --- snorkel & scuba --- */
  { const tc = GU(.22), cc = coastAt(tc), [g, c] = grp(tc, cc - 2);
    const bt = new THREE.Group(); bt.position.set(-11, -.75, 6); g.add(bt);
    bx(3.6, 1.1, 10, 0xffffff, 0, .3, 0, bt); bx(3.65, .35, 10.05, 0x0f4c5c, 0, -.2, 0, bt); const bow = new THREE.Mesh(new THREE.ConeGeometry(1.8, 3.4, 4).rotateY(Math.PI / 4), lm(0xffffff)); bow.rotation.x = Math.PI / 2; bow.scale.set(1, 1, .6); bow.position.set(0, .3, 6.4); bt.add(bow);
    [[-1.5, -4], [1.5, -4], [-1.5, 1.2], [1.5, 1.2]].forEach(([x, z]) => cyl(.08, .08, 2.6, 0xdddddd, x, 2, z, bt)); bx(3.8, .15, 6, 0x18b7a6, 0, 3.3, -1.4, bt);
    [-1.1, -.4, .3, 1.0].forEach(x => cyl(.22, .22, 1.1, 0xe8741a, x, 1.2, -4.2, bt));
    cyl(.04, .04, 3, 0xdddddd, 0, 3, 3.6, bt); bx(1.1, .7, .04, 0xe0302c, .6, 4.1, 3.6, bt);
    anim.push(tm => { bt.position.y = -.75 + Math.sin(tm * 1.2 + 1) * .1; bt.rotation.z = Math.sin(tm * .7) * .03; });
    /* swimmers with snorkels, dive flag, bubbles */
    for (let k = 0; k < 5; k++) { const sw = new THREE.Group(), [px, pz] = [-6 - rnd() * 12, -14 + rnd() * 28]; const hd = new THREE.Mesh(new THREE.SphereGeometry(.2, 10, 8), lm(skins[k % 5])); sw.add(hd); bx(.34, .08, .12, 0x222222, 0, .02, .17, sw); cyl(.025, .025, .5, 0xe8741a, .12, .28, .05, sw); const bd = bx(.45, .2, 1.0, tees[k + 1], 0, -.1, -.62, sw); void bd; bx(.16, .05, .34, 0xffc53d, -.12, -.1, -1.3, sw); bx(.16, .05, .34, 0xffc53d, .12, -.1, -1.3, sw);
      const [wx, wz] = wpos(c, px, pz); sw.position.set(wx, -.95, wz); sw.rotation.y = rnd() * 6.28; scene.add(sw); const ph = rnd() * 6; anim.push(tm => { sw.position.y = -.95 + Math.sin(tm * 1.5 + ph) * .05; sw.rotation.z = Math.sin(tm * 1.1 + ph) * .08; }); }
    { const fb = new THREE.Group(); bx(.5, .6, .5, 0xffffff, 0, .1, 0, fb); const fl = bx(1.3, .8, .04, 0xe0302c, 0, 1.4, 0, fb); const d = bx(1.3, .12, .05, 0xffffff, 0, 1.4, .03, fb); d.rotation.z = .5; cyl(.04, .04, 1.4, 0xdddddd, -.6, .9, 0, fb); const [fx, fz] = wpos(c, -17, 9); fb.position.set(fx, -.9, fz); scene.add(fb); anim.push(tm => { fb.position.y = -.9 + Math.sin(tm * 1.3) * .06; }); }
    for (let k = 0; k < 9; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, transparent: true, depthWrite: false, opacity: 0 })), ph = rnd(), [bx0, bz0] = wpos(c, -18 - (k % 3) * 7, -8 + k * 2.6); scene.add(sp); anim.push(tm => { const u = (tm * .4 + ph) % 1; sp.position.set(bx0, -.8 + u * .6, bz0); const q = .3 + u * .5; sp.scale.set(q, q, 1); sp.material.opacity = Math.sin(u * Math.PI) * .7; }); }
    /* dive shop on the beach */
    const hs = new THREE.Group(); const [hx, hz] = wpos(c, 5, -4); hs.position.set(hx, c.y, hz); hs.rotation.y = c.yaw; scene.add(hs);
    bx(6, 3, 5, 0x18b7a6, 0, 1.5, 0, hs); const rf = new THREE.Mesh(new THREE.BoxGeometry(7, .2, 6), lm(0xe8741a)); rf.position.y = 3.1; hs.add(rf); bx(.2, 2, 3, 0x1b3a55, -3.05, 1.2, 0, hs);
    const sgn = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.3), new THREE.MeshBasicMaterial({ map: signTex(512, 123, 'SNORKEL & SCUBA', 'Gear · lessons · boat trips', '#0b3c5d', '#ffffff', '#ffc53d') })); sgn.position.set(-3.2, 3.9, 0); sgn.rotation.y = -Math.PI / 2; hs.add(sgn);
    [0, 1, 2, 3, 4].forEach(k => { bx(.9, .06, .35, [0xffd23a, 0xff5c8a, 0x22d3ee, 0x7ddc5a, 0xe8741a][k], -3.4 + 0, .5 + k * .02, -2 + k * .9, hs).rotation.z = .3; });
    const dv = person('#111827', '#111827', '#8d5524', { hair: '#111' }); bx(.28, .7, .2, 0xe8741a, 0, 1.15, -.28, dv); const [dx, dz] = wpos(c, -3, 6); dv.position.set(dx, c.y + .05, dz); dv.rotation.y = face(c.rx, c.rz); scene.add(dv); idle(dv, c.y + .05, 0);
  }

  /* --- zipline and adventure park --- */
  { const tc = GU(.35), [g, c] = grp(tc, -24);
    const A = new THREE.Vector3(8, 18, -34), B = new THREE.Vector3(8, 8.6, 38);
    [[A, 17.5, -34], [B, 8, 38]].forEach(([p, h, z]) => { [[-2, -2], [2, -2], [-2, 2], [2, 2]].forEach(([dx, dz]) => cyl(.22, .26, h, 0x6b4a2e, 8 + dx, h / 2, z + dz, g)); bx(5.6, .3, 5.6, 0x8a6a48, 8, h, z, g); [[-2.7, 0], [2.7, 0]].forEach(([dx]) => bx(.1, 1.1, 5.4, 0x6b4a2e, 8 + dx, h + .7, z, g)); bx(5.6, .1, .1, 0x6b4a2e, 8, h + 1.2, z + 2.7, g); const rf = new THREE.Mesh(new THREE.ConeGeometry(.72, 1, 4).rotateY(Math.PI / 4), lm(0x2f7a45)); rf.scale.set(8.2, 1.8, 8.2); rf.position.set(8, h + 3.8, z); g.add(rf); [[-2, -2], [2, 2]].forEach(([dx, dz]) => cyl(.08, .08, 3, 0x6b4a2e, 8 + dx, h + 2.2, z + dz, g)); });
    for (let k = 0; k < 14; k++) bx(1.6, .1, .12, 0x8a6a48, 8, 1 + k * 1.2, -36.2, g);
    const a2 = A.clone().add(new THREE.Vector3(.5, .4, 0)), b2 = B.clone().add(new THREE.Vector3(.5, .4, 0)); cable(a2, b2, .05, 0xd8dce0, g); cable(a2.clone().add(new THREE.Vector3(-1.2, 0, 0)), b2.clone().add(new THREE.Vector3(-1.2, 0, 0)), .05, 0xd8dce0, g);
    [0, .5].forEach((off, k) => { const r = new THREE.Group(), pr = person(tees[(k * 3 + 1) % 8], '#27303d', skins[k + 1], { hair: '#2b1d14' }); pr.position.y = -2.1; pr.userData.arms.forEach(a => (a.rotation.z = (a.position.x > 0 ? -1 : 1) * .3 + Math.PI)); pr.userData.arms.forEach(a => (a.rotation.x = 0)); r.add(pr); const hm = new THREE.Mesh(new THREE.SphereGeometry(.2, 10, 8, 0, 6.28, 0, 1.6), lm(k ? 0xff5c8a : 0xffd23a)); hm.position.y = -2.1 + 1.66; r.add(hm); bx(.5, .12, .35, 0x222222, 0, -.2, 0, r); r.rotation.y = 0; g.add(r);
      anim.push(tm => { const u = ((tm / 6.5) + off) % 1, e = u * u * (3 - 2 * u); r.position.set(8.2 - .6 * (k ? 1 : 0), lerp(A.y + .4, B.y + .4, e), lerp(A.z, B.z, e)); r.rotation.x = -.06; }); });
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.5), new THREE.MeshBasicMaterial({ map: signTex(512, 137, 'ZIPLINE', 'Rainforest adventure park', '#1f4d2c', '#ffffff', '#ffc53d'), side: THREE.DoubleSide })); const q = GP(.35 - .015, -9); cyl(.08, .08, 3, 0x6b4f33, q.x, q.y + 1.5, q.z, scene); sg.position.set(q.x, q.y + 3.1, q.z); sg.rotation.y = face(q.rx, q.rz); scene.add(sg);
    /* quad bikes and helmets */
    for (let k = 0; k < 2; k++) { const qd = new THREE.Group(); bx(1.1, .5, 1.9, [0xe0302c, 0xffc53d][k], 0, .75, 0, qd); bx(.9, .3, .8, 0x222222, 0, 1.1, -.2, qd); [[-.6, .7], [.6, .7], [-.6, -.7], [.6, -.7]].forEach(([x, z]) => { const w = cyl(.32, .32, .35, 0x1a1a1a, x, .32, z, qd); w.rotation.z = Math.PI / 2; }); bx(1.2, .08, .08, 0x222222, 0, 1.35, .6, qd); const [qx, qz] = wpos(c, -3 - k * 0, -6 + k * 3.6); qd.position.set(qx, c.y, qz); qd.rotation.y = c.yaw + Math.PI / 2 + .3 * k; scene.add(qd); }
    for (let k = 0; k < 5; k++) { const hm = new THREE.Mesh(new THREE.SphereGeometry(.28, 10, 8, 0, 6.28, 0, 1.6), lm([0xff5c8a, 0xffd23a, 0x22d3ee, 0x7ddc5a, 0xe8741a][k])); const [hx, hz] = wpos(c, -7, -1 + k * .7); hm.position.set(hx, c.y + .5, hz); scene.add(hm); }
    { const n = 34, im = new THREE.InstancedMesh(new THREE.ConeGeometry(2, 9, 7).translate(0, 4.5, 0), lm(0xffffff), n), o = new THREE.Object3D(), gc = ['#2f7a35', '#3f9a3f', '#256a2c'].map(x => new THREE.Color(x)); for (let i = 0; i < n; i++) { const [px, pz] = wpos(c, 13 + rnd() * 22, -42 + rnd() * 86), y = ground(tc, -24 - 13 - rnd() * 22).y; o.position.set(px, c.y - 1, pz); o.scale.setScalar(.7 + rnd() * 1.1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, gc[i % 3]); void y; } scene.add(im); }
  }

  /* --- horseback on the beach --- */
  const horses = [];
  { const tc = GU(.48), cc = coastAt(tc), [g, c] = grp(tc, cc - 2);
    const cols = [0x7a4a2a, 0x2a2420, 0x9a5a2a, 0xe8e4dc], legs = [];
    for (let h = 0; h < 4; h++) {
      const H = new THREE.Group(), hc = cols[h], dark = lm(0x1b1512);
      bx(.75, .85, 2.1, hc, 0, 1.45, 0, H); const nk = bx(.38, .95, .45, hc, 0, 2.05, 1.15, H); nk.rotation.x = -.45; const hd = bx(.34, .38, .95, hc, 0, 2.5, 1.62, H); hd.rotation.x = .3; bx(.1, .8, .2, 0x1b1512, 0, 2.15, .95, H).rotation.x = -.45; bx(.14, .95, .24, 0x1b1512, 0, 1.2, -1.15, H).rotation.x = .25;
      [[-.25, 1], [.25, 1], [-.25, -1], [.25, -1]].forEach(([x, z], i) => { const lg = new THREE.Group(); lg.position.set(x, 1.1, z * .8); bx(.17, 1.1, .17, hc, 0, -.55, 0, lg); bx(.18, .12, .2, 0x111111, 0, -1.1, .02, lg); H.add(lg); legs.push([lg, h, i]); });
      bx(.7, .08, .9, 0x6b2a1a, 0, 1.92, 0, H);
      const rd = person(tees[(h * 2 + 1) % 8], '#e9e2d0', skins[h % 5], { dress: h === 1, hat: '#e0c070', hair: '#2b1d14' }); rd.position.set(0, 1.55, -.05); H.add(rd);
      H.scale.setScalar(1.5); H.userData = { ph: h * 1.7, off: -24 + h * 12 }; scene.add(H); horses.push(H);
    }
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.4), new THREE.MeshBasicMaterial({ map: signTex(512, 143, 'HORSEBACK RIDING', 'Beach & trail rides', '#4a2e1b', '#ffffff', '#ffc53d'), side: THREE.DoubleSide })); const q = GP(.46, 8); cyl(.08, .08, 3, 0x6b4f33, q.x, q.y + 1.5, q.z, scene); sg.position.set(q.x, q.y + 3.1, q.z); sg.rotation.y = face(-q.rx, -q.rz); scene.add(sg);
    const st = new THREE.Group(); const [sx, sz] = wpos(c, 6, 20); st.position.set(sx, c.y, sz); st.rotation.y = c.yaw; scene.add(st); bx(6, 3, 5, 0x9a7a52, 0, 1.5, 0, st); const sr = new THREE.Mesh(new THREE.BoxGeometry(7, .2, 6), lm(0xa33a2c)); sr.position.y = 3.1; st.add(sr); bx(2, 1.4, .6, 0x5a3a22, -3.1, .7, 0, st);
    const upd = (tm) => { horses.forEach((H, h) => { const sp = 1.2, z = ((tm * sp + H.userData.off + 50) % 100) - 50; const lat = cc + 6 + (h % 2) * 3.6; const p = gp(tc, lat); const [x, zz] = offs(p, z, -(lat)); H.position.set(p.x + p.tx * z, -.95 + Math.abs(Math.sin(tm * 3 + H.userData.ph)) * .05, p.z + p.tz * z); void x; void zz; H.rotation.y = p.yaw; });
      legs.forEach(([lg, h, i]) => { lg.rotation.x = Math.sin(tm * 3 + horses[h].userData.ph + (i % 2 ? 0 : Math.PI) + (i > 1 ? 1.5 : 0)) * .5; }); };
    anim.push(upd);
  }

  /* --- Creole lunch (local kitchen) --- */
  { const tc = GU(.61), [g, c] = grp(tc, -20);
    bx(11, 3.4, 7, 0xe8a030, 6, 1.7, -2, g); bx(.3, 1.2, 7, 0x5a3a22, 0, 1.1, -2, g); const rf = bx(14, .22, 11, 0x9aa3ad, 4.5, 3.9, -1, g); rf.rotation.z = .12;
    [[-.5, -5], [-.5, 1.4]].forEach(([x, z]) => cyl(.14, .14, 3.6, 0x6b4a2e, x, 1.8, z, g)); bx(.2, .9, 6.6, 0xe9d7b0, -.4, 1.5, -2, g);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.5), new THREE.MeshBasicMaterial({ map: signTex(512, 148, 'LOCAL KITCHEN', 'Creole lunch · fresh juice', '#3a2012', '#ffffff', '#ffc53d') })); sg.position.set(-.8, 4.7, -2); sg.rotation.y = -Math.PI / 2; g.add(sg);
    const chk = tex(64, 64, gx => { gx.fillStyle = '#ffffff'; gx.fillRect(0, 0, 64, 64); gx.fillStyle = '#c4372b'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) gx.fillRect(i * 16, j * 16, 16, 16); }), cm = new THREE.MeshLambertMaterial({ map: chk });
    const food = [0xe0302c, 0xffc53d, 0x7ddc5a, 0x8a4a22, 0xe8741a];
    for (let k = 0; k < 4; k++) { const z = -7 + k * 4.6, x = -7.5; bx(2.2, .12, 2.2, 0, x, 1.05, z, g, cm); cyl(.1, .1, 1, 0x6b4a2e, x, .5, z, g); bx(.8, .5, 3, 0x8a6a48, x - 1.8, .3, z, g); bx(.8, .5, 3, 0x8a6a48, x + 1.8, .3, z, g); for (let p = 0; p < 3; p++) { cyl(.32, .32, .04, 0xffffff, x - .5 + p * .5, 1.14, z + (p % 2 ? .4 : -.4), g); bx(.2, .1, .2, food[(k + p) % 5], x - .5 + p * .5, 1.2, z + (p % 2 ? .4 : -.4), g); } fairy.push(...wpos(c, x, z).flatMap((v, i) => i ? [c.y + 3, v] : [v]).slice(0, 3)); }
    for (let k = 0; k < 6; k++) { const pr = person(tees[(k + 4) % 8], '#27303d', skins[k % 5], { dress: k % 3 === 1, hair: '#2b1d14', hat: k % 4 === 0 ? '#e0c070' : null }); pr.position.set(-7.5 + (k % 2 ? 2.4 : -2.4), .5, -7 + (k >> 1) * 4.6 + (k % 2 ? .6 : -.6)); pr.rotation.y = k % 2 ? -Math.PI / 2 : Math.PI / 2; g.add(pr); const ph = rnd() * 6; anim.push(tm => { pr.position.y = .5 + Math.abs(Math.sin(tm * 1.6 + ph)) * .02; }); }
    const ck = person('#ffffff', '#27303d', '#6b4226', { hair: '#111', hat: '#ffffff' }); ck.position.set(3, .06, -5); ck.rotation.y = -Math.PI / 2; g.add(ck); ck.userData.arms[1].rotation.x = -1;
    cyl(.7, .6, .9, 0x2a2d33, 3.5, .45, -.3, g); bx(.9, .06, .9, 0xff6a1a, 3.5, .93, -.3, g, new THREE.MeshBasicMaterial({ color: 0xff7a22 }));
    for (let s = 0; s < 3; s++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, transparent: true, depthWrite: false, opacity: 0, color: 0xb8b8c0 })), ph = rnd(), [gx, gz] = wpos(c, 3.5, -.3); scene.add(sp); anim.push(tm => { const u = (tm * .22 + ph) % 1; sp.position.set(gx, c.y + 1.2 + u * 6, gz); const q = 1 + u * 3.5; sp.scale.set(q, q, 1); sp.material.opacity = Math.sin(u * Math.PI) * .38; }); }
    [[0xe8741a, 1], [0xe0302c, 2], [0x7ddc5a, 3]].forEach(([col, i]) => { for (let a = 0; a < 3; a++) bx(.7, .45, .7, col, 11, .25 + a * .45, -5 + i * 1.1, g); });
    for (let k = 0; k < 8; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.3, 8, 6), lm(0x6b4a2e)); m.position.set(1.2 + (k % 4) * .5, .3 + (k >> 2) * .5, 4.6); g.add(m); }
  }

  /* --- weather: shelter, puddle and a passing shower --- */
  { const tc = GU(.74), [g, c] = grp(tc, -7);
    bx(.2, 3, .2, 0x6b4f33, 0, 1.5, -2, g); bx(.2, 3, .2, 0x6b4f33, 0, 1.5, 2, g); bx(2.6, .2, 5, 0x2f6b86, -.4, 3.1, 0, g); bx(.15, 2.6, 4.6, 0x3a3f46, 1.2, 1.4, 0, g); bx(.6, .12, 4, 0x8a6a48, .6, .8, 0, g);
    [[-.5, -1.2, '#e0302c'], [-.4, 1.1, '#ffc53d']].forEach(([x, z, uc], k) => { const pr = person(tees[k * 3 + 1], '#27303d', skins[k + 2], { dress: !!k, hair: '#2b1d14' }); pr.position.set(x - 1.6, .05, z); pr.rotation.y = -Math.PI / 2; g.add(pr); const um = new THREE.Mesh(new THREE.ConeGeometry(.75, .38, 12), lm(uc)); um.position.set(x - 1.6, 2.15, z); g.add(um); cyl(.02, .02, 1, 0x333333, x - 1.6, 1.7, z, g); });
    [[-4, 6], [-7, -5], [-5, 2]].forEach(([x, z]) => { const pd = new THREE.Mesh(new THREE.CircleGeometry(1.6, 16), new THREE.MeshStandardMaterial({ color: 0x4a5a70, roughness: .08, metalness: .4 })); pd.rotation.x = -Math.PI / 2; pd.scale.set(1.8, 1, 1); const [px, pz] = wpos(c, x - 3, z); pd.position.set(px, c.y + .07, pz); pd.rotation.z = c.yaw; scene.add(pd); });
    for (let k = 0; k < 4; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: 0x4a5160, transparent: true, depthWrite: false, opacity: .0 })); const [px, pz] = wpos(c, -90 - k * 30, -90 + k * 60); sp.position.set(px, 26 + k * 4, pz); sp.scale.set(120, 50, 1); scene.add(sp); sp.userData.dark = true; weatherClouds.push(sp); }
  }

  /* --- seafood on the beach (and the rainbow) --- */
  { const tc = GU(.87), cc = coastAt(tc), [g, c] = grp(tc, cc - 4);
    bx(20, .3, 15, 0x9a7a52, -8, .25, 0, g);
    for (let k = 0; k < 5; k++) { const x = -3.5 - (k % 2) * 8, z = -5.5 + (k >> 1) * 5.2 + (k % 2) * 1.2; cyl(.9, .9, .08, 0xffffff, x, 1.2, z, g); cyl(.1, .1, 1.1, 0x6b4a2e, x, .75, z, g); cyl(.05, .05, 3.6, 0xdddddd, x, 2.9, z, g); const um = new THREE.Mesh(new THREE.ConeGeometry(2.1, .8, 8), lm([0xe0302c, 0xffffff, 0x18b7a6, 0xffc53d, 0xff8fa3][k])); um.position.set(x, 4.5, z); g.add(um); fairy.push(...wpos(c, x, z).flatMap((v, i) => i ? [c.y + 1.4, v] : [v]).slice(0, 3));
      const dn = person(tees[(k + 3) % 8], '#e9e2d0', skins[k % 5], { dress: k % 2, hair: '#2b1d14' }); dn.position.set(x + 1.1, .4, z + .2); dn.rotation.y = Math.PI / 2 * (k % 2 ? 1 : -1) + .6; g.add(dn); const ph = rnd() * 6; anim.push(tm => { dn.position.y = .4 + Math.abs(Math.sin(tm * 1.5 + ph)) * .02; }); }
    bx(5, 1.2, 2, 0xd8dce0, 2.5, .8, 5, g); for (let k = 0; k < 6; k++) { const f = bx(.9, .22, .3, [0xf0a040, 0xc8d0d6, 0xe05040][k % 3], 1 + k * .65, 1.5, 5, g); f.rotation.y = k * .4; }
    { const lb = new THREE.Group(); bx(1.6, .9, 2.2, 0xe0302c, 0, 0, 0, lb); [-1, 1].forEach(s => { bx(.5, .5, 1.6, 0xe0302c, s * 1.2, 0, 1.4, lb); bx(.8, .5, .9, 0xc4372b, s * 1.5, 0, 2.2, lb); }); bx(.3, .3, 1.4, 0xe0302c, 0, 0, -1.8, lb); lb.position.set(3.2, 4.6, -4); lb.scale.setScalar(.9); g.add(lb); bx(.1, 3.2, .1, 0x6b4f33, 3.2, 2.4, -4, g); anim.push(tm => { lb.rotation.y = Math.sin(tm * .9) * .35; }); }
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), new THREE.MeshBasicMaterial({ map: signTex(512, 128, 'SEAFOOD GRILL', 'Fresh fish · lobster · rum punch', '#7a1f1a', '#ffffff', '#ffc53d'), side: THREE.DoubleSide })); sg.position.set(2.8, 7, 4); sg.rotation.y = Math.PI / 2; g.add(sg);
    for (let x = -16; x <= 2; x += 2) { const f = Math.sin((x + 16) / 18 * Math.PI), [px, pz] = wpos(c, x, -7.6); fairy.push(px, c.y + 3.4 - f * .3, pz); }
    const ch = person('#ffffff', '#27303d', '#8d5524', { hair: '#111', hat: '#ffffff' }); ch.position.set(1.6, .4, 2.2); ch.rotation.y = Math.PI; g.add(ch);
    const R = [0xe0302c, 0xf08a20, 0xffd23a, 0x4caf50, 0x2196f3, 0x3f51b5, 0x8e44ad]; bowGrp = new THREE.Group(); R.forEach((col, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(150 - i * 3, 1.5, 6, 80, Math.PI), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, fog: false, depthWrite: false, side: THREE.DoubleSide })); bowGrp.add(m); });
    const q = GP(.87, 340); bowGrp.position.set(q.x, -12, q.z); bowGrp.rotation.y = Math.atan2(q.rx, q.rz); bowGrp.visible = false; scene.add(bowGrp);
  }

  /* --- sunset dinner terrace --- */
  { const tc = .806, [g, c] = grp(tc, -26);
    const warm = new THREE.MeshLambertMaterial({ color: 0x3a2a24, emissive: 0xffb36a, emissiveIntensity: .7 });
    bx(12, 5.4, 22, 0xf2ece0, 6, 2.7, 0, g); bx(.3, 3.6, 18, 0, -.1, 2.4, 0, g, warm); bx(13, .5, 23, 0x3a3f46, 6, 5.7, 0, g);
    bx(15, .3, 24, 0x9a7a52, -8, .2, 0, g); [-9, -4, 1, 6].forEach(z => cyl(.15, .15, 4, 0xf4f0e6, -15, 2, z * 1.1, g)); bx(.2, .2, 24, 0xf4f0e6, -15, 4, 0, g);
    for (let k = 0; k < 6; k++) { const x = -6 - (k % 2) * 5.5, z = -8 + (k >> 1) * 7 + (k % 2) * 1.2; cyl(.95, .95, .06, 0xffffff, x, 1.25, z, g); cyl(.9, .9, .02, 0xffffff, x, 1.3, z, g); cyl(.1, .1, 1.05, 0xf4f0e6, x, .75, z, g); cyl(.05, .05, .3, 0xffe9b0, x, 1.45, z, g); fairy.push(...wpos(c, x, z).flatMap((v, i) => i ? [c.y + 1.7, v] : [v]).slice(0, 3));
      [[.9, 0], [-.9, 0]].forEach(([dx]) => bx(.5, .5, .5, 0x3a2a1a, x + dx * 1.1 * (k % 2 ? 1 : 1), .55, z + (dx > 0 ? .1 : -.1), g)); }
    for (let x = -14; x <= -1; x += 1.6) { [-10, 0, 10].forEach(z => { const f = Math.sin((x + 14) / 13 * Math.PI), [px, pz] = wpos(c, x, z); fairy.push(px, c.y + 4 - f * .5, pz); }); }
    [[-6.6, -3.6, '#ffffff', false, '#1b2430'], [-7, -2.6, '#c4372b', true, 0]].forEach(([x, z, sh, dr, pn], k) => { const pr = person(sh, pn || '#1b2430', skins[k + 1], { dress: dr, hair: '#2b1d14' }); pr.position.set(x, .4, z); pr.rotation.y = k ? Math.PI / 2 : -Math.PI / 2 + .2; g.add(pr); idle(pr, .4, k); });
    const wt = person('#ffffff', '#111827', '#8d5524', { hair: '#111' }); wt.position.set(-9.5, .4, 5); wt.rotation.y = Math.PI; wt.userData.arms[1].rotation.x = -1.2; g.add(wt);
    bx(4, .3, 3.6, 0x4a3a2a, -4, .35, 11.6, g); const gt = person('#7a1f1a', '#1b2430', '#c68642', { hair: '#111', hat: '#e0c070' }); gt.position.set(-4, .5, 11.6); gt.rotation.y = -Math.PI / 2; gt.userData.arms.forEach(a => (a.rotation.x = -.9)); g.add(gt); bx(.3, .8, .1, 0x8a5a2a, -4.4, 1.2, 11.9, g).rotation.z = .4;
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.6), new THREE.MeshBasicMaterial({ map: signTex(512, 128, 'SUNSET TERRACE', 'Dinner · drinks · live music', '#2a1a35', '#ffffff', '#ffc53d') })); sg.position.set(-15.6, 5.6, -3); sg.rotation.y = -Math.PI / 2; g.add(sg);
  }

  /* --- the end of the day: back at the hotel --- */
  { const tc = .915, [g, c] = grp(tc, -36);
    [[-17, 18, 12], [1, 16, 14], [17, 18, 12]].forEach(([z, len, h]) => { bx(14, h, len, 0xffffff, 0, h / 2, z, g, resortMat); bx(14.8, .6, len + .8, 0x4a4f55, 0, h + .3, z, g); });
    bx(12, .5, 11, 0xffffff, -11.5, 5.4, 0, g); [[-16.5, -4.5], [-16.5, 4.5], [-7, -4.5], [-7, 4.5]].forEach(([x, z]) => cyl(.38, .38, 5.2, 0xf4f0e6, x, 2.6, z, g));
    bx(.3, 3.8, 7, 0, -7.1, 1.9, 0, g, new THREE.MeshLambertMaterial({ color: 0x3a2a24, emissive: 0xffc27a, emissiveIntensity: .9 }));
    bx(26, .06, 5, 0xa33a2c, -20, .09, 0, g);
    const bn = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 2.4), new THREE.MeshBasicMaterial({ map: signTex(512, 128, 'TOUR COMPLETE', 'Thank you. See you again soon.', '#12304d', '#ffffff', '#ffc53d') })); bn.position.set(-17.4, 6.5, 0); bn.rotation.y = -Math.PI / 2; g.add(bn);
    for (let x = -34; x <= -9; x += 2.2) [-3.2, 3.2].forEach(z => { cyl(.06, .06, 1.1, 0x5a4028, x, .55, z, g); const [px, pz] = wpos(c, x, z); fairy.push(px, c.y + 1.2, pz); });
    const dm = person('#1b2430', '#1b2430', '#6b4226', { hair: '#111', hat: '#1b2430' }); dm.position.set(-17.6, .09, 3.2); dm.rotation.y = -Math.PI / 2; dm.userData.arms[1].rotation.x = -1.2; g.add(dm); idle(dm, .09, 0);
    const bh = person('#c4372b', '#1b2430', '#8d5524', { hat: '#c4372b' }); bh.position.set(-16, .09, -3.4); bh.rotation.y = -Math.PI / 2; g.add(bh); idle(bh, .09, 1); const cart = new THREE.Group(); bx(1.3, .08, .8, 0xc8a24a, 0, .45, 0, cart); bx(.06, 1.2, .06, 0xc8a24a, -.6, 1, 0, cart); bx(.06, 1.2, .06, 0xc8a24a, .6, 1, 0, cart); const s1 = suitcase('#1d4ed8', 1.1); s1.position.set(-.3, .5, 0); cart.add(s1); cart.position.set(-14.6, .08, -3.4); cart.rotation.y = Math.PI / 2; g.add(cart);
    const rr = gp(tc, 0), ry = face(-rr.rx, -rr.rz);
    const cp = [['#2d5f9a', '#c68642', false, -.6], ['#ff8fa3', '#f1c9a5', true, .6]].map(([sh, sk, dr, ff], k) => { const pr = person(sh, '#27303d', sk, { dress: dr, hair: '#2b1d14', hat: dr ? '#f3e3b5' : null }); const [x, z] = offs(rr, ff, 9.4 + k * .1); pr.position.set(x, rr.y + .07, z); pr.rotation.y = ry + (k ? .5 : -.4) + Math.PI; scene.add(pr); pr.userData.arms[1].rotation.z = 2.5; idle(pr, rr.y + .07, k * 1.4); anim.push(tm => { pr.userData.arms[1].rotation.z = 2.5 + Math.sin(tm * 4 + k) * .35; }); return pr; });
    [['#e0302c', -1.2], ['#ffc53d', .1]].forEach(([c0, f]) => { const sc = suitcase(c0); const [x, z] = offs(rr, f, 10.6); sc.position.set(x, rr.y + .07, z); scene.add(sc); }); void cp;
  }

  /* fillers for the long detour: palms, hill trees */
  { const pl = []; for (let i = 0; i < 80; i++) { const t = GU(rnd()), lat = coastAt(t) - 3 - rnd() * 9, q = gp(t, lat); pl.push({ x: q.x, y: q.y, z: q.z, h: 5.5 + rnd() * 3.5, ang: rnd() * 6.28, lean: .06 + rnd() * .1 }); } addPalms(pl);
    const n = 170, im = new THREE.InstancedMesh(new THREE.ConeGeometry(2.2, 9, 7).translate(0, 4.5, 0), lm(0xffffff), n), o = new THREE.Object3D(), gc = ['#2f7a35', '#3f9a3f', '#256a2c', '#4c9a45'].map(x => new THREE.Color(x));
    for (let i = 0; i < n; i++) { const t = GU(rnd()), lat = -(18 + rnd() * 100); if (inZone(t) && lat > -60) { o.scale.setScalar(.0001); } else { const q = gp(t, lat); o.position.set(q.x, q.y - 1, q.z); o.scale.setScalar(.7 + rnd() * 1.2); } o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, gc[i % 4]); }
    scene.add(im); }

  const lampPts = [];
  {
    const ranges = [[.02, .13], [.76, .98]], list = [];
    ranges.forEach(([a, b]) => { const n = Math.floor((b - a) * PATH_LEN / 15); for (let i = 0; i < n; i++) list.push(lerp(a, b, i / n)); });
    const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(.07, .09, 5.4, 6).translate(0, 2.7, 0), new THREE.MeshLambertMaterial({ color: 0x2b333b }), list.length);
    const o = new THREE.Object3D();
    list.forEach((t, i) => { frame(t); o.position.set(F.px - F.rx * 6.2, 0, F.pz - F.rz * 6.2); o.updateMatrix(); poles.setMatrixAt(i, o.matrix); lampPts.push(o.position.x, 5.5, o.position.z); });
    scene.add(poles);
  }
  const glowGeo = new THREE.BufferGeometry(); glowGeo.setAttribute('position', new THREE.Float32BufferAttribute(lampPts, 3));
  const lampGlow = new THREE.Points(glowGeo, new THREE.PointsMaterial({ map: glowTex, size: 6, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(lampGlow);
  const fairyGeo = new THREE.BufferGeometry(); fairyGeo.setAttribute('position', new THREE.Float32BufferAttribute(fairy, 3));
  const fairyGlow = new THREE.Points(fairyGeo, new THREE.PointsMaterial({ map: glowTex, size: 2.6, color: 0xffd9a0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(fairyGlow);

  /* ---- the taxi (a white Tahoe-style SUV) ---- */
  const taxi = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xf6f8fa, emissive: 0x4a525c, metalness: .15, roughness: .4 });
  const glassM = new THREE.MeshStandardMaterial({ color: 0x0f2338, metalness: .6, roughness: .12 });
  const blueM = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, emissive: 0x0a1f66, metalness: .2, roughness: .4 });
  const goldM = new THREE.MeshStandardMaterial({ color: 0xffc53d, metalness: .3, roughness: .4 });
  const darkM = new THREE.MeshStandardMaterial({ color: 0x14181d, roughness: .8 });
  const add = (geo, mat, x, y, z, rx = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.x = rx; taxi.add(m); return m; };
  /* white full-size SUV (Tahoe-style). front = -z */
  add(new THREE.BoxGeometry(2.04, .72, 5.3), white, 0, .78, 0);                 /* lower body */
  add(new THREE.BoxGeometry(2.0, .26, 1.45), white, 0, 1.23, -1.93);            /* hood */
  { const sh = new THREE.Shape(); sh.moveTo(-1.25, 1.1); sh.lineTo(2.62, 1.1); sh.lineTo(2.62, 1.8); sh.lineTo(2.5, 1.97); sh.lineTo(-.25, 1.97); sh.lineTo(-1.25, 1.3); sh.closePath();
    const cg = new THREE.ExtrudeGeometry(sh, { depth: 1.96, bevelEnabled: false }); cg.translate(0, 0, -.98); cg.rotateY(-Math.PI / 2);
    add(cg, white, 0, 0, 0); }                                                  /* cabin with raked windshield */
  add(new THREE.BoxGeometry(1.8, .03, 1.2), glassM, 0, 1.655, -.77, -.59);
  [-1, 1].forEach(s => { [[-.4, .35], [.45, 1.45], [1.55, 2.4]].forEach(([z0, z1]) => add(new THREE.BoxGeometry(.03, .36, z1 - z0), glassM, s * .99, 1.66, (z0 + z1) / 2)); });
  add(new THREE.BoxGeometry(1.6, .5, .03), glassM, 0, 1.52, 2.63);               /* rear window */
  add(new THREE.BoxGeometry(2.06, .16, 5.3), darkM, 0, .5, 0);                   /* black lower cladding */
  add(new THREE.BoxGeometry(2.08, .28, .3), darkM, 0, .58, -2.6);                /* front bumper */
  add(new THREE.BoxGeometry(2.08, .28, .3), darkM, 0, .58, 2.6);                 /* rear bumper */
  add(new THREE.BoxGeometry(1.36, .4, .05), darkM, 0, .98, -2.66);               /* grille */
  add(new THREE.BoxGeometry(1.36, .05, .06), goldM, 0, 1.2, -2.67);              /* grille accent bar */
  [-1, 1].forEach(s => { add(new THREE.BoxGeometry(.05, .05, 2.9), darkM, s * .72, 2.0, .7); add(new THREE.BoxGeometry(.12, .16, .2), white, s * 1.07, 1.5, -.85); add(new THREE.BoxGeometry(.04, .14, .17), darkM, s * 1.13, 1.5, -.85); });
  const sideM = new THREE.MeshBasicMaterial({ map: taxiSideTex }), faceM = new THREE.MeshBasicMaterial({ map: taxiTex }), capM = new THREE.MeshBasicMaterial({ color: 0xffc53d });
  const sign = add(new THREE.BoxGeometry(.95, .46, .4), [sideM, sideM, capM, capM, faceM, faceM], 0, 2.21, .75);
  const hl = new THREE.MeshBasicMaterial({ color: 0xfff1c0 }), tl = new THREE.MeshBasicMaterial({ color: 0xff3b30 });
  [-.74, .74].forEach(x => { add(new THREE.BoxGeometry(.5, .13, .06), hl, x, 1.1, -2.67); add(new THREE.BoxGeometry(.3, .4, .06), tl, x, 1.4, 2.66); });
  const wheelG = new THREE.CylinderGeometry(.47, .47, .3, 18); wheelG.rotateZ(Math.PI / 2);
  const rimG = new THREE.CylinderGeometry(.31, .31, .32, 6); rimG.rotateZ(Math.PI / 2); const rimM = new THREE.MeshStandardMaterial({ color: 0xaeb6bf, metalness: .7, roughness: .3 });
  const wheels = [[-1.0, -1.6], [1.0, -1.6], [-1.0, 1.65], [1.0, 1.65]].map(([x, z]) => { const w = add(wheelG, darkM, x, .47, z); w.add(new THREE.Mesh(rimG, rimM)); return w; });
  const head = new THREE.SpotLight(0xfff0c8, 90, 70, .5, .6, 1.4); head.position.set(0, 1, -2.3); taxi.add(head);
  const hTarget = new THREE.Object3D(); hTarget.position.set(0, 0, -22); taxi.add(hTarget); head.target = hTarget;
  const gFront = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: .8 })); gFront.scale.set(4.4, 2.4, 1); gFront.position.set(0, 1, -2.7); taxi.add(gFront);
  const gBack = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff3b30, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: .4 })); gBack.scale.set(3.4, 1.4, 1); gBack.position.set(0, 1.05, 2.8); taxi.add(gBack);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 6.6), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: .55 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .07; taxi.add(shadow);
  { const cols = [0xff5c8a, 0xffffff, 0xff9fb6, 0xc4372b, 0xffc53d, 0xffffff, 0xff5c8a];
    cols.forEach((c, i) => { const bl = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 10), new THREE.MeshStandardMaterial({ color: c, roughness: .3, metalness: .1 })); bl.scale.y = 1.2; const a = i / cols.length * 6.28; bl.position.set(Math.cos(a) * .55, 4.4 + (i % 3) * .4, .5 + Math.sin(a) * .55); honeyG.add(bl);
      const st = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, 1.9, 4), lm(0xdddddd)); st.position.set(bl.position.x * .5, 3.4 + (i % 3) * .2, .5 + (bl.position.z - .5) * .5); honeyG.add(st);
      anim.push(time => { bl.position.y = 4.4 + (i % 3) * .4 + Math.sin(time * 1.6 + i) * .08; }); });
    bx(1.0, .08, .14, 0xffffff, 0, 1.42, -1.9, honeyG); bx(.14, .08, 1.0, 0xffffff, 0, 1.42, -1.9, honeyG);
    honeyG.visible = false; taxi.add(honeyG); }
  const body = new THREE.Group(); scene.add(body); body.add(taxi);

  /* ---- resize ---- */
  let W = 0, H = 0, lastOx = 99;
  function resize() {
    W = innerWidth; H = innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.fov = W < 760 ? 64 : 54;
    lastOx = 99; camera.updateProjectionMatrix();
    measure();
  }

  /* ---- frame update ---- */
  const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3();
  let prevSv = 0, flip = 0, flipT = 0;
  let mx = 0, my = 0, smx = 0, smy = 0, time = 0, wheelRot = 0, lastT = 0, speedS = 0, prevSpeed = 0, brake = 0;
  const tF = { px: 0, pz: 0, tx: 0, tz: 0, rx: 0, rz: 0 };

  function update(dt) {
    time += dt;
    const k = sample(S);
    /* taxi */
    frameU(k.t, tF);
    if (dt > 0) { const v = (S - prevSv) / dt; prevSv = S; if (v < -.12) flipT = 1; else if (v > .12) flipT = 0; flip += (flipT - flip) * (1 - Math.exp(-dt * 3)); }
    const lane = -1.9 + 3.8 * flip;       /* scrolling back: the taxi U-turns into the other lane and drives home */
    body.position.set(tF.px + tF.rx * lane, 0, tF.pz + tF.rz * lane);
    body.rotation.y = Math.atan2(-tF.tx, -tF.tz) + Math.PI * flip;
    const dist = Math.abs(k.t - lastT) * PATH_LEN; lastT = k.t;
    const spd = dt > 0 ? dist / dt : 0; speedS += (spd - speedS) * .2;
    wheelRot += dist / .44; wheels.forEach(w => (w.rotation.x = -wheelRot));
    const acc = speedS - prevSpeed; prevSpeed = speedS;
    brake += ((acc < -.02 && speedS > .3 ? 1 : 0) - brake) * .25;
    const idle = reduce ? 0 : Math.sin(time * 9) * .006 * (speedS > .2 ? 1 : .35);
    taxi.position.y = idle; taxi.rotation.x = clamp(-acc * .01, -.03, .03);
    gBack.material.opacity = (.3 + brake * .6) * Math.max(k.lamps, .5);
    gFront.material.opacity = .85 * Math.max(k.lamps, .1);
    head.intensity = 90 * k.lamps;

    /* sun + light */
    const el = k.el, ce = Math.cos(Math.asin(clamp(el, -.99, .99)));
    sunDir.set(SUN_AZ.x * ce, el, SUN_AZ.z * ce).normalize();
    sunL.position.copy(sunDir).multiplyScalar(120); sunL.color.copy(k.sunC); sunL.intensity = k.sun;
    hemi.color.copy(k.hSky); hemi.groundColor.copy(k.hGnd); hemi.intensity = k.hs;
    scene.fog.color.copy(k.fog); scene.fog.density = k.fd; renderer.setClearColor(k.fog, 1);
    skyMat.uniforms.top.value.copy(k.top); skyMat.uniforms.mid.value.copy(k.mid); skyMat.uniforms.bot.value.copy(k.bot);
    skyMat.uniforms.sunDir.value.copy(sunDir); skyMat.uniforms.sunC.value.copy(k.sunC); skyMat.uniforms.glowI.value = k.glow;
    sunDisc.material.color.copy(k.sunC);
    const sd = 70 + (1 - clamp(el * 3, 0, 1)) * 40; sunDisc.scale.set(sd, sd, 1);

    /* sea colours follow the light */
    const su = seaMat.uniforms;
    su.cA.value.set(0x1fb7b6).multiplyScalar(1); su.cB.value.set(0x0a4f8a);
    su.uLight.value = k.sl;
    shallowMat.color.set(0x38d6c4).multiplyScalar(clamp(k.sl, .4, 1.2)); foamMat.opacity = .25 + .35 * clamp(k.sl, 0, 1);
    su.uFog.value.copy(k.fog); su.uFogD.value = k.fd; su.uSun.value.copy(k.sunC); su.uSpark.value = k.spark; su.uTime.value = reduce ? 0 : time;

    /* camera */
    frameU(k.t, tF);
    smx += (mx - smx) * .06; smy += (my - smy) * .06;
    const P = tF;
    const mob = W < 760, ccl = mob ? lerp(k.cl, -1.9, .75) : k.cl, cll = mob ? k.ll * k.llm : k.ll;
    camPos.set(P.px - P.tx * k.cd + P.rx * (ccl + smx * 1.2), 0, P.pz - P.tz * k.cd + P.rz * (ccl + smx * 1.2));
    camPos.y = Math.max(k.ch + smy * .5, heightAt(ccl, tOldOf(k.t)) + 1.1);
    camTgt.set(P.px + P.tx * k.la + P.rx * cll, k.lh, P.pz + P.tz * k.la + P.rz * cll);
    camera.position.copy(camPos); camera.lookAt(camTgt);
    const ox = W > 1000 ? k.ox : 0, oy = W > 1000 ? k.oy : k.oym, vk = ox * 1000 + oy;
    if (Math.abs(vk - lastOx) > .0008) { lastOx = vk; if (ox || oy) camera.setViewOffset(W, H, -W * ox, H * oy, W, H); else camera.clearViewOffset(); camera.updateProjectionMatrix(); }
    seaMat.uniforms.camPos.value.copy(camPos);
    sky.position.copy(camPos); stars.position.copy(camPos); stars.material.opacity = k.stars; stars.visible = k.stars > .02;
    sunDisc.position.copy(camPos).addScaledVector(sunDir, 700);
    clouds.position.set(camPos.x * .9, 0, camPos.z * .9);
    if (audio.on) { audio.rain.gain.value = k.rain * .22; audio.sea.gain.value = (.05 + .1 * k.sl * (1 - k.rain * .6)) * (k.stars > .5 ? .6 : 1); }
    rain.visible = k.rain > .03; rainMat.opacity = k.rain * .5; rain.position.copy(camPos);
    if (rain.visible && !reduce) { for (let i = 0; i < RN; i++) { const j = i * 6; let y = rpos[j + 1] - 26 * dt; if (y < -8) y += 42; rpos[j + 1] = y; rpos[j + 4] = y - 1.5; } rainGeo.attributes.position.needsUpdate = true; }
    weatherClouds.forEach(c => (c.material.opacity = clamp(k.rain * .85, 0, .9)));
    if (bowGrp) { bowGrp.visible = k.bow > .02; bowGrp.children.forEach(m => (m.material.opacity = k.bow * .5)); }
    cl.forEach(c => { c.material.color.copy(k.cloud); c.material.opacity = k.cloudO; });
    lampGlow.material.opacity = k.lamps; lampGlow.visible = k.lamps > .05;
    fairyGlow.material.opacity = clamp(k.lamps * 1.1, 0, 1); fairyGlow.visible = k.lamps > .12;
    if (resortMat) resortMat.emissiveIntensity = clamp(k.lamps * .9, .08, 1);
    const hv = clamp(1 - Math.abs(S - 20) / .6, 0, 1); honeyG.visible = hv > .02; honeyG.scale.setScalar(Math.max(.001, smooth(hv)));

    /* ambient life */
    if (!reduce) {
      anim.forEach(f => f(time, dt));
      boats.forEach(b => { b.position.y = b.userData.y + Math.sin(time * 1.1 + b.userData.ph) * .12; b.rotation.z = Math.sin(time * .9 + b.userData.ph) * .04; });
      birds.forEach(b => { const u = b.userData; u.a += dt * u.s; b.position.set(pitonC.x + Math.cos(u.a) * u.r, u.y + Math.sin(time + u.ph) * 2, pitonC.z + Math.sin(u.a) * u.r); b.rotation.y = -u.a; b.rotation.z = Math.sin(time * 7 + u.ph) * .3; });
      const pa = time * .13;
      plane.position.set(planeC.x + Math.cos(pa) * 130, 56, planeC.z + Math.sin(pa) * 130);
      plane.rotation.set(0, -pa + Math.PI, -.28);
    }
  }

  /* ---- loop ---- */
  let raf = 0, running = false, last = performance.now(), frames = 0, acc = 0, degraded = false;
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    tgtS = targetS();
    if (reduce) S = tgtS; else { const gap = tgtS - S; let step = gap * (1 - Math.exp(-dt * 2.4)); const cap = dt * (1.9 + Math.max(0, Math.abs(gap) - 3) * .8); S += Math.max(-cap, Math.min(cap, step)); }
    update(dt);
    renderer.render(scene, camera);
    if (!degraded && ++frames > 20) { acc += dt; if (frames === 110) { degraded = true; if (acc / 90 > .03 && pr > 1) { pr = 1; renderer.setPixelRatio(1); resize(); } } }
  }
  function start() { if (!running && !reduce) { running = true; last = performance.now(); raf = requestAnimationFrame(tick); } }
  function stop() { running = false; cancelAnimationFrame(raf); }
  function renderOnce() { tgtS = targetS(); S = tgtS; update(0); renderer.render(scene, camera); }

  addEventListener('resize', () => { resize(); if (!running) renderOnce(); });
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  if (!reduce) addEventListener('pointermove', e => { mx = (e.clientX / innerWidth - .5) * 2; my = (.5 - e.clientY / innerHeight) * 2; }, { passive: true });
  else addEventListener('scroll', renderOnce, { passive: true });

  resize(); S = tgtS = targetS(); prevSv = S;
  anim.forEach(f => f(1.7, 0));
  update(0); update(0); renderer.render(scene, camera);
  canvas.classList.add('ready');
  world = { start, stop, renderOnce, setS(v) { S = tgtS = v; } };
  window.__tq = { render: v => { S = v; update(0); renderer.render(scene, camera); }, stop };
  start();
}

/* ------------------------------------------------------------------ */
/* UI: sky colours for the CSS fallback, nav, rail, chip, reveals       */
/* ------------------------------------------------------------------ */
(function () {
  const r = $('.rail'); if (!r) return;
  const chapters = [0, 5, 10, 14, 17, 21, 25], as = $$('a', r);
  as.forEach((a, i) => { if (chapters.includes(i) && i) a.classList.add('ch'); });
  const rn = document.createElement('b'); rn.className = 'rn'; rn.innerHTML = '01<em> / ' + String(as.length).padStart(2, '0') + '</em>';
  const rt = document.createElement('u'); rt.className = 'rt'; rt.style.textDecoration = 'none';
  r.prepend(rt); r.prepend(rn);
})();
const nav = $('#nav'), bar = $('.progress i'), rail = $$('.rail a'), railN = $('.rail .rn'), railEl = $('.rail'), chip = $('#chip'), chipText = $('#chipText');
let lastIdx = -1;
function ui() {
  const y = scrollY, max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  bar.style.transform = 'scaleX(' + clamp(y / max, 0, 1) + ')';
  nav.classList.toggle('scrolled', y > 24);
  const s = targetS(), idx = clamp(Math.round(s), 0, KF.length - 1);
  if (idx !== lastIdx) {
    lastIdx = idx;
    rail.forEach((a, i) => { a.classList.toggle('on', i === idx); a.classList.toggle('pa', i < idx); });
    if (railN) railN.innerHTML = String(idx + 1).padStart(2, '0') + '<em> / ' + String(rail.length).padStart(2, '0') + '</em>';
    if (railEl) railEl.style.setProperty('--p', (idx / (rail.length - 1)).toFixed(3));
    chip.classList.add('swap');
    setTimeout(() => { chipText.textContent = LABELS[idx]; chip.classList.remove('swap'); }, 180);
  }
  const k = sample(clamp(s, 0, KF.length - 1));
  root.style.setProperty('--sky-top', '#' + k.top.getHexString());
  root.style.setProperty('--sky-bot', '#' + k.bot.getHexString());
  /* timeline scrubbed by scroll */
  const tl = $('#timeline');
  if (tl) {
    const r = tl.getBoundingClientRect();
    const p = clamp((innerHeight * .78 - r.top) / (r.height + innerHeight * .1), 0, 1);
    tl.style.setProperty('--draw', p.toFixed(3));
    $$('li', tl).forEach((li, i) => li.classList.toggle('on', p > (i + .35) / 3.2));
  }
}
let ticking = false;
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ui(); ticking = false; }); } }, { passive: true });
addEventListener('resize', () => { measure(); ui(); });
measure(); ui();
chipText.textContent = LABELS[0];

/* reveal on scroll */
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach(el => io.observe(el));
} else $$('.rv').forEach(el => el.classList.add('in'));

/* rail + anchors */
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  const t = $(id); if (!t) return; e.preventDefault();
  if (a.dataset.service) { const w = $('#waBook'); if (w) w.href = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent('Hello ' + CONFIG.brand + ', I would like a quote for: ' + a.dataset.service); }
  t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}));



/* mobile menu */
{ const b = document.getElementById('menuBtn'), n = document.getElementById('mnav');
  if (b && n) {
    const set = o => { n.classList.toggle('open', o); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); };
    b.addEventListener('click', () => set(!n.classList.contains('open')));
    n.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    addEventListener('scroll', () => { if (n.classList.contains('open')) set(false); }, { passive: true });
  } }
