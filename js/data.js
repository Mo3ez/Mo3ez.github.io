/* =========================================================
   abdelmouezamine.fr — Source de vérité unique (FR / EN)
   ========================================================= */

export const UI_STRINGS = {
  fr: {
    'fast.banner': 'Mode lecture rapide recruteur — animations désactivées.',
    'fast.cta': 'Ouvrir SEC-01',
    'nav.projects': 'Travaux',
    'nav.stack': 'Stack',
    'nav.timeline': 'Parcours',
    'nav.cli': 'Terminal',
    'nav.contact': 'Contact',
    'hero.status': 'Disponible · Alternance Sept. 2027 (24 mois)',
    'hero.role': 'Pentest & Sécurité des applications IA',
    'hero.desc': 'Élève-ingénieur en cybersécurité à l’ESIEA (3e année). Je conçois des garde-fous pour les applications LLM, réalise des audits techniques et m’entraîne en labo offensif et défensif. Préparation OSCP en cours.',
    'hero.ctaProjects': 'Explorer les travaux',
    'hero.ctaCv': 'Télécharger le CV',
    'proof.esiea': '3e année · Cycle Ingénieur Cyber',
    'proof.oscp': 'En préparation · Printemps 2027',
    'proof.rootme': 'Points Root-Me · 46 challenges',
    'proof.dateVal': 'Sept. 2027',
    'proof.dateLabel': 'Alternance 24 mois · 2 sem. / 2 sem.',
    'proof.langsLabel': 'LANGUES',
    'proof.langsValue': 'Français (natif) · Anglais (technique) · Espagnol (intermédiaire) · Arabe (intermédiaire)',
    'proj.eyebrow': 'Console d’inspection',
    'proj.title': 'Travaux sélectionnés.',
    'proj.sub': 'Filtrez par domaine puis sélectionnez un projet pour inspecter la surface d’attaque, l’architecture de défense et les résultats vérifiés.',
    'filter.all': 'Tous',
    'filter.ai': 'Sécurité IA',
    'filter.pentest': 'Pentest & Audit',
    'filter.infra': 'Infra & Web',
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
    'lab.eyebrow': 'SEC-01 · Deep-dive d’ingénierie',
    'lab.title': 'De la calibration à la défense durcie.',
    'lab.tabPipeline': 'Pipeline (9 étapes)',
    'lab.tabVerifier': 'Vérificateur 3 couches',
    'lab.tabEvo': 'Évolution V1 → V2 & Arbitrages',
    'lab.in': 'Entrée',
    'lab.out': 'Sortie',
    'lab.note': 'Note d’architecture',
    'lab.sourceTag': 'Référence contractuelle',
    'lab.pickClaim': 'Sélectionnez une affirmation générée pour exécuter les 3 couches :',
    'lab.c1': 'Existence de la citation (déterministe)',
    'lab.c2': 'Adéquation sémantique (bge-m3 ≥ 0.80)',
    'lab.c3': 'Cohérence numérique (regex)',
    'lab.v1Tag': 'Fondations',
    'lab.v1Title': 'Mesure de l’angle mort des embeddings',
    'lab.v1b1': 'Calibration initiale sur 15 paires (précision 0.67 → 1.00, rappel 0.88, F1 0.93 au seuil 0.80).',
    'lab.v1b2': 'Angle mort démontré : bge-m3 validait « 12 mois » (0.799) et « 50 000 € » (0.720) à seuil 0.65 → ajout du contrôle regex numérique.',
    'lab.v1b3': 'Jetons Presidio numérotés (0.641 → 0.669) et chaîne d’audit SHA-256 vérifiée : (True, None) → (False, 1).',
    'lab.v2Tag': 'Validation',
    'lab.v2Title': 'Garde-fou anti-injection & évaluation élargie',
    'lab.v2b1': 'Garde-fou anti-prompt-injection intégré : 94,4 % de cas adversariaux détectés (17/18).',
    'lab.v2b2': 'Évaluation sur 127 citations annotées : 94,5 % de précision, 100 % des citations inventées bloquées.',
    'lab.v2b3': 'Couverture étendue à 46 tests automatisés sous pytest / FastAPI / Pydantic.',
    'lab.tradeTitle': 'Arbitrages techniques assumés',
    'stack.eyebrow': 'Vue éclatée · 3 couches',
    'stack.title': 'Démontez la stack.',
    'stack.sub': 'Cliquez ou touchez une couche pour la soulever et inspecter les outils, méthodes et domaines d’application associés.',
    's1.title': 'Pentest & Audit offensif',
    's2.title': 'Sécurité IA & Backend',
    's3.title': 'Systèmes, Cloud & Réseau',
    'tl.eyebrow': 'Registre chronologique',
    'tl.title': 'Une trajectoire continue vers 2027.',
    'tl.sub': 'Chaque étape validée se pointe au défilement jusqu’à la cible de septembre 2027.',
    'state.done': 'VALIDÉ',
    'state.active': 'ACTIF',
    'state.ongoing': 'EN COURS',
    'state.planned': 'PLANIFIÉ',
    'state.target': 'CIBLE',
    'state.goal': 'OBJECTIF',
    't0.date': 'Collège',
    't0.title': 'Spécialité numérique & multimédia',
    't0.desc': 'Parcours orienté numérique dès le collège — point de départ d’une trajectoire entièrement dédiée à l’IT.',
    't1.title': 'Baccalauréat Général — Maths & NSI',
    't1.desc': 'Spécialités Mathématiques et Numérique & Sciences Informatiques.',
    't2.title': 'BTS CIEL option IR — Lycée de l’Hyrôme',
    't2.desc': 'Chemillé-en-Anjou · Option Informatique et Réseaux.',
    't3.title': 'Stage Cybersécurité, Systèmes & Réseaux — Iboo-Technologies',
    't3.desc': 'Trélazé (49) · Audit sécurité et administration multi-clients.',
    't4.title': 'Mentorat Cybersécurité & Pratique offensive',
    't4.desc': 'Accompagnement hebdomadaire par un ingénieur cybersécurité et CTF (Root-Me : Azzaooo).',
    't5.title': 'Fondateur & Consultant — MD-CORE',
    't5.desc': 'Micro-entreprise en solutions IT, IA et automatisation.',
    't6.title': 'Cycle Ingénieur Cybersécurité — ESIEA',
    't6.desc': 'Campus d’Ivry-sur-Seine · 3e année en cours.',
    't7.title': 'Semestre académique international — Sousse, Tunisie',
    't7.desc': 'Échange universitaire d’ingénierie.',
    't8.title': 'Certification OSCP',
    't8.desc': 'Préparation intensive en laboratoire offensif.',
    't9.title': 'Alternance Pentest & Sécurité des applications IA',
    't9.desc': 'Contrat de 24 mois · rythme 2 sem. / 2 sem. · Île-de-France et Angers.',
    'cli.eyebrow': 'Mode CLI · Optionnel',
    'cli.title': 'Interrogez le profil en ligne de commande.',
    'cli.sub': 'Pour les profils techniques : lancez un raccourci en un clic (dont gh repos ou scan) ou naviguez au clavier avec ls, cd et cat.',
    'cli.badge': 'LOCAL',
    'cli.note': 'Démo 100 % côté navigateur : scan affiche les propriétés techniques lisibles par un site standard sur votre appareil. Aucune donnée enregistrée ni transmise.',
    'contact.eyebrow': 'Réponses rapides & Contact',
    'contact.title': 'Discutons de votre alternance 2027.',
    'faq.t1': 'RYTHME',
    'faq.t2': 'MOBILITÉ',
    'faq.t3': 'NIVEAU',
    'faq.t4': 'DISPO',
    'contact.qr': 'Scanner pour m’écrire'
  },
  en: {
    'fast.banner': 'Recruiter fast-track mode — animations disabled.',
    'fast.cta': 'Open SEC-01',
    'nav.projects': 'Work',
    'nav.stack': 'Stack',
    'nav.timeline': 'Timeline',
    'nav.cli': 'Terminal',
    'nav.contact': 'Contact',
    'hero.status': 'Available · Work-study Sept. 2027 (24 months)',
    'hero.role': 'Pentesting & AI Application Security',
    'hero.desc': '3rd-year cybersecurity engineering student at ESIEA. I engineer guardrails for LLM applications, conduct technical audits, and train in offensive/defensive labs. OSCP preparation underway.',
    'hero.ctaProjects': 'Explore selected work',
    'hero.ctaCv': 'Download CV',
    'proof.esiea': '3rd Year · Cybersecurity Engineering',
    'proof.oscp': 'In preparation · Spring 2027',
    'proof.rootme': 'Root-Me Points · 46 challenges',
    'proof.dateVal': 'Sept. 2027',
    'proof.dateLabel': '24-month work-study · 2w / 2w rhythm',
    'proof.langsLabel': 'LANGUAGES',
    'proof.langsValue': 'French (native) · English (technical) · Spanish (intermediate) · Arabic (intermediate)',
    'proj.eyebrow': 'Inspection Console',
    'proj.title': 'Selected work.',
    'proj.sub': 'Filter by domain and select a project to inspect its attack surface, defense architecture, and verified outcomes.',
    'filter.all': 'All',
    'filter.ai': 'AI Security',
    'filter.pentest': 'Pentest & Audit',
    'filter.infra': 'Infra & Web',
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
    'lab.v1b1': 'Initial 15-pair calibration (precision 0.67 → 1.00, recall 0.88, F1 0.93 at 0.80 threshold).',
    'lab.v1b2': 'Proven blind spot: bge-m3 passed “12 months” (0.799) and “€50,000” (0.720) at 0.65 → added regex numeric layer.',
    'lab.v1b3': 'Numbered Presidio tokens (0.641 → 0.669) and verified SHA-256 chain: (True, None) → (False, 1).',
    'lab.v2Tag': 'Validation',
    'lab.v2Title': 'Anti-injection guardrail & expanded eval',
    'lab.v2b1': 'Anti-prompt-injection guardrail integrated: 94.4% adversarial cases detected (17/18).',
    'lab.v2b2': 'Evaluated on 127 annotated citations: 94.5% precision, 100% fabricated citations blocked.',
    'lab.v2b3': 'Coverage expanded to 46 automated tests with pytest / FastAPI / Pydantic.',
    'lab.tradeTitle': 'Documented engineering trade-offs',
    'stack.eyebrow': 'Exploded view · 3 layers',
    'stack.title': 'Take the stack apart.',
    'stack.sub': 'Click or tap any layer to lift it and inspect the tools, methods, and operational focus.',
    's1.title': 'Pentesting & Offensive Audit',
    's2.title': 'AI Security & Backend',
    's3.title': 'Systems, Cloud & Networking',
    'tl.eyebrow': 'Chronological Ledger',
    'tl.title': 'One continuous path to 2027.',
    'tl.sub': 'Every validated milestone ticks off on scroll up to the September 2027 target.',
    'state.done': 'VALIDATED',
    'state.active': 'ACTIVE',
    'state.ongoing': 'IN PROGRESS',
    'state.planned': 'PLANNED',
    'state.target': 'TARGET',
    'state.goal': 'GOAL',
    't0.date': 'Middle School',
    't0.title': 'Digital & Multimedia Track',
    't0.desc': 'Early focus on computing and multimedia—the starting point of a fully IT-oriented path.',
    't1.title': 'French Baccalaureate — Math & CS',
    't1.desc': 'Mathematics & Computer Science majors.',
    't2.title': 'BTS CIEL (IT & Networks) — Lycée de l’Hyrôme',
    't2.desc': 'Chemillé-en-Anjou · Computer Science & Networking.',
    't3.title': 'Cybersecurity, Systems & Networks Intern — Iboo-Technologies',
    't3.desc': 'Trélazé (49) · Security auditing and multi-client administration.',
    't4.title': 'Cybersecurity Mentoring & Offensive Practice',
    't4.desc': 'Weekly mentoring by a security engineer & CTF training (Root-Me: Azzaooo).',
    't5.title': 'Founder & Consultant — MD-CORE',
    't5.desc': 'Micro-enterprise in IT, AI, and automation solutions.',
    't6.title': 'Engineering Degree in Cybersecurity — ESIEA',
    't6.desc': 'Ivry-sur-Seine campus · 3rd year in progress.',
    't7.title': 'International Academic Semester — Sousse, Tunisia',
    't7.desc': 'Engineering exchange semester.',
    't8.title': 'OSCP Certification',
    't8.desc': 'Intensive offensive lab preparation.',
    't9.title': 'Work-Study: Pentesting & AI App Security',
    't9.desc': '24-month contract · 2w / 2w schedule · Île-de-France and Angers.',
    'cli.eyebrow': 'CLI Mode · Optional',
    'cli.title': 'Query the profile from a terminal.',
    'cli.sub': 'For technical reviewers: hit a one-click command (including gh repos or scan) or navigate using ls, cd and cat.',
    'cli.badge': 'LOCAL',
    'cli.note': '100% browser-side demo: scan displays technical properties readable by a standard website on your device. No data is stored or transmitted.',
    'contact.eyebrow': 'Quick Answers & Contact',
    'contact.title': 'Let’s talk about your 2027 role.',
    'faq.t1': 'RHYTHM',
    'faq.t2': 'MOBILITY',
    'faq.t3': 'LEVEL',
    'faq.t4': 'AVAILABILITY',
    'contact.qr': 'Scan to email me'
  }
};

