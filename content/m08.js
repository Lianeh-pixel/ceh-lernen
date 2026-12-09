CEH.add(8, {
  lessons: [
    { t: { de: "Was ist Sniffing?", en: "What is sniffing?" },
      b: { de: "**Sniffing** heißt: Netzwerkverkehr mitlesen. Die Netzwerkkarte läuft dafür im **Promiscuous Mode** und nimmt alle Pakete an, nicht nur die eigenen.\n\n- **Passives Sniffing**: im **Hub**-Netz, alles kommt sowieso bei allen an.\n- **Aktives Sniffing**: im **Switch**-Netz muss man den Verkehr erst umleiten (ARP Poisoning, MAC Flooding …).\n\nGefährdet sind Klartext-Protokolle: **HTTP, FTP, Telnet, POP3, IMAP, SMTP, SNMPv1**.",
          en: "**Sniffing** means capturing network traffic. The NIC runs in **promiscuous mode** and accepts all packets, not just its own.\n\n- **Passive sniffing**: on a **hub**, all traffic reaches everyone anyway.\n- **Active sniffing**: on a **switch**, traffic must first be redirected (ARP poisoning, MAC flooding …).\n\nAt risk are cleartext protocols: **HTTP, FTP, Telnet, POP3, IMAP, SMTP, SNMPv1**." },
      m: { de: "Hub → passiv. Switch → aktiv.", en: "Hub → passive. Switch → active." } },
    { t: { de: "Angriffe im Switch-Netz", en: "Attacks on switched networks" },
      b: { de: "- **MAC Flooding**: CAM-Tabelle des Switches mit falschen MACs füllen → Switch verhält sich wie ein Hub („fail-open“). Tool: macof.\n- **ARP Poisoning/Spoofing**: gefälschte ARP-Antworten, Opfer schickt Pakete an den Angreifer → **Man-in-the-Middle**. Tools: arpspoof, Ettercap, Bettercap.\n- **DHCP Starvation**: alle Adressen des DHCP-Servers verbrauchen (Gobbler, Yersinia), danach **Rogue DHCP** mit eigenem Gateway.\n- **DNS Poisoning**: falsche Namensauflösung.\n- **MAC Spoofing**: fremde MAC-Adresse übernehmen.\n- **Switch Port Stealing**, **VLAN Hopping** (Switch Spoofing, Double Tagging).",
          en: "- **MAC flooding**: fill the switch's CAM table with fake MACs → switch acts like a hub (\"fail-open\"). Tool: macof.\n- **ARP poisoning/spoofing**: fake ARP replies, victim sends packets to the attacker → **man-in-the-middle**. Tools: arpspoof, Ettercap, Bettercap.\n- **DHCP starvation**: exhaust the DHCP pool (Gobbler, Yersinia), then run a **rogue DHCP** with your own gateway.\n- **DNS poisoning**: false name resolution.\n- **MAC spoofing**: take over another MAC address.\n- **Switch port stealing**, **VLAN hopping** (switch spoofing, double tagging)." },
      m: { de: "CAM-Tabelle voll → Switch flutet alles wie ein Hub.", en: "CAM table full → switch floods everything like a hub." } },
    { t: { de: "Wireshark & tcpdump", en: "Wireshark & tcpdump" },
      b: { de: "**Wireshark** zeigt Pakete grafisch. Anzeigefilter:\n- `ip.addr == 10.0.0.5`\n- `tcp.port == 80`\n- `http.request.method == \"POST\"`\n- `tcp.flags.syn == 1 && tcp.flags.ack == 0`\n- `dns`, `arp`, `!(arp)`\n\n**tcpdump** ist die Kommandozeile: `tcpdump -i eth0 port 80 -w mitschnitt.pcap`. Mitschnitte als **.pcap**.",
          en: "**Wireshark** shows packets graphically. Display filters:\n- `ip.addr == 10.0.0.5`\n- `tcp.port == 80`\n- `http.request.method == \"POST\"`\n- `tcp.flags.syn == 1 && tcp.flags.ack == 0`\n- `dns`, `arp`, `!(arp)`\n\n**tcpdump** is the CLI: `tcpdump -i eth0 port 80 -w capture.pcap`. Captures are saved as **.pcap**." } },
    { t: { de: "Schutz", en: "Defenses" },
      b: { de: "- **Port Security**: nur bekannte MACs pro Port, begrenzt MAC Flooding.\n- **DHCP Snooping**: nur vertrauenswürdige Ports dürfen DHCP-Antworten senden.\n- **Dynamic ARP Inspection (DAI)**: prüft ARP gegen die DHCP-Snooping-Tabelle.\n- Statische ARP-Einträge für kritische Geräte.\n- Verschlüsselung: **HTTPS, SSH, SFTP, IPsec, VPN**.\n- Sniffer erkennen: Promiscuous-Mode-Erkennung, z. B. Nmap-Skript `sniffer-detect`, ARP-Tricks.",
          en: "- **Port security**: only known MACs per port, limits MAC flooding.\n- **DHCP snooping**: only trusted ports may send DHCP replies.\n- **Dynamic ARP inspection (DAI)**: validates ARP against the DHCP snooping table.\n- Static ARP entries for critical devices.\n- Encryption: **HTTPS, SSH, SFTP, IPsec, VPN**.\n- Detect sniffers: promiscuous mode detection, e.g. Nmap script `sniffer-detect`, ARP tricks." },
      m: { de: "DHCP Snooping + DAI = Schutz vor Rogue DHCP und ARP Poisoning.", en: "DHCP snooping + DAI = protection against rogue DHCP and ARP poisoning." } }
  ],
  check: { q: "Which attack fills a switch's CAM table so it floods traffic out of all ports?", o: ["ARP poisoning", "MAC flooding", "DNS poisoning", "DHCP snooping"], a: 1,
    x: { de: "**MAC Flooding** überlastet die CAM-Tabelle.", en: "**MAC flooding** overloads the CAM table." } },
  questions: [
    { q: "What NIC mode is required to capture all traffic on a segment?", o: ["Monitor-only", "Promiscuous mode", "Half-duplex", "Bridge mode"], a: 1, x: { de: "**Promiscuous Mode** nimmt alle Frames an. (Bei WLAN heißt es Monitor Mode.)", en: "**Promiscuous mode** accepts all frames. (For Wi-Fi it's monitor mode.)" } },
    { q: "Sniffing on a network connected by hubs is called…", o: ["Active sniffing", "Passive sniffing", "Spoofing", "Pivoting"], a: 1, x: { de: "Hub verteilt alles → **passiv**.", en: "Hub forwards everything → **passive**." } },
    { q: "Sending forged ARP replies to associate the attacker's MAC with the gateway's IP is…", o: ["MAC flooding", "ARP poisoning", "DHCP starvation", "VLAN hopping"], a: 1, x: { de: "**ARP Poisoning** → Man-in-the-Middle.", en: "**ARP poisoning** → man-in-the-middle." } },
    { q: "Which tool is commonly used for MAC flooding?", o: ["macof", "nslookup", "hping3", "sqlmap"], a: 0, x: { de: "**macof** (dsniff) erzeugt massenhaft zufällige MACs.", en: "**macof** (dsniff) generates huge numbers of random MACs." } },
    { q: "An attacker exhausts all DHCP leases and then offers his own DHCP server. What comes after the starvation?", o: ["Rogue DHCP server", "Smurf attack", "Zone transfer", "SYN flood"], a: 0, x: { de: "Nach der Starvation folgt der **Rogue DHCP** mit falschem Gateway/DNS.", en: "After starvation comes a **rogue DHCP** with a fake gateway/DNS." } },
    { q: "Which switch feature prevents rogue DHCP servers?", o: ["Port mirroring", "DHCP snooping", "STP", "Trunking"], a: 1, x: { de: "**DHCP Snooping**: nur vertrauenswürdige Ports dürfen DHCP-Angebote senden.", en: "**DHCP snooping**: only trusted ports may send DHCP offers." } },
    { q: "Which feature validates ARP packets against the DHCP snooping binding table?", o: ["Port security", "Dynamic ARP Inspection", "BPDU guard", "802.1Q"], a: 1, x: { de: "**DAI** (Dynamic ARP Inspection).", en: "**DAI** (dynamic ARP inspection)." } },
    { q: "Which Wireshark display filter shows only traffic to or from 192.168.1.10?", o: ["ip.src = 192.168.1.10", "ip.addr == 192.168.1.10", "host 192.168.1.10", "addr.ip == 192.168.1.10"], a: 1, x: { de: "Anzeigefilter `ip.addr == …`. `host …` ist Capture-Filter-Syntax (BPF).", en: "Display filter `ip.addr == …`. `host …` is capture filter (BPF) syntax." } },
    { q: "Which protocol sends credentials in cleartext and is vulnerable to sniffing?", o: ["SSH", "Telnet", "HTTPS", "SFTP"], a: 1, x: { de: "**Telnet** überträgt alles im Klartext.", en: "**Telnet** sends everything in cleartext." } },
    { q: "Which switch feature limits the number of MAC addresses per port?", o: ["Port security", "VTP", "HSRP", "NAT"], a: 0, x: { de: "**Port Security** begrenzt MACs pro Port.", en: "**Port security** limits MACs per port." } },
    { q: "Double tagging is a technique used for…", o: ["VLAN hopping", "SQL injection", "Password cracking", "DNS tunneling"], a: 0, x: { de: "Zwei 802.1Q-Tags → **VLAN Hopping**.", en: "Two 802.1Q tags → **VLAN hopping**." } },
    { q: "Which command-line tool captures packets and writes them to a pcap file?", o: ["tcpdump", "netstat", "traceroute", "whois"], a: 0, x: { de: "**tcpdump** `-w datei.pcap`.", en: "**tcpdump** `-w file.pcap`." } }
  ],
  cards: [
    { f: "Promiscuous mode", b: "NIC accepts all frames, required for sniffing" },
    { f: "Passive vs. active sniffing", b: "Hub (just listen) vs. switch (must redirect traffic)" },
    { f: "MAC flooding", b: "Overflow the CAM table → switch acts like a hub" },
    { f: "ARP poisoning", b: "Forged ARP replies → man-in-the-middle" },
    { f: "DHCP starvation", b: "Exhaust the DHCP pool, then rogue DHCP" },
    { f: "DHCP snooping", b: "Only trusted ports may send DHCP replies" },
    { f: "DAI", b: "Dynamic ARP Inspection, checks ARP vs. snooping table" },
    { f: "Port security", b: "Limits/binds MAC addresses per switch port" },
    { f: "VLAN hopping", b: "Switch spoofing or double tagging" },
    { f: "Wireshark: ip.addr == x", b: "Display filter for one host" },
    { f: "Cleartext protocols", b: "HTTP, FTP, Telnet, POP3, IMAP, SMTP, SNMPv1" }
  ]
});
