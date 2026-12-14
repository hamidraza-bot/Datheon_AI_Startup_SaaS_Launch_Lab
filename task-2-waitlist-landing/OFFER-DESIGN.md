# Offer Design — Waitlist Landing Page (Task 2)

**Live page:** [`../index.html`](../index.html) (deployed URL in ../SUBMISSION.md).
Features: hero + email capture with validation, duplicate detection, localStorage
persistence, CSV export of signups, analytics event log (page_view / signup /
pricing_click / export), pricing tiers, FAQ, founder-proof section, responsive +
accessible (labels, aria-live status, focus rings).

## The offer stack
| Tier | Price | Promise | Why it exists |
|---|---|---|---|
| **Free** | $0 | Waitlist priority + full interactive MVP demo + lead-response playbook | Zero-friction funnel entry; demo sells the product better than copy |
| **Pro** | $49/mo | Unlimited capture, AI scoring, instant replies, booking, Day 2/5 follow-ups | Core revenue; priced below every suite (see competitor analysis); one recovered job pays for a year |
| **Lifetime** | $490 one-time | Everything in Pro forever, founding badge, roadmap vote | Launch cash + committed founding cohort; capped window creates honest urgency (it really closes) |

**Value framing:** a single recovered HVAC/plumbing job is typically worth $150–$2,000+
(assumption range). Pro at $49 needs to save **one job a year** to pay for itself many
times over — the copy says exactly that, without guaranteeing results.

## Copy deck (as shipped on the page)
- **Headline:** "The first company to reply wins the job. Be first. Every time."
- **Subhead:** capture → score → reply under 60 seconds (design target) → book, while on the tools.
- **CTA:** "Join the waitlist →" / "Try the live MVP demo"
- **Proof:** founder's published 180-node n8n lead agent (20 simulated test leads) + RAG support agent + public GitHub. Under-60s labelled a design target everywhere.
- **Objection handling (FAQ):** live yet? which trades? what does under-60s mean? how does Lifetime work? email privacy?

## A/B headline variants (ready to test, Experiment E2)
- **A (control):** "The first company to reply wins the job. Be first. Every time."
- **B:** "Never miss an after-hours enquiry again."
- **C:** "Your competitors reply in hours. You reply in under a minute."
Measure: visitor→signup conversion per variant; ship winner at ≥20% relative lift.

## Analytics plan
Events already instrumented in `../assets/landing.js`: `page_view`, `signup`,
`signup_duplicate`, `pricing_click` (with plan), `waitlist_csv_export`.
Production swap: send the same events to GA4/Plausible/PostHog and POST signups to an
email provider (TODO-PROD markers in code). Funnel: visit → pricing view → signup →
demo open → checkout start → paid. Targets in ../task-4-launch-pitch/METRICS-BASELINE.md.
