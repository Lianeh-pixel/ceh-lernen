CEH.add(16, {
  lessons: [
    { t: { de: "WLAN-Grundlagen", en: "Wireless basics" },
      b: { de: "WLAN folgt **IEEE 802.11** (a/b/g/n/ac/ax = Wi-Fi 6). Frequenzen 2,4 GHz und 5 GHz (Wi-Fi 6E auch 6 GHz).\n\nBegriffe:\n- **SSID**: Netzwerkname, **BSSID**: MAC des Access Points\n- **Beacon Frames**: AP kündigt sich an\n- **Infrastruktur-Modus** (mit AP) vs. **Ad-hoc**\n- **Monitor-Modus**: Karte liest alle Frames mit\n\nVersteckte SSID ist **kein** Schutz, sie steht in Probe-Anfragen.",
          en: "Wi-Fi follows **IEEE 802.11** (a/b/g/n/ac/ax = Wi-Fi 6). Frequencies 2.4 GHz and 5 GHz (Wi-Fi 6E also 6 GHz).\n\nTerms:\n- **SSID**: network name, **BSSID**: MAC of the access point\n- **Beacon frames**: the AP announces itself\n- **Infrastructure mode** (with AP) vs. **ad hoc**\n- **Monitor mode**: the card captures all frames\n\nA hidden SSID is **not** protection; it appears in probe requests." } },
    { t: { de: "Verschlüsselung", en: "Encryption" },
      b: { de: "- **WEP**: RC4, 24-Bit-**IV**, unsicher, in Minuten knackbar.\n- **WPA**: **TKIP** (RC4 mit Schlüsselwechsel), Übergangslösung.\n- **WPA2**: **AES-CCMP**. Personal (PSK) oder Enterprise (802.1X/RADIUS). Schwachstelle: **KRACK** und schwache Passwörter.\n- **WPA3**: **SAE** (Dragonfly) statt PSK, schützt vor Offline-Wörterbuchangriffen; Enterprise mit 192-Bit. Schwachstelle: **Dragonblood**.\n- **WPS**: PIN in zwei Hälften prüfbar → Brute Force (Reaver).",
          en: "- **WEP**: RC4, 24-bit **IV**, insecure, crackable in minutes.\n- **WPA**: **TKIP** (RC4 with key rotation), a stopgap.\n- **WPA2**: **AES-CCMP**. Personal (PSK) or Enterprise (802.1X/RADIUS). Weaknesses: **KRACK** and weak passwords.\n- **WPA3**: **SAE** (Dragonfly) instead of PSK, protects against offline dictionary attacks; Enterprise with 192-bit. Weakness: **Dragonblood**.\n- **WPS**: PIN checkable in two halves → brute force (Reaver)." },
      m: { de: "WEP = IV-Problem. WPA2 = AES-CCMP. WPA3 = SAE.", en: "WEP = IV problem. WPA2 = AES-CCMP. WPA3 = SAE." } },
    { t: { de: "Angriffe", en: "Attacks" },
      b: { de: "- **WPA2-PSK knacken**: **4-Way-Handshake** mitschneiden (oft per **Deauthentication**-Angriff erzwingen), dann offline per Wörterbuch. Alternativ **PMKID**-Angriff ohne Client.\n- **Evil Twin**: gefälschter AP mit gleicher SSID.\n- **Rogue AP**: nicht genehmigter AP im Firmennetz.\n- **KARMA**: AP antwortet auf alle Probe-Anfragen.\n- **Jamming**: Funk stören (DoS).\n- **Wardriving**: WLANs beim Fahren kartieren.\n- **aLTEr**: Angriff auf LTE.",
          en: "- **Cracking WPA2-PSK**: capture the **4-way handshake** (often forced via a **deauthentication** attack), then a dictionary attack offline. Or the **PMKID** attack without a client.\n- **Evil twin**: fake AP with the same SSID.\n- **Rogue AP**: an unauthorized AP in the corporate network.\n- **KARMA**: AP answers all probe requests.\n- **Jamming**: radio interference (DoS).\n- **Wardriving**: mapping Wi-Fi networks while driving.\n- **aLTEr**: attack on LTE." } },
    { t: { de: "Tools & Bluetooth", en: "Tools & Bluetooth" },
      b: { de: "**Aircrack-ng**-Suite: `airmon-ng` (Monitor-Modus), `airodump-ng` (mitschneiden), `aireplay-ng` (Deauth/Injection), `aircrack-ng` (knacken). Dazu **Kismet** (passiver Sniffer/IDS), **Wifite**, **Reaver** (WPS), **hashcat**.\n\nBluetooth:\n- **Bluejacking**: unerwünschte Nachrichten senden.\n- **Bluesnarfing**: Daten stehlen.\n- **Bluebugging**: Gerät fernsteuern.\n- **BlueBorne**: Sammlung von Bluetooth-Lücken.",
          en: "**Aircrack-ng** suite: `airmon-ng` (monitor mode), `airodump-ng` (capture), `aireplay-ng` (deauth/injection), `aircrack-ng` (crack). Plus **Kismet** (passive sniffer/IDS), **Wifite**, **Reaver** (WPS), **hashcat**.\n\nBluetooth:\n- **Bluejacking**: sending unsolicited messages.\n- **Bluesnarfing**: stealing data.\n- **Bluebugging**: taking control of the device.\n- **BlueBorne**: a set of Bluetooth vulnerabilities." },
      m: { de: "Jacking = Nachricht. Snarfing = Daten. Bugging = Kontrolle.", en: "Jacking = message. Snarfing = data. Bugging = control." } }
  ],
  check: { q: "Which encryption does WPA2 use?", o: ["RC4 with TKIP", "AES-CCMP", "SAE only", "DES"], a: 1,
    x: { de: "WPA2 = **AES-CCMP**.", en: "WPA2 = **AES-CCMP**." } },
  questions: [
    { q: "What must an attacker capture to crack a WPA2-PSK passphrase offline?", o: ["Beacon frame", "4-way handshake", "ARP reply", "DHCP offer"], a: 1, x: { de: "Den **4-Way-Handshake** (oder PMKID).", en: "The **4-way handshake** (or PMKID)." } },
    { q: "Which attack forces clients to reconnect so the handshake can be captured?", o: ["Deauthentication", "Bluejacking", "KARMA", "Jamming"], a: 0, x: { de: "**Deauth**-Frames trennen die Clients.", en: "**Deauth** frames disconnect clients." } },
    { q: "Why is WEP insecure?", o: ["Uses AES", "Short 24-bit IV gets reused", "Requires RADIUS", "Uses SAE"], a: 1, x: { de: "Der **24-Bit-IV** wiederholt sich schnell.", en: "The **24-bit IV** repeats quickly." } },
    { q: "Which WPA3 mechanism replaces the PSK exchange?", o: ["TKIP", "SAE (Dragonfly)", "LEAP", "CCMP"], a: 1, x: { de: "**SAE** (Simultaneous Authentication of Equals).", en: "**SAE** (Simultaneous Authentication of Equals)." } },
    { q: "Which tool brute-forces WPS PINs?", o: ["Reaver", "Kismet", "Nikto", "John"], a: 0, x: { de: "**Reaver** (auch Bully).", en: "**Reaver** (also Bully)." } },
    { q: "A fake access point with the same SSID as a legitimate one is called…", o: ["Rogue AP", "Evil twin", "Honeypot", "Wardriving"], a: 1, x: { de: "Gleiche SSID, falscher AP = **Evil Twin**.", en: "Same SSID, fake AP = **evil twin**." } },
    { q: "Which aircrack-ng tool puts a wireless card into monitor mode?", o: ["airmon-ng", "airodump-ng", "aireplay-ng", "airbase-ng"], a: 0, x: { de: "**airmon-ng**.", en: "**airmon-ng**." } },
    { q: "Stealing contacts and data from a phone via Bluetooth is…", o: ["Bluejacking", "Bluesnarfing", "Bluebugging", "Bluesmacking"], a: 1, x: { de: "Daten stehlen = **Bluesnarfing**.", en: "Stealing data = **bluesnarfing**." } },
    { q: "Which attack exploits key reinstallation in the WPA2 handshake?", o: ["KRACK", "Dragonblood", "POODLE", "BEAST"], a: 0, x: { de: "**KRACK** = Key Reinstallation Attack.", en: "**KRACK** = key reinstallation attack." } },
    { q: "Which tool is a passive wireless sniffer and wireless IDS?", o: ["Kismet", "Reaver", "Hydra", "sqlmap"], a: 0, x: { de: "**Kismet** arbeitet passiv.", en: "**Kismet** works passively." } },
    { q: "Driving around to locate and map wireless networks is…", o: ["Wardriving", "War dialing", "Warchalking", "Jamming"], a: 0, x: { de: "**Wardriving**.", en: "**Wardriving**." } },
    { q: "Which authentication does WPA2-Enterprise use?", o: ["Pre-shared key", "802.1X with RADIUS", "WPS PIN", "MAC filtering"], a: 1, x: { de: "**802.1X / RADIUS** mit EAP.", en: "**802.1X / RADIUS** with EAP." } }
  ],
  cards: [
    { f: "WEP", b: "RC4, 24-bit IV, broken" },
    { f: "WPA", b: "TKIP (RC4 with key rotation)" },
    { f: "WPA2", b: "AES-CCMP · PSK or 802.1X" },
    { f: "WPA3", b: "SAE (Dragonfly), 192-bit enterprise" },
    { f: "KRACK", b: "WPA2 key reinstallation attack" },
    { f: "Evil twin vs. rogue AP", b: "Fake AP imitating SSID vs. unauthorized AP in network" },
    { f: "aircrack-ng suite", b: "airmon (monitor) · airodump (capture) · aireplay (inject) · aircrack (crack)" },
    { f: "Reaver", b: "WPS PIN brute force" },
    { f: "Bluejacking / snarfing / bugging", b: "Message / steal data / take control" },
    { f: "PMKID attack", b: "Crack WPA2 without capturing a client handshake" },
    { f: "Deauthentication attack", b: "Kick clients off to capture handshake" }
  ]
});