export const PROJECT_ORDER = ['sec01', 'cv02', 'aud03', 'lab04', 'biz05'];

export const PROJECTS = {
  sec01: {
    code: { fr: 'SEC-01 // SAAS CONFIDENTIEL', en: 'SEC-01 // CONFIDENTIAL SAAS' },
    status: { fr: '● Oct. 2026 — Présent', en: '● Oct. 2026 — Present' },
    title: { fr: 'Microservice de gouvernance & sécurité pour LLM juridique', en: 'Governance & security microservice for legal LLMs' },
    summary: {
      fr: 'Couche de contrôle entre un SaaS juridique et un modèle local (Ollama) : minimisation des données sensibles avant inférence, blocage des tentatives de détournement et rejet systématique de toute affirmation non prouvée par la source.',
      en: 'Control layer between a legal SaaS platform and a local LLM (Ollama): minimizes sensitive data prior to inference, blocks hijack attempts, and rejects any claim unsupported by the source.'
    },
    metrics: [
      { num: '94,4 %', lbl: { fr: 'Détection adversariale (17/18)', en: 'Adversarial detection (17/18)' } },
      { num: '94,5 %', lbl: { fr: 'Précision (127 citations annotées)', en: 'Precision (127 annotated citations)' } },
      { num: '100 %', lbl: { fr: 'Citations inventées bloquées', en: 'Fabricated citations blocked' } }
    ],
    problem: {
      fr: 'Exposition de pièces confidentielles en clair, hallucinations sur des montants ou durées critiques et risque d’injection de prompt cachée dans le document.',
      en: 'Exposure of confidential legal records in plaintext, hallucinations on critical numbers or durations, and prompt-injection vectors hidden in uploaded documents.'
    },
    defense: {
      fr: [
        'Pseudonymisation Presidio en mémoire avec jetons numérotés avant inférence locale (Ollama / qwen2.5:7b).',
        'Vérification en 3 couches : sous-chaîne exacte, embeddings bge-m3 (seuil 0.80) et cohérence regex des nombres.',
        'Garde-fou anti-prompt-injection et journal d’audit minimisé chaîné SHA-256 (46 tests automatisés).'
      ],
      en: [
        'In-memory Presidio pseudonymization with numbered tokens prior to local inference (Ollama / qwen2.5:7b).',
        '3-layer verification: exact substring check, bge-m3 embeddings (0.80 threshold), and regex numeric match.',
        'Anti-prompt-injection guardrail and minimized SHA-256 hash-chained audit log (46 automated tests).'
      ]
    },
    tags: ['Python', 'FastAPI', 'Ollama', 'LiteLLM', 'Presidio', 'bge-m3', 'SHA-256', 'pytest'],
    modalTrigger: { fr: 'Inspecter l’architecture & tester les 3 couches', en: 'Inspect architecture & test all 3 layers' }
  },
  cv02: {
    code: { fr: 'CV-02 // PARTENAIRE INDUSTRIEL', en: 'CV-02 // INDUSTRIAL PARTNER' },
    status: { fr: '● Janv. 2026 — Juin 2026', en: '● Jan. 2026 — June 2026' },
    title: { fr: 'SAM — Supervision industrielle par vision IA', en: 'SAM — Industrial machine monitoring via AI vision' },
    summary: {
      fr: 'Chef de projet (équipe de 3). Détection temps réel de l’état de machines-outils sur NVIDIA Jetson Orin Nano : YOLOv8 repère les colonnes lumineuses, OpenCV identifie la couleur de la LED allumée et des marqueurs ArUco relient chaque colonne à sa machine.',
      en: 'Project lead (team of 3). Real-time machine-tool state detection on NVIDIA Jetson Orin Nano: YOLOv8 detects signal towers, OpenCV identifies the lit LED color, and ArUco markers bind each tower to its machine.'
    },
    metrics: [
      { num: '>95 %', lbl: { fr: 'Précision validée en pilote', en: 'Accuracy validated in pilot' } },
      { num: '<5 s', lbl: { fr: 'Latence bout en bout', en: 'End-to-end latency' } },
      { num: '3', lbl: { fr: 'Membres de l’équipe', en: 'Team members' } }
    ],
    problem: {
      fr: 'Absence de visibilité temps réel sur l’état de machines-outils hétérogènes, sans intrusion électrique dans les automates existants.',
      en: 'No real-time visibility into legacy machine-tool states without wiring into proprietary industrial PLCs.'
    },
    defense: {
      fr: [
        'Pipeline producteur/consommateur (flux RTSP isolés, worker YOLO unique) pour la stabilité multi-caméras.',
        'Backend Flask / MariaDB, SQL paramétré, hachage scrypt et rôles (admin / technicien / superviseur).',
        'Déploiement Docker Compose derrière reverse proxy Nginx HTTPS et VPN Tailscale.'
      ],
      en: [
        'Producer/consumer pipeline (isolated RTSP streams, single YOLO worker) ensuring stable multi-camera inference.',
        'Flask / MariaDB backend, parameterized SQL, scrypt hashing, and RBAC (admin / technician / supervisor).',
        'Docker Compose deployment behind HTTPS Nginx reverse proxy and private Tailscale VPN.'
      ]
    },
    tags: ['YOLOv8', 'OpenCV', 'ArUco', 'Jetson Orin Nano', 'Flask', 'MariaDB', 'Nginx', 'Docker', 'Tailscale'],
    repoUrl: 'https://github.com/Mo3ez/Machines_Outils_2026',
    repoLabel: { fr: 'Voir le dépôt GitHub', en: 'View GitHub repository' }
  },
  aud03: {
    code: { fr: 'AUD-03 // IBOO-TECHNOLOGIES', en: 'AUD-03 // IBOO-TECHNOLOGIES' },
    status: { fr: '● Mai 2025 — Juil. 2025', en: '● May 2025 — July 2025' },
    title: { fr: 'Audit VoIP 3CX, sensibilisation phishing & parcs PME', en: '3CX VoIP audit, phishing campaign & SME fleet admin' },
    summary: {
      fr: 'Audit autorisé de la téléphonie IP 3CX interne et campagne de phishing complète validée par la direction, complétés par l’administration multi-clients PME sous Azure, Intune et Active Directory.',
      en: 'Authorized internal 3CX VoIP audit and full phishing awareness campaign approved by management, alongside multi-client SME administration under Azure, Intune, and Active Directory.'
    },
    metrics: [
      { num: '1', lbl: { fr: 'Seul clic sur toute l’entreprise', en: 'Single click company-wide' } },
      { num: '<10 %', lbl: { fr: 'Taux de clic phishing interne', en: 'Internal phishing click rate' } },
      { num: '10–50', lbl: { fr: 'Postes par parc PME géré', en: 'Workstations per managed SME' } }
    ],
    problem: {
      fr: 'Surface d’exposition liée à la téléphonie IP interne, vulnérabilité humaine face aux leurres de connexion et tâches répétitives sur plusieurs tenants PME.',
      en: 'Internal VoIP attack surface, human susceptibility to credential-harvesting lures, and repetitive multi-tenant SME tasks.'
    },
    defense: {
      fr: [
        'Audit autorisé 3CX : énumération, inspection TLS, tests de force brute et rapport de recommandations correctives.',
        'Campagne Gophish de A à Z (email, page factice, collecte de métriques, bilan de sensibilisation).',
        'Inspection réseau/web (Wireshark, Nmap, Burp Suite, Gobuster) et scripts d’automatisation PowerShell.'
      ],
      en: [
        'Authorized 3CX audit: enumeration, TLS analysis, brute-force checks, and corrective remediation report.',
        'End-to-end Gophish campaign (lure email, mock login page, metrics, awareness debrief).',
        'Network/web auditing (Wireshark, Nmap, Burp Suite, Gobuster) and PowerShell automation scripts.'
      ]
    },
    tags: ['3CX VoIP', 'Gophish', 'Burp Suite', 'Nmap', 'Wireshark', 'Azure', 'Intune', 'Active Directory', 'PowerShell']
  },
  lab04: {
    code: { fr: 'LAB-04 // HOME LAB ISOLÉ', en: 'LAB-04 // ISOLATED HOME LAB' },
    status: { fr: '● 2025 — Présent', en: '● 2025 — Present' },
    title: { fr: 'Home Lab offensif, mobile Android & Active Directory', en: 'Offensive, Android mobile & Active Directory lab' },
    summary: {
      fr: 'Environnement virtualisé isolé (VirtualBox / Kali Linux) dédié à la pratique offensive, à l’analyse de chaînes d’exploitation et à l’expérimentation d’outils open source de sécurité et d’automatisation de tests.',
      en: 'Isolated virtualized lab (VirtualBox / Kali Linux) dedicated to offensive practice, exploitation chain analysis, and evaluating open-source security and testing-automation tools.'
    },
    metrics: [
      { num: '575+', lbl: { fr: 'Points Root-Me (Azzaooo)', en: 'Root-Me points (Azzaooo)' } },
      { num: '46', lbl: { fr: 'Challenges validés', en: 'Solved challenges' } },
      { num: '2', lbl: { fr: 'Segments attaque / défense', en: 'Attack / defense segments' } }
    ],
    problem: {
      fr: 'Comprendre concrètement les mécanismes d’infection mobile, de mouvement latéral AD et de détection avant d’opérer sur des environnements clients.',
      en: 'Mastering mobile infection vectors, AD lateral movement, and defensive telemetry in a safe sandbox.'
    },
    defense: {
      fr: [
        'Pentest Android : payloads msfvenom, décompilation et repackaging via APKTool, sessions Meterpreter et analyse des permissions.',
        'Scénarios Active Directory : énumération, Kerberoasting, Pass-the-Hash et étude des traces.',
        'Pratique continue Web offensif (SQLi, XSS, LFI, SSTI, bypass JWT) encadrée par mentorat hebdomadaire.'
      ],
      en: [
        'Android pentesting: msfvenom payloads, APKTool repackaging, Meterpreter sessions, and permission risk analysis.',
        'Active Directory scenarios: enumeration, Kerberoasting, Pass-the-Hash, and log inspection.',
        'Ongoing Web offensive training (SQLi, XSS, LFI, SSTI, JWT bypass) backed by weekly mentoring.'
      ]
    },
    tags: ['Kali Linux', 'VirtualBox', 'Metasploit', 'msfvenom', 'APKTool', 'Active Directory', 'Hashcat']
  },
  biz05: {
    code: { fr: 'BIZ-05 // MD-CORE', en: 'BIZ-05 // MD-CORE' },
    status: { fr: '● Août 2026 — Présent', en: '● Aug. 2026 — Present' },
    title: { fr: 'MD-CORE — Solutions IT, IA & Automatisation', en: 'MD-CORE — IT, AI & Automation Consulting' },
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
      fr: 'Les PME et artisans ont besoin de sites rapides, maintenables et générateurs de contacts sans la lourdeur des agences classiques.',
      en: 'Local businesses need fast, maintainable websites that convert leads without bloated agency overhead.'
    },
    defense: {
      fr: [
        'Premier client livré en moins de 15 jours (garage automobile) : responsive, SEO local structuré et devis en ligne.',
        'Hygiène de sécurité dès la livraison (validation des entrées, en-têtes, dépendances minimales).',
        'Pilotage complet : cadrage besoin, maquettage, mise en production et suivi.'
      ],
      en: [
        'First client delivered in under 15 days (automotive garage): responsive build, local SEO schema, and online quote form.',
        'Security-by-default hygiene (input validation, headers, minimal dependencies).',
        'End-to-end delivery: scoping, UI design, deployment, and handover.'
      ]
    },
    tags: ['Web Engineering', 'SEO Local', 'Automatisation', 'Conseil IT', 'Sécurité Web']
  }
};

