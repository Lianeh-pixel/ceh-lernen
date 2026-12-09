CEH.add(15, {
  lessons: [
    { t: { de: "Was ist SQL Injection?", en: "What is SQL injection?" },
      b: { de: "Bei **SQL Injection (SQLi)** werden Eingaben direkt in eine Datenbankabfrage eingebaut. Der Angreifer verändert so die Abfrage.\n\nBeispiel Login: `' OR '1'='1' --`\n\nAus `SELECT * FROM users WHERE name='EINGABE'` wird eine Abfrage, die immer wahr ist. `--` kommentiert den Rest aus.\n\nErster Test: ein einzelnes `'` eingeben. Eine Datenbank-Fehlermeldung ist ein starker Hinweis.",
          en: "In **SQL injection (SQLi)**, input is built directly into a database query, letting the attacker change the query.\n\nLogin example: `' OR '1'='1' --`\n\n`SELECT * FROM users WHERE name='INPUT'` becomes a query that is always true. `--` comments out the rest.\n\nFirst test: enter a single `'`. A database error message is a strong hint." },
      m: { de: "Ein einzelnes Hochkomma ist der erste SQLi-Test.", en: "A single quote is the first SQLi test." } },
    { t: { de: "Arten", en: "Types" },
      b: { de: "**In-Band** (Ergebnis im selben Kanal):\n- **Error-based**: Fehlermeldungen verraten Daten.\n- **UNION-based**: `UNION SELECT` hängt eigene Abfragen an. Spaltenzahl vorher mit `ORDER BY` ermitteln.\n\n**Blind / Inferential** (keine Ausgabe):\n- **Boolean-based**: Seite verhält sich bei wahr/falsch anders.\n- **Time-based**: `SLEEP(5)` bzw. `WAITFOR DELAY '0:0:5'`, Antwortzeit verrät die Antwort.\n\n**Out-of-Band**: Daten über DNS/HTTP an den Angreifer schicken.",
          en: "**In-band** (result in the same channel):\n- **Error-based**: error messages leak data.\n- **UNION-based**: `UNION SELECT` appends your own query. Find the column count first with `ORDER BY`.\n\n**Blind / inferential** (no output):\n- **Boolean-based**: page behaves differently for true/false.\n- **Time-based**: `SLEEP(5)` or `WAITFOR DELAY '0:0:5'`, response time reveals the answer.\n\n**Out-of-band**: exfiltrate via DNS/HTTP to the attacker." },
      m: { de: "Keine Ausgabe, aber Verzögerung → Time-based Blind SQLi.", en: "No output, but a delay → time-based blind SQLi." } },
    { t: { de: "Werkzeuge & Tricks", en: "Tools & tricks" },
      b: { de: "**sqlmap** automatisiert Erkennung und Auslesen: `sqlmap -u \"http://site/item?id=1\" --dbs`. Weitere: jSQL, Havij (alt).\n\nWichtige Ziele: `information_schema` (MySQL/MSSQL), `xp_cmdshell` (MSSQL führt Systembefehle aus).\n\nFilter umgehen: Groß-/Kleinschreibung mischen, Kommentare `/**/` statt Leerzeichen, URL-/Hex-Encoding, `char()`-Funktionen, **Second-Order SQLi** (gespeicherte Eingabe wird später ausgeführt).",
          en: "**sqlmap** automates detection and extraction: `sqlmap -u \"http://site/item?id=1\" --dbs`. Others: jSQL, Havij (old).\n\nKey targets: `information_schema` (MySQL/MSSQL), `xp_cmdshell` (MSSQL runs OS commands).\n\nFilter evasion: mixed case, comments `/**/` instead of spaces, URL/hex encoding, `char()` functions, **second-order SQLi** (stored input executed later)." } },
    { t: { de: "Schutz", en: "Defenses" },
      b: { de: "- **Prepared Statements / parametrisierte Abfragen** (wichtigste Maßnahme)\n- Stored Procedures (richtig umgesetzt)\n- Eingaben per **Allowlist** prüfen\n- Datenbankkonto mit **Least Privilege**\n- Keine detaillierten Fehlermeldungen anzeigen\n- **WAF** als zusätzliche Schicht",
          en: "- **Prepared statements / parameterized queries** (the key measure)\n- Stored procedures (implemented correctly)\n- Validate input with an **allowlist**\n- Database account with **least privilege**\n- Don't show detailed error messages\n- **WAF** as an extra layer" },
      m: { de: "Gegen SQLi: Prepared Statements.", en: "Against SQLi: prepared statements." } }
  ],
  check: { q: "Which is the most effective defense against SQL injection?", o: ["Hiding error messages", "Parameterized queries", "A WAF", "Using HTTPS"], a: 1,
    x: { de: "**Parametrisierte Abfragen** trennen Code und Daten.", en: "**Parameterized queries** separate code and data." } },
  questions: [
    { q: "An attacker injects 'AND SLEEP(5)--' and the page loads 5 seconds later. What technique is this?", o: ["Error-based", "UNION-based", "Time-based blind", "Out-of-band"], a: 2, x: { de: "Verzögerung als Antwort → **Time-based Blind**.", en: "Delay as answer → **time-based blind**." } },
    { q: "Which clause is used to determine the number of columns before a UNION attack?", o: ["ORDER BY", "GROUP BY", "HAVING", "LIMIT"], a: 0, x: { de: "`ORDER BY 1,2,3…` bis ein Fehler kommt.", en: "`ORDER BY 1,2,3…` until an error occurs." } },
    { q: "Which tool automates detection and exploitation of SQL injection?", o: ["sqlmap", "Nikto", "Hydra", "Wireshark"], a: 0, x: { de: "**sqlmap**.", en: "**sqlmap**." } },
    { q: "Which MSSQL stored procedure allows OS command execution?", o: ["xp_cmdshell", "sp_who", "sp_help", "xp_logininfo"], a: 0, x: { de: "**xp_cmdshell**.", en: "**xp_cmdshell**." } },
    { q: "Which MSSQL command causes a time delay?", o: ["SLEEP(5)", "WAITFOR DELAY '0:0:5'", "pg_sleep(5)", "BENCHMARK()"], a: 1, x: { de: "MSSQL: `WAITFOR DELAY`. MySQL: `SLEEP()`, PostgreSQL: `pg_sleep()`.", en: "MSSQL: `WAITFOR DELAY`. MySQL: `SLEEP()`, PostgreSQL: `pg_sleep()`." } },
    { q: "What does '--' do in an injected SQL string?", o: ["Ends the statement and comments out the rest", "Subtracts values", "Starts a UNION", "Escapes quotes"], a: 0, x: { de: "`--` ist ein **Kommentar**, der Rest wird ignoriert.", en: "`--` is a **comment**, the rest is ignored." } },
    { q: "Input stored safely in a database but later used unsafely in another query is…", o: ["Second-order SQLi", "Blind SQLi", "Error-based SQLi", "UNION SQLi"], a: 0, x: { de: "Später ausgeführt = **Second-Order**.", en: "Executed later = **second-order**." } },
    { q: "Which database contains metadata about all tables and columns in MySQL?", o: ["information_schema", "master", "sysadmin", "pg_catalog"], a: 0, x: { de: "**information_schema**.", en: "**information_schema**." } },
    { q: "The page shows different content for 'AND 1=1' and 'AND 1=2'. Which technique?", o: ["Boolean-based blind", "Time-based blind", "Out-of-band", "Stacked queries"], a: 0, x: { de: "Wahr/falsch unterscheidbar → **Boolean-based**.", en: "True/false distinguishable → **boolean-based**." } },
    { q: "Replacing spaces with /**/ in a payload is used to…", o: ["Evade filters/WAF", "Speed up queries", "Encrypt data", "Create users"], a: 0, x: { de: "Kommentare als Leerzeichen umgehen **Filter**.", en: "Comments as spaces bypass **filters**." } },
    { q: "Exfiltrating query results via DNS lookups to an attacker's domain is…", o: ["Out-of-band SQLi", "Error-based SQLi", "UNION SQLi", "Tautology"], a: 0, x: { de: "Anderer Kanal = **Out-of-Band**.", en: "Different channel = **out-of-band**." } },
    { q: "Why should the database account of a web app have minimal rights?", o: ["Faster queries", "Limits damage if SQLi succeeds", "Required by HTTP", "Prevents XSS"], a: 1, x: { de: "**Least Privilege** begrenzt den Schaden.", en: "**Least privilege** limits damage." } }
  ],
  cards: [
    { f: "' OR '1'='1' --", b: "Classic tautology to bypass login" },
    { f: "Error-based SQLi", b: "Error messages reveal data" },
    { f: "UNION-based SQLi", b: "UNION SELECT appends attacker query · find columns with ORDER BY" },
    { f: "Boolean-based blind", b: "True/false page differences" },
    { f: "Time-based blind", b: "SLEEP() / WAITFOR DELAY" },
    { f: "Out-of-band SQLi", b: "Exfiltrate via DNS/HTTP" },
    { f: "Second-order SQLi", b: "Stored input executed later" },
    { f: "xp_cmdshell", b: "MSSQL: run OS commands" },
    { f: "sqlmap", b: "Automated SQLi tool" },
    { f: "Main SQLi defense", b: "Prepared statements / parameterized queries" }
  ]
});
