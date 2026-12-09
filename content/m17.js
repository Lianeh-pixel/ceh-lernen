CEH.add(17, {
  lessons: [
    { t: { de: "Mobile Risiken", en: "Mobile risks" },
      b: { de: "Smartphones sind Rechner mit Kamera, GPS, Mikrofon und Firmenzugang. Die **OWASP Mobile Top 10 (2024)** nennen u. a.: unsichere Zugangsdaten-Nutzung, unsichere Lieferkette, unsichere Authentifizierung, unzureichende Eingabeprüfung, unsichere Kommunikation, schwacher Datenschutz, fehlender Binärschutz, Fehlkonfiguration, unsichere Datenspeicherung, schwache Kryptografie.\n\nAngriffswege: bösartige Apps, unsichere WLANs, SMS (**Smishing**), Sideloading, veraltete Systeme.",
          en: "Smartphones are computers with camera, GPS, microphone and corporate access. The **OWASP Mobile Top 10 (2024)** lists e.g.: improper credential usage, inadequate supply chain security, insecure authentication, insufficient input validation, insecure communication, inadequate privacy controls, insufficient binary protections, security misconfiguration, insecure data storage, insufficient cryptography.\n\nAttack vectors: malicious apps, insecure Wi-Fi, SMS (**smishing**), sideloading, outdated OS." } },
    { t: { de: "Android & iOS", en: "Android & iOS" },
      b: { de: "**Android**: Linux-Kernel, Apps als **APK**, jede App in eigener Sandbox, Rechte im Manifest. **Rooting** gibt volle Kontrolle (Tools: Magisk, KingoRoot). Sideloading aus fremden Quellen ist ein Risiko.\n\n**iOS**: geschlossenes System, Apps signiert und aus dem App Store, **Secure Enclave**. **Jailbreaking** hebt die Sperren auf.\n- **Untethered**: bleibt nach Neustart.\n- **Semi-tethered**: nach Neustart normal, Jailbreak per Tool neu.\n- **Tethered**: Neustart nur mit Computer.\n- **Semi-untethered**: Jailbreak per App auf dem Gerät neu starten.",
          en: "**Android**: Linux kernel, apps as **APK**, each app in its own sandbox, permissions in the manifest. **Rooting** grants full control (tools: Magisk, KingoRoot). Sideloading from unknown sources is a risk.\n\n**iOS**: closed system, apps signed and from the App Store, **Secure Enclave**. **Jailbreaking** removes restrictions.\n- **Untethered**: survives reboot.\n- **Semi-tethered**: boots normally, re-jailbreak with a computer tool.\n- **Tethered**: can only boot with a computer.\n- **Semi-untethered**: re-jailbreak via an app on the device." },
      m: { de: "Rooting = Android. Jailbreak = iOS.", en: "Rooting = Android. Jailbreak = iOS." } },
    { t: { de: "Angriffe", en: "Attacks" },
      b: { de: "- **SMS-Phishing (Smishing)**, gefälschte Apps, **Repackaging** (echte App mit Schadcode neu verpackt)\n- **SIM Swapping**: Nummer auf neue SIM übertragen, um SMS-Codes abzufangen\n- **Stagefright**: Android-Lücke über präparierte MMS\n- **Agent Smith**: ersetzt Apps durch Schadversionen\n- **Spyware/Stalkerware**, **Bank-Trojaner** mit Overlay-Fenstern\n- **Camfecting**: Kamera heimlich einschalten\n- Fernzugriff mit **AndroRAT**, Pentest mit **Drozer**, **MobSF**, Frida",
          en: "- **SMS phishing (smishing)**, fake apps, **repackaging** (real app rebuilt with malicious code)\n- **SIM swapping**: moving a number to a new SIM to intercept SMS codes\n- **Stagefright**: Android flaw via crafted MMS\n- **Agent Smith**: replaces apps with malicious versions\n- **Spyware/stalkerware**, **banking trojans** with overlay windows\n- **Camfecting**: secretly turning on the camera\n- Remote access with **AndroRAT**, testing with **Drozer**, **MobSF**, Frida" } },
    { t: { de: "Schutz & MDM", en: "Protection & MDM" },
      b: { de: "**Mobile Device Management (MDM)** verwaltet Firmengeräte zentral: Richtlinien, Verschlüsselung, Fernlöschung, App-Kontrolle. Beispiele: Microsoft Intune, IBM MaaS360.\n\n**BYOD** (Bring Your Own Device): private Geräte im Firmennetz, Trennung per **Containerisierung**.\n\nTipps: Updates, nur offizielle Stores, Bildschirmsperre, Verschlüsselung, keine Root/Jailbreak, App-Rechte prüfen, VPN in fremden WLANs, keine SMS als zweiter Faktor.",
          en: "**Mobile device management (MDM)** manages corporate devices centrally: policies, encryption, remote wipe, app control. Examples: Microsoft Intune, IBM MaaS360.\n\n**BYOD** (bring your own device): private devices on the corporate network, separated via **containerization**.\n\nTips: updates, official stores only, screen lock, encryption, no root/jailbreak, review app permissions, VPN on foreign Wi-Fi, avoid SMS as a second factor." } }
  ],
  check: { q: "A jailbroken iPhone that keeps the jailbreak after a normal reboot without any computer is…", o: ["Tethered", "Untethered", "Semi-tethered", "Rooted"], a: 1,
    x: { de: "Bleibt nach Neustart → **Untethered**.", en: "Survives reboot → **untethered**." } },
  questions: [
    { q: "Gaining privileged control over an Android device is called…", o: ["Jailbreaking", "Rooting", "Sideloading", "Bricking"], a: 1, x: { de: "Android = **Rooting**.", en: "Android = **rooting**." } },
    { q: "Which jailbreak type requires a computer to boot the device every time?", o: ["Tethered", "Untethered", "Semi-untethered", "Semi-tethered"], a: 0, x: { de: "**Tethered**: ohne Computer startet es nicht.", en: "**Tethered**: it won't boot without a computer." } },
    { q: "An attacker convinces a carrier to move the victim's number to a new SIM to intercept 2FA codes. This is…", o: ["SIM swapping", "Bluesnarfing", "Smishing", "Camfecting"], a: 0, x: { de: "**SIM Swapping**.", en: "**SIM swapping**." } },
    { q: "Which Android vulnerability could be triggered by a crafted MMS message?", o: ["Stagefright", "Heartbleed", "KRACK", "Shellshock"], a: 0, x: { de: "**Stagefright** (Medienbibliothek).", en: "**Stagefright** (media library)." } },
    { q: "Which solution lets a company enforce policies and remotely wipe employee phones?", o: ["MDM", "IDS", "SIEM", "DLP only"], a: 0, x: { de: "**Mobile Device Management**.", en: "**Mobile device management**." } },
    { q: "Installing apps from outside the official store is called…", o: ["Sideloading", "Rooting", "Tethering", "Spoofing"], a: 0, x: { de: "**Sideloading**.", en: "**Sideloading**." } },
    { q: "A legitimate app is decompiled, injected with malware and republished. This is…", o: ["Repackaging", "Jailbreaking", "Fuzzing", "Pharming"], a: 0, x: { de: "**Repackaging**.", en: "**Repackaging**." } },
    { q: "Which framework is used for security testing of Android apps and IPC?", o: ["Drozer", "Nikto", "Kismet", "Snort"], a: 0, x: { de: "**Drozer**.", en: "**Drozer**." } },
    { q: "Which tool performs automated static and dynamic analysis of mobile apps?", o: ["MobSF", "Wireshark", "Nessus", "Hashcat"], a: 0, x: { de: "**MobSF** (Mobile Security Framework).", en: "**MobSF** (Mobile Security Framework)." } },
    { q: "Separating corporate data from personal data on a BYOD phone is done by…", o: ["Containerization", "Rooting", "Jamming", "Port forwarding"], a: 0, x: { de: "**Containerisierung**.", en: "**Containerization**." } },
    { q: "Which iOS hardware component protects keys and biometric data?", o: ["Secure Enclave", "TPM 1.2", "BIOS", "Baseband"], a: 0, x: { de: "**Secure Enclave**.", en: "**Secure Enclave**." } },
    { q: "Secretly activating a device's camera to spy on the user is…", o: ["Camfecting", "Bluejacking", "Smishing", "Rooting"], a: 0, x: { de: "**Camfecting**.", en: "**Camfecting**." } }
  ],
  cards: [
    { f: "Rooting vs. jailbreaking", b: "Android vs. iOS privilege escalation" },
    { f: "Tethered jailbreak", b: "Needs a computer to boot" },
    { f: "Untethered jailbreak", b: "Survives reboot on its own" },
    { f: "Sideloading", b: "Installing apps outside the official store" },
    { f: "SIM swapping", b: "Hijack a phone number to get SMS codes" },
    { f: "Stagefright", b: "Android media flaw via MMS" },
    { f: "MDM", b: "Central management, policies, remote wipe" },
    { f: "BYOD", b: "Bring your own device" },
    { f: "Repackaging", b: "Legit app rebuilt with malware" },
    { f: "Drozer / MobSF", b: "Android testing / mobile app analysis" }
  ]
});
