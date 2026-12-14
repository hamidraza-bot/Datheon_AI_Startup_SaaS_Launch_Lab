# 🚀 LeadPilot AI — Never lose a home-service lead again

![Datheon](https://img.shields.io/badge/Datheon-AI%20Startup%20%26%20SaaS%20Launch%20Lab-2bff88)
![Tasks](https://img.shields.io/badge/Tasks-4%20of%204%20complete-38b6ff)
![Stack](https://img.shields.io/badge/Stack-HTML%20%C2%B7%20CSS%20%C2%B7%20Vanilla%20JS%20%C2%B7%20Python-informational)
![Checkout](https://img.shields.io/badge/Checkout-Stripe%20TEST%20mode-ffc24b)
![License](https://img.shields.io/badge/License-MIT-green)

> **The first company to reply wins the job. LeadPilot makes sure it's you.**
> AI lead qualification, instant follow-up and booking for **HVAC, plumbing and
> electrical** businesses: capture every enquiry, score it instantly, reply in under
> 60 seconds *(design target)*, and book the visit — while the owner is on the tools.

**Built by [Hamid Raza](https://www.linkedin.com/in/hamid-raza-b4338938a)** (FrontFlow Labs)
for the **Datheon AI Startup & SaaS Launch Lab Internship** · Application ID **DT-2026-4OH9B**.
All 4 track tasks completed (2–3 required). Pricing everywhere: **Free $0 · Pro $49/mo · Lifetime $490**.

📦 **Repository:** `hamidraza-bot/Datheon_AI_Startup_SaaS_Launch_Lab` (Datheon dashboard name `Datheon_AI_Startup_&_SaaS_Launch_Lab` — `&` is not valid in GitHub repo names, so `SaaS` form is used)

🌐 **Live site:** https://hamidraza-bot.github.io/Datheon_AI_Startup_SaaS_Launch_Lab · 🧪 **MVP demo:** https://hamidraza-bot.github.io/Datheon_AI_Startup_SaaS_Launch_Lab/app.html · 📊 **Pitch deck:** https://hamidraza-bot.github.io/Datheon_AI_Startup_SaaS_Launch_Lab/pitch.html

---

## 🗺️ Task map

| Task | Deliverable | Files | Live page |
|---|---|---|---|
| **1 · Idea Validation, Interviews & Lean Canvas** *(beginner)* | Lean Canvas, discovery kit + desk-research synthesis, competitor analysis, unit economics | [`task-1-idea-validation/`](task-1-idea-validation/) — `LEAN-CANVAS.md`, `CUSTOMER-DISCOVERY.md`, `COMPETITOR-ANALYSIS.md`, `UNIT-ECONOMICS.md` + `unit_economics.py`, `VALIDATION-EXPERIMENTS.md` | — |
| **2 · Waitlist Landing Page & Offer Design** *(beginner)* | High-converting landing page, email capture + CSV export, analytics event log, tiered offer stack | [`index.html`](index.html), [`assets/landing.js`](assets/landing.js), [`task-2-waitlist-landing/OFFER-DESIGN.md`](task-2-waitlist-landing/OFFER-DESIGN.md) | https://hamidraza-bot.github.io/Datheon_AI_Startup_SaaS_Launch_Lab |
| **3 · Functional MVP & Payment Checkout** *(intermediate)* | Demo sign-in, lead scoring engine, reply drafts, booking, Stripe **test-mode** checkout + receipt | [`app.html`](app.html), [`assets/app.js`](assets/app.js), [`assets/scoring.js`](assets/scoring.js), [`task-3-mvp-checkout/`](task-3-mvp-checkout/) | https://hamidraza-bot.github.io/Datheon_AI_Startup_SaaS_Launch_Lab/app.html |
| **4 · Product Hunt Launch & Pitch Deck** *(advanced)* | 10-slide deck, PH packet, launch copy, 30-day GTM calendar, honest metrics baseline | [`pitch.html`](pitch.html), [`task-4-launch-pitch/`](task-4-launch-pitch/) | https://hamidraza-bot.github.io/Datheon_AI_Startup_SaaS_Launch_Lab/pitch.html |

📋 Full submission checklist: [`SUBMISSION.md`](SUBMISSION.md) · 📸 Screenshots: [`docs/screenshots/`](docs/screenshots/)

## ✨ Highlights

- **Real scoring engine** — urgency/budget/service/contact/message → 0–100 with Hot/Warm/Cool/Cold/Spam grades, spam hard-cap, next-action + instant reply draft per lead. Pure functions, unit-tested.
- **Working test checkout** — Luhn + expiry/CVC validation; only Stripe's test card `4242 4242 4242 4242` succeeds; labelled TEST MODE receipt (the submission screenshot).
- **Analytics instrumentation** — `page_view`, `signup`, `pricing_click` events logged + viewable on the landing page; waitlist CSV export.
- **Zero-build static site** — deploys to GitHub Pages as-is; no secrets in the repo; production Stripe path documented with exact config names.
- **Honest by design** — no fabricated interviews/traction/revenue; estimates and design targets labelled everywhere (see below).

## 🏗️ Architecture

```
index.html ── assets/landing.js ── localStorage (signups, analytics events)
app.html   ── assets/app.js ────── assets/scoring.js (pure, tested)
                                  └ localStorage (session, leads, bookings, receipt)
pitch.html ── 10 slides, keyboard navigation, print-friendly
assets/style.css ── shared premium dark theme (neon green/blue)
tests/ ── test_scoring.mjs (node --test) · test_unit_economics.py (unittest)
```

Production path (documented in [`task-3-mvp-checkout/MVP-ARCHITECTURE.md`](task-3-mvp-checkout/MVP-ARCHITECTURE.md)):
serverless Checkout Session creation with `STRIPE_SECRET_KEY` server-side only,
publishable key + Price IDs in `config.js` (template: `config.example.js`),
webhook provisioning, LLM replies grounded on business data.

## ▶️ Run locally

```bash
git clone <this-repo> && cd Datheon_AI_Startup_SaaS_Internship
python3 -m http.server 8000
# open http://localhost:8000  (landing) · /app.html (MVP) · /pitch.html (deck)
```

Try the checkout: **Buy Pro → card `4242 4242 4242 4242`, expiry `12/28`, CVC `123`** → TEST MODE receipt.

## 🧪 Tests

```bash
node --test tests/test_scoring.mjs        # scoring, spam, booking, checkout validation
python3 tests/test_unit_economics.py      # LTV/CAC/payback/break-even/TAM-SAM-SOM
python3 task-1-idea-validation/unit_economics.py --cac 120 --churn 0.05
```

## 🔍 Honest limits

- **Pre-launch:** zero customers, signups, revenue or traction are claimed — baselines and targets live in [`task-4-launch-pitch/METRICS-BASELINE.md`](task-4-launch-pitch/METRICS-BASELINE.md).
- **Interviews:** the full discovery kit + desk-research synthesis is ready; the synthesis table is explicitly *to be filled from live interviews* — none are fabricated.
- **Checkout:** Stripe **test mode** only; no real payment can occur in this build.
- **Under-60-second reply:** a **design target** inherited from the founder's published 180-node n8n lead agent (5 workflows, 20 simulated test leads), not a measured guarantee.
- **Market/unit economics:** labelled estimates with stated assumptions and a runnable calculator.
- **Demo data:** sample leads in the MVP are labelled as such; signups/session stay in the visitor's browser.

## 👤 Author

**Hamid Raza** — AI Automation Engineer, FrontFlow Labs · Datheon Intern ID DT-2026-4OH9B
[Portfolio](https://ai-portfolio-2026-two.vercel.app) ·
[GitHub](https://github.com/hamidraza-bot) ·
[LinkedIn](https://www.linkedin.com/in/hamid-raza-b4338938a) ·
[Fiverr](https://www.fiverr.com/hamidraza462)

## 📄 License

[MIT](LICENSE) © 2026 Hamid Raza
