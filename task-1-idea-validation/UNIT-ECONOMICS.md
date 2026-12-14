# Unit Economics & Market Sizing (modelled — assumptions stated)

> Pre-launch model. Every input is an assumption to be replaced by measured data.
> Calculator: `unit_economics.py` (run it, change the flags, see the sensitivity).

## Pricing (consistent across the whole submission)
Free $0 (waitlist/demo) · **Pro $49/mo** · **Lifetime $490 one-time** (launch offer).

## Market sizing (estimates)
| Layer | Assumption | Math | Result |
|---|---|---|---|
| TAM | ~500,000 US firms in HVAC/plumbing/electrical & adjacent trades (order-of-magnitude from US Census/BLS business counts for these NAICS codes) | 500,000 × $49 × 12 | **≈ $294M/yr** |
| SAM | ~60,000 firms: 2–20 staff, English-speaking markets, already receiving web enquiries | 60,000 × $49 × 12 | **≈ $35M/yr** |
| SOM | Year 1–2 goal: 2,000 paying Pro customers | 2,000 × $49 × 12 | **≈ $1.18M ARR target** (goal, not traction) |

*Conservative core-trade definition, $49 anchor, same figures as the pitch deck.*

## Unit economics (Pro, per customer)
| Metric | Assumption | Value |
|---|---|---|
| ARPA | Pro plan | $49/mo |
| Gross margin | Hosting + LLM + messaging ≈ 15% of revenue | ~85% → $41.65/mo gross profit |
| Lifetime | 24 months assumed (validate churn early) | LTV (revenue) $1,176 · LTV (gross profit) ≈ $1,000 |
| CAC ceiling | Community/PH/partner acquisition target | ≤ $150 (unmeasured) |
| LTV : CAC | $1,000 / $150 | ≈ 6.7 : 1 at ceiling (healthy if CAC holds) |
| Payback | $150 / $41.65 | ≈ 3.6 months |
| Lifetime plan | $490 once ≈ 10 months of Pro | Funds launch; cap the window so it cannot cannibalise MRR long-term |
| Break-even | Fixed costs ≈ $300/mo (tools/hosting) at $41.65 gross profit/customer | ≈ 8 Pro customers cover fixed costs (excl. founder salary) |

## Sensitivity (from the calculator)
- If lifetime is only 12 months, gross-profit LTV halves to ≈ $500 — still >3× the CAC ceiling.
- If CAC lands at $300 (paid ads), payback stretches to ~7 months — still viable, but community channels must carry launch.
- Churn is the number to watch: at 8%/mo churn, expected lifetime ≈ 12.5 months.
