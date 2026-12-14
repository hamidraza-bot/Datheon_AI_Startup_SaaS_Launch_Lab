/**
 * LeadPilot AI — deterministic lead-scoring engine.
 * Pure functions, no DOM, no network: importable in the browser (app.html)
 * and unit-tested with `node --test tests/test_scoring.mjs`.
 *
 * Score = urgency (0-30) + budget fit (0-25) + service match (0-20)
 *       + contact completeness (0-15) + message quality (0-10), max 100.
 * Spam signals hard-cap the score and force grade "Spam".
 */

export const SERVICES = ["hvac", "plumbing", "electrical", "other"];

const URGENCY_KEYWORDS = [
  ["emergency", 30], ["burst", 30], ["flooding", 30], ["no heat", 28],
  ["no cooling", 28], ["leak", 24], ["broken", 22], ["not working", 22],
  ["today", 20], ["asap", 20], ["urgent", 20], ["tomorrow", 14],
  ["this week", 10], ["quote", 6], ["estimate", 6],
];

const SPAM_PATTERNS = [
  /https?:\/\//i, /www\./i, /\b(crypto|bitcoin|forex|casino|viagra|lottery|prize winner)\b/i,
  /\b(buy followers|seo service|backlinks|guest post)\b/i, /(.)\1{9,}/,
];

export function isSpam(lead) {
  const text = `${lead.name ?? ""} ${lead.message ?? ""} ${lead.email ?? ""}`;
  if (SPAM_PATTERNS.some((re) => re.test(text))) return true;
  // Disposable-looking / gibberish email local-part with digits only.
  if (/^\d{6,}@/.test(lead.email ?? "")) return true;
  return false;
}

function urgencyScore(lead) {
  const msg = (lead.message ?? "").toLowerCase();
  let best = 4; // baseline: someone bothered to enquire
  for (const [kw, pts] of URGENCY_KEYWORDS) if (msg.includes(kw)) best = Math.max(best, pts);
  if (lead.urgency === "emergency") best = Math.max(best, 30);
  if (lead.urgency === "today") best = Math.max(best, 22);
  if (lead.urgency === "this_week") best = Math.max(best, 12);
  if (lead.urgency === "flexible") best = Math.max(best, 5);
  return best;
}

function budgetScore(lead) {
  const b = Number(lead.budget);
  if (!Number.isFinite(b) || b <= 0) return 6; // unknown budget: neutral-low
  if (b >= 500) return 25;
  if (b >= 250) return 21;
  if (b >= 100) return 16;
  if (b >= 50) return 10;
  return 4;
}

function serviceScore(lead) {
  if (["hvac", "plumbing", "electrical"].includes(lead.service)) return 20;
  if (lead.service === "other") return 8;
  return 4;
}

function contactScore(lead) {
  let s = 0;
  if ((lead.name ?? "").trim().length >= 2) s += 4;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email ?? "")) s += 6;
  if ((lead.phone ?? "").replace(/\D/g, "").length >= 7) s += 5;
  return s;
}

function messageScore(lead) {
  const words = (lead.message ?? "").trim().split(/\s+/).filter(Boolean).length;
  if (words >= 20) return 10;
  if (words >= 10) return 8;
  if (words >= 5) return 6;
  if (words >= 2) return 3;
  return 0;
}

export function gradeFor(score, spam) {
  if (spam) return "Spam";
  if (score >= 75) return "Hot";
  if (score >= 55) return "Warm";
  if (score >= 35) return "Cool";
  return "Cold";
}

export function nextAction(grade) {
  return {
    Hot: "Call now + send booking link (target: reply in under 60 seconds)",
    Warm: "Send instant reply with 3 booking slots today",
    Cool: "Send instant reply, ask 1 qualifying question, nurture follow-up Day 2",
    Cold: "Send polite instant reply + add to nurture sequence",
    Spam: "Auto-archive, do not reply, log for filter tuning",
  }[grade];
}

