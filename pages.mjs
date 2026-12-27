import { HOTELS, AREAS, MAPS } from './stay.mjs';
import fs from 'fs';
import { art } from './art.mjs';
import { LEAD_CSS, leadHtml, LEAD_JS } from './lead.mjs';
import { LINKS, byKey } from './links.mjs';

const STAY22 = `<script>
  (function (s, t, a, y, twenty, two) {
    s.Stay22 = s.Stay22 || {};
    s.Stay22.params = { lmaID: '6b12bc35fb46b829839f32ec' };
    twenty = t.createElement(a);
    two = t.getElementsByTagName(a)[0];
    twenty.async = 1;
    twenty.src = y;
    two.parentNode.insertBefore(twenty, two);
  })(window, document, 'script', 'https://lma.stay22.com/letmeallez.js');
</script>
`;
const CLARITY = `<script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "xoywsg5ghw");
</script>
`;
const SITE = 'https://mariustaxiandtours.com';
const BRAND = 'Marius Taxi and Tours';
const PHONE = '+1 758 461 4616', WA = '17584614616';
const CLEAN = process.env.CLEAN === '1';   // CLEAN=1 -> links without .html for the live site

const dests = [
  {
    slug: 'toraille-waterfall', name: 'Toraille Waterfall', kicker: 'Destination · South-west Saint Lucia',
    title: 'Toraille Waterfall Taxi & Tour from Castries', desc: 'Private taxi to Toraille Waterfall in Saint Lucia. Your driver takes you there and back, and waits while you walk and cool off in the spray.',
    lead: 'A waterfall you can walk right up to, with cool spray, a rock pool and a short garden path from the entrance.',
    facts: [['Where', 'South-west, near the village of Canaries'], ['Good for', 'A cool stop on a south-coast day'], ['Bring', 'Swimwear, a towel, water shoes'], ['Entry', 'Small fee at the gate. Ask your driver']],
    body: ['Toraille Waterfall drops over a rock face into a shallow pool, and the path from the gate is short and easy. Many visitors stand under the water to cool off after a hot drive.', 'We pick you up at your hotel or resort, drive you across the island, and wait while you walk and swim. The road to the south-west is winding, so a local driver makes the trip more relaxed than a rental car.', 'Toraille combines well with a Pitons viewpoint, Sugar Beach and lunch in Soufrière, so you can see the best of the south in one day.'],
    steps: ['Pickup at your hotel, resort or the airport', 'Scenic drive south through the hills', 'Time at the waterfall, with your driver waiting', 'Optional stops on the way back: a viewpoint or lunch', 'Drop-off at your door'],
    near: ['sugar-beach', 'marigot-bay', 'pigeon-island'],
  },
  {
    slug: 'pigeon-island', name: 'Pigeon Island', kicker: 'Destination · North Saint Lucia',
    title: 'Pigeon Island National Landmark Taxi from Rodney Bay', desc: 'Taxi to Pigeon Island National Landmark in Saint Lucia from Rodney Bay, Gros Islet or Castries. Fort ruins, beaches and a view from the top.',
    lead: 'A national landmark joined to the mainland by a causeway, with old fort ruins, two beaches and a walk to a wide view.',
    facts: [['Where', 'North tip, near Gros Islet and Rodney Bay'], ['Good for', 'History, walking and a beach'], ['Bring', 'Sun hat, water, walking shoes'], ['Entry', 'Park fee at the gate. Ask your driver']],
    body: ['Pigeon Island was once a real island and is now linked to the mainland by a causeway. It has the ruins of an 18th century British fort, shady paths and a short climb that rewards you with a view across the water to Martinique on a clear day.', 'It sits right next to Rodney Bay, so it is an easy ride from most north-coast hotels, and a good first stop on a north island tour.', 'Your driver drops you at the entrance and returns at the time you choose.'],
    steps: ['Pickup at your Rodney Bay, Gros Islet or Castries hotel', 'Short drive to the park entrance', 'Explore the ruins, the beaches and the viewpoint', 'Pickup at the time you agreed', 'Optional lunch in Rodney Bay on the way'],
    near: ['marigot-bay', 'sugar-beach', 'toraille-waterfall'],
  },
  {
    slug: 'sugar-beach', name: 'Sugar Beach', kicker: 'Destination · The Pitons, Soufrière',
    title: 'Sugar Beach & Pitons Taxi Tour in Saint Lucia', desc: 'Private taxi to Sugar Beach in the Pitons area of Saint Lucia, with the twin peaks above you. Pickup from Castries, Rodney Bay and the airports.',
    lead: 'A beach in the shadow of the two Pitons, where the twin peaks rise straight out of the green hillside.',
    facts: [['Where', 'Val des Pitons, near Soufrière'], ['Good for', 'Photos, swimming and the Pitons view'], ['Bring', 'Swimwear, sun cream, camera'], ['Access', 'Ask us about access and any fees']],
    body: ['Sugar Beach sits in the valley between Gros Piton and Petit Piton, the two volcanic peaks that are Saint Lucia’s best known sight. The setting is the reason people come.', 'The drive from the north takes a while and the road bends a lot. Our drivers know the route and the best places to stop for photos on the way.', 'Add Toraille Waterfall or the Sulphur Springs for a full south island day.'],
    steps: ['Pickup at your hotel or the airport', 'Drive south with photo stops on the way', 'Time at the beach with the Pitons above you', 'Optional lunch in Soufrière', 'Drop-off at your door'],
    near: ['toraille-waterfall', 'marigot-bay', 'pigeon-island'],
  },
  {
    slug: 'marigot-bay', name: 'Marigot Bay', kicker: 'Destination · West coast',
    title: 'Marigot Bay Taxi & Day Trip from Castries', desc: 'Taxi to Marigot Bay in Saint Lucia. A sheltered harbour south of Castries with a small ferry, a marina, a beach and waterside restaurants.',
    lead: 'A calm, sheltered harbour ringed by green hills, with a beach, a marina and waterside places to eat.',
    facts: [['Where', 'West coast, south of Castries'], ['Good for', 'A relaxed half day and lunch'], ['Bring', 'Swimwear and a camera'], ['Distance', 'A short ride from Castries']],
    body: ['Marigot Bay is a deep, sheltered inlet with yachts at anchor and steep hills behind. A small ferry crosses the water, and there are cafes and restaurants on both sides.', 'It is close to Castries, so it works for a quick half day, for a cruise ship stop or as a lunch stop on a longer tour.', 'Your driver can wait while you eat and swim, or return at a time you choose.'],
    steps: ['Pickup at your hotel, the port or the airport', 'Short coastal drive to the bay', 'Lunch, a swim or the ferry across', 'Pickup at the time you choose', 'Drop-off at your door'],
    near: ['sugar-beach', 'toraille-waterfall', 'pigeon-island'],
  },
];
const byslug = Object.fromEntries(dests.map(d => [d.slug, d]));

const tour = {
  slug: 'north-island-castries-and-rodney-bay', name: 'North Island: Castries & Rodney Bay',
  title: 'North Island Tour: Castries & Rodney Bay', desc: 'Private north island tour of Saint Lucia: Castries, the market and cathedral, Morne Fortune, Rodney Bay and Pigeon Island, with a local driver.',
  lead: 'A relaxed day in the north: the capital, a hilltop view, the beaches of Rodney Bay and Pigeon Island.',
  stops: [['Castries', 'The capital and its harbour. Walk the market and see the Minor Basilica of the Immaculate Conception.'], ['Morne Fortune', 'The hill above Castries, with old fort buildings and a wide view over the harbour.'], ['Rodney Bay', 'The main resort area, with a long beach, shops and restaurants.'], ['Pigeon Island', 'Fort ruins, two beaches and a short walk to a view.'], ['Gros Islet', 'The fishing town. Come on a Friday evening and the street party is a local tradition.']],
  facts: [['Starts', 'Your hotel, resort, port or airport'], ['Covers', 'Castries to Gros Islet'], ['Group', 'Private, for your party only'], ['Price', 'Quoted before you ride']],
  near: ['pigeon-island', 'marigot-bay'],
};

