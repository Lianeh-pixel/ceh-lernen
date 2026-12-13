(() => {
"use strict";
const app = document.getElementById("app");
const C = window.CEH;
const CFG = window.CEH_CONFIG;
const KEY = "ceh-state-v1";
const DAY = 864e5;
const BOX_DAYS = [0, 1, 3, 7, 14, 30];
const PASS = 70;

let sb = null;
try { sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } }); } catch (e) { sb = null; }

// ---------- Inhalte vorbereiten ----------
const MOD = {}; const Q = {}; const CARD = {};
C.modules.forEach(m => {
  MOD[m.n] = m;
  const d = C.data[m.n] || {};
  m.lessons = d.lessons || [];
  m.check = d.check || null;
  const W = (C.whys || {})[m.n] || [];
  m.qs = (d.questions || []).concat((C.extra || {})[m.n] || []).map((q, i) => { const id = m.n + "-" + (i + 1); Q[id] = Object.assign({ id, n: m.n, w: W[i] || null }, q); return id; });
  m.cards = (d.cards || []).map((c, i) => { const id = m.n + "-c" + (i + 1); CARD[id] = Object.assign({ id, n: m.n }, c); return id; });
  m.has = m.lessons.length > 0 || m.qs.length > 0;
});

// ---------- Zustand ----------
function blank() { return { settings: { theme: "auto", lang: "de", goal: 20, ts: 0 }, resetTs: 0, lessons: {}, q: {}, c: {}, bm: {}, days: {}, exams: [] }; }
let S = blank();
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
S.settings = Object.assign(blank().settings, S.settings || {});

const st = {
  tab: "lernweg", view: null, ses: null, user: null, syncMsg: "", syncErr: "",
  authErr: "", authBusy: false, authMode: "login", authInfo: "", q: "", toast: "", pick: { mods: {}, count: 20 }, examCfg: { count: 25, timed: true }
};

let saveT = null;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (st.user && sb) { clearTimeout(saveT); saveT = setTimeout(push, 1500); }
}
const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
function bump(kind) { const t = today(); const d = S.days[t] || (S.days[t] = { q: 0, c: 0 }); d[kind] = (d[kind] || 0) + 1; }

// ---------- Sync (Supabase, Tabelle ceh_state) ----------
function merge(a, b) {
  const r = blank();
  // Zurücksetzen: der Stand mit dem älteren Reset-Zeitpunkt zählt nicht mehr (nur Einstellungen bleiben)
  r.resetTs = Math.max(a.resetTs || 0, b.resetTs || 0);
  if ((a.resetTs || 0) < r.resetTs) a = Object.assign(blank(), { settings: a.settings }); else if ((b.resetTs || 0) < r.resetTs) b = Object.assign(blank(), { settings: b.settings });
  r.settings = ((b.settings || {}).ts || 0) > ((a.settings || {}).ts || 0) ? Object.assign(blank().settings, b.settings) : Object.assign(blank().settings, a.settings);
  for (const k of ["lessons"]) { r[k] = Object.assign({}, a[k]); for (const [id, v] of Object.entries(b[k] || {})) r[k][id] = Math.max(r[k][id] || 0, v || 0); }
  for (const k of ["q", "c"]) { r[k] = Object.assign({}, a[k]); for (const [id, v] of Object.entries(b[k] || {})) if (!r[k][id] || (v.last || 0) > (r[k][id].last || 0)) r[k][id] = v; }
  r.bm = Object.assign({}, a.bm); for (const [id, v] of Object.entries(b.bm || {})) if (!r.bm[id] || (v.ts || 0) > (r.bm[id].ts || 0)) r.bm[id] = v;
  r.days = Object.assign({}, a.days); for (const [d, v] of Object.entries(b.days || {})) { const x = r.days[d] || {}; r.days[d] = { q: Math.max(x.q || 0, v.q || 0), c: Math.max(x.c || 0, v.c || 0) }; }
  const ex = {}; [...(a.exams || []), ...(b.exams || [])].forEach(e => { ex[e.ts] = e; });
  r.exams = Object.values(ex).sort((x, y) => x.ts - y.ts).slice(-60);
  return r;
}
async function pull() {
  if (!sb || !st.user) return;
  const { data, error } = await sb.from("ceh_state").select("data").eq("user_id", st.user.id).maybeSingle();
  if (error) { st.syncErr = "Sync noch nicht eingerichtet (Tabelle ceh_state fehlt)."; render(); return; }
  st.syncErr = "";
  if (data && data.data) { S = merge(S, data.data); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} applyTheme(); }
  await push(); render();
}
async function push() {
  if (!sb || !st.user) return;
  const { error } = await sb.from("ceh_state").upsert({ user_id: st.user.id, data: S, updated_at: new Date().toISOString() });
  if (error) st.syncErr = "Sync fehlgeschlagen: " + error.message; else { st.syncErr = ""; st.syncMsg = "Synchronisiert um " + new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }); }
}
if (sb) {
  sb.auth.getSession().then(({ data }) => { st.user = data.session ? data.session.user : null; if (st.user) pull(); render(); });
  sb.auth.onAuthStateChange((_e, s) => { const was = st.user; st.user = s ? s.user : null; if (st.user && !was) pull(); render(); });
}
addEventListener("online", () => { if (st.user) pull(); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && st.user) pull(); });

// ---------- Darstellung ----------
const mqLight = matchMedia("(prefers-color-scheme: light)");
function applyTheme() {
  let t = S.settings.theme; if (t === "auto") t = mqLight.matches ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", t);
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "light" ? "#F5F6F8" : "#262A31");
}
mqLight.addEventListener && mqLight.addEventListener("change", applyTheme);
applyTheme();

// ---------- Lernlogik ----------
const now = () => Date.now();
function qMastery(id) { const s = S.q[id]; if (!s) return 0; return Math.min(s.b || 0, 3) / 3; }
function modMastery(n) { const m = MOD[n]; if (!m.qs.length) return 0; return m.qs.reduce((a, id) => a + qMastery(id), 0) / m.qs.length; }
function modSeen(n) { return MOD[n].qs.filter(id => S.q[id]).length; }
function readiness() { return Math.round(C.modules.reduce((a, m) => a + modMastery(m.n), 0) / C.modules.length * 100); }
function modDone(n) { const m = MOD[n]; return !!S.lessons[n] && modSeen(n) === m.qs.length && modMastery(n) >= .6; }
function currentMod() { const m = C.modules.find(m => m.has && !modDone(m.n)); return m || null; }
function dueQs() { const t = now(); return Object.keys(S.q).filter(id => Q[id] && (S.q[id].due || 0) <= t && S.q[id].b < 5); }
function dueCards(n) { const t = now(); return Object.keys(CARD).filter(id => (!n || CARD[id].n === n) && S.c[id] && (S.c[id].due || 0) <= t); }
function newCards(n) { return Object.keys(CARD).filter(id => (!n || CARD[id].n === n) && !S.c[id]); }
function wrongQs() { return Object.keys(S.q).filter(id => Q[id] && S.q[id].ok === false); }
function bmQs() { return Object.keys(S.bm).filter(id => Q[id] && S.bm[id].on); }
function grade(store, id, ok) {
  const s = store[id] || { b: 0, r: 0, w: 0 };
  s.b = ok ? Math.min((s.b || 0) + 1, 5) : 0;
  s.due = now() + BOX_DAYS[s.b] * DAY - (s.b ? 2 * 3600e3 : 0);
  if (ok) s.r = (s.r || 0) + 1; else s.w = (s.w || 0) + 1;
  s.ok = ok; s.last = now(); store[id] = s;
}
function streak() {
  let n = 0; const d = new Date();
  const has = x => { const k = x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); const v = S.days[k]; return v && (v.q || v.c); };
  if (!has(d)) d.setDate(d.getDate() - 1);
  while (has(d)) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function weakFirst(ids) { return ids.slice().sort((a, b) => { const sa = S.q[a], sb2 = S.q[b]; if (!sa && sb2) return -1; if (sa && !sb2) return 1; if (!sa && !sb2) return 0; return (sa.b - sb2.b) || ((sa.last || 0) - (sb2.last || 0)); }); }

// ---------- Hilfen ----------
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function fmt(s) {
  if (!s) return "";
  const inline = t => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  return String(s).split(/\n\n+/).map(p => {
    const out = []; let txt = [], li = [];
    const flushT = () => { if (txt.length) out.push("<p>" + txt.map(inline).join("<br>") + "</p>"); txt = []; };
    const flushL = () => { if (li.length) out.push("<ul>" + li.map(l => "<li>" + inline(l) + "</li>").join("") + "</ul>"); li = []; };
    p.split("\n").forEach(l => { if (/^- /.test(l)) { flushT(); li.push(l.slice(2)); } else { flushL(); txt.push(l); } });
    flushT(); flushL(); return out.join("");
  }).join("");
}
const L = o => o == null ? "" : (typeof o === "string" ? o : (o[S.settings.lang] || o.de || o.en || ""));
const col = c => "var(--" + c + ")";
const pct = x => Math.round(x * 100);

