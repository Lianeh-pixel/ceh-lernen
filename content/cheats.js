CEH.cheats = [
  { title: "Wichtige Ports", color: "blau", rows: [
    ["20/21 TCP", "FTP (Daten / Steuerung)"], ["22 TCP", "SSH, SCP, SFTP"], ["23 TCP", "Telnet (Klartext)"], ["25 TCP", "SMTP"],
    ["53 TCP/UDP", "DNS (Zone Transfer über TCP)"], ["67/68 UDP", "DHCP (Server/Client)"], ["69 UDP", "TFTP"], ["80 TCP", "HTTP"],
    ["88 TCP/UDP", "Kerberos"], ["110 TCP", "POP3"], ["111 TCP/UDP", "rpcbind / portmapper"], ["123 UDP", "NTP"],
    ["135 TCP", "Microsoft RPC"], ["137-139", "NetBIOS (137/138 UDP, 139 TCP)"], ["143 TCP", "IMAP"], ["161/162 UDP", "SNMP / SNMP-Traps"],
    ["389 TCP/UDP", "LDAP"], ["443 TCP", "HTTPS"], ["445 TCP", "SMB"], ["500 UDP", "IKE (IPsec)"], ["514 UDP", "Syslog"],
    ["636 TCP", "LDAPS"], ["993 / 995 TCP", "IMAPS / POP3S"], ["1433 TCP", "MS SQL"], ["1521 TCP", "Oracle DB"], ["2049", "NFS"],
    ["3268 TCP", "AD Global Catalog"], ["3306 TCP", "MySQL"], ["3389 TCP", "RDP"], ["5060/5061", "SIP (VoIP)"], ["5432 TCP", "PostgreSQL"],
    ["5900 TCP", "VNC"], ["6379 TCP", "Redis"], ["8080 TCP", "HTTP-Proxy / alternativ"]
  ] },
  { title: "Nmap", color: "rose", rows: [
    ["-sS", "SYN-/Stealth-Scan (Standard mit Root)"], ["-sT", "TCP-Connect (ohne Root)"], ["-sU", "UDP-Scan"], ["-sA", "ACK-Scan: filtered/unfiltered"],
    ["-sF / -sN / -sX", "FIN / NULL / Xmas (FIN+PSH+URG)"], ["-sI <zombie>", "Idle-Scan"], ["-sn", "nur Ping-Scan"], ["-Pn", "keine Host-Erkennung"],
    ["-PR", "ARP-Ping (LAN)"], ["-sV", "Dienst-Versionen"], ["-O", "Betriebssystem"], ["-A", "OS + Version + Skripte + Traceroute"],
    ["-sC / --script", "NSE-Skripte"], ["-p- / -F", "alle Ports / Top 100"], ["-T0 … -T5", "paranoid … insane"], ["-f", "Pakete fragmentieren"],
    ["-D RND:10", "Decoys"], ["-S <IP>", "Quell-IP fälschen"], ["--spoof-mac", "MAC fälschen"], ["-oN / -oX / -oG", "Ausgabe normal / XML / grepbar"]
  ] },
  { title: "Scan-Antworten", color: "rose", rows: [
    ["SYN → SYN/ACK", "Port offen"], ["SYN → RST", "Port geschlossen"], ["SYN → nichts / ICMP 3", "gefiltert"],
    ["FIN/NULL/Xmas → nichts", "open|filtered"], ["FIN/NULL/Xmas → RST", "closed"], ["ACK → RST", "unfiltered"], ["UDP → ICMP port unreachable", "closed"]
  ] },
  { title: "TTL & Betriebssystem", color: "stahl", rows: [["64", "Linux / macOS / Unix"], ["128", "Windows"], ["255", "Cisco / Netzwerkgeräte"]] },
  { title: "Hacking-Phasen & Modelle", color: "cyan", rows: [
    ["5 Phasen", "Recon → Scanning → Gaining Access → Maintaining Access → Clearing Tracks"],
    ["Kill Chain", "Recon → Weaponization → Delivery → Exploitation → Installation → C2 → Actions on Objectives"],
    ["MITRE ATT&CK", "Tactics (Ziel) · Techniques (Weg) · Procedures (Umsetzung)"],
    ["Diamond Model", "Adversary · Capability · Infrastructure · Victim"],
    ["CIA", "Confidentiality · Integrity · Availability"]
  ] },
  { title: "Google Dorks", color: "mint", rows: [
    ["site:", "nur diese Domain"], ["filetype: / ext:", "Dateityp"], ["intitle:", "Wort im Titel"], ["allintitle:", "alle Wörter im Titel"],
    ["inurl:", "Wort in der URL"], ["intext:", "Wort im Text"], ["cache:", "Google-Cache"], ["intitle:\"index of\"", "offene Verzeichnisse"]
  ] },
  { title: "DNS-Einträge", color: "cyan", rows: [
    ["A / AAAA", "Name → IPv4 / IPv6"], ["MX", "Mailserver"], ["NS", "Nameserver"], ["CNAME", "Alias"], ["PTR", "IP → Name"],
    ["TXT", "Text (SPF, DKIM, DMARC)"], ["SOA", "Zoneninfo, primärer NS"], ["SRV", "Dienst + Port (z. B. _ldap._tcp)"], ["AXFR", "Zone Transfer"]
  ] },
  { title: "Enumeration", color: "mint", rows: [
    ["nbtstat -A <IP>", "NetBIOS-Namentabelle"], ["net view \\\\<IP>", "Freigaben"], ["enum4linux -a <IP>", "Benutzer, Freigaben, Richtlinien"],
    ["snmpwalk -v2c -c public <IP>", "SNMP-Baum lesen"], ["rpcinfo -p <IP>", "RPC-Dienste"], ["showmount -e <IP>", "NFS-Freigaben"],
    ["VRFY / EXPN / RCPT TO", "SMTP-Benutzer finden"], ["RID 500 / 501", "Administrator / Gast"]
  ] },
  { title: "Regelwerke", color: "rot", rows: [
    ["PCI DSS", "Kartenzahlungen"], ["HIPAA", "Gesundheitsdaten (USA)"], ["SOX", "Finanzberichte (USA)"], ["GDPR / DSGVO", "Personendaten (EU)"],
    ["ISO/IEC 27001", "ISMS"], ["DMCA", "Urheberrecht (USA)"], ["FISMA", "US-Bundesbehörden"]
  ] },
  { title: "Weitere Gesetze & Normen", color: "rot", rows: [
    ["GLBA", "Kundendaten bei Finanzinstituten (USA)"], ["DPA 2018", "Datenschutz Großbritannien"], ["CFAA", "US-Gesetz gegen unbefugten Computerzugriff"],
    ["ISO/IEC 27002", "Katalog von Sicherheitsmaßnahmen"], ["NIST CSF", "Govern · Identify · Protect · Detect · Respond · Recover"],
    ["DSGVO-Meldepflicht", "Datenpanne binnen 72 Stunden"], ["IEC 62443", "Industrie-Sicherheit (Zones & Conduits)"], ["ISO/IEC 27017 / 27018", "Cloud-Sicherheit / Cloud-Datenschutz"]
  ] },
  { title: "Risiko, Richtlinien & Incident", color: "blau", rows: [
    ["Risiko", "Bedrohung × Schwachstelle × Auswirkung"], ["Avoid / Mitigate / Transfer / Accept", "Umgang mit Risiko"],
    ["Promiscuous → Permissive → Prudent → Paranoid", "Richtlinien, immer strenger"], ["IoC-Arten", "E-Mail · Netzwerk · Host · Verhalten"],
    ["Incident (EC-Council)", "Preparation → Recording → Triage → Notification → Containment → Forensik → Eradication → Recovery → Post-Incident"],
    ["Black / White / Gray Box", "kein / volles / teilweises Vorwissen"], ["STIX / TAXII", "Threat-Intel-Format / -Transport"]
  ] },
  { title: "Schwachstellenanalyse", color: "rot", rows: [
    ["CVSS v3", "Low 0,1–3,9 · Medium 4–6,9 · High 7–8,9 · Critical 9–10"], ["CVSS v4 Gruppen", "Base · Threat · Environmental · Supplemental"],
    ["CVE / CWE / NVD", "konkrete Lücke / Fehlerart / US-Datenbank"], ["EPSS / CISA KEV", "Ausnutzungs-Wahrscheinlichkeit / aktiv ausgenutzt"],
    ["Product- vs. Service-based", "selbst betrieben vs. Dienstleister"], ["Tree- vs. Inference-based", "Prüfer wählt Strategie vs. Scanner testet nach erkannten Diensten"],
    ["Lebenszyklus", "Pre-Assessment → Assessment → Risk → Remediation → Verification → Monitoring"], ["Tools", "Nessus, OpenVAS, Qualys, Nikto, Nuclei, searchsploit"]
  ] },
  { title: "Passwörter & Windows", color: "stahl", rows: [
    ["SAM / NTDS.dit", "lokale Hashes / alle Domänen-Hashes"], ["/etc/shadow", "Linux-Hashes"], ["hashcat -m 1000 / -m 0", "NTLM / MD5"],
    ["hashcat -a 0 / -a 3", "Wörterbuch / Maske"], ["Hydra, Medusa", "Online-Angriffe"], ["John, Hashcat, Ophcrack", "Offline knacken"],
    ["Responder", "LLMNR/NBT-NS-Poisoning"], ["Golden / Silver Ticket", "gefälschtes TGT (krbtgt) / Service-Ticket"],
    ["Kerberoasting / AS-REP Roasting", "Service-Tickets / Konten ohne Pre-Auth knacken"], ["DCSync", "Hashes per Replikation abholen"],
    ["wevtutil cl Security", "Sicherheitsprotokoll löschen (Ereignis 1102)"], ["find / -perm -4000", "SUID-Dateien finden"]
  ] },
  { title: "Metasploit", color: "stahl", rows: [
    ["exploit / payload", "Lücke ausnutzen / was danach läuft"], ["auxiliary", "Scanner, kein Payload"], ["post", "nach dem Einbruch"],
    ["encoder / nop / evasion", "Tarnung, Füllbytes, AV-Umgehung"], ["msfvenom -p … -f exe", "eigenständigen Payload erzeugen"],
    ["Meterpreter", "Payload im Speicher: hashdump, getsystem, clearev"], ["Reverse / Bind Shell", "Opfer ruft an / Opfer wartet"]
  ] },
  { title: "Malware", color: "rose", rows: [
    ["Virus / Wurm / Trojaner", "braucht Wirt / verbreitet sich selbst / getarnt"], ["Polymorph / Metamorph", "neue Verpackung / neuer Code"],
    ["Multipartite", "Bootsektor + Dateien"], ["Cavity", "füllt Lücken, Größe bleibt"], ["Companion", "gleicher Name, andere Endung"],
    ["Dropper / Downloader", "bringt bzw. lädt Malware"], ["Crypter / Packer / Wrapper", "verschlüsselt / komprimiert / bündelt"],
    ["Fileless", "nur im Speicher, LOLBins (PowerShell, WMI, certutil)"], ["Statisch / Dynamisch", "ansehen / ausführen und beobachten"],
    ["Sheep Dip", "isolierter Prüf-PC"], ["Tools", "strings, PEiD, Ghidra, IDA, Process Monitor, Autoruns, Regshot, VirusTotal"]
  ] },
  { title: "Sniffing", color: "cyan", rows: [
    ["MAC Flooding (macof)", "CAM-Tabelle voll → Switch wie Hub"], ["ARP Poisoning", "MITM; Schutz: DAI"], ["DHCP Starvation", "Pool leeren; Schutz: DHCP Snooping"],
    ["Switch Spoofing / Double Tagging", "VLAN Hopping über DTP / zwei 802.1Q-Tags"], ["STP-Angriff", "Root Bridge werden; BPDU Guard"],
    ["Capture-Filter", "host 10.0.0.5 · port 53 · net 10.0.0.0/24"], ["Display-Filter", "ip.addr == x · tcp.port == 80 · http contains \"pass\""],
    ["Sniffer erkennen", "Ping mit falscher MAC, ARP-, DNS-Methode, nmap --script sniffer-detect"]
  ] },
  { title: "Social Engineering", color: "mint", rows: [
    ["Phishing / Spear / Whaling", "Masse / gezielt / Führungskräfte"], ["Vishing / Smishing / Quishing", "Telefon / SMS / QR-Code"],
    ["Tailgating / Piggybacking", "unbemerkt / mit Zustimmung"], ["Pretexting / Quid pro quo", "Vorwand / Gegenleistung"],
    ["Watering Hole", "Lieblingsseite der Zielgruppe infizieren"], ["BEC / CEO-Fraud", "gefälschte Chef-Mail mit Zahlungsauftrag"],
    ["Insider-Arten", "malicious · negligent · professional · compromised"], ["Tools", "SET, GoPhish, Netcraft, PhishTank"]
  ] },
  { title: "DoS & DDoS", color: "rot", rows: [
    ["Volumen / Protokoll / Anwendung", "bps / pps / rps"], ["Smurf / Fraggle", "ICMP / UDP an Broadcast"], ["Slowloris / RUDY", "langsame Header / langsamer POST-Body"],
    ["Ping of Death / Teardrop / LAND", "> 65.535 Byte / überlappende Fragmente / Quelle = Ziel"],
    ["Amplification", "DNS, NTP monlist, Memcached 11211, SSDP, CLDAP"], ["Erkennung", "Activity Profiling · Change-Point · Wavelet"],
    ["Strategien", "Absorb · Degrade · Shut down"], ["Tools", "LOIC, HOIC, hping3, HULK"]
  ] },
  { title: "Session Hijacking", color: "blau", rows: [
    ["Secure / HttpOnly / SameSite", "nur HTTPS / kein JS-Zugriff / gegen CSRF"], ["Session Fixation", "nach Login neue ID vergeben"],
    ["Ablauf", "Sniff → Monitor → Desync → Predict → Inject"], ["SSL Stripping", "HTTPS → HTTP; Schutz: HSTS"],
    ["IPsec AH / ESP", "Integrität / Verschlüsselung + Integrität"], ["Transport / Tunnel", "nur Nutzdaten / ganzes Paket"],
    ["Tools", "Burp (Sequencer), ZAP, Ettercap, Bettercap, Hetty"]
  ] },
  { title: "IDS, Firewall & Honeypot", color: "stahl", rows: [
    ["Snort-Regel", "alert tcp any any -> 10.0.0.0/24 80 (msg:\"…\"; sid:1000001;)"], ["False Negative", "Angriff ohne Alarm (am schlimmsten)"],
    ["Packet Filter / Stateful / Circuit / Application", "L3-4 / Zustand / L5 / L7"], ["Implicit Deny", "am Ende: alles verbieten"],
    ["Tunneling", "Loki (ICMP), AckCmd (ACK), HTTPTunnel, iodine/dnscat2 (DNS), ssh -L/-R/-D"],
    ["Firewalking", "Regeln per TTL erforschen"], ["Honeypots", "Honeyd, KFSensor, Cowrie (SSH), Dionaea, Conpot (ICS)"]
  ] },
  { title: "Web Server & Web Apps", color: "cyan", rows: [
    ["Directory Traversal", "../../etc/passwd"], ["LFI / RFI", "lokale / entfernte Datei einbinden"], ["XSS", "Reflected · Stored · DOM"],
    ["CSRF / SSRF", "Aktion im Namen des Opfers / Server fragt interne Ziele (169.254.169.254)"], ["IDOR / BOLA", "fremde Objekte über ID"],
    ["XXE", "<!ENTITY x SYSTEM \"file:///etc/passwd\">"], ["Header", "HSTS, CSP, X-Frame-Options, X-Content-Type-Options"],
    ["Tools", "Burp, ZAP, Nikto, Gobuster, ffuf, WhatWeb, WPScan, BeEF"], ["SAST / DAST / IAST", "Code / laufende App / Agent in der App"]
  ] },
  { title: "SQL Injection", color: "rose", rows: [
    ["Erster Test", "'"], ["Login-Bypass", "' OR '1'='1' --"], ["Spalten zählen", "ORDER BY 1, 2, 3 …"],
    ["Version", "@@version (MySQL/MSSQL) · version() (PostgreSQL) · v$version (Oracle)"], ["Kommentare", "-- · # (MySQL) · /* */"],
    ["Time-based", "SLEEP(5) · WAITFOR DELAY '0:0:5'"], ["Tabellen", "information_schema.tables / .columns"],
    ["sqlmap", "-u URL --dbs → -D db --tables → -T t --dump · --os-shell · --tamper"], ["NoSQL", "{\"$ne\": null}"], ["Schutz", "Prepared Statements"]
  ] },
  { title: "WLAN & Bluetooth", color: "cyan", rows: [
    ["WEP / WPA / WPA2 / WPA3", "RC4+IV / TKIP / AES-CCMP / SAE"], ["airmon-ng / airodump-ng", "Monitor-Modus / mitschneiden"],
    ["aireplay-ng", "Deauth, Fake Auth, ARP Replay"], ["aircrack-ng / hashcat 22000", "WEP/WPA knacken"], ["Reaver", "WPS-PIN Brute Force"],
    ["EAP-TLS / PEAP / LEAP", "Zertifikate beidseitig / TLS-Tunnel / veraltet"], ["802.11w", "Management Frame Protection gegen Deauth"],
    ["Bluejacking / Bluesnarfing / Bluebugging", "Nachricht / Daten / Kontrolle"], ["Bluesmacking / KNOB / Btlejacking", "DoS / kurzer Schlüssel / BLE übernehmen"]
  ] },
  { title: "Mobile", color: "mint", rows: [
    ["Rooting / Jailbreak", "Android / iOS"], ["Untethered / Tethered", "bleibt nach Neustart / Neustart nur mit PC"],
    ["ADB TCP 5555", "Fernzugriff (PhoneSploit)"], ["Trustjacking", "iTunes-WLAN-Sync missbraucht"], ["SIM Swapping", "SMS-Codes abfangen"],
    ["Tools", "apktool, jadx, MobSF, Frida, objection, Drozer, AndroRAT"], ["MDM / MAM / MTD", "Gerät / Apps / Bedrohungserkennung"],
    ["BYOD / CYOD / COPE / COBO", "Gerätemodelle"]
  ] },
  { title: "IoT & OT", color: "rot", rows: [
    ["MQTT", "1883 / TLS 8883"], ["CoAP", "UDP 5683"], ["Modbus", "TCP 502"], ["DNP3", "TCP 20000"], ["BACnet", "UDP 47808"], ["S7comm (Siemens)", "TCP 102"],
    ["Purdue", "0 Sensoren · 1 PLC · 2 HMI/SCADA · 3 Betrieb · 3,5 DMZ · 4–5 IT"],
    ["Hardware", "UART (Konsole), JTAG (Debug), SPI/I2C (Flash)"], ["Tools", "Shodan, binwalk, IoTSeeker, HackRF, KillerBee, RFCrack, ISF, plcscan"],
    ["Malware", "Mirai, Stuxnet, Triton, Industroyer"]
  ] },
  { title: "Cloud", color: "blau", rows: [
    ["IaaS / PaaS / SaaS", "du verwaltest viel / mittel / wenig"], ["NIST-Rollen", "Consumer · Provider · Carrier · Auditor · Broker"],
    ["Metadaten", "169.254.169.254 (Schutz: IMDSv2)"], ["Docker-API / Kubelet", "TCP 2375 / TCP 10250"],
    ["Angriffs-Tools", "Pacu, S3Scanner, cloud_enum, AzureHound, ROADtools"], ["Audit-Tools", "Prowler, ScoutSuite, CloudSploit, kube-bench, Trivy"],
    ["Logs", "CloudTrail · Azure Monitor · GCP Cloud Audit Logs"], ["Angriffe", "Golden SAML, Wrapping, Cloud Hopping, Cryptojacking, Man-in-the-Cloud"],
    ["CASB / CSPM / CWPP", "Zugriff / Konfiguration / Workloads schützen"]
  ] },
  { title: "Kryptografie", color: "stahl", rows: [
    ["AES", "128-Bit-Block, Schlüssel 128/192/256"], ["DES / 3DES", "56 Bit / 168 Bit (unsicher bzw. veraltet)"], ["RSA / ECC / DH", "Faktorisierung / Kurven / Schlüsselaustausch"],
    ["MD5 / SHA-1 / SHA-256", "128 / 160 / 256 Bit"], ["ECB / CBC / GCM", "Muster sichtbar / verkettet mit IV / mit Echtheitsprüfung"],
    ["Signatur", "mit eigenem privaten Schlüssel"], ["Verschlüsseln", "mit öffentlichem Schlüssel des Empfängers"], ["CRL / OCSP", "Sperrliste / Online-Prüfung"],
    ["Birthday / Meet-in-the-Middle", "Kollisionen / Grund für 3DES statt 2DES"], ["POODLE / FREAK / Logjam / DROWN", "Downgrade-Angriffe auf SSL/TLS"],
    ["Post-Quantum", "ML-KEM (FIPS 203), ML-DSA (204), SLH-DSA (205)"]
  ] }
];

