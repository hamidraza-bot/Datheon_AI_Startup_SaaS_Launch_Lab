/**
 * LeadPilot AI — MVP app logic (Task 3).
 * Demo sign-in (local session), lead inbox, deterministic scoring via
 * assets/scoring.js, reply drafts, booking slots, Stripe TEST-MODE checkout.
 * TODO-PROD: replace localStorage with API + real Stripe Checkout session
 * (see task-3-mvp-checkout/MVP-ARCHITECTURE.md).
 */
import { scoreLead, draftReply, bookingSlots, validateTestCheckout, PLANS } from "./scoring.js";

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const load = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

/* Sample leads are DEMO data, labelled as such in the UI. */
const SAMPLE_LEADS = [
  { name: "Sarah Mitchell", email: "sarah.m@example.com", phone: "+1 555 010 2233", service: "hvac",
    urgency: "emergency", budget: 450, sample: true,
    message: "Our AC stopped cooling completely and the house is heating up fast. Can someone come today please?" },
  { name: "James Carter", email: "jcarter@example.com", phone: "+1 555 014 8890", service: "plumbing",
    urgency: "this_week", budget: 200, sample: true,
    message: "Kitchen sink drain is leaking under the cabinet. Looking for a quote this week." },
  { name: "Priya Nair", email: "priya@example.com", phone: "", service: "electrical",
    urgency: "flexible", budget: "", sample: true,
    message: "Thinking about adding recessed lighting. What would an estimate look like?" },
  { name: "xX_deals_Xx", email: "123456789@spam.example", phone: "", service: "other",
    urgency: "flexible", budget: "", sample: true,
    message: "Earn crypto fast!!! Visit www.example-spam.invalid for prize winner details" },
];

let session = load("leadpilot_session", null);
let leads = load("leadpilot_leads", null) ?? [...SAMPLE_LEADS];
let bookings = load("leadpilot_bookings", []);
let currentPlan = "pro";

/* ---------- sign-in ---------- */
function renderSession() {
  $("#session-line").innerHTML = session
    ? `✅ Signed in as <b>${esc(session.name)}</b> (${esc(session.business)}) — demo session.`
    : "Not signed in.";
  $("#signout").hidden = !session;
}
$("#signin-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#si-name").value.trim(), business = $("#si-biz").value.trim() || "Your Business";
  const email = $("#si-email").value.trim();
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    $("#si-msg").textContent = "Enter your name and a valid email to start the demo."; return;
  }
  session = { name, business, email, at: new Date().toISOString() };
  save("leadpilot_session", session); $("#si-msg").textContent = "";
  renderSession(); renderInbox();
});
$("#signout").addEventListener("click", () => {
  session = null; localStorage.removeItem("leadpilot_session"); renderSession(); renderInbox();
});

/* ---------- inbox / scoring / booking ---------- */
function renderStats() {
  const scored = leads.map((l) => scoreLead(l));
  const hot = scored.filter((s) => s.grade === "Hot").length;
  const spam = scored.filter((s) => s.spam).length;
  const avg = scored.length ? Math.round(scored.reduce((a, s) => a + s.score, 0) / scored.length) : 0;
  $("#stats").innerHTML = [
    [leads.length, "Leads in inbox"], [hot, "🔥 Hot leads"], [bookings.length, "Visits booked"],
    [spam, "Spam auto-filtered"], [avg, "Avg. lead score"],
  ].map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join("");
  $("#inbox-count").textContent = `${leads.length} leads`;
}

function renderInbox() {
  const biz = session?.business ?? "our team";
  $("#inbox").innerHTML = leads.map((lead, i) => {
    const r = scoreLead(lead);
    const reply = draftReply(lead, biz);
    const booked = bookings.find((b) => b.leadIndex === i);
    const slots = r.spam ? "" : `<div class="slots" role="group" aria-label="Booking slots">
      ${bookingSlots(new Date(), 4).map((d) =>
        `<button type="button" class="slot${booked?.slot === d.toISOString() ? " sel" : ""}"
           data-book="${i}" data-slot="${d.toISOString()}">
           ${d.toLocaleDateString(undefined, { weekday: "short" })} ${d.toLocaleTimeString([], { hour: "numeric" })}</button>`).join("")}
      </div>${booked ? `<p class="ok">✅ Booked: ${new Date(booked.slot).toLocaleString()}</p>` : ""}`;
    return `<article class="lead">
      <header><b>${esc(lead.name)}</b>
        <span class="grade g-${r.grade}">${r.grade}</span>
        ${lead.sample ? '<span class="pill">sample lead</span>' : ""}
        <span class="score">${r.score}<small style="color:var(--muted)">/100</small></span></header>
      <div class="meta">${esc(lead.service)} · ${esc(lead.email)}${lead.phone ? " · " + esc(lead.phone) : ""}${lead.budget ? " · budget $" + esc(lead.budget) : ""}</div>
      <p style="margin:8px 0">${esc(lead.message)}</p>
      <div class="bar" aria-hidden="true"><i style="width:${r.score}%"></i></div>
      <div class="meta">Urgency ${r.breakdown.urgency}/30 · Budget ${r.breakdown.budget}/25 ·
        Service ${r.breakdown.service}/20 · Contact ${r.breakdown.contact}/15 · Message ${r.breakdown.message}/10</div>
      <p><b>Next action:</b> ${esc(r.action)}</p>
      ${reply ? `<div class="reply">💬 Instant reply draft: “${esc(reply)}”</div>` : ""}
      ${slots}
    </article>`;
  }).join("");
  document.querySelectorAll("[data-book]").forEach((btn) =>
    btn.addEventListener("click", () => {
      bookings = bookings.filter((b) => b.leadIndex !== Number(btn.dataset.book));
      bookings.push({ leadIndex: Number(btn.dataset.book), slot: btn.dataset.slot });
      save("leadpilot_bookings", bookings); renderInbox();
    }));
  renderStats();
}

