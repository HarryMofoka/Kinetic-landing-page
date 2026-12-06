# KINETIC Motors — Electric Vehicle Showcase

A multi-page static EV showcase built with a zero-dependency template pipeline (`scripts/build.mjs`), pre-built stylesheet (`css/kinetic.css`), unified 2-step reservation configurator (`data/models.json`), strict HTTP security headers (`netlify.toml`), and automated verification tests.

---

## Features

- **Unified Template Pipeline:** `npm run build` generates all 10 routes + `404.html` from one canonical header (with accurate `aria-current="page"` and mobile drawer), footer, SEO metadata, and favicon—retiring runtime Tailwind CDN and ad-hoc regex scripts.
- **Consistent 2-Step Reservation Flow:** Shared `data/models.json` keeps pricing, exterior finishes, and the `$1,000` 30-day refundable deposit aligned across `reserve.html`, `reserve-step-2.html`, and `legal.html`, with PCI-safe tokenized checkout messaging (no raw card/CVV inputs in HTML).
- **Hardened Security & Accessibility:** Strict CSP via `netlify.toml` (zero `'unsafe-eval'`), guarded `Lenis` initialization respecting `prefers-reduced-motion`, skip link, `:focus-visible`, and `robots.txt` / `sitemap.xml`.

---

## Build, Run & Test

```bash
npm run build
npm run lint
npm test
npm run serve
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [.env.example](.env.example).

## License

Licensed under the [MIT License](LICENSE).