/** Score one lead. Returns {score, grade, breakdown, action, spam}. */
export function scoreLead(lead = {}) {
  const spam = isSpam(lead);
  const breakdown = {
    urgency: urgencyScore(lead),
    budget: budgetScore(lead),
    service: serviceScore(lead),
    contact: contactScore(lead),
    message: messageScore(lead),
  };
  let score = Object.values(breakdown).reduce((a, b) => a + b, 0);
  if (spam) score = Math.min(score, 5);
  const grade = gradeFor(score, spam);
  return { score, grade, breakdown, spam, action: nextAction(grade) };
}

const SERVICE_LABEL = { hvac: "HVAC", plumbing: "plumbing", electrical: "electrical", other: "home service" };

/** Instant reply draft (template-based in the MVP; LLM in production). */
export function draftReply(lead = {}, business = "our team") {
  const first = (lead.name ?? "there").trim().split(/\s+/)[0] || "there";
  const svc = SERVICE_LABEL[lead.service] ?? "home service";
  if (isSpam(lead)) return "";
  return `Hi ${first}, thanks for reaching out to ${business}! ` +
    `We got your ${svc} request and a technician can help. ` +
    `Would today or tomorrow work better for a visit? ` +
    `Reply here and we'll lock in a slot — no obligation for the estimate.`;
}

/** Next N booking slots from a given date (skips Sundays, business hours). */
export function bookingSlots(from = new Date(), count = 6) {
  const slots = [];
  const d = new Date(from);
  d.setMinutes(0, 0, 0);
  while (slots.length < count) {
    d.setHours(d.getHours() + 1);
    if (d.getDay() === 0) continue;              // closed Sunday
    if (d.getHours() < 8 || d.getHours() > 17) continue;
    slots.push(new Date(d));
  }
  return slots;
}

/* ---------------- Test-mode checkout validation ---------------- */

/** Luhn checksum (same algorithm real card networks use). */
export function luhnValid(number) {
  const digits = String(number).replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0, alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = Number(digits[i]);
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n; alt = !alt;
  }
  return sum % 10 === 0;
}

export const STRIPE_TEST_CARD = "4242424242424242";

/**
 * Validate a TEST-MODE checkout form. Only Stripe's published test card
 * succeeds; any other Luhn-valid card is rejected with guidance, so nobody
 * can mistake this demo for a real payment. No data leaves the browser.
 */
export function validateTestCheckout({ card, expiry, cvc, name } = {}, now = new Date()) {
  const errors = {};
  const digits = String(card ?? "").replace(/\D/g, "");
  if (!luhnValid(digits)) errors.card = "Card number failed the Luhn check.";
  else if (digits !== STRIPE_TEST_CARD)
    errors.card = "Test mode only accepts Stripe's test card 4242 4242 4242 4242.";
  const m = /^(\d{2})\/(\d{2})$/.exec(String(expiry ?? "").trim());
  if (!m) errors.expiry = "Use MM/YY format.";
  else {
    const exp = new Date(2000 + Number(m[2]), Number(m[1]), 0, 23, 59);
    if (Number(m[1]) < 1 || Number(m[1]) > 12 || exp < now) errors.expiry = "Card is expired or month is invalid.";
  }
  if (!/^\d{3,4}$/.test(String(cvc ?? "").trim())) errors.cvc = "CVC must be 3–4 digits.";
  if ((name ?? "").trim().length < 2) errors.name = "Name on card is required.";
  return { ok: Object.keys(errors).length === 0, errors };
}

export const PLANS = {
  free:     { id: "free",     name: "Free",     price: 0,   period: "waitlist + demo" },
  pro:      { id: "pro",      name: "Pro",      price: 49,  period: "per month" },
  lifetime: { id: "lifetime", name: "Lifetime", price: 490, period: "one-time launch offer" },
};
