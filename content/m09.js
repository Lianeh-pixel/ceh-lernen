CEH.add(9, {
  lessons: [
    { t: { de: "Der Mensch als Schwachstelle", en: "Humans as the weakest link" },
      b: { de: "**Social Engineering** manipuliert Menschen, damit sie Informationen preisgeben oder etwas tun (Link klicken, Tür aufhalten, Passwort sagen).\n\nEs nutzt Gefühle und Prinzipien aus: **Autorität**, **Dringlichkeit**, **Knappheit**, **soziale Bestätigung**, **Vertrauen/Sympathie**, **Angst**, **Hilfsbereitschaft**, **Gier**.\n\nPhasen: Ziel erforschen → Beziehung aufbauen → ausnutzen → abschließen ohne Verdacht.",
          en: "**Social engineering** manipulates people into revealing information or doing something (click a link, hold a door, tell a password).\n\nIt exploits emotions and principles: **authority**, **urgency**, **scarcity**, **social proof**, **trust/liking**, **fear**, **helpfulness**, **greed**.\n\nPhases: research the target → build a relationship → exploit → exit without suspicion." },
      m: { de: "Technik schützt nicht vor einem Mitarbeiter, der hilfsbereit das Passwort sagt.", en: "Technology can't protect against an employee who helpfully gives out a password." } },
    { t: { de: "Menschliche Techniken", en: "Human-based techniques" },
      b: { de: "- **Impersonation**: sich als jemand anderes ausgeben (IT-Support, Chef).\n- **Pretexting**: erfundene Geschichte als Vorwand.\n- **Tailgating**: hinter jemandem durch die Tür, **ohne** dessen Wissen.\n- **Piggybacking**: hinter jemandem durch die Tür, **mit** dessen Zustimmung.\n- **Shoulder Surfing**: über die Schulter schauen.\n- **Dumpster Diving**: im Müll suchen.\n- **Eavesdropping**: Gespräche belauschen.\n- **Reverse Social Engineering**: Angreifer verursacht ein Problem und bietet dann „Hilfe“ an.\n- **Quid pro quo**: Gegenleistung anbieten („Kostenloser Support gegen Ihre Login-Daten“).",
          en: "- **Impersonation**: pretend to be someone else (IT support, boss).\n- **Pretexting**: an invented story as a pretext.\n- **Tailgating**: following someone through a door **without** their knowledge.\n- **Piggybacking**: following someone through a door **with** their consent.\n- **Shoulder surfing**: watching over a shoulder.\n- **Dumpster diving**: searching the trash.\n- **Eavesdropping**: listening to conversations.\n- **Reverse social engineering**: attacker causes a problem and then offers \"help\".\n- **Quid pro quo**: offering something in return (\"free support for your login\")." },
      m: { de: "Tailgating = unbemerkt. Piggybacking = mit Erlaubnis.", en: "Tailgating = unnoticed. Piggybacking = with permission." } },
    { t: { de: "Phishing & Co.", en: "Phishing & friends" },
      b: { de: "- **Phishing**: massenhaft gefälschte E-Mails.\n- **Spear Phishing**: gezielt an eine Person/Gruppe, persönlich zugeschnitten.\n- **Whaling**: Spear Phishing gegen Führungskräfte.\n- **Vishing**: per Telefon (Voice).\n- **Smishing**: per SMS.\n- **Pharming**: Umleitung auf gefälschte Seiten über manipuliertes DNS/hosts, auch ohne Klick auf einen Link.\n- **Watering Hole**: eine Website infizieren, die die Zielgruppe oft besucht.\n- **Baiting**: z. B. präparierter USB-Stick auf dem Parkplatz.\n\nTool: **Social-Engineer Toolkit (SET)**, GoPhish.",
          en: "- **Phishing**: mass fake emails.\n- **Spear phishing**: targeted at one person/group, personalized.\n- **Whaling**: spear phishing against executives.\n- **Vishing**: by phone (voice).\n- **Smishing**: by SMS.\n- **Pharming**: redirect to fake sites via manipulated DNS/hosts, even without clicking a link.\n- **Watering hole**: infect a site the target group often visits.\n- **Baiting**: e.g. a rigged USB stick in the parking lot.\n\nTool: **Social-Engineer Toolkit (SET)**, GoPhish." } },
    { t: { de: "Insider, Identitätsdiebstahl, Schutz", en: "Insiders, identity theft, protection" },
      b: { de: "**Insider** (unzufriedene oder fahrlässige Mitarbeitende) sind schwer zu erkennen, weil sie legitimen Zugang haben.\n\n**Schutz**: Security-Awareness-Schulungen, Phishing-Simulationen, klare Richtlinien (z. B. Rückruf über bekannte Nummer), Zutrittskontrolle mit **Mantrap**, Besucherausweise, Aktenvernichter, Clean-Desk-Policy, MFA, Least Privilege, Separation of Duties.",
          en: "**Insiders** (disgruntled or careless employees) are hard to detect because they have legitimate access.\n\n**Protection**: security awareness training, phishing simulations, clear policies (e.g. call back via a known number), access control with a **mantrap**, visitor badges, shredders, clean desk policy, MFA, least privilege, separation of duties." },
      m: { de: "Die beste Gegenmaßnahme gegen Social Engineering ist Schulung.", en: "The best countermeasure against social engineering is training." } }
  ],
  check: { q: "An attacker calls a bank customer pretending to be the fraud department. Which technique is this?", o: ["Smishing", "Vishing", "Pharming", "Whaling"], a: 1,
    x: { de: "Telefon = **Vishing** (Voice Phishing).", en: "Phone = **vishing** (voice phishing)." } },
  questions: [
    { q: "A phishing email crafted specifically for the CFO of a company is called…", o: ["Smishing", "Whaling", "Pharming", "Baiting"], a: 1, x: { de: "Gezielt gegen Führungskräfte = **Whaling**.", en: "Targeting executives = **whaling**." } },
    { q: "An attacker follows an employee through a secure door without the employee noticing. This is…", o: ["Piggybacking", "Tailgating", "Shoulder surfing", "Pretexting"], a: 1, x: { de: "Unbemerkt = **Tailgating**. Mit Zustimmung wäre es Piggybacking.", en: "Unnoticed = **tailgating**. With consent it would be piggybacking." } },
    { q: "Users are redirected to a fake banking site because their DNS was poisoned, even though they typed the correct URL. What is this?", o: ["Phishing", "Pharming", "Vishing", "Spear phishing"], a: 1, x: { de: "Umleitung über DNS/hosts = **Pharming**.", en: "Redirection via DNS/hosts = **pharming**." } },
    { q: "Attackers compromise a forum frequently visited by engineers of the target company. What attack is this?", o: ["Watering hole", "Whaling", "Dumpster diving", "Quid pro quo"], a: 0, x: { de: "Die „Wasserstelle“ der Zielgruppe infizieren = **Watering Hole**.", en: "Infecting the target group's \"watering hole\" = **watering hole**." } },
    { q: "Leaving infected USB drives in a company parking lot is an example of…", o: ["Baiting", "Tailgating", "Pretexting", "Eavesdropping"], a: 0, x: { de: "Köder auslegen = **Baiting**.", en: "Leaving bait = **baiting**." } },
    { q: "An attacker sabotages a user's PC and then poses as IT support to 'fix' it. This is…", o: ["Reverse social engineering", "Impersonation only", "Phishing", "Shoulder surfing"], a: 0, x: { de: "Problem erzeugen, dann Hilfe anbieten = **Reverse Social Engineering**.", en: "Create a problem, then offer help = **reverse social engineering**." } },
    { q: "Which physical control prevents tailgating by allowing only one person through at a time?", o: ["CCTV", "Mantrap", "Badge reader only", "Fence"], a: 1, x: { de: "**Mantrap** (Personenschleuse) mit zwei Türen.", en: "**Mantrap** with two interlocking doors." } },
    { q: "Which social engineering principle is used in 'Your account will be deleted in 1 hour!'?", o: ["Social proof", "Urgency", "Liking", "Reciprocity"], a: 1, x: { de: "Zeitdruck = **Dringlichkeit**.", en: "Time pressure = **urgency**." } },
    { q: "Searching through a company's trash for documents is…", o: ["Dumpster diving", "Eavesdropping", "Baiting", "Pharming"], a: 0, x: { de: "**Dumpster Diving**. Schutz: Aktenvernichter.", en: "**Dumpster diving**. Defense: shredders." } },
    { q: "Which tool is a framework for creating phishing campaigns and cloned websites?", o: ["Social-Engineer Toolkit (SET)", "Nessus", "Aircrack-ng", "Snort"], a: 0, x: { de: "**SET** bietet Phishing, Website-Klone, Payloads.", en: "**SET** offers phishing, site cloning, payloads." } },
    { q: "What is the most effective countermeasure against social engineering?", o: ["Firewalls", "Security awareness training", "Antivirus", "Encryption"], a: 1, x: { de: "Menschen schulen: **Security Awareness**.", en: "Train the people: **security awareness**." } },
    { q: "A phishing message delivered via SMS is called…", o: ["Vishing", "Smishing", "Whaling", "Spimming"], a: 1, x: { de: "SMS = **Smishing**.", en: "SMS = **smishing**." } }
  ],
  cards: [
    { f: "Spear phishing", b: "Targeted, personalized phishing" },
    { f: "Whaling", b: "Phishing aimed at executives" },
    { f: "Vishing / Smishing", b: "Phishing by phone / by SMS" },
    { f: "Pharming", b: "Redirect to fake sites via DNS or hosts manipulation" },
    { f: "Tailgating vs. piggybacking", b: "Without consent vs. with consent" },
    { f: "Watering hole", b: "Compromise a site the targets often visit" },
    { f: "Baiting", b: "Lure with something tempting, e.g. infected USB stick" },
    { f: "Pretexting", b: "Invented scenario to obtain information" },
    { f: "Reverse social engineering", b: "Cause a problem, then offer help" },
    { f: "Mantrap", b: "Two-door entry that stops tailgating" },
    { f: "Quid pro quo", b: "Offer a service in exchange for information" }
  ]
});
