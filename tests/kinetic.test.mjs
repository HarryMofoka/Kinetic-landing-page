import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const PAGES = [
  "index.html", "models.html", "design.html", "technology.html",
  "reserve.html", "reserve-step-2.html", "contact.html",
  "careers.html", "press.html", "legal.html", "404.html",
];

test("all 11 pages have unique titles, meta description, zero Tailwind CDN, zero unsafe-eval, and zero dead # links", () => {
  const titles = new Set();
  for (const page of PAGES) {
    const html = fs.readFileSync(path.join(rootDir, page), "utf8");
    const m = html.match(/<title>([^<]+)<\/title>/);
    assert.ok(m, `${page} missing <title>`);
    titles.add(m[1]);
    assert.ok(html.includes('meta name="description"'), `${page} missing meta description`);
    assert.equal(html.includes("cdn.tailwindcss.com"), false, `${page} still uses runtime Tailwind CDN`);
    assert.equal(html.includes("unsafe-eval"), false, `${page} still allows unsafe-eval`);
    assert.equal(html.includes('href="#"'), false, `${page} still has dead href="#"`);
    assert.ok(html.includes('id="mobile-menu-btn"'), `${page} missing mobile nav toggle`);
  }
  assert.equal(titles.size, PAGES.length, "All pages must have unique <title> elements");
});

test("reserve.html and reserve-step-2.html align on $1,000 refundable deposit with no raw CVV inputs", () => {
  const r1 = fs.readFileSync(path.join(rootDir, "reserve.html"), "utf8");
  const r2 = fs.readFileSync(path.join(rootDir, "reserve-step-2.html"), "utf8");
  assert.ok(r1.includes("$1,000") && r2.includes("$1,000"));
  assert.equal(r1.toLowerCase().includes("card number"), false);
  assert.equal(r1.toLowerCase().includes("cvv"), false);
});

test("js/main.js guards Lenis, respects prefers-reduced-motion, and legacy generator scripts are retired", () => {
  const js = fs.readFileSync(path.join(rootDir, "js/main.js"), "utf8");
  assert.ok(js.includes("typeof window.Lenis"));
  assert.ok(js.includes("prefers-reduced-motion"));
  assert.equal(fs.existsSync(path.join(rootDir, "generate_pages.js")), false);
  assert.equal(fs.existsSync(path.join(rootDir, "update.js")), false);
});
