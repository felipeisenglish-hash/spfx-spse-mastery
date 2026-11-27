(function () {
  const CONTENT = window.ACADEMY_CONTENT;
  const LETTERS = ['A', 'B', 'C', 'D'];

  const appState = {
    activeModule: 1,
    activeTab: 'lesson',      // lesson | lab | farmkit | exam | roadmap
    activeChapter: 'ch1',
    activeLab: 'lab1a',       // lab1a | lab1b | lab1c
    activeHierarchy: 'web',
    activeFile: 0,
    roadmapSearch: '',
    focusMode: false,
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
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  function toast(msg) {
    const stack = document.getElementById('toast-stack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3200);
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

  const DEFAULT_CLIENT_STATE = {
    version: '2.0',
    unlockedModules: [1],
    completedChapters: [],
    chapterQuizAnswers: {},
    labAnswers: {},
    labCheckedSections: {},
    labScore: null,
    examMcqAnswers: {},
    examMcqSubmitted: false,
    examMcqScore: null,
    examScenarios: { s1: '', s2: '', s3: '', s4: '' },
    farmKit: {
      webUrl: 'https://spse-test.company.local/sites/it',
      listTitle: 'Announcements',
      filterField: 'Status',
      filterValue: 'Active',
      auditChecks: [],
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
        examScenarios: { ...cloneDefaultState().examScenarios, ...(parsed.examScenarios || {}) },
        farmKit: { ...cloneDefaultState().farmKit, ...(parsed.farmKit || {}) },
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
    const resolvedLabel =
      status === 'ok' && appState.storageMode === 'browser' ? 'Browser Saved' : label;
    el.innerHTML = `<span class="sync-dot"></span> ${esc(resolvedLabel)}`;
  }

  async function api(url, options = {}) {
    if (appState.storageMode === 'browser') {
      const st = appState.serverData.state;
      if (url === '/api/reset/lab') {
        st.labAnswers = {};
        st.labCheckedSections = {};
        st.labScore = null;
        saveBrowserState(st);
        return { ok: true, state: st };
      }
      if (url === '/api/reset/exam') {
        st.examMcqAnswers = {};
        st.examMcqSubmitted = false;
        st.examMcqScore = null;
        st.examScenarios = { s1: '', s2: '', s3: '', s4: '' };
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

  function buildSubmissionMarkdown() {
    const st = appState.serverData.state;
    const lab = computeLabSummary();
    const lines = [
      '# SPFx Mastery Academy v2 — Module 1 Submission Report',
      '',
      `**Exported:** ${new Date().toISOString()}`,
      `**Hands-On Lab (Multiple Choice):** ${lab.totalEarned} / 100 (${lab.totalAnswered}/${lab.totalQuestions} answered)`,
      `**Mastery Exam Section A (Auto-Graded):** ${st.examMcqSubmitted ? `${st.examMcqScore} / 60` : 'Not submitted yet'}`,
      '',
      '---',
      '',
      '## Mastery Exam Section B — Short Farm Scenarios (40 Points)',
      '',
    ];
    CONTENT.examScenarios.forEach((s) => {
      lines.push(`### ${s.num} · ${s.title}`);
      lines.push((st.examScenarios[s.key] || '').trim() || '> (Not answered yet)');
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
    a.download = 'module-01-spse-submission.md';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast('Downloaded module-01-spse-submission.md!');
  }

  function cleanUrl(u) {
    return String(u || '').trim().replace(/\/+$/, '') || 'https://spse-test.company.local/sites/it';
  }

  function odataEncode(str) {
    return encodeURIComponent(String(str || '').replace(/'/g, "''"));
  }

  function getAllLabQuestions() {
    return CONTENT.labSections.flatMap((s) => s.questions.map((q) => ({ ...q, sectionId: s.id, sectionTitle: s.shortTitle })));
  }

  function countChapterQuizzesDone() {
    const ans = appState.serverData?.state?.chapterQuizAnswers || {};
    let total = 0;
    let answered = 0;
    CONTENT.lessonChapters.forEach((ch) => {
      ch.quizzes.forEach((q) => {
        total++;
        if (ans[q.id] !== undefined) answered++;
      });
    });
    return { answered, total };
  }

  function computeLabSummary() {
    const answers = appState.serverData?.state?.labAnswers || {};
    const checked = appState.serverData?.state?.labCheckedSections || {};
    const allQ = getAllLabQuestions();
    let totalAnswered = 0;
    let totalEarned = 0;
    const perSection = {};

    CONTENT.labSections.forEach((sec) => {
      let secAns = 0;
      let secEarned = 0;
      const isChecked = !!checked[sec.id];
      sec.questions.forEach((q) => {
        const sel = answers[q.id];
        if (sel !== undefined) {
          secAns++;
          totalAnswered++;
          if (isChecked && sel === q.correctIndex) {
            secEarned += q.points;
            totalEarned += q.points;
          }
        }
      });
      perSection[sec.id] = { answered: secAns, total: sec.questions.length, earned: secEarned, max: sec.maxPoints, checked: isChecked };
    });

    const anyChecked = Object.values(checked).some(Boolean);
    return { totalAnswered, totalQuestions: allQ.length, totalEarned, anyChecked, perSection };
  }

  function countExamDone() {
    const st = appState.serverData?.state || {};
    const mcqCount = Object.keys(st.examMcqAnswers || {}).length;
    const sc = st.examScenarios || {};
    let scCount = 0;
    ['s1', 's2', 's3', 's4'].forEach((k) => {
      if (sc[k]?.trim().length > 10) scCount++;
    });
    return { mcqCount, scCount, totalDone: mcqCount + scCount, total: 14 };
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

    nav.innerHTML = phases
      .map(
        (p) => `
      <div class="nav-phase-label">${esc(p.name)}</div>
      ${p.items
        .map((m) => {
          const isUnlocked = unlocked.includes(m.id);
          const isActive = appState.activeModule === m.id;
          return `
          <button class="module-item ${isActive ? 'active' : ''} ${!isUnlocked ? 'locked' : ''}" data-module-id="${m.id}">
            <span class="module-num">${String(m.id).padStart(2, '0')}</span>
            <span class="module-item-title">${esc(m.shortTitle)}</span>
            <span class="module-status-icon">${isUnlocked ? '●' : '🔒'}</span>
          </button>`;
        })
        .join('')}
    `
      )
      .join('');

    nav.querySelectorAll('.module-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.moduleId);
        if (unlocked.includes(id)) {
          appState.activeModule = id;
          document.getElementById('sidebar').classList.remove('open');
          renderAll();
        } else {
          openLockedModuleModal(id);
        }
      });
    });

    updateProgressWidgets();
  }

  function updateProgressWidgets() {
    const unlocked = appState.serverData?.state?.unlockedModules || [1];
    const checks = countChapterQuizzesDone();
    const lab = computeLabSummary();
    const exam = countExamDone();

    document.getElementById('sidebar-unlocked-label').textContent = `${unlocked.length} / 10 Modules`;
    document.getElementById('sidebar-mastery-bar').style.width = `${Math.max(10, unlocked.length * 10)}%`;
    document.getElementById('mini-checks-pct').textContent = `${checks.answered}/${checks.total}`;
    document.getElementById('mini-lab-score').textContent = `${lab.totalEarned}/100`;
    document.getElementById('mini-exam-pct').textContent = `${exam.totalDone}/${exam.total}`;

    document.getElementById('tab-lesson-badge').textContent = `${checks.answered}/${checks.total}`;
    document.getElementById('tab-lab-badge').textContent = `${lab.totalEarned}/100`;
    document.getElementById('tab-exam-badge').textContent = `${exam.totalDone}/${exam.total}`;

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const active = btn.dataset.tab === appState.activeTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  // ===== View 1: Interactive Lesson (Admin-Friendly + Purpose + Examples + Farm Checks + 3 Questions Every Chapter!) =====
  function renderLesson() {
    const completed = appState.serverData?.state?.completedChapters || [];
    const quizAnswers = appState.serverData?.state?.chapterQuizAnswers || {};
    const chIdx = CONTENT.lessonChapters.findIndex((c) => c.id === appState.activeChapter);
    const ch = CONTENT.lessonChapters[chIdx >= 0 ? chIdx : 0];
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

    const farmChecksHtml = ch.farmChecks?.length
      ? `
      <div class="farm-check-box">
        <div class="farm-check-head">
          <div>
            <strong style="font-size:14.5px; color:var(--text)">🔍 Check On Any SPSE Farm (100% Read-Only REST API)</strong>
            <div style="font-size:12px; color:var(--text-muted); margin-top:2px">Auto-filled with your local Farm Field Kit URL: <code>${esc(activeFarmUrl)}</code></div>
          </div>
          <button class="btn btn-secondary btn-sm" id="open-farmkit-from-lesson">Change URL in Farm Field Kit →</button>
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
            <p class="card-subtitle">Answer all ${ch.quizzes.length} quick questions before moving to the next chapter.</p>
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

    const prevCh = chIdx > 0 ? CONTENT.lessonChapters[chIdx - 1] : null;
    const nextCh = chIdx < CONTENT.lessonChapters.length - 1 ? CONTENT.lessonChapters[chIdx + 1] : null;

    return `
      <div class="hero-banner">
        <div>
          <span class="pill pill-teal">Module 1 (v2) · Built for SharePoint Admins New to SPFx</span>
          <h2>From SharePoint Admin to SPFx Developer on SPSE</h2>
          <p>Plain-English explanations paired with Admin analogies, real-world examples, read-only "Check On Any Farm" playbooks, and review questions in every single chapter.</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap">
          <button class="btn btn-secondary" id="hero-open-farmkit">🔍 Farm Field Kit</button>
          <button class="btn btn-primary" id="jump-to-lab-btn">Hands-On Lab (MCQ) →</button>
        </div>
      </div>

      <div class="lesson-layout">
        <aside class="lesson-toc">
          <div class="toc-title">Chapters (${completed.length}/${CONTENT.lessonChapters.length})</div>
          ${CONTENT.lessonChapters
            .map((c) => {
              const done = completed.includes(c.id);
              const qDone = c.quizzes.filter((q) => quizAnswers[q.id] !== undefined).length;
              return `
              <button class="toc-btn ${c.id === ch.id ? 'active' : ''} ${done ? 'done' : ''}" data-chapter="${c.id}">
                <span class="toc-check">${done ? '✓' : ''}</span>
                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap">${esc(c.num)}. ${esc(c.title)}</span>
                <span class="toc-qcount">${qDone}/${c.quizzes.length}</span>
              </button>`;
            })
            .join('')}
        </aside>

        <article class="card lesson-body">
          <div class="card-header">
            <div>
              <span class="pill pill-muted">Chapter ${esc(ch.num)} of ${CONTENT.lessonChapters.length} · ${chAnsweredCount}/${ch.quizzes.length} Checks Answered</span>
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

  function wireLessonEvents(root) {
    root.querySelector('#jump-to-lab-btn')?.addEventListener('click', () => switchTab('lab'));
    root.querySelector('#hero-open-farmkit')?.addEventListener('click', () => switchTab('farmkit'));
    root.querySelector('#open-farmkit-from-lesson')?.addEventListener('click', () => switchTab('farmkit'));

    root.querySelectorAll('[data-copy-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.copyCmd, btn.dataset.copyLabel));
    });

    root.querySelectorAll('[data-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.activeChapter = btn.dataset.chapter;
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
        const qid = btn.dataset.chQuiz;
        const idx = Number(btn.dataset.optIdx);
        appState.serverData.state.chapterQuizAnswers[qid] = idx;
        renderMain();
        updateProgressWidgets();
        await saveLessonProgress();
      });
    });

    root.querySelector('#toggle-chapter-done')?.addEventListener('click', async () => {
      const list = appState.serverData.state.completedChapters;
      const i = list.indexOf(appState.activeChapter);
      if (i >= 0) list.splice(i, 1);
      else list.push(appState.activeChapter);
      await saveLessonProgress();
      renderMain();
      updateProgressWidgets();
    });

    root.querySelectorAll('[data-goto-chapter]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (btn.id === 'complete-and-next') {
          const list = appState.serverData.state.completedChapters;
          if (!list.includes(appState.activeChapter)) {
            list.push(appState.activeChapter);
            await saveLessonProgress();
          }
        }
        appState.activeChapter = btn.dataset.gotoChapter;
        renderMain();
        updateProgressWidgets();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    root.querySelector('#finish-lesson-go-lab')?.addEventListener('click', async () => {
      const list = appState.serverData.state.completedChapters;
      if (!list.includes(appState.activeChapter)) {
        list.push(appState.activeChapter);
        await saveLessonProgress();
      }
      switchTab('lab');
    });
  }

  async function saveLessonProgress() {
    setSyncState('saving', 'Saving...');
    await api('/api/save/lesson', {
      method: 'POST',
      body: JSON.stringify({
        completedChapters: appState.serverData.state.completedChapters,
        chapterQuizAnswers: appState.serverData.state.chapterQuizAnswers,
      }),
    });
    setSyncState('ok', 'Synced');
  }

  // ===== View 2: Hands-On Lab (100% MULTIPLE CHOICE — 20 Questions / 100 Points) =====
  function renderLab() {
    const st = appState.serverData.state;
    const summary = computeLabSummary();
    const sec = CONTENT.labSections.find((s) => s.id === appState.activeLab) || CONTENT.labSections[0];
    const secStat = summary.perSection[sec.id];
    const isChecked = secStat.checked;
    const gatePassed = summary.totalEarned >= 80;

    return `
      <div class="hero-banner">
        <div>
          <span class="pill ${gatePassed ? 'pill-green' : 'pill-teal'}">
            ${gatePassed ? '🎉 LAB GATE PASSED (>= 80/100)' : '100% Multiple Choice · Auto-Graded · >= 80/100 Required'}
          </span>
          <h2>Module 1 Hands-On Lab — Practical Farm &amp; SPFx Scenarios</h2>
          <p>Apply every lesson concept across 20 real-world multiple-choice challenges. Select your answers, check your score instantly, and review clear explanations for every question.</p>
        </div>
        <div style="text-align:right; min-width:130px">
          <div style="font-size:26px; font-weight:800; color:${gatePassed ? 'var(--green)' : 'var(--primary)'}">${summary.totalEarned} / 100</div>
          <div style="font-size:12px; color:var(--text-muted)">${summary.totalAnswered} / ${summary.totalQuestions} Answered</div>
        </div>
      </div>

      <div class="subtab-bar">
        ${CONTENT.labSections
          .map((s) => {
            const stat = summary.perSection[s.id];
            const badgeText = stat.checked ? `${stat.earned}/${stat.max} pts` : `${stat.answered}/${stat.total} picked`;
            const badgeClass = stat.checked ? (stat.earned >= stat.max * 0.8 ? 'pill-green' : 'pill-amber') : 'pill-muted';
            return `
            <button class="subtab-card ${appState.activeLab === s.id ? 'active' : ''}" data-lab-sec="${s.id}">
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
            <p class="card-subtitle">${esc(sec.desc)} — Click your choice for each scenario, then click <strong>Check ${esc(sec.shortTitle)}</strong> below.</p>
          </div>
          <span class="pill ${isChecked ? 'pill-teal' : 'pill-muted'}">${isChecked ? `Scored: ${secStat.earned} / ${secStat.max} pts` : `${secStat.answered} / ${secStat.total} Answered`}</span>
        </div>
      </div>

      ${sec.questions
        .map((q) => {
          const sel = st.labAnswers[q.id];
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
          <button class="btn btn-primary" id="grade-all-labs-btn">Grade All 20 Lab Questions</button>
        </div>
      </div>
    `;
  }

  function wireLabEvents(root) {
    const st = appState.serverData.state;

    root.querySelectorAll('[data-lab-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.activeLab = btn.dataset.labSec;
        renderMain();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    root.querySelectorAll('[data-lab-q]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const qid = btn.dataset.labQ;
        const idx = Number(btn.dataset.optIdx);
        st.labAnswers[qid] = idx;
        renderMain();
        updateProgressWidgets();
        await saveLabState();
      });
    });

    root.querySelector('#check-this-lab-btn')?.addEventListener('click', async () => {
      st.labCheckedSections[appState.activeLab] = true;
      await saveLabState();
      renderMain();
      updateProgressWidgets();
      const s = computeLabSummary().perSection[appState.activeLab];
      toast(`Checked! Score on this section: ${s.earned} / ${s.max} pts`);
    });

    root.querySelector('#grade-all-labs-btn')?.addEventListener('click', async () => {
      CONTENT.labSections.forEach((s) => {
        st.labCheckedSections[s.id] = true;
      });
      await saveLabState();
      renderMain();
      updateProgressWidgets();
      const sum = computeLabSummary();
      toast(`Lab Graded: ${sum.totalEarned} / 100 pts ${sum.totalEarned >= 80 ? '— GATE PASSED!' : '— Review explanations & retry missed!'}`);
    });

    root.querySelector('#retry-missed-lab-btn')?.addEventListener('click', async () => {
      let cleared = 0;
      getAllLabQuestions().forEach((q) => {
        if (st.labAnswers[q.id] !== q.correctIndex) {
          delete st.labAnswers[q.id];
          cleared++;
        }
      });
      st.labCheckedSections = {};
      await saveLabState();
      renderMain();
      updateProgressWidgets();
      toast(cleared > 0 ? `Cleared ${cleared} missed/unanswered question(s) for retry!` : 'All 20 questions are already correct!');
    });

    root.querySelector('#reset-all-lab-btn')?.addEventListener('click', async () => {
      if (!confirm('Reset all 20 Hands-On Lab multiple-choice answers?')) return;
      const res = await api('/api/reset/lab', { method: 'POST' });
      appState.serverData.state = res.state;
      renderMain();
      updateProgressWidgets();
      toast('Hands-On Lab reset.');
    });
  }

  async function saveLabState() {
    const st = appState.serverData.state;
    const sum = computeLabSummary();
    st.labScore = sum.anyChecked ? sum.totalEarned : null;
    const details = getAllLabQuestions().map((q) => {
      const sel = st.labAnswers[q.id];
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
        labAnswers: st.labAnswers,
        labCheckedSections: st.labCheckedSections,
        labScore: st.labScore,
        details,
      }),
    });
    setSyncState('ok', 'Synced');
  }

  // ===== View 3: 🔍 FARM FIELD KIT (Go To Any SPSE Farm & Inspect Safely!) =====
  function buildFarmKitData(fk) {
    const web = cleanUrl(fk.webUrl);
    let origin = web;
    try {
      origin = new URL(web).origin;
    } catch {
      origin = web;
    }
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

  function renderFarmKit() {
    const fk = appState.serverData.state.farmKit;
    const checks = Array.isArray(fk.auditChecks) ? fk.auditChecks : [];

    return `
      <div class="hero-banner">
        <div>
          <span class="pill pill-green">🛡️ 100% Read-Only REST API · Works On ANY SharePoint Server SE Farm</span>
          <h2>Portable SPSE Farm Field Kit</h2>
          <p>Enter ANY SharePoint Server Subscription Edition site URL &amp; list name below to generate ready-to-copy <strong>full URLs</strong> (no placeholders!) — also auto-fills every Lesson chapter's "Check On Any Farm" box locally.</p>
        </div>
      </div>

      <div class="card">
        <div class="card-header" style="margin-bottom:4px">
          <div>
            <h3 class="card-title">Target Farm Configuration (Updates Every Command Live)</h3>
            <p class="card-subtitle">Saved locally in your workspace only — nothing is ever sent to your SharePoint server.</p>
          </div>
          <span class="pill pill-teal">Live Generator</span>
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

  function wireFarmKitEvents(root) {
    const fk = appState.serverData.state.farmKit;

    function wireCopyButtons(scope) {
      scope.querySelectorAll('[data-kit-copy]').forEach((btn) => {
        btn.addEventListener('click', () => copyText(btn.dataset.kitCopy, btn.dataset.kitLabel));
      });
    }

    wireCopyButtons(root);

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

  // ===== View 4: Mastery Gate Test (v2 — Section A: 10 Auto-Graded MCQ [60 pts] + Section B: 4 Short Admin Scenarios [40 pts]) =====
  function renderExam() {
    const st = appState.serverData.state;
    const labSum = computeLabSummary();
    const examStat = countExamDone();
    const submitted = !!st.examMcqSubmitted;
    const mcqScore = st.examMcqScore ?? 0;

    return `
      <div class="hero-banner">
        <div>
          <span class="pill pill-amber">Mastery Gate · >= 80% on Lab AND >= 80% on Test Unlocks Module 2</span>
          <h2>Module 1 — Mastery Gate Exam (100 Points)</h2>
          <p><strong>Section A (60 pts):</strong> 10 multiple-choice questions graded instantly on submit. <strong>Section B (40 pts):</strong> 4 short real-world admin scenarios reviewed by your mentor.</p>
        </div>
        <div style="text-align:right">
          <div style="font-size:22px; font-weight:800; color:var(--primary)">${submitted ? `${mcqScore}/60 + Sec B` : `${examStat.totalDone} / 14`}</div>
          <div style="font-size:12px; color:var(--text-muted)">${submitted ? 'Section A Auto-Graded' : 'Items Answered'}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header" style="margin-bottom:6px">
          <div>
            <h3 class="card-title">Module 1 Unlock Readiness</h3>
            <p class="card-subtitle">When Section A is submitted and Section B is filled, copy the prompt below and send it in chat to unlock Module 2!</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <button class="btn btn-secondary btn-sm" id="download-report-btn">⬇️ Download Report (.md)</button>
            <button class="btn btn-primary btn-sm" id="copy-grade-prompt-btn">📋 Copy Mentor Grading Prompt</button>
          </div>
        </div>
        <div class="readiness-grid">
          <div class="readiness-box">
            <span class="gate-mini-label">Hands-On Lab (MCQ — 100 pts)</span>
            <strong style="font-size:16px; color:${labSum.totalEarned >= 80 ? 'var(--green)' : 'var(--amber)'}">${labSum.totalEarned} / 100 ${labSum.totalEarned >= 80 ? '✓' : ''}</strong>
          </div>
          <div class="readiness-box">
            <span class="gate-mini-label">Exam Section A (Auto — 60 pts)</span>
            <strong style="font-size:16px; color:${submitted && mcqScore >= 48 ? 'var(--green)' : 'var(--primary)'}">${submitted ? `${mcqScore} / 60` : `${examStat.mcqCount} / 10 Picked`}</strong>
          </div>
          <div class="readiness-box">
            <span class="gate-mini-label">Exam Section B (Scenarios — 40 pts)</span>
            <strong style="font-size:16px">${examStat.scCount} / 4 Answered</strong>
          </div>
        </div>
      </div>

      <h3 style="margin:22px 0 10px">Section A — Core Mastery Multiple Choice (10 Questions · 60 Points)</h3>
      ${CONTENT.examMcq
        .map((q) => {
          const sel = st.examMcqAnswers[q.id];
          const isRight = submitted && sel === q.correctIndex;
          const isWrong = submitted && sel !== undefined && sel !== q.correctIndex;
          return `
          <div class="mcq-card ${isRight ? 'card-pass' : isWrong ? 'card-fail' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px">
              <strong>${esc(q.id)}</strong>
              <span class="pill ${isRight ? 'pill-green' : isWrong ? 'pill-red' : 'pill-muted'}">
                ${submitted ? (isRight ? '✓ 6/6 pts' : '✕ 0/6 pts') : '6 pts'}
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

      <h3 style="margin:26px 0 10px">Section B — Short Real-World Farm Scenarios (4 Questions · 40 Points)</h3>
      ${CONTENT.examScenarios
        .map(
          (s) => `
        <div class="mcq-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px">
            <strong>${esc(s.num)} · ${esc(s.title)}</strong>
            <span class="pill pill-teal">${s.pts} pts</span>
          </div>
          <p style="margin:0 0 10px; color:var(--text-secondary)">${fmtInline(s.prompt)}</p>
          <textarea class="input-area" rows="3" data-exam-sc="${s.key}" placeholder="Write a clear, concise 2–4 sentence answer in your own words...">${esc(st.examScenarios[s.key])}</textarea>
        </div>`
        )
        .join('')}

      <div class="lab-action-bar">
        <button class="btn btn-ghost btn-sm" id="reset-exam-btn">Reset Exam</button>
        <div style="display:flex; gap:8px; flex-wrap:wrap">
          <button class="btn btn-secondary" id="save-exam-btn">Save Draft</button>
          <button class="btn btn-primary" id="submit-exam-btn">✓ Submit Exam &amp; Grade Section A</button>
        </div>
      </div>
    `;
  }

  function wireExamEvents(root) {
    const st = appState.serverData.state;

    root.querySelectorAll('[data-exam-q]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        st.examMcqAnswers[btn.dataset.examQ] = Number(btn.dataset.optIdx);
        renderMain();
        updateProgressWidgets();
        await saveExamState(false);
      });
    });

    root.querySelectorAll('[data-exam-sc]').forEach((ta) => {
      ta.addEventListener('input', () => {
        st.examScenarios[ta.dataset.examSc] = ta.value;
        setSyncState('saving', 'Saving...');
        clearTimeout(appState.saveTimer);
        appState.saveTimer = setTimeout(() => saveExamState(false), 650);
      });
    });

    root.querySelector('#save-exam-btn')?.addEventListener('click', async () => {
      await saveExamState(false);
      toast('Saved exam draft to submissions/test-answers.md');
    });

    root.querySelector('#submit-exam-btn')?.addEventListener('click', async () => {
      await saveExamState(true);
      renderMain();
      updateProgressWidgets();
      toast(`Section A Graded: ${st.examMcqScore} / 60 pts! Copy the grading prompt to grade Section B.`);
    });

    root.querySelector('#download-report-btn')?.addEventListener('click', async () => {
      await saveExamState(st.examMcqSubmitted);
      downloadSubmissionReport();
    });

    root.querySelector('#copy-grade-prompt-btn')?.addEventListener('click', async () => {
      await saveExamState(st.examMcqSubmitted);
      await copyText(
        'Grade my Module 1 (v2) Hands-On Lab and Mastery Gate Exam — check if I passed >= 80% to unlock Module 2!',
        'Mentor Grading Prompt'
      );
    });

    root.querySelector('#reset-exam-btn')?.addEventListener('click', async () => {
      if (!confirm('Reset all Mastery Gate Exam answers?')) return;
      const res = await api('/api/reset/exam', { method: 'POST' });
      appState.serverData.state = res.state;
      renderMain();
      updateProgressWidgets();
      toast('Mastery Exam reset.');
    });
  }

  async function saveExamState(submitNow) {
    const st = appState.serverData.state;
    if (submitNow) st.examMcqSubmitted = true;
    let score = 0;
    const mcqDetails = CONTENT.examMcq.map((q) => {
      const sel = st.examMcqAnswers[q.id];
      const correct = sel === q.correctIndex;
      if (correct) score += q.points;
      return {
        id: q.id,
        selectedLabel: sel !== undefined ? `${LETTERS[sel]}: ${q.options[sel].slice(0, 65)}` : 'Unanswered',
        correct,
      };
    });
    st.examMcqScore = st.examMcqSubmitted ? score : null;

    setSyncState('saving', 'Saving...');
    await api('/api/save/exam', {
      method: 'POST',
      body: JSON.stringify({
        examMcqAnswers: st.examMcqAnswers,
        examMcqSubmitted: st.examMcqSubmitted,
        examMcqScore: st.examMcqScore,
        examScenarios: st.examScenarios,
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
    const unlocked = appState.serverData?.state?.unlockedModules || [1];

    return `
      <div class="hero-banner">
        <div>
          <span class="pill pill-teal">Zero to Enterprise Architect</span>
          <h2>10-Module SPSE SPFx Mastery Roadmap</h2>
          <p>Pass each module's Mastery Gate (>= 80% on Hands-On Lab AND >= 80% on Mastery Test) to unlock the next level.</p>
        </div>
      </div>

      <div class="roadmap-grid">
        ${CONTENT.modules
          .map((m) => {
            const isUnlocked = unlocked.includes(m.id);
            return `
            <div class="roadmap-card ${isUnlocked ? 'unlocked' : ''}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px">
                <span class="pill pill-muted">${esc(m.phase)}</span>
                <span class="pill ${isUnlocked ? 'pill-green' : 'pill-muted'}">${isUnlocked ? '● UNLOCKED' : '🔒 LOCKED'}</span>
              </div>
              <h3 style="margin:6px 0 6px; font-size:15.5px">Module ${String(m.id).padStart(2, '0')}: ${esc(m.title)}</h3>
              <p style="margin:0 0 10px; font-size:13px; color:var(--text-secondary)">${esc(m.summary)}</p>
              <ul style="margin:0; padding-left:18px; font-size:12.5px; color:var(--text-muted)">
                ${m.topics.map((t) => `<li>${esc(t)}</li>`).join('')}
              </ul>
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
    openModal(`
      <div class="card-header">
        <div>
          <span class="pill pill-muted">🔒 Locked Module Preview · ${esc(m.phase)}</span>
          <h2 class="card-title" style="margin-top:8px; font-size:20px">Module ${String(m.id).padStart(2, '0')}: ${esc(m.title)}</h2>
        </div>
        <button class="icon-btn" data-close-modal aria-label="Close">✕</button>
      </div>
      <p style="color:var(--text-secondary)">${esc(m.summary)}</p>
      <h4 style="margin:14px 0 8px">What You Will Master Here</h4>
      <ul style="color:var(--text-secondary); padding-left:20px">
        ${m.topics.map((t) => `<li style="margin-bottom:6px">${esc(t)}</li>`).join('')}
      </ul>
      <div class="callout callout-amber">
        <strong>How to Unlock Module ${m.id}</strong>
        <p>Pass every prerequisite module with <strong>>= 80% on the Hands-On Lab AND >= 80% on the Mastery Gate Exam</strong>, then ask your mentor in chat to grade and unlock the next module!</p>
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
      if (!res.ok || !ct.includes('application/json')) {
        throw new Error('Static host mode');
      }
      appState.storageMode = 'local';
      appState.serverData = await res.json();
      setSyncState('ok', 'Synced');
      renderAll();
    } catch {
      appState.storageMode = 'browser';
      appState.serverData = {
        version: '2.0',
        mode: 'static',
        state: loadBrowserState(),
      };
      setSyncState('ok', 'Browser Saved');
      renderAll();
    }
  }

  init();
})();
