CEH.add(19, {
  lessons: [
    { t: { de: "Cloud-Modelle", en: "Cloud models" },
      b: { de: "Servicemodelle:\n- **IaaS**: Infrastruktur (VMs, Netz), z. B. AWS EC2\n- **PaaS**: Plattform für eigene Apps\n- **SaaS**: fertige Software, z. B. Microsoft 365\n- Dazu **FaaS/Serverless** (AWS Lambda), **CaaS** (Container)\n\nBereitstellung: **Public**, **Private**, **Community**, **Hybrid**, **Multi-Cloud**.\n\n**Shared Responsibility**: Der Anbieter schützt die Cloud, der Kunde schützt, was er **in** die Cloud legt. Je mehr \"aaS\", desto mehr übernimmt der Anbieter.",
          en: "Service models:\n- **IaaS**: infrastructure (VMs, network), e.g. AWS EC2\n- **PaaS**: platform for your own apps\n- **SaaS**: finished software, e.g. Microsoft 365\n- Plus **FaaS/serverless** (AWS Lambda), **CaaS** (containers)\n\nDeployment: **public**, **private**, **community**, **hybrid**, **multi-cloud**.\n\n**Shared responsibility**: the provider secures the cloud, the customer secures what they put **in** the cloud. The higher the \"aaS\", the more the provider handles." },
      m: { de: "IaaS: du verwaltest das meiste. SaaS: der Anbieter.", en: "IaaS: you manage most. SaaS: the provider does." } },
    { t: { de: "Container & Serverless", en: "Containers & serverless" },
      b: { de: "**Docker** verpackt Apps in Container, **Kubernetes** orchestriert sie (Pods, Nodes, API-Server, etcd).\n\nRisiken:\n- Images mit Schwachstellen oder Geheimnissen\n- Container mit `--privileged` oder Root → **Container Escape**\n- offene Docker-API (TCP 2375) oder Kubernetes-Dashboard\n- ungeschützter **etcd** (Secrets)\n\nScanner: **Trivy**, Clair, kube-hunter, kube-bench.",
          en: "**Docker** packages apps in containers, **Kubernetes** orchestrates them (pods, nodes, API server, etcd).\n\nRisks:\n- images with vulnerabilities or secrets\n- containers with `--privileged` or root → **container escape**\n- exposed Docker API (TCP 2375) or Kubernetes dashboard\n- unprotected **etcd** (secrets)\n\nScanners: **Trivy**, Clair, kube-hunter, kube-bench." } },
    { t: { de: "Cloud-Angriffe", en: "Cloud attacks" },
      b: { de: "- **Fehlkonfiguration**: öffentliche **S3-Buckets** / Blob-Speicher (häufigster Fehler)\n- gestohlene **Access Keys** (z. B. in GitHub-Repos)\n- **SSRF** auf den Metadaten-Dienst `169.254.169.254` → Zugangsdaten\n- **Cloud Hopping**: über einen Dienstleister zu dessen Kunden\n- **Cryptojacking** auf gekaperten Instanzen\n- **Side-Channel / Cross-VM** auf geteilter Hardware\n- **Cloudborne**: Backdoor in der Firmware von Bare-Metal-Servern\n- **Man-in-the-Cloud**: Sync-Token von Dropbox & Co. stehlen\n\nTools: **Pacu** (AWS-Angriffs-Framework), **ScoutSuite**, **Prowler**, **S3Scanner**, CloudGoat (Übungsumgebung).",
          en: "- **Misconfiguration**: public **S3 buckets** / blob storage (most common)\n- stolen **access keys** (e.g. in GitHub repos)\n- **SSRF** to the metadata service `169.254.169.254` → credentials\n- **Cloud hopping**: via a service provider to its customers\n- **Cryptojacking** on hijacked instances\n- **Side channel / cross-VM** on shared hardware\n- **Cloudborne**: backdoor in bare-metal server firmware\n- **Man-in-the-cloud**: stealing sync tokens of Dropbox & co.\n\nTools: **Pacu** (AWS exploitation framework), **ScoutSuite**, **Prowler**, **S3Scanner**, CloudGoat (practice lab)." },
      m: { de: "Häufigstes Cloud-Problem: Fehlkonfiguration.", en: "Most common cloud problem: misconfiguration." } },
    { t: { de: "Schutz", en: "Defenses" },
      b: { de: "- **IAM** mit Least Privilege, MFA, keine Root-Konten im Alltag\n- Keys nie im Code, **Secrets Manager**, Schlüssel rotieren\n- Speicher privat, Verschlüsselung at rest und in transit\n- **IMDSv2** in AWS (schützt Metadaten vor SSRF)\n- Logging: AWS **CloudTrail**, Azure Monitor\n- **CASB** (Cloud Access Security Broker), **CSPM** (Posture Management), **CWPP**\n- **Zero Trust**",
          en: "- **IAM** with least privilege, MFA, no root accounts for daily work\n- Never keys in code, **secrets manager**, rotate keys\n- Private storage, encryption at rest and in transit\n- **IMDSv2** on AWS (protects metadata from SSRF)\n- Logging: AWS **CloudTrail**, Azure Monitor\n- **CASB** (cloud access security broker), **CSPM** (posture management), **CWPP**\n- **Zero trust**" } }
  ],
  check: { q: "In the shared responsibility model for IaaS, who is responsible for patching the guest operating system?", o: ["The cloud provider", "The customer", "Nobody", "The hypervisor vendor"], a: 1,
    x: { de: "Bei IaaS verwaltet der **Kunde** das Betriebssystem.", en: "In IaaS the **customer** manages the OS." } },
  questions: [
    { q: "Which cloud model provides ready-to-use applications like webmail?", o: ["IaaS", "PaaS", "SaaS", "FaaS"], a: 2, x: { de: "Fertige Software = **SaaS**.", en: "Finished software = **SaaS**." } },
    { q: "Which IP address hosts the instance metadata service in AWS, Azure and GCP?", o: ["127.0.0.1", "169.254.169.254", "10.0.0.1", "192.168.0.1"], a: 1, x: { de: "**169.254.169.254**, oft Ziel von SSRF.", en: "**169.254.169.254**, often an SSRF target." } },
    { q: "What is the most common cause of cloud data breaches?", o: ["Hypervisor exploits", "Misconfiguration", "Quantum attacks", "Physical theft"], a: 1, x: { de: "**Fehlkonfiguration**, z. B. offene Buckets.", en: "**Misconfiguration**, e.g. open buckets." } },
    { q: "Which tool is an AWS exploitation framework?", o: ["Pacu", "Nikto", "Reaver", "Ettercap"], a: 0, x: { de: "**Pacu** von Rhino Security.", en: "**Pacu** by Rhino Security." } },
    { q: "Attackers breach a managed service provider to reach its customers. This is…", o: ["Cloud hopping", "Cryptojacking", "Cloudborne", "Wrapping"], a: 0, x: { de: "**Cloud Hopping** (Operation Cloud Hopper).", en: "**Cloud hopping** (Operation Cloud Hopper)." } },
    { q: "Using hijacked cloud instances to mine cryptocurrency is…", o: ["Cryptojacking", "Ransomware", "Phlashing", "Pharming"], a: 0, x: { de: "**Cryptojacking**.", en: "**Cryptojacking**." } },
    { q: "Which AWS feature requires a session token and mitigates SSRF against metadata?", o: ["IMDSv2", "S3 versioning", "CloudFront", "Route 53"], a: 0, x: { de: "**IMDSv2**.", en: "**IMDSv2**." } },
    { q: "Which Kubernetes component stores cluster state including secrets?", o: ["etcd", "kubelet", "kube-proxy", "Ingress"], a: 0, x: { de: "**etcd**.", en: "**etcd**." } },
    { q: "Which unauthenticated Docker daemon port is a common finding?", o: ["2375", "3389", "8443", "5900"], a: 0, x: { de: "**2375** (unverschlüsselt). TLS: 2376.", en: "**2375** (unencrypted). TLS: 2376." } },
    { q: "Which security service sits between users and cloud services to enforce policies?", o: ["CASB", "HIDS", "RADIUS", "NAT"], a: 0, x: { de: "**CASB**.", en: "**CASB**." } },
    { q: "Stealing a file-sync token to access a user's cloud storage is…", o: ["Man-in-the-cloud", "Session fixation", "Cloud hopping", "Side channel"], a: 0, x: { de: "**Man-in-the-Cloud**.", en: "**Man-in-the-cloud**." } },
    { q: "Which AWS service records API activity for auditing?", o: ["CloudTrail", "Lambda", "EC2", "S3 Glacier"], a: 0, x: { de: "**CloudTrail**.", en: "**CloudTrail**." } },
    { q: "Breaking out of a container to the host system is called…", o: ["Container escape", "VM sprawl", "Pivoting", "Tunneling"], a: 0, x: { de: "**Container Escape**.", en: "**Container escape**." } }
  ],
  cards: [
    { f: "IaaS / PaaS / SaaS", b: "Infrastructure / platform / software as a service" },
    { f: "Shared responsibility", b: "Provider: security OF the cloud · customer: security IN the cloud" },
    { f: "169.254.169.254", b: "Cloud instance metadata service" },
    { f: "IMDSv2", b: "AWS metadata with session token (anti-SSRF)" },
    { f: "Pacu", b: "AWS exploitation framework" },
    { f: "Cloud hopping", b: "Attack customers via their service provider" },
    { f: "Cloudborne", b: "Firmware backdoor on bare-metal cloud servers" },
    { f: "Man-in-the-cloud", b: "Stolen sync token" },
    { f: "CASB", b: "Cloud access security broker" },
    { f: "etcd", b: "Kubernetes key-value store (secrets)" },
    { f: "Docker API port", b: "2375 (plain) / 2376 (TLS)" }
  ]
});
