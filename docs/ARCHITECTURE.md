# Architecture Overview — KINETIC Motors

- `data/models.json` — Single source of truth for vehicle models, specs, finishes, and unified `$1,000` refundable deposit terms.
- `scripts/build.mjs` — Template compiler generating all 10 pages + `404.html` with shared header, mobile menu, active route highlighting, footer, and SEO/OG metadata.
- `css/kinetic.css` — Self-hosted, zero-CDN design system with responsive navigation and `prefers-reduced-motion`.
- `js/main.js` — Guarded smooth-scroll, mobile menu drawer, 2-step reservation flow (`sessionStorage` + `localStorage`), interactive finish swatches, and case-insensitive Contact form validation.
- `netlify.toml` & `tests/kinetic.test.mjs` — Strict CSP/security headers and automated verification tests.