/* ---------- shared bits ---------- */
const CSS = `
:root{--ink:#0a1f33;--ink2:#12304d;--gold:#ffc53d;--teal:#18b7a6;--sand:#fff4df;--pad:clamp(20px,5vw,72px)}
*{box-sizing:border-box;margin:0}html{scroll-behavior:smooth}
body{font-family:'Manrope',system-ui,sans-serif;color:var(--ink);background:#fffaf0;line-height:1.65;font-size:1.02rem}
h1,h2,h3{font-family:'Fraunces',Georgia,serif;font-weight:700;line-height:1.1;letter-spacing:-.01em}
a{color:inherit}
.nav{position:sticky;top:0;z-index:10;display:flex;align-items:center;gap:24px;padding:12px var(--pad);background:rgba(10,31,51,.88);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fff}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;font-family:'Fraunces',serif;font-weight:700;font-size:1.2rem}
.brand svg{width:30px;height:30px}
.links{display:flex;gap:26px;margin-left:auto;font-weight:600;font-size:.95rem}
.links a{text-decoration:none;opacity:.9}.links a:hover,.links a[aria-current]{opacity:1;text-decoration:underline;text-underline-offset:6px;text-decoration-color:var(--gold)}
.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:999px;font-weight:700;text-decoration:none;border:0;cursor:pointer;font:inherit;font-weight:700}
.btn-gold{background:var(--gold);color:var(--ink)}.btn-gold:hover{filter:brightness(1.06)}
.btn-line{border:2px solid currentColor;background:none}
.nav .btn{padding:10px 20px;font-size:.92rem;box-shadow:0 8px 24px rgba(255,197,61,.28)}
.hero{background:linear-gradient(160deg,#12304d,#0f5b6b 55%,#18b7a6);color:#fff;padding:clamp(56px,9vw,110px) var(--pad) clamp(48px,7vw,84px);position:relative;overflow:hidden}
.hero .in{max-width:860px;position:relative;z-index:1}
.crumbs{font-size:.84rem;opacity:.85;margin-bottom:16px}.crumbs a{text-decoration:none}.crumbs a:hover{text-decoration:underline}
.kick{color:var(--gold);font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:.78rem;margin-bottom:12px}
.hero h1{font-size:clamp(2.2rem,5.4vw,3.8rem);margin-bottom:16px}
.hero p.lead{font-size:1.18rem;max-width:640px;opacity:.95;margin-bottom:26px}
.hero .cta{display:flex;flex-wrap:wrap;gap:12px}
.rate{margin-top:20px;font-weight:600;font-size:.95rem}.stars{color:var(--gold);letter-spacing:.1em}
main{padding:0 var(--pad)}
.wrap{max-width:1000px;margin:0 auto;padding:clamp(36px,6vw,64px) 0}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin:-34px auto 0;max-width:1000px;position:relative;z-index:2}
.facts div{background:#fff;border-radius:16px;padding:16px 18px;box-shadow:0 10px 30px rgba(10,31,51,.12)}
.facts b{display:block;font-size:.74rem;letter-spacing:.12em;text-transform:uppercase;color:#0f5b6b;margin-bottom:4px}
h2{font-size:clamp(1.6rem,3.2vw,2.2rem);margin-bottom:16px}
.wrap p{margin-bottom:14px;max-width:70ch}
.steps{list-style:none;counter-reset:s;display:grid;gap:12px;margin:10px 0 6px;padding:0}
.steps li{counter-increment:s;display:flex;gap:16px;align-items:center;background:#fff;border-radius:14px;padding:14px 18px;box-shadow:0 4px 14px rgba(10,31,51,.07)}
.steps li:before{content:counter(s);flex:none;width:36px;height:36px;border-radius:50%;background:var(--ink);color:var(--gold);display:grid;place-items:center;font-family:'Fraunces',serif;font-weight:700}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.card{display:block;background:#fff;border-radius:18px;overflow:hidden;text-decoration:none;box-shadow:0 6px 20px rgba(10,31,51,.09);transition:transform .25s,box-shadow .25s}
.card:hover{transform:translateY(-4px);box-shadow:0 14px 30px rgba(10,31,51,.16)}
.card .ph{display:block;width:100%;height:140px}
.heroart{position:absolute;right:0;top:0;bottom:0;width:46%;z-index:0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 40%);mask-image:linear-gradient(90deg,transparent,#000 40%);opacity:.95}.heroart svg{width:100%;height:100%;display:block}
@media(max-width:860px){.heroart{display:none}}
.card div{padding:16px 18px 20px}.card small{color:#0f5b6b;font-weight:700;letter-spacing:.1em;text-transform:uppercase;font-size:.72rem}
.card h3{font-size:1.25rem;margin:4px 0 6px}.card p{font-size:.92rem;margin:0;color:#334a5f}
.stops{display:grid;gap:12px}.stops div{background:#fff;border-left:5px solid var(--gold);border-radius:12px;padding:14px 18px;box-shadow:0 4px 14px rgba(10,31,51,.07)}.stops b{font-family:'Fraunces',serif;font-size:1.1rem}
.band{background:var(--ink);color:#fff;border-radius:24px;padding:clamp(26px,5vw,44px);text-align:center;margin:10px 0 0}
.band h2{margin-bottom:8px}.band p{margin:0 auto 20px;opacity:.9}
.band .cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
form.q{display:grid;gap:14px;background:#fff;border-radius:20px;padding:clamp(20px,4vw,32px);box-shadow:0 10px 30px rgba(10,31,51,.1)}
form.q label{display:grid;gap:6px;font-weight:600;font-size:.9rem}
form.q input,form.q select,form.q textarea{font:inherit;padding:12px 14px;border:1.5px solid #cfd8df;border-radius:12px;background:#fff}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.cbox{display:grid;gap:14px}.cbox a{text-decoration:none}
.foot{background:var(--ink);color:#fff;padding:36px var(--pad) 28px;margin-top:40px}
.foot .g{max-width:1000px;margin:0 auto;display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:26px}
.foot h3{font-size:1rem;margin-bottom:10px;color:var(--gold)}.foot a{display:block;text-decoration:none;opacity:.85;padding:2px 0}.foot a:hover{opacity:1;text-decoration:underline}
.foot small{display:block;max-width:1000px;margin:22px auto 0;opacity:.6;font-size:.8rem}
.fab{position:fixed;right:18px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:20;width:52px;height:52px;border-radius:50%;background:#25d366;color:#fff;display:grid;place-items:center;box-shadow:0 8px 22px rgba(0,0,0,.3)}
.menu-btn{display:none;width:44px;height:44px;border-radius:12px;border:0;background:rgba(255,255,255,.12);color:#fff;cursor:pointer;place-items:center;flex:none}.menu-btn svg{width:22px;height:22px}
.mnav{position:fixed;left:12px;right:12px;top:66px;z-index:19;display:none;flex-direction:column;gap:2px;padding:10px;border-radius:20px;background:#0a1f33;box-shadow:0 24px 60px rgba(0,0,0,.45)}.mnav.open{display:flex}
.mnav a{padding:14px;border-radius:12px;font-weight:700;font-size:1.05rem;text-decoration:none;color:#fff}.mnav a:hover{background:rgba(255,255,255,.1)}.mnav .btn{margin-top:6px;justify-content:center;text-align:center;color:var(--ink)}
@media(max-width:860px){.links{display:none}.menu-btn{display:grid}.nav .btn{margin-left:auto}.nav{gap:12px}.hero .cta .btn{width:100%;justify-content:center}.band .cta .btn{width:100%;justify-content:center}.card .ph{height:120px}.foot a{padding:8px 0}.wrap{padding-top:34px;padding-bottom:34px}}
@media(max-width:560px){.nav>.btn{display:none}.menu-btn{margin-left:auto}.brand span{white-space:nowrap;font-size:1.05rem}.facts{margin-top:-24px}form.q input,form.q select,form.q textarea{font-size:16px}}.two{grid-template-columns:1fr}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
`;

