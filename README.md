<p align="center">
  <img src="docs/assets/banner.svg" alt="Kinetic-landing-page Banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-18181b?style=for-the-badge" alt="HTML5" /> <img src="https://img.shields.io/badge/CSS3-18181b?style=for-the-badge" alt="CSS3" /> <img src="https://img.shields.io/badge/Motion_UI-18181b?style=for-the-badge" alt="Motion UI" /> <img src="https://img.shields.io/badge/Responsive-18181b?style=for-the-badge" alt="Responsive" /> <img src="https://img.shields.io/badge/CI_Tested-18181b?style=for-the-badge" alt="CI Tested" />
  <img src="https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge" alt="MIT License" />
</p>

---

## Overview

Kinetic Landing Page is a bold, motion-driven marketing landing page focused on crisp typography, scroll-triggered reveals, and conversion-oriented call-to-action sections.

For deeper system design notes, see [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## Architecture

```mermaid
flowchart LR
    User["User / Browser"] --> UI["Application UI & Views"]
    UI --> State["Client State / Offline Fallback Store"]
    UI --> API["API Routes / Domain Services"]
    API --> Data["Persistent DB or Local Storage"]
    CI["GitHub Actions CI"] --> Tests["Lint · Typecheck · Automated Tests · Build"]
```

---

## Key Features

- Zero-build-step responsive layout with smooth CSS transitions and clean accessibility semantics.
- Automated markup/script validation and GitHub Actions CI.

---

## Getting Started

```bash
git clone https://github.com/HarryMofoka/Kinetic-landing-page.git
cd Kinetic-landing-page
npm install
npm run dev
```

## Available Scripts

| Script | Command |
| --- | --- |
| `npm run build` | `node scripts/build.mjs` |
| `npm run lint` | `node --check scripts/build.mjs && node --check js/main.js && node --check tests/kinetic.test.mjs` |
| `npm run test` | `node --test tests/kinetic.test.mjs` |
| `npm run serve` | `npx --yes serve .` |

---

## Security & Privacy Review

- **Secret Hygiene**: Verified via repository-wide secret scanning — zero API keys, private keys, or live credentials committed.
- **Configuration Safety**: Sensitive runtime variables belong in local `.env` files (ignored by `.gitignore`; see `.env.example` where applicable).
- **CI Verification**: Automated tests and build checks run via `.github/workflows/ci.yml`.

---

## Possible Features to Add & Recommended Fixes

### Possible Features to Add
- **Waitlist API Integration**: Wire hero and footer email capture forms to a live waitlist endpoint.
- **Interactive Product Demo Embed**: Add a clickable feature preview switcher above the fold.
- **Theme Switcher**: Offer high-contrast light and dark editorial modes.

### Recommended Fixes & Hardening
- Add `prefers-reduced-motion: reduce` guards for all scroll and keyframe animations.
- Optimize hero media with `<picture>` WebP/AVIF sources and explicit dimensions to prevent CLS.

---

## License

MIT License — see [LICENSE](LICENSE) for details.