$("#lead-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const lead = {
    name: $("#ld-name").value.trim(), email: $("#ld-email").value.trim(),
    phone: $("#ld-phone").value.trim(), service: $("#ld-service").value,
    urgency: $("#ld-urgency").value, budget: $("#ld-budget").value,
    message: $("#ld-message").value.trim(),
  };
  if (lead.name.length < 2 || lead.message.length < 3) {
    $("#ld-msg").textContent = "Give the lead at least a name and a short message."; return;
  }
  $("#ld-msg").textContent = "";
  leads = [lead, ...leads]; save("leadpilot_leads", leads);
  bookings = bookings.map((b) => ({ ...b, leadIndex: b.leadIndex + 1 }));
  save("leadpilot_bookings", bookings);
  e.target.reset(); renderInbox();
  $("#inbox").scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ---------- test-mode checkout ---------- */
const dialog = $("#checkout-dialog");
document.querySelectorAll(".buy").forEach((btn) => btn.addEventListener("click", () => {
  currentPlan = btn.dataset.plan;
  const p = PLANS[currentPlan];
  $("#co-title").textContent = `Checkout — LeadPilot ${p.name}`;
  $("#co-pay").textContent = `Pay $${p.price} (${p.period}) — TEST MODE`;
  $("#co-msg").textContent = "";
  if (session) $("#co-name").value = session.name;
  dialog.showModal();
}));
$("#co-cancel").addEventListener("click", () => dialog.close());

$("#co-card").addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
});
$("#co-expiry").addEventListener("input", (e) => {
  const d = e.target.value.replace(/\D/g, "").slice(0, 4);
  e.target.value = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
});

$("#checkout-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = { name: $("#co-name").value, card: $("#co-card").value,
                  expiry: $("#co-expiry").value, cvc: $("#co-cvc").value };
  const { ok, errors } = validateTestCheckout(input);
  if (!ok) { $("#co-msg").textContent = Object.values(errors)[0]; return; }
  dialog.close();
  const p = PLANS[currentPlan];
  const orderId = "LP-TEST-" + Date.now().toString(36).toUpperCase();
  const receipt = { orderId, plan: p.name, amount: p.price, period: p.period,
                    name: input.name.trim(), cardLast4: "4242", at: new Date().toISOString() };
  save("leadpilot_last_receipt", receipt);
  $("#receipt-zone").innerHTML = `
    <div class="receipt" id="receipt" role="status">
      <h3 style="margin-top:0">✅ Payment successful — <span style="color:var(--amber)">TEST MODE</span></h3>
      <p style="color:var(--muted)">Stripe test-mode checkout completed with test card •••• 4242.
      No real money was charged. This receipt is the submission proof screenshot target.</p>
      <table>
        <tr><td>Order ID</td><td class="mono">${orderId}</td></tr>
        <tr><td>Plan</td><td>LeadPilot ${p.name} (${p.period})</td></tr>
        <tr><td>Amount</td><td>$${p.price}.00 USD (test)</td></tr>
        <tr><td>Card</td><td>Visa •••• 4242 (Stripe test card)</td></tr>
        <tr><td>Name</td><td>${esc(receipt.name)}</td></tr>
        <tr><td>Time</td><td>${new Date(receipt.at).toLocaleString()}</td></tr>
        <tr><td>Status</td><td class="ok">paid (test mode)</td></tr>
      </table>
      <p style="margin-bottom:0"><button class="btn ghost small" onclick="window.print()">🖨 Print / save receipt</button></p>
    </div>`;
  $("#receipt-zone").scrollIntoView({ behavior: "smooth" });
});

renderSession(); renderInbox();
