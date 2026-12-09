CEH.add(18, {
  lessons: [
    { t: { de: "IoT verstehen", en: "Understanding IoT" },
      b: { de: "**Internet of Things**: vernetzte Geräte wie Kameras, Thermostate, Lampen, Sensoren.\n\nTypische Architektur (Schichten): Edge/Gerät → Gateway → Internet → Cloud → Anwendung.\n\nProtokolle:\n- **MQTT** (Port 1883, mit TLS 8883): Publish/Subscribe über einen Broker\n- **CoAP** (UDP 5683)\n- **Zigbee**, **Z-Wave**, **BLE**, **LoRaWAN**, **NFC**, **RFID**\n\nProbleme: Standardpasswörter, keine Updates, unverschlüsselte Kommunikation, offene Dienste (Telnet).",
          en: "**Internet of Things**: connected devices like cameras, thermostats, lights, sensors.\n\nTypical architecture (layers): edge/device → gateway → internet → cloud → application.\n\nProtocols:\n- **MQTT** (port 1883, with TLS 8883): publish/subscribe via a broker\n- **CoAP** (UDP 5683)\n- **Zigbee**, **Z-Wave**, **BLE**, **LoRaWAN**, **NFC**, **RFID**\n\nProblems: default passwords, no updates, unencrypted communication, open services (Telnet)." },
      m: { de: "MQTT = 1883, Broker, Publish/Subscribe.", en: "MQTT = 1883, broker, publish/subscribe." } },
    { t: { de: "IoT-Angriffe", en: "IoT attacks" },
      b: { de: "- **Botnets** wie **Mirai** (Standardpasswörter, Telnet)\n- **Rolling-Code-Angriff**: Funkschlüssel (Auto, Garage) abfangen und später senden (RollJam)\n- **BlueBorne**, **Jamming**, **Replay**\n- **Sybil-Angriff**: viele falsche Identitäten in einem Netz\n- **Side-Channel**, **Firmware-Analyse** (z. B. mit **binwalk**), Hardware-Zugriff über **UART/JTAG**\n\nSuchen: **Shodan** findet offene Geräte im Internet, Censys ebenso.",
          en: "- **Botnets** like **Mirai** (default passwords, Telnet)\n- **Rolling code attack**: intercept a radio key (car, garage) and replay it later (RollJam)\n- **BlueBorne**, **jamming**, **replay**\n- **Sybil attack**: many fake identities in a network\n- **Side channel**, **firmware analysis** (e.g. with **binwalk**), hardware access via **UART/JTAG**\n\nSearching: **Shodan** finds exposed devices on the internet, Censys too." },
      m: { de: "Shodan = Suchmaschine für Geräte.", en: "Shodan = search engine for devices." } },
    { t: { de: "OT und ICS", en: "OT and ICS" },
      b: { de: "**Operational Technology (OT)** steuert physische Prozesse: Fabriken, Strom, Wasser.\n- **ICS**: Industrial Control Systems\n- **SCADA**: Überwachung/Steuerung weit verteilter Anlagen\n- **PLC/SPS**: speicherprogrammierbare Steuerung\n- **RTU**, **HMI** (Bedienoberfläche), **DCS**\n\nProtokolle oft ohne Sicherheit: **Modbus** (TCP 502), **DNP3** (20000), **Profinet**, **BACnet**.\n\nIn OT zählt **Verfügbarkeit** zuerst (umgekehrte CIA-Reihenfolge). Modell: **Purdue-Modell** (Ebenen 0–5). Bekannter Angriff: **Stuxnet** (PLCs).",
          en: "**Operational technology (OT)** controls physical processes: factories, power, water.\n- **ICS**: industrial control systems\n- **SCADA**: supervision/control of widely distributed sites\n- **PLC**: programmable logic controller\n- **RTU**, **HMI** (operator interface), **DCS**\n\nProtocols often lack security: **Modbus** (TCP 502), **DNP3** (20000), **Profinet**, **BACnet**.\n\nIn OT, **availability** comes first (reversed CIA order). Model: **Purdue model** (levels 0–5). Famous attack: **Stuxnet** (PLCs)." },
      m: { de: "OT: Verfügbarkeit vor Vertraulichkeit.", en: "OT: availability before confidentiality." } },
    { t: { de: "Schutz", en: "Defenses" },
      b: { de: "- Standardpasswörter ändern, Telnet/UPnP aus\n- Firmware-Updates, signierte Firmware, Secure Boot\n- IoT/OT in eigene Netzsegmente (VLAN), **Air Gap** bzw. DMZ zwischen IT und OT\n- Verschlüsselung (MQTT über TLS)\n- Inventar aller Geräte, Überwachung mit OT-fähigem IDS",
          en: "- Change default passwords, disable Telnet/UPnP\n- Firmware updates, signed firmware, secure boot\n- Put IoT/OT in separate segments (VLAN), **air gap** or DMZ between IT and OT\n- Encryption (MQTT over TLS)\n- Inventory of all devices, monitoring with an OT-aware IDS" } }
  ],
  check: { q: "Which search engine indexes internet-connected devices like webcams and PLCs?", o: ["Shodan", "Google", "Maltego", "Recon-ng"], a: 0,
    x: { de: "**Shodan** sucht nach Geräten und Bannern.", en: "**Shodan** searches devices and banners." } },
  questions: [
    { q: "Which default port does unencrypted MQTT use?", o: ["502", "1883", "5683", "8883"], a: 1, x: { de: "**1883** (TLS: 8883).", en: "**1883** (TLS: 8883)." } },
    { q: "Which industrial protocol runs on TCP port 502 and has no built-in authentication?", o: ["Modbus", "DNP3", "BACnet", "CoAP"], a: 0, x: { de: "**Modbus/TCP** auf 502.", en: "**Modbus/TCP** on 502." } },
    { q: "Capturing a car key fob code and replaying it later is a…", o: ["Rolling code attack", "Sybil attack", "Smurf attack", "SIM swap"], a: 0, x: { de: "**Rolling-Code-Angriff** (z. B. RollJam).", en: "**Rolling code attack** (e.g. RollJam)." } },
    { q: "In OT environments, which security goal usually has the highest priority?", o: ["Confidentiality", "Integrity", "Availability", "Non-repudiation"], a: 2, x: { de: "**Verfügbarkeit**: Anlagen dürfen nicht stillstehen.", en: "**Availability**: plants must keep running." } },
    { q: "Which malware targeted PLCs controlling centrifuges?", o: ["Mirai", "Stuxnet", "WannaCry", "Zeus"], a: 1, x: { de: "**Stuxnet**.", en: "**Stuxnet**." } },
    { q: "Which tool extracts file systems from IoT firmware images?", o: ["binwalk", "Nikto", "Hydra", "Ettercap"], a: 0, x: { de: "**binwalk**.", en: "**binwalk**." } },
    { q: "Which interface on a circuit board often provides a debug console for hardware hacking?", o: ["UART", "HDMI", "VGA", "SATA"], a: 0, x: { de: "**UART** (auch JTAG).", en: "**UART** (also JTAG)." } },
    { q: "An attacker creates many fake identities in a sensor network. Which attack?", o: ["Sybil", "Replay", "Jamming", "Smurf"], a: 0, x: { de: "Viele falsche Identitäten = **Sybil**.", en: "Many fake identities = **Sybil**." } },
    { q: "Which model divides industrial networks into levels 0–5?", o: ["OSI model", "Purdue model", "Diamond model", "Kill chain"], a: 1, x: { de: "**Purdue-Modell**.", en: "**Purdue model**." } },
    { q: "Which component provides the operator's graphical interface in ICS?", o: ["HMI", "PLC", "RTU", "Historian"], a: 0, x: { de: "**HMI** = Human-Machine Interface.", en: "**HMI** = human-machine interface." } },
    { q: "Which lightweight IoT protocol runs over UDP port 5683?", o: ["MQTT", "CoAP", "AMQP", "XMPP"], a: 1, x: { de: "**CoAP**.", en: "**CoAP**." } },
    { q: "What made the Mirai botnet so successful?", o: ["Zero-day exploits", "Default credentials over Telnet", "Phishing", "SQL injection"], a: 1, x: { de: "**Standard-Zugangsdaten** per Telnet.", en: "**Default credentials** over Telnet." } }
  ],
  cards: [
    { f: "MQTT", b: "Publish/subscribe via broker · 1883 (TLS 8883)" },
    { f: "CoAP", b: "Lightweight IoT protocol · UDP 5683" },
    { f: "Modbus", b: "ICS protocol · TCP 502 · no auth" },
    { f: "DNP3", b: "Utility SCADA protocol · port 20000" },
    { f: "SCADA / PLC / HMI", b: "Supervision system / controller / operator interface" },
    { f: "Purdue model", b: "ICS network levels 0–5" },
    { f: "Rolling code attack", b: "Capture and replay key fob codes" },
    { f: "Shodan", b: "Search engine for internet-connected devices" },
    { f: "binwalk", b: "Firmware analysis and extraction" },
    { f: "OT priority", b: "Availability first" },
    { f: "Stuxnet", b: "Worm that sabotaged PLCs" }
  ]
});
