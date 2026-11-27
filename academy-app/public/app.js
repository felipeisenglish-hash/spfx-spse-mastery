(function () {
  const CONTENT = window.ACADEMY_CONTENT;
  const EXTRA_MODULES = window.ACADEMY_MODULES || {};
  const LETTERS = ['A', 'B', 'C', 'D'];
  const PASS_PCT = 60; // Simple automatic unlock threshold: >= 60% on Lesson Checks, Lab, and Exam Sec A

  const appState = {
    activeModule: 1,
    activeTab: 'lesson',      // lesson | lab | farmkit | exam | roadmap
    activeChapterByModule: { 1: 'ch1', 2: 'm2_ch1' },
    activeLabByModule: { 1: 'lab1a', 2: 'lab2a' },
    activeHierarchy: 'web',
    activeFile: 0,
    roadmapSearch: '',
    focusMode: false,
    storageMode: 'local',
    serverData: null,
    saveTimer: null,
  };

  // ===== Helpers =====
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtInline(str) {
    return esc(str)
      .replace(/``\s*([\s\S]+?)\s*``/g, (_, code) => `<code>${code.replace(/`/g, '&#96;')}</code>`)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  function toast(msg) {
    const stack = document.getElementById('toast-stack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3600);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      toast(`Copied ${label || 'to clipboard'}!`);
    } catch {
      toast('Copy unavailable in this context — select and press Ctrl+C');
    }
  }

  const STORAGE_KEY = 'spfx_mastery_v2_state';

  function createEmptyModProgress() {
    return {
      completedChapters: [],
      chapterQuizAnswers: {},
      labAnswers: {},
      labCheckedSections: {},
      labScore: null,
      examMcqAnswers: {},
      examMcqSubmitted: false,
      examMcqScore: null,
      examScenarios: { s1: '', s2: '', s3: '', s4: '' },
    };
  }

  const DEFAULT_CLIENT_STATE = {
    version: '2.3',
    unlockedModules: [1, 2],
    completedChapters: [],
    chapterQuizAnswers: {},
    labAnswers: {},
    labCheckedSections: {},
    labScore: null,
    examMcqAnswers: {},
    examMcqSubmitted: false,
    examMcqScore: null,
    examScenarios: { s1: '', s2: '', s3: '', s4: '' },
    moduleProgress: {},
    farmKit: {
      webUrl: 'https://spse-test.company.local/sites/it',
      listTitle: 'Announcements',
      filterField: 'Status',
      filterValue: 'Active',
      auditChecks: [],
      mod2: {
        practiceDir: 'C:\\SPFx-Practice\\module-02',
        terminalType: 'powershell',
        checks: [],
      },
    },
    lastUpdated: null,
  };

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(DEFAULT_CLIENT_STATE));
  }

  function loadBrowserState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaultState();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefaultState(),
        ...parsed,
        moduleProgress: { ...(parsed.moduleProgress || {}) },
        examScenarios: { ...cloneDefaultState().examScenarios, ...(parsed.examScenarios || {}) },
        farmKit: {
          ...cloneDefaultState().farmKit,
          ...(parsed.farmKit || {}),
          mod2: {
            ...cloneDefaultState().farmKit.mod2,
            ...(parsed.farmKit?.mod2 || {}),
          },
        },
      };
    } catch {
      return cloneDefaultState();
    }
  }

  function saveBrowserState(st) {
    st.lastUpdated = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
  }

  function setSyncState(status, label) {
    const el = document.getElementById('sync-status');
    if (!el) return;
    el.classList.toggle('saving', status === 'saving');
    const resolvedLabel = status === 'ok' && appState.storageMode === 'browser' ? 'Browser Saved' : label;
    el.innerHTML = `<span class="sync-dot"></span> ${esc(resolvedLabel)}`;
  }

  async function api(url, options = {}) {
    if (appState.storageMode === 'browser') {
      const st = appState.serverData.state;
      const body = options.body ? JSON.parse(options.body) : {};
      const modId = Number(body.moduleId || appState.activeModule || 1);
      const target = getModProgress(modId);
      if (url === '/api/reset/lab') {
        target.labAnswers = {};
        target.labCheckedSections = {};
        target.labScore = null;
        saveBrowserState(st);
        return { ok: true, state: st };
      }
      if (url === '/api/reset/exam') {
        target.examMcqAnswers = {};
        target.examMcqSubmitted = false;
        target.examMcqScore = null;
        target.examScenarios = { s1: '', s2: '', s3: '', s4: '' };
        saveBrowserState(st);
        return { ok: true, state: st };
      }
      saveBrowserState(st);
      return { ok: true, lastUpdated: st.lastUpdated };
    }

    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    const ct = res.headers.get('content-type') || '';
    if (!res.ok || !ct.includes('application/json')) {
      throw new Error(`API unavailable (${res.status})`);
    }
    return await res.json();
  }

  // ===== Multi-Module Data & Progress Engine =====
  function getModuleData(moduleId) {
    const id = Number(moduleId);
    const meta = CONTENT.modules.find((m) => m.id === id) || CONTENT.modules[0];
    if (id === 1) {
      return {
        id: 1,
        hasContent: true,
        meta,
        phase: meta.phase,
        title: meta.title,
        shortTitle: meta.shortTitle,
        heroBadge: 'Module 1 (v2) · Built for SharePoint Admins New to SPFx',
        heroTitle: 'From SharePoint Admin to SPFx Developer on SPSE',
        heroSubtitle: 'Plain-English explanations paired with Admin analogies, real-world examples, read-only "Check On Any Farm" playbooks, and review questions in every single chapter.',
        lessonChapters: CONTENT.lessonChapters,
        labSections: CONTENT.labSections,
        examMcq: CONTENT.examMcq,
        examScenarios: CONTENT.examScenarios,
      };
    }
    if (EXTRA_MODULES[id]) {
      return { hasContent: true, meta, ...EXTRA_MODULES[id] };
    }
    return { id, hasContent: false, meta, phase: meta.phase, title: meta.title, shortTitle: meta.shortTitle };
  }

  function getModProgress(moduleId) {
    const id = Number(moduleId);
    const st = appState.serverData?.state;
    if (!st) return createEmptyModProgress();
    if (id === 1) return st;
    if (!st.moduleProgress) st.moduleProgress = {};
    const key = String(id);
    if (!st.moduleProgress[key]) {
      st.moduleProgress[key] = createEmptyModProgress();
    }
    return st.moduleProgress[key];
  }

  function getActiveChapterId(mod) {
    const saved = appState.activeChapterByModule[mod.id];
    if (saved && mod.lessonChapters.some((c) => c.id === saved)) return saved;
    const first = mod.lessonChapters[0]?.id || '';
    appState.activeChapterByModule[mod.id] = first;
    return first;
  }

  function getActiveLabId(mod) {
    const saved = appState.activeLabByModule[mod.id];
    if (saved && mod.labSections.some((s) => s.id === saved)) return saved;
    const first = mod.labSections[0]?.id || '';
    appState.activeLabByModule[mod.id] = first;
    return first;
  }

  function cleanUrl(u) {
    return String(u || '').trim().replace(/\/+$/, '') || 'https://spse-test.company.local/sites/it';
  }

  function odataEncode(str) {
    return encodeURIComponent(String(str || '').replace(/'/g, "''"));
  }

  function getAllLabQuestions(mod) {
    return (mod.labSections || []).flatMap((s) => s.questions.map((q) => ({ ...q, sectionId: s.id, sectionTitle: s.shortTitle })));
  }

  function evaluateModuleGate(moduleId) {
    const mod = getModuleData(moduleId);
    if (!mod.hasContent) {
      return {
        hasContent: false,
        checksAnswered: 0, checksCorrect: 0, checksTotal: 0, checksPct: 0, checksPass: false,
        labAnswered: 0, labQuestions: 0, labEarned: 0, labMax: 100, labPct: 0, labPass: false, perSection: {}, anyChecked: false,
        examMcqCount: 0, examMcqTotal: 10, examMcqScore: 0, examMcqMax: 60, examPct: 0, examSubmitted: false, examPass: false,
        scCount: 0, scTotal: 4, examTotalAnswered: 0, examTotalItems: 14,
        passed: false,
      };
    }

    const mp = getModProgress(moduleId);

    // 1. Lesson Review Checks
    const chAns = mp.chapterQuizAnswers || {};
    let checksTotal = 0;
    let checksAnswered = 0;
    let checksCorrect = 0;
    mod.lessonChapters.forEach((ch) => {
      ch.quizzes.forEach((q) => {
        checksTotal++;
        if (chAns[q.id] !== undefined) {
          checksAnswered++;
          if (chAns[q.id] === q.correctIndex) checksCorrect++;
        }
      });
    });
    const checksPct = checksTotal > 0 ? Math.round((checksCorrect / checksTotal) * 100) : 0;
    const checksPass = checksPct >= PASS_PCT;

    // 2. Hands-On Lab (Multiple Choice)
    const labAnswers = mp.labAnswers || {};
    const labChecked = mp.labCheckedSections || {};
    let labAnswered = 0;
    let labEarned = 0;
    let labMax = 0;
    const perSection = {};

    mod.labSections.forEach((sec) => {
      let secAns = 0;
      let secEarned = 0;
      const isChecked = !!labChecked[sec.id];
      labMax += sec.maxPoints;
      sec.questions.forEach((q) => {
        const sel = labAnswers[q.id];
        if (sel !== undefined) {
          secAns++;
          labAnswered++;
          if (isChecked && sel === q.correctIndex) {
            secEarned += q.points;
            labEarned += q.points;
          }
        }
      });
      perSection[sec.id] = { answered: secAns, total: sec.questions.length, earned: secEarned, max: sec.maxPoints, checked: isChecked };
    });
    const anyChecked = Object.values(labChecked).some(Boolean);
    const labQuestions = getAllLabQuestions(mod).length;
    const labPct = labMax > 0 ? Math.round((labEarned / labMax) * 100) : 0;
    const labPass = labPct >= PASS_PCT;

    // 3. Mastery Test Section A (Auto-Graded MCQ)
    const examMcqAns = mp.examMcqAnswers || {};
    let examMcqCount = 0;
    let examMcqScore = 0;
    let examMcqMax = 0;
    mod.examMcq.forEach((q) => {
      examMcqMax += q.points;
      if (examMcqAns[q.id] !== undefined) {
        examMcqCount++;
        if (examMcqAns[q.id] === q.correctIndex) examMcqScore += q.points;
      }
    });
    const examSubmitted = !!mp.examMcqSubmitted;
    const scoredMcq = examSubmitted ? examMcqScore : 0;
    const examPct = examMcqMax > 0 ? Math.round((scoredMcq / examMcqMax) * 100) : 0;
    const examPass = examSubmitted && examPct >= PASS_PCT;

    // Optional Section B scenarios
    const sc = mp.examScenarios || {};
    let scCount = 0;
    (mod.examScenarios || []).forEach((s) => {
      if (sc[s.key]?.trim().length > 10) scCount++;
    });

    const passed = checksPass && labPass && examPass;
    return {
      hasContent: true,
      checksAnswered, checksCorrect, checksTotal, checksPct, checksPass,
      labAnswered, labQuestions, labEarned, labMax, labPct, labPass, perSection, anyChecked,
      examMcqCount, examMcqTotal: mod.examMcq.length, examMcqScore: scoredMcq, examMcqMax, examPct, examSubmitted, examPass,
      scCount, scTotal: (mod.examScenarios || []).length,
      examTotalAnswered: examMcqCount + scCount,
      examTotalItems: mod.examMcq.length + (mod.examScenarios || []).length,
      passed,
    };
  }

  async function syncUnlocks(announce = true) {
    const st = appState.serverData?.state;
    if (!st) return false;
    if (!Array.isArray(st.unlockedModules)) st.unlockedModules = [1, 2];

    let changed = false;
    const newlyUnlocked = [];

    // Ensure Modules 1 and 2 are active by default (including upgrades from v2.2 browser storage)
    [1, 2].forEach((baseId) => {
      if (!st.unlockedModules.includes(baseId)) {
        st.unlockedModules.push(baseId);
        changed = true;
      }
    });

    for (let m = 1; m < CONTENT.modules.length; m++) {
      const gate = evaluateModuleGate(m);
      if (gate.hasContent && gate.passed && !st.unlockedModules.includes(m + 1)) {
        st.unlockedModules.push(m + 1);
        newlyUnlocked.push(m + 1);
        changed = true;
      }
    }

    if (changed) {
      st.unlockedModules = [...new Set(st.unlockedModules)].sort((a, b) => a - b);
      await api('/api/save/unlocks', {
        method: 'POST',
        body: JSON.stringify({ unlockedModules: st.unlockedModules }),
      });
      if (announce && newlyUnlocked.length) {
        const nextId = newlyUnlocked[newlyUnlocked.length - 1];
        const nextMeta = CONTENT.modules.find((x) => x.id === nextId);
        toast(`🎉 Passed >= ${PASS_PCT}% on all! Module ${String(nextId).padStart(2, '0')} (${nextMeta?.shortTitle || ''}) is now UNLOCKED!`);
      }
    }
    return changed;
  }

  function renderUnlockBanner(moduleId) {
    const gate = evaluateModuleGate(moduleId);
    if (!gate.passed || moduleId >= CONTENT.modules.length) return '';
    const nextMeta = CONTENT.modules.find((m) => m.id === moduleId + 1);
    if (!nextMeta) return '';
    return `
      <div class="callout callout-green" style="display:flex; justify-content:space-between; align-items:center; gap:14px; flex-wrap:wrap; margin-top:0; margin-bottom:18px">
        <div>
          <strong>🎉 Module ${String(moduleId).padStart(2, '0')} Passed! (Checks ${gate.checksPct}% · Lab ${gate.labPct}% · Test ${gate.examPct}%)</strong>
          <p>You met the >= ${PASS_PCT}% requirement on all sections — <strong>Module ${String(nextMeta.id).padStart(2, '0')}: ${esc(nextMeta.title)}</strong> is now unlocked!</p>
        </div>
        <button class="btn btn-primary" data-jump-module="${nextMeta.id}">Start Module ${String(nextMeta.id).padStart(2, '0')} →</button>
      </div>
    `;
  }

  function buildSubmissionMarkdown() {
    const mod = getModuleData(appState.activeModule);
    const mp = getModProgress(appState.activeModule);
    const gate = evaluateModuleGate(appState.activeModule);
    const lines = [
      `# SPFx Mastery Academy — Module ${mod.id} (${mod.title}) Report`,
      '',
      `**Exported:** ${new Date().toISOString()}`,
      `**Lesson Review Checks:** ${gate.checksCorrect} / ${gate.checksTotal} (${gate.checksPct}%)`,
      `**Hands-On Lab (Multiple Choice):** ${gate.labEarned} / ${gate.labMax} (${gate.labPct}%)`,
      `**Mastery Exam Section A (Auto-Graded):** ${gate.examSubmitted ? `${gate.examMcqScore} / ${gate.examMcqMax} (${gate.examPct}%)` : 'Not submitted yet'}`,
      `**Module Gate (>= ${PASS_PCT}% on all):** ${gate.passed ? 'PASSED' : 'IN PROGRESS'}`,
      '',
      '---',
      '',
      '## Mastery Exam Section B — Short Scenarios (40 Points)',
      '',
    ];
    (mod.examScenarios || []).forEach((s) => {
      lines.push(`### ${s.num} · ${s.title}`);
      lines.push((mp.examScenarios?.[s.key] || '').trim() || '> (Not answered yet)');
      lines.push('');
    });
    return lines.join('\n');
  }

  function downloadSubmissionReport() {
    const md = buildSubmissionMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `module-${String(appState.activeModule).padStart(2, '0')}-spse-submission.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast(`Downloaded module-${String(appState.activeModule).padStart(2, '0')}-spse-submission.md!`);
  }

  // ===== Sidebar & Progress Sync =====
  function renderSidebar() {
    const nav = document.getElementById('module-nav');
    const unlocked = appState.serverData?.state?.unlockedModules || [1];

    const phases = [];
    CONTENT.modules.forEach((m) => {
      let group = phases.find((p) => p.name === m.phase);
      if (!group) {
        group = { name: m.phase, items: [] };
        phases.push(group);
      }
      group.items.push(m);
    });

    nav.innerHTML =
      phases
        .map(
          (p) => `
      <div class="nav-phase-label">${esc(p.name)}</div>
      ${p.items
        .map((m) => {
          const isUnlocked = unlocked.includes(m.id);
          const isActive = appState.activeModule === m.id;
          const gate = evaluateModuleGate(m.id);
          const isInDev = !gate.hasContent;
          const statusIcon = gate.passed ? '✓' : isUnlocked ? (isInDev ? '🚧' : '●') : '🔒';
          return `
          <button class="module-item ${isActive ? 'active' : ''} ${!isUnlocked ? 'locked' : ''}" data-module-id="${m.id}" title="${isInDev ? 'Still in development — coming in upcoming updates' : esc(m.title)}">
            <span class="module-num">${String(m.id).padStart(2, '0')}</span>
            <span class="module-item-title">${esc(m.shortTitle)}</span>
            ${isInDev ? '<span class="module-dev-tag">In Dev</span>' : ''}
            <span class="module-status-icon" style="${gate.passed ? 'color:var(--green);font-weight:800' : ''}">${statusIcon}</span>
          </button>`;
        })
        .join('')}
    `
        )
        .join('') +
      `<div class="nav-dev-note">🚧 <strong>Modules 01–02</strong> are active now. <strong>Modules 03–10</strong> are still in development and added in upcoming updates.</div>`;

    nav.querySelectorAll('.module-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.moduleId);
        if (unlocked.includes(id)) {
          switchModule(id);
          document.getElementById('sidebar').classList.remove('open');
        } else {
          openLockedModuleModal(id);
        }
      });
    });

    updateProgressWidgets();
  }

  function switchModule(moduleId) {
    appState.activeModule = Number(moduleId);
    if (appState.activeTab === 'roadmap') {
      appState.activeTab = 'lesson';
    }
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateProgressWidgets() {
    const unlocked = appState.serverData?.state?.unlockedModules || [1];
    const mod = getModuleData(appState.activeModule);
    const gate = evaluateModuleGate(appState.activeModule);

    document.getElementById('topbar-phase').textContent = mod.phase;
    document.getElementById('topbar-title').textContent = `Module ${mod.id}: ${mod.title}`;

    const progTitle = document.querySelector('.progress-card-head span');
    if (progTitle) progTitle.textContent = `Module ${mod.id} Gate (>= ${PASS_PCT}%)`;
    document.getElementById('sidebar-unlocked-label').textContent = `${unlocked.length} / 10 Unlocked`;
    document.getElementById('sidebar-mastery-bar').style.width = `${Math.max(10, unlocked.length * 10)}%`;

    if (gate.hasContent) {
      document.getElementById('mini-checks-pct').textContent = `${gate.checksCorrect}/${gate.checksTotal}`;
      document.getElementById('mini-lab-score').textContent = `${gate.labEarned}/${gate.labMax}`;
      document.getElementById('mini-exam-pct').textContent = `${gate.examMcqScore}/${gate.examMcqMax}`;
      document.getElementById('tab-lesson-badge').textContent = `${gate.checksCorrect}/${gate.checksTotal}`;
      document.getElementById('tab-lab-badge').textContent = `${gate.labEarned}/${gate.labMax}`;
      document.getElementById('tab-exam-badge').textContent = `${gate.examMcqScore}/${gate.examMcqMax}`;
    } else {
      document.getElementById('mini-checks-pct').textContent = 'Soon';
      document.getElementById('mini-lab-score').textContent = 'Soon';
      document.getElementById('mini-exam-pct').textContent = 'Soon';
      document.getElementById('tab-lesson-badge').textContent = 'Soon';
      document.getElementById('tab-lab-badge').textContent = 'Soon';
      document.getElementById('tab-exam-badge').textContent = 'Soon';
    }

    const fkMeta = mod.meta?.fieldKit || { icon: '🧰', tabLabel: 'Field Kit' };
    const fkIconEl = document.getElementById('tab-fieldkit-icon');
    const fkLabelEl = document.getElementById('tab-fieldkit-label');
    if (fkIconEl) fkIconEl.textContent = fkMeta.icon;
    if (fkLabelEl) fkLabelEl.textContent = fkMeta.tabLabel;

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const active = btn.dataset.tab === appState.activeTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderComingSoonModule(mod) {
    const m = mod.meta;
    return `
      <div class="hero-banner">
        <div>
          <span class="pill pill-amber">🚧 Still In Development · Unlocked · ${esc(m.phase)}</span>
          <h2>Module ${String(m.id).padStart(2, '0')}: ${esc(m.title)}</h2>
          <p>${esc(m.summary)}</p>
        </div>
        <button class="btn btn-primary" id="copy-build-module-btn">📋 Copy Request to Generate Module ${m.id}</button>
      </div>
      <div class="card">
        <h3 class="card-title">Module ${String(m.id).padStart(2, '0')} Is Unlocked &amp; Currently In Development</h3>
        <p class="card-subtitle">You met the >= ${PASS_PCT}% requirement on Module ${m.id - 1}! Modules 03–10 are actively in development — Module ${m.id}'s full interactive chapters, dedicated Field Kit, 20-question Multiple-Choice Lab, and Mastery Test will be released in an upcoming update.</p>
        <h4 style="margin:16px 0 8px">Planned Topics for Module ${String(m.id).padStart(2, '0')}</h4>
        <ul style="color:var(--text-secondary); padding-left:20px">
          ${m.topics.map((t) => `<li style="margin-bottom:6px">${esc(t)}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // ===== View 1: Interactive Lesson =====
  function renderLesson() {
    const mod = getModuleData(appState.activeModule);
    if (!mod.hasContent) return renderComingSoonModule(mod);

    const mp = getModProgress(mod.id);
    const completed = mp.completedChapters || [];
    const quizAnswers = mp.chapterQuizAnswers || {};
    const activeChId = getActiveChapterId(mod);
    const chIdx = mod.lessonChapters.findIndex((c) => c.id === activeChId);
    const ch = mod.lessonChapters[chIdx >= 0 ? chIdx : 0];
    const isDone = completed.includes(ch.id);

    let interactiveHtml = '';
    if (ch.interactive === 'hierarchy') {
      const selected = CONTENT.hierarchyNodes.find((n) => n.id === appState.activeHierarchy) || CONTENT.hierarchyNodes[3];
      interactiveHtml = `
        <div class="hierarchy-grid">
          <div class="hierarchy-stack">
            ${CONTENT.hierarchyNodes
              .map(
                (n) => `
              <button class="hierarchy-node ${n.id === selected.id ? 'active' : ''}" data-hnode="${n.id}" style="margin-left:${n.depth * 12}px">
                <span><strong>${esc(n.name)}</strong></span>
                <span class="pill pill-teal">${esc(n.badge)}</span>
              </button>`
              )
              .join('')}
          </div>
          <div class="hierarchy-inspector">
            <span class="pill pill-blue">${esc(selected.badge)}</span>
            <h4 style="margin:8px 0 6px; font-size:16px">${esc(selected.name)}</h4>
            <div class="inspector-meta">
              <div class="inspector-row"><span>SharePoint Admin Tool You Know</span>${esc(selected.adminTool)}</div>
              <div class="inspector-row"><span>Example URL / Scope</span><code>${esc(selected.example)}</code></div>
              <div class="inspector-row"><span>SPFx Developer API</span><code>${esc(selected.api)}</code></div>
              <div class="inspector-row"><span>Purpose in SPFx</span>${esc(selected.spfx)}</div>
              <div class="inspector-row"><span>Safe Read-Only Farm Check</span><code>${esc(selected.farmCheck)}</code></div>
            </div>
          </div>
        </div>`;
    } else if (ch.interactive === 'files') {
      const file = CONTENT.spfxFiles[appState.activeFile] || CONTENT.spfxFiles[0];
      interactiveHtml = `
        <div class="file-explorer">
          <div class="file-tree">
            <div class="toc-title" style="margin-bottom:6px">my-spse-webpart/</div>
            ${CONTENT.spfxFiles
              .map(
                (f, idx) => `
              <button class="file-btn ${idx === appState.activeFile ? 'active' : ''}" data-file-idx="${idx}" title="${esc(f.path)}">
                <span>${f.critical ? '★' : '📄'}</span>
                <span class="file-btn-name">${esc(f.path)}</span>
              </button>`
              )
              .join('')}
          </div>
          <div class="file-detail">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap">
              <strong style="font-size:15px; word-break:break-word">${esc(file.path)}</strong>
              <span class="pill ${file.critical ? 'pill-amber' : 'pill-teal'}">${esc(file.role)}</span>
            </div>
            <p style="margin:10px 0 6px; font-size:13.4px"><strong>Purpose:</strong> ${esc(file.purpose)}</p>
            <p style="margin:0 0 10px; font-size:13px; color:var(--primary)"><strong>Admin Audit Check:</strong> ${esc(file.adminCheck)}</p>
            <pre class="code-block"><code>${esc(file.snippet)}</code></pre>
          </div>
        </div>`;
    }

    const activeFarmUrl = cleanUrl(appState.serverData?.state?.farmKit?.webUrl);
    const resolveFarmCmd = (rawCmd) =>
      String(rawCmd || '').replace(/https:\/\/spse-test\.company\.local\/sites\/it/g, activeFarmUrl);

    const fkMeta = mod.meta?.fieldKit || { icon: '🧰', tabLabel: 'Field Kit' };
    const farmChecksHtml = ch.farmChecks?.length
      ? `
      <div class="farm-check-box">
        <div class="farm-check-head">
          <div>
            <strong style="font-size:14.5px; color:var(--text)">${esc(fkMeta.icon)} ${mod.id === 1 ? 'Check On Any SPSE Farm (100% Read-Only REST API)' : 'Try Locally on Your PC (VS Code + Node.js — 100% Safe)'}</strong>
            ${mod.id === 1 ? `<div style="font-size:12px; color:var(--text-muted); margin-top:2px">Auto-filled with your local Farm Field Kit URL: <code>${esc(activeFarmUrl)}</code></div>` : `<div style="font-size:12px; color:var(--text-muted); margin-top:2px">Need setup instructions or starter <code>.js</code>/<code>.ts</code> files? Open this module's dedicated <strong>${esc(fkMeta.tabLabel)}</strong>!</div>`}
          </div>
          <button class="btn btn-secondary btn-sm" id="open-farmkit-from-lesson">${mod.id === 1 ? 'Change URL in Farm Field Kit →' : `Open ${esc(fkMeta.tabLabel)} →`}</button>
        </div>
        ${ch.farmChecks
          .map((fc, idx) => {
            const resolvedCmd = resolveFarmCmd(fc.cmd);
            return `
          <div class="farm-check-item">
            <div class="farm-check-top">
              <strong style="font-size:12.8px">${fmtInline(fc.label)}</strong>
              <button class="btn btn-ghost btn-sm" data-copy-cmd="${esc(resolvedCmd)}" data-copy-label="command #${idx + 1}">📋 Copy</button>
            </div>
            <code class="farm-cmd">${esc(resolvedCmd)}</code>
            <p style="margin:6px 0 0; font-size:12.5px; color:var(--text-secondary)"><strong>Why it helps:</strong> ${fmtInline(fc.why)}</p>
          </div>`;
          })
          .join('')}
      </div>`
      : '';

    const chAnsweredCount = ch.quizzes.filter((q) => quizAnswers[q.id] !== undefined).length;
    const chCorrectCount = ch.quizzes.filter((q) => quizAnswers[q.id] === q.correctIndex).length;

    const quizzesHtml = `
      <div class="section-quiz-wrap">
        <div class="card-header" style="margin-bottom:6px">
          <div>
            <span class="pill pill-blue">Chapter ${esc(ch.num)} Review Questions</span>
            <h3 style="margin:6px 0 2px">Check What You Just Learned</h3>
            <p class="card-subtitle">Answer all ${ch.quizzes.length} quick questions (scoring >= ${PASS_PCT}% across chapters counts toward auto-unlocking Module ${mod.id + 1}).</p>
          </div>
          <span class="pill ${chCorrectCount === ch.quizzes.length ? 'pill-green' : 'pill-muted'}">${chCorrectCount} / ${ch.quizzes.length} Correct</span>
        </div>
        ${ch.quizzes
          .map((q) => {
            const chosen = quizAnswers[q.id];
            const hasAns = chosen !== undefined;
            return `
            <div class="quiz-box">
              <p style="margin:0 0 8px; font-weight:600; color:var(--text)">${fmtInline(q.question)}</p>
              <div class="quiz-options">
                ${q.options
                  .map((opt, idx) => {
                    let cls = '';
                    if (hasAns) {
                      if (idx === q.correctIndex) cls = 'correct';
                      else if (idx === chosen) cls = 'wrong';
                    }
                    return `
                    <button class="quiz-option ${cls}" data-ch-quiz="${q.id}" data-opt-idx="${idx}">
                      <span class="opt-letter">${LETTERS[idx]}</span>
                      <span>${fmtInline(opt)}</span>
                    </button>`;
                  })
                  .join('')}
              </div>
              ${
                hasAns
                  ? `<div class="quiz-feedback ${chosen === q.correctIndex ? 'callout-green' : 'callout-amber'}">
                      <strong>${chosen === q.correctIndex ? '✓ Correct!' : 'Review this concept:'}</strong> ${fmtInline(q.explanation)}
                    </div>`
                  : ''
              }
            </div>`;
          })
          .join('')}
      </div>
    `;

    const prevCh = chIdx > 0 ? mod.lessonChapters[chIdx - 1] : null;
    const nextCh = chIdx < mod.lessonChapters.length - 1 ? mod.lessonChapters[chIdx + 1] : null;

    return `
      ${renderUnlockBanner(mod.id)}
      <div class="hero-banner">
        <div>
          <span class="pill pill-teal">${esc(mod.heroBadge)}</span>
          <h2>${esc(mod.heroTitle)}</h2>
          <p>${esc(mod.heroSubtitle)}</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap">
          <button class="btn btn-secondary" id="hero-open-farmkit">${esc(fkMeta.icon)} ${esc(fkMeta.tabLabel)}</button>
          <button class="btn btn-primary" id="jump-to-lab-btn">Hands-On Lab (MCQ) →</button>
        </div>
      </div>

      <div class="lesson-layout">
        <aside class="lesson-toc">
          <div class="toc-title">Chapters (${completed.length}/${mod.lessonChapters.length})</div>
          ${mod.lessonChapters
            .map((c) => {
              const done = completed.includes(c.id);
              const qCorrect = c.quizzes.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
              return `
              <button class="toc-btn ${c.id === ch.id ? 'active' : ''} ${done ? 'done' : ''}" data-chapter="${c.id}">
                <span class="toc-check">${done ? '✓' : ''}</span>
                <span style="min-width:0; flex:1">${esc(c.num)}. ${esc(c.title)}</span>
                <span class="toc-qcount">${qCorrect}/${c.quizzes.length}</span>
              </button>`;
            })
            .join('')}
        </aside>

        <article class="card lesson-body">
          <div class="card-header">
            <div>
              <span class="pill pill-muted">Chapter ${esc(ch.num)} of ${mod.lessonChapters.length} · ${chAnsweredCount}/${ch.quizzes.length} Checks Answered</span>
              <h2 class="card-title" style="font-size:20px; margin-top:6px">${esc(ch.title)}</h2>
              <p class="card-subtitle">${esc(ch.subtitle)}</p>
            </div>
            <button class="btn ${isDone ? 'btn-secondary' : 'btn-primary'} btn-sm" id="toggle-chapter-done">
              ${isDone ? '✓ Completed' : 'Mark Complete'}
            </button>
          </div>

          <div class="concept-grid">
            <div class="concept-box purpose">
              <div class="concept-box-title">🎯 Why This Matters (Purpose)</div>
              <p>${fmtInline(ch.purpose)}</p>
            </div>
            <div class="concept-box analogy">
              <div class="concept-box-title">🧭 SharePoint Admin Analogy</div>
              <p>${fmtInline(ch.analogy)}</p>
            </div>
          </div>

          ${ch.bodyHtml}
          ${interactiveHtml}
          ${ch.exampleHtml || ''}
          ${farmChecksHtml}
          ${quizzesHtml}

          <div class="lesson-nav-footer">
            <div>
              ${prevCh ? `<button class="btn btn-secondary btn-sm" data-goto-chapter="${prevCh.id}">← ${esc(prevCh.title)}</button>` : ''}
            </div>
            <div>
              ${
                nextCh
                  ? `<button class="btn btn-primary btn-sm" id="complete-and-next" data-goto-chapter="${nextCh.id}">Complete &amp; Next: ${esc(nextCh.title)} →</button>`
                  : `<button class="btn btn-primary btn-sm" id="finish-lesson-go-lab">Finish Lesson &amp; Start Multiple-Choice Lab →</button>`
              }
            </div>
          </div>
        </article>
      </div>
    `;
  }

  function wireJumpModuleButtons(root) {
    root.querySelectorAll('[data-jump-module]').forEach((btn) => {
      btn.addEventListener('click', () => switchModule(Number(btn.dataset.jumpModule)));
    });
    root.querySelector('#copy-build-module-btn')?.addEventListener('click', () => {
      copyText(`Please build the full interactive Module ${appState.activeModule} content on dev!`, `Module ${appState.activeModule} request`);
    });
  }

  function wireLessonEvents(root) {
    wireJumpModuleButtons(root);
    const mod = getModuleData(appState.activeModule);
    if (!mod.hasContent) return;
    const mp = getModProgress(mod.id);
    const activeChId = getActiveChapterId(mod);

    root.querySelector('#jump-to-lab-btn')?.addEventListener('click', () => switchTab('lab'));
    root.querySelector('#hero-open-farmkit')?.addEventListener('click', () => switchTab('farmkit'));
    root.querySelector('#open-farmkit-from-lesson')?.addEventListener('click', () => switchTab('farmkit'));

    root.querySelectorAll('[data-copy-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.copyCmd, btn.dataset.copyLabel));
    });

    root.querySelectorAll('[data-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.activeChapterByModule[mod.id] = btn.dataset.chapter;
        renderMain();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    root.querySelectorAll('[data-hnode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.activeHierarchy = btn.dataset.hnode;
        renderMain();
      });
    });

    root.querySelectorAll('[data-file-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.activeFile = Number(btn.dataset.fileIdx);
        renderMain();
      });
    });

    root.querySelectorAll('[data-ch-quiz]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        mp.chapterQuizAnswers[btn.dataset.chQuiz] = Number(btn.dataset.optIdx);
        await saveLessonProgress(mod.id);
        await syncUnlocks(true);
        renderAll();
      });
    });

    root.querySelector('#toggle-chapter-done')?.addEventListener('click', async () => {
      const list = mp.completedChapters;
      const i = list.indexOf(activeChId);
      if (i >= 0) list.splice(i, 1);
      else list.push(activeChId);
      await saveLessonProgress(mod.id);
      renderMain();
      updateProgressWidgets();
    });

    root.querySelectorAll('[data-goto-chapter]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (btn.id === 'complete-and-next' && !mp.completedChapters.includes(activeChId)) {
          mp.completedChapters.push(activeChId);
          await saveLessonProgress(mod.id);
        }
        appState.activeChapterByModule[mod.id] = btn.dataset.gotoChapter;
        renderMain();
        updateProgressWidgets();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    root.querySelector('#finish-lesson-go-lab')?.addEventListener('click', async () => {
      if (!mp.completedChapters.includes(activeChId)) {
        mp.completedChapters.push(activeChId);
        await saveLessonProgress(mod.id);
      }
      switchTab('lab');
    });
  }

  async function saveLessonProgress(moduleId) {
    const mp = getModProgress(moduleId);
    setSyncState('saving', 'Saving...');
    await api('/api/save/lesson', {
      method: 'POST',
      body: JSON.stringify({
        moduleId,
        completedChapters: mp.completedChapters,
        chapterQuizAnswers: mp.chapterQuizAnswers,
        unlockedModules: appState.serverData.state.unlockedModules,
      }),
    });
    setSyncState('ok', 'Synced');
  }

  // ===== View 2: Hands-On Lab (100% MULTIPLE CHOICE) =====
  function renderLab() {
    const mod = getModuleData(appState.activeModule);
    if (!mod.hasContent) return renderComingSoonModule(mod);

    const mp = getModProgress(mod.id);
    const gate = evaluateModuleGate(mod.id);
    const activeLabId = getActiveLabId(mod);
    const sec = mod.labSections.find((s) => s.id === activeLabId) || mod.labSections[0];
    const secStat = gate.perSection[sec.id];
    const isChecked = secStat.checked;

    return `
      ${renderUnlockBanner(mod.id)}
      <div class="hero-banner">
        <div>
          <span class="pill ${gate.labPass ? 'pill-green' : 'pill-teal'}">
            ${gate.labPass ? `🎉 LAB PASSED (${gate.labPct}% >= ${PASS_PCT}%)` : `100% Multiple Choice · Auto-Graded · >= ${PASS_PCT}% to Pass`}
          </span>
          <h2>Module ${mod.id} Hands-On Lab — ${esc(mod.shortTitle)}</h2>
          <p>Select your choices across all ${gate.labQuestions} practical scenarios and click <strong>Grade All Lab Questions</strong>. Scoring <strong>>= ${PASS_PCT}%</strong> satisfies the Lab gate automatically!</p>
        </div>
        <div style="text-align:right; min-width:130px">
          <div style="font-size:26px; font-weight:800; color:${gate.labPass ? 'var(--green)' : 'var(--primary)'}">${gate.labEarned} / ${gate.labMax}</div>
          <div style="font-size:12px; color:var(--text-muted)">${gate.labAnswered} / ${gate.labQuestions} Answered (${gate.labPct}%)</div>
        </div>
      </div>

      <div class="subtab-bar">
        ${mod.labSections
          .map((s) => {
            const stat = gate.perSection[s.id];
            const badgeText = stat.checked ? `${stat.earned}/${stat.max} pts` : `${stat.answered}/${stat.total} picked`;
            const badgeClass = stat.checked ? (stat.earned >= stat.max * (PASS_PCT / 100) ? 'pill-green' : 'pill-amber') : 'pill-muted';
            return `
            <button class="subtab-card ${activeLabId === s.id ? 'active' : ''}" data-lab-sec="${s.id}">
              <div class="subtab-top">
                <span class="subtab-title">${esc(s.shortTitle)}</span>
                <span class="pill ${badgeClass}">${esc(badgeText)}</span>
              </div>
              <div class="subtab-desc">${esc(s.desc)}</div>
            </button>`;
          })
          .join('')}
      </div>

      <div class="card" style="padding:18px 22px">
        <div class="card-header" style="margin-bottom:4px">
          <div>
            <h3 class="card-title">${esc(sec.title)}</h3>
            <p class="card-subtitle">${esc(sec.desc)} — Click your choice for each scenario, then click <strong>Check ${esc(sec.shortTitle)}</strong> or <strong>Grade All</strong> below.</p>
          </div>
          <span class="pill ${isChecked ? 'pill-teal' : 'pill-muted'}">${isChecked ? `Scored: ${secStat.earned} / ${secStat.max} pts` : `${secStat.answered} / ${secStat.total} Answered`}</span>
        </div>
      </div>

      ${sec.questions
        .map((q) => {
          const sel = mp.labAnswers[q.id];
          const isRight = isChecked && sel === q.correctIndex;
          const isWrong = isChecked && sel !== undefined && sel !== q.correctIndex;
          return `
          <div class="mcq-card ${isRight ? 'card-pass' : isWrong ? 'card-fail' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px">
              <strong style="font-size:15px">${fmtInline(q.title)}</strong>
              <span class="pill ${isRight ? 'pill-green' : isWrong ? 'pill-red' : 'pill-muted'}">
                ${isChecked ? (isRight ? `✓ ${q.points}/${q.points} pts` : `✕ 0/${q.points} pts`) : `${q.points} pts`}
              </span>
            </div>
            ${q.scenario ? `<div class="scenario-quote">${fmtInline(q.scenario)}</div>` : ''}
            ${q.code ? `<pre class="code-block"><code>${esc(q.code)}</code></pre>` : ''}
            <p style="margin:8px 0 8px; font-weight:600; color:var(--text)">${fmtInline(q.question)}</p>
            <div class="quiz-options">
              ${q.options
                .map((opt, idx) => {
                  let cls = '';
                  if (isChecked) {
                    if (idx === q.correctIndex) cls = 'correct';
                    else if (idx === sel) cls = 'wrong';
                  } else if (idx === sel) {
                    cls = 'selected';
                  }
                  return `
                  <button type="button" class="quiz-option ${cls}" data-lab-q="${q.id}" data-opt-idx="${idx}">
                    <span class="opt-letter">${LETTERS[idx]}</span>
                    <span>${fmtInline(opt)}</span>
                  </button>`;
                })
                .join('')}
            </div>
            ${
              isChecked
                ? `<div class="quiz-feedback ${isRight ? 'callout-green' : 'callout-amber'}">
                    <strong>${isRight ? '✓ Correct!' : `Correct Answer: ${LETTERS[q.correctIndex]} — Why:`}</strong> ${fmtInline(q.explanation)}
                  </div>`
                : ''
            }
          </div>`;
        })
        .join('')}

      <div class="lab-action-bar">
        <div style="display:flex; gap:8px; flex-wrap:wrap">
          <button class="btn btn-ghost btn-sm" id="retry-missed-lab-btn">Retry Missed Questions</button>
          <button class="btn btn-ghost btn-sm" id="reset-all-lab-btn">Reset Entire Lab</button>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap">
          <button class="btn btn-secondary" id="check-this-lab-btn">✓ Check ${esc(sec.shortTitle)}</button>
          <button class="btn btn-primary" id="grade-all-labs-btn">Grade All ${gate.labQuestions} Lab Questions</button>
        </div>
      </div>
    `;
  }

  function wireLabEvents(root) {
    wireJumpModuleButtons(root);
    const mod = getModuleData(appState.activeModule);
    if (!mod.hasContent) return;
    const mp = getModProgress(mod.id);
    const activeLabId = getActiveLabId(mod);

    root.querySelectorAll('[data-lab-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.activeLabByModule[mod.id] = btn.dataset.labSec;
        renderMain();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    root.querySelectorAll('[data-lab-q]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        mp.labAnswers[btn.dataset.labQ] = Number(btn.dataset.optIdx);
        await saveLabState(mod.id);
        await syncUnlocks(true);
        renderAll();
      });
    });

    root.querySelector('#check-this-lab-btn')?.addEventListener('click', async () => {
      mp.labCheckedSections[activeLabId] = true;
      await saveLabState(mod.id);
      await syncUnlocks(true);
      renderAll();
      const s = evaluateModuleGate(mod.id).perSection[activeLabId];
      toast(`Checked! Score on this section: ${s.earned} / ${s.max} pts`);
    });

    root.querySelector('#grade-all-labs-btn')?.addEventListener('click', async () => {
      mod.labSections.forEach((s) => {
        mp.labCheckedSections[s.id] = true;
      });
      await saveLabState(mod.id);
      const unlocked = await syncUnlocks(true);
      renderAll();
      const gate = evaluateModuleGate(mod.id);
      if (!unlocked) {
        toast(`Lab Graded: ${gate.labEarned} / ${gate.labMax} (${gate.labPct}%) ${gate.labPass ? '— LAB PASSED!' : '— Retry missed to hit >= 60%!'}`);
      }
    });

    root.querySelector('#retry-missed-lab-btn')?.addEventListener('click', async () => {
      let cleared = 0;
      getAllLabQuestions(mod).forEach((q) => {
        if (mp.labAnswers[q.id] !== q.correctIndex) {
          delete mp.labAnswers[q.id];
          cleared++;
        }
      });
      mp.labCheckedSections = {};
      await saveLabState(mod.id);
      renderAll();
      toast(cleared > 0 ? `Cleared ${cleared} missed/unanswered question(s) for retry!` : 'All questions are already correct!');
    });

    root.querySelector('#reset-all-lab-btn')?.addEventListener('click', async () => {
      if (!confirm(`Reset all Module ${mod.id} Hands-On Lab multiple-choice answers?`)) return;
      const res = await api('/api/reset/lab', {
        method: 'POST',
        body: JSON.stringify({ moduleId: mod.id }),
      });
      appState.serverData.state = res.state;
      renderAll();
      toast('Hands-On Lab reset.');
    });
  }

  async function saveLabState(moduleId) {
    const mod = getModuleData(moduleId);
    const mp = getModProgress(moduleId);
    const gate = evaluateModuleGate(moduleId);
    mp.labScore = gate.anyChecked ? gate.labEarned : null;
    const details = getAllLabQuestions(mod).map((q) => {
      const sel = mp.labAnswers[q.id];
      const correct = sel === q.correctIndex;
      return {
        id: q.id,
        section: q.sectionTitle,
        selectedLabel: sel !== undefined ? `${LETTERS[sel]}: ${q.options[sel].slice(0, 65)}` : 'Unanswered',
        correct,
        points: q.points,
        pointsEarned: correct ? q.points : 0,
      };
    });
    setSyncState('saving', 'Saving...');
    await api('/api/save/lab', {
      method: 'POST',
      body: JSON.stringify({
        moduleId,
        labAnswers: mp.labAnswers,
        labCheckedSections: mp.labCheckedSections,
        labScore: mp.labScore,
        unlockedModules: appState.serverData.state.unlockedModules,
        details,
      }),
    });
    setSyncState('ok', 'Synced');
  }

  // ===== View 3: 🔍 FARM FIELD KIT (Pure Read-Only REST API Full URLs) =====
  function buildFarmKitData(fk) {
    const web = cleanUrl(fk.webUrl);
    const listName = String(fk.listTitle || 'Announcements').trim() || 'Announcements';
    const encList = odataEncode(listName);
    const filterField = String(fk.filterField || 'Status').trim() || 'Status';
    const filterVal = String(fk.filterValue || 'Active').trim() || 'Active';
    const encFilterVal = odataEncode(filterVal);

    return {
      browserChecks: [
        {
          title: '1. Inspect Current Site (Web), Exact URL & Classic/Modern Template',
          purpose: 'Check Web title, exact URL, and site template (STS#3 = Modern Team, SITEPAGEPUBLISHING#0 = Modern Comm, STS#0 = Classic Team).',
          cmd: `${web}/_api/web?$select=Id,Title,Url,ServerRelativeUrl,WebTemplate,Configuration,Language`
        },
        {
          title: '2. Inspect Parent Site Collection (SPSite)',
          purpose: 'Confirm the Site Collection boundary and GUID (clearly separates site vs. web).',
          cmd: `${web}/_api/site?$select=Id,Url,ServerRelativeUrl`
        },
        {
          title: '3. Check Your Authenticated Identity & Site Admin Flag',
          purpose: 'Replaces deprecated _spPageContextInfo — shows exact LoginName, Email, and IsSiteAdmin via pure REST.',
          cmd: `${web}/_api/web/currentuser?$select=Id,Title,LoginName,Email,IsSiteAdmin`
        },
        {
          title: '4. List All Visible Lists, Templates & Spot 5,000-Item Thresholds',
          purpose: 'View every non-hidden List/Library, its BaseTemplate, and exact ItemCount in one read-only GET call.',
          cmd: `${web}/_api/web/lists?$select=Title,ItemCount,BaseTemplate&$filter=Hidden eq false`
        },
        {
          title: `5. Preview Newest 10 Items in "${listName}"`,
          purpose: 'Best-practice read-only REST query using $select, $orderby, and $top=10.',
          cmd: `${web}/_api/web/lists/getbytitle('${encList}')/items?$select=Id,Title,Created&$orderby=Created desc&$top=10`
        },
        {
          title: `6. Filter "${listName}" Where ${filterField} = "${filterVal}"`,
          purpose: 'Use the column\'s Internal Name (must be indexed on lists > 5,000 items); auto-escapes spaces & apostrophes.',
          cmd: `${web}/_api/web/lists/getbytitle('${encList}')/items?$select=Id,Title,${encodeURIComponent(filterField)}&$filter=${encodeURIComponent(filterField)} eq '${encFilterVal}'&$top=20`
        },
        {
          title: '7. Open SPFx Hosted Workbench (Zero-Change Preview Canvas)',
          purpose: 'Confirm SharePoint\'s built-in SPFx test canvas loads on this site (zero server uploads or changes!).',
          cmd: `${web}/_layouts/15/workbench.aspx`
        }
      ],
      powershellChecks: [
        {
          title: 'Check SPSE Farm Build Version (Server Shell — Read-Only)',
          purpose: 'Verify exact SPSE Feature Update level (23H1–26H1) via SharePoint Management Shell.',
          cmd: '(Get-SPFarm).BuildVersion'
        },
        {
          title: 'List All Web Applications & URLs (Server Shell — Read-Only)',
          purpose: 'Map IIS Web Applications in the farm without modifying anything.',
          cmd: 'Get-SPWebApplication | Select DisplayName, Url'
        },
        {
          title: 'Audit All Site Collection App Catalogs (Server Shell — Read-Only)',
          purpose: 'See which Site Collections already have isolated App Catalogs enabled.',
          cmd: 'Get-SPSiteCollectionAppCatalog'
        },
        {
          title: 'List Installed Apps / SPFx Solutions on Target Site (Server Shell — Read-Only)',
          purpose: 'Check which apps are installed on this specific Web without touching them.',
          cmd: `Get-SPAppInstance -Web "${web}" | Select Title, Status, Id`
        }
      ]
    };
  }

  function renderFarmKitCards(fk) {
    const data = buildFarmKitData(fk);
    const renderCards = (items, prefix) =>
      items
        .map(
          (item, i) => `
        <div class="kit-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px">
            <strong style="font-size:13.6px">${esc(item.title)}</strong>
            <button class="btn btn-secondary btn-sm" data-kit-copy="${esc(item.cmd)}" data-kit-label="${esc(prefix + ' #' + (i + 1))}">📋 Copy</button>
          </div>
          <p style="margin:0; font-size:12.6px; color:var(--text-secondary)">${esc(item.purpose)}</p>
          <code class="farm-cmd">${esc(item.cmd)}</code>
        </div>`
        )
        .join('');

    return `
      <h3 style="margin:18px 0 8px">1. Validated Read-Only SharePoint REST API v1 Checks (Full URLs — Paste Directly in Browser)</h3>
      <p style="margin:0 0 12px; font-size:13px; color:var(--text-secondary)">100% HTTP <code>GET</code> — works across both Classic and Modern SPSE sites without relying on deprecated <code>_spPageContextInfo</code>. Pasting a URL in your browser returns XML; SPFx receives clean JSON using the exact same URL.</p>
      <div class="kit-grid">${renderCards(data.browserChecks, 'REST URL')}</div>

      <details class="card" style="margin-top:22px; padding:16px 20px">
        <summary style="cursor:pointer; font-weight:700; font-size:14.5px; color:var(--text)">
          Optional: Server-Side Admin Reference (SharePoint Management Shell — Read-Only <code>Get-SP*</code>)
        </summary>
        <p style="margin:8px 0 12px; font-size:13px; color:var(--text-secondary)">These optional PowerShell commands require SharePoint Server access and are strictly read-only. You do not need them for browser-based REST inspection.</p>
        <div class="kit-grid">${renderCards(data.powershellChecks, 'PowerShell command')}</div>
      </details>
    `;
  }

  function getMod2Kit(fk) {
    if (!fk.mod2 || typeof fk.mod2 !== 'object') {
      fk.mod2 = { practiceDir: 'C:\\SPFx-Practice\\module-02', terminalType: 'powershell', checks: [] };
    }
    if (!Array.isArray(fk.mod2.checks)) fk.mod2.checks = [];
    if (!fk.mod2.practiceDir) fk.mod2.practiceDir = 'C:\\SPFx-Practice\\module-02';
    if (!fk.mod2.terminalType) fk.mod2.terminalType = 'powershell';
    return fk.mod2;
  }

  function buildModule2KitData(fk) {
    const m2 = getMod2Kit(fk);
    const dir = String(m2.practiceDir || 'C:\\SPFx-Practice\\module-02').trim() || 'C:\\SPFx-Practice\\module-02';
    const isCmd = m2.terminalType === 'cmd';
    const web = cleanUrl(fk.webUrl);
    const listName = String(fk.listTitle || 'Announcements').trim() || 'Announcements';
    const encList = odataEncode(listName);

    const commands = [
      {
        title: '1. Verify Node.js Is Installed',
        purpose: 'Run in VS Code Integrated Terminal (Ctrl + ~). Any modern Node.js (v18/v20/v22/v24) works great for Module 2!',
        cmd: 'node -v'
      },
      {
        title: '2. Verify VS Code CLI Is Available',
        purpose: 'Confirms Visual Studio Code is installed and `code .` can launch your practice folder from terminal.',
        cmd: 'code --version'
      },
      {
        title: isCmd ? '3. Verify npm in Command Prompt (cmd)' : '3. Verify npm Safely in PowerShell (Bypass Script Block)',
        purpose: isCmd
          ? 'Command Prompt runs npm directly without PowerShell ExecutionPolicy blocks.'
          : 'On locked-down corporate laptops, PowerShell often blocks npm.ps1 — prefixing with `cmd /c` works with zero policy changes!',
        cmd: isCmd ? 'npm -v' : 'cmd /c npm -v'
      },
      {
        title: '4. Install VS Code & Node.js LTS via winget (Only If Missing)',
        purpose: 'Skip this if steps 1 & 2 already printed versions. Official installers: code.visualstudio.com & nodejs.org.',
        cmd: isCmd
          ? 'winget install Microsoft.VisualStudioCode && winget install OpenJS.NodeJS.LTS'
          : 'winget install Microsoft.VisualStudioCode ; winget install OpenJS.NodeJS.LTS'
      },
      {
        title: '5. Create Your Practice Folder & Open in VS Code',
        purpose: 'Creates a clean folder outside OneDrive/SharePoint sync and opens it directly inside Visual Studio Code.',
        cmd: isCmd
          ? `mkdir "${dir}" && cd /d "${dir}" && code .`
          : `New-Item -ItemType Directory -Force -Path "${dir}" | Out-Null ; Set-Location "${dir}" ; code .`
      },
      {
        title: '6. Run a 1-Line SharePoint REST URL Test in Node.js',
        purpose: `Builds a full read-only REST URL for "${listName}" right on your PC using JavaScript template literals.`,
        cmd: `node -e "const web='${web}'; const list='${listName.replace(/'/g, '')}'; console.log(\`\${web}/_api/web/lists/getbytitle('\${encodeURIComponent(list)}')/items?$select=Id,Title&$top=10\`);"`
      }
    ];

    const jsStarter = `// Save as: 01-rest-url-and-arrays.js inside ${dir}
// Run in VS Code Terminal (Ctrl + ~):  node 01-rest-url-and-arrays.js

const webUrl = '${web}';
const listTitle = '${listName.replace(/'/g, '')}';

// 1. Template literal (just like PowerShell "$webUrl/...")
const restUrl = \`\${webUrl}/_api/web/lists/getbytitle('\${encodeURIComponent(listTitle)}')/items?$select=Id,Title,Priority&$top=10\`;
console.log('Generated SPSE REST URL:\\n', restUrl);

// 2. Simulated SharePoint REST API v1 JSON payload (odata=nometadata)
const sharePointResponse = {
  value: [
    { Id: 1, Title: 'SPSE Patch Window', Priority: 'High' },
    { Id: 2, Title: 'Office Kitchen Notice', Priority: 'Low' },
    { Id: 3, Title: 'SSL Cert Renewal', Priority: 'High' }
  ]
};

// 3. Filter (Where-Object) + Map (Select-Object)
const urgentTitles = sharePointResponse.value
  .filter((item) => item.Priority === 'High')
  .map((item) => \`#\${item.Id}: \${item.Title}\`);

console.log('\\nUrgent Items Found:', urgentTitles.length);
console.log(urgentTitles);`;

    const tsStarter = `// Save as: 02-spse-types-and-async.ts inside ${dir}
// Open in VS Code — built-in TypeScript IntelliSense checks types live as you edit!
// Try changing item.Title to item.Titl to watch VS Code catch the typo immediately.

export interface IAnnouncementItem {
  Id: number;
  Title: string;
  Author?: { Title: string };
  Description?: string | null;
}

// SPSE-SAFE (TS 2.4 / 3.x compatible): Avoid ?. and ?? — use explicit && and || guards!
export function formatAuthor(item: IAnnouncementItem): string {
  const authorName = item && item.Author && item.Author.Title ? item.Author.Title : 'System';
  const summary = item.Description || '(No description provided)';
  return \`\${item.Title} — by \${authorName} [\${summary}]\`;
}

// Defensive async/await pattern for SPHttpClient / fetch
export async function checkStatusExample(statusCode: number): Promise<string> {
  const fakeResponse = { ok: statusCode >= 200 && statusCode < 300, status: statusCode };
  if (!fakeResponse.ok) {
    throw new Error(\`SharePoint returned HTTP \${fakeResponse.status} (403 = Access Denied, 404 = Not Found)\`);
  }
  return 'HTTP 200 OK — Safe to call response.json()!';
}`;

    return {
      commands,
      starterFiles: [
        {
          filename: '01-rest-url-and-arrays.js',
          runHint: 'Save in your practice folder, then run: node 01-rest-url-and-arrays.js',
          code: jsStarter
        },
        {
          filename: '02-spse-types-and-async.ts',
          runHint: 'Open in VS Code to test live TypeScript red squigglies & SPSE TS 2.4/3.x safe patterns',
          code: tsStarter
        }
      ],
      sampleRestPreview: `${web}/_api/web/lists/getbytitle('${encList}')/items?$select=Id,Title&$top=10`
    };
  }

  function renderModule2KitGenerated(fk) {
    const data = buildModule2KitData(fk);
    return `
      <h3 style="margin:18px 0 8px">1. Step-by-Step PC Setup &amp; Verification Commands (Copy into VS Code Terminal <code>Ctrl + ~</code>)</h3>
      <p style="margin:0 0 12px; font-size:13px; color:var(--text-secondary)">Runs 100% locally on your Windows computer — zero contact with your SharePoint Server farm. Switch the Terminal Shell dropdown above anytime if PowerShell blocks <code>npm</code> scripts.</p>
      <div class="kit-grid">
        ${data.commands
          .map(
            (item, i) => `
          <div class="kit-card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px">
              <strong style="font-size:13.6px">${esc(item.title)}</strong>
              <button class="btn btn-secondary btn-sm" data-kit-copy="${esc(item.cmd)}" data-kit-label="Command #${i + 1}">📋 Copy</button>
            </div>
            <p style="margin:0; font-size:12.6px; color:var(--text-secondary)">${fmtInline(item.purpose)}</p>
            <code class="farm-cmd">${esc(item.cmd)}</code>
          </div>`
          )
          .join('')}
      </div>

      <h3 style="margin:24px 0 8px">2. Starter Practice Files for VS Code (Copy-Paste &amp; Run Locally)</h3>
      <p style="margin:0 0 12px; font-size:13px; color:var(--text-secondary)">Create these two files inside your practice folder in VS Code to practice every concept from Chapters 01–07 safely on your laptop.</p>
      <div class="kit-grid">
        ${data.starterFiles
          .map(
            (f) => `
          <div class="kit-card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px">
              <div>
                <strong style="font-size:14px">📄 ${esc(f.filename)}</strong>
                <div style="font-size:12px; color:var(--text-muted); margin-top:2px">${esc(f.runHint)}</div>
              </div>
              <button class="btn btn-secondary btn-sm" data-kit-copy="${esc(f.code)}" data-kit-label="${esc(f.filename)}">📋 Copy File</button>
            </div>
            <pre class="code-block" style="margin:4px 0 0; max-height:320px; overflow:auto"><code>${esc(f.code)}</code></pre>
          </div>`
          )
          .join('')}
      </div>
    `;
  }

  function renderModule1FarmKit(fk, fkMeta) {
    const checks = Array.isArray(fk.auditChecks) ? fk.auditChecks : [];
    return `
      <div class="hero-banner">
        <div>
          <span class="pill pill-green">${esc(fkMeta.badge)}</span>
          <h2>${esc(fkMeta.title)}</h2>
          <p>Enter ANY SharePoint Server Subscription Edition site URL &amp; list name below to generate ready-to-copy <strong>full URLs</strong> (no placeholders!) — also auto-fills every Module 1 Lesson chapter's "Check On Any Farm" box locally.</p>
        </div>
      </div>

      <div class="card">
        <div class="card-header" style="margin-bottom:4px">
          <div>
            <h3 class="card-title">Target Farm Configuration (Updates Every Command Live)</h3>
            <p class="card-subtitle">Saved locally in your workspace only — nothing is ever sent to your SharePoint server.</p>
          </div>
          <span class="pill pill-teal">Module 01 Live Generator</span>
        </div>
        <div class="farm-input-grid">
          <div>
            <label class="field-label">SPSE Site (Web) URL</label>
            <input class="input-text" id="fk-webUrl" value="${esc(fk.webUrl)}" placeholder="https://spse-test.company.local/sites/it" />
          </div>
          <div>
            <label class="field-label">List Title to Inspect</label>
            <input class="input-text" id="fk-listTitle" value="${esc(fk.listTitle)}" placeholder="Announcements" />
          </div>
          <div>
            <label class="field-label">Filter Column</label>
            <input class="input-text" id="fk-filterField" value="${esc(fk.filterField)}" placeholder="Status" />
          </div>
          <div>
            <label class="field-label">Filter Value</label>
            <input class="input-text" id="fk-filterValue" value="${esc(fk.filterValue)}" placeholder="Active" />
          </div>
        </div>
      </div>

      <div id="farmkit-generated-cards">${renderFarmKitCards(fk)}</div>

      <div class="card" style="margin-top:24px">
        <div class="card-header" style="margin-bottom:6px">
          <div>
            <h3 class="card-title">2. Pre-Upload Offline <code>.sppkg</code> Vendor Audit Checklist</h3>
            <p class="card-subtitle">Run through these 6 checks on your laptop BEFORE approving any <code>.sppkg</code> for a farm App Catalog.</p>
          </div>
          <span class="pill ${checks.length === CONTENT.sppkgAuditChecklist.length ? 'pill-green' : 'pill-muted'}" id="fk-audit-pill">${checks.length} / ${CONTENT.sppkgAuditChecklist.length} Checked</span>
        </div>
        <div class="audit-checklist">
          ${CONTENT.sppkgAuditChecklist
            .map((item) => {
              const isChecked = checks.includes(item.id);
              return `
              <label class="audit-item ${isChecked ? 'checked' : ''}">
                <input type="checkbox" data-audit-id="${item.id}" ${isChecked ? 'checked' : ''} />
                <span>${fmtInline(item.text)}</span>
              </label>`;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  function renderModule2DevKit(fk, mod, fkMeta) {
    const m2 = getMod2Kit(fk);
    const checklist = mod.fieldKitChecklist || [];
    const checks = m2.checks || [];
    return `
      <div class="hero-banner">
        <div>
          <span class="pill pill-teal">${esc(fkMeta.badge)}</span>
          <h2>${esc(fkMeta.title)}</h2>
          <p>Everything you need to configure <strong>VS Code + Node.js</strong> on your Windows computer, verify your terminal setup, and run starter JavaScript &amp; TypeScript files locally before touching any SharePoint Server.</p>
        </div>
        <button class="btn btn-secondary" data-jump-module="1" data-jump-tab="farmkit">🔍 Need M1 SPSE REST Kit?</button>
      </div>

      <div class="card">
        <div class="card-header" style="margin-bottom:4px">
          <div>
            <h3 class="card-title">Local PC Sandbox Settings (Updates Every Command &amp; Starter File Live)</h3>
            <p class="card-subtitle">Saved locally in your workspace only — customize your folder path and preferred terminal shell.</p>
          </div>
          <span class="pill pill-blue">Module 02 Live Generator</span>
        </div>
        <div class="farm-input-grid">
          <div>
            <label class="field-label">Local Practice Folder (Outside OneDrive)</label>
            <input class="input-text" id="fk2-practiceDir" value="${esc(m2.practiceDir)}" placeholder="C:\\SPFx-Practice\\module-02" />
          </div>
          <div>
            <label class="field-label">VS Code Terminal Shell</label>
            <select class="input-text" id="fk2-terminalType">
              <option value="powershell" ${m2.terminalType !== 'cmd' ? 'selected' : ''}>PowerShell (Default — uses cmd /c for npm)</option>
              <option value="cmd" ${m2.terminalType === 'cmd' ? 'selected' : ''}>Command Prompt (cmd)</option>
            </select>
          </div>
          <div>
            <label class="field-label">Sample SPSE Site URL</label>
            <input class="input-text" id="fk2-webUrl" value="${esc(fk.webUrl)}" placeholder="https://spse-test.company.local/sites/it" />
          </div>
          <div>
            <label class="field-label">Sample List Title</label>
            <input class="input-text" id="fk2-listTitle" value="${esc(fk.listTitle)}" placeholder="Announcements" />
          </div>
        </div>
      </div>

      <div id="farmkit-mod2-generated">${renderModule2KitGenerated(fk)}</div>

      <div class="card" style="margin-top:24px">
        <div class="card-header" style="margin-bottom:6px">
          <div>
            <h3 class="card-title">3. Module 02 Local Dev Setup &amp; Practice Checklist</h3>
            <p class="card-subtitle">Complete these 6 quick steps on your laptop to verify VS Code, Node.js, and TypeScript IntelliSense are ready.</p>
          </div>
          <span class="pill ${checks.length === checklist.length ? 'pill-green' : 'pill-muted'}" id="fk2-audit-pill">${checks.length} / ${checklist.length} Checked</span>
        </div>
        <div class="audit-checklist">
          ${checklist
            .map((item) => {
              const isChecked = checks.includes(item.id);
              return `
              <label class="audit-item ${isChecked ? 'checked' : ''}">
                <input type="checkbox" data-mod2-check="${item.id}" ${isChecked ? 'checked' : ''} />
                <span>${fmtInline(item.text)}</span>
              </label>`;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  function renderPlannedModuleFieldKit(mod, fkMeta) {
    const items = fkMeta.plannedItems || [];
    return `
      <div class="hero-banner">
        <div>
          <span class="pill pill-blue">${esc(fkMeta.badge || `Module ${String(mod.id).padStart(2, '0')} Field Kit`)}</span>
          <h2>${esc(fkMeta.title || `Module ${String(mod.id).padStart(2, '0')} Field Kit`)}</h2>
          <p>${esc(fkMeta.subtitle || 'Dedicated hands-on instructions and copyable toolkits for this module.')}</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap">
          <button class="btn btn-secondary" data-jump-module="1" data-jump-tab="farmkit">🔍 M1 SPSE Farm Kit</button>
          <button class="btn btn-secondary" data-jump-module="2" data-jump-tab="farmkit">💻 M2 Dev Field Kit</button>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">Dedicated Instructions Planned for Module ${String(mod.id).padStart(2, '0')}</h3>
        <p class="card-subtitle">Every module in SPFx Mastery Academy gets its own tailored Field Kit when its curriculum ships on <code>dev</code>.</p>
        <ul style="color:var(--text-secondary); padding-left:20px; margin-top:12px">
          ${items.map((t) => `<li style="margin-bottom:8px">${esc(t)}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  function renderFarmKit() {
    const mod = getModuleData(appState.activeModule);
    const fk = appState.serverData.state.farmKit;
    const fkMeta = mod.meta?.fieldKit || {
      tabLabel: 'Field Kit',
      icon: '🧰',
      title: `Module ${String(mod.id).padStart(2, '0')} Field Kit`,
      badge: `Module ${String(mod.id).padStart(2, '0')} Toolkit`,
      subtitle: ''
    };

    if (mod.id === 1) return renderModule1FarmKit(fk, fkMeta);
    if (mod.id === 2) return renderModule2DevKit(fk, mod, fkMeta);
    return renderPlannedModuleFieldKit(mod, fkMeta);
  }

  function wireFarmKitEvents(root) {
    const mod = getModuleData(appState.activeModule);
    const fk = appState.serverData.state.farmKit;

    function wireCopyButtons(scope) {
      scope.querySelectorAll('[data-kit-copy]').forEach((btn) => {
        btn.addEventListener('click', () => copyText(btn.dataset.kitCopy, btn.dataset.kitLabel));
      });
    }

    wireCopyButtons(root);

    root.querySelectorAll('[data-jump-module]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetMod = Number(btn.dataset.jumpModule);
        const targetTab = btn.dataset.jumpTab || 'farmkit';
        const unlocked = appState.serverData?.state?.unlockedModules || [1];
        if (!unlocked.includes(targetMod)) {
          openLockedModal(targetMod);
          return;
        }
        appState.activeModule = targetMod;
        appState.activeTab = targetTab;
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    if (mod.id === 1) {
      ['webUrl', 'listTitle', 'filterField', 'filterValue'].forEach((field) => {
        const inp = root.querySelector(`#fk-${field}`);
        if (!inp) return;
        inp.addEventListener('input', () => {
          fk[field] = inp.value;
          const container = root.querySelector('#farmkit-generated-cards');
          container.innerHTML = renderFarmKitCards(fk);
          wireCopyButtons(container);
          scheduleSaveFarmKit();
        });
      });

      root.querySelectorAll('[data-audit-id]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const id = cb.dataset.auditId;
          if (!Array.isArray(fk.auditChecks)) fk.auditChecks = [];
          const i = fk.auditChecks.indexOf(id);
          if (cb.checked && i < 0) fk.auditChecks.push(id);
          if (!cb.checked && i >= 0) fk.auditChecks.splice(i, 1);
          cb.closest('.audit-item').classList.toggle('checked', cb.checked);
          const pill = root.querySelector('#fk-audit-pill');
          if (pill) {
            pill.textContent = `${fk.auditChecks.length} / ${CONTENT.sppkgAuditChecklist.length} Checked`;
            pill.className = `pill ${fk.auditChecks.length === CONTENT.sppkgAuditChecklist.length ? 'pill-green' : 'pill-muted'}`;
          }
          scheduleSaveFarmKit();
        });
      });
    } else if (mod.id === 2) {
      const m2 = getMod2Kit(fk);
      const refreshMod2 = () => {
        const container = root.querySelector('#farmkit-mod2-generated');
        if (!container) return;
        container.innerHTML = renderModule2KitGenerated(fk);
        wireCopyButtons(container);
        scheduleSaveFarmKit();
      };

      const dirInp = root.querySelector('#fk2-practiceDir');
      if (dirInp) dirInp.addEventListener('input', () => { m2.practiceDir = dirInp.value; refreshMod2(); });

      const termSel = root.querySelector('#fk2-terminalType');
      if (termSel) termSel.addEventListener('change', () => { m2.terminalType = termSel.value; refreshMod2(); });

      const urlInp = root.querySelector('#fk2-webUrl');
      if (urlInp) urlInp.addEventListener('input', () => { fk.webUrl = urlInp.value; refreshMod2(); });

      const listInp = root.querySelector('#fk2-listTitle');
      if (listInp) listInp.addEventListener('input', () => { fk.listTitle = listInp.value; refreshMod2(); });

      const checklistTotal = (mod.fieldKitChecklist || []).length;
      root.querySelectorAll('[data-mod2-check]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const id = cb.dataset.mod2Check;
          const i = m2.checks.indexOf(id);
          if (cb.checked && i < 0) m2.checks.push(id);
          if (!cb.checked && i >= 0) m2.checks.splice(i, 1);
          cb.closest('.audit-item').classList.toggle('checked', cb.checked);
          const pill = root.querySelector('#fk2-audit-pill');
          if (pill) {
            pill.textContent = `${m2.checks.length} / ${checklistTotal} Checked`;
            pill.className = `pill ${m2.checks.length === checklistTotal ? 'pill-green' : 'pill-muted'}`;
          }
          scheduleSaveFarmKit();
        });
      });
    }
  }

  function scheduleSaveFarmKit() {
    setSyncState('saving', 'Saving...');
    clearTimeout(appState.saveTimer);
    appState.saveTimer = setTimeout(async () => {
      await api('/api/save/farmkit', {
        method: 'POST',
        body: JSON.stringify({ farmKit: appState.serverData.state.farmKit }),
      });
      setSyncState('ok', 'Synced');
    }, 600);
  }

  // ===== View 4: Mastery Gate Test (Auto-Unlocks Next Module at >= 60% on All!) =====
  function renderExam() {
    const mod = getModuleData(appState.activeModule);
    if (!mod.hasContent) return renderComingSoonModule(mod);

    const mp = getModProgress(mod.id);
    const gate = evaluateModuleGate(mod.id);
    const submitted = gate.examSubmitted;

    return `
      ${renderUnlockBanner(mod.id)}
      <div class="hero-banner">
        <div>
          <span class="pill ${gate.passed ? 'pill-green' : 'pill-amber'}">
            ${gate.passed ? `🎉 MODULE ${mod.id} PASSED — MODULE ${mod.id + 1} UNLOCKED` : `Simple Auto-Unlock · >= ${PASS_PCT}% on Checks, Lab & Section A Unlocks Module ${mod.id + 1}`}
          </span>
          <h2>Module ${mod.id} — Mastery Gate Exam (100 Points)</h2>
          <p><strong>Section A (60 pts — Auto-Graded):</strong> Score at least <strong>${Math.ceil((gate.examMcqMax * PASS_PCT) / 100)} / ${gate.examMcqMax} (${PASS_PCT}%)</strong> alongside >= ${PASS_PCT}% on Lesson Checks &amp; Hands-On Lab to unlock Module ${mod.id + 1} automatically! <strong>Section B (40 pts):</strong> Optional short scenarios for extra practice or mentor review.</p>
        </div>
        <div style="text-align:right">
          <div style="font-size:22px; font-weight:800; color:${gate.examPass ? 'var(--green)' : 'var(--primary)'}">${submitted ? `${gate.examMcqScore}/${gate.examMcqMax} (${gate.examPct}%)` : `${gate.examMcqCount} / ${gate.examMcqTotal}`}</div>
          <div style="font-size:12px; color:var(--text-muted)">${submitted ? 'Section A Auto-Graded' : 'Section A Picked'}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header" style="margin-bottom:6px">
          <div>
            <h3 class="card-title">Automatic Unlock Checklist for Module ${String(mod.id + 1).padStart(2, '0')}</h3>
            <p class="card-subtitle">Hit <strong>>= ${PASS_PCT}%</strong> on all 3 boxes below and Module ${String(mod.id + 1).padStart(2, '0')} unlocks automatically right away.</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <button class="btn btn-secondary btn-sm" id="download-report-btn">⬇️ Download Report (.md)</button>
            <button class="btn btn-ghost btn-sm" id="copy-grade-prompt-btn">📋 Copy Mentor Review Prompt</button>
          </div>
        </div>
        <div class="readiness-grid">
          <div class="readiness-box">
            <span class="gate-mini-label">1. Lesson Review Checks (>= ${PASS_PCT}%)</span>
            <strong style="font-size:16px; color:${gate.checksPass ? 'var(--green)' : 'var(--amber)'}">${gate.checksCorrect} / ${gate.checksTotal} (${gate.checksPct}%) ${gate.checksPass ? '✓' : ''}</strong>
          </div>
          <div class="readiness-box">
            <span class="gate-mini-label">2. Hands-On Lab MCQ (>= ${PASS_PCT}%)</span>
            <strong style="font-size:16px; color:${gate.labPass ? 'var(--green)' : 'var(--amber)'}">${gate.labEarned} / ${gate.labMax} (${gate.labPct}%) ${gate.labPass ? '✓' : ''}</strong>
          </div>
          <div class="readiness-box">
            <span class="gate-mini-label">3. Mastery Test Sec A (>= ${PASS_PCT}%)</span>
            <strong style="font-size:16px; color:${gate.examPass ? 'var(--green)' : 'var(--primary)'}">${submitted ? `${gate.examMcqScore} / ${gate.examMcqMax} (${gate.examPct}%) ${gate.examPass ? '✓' : ''}` : `${gate.examMcqCount} / ${gate.examMcqTotal} Picked`}</strong>
          </div>
        </div>
      </div>

      <h3 style="margin:22px 0 10px">Section A — Core Mastery Multiple Choice (${gate.examMcqTotal} Questions · ${gate.examMcqMax} Points)</h3>
      ${mod.examMcq
        .map((q) => {
          const sel = mp.examMcqAnswers[q.id];
          const isRight = submitted && sel === q.correctIndex;
          const isWrong = submitted && sel !== undefined && sel !== q.correctIndex;
          return `
          <div class="mcq-card ${isRight ? 'card-pass' : isWrong ? 'card-fail' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px">
              <strong>${esc(q.id)}</strong>
              <span class="pill ${isRight ? 'pill-green' : isWrong ? 'pill-red' : 'pill-muted'}">
                ${submitted ? (isRight ? `✓ ${q.points}/${q.points} pts` : `✕ 0/${q.points} pts`) : `${q.points} pts`}
              </span>
            </div>
            <p style="margin:0 0 8px; font-weight:600; color:var(--text)">${fmtInline(q.question)}</p>
            <div class="quiz-options">
              ${q.options
                .map((opt, idx) => {
                  let cls = '';
                  if (submitted) {
                    if (idx === q.correctIndex) cls = 'correct';
                    else if (idx === sel) cls = 'wrong';
                  } else if (idx === sel) {
                    cls = 'selected';
                  }
                  return `
                  <button type="button" class="quiz-option ${cls}" data-exam-q="${q.id}" data-opt-idx="${idx}">
                    <span class="opt-letter">${LETTERS[idx]}</span>
                    <span>${fmtInline(opt)}</span>
                  </button>`;
                })
                .join('')}
            </div>
            ${
              submitted
                ? `<div class="quiz-feedback ${isRight ? 'callout-green' : 'callout-amber'}">
                    <strong>${isRight ? '✓ Correct!' : `Correct Answer: ${LETTERS[q.correctIndex]} —`}</strong> ${fmtInline(q.explanation)}
                  </div>`
                : ''
            }
          </div>`;
        })
        .join('')}

      <h3 style="margin:26px 0 10px">Section B — Short Real-World Scenarios (Optional Self-Practice / Mentor Review · 40 Points)</h3>
      ${mod.examScenarios
        .map(
          (s) => `
        <div class="mcq-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px">
            <strong>${esc(s.num)} · ${esc(s.title)}</strong>
            <span class="pill pill-teal">${s.pts} pts</span>
          </div>
          <p style="margin:0 0 10px; color:var(--text-secondary)">${fmtInline(s.prompt)}</p>
          <textarea class="input-area" rows="3" data-exam-sc="${s.key}" placeholder="Optional short answer in your own words (does not block automatic >= 60% unlock)...">${esc(mp.examScenarios?.[s.key])}</textarea>
        </div>`
        )
        .join('')}

      <div class="lab-action-bar">
        <button class="btn btn-ghost btn-sm" id="reset-exam-btn">Reset Exam</button>
        <div style="display:flex; gap:8px; flex-wrap:wrap">
          <button class="btn btn-secondary" id="save-exam-btn">Save Draft</button>
          <button class="btn btn-primary" id="submit-exam-btn">✓ Submit Exam &amp; Auto-Unlock Next Module</button>
        </div>
      </div>
    `;
  }

  function wireExamEvents(root) {
    wireJumpModuleButtons(root);
    const mod = getModuleData(appState.activeModule);
    if (!mod.hasContent) return;
    const mp = getModProgress(mod.id);

    root.querySelectorAll('[data-exam-q]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        mp.examMcqAnswers[btn.dataset.examQ] = Number(btn.dataset.optIdx);
        await saveExamState(mod.id, mp.examMcqSubmitted);
        await syncUnlocks(true);
        renderAll();
      });
    });

    root.querySelectorAll('[data-exam-sc]').forEach((ta) => {
      ta.addEventListener('input', () => {
        if (!mp.examScenarios) mp.examScenarios = {};
        mp.examScenarios[ta.dataset.examSc] = ta.value;
        setSyncState('saving', 'Saving...');
        clearTimeout(appState.saveTimer);
        appState.saveTimer = setTimeout(() => saveExamState(mod.id, mp.examMcqSubmitted), 650);
      });
    });

    root.querySelector('#save-exam-btn')?.addEventListener('click', async () => {
      await saveExamState(mod.id, mp.examMcqSubmitted);
      toast('Saved exam draft!');
    });

    root.querySelector('#submit-exam-btn')?.addEventListener('click', async () => {
      await saveExamState(mod.id, true);
      const unlocked = await syncUnlocks(true);
      renderAll();
      const gate = evaluateModuleGate(mod.id);
      if (!unlocked) {
        if (gate.passed) {
          toast(`Module ${mod.id} passed (${gate.examPct}%) — Module ${mod.id + 1} is unlocked!`);
        } else {
          toast(`Section A Graded: ${gate.examMcqScore} / ${gate.examMcqMax} (${gate.examPct}%). Hit >= ${PASS_PCT}% on Checks, Lab & Sec A to unlock Module ${mod.id + 1}!`);
        }
      }
    });

    root.querySelector('#download-report-btn')?.addEventListener('click', async () => {
      await saveExamState(mod.id, mp.examMcqSubmitted);
      downloadSubmissionReport();
    });

    root.querySelector('#copy-grade-prompt-btn')?.addEventListener('click', async () => {
      await saveExamState(mod.id, mp.examMcqSubmitted);
      await copyText(`Review my Module ${mod.id} Section B short answers and give me feedback!`, 'Mentor Review Prompt');
    });

    root.querySelector('#reset-exam-btn')?.addEventListener('click', async () => {
      if (!confirm(`Reset all Module ${mod.id} Mastery Gate Exam answers?`)) return;
      const res = await api('/api/reset/exam', {
        method: 'POST',
        body: JSON.stringify({ moduleId: mod.id }),
      });
      appState.serverData.state = res.state;
      renderAll();
      toast('Mastery Exam reset.');
    });
  }

  async function saveExamState(moduleId, submitNow) {
    const mod = getModuleData(moduleId);
    const mp = getModProgress(moduleId);
    if (submitNow) mp.examMcqSubmitted = true;
    let score = 0;
    const mcqDetails = mod.examMcq.map((q) => {
      const sel = mp.examMcqAnswers[q.id];
      const correct = sel === q.correctIndex;
      if (correct) score += q.points;
      return {
        id: q.id,
        selectedLabel: sel !== undefined ? `${LETTERS[sel]}: ${q.options[sel].slice(0, 65)}` : 'Unanswered',
        correct,
      };
    });
    mp.examMcqScore = mp.examMcqSubmitted ? score : null;

    setSyncState('saving', 'Saving...');
    await api('/api/save/exam', {
      method: 'POST',
      body: JSON.stringify({
        moduleId,
        examMcqAnswers: mp.examMcqAnswers,
        examMcqSubmitted: mp.examMcqSubmitted,
        examMcqScore: mp.examMcqScore,
        examScenarios: mp.examScenarios,
        unlockedModules: appState.serverData.state.unlockedModules,
        mcqDetails,
      }),
    });
    setSyncState('ok', 'Synced');
    updateProgressWidgets();
  }

  // ===== View 5: Roadmap & SPSE Reference =====
  function renderRoadmapRows(queryStr) {
    const query = String(queryStr || '').toLowerCase();
    const filtered = CONTENT.spseComparison.filter(
      (r) => !query || r.dim.toLowerCase().includes(query) || r.spse.toLowerCase().includes(query) || r.spo.toLowerCase().includes(query)
    );
    if (!filtered.length) {
      return `<tr><td colspan="4" style="text-align:center; color:var(--text-muted); padding:20px">No matching SPSE/SPO items for "${esc(queryStr)}".</td></tr>`;
    }
    return filtered
      .map(
        (r) => `
      <tr>
        <td><strong>${esc(r.dim)}</strong></td>
        <td>${esc(r.spse)}</td>
        <td style="color:var(--text-muted)">${esc(r.spo)}</td>
        <td><span class="pill ${r.trap === 'High' ? 'pill-red' : r.trap === 'Medium' ? 'pill-amber' : 'pill-teal'}">${esc(r.trap)}</span></td>
      </tr>`
      )
      .join('');
  }

  function renderRoadmap() {
    const unlocked = appState.serverData?.state?.unlockedModules || [1, 2];

    return `
      <div class="hero-banner">
        <div>
          <span class="pill pill-teal">Zero to Enterprise Architect · Simple Auto-Unlock</span>
          <h2>10-Module SPSE SPFx Mastery Roadmap</h2>
          <p><strong>Modules 01 &amp; 02 are live and active!</strong> Score <strong>>= ${PASS_PCT}%</strong> on Lesson Review Checks, Hands-On Lab, and Mastery Test Section A to unlock each next module automatically.</p>
        </div>
      </div>

      <div class="callout callout-amber" style="margin-top:0; margin-bottom:18px">
        <strong>🚧 Curriculum Development Status: Modules 01–02 Active · Modules 03–10 Still In Development</strong>
        <p>Modules 01 and 02 include complete interactive chapters, dedicated per-module Field Kits, 20-question Multiple-Choice Labs, and Mastery Tests. <strong>Modules 03 through 10 are still in development</strong> and are being built and validated continuously in upcoming releases.</p>
      </div>

      <div class="roadmap-grid">
        ${CONTENT.modules
          .map((m) => {
            const isUnlocked = unlocked.includes(m.id);
            const gate = evaluateModuleGate(m.id);
            const isInDev = !gate.hasContent;
            const pillLabel = gate.passed ? '✓ PASSED' : isInDev ? (isUnlocked ? '🚧 UNLOCKED · IN DEV' : '🚧 IN DEVELOPMENT') : '● ACTIVE';
            const pillClass = gate.passed ? 'pill-green' : isInDev ? 'pill-amber' : 'pill-green';
            return `
            <div class="roadmap-card ${isUnlocked ? 'unlocked' : ''}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px; flex-wrap:wrap">
                <span class="pill pill-muted">${esc(m.phase)}</span>
                <span class="pill ${pillClass}">${pillLabel}</span>
              </div>
              <h3 style="margin:6px 0 6px; font-size:15.5px">Module ${String(m.id).padStart(2, '0')}: ${esc(m.title)}</h3>
              <p style="margin:0 0 10px; font-size:13px; color:var(--text-secondary)">${esc(m.summary)}</p>
              <ul style="margin:0 0 12px; padding-left:18px; font-size:12.5px; color:var(--text-muted)">
                ${m.topics.map((t) => `<li>${esc(t)}</li>`).join('')}
              </ul>
              ${isUnlocked ? `<button class="btn btn-secondary btn-sm" data-jump-module="${m.id}">${isInDev ? `Preview Module ${String(m.id).padStart(2, '0')} →` : `Open Module ${String(m.id).padStart(2, '0')} →`}</button>` : ''}
            </div>`;
          })
          .join('')}
      </div>

      <div class="card" style="margin-top:22px">
        <div class="card-header">
          <div>
            <h3 class="card-title">Searchable Reference: SPSE vs. SharePoint Online</h3>
            <p class="card-subtitle">Check this before borrowing any tutorial or GitHub sample from the web.</p>
          </div>
          <input class="input-text" id="roadmap-search-input" style="max-width:260px" placeholder="Filter matrix (e.g., React, Node)..." value="${esc(appState.roadmapSearch)}" />
        </div>
        <table class="data-table">
          <thead><tr><th>Dimension</th><th>SharePoint Server SE (Your Target)</th><th>SharePoint Online</th><th>Trap Risk</th></tr></thead>
          <tbody id="roadmap-matrix-body">${renderRoadmapRows(appState.roadmapSearch)}</tbody>
        </table>
      </div>

      <div class="card" style="margin-top:22px">
        <div class="card-header">
          <div>
            <span class="pill pill-amber">Release History</span>
            <h3 class="card-title" style="margin-top:6px">📋 Dedicated Changelog — What Changed Each Version</h3>
            <p class="card-subtitle">Every improvement is developed and validated on <code>dev</code> before promoting to <code>main</code>.</p>
          </div>
        </div>
        ${renderChangelogEntries()}
      </div>
    `;
  }

  function renderChangelogEntries() {
    return (CONTENT.changelog || [])
      .map(
        (rel) => `
      <div class="changelog-entry">
        <div class="changelog-head">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap">
            <strong style="font-size:15px">${esc(rel.version)}</strong>
            <span class="pill ${esc(rel.badgeClass)}">${esc(rel.status)}</span>
            <span style="font-size:12px; color:var(--text-muted)">${esc(rel.date)}</span>
          </div>
          <span class="pill pill-blue">${esc(rel.reviewer)}</span>
        </div>
        <ul class="changelog-list">
          ${rel.highlights.map((h) => `<li>${fmtInline(h)}</li>`).join('')}
        </ul>
      </div>`
      )
      .join('');
  }

  function openChangelogModal() {
    openModal(`
      <div class="card-header">
        <div>
          <span class="pill pill-amber">📋 Version Changelog</span>
          <h2 class="card-title" style="margin-top:6px; font-size:19px">What's New in SPFx Mastery Academy</h2>
          <p class="card-subtitle">Improvements are validated on <code>dev</code> before promoting to <code>main</code>.</p>
        </div>
        <button class="icon-btn" data-close-modal aria-label="Close">✕</button>
      </div>
      ${renderChangelogEntries()}
    `);
  }

  function wireRoadmapEvents(root) {
    wireJumpModuleButtons(root);
    const inp = root.querySelector('#roadmap-search-input');
    const tbody = root.querySelector('#roadmap-matrix-body');
    if (inp && tbody) {
      inp.addEventListener('input', () => {
        appState.roadmapSearch = inp.value;
        tbody.innerHTML = renderRoadmapRows(appState.roadmapSearch);
      });
    }
  }

  // ===== Modals =====
  function openModal(html) {
    const backdrop = document.getElementById('modal-backdrop');
    const card = document.getElementById('modal-card');
    card.innerHTML = html;
    backdrop.classList.remove('hidden');
    card.querySelector('[data-close-modal]')?.addEventListener('click', closeModal);
  }

  function closeModal() {
    document.getElementById('modal-backdrop').classList.add('hidden');
  }

  function openLockedModuleModal(moduleId) {
    const m = CONTENT.modules.find((x) => x.id === moduleId);
    if (!m) return;
    const prevId = moduleId - 1;
    const prevGate = evaluateModuleGate(prevId);

    const statusRows = prevGate.hasContent
      ? `
        <div class="readiness-grid" style="margin:12px 0">
          <div class="readiness-box">
            <span class="gate-mini-label">M${prevId} Lesson Checks</span>
            <strong style="color:${prevGate.checksPass ? 'var(--green)' : 'var(--amber)'}">${prevGate.checksPct}% / ${PASS_PCT}% ${prevGate.checksPass ? '✓' : ''}</strong>
          </div>
          <div class="readiness-box">
            <span class="gate-mini-label">M${prevId} Hands-On Lab</span>
            <strong style="color:${prevGate.labPass ? 'var(--green)' : 'var(--amber)'}">${prevGate.labPct}% / ${PASS_PCT}% ${prevGate.labPass ? '✓' : ''}</strong>
          </div>
          <div class="readiness-box">
            <span class="gate-mini-label">M${prevId} Mastery Test</span>
            <strong style="color:${prevGate.examPass ? 'var(--green)' : 'var(--amber)'}">${prevGate.examPct}% / ${PASS_PCT}% ${prevGate.examPass ? '✓' : ''}</strong>
          </div>
        </div>`
      : '';

    const targetMod = getModuleData(moduleId);
    const isInDev = !targetMod.hasContent;

    openModal(`
      <div class="card-header">
        <div>
          <div style="display:flex; gap:6px; flex-wrap:wrap">
            <span class="pill pill-muted">🔒 Locked Module Preview · ${esc(m.phase)}</span>
            ${isInDev ? '<span class="pill pill-amber">🚧 Still In Development</span>' : ''}
          </div>
          <h2 class="card-title" style="margin-top:8px; font-size:20px">Module ${String(m.id).padStart(2, '0')}: ${esc(m.title)}</h2>
        </div>
        <button class="icon-btn" data-close-modal aria-label="Close">✕</button>
      </div>
      <p style="color:var(--text-secondary)">${esc(m.summary)}</p>
      <h4 style="margin:14px 0 8px">What You Will Master Here</h4>
      <ul style="color:var(--text-secondary); padding-left:20px">
        ${m.topics.map((t) => `<li style="margin-bottom:6px">${esc(t)}</li>`).join('')}
      </ul>
      ${statusRows}
      <div class="callout callout-amber">
        <strong>${isInDev ? `🚧 In Development + Simple Auto-Unlock (>= ${PASS_PCT}%)` : `Simple Auto-Unlock for Module ${m.id}`}</strong>
        <p>${isInDev ? `<strong>Modules 03–10 are still in development</strong> and will be released in upcoming updates. ` : ''}Score <strong>>= ${PASS_PCT}% on Lesson Checks, Hands-On Lab, AND Mastery Test Section A</strong> in Module ${prevId} — Module ${m.id} unlocks automatically right away!</p>
      </div>
    `);
  }

  function openCheatSheetModal() {
    openModal(`
      <div class="card-header">
        <div>
          <span class="pill pill-teal">Quick Reference</span>
          <h2 class="card-title" style="margin-top:6px; font-size:19px">SPSE vs. SharePoint Online Cheat Sheet</h2>
        </div>
        <button class="icon-btn" data-close-modal aria-label="Close">✕</button>
      </div>
      <table class="data-table">
        <thead><tr><th>Dimension</th><th>SharePoint Server SE</th><th>SharePoint Online</th></tr></thead>
        <tbody>
          ${CONTENT.spseComparison
            .map((r) => `<tr><td><strong>${esc(r.dim)}</strong></td><td>${esc(r.spse)}</td><td style="color:var(--text-muted)">${esc(r.spo)}</td></tr>`)
            .join('')}
        </tbody>
      </table>
    `);
  }

  function openSafetyModal() {
    openModal(`
      <div class="card-header">
        <div>
          <span class="pill pill-green">🛡️ Company Test Environment Protocol</span>
          <h2 class="card-title" style="margin-top:6px; font-size:19px">Zero-Change Safety Rules</h2>
        </div>
        <button class="icon-btn" data-close-modal aria-label="Close">✕</button>
      </div>
      <ul style="color:var(--text-secondary); padding-left:20px">
        <li style="margin-bottom:10px"><strong>1. Read-Only REST API Checks Only:</strong> Every browser URL in the <strong>Farm Field Kit</strong> and Lesson chapters uses validated read-only SharePoint REST API v1 <code>GET</code> calls (with optional read-only <code>Get-SP*</code> server references kept separate).</li>
        <li style="margin-bottom:10px"><strong>2. Never Upload .sppkg Without Approval:</strong> Audit <code>.sppkg</code> files offline on your laptop (rename to <code>.zip</code>) before touching any App Catalog.</li>
        <li style="margin-bottom:10px"><strong>3. Hosted Workbench Leaves Zero Footprint:</strong> Previewing via <code>/_layouts/15/workbench.aspx</code> loads code strictly in your own browser tab — invisible to coworkers and zero files saved to SharePoint.</li>
        <li><strong>4. Admin Governance First:</strong> We teach full Site Collection vs. Web App App Catalog deployment and rollback runbooks thoroughly without executing changes on your company test farm.</li>
      </ul>
    `);
  }

  // ===== Render Dispatch =====
  function switchTab(tab) {
    appState.activeTab = tab;
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderMain() {
    const root = document.getElementById('main-content');
    if (appState.activeTab === 'lesson') {
      root.innerHTML = renderLesson();
      wireLessonEvents(root);
    } else if (appState.activeTab === 'lab') {
      root.innerHTML = renderLab();
      wireLabEvents(root);
    } else if (appState.activeTab === 'farmkit') {
      root.innerHTML = renderFarmKit();
      wireFarmKitEvents(root);
    } else if (appState.activeTab === 'exam') {
      root.innerHTML = renderExam();
      wireExamEvents(root);
    } else {
      root.innerHTML = renderRoadmap();
      wireRoadmapEvents(root);
    }
  }

  function renderAll() {
    renderSidebar();
    renderMain();
  }

  // ===== Theme & Global Controls =====
  function initTheme() {
    const saved = localStorage.getItem('spfx_academy_theme') || 'light';
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('spfx_academy_theme', theme);
    document.getElementById('theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
    document.getElementById('theme-label').textContent = theme === 'dark' ? 'Light' : 'Dark';
  }

  async function init() {
    initTheme();

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('theme-toggle-btn').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });

    document.getElementById('open-cheatsheet-btn').addEventListener('click', openCheatSheetModal);
    document.getElementById('open-safety-btn').addEventListener('click', openSafetyModal);
    document.getElementById('open-changelog-btn')?.addEventListener('click', openChangelogModal);

    document.getElementById('toggle-sidebar-btn').addEventListener('click', () => {
      if (window.innerWidth <= 860) {
        document.getElementById('sidebar').classList.toggle('open');
      } else {
        appState.focusMode = !appState.focusMode;
        document.getElementById('app-shell').classList.toggle('focus-mode', appState.focusMode);
      }
    });

    document.getElementById('close-sidebar-btn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.remove('open');
    });

    document.getElementById('focus-mode-btn').addEventListener('click', () => {
      appState.focusMode = !appState.focusMode;
      document.getElementById('app-shell').classList.toggle('focus-mode', appState.focusMode);
      document.getElementById('focus-mode-btn').textContent = appState.focusMode ? 'Exit Focus' : 'Focus';
    });

    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    try {
      const res = await fetch('/api/state', { headers: { Accept: 'application/json' } });
      const ct = res.headers.get('content-type') || '';
      if (!res.ok || !ct.includes('application/json')) throw new Error('Static host mode');
      appState.storageMode = 'local';
      appState.serverData = await res.json();
      setSyncState('ok', 'Synced');
    } catch {
      appState.storageMode = 'browser';
      appState.serverData = { version: '2.3', mode: 'static', state: loadBrowserState() };
      setSyncState('ok', 'Browser Saved');
    }

    await syncUnlocks(true);
    renderAll();
  }

  init();
})();
