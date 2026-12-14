# Validation Experiments

| # | Experiment | Method | Success threshold | Kill/pivot signal |
|---|---|---|---|---|
| E1 | Landing smoke test | Drive 200+ targeted visitors (groups, LinkedIn, PH teaser) to `../index.html`; measure email conversion | ≥15% visitor→waitlist | <5% after headline A/B → reposition offer |
| E2 | Headline A/B | Variant A "first to reply wins" vs B "never miss an after-hours enquiry" (see OFFER-DESIGN.md) | Winner ≥20% relative lift | No difference → pain framing unclear, back to interviews |
| E3 | Pricing test | Show Free/Pro/Lifetime; track pricing_click analytics + ask in interviews | ≥30% of signups click Pro/Lifetime | Clicks ~0 → price or value story wrong |
| E4 | Concierge MVP | Manually run LeadPilot for 5 firms for 2 weeks (founder operates the n8n agent behind the scenes) | ≥3 firms ask to continue/pay | Firms don't notice value → product gap |
| E5 | Reply-speed proof | Instrument median first-reply time in concierge pilot | Median <60s measured (turns design target into data) | Slower → fix pipeline before claiming |
| E6 | Commitment test | End of each interview: pilot/waitlist/intro ask | ≥2 of 5 commit something real | Compliments only → weak pain |

**Instrumentation already in this repo:** landing analytics log (page_view, signup,
pricing_click) in `../assets/landing.js`; CSV export of signups; scoring engine tests.
Production: swap local log for GA4/Plausible/PostHog (TODO-PROD markers in code).
