/* =========================================================
   abdelmouezamine.fr — V3 Core Engine (Vanilla ES Module)
   Zero innerHTML · Fast-track ?fast · gh repos cache/fallback
   ========================================================= */

import {
  UI_STRINGS, PROJECT_ORDER, PROJECTS, STACK_LAYERS,
  FAQ_DATA, FALLBACK_REPOS, VFS
} from './data.js?v=4';
import { initAuditModal } from './audit-sim.js?v=4';

const el = id => document.getElementById(id);

function setList(container, items) {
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

document.addEventListener('DOMContentLoaded', () => {
  let currentLang = localStorage.getItem('lang') === 'en' ? 'en' : 'fr';
  let activeProject = 'sec01';
  let activeLayer = 'offensive';
  let activeFaq = 'rhythm';

  const auditModal = initAuditModal(() => currentLang);

  // ----- 1. MODE FAST-TRACK (?fast / ?recruiter / ?fast=sec01) -----
  const params = new URLSearchParams(window.location.search);
  const fastParam = params.get('fast');
  const isFast = params.has('fast') || params.has('recruiter');
  if (isFast) {
    document.documentElement.dataset.fastMode = 'true';
    const banner = el('fast-banner');
    if (banner) banner.hidden = false;
    el('fast-open-sec01')?.addEventListener('click', e => auditModal.open(e.currentTarget));
  }

  // ----- 2. MISSION CONTROL + FILTRES -----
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

      setList(el('mc-defense'), p.defense[currentLang]);
      setTags(el('mc-tags'), p.tags);

      const actionWrap = el('mc-action');
      actionWrap.textContent = '';

      if (p.modalTrigger) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-accent-outline';
        const icon = document.createElement('i');
        icon.className = 'fas fa-microscope';
        icon.setAttribute('aria-hidden', 'true');
        btn.append(icon, ' ' + p.modalTrigger[currentLang] + ' →');
        btn.addEventListener('click', () => auditModal.open(btn));
        actionWrap.appendChild(btn);
      }

      if (p.repoUrl) {
        const a = document.createElement('a');
        a.className = 'text-link';
        a.href = p.repoUrl;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = p.repoLabel[currentLang] + ' ';
        const icon = document.createElement('i');
        icon.className = 'fas fa-arrow-up-right-from-square';
        icon.setAttribute('aria-hidden', 'true');
        a.appendChild(icon);
        actionWrap.appendChild(a);
      }

      panel.classList.remove('is-switching');
      if (scrollOnMobile && window.innerWidth <= 980) {
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, isFast ? 0 : 90);
  }

  document.querySelectorAll('.mc-item').forEach(btn => {
    btn.addEventListener('click', () => renderProject(btn.dataset.project, true));
  });

  document.querySelectorAll('.filter-btn').forEach(filterBtn => {
    filterBtn.addEventListener('click', () => {
      const filter = filterBtn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => {
        const active = b === filterBtn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      let firstVisible = null;
      let activeStillVisible = false;

      document.querySelectorAll('.mc-item').forEach(item => {
        const cats = (item.dataset.category || '').split(/\s+/);
        const match = filter === 'all' || cats.includes(filter);
        item.hidden = !match;
        if (match && !firstVisible) firstVisible = item.dataset.project;
        if (match && item.dataset.project === activeProject) activeStillVisible = true;
      });

      if (!activeStillVisible && firstVisible) renderProject(firstVisible, false);
    });
  });

  // ----- 3. VUE ÉCLATÉE STACK -----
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
    setList(el('ld-bullets'), data.bullets[currentLang]);
    setTags(el('ld-tags'), data.tags);
  }

  document.querySelectorAll('.deck-plate').forEach(btn => {
    btn.addEventListener('click', () => renderLayer(btn.dataset.layer));
  });

  // ----- 4. LEDGER TIMELINE -----
  const ledger = el('ledger');
  const ledgerProgress = el('ledger-progress');
  const ledgerItems = Array.from(document.querySelectorAll('.ledger-item'));

  function updateLedger() {
    if (!ledger || !ledgerProgress) return;
    const rect = ledger.getBoundingClientRect();
    const triggerY = window.innerHeight * 0.65;
    const clamped = Math.max(0, Math.min(1, (triggerY - rect.top) / rect.height));
    ledgerProgress.style.transform = `scaleY(${clamped.toFixed(3)})`;
    ledgerItems.forEach(item => {
      item.classList.toggle('is-ticked', item.getBoundingClientRect().top <= triggerY);
    });
  }
  window.addEventListener('scroll', updateLedger, { passive: true });
  window.addEventListener('resize', updateLedger, { passive: true });

  // ----- 5. FAQ -----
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

  // ----- 6. DOSSIER IMPRIMABLE (@media print) -----
  function renderPrintDossier() {
    const box = el('print-dossier');
    if (!box) return;
    box.textContent = '';

    const pTitle = document.createElement('h2');
    pTitle.textContent = currentLang === 'fr' ? 'Synthèse des travaux' : 'Selected work summary';
    pTitle.style.marginBottom = '10pt';
    box.appendChild(pTitle);

    PROJECT_ORDER.forEach(id => {
      const p = PROJECTS[id];
      const div = document.createElement('div');
      div.className = 'print-block';
      const h3 = document.createElement('h3');
      h3.textContent = `${p.code[currentLang]} — ${p.title[currentLang]}`;
      const sum = document.createElement('p');
      sum.textContent = p.summary[currentLang];
      const tags = document.createElement('p');
      tags.textContent = 'Stack : ' + p.tags.join(' · ');
      div.append(h3, sum, tags);
      box.appendChild(div);
    });

    const sTitle = document.createElement('h2');
    sTitle.textContent = currentLang === 'fr' ? 'Compétences techniques' : 'Technical stack';
    sTitle.style.margin = '12pt 0 8pt';
    box.appendChild(sTitle);

    Object.values(STACK_LAYERS).forEach(layer => {
      const div = document.createElement('div');
      div.className = 'print-block';
      const h3 = document.createElement('h3');
      h3.textContent = layer.title[currentLang];
      const p = document.createElement('p');
      p.textContent = layer.tags.join(' · ');
      div.append(h3, p);
      box.appendChild(div);
    });
  }

  // ----- 7. TERMINAL INTERACTIF + `gh repos` SÉCURISÉ -----
  const terminalInput = el('terminal-input');
  const terminalBody = el('terminal-body');
  let pathStack = [VFS];
  let currentDir = VFS;
  let scanning = false;

  const GH_CACHE_KEY = 'mo3ez_gh_repos_v1';
  const GH_TTL_MS = 6 * 60 * 60 * 1000;

  function printLine(text, variant = '') {
    const line = document.createElement('div');
    line.className = 'term-line' + (variant ? ` is-${variant}` : '');
    line.textContent = text;
    terminalBody.appendChild(line);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function printStaggered(lines, delayMs = 60) {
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

  async function fetchGitHubRepos() {
    printLine('[github] querying public repos for Mo3ez (cache 6h)...', 'accent');
    let repos = null;

    try {
      const cached = JSON.parse(localStorage.getItem(GH_CACHE_KEY) || 'null');
      if (cached && Array.isArray(cached.data) && (Date.now() - cached.ts) < GH_TTL_MS) {
        repos = cached.data;
        printLine('(source: local cache)', '');
      }
    } catch (_) {}

    if (!repos) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);
      try {
        const res = await fetch('https://api.github.com/users/Mo3ez/repos?per_page=20&sort=updated', {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' }
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const raw = await res.json();
        repos = raw
          .filter(r => r && !r.fork && !r.archived)
          .slice(0, 6)
          .map(r => ({
            name: String(r.name || ''),
            description: String(r.description || '—'),
            language: String(r.language || 'n/a'),
            url: String(r.html_url || '')
          }));
        try {
          localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: repos }));
        } catch (_) {}
        printLine('(source: api.github.com)', '');
      } catch (_) {
        repos = FALLBACK_REPOS;
        printLine('(source: offline fallback)', '');
      } finally {
        clearTimeout(timeoutId);
      }
    }

    repos.forEach(r => {
      printLine(`• ${r.name} [${r.language}]`, 'ok');
      if (r.description && r.description !== '—') printLine(`  ${r.description}`);
      if (r.url) printLine(`  ${r.url}`);
    });
  }

  async function runScan() {
    if (scanning) return;
    scanning = true;
    printLine('[client-recon] 100% local navigateur — aucune donnée envoyée', 'accent');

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
      { text: '[terminé — zéro donnée stockée ni transmise]', variant: 'accent' }
    ].filter(Boolean);

    await printStaggered(out, 55);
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
      ], 50);
      return;
    }

    if (trimmed === 'gh repos') {
      fetchGitHubRepos();
      return;
    }

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts[1];

    switch (cmd) {
      case 'help':
        printLine('Commandes : whoami, ls, cd <dir>, cat <file>, pwd, audit --ia, gh repos, scan, date, clear', 'accent');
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
        if (!arg) { pathStack = [VFS]; currentDir = VFS; printLine(getPath()); }
        else if (arg === '..') {
          if (pathStack.length > 1) { pathStack.pop(); currentDir = pathStack[pathStack.length - 1]; }
          printLine(getPath());
        } else if (currentDir.content[arg]?.type === 'dir') {
          currentDir = currentDir.content[arg]; pathStack.push(currentDir); printLine(getPath());
        } else {
          printLine(`cd: ${arg}: dossier introuvable`, 'accent');
        }
        break;
      case 'cat':
        if (!arg) printLine('cat: fichier manquant', 'accent');
        else if (currentDir.content[arg]?.type === 'file') printLine(currentDir.content[arg].content);
        else printLine(`cat: ${arg}: fichier introuvable`, 'accent');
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

  terminalInput?.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    execCmd(terminalInput.value);
    terminalInput.value = '';
  });

  printLine('abdelmouez.sec — CLI ready', 'ok');
  printLine('Cliquez un raccourci ci-dessus ou tapez "help".');

  // ----- 8. I18N (FR / EN) & THÈME (DARK / LIGHT) -----
  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    el('lang-toggle').textContent = lang === 'fr' ? 'EN' : 'FR';

    document.querySelectorAll('[data-i18n]').forEach(node => {
      const key = node.dataset.i18n;
      const val = UI_STRINGS[lang][key];
      if (!val) return;
      if (key === 'cli.note') {
        node.textContent = '';
        const icon = document.createElement('i');
        icon.className = 'fas fa-lock';
        icon.setAttribute('aria-hidden', 'true');
        node.append(icon, ' ' + val);
      } else {
        node.textContent = val;
      }
    });

    renderProject(activeProject, false);
    renderLayer(activeLayer);
    renderFaq(activeFaq);
    renderPrintDossier();
    auditModal.refresh();
  }

  el('lang-toggle').addEventListener('click', () => {
    applyLang(currentLang === 'fr' ? 'en' : 'fr');
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    el('theme-icon').className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
  applyTheme(localStorage.getItem('theme') || 'dark');

  el('theme-toggle').addEventListener('click', () => {
    applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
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
  el('qr-email')?.addEventListener('click', () => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'scan_qr', { event_category: 'engagement', event_label: 'QR vers email' });
    }
  });

  // Apparition au scroll
  const reveals = document.querySelectorAll('.reveal');
  if (!isFast && 'IntersectionObserver' in window) {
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

  // Init
  applyLang(currentLang);
  updateLedger();
  if (fastParam === 'sec01') auditModal.open();
});