const IC = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  cards: '<rect x="3" y="7" width="14" height="12" rx="2"/><path d="M7 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/>',
  cheat: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7"/>',
  more: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', back: '<path d="M15 6l-6 6 6 6"/>', chev: '<path d="M9 6l6 6-6 6"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  lockS: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  bm: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  stats: '<path d="M5 20V10M12 20V4M19 20v-7"/>', q: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6M12 17h.01"/>',
  err: '<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17h.01"/>', exam: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/>',
  moon: '<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>', lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  goal: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
  // Modul-Symbole
  intro: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  foot: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M8 11h6M11 8v6"/>',
  scan: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/>',
  enum: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.5"/><circle cx="4.5" cy="12" r="1.5"/><circle cx="4.5" cy="18" r="1.5"/>',
  vuln: '<rect x="7" y="8" width="10" height="12" rx="5"/><path d="M12 8v12M3 13h4M17 13h4M4 8l3 2M20 8l-3 2M4 19l3-2M20 19l-3-2M9 5l1.5 2M15 5l-1.5 2"/>',
  sys: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
  mal: '<circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5L19 19M19 5l-3.5 3.5M8.5 15.5L5 19"/>',
  sniff: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
  social: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5c1.5.8 2.6 2.6 3 5.5"/>',
  dos: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  session: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M8 14h3"/><circle cx="16" cy="14" r="1.5"/>',
  fw: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 15h18M9 4v5M15 9v6M9 15v5"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  sql: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>',
  mobile: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  iot: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z"/>',
  crypto: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>'
};
const svg = (k, cls) => '<svg class="i ' + (cls || "") + '" viewBox="0 0 24 24">' + (IC[k] || "") + "</svg>";

// Bilder der Lernweg-Karten (selbst gezeichnet)
const GRAD = { blau: ["#0F2A52", "#2E6FD6"], cyan: ["#0B3547", "#1D8DB8"], rose: ["#7A2445", "#D2457A"], mint: ["#0F4A3A", "#1E9E70"], rot: ["#6B1F1F", "#D9443C"], stahl: ["#0B4A4C", "#14A3A0"] };
let uid = 0;
function art(kind, color, seed) {
  const id = "g" + (uid++); const W = 350, H = 130; const g = GRAD[color] || GRAD.blau; let m = "";
  let s = (seed || 7) * 97 + 13; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  if (kind === "net") { const p = []; for (let i = 0; i < 20; i++) p.push([140 + rnd() * 210, rnd() * H]);
    p.forEach((a, i) => p.slice(i + 1).forEach(b => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 75) m += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#fff" stroke-opacity=".28"/>`; }));
    p.forEach(a => m += `<circle cx="${a[0]}" cy="${a[1]}" r="${2 + rnd() * 3}" fill="#fff" fill-opacity=".8"/>`); }
  if (kind === "scan") { for (let r = 20; r < 200; r += 24) m += `<circle cx="290" cy="110" r="${r}" fill="none" stroke="#fff" stroke-opacity="${.45 - r / 500}"/>`; m += `<path d="M290 110 L170 20 A150 150 0 0 1 270 -38 Z" fill="#fff" fill-opacity=".15"/><circle cx="235" cy="60" r="4" fill="#fff"/><circle cx="320" cy="40" r="3" fill="#fff"/>`; }
  if (kind === "wave") { for (let i = 0; i < 9; i++) m += `<ellipse cx="300" cy="140" rx="${40 + i * 28}" ry="${30 + i * 18}" fill="none" stroke="#fff" stroke-opacity="${.38 - i * .035}" stroke-width="6"/>`; }
  if (kind === "term") { ["$ nmap -sS -p- 10.0.0.5", "PORT    STATE  SERVICE", "22/tcp  open   ssh", "80/tcp  open   http", "443/tcp open   https"].forEach((l, i) => m += `<text x="160" y="${24 + i * 17}" font-family="monospace" font-size="11.5" fill="#fff" fill-opacity="${i ? .55 : .85}">${l}</text>`); }
  if (kind === "exam") { m += `<circle cx="285" cy="70" r="48" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="7"/><path d="M285 70 V38 M285 70 L306 82" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="276" y="10" width="18" height="10" rx="3" fill="#fff" fill-opacity=".55"/>`; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; m += `<circle cx="${285 + 38 * Math.cos(a)}" cy="${70 + 38 * Math.sin(a)}" r="2" fill="#fff" fill-opacity=".6"/>`; } }
  if (kind === "lock") { m += `<rect x="255" y="55" width="62" height="50" rx="10" fill="#fff" fill-opacity=".28"/><path d="M268 55 V42 a18 18 0 0 1 36 0 V55" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="7"/><circle cx="286" cy="78" r="6" fill="#fff" fill-opacity=".7"/>`; for (let i = 0; i < 36; i++) m += `<text x="${140 + rnd() * 100}" y="${rnd() * H}" font-family="monospace" font-size="10" fill="#fff" fill-opacity=".16">${rnd() > .5 ? 1 : 0}</text>`; }
  if (kind === "bars") { for (let i = 0; i < 7; i++) m += `<rect x="${200 + i * 20}" y="${110 - (i * 13 + 15)}" width="12" height="${i * 13 + 15}" rx="4" fill="#fff" fill-opacity="${.2 + i * .06}"/>`; }
  if (kind === "book") { m += `<path d="M300 30 C 280 20 250 18 230 22 V 100 C 250 96 280 98 300 108 Z" fill="#fff" fill-opacity=".3"/><path d="M300 30 C 320 20 350 18 370 22 V 100 C 350 96 320 98 300 108 Z" fill="#fff" fill-opacity=".2"/>`; }
  return `<svg class="bgi" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>${m}</svg>`;
}
function pcard(o) {
  return `<button class="pc ${o.big ? "big" : ""} ${o.lock ? "lock" : ""}" ${o.act ? `data-a="${o.act}"` : ""} ${o.n ? `data-n="${o.n}"` : ""}>${art(o.art, o.color, o.seed)}<div class="ov"></div><div class="tx"><div class="t">${esc(o.t)}</div>${o.s ? `<div class="s">${esc(o.s)}</div>` : ""}</div>${svg(o.lock ? "lockS" : "arrow", "ar")}${o.p != null ? `<div class="pb" style="width:${o.p}%"></div>` : ""}</button>`;
}

// ---------- Kopf & Tabs ----------
function hdr(title, sub) {
  return `<div class="hdr"><div class="tt"><h1>${esc(title)}</h1>${sub ? `<div class="sub">${esc(sub)}</div>` : ""}</div><button class="ready" data-a="fort" aria-label="Fortschritt">${readiness()}%</button></div>`;
}
function tabs() {
  const T = [["lernweg", "home", "Lernweg"], ["module", "list", "Module"], ["karten", "cards", "Karten"], ["spick", "cheat", "Spickzettel"], ["mehr", "more", "Mehr"]];
  return `<nav class="tabs"><div class="in">${T.map(([k, i, t]) => `<button class="${st.tab === k && !st.view ? "on" : ""}" data-a="tab" data-k="${k}">${svg(i)}${t}</button>`).join("")}</div></nav>`;
}
function backHdr(title, sub) {
  return `<div class="top"><button class="x" data-a="back" aria-label="Zurück">${svg("back")}</button><span class="mid"></span><span style="width:30px"></span></div>` + hdr(title, sub);
}

