/* =========================================================
   abdelmouezamine.fr — Script principal (Vanilla ES6)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // ----- 1. MENU MOBILE -----
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ----- 2. APPARITION AU SCROLL (IntersectionObserver) -----
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(el => observer.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add('is-visible'));
  }

  // ----- 3. TRACKING GA4 (QR code) -----
  const qrEmail = document.getElementById('qr-email');
  if (qrEmail) {
    qrEmail.addEventListener('click', () => {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'scan_qr', {
          event_category: 'engagement',
          event_label: 'QR vers email'
        });
      }
    });
  }

  // ----- 4. TERMINAL INTERACTIF (sécurisé, zéro innerHTML) -----
  const terminalInput = document.getElementById('terminal-input');
  const terminalBody = document.getElementById('terminal-body');
  if (!terminalInput || !terminalBody) return;

  // Système de fichiers virtuel (à jour : sans eJPT, sans nom d'entreprise juridique)
  const root = {
    type: 'dir',
    content: {
      'README.md': {
        type: 'file',
        content: [
          'Abdelmouez Amine — Pentest & Sécurité des applications IA',
          'Recherche alternance 24 mois dès septembre 2027 (Île-de-France / Angers).',
          '',
          'Commandes : help, ls, cd <dossier>, cat <fichier>, pwd, tree, scan, clear, whoami, date'
        ].join('\n')
      },
      'esiea': {
        type: 'dir',
        content: {
          'cycle_ingenieur.txt': {
            type: 'file',
            content: [
              'Cycle Ingénieur Cybersécurité — ESIEA, Ivry-sur-Seine (2026 - 2029)',
              '3e année en cours.',
              'Semestre international prévu à Sousse (Tunisie) : février - mai 2027.',
              'Certification OSCP : en préparation (passage envisagé au printemps 2027).'
            ].join('\n')
          }
        }
      },
      'bts': {
        type: 'dir',
        content: {
          'ciel_ir.txt': {
            type: 'file',
            content: [
              'BTS CIEL option IR — Lycée de l’Hyrôme, Chemillé-en-Anjou (2024 - 2026)',
              'Obtenu avec 15/20 de moyenne.',
              'Stack : Python, SQL, réseaux Cisco (VLAN, VPN, SSH), admin Linux/Windows.'
            ].join('\n')
          }
        }
      },
      'experiences': {
        type: 'dir',
        content: {
          'iboo_technologies.txt': {
            type: 'file',
            content: [
              'Stage Cybersécurité, Systèmes & Réseaux — Iboo-Technologies (Mai - Juil. 2025)',
              '- Audit autorisé téléphonie IP 3CX (énumération, TLS, force brute) + rapport',
              '- Campagne de phishing interne (Gophish) : 1 seul clic (<10%)',
              '- Administration PME multi-clients (10 à 50 postes) : Azure, Intune, AD, PowerShell',
              '- Audits réseau/web : Burp Suite, Nmap, Wireshark, Gobuster'
            ].join('\n')
          },
          'md_core.txt': {
            type: 'file',
            content: [
              'MD-CORE — Micro-entreprise IT, IA & Automatisation (Août 2026 - Présent)',
              '- Solutions digitales sur mesure pour professionnels.',
              '- 1er client livré en <15 jours (site vitrine responsive, SEO local, devis en ligne).'
            ].join('\n')
          }
        }
      },
      'projets': {
        type: 'dir',
        content: {
          'securite_ia': {
            type: 'dir',
            content: {
              'README.md': {
                type: 'file',
                content: [
                  'Microservice de Sécurité IA & Vérification de Citations (Oct. 2026 - Présent)',
                  'Projet confidentiel — SaaS juridique.',
                  '- Stack : Python, FastAPI, Pydantic, Ollama (LLM locaux), Presidio (PII), SHA-256.',
                  '- Garde-fou anti-prompt-injection 3 couches : 94,4% détection adversariale (17/18).',
                  '- Évaluation sur 127 citations annotées : 94,5% précision, 100% hallucinations bloquées.',
                  '- 46 tests automatisés.'
                ].join('\n')
              }
            }
          },
          'sam_vision_ia': {
            type: 'dir',
            content: {
              'README.md': {
                type: 'file',
                content: [
                  'SAM — Supervision industrielle par vision IA (Janv. - Juin 2026)',
                  'Chef de projet (équipe de 3) · Partenariat Jogam Composants.',
                  'Code : https://github.com/Mo3ez/Machines_Outils_2026',
                  '- YOLOv8 repère les colonnes lumineuses, OpenCV détecte la couleur LED active,',
                  '  les marqueurs ArUco associent chaque colonne à sa machine.',
                  '- Déployé sur NVIDIA Jetson Orin Nano (>95% précision, latence <5 s).',
                  '- Backend Flask / MariaDB, Nginx HTTPS, Docker, VPN Tailscale.'
                ].join('\n')
              }
            }
          },
          'home_lab': {
            type: 'dir',
            content: {
              'README.md': {
                type: 'file',
                content: [
                  'Home Lab Offensif, Mobile & Défensif (2025 - Présent)',
                  '- Environnement isolé VirtualBox / Kali Linux.',
                  '- Expérimentation d’outils open source dont Decepticon (bittersecurity).',
                  '- Pentest mobile Android : msfvenom, Meterpreter, repackaging APKTool.',
                  '- Active Directory : Kerberoasting, Pass-the-Hash.'
                ].join('\n')
              }
            }
          },
          'root_me.txt': {
            type: 'file',
            content: [
              'Root-Me : Azzaooo',
              '575+ points · 46 challenges résolus',
              'Focus : Web Serveur (SQLi, LFI, SSTI, JWT bypass), Web Client (XSS), App Script.'
            ].join('\n')
          }
        }
      }
    }
  };

  let pathStack = [root];
  let currentDir = root;

  function printLine(text, variant = '') {
    const line = document.createElement('div');
    line.className = 'term-line' + (variant ? ` is-${variant}` : '');
    line.textContent = text;
    terminalBody.appendChild(line);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function getPathString() {
    if (pathStack.length === 1) return '/';
    const segments = [];
    for (let i = 1; i < pathStack.length; i++) {
      const parent = pathStack[i - 1];
      const child = pathStack[i];
      const name = Object.keys(parent.content).find(k => parent.content[k] === child);
      if (name) segments.push(name);
    }
    return '/' + segments.join('/');
  }

  function printTree(node, prefix = '') {
    const entries = Object.keys(node.content || {}).sort();
    entries.forEach((name, idx) => {
      const isLast = idx === entries.length - 1;
      const connector = isLast ? '└── ' : '├── ';
      const item = node.content[name];
      printLine(prefix + connector + name + (item.type === 'dir' ? '/' : ''));
      if (item.type === 'dir') {
        printTree(item, prefix + (isLast ? '    ' : '│   '));
      }
    });
  }

  async function runScan() {
    printLine('[RUNNING CLIENT RECON...]', 'accent');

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
    const display = `${window.screen.width}x${window.screen.height}${dpr >= 2 ? ` (Retina ${dpr}x)` : ''}`;

    let ip = null;
    let location = null;
    let isp = null;
    try {
      const r1 = await fetch('https://api.ipify.org?format=json');
      const j1 = await r1.json();
      if (j1.ip) {
        const parts = j1.ip.split('.');
        ip = parts.length === 4 ? `${parts[0]}.${parts[1]}.${parts[2]}.xxx` : j1.ip;
        const r2 = await fetch('https://ipwho.is/' + encodeURIComponent(j1.ip));
        const j2 = await r2.json();
        const loc = [j2.city, j2.region, j2.country].filter(Boolean).join(', ');
        if (loc) location = loc;
        isp = (j2.connection && j2.connection.isp) || j2.org || null;
      }
    } catch (_) {}

    const row = (label, value) => {
      if (!value) return;
      printLine(`  ${label.padEnd(13, ' ')}${value}`, 'ok');
    };

    printLine('  ── NETWORK ──────────────────', 'accent');
    row('IP', ip);
    row('Location', location);
    row('ISP', isp);
    printLine('  ── SYSTEM ───────────────────', 'accent');
    row('OS', os);
    row('Browser', browser);
    printLine('  ── HARDWARE ─────────────────', 'accent');
    row('CPU Cores', cores ? String(cores) : null);
    row('RAM', ram);
    row('GPU', gpu);
    row('Display', display);
    printLine('[done]', 'accent');
  }

  function processCommand(raw) {
    const parts = raw.trim().split(/\s+/);
    const command = parts[0].toLowerCase();
    const arg = parts[1];

    switch (command) {
      case 'help':
        printLine('Commandes disponibles :', 'accent');
        printLine('  ls             Liste le contenu du dossier courant');
        printLine('  cd <dossier>   Change de dossier (cd .. pour remonter)');
        printLine('  cat <fichier>  Affiche le contenu d’un fichier');
        printLine('  pwd            Affiche le chemin courant');
        printLine('  tree           Affiche l’arborescence complète');
        printLine('  whoami         Identité & positionnement');
        printLine('  scan           Reconnaissance client en direct');
        printLine('  date           Date actuelle');
        printLine('  clear          Efface le terminal');
        break;

      case 'ls': {
        const items = Object.keys(currentDir.content || {}).sort();
        const line = items.map(name => (
          currentDir.content[name].type === 'dir' ? `${name}/` : name
        )).join('   ');
        printLine(line || '(dossier vide)', 'ok');
        break;
      }

      case 'cd':
        if (!arg) {
          pathStack = [root];
          currentDir = root;
          printLine(getPathString());
        } else if (arg === '..') {
          if (pathStack.length > 1) {
            pathStack.pop();
            currentDir = pathStack[pathStack.length - 1];
          }
          printLine(getPathString());
        } else if (currentDir.content[arg] && currentDir.content[arg].type === 'dir') {
          currentDir = currentDir.content[arg];
          pathStack.push(currentDir);
          printLine(getPathString());
        } else {
          printLine(`cd: ${arg}: dossier introuvable`, 'accent');
        }
        break;

      case 'cat':
        if (!arg) {
          printLine('cat: nom de fichier manquant', 'accent');
        } else if (currentDir.content[arg] && currentDir.content[arg].type === 'file') {
          printLine(currentDir.content[arg].content);
        } else {
          printLine(`cat: ${arg}: fichier introuvable`, 'accent');
        }
        break;

      case 'pwd':
        printLine(getPathString());
        break;

      case 'tree':
        printLine('/');
        printTree(root);
        break;

      case 'whoami':
        printLine('Abdelmouez Amine — Pentest & Sécurité des applications IA (ESIEA)');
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
        printLine(`Commande inconnue : ${command}. Tape "help".`, 'accent');
    }
  }

  // Message d'accueil
  printLine('abdelmouezamine.fr — CLI interactive', 'ok');
  printLine('Tape "help" pour voir les commandes disponibles.');

  // Écoute clavier
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const input = terminalInput.value.trim();
    if (!input) return;

    printLine(`$ ${input}`, 'cmd');
    processCommand(input);
    terminalInput.value = '';
  });
});
