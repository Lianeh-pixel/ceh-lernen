CEH.add(11, {
  lessons: [
    { t: { de: "Sitzungen übernehmen", en: "Taking over sessions" },
      b: { de: "Beim **Session Hijacking** übernimmt der Angreifer eine bereits authentifizierte Sitzung. Er muss das Passwort nicht kennen.\n\n- **Aktiv**: Sitzung übernehmen und selbst handeln.\n- **Passiv**: nur mitlesen.\n- **Network Level**: TCP/UDP-Sitzungen (Sequenznummern).\n- **Application Level**: Web-Sitzungen (Session-ID, Cookies).",
          en: "In **session hijacking** the attacker takes over an already authenticated session without knowing the password.\n\n- **Active**: take over and act.\n- **Passive**: only eavesdrop.\n- **Network level**: TCP/UDP sessions (sequence numbers).\n- **Application level**: web sessions (session ID, cookies)." } },
    { t: { de: "Web-Sitzungen", en: "Web sessions" },
      b: { de: "Wege zur **Session-ID**:\n- **Sniffing** (unverschlüsseltes HTTP)\n- **XSS**: Script liest `document.cookie`\n- **Session Fixation**: Angreifer gibt dem Opfer eine bekannte Session-ID vor; nach dem Login ist sie gültig\n- **Session Prediction**: vorhersagbare IDs erraten\n- **Man-in-the-Browser**: Trojaner im Browser verändert Transaktionen\n- **CRIME/BREACH**: Kompression verrät Geheimnisse\n- **Session Replay**: abgefangene Token erneut senden",
          en: "Ways to get the **session ID**:\n- **Sniffing** (unencrypted HTTP)\n- **XSS**: a script reads `document.cookie`\n- **Session fixation**: attacker sets a known session ID for the victim; it becomes valid after login\n- **Session prediction**: guessing predictable IDs\n- **Man-in-the-browser**: a trojan in the browser alters transactions\n- **CRIME/BREACH**: compression leaks secrets\n- **Session replay**: resending captured tokens" },
      m: { de: "Gegen Session Fixation: nach dem Login immer eine neue Session-ID vergeben.", en: "Against session fixation: always issue a new session ID after login." } },
    { t: { de: "TCP-Hijacking", en: "TCP hijacking" },
      b: { de: "Für TCP muss der Angreifer die **Sequenznummern** kennen oder erraten. Ablauf: Sitzung beobachten → Sequenznummer vorhersagen → Opfer ausschalten (z. B. DoS) → mit gefälschten Paketen einklinken.\n\n- **Blind Hijacking**: Angreifer sieht die Antworten nicht.\n- **RST Hijacking**: gefälschtes RST beendet Verbindungen.\n- **UDP Hijacking**: einfacher, da keine Sequenznummern.\n\nTools: **Ettercap, Bettercap, Hetty, Burp Suite** (Web), früher Hunt, T-Sight.",
          en: "For TCP the attacker must know or guess the **sequence numbers**. Steps: sniff the session → predict the sequence number → knock the victim offline (e.g. DoS) → inject spoofed packets.\n\n- **Blind hijacking**: the attacker can't see responses.\n- **RST hijacking**: a forged RST tears down connections.\n- **UDP hijacking**: easier because there are no sequence numbers.\n\nTools: **Ettercap, Bettercap, Hetty, Burp Suite** (web), historically Hunt, T-Sight." } },
    { t: { de: "Schutz", en: "Defenses" },
      b: { de: "- Überall **HTTPS/TLS**, dazu **HSTS**.\n- Cookies mit **Secure**, **HttpOnly** (kein Zugriff per JavaScript) und **SameSite**.\n- Lange, zufällige Session-IDs, nach Login neu erzeugen, kurze Ablaufzeiten, Logout beendet die Sitzung serverseitig.\n- **IPsec** auf Netzwerkebene, verschlüsselte Protokolle (SSH statt Telnet).\n- Zufällige TCP-Sequenznummern.",
          en: "- **HTTPS/TLS** everywhere, plus **HSTS**.\n- Cookies with **Secure**, **HttpOnly** (no JavaScript access) and **SameSite**.\n- Long random session IDs, regenerate after login, short timeouts, logout ends the session server-side.\n- **IPsec** at the network level, encrypted protocols (SSH instead of Telnet).\n- Randomized TCP sequence numbers." },
      m: { de: "HttpOnly schützt das Cookie vor XSS-Diebstahl.", en: "HttpOnly protects the cookie from XSS theft." } }
  ],
  check: { q: "An attacker sends a victim a link containing a session ID chosen by the attacker. After the victim logs in, the attacker uses that ID. What is this?", o: ["Session prediction", "Session fixation", "Session replay", "CSRF"], a: 1,
    x: { de: "Vorgegebene, bekannte ID = **Session Fixation**.", en: "A preset known ID = **session fixation**." } },
  questions: [
    { q: "Which cookie attribute prevents JavaScript from reading a session cookie?", o: ["Secure", "HttpOnly", "Domain", "Path"], a: 1, x: { de: "**HttpOnly** sperrt den Zugriff per `document.cookie`.", en: "**HttpOnly** blocks access via `document.cookie`." } },
    { q: "Which cookie attribute ensures the cookie is only sent over HTTPS?", o: ["Secure", "SameSite", "HttpOnly", "Expires"], a: 0, x: { de: "**Secure** = nur über TLS.", en: "**Secure** = only over TLS." } },
    { q: "What must an attacker predict to hijack a TCP session?", o: ["MAC address", "Sequence numbers", "TTL", "Window size only"], a: 1, x: { de: "Die **Sequenznummern** der Verbindung.", en: "The connection's **sequence numbers**." } },
    { q: "Why is UDP hijacking easier than TCP hijacking?", o: ["UDP is encrypted", "UDP has no sequence numbers or handshake", "UDP uses port 80", "UDP needs root"], a: 1, x: { de: "Keine Sequenznummern, kein Handshake.", en: "No sequence numbers, no handshake." } },
    { q: "A trojan modifies banking transactions inside the user's browser. This is…", o: ["Man-in-the-browser", "Session fixation", "Clickjacking", "Pharming"], a: 0, x: { de: "**Man-in-the-Browser**: Manipulation direkt im Browser.", en: "**Man-in-the-browser**: tampering inside the browser." } },
    { q: "What is the best defense against session fixation?", o: ["Longer passwords", "Regenerate the session ID after login", "Disable cookies", "Use UDP"], a: 1, x: { de: "Nach dem Login **neue Session-ID** vergeben.", en: "**Regenerate the session ID** after login." } },
    { q: "Hijacking where the attacker cannot see the target's responses is…", o: ["Blind hijacking", "Passive hijacking", "Replay", "Sniffing"], a: 0, x: { de: "**Blind Hijacking**: Pakete einschleusen ohne Antworten zu sehen.", en: "**Blind hijacking**: injecting without seeing replies." } },
    { q: "Which attack exploits TLS/HTTP compression to recover secrets like cookies?", o: ["CRIME", "Heartbleed", "POODLE", "Slowloris"], a: 0, x: { de: "**CRIME** (TLS-Kompression) bzw. BREACH (HTTP-Kompression).", en: "**CRIME** (TLS compression) or BREACH (HTTP compression)." } },
    { q: "Which XSS consequence directly leads to session hijacking?", o: ["Defacement", "Stealing the session cookie", "SQL error", "DNS change"], a: 1, x: { de: "Das Script schickt `document.cookie` an den Angreifer.", en: "The script sends `document.cookie` to the attacker." } },
    { q: "Which protocol protects sessions at the network layer?", o: ["IPsec", "Telnet", "FTP", "SNMPv1"], a: 0, x: { de: "**IPsec** schützt auf Netzwerkebene.", en: "**IPsec** protects at the network layer." } },
    { q: "Which header tells browsers to always use HTTPS for a site?", o: ["HSTS", "CSP", "X-Frame-Options", "CORS"], a: 0, x: { de: "**HSTS** (Strict-Transport-Security).", en: "**HSTS** (Strict-Transport-Security)." } }
  ],
  cards: [
    { f: "Session hijacking", b: "Taking over an authenticated session" },
    { f: "Session fixation", b: "Attacker presets a known session ID before login" },
    { f: "HttpOnly", b: "Cookie not readable by JavaScript" },
    { f: "Secure flag", b: "Cookie only sent over HTTPS" },
    { f: "SameSite", b: "Restricts cross-site cookie sending (CSRF defense)" },
    { f: "Blind hijacking", b: "Injecting without seeing responses" },
    { f: "Man-in-the-browser", b: "Trojan manipulates transactions in the browser" },
    { f: "CRIME / BREACH", b: "Compression side-channel attacks on TLS / HTTP" },
    { f: "TCP hijacking key", b: "Predict sequence numbers" },
    { f: "HSTS", b: "Forces browsers to use HTTPS" }
  ]
});
