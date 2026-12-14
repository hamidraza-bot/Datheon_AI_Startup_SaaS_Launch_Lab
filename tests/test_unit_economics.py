"""LeadPilot AI — unit-economics tests. Run: python3 -m unittest tests.test_unit_economics
(or: python3 tests/test_unit_economics.py)"""
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent
                       / "task-1-idea-validation"))
from unit_economics import compute, market  # noqa: E402


class TestUnitEconomics(unittest.TestCase):
    def test_defaults_from_submission_pricing(self):
        r = compute()
        self.assertEqual(r["price"], 49.0)
        self.assertEqual(r["ltv_revenue"], 49 * 24)          # $1,176
        self.assertAlmostEqual(r["monthly_gross_profit"], 41.65)
        self.assertEqual(r["lifetime_plan_months_of_pro"], 10.0)  # $490 / $49

    def test_payback_and_ratio_at_cac_ceiling(self):
        r = compute(cac=150)
        self.assertAlmostEqual(r["payback_months"], 3.6, places=1)
        self.assertGreater(r["ltv_cac_ratio"], 3)  # healthy threshold

    def test_breakeven_customers(self):
        # $300 fixed / $41.65 gross = 7.2 -> 8 customers
        self.assertEqual(compute()["breakeven_customers"], 8)

    def test_shorter_lifetime_halves_ltv(self):
        self.assertAlmostEqual(compute(lifetime_months=12)["ltv_gross_profit"],
                               compute(lifetime_months=24)["ltv_gross_profit"] / 2)

    def test_market_sizing_math(self):
        m = market()
        self.assertEqual(m["tam_annual"], 500_000 * 49 * 12)   # $294M
        self.assertEqual(m["sam_annual"], 60_000 * 49 * 12)    # $35.28M
        self.assertEqual(m["som_annual"], 2_000 * 49 * 12)     # $1.176M ARR goal
        self.assertGreater(m["tam_annual"], m["sam_annual"])
        self.assertGreater(m["sam_annual"], m["som_annual"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
