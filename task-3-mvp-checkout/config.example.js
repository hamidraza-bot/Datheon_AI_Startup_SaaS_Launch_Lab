/**
 * LeadPilot AI — frontend config template (Task 3).
 * Copy to config.js and fill with Stripe TEST-mode values.
 * NEVER put a secret key (sk_...) in frontend code or commit it.
 */
export const CONFIG = {
  // Stripe publishable TEST key: Dashboard -> Developers -> API keys (Test mode)
  STRIPE_PUBLISHABLE_KEY: "pk_test_REPLACE_ME",
  // Price IDs from Stripe Dashboard -> Products (test mode)
  STRIPE_PRICE_PRO: "price_REPLACE_ME_PRO_49_MONTHLY",
  STRIPE_PRICE_LIFETIME: "price_REPLACE_ME_LIFETIME_490_ONETIME",
  // Server endpoint that creates the Checkout Session (holds STRIPE_SECRET_KEY)
  CHECKOUT_SESSION_ENDPOINT: "/api/create-checkout-session",
};
