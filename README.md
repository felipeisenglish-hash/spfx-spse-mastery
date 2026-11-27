# SPFx Mastery Academy v2 — SharePoint Server Subscription Edition (SPSE)

![Status: In Development](https://img.shields.io/badge/Status-In%20Development-d97706?style=flat-square)
![Content: AI-Generated](https://img.shields.io/badge/Content-AI--Generated-0078d4?style=flat-square)
![Reviewed by: Felipe Coutinho Ferrezin](https://img.shields.io/badge/Reviewed%20by-Felipe%20Coutinho%20Ferrezin-03787c?style=flat-square)
![Active Branch: dev](https://img.shields.io/badge/Active%20Branch-dev-0f9d58?style=flat-square)

> **Notice — AI-Generated & In Development:**
> This project is **AI-generated and reviewed by Felipe Coutinho Ferrezin**. **Modules 01 & 02 are active and live now**; **Modules 03–10 are still in development**, with continuous content, lab, and UX improvements delivered in each update on `dev` before promotion to `main`.

**Live Interactive Training App (GitHub Pages):** https://felipeisenglish-hash.github.io/spfx-spse-mastery/

An interactive, zero-dependency, **Admin-to-Expert** training platform for mastering the **SharePoint Framework (SPFx v1.4.1 / v1.5)** on **SharePoint Server Subscription Edition (SPSE)**.

Designed specifically for **SharePoint Administrators and beginners entering SPFx for the first time**, with plain-English explanations, Admin analogies, concrete examples, **100% multiple-choice hands-on labs**, **review questions in every chapter**, and a portable **Read-Only Farm Field Kit** you can use on any SPSE farm.

---

## Key Features

- **Admin-First Interactive Lessons:** Connects every SPFx concept to SharePoint Admin fundamentals (Farm -> Web App -> Site Collection `site` -> Site `web` -> Lists, Classic vs. Modern, `.wsp` vs. `.sppkg`, App Catalogs) with **3 review questions at the end of every chapter** (18 checks in Module 1).
- **100% Multiple-Choice Hands-On Lab (Module 1):** 20 real-world scenario challenges across Architecture Triage, `.sppkg` / Manifest Auditing, and Live-Farm REST Checks with instant scoring & explanations.
- **Portable Farm Field Kit (100% Read-Only REST API):** Enter *any* SPSE site URL and list name to generate ready-to-copy **full** read-only SharePoint REST API v1 `GET` URLs (which also auto-fill every Lesson chapter's farm checks locally!), an offline `.sppkg` -> `.zip` vendor audit checklist, and an optional read-only `Get-SP*` server admin reference.
- **Dedicated Changelog / What's New Tracking:** Every version update is documented in [`CHANGELOG.md`](./CHANGELOG.md) and inside the web app's **View Changes** modal & **Roadmap** tab.
- **Simple Automatic Unlock (>= 60%):** Hit at least **60%** on Lesson Review Checks, Hands-On Lab MCQ, and Mastery Gate Exam Section A to unlock the next module automatically — no manual waiting!
- **Dual-Mode Architecture:**
  - **GitHub Pages (Static Web):** Runs straight in any browser with automatic `localStorage` persistence and 1-click Markdown submission export.
  - **Local Node.js Mode:** Zero npm dependencies — syncs directly to your local Markdown workspace files.

---

## Changelog & Recent Updates

> Full history in [`CHANGELOG.md`](./CHANGELOG.md).

### `v2.3` (Current Release on `main`)
- **Simple Automatic `>= 60%` Unlock Engine:** Reaching `>= 60%` across Lesson Review Checks, Hands-On Lab (Multiple Choice), and Mastery Test Section A automatically unlocks the next module in both Local Node and GitHub Pages modes.
- **Module 2 Active & Live (`Modern JS & TypeScript Essentials for SPSE` — 7 Chapters · 21 Checks):** Active right away alongside Module 1! Starts with **Chapter 01: Local Setup (VS Code, Node.js & Running JS/TS)**, plus 6 Admin-to-Developer JS/TS chapters (PowerShell analogies, SPSE TypeScript 2.4/3.x compiler guardrails), 20 Multiple-Choice Hands-On Lab challenges (100 pts), and a 10-question auto-graded Mastery Test (60 pts + optional scenarios).
- **Dedicated Per-Module Field Kit:** Every module now has its own Field Kit with tailored instructions — Module 1 (`Farm Field Kit` for read-only SPSE REST URLs & `.sppkg` audits), Module 2 (`Dev Field Kit` for VS Code, Node.js, PowerShell/`cmd` setup & starter `.js`/`.ts` files), and planned Field Kit blueprints for Modules 3–10.
- **Clear In-Development Status for Modules 03–10:** Added clear `In Dev` badges and status notices across the sidebar, top notice bar, and Roadmap so learners know Modules 01–02 are live while Modules 03–10 are still in development.
- **Multi-Module Progress Persistence:** Upgraded server & browser state to store progress and Field Kit settings independently per module while preserving all Module 1 scores.

### `v2.2` (Released on `main`)
- **Adaptive Wide-Monitor Layout:** Removed the fixed `1160px` centered cap so the workspace adapts fluidly across laptops (`1280px`), Full HD (`1920px`), and ultrawides with zero wasted left margin.
- **Left-Aligned Full-Title Chapters Rail:** Positioned the Chapters menu flush left beside the sidebar (`248px–310px`) with full readable chapter titles.
- **Readable Table Columns & Adaptive Grids:** Wrapped long URL code pills cleanly inside tables, expanded `PURPOSE` columns, and upgraded Farm Field Kit & Roadmap grids to `auto-fit`.

### `v2.1` (Released on `main`)
- **Validated Pure SharePoint REST API v1 (`GET`) Only:** Removed deprecated `_spPageContextInfo`, `.CanvasZone` checks, and `/_vti_pvt/service.cnf` across all Lessons, Farm Field Kit, Lab 1C, and Mastery Test.
- **Full URLs Everywhere + Live Auto-Fill:** Eliminated `<webUrl>` / `<your-spse-site>` placeholders; entering your SPSE site URL once in **Farm Field Kit** auto-fills every Lesson chapter's farm checks locally.
- **Optional Server Admin Drawer:** Tucked read-only `Get-SP*` PowerShell commands into a collapsible optional drawer inside Farm Field Kit.
- **Governance & Transparency:** Added `dev` branch workflow, `AI-Generated · Reviewed by Felipe Coutinho Ferrezin` + `In Development` tags, hardened `.gitignore` against `.env`/secrets, and added this dedicated Changelog section.

### `v2.0` (`main` branch — Initial GitHub Release)
- Admin-first Module 1 curriculum (6 chapters, 18 review checks), 20-question Multiple-Choice Hands-On Lab, Portable Farm Field Kit, Mastery Gate Exam, and GitHub Pages dual-mode hosting.

---

## Run Locally (Zero Dependencies)

Requires **Node.js 18+** (no `npm install` needed!):

```bash
node academy-app/server.mjs
```

Or on Windows, double-click `start-academy.bat` and open **http://127.0.0.1:3777**.

---

## Deploy to GitHub Pages

This repository includes [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml), which automatically publishes `academy-app/public/` to GitHub Pages on every push to `main`.

1. Push this repository to GitHub (`main` branch).
2. In GitHub: **Settings -> Pages -> Source -> GitHub Actions**.
3. Your interactive academy goes live at `https://<your-username>.github.io/<repo-name>/`.

---

## Repository Structure

```text
.
├── .github/workflows/
│   └── deploy-pages.yml             # Automated GitHub Pages deployment
├── academy-app/
│   ├── server.mjs                   # Zero-dependency local Node.js server
│   └── public/                      # Static frontend (GitHub Pages + Local dual-mode)
│       ├── index.html
│       ├── styles.css
│       ├── data-content.js
│       └── app.js
├── modules/
│   └── module-01-spse-and-spfx-foundations/
│       ├── LESSON.md
│       ├── EXERCISES.md
│       ├── TEST.md
│       └── submissions/
├── SYLLABUS.md                      # Complete 10-Module SPSE Roadmap & Compatibility Matrix
├── PROGRESS.md                      # Module progression tracker
├── package.json
└── start-academy.bat
```

---

## Branch & Environment Safety Policy

- **Development Branch (`dev`):** All ongoing updates and improvements are committed to `dev`. The `main` branch remains untouched until changes are reviewed and merged.
- **No Environment / Secret Uploads:** `.env`, `.env.*`, certificates, credentials, and local runtime state (`academy-app/data/`, local farm URLs, and submissions) are strictly excluded via [`.gitignore`](./.gitignore) and must **never** be committed or uploaded to GitHub.

## Zero-Change Farm Safety Principles

1. Every browser check in the **Farm Field Kit** and Lesson chapters uses validated **read-only SharePoint REST API v1 (`GET`)** full URLs (with optional read-only `Get-SP*` server commands tucked separately).
2. Inspect `.sppkg` files offline (rename `.sppkg` -> `.zip`) before approving App Catalog uploads.
3. Hosted Workbench (`/_layouts/15/workbench.aspx`) streams local code strictly inside your own browser tab with zero server footprint.
