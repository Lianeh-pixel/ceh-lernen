/* Die 20 Module von CEH v13 (offizielle Modulnamen). Inhalte: eigene Lektionen und Übungsfragen,
   keine Original-Prüfungsfragen. Jede Moduldatei (mXX.js) ruft CEH.add(nr, {...}) auf. */
window.CEH = {
  modules: [
    { n: 1,  title: "Introduction to Ethical Hacking", short: "Intro", color: "blau", icon: "intro", art: "net" },
    { n: 2,  title: "Footprinting & Reconnaissance", short: "Footprinting", color: "cyan", icon: "foot", art: "scan" },
    { n: 3,  title: "Scanning Networks", short: "Scanning", color: "rose", icon: "scan", art: "scan" },
    { n: 4,  title: "Enumeration", short: "Enumeration", color: "mint", icon: "enum", art: "bars" },
    { n: 5,  title: "Vulnerability Analysis", short: "Vulnerability", color: "rot", icon: "vuln", art: "net" },
    { n: 6,  title: "System Hacking", short: "System Hacking", color: "stahl", icon: "sys", art: "lock" },
    { n: 7,  title: "Malware Threats", short: "Malware", color: "rose", icon: "mal", art: "wave" },
    { n: 8,  title: "Sniffing", short: "Sniffing", color: "cyan", icon: "sniff", art: "term" },
    { n: 9,  title: "Social Engineering", short: "Social Eng.", color: "mint", icon: "social", art: "wave" },
    { n: 10, title: "Denial-of-Service", short: "DoS", color: "rot", icon: "dos", art: "bars" },
    { n: 11, title: "Session Hijacking", short: "Session Hijacking", color: "blau", icon: "session", art: "net" },
    { n: 12, title: "Evading IDS, Firewalls & Honeypots", short: "IDS & Firewalls", color: "stahl", icon: "fw", art: "lock" },
    { n: 13, title: "Hacking Web Servers", short: "Web Servers", color: "cyan", icon: "server", art: "term" },
    { n: 14, title: "Hacking Web Applications", short: "Web Apps", color: "blau", icon: "web", art: "net" },
    { n: 15, title: "SQL Injection", short: "SQL Injection", color: "rose", icon: "sql", art: "term" },
    { n: 16, title: "Hacking Wireless Networks", short: "Wireless", color: "cyan", icon: "wifi", art: "scan" },
    { n: 17, title: "Hacking Mobile Platforms", short: "Mobile", color: "mint", icon: "mobile", art: "bars" },
    { n: 18, title: "IoT & OT Hacking", short: "IoT & OT", color: "rot", icon: "iot", art: "net" },
    { n: 19, title: "Cloud Computing", short: "Cloud", color: "blau", icon: "cloud", art: "wave" },
    { n: 20, title: "Cryptography", short: "Cryptography", color: "stahl", icon: "crypto", art: "lock" }
  ],
  data: {},
  add: function (n, d) { this.data[n] = d; },
  whys: {},
  why: function (n, arr) { this.whys[n] = arr; },
  extra: {},
  more: function (n, arr) { (this.extra[n] = this.extra[n] || []).push.apply(this.extra[n], arr); },
  /* Zusatz-Lektionen (lNN.js): at = Position in den ursprünglichen Lektionen, Karten werden hinten angehängt (IDs bleiben stabil). */
  lx: function (n, ls, cs) {
    const d = this.data[n]; const o = d.lessons || []; const out = [];
    for (let i = 0; i <= o.length; i++) { ls.filter(l => Math.min(l.at, o.length) === i).forEach(l => out.push(l)); if (i < o.length) out.push(o[i]); }
    d.lessons = out; if (cs) d.cards = (d.cards || []).concat(cs);
  },
  cheats: []
};
