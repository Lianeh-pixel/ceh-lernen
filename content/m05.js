CEH.add(5, {
  lessons: [
    { t: { de: "Schwachstellen verstehen", en: "Understanding vulnerabilities" },
      b: { de: "Eine **Schwachstelle (Vulnerability)** ist ein Fehler, den man ausnutzen kann, z. B. ein Softwarebug, eine Fehlkonfiguration oder ein schwaches Passwort.\n\n- **Threat**: mögliche Gefahr (z. B. Ransomware-Gruppe)\n- **Exploit**: Code/Methode, die die Schwachstelle ausnutzt\n- **Risk** = Wahrscheinlichkeit × Auswirkung\n- **Zero-Day**: Schwachstelle, für die es noch keinen Patch gibt",
          en: "A **vulnerability** is a flaw that can be exploited, e.g. a software bug, misconfiguration or weak password.\n\n- **Threat**: potential danger (e.g. a ransomware gang)\n- **Exploit**: code/method that abuses the vulnerability\n- **Risk** = likelihood × impact\n- **Zero-day**: a vulnerability with no patch available yet" },
      m: { de: "Zero-Day = der Hersteller hatte „null Tage“ Zeit zum Patchen.", en: "Zero-day = the vendor had \"zero days\" to patch." } },
    { t: { de: "CVE, CWE, CVSS, NVD", en: "CVE, CWE, CVSS, NVD" },
      b: { de: "- **CVE**: eindeutige Nummer für eine konkrete Schwachstelle, z. B. CVE-2021-44228 (Log4Shell). Verwaltet von MITRE.\n- **CWE**: Kategorie/Art des Fehlers, z. B. CWE-79 Cross-Site Scripting.\n- **CVSS**: Bewertung 0.0 bis 10.0. **v3.x**: None 0, Low 0.1–3.9, Medium 4.0–6.9, High 7.0–8.9, Critical 9.0–10.0. Gruppen: Base, Temporal, Environmental.\n- **NVD**: US-Datenbank (NIST), ergänzt CVEs um CVSS-Werte.",
          en: "- **CVE**: unique ID for a specific vulnerability, e.g. CVE-2021-44228 (Log4Shell). Run by MITRE.\n- **CWE**: category/type of weakness, e.g. CWE-79 cross-site scripting.\n- **CVSS**: score 0.0 to 10.0. **v3.x**: none 0, low 0.1–3.9, medium 4.0–6.9, high 7.0–8.9, critical 9.0–10.0. Metric groups: base, temporal, environmental.\n- **NVD**: US database (NIST) that adds CVSS scores to CVEs." },
      m: { de: "CVE = welche Lücke, CWE = welche Art Lücke, CVSS = wie schlimm.", en: "CVE = which flaw, CWE = which kind of flaw, CVSS = how bad." } },
    { t: { de: "Arten von Scans", en: "Types of assessments" },
      b: { de: "- **Authenticated (credentialed)** vs. **unauthenticated**: mit Zugangsdaten sieht der Scanner viel mehr (Patches, Konfiguration).\n- **Active** (sendet Pakete) vs. **passive** (liest nur mit).\n- **Internal** vs. **external**, **host-based** vs. **network-based**.\n- **Agent-based**: Software läuft auf dem Host.\n\nTools: **Nessus**, **OpenVAS**, **Qualys**, **Nikto** (Webserver), **Nuclei**.",
          en: "- **Authenticated (credentialed)** vs. **unauthenticated**: with credentials the scanner sees much more (patches, configuration).\n- **Active** (sends packets) vs. **passive** (only listens).\n- **Internal** vs. **external**, **host-based** vs. **network-based**.\n- **Agent-based**: software runs on the host.\n\nTools: **Nessus**, **OpenVAS**, **Qualys**, **Nikto** (web servers), **Nuclei**." } },
    { t: { de: "Ablauf & Ergebnisse", en: "Lifecycle & results" },
      b: { de: "Lebenszyklus: **Pre-Assessment** (Ziele, Inventar) → **Vulnerability Assessment** (scannen) → **Risk Assessment** (bewerten) → **Remediation** (beheben) → **Verification** (nachprüfen) → **Monitoring**.\n\nErgebnisse kritisch prüfen:\n- **False Positive**: Scanner meldet Lücke, die es nicht gibt.\n- **False Negative**: echte Lücke wird nicht gemeldet (gefährlicher!).\n- **True Positive / True Negative**: korrekt.",
          en: "Lifecycle: **pre-assessment** (scope, inventory) → **vulnerability assessment** (scan) → **risk assessment** (rate) → **remediation** (fix) → **verification** (re-test) → **monitoring**.\n\nReview results critically:\n- **False positive**: scanner reports a flaw that doesn't exist.\n- **False negative**: a real flaw is missed (more dangerous!).\n- **True positive / true negative**: correct." },
      m: { de: "False Negative ist am gefährlichsten: Man fühlt sich sicher, ist es aber nicht.", en: "False negatives are the most dangerous: you feel safe but aren't." } }
  ],
  check: { q: "A CVSS v3 base score of 9.8 falls into which severity rating?", o: ["Medium", "High", "Critical", "Low"], a: 2,
    x: { de: "9.0 bis 10.0 = **Critical**.", en: "9.0 to 10.0 = **critical**." } },
  questions: [
    { q: "What does a CVE identifier describe?", o: ["A category of weakness", "A specific publicly known vulnerability", "A severity score", "A patch"], a: 1, x: { de: "CVE = **konkrete** bekannte Schwachstelle. Die Kategorie wäre CWE.", en: "CVE = a **specific** known vulnerability. The category would be CWE." } },
    { q: "CWE-89 is an example of what?", o: ["A CVSS vector", "A weakness type (SQL injection)", "A malware family", "A Nessus plugin"], a: 1, x: { de: "CWE beschreibt Fehlerarten. **CWE-89 = SQL Injection**.", en: "CWE describes weakness types. **CWE-89 = SQL injection**." } },
    { q: "Which CVSS v3 range is rated 'High'?", o: ["4.0–6.9", "7.0–8.9", "9.0–10.0", "0.1–3.9"], a: 1, x: { de: "High = **7.0 bis 8.9**.", en: "High = **7.0 to 8.9**." } },
    { q: "Which CVSS metric group reflects characteristics that change over time, such as exploit availability?", o: ["Base", "Temporal", "Environmental", "Impact"], a: 1, x: { de: "**Temporal** (in v4: Threat) ändert sich mit der Zeit, z. B. ob ein Exploit existiert.", en: "**Temporal** (threat in v4) changes over time, e.g. exploit availability." } },
    { q: "A scanner reports a vulnerability that, after manual checking, doesn't exist. This is a…", o: ["True positive", "False positive", "False negative", "True negative"], a: 1, x: { de: "Falscher Alarm = **False Positive**.", en: "False alarm = **false positive**." } },
    { q: "Which result type is generally the most dangerous?", o: ["False positive", "False negative", "True positive", "True negative"], a: 1, x: { de: "Eine echte Lücke bleibt unentdeckt → **False Negative**.", en: "A real flaw goes undetected → **false negative**." } },
    { q: "Why is an authenticated scan usually more accurate?", o: ["It is faster", "It can inspect installed patches and local configuration", "It avoids all IDS alerts", "It uses UDP"], a: 1, x: { de: "Mit Zugangsdaten sieht der Scanner **Patches und Konfiguration** direkt auf dem System.", en: "With credentials the scanner sees **patches and configuration** directly on the host." } },
    { q: "Which tool is a widely used commercial vulnerability scanner by Tenable?", o: ["Nessus", "Nikto", "Hydra", "Wireshark"], a: 0, x: { de: "**Nessus** von Tenable. OpenVAS ist die freie Alternative.", en: "**Nessus** by Tenable. OpenVAS is the free alternative." } },
    { q: "Which tool is specialized in scanning web servers for dangerous files and outdated versions?", o: ["Nikto", "John the Ripper", "Aircrack-ng", "Netcat"], a: 0, x: { de: "**Nikto** prüft Webserver auf bekannte Probleme.", en: "**Nikto** checks web servers for known issues." } },
    { q: "Which phase of the vulnerability management lifecycle confirms that a fix actually worked?", o: ["Pre-assessment", "Risk assessment", "Verification", "Monitoring"], a: 2, x: { de: "**Verification**: nach dem Beheben erneut prüfen.", en: "**Verification**: re-test after remediation." } },
    { q: "Which database run by NIST enriches CVE entries with CVSS scores?", o: ["NVD", "Exploit-DB", "CAPEC", "OWASP"], a: 0, x: { de: "Die **NVD** (National Vulnerability Database).", en: "The **NVD** (National Vulnerability Database)." } },
    { q: "A vulnerability is being exploited in the wild and no patch exists. What is it called?", o: ["Legacy vulnerability", "Zero-day", "False positive", "Misconfiguration"], a: 1, x: { de: "Kein Patch vorhanden → **Zero-Day**.", en: "No patch available → **zero-day**." } }
  ],
  cards: [
    { f: "CVE", b: "Common Vulnerabilities and Exposures: ID of a specific vulnerability" },
    { f: "CWE", b: "Common Weakness Enumeration: type of weakness (e.g. CWE-79 XSS)" },
    { f: "CVSS v3 ratings", b: "Low 0.1–3.9 · Medium 4.0–6.9 · High 7.0–8.9 · Critical 9.0–10.0" },
    { f: "CVSS metric groups", b: "Base · Temporal · Environmental" },
    { f: "NVD", b: "National Vulnerability Database (NIST)" },
    { f: "False negative", b: "A real vulnerability that the scanner misses" },
    { f: "Risk", b: "Likelihood × impact" },
    { f: "Nessus / OpenVAS", b: "Vulnerability scanners (commercial / open source)" },
    { f: "Nikto", b: "Web server scanner" },
    { f: "VM lifecycle", b: "Pre-assessment → assessment → risk assessment → remediation → verification → monitoring" }
  ]
});
