#!/usr/bin/env node
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const STATE_FILE = path.join(DATA_DIR, 'user-state-v2.json');

const MODULE_SUBMISSION_DIRS = {
  1: path.join(ROOT_DIR, 'modules', 'module-01-spse-and-spfx-foundations', 'submissions'),
  2: path.join(ROOT_DIR, 'modules', 'module-02-js-and-typescript-for-spse', 'submissions'),
};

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

const DEFAULT_STATE = {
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

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function readState() {
  ensureDir(DATA_DIR);
  if (!fs.existsSync(STATE_FILE)) return structuredClone(DEFAULT_STATE);
  try {
    const parsed = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      moduleProgress: { ...(parsed.moduleProgress || {}) },
      examScenarios: { ...structuredClone(DEFAULT_STATE.examScenarios), ...(parsed.examScenarios || {}) },
      farmKit: {
        ...structuredClone(DEFAULT_STATE.farmKit),
        ...(parsed.farmKit || {}),
        mod2: {
          ...structuredClone(DEFAULT_STATE.farmKit.mod2),
          ...(parsed.farmKit?.mod2 || {}),
        },
      },
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function writeState(state) {
  ensureDir(DATA_DIR);
  state.lastUpdated = new Date().toISOString();
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf8');
}

function getTargetProgress(state, moduleId) {
  const id = Number(moduleId || 1);
  if (id === 1) return state;
  const key = String(id);
  if (!state.moduleProgress[key]) {
    state.moduleProgress[key] = createEmptyModProgress();
  }
  return state.moduleProgress[key];
}

function renderLabMarkdown(moduleId, modState, lastUpdated, details = []) {
  const scoreLine =
    modState.labScore !== null && modState.labScore !== undefined
      ? `**Auto-Graded Score:** ${modState.labScore} / 100 (${modState.labScore >= 60 ? 'PASS >= 60%' : 'BELOW 60% — RETRY RECOMMENDED'})`
      : '**Auto-Graded Score:** In progress';

  let md = `# Module ${moduleId} — Hands-On Lab Submission (Multiple Choice)\n\n`;
  md += `${scoreLine}\n**Last Saved:** ${lastUpdated || new Date().toISOString()}\n\n---\n\n`;
  if (Array.isArray(details) && details.length > 0) {
    details.forEach((d) => {
      md += `- **${d.id} (${d.section}):** Selected \`${d.selectedLabel || 'Unanswered'}\` — ${d.correct ? 'CORRECT' : 'INCORRECT'} (${d.pointsEarned}/${d.points} pts)\n`;
    });
  } else {
    md += `Answered ${Object.keys(modState.labAnswers || {}).length} questions.\n`;
  }
  return md;
}

function renderExamMarkdown(moduleId, modState, lastUpdated, mcqDetails = []) {
  const safe = (v) => (v && String(v).trim() ? String(v).trim() : '> (Not answered yet)');
  const mcqScoreLine =
    modState.examMcqScore !== null && modState.examMcqScore !== undefined
      ? `**Section A (Multiple Choice — Auto-Graded):** ${modState.examMcqScore} / 60 points (${modState.examMcqScore >= 36 ? 'PASS >= 60%' : 'BELOW 60%'})`
      : '**Section A (Multiple Choice — Auto-Graded):** Not yet submitted';

  let md = `# Module ${moduleId} — Mastery Gate Exam Submission\n\n`;
  md += `${mcqScoreLine}\n**Last Saved:** ${lastUpdated || new Date().toISOString()}\n\n---\n\n`;
  md += '## Section A: Multiple-Choice Core Mastery (60 Points)\n\n';
  if (Array.isArray(mcqDetails) && mcqDetails.length > 0) {
    mcqDetails.forEach((d) => {
      md += `- **${d.id}:** Selected \`${d.selectedLabel || 'Unanswered'}\` — ${d.correct ? 'CORRECT (6/6)' : 'INCORRECT (0/6)'}\n`;
    });
  }
  md += '\n---\n\n## Section B: Short Real-World Scenarios (40 Points — Optional Self-Practice / Review)\n\n';
  ['s1', 's2', 's3', 's4'].forEach((k, idx) => {
    md += `### S${idx + 1}\n${safe(modState.examScenarios?.[k])}\n\n`;
  });
  return md;
}

function writeSubmissionFile(moduleId, filename, content) {
  const dir = MODULE_SUBMISSION_DIRS[Number(moduleId)];
  if (!dir) return null;
  ensureDir(dir);
  const full = path.join(dir, filename);
  fs.writeFileSync(full, content, 'utf8');
  return full;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1024 * 1024) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(data));
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

function serveStatic(reqPath, res) {
  const cleanPath = reqPath === '/' ? '/index.html' : reqPath;
  const resolved = path.resolve(PUBLIC_DIR, `.${cleanPath}`);
  if (!resolved.startsWith(PUBLIC_DIR) || !fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(resolved).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  fs.createReadStream(resolved).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  try {
    if (req.method === 'GET' && pathname === '/api/state') {
      sendJson(res, 200, {
        version: '2.3',
        workspace: ROOT_DIR,
        nodeVersion: process.version,
        state: readState(),
      });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/save/unlocks') {
      const body = await readJsonBody(req);
      const state = readState();
      if (Array.isArray(body.unlockedModules)) {
        const clean = [...new Set([1, 2, ...body.unlockedModules.map(Number)].filter((n) => n >= 1 && n <= 10))].sort((a, b) => a - b);
        state.unlockedModules = clean;
      }
      writeState(state);
      sendJson(res, 200, { ok: true, unlockedModules: state.unlockedModules, lastUpdated: state.lastUpdated });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/save/lesson') {
      const body = await readJsonBody(req);
      const state = readState();
      const target = getTargetProgress(state, body.moduleId || 1);
      if (Array.isArray(body.completedChapters)) target.completedChapters = body.completedChapters;
      if (body.chapterQuizAnswers && typeof body.chapterQuizAnswers === 'object') {
        target.chapterQuizAnswers = body.chapterQuizAnswers;
      }
      if (Array.isArray(body.unlockedModules)) state.unlockedModules = body.unlockedModules;
      writeState(state);
      sendJson(res, 200, { ok: true, lastUpdated: state.lastUpdated });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/save/lab') {
      const body = await readJsonBody(req);
      const state = readState();
      const modId = Number(body.moduleId || 1);
      const target = getTargetProgress(state, modId);
      if (body.labAnswers && typeof body.labAnswers === 'object') target.labAnswers = body.labAnswers;
      if (body.labCheckedSections && typeof body.labCheckedSections === 'object') {
        target.labCheckedSections = body.labCheckedSections;
      }
      if (typeof body.labScore === 'number' || body.labScore === null) target.labScore = body.labScore;
      if (Array.isArray(body.unlockedModules)) state.unlockedModules = body.unlockedModules;
      writeState(state);
      const savedPath = writeSubmissionFile(modId, 'lab-v2-answers.md', renderLabMarkdown(modId, target, state.lastUpdated, body.details));
      sendJson(res, 200, { ok: true, savedPath, lastUpdated: state.lastUpdated });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/save/exam') {
      const body = await readJsonBody(req);
      const state = readState();
      const modId = Number(body.moduleId || 1);
      const target = getTargetProgress(state, modId);
      if (body.examMcqAnswers && typeof body.examMcqAnswers === 'object') target.examMcqAnswers = body.examMcqAnswers;
      if (typeof body.examMcqSubmitted === 'boolean') target.examMcqSubmitted = body.examMcqSubmitted;
      if (typeof body.examMcqScore === 'number' || body.examMcqScore === null) target.examMcqScore = body.examMcqScore;
      if (body.examScenarios && typeof body.examScenarios === 'object') {
        target.examScenarios = { ...(target.examScenarios || {}), ...body.examScenarios };
      }
      if (Array.isArray(body.unlockedModules)) state.unlockedModules = body.unlockedModules;
      writeState(state);
      const savedPath = writeSubmissionFile(modId, 'test-answers.md', renderExamMarkdown(modId, target, state.lastUpdated, body.mcqDetails));
      sendJson(res, 200, { ok: true, savedPath, lastUpdated: state.lastUpdated });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/save/farmkit') {
      const body = await readJsonBody(req);
      const state = readState();
      if (body.farmKit && typeof body.farmKit === 'object') {
        state.farmKit = {
          ...state.farmKit,
          ...body.farmKit,
          mod2: {
            ...(state.farmKit.mod2 || structuredClone(DEFAULT_STATE.farmKit.mod2)),
            ...(body.farmKit.mod2 || {}),
          },
        };
      }
      writeState(state);
      sendJson(res, 200, { ok: true, lastUpdated: state.lastUpdated });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/reset/lab') {
      const body = await readJsonBody(req);
      const state = readState();
      const target = getTargetProgress(state, body.moduleId || 1);
      target.labAnswers = {};
      target.labCheckedSections = {};
      target.labScore = null;
      writeState(state);
      sendJson(res, 200, { ok: true, state });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/reset/exam') {
      const body = await readJsonBody(req);
      const state = readState();
      const target = getTargetProgress(state, body.moduleId || 1);
      target.examMcqAnswers = {};
      target.examMcqSubmitted = false;
      target.examMcqScore = null;
      target.examScenarios = { s1: '', s2: '', s3: '', s4: '' };
      writeState(state);
      sendJson(res, 200, { ok: true, state });
      return;
    }

    if (req.method === 'GET') {
      serveStatic(pathname, res);
      return;
    }

    res.writeHead(404);
    res.end('Not Found');
  } catch (err) {
    sendJson(res, 500, { error: err.message });
  }
});

const PORT = Number(process.env.ACADEMY_PORT || 3777);
const HOST = '127.0.0.1';

server.listen(PORT, HOST, () => {
  console.log(`\n  SPFx Mastery Academy v2.3 (Multi-Module Auto-Unlock Edition) running at:`);
  console.log(`  http://${HOST}:${PORT}\n`);
  console.log(`  Workspace synced: ${ROOT_DIR}`);
  console.log(`  Press Ctrl+C to stop.\n`);
});