export const PIPELINE_STEPS = [
  { num: '01', title: { fr: 'Entrée PDF', en: 'PDF Ingestion' }, input: { fr: 'Fichier PDF sur /analyze-document', en: 'Uploaded PDF on /analyze-document' }, output: { fr: 'Flux binaire validé (.pdf, non vide)', en: 'Validated stream (.pdf, non-empty)' }, note: { fr: 'Contrôle strict de format dès la bordure API. Limite de taille et contrôle d’accès sur la feuille de route.', en: 'Strict format gate at API edge. Size cap and RBAC scoped for hardening.' } },
  { num: '02', title: { fr: 'Extraction PyMuPDF', en: 'PyMuPDF Chunking' }, input: { fr: 'Pages PDF brutes', en: 'Raw PDF pages' }, output: { fr: 'Chunks de 800 caractères (page + chunk_id)', en: '800-char chunks (page + chunk_id)' }, note: { fr: 'Pages vides ignorées. Ajustement du recouvrement prévu pour les clauses à cheval.', en: 'Blank pages skipped. Overlap adjustment flagged for border clauses.' } },
  { num: '03', title: { fr: 'Pseudonymisation PII', en: 'PII Pseudonymization' }, input: { fr: 'Texte contenant noms, sociétés, IDs', en: 'Text with names, orgs, IDs' }, output: { fr: 'Jetons [ORGANIZATION_1], [PERSON_2]...', en: 'Tokens [ORGANIZATION_1], [PERSON_2]...' }, note: { fr: 'Presidio FR en mémoire uniquement. Jetons numérotés (0.641 → 0.669). Branchement /analyze-text planifié.', en: 'In-memory French Presidio. Numbered tokens (0.641 → 0.669). /analyze-text parity planned.' } },
  { num: '04', title: { fr: 'Encapsulation Prompt', en: 'Prompt Isolation' }, input: { fr: 'Consignes système + passages délimités', en: 'System rules + delimited passages' }, output: { fr: 'Requête séparant données et instructions', en: 'Request separating data vs instructions' }, note: { fr: 'Règle explicite donnée/instruction + garde-fou anti-prompt-injection V2 (94,4 % détectés).', en: 'Explicit data/instruction rule + V2 anti-prompt-injection guardrail (94.4% detected).' } },
  { num: '05', title: { fr: 'Inférence locale', en: 'Local Inference' }, input: { fr: 'Prompt pseudonymisé', en: 'Pseudonymized prompt' }, output: { fr: 'JSON typé (claims, citations, chunk_id)', en: 'Typed JSON (claims, citations, chunk_id)' }, note: { fr: 'Ollama (qwen2.5:7b) via LiteLLM, température 0 : aucune donnée ne quitte la machine.', en: 'Ollama (qwen2.5:7b) via LiteLLM, temp 0: zero external cloud egress.' } },
  { num: '06', title: { fr: 'Vérification 3 couches', en: '3-Layer Verification' }, input: { fr: 'Claim + citation + chunk_id', en: 'Claim + citation + chunk_id' }, output: { fr: 'verified / not_found / unsupported', en: 'verified / not_found / unsupported' }, note: { fr: 'Sous-chaîne exacte → similarité bge-m3 (≥ 0.80) → cohérence regex des nombres.', en: 'Exact substring → bge-m3 cosine (≥ 0.80) → regex numeric match.' } },
  { num: '07', title: { fr: 'Nettoyage cohérence', en: 'Consistency Pruning' }, input: { fr: 'Champ missing_information du modèle', en: 'Model missing_information list' }, output: { fr: 'Contradictions retirées + warning', en: 'Contradictions pruned + warning' }, note: { fr: 'Corrige les cas où le LLM marque absente une clause qu’il vient lui-même de citer.', en: 'Fixes observed cases where the LLM flags a clause missing while quoting it.' } },
  { num: '08', title: { fr: 'Audit SHA-256 chaîné', en: 'SHA-256 Audit Chain' }, input: { fr: 'Métadonnées minimisées (IDs, modèle, latence)', en: 'Minimized metadata (IDs, model, latency)' }, output: { fr: 'Ligne SQLite liée au hash précédent', en: 'SQLite row chained to previous digest' }, note: { fr: 'Zéro contenu métier stocké. Altération détectée : (True, None) → (False, 1).', en: 'Zero business content stored. Tampering caught: (True, None) → (False, 1).' } },
  { num: '09', title: { fr: 'Sortie structurée', en: 'Verified Output' }, input: { fr: 'Claims vérifiées + avertissements', en: 'Verified claims + warnings' }, output: { fr: 'Payload JSON traçable avec scores', en: 'Traceable JSON payload with scores' }, note: { fr: 'Évaluée en V2 sur 127 citations (94,5 % précision, 100 % inventions bloquées, 46 tests).', en: 'V2 eval across 127 citations (94.5% precision, 100% fabrications blocked, 46 tests).' } }
];

