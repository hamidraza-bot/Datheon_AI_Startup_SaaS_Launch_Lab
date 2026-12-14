/**
 * LeadPilot AI — waitlist landing logic (Task 2).
 * Email capture with validation, localStorage persistence, CSV export,
 * and a local analytics event log (page_view / signup / pricing_click).
 * Production swap-in points are marked TODO-PROD.
 */
const $ = (s) => document.querySelector(s);
const SIGNUPS_KEY = "leadpilot_waitlist";
const EVENTS_KEY = "leadpilot_events";

const load = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

export function track(event, props = {}) {
  const events = load(EVENTS_KEY, []);
  events.push({ event, props, at: new Date().toISOString() });
  save(EVENTS_KEY, events);
  renderLog(); // TODO-PROD: also send to GA4 / Plausible / PostHog here.
}

function renderLog() {
  const el = $("#event-log");
  if (!el) return;
  const events = load(EVENTS_KEY, []);
  el.textContent = events.length
    ? events.slice(-12).map((e) => `${e.at}  ${e.event}  ${JSON.stringify(e.props)}`).join("\n")
    : "No events yet — interact with the page.";
}

function renderCount() {
  const n = load(SIGNUPS_KEY, []).length;
  const el = $("#signup-count");
  if (el && n > 0) el.innerHTML = `🎉 <b>${n}</b> signup${n === 1 ? "" : "s"} recorded in this browser demo`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

$("#waitlist-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("#email").value.trim().toLowerCase();
  const msg = $("#form-msg");
  if (!EMAIL_RE.test(email)) { msg.textContent = "Please enter a valid work email."; msg.className = "err"; return; }
  const signups = load(SIGNUPS_KEY, []);
  if (signups.some((s) => s.email === email)) {
    msg.textContent = "You're already on the list — founding pricing is locked for you. ✅";
    msg.className = "err ok"; track("signup_duplicate", { email }); return;
  }
  signups.push({ email, source: "landing", at: new Date().toISOString() });
  save(SIGNUPS_KEY, signups); // TODO-PROD: POST to waitlist API / email provider.
  msg.textContent = `Welcome aboard! ${email} is on the founding waitlist. ✅`;
  msg.className = "err ok";
  $("#email").value = "";
  track("signup", { email }); renderCount();
});

document.querySelectorAll(".pricing-cta").forEach((a) =>
  a.addEventListener("click", () => track("pricing_click", { plan: a.dataset.plan })));

$("#export-csv")?.addEventListener("click", () => {
  const rows = [["email", "source", "signed_up_at"],
    ...load(SIGNUPS_KEY, []).map((s) => [s.email, s.source, s.at])];
  const csv = rows.map((r) => r.map((c) => `"${String(c).replaceAll('"', '""')}"`).join(",")).join("\n");
  const a = Object.assign(document.createElement("a"), {
    href: URL.createObjectURL(new Blob([csv], { type: "text/csv" })),
    download: "leadpilot-waitlist.csv",
  });
  a.click(); URL.revokeObjectURL(a.href);
  track("waitlist_csv_export", { rows: rows.length - 1 });
});

$("#clear-data")?.addEventListener("click", () => {
  localStorage.removeItem(SIGNUPS_KEY); localStorage.removeItem(EVENTS_KEY);
  renderLog(); renderCount(); track("demo_data_cleared");
});

track("page_view", { page: "landing" });
renderCount();
