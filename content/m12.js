CEH.add(12, {
  lessons: [
    { t: { de: "IDS und IPS", en: "IDS and IPS" },
      b: { de: "- **IDS** (Intrusion Detection): erkennt und **meldet**.\n- **IPS** (Intrusion Prevention): steht inline und **blockiert**.\n- **NIDS** überwacht das Netz, **HIDS** einen einzelnen Host (z. B. OSSEC, Tripwire für Dateiintegrität).\n\nErkennung:\n- **Signaturbasiert**: bekannte Muster, kaum False Positives, blind für Neues.\n- **Anomaliebasiert**: Abweichung von der Baseline, findet Neues, mehr False Positives.\n- **Protokoll-Anomalie**: Verstöße gegen RFCs.\n\nBekanntes Tool: **Snort** (auch Suricata, Zeek).",
          en: "- **IDS** (intrusion detection): detects and **alerts**.\n- **IPS** (intrusion prevention): sits inline and **blocks**.\n- **NIDS** monitors the network, **HIDS** a single host (e.g. OSSEC, Tripwire for file integrity).\n\nDetection:\n- **Signature-based**: known patterns, few false positives, blind to new attacks.\n- **Anomaly-based**: deviation from a baseline, finds new attacks, more false positives.\n- **Protocol anomaly**: RFC violations.\n\nWell-known tool: **Snort** (also Suricata, Zeek)." },
      m: { de: "IDS = Rauchmelder. IPS = Sprinkleranlage.", en: "IDS = smoke detector. IPS = sprinkler system." } },
    { t: { de: "Firewalls", en: "Firewalls" },
      b: { de: "- **Packet Filter** (Layer 3/4): prüft IP, Port, Protokoll, ohne Zusammenhang.\n- **Stateful Inspection**: kennt den Verbindungszustand.\n- **Circuit-Level Gateway** (Layer 5): prüft den Handshake, z. B. SOCKS.\n- **Application-Level / Proxy Firewall** (Layer 7): versteht das Protokoll.\n- **NGFW**: Next Generation, mit App-Erkennung, IPS, Benutzerbezug.\n- **WAF**: schützt Webanwendungen.\n\nArchitektur: **DMZ** zwischen Internet und internem Netz, **Bastion Host** als gehärteter Zugangspunkt, **Screened Subnet**.",
          en: "- **Packet filter** (layer 3/4): checks IP, port, protocol without context.\n- **Stateful inspection**: tracks connection state.\n- **Circuit-level gateway** (layer 5): checks the handshake, e.g. SOCKS.\n- **Application-level / proxy firewall** (layer 7): understands the protocol.\n- **NGFW**: next generation, with app awareness, IPS, user identity.\n- **WAF**: protects web applications.\n\nArchitecture: **DMZ** between internet and internal network, **bastion host** as hardened entry point, **screened subnet**." } },
    { t: { de: "Umgehungstechniken", en: "Evasion techniques" },
      b: { de: "IDS umgehen:\n- **Fragmentierung** und **Overlapping Fragments**\n- **Insertion** (IDS nimmt Pakete an, die das Ziel verwirft) und **Evasion** (umgekehrt)\n- **Obfuscation/Encoding** (Unicode, URL-Encoding), **Verschlüsselung**\n- **Low and slow**, **Session Splicing**\n- **Polymorphic Shellcode**, **TTL-Tricks**\n- **Denial of Service gegen das IDS** selbst, Flut von **False Positives**\n\nFirewalls umgehen: **Tunneling** (HTTP, DNS, ICMP, SSH), erlaubte Ports nutzen (80/443/53), **Source Routing**, IP-/MAC-Spoofing, Proxy-Ketten, **Firewalking** (Regeln per TTL ermitteln).",
          en: "Evading IDS:\n- **Fragmentation** and **overlapping fragments**\n- **Insertion** (IDS accepts packets the target drops) and **evasion** (the reverse)\n- **Obfuscation/encoding** (Unicode, URL encoding), **encryption**\n- **Low and slow**, **session splicing**\n- **Polymorphic shellcode**, **TTL tricks**\n- **DoS against the IDS** itself, flooding it with **false positives**\n\nBypassing firewalls: **tunneling** (HTTP, DNS, ICMP, SSH), allowed ports (80/443/53), **source routing**, IP/MAC spoofing, proxy chains, **firewalking** (map rules via TTL)." },
      m: { de: "Firewalking = Firewall-Regeln mit TTL-Tricks erforschen (wie traceroute).", en: "Firewalking = probe firewall rules using TTL tricks (like traceroute)." } },
    { t: { de: "Honeypots", en: "Honeypots" },
      b: { de: "Ein **Honeypot** ist ein Köder-System, das Angreifer anlocken und beobachten soll. Echte Nutzer haben dort nichts zu suchen, darum ist jeder Zugriff verdächtig.\n\n- **Low-Interaction**: simuliert nur Dienste (z. B. Honeyd), sicher, wenig Infos.\n- **High-Interaction**: echtes System, viele Infos, mehr Risiko.\n- **Honeynet**: ganzes Netz aus Honeypots.\n- Spezialisiert: **Spam-Honeypot**, **Database**, **Malware**, **Spider** (Web-Crawler).\n\nErkennen kann man Honeypots z. B. an untypischen Antworten, Verzögerungen oder bekannten Signaturen (Tool: Send-Safe Honeypot Hunter).",
          en: "A **honeypot** is a decoy system meant to lure and observe attackers. Real users have no business there, so every access is suspicious.\n\n- **Low-interaction**: only emulates services (e.g. Honeyd), safe, little info.\n- **High-interaction**: a real system, lots of info, more risk.\n- **Honeynet**: a whole network of honeypots.\n- Specialized: **spam honeypot**, **database**, **malware**, **spider** (web crawler).\n\nHoneypots can be detected by odd responses, delays or known signatures (tool: Send-Safe Honeypot Hunter)." } }
  ],
  check: { q: "Which device actively blocks malicious traffic inline?", o: ["IDS", "IPS", "SIEM", "Honeypot"], a: 1,
    x: { de: "Ein **IPS** steht inline und blockiert.", en: "An **IPS** sits inline and blocks." } },
  questions: [
    { q: "Which detection method can identify zero-day attacks but produces more false positives?", o: ["Signature-based", "Anomaly-based", "Hash-based", "Rule-based ACL"], a: 1, x: { de: "**Anomaliebasiert** erkennt Abweichungen, auch Unbekanntes.", en: "**Anomaly-based** detects deviations, including unknown attacks." } },
    { q: "Which tool is a well-known open-source network IDS?", o: ["Snort", "Nessus", "Hydra", "Maltego"], a: 0, x: { de: "**Snort** (auch Suricata).", en: "**Snort** (also Suricata)." } },
    { q: "Which firewall type operates at the session layer and validates TCP handshakes?", o: ["Packet filter", "Circuit-level gateway", "Application proxy", "WAF"], a: 1, x: { de: "**Circuit-Level Gateway** = Layer 5.", en: "**Circuit-level gateway** = layer 5." } },
    { q: "A firewall that tracks connection state and allows return traffic automatically is…", o: ["Stateless packet filter", "Stateful inspection firewall", "Bastion host", "Honeypot"], a: 1, x: { de: "**Stateful Inspection** kennt den Verbindungszustand.", en: "**Stateful inspection** tracks connection state." } },
    { q: "Which technique uses TTL values to discover which ports a firewall allows?", o: ["Firewalking", "Banner grabbing", "Smurfing", "Pharming"], a: 0, x: { de: "**Firewalking** wie traceroute, aber für Firewall-Regeln.", en: "**Firewalking** works like traceroute for firewall rules." } },
    { q: "Hiding data inside DNS queries to bypass a firewall is called…", o: ["DNS tunneling", "DNS poisoning", "Zone transfer", "Pharming"], a: 0, x: { de: "**DNS Tunneling**: Daten in DNS-Anfragen.", en: "**DNS tunneling**: data inside DNS queries." } },
    { q: "Packets accepted by the IDS but rejected by the target host describe…", o: ["Evasion attack", "Insertion attack", "Session splicing", "Replay"], a: 1, x: { de: "IDS nimmt mehr an als das Ziel → **Insertion**.", en: "IDS accepts more than the target → **insertion**." } },
    { q: "A honeypot that only emulates services and offers limited interaction is…", o: ["High-interaction", "Low-interaction", "Honeynet", "Production server"], a: 1, x: { de: "Nur simuliert = **Low-Interaction**.", en: "Only emulated = **low-interaction**." } },
    { q: "Which network zone typically hosts public-facing servers like web and mail?", o: ["Intranet", "DMZ", "VLAN 1", "Management network"], a: 1, x: { de: "Öffentliche Server in die **DMZ**.", en: "Public servers go into the **DMZ**." } },
    { q: "Which HIDS tool focuses on file integrity monitoring?", o: ["Tripwire", "Wireshark", "Ettercap", "Nikto"], a: 0, x: { de: "**Tripwire** vergleicht Datei-Hashes.", en: "**Tripwire** compares file hashes." } },
    { q: "Splitting an attack string across many small packets to evade signature matching is…", o: ["Session splicing", "Smurfing", "Spoofing", "Whaling"], a: 0, x: { de: "**Session Splicing** verteilt die Nutzlast.", en: "**Session splicing** spreads the payload." } },
    { q: "Which device inspects HTTP traffic specifically to protect web applications?", o: ["WAF", "NIDS", "Router", "Load balancer"], a: 0, x: { de: "**WAF** = Web Application Firewall.", en: "**WAF** = web application firewall." } }
  ],
  cards: [
    { f: "IDS vs. IPS", b: "Detect and alert vs. inline and block" },
    { f: "NIDS vs. HIDS", b: "Network-based vs. host-based" },
    { f: "Signature vs. anomaly", b: "Known patterns vs. deviation from baseline" },
    { f: "Snort", b: "Open-source NIDS/IPS" },
    { f: "Circuit-level gateway", b: "Layer 5 firewall, validates handshakes (SOCKS)" },
    { f: "Firewalking", b: "Map firewall rules using TTL" },
    { f: "Insertion vs. evasion", b: "IDS accepts what target drops vs. IDS drops what target accepts" },
    { f: "Session splicing", b: "Split payload across many packets" },
    { f: "Low- vs. high-interaction honeypot", b: "Emulated services vs. real system" },
    { f: "Honeynet", b: "Network of honeypots" },
    { f: "DMZ", b: "Zone for public-facing servers" },
    { f: "Bastion host", b: "Hardened host exposed to attacks" }
  ]
});