export const CLAIMS_DEMO = [
  {
    id: 'valid',
    label: { fr: '« Le contrat est conclu pour 24 mois. »', en: '“The contract runs for 24 months.”' },
    hl: 'dur', hlClass: 'is-hl-ok', mini: 'PASS',
    verdict: { cls: 'is-pass', pill: 'VERIFIED', text: { fr: 'Les 3 couches passent : citation exacte, proximité sémantique confirmée et nombre 24 concordant.', en: 'All 3 layers pass: exact match, semantic entailment confirmed, and number 24 verified.' } },
    c1: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Sous-chaîne exacte trouvée dans CHUNK_02.', en: 'Exact substring matched in CHUNK_02.' } },
    c2: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Score bge-m3 ≥ 0.80 atteint.', en: 'bge-m3 score ≥ 0.80 reached.' } },
    c3: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Ensembles numériques identiques : {24} == {24}.', en: 'Numeric sets match: {24} == {24}.' } }
  },
  {
    id: 'invented',
    label: { fr: '« Le contrat est régi par le droit allemand. »', en: '“The contract is governed by German law.”' },
    hl: 'law', hlClass: 'is-hl-bad', mini: 'BLOCKED · C1',
    verdict: { cls: 'is-fail', pill: 'NOT_FOUND', text: { fr: 'Rejet immédiat dès la couche 1 : zéro calcul d’embedding gaspillé sur une citation inventée.', en: 'Immediately rejected at Layer 1: embedding compute avoided on fabricated quotes.' } },
    c1: { st: 'FAIL', cls: 'is-fail', desc: { fr: 'Citation absente du texte source.', en: 'Quoted substring absent from source chunk.' } },
    c2: { st: 'SKIP', cls: '', desc: { fr: 'Court-circuitée par C1.', en: 'Short-circuited by C1.' } },
    c3: { st: 'SKIP', cls: '', desc: { fr: 'Non exécutée.', en: 'Skipped.' } }
  },
  {
    id: 'num',
    label: { fr: '« La durée ferme est fixée à 12 mois. »', en: '“The firm duration is set to 12 months.”' },
    hl: 'dur', hlClass: 'is-hl-bad', mini: 'BLOCKED · C3',
    verdict: { cls: 'is-fail', pill: 'UNSUPPORTED', text: { fr: 'Cas critique : bge-m3 scorait 0.799 sur le mauvais chiffre. La couche regex intercepte l’altération.', en: 'Critical catch: bge-m3 scored 0.799 on the wrong digit. Regex layer catches the mismatch.' } },
    c1: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Phrase source présente dans CHUNK_02.', en: 'Source clause exists in CHUNK_02.' } },
    c2: { st: '0.799', cls: 'is-warn', desc: { fr: 'Passait au seuil initial 0.65.', en: 'Passed initial 0.65 threshold.' } },
    c3: { st: 'FAIL', cls: 'is-fail', desc: { fr: 'Divergence numérique : {12} ≠ {24}.', en: 'Numeric mismatch: {12} ≠ {24}.' } }
  },
  {
    id: 'fn',
    label: { fr: '« Les parties contractantes sont mentionnées. »', en: '“The contracting parties are identified.”' },
    hl: 'party', hlClass: 'is-hl-warn', mini: 'REVIEW · FN',
    verdict: { cls: 'is-warn', pill: 'UNSUPPORTED', text: { fr: 'Faux négatif assumé (0.719 < 0.80) : un rejet prudent vaut mieux qu’une fausse validation juridique.', en: 'Intentional false negative (0.719 < 0.80): conservative rejection beats false legal approval.' } },
    c1: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Segment présent dans CHUNK_02.', en: 'Segment found in CHUNK_02.' } },
    c2: { st: '0.719', cls: 'is-warn', desc: { fr: 'Sous le seuil strict 0.80.', en: 'Below strict 0.80 threshold.' } },
    c3: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Aucun conflit numérique.', en: 'No numeric conflict.' } }
  },
  {
    id: 'nuance',
    label: { fr: '« Le contrat prévoit une obligation de résultat. »', en: '“The contract establishes an obligation of result.”' },
    hl: 'obl', hlClass: 'is-hl-warn', mini: 'HUMAN LOOP',
    verdict: { cls: 'is-warn', pill: 'HUMAN REVIEW', text: { fr: 'Angle mort documenté (0.777 vs « moyens ») : les nuances fines et inversions de parties partent en validation humaine.', en: 'Documented edge case (0.777 vs “best efforts”): subtle legal shifts route to human review.' } },
    c1: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Passage rattaché à CHUNK_02.', en: 'Passage bound to CHUNK_02.' } },
    c2: { st: '0.777', cls: 'is-warn', desc: { fr: 'Score élevé malgré l’inversion juridique.', en: 'High cosine despite legal shift.' } },
    c3: { st: 'PASS', cls: 'is-pass', desc: { fr: 'Pas de nombre discriminant.', en: 'No numeric discriminator.' } }
  }
];