const MODERN = `
:root{--glass:rgba(16,40,64,.62);--line:rgba(255,255,255,.13);--txt:#e9f0f6;--mut:#aebfce}
body{color:var(--txt);background:radial-gradient(1100px 560px at 88% -8%,rgba(255,157,107,.20),transparent 62%),radial-gradient(900px 520px at -8% 34%,rgba(24,183,166,.16),transparent 62%),#07182a;background-attachment:fixed}
h1,h2,h3{color:#fff}
.wrap p,.wrap li{color:var(--mut)}.wrap p b,.wrap p a{color:#fff}
.hero{background:linear-gradient(180deg,rgba(7,24,42,0) 55%,#07182a 100%),linear-gradient(158deg,#2a3b73 0%,#c9627a 48%,#ff9d6b 82%,#ffc53d 130%);padding:clamp(34px,5vw,64px) var(--pad) clamp(40px,5vw,64px)}
.wrap{padding:clamp(22px,3.5vw,40px) 0}.wrap.tight{padding:clamp(20px,3vw,32px) 0 0}
.hero .cta:empty{display:none}
.hero.compact{padding:22px var(--pad) 26px}.hero.compact h1{font-size:clamp(1.8rem,4vw,2.7rem);margin-bottom:8px}.hero.compact p.lead{font-size:1rem;margin-bottom:0;max-width:620px}.hero.compact .crumbs{margin-bottom:6px}.hero.compact .kick{margin-bottom:4px}.hero.compact .rate{display:none}.hero.compact .heroart{opacity:.55}
.hero:before{content:'';position:absolute;width:560px;height:560px;right:-140px;top:-190px;border-radius:50%;background:radial-gradient(circle,rgba(255,226,140,.65),rgba(255,197,61,0) 66%);animation:glow 9s ease-in-out infinite alternate}
@keyframes glow{from{transform:translate(0,0) scale(1);opacity:.8}to{transform:translate(-30px,24px) scale(1.12);opacity:1}}
.hero h1{font-size:clamp(2.3rem,6vw,4.3rem);text-shadow:0 4px 30px rgba(7,24,42,.35)}
.hero p.lead{color:#fff4e3}
.btn-line{border-color:rgba(255,255,255,.55);color:#fff}.btn-line:hover{background:rgba(255,255,255,.12)}
.nav{background:rgba(7,24,42,.72);border-bottom:1px solid var(--line)}
.facts div,.steps li,.stops div,.card,form.q,.offer{background:var(--glass);border:1px solid var(--line);color:var(--txt);box-shadow:0 18px 40px rgba(0,0,0,.28);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.facts b,.card small{color:var(--gold)}
.card p{color:var(--mut)}.card:hover{border-color:rgba(255,197,61,.55)}
.steps li{color:var(--txt)}.steps li:before{background:var(--gold);color:var(--ink)}
.stops div{border-left:5px solid var(--gold);color:var(--mut)}.stops b{color:#fff}
.band{background:linear-gradient(135deg,rgba(18,48,77,.9),rgba(15,91,107,.9));border:1px solid var(--line)}
form.q input,form.q select,form.q textarea{background:rgba(255,255,255,.07);border-color:var(--line);color:#fff}form.q label{color:var(--mut)}
.cbox a:not(.btn){color:var(--gold)}
.foot{background:#04101d;border-top:1px solid var(--line)}
.rv{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}.rv.in{opacity:1;transform:none}
.sechead{margin:0 0 6px}.sechead small{display:block;color:var(--gold);font-weight:800;letter-spacing:.14em;text-transform:uppercase;font-size:.74rem;margin-bottom:8px}
.trust{display:flex;flex-wrap:wrap;gap:10px 22px;margin:0 0 26px;padding:0;list-style:none}.trust li{display:flex;align-items:center;gap:8px;font-weight:600;font-size:.92rem;color:var(--txt)}.trust li:before{content:'✓';display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--gold);color:var(--ink);font-size:.78rem;font-weight:800}
.offers{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:18px}
.offer{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:12px;border-radius:18px;padding:20px 18px 16px;transition:transform .25s,border-color .25s}
.offer:hover{transform:translateY(-4px);border-color:rgba(255,197,61,.6)}
.offer.hot{border-color:rgba(255,197,61,.5);background:linear-gradient(160deg,rgba(255,197,61,.14),rgba(16,40,64,.7))}
.offer h3{font-size:1.12rem;margin:0 0 6px}.offer p{font-size:.88rem;margin:0;color:var(--mut)}
.offer .tag{position:absolute;top:-11px;left:20px;background:var(--gold);color:var(--ink);font-size:.7rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:5px 12px;border-radius:999px;box-shadow:0 6px 16px rgba(255,197,61,.35)}
.offer .btn{width:100%;justify-content:center}.offer .via{display:block;margin-top:8px;text-align:center;font-size:.76rem;color:var(--mut)}
.disc{font-size:.82rem;color:var(--mut);border-left:3px solid var(--gold);padding:4px 0 4px 14px;margin-top:26px;max-width:70ch}
.pill{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 6px}.pill a{padding:9px 16px;border-radius:999px;background:var(--glass);border:1px solid var(--line);font-weight:700;font-size:.9rem;text-decoration:none;color:#fff}.pill a:hover,.pill a[aria-current]{border-color:var(--gold);color:var(--gold)}
@media(max-width:1240px){.links{display:none}.menu-btn{display:grid}.nav .btn{margin-left:auto}.nav{gap:12px}}
.aps{display:grid;grid-template-columns:1fr 1fr;gap:22px;align-items:start}.ap{scroll-margin-top:84px}.ap .sechead{margin-bottom:14px}.ap h2{font-size:clamp(1.3rem,2.4vw,1.7rem);margin:0}.offers.one{grid-template-columns:1fr}
@media(max-width:860px){.aps{grid-template-columns:1fr}}
.offer .oph{display:block;width:calc(100% + 36px);max-width:none;margin:-20px -18px 12px;aspect-ratio:16/10;object-fit:cover;border-radius:18px 18px 0 0;background:#12304d}
.offer .ph0{display:grid;place-items:center;color:#cfe3f5;background:linear-gradient(135deg,#1c3a63,#2a6f86)}
.offers.one .oph{aspect-ratio:2.3/1}
.offers.g3{grid-template-columns:repeat(3,1fr)}.offers.g2{grid-template-columns:repeat(2,1fr)}
.offer .chip{position:absolute;top:12px;right:12px;z-index:2;background:rgba(7,24,42,.82);color:#fff;font-weight:800;font-size:.72rem;letter-spacing:.1em;padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.35)}
.offer.fill{text-decoration:none;color:inherit;background:linear-gradient(135deg,rgba(28,58,99,.85),rgba(42,111,134,.85));justify-content:center}.offer.fill .btn{width:100%;justify-content:center}
.offer{scroll-margin-top:90px}
@media(min-width:1001px){.offers .span-d{grid-column:span 2}.offers .span-d .oph{aspect-ratio:2.6/1}}
@media(max-width:1000px){.offers.g3{grid-template-columns:repeat(2,1fr)}.offers .span-t{grid-column:span 2}.offers .span-t .oph{aspect-ratio:2.6/1}.offers .fill-d{display:none}}
@media(max-width:640px){.offers.g3,.offers.g2{grid-template-columns:1fr}.offers .span-t{grid-column:auto}.offers .span-t .oph{aspect-ratio:16/10}}
.cards:has(> :nth-child(4):last-child){grid-template-columns:repeat(4,1fr)}
.cards:has(> :nth-child(3):last-child):not(:has(> :nth-child(4))){grid-template-columns:repeat(3,1fr)}
@media(max-width:1000px){.cards:has(> :nth-child(4):last-child){grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.cards:has(> :nth-child(3):last-child),.cards:has(> :nth-child(4):last-child){grid-template-columns:1fr!important}}
.offers.g3,.offers.g2{grid-template-columns:repeat(2,1fr)!important;gap:14px}
.offer{display:grid;grid-template-columns:150px 1fr;gap:0 18px;align-items:center;padding:16px;justify-content:stretch}
.offer .oph{width:150px;height:150px;aspect-ratio:1/1;margin:0;border-radius:50%;object-fit:cover;display:block;border:3px solid rgba(255,197,61,.55);box-shadow:0 10px 24px rgba(0,0,0,.35)}
.offer .bd h3{font-size:1.05rem;line-height:1.25;margin:0 0 4px}.offer .bd p{font-size:.84rem;margin:0 0 8px}
.offer .btn{width:auto;padding:9px 16px;font-size:.86rem}.offer .via{text-align:left;margin-top:5px;font-size:.72rem}
.offer .chip{top:14px;left:14px;right:auto;font-size:.66rem;padding:3px 8px}
.offer.fill{grid-template-columns:1fr;align-content:center}.offer.fill .btn{width:auto}
@media(max-width:760px){.offers.g3,.offers.g2{grid-template-columns:1fr!important}}
@media(max-width:420px){.offer{grid-template-columns:104px 1fr;gap:0 12px}.offer .oph{width:104px;height:104px}}
.foot{padding:46px var(--pad) 0;background:linear-gradient(180deg,#061a2e,#04101d);border-top:1px solid var(--line);margin-top:30px}
.foot .g{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;gap:36px}
.foot h3{font-size:.8rem;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin:0 0 14px;font-family:inherit;font-weight:800}
.foot a{display:block;padding:5px 0;opacity:.82;font-size:.95rem}.foot a:hover{opacity:1;color:var(--gold);text-decoration:none}
.foot .fl{font-family:'Fraunces',serif;font-size:1.5rem;font-weight:700;color:#fff;margin-bottom:10px}
.foot .fb p{opacity:.78;font-size:.93rem;max-width:36ch;margin:0 0 14px}
.foot a.fph{display:inline-block;margin:0 8px 8px 0;padding:9px 16px;border:1px solid var(--line);border-radius:999px;opacity:1;font-weight:700;font-size:.88rem;color:#fff}.foot a.fph:hover{border-color:var(--gold)}
.foot .frate{color:var(--gold);font-weight:700;font-size:.9rem!important;opacity:1!important;margin-top:8px!important}
.foot .fbot{max-width:1180px;margin:34px auto 0;padding:18px 0 22px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between;font-size:.82rem;opacity:.7}.foot .fbot a{display:inline;padding:0;text-decoration:underline;font-size:inherit}
@media(max-width:900px){.foot .g{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.foot .g{grid-template-columns:1fr}}
html{background:#04101d}

/* OPTION 2 cards: 4:3 photo on top, 2-line text, 3 per row */
.offers.g3{grid-template-columns:repeat(3,1fr)!important;gap:18px}.offers.g2{grid-template-columns:repeat(2,1fr)!important;gap:18px}
.offer{display:flex;flex-direction:column;padding:0;overflow:hidden;gap:0;align-items:stretch;justify-content:flex-start}
.offer .oph{width:100%;height:auto;aspect-ratio:4/3;margin:0;border-radius:0;border:0;box-shadow:none}
.offer .bd{padding:14px 16px 16px;display:flex;flex-direction:column;flex:1}
.offer .bd h3{font-size:1.02rem}.offer .bd p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.offer .btn{margin-top:auto;width:100%;justify-content:center}
.offer .tag{top:10px;left:10px}.offer .chip{top:10px;right:10px;left:auto}
.offer.fill{padding:22px;justify-content:center}.offer.fill .bd{padding:0;flex:0}.offer.fill .btn{width:100%}
.fill-t{display:none}
@media(max-width:1000px){.offers.g3{grid-template-columns:repeat(2,1fr)!important}.fill-t{display:flex}}
@media(max-width:640px){.offers.g3,.offers.g2{grid-template-columns:1fr!important}.fill-t{display:none}}
.shop{display:grid;grid-template-columns:250px 1fr;gap:26px;align-items:start}
.flt{position:sticky;top:84px;background:var(--glass);border:1px solid var(--line);border-radius:18px;padding:18px}
.flt h2{font-size:1.05rem;margin:0 0 12px}.flt fieldset{border:0;margin:0 0 16px;padding:0}.flt legend{font-weight:800;font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;color:var(--gold);margin-bottom:8px;padding:0}
.flt label{display:flex;gap:8px;align-items:center;font-size:.9rem;margin:6px 0;cursor:pointer}.flt input[type=search]{width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:rgba(255,255,255,.06);color:var(--txt);margin-bottom:14px;font:inherit}
.flt button{background:none;border:1px solid var(--line);color:var(--txt);border-radius:999px;padding:7px 14px;cursor:pointer;font:inherit;font-size:.85rem}
.shopbar{display:flex;justify-content:space-between;align-items:center;margin:0 0 14px;color:var(--mut);font-size:.92rem}
.noresult{display:none;padding:26px;text-align:center;color:var(--mut)}
@media(max-width:900px){.shop{grid-template-columns:1fr}.flt{position:static}}

.shop .offers.g3{grid-template-columns:repeat(3,1fr)!important}
@media(max-width:1000px){.shop .offers.g3{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:640px){.shop .offers.g3{grid-template-columns:1fr!important}}
.hotels{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.hotel{background:var(--glass);border:1px solid var(--line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 18px 40px rgba(0,0,0,.28)}
.hotel .hph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.hotel .hph small,.hotel .hph .hm{z-index:1}.hotel .hph{aspect-ratio:16/10;display:flex;align-items:flex-end;padding:12px 14px;background:linear-gradient(135deg,#1c3a63,#2a6f86);position:relative}
.hotel .hph small{background:rgba(7,24,42,.7);color:#fff;font-size:.72rem;font-weight:700;padding:4px 10px;border-radius:999px}
.hotel .hph .hm{position:absolute;top:10px;right:10px;background:var(--gold);color:var(--ink);font-size:.68rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;padding:4px 10px;border-radius:999px}
.hotel .bd{padding:14px 16px 16px;display:flex;flex-direction:column;flex:1;gap:10px}.hotel h3{font-size:1.02rem;line-height:1.3;margin:0}
.hotel .tg{display:flex;flex-wrap:wrap;gap:6px}.hotel .tg span{font-size:.72rem;border:1px solid var(--line);border-radius:999px;padding:3px 9px;color:var(--mut)}
.hotel .bk{display:flex;flex-direction:column;gap:8px;margin-top:auto}.hotel .bk .btn{width:100%;justify-content:center;padding:9px 14px;font-size:.86rem}
.areas{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin:0 0 28px}
.areas button{text-align:left;background:var(--glass);border:1px solid var(--line);color:var(--txt);border-radius:16px;padding:16px;cursor:pointer;font:inherit}
.areas button:hover,.areas button[aria-pressed=true]{border-color:rgba(255,197,61,.7)}.areas b{display:block;margin-bottom:6px}.areas span{font-size:.82rem;color:var(--mut);display:block;margin-bottom:8px}.areas em{font-style:normal;color:var(--gold);font-size:.82rem;font-weight:700}
.mtabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.mtabs button{background:none;border:1px solid var(--line);color:var(--txt);border-radius:999px;padding:8px 16px;cursor:pointer;font:inherit;font-size:.88rem}.mtabs button[aria-pressed=true]{background:var(--gold);color:var(--ink);border-color:var(--gold)}
.mapnote{color:var(--mut);margin:0 0 28px}.mapfull{display:inline-block;margin:10px 0 0;font-size:.88rem;color:var(--gold)}.mapbox iframe{width:100%;height:428px;border:1px solid var(--line);border-radius:18px;background:#0a1f33}
@media(max-width:1100px){.hotels{grid-template-columns:repeat(2,1fr)}.areas{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.hotels,.areas{grid-template-columns:1fr}}

.ftop{top:auto;display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 16px;padding:12px 14px;background:var(--glass);border:1px solid var(--line);border-radius:16px;position:relative;z-index:5}
.ftop input[type=search]{width:210px;margin:0;padding:9px 12px}
.ftop details{position:relative}.ftop summary{list-style:none;cursor:pointer;border:1px solid var(--line);border-radius:999px;padding:9px 16px;font-size:.9rem;font-weight:700;color:var(--txt);background:rgba(255,255,255,.05);user-select:none}
.ftop summary::-webkit-details-marker{display:none}.ftop summary:after{content:' ▾';color:var(--gold)}.ftop details[open] summary,.ftop summary.on{border-color:var(--gold)}.ftop summary b{background:var(--gold);color:var(--ink);border-radius:999px;font-size:.72rem;padding:1px 7px;margin-left:4px}
.ftop .pnl{position:absolute;top:calc(100% + 8px);left:0;min-width:220px;background:#0c2238;border:1px solid var(--line);border-radius:14px;padding:10px 14px;box-shadow:0 18px 40px rgba(0,0,0,.5)}
.ftop .pnl label{display:flex;gap:8px;align-items:center;margin:8px 0;font-size:.92rem;cursor:pointer;white-space:nowrap}.ftop .pnl em{color:var(--mut);font-style:normal;font-size:.8rem}
.ftop .ftl{display:none}
@media(max-width:640px){.ftop input[type=search]{width:100%}.ftop .pnl{min-width:200px}}

.offers.g4{grid-template-columns:repeat(4,1fr)!important;gap:18px}
@media(max-width:1000px){.offers.g4{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:640px){.offers.g4{grid-template-columns:1fr!important}}
.rel{margin-top:26px}.rel .sechead{margin-bottom:14px}
/* responsive fixes */
.two>*,.cbox>*,form.q>*{min-width:0}form.q input,form.q select,form.q textarea{max-width:100%;min-width:0;box-sizing:border-box}
.offer .tag,.offer .chip,.hotel .hph small,.hotel .hph .hm{font-size:.75rem}.offer .chip{font-size:.75rem!important}
.foot a{padding:7px 0}.mapnote a,#mfull{display:inline-block;padding:8px 0}
@media(max-width:640px){.ftop details{position:static}.ftop .pnl{left:0;right:0;min-width:0;max-width:none;white-space:normal}.ftop .pnl label{white-space:normal}.ftop .pnl input[type=checkbox]{width:20px;height:20px}}
.gnote{font-size:.86rem;color:var(--mut);margin:12px 2px 0}
.card img.ph{object-fit:cover;background:#12304d}
.heroart img{width:100%;height:100%;object-fit:cover;display:block}
@media(max-width:860px){.heroart{display:block;width:100%;opacity:.3;-webkit-mask-image:none;mask-image:none}}
.links{gap:18px;font-size:.9rem}
@media(max-width:860px){.hero:before{width:380px;height:380px;right:-120px;top:-140px}.offers{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.hero:before{animation:none}.rv{opacity:1;transform:none}}
`;

