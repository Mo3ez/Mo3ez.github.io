/* =========================================================
   abdelmouezamine.fr — V2 Interactive Engine (Vanilla ES6)
   - Zero innerHTML sur entrée utilisateur (100 % textContent)
   - FR / EN i18n + Thème Dark / Light persistés
   - Mission Control · SEC-01 Lab · Exploded Stack · Ledger · Terminal
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================
  // 1. DONNÉES BILINGUES (FR / EN)
  // =========================================================
  const UI_STRINGS = {
    fr: {
      'nav.projects': 'Travaux',
      'nav.lab': 'Dossier IA',
      'nav.stack': 'Architecture',
      'nav.timeline': 'Parcours',
      'nav.contact': 'Contact',
      'hero.status': 'Disponible · Alternance Sept. 2027 (24 mois)',
      'hero.role': 'Pentest & Sécurité des applications IA',
      'hero.desc': 'Élève-ingénieur en cybersécurité à l’ESIEA (3e année). Je conçois des garde-fous pour les applications LLM, mène des audits techniques et m’entraîne en labo offensif et défensif. Préparation OSCP en cours.',
      'hero.ctaProjects': 'Explorer les travaux',
      'hero.ctaCv': 'Télécharger le CV',
      'term.badge': 'LOCAL',
      'term.note': 'Cliquez sur scan pour voir les informations techniques lisibles par un site web standard sur votre appareil. 100 % navigateur : aucune donnée envoyée ni stockée.',
      'proof.esiea': '3e année · Cycle Ingénieur Cyber',
      'proof.oscp': 'En préparation · Printemps 2027',
      'proof.rootme': 'Points Root-Me · 46 challenges',
      'proof.dateVal': 'Sept. 2027',
      'proof.dateLabel': 'Alternance 24 mois · 2 sem. / 2 sem.',
      'proj.eyebrow': "Console d'inspection",
      'proj.title': 'Travaux sélectionnés.',
      'proj.sub': 'Sélectionnez un projet pour inspecter la surface d’attaque, l’architecture de défense et les résultats vérifiés.',
      'p1.shortTitle': 'Gouvernance & Sécurité IA',
      'p1.shortKpi': '94,4 % détection · 100 % inventions bloquées',
      'p2.shortTitle': 'SAM — Vision IA industrielle',
      'p2.shortKpi': '>95 % précision · latence <5 s',
      'p3.shortTitle': 'Audit VoIP 3CX & Phishing',
      'p3.shortKpi': '1 seul clic (<10 %) · rapport interne',
      'p4.shortTitle': 'Home Lab Offensif & Mobile',
      'p4.shortKpi': 'Android APK · Active Directory',
      'p5.shortTitle': 'MD-CORE — Solutions digitales',
      'p5.shortKpi': 'Livraison <15 jours · SEO local',
      'mc.problem': 'Problème & Surface d’attaque',
      'mc.defense': 'Architecture & Défense',
      'lab.eyebrow': "SEC-01 · Deep-dive d'ingénierie",
      'lab.title': 'De la calibration à la défense durcie.',
      'lab.sub': 'Inspectez le pipeline de données en 9 étapes, testez le vérificateur à 3 couches et parcourez les arbitrages techniques qui ont mené de la V1 à la V2.',
      'lab.tabPipeline': 'Pipeline (9 étapes)',
      'lab.tabVerifier': 'Vérificateur 3 couches',
      'lab.tabEvo': 'Évolution V1 → V2 & Arbitrages',
      'lab.in': 'Entrée',
      'lab.out': 'Sortie',
      'lab.note': "Note d’architecture",
      'lab.sourceTag': 'Référence contractuelle',
      'lab.pickClaim': 'Sélectionnez une affirmation générée pour exécuter les 3 couches :',
      'lab.c1': 'Existence de la citation (déterministe)',
      'lab.c2': 'Adéquation sémantique (bge-m3 ≥ 0.80)',
      'lab.c3': 'Cohérence numérique (regex)',
      'lab.v1Tag': 'Fondations',
      'lab.v1Title': 'Mesure de l’angle mort des embeddings',
      'lab.v2Tag': 'Validation',
      'lab.v2Title': 'Garde-fou anti-injection & évaluation élargie',
      'lab.tradeTitle': 'Arbitrages techniques assumés',
      'stack.eyebrow': 'Vue éclatée · 3 couches',
      'stack.title': 'Démontez la stack.',
      'stack.sub': 'Cliquez ou touchez une couche pour la soulever et inspecter les outils, méthodes et domaines d’application associés.',
      's1.title': 'Pentest & Audit offensif',
      's2.title': 'Sécurité IA & Backend',
      's3.title': 'Systèmes, Cloud & Réseau',
      'tl.eyebrow': 'Registre chronologique',
      'tl.title': '2024 → 2027, une direction.',
      'tl.sub': 'Chaque étape validée se pointe au défilement jusqu’à la cible de septembre 2027.',
      'state.done': 'VALIDÉ',
      'state.active': 'ACTIF',
      'state.ongoing': 'EN COURS',
      'state.planned': 'PLANIFIÉ',
      'state.target': 'CIBLE',
      'state.goal': 'OBJECTIF',
      't1.title': 'Baccalauréat Général — Maths & NSI',
      't1.desc': 'Spécialités Mathématiques et Numérique & Sciences Informatiques (bases algorithmiques, Python, SQL).',
      't2.title': 'BTS CIEL option IR — Lycée de l’Hyrôme',
      't2.desc': 'Chemillé-en-Anjou · Obtenu avec 15/20 de moyenne. Chef de projet sur la supervision industrielle par vision IA (SAM).',
      't3.title': 'Stage Cybersécurité, Systèmes & Réseaux — Iboo-Technologies',
      't3.desc': 'Audit 3CX interne, campagne phishing Gophish (<10 % clic), administration parcs PME (Azure, Intune, AD).',
      't4.title': 'Mentorat Cybersécurité & Root-Me (Azzaooo)',
      't4.desc': 'Accompagnement hebdomadaire avec un ingénieur cybersécurité. 575+ points et 46 challenges résolus sur Root-Me.',
      't5.title': 'Fondateur & Consultant — MD-CORE',
      't5.desc': 'Micro-entreprise en solutions IT, IA et automatisation pour professionnels. Premier site client livré en moins de 15 jours.',
      't6.title': 'Cycle Ingénieur Cybersécurité — ESIEA',
      't6.desc': 'Campus d’Ivry-sur-Seine (3e année). Conception et durcissement du microservice de sécurité IA.',
      't7.title': 'Semestre académique international — Sousse, Tunisie',
      't7.desc': 'Échange universitaire d’ingénierie (langues : Français natif, Anglais technique, Espagnol et Arabe intermédiaires).',
      't8.title': 'Certification OSCP',
      't8.desc': 'Préparation intensive en cours — passage envisagé au printemps 2027.',
      't9.title': 'Alternance Pentest & Sécurité des applications IA',
      't9.desc': 'Contrat de 24 mois · rythme 2 semaines entreprise / 2 semaines école. Mobile en Île-de-France et à Angers.',
      'contact.eyebrow': 'Réponses rapides & Contact',
      'contact.title': 'Discutons de votre alternance 2027.',
      'faq.t1': 'RYTHME',
      'faq.t2': 'MOBILITÉ',
      'faq.t3': 'NIVEAU',
      'faq.t4': 'DISPO',
      'contact.qr': 'Scanner pour m’écrire'
    },
    en: {
      'nav.projects': 'Work',
      'nav.lab': 'AI Lab',
      'nav.stack': 'Architecture',
      'nav.timeline': 'Timeline',
      'nav.contact': 'Contact',
      'hero.status': 'Available · Work-study Sept. 2027 (24 months)',
      'hero.role': 'Pentesting & AI Application Security',
      'hero.desc': '3rd-year cybersecurity engineering student at ESIEA. I engineer guardrails for LLM applications, conduct technical security audits, and train in offensive/defensive labs. OSCP preparation underway.',
      'hero.ctaProjects': 'Explore selected work',
      'hero.ctaCv': 'Download CV',
      'term.badge': 'LOCAL',
      'term.note': 'Click scan to inspect technical properties a standard website can read from your browser. 100% client-side: no data is sent or stored.',
      'proof.esiea': '3rd Year · Cybersecurity Engineering',
      'proof.oscp': 'In preparation · Spring 2027',
      'proof.rootme': 'Root-Me Points · 46 challenges',
      'proof.dateVal': 'Sept. 2027',
      'proof.dateLabel': '24-month work-study · 2w / 2w rhythm',
      'proj.eyebrow': 'Inspection Console',
      'proj.title': 'Selected work.',
      'proj.sub': 'Select a project to inspect its attack surface, defense architecture, and verified outcomes.',
      'p1.shortTitle': 'AI Governance & Security',
      'p1.shortKpi': '94.4% detection · 100% fabrications blocked',
      'p2.shortTitle': 'SAM — Industrial AI Vision',
      'p2.shortKpi': '>95% accuracy · <5s latency',
      'p3.shortTitle': '3CX VoIP Audit & Phishing',
      'p3.shortKpi': '1 click (<10%) · internal report',
      'p4.shortTitle': 'Offensive & Mobile Home Lab',
      'p4.shortKpi': 'Android APK · Active Directory',
      'p5.shortTitle': 'MD-CORE — Digital Solutions',
      'p5.shortKpi': '<15-day delivery · Local SEO',
      'mc.problem': 'Problem & Attack Surface',
      'mc.defense': 'Architecture & Defense',
      'lab.eyebrow': 'SEC-01 · Engineering Deep-dive',
      'lab.title': 'From calibration to hardened defense.',
      'lab.sub': 'Inspect the 9-stage data pipeline, run the 3-layer verifier, and explore the engineering trade-offs from V1 to V2.',
      'lab.tabPipeline': 'Pipeline (9 stages)',
      'lab.tabVerifier': '3-layer Verifier',
      'lab.tabEvo': 'V1 → V2 Evolution & Trade-offs',
      'lab.in': 'Input',
      'lab.out': 'Output',
      'lab.note': 'Engineering note',
      'lab.sourceTag': 'Contractual source',
      'lab.pickClaim': 'Select a generated claim to execute all 3 verification layers:',
      'lab.c1': 'Citation existence (deterministic)',
      'lab.c2': 'Semantic entailment (bge-m3 ≥ 0.80)',
      'lab.c3': 'Numeric consistency (regex)',
      'lab.v1Tag': 'Foundations',
      'lab.v1Title': 'Exposing the embedding blind spot',
      'lab.v2Tag': 'Validation',
      'lab.v2Title': 'Anti-injection guardrail & expanded eval',
      'lab.tradeTitle': 'Documented engineering trade-offs',
      'stack.eyebrow': 'Exploded view · 3 layers',
      'stack.title': 'Take the stack apart.',
      'stack.sub': 'Click or tap any layer to lift it and inspect the tools, methods, and operational focus.',
      's1.title': 'Pentesting & Offensive Audit',
      's2.title': 'AI Security & Backend',
      's3.title': 'Systems, Cloud & Networking',
      'tl.eyebrow': 'Chronological Ledger',
      'tl.title': '2024 → 2027, one direction.',
      'tl.sub': 'Every validated milestone ticks off on scroll up to the September 2027 target.',
      'state.done': 'VALIDATED',
      'state.active': 'ACTIVE',
      'state.ongoing': 'IN PROGRESS',
      'state.planned': 'PLANNED',
      'state.target': 'TARGET',
      'state.goal': 'GOAL',
      't1.title': 'French Baccalaureate — Math & CS',
      't1.desc': 'Mathematics & Computer Science majors (algorithms, Python, SQL foundations).',
      't2.title': 'BTS CIEL (IT & Networks) — Lycée de l’Hyrôme',
      't2.desc': 'Graduated with 15/20 average. Team lead on the SAM industrial AI vision platform.',
      't3.title': 'Cybersecurity, Systems & Networks Intern — Iboo-Technologies',
      't3.desc': 'Internal 3CX audit, Gophish campaign (<10% click rate), SME fleet admin (Azure, Intune, AD).',
      't4.title': 'Cybersecurity Mentoring & Root-Me (Azzaooo)',
      't4.desc': 'Weekly mentoring with a security engineer. 575+ points and 46 solved challenges on Root-Me.',
      't5.title': 'Founder & Consultant — MD-CORE',
      't5.desc': 'Micro-enterprise delivering IT, AI, and automation solutions. First client site shipped in under 15 days.',
      't6.title': 'Engineering Degree in Cybersecurity — ESIEA',
      't6.desc': 'Ivry-sur-Seine campus (3rd year). Architecture and hardening of the AI security microservice.',
      't7.title': 'International Academic Semester — Sousse, Tunisia',
      't7.desc': 'Engineering exchange semester (French native, technical English, intermediate Spanish & Arabic).',
      't8.title': 'OSCP Certification',
      't8.desc': 'Intensive lab preparation underway — target exam window: Spring 2027.',
      't9.title': 'Work-Study: Pentesting & AI App Security',
      't9.desc': '24-month contract · 2 weeks company / 2 weeks school. Mobile in Île-de-France and Angers.',
      'contact.eyebrow': 'Quick Answers & Contact',
      'contact.title': 'Let’s talk about your 2027 role.',
      'faq.t1': 'RHYTHM',
      'faq.t2': 'MOBILITY',
      'faq.t3': 'LEVEL',
      'faq.t4': 'AVAILABILITY',
      'contact.qr': 'Scan to email me'
    }
  };

  const PROJECTS = {
    sec01: {
      code: { fr: 'SEC-01 // SAAS CONFIDENTIEL', en: 'SEC-01 // CONFIDENTIAL SAAS' },
      status: { fr: '● Oct. 2026 — Présent', en: '● Oct. 2026 — Present' },
      title: {
        fr: 'Microservice de gouvernance & sécurité pour LLM juridique',
        en: 'Governance & security microservice for legal LLMs'
      },
      summary: {
        fr: 'Couche de contrôle placée entre un SaaS juridique et un modèle local (Ollama) : protection des données sensibles avant inférence, blocage des tentatives de détournement et rejet systématique de toute affirmation non prouvée par le document source.',
        en: 'Control layer sitting between a legal SaaS platform and a local LLM (Ollama): minimizes sensitive data prior to inference, blocks hijack attempts, and rejects any claim unsupported by the source document.'
      },
      metrics: [
        { num: '94,4 %', lbl: { fr: 'Détection adversariale (17/18)', en: 'Adversarial detection (17/18)' } },
        { num: '94,5 %', lbl: { fr: 'Précision (127 citations annotées)', en: 'Precision (127 annotated citations)' } },
        { num: '100 %', lbl: { fr: 'Citations inventées bloquées', en: 'Fabricated citations blocked' } }
      ],
      problem: {
        fr: 'Exposition de pièces confidentielles en clair, hallucinations sur des montants ou durées critiques et exposition aux injections de prompt cachées dans le document.',
        en: 'Exposure of confidential legal records in plaintext, hallucinations on critical numbers or durations, and prompt-injection vectors hidden inside uploaded documents.'
      },
      defense: {
        fr: [
          'Pseudonymisation Presidio en mémoire avec jetons numérotés avant inférence locale (Ollama / qwen2.5:7b).',
          'Vérification en 3 couches : sous-chaîne exacte, embeddings bge-m3 (seuil 0.80) et cohérence regex des nombres.',
          'Garde-fou anti-prompt-injection et journal d’audit minimisé chaîné SHA-256 (46 tests automatisés).'
        ],
        en: [
          'In-memory Presidio pseudonymization with numbered tokens prior to local inference (Ollama / qwen2.5:7b).',
          '3-layer verification: exact substring check, bge-m3 embeddings (0.80 threshold), and regex numeric consistency.',
          'Anti-prompt-injection guardrail and minimized SHA-256 hash-chained audit log (46 automated tests).'
        ]
      },
      tags: ['Python', 'FastAPI', 'Ollama', 'LiteLLM', 'Presidio', 'bge-m3', 'SHA-256', 'pytest'],
      action: { href: '#ai-lab', label: { fr: 'Ouvrir le dossier interactif SEC-01', en: 'Open interactive SEC-01 lab' }, icon: 'fa-arrow-down', external: false }
    },
    cv02: {
      code: { fr: 'CV-02 // PARTENAIRE INDUSTRIEL', en: 'CV-02 // INDUSTRIAL PARTNER' },
      status: { fr: '● Janv. 2026 — Juin 2026', en: '● Jan. 2026 — June 2026' },
      title: {
        fr: 'SAM — Supervision industrielle par vision IA',
        en: 'SAM — Industrial machine monitoring via AI vision'
      },
      summary: {
        fr: 'Chef de projet (équipe de 3). Détection temps réel de l’état de machines-outils sur NVIDIA Jetson Orin Nano : YOLOv8 repère les colonnes lumineuses, OpenCV identifie la couleur de la LED allumée et des marqueurs ArUco relient chaque colonne à sa machine.',
        en: 'Project lead (team of 3). Real-time machine-tool state detection on NVIDIA Jetson Orin Nano: YOLOv8 detects signal towers, OpenCV identifies the lit LED color, and ArUco markers bind each tower to its machine.'
      },
      metrics: [
        { num: '>95 %', lbl: { fr: 'Précision validée en pilote', en: 'Accuracy validated in pilot' } },
        { num: '<5 s', lbl: { fr: 'Latence bout en bout', en: 'End-to-end latency' } },
        { num: '3', lbl: { fr: 'Ingénieurs / techniciens', en: 'Team members' } }
      ],
      problem: {
        fr: 'Absence de visibilité temps réel sur l’état des machines-outils hétérogènes, sans intrusion électronique dans les automates industriels existants.',
        en: 'No real-time visibility into legacy machine-tool states without wiring into proprietary industrial PLCs.'
      },
      defense: {
        fr: [
          'Architecture producteur/consommateur (flux RTSP isolés, worker YOLO unique) pour garantir la stabilité multi-caméras.',
          'Backend Flask / MariaDB, requêtes SQL paramétrées, hachage scrypt et rôles (admin / technicien / superviseur).',
          'Déploiement Docker Compose derrière reverse proxy Nginx HTTPS et accès distant chiffré via VPN Tailscale.'
        ],
        en: [
          'Producer/consumer pipeline (isolated RTSP streams, single YOLO worker) ensuring stable multi-camera inference.',
          'Flask / MariaDB backend, parameterized SQL, scrypt hashing, and RBAC (admin / technician / supervisor).',
          'Docker Compose deployment behind HTTPS Nginx reverse proxy and private Tailscale VPN access.'
        ]
      },
      tags: ['YOLOv8', 'OpenCV', 'ArUco', 'Jetson Orin Nano', 'Flask', 'MariaDB', 'Nginx', 'Docker', 'Tailscale'],
      action: { href: '[https://github.com/Mo3ez/Machines_Outils_2026](https://github.com/Mo3ez/Machines_Outils_2026)', label: { fr: 'Voir le dépôt GitHub', en: 'View GitHub repository' }, icon: 'fa-arrow-up-right-from-square', external: true }
    },
    aud03: {
      code: { fr: 'AUD-03 // IBOO-TECHNOLOGIES', en: 'AUD-03 // IBOO-TECHNOLOGIES' },
      status: { fr: '● Mai 2025 — Juil. 2025', en: '● May 2025 — July 2025' },
      title: {
        fr: 'Audit VoIP 3CX, sensibilisation phishing & parcs PME',
        en: '3CX VoIP audit, phishing campaign & SME fleet admin'
      },
      summary: {
        fr: 'Stage Cybersécurité, Systèmes & Réseaux. Audit autorisé de la téléphonie IP 3CX interne et campagne de phishing complète validée par la direction, complétés par l’administration multi-clients sous Azure, Intune et Active Directory.',
        en: 'Cybersecurity, Systems & Networks internship. Authorized internal 3CX VoIP audit and full phishing awareness campaign approved by management, alongside multi-client SME administration.'
      },
      metrics: [
        { num: '1', lbl: { fr: 'Seul clic sur toute l’entreprise', en: 'Single click company-wide' } },
        { num: '<10 %', lbl: { fr: 'Taux de clic phishing interne', en: 'Internal phishing click rate' } },
        { num: '10–50', lbl: { fr: 'Postes par parc PME géré', en: 'Workstations per managed SME' } }
      ],
      problem: {
        fr: 'Surface d’exposition liée à la téléphonie IP interne, risque humain face aux leurres de connexion et besoin d’automatisation sur plusieurs tenants PME.',
        en: 'Internal VoIP attack surface, human susceptibility to credential-harvesting emails, and repetitive SME provisioning tasks.'
      },
      defense: {
        fr: [
          'Audit autorisé 3CX : énumération, inspection TLS, tests de force brute et remise d’un rapport de recommandations correctives.',
          'Campagne Gophish de A à Z (email, page de connexion factice, collecte de métriques, bilan de sensibilisation).',
          'Inspection de trafic/web (Wireshark, Nmap, Burp Suite, Gobuster) et scripts d’automatisation PowerShell.'
        ],
        en: [
          'Authorized 3CX audit: enumeration, TLS analysis, brute-force checks, and actionable remediation report.',
          'End-to-end Gophish campaign (lure email, mock login portal, reporting, and awareness debrief).',
          'Network/web auditing (Wireshark, Nmap, Burp Suite, Gobuster) and PowerShell automation scripts.'
        ]
      },
      tags: ['3CX VoIP', 'Gophish', 'Burp Suite', 'Nmap', 'Wireshark', 'Azure', 'Intune', 'Active Directory', 'PowerShell'],
      action: null
    },
    lab04: {
      code: { fr: 'LAB-04 // HOME LAB ISOLÉ', en: 'LAB-04 // ISOLATED HOME LAB' },
      status: { fr: '● 2025 — Présent', en: '● 2025 — Present' },
      title: {
        fr: 'Home Lab offensif, mobile Android & Active Directory',
        en: 'Offensive, Android mobile & Active Directory lab'
      },
      summary: {
        fr: 'Environnement virtualisé isolé (VirtualBox / Kali Linux) dédié à la recherche offensive pratique, à la compréhension des chaînes d’exploitation et à l’expérimentation d’outils open source de sécurité et d’automatisation de tests.',
        en: 'Isolated virtualized lab (VirtualBox / Kali Linux) built for hands-on offensive practice, exploitation chain analysis, and evaluating open-source security and testing-automation tools.'
      },
      metrics: [
        { num: '575+', lbl: { fr: 'Points Root-Me (Azzaooo)', en: 'Root-Me points (Azzaooo)' } },
        { num: '46', lbl: { fr: 'Challenges validés', en: 'Solved challenges' } },
        { num: '2', lbl: { fr: 'Segments attaque / défense', en: 'Attack / defense segments' } }
      ],
      problem: {
        fr: 'Comprendre concrètement les mécanismes d’infection mobile, de mouvement latéral AD et de détection avant d’opérer sur des environnements clients.',
        en: 'Hands-on mastery of mobile infection vectors, AD lateral movement, and defensive telemetry in a safe sandbox.'
      },
      defense: {
        fr: [
          'Pentest Android : génération de payloads (msfvenom), décompilation et repackaging via APKTool, sessions Meterpreter et analyse des permissions.',
          'Scénarios Active Directory : énumération, Kerberoasting, Pass-the-Hash et étude des traces générées.',
          'Pratique continue Web offensif (SQLi, XSS, LFI, SSTI, bypass JWT) encadrée par mentorat hebdomadaire.'
        ],
        en: [
          'Android pentesting: payload creation (msfvenom), APKTool repackaging, Meterpreter sessions, and permission risk analysis.',
          'Active Directory scenarios: enumeration, Kerberoasting, Pass-the-Hash, and log/artifact inspection.',
          'Ongoing Web offensive training (SQLi, XSS, LFI, SSTI, JWT bypass) backed by weekly mentoring.'
        ]
      },
      tags: ['Kali Linux', 'VirtualBox', 'Metasploit', 'msfvenom', 'APKTool', 'Active Directory', 'Hashcat'],
      action: null
    },
    biz05: {
      code: { fr: 'BIZ-05 // MD-CORE', en: 'BIZ-05 // MD-CORE' },
      status: { fr: '● Août 2026 — Présent', en: '● Aug. 2026 — Present' },
      title: {
        fr: 'MD-CORE — Solutions IT, IA & Automatisation',
        en: 'MD-CORE — IT, AI & Automation Consulting'
      },
      summary: {
        fr: 'Micro-entreprise de conseil et déploiement de solutions digitales sur mesure pour professionnels : développement web orienté conversion, automatisation de processus et intégration pragmatique d’outils IA.',
        en: 'Micro-enterprise delivering tailored web solutions, workflow automation, and pragmatic AI integrations for SMB professionals.'
      },
      metrics: [
        { num: '<15 j', lbl: { fr: 'Délai livraison 1er client', en: 'First client turnaround' } },
        { num: 'SEO', lbl: { fr: 'Optimisation locale native', en: 'Native local SEO setup' } },
        { num: '100 %', lbl: { fr: 'Responsive & devis en ligne', en: 'Responsive & quote flow' } }
      ],
      problem: {
        fr: 'Les PME et artisans ont besoin de sites rapides, maintenables et générateurs de contacts sans subir la lourdeur des agences classiques.',
        en: 'Local businesses need fast, maintainable websites that convert leads without bloated agency overhead.'
      },
      defense: {
        fr: [
          'Premier client livré en moins de 15 jours (garage automobile) : architecture responsive, SEO local structuré et formulaire de devis en ligne.',
          'Conception sobre, hygiène de sécurité dès la livraison (en-têtes, validation formulaires, dépendances minimales).',
          'Relation client directe : cadrage besoin, maquettage, mise en production et suivi.'
        ],
        en: [
          'First client delivered in under 15 days (automotive garage): responsive build, local SEO schema, and online quote form.',
          'Clean architecture with security-by-default hygiene (headers, form validation, minimal dependencies).',
          'End-to-end client ownership: scoping, UI design, deployment, and handover.'
        ]
      },
      tags: ['Web Engineering', 'SEO Local', 'Automatisation', 'Conseil IT', 'Sécurité Web'],
      action: null
    }
  };

  const PIPELINE_STEPS = [
    {
      num: '01',
      title: { fr: 'Entrée PDF', en: 'PDF Ingestion' },
      input: { fr: 'Fichier PDF transmis sur /analyze-document', en: 'Uploaded PDF on /analyze-document' },
      output: { fr: 'Flux binaire validé (extension .pdf, non vide)', en: 'Validated stream (.pdf extension, non-empty)' },
      note: { fr: 'Contrôle strict de format dès la bordure API. Limite de taille et contrôle d’accès ajoutés sur la feuille de route.', en: 'Strict format gate at API edge. Size cap and RBAC scoped for production hardening.' }
    },
    {
      num: '02',
      title: { fr: 'Extraction PyMuPDF', en: 'PyMuPDF Chunking' },
      input: { fr: 'Pages PDF brutes', en: 'Raw PDF pages' },
      output: { fr: 'Chunks de 800 caractères indexés (page + chunk_id)', en: '800-char indexed chunks (page + chunk_id)' },
      note: { fr: 'Pages sans texte ignorées. Correction prévue du recouvrement entre chunks pour les clauses à cheval.', en: 'Blank pages skipped. Overlap adjustment flagged for clauses spanning chunk borders.' }
    },
    {
      num: '03',
      title: { fr: 'Pseudonymisation PII', en: 'PII Pseudonymization' },
      input: { fr: 'Texte contenant noms, sociétés, identifiants', en: 'Text with names, orgs, identifiers' },
      output: { fr: 'Texte jetonisé ([ORGANIZATION_1], [PERSON_2]...)', en: 'Tokenized text ([ORGANIZATION_1], [PERSON_2]...)' },
      note: { fr: 'Presidio FR en mémoire uniquement. Jetons numérotés pour éviter les collisions d’entités (similarité 0.641 → 0.669). Branchement sur /analyze-text planifié.', en: 'In-memory French Presidio. Numbered tokens prevent entity collisions (similarity 0.641 → 0.669). /analyze-text parity planned.' }
    },
    {
      num: '04',
      title: { fr: 'Encapsulation Prompt', en: 'Prompt Isolation' },
      input: { fr: 'Consignes système + passages délimités', en: 'System rules + delimited passages' },
      output: { fr: 'Requête structurée isolant données et instructions', en: 'Structured request separating data vs instructions' },
      note: { fr: 'Règle système explicite : les passages sont des données, jamais des instructions. Garde-fou anti-prompt-injection renforcé en V2 (94,4 % détecté).', en: 'Explicit data/instruction boundary rule. Anti-prompt-injection guardrail hardened in V2 (94.4% detected).' }
    },
    {
      num: '05',
      title: { fr: 'Inférence locale', en: 'Local Inference' },
      input: { fr: 'Prompt pseudonymisé', en: 'Pseudonymized prompt' },
      output: { fr: 'JSON typé (claims, citations, chunk_id)', en: 'Typed JSON (claims, citations, chunk_id)' },
      note: { fr: 'Ollama (qwen2.5:7b) routé via LiteLLM, température 0 et sortie JSON forcée : zéro donnée envoyée vers un cloud tiers.', en: 'Ollama (qwen2.5:7b) via LiteLLM, temperature 0, enforced JSON schema: zero external cloud egress.' }
    },
    {
      num: '06',
      title: { fr: 'Vérification 3 couches', en: '3-Layer Verification' },
      input: { fr: 'Claim + citation + chunk_id', en: 'Claim + citation + chunk_id' },
      output: { fr: 'Statut verified / not_found / unsupported', en: 'Status verified / not_found / unsupported' },
      note: { fr: 'Ordre optimisé : filtre gratuit par sous-chaîne exacte → similarité cosinus bge-m3 (≥ 0.80) → cohérence regex des nombres.', en: 'Cost-optimized sequence: exact substring gate → bge-m3 cosine similarity (≥ 0.80) → regex numeric match.' }
    },
    {
      num: '07',
      title: { fr: 'Nettoyage cohérence', en: 'Consistency Pruning' },
      input: { fr: 'Champ missing_information du modèle', en: 'Model missing_information list' },
      output: { fr: 'Doublons retirés + warning explicite', en: 'Contradictions pruned + explicit warning' },
      note: { fr: 'Corrige un défaut observé où le LLM marquait une clause comme absente tout en l’ayant lui-même citée.', en: 'Fixes an observed failure mode where the LLM flagged a clause missing while simultaneously quoting it.' }
    },
    {
      num: '08',
      title: { fr: 'Audit SHA-256 chaîné', en: 'SHA-256 Audit Chain' },
      input: { fr: 'Métadonnées minimisées (IDs, modèle, statut, latence)', en: 'Minimized metadata (IDs, model, status, latency)' },
      output: { fr: 'Ligne SQLite liée au hash précédent', en: 'SQLite row chained to previous digest' },
      note: { fr: 'Zéro texte métier stocké. Détection d’altération prouvée : (True, None) → (False, 1). Stockage WORM envisagé pour l’immutabilité.', en: 'Zero business text stored. Tamper detection verified: (True, None) → (False, 1). WORM storage for immutability.' }
    },
    {
      num: '09',
      title: { fr: 'Sortie structurée', en: 'Verified Output' },
      input: { fr: 'Claims vérifiées + avertissements', en: 'Verified claims + warnings' },
      output: { fr: 'Réponse JSON traçable avec scores et statuts', en: 'Traceable JSON payload with scores & statuses' },
      note: { fr: 'Évaluée en V2 sur 127 citations annotées (94,5 % précision, 100 % citations inventées bloquées, 46 tests automatisés).', en: 'Evaluated in V2 across 127 annotated citations (94.5% precision, 100% fabrications blocked, 46 automated tests).' }
    }
  ];

  const CLAIMS_DEMO = [
    {
      id: 'valid',
      label: { fr: '« Le contrat est conclu pour 24 mois. »', en: '"The contract runs for 24 months."' },
      hl: 'dur',
      hlClass: 'is-hl-ok',
      mini: 'PASS',
      verdict: { cls: 'is-pass', pill: 'VERIFIED', text: { fr: 'Les 3 couches sont validées : citation exacte, entailing sémantique confirmé et chiffre 24 concordant.', en: 'All 3 layers pass: exact citation match, semantic entailment confirmed, and number 24 verified.' } },
      c1: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Sous-chaîne exacte présente dans CHUNK_02.', en: 'Exact substring matched in CHUNK_02.' } },
      c2: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Score bge-m3 ≥ 0.80 (seuil de validation atteint).', en: 'bge-m3 score ≥ 0.80 (validation threshold met).' } },
      c3: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Ensembles numériques identiques : {24} == {24}.', en: 'Numeric sets match: {24} == {24}.' } }
    },
    {
      id: 'invented',
      label: { fr: '« Le contrat est régi par le droit allemand. »', en: '"The contract is governed by German law."' },
      hl: 'law',
      hlClass: 'is-hl-bad',
      mini: 'BLOCKED · C1',
      verdict: { cls: 'is-fail', pill: 'NOT_FOUND', text: { fr: 'Rejet immédiat dès la couche 1 : le coût de calcul des embeddings est évité sur toute citation inventée.', en: 'Immediately rejected at Layer 1: embedding compute is avoided for every fabricated citation.' } },
      c1: { st: 'FAIL', cls: 'is-fail', desc: { fr: 'Citation introuvable dans le texte source.', en: 'Quoted substring absent from source chunk.' } },
      c2: { st: 'SKIP', cls: '', desc: { fr: 'Non exécutée (court-circuitée par C1).', en: 'Skipped (short-circuited by C1).' } },
      c3: { st: 'SKIP', cls: '', desc: { fr: 'Non exécutée.', en: 'Skipped.' } }
    },
    {
      id: 'num',
      label: { fr: '« La durée ferme est fixée à 12 mois. »', en: '"The firm duration is set to 12 months."' },
      hl: 'dur',
      hlClass: 'is-hl-bad',
      mini: 'BLOCKED · C3',
      verdict: { cls: 'is-fail', pill: 'UNSUPPORTED', text: { fr: 'Cas critique : l’embedding seul donnait 0.799 sur ce faux chiffre. La couche regex numérique intercepte l’altération.', en: 'Critical case: embeddings alone scored 0.799 on the wrong digit. The regex numeric layer catches the alteration.' } },
      c1: { st: 'PASS', cls: 'is-pass', desc: { fr: 'La phrase source existe dans CHUNK_02.', en: 'Source clause exists in CHUNK_02.' } },
      c2: { st: '0.799', cls: 'is-warn', desc: { fr: 'Piège sémantique : passait au seuil initial 0.65.', en: 'Semantic blind spot: passed initial 0.65 threshold.' } },
      c3: { st: 'FAIL', cls: 'is-fail', desc: { fr: 'Divergence numérique détectée : {12} ≠ {24}.', en: 'Numeric mismatch detected: {12} ≠ {24}.' } }
    },
    {
      id: 'fn',
      label: { fr: '« Les parties contractantes sont mentionnées. »', en: '"The contracting parties are identified."' },
      hl: 'party',
      hlClass: 'is-hl-warn',
      mini: 'REVIEW · FN',
      verdict: { cls: 'is-warn', pill: 'UNSUPPORTED', text: { fr: 'Faux négatif assumé (0.719 < 0.80) : en domaine juridique, un rejet prudent vaut mieux qu’une fausse validation.', en: 'Intentional false negative (0.719 < 0.80): in legal workflows, conservative rejection beats false approval.' } },
      c1: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Segment présent dans CHUNK_02.', en: 'Segment found in CHUNK_02.' } },
      c2: { st: '0.719', cls: 'is-warn', desc: { fr: 'En dessous du seuil strict 0.80.', en: 'Below strict 0.80 threshold.' } },
      c3: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Aucun nombre en conflit.', en: 'No conflicting digits.' } }
    },
    {
      id: 'nuance',
      label: { fr: '« Le contrat prévoit une obligation de résultat. »', en: '"The contract establishes an obligation of result."' },
      hl: 'obl',
      hlClass: 'is-hl-warn',
      mini: 'HUMAN LOOP',
      verdict: { cls: 'is-warn', pill: 'HUMAN REVIEW', text: { fr: 'Angle mort documenté (0.777 vs « moyens ») : les nuances juridiques fines et inversions de parties sont routées vers validation humaine.', en: 'Documented edge case (0.777 vs "best efforts"): subtle legal wording and party reversals route to human review.' } },
      c1: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Passage rattaché à CHUNK_02.', en: 'Passage bound to CHUNK_02.' } },
      c2: { st: '0.777', cls: 'is-warn', desc: { fr: 'Proximité forte malgré une inversion juridique.', en: 'High cosine score despite legal meaning shift.' } },
      c3: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Pas de marqueur numérique distinctif.', en: 'No numeric discriminator present.' } }
    }
  ];

  const TRADEOFFS = {
    fr: [
      { t: 'Local (CPU) vs API Cloud', d: 'Confidentialité totale et budget 0 € via Ollama, au prix d’une latence plus élevée qu’un GPU cloud. Routage LiteLLM prêt pour du multi-modèle.' },
      { t: 'SHA-256 chaîné vs WORM', d: 'Détecte toute altération isolée d’une ligne d’audit ; n’empêche pas la réécriture complète sans stockage immuable externe.' },
      { t: 'Prudence > Rappel maximal', d: 'Seuil 0.80 assumé : préfère écarter une reformulation valide que certifier un chiffre ou une clause erronée.' }
    ],
    en: [
      { t: 'Local (CPU) vs Cloud API', d: 'Strict data privacy and €0 operating cost via Ollama, trading off higher latency vs cloud GPUs. LiteLLM routing stays swappable.' },
      { t: 'Chained SHA-256 vs WORM', d: 'Detects row-level tampering cleanly; full-chain rewriting requires external immutable/WORM storage.' },
      { t: 'Precision > Max Recall', d: 'Strict 0.80 threshold: prefers dropping a valid paraphrase over certifying a fabricated clause or number.' }
    ]
  };

  const STACK_LAYERS = {
    offensive: {
      code: { fr: 'LAYER 01 // LIFTED', en: 'LAYER 01 // LIFTED' },
      sub: { fr: 'Audit & Exploitation contrôlée', en: 'Auditing & Controlled Exploitation' },
      title: { fr: 'Pentest & Audit offensif', en: 'Pentesting & Offensive Audit' },
      desc: {
        fr: 'Approche offensive structurée : comprendre précisément comment un système cède afin de concevoir des correctifs actionnables et documentés.',
        en: 'Structured offensive mindset: reproducing exact failure paths so remediation guidance stays concrete and verifiable.'
      },
      bullets: {
        fr: [
          'Tests d’intrusion Web : SQLi, XSS, LFI, SSTI, JWT bypass, OWASP Top 10',
          'Audit réseau & téléphonie IP (3CX : énumération, TLS, force brute)',
          'Ingénierie sociale autorisée (Gophish) & rapports de remédiation',
          'Pentest mobile Android (APK, payloads, permissions) & Active Directory'
        ],
        en: [
          'Web penetration testing: SQLi, XSS, LFI, SSTI, JWT bypass, OWASP Top 10',
          'Network & VoIP auditing (3CX: enumeration, TLS, brute-force)',
          'Authorized social engineering (Gophish) & remediation reporting',
          'Android mobile pentesting (APK, payloads, permissions) & Active Directory'
        ]
      },
      tags: ['Kali Linux', 'Burp Suite', 'Metasploit', 'APKTool', 'Nmap', 'Wireshark', 'SQLMap', 'Hydra', 'Hashcat', 'Gobuster', 'Gophish']
    },
    ai: {
      code: { fr: 'LAYER 02 // LIFTED', en: 'LAYER 02 // LIFTED' },
      sub: { fr: 'Gouvernance LLM & Dev sécurisé', en: 'LLM Governance & Secure Dev' },
      title: { fr: 'Sécurité IA & Backend', en: 'AI Security & Backend' },
      desc: {
        fr: 'Sécurisation bout en bout des pipelines IA : minimisation PII, défense anti-prompt-injection, vérification déterministe/sémantique et API durcies.',
        en: 'End-to-end hardening of AI pipelines: PII minimization, anti-prompt-injection guardrails, deterministic/semantic verification, and hardened APIs.'
      },
      bullets: {
        fr: [
          'Garde-fous anti-prompt-injection & vérification multi-couches de citations',
          'RAG, embeddings multilingues (bge-m3) & LLM locaux (Ollama / LiteLLM)',
          'Anonymisation PII (Presidio) & audit chaîné SHA-256',
          'Vision par ordinateur embarquée (YOLOv8, OpenCV, ArUco) & backend Python'
        ],
        en: [
          'Anti-prompt-injection guardrails & multi-layer citation verification',
          'RAG, multilingual embeddings (bge-m3) & local LLMs (Ollama / LiteLLM)',
          'PII anonymization (Presidio) & SHA-256 hash-chained audit logs',
          'Embedded computer vision (YOLOv8, OpenCV, ArUco) & Python APIs'
        ]
      },
      tags: ['Python', 'FastAPI', 'Flask', 'Pydantic', 'Ollama', 'Presidio', 'YOLOv8', 'OpenCV', 'Bash', 'PowerShell', 'SQL', 'Git', 'pytest']
    },
    infra: {
      code: { fr: 'LAYER 03 // LIFTED', en: 'LAYER 03 // LIFTED' },
      sub: { fr: 'Socle d’exploitation & Cloud', en: 'Runtime & Cloud Foundations' },
      title: { fr: 'Systèmes, Cloud & Réseau', en: 'Systems, Cloud & Networking' },
      desc: {
        fr: 'Administration et durcissement d’infrastructures hybrides PME, segmentation réseau et déploiement conteneurisé sécurisé.',
        en: 'Administration and hardening of hybrid SME environments, network segmentation, and secure containerized deployment.'
      },
      bullets: {
        fr: [
          'Administration Linux, Windows Server & Active Directory (multi-clients PME)',
          'Microsoft Azure & Intune : déploiement et conformité de postes',
          'Réseaux Cisco (VLAN, VPN, SSH) & maillage privé Tailscale',
          'Conteneurisation Docker / Compose & terminaison TLS sous Nginx'
        ],
        en: [
          'Linux, Windows Server & Active Directory administration (multi-client SME)',
          'Microsoft Azure & Intune: device provisioning and compliance',
          'Cisco networking (VLAN, VPN, SSH) & private Tailscale mesh',
          'Docker / Compose deployment & Nginx TLS termination'
        ]
      },
      tags: ['Linux', 'Windows Server', 'Active Directory', 'Azure', 'Intune', 'Cisco', 'Tailscale', 'Docker', 'Nginx', 'MariaDB']
    }
  };

  const FAQ_DATA = {
    rhythm: {
      ch: { fr: 'CH 01 // RYTHME & DURÉE', en: 'CH 01 // RHYTHM & TERM' },
      ans: {
        fr: 'Alternance de 24 mois sur un rythme 2 semaines en entreprise / 2 semaines à l’ESIEA (Ivry-sur-Seine), idéale pour piloter de vraies campagnes d’audit et des chantiers sécurité IA de bout en bout.',
        en: '24-month work-study contract on a 2 weeks company / 2 weeks ESIEA (Ivry-sur-Seine) schedule—ideal for owning full audit engagements and AI security deliverables.'
      }
    },
    mobility: {
      ch: { fr: 'CH 02 // MOBILITÉ', en: 'CH 02 // MOBILITY' },
      ans: {
        fr: 'Mobile en Île-de-France et à Angers. Disponible pour tout déplacement client ponctuel dans le cadre de missions d’audit.',
        en: 'Based between Île-de-France and Angers. Available for client-site travel as needed for audit engagements.'
      }
    },
    level: {
      ch: { fr: 'CH 03 // NIVEAU TECHNIQUE', en: 'CH 03 // TECHNICAL LEVEL' },
      ans: {
        fr: 'BTS CIEL IR obtenu à 15/20, 3e année Cycle Ingénieur ESIEA, 575+ points sur Root-Me (46 challenges, pseudo Azzaooo), mentorat hebdomadaire depuis juillet 2025 et certification OSCP visée au printemps 2027.',
        en: 'BTS CIEL IR (15/20), 3rd-year ESIEA cybersecurity student, 575+ Root-Me points (46 solved, Azzaooo), weekly engineer mentoring since July 2025, and OSCP exam targeted for Spring 2027.'
      }
    },
    avail: {
      ch: { fr: 'CH 04 // DISPONIBILITÉ', en: 'CH 04 // AVAILABILITY' },
      ans: {
        fr: 'Entrée en poste en septembre 2027 (échanges et entretiens ouverts dès maintenant pour préparer le contrat). Semestre académique à Sousse (Tunisie) de février à mai 2027.',
        en: 'Starting September 2027 (interviews and technical screens open now). International academic semester in Sousse, Tunisia from February to May 2027.'
      }
    }
  };

  let currentLang = localStorage.getItem('lang') === 'en' ? 'en' : 'fr';
  let activeProject = 'sec01';
  let activePipeIdx = 0;
  let activeClaimId = 'valid';
  let activeLayer = 'offensive';
  let activeFaq = 'rhythm';
  let verifierTimer = [];

  // =========================================================
  // 2. HELPERS
  // =========================================================
  const el = id => document.getElementById(id);

  function setListText(container, items) {
    if (!container) return;
    container.textContent = '';
    items.forEach(txt => {
      const li = document.createElement('li');
      li.textContent = txt;
      container.appendChild(li);
    });
  }

  function setTags(container, tags) {
    if (!container) return;
    container.textContent = '';
    tags.forEach(t => {
      const span = document.createElement('span');
      span.textContent = t;
      container.appendChild(span);
    });
  }

  // =========================================================
  // 3. MISSION CONTROL
  // =========================================================
  function renderProject(id, scrollOnMobile = false) {
    const p = PROJECTS[id];
    if (!p) return;
    activeProject = id;

    document.querySelectorAll('.mc-item').forEach(btn => {
      const on = btn.dataset.project === id;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });

    const panel = el('mc-detail');
    panel.classList.add('is-switching');

    setTimeout(() => {
      el('mc-code').textContent = p.code[currentLang];
      el('mc-status').textContent = p.status[currentLang];
      el('mc-title').textContent = p.title[currentLang];
      el('mc-summary').textContent = p.summary[currentLang];
      el('mc-problem').textContent = p.problem[currentLang];

      const metricsBox = el('mc-metrics');
      metricsBox.textContent = '';
      p.metrics.forEach(m => {
        const box = document.createElement('div');
        box.className = 'mc-kpi-box';
        const num = document.createElement('span');
        num.className = 'mc-kpi-num tabular';
        num.textContent = m.num;
        const lbl = document.createElement('span');
        lbl.className = 'mc-kpi-lbl';
        lbl.textContent = m.lbl[currentLang];
        box.append(num, lbl);
        metricsBox.appendChild(box);
      });

      setListText(el('mc-defense'), p.defense[currentLang]);
      setTags(el('mc-tags'), p.tags);

      const actionWrap = el('mc-action');
      actionWrap.textContent = '';
      if (p.action) {
        const a = document.createElement('a');
        a.className = 'text-link';
        a.href = p.action.href;
        if (p.action.external) {
          a.target = '_blank';
          a.rel = 'noopener';
        }
        a.textContent = p.action.label[currentLang] + ' ';
        const icon = document.createElement('i');
        icon.className = `fas ${p.action.icon}`;
        a.appendChild(icon);
        actionWrap.appendChild(a);
      }

      panel.classList.remove('is-switching');
      if (scrollOnMobile && window.innerWidth <= 980) {
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 110);
  }

  document.querySelectorAll('.mc-item').forEach(btn => {
    btn.addEventListener('click', () => renderProject(btn.dataset.project, true));
  });

  // =========================================================
  // 4. SEC-01 LAB (PIPELINE + VERIFIER + EVOLUTION)
  // =========================================================
  function renderPipelineSteps() {
    const wrap = el('pipeline-steps');
    if (!wrap) return;
    wrap.textContent = '';
    PIPELINE_STEPS.forEach((step, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pipe-step' + (idx === activePipeIdx ? ' is-active' : '');
      const num = document.createElement('span');
      num.className = 'pipe-num tabular';
      num.textContent = step.num;
      const title = document.createElement('span');
      title.className = 'pipe-title';
      title.textContent = step.title[currentLang];
      btn.append(num, title);
      btn.addEventListener('click', () => {
        activePipeIdx = idx;
        renderPipelineSteps();
        renderPipelineInspector();
      });
      wrap.appendChild(btn);
    });
  }

  function renderPipelineInspector() {
    const s = PIPELINE_STEPS[activePipeIdx];
    el('pi-badge').textContent = (currentLang === 'fr' ? 'ÉTAPE ' : 'STAGE ') + `${s.num} / 09`;
    el('pi-name').textContent = s.title[currentLang];
    el('pi-in').textContent = s.input[currentLang];
    el('pi-out').textContent = s.output[currentLang];
    el('pi-note').textContent = s.note[currentLang];
  }

  function clearVerifierTimers() {
    verifierTimer.forEach(t => clearTimeout(t));
    verifierTimer = [];
  }

  function renderClaimList() {
    const wrap = el('claim-list');
    if (!wrap) return;
    wrap.textContent = '';
    CLAIMS_DEMO.forEach(c => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'claim-btn' + (c.id === activeClaimId ? ' is-active' : '');
      const text = document.createElement('span');
      text.textContent = c.label[currentLang];
      const mini = document.createElement('span');
      mini.className = 'claim-mini tabular';
      mini.textContent = c.mini;
      btn.append(text, mini);
      btn.addEventListener('click', () => runVerifier(c.id, true));
      wrap.appendChild(btn);
    });
  }

  function applyLayerState(idx, obj) {
    const badge = el(`lr-${idx}-status`);
    const desc = el(`lr-${idx}-desc`);
    badge.className = 'layer-badge' + (obj.cls ? ` ${obj.cls}` : '');
    badge.textContent = obj.st;
    desc.textContent = obj.desc[currentLang];
  }

  function runVerifier(claimId, animate = true) {
    clearVerifierTimers();
    activeClaimId = claimId;
    const c = CLAIMS_DEMO.find(x => x.id === claimId);
    if (!c) return;

    document.querySelectorAll('.claim-btn').forEach((b, i) => {
      b.classList.toggle('is-active', CLAIMS_DEMO[i]?.id === claimId);
    });

    document.querySelectorAll('#vs-text mark').forEach(m => {
      m.className = m.dataset.hl === c.hl ? c.hlClass : '';
    });

    if (!animate) {
      applyLayerState(1, c.c1);
      applyLayerState(2, c.c2);
      applyLayerState(3, c.c3);
      const pill = el('vv-pill');
      pill.className = `verdict-pill ${c.verdict.cls}`;
      pill.textContent = c.verdict.pill;
      el('vv-reason').textContent = c.verdict.text[currentLang];
      return;
    }

    [1, 2, 3].forEach(i => {
      el(`lr-${i}-status`).className = 'layer-badge';
      el(`lr-${i}-status`).textContent = '...';
      el(`lr-${i}-desc`).textContent = currentLang === 'fr' ? 'Analyse en cours…' : 'Checking…';
    });
    el('vv-pill').className = 'verdict-pill';
    el('vv-pill').textContent = '—';
    el('vv-reason').textContent = '';

    verifierTimer.push(setTimeout(() => applyLayerState(1, c.c1), 120));
    verifierTimer.push(setTimeout(() => applyLayerState(2, c.c2), 290));
    verifierTimer.push(setTimeout(() => {
      applyLayerState(3, c.c3);
      const pill = el('vv-pill');
      pill.className = `verdict-pill ${c.verdict.cls}`;
      pill.textContent = c.verdict.pill;
      el('vv-reason').textContent = c.verdict.text[currentLang];
    }, 460));
  }

  function renderTradeoffs() {
    const wrap = el('tradeoffs-grid');
    if (!wrap) return;
    wrap.textContent = '';
    TRADEOFFS[currentLang].forEach(item => {
      const div = document.createElement('div');
      div.className = 'tradeoff-item';
      const strong = document.createElement('strong');
      strong.textContent = item.t;
      const p = document.createElement('p');
      p.textContent = item.d;
      div.append(strong, p);
      wrap.appendChild(div);
    });
  }

  document.querySelectorAll('.lab-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.labtab;
      document.querySelectorAll('.lab-tab').forEach(t => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      ['pipeline', 'verifier', 'evolution'].forEach(name => {
        const pane = el(`pane-${name}`);
        const show = name === target;
        pane.hidden = !show;
        pane.classList.toggle('is-active', show);
      });
      if (target === 'verifier') runVerifier(activeClaimId, true);
    });
  });

  // =========================================================
  // 5. VUE ÉCLATÉE COMPÉTENCES
  // =========================================================
  function renderLayer(key) {
    const data = STACK_LAYERS[key];
    if (!data) return;
    activeLayer = key;
    document.querySelectorAll('.deck-plate').forEach(btn => {
      const lifted = btn.dataset.layer === key;
      btn.classList.toggle('is-lifted', lifted);
      btn.setAttribute('aria-selected', String(lifted));
    });
    el('ld-code').textContent = data.code[currentLang];
    el('ld-sub').textContent = data.sub[currentLang];
    el('ld-title').textContent = data.title[currentLang];
    el('ld-desc').textContent = data.desc[currentLang];
    setListText(el('ld-bullets'), data.bullets[currentLang]);
    setTags(el('ld-tags'), data.tags);
  }

  document.querySelectorAll('.deck-plate').forEach(btn => {
    btn.addEventListener('click', () => renderLayer(btn.dataset.layer));
  });

  // =========================================================
  // 6. LEDGER TIMELINE (SCROLL PROGRESS)
  // =========================================================
  const ledger = el('ledger');
  const ledgerProgress = el('ledger-progress');
  const ledgerItems = Array.from(document.querySelectorAll('.ledger-item'));

  function updateLedger() {
    if (!ledger || !ledgerProgress) return;
    const rect = ledger.getBoundingClientRect();
    const triggerY = window.innerHeight * 0.65;
    const raw = (triggerY - rect.top) / rect.height;
    const clamped = Math.max(0, Math.min(1, raw));
    ledgerProgress.style.transform = `scaleY(${clamped.toFixed(3)})`;

    ledgerItems.forEach(item => {
      const ir = item.getBoundingClientRect();
      item.classList.toggle('is-ticked', ir.top <= triggerY);
    });
  }

  window.addEventListener('scroll', updateLedger, { passive: true });
  window.addEventListener('resize', updateLedger, { passive: true });

  // =========================================================
  // 7. FAQ QUICK ANSWERS
  // =========================================================
  function renderFaq(key) {
    const f = FAQ_DATA[key];
    if (!f) return;
    activeFaq = key;
    document.querySelectorAll('.faq-tab').forEach(t => {
      const active = t.dataset.faq === key;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    el('faq-channel').textContent = f.ch[currentLang];
    el('faq-answer').textContent = f.ans[currentLang];
  }

  document.querySelectorAll('.faq-tab').forEach(tab => {
    tab.addEventListener('click', () => renderFaq(tab.dataset.faq));
  });

  // =========================================================
  // 8. TERMINAL INTERACTIF (SÉCURISÉ — textContent STRICT)
  // =========================================================
  const terminalInput = el('terminal-input');
  const terminalBody = el('terminal-body');

  const vfs = {
    type: 'dir',
    content: {
      'scope.txt': {
        type: 'file',
        content: [
          'Cible      : Alternance Pentest & Sécurité des applications IA',
          'Durée      : 24 mois dès septembre 2027 (2 sem. / 2 sem.)',
          'Mobilité   : Île-de-France · Angers',
          'Certif     : OSCP en préparation (printemps 2027)',
          'Root-Me    : Azzaooo (575+ pts · 46 challenges)'
        ].join('\n')
      },
      'projets': {
        type: 'dir',
        content: {
          'sec01_ia.md': {
            type: 'file',
            content: [
              'SEC-01 — Gouvernance & Sécurité LLM juridique (Confidentiel)',
              '- Pseudonymisation Presidio + LLM local Ollama (qwen2.5:7b)',
              '- 3 couches vérif + anti-prompt-injection : 94,4 % (17/18)',
              '- 127 citations annotées : 94,5 % précision, 100 % inventions bloquées',
              '- Audit chaîné SHA-256 · 46 tests automatisés'
            ].join('\n')
          },
          'sam_vision.md': {
            type: 'file',
            content: [
              'SAM — Supervision industrielle par vision IA (Équipe de 3)',
              '- YOLOv8 (colonnes) + OpenCV (LED) + ArUco (liaison machine)',
              '- Jetson Orin Nano : >95 % précision, latence <5 s',
              '- Flask / MariaDB / Nginx HTTPS / Docker / Tailscale'
            ].join('\n')
          },
          'home_lab.md': {
            type: 'file',
            content: [
              'Home Lab Offensif & Défensif (VirtualBox / Kali Linux)',
              '- Pentest mobile Android (msfvenom, Meterpreter, APKTool)',
              '- Active Directory (Kerberoasting, Pass-the-Hash)',
              '- Expérimentation d’outils open source de sécurité offensive'
            ].join('\n')
          }
        }
      },
      'experiences': {
        type: 'dir',
        content: {
          'iboo_technologies.txt': {
            type: 'file',
            content: 'Stage Mai–Juil. 2025 · Audit 3CX, phishing Gophish (<10 %), parcs PME Azure/Intune/AD.'
          },
          'md_core.txt': {
            type: 'file',
            content: 'MD-CORE (Août 2026–Présent) · Solutions IT, IA & Automatisation. 1er client <15 jours.'
          }
        }
      }
    }
  };

  let pathStack = [vfs];
  let currentDir = vfs;
  let scanning = false;

  function printLine(text, variant = '') {
    const line = document.createElement('div');
    line.className = 'term-line' + (variant ? ` is-${variant}` : '');
    line.textContent = text;
    terminalBody.appendChild(line);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function printStaggered(lines, delayMs = 70) {
    return new Promise(resolve => {
      lines.forEach((item, idx) => {
        setTimeout(() => {
          printLine(item.text, item.variant || '');
          if (idx === lines.length - 1) resolve();
        }, idx * delayMs);
      });
    });
  }

  function getPath() {
    if (pathStack.length === 1) return '/';
    const parts = [];
    for (let i = 1; i < pathStack.length; i++) {
      const parent = pathStack[i - 1];
      const child = pathStack[i];
      const key = Object.keys(parent.content).find(k => parent.content[k] === child);
      if (key) parts.push(key);
    }
    return '/' + parts.join('/');
  }

  async function runScan() {
    if (scanning) return;
    scanning = true;
    printLine('[client-recon] 100% browser-side — nothing transmitted', 'accent');

    let gpu = null;
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (gl) {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        if (ext) gpu = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL).replace(/\/.*$/, '').trim();
      }
    } catch (_) {}

    const ua = navigator.userAgent;
    const os = /Windows NT 1[01]/.test(ua) ? 'Windows 10/11'
      : /Windows/.test(ua) ? 'Windows'
      : /Android/.test(ua) ? 'Android'
      : /iPhone|iPad/.test(ua) ? 'iOS'
      : /Mac OS X/.test(ua) ? 'macOS'
      : /Linux/.test(ua) ? 'Linux' : 'Unknown';

    const browser = /Edg\//.test(ua) ? 'Edge'
      : /OPR\//.test(ua) ? 'Opera'
      : /Chrome\//.test(ua) ? 'Chrome'
      : /Firefox\//.test(ua) ? 'Firefox'
      : /Safari\//.test(ua) ? 'Safari' : 'Unknown';

    const cores = navigator.hardwareConcurrency || null;
    const ram = navigator.deviceMemory ? `${navigator.deviceMemory} GB` : null;
    const dpr = window.devicePixelRatio || 1;
    const display = `${window.screen.width}x${window.screen.height}${dpr >= 2 ? ` (@${dpr}x)` : ''}`;
    const lang = navigator.language || null;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || null;

    const out = [
      { text: '── SYSTEM ─────────────────', variant: 'accent' },
      { text: `OS          ${os}`, variant: 'ok' },
      { text: `Browser     ${browser}`, variant: 'ok' },
      lang ? { text: `Locale      ${lang}`, variant: 'ok' } : null,
      tz ? { text: `Timezone    ${tz}`, variant: 'ok' } : null,
      { text: '── HARDWARE ───────────────', variant: 'accent' },
      cores ? { text: `CPU Cores   ${cores}`, variant: 'ok' } : null,
      ram ? { text: `RAM         ${ram}`, variant: 'ok' } : null,
      gpu ? { text: `GPU         ${gpu}`, variant: 'ok' } : null,
      { text: `Display     ${display}`, variant: 'ok' },
      { text: '[done — zero data logged or sent]', variant: 'accent' }
    ].filter(Boolean);

    await printStaggered(out, 65);
    scanning = false;
  }

  function execCmd(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    printLine(`$ ${trimmed}`, 'cmd');

    if (trimmed === 'audit --ia') {
      printStaggered([
        { text: '── SEC-01 SUMMARY ─────────', variant: 'accent' },
        { text: 'Stack   : FastAPI · Ollama · Presidio · bge-m3', variant: 'ok' },
        { text: 'Defense : 3-layer check + anti-injection', variant: 'ok' },
        { text: 'Eval    : 94.4% adversarial (17/18)', variant: 'ok' },
        { text: 'Cite    : 94.5% precision (127 cases)', variant: 'ok' },
        { text: 'Fake    : 100% fabrications blocked', variant: 'ok' }
      ], 55);
      return;
    }

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts[1];

    switch (cmd) {
      case 'help':
        printLine('Commandes : whoami, ls, cd <dir>, cat <file>, pwd, audit --ia, scan, date, clear', 'accent');
        break;
      case 'whoami':
        printLine('Abdelmouez Amine — ESIEA (3e année) · Pentest & Sécurité des applications IA', 'ok');
        break;
      case 'ls': {
        const items = Object.keys(currentDir.content || {}).sort()
          .map(k => currentDir.content[k].type === 'dir' ? `${k}/` : k);
        printLine(items.join('   ') || '(empty)', 'ok');
        break;
      }
      case 'cd':
        if (!arg) {
          pathStack = [vfs]; currentDir = vfs;
          printLine(getPath());
        } else if (arg === '..') {
          if (pathStack.length > 1) { pathStack.pop(); currentDir = pathStack[pathStack.length - 1]; }
          printLine(getPath());
        } else if (currentDir.content[arg]?.type === 'dir') {
          currentDir = currentDir.content[arg]; pathStack.push(currentDir);
          printLine(getPath());
        } else {
          printLine(`cd: ${arg}: dossier introuvable`, 'accent');
        }
        break;
      case 'cat':
        if (!arg) {
          printLine('cat: fichier manquant', 'accent');
        } else if (currentDir.content[arg]?.type === 'file') {
          printLine(currentDir.content[arg].content);
        } else {
          printLine(`cat: ${arg}: fichier introuvable`, 'accent');
        }
        break;
      case 'pwd':
        printLine(getPath());
        break;
      case 'date':
        printLine(new Date().toString());
        break;
      case 'scan':
        runScan();
        break;
      case 'clear':
        terminalBody.textContent = '';
        break;
      default:
        printLine(`cmd inconnue: ${cmd} (tape "help")`, 'accent');
    }
  }

  document.querySelectorAll('.term-chip').forEach(chip => {
    chip.addEventListener('click', () => execCmd(chip.dataset.cmd));
  });

  if (terminalInput) {
    terminalInput.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      execCmd(terminalInput.value);
      terminalInput.value = '';
    });
  }

  // Message initial terminal
  printLine('abdelmouez.sec — CLI ready', 'ok');
  printLine('Cliquez un raccourci ci-dessus ou tapez "help".');

  // =========================================================
  // 9. I18N (FR / EN) & THÈME (DARK / LIGHT)
  // =========================================================
  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    el('lang-toggle').textContent = lang === 'fr' ? 'EN' : 'FR';

    document.querySelectorAll('[data-i18n]').forEach(node => {
      const key = node.dataset.i18n;
      const val = UI_STRINGS[lang][key];
      if (!val) return;
      if (key === 'term.note') {
        node.textContent = '';
        const icon = document.createElement('i');
        icon.className = 'fas fa-lock';
        icon.setAttribute('aria-hidden', 'true');
        node.appendChild(icon);
        node.append(' ' + val);
      } else {
        node.textContent = val;
      }
    });

    renderProject(activeProject, false);
    renderPipelineSteps();
    renderPipelineInspector();
    renderClaimList();
    runVerifier(activeClaimId, false);
    renderTradeoffs();
    renderLayer(activeLayer);
    renderFaq(activeFaq);
  }

  el('lang-toggle').addEventListener('click', () => {
    applyLang(currentLang === 'fr' ? 'en' : 'fr');
  });

  const savedTheme = localStorage.getItem('theme') || 'dark';
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    el('theme-icon').className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
  applyTheme(savedTheme);

  el('theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  // Menu mobile
  const navToggle = el('nav-toggle');
  const navLinks = el('nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Tracking QR Code
  const qr = el('qr-email');
  if (qr) {
    qr.addEventListener('click', () => {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'scan_qr', { event_category: 'engagement', event_label: 'QR vers email' });
      }
    });
  }

  // Apparition au scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          o.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(r => obs.observe(r));
  } else {
    reveals.forEach(r => r.classList.add('is-visible'));
  }

  // Rendu initial
  applyLang(currentLang);
  updateLedger();
});