// ---------- Seiten ----------
function pLernweg() {
  const cur = currentMod();
  const seenAll = Object.keys(S.q).filter(id => Q[id]).length;
  const total = Object.keys(Q).length;
  let h = hdr("Lernweg", `${seenAll} von ${total} Fragen geübt`);
  h += `<div class="sec">Heute dran</div><div class="path">`;
  const unlocked = C.modules.filter(m => m.has && (S.lessons[m.n] || (cur && m.n === cur.n)));
  const fresh = unlocked.flatMap(m => m.qs.filter(id => !S.q[id] && (S.lessons[m.n])));
  if (fresh.length) h += pcard({ big: 1, art: "net", color: "blau", seed: 3, t: "Neue Fragen", s: `${Math.min(fresh.length, 10)} Fragen aus deinen freigeschalteten Modulen`, act: "newq" });
  if (cur) {
    const lessonDone = !!S.lessons[cur.n];
    if (!lessonDone && cur.lessons.length) h += pcard({ art: "book", color: cur.color, seed: cur.n, t: `Lektion · ${cur.title}`, s: `Modul ${cur.n}/20 · ${cur.lessons.length} kurze Lernkarten`, act: "lesson", n: cur.n });
    else h += pcard({ art: cur.art, color: cur.color, seed: cur.n, t: `Modul ${cur.n}/20 · ${cur.title}`, s: `Fragen ${modSeen(cur.n)} von ${cur.qs.length} · ${pct(modMastery(cur.n))} % sicher`, act: "modq", n: cur.n, p: pct(modMastery(cur.n)) });
    const nx = C.modules.find(m => m.n > cur.n && m.has);
    if (nx) h += pcard({ lock: 1, art: nx.art, color: nx.color, seed: nx.n, t: `Modul ${nx.n}/20 · ${nx.title}`, s: `Frei ab 60 % in Modul ${cur.n} (oder direkt unter „Module“)` });
  } else {
    h += pcard({ art: "bars", color: "mint", seed: 2, t: "Alle Module geschafft", s: "Weiter mit Wiederholung und Probeprüfung", act: "tab-module" });
  }
  const dq = dueQs().length, dc = dueCards().length;
  h += pcard({ art: "wave", color: "rose", seed: 5, t: "Wiederholung", s: dq || dc ? `${dq} Fragen und ${dc} Karten sind fällig` : "Gerade nichts fällig, super!", act: "review" });
  h += `</div><div class="sec">Prüfung</div><div class="path">`;
  const last = S.exams[S.exams.length - 1];
  h += pcard({ art: "exam", color: "rot", seed: 9, t: "Probeprüfung", s: last ? `Zuletzt ${last.score} % · kurz oder wie echt (125 · 4 Std.)` : "Kurz (25/50) oder wie echt (125 · 4 Std.)", act: "examsetup" });
  h += pcard({ art: "term", color: "stahl", seed: 11, t: "Spickzettel", s: "Ports, Nmap, Phasen, Begriffe", act: "tab-spick" });
  h += `</div>`;
  return h;
}

function pModule() {
  let h = hdr("Module", `20 Module · ${Object.keys(Q).length} Fragen`);
  const cur = currentMod();
  h += `<div class="grid2">` + C.modules.map(m => {
    const sel = cur && cur.n === m.n;
    const s = m.has ? `${m.qs.length} Fragen · ${pct(modMastery(m.n))} %${S.lessons[m.n] ? " · Lektion ✓" : ""}` : "Inhalte folgen";
    return `<button class="li ${sel ? "sel" : ""} ${m.has ? "" : "dim"}" style="${sel ? `border-color:${col(m.color)}` : ""}" data-a="mod" data-n="${m.n}"><span class="ico" style="background:${col(m.color)}">${svg(m.icon)}</span><span class="m"><div class="t">${String(m.n).padStart(2, "0")} · ${esc(m.title)}</div><div class="s">${s}</div></span>${svg("chev", "chev")}</button>`;
  }).join("") + `</div>`;
  return h;
}

function pModDetail(n) {
  const m = MOD[n];
  let h = backHdr(`${String(n).padStart(2, "0")} · ${m.title}`, m.has ? `${pct(modMastery(n))} % sicher · ${modSeen(n)} von ${m.qs.length} Fragen gesehen` : "Inhalte folgen");
  h = `<div style="--mc:${col(m.color)}">` + h;
  if (!m.has) return h + `<div class="card empty">Für dieses Modul schreibe ich die Lektionen und Fragen noch.</div></div>`;
  h += `<div class="path">`;
  if (m.lessons.length) h += pcard({ art: "book", color: m.color, seed: n, t: S.lessons[n] ? "Lektion wiederholen" : "Lektion starten", s: `${m.lessons.length} kurze Lernkarten · Deutsch & English`, act: "lesson", n });
  if (m.qs.length) h += pcard({ art: m.art, color: m.color, seed: n + 1, t: "Fragen üben", s: `${m.qs.length} Fragen · schwächste zuerst`, act: "modq", n, p: pct(modMastery(n)) });
  if (m.cards.length) h += pcard({ art: "bars", color: m.color, seed: n + 2, t: "Karteikarten", s: `${m.cards.length} Karten · ${dueCards(n).length} fällig · ${newCards(n).length} neu`, act: "modcards", n });
  h += `</div></div>`;
  return h;
}

function pKarten() {
  const due = dueCards(), nw = newCards();
  let h = hdr("Karten", `${due.length} fällig · ${nw.length} neu`);
  h += `<div class="path">` + pcard({ big: 1, art: "wave", color: "rose", seed: 4, t: due.length ? "Fällige Karten lernen" : "Neue Karten lernen", s: due.length ? `${due.length} Karten warten auf dich` : `${Math.min(nw.length, S.settings.goal)} neue Karten`, act: "cardsdue" }) + `</div>`;
  h += `<div class="sec">Nach Modul</div><div class="grid2">` + C.modules.filter(m => m.cards.length).map(m => `<button class="li" data-a="modcards" data-n="${m.n}"><span class="ico" style="background:${col(m.color)}">${svg(m.icon)}</span><span class="m"><div class="t">${String(m.n).padStart(2, "0")} · ${esc(m.title)}</div><div class="s">${m.cards.length} Karten · ${dueCards(m.n).length} fällig · ${newCards(m.n).length} neu</div></span>${svg("chev", "chev")}</button>`).join("") + `</div>`;
  return h;
}

function pSpick() {
  let h = hdr("Spickzettel", "Zum schnellen Nachschlagen");
  h += `<input class="search" type="search" placeholder="Suchen, z. B. 445, -sS, Kerberos …" value="${esc(st.q)}" data-in="q">`;
  const q = st.q.trim().toLowerCase();
  let any = false;
  C.cheats.forEach(c => {
    const rows = c.rows.filter(r => !q || (c.title + " " + r.join(" ")).toLowerCase().includes(q));
    if (!rows.length) return; any = true;
    h += `<div class="card pad cheat" style="margin-top:12px;--mc:${col(c.color || "blau")}"><h3>${esc(c.title)}</h3><table>${rows.map(r => `<tr><td>${esc(r[0])}</td><td>${fmt(r[1]).replace(/^<p>|<\/p>$/g, "")}</td></tr>`).join("")}</table></div>`;
  });
  if (!any) h += `<div class="empty">Nichts gefunden.</div>`;
  return h;
}

function pMehr() {
  let h = hdr("Mehr", "Alles Weitere auf einen Blick");
  const row = (act, ic, c, t, s) => `<button class="row" data-a="${act}"><span class="ico" style="background:${col(c)}">${svg(ic)}</span><span class="m"><div class="t">${t}</div><div class="s">${s}</div></span>${svg("chev", "chev")}</button>`;
  const last = S.exams[S.exams.length - 1];
  h += `<div class="group">` + row("fort", "stats", "blau", "Fortschritt", "Ringe, Stärken & Schwächen") + row("free", "q", "cyan", "Freies Üben", "Fragen aus Modulen mischen") + row("wrong", "err", "rot", "Fehlerstapel", `${wrongQs().length} Fragen`) + row("bms", "bm", "stahl", "Lesezeichen", `${bmQs().length} gemerkt`) + `</div>`;
  h += `<div class="group">` + row("examsetup", "exam", "rose", "Probeprüfung", last ? `Zuletzt ${last.score} % (${last.n} Fragen)` : "Kurz oder wie echt") + `</div>`;
  const th = { auto: "Automatisch", dark: "Dunkel", light: "Hell" }[S.settings.theme];
  h += `<div class="group">` + row("set-theme", "moon", "stahl", "Darstellung", th) + row("set-lang", "lang", "cyan", "Sprache der Erklärungen", S.settings.lang === "de" ? "Deutsch" : "English") + row("set-goal", "goal", "mint", "Tagesziel", `${S.settings.goal} Karten und Fragen`) + row("set-acc", "user", "blau", "Konto & Sync", st.user ? `Angemeldet · ${st.user.email}` : "Nicht angemeldet (nur dieses Gerät)") + `</div>`;
  h += `<div class="group">` + row("resetall", "reset", "rot", "Fortschritt zurücksetzen", st.user ? "Nur dein Konto, auf all deinen Geräten" : "Nur auf diesem Gerät") + `</div>`;
  h += `<p class="small muted" style="text-align:center;margin-top:18px">Eigene Übungsinhalte zu den offiziellen CEH-v13-Themen. Keine Original-Prüfungsfragen.</p>`;
  return h;
}

