/* Lead form for people who want a site like this one. Submissions go to the developer (Formspree), not to the taxi business. */
export const LEAD_CSS = `
.devlead{position:relative;z-index:6;background:linear-gradient(160deg,#0a1f33,#12304d);color:#fff;padding:clamp(44px,7vw,84px) clamp(20px,5vw,72px);font-family:'Manrope',system-ui,sans-serif;line-height:1.55;text-align:left}
.devlead *{box-sizing:border-box}
.devlead .dl-in{max-width:1080px;margin:0 auto;display:grid;grid-template-columns:1fr 1.05fr;gap:clamp(24px,5vw,56px);align-items:start}
.devlead .dl-k{color:#ffc53d;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:.76rem;margin:0 0 12px}
.devlead h2{font-family:'Fraunces',Georgia,serif;font-size:clamp(1.8rem,3.6vw,2.6rem);line-height:1.08;margin:0 0 14px;font-weight:700}
.devlead p{margin:0 0 14px;opacity:.9}
.devlead ul{list-style:none;padding:0;margin:0 0 18px;display:grid;gap:8px}
.devlead li{display:flex;gap:10px;align-items:flex-start}.devlead li:before{content:'';flex:none;width:8px;height:8px;border-radius:50%;background:#ffc53d;margin-top:.55em}
.devlead .dl-by{font-size:.9rem}.devlead .dl-by a{color:#ffc53d;font-weight:700;text-underline-offset:3px}
.devlead form{display:grid;gap:12px;background:#fff;color:#0a1f33;border-radius:20px;padding:clamp(18px,3vw,28px);box-shadow:0 24px 60px rgba(0,0,0,.35)}
.devlead form h3{font-family:'Fraunces',Georgia,serif;font-size:1.3rem;margin:0}
.devlead .r2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.devlead label{display:grid;gap:5px;font-size:.8rem;font-weight:700}
.devlead input,.devlead select,.devlead textarea{font:inherit;font-weight:500;font-size:16px;padding:12px 13px;border:1.5px solid #cfd8df;border-radius:11px;background:#fff;color:#0a1f33;width:100%}
.devlead input:focus,.devlead select:focus,.devlead textarea:focus{outline:2px solid #18b7a6;outline-offset:1px;border-color:#18b7a6}
.devlead button{font:700 1rem 'Manrope',sans-serif;padding:14px 26px;border:0;border-radius:999px;background:#ffc53d;color:#0a1f33;cursor:pointer;justify-self:start}
.devlead button:disabled{opacity:.6;cursor:wait}
.devlead .dl-msg{min-height:1.3em;margin:0;font-size:.9rem;font-weight:600}
.devlead .dl-msg.ok{color:#0a7a45}.devlead .dl-msg.err{color:#b3261e}
.devlead label small{display:inline;opacity:.65;font-weight:500;font-size:.76rem;margin-left:4px}.devlead .r2{align-items:end}
@media(max-width:860px){.devlead .dl-in{grid-template-columns:1fr}.devlead .r2{grid-template-columns:1fr}.devlead button{width:100%;justify-content:center}}
.devlead{padding-bottom:calc(clamp(44px,7vw,84px) + env(safe-area-inset-bottom,0px))}
`;
export const leadHtml = page => `<section class="devlead" id="get-a-site" aria-labelledby="dlh">
  <div class="dl-in">
    <div>
      <p class="dl-k">For taxi, transfer and tour business owners</p>
      <h2 id="dlh">Want a website like this for your business?</h2>
      <p>This site was designed and built by <b>White Label Website Development</b>. We make custom, animated websites for taxi, airport transfer and tour companies, so more visitors turn into bookings.</p>
      <ul><li>An animated homepage that tells your story as people scroll</li><li>Booking and quote forms that reach you on WhatsApp</li><li>Pages for every tour and destination, built to rank on Google</li></ul>
      <p class="dl-by">Tell us about your business and we will send ideas and a quote. See our work at <a href="https://whitelabelwebsitedevelopment.com/" target="_blank" rel="noopener">whitelabelwebsitedevelopment.com</a>.</p>
    </div>
    <form class="dl-form" action="https://formspree.io/f/xrpqvbey" method="POST" novalidate>
      <h3>Get a quote for your site</h3>
      <input type="hidden" name="_subject" value="New website lead: taxi / tour business (from Marius Taxi demo)">
      <input type="hidden" name="lead_source" value="Marius Taxi and Tours demo site">
      <input type="hidden" name="lead_page" value="${page}">
      <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
      <div class="r2"><label>Your name<input name="name" autocomplete="name" required></label><label>Email<input type="email" name="email" autocomplete="email" required></label></div>
      <div class="r2"><label>Your business name<input name="business" autocomplete="organization" required></label><label>WhatsApp number <small>optional</small><input name="whatsapp" type="tel" autocomplete="tel"></label></div>
      <div class="r2"><label>Current website <small>optional</small><input name="current_site" placeholder="https://"></label><label>What do you need?<select name="need"><option>A new website</option><option>Redesign my website</option><option>Booking system or app</option><option>SEO and Google ranking</option><option>Not sure yet</option></select></label></div>
      <label>Tell us a little about your business<textarea name="message" rows="3" required></textarea></label>
      <button type="submit">Send my enquiry</button>
      <p class="dl-msg" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>`;
export const LEAD_JS = `(function(){var f=document.querySelector('.dl-form');if(!f)return;var m=f.querySelector('.dl-msg'),b=f.querySelector('button');f.addEventListener('submit',function(e){e.preventDefault();m.className='dl-msg';m.textContent='';if(!f.checkValidity()){f.reportValidity();return}b.disabled=true;b.textContent='Sending...';fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){if(r.ok){f.reset();m.className='dl-msg ok';m.textContent='Thank you. We will email you soon with ideas and a quote.'}else{return r.json().then(function(j){m.className='dl-msg err';m.textContent=(j.errors&&j.errors.map(function(x){return x.message}).join(' '))||'Something went wrong. Please try again.'},function(){m.className='dl-msg err';m.textContent='Something went wrong. Please try again.'})}}).catch(function(){m.className='dl-msg err';m.textContent='Network problem. Please try again.'}).then(function(){b.disabled=false;b.textContent='Send my enquiry'})})})();`;
