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
  ] }
];
