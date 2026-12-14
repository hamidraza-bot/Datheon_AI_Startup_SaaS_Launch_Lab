// LeadPilot AI — scoring engine + test-checkout unit tests.
// Run: node --test tests/test_scoring.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  scoreLead, draftReply, bookingSlots, isSpam,
  luhnValid, validateTestCheckout, PLANS,
} from "../assets/scoring.js";

const HOT = { name: "Sarah Mitchell", email: "sarah@example.com", phone: "+1 555 010 2233",
  service: "hvac", urgency: "emergency", budget: 450,
  message: "Our AC stopped cooling completely and the house is heating up fast, can someone come today please?" };

test("hot emergency lead scores Hot with call-now action", () => {
  const r = scoreLead(HOT);
  assert.equal(r.grade, "Hot");
  assert.ok(r.score >= 75, `score ${r.score}`);
  assert.match(r.action, /Call now/);
  assert.equal(r.spam, false);
});

test("breakdown sums to score and respects caps", () => {
  const r = scoreLead(HOT);
  assert.equal(Object.values(r.breakdown).reduce((a, b) => a + b, 0), r.score);
  assert.ok(r.breakdown.urgency <= 30 && r.breakdown.budget <= 25 &&
            r.breakdown.service <= 20 && r.breakdown.contact <= 15 && r.breakdown.message <= 10);
});

test("spam lead is capped, graded Spam, gets no reply draft", () => {
  const spam = { name: "xX_deals_Xx", email: "123456789@spam.example", service: "other",
    message: "Earn crypto fast visit www.example.invalid prize winner" };
  const r = scoreLead(spam);
  assert.equal(r.grade, "Spam");
  assert.ok(r.score <= 5);
  assert.equal(isSpam(spam), true);
  assert.equal(draftReply(spam), "");
});

test("incomplete lead scores low but is not spam", () => {
  const r = scoreLead({ name: "Jo", message: "hi" });
  assert.equal(r.spam, false);
  assert.ok(["Cold", "Cool"].includes(r.grade), r.grade);
  assert.ok(r.score < 35, `score ${r.score}`);
});

test("empty lead does not crash", () => {
  const r = scoreLead({});
  assert.equal(r.grade, "Cold");
  assert.ok(r.score >= 0);
});

test("budget and service move the score in the right direction", () => {
  const base = { name: "Sam Lee", email: "sam@example.com", phone: "5550102233",
                 urgency: "this_week", message: "Need help with a repair this week please" };
  const rich = scoreLead({ ...base, service: "plumbing", budget: 600 });
  const poor = scoreLead({ ...base, service: "other", budget: 20 });
  assert.ok(rich.score > poor.score);
});

test("reply draft is personal and names the service", () => {
  const reply = draftReply(HOT, "Rivera HVAC");
  assert.match(reply, /Sarah/);
  assert.match(reply, /HVAC/);
  assert.match(reply, /Rivera HVAC/);
});

test("booking slots: count, business hours, no Sundays, future", () => {
  const from = new Date("2026-12-14T09:00:00"); // Monday
  const slots = bookingSlots(from, 6);
  assert.equal(slots.length, 6);
  for (const s of slots) {
    assert.ok(s > from);
    assert.notEqual(s.getDay(), 0);
    assert.ok(s.getHours() >= 8 && s.getHours() <= 17, `hour ${s.getHours()}`);
  }
});

test("Luhn: Stripe test card valid, typo invalid", () => {
  assert.equal(luhnValid("4242 4242 4242 4242"), true);
  assert.equal(luhnValid("4242 4242 4242 4241"), false);
  assert.equal(luhnValid("123"), false);
});

test("test checkout accepts 4242 card with future expiry", () => {
  const r = validateTestCheckout(
    { name: "Alex Rivera", card: "4242 4242 4242 4242", expiry: "12/28", cvc: "123" },
    new Date("2026-12-14"));
  assert.equal(r.ok, true, JSON.stringify(r.errors));
});

test("test checkout rejects non-test cards, expired, bad cvc, no name", () => {
  const now = new Date("2026-12-14");
  assert.equal(validateTestCheckout({ name: "A B", card: "378282246310005", expiry: "12/28", cvc: "123" }, now).ok, false);
  assert.match(validateTestCheckout({ name: "A B", card: "378282246310005", expiry: "12/28", cvc: "123" }, now).errors.card, /test card/);
  assert.equal(validateTestCheckout({ name: "A B", card: "4242424242424242", expiry: "01/20", cvc: "123" }, now).ok, false);
  assert.equal(validateTestCheckout({ name: "A B", card: "4242424242424242", expiry: "12/28", cvc: "12" }, now).ok, false);
  assert.equal(validateTestCheckout({ name: "", card: "4242424242424242", expiry: "12/28", cvc: "123" }, now).ok, false);
});

test("pricing is consistent: Free 0 / Pro 49 / Lifetime 490", () => {
  assert.equal(PLANS.free.price, 0);
  assert.equal(PLANS.pro.price, 49);
  assert.equal(PLANS.lifetime.price, 490);
});
