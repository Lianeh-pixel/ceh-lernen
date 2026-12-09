CEH.add(7, {
  lessons: [
    { t: { de: "Malware-Arten", en: "Types of malware" },
      b: { de: "- **Virus**: hängt sich an Dateien, braucht einen Wirt und eine Aktion des Nutzers.\n- **Wurm**: verbreitet sich **selbstständig** übers Netz.\n- **Trojaner**: tarnt sich als nützliches Programm.\n- **RAT**: Remote Access Trojan, Fernsteuerung.\n- **Ransomware**: verschlüsselt Daten, fordert Lösegeld.\n- **Spyware/Keylogger**: späht aus.\n- **Rootkit**: versteckt sich tief im System.\n- **Fileless Malware**: läuft nur im Speicher, nutzt z. B. PowerShell/WMI („Living off the Land“).\n- **Botnet**: viele infizierte Rechner, gesteuert über **C2**.",
          en: "- **Virus**: attaches to files, needs a host and a user action.\n- **Worm**: spreads **on its own** over the network.\n- **Trojan**: disguises itself as useful software.\n- **RAT**: remote access trojan.\n- **Ransomware**: encrypts data, demands ransom.\n- **Spyware/keylogger**: spies.\n- **Rootkit**: hides deep in the system.\n- **Fileless malware**: lives in memory, uses e.g. PowerShell/WMI (\"living off the land\").\n- **Botnet**: many infected machines controlled via **C2**." },
      m: { de: "Wurm = braucht keinen Klick. Virus = braucht einen Wirt.", en: "Worm = no click needed. Virus = needs a host." } },
    { t: { de: "Bauteile & Tarnung", en: "Components & evasion" },
      b: { de: "- **Dropper**: bringt die Malware aufs System.\n- **Downloader**: lädt weitere Teile nach.\n- **Crypter**: verschlüsselt Malware gegen Virenscanner.\n- **Packer**: komprimiert/verschleiert (z. B. UPX).\n- **Wrapper/Binder**: verbindet Malware mit harmloser Datei.\n- **Exploit Kit**: Webseite, die Browser-Lücken automatisch ausnutzt.\n\nViren-Tarnung: **polymorph** (ändert Verschlüsselung), **metamorph** (schreibt den eigenen Code komplett um), **Stealth** (versteckt Änderungen), **Sparse Infector** (infiziert nur gelegentlich).",
          en: "- **Dropper**: places the malware on the system.\n- **Downloader**: fetches more parts.\n- **Crypter**: encrypts malware to evade AV.\n- **Packer**: compresses/obfuscates (e.g. UPX).\n- **Wrapper/binder**: joins malware with a harmless file.\n- **Exploit kit**: website that exploits browser flaws automatically.\n\nVirus evasion: **polymorphic** (changes encryption), **metamorphic** (rewrites its own code), **stealth** (hides changes), **sparse infector** (infects only occasionally)." },
      m: { de: "Polymorph = andere Verpackung. Metamorph = ganz neuer Körper.", en: "Polymorphic = new wrapping. Metamorphic = completely new body." } },
    { t: { de: "Malware analysieren", en: "Analyzing malware" },
      b: { de: "- **Statische Analyse**: Datei **nicht ausführen**. Hashes, Strings, Header (PE), Imports ansehen. Tools: `strings`, PEiD, PEview, Ghidra, IDA.\n- **Dynamische Analyse**: in einer **Sandbox** ausführen und beobachten: Prozesse, Registry, Netzwerk, Dateien. Tools: Process Monitor, Process Explorer, Wireshark, Regshot, Cuckoo.\n\nImmer isoliert arbeiten (VM ohne Netz, Snapshots).\n\nErkennung: **signaturbasiert** (bekannte Muster), **heuristisch/verhaltensbasiert** (verdächtiges Verhalten), Integritätsprüfung (Hashes).",
          en: "- **Static analysis**: do **not run** the file. Look at hashes, strings, PE headers, imports. Tools: `strings`, PEiD, PEview, Ghidra, IDA.\n- **Dynamic analysis**: run it in a **sandbox** and observe processes, registry, network, files. Tools: Process Monitor, Process Explorer, Wireshark, Regshot, Cuckoo.\n\nAlways work isolated (VM without network, snapshots).\n\nDetection: **signature-based** (known patterns), **heuristic/behavioral** (suspicious behavior), integrity checking (hashes)." },
      m: { de: "Statisch = ansehen. Dynamisch = laufen lassen und beobachten.", en: "Static = inspect. Dynamic = run and watch." } },
    { t: { de: "APT & Schutz", en: "APTs & protection" },
      b: { de: "Ein **APT** (Advanced Persistent Threat) ist ein langer, gezielter, gut finanzierter Angriff (oft staatlich), der lange unentdeckt bleibt.\n\nSchutz: Patches, aktueller Virenschutz/**EDR**, Anwendungs-Whitelisting, Least Privilege, E-Mail-Filter, Makros blockieren, Backups (offline!) gegen Ransomware, Schulungen.",
          en: "An **APT** (advanced persistent threat) is a long, targeted, well-funded attack (often state-backed) that stays undetected for a long time.\n\nProtection: patches, up-to-date AV/**EDR**, application allowlisting, least privilege, email filtering, block macros, (offline!) backups against ransomware, training." } }
  ],
  check: { q: "Which malware spreads across networks without any user interaction?", o: ["Virus", "Worm", "Trojan", "Spyware"], a: 1,
    x: { de: "Ein **Wurm** verbreitet sich selbstständig.", en: "A **worm** self-propagates." } },
  questions: [
    { q: "Malware disguised as a free game that secretly opens a backdoor is a…", o: ["Worm", "Trojan", "Rootkit", "Logic bomb"], a: 1, x: { de: "Tarnung als nützliches Programm = **Trojaner**.", en: "Disguised as useful software = **trojan**." } },
    { q: "Which virus type completely rewrites its own code with each infection?", o: ["Polymorphic", "Metamorphic", "Macro", "Boot sector"], a: 1, x: { de: "**Metamorph** schreibt den Code komplett neu. Polymorph ändert nur die Verschlüsselung.", en: "**Metamorphic** rewrites its code. Polymorphic only changes its encryption." } },
    { q: "Which tool is used to encrypt malware so that antivirus signatures don't match?", o: ["Crypter", "Sniffer", "Debugger", "Scanner"], a: 0, x: { de: "**Crypter** verschlüsseln/verschleiern Malware.", en: "**Crypters** encrypt/obfuscate malware." } },
    { q: "Malware that runs only in memory using PowerShell and WMI is called…", o: ["Fileless malware", "Boot sector virus", "Adware", "Ransomware"], a: 0, x: { de: "Keine Datei auf der Platte → **Fileless**.", en: "No file on disk → **fileless**." } },
    { q: "Examining strings and PE headers of a sample without executing it is…", o: ["Dynamic analysis", "Static analysis", "Fuzzing", "Sandboxing"], a: 1, x: { de: "Nicht ausführen = **statisch**.", en: "Not executing = **static**." } },
    { q: "Which Sysinternals tool records real-time file system, registry and process activity?", o: ["Process Monitor", "Autoruns", "TCPView", "PsExec"], a: 0, x: { de: "**Process Monitor** (ProcMon) zeichnet Datei-, Registry- und Prozessaktivität auf.", en: "**Process Monitor** (ProcMon) logs file, registry and process activity." } },
    { q: "What is the main component that lets an attacker control a botnet?", o: ["Dropper", "Command and control (C2) server", "Packer", "Keylogger"], a: 1, x: { de: "Bots melden sich beim **C2**-Server und holen Befehle.", en: "Bots check in with the **C2** server for commands." } },
    { q: "Which detection method can find previously unknown malware by its behavior?", o: ["Signature-based", "Heuristic/behavioral", "Hash matching", "Checksum"], a: 1, x: { de: "Signaturen kennen nur Bekanntes. **Heuristik** erkennt verdächtiges Verhalten.", en: "Signatures only know known samples. **Heuristics** spot suspicious behavior." } },
    { q: "Which is the best defense against losing data to ransomware?", o: ["Strong Wi-Fi password", "Regular offline backups", "Disabling ICMP", "Using HTTPS"], a: 1, x: { de: "**Offline-Backups**, die die Ransomware nicht erreichen kann.", en: "**Offline backups** the ransomware can't reach." } },
    { q: "A long-term, stealthy, targeted campaign often attributed to nation states is a(n)…", o: ["APT", "DDoS", "Script kiddie attack", "Worm outbreak"], a: 0, x: { de: "**APT** = Advanced Persistent Threat.", en: "**APT** = advanced persistent threat." } },
    { q: "Which component installs malware onto the victim system, often hidden inside another file?", o: ["Dropper", "Payload", "C2", "Obfuscator"], a: 0, x: { de: "Der **Dropper** legt die Malware ab.", en: "The **dropper** deploys the malware." } },
    { q: "Malicious code that triggers only on a specific date or condition is a…", o: ["Logic bomb", "Worm", "Adware", "Spyware"], a: 0, x: { de: "Auslöser Bedingung/Datum → **Logic Bomb**.", en: "Triggered by a condition/date → **logic bomb**." } }
  ],
  cards: [
    { f: "Virus vs. worm", b: "Virus needs a host and user action · worm self-propagates" },
    { f: "Trojan", b: "Malware disguised as legitimate software" },
    { f: "RAT", b: "Remote Access Trojan" },
    { f: "Polymorphic", b: "Changes its encryption/signature each infection" },
    { f: "Metamorphic", b: "Rewrites its entire code each infection" },
    { f: "Crypter / packer", b: "Encrypt / compress malware to evade AV" },
    { f: "Dropper", b: "Installs malware on the target" },
    { f: "Fileless malware", b: "Runs in memory, abuses PowerShell/WMI" },
    { f: "Static vs. dynamic analysis", b: "Inspect without running · run in a sandbox and observe" },
    { f: "APT", b: "Advanced Persistent Threat: long, targeted, stealthy" },
    { f: "Logic bomb", b: "Triggers on a date or condition" }
  ]
});
