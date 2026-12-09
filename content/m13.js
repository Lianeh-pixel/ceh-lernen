CEH.add(13, {
  lessons: [
    { t: { de: "Webserver verstehen", en: "Understanding web servers" },
      b: { de: "Ein **Webserver** liefert Inhalte per HTTP/HTTPS aus. Bekannt: **Apache**, **Nginx**, **Microsoft IIS**.\n\nAngriffsfläche:\n- Fehlkonfiguration (Standardseiten, Directory Listing, Beispielskripte)\n- veraltete Software und Module\n- zu viele Rechte des Server-Prozesses\n- unsichere Dienste daneben (FTP, Admin-Oberflächen)\n\nWebserver ≠ Webanwendung: Hier geht es um den Server selbst.",
          en: "A **web server** delivers content over HTTP/HTTPS. Well known: **Apache**, **Nginx**, **Microsoft IIS**.\n\nAttack surface:\n- misconfiguration (default pages, directory listing, sample scripts)\n- outdated software and modules\n- excessive privileges of the server process\n- insecure services alongside (FTP, admin panels)\n\nWeb server ≠ web application: this module is about the server itself." } },
    { t: { de: "Typische Angriffe", en: "Typical attacks" },
      b: { de: "- **Directory Traversal**: `../../etc/passwd` verlässt das Web-Verzeichnis.\n- **Website Defacement**: Startseite verändern.\n- **HTTP Response Splitting**: CRLF (`%0d%0a`) in Header einschleusen.\n- **Web Cache Poisoning**: falsche Inhalte in den Cache bringen.\n- **DNS Server Hijacking**, **DoS**, **SSH-Brute-Force**.\n- **Server Misconfiguration**: z. B. aktivierte HTTP-Methoden **PUT/DELETE/TRACE**.\n- **Shellshock** (Bash, CGI) und **Heartbleed** (OpenSSL) als bekannte Beispiele.",
          en: "- **Directory traversal**: `../../etc/passwd` escapes the web root.\n- **Website defacement**: altering the homepage.\n- **HTTP response splitting**: injecting CRLF (`%0d%0a`) into headers.\n- **Web cache poisoning**: placing false content in the cache.\n- **DNS server hijacking**, **DoS**, **SSH brute force**.\n- **Server misconfiguration**: e.g. enabled HTTP methods **PUT/DELETE/TRACE**.\n- **Shellshock** (Bash, CGI) and **Heartbleed** (OpenSSL) as famous examples." },
      m: { de: "../ = raus aus dem Web-Ordner (Directory Traversal).", en: "../ = out of the web folder (directory traversal)." } },
    { t: { de: "Vorgehen & Tools", en: "Methodology & tools" },
      b: { de: "1. **Information Gathering** (whois, robots.txt)\n2. **Footprinting**: **Banner Grabbing** mit `nc`, `telnet`, `curl -I`, httprecon\n3. **Website Mirroring**: Seite kopieren (HTTrack, wget)\n4. **Vulnerability Scanning**: **Nikto**, Nessus, Nmap-NSE (`http-enum`)\n5. **Session Hijacking**, Passwort-Angriffe\n\nVerzeichnisse finden: **Gobuster**, **dirb**, DirBuster. Framework: **Metasploit**.",
          en: "1. **Information gathering** (whois, robots.txt)\n2. **Footprinting**: **banner grabbing** with `nc`, `telnet`, `curl -I`, httprecon\n3. **Website mirroring**: copy the site (HTTrack, wget)\n4. **Vulnerability scanning**: **Nikto**, Nessus, Nmap NSE (`http-enum`)\n5. **Session hijacking**, password attacks\n\nFinding directories: **Gobuster**, **dirb**, DirBuster. Framework: **Metasploit**." } },
    { t: { de: "Härtung", en: "Hardening" },
      b: { de: "- Patches einspielen, unnötige Module/Dienste/Beispieldateien entfernen\n- **Directory Listing aus**, Server-Banner verstecken (`ServerTokens Prod`)\n- Unnötige HTTP-Methoden deaktivieren\n- Server-Prozess mit wenig Rechten, Web-Root auf eigener Partition\n- TLS, HSTS, WAF davor, Logs überwachen\n- Admin-Oberflächen nur intern erreichbar",
          en: "- Apply patches, remove unnecessary modules/services/sample files\n- **Disable directory listing**, hide server banners (`ServerTokens Prod`)\n- Disable unnecessary HTTP methods\n- Run the server process with low privileges, web root on its own partition\n- TLS, HSTS, a WAF in front, monitor logs\n- Admin panels reachable only internally" } }
  ],
  check: { q: "A request contains '../../../etc/passwd'. What attack is being attempted?", o: ["SQL injection", "Directory traversal", "XSS", "CSRF"], a: 1,
    x: { de: "`../` verlässt das Web-Verzeichnis → **Directory Traversal**.", en: "`../` leaves the web root → **directory traversal**." } },
  questions: [
    { q: "Which tool is a classic web server vulnerability scanner?", o: ["Nikto", "John the Ripper", "Aircrack-ng", "Maltego"], a: 0, x: { de: "**Nikto** prüft Webserver auf bekannte Probleme.", en: "**Nikto** checks web servers for known issues." } },
    { q: "Which tool copies an entire website for offline analysis?", o: ["HTTrack", "Hydra", "Snort", "Netcat"], a: 0, x: { de: "**HTTrack** spiegelt Websites.", en: "**HTTrack** mirrors websites." } },
    { q: "Injecting %0d%0a into a header to create a second response is…", o: ["HTTP response splitting", "Cache poisoning", "Clickjacking", "Directory traversal"], a: 0, x: { de: "CRLF-Injection → **HTTP Response Splitting**.", en: "CRLF injection → **HTTP response splitting**." } },
    { q: "Which command grabs a web server banner?", o: ["curl -I http://target", "ping target", "nslookup target", "arp -a"], a: 0, x: { de: "`curl -I` zeigt die Header inkl. `Server:`.", en: "`curl -I` shows headers including `Server:`." } },
    { q: "Which vulnerability allowed command execution through Bash environment variables via CGI?", o: ["Heartbleed", "Shellshock", "POODLE", "EternalBlue"], a: 1, x: { de: "**Shellshock** (CVE-2014-6271).", en: "**Shellshock** (CVE-2014-6271)." } },
    { q: "Heartbleed leaked memory from servers running vulnerable…", o: ["Apache Struts", "OpenSSL", "IIS", "Bash"], a: 1, x: { de: "**OpenSSL** Heartbeat-Erweiterung.", en: "**OpenSSL** heartbeat extension." } },
    { q: "Which tool brute-forces hidden directories on a web server?", o: ["Gobuster", "Wireshark", "Nmap -sU", "Tcpdump"], a: 0, x: { de: "**Gobuster** (auch dirb, DirBuster).", en: "**Gobuster** (also dirb, DirBuster)." } },
    { q: "Which HTTP method can let an attacker upload files if enabled carelessly?", o: ["GET", "PUT", "HEAD", "OPTIONS"], a: 1, x: { de: "**PUT** legt Dateien auf dem Server ab.", en: "**PUT** places files on the server." } },
    { q: "Changing a website's homepage to show the attacker's message is…", o: ["Defacement", "Pharming", "Phishing", "Spoofing"], a: 0, x: { de: "**Website Defacement**.", en: "**Website defacement**." } },
    { q: "Which Apache setting reduces information in the Server header?", o: ["ServerTokens Prod", "AllowOverride All", "Options Indexes", "KeepAlive On"], a: 0, x: { de: "`ServerTokens Prod` zeigt nur „Apache“.", en: "`ServerTokens Prod` shows only \"Apache\"." } },
    { q: "Which file may reveal hidden paths the site owner doesn't want indexed?", o: ["robots.txt", "index.html", ".bashrc", "hosts"], a: 0, x: { de: "**robots.txt** nennt oft interessante Pfade.", en: "**robots.txt** often lists interesting paths." } },
    { q: "Placing malicious content in a proxy's cache so other users receive it is…", o: ["Web cache poisoning", "Session fixation", "ARP poisoning", "Smurf"], a: 0, x: { de: "**Web Cache Poisoning**.", en: "**Web cache poisoning**." } }
  ],
  cards: [
    { f: "Directory traversal", b: "../ sequences to escape the web root" },
    { f: "HTTP response splitting", b: "CRLF injection (%0d%0a) into headers" },
    { f: "Nikto", b: "Web server vulnerability scanner" },
    { f: "HTTrack", b: "Website mirroring tool" },
    { f: "Gobuster / dirb", b: "Directory brute forcing" },
    { f: "Shellshock", b: "Bash bug, command execution via CGI" },
    { f: "Heartbleed", b: "OpenSSL heartbeat memory leak" },
    { f: "Web cache poisoning", b: "Malicious content served from cache" },
    { f: "Banner grabbing (web)", b: "nc, telnet, curl -I, httprecon" },
    { f: "ServerTokens Prod", b: "Apache: minimal Server header" }
  ]
});