const logo = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 24 12 7l5 9 3-5 9 13z" fill="#ffc53d"/><path d="M12 7l5 9-4 8H3z" fill="#fff" opacity=".9"/></svg>';
const waIcon = '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.4-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const HAS = k => fs.existsSync('static/img/o-' + k + '.jpg');
const THUMB = { 'toraille-waterfall': 'toraille', 'pigeon-island': 'pigeon', 'sugar-beach': 'sugar', 'marigot-bay': 'marigot' };
const HPOS = { airport: '50% 55%', cruise: '50% 40%', island: '45% 30%', boat: '45% 38%', tours: '50% 50%', about: '50% 55%', contact: '50% 40%', e404: '50% 40%', toraille: '50% 50%', pigeon: '50% 45%', sugar: '50% 45%', marigot: '50% 50%', north: '50% 40%' };
const HERO_OF = { 'toraille-waterfall': 'toraille', 'pigeon-island': 'pigeon', 'sugar-beach': 'sugar', 'marigot-bay': 'marigot' };
const thumb = (n, L) => { const pre = L('img/x').replace(/img\/x(\.html)?$/, ''); return `<img class="ph" src="${pre}img/t-${n}.jpg" width="640" height="400" loading="lazy" alt="">`; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function layout({ path, depth, title, desc, h1, kicker, lead, crumbs, factsHtml = '', bodyHtml, schema = [], cta, current, heroArt = 'tours', compact = false, photo = '' }) {
  const root = '../'.repeat(depth);
  const L = p => { const href = root + (p === '' ? 'index.html' : p + '.html'); return CLEAN ? (p === '' ? root || './' : root + p) : href; };
  const url = SITE + (path ? '/' + path : '/');
  const crumbHtml = crumbs.map((c, i) => i < crumbs.length - 1 ? `<a href="${c[1]}">${esc(c[0])}</a>` : esc(c[0])).join(' / ');
  const bc = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: i === 0 ? SITE + '/' : (i === crumbs.length - 1 ? url : SITE + '/tours') })).map(x => { if (!x.item) delete x.item; return x; }) };
  const nav = [['airport-transfers', 'Airport transfers'], ['cruise-port-tours', 'Cruise tours'], ['island-tours', 'Island tours'], ['boat-and-snorkel', 'Boat & snorkel'], ['tours', 'Tours'], ['where-to-stay', 'Where to stay']].map(([p, n]) => `<a href="${L(p)}"${current === p ? ' aria-current="page"' : ''}>${n.replace('&', '&amp;')}</a>`).join('');
  const home = L('') + '#';
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)} | ${BRAND}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)} | ${BRAND}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:site_name" content="${BRAND}"><meta property="og:locale" content="en_US">
<meta name="theme-color" content="#0a1f33">
<script type="application/ld+json">${JSON.stringify([bc, ...schema])}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
${STAY22}${CLARITY}<style>${CSS}${MODERN}${LEAD_CSS}</style></head><body>
<header class="nav"><a class="brand" href="${L('')}" aria-label="${BRAND} home">${logo}<span>${BRAND}</span></a><nav class="links" aria-label="Primary">${nav}</nav><a class="btn btn-gold" href="${L('airport-transfers')}">Book a ride</a><button class="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></header>
<nav class="mnav" id="mnav" aria-label="Menu">${nav}<a class="btn btn-gold" href="${L('airport-transfers')}">Book a ride</a></nav>
<section class="hero${compact ? ' compact' : ''}"><div class="heroart">${photo ? `<img src="${root}img/h-${photo}.jpg" alt="" fetchpriority="high" style="object-position:${HPOS[photo] || '50% 50%'}">` : art(heroArt)}</div><div class="in"><p class="crumbs">${crumbHtml}</p><p class="kick">${esc(kicker)}</p><h1>${h1}</h1><p class="lead">${esc(lead)}</p><div class="cta">${cta}</div><p class="rate"><span class="stars" aria-hidden="true">★★★★★</span> <b>5.0</b> · 62 Google reviews</p></div></section>
${factsHtml}
<main>${bodyHtml.replace(/<div class="wrap[^"]*"(?: style="[^"]*")?>\s*<\/div>/g, '')}</main>
${leadHtml(path || 'home')}
<footer class="foot"><div class="g"><div class="fb"><div class="fl">${BRAND}</div><p>Taxi service in Castries, Saint Lucia. Airport transfers, island tours and day trips with a local driver.</p><a class="fph" href="tel:+${WA}">Call ${PHONE}</a><a class="fph" href="${wa('Hi, I would like a quote for a ride in Saint Lucia.')}" target="_blank" rel="noopener">WhatsApp ${PHONE}</a><p class="frate"><span aria-hidden="true">★★★★★</span> 5.0 · 62 Google reviews</p></div>
<div><h3>Book online</h3><a href="${L('airport-transfers')}">Airport transfers</a><a href="${L('cruise-port-tours')}">Cruise tours</a><a href="${L('island-tours')}">Island tours</a><a href="${L('boat-and-snorkel')}">Boat and snorkel</a><a href="${L('all-tours')}">All tours (filter)</a><a href="${L('where-to-stay')}">Where to stay</a></div>
<div><h3>Explore</h3><a href="${L('')}">Home</a><a href="${L('about')}">About</a><a href="${L('tours')}">Tours</a><a href="${L('tours/' + tour.slug)}">North island tour</a><a href="${L('contact')}">Contact</a></div>
<div><h3>Destinations</h3>${dests.map(d => `<a href="${L('destinations/' + d.slug)}">${esc(d.name)}</a>`).join('')}</div></div>
<div class="fbot"><span>© ${new Date().getFullYear()} ${BRAND} · Castries, Saint Lucia</span><span>Website by <a href="https://whitelabelwebsitedevelopment.com/" target="_blank" rel="noopener">White Label Website Development</a></span></div></footer>

