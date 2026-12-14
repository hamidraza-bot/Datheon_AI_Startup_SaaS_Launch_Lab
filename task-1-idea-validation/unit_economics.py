#!/usr/bin/env python3
"""LeadPilot AI — unit-economics calculator (Task 1).

Defaults come from the submission pricing: Pro $49/mo, Lifetime $490.
All inputs are labelled assumptions (pre-launch model), not measured data.

Usage:
    python3 unit_economics.py
    python3 unit_economics.py --price 49 --lifetime-months 18 --cac 120
    python3 unit_economics.py --churn 0.05          # lifetime = 1/churn
"""
import argparse


def compute(price=49.0, gross_margin=0.85, lifetime_months=24.0,
            cac=150.0, fixed_costs=300.0, lifetime_price=490.0):
    """Return the unit-economics dict for one Pro customer."""
    monthly_gross = price * gross_margin
    ltv_revenue = price * lifetime_months
    ltv_gross = monthly_gross * lifetime_months
    return {
        "price": price,
        "monthly_gross_profit": round(monthly_gross, 2),
        "lifetime_months": lifetime_months,
        "ltv_revenue": round(ltv_revenue, 2),
        "ltv_gross_profit": round(ltv_gross, 2),
        "cac": cac,
        "ltv_cac_ratio": round(ltv_gross / cac, 2) if cac else None,
        "payback_months": round(cac / monthly_gross, 2) if monthly_gross else None,
        "breakeven_customers": -(-fixed_costs // monthly_gross) if monthly_gross else None,
        "lifetime_plan_months_of_pro": round(lifetime_price / price, 1) if price else None,
    }


def market(tam_firms=500_000, sam_firms=60_000, som_customers=2_000, price=49.0):
    """TAM/SAM/SOM in annual revenue at the Pro price (estimates)."""
    return {
        "tam_annual": tam_firms * price * 12,
        "sam_annual": sam_firms * price * 12,
        "som_annual": som_customers * price * 12,
    }


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--price", type=float, default=49.0, help="Pro price $/mo")
    ap.add_argument("--gross-margin", type=float, default=0.85)
    ap.add_argument("--lifetime-months", type=float, default=24.0)
    ap.add_argument("--churn", type=float, default=None,
                    help="monthly churn e.g. 0.05 -> lifetime = 1/churn months")
    ap.add_argument("--cac", type=float, default=150.0, help="CAC ceiling $")
    ap.add_argument("--fixed-costs", type=float, default=300.0, help="$/mo")
    args = ap.parse_args()

    lifetime = 1.0 / args.churn if args.churn else args.lifetime_months
    r = compute(price=args.price, gross_margin=args.gross_margin,
                lifetime_months=lifetime, cac=args.cac,
                fixed_costs=args.fixed_costs)
    m = market(price=args.price)

    print("LeadPilot AI — unit economics (modelled, assumptions labelled)")
    print(f"  Pro price                 ${r['price']:.2f}/mo")
    print(f"  Gross profit / customer   ${r['monthly_gross_profit']:.2f}/mo")
    print(f"  Assumed lifetime          {r['lifetime_months']:.1f} months")
    print(f"  LTV (revenue)             ${r['ltv_revenue']:,.2f}")
    print(f"  LTV (gross profit)        ${r['ltv_gross_profit']:,.2f}")
    print(f"  CAC (ceiling, unmeasured) ${r['cac']:,.2f}")
    print(f"  LTV : CAC                 {r['ltv_cac_ratio']} : 1")
    print(f"  CAC payback               {r['payback_months']} months")
    print(f"  Break-even (fixed costs)  {int(r['breakeven_customers'])} Pro customers")
    print(f"  Lifetime $490 equals      {r['lifetime_plan_months_of_pro']} months of Pro")
    print("Market (estimates, $49 anchor):")
    print(f"  TAM  ${m['tam_annual']/1e6:,.0f}M/yr   SAM  ${m['sam_annual']/1e6:,.0f}M/yr"
          f"   SOM goal  ${m['som_annual']/1e6:,.2f}M/yr ARR")


if __name__ == "__main__":
    main()