function ringSvg(items) {
  const hex = c => getComputedStyle(document.documentElement).getPropertyValue("--" + c).trim() || "#888";
  return `<svg width="128" height="128" style="transform:rotate(-90deg);flex:none">` + items.map(([p, c], i) => { const r = 54 - i * 12, K = 2 * Math.PI * r, h = hex(c); return `<circle cx="64" cy="64" r="${r}" stroke="${h}" stroke-opacity=".2" stroke-width="10" fill="none"/><circle cx="64" cy="64" r="${r}" stroke="${h}" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="${K * Math.min(p, 1)} ${K}"/>`; }).join("") + `</svg>`;
}
function pFort() {
  const t = S.days[today()] || { q: 0, c: 0 }, g = S.settings.goal, rd = readiness();
  const sk = streak();
  let h = backHdr("Fortschritt", `${sk} ${sk === 1 ? "Tag" : "Tage"} in Folge`);
  h += `<div class="card rings">${ringSvg([[rd / 100, "blau"], [t.c / g, "rose"], [t.q / g, "mint"]])}<div class="lg"><div><div class="small muted">Prüfungsreife</div><div class="v" style="color:var(--blau)">${rd} %</div></div><div><div class="small muted">Karten heute</div><div class="v" style="color:var(--rose)">${t.c}/${g}</div></div><div><div class="small muted">Fragen heute</div><div class="v" style="color:var(--mint)">${t.q}/${g}</div></div></div></div>`;
  const last = S.exams[S.exams.length - 1];
  const tile = (act, c, k, v, s) => `<button class="tile" data-a="${act}" style="background:${col(c)}"><div class="k">${k}</div><div><div class="v">${v}</div><div class="s">${s}</div></div></button>`;
  h += `<div class="tiles">` + tile("wrong", "rot", "Fehlerstapel", wrongQs().length, "Fragen nachüben") + tile("examsetup", "cyan", "Probeprüfung", last ? last.score + " %" : "–", last ? `zuletzt · ${last.n} Fragen` : "noch keine") + tile("bms", "stahl", "Lesezeichen", bmQs().length, "gemerkte Fragen") + tile("noop", "blau", "Serie", sk, sk === 1 ? "Tag in Folge" : "Tage in Folge") + `</div>`;
  const ms = C.modules.filter(m => m.has);
  h += `<div class="sec">Stärken & Schwächen</div><div class="card" style="padding:6px 14px">` + (ms.length ? ms.map(m => `<div class="mrow"><span class="n">${String(m.n).padStart(2, "0")} · ${esc(m.short)}</span><span class="bar"><i style="width:${pct(modMastery(m.n))}%;background:${col(m.color)}"></i></span><span class="p">${pct(modMastery(m.n))} %</span></div>`).join("") : `<div class="empty">Noch keine Daten.</div>`) + `</div>`;
  if (S.exams.length) h += `<div class="sec">Probeprüfungen</div><div class="card" style="padding:6px 14px">` + S.exams.slice(-8).reverse().map(e => `<div class="mrow"><span class="n">${new Date(e.ts).toLocaleDateString("de-DE")} · ${e.n} Fragen</span><span class="bar"><i style="width:${e.score}%;background:${e.score >= PASS ? "var(--mint)" : "var(--rot)"}"></i></span><span class="p">${e.score} %</span></div>`).join("") + `</div>`;
  return h;
}

function pFree() {
  let h = backHdr("Freies Üben", "Module wählen und los");
  const ms = C.modules.filter(m => m.qs.length);
  h += `<div class="grid2">` + ms.map(m => { const on = !!st.pick.mods[m.n]; return `<button class="li ${on ? "sel" : ""}" style="${on ? `border-color:${col(m.color)}` : ""}" data-a="pickmod" data-n="${m.n}"><span class="ico" style="background:${col(m.color)}">${svg(on ? "intro" : m.icon)}</span><span class="m"><div class="t">${String(m.n).padStart(2, "0")} · ${esc(m.title)}</div><div class="s">${m.qs.length} Fragen${on ? " · ausgewählt" : ""}</div></span></button>`; }).join("") + `</div>`;
  h += `<div class="sec">Anzahl</div><div class="seg-ctl">${[10, 20, 30, 50].map(c => `<button class="${st.pick.count === c ? "on" : ""}" data-a="pickcount" data-v="${c}">${c}</button>`).join("")}</div>`;
  const n = Object.values(st.pick.mods).filter(Boolean).length;
  h += `<button class="btn" data-a="freego" ${n ? "" : "disabled"}>${n ? "Starten" : "Erst Module wählen"}</button>`;
  return h;
}

function pExamSetup() {
  const avail = Object.keys(Q).length; const c = st.examCfg;
  let h = backHdr("Probeprüfung", "Antworten werden erst am Ende ausgewertet");
  h += `<div class="sec">Umfang</div><div class="seg-ctl">${[[25, "Kurz · 25"], [50, "Mittel · 50"], [125, "Echt · 125"]].map(([v, t]) => `<button class="${c.count === v ? "on" : ""}" data-a="excount" data-v="${v}">${t}</button>`).join("")}</div>`;
  h += `<div class="sec">Zeit</div><div class="seg-ctl"><button class="${c.timed ? "on" : ""}" data-a="extime" data-v="1">Mit Uhr</button><button class="${!c.timed ? "on" : ""}" data-a="extime" data-v="0">Ohne Uhr</button></div>`;
  const mins = Math.round(c.count * 240 / 125);
  h += `<div class="card pad" style="margin-top:14px;font-size:14px;line-height:1.55">${c.count} Fragen gemischt aus allen Modulen${c.timed ? `, ${mins >= 60 ? Math.floor(mins / 60) + " Std. " + (mins % 60 ? mins % 60 + " Min." : "") : mins + " Min."} Zeit (wie in der echten Prüfung: 4 Std. für 125)` : ", ohne Zeitlimit"}. Bestanden ab ${PASS} %.${avail < c.count ? `<div class="small muted" style="margin-top:6px">Aktuell gibt es ${avail} Fragen, darum werden es ${avail}. Es kommen laufend weitere dazu.</div>` : ""}</div>`;
  h += `<button class="btn" data-a="exstart" style="--mc:var(--rose)">Prüfung starten</button>`;
  return h;
}

function pSettings(kind) {
  if (kind === "theme") return backHdr("Darstellung", "") + `<div class="seg-ctl">${[["auto", "Automatisch"], ["dark", "Dunkel"], ["light", "Hell"]].map(([v, t]) => `<button class="${S.settings.theme === v ? "on" : ""}" data-a="settheme" data-v="${v}">${t}</button>`).join("")}</div><p class="small muted">„Automatisch“ folgt der Einstellung deines Geräts.</p>`;
  if (kind === "lang") return backHdr("Sprache der Erklärungen", "Fragen bleiben Englisch wie in der Prüfung") + `<div class="seg-ctl">${[["de", "Deutsch"], ["en", "English"]].map(([v, t]) => `<button class="${S.settings.lang === v ? "on" : ""}" data-a="setlang" data-v="${v}">${t}</button>`).join("")}</div><p class="small muted">Du kannst auch direkt bei jeder Erklärung mit DE | EN umschalten.</p>`;
  if (kind === "goal") return backHdr("Tagesziel", "Karten und Fragen pro Tag") + `<div class="seg-ctl">${[10, 20, 30, 50].map(v => `<button class="${S.settings.goal === v ? "on" : ""}" data-a="setgoal" data-v="${v}">${v}</button>`).join("")}</div>`;
  if (kind === "acc") {
    let h = backHdr("Konto & Sync", st.user ? "Dein Fortschritt wird abgeglichen" : "Für iPad, PC und Handy");
    if (!sb) return h + `<div class="card pad">Sync ist gerade nicht verfügbar.</div>`;
    if (st.user) {
      h += `<div class="card pad"><div class="t" style="font-weight:600">${esc(st.user.email)}</div><div class="small muted">${esc(st.syncMsg || "")}</div>${st.syncErr ? `<div class="err">${esc(st.syncErr)}</div>` : ""}</div>`;
      h += `<button class="btn" data-a="syncnow">Jetzt synchronisieren</button><button class="btn ghost" data-a="logout">Abmelden</button>`;
    } else {
      const up = st.authMode === "signup";
      h += `<form data-f="${up ? "signup" : "login"}"><p class="small muted">${up ? "Lege ein eigenes Konto an. Dein Fortschritt von diesem Gerät wird übernommen und auf all deinen Geräten abgeglichen." : "Melde dich mit deinem Konto an."}</p><label class="field"><span>E-Mail</span><input name="email" type="email" autocomplete="${up ? "email" : "username"}" value="${esc(st.authEmail || "")}" required></label><label class="field"><span>Passwort${up ? " (mind. 8 Zeichen)" : ""}</span><input name="pw" type="password" autocomplete="${up ? "new-password" : "current-password"}" ${up ? 'minlength="8"' : ""} required></label>${up ? `<label class="field"><span>Passwort wiederholen</span><input name="pw2" type="password" autocomplete="new-password" minlength="8" required></label>` : ""}${st.authErr ? `<div class="err">${esc(st.authErr)}</div>` : ""}${st.authInfo ? `<div class="card pad small">${esc(st.authInfo)}</div>` : ""}<button class="btn" type="submit" ${st.authBusy ? "disabled" : ""}>${st.authBusy ? (up ? "Lege Konto an …" : "Melde an …") : (up ? "Konto erstellen" : "Anmelden")}</button></form>`;
      h += `<button class="btn ghost" data-a="authmode">${up ? "Ich habe schon ein Konto" : "Noch kein Konto? Konto erstellen"}</button>`;
    }
    return h;
  }
  return "";
}