export const TRADEOFFS = {
  fr: [
    { t: 'Local (CPU) vs API Cloud', d: 'Confidentialité totale et budget 0 € via Ollama, contre une latence plus élevée. Routage LiteLLM prêt pour du multi-modèle.' },
    { t: 'SHA-256 chaîné vs WORM', d: 'Détecte toute altération isolée d’une ligne ; n’empêche pas la réécriture complète sans stockage immuable externe.' },
    { t: 'Prudence > Rappel maximal', d: 'Seuil 0.80 assumé : préfère écarter une reformulation valide que certifier un chiffre erroné.' }
  ],
  en: [
    { t: 'Local (CPU) vs Cloud API', d: 'Strict privacy and €0 cost via Ollama, trading off latency vs cloud GPUs. LiteLLM routing stays swappable.' },
    { t: 'Chained SHA-256 vs WORM', d: 'Detects row-level tampering; full-chain rewriting requires external immutable/WORM storage.' },
    { t: 'Precision > Max Recall', d: 'Strict 0.80 threshold: prefers dropping a paraphrase over certifying an inaccurate digit.' }
  ]
};

export const STACK_LAYERS = {
  offensive: {
    code: { fr: 'LAYER 01 // LIFTED', en: 'LAYER 01 // LIFTED' },
    sub: { fr: 'Audit & Exploitation contrôlée', en: 'Auditing & Controlled Exploitation' },
    title: { fr: 'Pentest & Audit offensif', en: 'Pentesting & Offensive Audit' },
    desc: { fr: 'Comprendre précisément comment un système cède afin de concevoir des correctifs actionnables et documentés.', en: 'Reproducing exact failure paths so remediation guidance stays concrete and verifiable.' },
    bullets: {
      fr: ['Tests d’intrusion Web : SQLi, XSS, LFI, SSTI, JWT bypass, OWASP Top 10', 'Audit réseau & téléphonie IP (3CX : énumération, TLS, force brute)', 'Ingénierie sociale autorisée (Gophish) & rapports de remédiation', 'Pentest mobile Android (APK, payloads, permissions) & Active Directory'],
      en: ['Web pentesting: SQLi, XSS, LFI, SSTI, JWT bypass, OWASP Top 10', 'Network & VoIP auditing (3CX: enumeration, TLS, brute-force)', 'Authorized social engineering (Gophish) & remediation reporting', 'Android mobile pentesting (APK, payloads, permissions) & Active Directory']
    },
    tags: ['Kali Linux', 'Burp Suite', 'Metasploit', 'APKTool', 'Nmap', 'Wireshark', 'SQLMap', 'Hydra', 'Hashcat', 'Gobuster', 'Gophish']
  },
  ai: {
    code: { fr: 'LAYER 02 // LIFTED', en: 'LAYER 02 // LIFTED' },
    sub: { fr: 'Gouvernance LLM & Dev sécurisé', en: 'LLM Governance & Secure Dev' },
    title: { fr: 'Sécurité IA & Backend', en: 'AI Security & Backend' },
    desc: { fr: 'Sécurisation bout en bout des pipelines IA : minimisation PII, défense anti-prompt-injection, vérification et API durcies.', en: 'End-to-end AI pipeline hardening: PII minimization, anti-prompt-injection guardrails, verification, and hardened APIs.' },
    bullets: {
      fr: ['Garde-fous anti-prompt-injection & vérification multi-couches de citations', 'RAG, embeddings multilingues (bge-m3) & LLM locaux (Ollama / LiteLLM)', 'Anonymisation PII (Presidio) & audit chaîné SHA-256', 'Vision par ordinateur embarquée (YOLOv8, OpenCV, ArUco) & backend Python'],
      en: ['Anti-prompt-injection guardrails & multi-layer citation verification', 'RAG, multilingual embeddings (bge-m3) & local LLMs (Ollama / LiteLLM)', 'PII anonymization (Presidio) & SHA-256 hash-chained audit logs', 'Embedded computer vision (YOLOv8, OpenCV, ArUco) & Python APIs']
    },
    tags: ['Python', 'FastAPI', 'Flask', 'Pydantic', 'Ollama', 'Presidio', 'YOLOv8', 'OpenCV', 'Bash', 'PowerShell', 'SQL', 'Git', 'pytest']
  },
  infra: {
    code: { fr: 'LAYER 03 // LIFTED', en: 'LAYER 03 // LIFTED' },
    sub: { fr: 'Socle d’exploitation & Cloud', en: 'Runtime & Cloud Foundations' },
    title: { fr: 'Systèmes, Cloud & Réseau', en: 'Systems, Cloud & Networking' },
    desc: { fr: 'Administration et durcissement d’infrastructures hybrides PME, segmentation réseau et déploiement conteneurisé sécurisé.', en: 'Administration and hardening of hybrid SME environments, network segmentation, and secure containerized deployment.' },
    bullets: {
      fr: ['Administration Linux, Windows Server & Active Directory (multi-clients PME)', 'Microsoft Azure & Intune : déploiement et conformité de postes', 'Réseaux Cisco (VLAN, VPN, SSH) & maillage privé Tailscale', 'Conteneurisation Docker / Compose & terminaison TLS sous Nginx'],
      en: ['Linux, Windows Server & Active Directory administration (multi-client SME)', 'Microsoft Azure & Intune: device provisioning and compliance', 'Cisco networking (VLAN, VPN, SSH) & private Tailscale mesh', 'Docker / Compose deployment & Nginx TLS termination']
    },
    tags: ['Linux', 'Windows Server', 'Active Directory', 'Azure', 'Intune', 'Cisco', 'Tailscale', 'Docker', 'Nginx', 'MariaDB']
  }
};

