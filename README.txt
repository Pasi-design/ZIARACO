ZIARACO V16.1 — CLOUDFLARE PAGES
Back up your repository. Preserve your current catalogue.js and contact-config.js. Never upload the private admin.
Upload website files to GitHub repository root. Cloudflare Pages > project > Settings > Builds & deployments: Framework preset None; Build command node build.mjs; Build output directory dist; Root directory repository root (blank if root). Redeploy production.
Cloudflare Pages natively serves extensionless HTML paths; no rewrite to .html is needed. The shop canonical is /shop. The existing /shop.html links redirect automatically. _headers is copied into dist and applies V16 security policies. vercel.json is retained but ignored by Pages.
Check /, /shop, /products/tiered-cotton-mini-dress, /sitemap.xml, /robots.txt and /admin.html (must be 404). Check product selection and WhatsApp. No DNS changes required.
Keep your private V16 admin offline; export catalogue.js to GitHub and local admin folder as before.

V16.2: Root-relative navigation and script/image paths; no base tag required. Cloudflare build settings unchanged.

V16.3: replace index.html, shop.html, build.mjs; add collections.html, our-story.html, contact.html. Keep your live catalogue and contact config. Cloudflare build: node build.mjs; output: dist.
