# SPFx Mastery Academy v2 — SharePoint Server Subscription Edition (SPSE)

![Status: In Development](https://img.shields.io/badge/Status-In%20Development-d97706?style=flat-square)
![Content: AI-Generated](https://img.shields.io/badge/Content-AI--Generated-0078d4?style=flat-square)
![Reviewed by: Felipe Coutinho Ferrezin](https://img.shields.io/badge/Reviewed%20by-Felipe%20Coutinho%20Ferrezin-03787c?style=flat-square)
![Active Branch: dev](https://img.shields.io/badge/Active%20Branch-dev-0f9d58?style=flat-square)

> **Notice — AI-Generated & In Development:**
> This project is **AI-generated and reviewed by Felipe Coutinho Ferrezin**. It is actively **in development**, with continuous content, lab, and UX improvements delivered in each update on the `dev` branch before being promoted to `main`.

**Live Interactive Training App (GitHub Pages):** https://felipeisenglish-hash.github.io/spfx-spse-mastery/

An interactive, zero-dependency, **Admin-to-Expert** training platform for mastering the **SharePoint Framework (SPFx v1.4.1 / v1.5)** on **SharePoint Server Subscription Edition (SPSE)**.

Designed specifically for **SharePoint Administrators and beginners entering SPFx for the first time**, with plain-English explanations, Admin analogies, concrete examples, **100% multiple-choice hands-on labs**, **review questions in every chapter**, and a portable **Read-Only Farm Field Kit** you can use on any SPSE farm.

---

## Key Features

- **Admin-First Interactive Lessons:** Connects every SPFx concept to SharePoint Admin fundamentals (Farm -> Web App -> Site Collection `site` -> Site `web` -> Lists, Classic vs. Modern, `.wsp` vs. `.sppkg`, App Catalogs) with **3 review questions at the end of every chapter** (18 checks in Module 1).
- **100% Multiple-Choice Hands-On Lab (Module 1):** 20 real-world scenario challenges across Architecture Triage, `.sppkg` / Manifest Auditing, and Live-Farm REST Checks with instant scoring & explanations.
- **Portable Farm Field Kit (100% Read-Only):** Enter *any* SPSE site URL and list name to generate ready-to-copy read-only browser REST URLs, F12 console inspectors, `Get-SP*` PowerShell audit commands, and an offline `.sppkg` -> `.zip` vendor audit checklist.
- **Strict Mastery Gate (>= 80%):** Unlock each next module in the 10-module roadmap by passing the Hands-On Lab (>= 80%) and Mastery Gate Exam (>= 80%).
- **Dual-Mode Architecture:**
  - **GitHub Pages (Static Web):** Runs straight in any browser with automatic `localStorage` persistence and 1-click Markdown submission export.
  - **Local Node.js Mode:** Zero npm dependencies — syncs directly to your local Markdown workspace files.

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

1. Every URL and PowerShell command in the **Farm Field Kit** is strictly **read-only (`GET` / `Get-SP*`)**.
2. Inspect `.sppkg` files offline (rename `.sppkg` -> `.zip`) before approving App Catalog uploads.
3. Hosted Workbench (`/_layouts/15/workbench.aspx`) streams local code strictly inside your own browser tab with zero server footprint.