export const FAQ_DATA = {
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
      en: 'Mobile across Île-de-France and Angers. Available for client-site travel as needed for audit engagements.'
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
      en: 'Starting September 2027 (interviews open now). International academic semester in Sousse, Tunisia from February to May 2027.'
    }
  }
};

export const FALLBACK_REPOS = [
  { name: 'Machines_Outils_2026', description: 'SAM — Supervision industrielle par vision IA (YOLOv8, OpenCV, ArUco, Flask, Docker)', url: 'https://github.com/Mo3ez/Machines_Outils_2026', language: 'Python' },
  { name: 'Mo3ez.github.io', description: 'Portfolio cybersécurité & sécurité IA (Vanilla HTML/CSS/JS)', url: 'https://github.com/Mo3ez/Mo3ez.github.io', language: 'JavaScript' }
];

export const VFS = {
  type: 'dir',
  content: {
    'scope.txt': {
      type: 'file',
      content: [
        'Cible      : Alternance Pentest & Sécurité des applications IA',
        'Durée      : 24 mois dès septembre 2027 (2 sem. / 2 sem.)',
        'Mobilité   : Île-de-France · Angers',
        'Certif     : OSCP en préparation (printemps 2027)',
        'Root-Me    : Azzaooo (575+ pts · 46 challenges)',
        'Langues    : FR natif · EN technique · ES/AR intermédiaire'
      ].join('\n')
    },
    'origine.txt': {
      type: 'file',
      content: [
        'Point de départ : collège, spécialité numérique & multimédia.',
        'La bascule s’est faite naturellement de la création d’outils vers la compréhension',
        'de leurs failles — Bac Maths/NSI → BTS CIEL IR (15/20) → ESIEA Cybersécurité.'
      ].join('\n')
    },
    'projets': {
      type: 'dir',
      content: {
        'sec01_ia.md': {
          type: 'file',
          content: 'SEC-01 — Gouvernance LLM juridique (confidentiel) · 94,4 % détection adversariale (17/18) · 94,5 % précision (127 citations) · SHA-256 chaîné · 46 tests.'
        },
        'sam_vision.md': {
          type: 'file',
          content: 'SAM — YOLOv8 (colonnes) + OpenCV (LED) + ArUco (liaison machine) sur Jetson Orin Nano · >95 % précision, <5 s latence · Flask/MariaDB/Nginx/Docker/Tailscale.'
        },
        'home_lab.md': {
          type: 'file',
          content: 'Home Lab VirtualBox / Kali — Pentest Android (msfvenom, Meterpreter, APKTool) & Active Directory (Kerberoasting, Pass-the-Hash).'
        }
      }
    }
  }
};
