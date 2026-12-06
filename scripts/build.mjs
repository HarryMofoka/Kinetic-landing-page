import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Shared Static Template Builder for KINETIC Motors.
 * Generates all 10 routes + 404.html from one canonical header, mobile menu,
 * footer, SEO metadata, favicon, and pre-built css/kinetic.css (no runtime Tailwind CDN).
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const catalog = JSON.parse(fs.readFileSync(path.join(rootDir, "data/models.json"), "utf8"));

const NAV_ITEMS = [
  { href: "models.html", label: "Models" },
  { href: "design.html", label: "Design" },
  { href: "technology.html", label: "Technology" },
  { href: "reserve.html", label: "Reserve" },
  { href: "contact.html", label: "Contact" },
];

const FAVICON = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230c0c0e'/%3E%3Ctext x='32' y='44' font-size='32' text-anchor='middle' fill='%23d4a359' font-family='sans-serif' font-weight='800'%3EK%3C/text%3E%3C/svg%3E`;

function renderPage({ filename, title, description, bodyHtml }) {
  const navHtml = NAV_ITEMS.map((item) => {
    const current = item.href === filename ? ' aria-current="page"' : "";
    return `        <a href="${item.href}"${current}>${item.label}</a>`;
  }).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="${description}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:type" content="website" />
  <link rel="icon" type="image/svg+xml" href="${FAVICON}" />
  <title>${title}</title>
  <link rel="stylesheet" href="css/kinetic.css" />
</head>
<body>
  <a href="#main" class="skip-link">Skip to main content</a>

  <header class="site-header">
    <div class="nav-inner">
      <a href="index.html" class="brand">KINETIC</a>
      <button type="button" id="mobile-menu-btn" class="mobile-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="primary-nav">☰</button>
      <nav id="primary-nav" class="nav-links" aria-label="Primary navigation">
${navHtml}
      </nav>
    </div>
  </header>

  <main id="main" class="container">
${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <p>&copy; 2026 KINETIC Motors. All rights reserved.</p>
      <div class="footer-links">
        <a href="models.html">Models</a>
        <a href="careers.html">Careers</a>
        <a href="press.html">Press</a>
        <a href="legal.html">Legal &amp; Refund Policy</a>
        <a href="contact.html">Contact</a>
      </div>
    </div>
  </footer>

  <script src="js/main.js" defer></script>
</body>
</html>
`;
}

const modelCardsHtml = catalog.models
  .map(
    (m) => `      <article class="card">
        <span class="eyebrow">${m.id.toUpperCase()} SERIES</span>
        <h2>${m.name}</h2>
        <p>${m.tagline}</p>
        <div class="spec-row"><span>Starting Price</span><strong>$${m.basePrice.toLocaleString()}</strong></div>
        <div class="spec-row"><span>Range</span><strong>${m.range}</strong></div>
        <div class="spec-row"><span>0–60 mph</span><strong>${m.zeroToSixty}</strong></div>
        <div class="spec-row"><span>Powertrain</span><strong>${m.power}</strong></div>
        <div class="cta-row" style="margin-top:0.5rem;">
          <a href="reserve.html?model=${m.id}" class="btn btn-primary">Reserve ${m.id.toUpperCase()}</a>
          <a href="technology.html" class="btn btn-ghost">Tech Specs</a>
        </div>
      </article>`
  )
  .join("\n");

const PAGES = [
  {
    filename: "index.html",
    title: "KINETIC Motors | Electric Grand Touring",
    description: "KINETIC Motors engineers ultra-long-range electric vehicles with Neural OS and sustainable luxury craft.",
    bodyHtml: `    <section class="hero">
      <span class="eyebrow">Next-Generation Mobility</span>
      <h1>Silence. Velocity.<br />Reimagined.</h1>
      <p>Meet the KINETIC Model X1 — 540 miles of EPA range, 0–60 mph in 2.1 seconds, and a fully refundable $1,000 reservation.</p>
      <div class="cta-row">
        <a href="reserve.html?model=x1" class="btn btn-primary">Reserve Model X1</a>
        <a href="models.html" class="btn btn-ghost">Explore Lineup</a>
        <a href="design.html" class="btn btn-ghost">View Design Gallery</a>
      </div>
    </section>

    <section class="grid-3" aria-label="Core Innovations">
      <article class="card">
        <h3>Autonomous Drive</h3>
        <p>Solid-state LiDAR and 360° vision fusion built for calm highway touring.</p>
        <a href="technology.html" class="btn btn-ghost">Explore Technology</a>
      </article>
      <article class="card">
        <h3>Neural OS</h3>
        <p>Zero-latency cabin intelligence with over-the-air powertrain and UI updates.</p>
        <a href="technology.html" class="btn btn-ghost">Explore Neural OS</a>
      </article>
      <article class="card">
        <h3>Sustainable Craft</h3>
        <p>Aegean recycled tech-silk and FSC-certified open-pore walnut interiors.</p>
        <a href="design.html" class="btn btn-ghost">Explore Craft</a>
      </article>
    </section>`,
  },
  {
    filename: "models.html",
    title: "Models | KINETIC Motors",
    description: "Compare KINETIC Model X1, Model GT, and Model U specs, range, acceleration, and pricing.",
    bodyHtml: `    <section class="hero">
      <span class="eyebrow">Vehicle Lineup</span>
      <h1>Engineered for Every Horizon.</h1>
      <p>Every KINETIC vehicle shares our 900V silicon-carbide architecture and $1,000 refundable reservation deposit.</p>
      <div class="cta-row">
        <a href="#performance" class="btn btn-primary">Compare Performance</a>
      </div>
    </section>
    <section id="performance" class="grid-3" aria-label="Vehicle Models">
${modelCardsHtml}
    </section>`,
  },
  {
    filename: "design.html",
    title: "Design Philosophy | KINETIC Motors",
    description: "Aerodynamic minimalism and sustainable cabin materials crafted by KINETIC Design Studio.",
    bodyHtml: `    <section class="hero">
      <span class="eyebrow">Design Studio</span>
      <h1>Sculpted by Airflow.</h1>
      <p>A 0.19 drag coefficient meets acoustic double-glazed glass and Aegean recycled tech-silk.</p>
      <div class="cta-row">
        <a href="reserve-step-2.html" class="btn btn-primary">Configure Finishes</a>
      </div>
    </section>`,
  },
  {
    filename: "technology.html",
    title: "Technology & Neural OS | KINETIC Motors",
    description: "Explore KINETIC's 900V battery architecture, 350 kW fast charging, and Neural OS autonomy.",
    bodyHtml: `    <section class="hero">
      <span class="eyebrow">900V Architecture</span>
      <h1>Intelligence in Motion.</h1>
      <p>Add 200 miles of range in 11 minutes while Neural OS continuously optimizes thermal efficiency.</p>
    </section>
    <section class="grid-2">
      <article class="card"><h2>Silicon-Carbide Inverters</h2><p>97.4% peak drivetrain efficiency across all dual and tri-motor configurations.</p></article>
      <article class="card"><h2>OTA Diagnostics</h2><p>Predictive maintenance alerts and seamless wireless feature upgrades.</p></article>
    </section>`,
  },
  {
    filename: "reserve.html",
    title: "Reserve Your Vehicle | KINETIC Motors",
    description: "Start your refundable $1,000 KINETIC vehicle reservation online.",
    bodyHtml: `    <section class="hero">
      <span class="eyebrow">Step 1 of 2</span>
      <h1>Reserve Your KINETIC.</h1>
      <p>Lock in your build slot with a $1,000 deposit — ${catalog.depositTerms}.</p>
    </section>
    <section class="card" style="max-width:680px;">
      <form id="reserve-step-1-form" class="form-stack" data-payment-method="card" novalidate>
        <div class="field">
          <label for="res-model">Select Model</label>
          <select id="res-model" name="model">
            ${catalog.models.map((m) => `<option value="${m.id}">${m.name} — From $${m.basePrice.toLocaleString()}</option>`).join("")}
          </select>
        </div>
        <div class="grid-2" style="margin:0;">
          <div class="field">
            <label for="res-first-name">Legal First Name</label>
            <input type="text" id="res-first-name" name="firstName" required />
          </div>
          <div class="field">
            <label for="res-last-name">Legal Last Name</label>
            <input type="text" id="res-last-name" name="lastName" required />
          </div>
        </div>
        <div class="field">
          <label for="res-email">Email Address</label>
          <input type="email" id="res-email" name="email" required />
        </div>
        <div class="field">
          <label>Preferred Deposit Method (Tokenized Checkout)</label>
          <div class="payment-tabs">
            <button type="button" class="btn btn-ghost payment-tab active" data-method="card" aria-pressed="true">Tokenized Card</button>
            <button type="button" class="btn btn-ghost payment-tab" data-method="bank" aria-pressed="false">Bank Transfer</button>
          </div>
        </div>
        <div class="tokenized-notice">
          PCI-DSS Notice: Payment credentials are tokenized exclusively via our hosted provider checkout on Step 2 and never touch application HTML.
        </div>
        <label style="display:flex;gap:0.5rem;align-items:flex-start;font-size:0.88rem;">
          <input type="checkbox" id="res-terms" name="terms" required />
          <span>I agree to the <a href="legal.html" style="color:var(--gold);">Reservation Terms</a> ($1,000 deposit, ${catalog.depositTerms}).</span>
        </label>
        <p id="step1-status" class="status-box" role="alert" hidden></p>
        <button type="submit" class="btn btn-primary">Continue to Configuration →</button>
      </form>
    </section>`,
  },
  {
    filename: "reserve-step-2.html",
    title: "Configure & Confirm | KINETIC Motors",
    description: "Select your exterior finish and confirm your refundable $1,000 KINETIC reservation.",
    bodyHtml: `    <section class="hero">
      <span class="eyebrow">Step 2 of 2</span>
      <h1>Configure Exterior &amp; Confirm.</h1>
      <p>Review your build summary and confirm your refundable $1,000 reservation.</p>
    </section>
    <section class="grid-2">
      <div class="card">
        <h2>Exterior Finish</h2>
        <div id="finish-swatches" class="swatch-row" role="group" aria-label="Exterior finish options"></div>
        <form id="reserve-step-2-form" class="form-stack" style="margin-top:1rem;">
          <div class="tokenized-notice">
            Hosted Payment Tokenization Ready · Deposit due today: <strong>$1,000</strong> (${catalog.depositTerms}).
          </div>
          <p id="step2-status" class="status-box" role="status" aria-live="polite" hidden></p>
          <button type="submit" class="btn btn-primary">Confirm Reservation ($1,000 Deposit)</button>
        </form>
      </div>
      <aside class="card" aria-label="Build Summary">
        <h2>Reservation Summary</h2>
        <div class="spec-row"><span>Vehicle</span><strong id="summary-model">Kinetic Model X1</strong></div>
        <div class="spec-row"><span>Finish</span><strong id="summary-finish">Obsidian Pearl</strong></div>
        <div class="spec-row"><span>Estimated Price</span><strong id="summary-price">$84,000</strong></div>
        <div class="spec-row"><span>Refundable Deposit</span><strong>$1,000</strong></div>
        <div class="spec-row"><span>Reservation Holder</span><strong id="summary-buyer">Guest</strong></div>
      </aside>
    </section>`,
  },
  {
    filename: "contact.html",
    title: "Contact Concierge | KINETIC Motors",
    description: "Reach the KINETIC Motors concierge team for test drives, fleet inquiries, or support.",
    bodyHtml: `    <section class="hero">
      <span class="eyebrow">Concierge</span>
      <h1>Get in Touch.</h1>
      <p>Our vehicle specialists respond to all inquiries within one business day.</p>
    </section>
    <section class="card" style="max-width:640px;">
      <form id="contact-form" class="form-stack" novalidate>
        <div class="field"><label for="contact-name">Full Name</label><input type="text" id="contact-name" name="name" required /></div>
        <div class="field"><label for="contact-email">Email Address</label><input type="email" id="contact-email" name="email" required /></div>
        <div class="field"><label for="contact-message">Message</label><textarea id="contact-message" name="message" rows="4" required></textarea></div>
        <p id="contact-status" class="status-box" role="status" aria-live="polite" hidden></p>
        <button type="submit" class="btn btn-primary">Send Inquiry</button>
      </form>
    </section>`,
  },
  {
    filename: "careers.html",
    title: "Careers | KINETIC Motors",
    description: "Join KINETIC Motors across powertrain engineering, embedded software, and industrial design.",
    bodyHtml: `    <section class="hero">
      <span class="eyebrow">Careers</span>
      <h1>Build the Future of Motion.</h1>
      <p>We're hiring engineers and designers who obsess over efficiency and craft.</p>
      <a href="contact.html" class="btn btn-primary">Apply via Concierge</a>
    </section>`,
  },
  {
    filename: "press.html",
    title: "Press Room | KINETIC Motors",
    description: "Official announcements, milestones, and media releases from KINETIC Motors.",
    bodyHtml: `    <section class="hero">
      <span class="eyebrow">Newsroom</span>
      <h1>Press &amp; Announcements.</h1>
    </section>
    <section class="grid-2">
      <article class="card"><h2>Model X1 Achieves 540-Mile Range</h2><p>Independent validation confirms our 900V pack delivers class-leading highway efficiency.</p><a href="models.html" class="btn btn-ghost">Read Specs</a></article>
      <article class="card"><h2>Neural OS 2.0 Launches</h2><p>Over-the-air thermal management and driver-assistance enhancements roll out to fleet prototypes.</p><a href="technology.html" class="btn btn-ghost">Explore Neural OS</a></article>
    </section>`,
  },
  {
    filename: "legal.html",
    title: "Legal & Refund Policy | KINETIC Motors",
    description: "KINETIC Motors reservation agreement, privacy policy, and 30-day refundable deposit terms.",
    bodyHtml: `    <section class="hero">
      <span class="eyebrow">Legal</span>
      <h1>Reservation Terms &amp; Privacy.</h1>
      <p>All KINETIC reservations require a $1,000 deposit that is ${catalog.depositTerms.toLowerCase()} with no cancellation penalty.</p>
    </section>`,
  },
  {
    filename: "404.html",
    title: "404 — Page Not Found | KINETIC Motors",
    description: "The requested KINETIC Motors page could not be found.",
    bodyHtml: `    <section class="hero">
      <span class="eyebrow">404</span>
      <h1>Route Not Found.</h1>
      <p>The page you requested does not exist.</p>
      <a href="index.html" class="btn btn-primary">Return Home</a>
    </section>`,
  },
];

for (const page of PAGES) {
  fs.writeFileSync(path.join(rootDir, page.filename), renderPage(page), "utf8");
}
console.log(`Built ${PAGES.length} static pages cleanly.`);
