CEH.add(10, {
  lessons: [
    { t: { de: "DoS und DDoS", en: "DoS and DDoS" },
      b: { de: "Ein **Denial-of-Service (DoS)** macht einen Dienst unerreichbar. Beim **DDoS** (Distributed) greifen viele Rechner gleichzeitig an, meist ein **Botnet**.\n\nDrei Kategorien:\n- **Volumetrisch**: Bandbreite verstopfen (UDP Flood, ICMP Flood, Amplification). Messung in **bps**.\n- **Protokoll**: Ressourcen von Servern/Firewalls erschöpfen (SYN Flood, Ping of Death, Smurf). Messung in **pps**.\n- **Application Layer (Layer 7)**: Webanwendung überlasten (HTTP GET/POST Flood, Slowloris). Messung in **rps**.",
          en: "A **denial-of-service (DoS)** makes a service unavailable. In a **DDoS** (distributed) many machines attack at once, usually a **botnet**.\n\nThree categories:\n- **Volumetric**: saturate bandwidth (UDP flood, ICMP flood, amplification). Measured in **bps**.\n- **Protocol**: exhaust server/firewall resources (SYN flood, ping of death, smurf). Measured in **pps**.\n- **Application layer (layer 7)**: overload the web app (HTTP GET/POST flood, Slowloris). Measured in **rps**." },
      m: { de: "Volumen = bps, Protokoll = pps, Anwendung = rps.", en: "Volumetric = bps, protocol = pps, application = rps." } },
    { t: { de: "Klassische Angriffe", en: "Classic attacks" },
      b: { de: "- **SYN Flood**: viele SYNs, Handshake nie beenden → Server-Tabelle halboffener Verbindungen läuft voll.\n- **Smurf**: ICMP Echo an eine **Broadcast**-Adresse mit gefälschter Absender-IP des Opfers → alle antworten dem Opfer.\n- **Fraggle**: wie Smurf, aber mit **UDP** (Echo/Chargen).\n- **Ping of Death**: übergroßes ICMP-Paket (> 65.535 Bytes) nach dem Zusammensetzen.\n- **Teardrop**: überlappende Fragmente, die das Zusammensetzen stören.\n- **LAND**: Quelle = Ziel (IP und Port gleich).\n- **Slowloris**: viele HTTP-Verbindungen offen halten, Header nur ganz langsam senden.",
          en: "- **SYN flood**: many SYNs, never finish the handshake → the half-open connection table fills up.\n- **Smurf**: ICMP echo to a **broadcast** address with the victim's spoofed source IP → everyone replies to the victim.\n- **Fraggle**: like smurf but with **UDP** (echo/chargen).\n- **Ping of death**: oversized ICMP packet (> 65,535 bytes) after reassembly.\n- **Teardrop**: overlapping fragments that break reassembly.\n- **LAND**: source = destination (same IP and port).\n- **Slowloris**: keep many HTTP connections open, send headers very slowly." },
      m: { de: "Smurf = ICMP + Broadcast. Fraggle = UDP + Broadcast.", en: "Smurf = ICMP + broadcast. Fraggle = UDP + broadcast." } },
    { t: { de: "Amplification & Botnets", en: "Amplification & botnets" },
      b: { de: "Bei **Reflection/Amplification** schickt der Angreifer kleine Anfragen mit gefälschter Opfer-IP an offene Server, die **große** Antworten ans Opfer senden.\n\nBekannte Verstärker: **DNS** (ANY-Abfragen), **NTP** (`monlist`), **Memcached** (UDP 11211, extrem hoher Faktor), **SSDP**, **CLDAP**, **CharGEN**.\n\n**Botnets** (z. B. Mirai aus IoT-Geräten) werden über **C2** gesteuert. **Permanent DoS (PDoS / Phlashing)** zerstört Hardware dauerhaft, z. B. durch kaputte Firmware.",
          en: "In **reflection/amplification** the attacker sends small requests with the victim's spoofed IP to open servers, which send **large** replies to the victim.\n\nKnown amplifiers: **DNS** (ANY queries), **NTP** (`monlist`), **Memcached** (UDP 11211, extreme factor), **SSDP**, **CLDAP**, **CharGEN**.\n\n**Botnets** (e.g. Mirai made of IoT devices) are controlled via **C2**. **Permanent DoS (PDoS / phlashing)** destroys hardware permanently, e.g. via corrupted firmware." } },
    { t: { de: "Schutz", en: "Defenses" },
      b: { de: "- **SYN Cookies**: Server speichert erst nach dem ACK einen Zustand.\n- **Rate Limiting**, Verbindungslimits, **Blackholing** (Traffic verwerfen), **Sinkholing** (Traffic umleiten).\n- **Ingress/Egress Filtering** (BCP 38) gegen gefälschte Absender.\n- Keine IP-Directed-Broadcasts (gegen Smurf).\n- **CDN** und **DDoS-Scrubbing**-Dienste, Load Balancer, Überkapazität.\n- Offene Resolver/NTP/Memcached nicht ins Internet stellen.",
          en: "- **SYN cookies**: the server only stores state after the ACK.\n- **Rate limiting**, connection limits, **blackholing** (drop traffic), **sinkholing** (redirect traffic).\n- **Ingress/egress filtering** (BCP 38) against spoofed sources.\n- Disable IP directed broadcasts (against smurf).\n- **CDN** and **DDoS scrubbing** services, load balancers, overprovisioning.\n- Don't expose open resolvers/NTP/Memcached to the internet." },
      m: { de: "SYN Cookies schützen gegen SYN Floods.", en: "SYN cookies protect against SYN floods." } }
  ],
  check: { q: "Which attack sends ICMP echo requests to a broadcast address with the victim's IP as the source?", o: ["Fraggle", "Smurf", "Teardrop", "LAND"], a: 1,
    x: { de: "ICMP + Broadcast + gefälschte Quelle = **Smurf**.", en: "ICMP + broadcast + spoofed source = **smurf**." } },
  questions: [
    { q: "Which attack exhausts a server's table of half-open TCP connections?", o: ["SYN flood", "Ping of death", "Slowloris", "DNS amplification"], a: 0, x: { de: "**SYN Flood**: Handshakes werden nie abgeschlossen.", en: "**SYN flood**: handshakes are never completed." } },
    { q: "Which defense lets a server answer SYNs without allocating state until the handshake completes?", o: ["SYN cookies", "Port security", "IPsec", "Honeypot"], a: 0, x: { de: "**SYN Cookies** kodieren den Zustand in der Sequenznummer.", en: "**SYN cookies** encode state in the sequence number." } },
    { q: "Fraggle is similar to smurf but uses…", o: ["TCP", "UDP", "ARP", "ICMPv6"], a: 1, x: { de: "Fraggle = **UDP** (Echo/Chargen) statt ICMP.", en: "Fraggle = **UDP** (echo/chargen) instead of ICMP." } },
    { q: "Which attack keeps many HTTP connections open by sending partial headers very slowly?", o: ["Slowloris", "HTTP flood", "Teardrop", "Smurf"], a: 0, x: { de: "**Slowloris** blockiert die Verbindungsplätze des Webservers.", en: "**Slowloris** ties up the web server's connection slots." } },
    { q: "A packet with the same source and destination IP and port causes a system to crash. Which attack?", o: ["LAND", "Teardrop", "Smurf", "Ping of death"], a: 0, x: { de: "Quelle = Ziel → **LAND**.", en: "Source = destination → **LAND**." } },
    { q: "Overlapping IP fragments that crash the reassembly process describe…", o: ["Teardrop", "Fraggle", "SYN flood", "Pharming"], a: 0, x: { de: "Überlappende Fragmente = **Teardrop**.", en: "Overlapping fragments = **teardrop**." } },
    { q: "Which service on UDP 11211 enabled record-breaking amplification attacks?", o: ["NTP", "Memcached", "SNMP", "SSDP"], a: 1, x: { de: "**Memcached** (UDP 11211) mit Verstärkungsfaktoren über 10.000.", en: "**Memcached** (UDP 11211) with amplification factors over 10,000." } },
    { q: "Which NTP command was abused for amplification?", o: ["monlist", "ntpdate", "sync", "peer"], a: 0, x: { de: "**monlist** liefert eine lange Liste der letzten Clients.", en: "**monlist** returns a long list of recent clients." } },
    { q: "An HTTP GET flood belongs to which DDoS category?", o: ["Volumetric", "Protocol", "Application layer", "Physical"], a: 2, x: { de: "HTTP = Layer 7 → **Application Layer**.", en: "HTTP = layer 7 → **application layer**." } },
    { q: "A DoS that permanently damages hardware by corrupting firmware is…", o: ["Phlashing (PDoS)", "Smurf", "Slowloris", "Bandwidth attack"], a: 0, x: { de: "**PDoS / Phlashing** macht Geräte dauerhaft unbrauchbar.", en: "**PDoS / phlashing** bricks devices permanently." } },
    { q: "Which filtering practice blocks packets with spoofed source addresses at the network edge?", o: ["Ingress filtering (BCP 38)", "NAT", "Port mirroring", "QoS"], a: 0, x: { de: "**Ingress Filtering** nach BCP 38.", en: "**Ingress filtering** per BCP 38." } },
    { q: "The Mirai botnet mainly consisted of…", o: ["Mainframes", "IoT devices with default passwords", "Smartphones", "Domain controllers"], a: 1, x: { de: "Mirai übernahm **IoT-Geräte** mit Standardpasswörtern.", en: "Mirai took over **IoT devices** with default passwords." } }
  ],
  cards: [
    { f: "DDoS categories", b: "Volumetric (bps) · protocol (pps) · application layer (rps)" },
    { f: "SYN flood", b: "Exhausts half-open connections · defense: SYN cookies" },
    { f: "Smurf", b: "ICMP echo to broadcast with victim's spoofed IP" },
    { f: "Fraggle", b: "Like smurf, but UDP" },
    { f: "Ping of death", b: "Oversized ICMP packet (> 65,535 bytes)" },
    { f: "Teardrop", b: "Overlapping IP fragments" },
    { f: "LAND", b: "Source IP/port = destination IP/port" },
    { f: "Slowloris", b: "Slow partial HTTP headers keep connections open" },
    { f: "Amplification vectors", b: "DNS, NTP monlist, Memcached (UDP 11211), SSDP, CLDAP" },
    { f: "PDoS / phlashing", b: "Permanent DoS via firmware" },
    { f: "Blackhole vs. sinkhole", b: "Drop traffic vs. redirect it for analysis" }
  ]
});
