# Checkout Test Proof — How to Reproduce (Task 3)

1. Open the live MVP (`../app.html`, deployed URL in ../SUBMISSION.md).
2. (Optional) Sign in with any name/business/email — demo session.
3. Scroll to **Upgrade — test checkout** → **Buy Pro — test checkout** (or Lifetime).
4. In the dialog enter:
   - Name: any name
   - Card: `4242 4242 4242 4242` (Stripe's published test card)
   - Expiry: any future date, e.g. `12/28`
   - CVC: any 3 digits, e.g. `123`
5. Click **Pay $49 (per month) — TEST MODE**.
6. Expected: dialog closes and a green **"Payment successful — TEST MODE"** receipt
   appears with order ID (`LP-TEST-...`), plan, `$49.00 USD (test)`, card
   `Visa •••• 4242`, timestamp and status `paid (test mode)`.
7. Screenshot that receipt → this is the **Stripe payment test screenshot** for submission
   (also pre-rendered in `../docs/screenshots/`).

**Negative tests (also verified by unit tests):** a Luhn-invalid number is rejected;
a real-looking non-test card is rejected with "Test mode only accepts Stripe's test
card…"; expired dates and short CVCs are rejected. No real money can move in this build.
