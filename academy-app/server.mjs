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

const M1_SUBMISSIONS = path.join(ROOT_DIR, 'modules', 'module-01-spse-and-spfx-foundations', 'submissions');
const LAB_MD_FILE = path.join(M1_SUBMISSIONS, 'lab-v2-answers.md');
const TEST_MD_FILE = path.join(M1_SUBMISSIONS, 'test-answers.md');

const DEFAULT_STATE = {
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
  examScenarios: {
    s1: '',
    s2: '',
    s3: '',
    s4: '',
  },
  farmKit: {
    webUrl: 'https://spse-test.company.local/sites/it',
    listTitle: 'Announcements',
    filterField: 'Status',
    filterValue: 'Active',
    auditChecks: [],
  },
  lastUpdated: null,
};

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function readState() {
  ensureDir(DATA_DIR);
  if (!fs.existsSync(STATE_FILE)) {
    return structuredClone(DEFAULT_STATE);
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      examScenarios: { ...structuredClone(DEFAULT_STATE.examScenarios), ...(parsed.examScenarios || {}) },
      farmKit: { ...structuredClone(DEFAULT_STATE.farmKit), ...(parsed.farmKit || {}) },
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

function renderLabMarkdown(state, details = []) {
  const scoreLine =
    state.labScore !== null && state.labScore !== undefined
      ? `**Auto-Graded Score:** ${state.labScore} / 100 (${state.labScore >= 80 ? 'PASS >= 80%' : 'BELOW 80% — RETRY RECOMMENDED'})`
      : '**Auto-Graded Score:** In progress (not yet checked)';

  let md = '# Module 1 (v2) — Hands-On Lab Submission (Multiple Choice)\n\n';
  md += `${scoreLine}\n`;
  md += `**Last Saved:** ${state.lastUpdated || new Date().toISOString()}\n\n---\n\n`;

  if (Array.isArray(details) && details.length > 0) {
    details.forEach((d) => {
      md += `- **${d.id} (${d.section}):** Selected \`${d.selectedLabel || 'Unanswered'}\` — ${d.correct ? 'CORRECT' : 'INCORRECT'} (${d.pointsEarned}/${d.points} pts)\n`;
    });
  } else {
    const keys = Object.keys(state.labAnswers || {});
    md += `Answered ${keys.length} / 20 questions.\n`;
  }
  return md;
}

function renderExamMarkdown(state, mcqDetails = []) {
  const safe = (v) => (v && String(v).trim() ? String(v).trim() : '> (Not answered yet)');
  const mcqScoreLine =
    state.examMcqScore !== null && state.examMcqScore !== undefined
      ? `**Section A (Multiple Choice — Auto-Graded):** ${state.examMcqScore} / 60 points`
      : '**Section A (Multiple Choice — Auto-Graded):** Not yet submitted';

  let md = '# Module 1 (v2) — Mastery Gate Exam Submission\n\n';
  md += `${mcqScoreLine}\n`;
  md += '**Section B (Short Farm Scenarios — Mentor Graded):** Pending review (40 points)\n';
  md += `**Last Saved:** ${state.lastUpdated || new Date().toISOString()}\n\n---\n\n`;

  md += '## Section A: Multiple-Choice Core Mastery (60 Points)\n\n';
  if (Array.isArray(mcqDetails) && mcqDetails.length > 0) {
    mcqDetails.forEach((d) => {
      md += `- **${d.id}:** Selected \`${d.selectedLabel || 'Unanswered'}\` — ${d.correct ? 'CORRECT (6/6)' : 'INCORRECT (0/6)'}\n`;
    });
  } else {
    md += `Answered ${Object.keys(state.examMcqAnswers || {}).length} / 10 Section A questions.\n`;
  }

  md += '\n---\n\n## Section B: Short Real-World Farm Scenarios (40 Points — 10 pts each)\n\n';
  md += `### S1 — New Farm First-Day Audit (Read-Only Checks on \`https://spse-qa.corp.local/sites/ops\`)\n${safe(state.examScenarios?.s1)}\n\n`;
  md += `### S2 — Rejecting a Broken Vendor Package (SPFx 1.18.2 / React 17 / Fluent v8 / MSGraphClient)\n${safe(state.examScenarios?.s2)}\n\n`;
  md += `### S3 — Safe Preview Without App Catalog Upload\n${safe(state.examScenarios?.s3)}\n\n`;
  md += `### S4 — Security Context (Restricted HR Salary List) & App Catalog Governance (\`/sites/legal\`)\n${safe(state.examScenarios?.s4)}\n`;
  return md;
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
        version: '2.0',
        workspace: ROOT_DIR,
        nodeVersion: process.version,
        state: readState(),
      });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/save/lesson') {
      const body = await readJsonBody(req);
      const state = readState();
      if (Array.isArray(body.completedChapters)) state.completedChapters = body.completedChapters;
      if (body.chapterQuizAnswers && typeof body.chapterQuizAnswers === 'object') {
        state.chapterQuizAnswers = body.chapterQuizAnswers;
      }
      writeState(state);
      sendJson(res, 200, { ok: true, lastUpdated: state.lastUpdated });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/save/lab') {
      const body = await readJsonBody(req);
      const state = readState();
      if (body.labAnswers && typeof body.labAnswers === 'object') state.labAnswers = body.labAnswers;
      if (body.labCheckedSections && typeof body.labCheckedSections === 'object') {
        state.labCheckedSections = body.labCheckedSections;
      }
      if (typeof body.labScore === 'number' || body.labScore === null) state.labScore = body.labScore;
      writeState(state);
      ensureDir(M1_SUBMISSIONS);
      fs.writeFileSync(LAB_MD_FILE, renderLabMarkdown(state, body.details), 'utf8');
      sendJson(res, 200, { ok: true, savedPath: LAB_MD_FILE, lastUpdated: state.lastUpdated });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/save/exam') {
      const body = await readJsonBody(req);
      const state = readState();
      if (body.examMcqAnswers && typeof body.examMcqAnswers === 'object') state.examMcqAnswers = body.examMcqAnswers;
      if (typeof body.examMcqSubmitted === 'boolean') state.examMcqSubmitted = body.examMcqSubmitted;
      if (typeof body.examMcqScore === 'number' || body.examMcqScore === null) state.examMcqScore = body.examMcqScore;
      if (body.examScenarios && typeof body.examScenarios === 'object') {
        state.examScenarios = { ...state.examScenarios, ...body.examScenarios };
      }
      writeState(state);
      ensureDir(M1_SUBMISSIONS);
      fs.writeFileSync(TEST_MD_FILE, renderExamMarkdown(state, body.mcqDetails), 'utf8');
      sendJson(res, 200, { ok: true, savedPath: TEST_MD_FILE, lastUpdated: state.lastUpdated });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/save/farmkit') {
      const body = await readJsonBody(req);
      const state = readState();
      if (body.farmKit && typeof body.farmKit === 'object') {
        state.farmKit = { ...state.farmKit, ...body.farmKit };
      }
      writeState(state);
      sendJson(res, 200, { ok: true, lastUpdated: state.lastUpdated });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/reset/lab') {
      const state = readState();
      state.labAnswers = {};
      state.labCheckedSections = {};
      state.labScore = null;
      writeState(state);
      sendJson(res, 200, { ok: true, state });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/reset/exam') {
      const state = readState();
      state.examMcqAnswers = {};
      state.examMcqSubmitted = false;
      state.examMcqScore = null;
      state.examScenarios = { s1: '', s2: '', s3: '', s4: '' };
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
  console.log(`\n  SPFx Mastery Academy v2 (SPSE Admin-to-Expert Edition) running at:`);
  console.log(`  http://${HOST}:${PORT}\n`);
  console.log(`  Workspace synced: ${ROOT_DIR}`);
  console.log(`  Press Ctrl+C to stop.\n`);
});
