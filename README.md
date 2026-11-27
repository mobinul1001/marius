# Marius Taxi and Tours

Website for Marius Taxi and Tours (Castries, Saint Lucia): `https://mariustaxiandtours.com`

- `/` scroll-driven 3D homepage (Three.js, one self-contained HTML file)
- `/about`, `/contact`, `/tours`
- `/tours/north-island-castries-and-rodney-bay`
- `/destinations/toraille-waterfall`, `/pigeon-island`, `/sugar-beach`, `/marigot-bay`
- `/sitemap.xml`, `/robots.txt`, `404.html`

## Deploy on Netlify

1. Netlify: Add new site, Import from Git, pick this repo.
2. Build settings are read from `netlify.toml` (`npm ci && CLEAN=1 node build.mjs`, publish `dist`). Nothing to type.
3. Domain management: add `mariustaxiandtours.com`, set it as primary, and let Netlify redirect `www` to the apex. Turn on HTTPS (Let's Encrypt). Netlify redirects http to https by itself.
4. After it is live, submit `https://mariustaxiandtours.com/sitemap.xml` in Google Search Console.

`dist/` is also committed, so the site can be deployed without a build (set Publish directory to `dist` and leave the build command empty).

## Edit

- Business details (name, phone, WhatsApp, fares, reviews, drivers): `CONFIG` at the top of `src/main.js`.
- Homepage markup: `src/template.html`, styles: `src/style.css`, 3D scenes: `src/main.js`.
- Other pages, illustrations and the lead form: `pages.mjs`, `art.mjs`, `lead.mjs`.
- `npm install`, then `npm run build:live` (clean URLs, for the live site) or `npm run build` (links end in `.html`, for local preview). Output goes to `dist/`.

## Still to fill in

- WhatsApp: the phone number is used as the WhatsApp number. Confirm it has WhatsApp.
- Fares, email, opening hours, real reviews and driver names in `CONFIG`.
- Marius's own story and photo on the About page (see the TODO comment in `pages.mjs`).
- Confirm the vehicle types in the Fleet section of the homepage.
- Lead form posts to Formspree (`xrpqvbey`). Add `mariustaxiandtours.com` to its allowed domains.
- Microsoft Clarity project `xoywsg5ghw` is installed on every page.
