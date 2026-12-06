/**
 * KINETIC Motors Interactive Controller:
 * - Guards optional Lenis/GSAP animations & respects prefers-reduced-motion
 * - Single-frame RAF loop (never double-ticks Lenis)
 * - Accessible mobile navigation drawer (aria-expanded + Escape close)
 * - Unified 2-step vehicle reservation configurator (sessionStorage + localStorage)
 * - Tokenized payment simulation (no raw card/CVV inputs in DOM)
 * - Case-insensitive Contact form validation with inline status feedback
 */

const DRAFT_KEY = "kinetic.reservation.draft.v1";
const ORDERS_KEY = "kinetic.reservations.v1";
const INQUIRIES_KEY = "kinetic.inquiries.v1";

function formatUsd(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function readJson(storage, key, fallback) {
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Optional smooth scrolling (guarded, single RAF loop, honors reduced-motion)
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion && typeof window.Lenis === "function") {
    const lenis = new window.Lenis();
    const raf = (time) => {
      lenis.raf(time);
      window.requestAnimationFrame(raf);
    };
    window.requestAnimationFrame(raf);
  }

  // 2. Accessible Mobile Navigation
  const mobileToggle = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("primary-nav");
  if (mobileToggle && navLinks) {
    const setOpen = (open) => {
      navLinks.classList.toggle("open", open);
      mobileToggle.setAttribute("aria-expanded", String(open));
    };
    mobileToggle.addEventListener("click", () => setOpen(!navLinks.classList.contains("open")));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  // 3. Reservation Step 1 (reserve.html)
  const step1Form = document.getElementById("reserve-step-1-form");
  if (step1Form) {
    const modelSelect = document.getElementById("res-model");
    const params = new URLSearchParams(window.location.search);
    const presetModel = params.get("model");
    if (presetModel && modelSelect) {
      modelSelect.value = presetModel;
    }

    step1Form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = document.getElementById("step1-status");
      const firstName = document.getElementById("res-first-name").value.trim();
      const lastName = document.getElementById("res-last-name").value.trim();
      const email = document.getElementById("res-email").value.trim();
      const terms = document.getElementById("res-terms").checked;

      if (!firstName || !lastName) {
        status.textContent = "Please enter your legal first and last name.";
        status.className = "status-box error";
        status.hidden = false;
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(email)) {
        status.textContent = "Please enter a valid email address.";
        status.className = "status-box error";
        status.hidden = false;
        return;
      }
      if (!terms) {
        status.textContent = "Please accept the refundable $1,000 reservation agreement terms.";
        status.className = "status-box error";
        status.hidden = false;
        return;
      }

      const draft = {
        modelId: modelSelect ? modelSelect.value : "x1",
        firstName,
        lastName,
        email,
        paymentMethod: step1Form.dataset.paymentMethod || "card",
      };
      try {
        window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      } catch {
        // Ignore session storage errors
      }
      window.location.href = `reserve-step-2.html?model=${encodeURIComponent(draft.modelId)}`;
    });

    // Payment method tabs on Step 1
    document.querySelectorAll(".payment-tab[data-method]").forEach((btn) => {
      btn.addEventListener("click", () => {
        step1Form.dataset.paymentMethod = btn.dataset.method;
        document.querySelectorAll(".payment-tab").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
      });
    });
  }

  // 4. Reservation Step 2 (reserve-step-2.html — dynamic config + tokenized confirmation)
  const step2Form = document.getElementById("reserve-step-2-form");
  if (step2Form) {
    const draft = readJson(window.sessionStorage, DRAFT_KEY, {});
    const params = new URLSearchParams(window.location.search);
    const modelId = params.get("model") || draft.modelId || "x1";

    const swatchRow = document.getElementById("finish-swatches");
    const summaryModel = document.getElementById("summary-model");
    const summaryFinish = document.getElementById("summary-finish");
    const summaryPrice = document.getElementById("summary-price");
    const summaryBuyer = document.getElementById("summary-buyer");
    const step2Status = document.getElementById("step2-status");

    let selectedModel = null;
    let selectedFinish = null;

    if (summaryBuyer && draft.firstName) {
      summaryBuyer.textContent = `${draft.firstName} ${draft.lastName} (${draft.email})`;
    }

    function updateConfigSummary() {
      if (!selectedModel || !selectedFinish) return;
      if (summaryModel) summaryModel.textContent = selectedModel.name;
      if (summaryFinish) summaryFinish.textContent = selectedFinish.name;
      if (summaryPrice) summaryPrice.textContent = formatUsd(selectedModel.basePrice + selectedFinish.priceDelta);
    }

    fetch("data/models.json")
      .then((res) => res.json())
      .then((catalog) => {
        selectedModel = catalog.models.find((m) => m.id === modelId) || catalog.models[0];
        selectedFinish = selectedModel.finishes[0];
        updateConfigSummary();

        if (swatchRow) {
          swatchRow.replaceChildren();
          selectedModel.finishes.forEach((fin, idx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `swatch-btn${idx === 0 ? " active" : ""}`;
            btn.setAttribute("aria-label", `Select ${fin.name} exterior finish`);
            btn.setAttribute("aria-pressed", String(idx === 0));

            const dot = document.createElement("span");
            dot.className = "swatch-dot";
            dot.style.backgroundColor = fin.hex;
            const lbl = document.createElement("span");
            lbl.textContent = fin.priceDelta > 0 ? `${fin.name} (+${formatUsd(fin.priceDelta)})` : fin.name;

            btn.append(dot, lbl);
            btn.addEventListener("click", () => {
              selectedFinish = fin;
              swatchRow.querySelectorAll(".swatch-btn").forEach((b) => {
                b.classList.toggle("active", b === btn);
                b.setAttribute("aria-pressed", String(b === btn));
              });
              updateConfigSummary();
            });
            swatchRow.appendChild(btn);
          });
        }
      })
      .catch(() => {});

    step2Form.addEventListener("submit", (e) => {
      e.preventDefault();
      const refCode = `KNT-${Math.floor(1000 + Math.random() * 9000)}-${modelId.toUpperCase()}`;
      const record = {
        reference: refCode,
        model: selectedModel ? selectedModel.name : modelId,
        finish: selectedFinish ? selectedFinish.name : "Obsidian Pearl",
        estimatedPrice: selectedModel && selectedFinish ? selectedModel.basePrice + selectedFinish.priceDelta : 84000,
        deposit: 1000,
        buyer: draft.email || "guest@kinetic.example",
        createdAt: new Date().toISOString(),
      };
      const existing = readJson(window.localStorage, ORDERS_KEY, []);
      existing.unshift(record);
      try { window.localStorage.setItem(ORDERS_KEY, JSON.stringify(existing.slice(0, 20))); } catch { /* ignore */ }

      step2Status.textContent = `Reservation confirmed! Reference ${refCode} ($1,000 refundable deposit recorded).`;
      step2Status.className = "status-box success";
      step2Status.hidden = false;
    });
  }

  // 5. Contact Form (contact.html — case-insensitive email + inline feedback)
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = document.getElementById("contact-status");
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const message = document.getElementById("contact-message").value.trim();

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(email) || message.length < 5) {
        status.textContent = "Please provide your name, a valid email address, and a message.";
        status.className = "status-box error";
        status.hidden = false;
        return;
      }

      const list = readJson(window.localStorage, INQUIRIES_KEY, []);
      list.unshift({ name, email, message, createdAt: new Date().toISOString() });
      try { window.localStorage.setItem(INQUIRIES_KEY, JSON.stringify(list.slice(0, 20))); } catch { /* ignore */ }

      contactForm.reset();
      status.textContent = "Thank you — your message has been received by the KINETIC concierge team.";
      status.className = "status-box success";
      status.hidden = false;
    });
  }
});