// ---------- Sitzungen: Lektion, Fragen, Prüfung, Karten ----------
function startQuiz(ids, title, mc) {
  ids = ids.filter(id => Q[id]);
  if (!ids.length) { toast("Keine Fragen vorhanden"); return; }
  st.ses = { type: "quiz", title, mc: mc || "blau", items: ids, i: 0, picked: null, right: 0, perm: ids.map(id => shuffle([0, 1, 2, 3].slice(0, Q[id].o.length))) };
  render(); scrollTop();
}
function startLesson(n) {
  const m = MOD[n]; if (!m.lessons.length) { startQuiz(weakFirst(m.qs).slice(0, 15), m.title, m.color); return; }
  st.ses = { type: "lesson", n, i: 0, picked: null, perm: m.check ? shuffle(m.check.o.map((_, i) => i)) : null };
  render(); scrollTop();
}
function startCards(ids, title) {
  if (!ids.length) { toast("Keine Karten fällig"); return; }
  st.ses = { type: "cards", title, items: ids, i: 0, turned: false, known: 0 };
  render(); scrollTop();
}
function startExam() {
  const c = st.examCfg; const all = shuffle(Object.keys(Q)); const ids = all.slice(0, c.count);
  if (!ids.length) { toast("Noch keine Fragen vorhanden"); return; }
  st.ses = { type: "exam", items: ids, i: 0, ans: {}, perm: ids.map(id => shuffle(Q[id].o.map((_, i) => i))), start: now(), limit: c.timed ? Math.round(ids.length * 240 / 125) * 60e3 : 0, done: false };
  render(); scrollTop(); tick();
}