<script>${LEAD_JS}</script>
<script>(function(){var r=document.querySelectorAll('.wrap,.offer,.card');if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;r.forEach(function(e){e.classList.add('rv')});var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}})},{threshold:.08,rootMargin:'0px 0px -4% 0px'});r.forEach(function(e){o.observe(e)})})();</script>
<script>(function(){var b=document.querySelector('.menu-btn'),n=document.getElementById('mnav');if(!b||!n)return;function s(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')}b.addEventListener('click',function(){s(!n.classList.contains('open'))});n.addEventListener('click',function(e){if(e.target.closest('a'))s(false)});addEventListener('keydown',function(e){if(e.key==='Escape')s(false)});addEventListener('scroll',function(){if(n.classList.contains('open'))s(false)},{passive:true})})();</script>
</body></html>`;
}

const destCard = (d, L) => `<a class="card" href="${L('destinations/' + d.slug)}">${thumb(THUMB[d.slug], L)}<div><small>${esc(d.kicker.split(' · ')[1])}</small><h3>${esc(d.name)}</h3><p>${esc(d.lead)}</p></div></a>`;
const bandHtml = () => '';
const factsOf = f => `<div class="facts">${f.map(([a, b]) => `<div><b>${esc(a)}</b>${esc(b)}</div>`).join('')}</div>`;

const out = {};
const mkL = depth => p => { const root = '../'.repeat(depth); return CLEAN ? (p === '' ? root || './' : root + p) : root + (p === '' ? 'index.html' : p + '.html'); };
const ctaFor = () => '';   // no repeated WhatsApp/call buttons: the floating WhatsApp button is enough

/* destinations */
for (const d of dests) {
  const L = mkL(1), msg = `Hi, I would like a taxi to ${d.name}.`;
  out[`destinations/${d.slug}.html`] = layout({
    path: `destinations/${d.slug}`, depth: 1, title: d.title, desc: d.desc, h1: esc(d.name), kicker: d.kicker, lead: d.lead,
    crumbs: [['Home', L('')], ['Tours', L('tours')], [d.name, '']], factsHtml: factsOf(d.facts), cta: ctaFor(msg), current: 'tours', heroArt: d.slug, photo: HERO_OF[d.slug],
    schema: [{ '@context': 'https://schema.org', '@type': 'TouristAttraction', name: d.name, description: d.desc, url: SITE + '/destinations/' + d.slug, address: { '@type': 'PostalAddress', addressCountry: 'LC' }, touristType: 'Visitors to Saint Lucia' }],
    bodyHtml: `<div class="wrap"><h2>About ${esc(d.name)}</h2>${d.body.map(p => `<p>${esc(p)}</p>`).join('')}</div>
<div class="wrap" style="padding-top:0"><h2>How the trip works</h2><ol class="steps">${d.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>
<div class="wrap" style="padding-top:0"><h2>Combine it with</h2><div class="cards">${d.near.map(s => destCard(byslug[s], L)).join('')}<a class="card" href="${L('tours/' + tour.slug)}">${thumb('north', L)}<div><small>Tour</small><h3>${esc(tour.name)}</h3><p>${esc(tour.lead)}</p></div></a></div></div>
<div class="wrap" style="padding-top:0">${bandHtml('Visit ' + esc(d.name) + ' with a local driver', msg)}</div>`,
  });
}

/* the tour */
{
  const L = mkL(1), msg = 'Hi, I would like a quote for the North Island tour (Castries and Rodney Bay).';
  out[`tours/${tour.slug}.html`] = layout({
    path: `tours/${tour.slug}`, depth: 1, title: tour.title, desc: tour.desc, h1: esc(tour.name), kicker: 'Tour · Private day', lead: tour.lead,
    crumbs: [['Home', L('')], ['Tours', L('tours')], [tour.name, '']], factsHtml: factsOf(tour.facts), cta: ctaFor(msg), current: 'tours', heroArt: 'tour', photo: 'north',
    schema: [{ '@context': 'https://schema.org', '@type': 'TouristTrip', name: tour.name, description: tour.desc, url: SITE + '/tours/' + tour.slug, touristType: 'Visitors to Saint Lucia', provider: { '@type': 'TaxiService', name: BRAND, telephone: PHONE, url: SITE + '/' }, itinerary: { '@type': 'ItemList', itemListElement: tour.stops.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s[0] })) } }],
    bodyHtml: `<div class="wrap"><h2>The route</h2><p>A flexible route from the capital up the coast. We can drop a stop or add one, and you set the pace.</p><div class="stops">${tour.stops.map(s => `<div><b>${esc(s[0])}</b><br>${esc(s[1])}</div>`).join('')}</div></div>
<div class="wrap" style="padding-top:0"><h2>Good to know</h2><p>The tour is private, so it is only your group. Pickup can be at your hotel, a cruise ship port or either airport. The final price depends on pickup point, stops and waiting time, and we confirm it before you ride.</p></div>
<div class="wrap" style="padding-top:0"><h2>Stops with their own page</h2><div class="cards">${tour.near.map(s => destCard(byslug[s], L)).join('')}</div></div>
<div class="wrap" style="padding-top:0">${bandHtml('Book the north island tour', msg)}</div>`,
  });
}

/* tours list */
{
  const L = mkL(0), msg = 'Hi, I would like to plan a tour in Saint Lucia.';
  out['tours.html'] = layout({
    path: 'tours', depth: 0, title: 'Saint Lucia Tours & Day Trips with a Local Driver', desc: 'Private tours and day trips in Saint Lucia: the north island, Pigeon Island, Toraille Waterfall, Sugar Beach and Marigot Bay. Pickup from Castries, Rodney Bay and the airports.',
    h1: 'Tours and day trips', kicker: 'Private · Local driver', lead: 'Pick a tour or a single stop, or tell us what you want to see and we will plan the day.',
    crumbs: [['Home', L('')], ['Tours', '']], cta: ctaFor(msg), current: 'tours', heroArt: 'tours', photo: 'tours',
    schema: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Tours', url: SITE + '/tours' }],
    bodyHtml: `<div class="wrap"><h2>Tour</h2><div class="cards"><a class="card" href="${L('tours/' + tour.slug)}">${thumb('north', L)}<div><small>Full day · North</small><h3>${esc(tour.name)}</h3><p>${esc(tour.lead)}</p></div></a></div></div>
<div class="wrap" style="padding-top:0"><h2>Book online</h2><div class="cards"><a class="card" href="${L('airport-transfers')}">${thumb('transfers', L)}<div><small>Hewanorra · UVF</small><h3>Airport transfers</h3><p>Private one-way and round-trip transfers.</p></div></a><a class="card" href="${L('cruise-port-tours')}">${thumb('cruise', L)}<div><small>Castries · Port day</small><h3>Cruise port tours</h3><p>Shore excursions and transfers for cruise passengers.</p></div></a><a class="card" href="${L('island-tours')}">${thumb('islandtours', L)}<div><small>Private · Guided</small><h3>Island tours</h3><p>Soufrière, the volcano and private day tours.</p></div></a><a class="card" href="${L('boat-and-snorkel')}">${thumb('boat', L)}<div><small>On the water</small><h3>Boat and snorkel</h3><p>Private boat tour and Anse Cochon snorkelling.</p></div></a></div></div>
<div class="wrap" style="padding-top:0"><h2>Destinations</h2><div class="cards">${dests.map(d => destCard(d, L)).join('')}</div></div>
<div class="wrap" style="padding-top:0"><h2>Something else?</h2><p>We also do airport transfers, hotel and restaurant rides, and custom days. Tell us what you want to see.</p>${bandHtml('Plan your own day', msg)}</div>`,
  });
}


/* ---------- affiliate pages (links come from links.mjs, copied from the Stay22 CSV) ---------- */
const BLURB = {
  'uvf-oneway': 'A private one-way transfer from Hewanorra (UVF) to your hotel or villa. Your most booked way to start the trip.',
  'airport-taxi': 'A private airport taxi for your party only, from the airport straight to where you are staying.',
  'hewanorra-private': 'A direct private ride from the airport to your accommodation, booked before you travel.',
  'uvf-roundtrip': 'Arrival and departure transfers in one booking, with a free souvenir from the operator.',
  'uvf-soufriere': 'A transfer between Hewanorra airport and Soufrière, close to the Pitons.',
  'uvf-hotel': 'A private transfer from the airport to your hotel, arranged before you land.',
  'resort-villa': 'Round-trip private transfers between the airport and your resort or villa.',
  'luxury-uvf': 'Arrive in style for a honeymoon, anniversary or birthday with a luxury airport transfer.',
  'sandals-grande': 'A direct transfer from Hewanorra (UVF) to Sandals Grande.',
  'vip-lounge': 'A departure transfer from your resort that includes a VIP lounge before your flight.',
  'royalton': 'A round trip between Hewanorra (UVF) airport and Royalton.',
  'day-driver': 'Plan the day your way. A private driver takes you where you choose.',
  'soufriere-guided': 'A guided day tour to Soufrière, in the south of Saint Lucia near the Pitons.',
  'sulphur-springs': 'See the drive-in volcano at Sulphur Springs and stop at a waterfall.',
  'cruisers': 'A private tour for cruise passengers who want to see the island like a local.',
  'boat-soufriere': 'See the south coast from the water on a private boat tour to Soufrière.',
  'chocolate': 'Make chocolate from cocoa bean to bar, combined with a mud bath or a beach stop.',
  'gros-piton': 'Hike Gros Piton, one of the two volcanic peaks that define Saint Lucia’s skyline.',
  'tet-paul': 'A guided walk on the Tet Paul nature trail with views over the Pitons.',
  'birdwatching': 'An early birdwatching hike with breakfast and a guide.',
  'horse': 'Ride through the countryside and along the coast on horseback.',
  'zipline': 'Fly through the rainforest canopy on a zipline.',
  'food-tour': 'Walk, eat and learn about Saint Lucian food with a local.',
  'food-tasting': 'A food tasting and sightseeing experience around Saint Lucia.',
  'marigot-banana': 'Visit Marigot Bay and a banana plantation on one tour.',
  'slu-soufriere': 'A transfer between George F. L. Charles (SLU) airport in Castries and Soufrière.',
  'castries-guided': 'A guided island tour that starts in Castries, where most cruise ships dock.',
  'island-dream': 'A half-day island tour, handy when your time in port is short.',
  'pigeon-point': 'See Pigeon Point and Castries on one tour.',
  'pigeon-relaxer': 'A relaxed day at Pigeon Island, starting from Castries.',
  'heritage': 'Castries, Gros Islet and the history of the island on one tour.',
  'luxury-island': 'Luxury transfers and island tours from Castries.',
  'anse-cochon': 'Snorkel in the Anse Cochon marine reserve, one of the island’s best known reef spots.',
};
const offer = (k, cta = 'View details', cls = '', chip = '') => { const l = byKey[k];
  const pic = HAS(k) ? `<img class="oph" src="img/o-${k}.jpg" width="400" height="400" loading="lazy" alt="${esc(l.title)}">` : `<div class="oph ph0" role="img" aria-label="Private transfer"><svg viewBox="0 0 64 40" width="56" aria-hidden="true"><path d="M6 28v-7l6-10c1-2 3-3 5-3h26c2 0 4 1 5 3l8 10v7h-5a6 6 0 0 1-12 0H27a6 6 0 0 1-12 0z" fill="currentColor" opacity=".9"/><circle cx="21" cy="30" r="4" fill="#1c3a63"/><circle cx="49" cy="30" r="4" fill="#1c3a63"/></svg></div>`;
  return `<article${chip === 'SLU' ? ' id="slu"' : ''} data-k="${k}" class="offer${l.flag === 'Booked' ? ' hot' : ''}${cls ? ' ' + cls : ''}">${pic}${chip ? `<span class="chip">${chip}</span>` : ''}${l.flag ? `<span class="tag">${l.flag === 'Booked' ? 'Most booked' : 'Popular'}</span>` : ''}<div class="bd"><h3>${esc(l.title)}</h3><p>${esc(BLURB[k])}</p><a class="btn btn-gold" href="${l.url}" target="_blank" rel="sponsored noopener">${cta} →</a></div></article>`; };
const DISC = '<p class="disc">Affiliate disclosure: these tours and transfers are sold by our booking partner GetYourGuide. If you book through the buttons on this page we may earn a small commission, and it does not cost you anything extra. Prices, times and cancellation terms are set by the partner, so check them on their page before you pay.</p>';
const trust = '<ul class="trust"><li>Rated 5.0 on Google</li><li>Check price and availability in one click</li><li>Prefer a direct ride? Message us on WhatsApp</li></ul>';
const pills = (L, cur) => `<div class="pill">${[['airport-transfers', 'Airport transfers'], ['island-tours', 'Island tours'], ['boat-and-snorkel', 'Boat and snorkel']].map(([s, n]) => `<a href="${L(s)}"${cur === s ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</div>`;
const fillCards = (L, n) => { const c1 = `<a class="offer fill" href="${L('contact')}"><div class="bd"><h3>Want a day planned around you?</h3><p>Tell us where you want to go and when. We will plan the route with you.</p><span class="btn btn-ghost">Contact us →</span></div></a>`;
  const c2 = `<a class="offer fill" href="https://wa.me/17584614616" target="_blank" rel="noopener"><div class="bd"><h3>Prefer a quick chat?</h3><p>Message Marius on WhatsApp and ask anything before you book.</p><span class="btn btn-ghost">WhatsApp us →</span></div></a>`;
  const need = (3 - n % 3) % 3; return need === 0 ? (n % 2 ? c1.replace('class="offer fill"', 'class="offer fill fill-t"') : '') : need === 1 ? c1 : c1 + c2.replace('class="offer fill"', 'class="offer fill fill-d"'); };

const STY = [['Private', /private/], ['Guided', /guided/], ['Half-day', /half[- ]day/], ['Round trip', /round[- ]?trip/], ['One-way', /one[- ]way/], ['Soufrière', /soufri/], ['Cruise passengers', /cruise/], ['Luxury', /luxury|vip/]];
const tagsOf = (k, chip, type) => { const t = (byKey[k].title + ' ' + BLURB[k]).toLowerCase(), r = [];
  STY.forEach(([n, re]) => re.test(t) && r.push('sty:' + n)); if (chip) r.push('ap:' + chip); if (type) r.push('type:' + type);
  if (byKey[k].flag === 'Booked') r.push('pop:Most booked'); else if (byKey[k].flag) r.push('pop:Popular'); return r; };
const TITLES = { type: 'Type', ap: 'Airport', sty: 'Style', pop: 'Popularity', area: 'Area', book: 'Book on', hm: 'Honeymoon' };
const sideGroups = (items, order, pref = []) => order.map(g => { const c = {}; items.forEach(t => t.forEach(x => { if (x.startsWith(g + ':')) c[x.slice(g.length + 1)] = (c[x.slice(g.length + 1)] || 0) + 1; }));
  const o = Object.entries(c).filter(([, n]) => n < items.length || order.length === 1).sort((a, b) => (pref.indexOf(a[0]) + 99) % 99 - (pref.indexOf(b[0]) + 99) % 99); return o.length ? `<fieldset><legend>${TITLES[g]}</legend>${o.map(([v, n]) => `<label><input type="checkbox" name="${g}" value="${esc(v)}"> ${esc(v)} <em>${n}</em></label>`).join('')}</fieldset>` : ''; }).join('');
const SHOPJS = `<script>(function(){var c=[].slice.call(document.querySelectorAll('[data-tags]')),q=document.getElementById('q'),inp=[].slice.call(document.querySelectorAll('.flt input[type=checkbox]'));function f(){var g={},act=false,n=0,s=q?q.value.toLowerCase().trim():'';inp.forEach(function(e){if(e.checked){(g[e.name]=g[e.name]||[]).push(e.name+':'+e.value);act=true}});if(s)act=true;c.forEach(function(e){var t=e.dataset.tags.split('|'),ok=Object.keys(g).every(function(k){return g[k].some(function(x){return t.indexOf(x)>-1})})&&(!s||e.textContent.toLowerCase().indexOf(s)>-1);e.style.display=ok?'':'none';if(ok)n++});document.querySelectorAll('.offer.fill').forEach(function(e){e.style.display=act?'none':''});var ct=document.getElementById('cnt');if(ct)ct.textContent=n+' of '+c.length+' shown';var nr=document.getElementById('nr');if(nr)nr.style.display=n?'none':'block'}inp.forEach(function(e){e.addEventListener('input',f)});if(q)q.addEventListener('input',f);var rs=document.getElementById('rs');if(rs)rs.onclick=function(){if(q)q.value='';inp.forEach(function(e){e.checked=false});f();document.querySelectorAll('.areas button').forEach(function(b){b.setAttribute('aria-pressed','false')})};window.shopF=f;f()})();</script>`;
const shopWrap = (side, gridHtml) => side ? `<div class="shop"><aside class="flt" aria-label="Filter"><h2>Filter</h2><input type="search" id="q" placeholder="Search" aria-label="Search">${side}<button type="button" id="rs">Clear all</button></aside><div><div class="shopbar"><span id="cnt"></span></div>${gridHtml}<p class="noresult" id="nr">Nothing matches. Clear the filter to see everything.</p></div></div>${SHOPJS}` : gridHtml;

const ddGroups = (items, order, pref = []) => order.map(g => { const c = {}; items.forEach(t => t.forEach(x => { if (x.startsWith(g + ':')) c[x.slice(g.length + 1)] = (c[x.slice(g.length + 1)] || 0) + 1; }));
  const o = Object.entries(c).filter(([, n]) => n < items.length); return o.length ? `<details data-g="${g}"><summary>${TITLES[g]}</summary><div class="pnl">${o.map(([v, n]) => `<label><input type="checkbox" name="${g}" value="${esc(v)}"> ${esc(v)} <em>${n}</em></label>`).join('')}</div></details>` : ''; }).join('');
const DDJS = `<script>(function(){var ds=[].slice.call(document.querySelectorAll('.ftop details'));function u(){ds.forEach(function(d){var n=d.querySelectorAll('input:checked').length,s=d.querySelector('summary'),b=s.querySelector('b');if(b)b.remove();s.classList.toggle('on',n>0);if(n){b=document.createElement('b');b.textContent=n;s.appendChild(b)}})}document.querySelectorAll('.ftop input').forEach(function(i){i.addEventListener('input',u)});document.getElementById('rs').addEventListener('click',u);document.addEventListener('click',function(e){ds.forEach(function(d){if(!d.contains(e.target))d.open=false})});ds.forEach(function(d){d.addEventListener('toggle',function(){if(d.open)ds.forEach(function(o){if(o!==d)o.open=false})})})})();</script>`;
const shopTop = (dd, gridHtml) => dd ? `<div class="flt ftop" role="search" aria-label="Filter"><input type="search" id="q" placeholder="Search" aria-label="Search">${dd}<button type="button" id="rs">Clear all</button></div><div class="shopbar"><span id="cnt"></span></div>${gridHtml}<p class="noresult" id="nr">Nothing matches. Clear the filter to see everything.</p>${SHOPJS}${DDJS}` : gridHtml;
const grp = g => `<section class="ap"${g.id ? ` id="${g.id}"` : ''}><div class="sechead"><small>${esc(g.kicker)}</small><h2>${esc(g.title)}</h2></div><div class="offers one">${g.keys.map(k => offer(k)).join('')}</div>${g.note ? `<p class="gnote">${esc(g.note)}</p>` : ''}</section>`;
const affKeys = {}, affChips = {};
const affPage = ({ slug, h1, kicker, title, desc, lead, heroArt, photo, keys, top = null, moreTitle = '', msg, band, grid = 'g3', span = '', fill = '', chips = {} }) => {
  affKeys[slug] = keys; Object.assign(affChips, chips);
  const gridInner = keys.map((k, i) => offer(k, undefined, i === 0 ? span : '', chips[k] || '').replace('<article', `<article data-tags="${tagsOf(k, chips[k]).join('|')}"`)).join('');
  const side = !top && keys.length > 4 ? ddGroups(keys.map(k => tagsOf(k, chips[k])), ['ap', 'sty']) : '';
  const L = mkL(0), all = [...(top || []).flatMap(g => g.keys), ...keys];
  out[slug + '.html'] = layout({
    path: slug, depth: 0, title, desc, h1, kicker, lead, crumbs: [['Home', L('')], [h1, '']], cta: ctaFor(msg), current: slug, heroArt, photo, compact: true,
    schema: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, url: SITE + '/' + slug, description: desc, mainEntity: { '@type': 'ItemList', itemListElement: all.map((k, i) => ({ '@type': 'ListItem', position: i + 1, name: byKey[k].title })) } }],
    bodyHtml: `<div class="wrap tight">${top ? `<div class="aps">${top.map(grp).join('')}</div>` : ''}${top && keys.length ? `<div class="sechead" style="margin-top:30px"><small>More options</small><h2>${esc(moreTitle)}</h2></div>` : ''}${keys.length ? shopTop(side, `<div class="offers ${grid}">${gridInner}${fill ? fillCards(L, keys.length + (top ? 0 : 0)) : ''}</div>`) : ''}</div>`,
  });
};
affPage({ slug: 'airport-transfers', h1: 'Airport transfers in Saint Lucia', kicker: 'Book online · Both airports', title: 'Saint Lucia Airport Transfers: Hewanorra (UVF) and George F. L. Charles (SLU)',
  desc: 'Book a private airport transfer in Saint Lucia from Hewanorra (UVF) or George F. L. Charles (SLU) to your hotel, resort or villa. Check price and availability online.',
  lead: 'Each card shows the airport it serves: UVF is Hewanorra in the south, SLU is George F. L. Charles in Castries. Pick a private transfer to your hotel, resort or villa.', heroArt: 'transfers', photo: 'airport',
  keys: ['uvf-oneway', 'slu-soufriere', 'airport-taxi', 'hewanorra-private', 'uvf-roundtrip', 'uvf-hotel', 'resort-villa', 'uvf-soufriere', 'sandals-grande', 'royalton', 'luxury-uvf', 'vip-lounge'], chips: { 'slu-soufriere': 'SLU', 'uvf-oneway': 'UVF', 'airport-taxi': 'UVF', 'hewanorra-private': 'UVF', 'uvf-roundtrip': 'UVF', 'uvf-hotel': 'UVF', 'resort-villa': 'UVF', 'uvf-soufriere': 'UVF', 'sandals-grande': 'UVF', 'royalton': 'UVF', 'luxury-uvf': 'UVF', 'vip-lounge': 'UVF' },
  msg: 'Hi, I would like a quote for an airport transfer in Saint Lucia.', band: '' });
affPage({ slug: 'cruise-port-tours', h1: 'Cruise port tours and transfers', kicker: 'Book online · Cruise passengers', title: 'Saint Lucia Cruise Port Tours: Castries Shore Excursions and Private Transfers',
  desc: 'Book a Saint Lucia cruise port tour or private shore excursion from Castries. Half-day and private island tours for cruise passengers. Check price and availability online.',
  lead: 'Most ships call at Castries. Pick a tour that fits your time in port, and check its length against your all-aboard time before you book.', heroArt: 'daytrips', photo: 'cruise',
  keys: ['cruisers', 'castries-guided', 'island-dream', 'pigeon-point', 'pigeon-relaxer', 'heritage', 'luxury-island', 'day-driver', 'sulphur-springs'],
  fill: 'fill', msg: 'Hi, I would like a quote for a cruise port tour in Saint Lucia.', band: '' });
affPage({ slug: 'island-tours', h1: 'Island tours in Saint Lucia', kicker: 'Book online · Private and guided', title: 'Saint Lucia Island Tours: Soufrière, Sulphur Springs and Private Day Tours',
  desc: 'Book Saint Lucia island tours online: a private day tour with a driver, a guided Soufrière tour, the Sulphur Springs drive-in volcano, and a private tour for cruise passengers.',
  lead: 'The Pitons, the drive-in volcano and a day planned around you. Pick a tour and check the price and availability.', heroArt: 'tours', photo: 'island',
  keys: ['day-driver', 'cruisers', 'soufriere-guided', 'sulphur-springs', 'marigot-banana', 'chocolate', 'gros-piton', 'tet-paul', 'food-tour', 'food-tasting', 'birdwatching', 'horse', 'zipline'],
  fill: 'fill', msg: 'Hi, I would like to plan a tour in Saint Lucia.', band: 'Want a custom day with Marius?' });
affPage({ slug: 'boat-and-snorkel', h1: 'Boat tours and snorkelling', kicker: 'Book online · On the water', title: 'Saint Lucia Boat Tours and Snorkelling: Soufrière and Anse Cochon',
  desc: 'Book a private boat tour to Soufrière or a snorkelling tour of the Anse Cochon marine reserve in Saint Lucia. Check price and availability online.',
  lead: 'See the Pitons from the sea and swim over the reef. Pick a boat or snorkel trip and check availability.', heroArt: 'daytrips', photo: 'boat',
  keys: ['boat-soufriere', 'anse-cochon'],
  grid: 'g2', msg: 'Hi, I would like a ride to a boat or snorkel trip in Saint Lucia.', band: 'Need a ride to the dock?' });

/* related affiliate offers on tour and destination pages */
{
  const grid4 = ks => `<div class="offers g4">${ks.map(k => offer(k)).join('')}</div>`;
  const sec = (title, ks) => `<div class="wrap rel" style="padding-top:0"><div class="sechead"><small>Book online</small><h2>${title}</h2></div>${grid4(ks)}</div>`;
  const REL = {
    ['tours/' + tour.slug]: ['Related tours you can book online', ['castries-guided', 'pigeon-point', 'heritage', 'island-dream']],
    'destinations/pigeon-island': ['Pigeon Island tours you can book online', ['pigeon-relaxer', 'pigeon-point', 'heritage', 'castries-guided']],
    'destinations/toraille-waterfall': ['Tours near Toraille Waterfall', ['sulphur-springs', 'soufriere-guided', 'day-driver', 'chocolate']],
    'destinations/sugar-beach': ['Pitons and Soufrière tours you can book online', ['soufriere-guided', 'boat-soufriere', 'gros-piton', 'tet-paul']],
    'destinations/marigot-bay': ['Tours around Marigot Bay', ['marigot-banana', 'anse-cochon', 'day-driver', 'castries-guided']],
  };
  for (const [p, [t, ks]] of Object.entries(REL)) out[p + '.html'] = out[p + '.html'].replace('</main>', sec(t, ks).replace(/src="img\//g, 'src="../img/') + '</main>');
  const mark = '<p>We also do airport transfers, hotel and restaurant rides, and custom days. Tell us what you want to see.</p>';
  out['tours.html'] = out['tours.html'].replace(mark, mark + `<div class="rel">${grid4(['day-driver', 'uvf-oneway', 'resort-villa', 'food-tour'])}</div>`);
}


/* all tours with filter */
{
  const L = mkL(0);
  const G = { airport: 'Airport transfers', cruise: 'Cruise port tours', island: 'Island tours', boat: 'Boat and snorkel' };
  const SL = { airport: 'airport-transfers', cruise: 'cruise-port-tours', island: 'island-tours', boat: 'boat-and-snorkel' };
  const seen = new Set(), cards = [];
  for (const g of Object.keys(G)) for (const k of affKeys[SL[g]]) { if (seen.has(k)) continue; seen.add(k); cards.push([k, g]); }
  const T = cards.map(([k, g]) => tagsOf(k, affChips[k], G[g]));
  const side = ddGroups(T, ['type', 'ap', 'sty']);
  const grid = `<div class="offers g3" id="grid">${cards.map(([k, g], i) => offer(k, undefined, '', affChips[k] || '').replace('<article', `<article data-tags="${T[i].join('|')}"`)).join('')}<a class="offer fill fill-t" href="${L('contact')}"><div class="bd"><h3>Want a day planned around you?</h3><p>Tell us where you want to go and when.</p><span class="btn btn-ghost">Contact us →</span></div></a></div>`;
  out['all-tours.html'] = layout({
    path: 'all-tours', depth: 0, title: 'All Saint Lucia Tours and Transfers: Filter by Type and Airport', desc: 'Every airport transfer, cruise port tour, island tour and boat trip we recommend in Saint Lucia in one place. Filter by type or airport and view details.',
    h1: 'All tours and transfers', kicker: 'Book online · Filter and compare', lead: 'Pick a type, or search by name, and open any tour to see its details and price.', crumbs: [['Home', L('')], ['All tours', '']], cta: ctaFor(''), current: 'all-tours', heroArt: 'tours', photo: 'island', compact: true,
    bodyHtml: `<div class="wrap tight">${shopTop(side, grid)}</div>`,
  });
}

/* where to stay */
{
  const L = mkL(0);
  const WL = ['Families', 'Couples', 'All-inclusive', 'Boutique', 'Adults only', 'Luxury', 'Pitons view'];
  const T = HOTELS.map(h => ['area:' + h.area, ...h.tags.filter(t => WL.includes(t)).map(t => 'sty:' + t), ...(h.hm ? ['hm:Honeymoon hotels'] : [])]);
  const side = sideGroups(T, ['area', 'sty', 'hm'], WL);
  const cnt = a => HOTELS.filter(h => h.area === a).length;
  const areaBtns = AREAS.map(([a, d]) => `<button type="button" data-area="${esc(a)}" aria-pressed="false"><b>${esc(a)}</b><span>${esc(d)}</span><em>${cnt(a)} hotels</em></button>`).join('');
  const cards = HOTELS.map((h, i) => `<article class="hotel" data-tags="${esc(T[i].join('|'))}"><div class="hph">${h.img ? `<img src="${esc(h.img)}" alt="${esc(h.name)}" width="900" height="600" loading="lazy" onerror="this.remove()">` : ''}<small>${esc(h.area)}</small>${h.hm ? '<span class="hm">Honeymoon pick</span>' : ''}</div><div class="bd"><h3>${esc(h.name)}</h3><div class="tg">${h.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div><div class="bk">${h.links.map(([n, u]) => `<a class="btn btn-gold" href="${u}" target="_blank" rel="sponsored noopener">View on ${n} →</a>`).join('')}</div></div></article>`).join('');
  const AM = Object.fromEntries(AREAS.map(([a, , m]) => [a, m.map(i => MAPS[i])]));
  const body = `<div class="wrap tight"><div class="areas">${areaBtns}</div>
<div id="mapsec"><div class="sechead"><small>Map</small><h2 id="mapt">Hotels on the map</h2></div><div class="mtabs" id="mt"></div><div class="mapbox" id="mb"><iframe id="mf" title="Hotels map" loading="lazy" src="https://www.stay22.com/embed/${MAPS[0][1]}"></iframe><a class="mapfull" id="mfull" target="_blank" rel="noopener" href="https://www.stay22.com/embed/${MAPS[0][1]}">Open this map full screen ↗</a></div><p class="mapnote" id="mnote" hidden>There is no map for this area yet. The hotels are listed below.</p></div>
<div class="shop" style="margin-top:30px"><aside class="flt" aria-label="Filter hotels"><h2>Filter</h2><input type="search" id="q" placeholder="Search hotels" aria-label="Search hotels">${side}<button type="button" id="rs">Clear all</button></aside><div><div class="shopbar"><span id="cnt"></span></div><div class="hotels" id="hotels">${cards}<a class="offer fill" href="${L('contact')}"><div class="bd"><h3>Not sure which area?</h3><p>Tell us your dates and what you like. We will suggest where to stay and plan your airport pickup.</p><span class="btn btn-ghost">Contact us →</span></div></a></div><p class="noresult" id="nr">No hotels match. Clear the filter to see all.</p></div></div></div>
${SHOPJS}<script>(function(){var AM=${JSON.stringify(AM)},DEF=${JSON.stringify(AREAS[0][0])},mf=document.getElementById('mf'),mt=document.getElementById('mt');function show(m){mf.src='https://www.stay22.com/embed/'+m[1];document.getElementById('mfull').href=mf.src;[].forEach.call(mt.children,function(b){b.setAttribute('aria-pressed',String(b.dataset.id===m[1]))})}function setMap(a){var l=AM[a]||[];document.getElementById('mb').hidden=!l.length;mt.hidden=l.length<2;document.getElementById('mnote').hidden=!!l.length;document.getElementById('mapt').textContent=(a===DEF&&!sel()?'Hotels on the map':a)+(l.length?'':'');mt.innerHTML='';if(!l.length)return;l.forEach(function(m){var b=document.createElement('button');b.type='button';b.textContent=m[0];b.dataset.id=m[1];b.onclick=function(){show(m)};mt.appendChild(b)});show(l[0])}function sel(){var c=document.querySelector('.flt input[name=area]:checked');return c?c.value:null}function sync(){var a=sel();setMap(a||DEF);document.querySelectorAll('.areas button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.area===a))})}document.querySelectorAll('.flt input[name=area]').forEach(function(i){i.addEventListener('input',function(){if(i.checked)document.querySelectorAll('.flt input[name=area]').forEach(function(o){if(o!==i)o.checked=false});window.shopF();sync()})});document.getElementById('rs').addEventListener('click',sync);document.querySelectorAll('.areas button').forEach(function(b){b.onclick=function(){var on=b.getAttribute('aria-pressed')==='true';document.querySelectorAll('.flt input[name=area]').forEach(function(i){i.checked=!on&&i.value===b.dataset.area});window.shopF();sync();if(!on)document.getElementById('hotels').scrollIntoView({behavior:'smooth',block:'start'})}});setMap(DEF)})();</script>`;
  out['where-to-stay.html'] = layout({
    path: 'where-to-stay', depth: 0, title: 'Where to Stay in Saint Lucia: Hotels and Resorts by Area', desc: 'Compare 23 hotels and resorts in Saint Lucia by area and style: Rodney Bay, Castries, Marigot Bay, Soufrière and Vieux Fort. Honeymoon picks and an area map.',
    h1: 'Where to stay in Saint Lucia', kicker: 'Area guide · Hotels and resorts', lead: 'Pick an area to see its map and hotels, then filter by style. Staying near an airport saves transfer time, and we can pick you up from any of these hotels.', crumbs: [['Home', L('')], ['Where to stay', '']], cta: ctaFor(''), current: 'where-to-stay', heroArt: 'tours', photo: 'island', compact: true,
    schema: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Where to stay in Saint Lucia', url: SITE + '/where-to-stay', mainEntity: { '@type': 'ItemList', itemListElement: HOTELS.map((h, i) => ({ '@type': 'ListItem', position: i + 1, name: h.name })) } }],
    bodyHtml: body,
  });
}

/* about */
{
  const L = mkL(0);
  out['about.html'] = layout({
    path: 'about', depth: 0, title: 'About Marius Taxi and Tours, Castries Saint Lucia', desc: 'Marius Taxi and Tours is a taxi service in Castries, Saint Lucia, rated 5.0 from 62 Google reviews. Airport transfers, island tours and day trips.',
    h1: 'About ' + BRAND, kicker: 'Castries, Saint Lucia', lead: 'A local taxi service for airport pickups, island tours and day trips, with guests rating it 5.0 on Google.',
    crumbs: [['Home', L('')], ['About', '']], cta: ctaFor('Hi, I have a question about your taxi service.'), current: 'about', heroArt: 'transfers', photo: 'about',
    schema: [{ '@context': 'https://schema.org', '@type': 'AboutPage', name: 'About ' + BRAND, url: SITE + '/about' }],
    bodyHtml: `<div class="wrap"><h2>Who we are</h2><p>${BRAND} is a taxi service based in Castries, the capital of Saint Lucia. We take visitors and locals from the airports to their hotels, around the island on tours, and to the places they want to see.</p><p>Our guests rate us 5.0 stars from 62 reviews on Google.</p><!-- TODO: add Marius's own story, years driving, languages spoken, and a photo of him and the vehicle. -->
<h2 style="margin-top:28px">What we do</h2><div class="cards">
<a class="card" href="${L('')}">${thumb('transfers', L)}<div><small>Transfers</small><h3>Airport & hotel rides</h3><p>Pickup at Hewanorra (UVF) or George F. L. Charles (SLU) with a name sign.</p></div></a>
<a class="card" href="${L('tours')}">${thumb('tours', L)}<div><small>Tours</small><h3>Island tours</h3><p>The north, the Pitons and the south, at your pace.</p></div></a>
<a class="card" href="${L('contact')}">${thumb('daytrips', L)}<div><small>Custom</small><h3>Day trips</h3><p>Waterfalls, beaches and lunch stops planned with you.</p></div></a></div></div>
<div class="wrap" style="padding-top:0">${bandHtml('Talk to us', 'Hi, I have a question about your taxi service.')}</div>`,
  });
}

/* contact */
{
  const L = mkL(0);
  out['contact.html'] = layout({
    path: 'contact', depth: 0, title: 'Contact Marius Taxi and Tours | Book a Taxi in Saint Lucia', desc: 'Call +1 758 461 4616 or message us on WhatsApp to book a taxi, airport transfer or tour in Saint Lucia. Based in Castries.',
    h1: 'Book a ride or ask a question', kicker: 'Contact', lead: 'Message us on WhatsApp or call. Tell us the date, where you are and where you want to go.',
    crumbs: [['Home', L('')], ['Contact', '']], cta: ctaFor('Hi, I would like to book a ride in Saint Lucia.'), current: 'contact', heroArt: 'daytrips', photo: 'contact',
    schema: [{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact ' + BRAND, url: SITE + '/contact' }, { '@context': 'https://schema.org', '@type': 'TaxiService', name: BRAND, url: SITE + '/', telephone: PHONE, address: { '@type': 'PostalAddress', addressLocality: 'Castries', addressCountry: 'LC' }, areaServed: { '@type': 'Country', name: 'Saint Lucia' } }],
    bodyHtml: `<div class="wrap"><div class="two"><div class="cbox"><h2>Reach us</h2><p><b>Phone and WhatsApp</b><br><a href="tel:+${WA}">${PHONE}</a></p><p><b>Based in</b><br>Castries, Saint Lucia</p><p><a class="btn btn-gold" href="${wa('Hi, I would like to book a ride in Saint Lucia.')}" target="_blank" rel="noopener">Open WhatsApp</a></p><p><a href="https://www.google.com/maps/search/?api=1&query=Marius+Taxi+and+Tours+Castries+Saint+Lucia" target="_blank" rel="noopener">See us on Google Maps</a></p></div>
<form class="q" id="q"><h2 style="font-size:1.4rem">Quick request</h2><label>Your name<input name="n" autocomplete="name"></label><label>Service<select name="s"><option>Airport transfer</option><option>Hotel / resort ride</option><option>North island tour</option><option>Toraille Waterfall</option><option>Pigeon Island</option><option>Sugar Beach &amp; Pitons</option><option>Marigot Bay</option><option>Something else</option></select></label><div class="two"><label>Date<input type="date" name="d"></label><label>People<input type="number" min="1" max="12" value="2" name="p"></label></div><label>Pickup place or flight number<input name="f"></label><button class="btn btn-gold" type="submit">Send on WhatsApp</button></form></div></div>
<script>document.getElementById('q').addEventListener('submit',function(e){e.preventDefault();var f=new FormData(this),t='Hi, I would like a quote.\\nName: '+(f.get('n')||'-')+'\\nService: '+f.get('s')+'\\nDate: '+(f.get('d')||'-')+'\\nPeople: '+f.get('p')+'\\nPickup / flight: '+(f.get('f')||'-');window.open('https://wa.me/${WA}?text='+encodeURIComponent(t),'_blank','noopener')});</script>`,
  });
}

/* 404 */
{
  const L = mkL(0);
  out['404.html'] = layout({
    path: '404', depth: 0, title: 'Page not found', desc: 'This page could not be found.', h1: 'Page not found', kicker: 'Error 404', lead: 'That page does not exist or has moved. Try one of the links below, or message us on WhatsApp.',
    crumbs: [['Home', L('')], ['Not found', '']], cta: ctaFor('Hi, I would like to book a ride in Saint Lucia.'), current: '', heroArt: 'tours', photo: 'e404',
    bodyHtml: `<div class="wrap"><div class="cards"><a class="card" href="${L('tours')}">${thumb('tours', L)}<div><small>Tours</small><h3>See our tours</h3><p>Day trips and private tours across Saint Lucia.</p></div></a><a class="card" href="${L('contact')}">${thumb('daytrips', L)}<div><small>Contact</small><h3>Talk to us</h3><p>Call or message us on WhatsApp.</p></div></a></div></div>`,
  }).replace('<meta charset="UTF-8">', '<meta charset="UTF-8"><base href="/"><meta name="robots" content="noindex">').replace(/<link rel="canonical"[^>]*>/, '');
}

/* sitemap + robots */
const paths = ['', 'about', 'contact', 'tours', 'airport-transfers', 'cruise-port-tours', 'island-tours', 'boat-and-snorkel', 'all-tours', 'where-to-stay', 'tours/' + tour.slug, ...dests.map(d => 'destinations/' + d.slug)];
out['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `  <url><loc>${SITE}/${p}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join('\n')}\n</urlset>\n`;
out['robots.txt'] = `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`;

for (const [f, c] of Object.entries(out)) { fs.mkdirSync('dist/' + f.split('/').slice(0, -1).join('/'), { recursive: true }); fs.writeFileSync('dist/' + f, c); }
console.log('pages:', Object.keys(out).join(', '));
