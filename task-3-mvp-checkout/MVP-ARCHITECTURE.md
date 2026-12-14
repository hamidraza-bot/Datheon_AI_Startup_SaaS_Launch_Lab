# MVP Architecture & Stripe Test-Mode Integration (Task 3)

**Live MVP:** [`../app.html`](../app.html) — demo sign-in, lead inbox, scoring engine,
reply drafts, booking slots, test-mode checkout. 100% client-side in this submission
build so it deploys anywhere static (GitHub Pages) with zero secrets.

## Architecture (this build)
```mermaid
flowchart LR
    V[Visitor] --> L[index.html<br/>Waitlist + analytics]
    V --> A[app.html<br/>MVP]
    A --> S[assets/scoring.js<br/>deterministic scoring engine]
    A --> LS[(localStorage<br/>session, leads, bookings, receipt)]
    A --> C[Test-mode checkout<br/>4242 test card only]
    P[pitch.html<br/>10-slide deck] --> A
    T[tests/test_scoring.mjs] -.unit tests.-> S
```
**Scoring engine** (`assets/scoring.js`, pure functions, unit-tested): urgency 0–30 +
budget 0–25 + service match 0–20 + contact completeness 0–15 + message quality 0–10
= 100. Spam patterns hard-cap at 5 and force grade "Spam" (no reply draft). Grades:
Hot ≥75, Warm ≥55, Cool ≥35, Cold <35 — each maps to a next action. Reply drafts are
template-based in the MVP; production swaps in an LLM grounded on business data
(same approach as the founder's published RAG support agent).

## Stripe test-mode setup (production path, exact names)
1. Create a Stripe account → toggle **Test mode** → Developers → API keys.
2. Copy the **publishable** test key (`pk_test_...`) into `config.js`
   (template: `config.example.js`, variable `STRIPE_PUBLISHABLE_KEY`).
   The **secret** key (`sk_test_...`) never goes in frontend code or this repo —
   it lives only in a server/serverless env var named `STRIPE_SECRET_KEY`.
3. Products → create **LeadPilot Pro** ($49/mo recurring) and **LeadPilot Lifetime**
   ($490 one-time); copy Price IDs (`price_...`) into `STRIPE_PRICE_PRO` /
   `STRIPE_PRICE_LIFETIME` in `config.js`.
4. Server endpoint (serverless function) creates a Checkout Session with
   `mode: subscription|payment`, `success_url`, `cancel_url`; frontend redirects
   with `stripe.redirectToCheckout({ sessionId })`.
5. Webhook `checkout.session.completed` (signing secret env `STRIPE_WEBHOOK_SECRET`)
   provisions the account. Test the whole flow with card `4242 4242 4242 4242`,
   any future expiry/CVC — exactly what this build's built-in test checkout mirrors.

## Built-in test checkout (this submission)
Because a static GitHub Pages site cannot hold a secret key, the MVP ships a faithful
**test-mode checkout**: Luhn validation, expiry/CVC checks, and only Stripe's published
test card `4242 4242 4242 4242` succeeds — any other card is rejected with guidance, so
it can never be mistaken for real payment. Success renders a labelled TEST MODE receipt
(order ID, plan, amount, last4, timestamp). Reproduction steps: CHECKOUT-TEST-PROOF.md.

## Security notes
- No secrets in repo; `config.example.js` contains placeholders only.
- All user input is HTML-escaped before rendering (`esc()` in app.js).
- Demo data stays in the visitor's localStorage; nothing is transmitted.
- Production: server-side session creation, webhook signature verification,
  HTTPS only, PCI handled entirely by Stripe Checkout (no card data touches our code).