// ---------- „Mehr dazu“: Begriffe der Antworten + passende Lernkarte ----------
const STOP = new Set("which what that this with from into does have been their they your then than when where while about after before other these those also only more most such very each over under using used uses called attack attacker example data system systems".split(" "));
const norm = t => String(t).toLowerCase().replace(/[`*„“"'()]/g, "").replace(/\s+/g, " ").trim();
function bestLesson(q) {
  const strip = t => norm(t).replace(/[^a-z0-9äöüß.\- ]/g, " ");
  const bold = (L2(q.x, "de") + " " + L2(q.x, "en")).match(/\*\*(.+?)\*\*/g) || [];
  const toks = new Map();
  const add = (t, w) => strip(t).split(" ").forEach(x => { if (x.length > 3 && !STOP.has(x)) toks.set(x, Math.max(toks.get(x) || 0, w)); });
  add(q.q, 1); add(q.o[q.a], 3); bold.forEach(b => add(b, 3));
  let best = null;
  for (const n of [q.n, ...Object.keys(MOD).map(Number).filter(k => k !== q.n)]) {
    MOD[n].lessons.forEach((l, i) => {
      const txt = " " + strip(L2(l.t, "de") + " " + L2(l.t, "en") + " " + L2(l.b, "de") + " " + L2(l.b, "en") + " " + (l.m ? L2(l.m, "en") : "")) + " ";
      let sc = 0; toks.forEach((w, t) => { if (txt.includes(" " + t)) sc += w; });
      if (n !== q.n) sc *= .6;
      if (!best || sc > best.sc) best = { sc, n, i, l };
    });
  }
  return best && best.sc > 0 ? best : null;
}
function L2(o, lg) { return o == null ? "" : typeof o === "string" ? o : (o[lg] || o.de || o.en || ""); }
function moreBox(q) {
  const en = S.settings.lang === "en";
  return q.w ? `<button class="more" data-a="more">${en ? "Why?" : "Warum?"}${svg("chev")}</button>` : "";
}
function moreSheet(q) {
  const en = S.settings.lang === "en"; const m = MOD[q.n];
  let h = `<div class="sheetbg" data-a="more"></div><div class="sheet ${st.moreShown ? "" : "anim"}" style="--mc:${col(m.color)}"><button class="grab" data-a="more" aria-label="Schließen"></button><div class="sh"><b>${en ? "Why" : "Warum"} „${esc(q.o[q.a])}“?</b>${langToggle()}<button class="x" data-a="more">${svg("x")}</button></div><div class="sb">`;
  if (q.w) h += `<div class="ml">${fmt(L(q.w))}</div>`;
  const b = bestLesson(q);
  if (b) h += `<button class="more" data-a="morelesson" data-n="${b.n}" data-i="${b.i}">${en ? "Open lesson" : "Zur Lektion"}: ${esc(L(b.l.t))}${svg("arrow")}</button>`;
  return h + `</div></div>`;
}

function langToggle() { return `<span class="lang"><button class="${S.settings.lang === "de" ? "on" : ""}" data-a="lang" data-v="de">DE</button><button class="${S.settings.lang === "en" ? "on" : ""}" data-a="lang" data-v="en">EN</button></span>`; }

function sLesson() {
  const s = st.ses, m = MOD[s.n], pages = m.lessons.length + (m.check ? 1 : 0);
  let h = `<div style="--mc:${col(m.color)}"><div class="top"><button class="x" data-a="quit">${svg("x")}</button><span class="mid">Lektion · ${s.i + 1} von ${pages}</span>${langToggle()}</div><div class="seg">${Array.from({ length: pages }, (_, i) => `<i class="${i <= s.i ? "on" : ""}"></i>`).join("")}</div>`;
  if (s.i < m.lessons.length) {
    const p = m.lessons[s.i];
    h += `<div class="card lesson"><span class="pill">${String(m.n).padStart(2, "0")} · ${esc(m.title)}</span><h2>${esc(L(p.t))}</h2>${fmt(L(p.b))}${p.fig && FIG[p.fig] ? `<div class="fig">${FIG[p.fig]()}</div>` : ""}${p.m ? `<div class="merk"><b class="h">${S.settings.lang === "en" ? "Remember" : "Merksatz"}</b>${fmt(L(p.m)).replace(/^<p>|<\/p>$/g, "")}</div>` : ""}</div>`;
    h += `<div class="btns">${s.i > 0 ? `<button class="btn ghost" data-a="lprev">Zurück</button>` : ""}<button class="btn" data-a="lnext">Weiter</button></div><div class="hint">Du kannst auch wischen</div>`;
  } else {
    const q = m.check; const done = s.picked != null;
    h += `<div style="margin-top:20px"><span class="pill">${S.settings.lang === "en" ? "Quick check" : "Kurze Kontrolle"}</span></div><div class="qtext">${esc(q.q)}</div>`;
    h += s.perm.map((oi, k) => { let c = ""; if (done) { if (oi === q.a) c = "ok"; else if (oi === s.picked) c = "no"; } return `<button class="opt ${c}" data-a="lpick" data-v="${oi}" ${done ? "disabled" : ""}><b>${"ABCD"[k]}</b>${esc(q.o[oi])}</button>`; }).join("");
    if (done) {
      const ok = s.picked === q.a;
      h += `<div class="card expl"><div class="h"><span style="color:${ok ? "var(--ok)" : "var(--bad)"}">${ok ? (S.settings.lang === "en" ? "Correct!" : "Richtig!") : (S.settings.lang === "en" ? "Not quite" : "Nicht ganz")}</span></div><div class="b">${fmt(L(q.x))}</div></div>`;
      h += `<button class="btn" data-a="ldone">Lektion abschließen · weiter zu den Fragen</button>`;
    }
  }
  return h + `</div>`;
}

function sQuiz() {
  const s = st.ses; const id = s.items[s.i]; const q = Q[id]; const m = MOD[q.n]; const done = s.picked != null;
  const bm = S.bm[id] && S.bm[id].on;
  let h = `<div style="--mc:${col(m.color)}"><div class="top"><button class="x" data-a="quit">${svg("x")}</button><span class="mid">Frage ${s.i + 1} von ${s.items.length}</span><button class="x" data-a="bm" style="color:var(--mc)" aria-label="Merken"><svg class="i" viewBox="0 0 24 24" style="fill:${bm ? "currentColor" : "none"}">${IC.bm}</svg></button></div><div class="prog"><i style="width:${(s.i + (done ? 1 : 0)) / s.items.length * 100}%"></i></div>`;
  h += `<div style="margin-top:16px"><span class="pill">${String(m.n).padStart(2, "0")} · ${esc(m.short)}</span></div><div class="qtext">${esc(q.q)}</div>`;
  h += s.perm[s.i].map((oi, k) => { let c = ""; if (done) { if (oi === q.a) c = "ok"; else if (oi === s.picked) c = "no"; } return `<button class="opt ${c}" data-a="qpick" data-v="${oi}" ${done ? "disabled" : ""}><b>${"ABCD"[k]}</b>${esc(q.o[oi])}</button>`; }).join("");
  if (done) {
    const ok = s.picked === q.a;
    h += `<div class="card expl"><div class="h"><span style="color:${ok ? "var(--ok)" : "var(--bad)"}">${ok ? (S.settings.lang === "en" ? "Correct!" : "Richtig!") : (S.settings.lang === "en" ? "Wrong" : "Leider falsch")}</span>${langToggle()}</div><div class="b">${fmt(L(q.x))}</div>${moreBox(q)}</div>`;
    h += `<button class="btn" data-a="qnext">${s.i + 1 < s.items.length ? "Weiter" : "Fertig"}</button>`;
    if (st.more) h += moreSheet(q);
  }
  return h + `</div>`;
}
function sQuizEnd() {
  const s = st.ses; const p = Math.round(s.right / s.items.length * 100);
  return `<div class="top"><button class="x" data-a="quit">${svg("x")}</button><span class="mid">${esc(s.title)}</span><span style="width:30px"></span></div><div class="result"><div class="big" style="color:${p >= PASS ? "var(--mint)" : "var(--rose)"}">${p} %</div><div class="muted">${s.right} von ${s.items.length} richtig</div></div>${s.items.some(id => S.q[id] && S.q[id].ok === false) ? `<button class="btn" data-a="redo" style="--mc:var(--rot)">Falsche nochmal üben</button>` : ""}<button class="btn ghost" data-a="quit">Zurück</button>`;
}

function fmtTime(ms) { ms = Math.max(0, ms); const s = Math.floor(ms / 1000); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); }
function sExam() {
  const s = st.ses; if (s.done) return sExamEnd();
  const id = s.items[s.i]; const q = Q[id]; const m = MOD[q.n]; const a = s.ans[id];
  const left = s.limit ? s.limit - (now() - s.start) : 0;
  let h = `<div style="--mc:var(--rose)"><div class="top"><button class="x" data-a="examquit">${svg("x")}</button><span class="mid">Frage ${s.i + 1} von ${s.items.length}</span><span class="mid timer" id="tmr">${s.limit ? fmtTime(left) : ""}</span></div><div class="prog"><i style="width:${Object.keys(s.ans).length / s.items.length * 100}%"></i></div>`;
  h += `<div style="margin-top:16px"><span class="pill" style="--mc:${col(m.color)}">${String(m.n).padStart(2, "0")} · ${esc(m.short)}</span></div><div class="qtext">${esc(q.q)}</div>`;
  h += s.perm[s.i].map((oi, k) => `<button class="opt ${a === oi ? "pick" : ""}" data-a="epick" data-v="${oi}"><b>${"ABCD"[k]}</b>${esc(q.o[oi])}</button>`).join("");
  const last = s.i + 1 === s.items.length;
  h += `<div class="btns">${s.i > 0 ? `<button class="btn ghost" data-a="eprev">Zurück</button>` : ""}<button class="btn" data-a="${last ? "esubmit" : "enext"}">${last ? "Abgeben" : "Weiter"}</button></div>`;
  h += `<div class="hint">${Object.keys(s.ans).length} von ${s.items.length} beantwortet${last ? "" : ` · <a href="#" data-a="esubmit" style="color:var(--mu)">vorzeitig abgeben</a>`}</div>`;
  return h + `</div>`;
}
function sExamEnd() {
  const s = st.ses; const r = s.result;
  let h = `<div class="top"><button class="x" data-a="quit">${svg("x")}</button><span class="mid">Probeprüfung</span><span style="width:30px"></span></div>`;
  h += `<div class="result"><div class="big" style="color:${r.score >= PASS ? "var(--mint)" : "var(--rose)"}">${r.score} %</div><div class="muted">${r.right} von ${s.items.length} richtig · ${r.score >= PASS ? "bestanden" : `bestanden ab ${PASS} %`} · ${fmtTime(r.time)}</div></div>`;
  h += `<div class="sec">Nach Modul</div><div class="card" style="padding:6px 14px">` + Object.entries(r.mods).sort((a, b) => a[0] - b[0]).map(([n, v]) => { const m = MOD[n]; const p = Math.round(v.r / v.t * 100); return `<div class="mrow"><span class="n">${String(n).padStart(2, "0")} · ${esc(m.short)}</span><span class="bar"><i style="width:${p}%;background:${col(m.color)}"></i></span><span class="p">${v.r}/${v.t}</span></div>`; }).join("") + `</div>`;
  const wrong = s.items.filter(id => s.ans[id] !== Q[id].a);
  if (wrong.length) {
    h += `<button class="btn" data-a="redoexam" style="--mc:var(--rot)">Falsche (${wrong.length}) mit Erklärung üben</button>`;
    h += `<div class="sec">Falsch beantwortet</div>` + wrong.map(id => { const q = Q[id]; return `<div class="card pad" style="margin-top:8px"><div style="font-weight:600;font-size:14.5px">${esc(q.q)}</div><div class="small" style="margin-top:6px;color:var(--ok)">✓ ${esc(q.o[q.a])}</div>${s.ans[id] != null ? `<div class="small" style="color:var(--bad)">✗ ${esc(q.o[s.ans[id]])}</div>` : `<div class="small muted">nicht beantwortet</div>`}</div>`; }).join("");
  }
  h += `<button class="btn ghost" data-a="quit">Fertig</button>`;
  return h;
}
function submitExam() {
  const s = st.ses; let right = 0; const mods = {};
  s.items.forEach(id => { const q = Q[id]; const ok = s.ans[id] === q.a; if (ok) right++; const x = mods[q.n] || (mods[q.n] = { r: 0, t: 0 }); x.t++; if (ok) x.r++; if (s.ans[id] != null) { grade(S.q, id, ok); bump("q"); } });
  const score = Math.round(right / s.items.length * 100);
  s.result = { right, score, mods, time: now() - s.start }; s.done = true;
  S.exams.push({ ts: now(), n: s.items.length, score }); save(); render(); scrollTop();
}

function sCards() {
  const s = st.ses;
  if (s.i >= s.items.length) return `<div class="top"><button class="x" data-a="quit">${svg("x")}</button><span class="mid">${esc(s.title)}</span><span style="width:30px"></span></div><div class="result"><div class="big" style="color:var(--rose)">${s.known}/${s.items.length}</div><div class="muted">gewusst · die anderen kommen bald wieder</div></div><button class="btn" data-a="quit" style="--mc:var(--rose)">Fertig</button>`;
  const id = s.items[s.i], c = CARD[id], m = MOD[c.n];
  let h = `<div style="--mc:${col(m.color)}"><div class="top"><button class="x" data-a="quit">${svg("x")}</button><span class="mid">Karte ${s.i + 1} von ${s.items.length}</span>${langToggle()}</div><div class="prog"><i style="width:${s.i / s.items.length * 100}%"></i></div>`;
  h += `<div class="flash ${s.turned ? "turn" : ""}" data-a="flip"><div class="in"><div class="face front"><span class="pill tag">${String(m.n).padStart(2, "0")} · ${esc(m.short)}</span><div class="w">${esc(c.f)}</div><div class="d">Tippen zum Umdrehen</div></div><div class="face back"><div class="w">${fmt(c.b).replace(/^<p>|<\/p>$/g, "")}</div>${c.x ? `<div class="d">${fmt(L(c.x)).replace(/^<p>|<\/p>$/g, "")}</div>` : ""}</div></div></div>`;
  h += s.turned ? `<div class="btns"><button class="btn ghost" data-a="cno">Nochmal</button><button class="btn" data-a="cyes">Gewusst</button></div>` : `<button class="btn" data-a="flip">Umdrehen</button>`;
  return h + `</div>`;
}

// ---------- Abbildungen in Lektionen ----------
const FIG = {
  handshake() {
    const arr = (y, d, lab) => `<line x1="${d > 0 ? 70 : 250}" y1="${y}" x2="${d > 0 ? 246 : 74}" y2="${y}" stroke="var(--mc)" stroke-width="2.4" marker-end="url(#ah)"/><text x="160" y="${y - 7}" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--mc)">${lab}</text>`;
    return `<svg viewBox="0 0 320 150"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--mc)"/></marker></defs><rect x="8" y="10" width="54" height="130" rx="14" fill="var(--sf2)"/><rect x="258" y="10" width="54" height="130" rx="14" fill="var(--sf2)"/><text x="35" y="78" text-anchor="middle" font-size="12" font-weight="600" fill="var(--tx)">Client</text><text x="285" y="78" text-anchor="middle" font-size="12" font-weight="600" fill="var(--tx)">Server</text>${arr(40, 1, "1 · SYN")}${arr(80, -1, "2 · SYN/ACK")}${arr(120, 1, "3 · ACK")}</svg>`;
  },
  phases() {
    const P = ["Recon", "Scanning", "Gaining Access", "Maintaining Access", "Clearing Tracks"];
    return `<svg viewBox="0 0 320 210">${P.map((p, i) => `<rect x="${10 + i * 14}" y="${8 + i * 40}" width="${300 - i * 28}" height="32" rx="10" fill="var(--mc)" fill-opacity="${.85 - i * .13}"/><text x="160" y="${29 + i * 40}" text-anchor="middle" font-size="13" font-weight="650" fill="var(--on)">${i + 1} · ${p}</text>`).join("")}</svg>`;
  },
  cia() {
    return `<svg viewBox="0 0 320 190"><path d="M160 18 L292 172 L28 172 Z" fill="var(--mc)" fill-opacity=".14" stroke="var(--mc)" stroke-width="2.5" stroke-linejoin="round"/><text x="160" y="12" text-anchor="middle" font-size="13" font-weight="650" fill="var(--tx)" dy="0">Confidentiality</text><text x="300" y="188" text-anchor="end" font-size="13" font-weight="650" fill="var(--tx)">Availability</text><text x="20" y="188" font-size="13" font-weight="650" fill="var(--tx)">Integrity</text><text x="160" y="125" text-anchor="middle" font-size="22" font-weight="700" fill="var(--mc)">CIA</text></svg>`;
  },
  flags() {
    const F = ["URG", "ACK", "PSH", "RST", "SYN", "FIN"];
    return `<svg viewBox="0 0 320 70">${F.map((f, i) => `<rect x="${6 + i * 52}" y="12" width="46" height="46" rx="12" fill="var(--mc)" fill-opacity="${["SYN", "ACK", "RST", "FIN"].includes(f) ? .9 : .3}"/><text x="${29 + i * 52}" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on)">${f}</text>`).join("")}</svg>`;
  }
};

