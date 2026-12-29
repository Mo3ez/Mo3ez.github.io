/* =========================================================
   Modale interactive SEC-01 (Pipeline + Vérificateur + V1→V2)
   ========================================================= */

import { PIPELINE_STEPS, CLAIMS_DEMO, TRADEOFFS } from './data.js?v=4';

export function initAuditModal(getLang) {
  const el = id => document.getElementById(id);
  const modal = el('sec01-modal');
  if (!modal) return { open: () => {}, refresh: () => {} };

  let activePipeIdx = 0;
  let activeClaimId = 'valid';
  let timers = [];
  let lastTrigger = null;

  function clearTimers() {
    timers.forEach(t => clearTimeout(t));
    timers = [];
  }

  function renderPipelineSteps() {
    const lang = getLang();
    const wrap = el('pipeline-steps');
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
      title.textContent = step.title[lang];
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
    const lang = getLang();
    const s = PIPELINE_STEPS[activePipeIdx];
    el('pi-badge').textContent = (lang === 'fr' ? 'ÉTAPE ' : 'STAGE ') + `${s.num} / 09`;
    el('pi-name').textContent = s.title[lang];
    el('pi-in').textContent = s.input[lang];
    el('pi-out').textContent = s.output[lang];
    el('pi-note').textContent = s.note[lang];
  }

  function renderSourceLang() {
    const lang = getLang();
    modal.querySelectorAll('.vs-lang').forEach(p => {
      p.hidden = p.dataset.lang !== lang;
    });
  }

  function renderClaimList() {
    const lang = getLang();
    const wrap = el('claim-list');
    wrap.textContent = '';
    CLAIMS_DEMO.forEach(c => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'claim-btn' + (c.id === activeClaimId ? ' is-active' : '');
      const text = document.createElement('span');
      text.textContent = c.label[lang];
      const mini = document.createElement('span');
      mini.className = 'claim-mini tabular';
      mini.textContent = c.mini;
      btn.append(text, mini);
      btn.addEventListener('click', () => runVerifier(c.id, true));
      wrap.appendChild(btn);
    });
  }

  function setLayer(idx, obj) {
    const lang = getLang();
    const badge = el(`lr-${idx}-status`);
    badge.className = 'layer-badge' + (obj.cls ? ` ${obj.cls}` : '');
    badge.textContent = obj.st;
    el(`lr-${idx}-desc`).textContent = obj.desc[lang];
  }

  function runVerifier(claimId, animate = true) {
    clearTimers();
    activeClaimId = claimId;
    const lang = getLang();
    const c = CLAIMS_DEMO.find(x => x.id === claimId);
    if (!c) return;

    modal.querySelectorAll('.claim-btn').forEach((b, i) => {
      b.classList.toggle('is-active', CLAIMS_DEMO[i]?.id === claimId);
    });

    modal.querySelectorAll('.vs-lang:not([hidden]) mark').forEach(m => {
      m.className = m.dataset.hl === c.hl ? c.hlClass : '';
    });

    const applyVerdict = () => {
      const pill = el('vv-pill');
      pill.className = `verdict-pill ${c.verdict.cls}`;
      pill.textContent = c.verdict.pill;
      el('vv-reason').textContent = c.verdict.text[lang];
    };

    if (!animate) {
      setLayer(1, c.c1);
      setLayer(2, c.c2);
      setLayer(3, c.c3);
      applyVerdict();
      return;
    }

    [1, 2, 3].forEach(i => {
      el(`lr-${i}-status`).className = 'layer-badge';
      el(`lr-${i}-status`).textContent = '...';
      el(`lr-${i}-desc`).textContent = lang === 'fr' ? 'Analyse en cours…' : 'Checking…';
    });
    el('vv-pill').className = 'verdict-pill';
    el('vv-pill').textContent = '—';
    el('vv-reason').textContent = '';

    timers.push(setTimeout(() => setLayer(1, c.c1), 120));
    timers.push(setTimeout(() => setLayer(2, c.c2), 280));
    timers.push(setTimeout(() => { setLayer(3, c.c3); applyVerdict(); }, 440));
  }

  function renderTradeoffs() {
    const lang = getLang();
    const wrap = el('tradeoffs-grid');
    wrap.textContent = '';
    TRADEOFFS[lang].forEach(item => {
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

  function refresh() {
    renderPipelineSteps();
    renderPipelineInspector();
    renderSourceLang();
    renderClaimList();
    runVerifier(activeClaimId, false);
    renderTradeoffs();
  }

  function open(triggerEl = null) {
    lastTrigger = triggerEl;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    refresh();
    el('modal-close')?.focus();
  }

  function close() {
    clearTimers();
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    lastTrigger?.focus();
  }

  modal.querySelectorAll('[data-close-modal]').forEach(n => n.addEventListener('click', close));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });

  modal.querySelectorAll('.lab-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.labtab;
      modal.querySelectorAll('.lab-tab').forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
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

  refresh();
  return { open, close, refresh };
}
