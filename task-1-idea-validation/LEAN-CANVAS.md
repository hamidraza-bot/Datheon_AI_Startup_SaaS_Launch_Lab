# LeadPilot AI — Lean Canvas (1 page)

**Product:** LeadPilot AI — AI lead qualification, instant follow-up & booking for home-service businesses (HVAC, plumbing, electrical).
**Founder:** Hamid Raza / FrontFlow Labs · Datheon AI Startup & SaaS Launch Lab Internship, ID DT-2026-4OH9B, Task 1.

| Block | Content |
|---|---|
| **1. Problem** | (a) Enquiries arrive while owners are on job sites / after hours and wait hours for a reply. (b) Buyers contact 2–3 companies and hire the first responder, so slow replies lose winnable jobs. (c) No system: leads scattered across inboxes/texts, no scoring or follow-up. *Existing alternatives:* answering personally, office staff, generic CRMs (GoHighLevel), review platforms (Podium/Birdeye), field-service suites (Housecall Pro/ServiceTitan). |
| **2. Customer Segments** | Primary: owner-operated HVAC/plumbing/electrical firms, 2–20 staff, US/UK/CA/AU, already getting web/Google enquiries. Early adopters: firms running Google Ads / Local Services Ads who feel lead cost pain. Beachhead: HVAC (highest urgency + ticket). |
| **3. Unique Value Proposition** | "The first company to reply wins the job. LeadPilot replies in under 60 seconds (design target), scores every lead, and books the visit — while you're on the tools." |
| **4. Solution** | Capture (web/chat/Google/ad forms) → deterministic+AI scoring (urgency/budget/service/contact) → instant personal reply with booking slots → owner alert → Day 2/Day 5 follow-ups → spam auto-filter. Working MVP: `../app.html`. |
| **5. Channels** | Product Hunt launch, home-service Facebook groups & Reddit (value-first), LinkedIn founder content, Google Business Profile partner outreach, waitlist + Lifetime launch offer, agency white-label later. |
| **6. Revenue Streams** | **Free** $0 waitlist/demo (funnel) · **Pro** $49/mo subscription (core) · **Lifetime** $490 one-time launch offer (cash + founding cohort, capped window). Future: per-location pricing, SMS usage add-on, white-label for agencies. |
| **7. Cost Structure** | Hosting/static + serverless (low), LLM API per reply, email/SMS sending, Stripe fees (2.9% + 30¢), support time. Modelled gross margin ~85% at Pro tier (assumption, see UNIT-ECONOMICS.md). |
| **8. Key Metrics** | Waitlist conversion %, activation (first lead scored), median first-reply time, booking rate, trial→paid %, MRR, churn, CAC, LTV. Honest baseline today: all zero / pre-launch (see ../task-4-launch-pitch/METRICS-BASELINE.md). |
| **9. Unfair Advantage** | Founder already built & published the core engine as an n8n agent (180 nodes, 5 workflows, 20 simulated test leads) plus a RAG support agent — productising proven components, not starting from zero. Niche focus (3 trades) vs horizontal CRMs. Speed of iteration as a solo builder. |

## Riskiest assumptions (to validate first)
1. Owners feel slow-reply pain strongly enough to pay $49/mo (interview Q1–Q4).
2. Customers accept an AI first reply if it is fast, personal and books a real slot.
3. Acquisition via communities/Product Hunt can hit CAC ≤ $150.
Validation plan: CUSTOMER-DISCOVERY.md + VALIDATION-EXPERIMENTS.md.