// ---------- Rendern ----------
function scrollTop() { window.scrollTo(0, 0); }
function toast(t) { st.toast = t; render(); setTimeout(() => { st.toast = ""; render(); }, 1800); }
function render() {
  const keep = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.in;
  let h;
  if (st.ses) {
    const s = st.ses;
    h = `<div class="page full">` + (s.type === "lesson" ? sLesson() : s.type === "quiz" ? (s.end ? sQuizEnd() : sQuiz()) : s.type === "exam" ? sExam() : sCards()) + `</div>`;
  } else {
    let body;
    const v = st.view;
    if (v && v.k === "mod") body = pModDetail(v.n);
    else if (v && v.k === "fort") body = pFort();
    else if (v && v.k === "free") body = pFree();
    else if (v && v.k === "examsetup") body = pExamSetup();
    else if (v && v.k === "set") body = pSettings(v.s);
    else body = { lernweg: pLernweg, module: pModule, karten: pKarten, spick: pSpick, mehr: pMehr }[st.tab]();
    h = `<div class="page">${body}</div>` + tabs();
  }
  if (st.toast) h += `<div class="toast">${esc(st.toast)}</div>`;
  app.innerHTML = h;
  if (keep) { const el = app.querySelector(`[data-in="${keep}"]`); if (el) { el.focus(); const l = el.value.length; try { el.setSelectionRange(l, l); } catch (e) {} } }
}

let tickT = null;
function tick() {
  clearInterval(tickT);
  tickT = setInterval(() => {
    const s = st.ses; if (!s || s.type !== "exam" || s.done) { clearInterval(tickT); return; }
    if (!s.limit) return;
    const left = s.limit - (now() - s.start);
    const el = document.getElementById("tmr"); if (el) el.textContent = fmtTime(left);
    if (left <= 0) { clearInterval(tickT); submitExam(); }
  }, 1000);
}

// ---------- Aktionen ----------
function go(view) { st.view = view; render(); scrollTop(); }
const A = {
  tab(d) { st.tab = d.k; st.view = null; render(); scrollTop(); },
  "tab-spick"() { A.tab({ k: "spick" }); }, "tab-module"() { A.tab({ k: "module" }); },
  back() { st.view = null; render(); scrollTop(); },
  fort() { go({ k: "fort" }); }, free() { go({ k: "free" }); }, examsetup() { go({ k: "examsetup" }); },
  "set-theme"() { go({ k: "set", s: "theme" }); }, "set-lang"() { go({ k: "set", s: "lang" }); }, "set-goal"() { go({ k: "set", s: "goal" }); }, "set-acc"() { go({ k: "set", s: "acc" }); },
  settheme(d) { S.settings.theme = d.v; S.settings.ts = now(); save(); applyTheme(); render(); },
  setlang(d) { S.settings.lang = d.v; S.settings.ts = now(); save(); render(); },
  lang(d) { A.setlang(d); },
  setgoal(d) { S.settings.goal = +d.v; S.settings.ts = now(); save(); render(); },
  mod(d) { go({ k: "mod", n: +d.n }); },
  lesson(d) { startLesson(+d.n); },
  modq(d) { const m = MOD[+d.n]; startQuiz(weakFirst(m.qs).slice(0, 15), m.title, m.color); },
  modcards(d) { const n = +d.n; startCards([...shuffle(dueCards(n)), ...newCards(n)].slice(0, Math.max(S.settings.goal, 20)), MOD[n].title); },
  cardsdue() { const due = shuffle(dueCards()); startCards(due.length ? due.slice(0, 60) : newCards().slice(0, S.settings.goal), "Karteikarten"); },
  newq() { const cur = currentMod(); const ids = C.modules.filter(m => m.has && (S.lessons[m.n] || (cur && m.n === cur.n))).flatMap(m => m.qs.filter(id => !S.q[id])); startQuiz(ids.slice(0, 10), "Neue Fragen"); },
  review() { const q = shuffle(dueQs()); if (q.length) startQuiz(q.slice(0, 30), "Wiederholung", "rose"); else if (dueCards().length) A.cardsdue(); else toast("Gerade ist nichts fällig"); },
  wrong() { startQuiz(shuffle(wrongQs()).slice(0, 30), "Fehlerstapel", "rot"); },
  bms() { startQuiz(bmQs(), "Lesezeichen", "stahl"); },
  pickmod(d) { st.pick.mods[d.n] = !st.pick.mods[d.n]; render(); },
  pickcount(d) { st.pick.count = +d.v; render(); },
  freego() { const ids = C.modules.filter(m => st.pick.mods[m.n]).flatMap(m => m.qs); startQuiz(shuffle(ids).slice(0, st.pick.count), "Freies Üben"); },
  excount(d) { st.examCfg.count = +d.v; render(); }, extime(d) { st.examCfg.timed = d.v === "1"; render(); },
  exstart() { startExam(); },
  noop() {},
  quit() { if (st.back) { st.ses = st.back; st.back = null; render(); return; } st.ses = null; clearInterval(tickT); render(); scrollTop(); },
  async examquit() { if (await confirmQuit()) A.quit(); },
  // Lektion
  lnext() { const s = st.ses, m = MOD[s.n]; if (s.i + 1 < m.lessons.length + (m.check ? 1 : 0)) { s.i++; render(); scrollTop(); } else A.ldone(); },
  lprev() { if (st.ses.i > 0) { st.ses.i--; render(); scrollTop(); } },
  lpick(d) { st.ses.picked = +d.v; render(); },
  ldone() { const n = st.ses.n; S.lessons[n] = now(); save(); if (st.back) return A.quit(); const m = MOD[n]; if (m.qs.length) startQuiz(weakFirst(m.qs).slice(0, 15), m.title, m.color); else A.quit(); },
  // Fragen
  qpick(d) { const s = st.ses; if (s.picked != null) return; s.picked = +d.v; const id = s.items[s.i]; const ok = s.picked === Q[id].a; if (ok) s.right++; grade(S.q, id, ok); bump("q"); save(); render(); },
  more() { st.more = !st.more; st.moreShown = false; render(); if (st.more) st.moreShown = true; },
  morelesson(d) { const n = +d.n, i = +d.i; st.more = false; st.back = st.ses; st.ses = { type: "lesson", n, i, picked: null, perm: MOD[n].check ? shuffle(MOD[n].check.o.map((_, k) => k)) : null }; render(); scrollTop(); },
  qnext() { st.more = false; const s = st.ses; if (s.i + 1 < s.items.length) { s.i++; s.picked = null; render(); scrollTop(); } else { s.end = true; render(); scrollTop(); } },
  redo() { const s = st.ses; startQuiz(s.items.filter(id => S.q[id] && S.q[id].ok === false), "Falsche nochmal", "rot"); },
  bm() { const id = st.ses.items[st.ses.i]; const on = !(S.bm[id] && S.bm[id].on); S.bm[id] = { on, ts: now() }; save(); render(); toast(on ? "Gemerkt" : "Lesezeichen entfernt"); },
  // Prüfung
  epick(d) { const s = st.ses; s.ans[s.items[s.i]] = +d.v; render(); },
  enext() { st.ses.i++; render(); scrollTop(); }, eprev() { st.ses.i--; render(); scrollTop(); },
  async esubmit() { const s = st.ses; const open = s.items.length - Object.keys(s.ans).length; if (open && !(await ask("Prüfung abgeben?", `${open} ${open === 1 ? "Frage ist" : "Fragen sind"} noch offen.`, "Abgeben", false, "Weiter prüfen"))) return; submitExam(); },
  redoexam() { const s = st.ses; startQuiz(s.items.filter(id => s.ans[id] !== Q[id].a), "Falsche aus der Prüfung", "rot"); },
  // Karten
  flip() { st.ses.turned = !st.ses.turned; render(); },
  cyes() { cardGrade(true); }, cno() { cardGrade(false); },
  async resetall() {
    const wo = st.user ? `Das gilt für dein Konto ${st.user.email} auf all deinen Geräten. Andere Konten bleiben unberührt.` : "Das gilt nur für dieses Gerät.";
    if (!(await ask("Fortschritt zurücksetzen?", `Gelöscht werden gelesene Lektionen, beantwortete Fragen, Karteikarten, Fehlerstapel, Lesezeichen, Serie und Probeprüfungen. Einstellungen bleiben.\n\n${wo}\n\nDas lässt sich nicht rückgängig machen.`, "Zurücksetzen", true))) return;
    // Die Zurücksetz-Marke gilt nur fürs angemeldete Konto. Ohne Anmeldung wird nur das Gerät geleert,
    // damit eine spätere Anmeldung den Fortschritt im Konto nicht löscht.
    S = Object.assign(blank(), { settings: S.settings, resetTs: st.user ? now() : 0 }); st.ses = null; st.view = null;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    if (st.user && sb) await push();
    render(); scrollTop(); toast("Fortschritt zurückgesetzt");
  },
  // Konto
  authmode() { st.authMode = st.authMode === "signup" ? "login" : "signup"; st.authErr = ""; st.authInfo = ""; render(); },
  async logout() {
    // Erst den letzten Stand hochladen, dann das Gerät leeren, damit das nächste Konto nicht fremden Fortschritt übernimmt.
    clearTimeout(saveT); await push();
    await sb.auth.signOut(); st.user = null; st.syncMsg = ""; st.authMode = "login";
    const keep = S.settings; S = blank(); S.settings = keep;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    render(); toast("Abgemeldet. Dein Fortschritt bleibt im Konto gespeichert.");
  },
  async syncnow() { await pull(); render(); toast(st.syncErr ? "Sync fehlgeschlagen" : "Synchronisiert"); }
};
function confirmQuit() { return ask("Prüfung abbrechen?", "Deine Antworten gehen verloren.", "Prüfung abbrechen", true, "Weiter prüfen"); }
// Eigenes Bestätigungsfenster im Stil der App (statt des Browser-Fensters). Liefert true/false.
function ask(title, text, ok, danger, no) {
  return new Promise(res => {
    const w = document.createElement("div");
    w.innerHTML = `<div class="sheetbg" data-r="0"></div><div class="sheet anim ask" role="dialog" aria-modal="true"><button class="grab" data-r="0" aria-label="Schließen"></button><div class="sh"><b>${esc(title)}</b></div><div class="sb">${text.split("\n\n").map(t => `<p>${esc(t)}</p>`).join("")}<div class="btns"><button class="btn ghost" data-r="0">${esc(no || "Abbrechen")}</button><button class="btn${danger ? " danger" : ""}" data-r="1">${esc(ok)}</button></div></div></div>`;
    const done = v => { document.removeEventListener("keydown", key, true); w.remove(); res(v); };
    const key = e => { if (e.key === "Escape") { e.stopPropagation(); done(false); } };
    w.addEventListener("click", e => { const b = e.target.closest("[data-r]"); if (b) done(b.dataset.r === "1"); });
    document.addEventListener("keydown", key, true);
    document.body.appendChild(w); w.querySelector('[data-r="1"]').focus();
  });
}
function cardGrade(ok) { const s = st.ses; const id = s.items[s.i]; grade(S.c, id, ok); bump("c"); if (ok) s.known++; else s.items.push(id); save(); s.i++; s.turned = false; render(); }

