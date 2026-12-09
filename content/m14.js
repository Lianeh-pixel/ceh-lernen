CEH.add(14, {
  lessons: [
    { t: { de: "OWASP Top 10 (2021)", en: "OWASP Top 10 (2021)" },
      b: { de: "Die bekannteste Liste der Web-Risiken:\n- **A01** Broken Access Control\n- **A02** Cryptographic Failures\n- **A03** Injection (inkl. XSS)\n- **A04** Insecure Design\n- **A05** Security Misconfiguration\n- **A06** Vulnerable and Outdated Components\n- **A07** Identification and Authentication Failures\n- **A08** Software and Data Integrity Failures\n- **A09** Security Logging and Monitoring Failures\n- **A10** Server-Side Request Forgery (SSRF)",
          en: "The best-known list of web risks:\n- **A01** Broken Access Control\n- **A02** Cryptographic Failures\n- **A03** Injection (incl. XSS)\n- **A04** Insecure Design\n- **A05** Security Misconfiguration\n- **A06** Vulnerable and Outdated Components\n- **A07** Identification and Authentication Failures\n- **A08** Software and Data Integrity Failures\n- **A09** Security Logging and Monitoring Failures\n- **A10** Server-Side Request Forgery (SSRF)" },
      m: { de: "Platz 1 seit 2021: Broken Access Control.", en: "Number 1 since 2021: broken access control." } },
    { t: { de: "Cross-Site Scripting (XSS)", en: "Cross-site scripting (XSS)" },
      b: { de: "Bei XSS läuft fremdes JavaScript im Browser des Opfers.\n- **Reflected**: Script steckt im Link und wird sofort zurückgegeben.\n- **Stored**: Script wird gespeichert (Kommentar, Profil) und trifft alle Besucher.\n- **DOM-based**: Fehler im clientseitigen JavaScript.\n\nTest: `<script>alert(1)</script>`. Schutz: **Output Encoding**, Eingaben prüfen, **Content Security Policy**, HttpOnly-Cookies.",
          en: "In XSS, foreign JavaScript runs in the victim's browser.\n- **Reflected**: the script is in the link and echoed back immediately.\n- **Stored**: the script is saved (comment, profile) and hits all visitors.\n- **DOM-based**: a flaw in client-side JavaScript.\n\nTest: `<script>alert(1)</script>`. Defense: **output encoding**, input validation, **Content Security Policy**, HttpOnly cookies." },
      m: { de: "Stored XSS ist am gefährlichsten: trifft jeden Besucher.", en: "Stored XSS is the most dangerous: it hits every visitor." } },
    { t: { de: "CSRF, SSRF und mehr", en: "CSRF, SSRF and more" },
      b: { de: "- **CSRF**: fremde Seite löst im Namen des angemeldeten Opfers eine Aktion aus. Schutz: **Anti-CSRF-Token**, SameSite-Cookies.\n- **SSRF**: Server wird gebracht, Anfragen an interne Ziele zu senden (z. B. Cloud-Metadaten `169.254.169.254`).\n- **Clickjacking**: unsichtbarer Rahmen über einem Knopf. Schutz: `X-Frame-Options`, CSP `frame-ancestors`.\n- **IDOR**: ID in der URL ändern und fremde Daten sehen.\n- **Command Injection**: `; ls` an Eingaben anhängen.\n- **XXE**: externe Entitäten in XML lesen lokale Dateien.\n- **File Inclusion**: LFI/RFI.\n- **Insecure Deserialization**.",
          en: "- **CSRF**: a foreign site triggers an action on behalf of the logged-in victim. Defense: **anti-CSRF tokens**, SameSite cookies.\n- **SSRF**: the server is made to send requests to internal targets (e.g. cloud metadata `169.254.169.254`).\n- **Clickjacking**: an invisible frame over a button. Defense: `X-Frame-Options`, CSP `frame-ancestors`.\n- **IDOR**: change an ID in the URL and see someone else's data.\n- **Command injection**: append `; ls` to inputs.\n- **XXE**: external entities in XML read local files.\n- **File inclusion**: LFI/RFI.\n- **Insecure deserialization**." } },
    { t: { de: "Tools & APIs", en: "Tools & APIs" },
      b: { de: "- **Burp Suite**: Proxy zum Abfangen und Ändern von Anfragen (Repeater, Intruder).\n- **OWASP ZAP**: freie Alternative.\n- **WPScan** für WordPress, **Nikto**, **sqlmap**.\n\nAPIs: REST/SOAP/GraphQL. Häufige Probleme: fehlende Autorisierung (BOLA), kein Rate Limiting, zu viele Daten in Antworten. **Webhooks** und **API-Keys** im Code sind Ziele.",
          en: "- **Burp Suite**: proxy to intercept and modify requests (Repeater, Intruder).\n- **OWASP ZAP**: free alternative.\n- **WPScan** for WordPress, **Nikto**, **sqlmap**.\n\nAPIs: REST/SOAP/GraphQL. Common problems: missing authorization (BOLA), no rate limiting, excessive data in responses. **Webhooks** and **API keys** in code are targets." } }
  ],
  check: { q: "A malicious script saved in a forum post runs for every visitor. Which XSS type?", o: ["Reflected", "Stored", "DOM-based", "Blind SQL"], a: 1,
    x: { de: "Gespeichert und für alle → **Stored XSS**.", en: "Saved and for everyone → **stored XSS**." } },
  questions: [
    { q: "Which item is ranked #1 in the OWASP Top 10 (2021)?", o: ["Injection", "Broken Access Control", "XSS", "SSRF"], a: 1, x: { de: "**A01: Broken Access Control**.", en: "**A01: Broken Access Control**." } },
    { q: "Which defense specifically prevents CSRF?", o: ["Anti-CSRF tokens", "HTTPS only", "Input length limits", "Antivirus"], a: 0, x: { de: "Ein zufälliges **Token** pro Formular.", en: "A random **token** per form." } },
    { q: "Changing ?invoice=1001 to ?invoice=1002 shows another customer's invoice. What is this?", o: ["IDOR", "XSS", "CSRF", "XXE"], a: 0, x: { de: "Direkter Objektzugriff ohne Prüfung = **IDOR**.", en: "Direct object access without checks = **IDOR**." } },
    { q: "Which header defends against clickjacking?", o: ["X-Frame-Options", "Set-Cookie", "Accept-Encoding", "ETag"], a: 0, x: { de: "**X-Frame-Options** bzw. CSP `frame-ancestors`.", en: "**X-Frame-Options** or CSP `frame-ancestors`." } },
    { q: "An attacker makes a web app fetch http://169.254.169.254/ to read cloud credentials. Which vulnerability?", o: ["SSRF", "CSRF", "LFI", "Clickjacking"], a: 0, x: { de: "Server fragt intern an → **SSRF**.", en: "The server requests internally → **SSRF**." } },
    { q: "Which attack uses XML external entities to read local files?", o: ["XXE", "XSS", "SSTI", "LDAP injection"], a: 0, x: { de: "**XXE** = XML External Entity.", en: "**XXE** = XML external entity." } },
    { q: "Appending '; cat /etc/passwd' to a ping form field tests for…", o: ["Command injection", "SQL injection", "CSRF", "Session fixation"], a: 0, x: { de: "Shell-Befehl anhängen = **Command Injection**.", en: "Appending a shell command = **command injection**." } },
    { q: "Which tool is an intercepting proxy widely used for web app testing?", o: ["Burp Suite", "Aircrack-ng", "Nessus", "Hashcat"], a: 0, x: { de: "**Burp Suite** (oder OWASP ZAP).", en: "**Burp Suite** (or OWASP ZAP)." } },
    { q: "Which XSS type is caused purely by client-side JavaScript manipulating the page?", o: ["Stored", "Reflected", "DOM-based", "Persistent"], a: 2, x: { de: "**DOM-based XSS** entsteht im Browser.", en: "**DOM-based XSS** happens in the browser." } },
    { q: "Including http://evil.com/shell.txt via a page parameter is…", o: ["Local file inclusion", "Remote file inclusion", "Directory listing", "CSRF"], a: 1, x: { de: "Fremde Datei aus dem Netz = **RFI**.", en: "A remote file from the internet = **RFI**." } },
    { q: "Which browser mechanism restricts which scripts may run on a page?", o: ["Content Security Policy", "CORS preflight", "HSTS", "Cookie Path"], a: 0, x: { de: "**CSP** erlaubt nur bestimmte Script-Quellen.", en: "**CSP** allows only specific script sources." } },
    { q: "Which tool scans WordPress sites for vulnerable plugins?", o: ["WPScan", "Nmap -O", "Ettercap", "Recon-ng"], a: 0, x: { de: "**WPScan**.", en: "**WPScan**." } },
    { q: "The best general defense against XSS is…", o: ["Output encoding", "Longer session IDs", "Disabling HTTPS", "Port knocking"], a: 0, x: { de: "Ausgaben **kodieren** (HTML-Escaping), dazu CSP.", en: "**Encode output** (HTML escaping), plus CSP." } }
  ],
  cards: [
    { f: "OWASP A01 (2021)", b: "Broken Access Control" },
    { f: "OWASP A03 (2021)", b: "Injection (includes XSS)" },
    { f: "OWASP A10 (2021)", b: "Server-Side Request Forgery (SSRF)" },
    { f: "Reflected / stored / DOM XSS", b: "In the link / saved on server / in client-side JS" },
    { f: "CSRF", b: "Forged request using the victim's session · defense: tokens, SameSite" },
    { f: "SSRF", b: "Server requests internal resources for the attacker" },
    { f: "IDOR", b: "Changing an object ID to access others' data" },
    { f: "XXE", b: "XML external entities read files / SSRF" },
    { f: "Clickjacking", b: "Invisible frame · defense: X-Frame-Options" },
    { f: "LFI vs. RFI", b: "Local file vs. remote file inclusion" },
    { f: "Burp Suite", b: "Intercepting proxy (Repeater, Intruder)" }
  ]
});