app.addEventListener("click", e => {
  const el = e.target.closest("[data-a]"); if (!el || el.disabled) return;
  e.preventDefault();
  const f = A[el.dataset.a]; if (f) f(el.dataset);
});
app.addEventListener("input", e => { if (e.target.dataset.in === "q") { st.q = e.target.value; render(); } });
app.addEventListener("submit", async e => {
  e.preventDefault();
  if (e.target.dataset.f === "login") {
    const f = new FormData(e.target); st.authEmail = String(f.get("email")).trim(); S.resetTs = 0; st.authBusy = true; st.authErr = ""; st.authInfo = ""; render();
    const { error } = await sb.auth.signInWithPassword({ email: String(f.get("email")).trim(), password: String(f.get("pw")) });
    st.authBusy = false; st.authErr = error ? "Anmeldung fehlgeschlagen. E-Mail oder Passwort prüfen." : ""; render();
  }
  if (e.target.dataset.f === "signup") {
    const f = new FormData(e.target); const pw = String(f.get("pw")); st.authEmail = String(f.get("email")).trim();
    st.authErr = ""; st.authInfo = "";
    if (pw !== String(f.get("pw2"))) { st.authErr = "Die Passwörter stimmen nicht überein."; render(); return; }
    S.resetTs = 0; st.authBusy = true; render();
    const { data, error } = await sb.auth.signUp({ email: String(f.get("email")).trim(), password: pw, options: { emailRedirectTo: location.origin + location.pathname } });
    st.authBusy = false;
    if (error) {
      const m = (error.message || "").toLowerCase();
      st.authErr = m.includes("already") ? "Für diese E-Mail gibt es schon ein Konto. Bitte melde dich an."
        : m.includes("not allowed") || m.includes("disabled") ? "Neue Konten können gerade nicht angelegt werden."
        : m.includes("password") ? "Das Passwort ist zu schwach. Bitte nimm mindestens 8 Zeichen."
        : m.includes("rate") ? "Zu viele Versuche. Bitte später nochmal probieren."
        : "Konto konnte nicht angelegt werden: " + error.message;
    } else if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      st.authErr = "Für diese E-Mail gibt es schon ein Konto. Bitte melde dich an."; st.authMode = "login";
    } else if (!data.session) {
      st.authInfo = "Fast geschafft: Bitte bestätige den Link in der E-Mail, die wir dir geschickt haben. Danach hier anmelden.";
      st.authMode = "login";
    }
    render();
  }
});
// Wischen in Lektion und Karten
let tx0 = null, ty0 = null;
app.addEventListener("touchstart", e => { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; }, { passive: true });
app.addEventListener("touchend", e => {
  if (tx0 == null || !st.ses) return; const dx = e.changedTouches[0].clientX - tx0, dy = e.changedTouches[0].clientY - ty0; tx0 = null;
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  const s = st.ses;
  if (s.type === "lesson") { const m = MOD[s.n]; if (dx < 0 && s.i < m.lessons.length) A.lnext(); else if (dx > 0) A.lprev(); }
  if (s.type === "cards" && s.turned) cardGrade(dx > 0);
}, { passive: true });
// Tastatur (PC)
document.addEventListener("keydown", e => {
  if (!st.ses || /INPUT|TEXTAREA/.test((e.target || {}).tagName)) return; const s = st.ses;
  if (st.more) { if (e.key === "Escape") A.more(); return; }
  if (s.type === "lesson") { if (e.key === "ArrowRight") A.lnext(); if (e.key === "ArrowLeft") A.lprev(); }
  if ((s.type === "quiz" || s.type === "exam") && /^[1-4a-d]$/i.test(e.key)) { const k = "1234".includes(e.key) ? +e.key - 1 : "abcd".indexOf(e.key.toLowerCase()); const b = app.querySelectorAll(".opt")[k]; if (b && !b.disabled) b.click(); }
  if (e.key === "Enter") { const b = app.querySelector('[data-a="qnext"],[data-a="enext"],[data-a="lnext"],[data-a="ldone"]'); if (b) b.click(); }
  if (s.type === "cards" && e.key === " ") { e.preventDefault(); A.flip(); }
});

C.dbg = { Q, startQuiz, st: () => st };
render();
})();
