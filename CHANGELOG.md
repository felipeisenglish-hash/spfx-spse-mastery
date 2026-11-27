# Changelog — SPFx Mastery Academy (SPSE Edition)

All notable curriculum, lab, and UX improvements are documented here.
Content is **AI-generated and reviewed by Felipe Coutinho Ferrezin**, developed on the `dev` branch, and promoted to `main` after live farm validation.

---

## [v2.2 — dev] - 2026-11-27 *(In Development — Pending Validation for Promotion to `main`)*

### Changed (Responsive UX & Wide-Monitor Readability)
- **Adaptive Monitor Layout:** Removed the fixed `1160px` centered cap so the workspace scales fluidly across laptop (`1280px`), Full HD (`1920px`), and ultrawide monitors without large empty side margins.
- **Left-Docked Chapters Menu:** Aligned the Chapters rail flush left next to the sidebar (`clamp(248px, 18vw, 310px)`) and enabled full readable chapter titles instead of ellipsized truncation.
- **Readable Table Columns (e.g., Chapter 4 `PURPOSE`):** Enabled clean URL wrapping inside table `<code>` elements and gave 4-column lesson description columns generous width (`min-width: 280px; width: 34%`) so text never squeezes into narrow 2-word lines.
- **Responsive Multi-Column Grids:** Upgraded Farm Field Kit and Roadmap card grids to `auto-fit` cleanly on wide displays.

---

## [v2.1] - 2026-11-27 *(Released on `main`)*

### Changed & Fixed (Validated on Real SPSE Farm)
- **Replaced Deprecated `_spPageContextInfo` with Pure SharePoint REST API v1 (`GET`):** Removed all `_spPageContextInfo` console snippets and brittle `.CanvasZone` DOM checks (which fail on Modern SPSE pages) across all 6 Lesson chapters, Farm Field Kit, Lab 1C, Mastery Exam, and Markdown docs.
- **Removed `/_vti_pvt/service.cnf` Legacy Checks:** Replaced with validated read-only SharePoint REST API v1 endpoints (`/_api/web`, `/_api/site`, `/_api/web/currentuser`, `/_api/web/lists`, and `/items`).
- **Full-URL Zero-Placeholder Experience:** Eliminated `<webUrl>`, `<your-spse-site>`, and `<site>` placeholders across lessons and docs so examples never break when pasted into a browser. Setting your site URL once in **Farm Field Kit** now dynamically auto-fills every Lesson chapter's "Check On Any SPSE Farm" box locally.
- **Optional Server-Side Admin Reference:** Moved read-only `Get-SP*` SharePoint Management Shell commands into a collapsible optional drawer inside Farm Field Kit so all primary checks stay 100% browser REST API.
- **Added Educational Contrast Notes:** Explicitly explained *why* `_spPageContextInfo` fails on Modern SPSE pages and why `$filter` requires SharePoint **Internal Column Names** (and indexed columns on lists > 5,000 items).

### Added (Governance, Attribution & Transparency)
- **Dedicated Changelog / What's New Section:** Added `CHANGELOG.md`, a dedicated Changelog section inside the web app's **Roadmap** tab, and a 1-click **View Changes** button in the top notice bar.
- **`dev` Branch Workflow:** Isolated all active improvements on `dev` so `main` remains untouched until validated and approved.
- **Attribution & Development Tags:** Added `AI-Generated · Reviewed by Felipe Coutinho Ferrezin` and `In Development` tags across the web app UI, `README.md`, `package.json`, and GitHub repository topics.
- **Strict `.env` & Secrets Protection:** Hardened `.gitignore` to strictly exclude `.env`, `.env.*`, `*.env`, certificates/keys, credentials, and local runtime state (`academy-app/data/`).

---

## [v2.0] - 2026-11-26 *(Initial GitHub Release on `main`)*

### Added
- **Admin-First Module 1 Curriculum:** Plain-English explanations with Purpose, SharePoint Admin Analogies, Real-World Examples, Interactive Object Hierarchy Explorer, Interactive SPFx File Tree Explorer, and **3 Review Questions in every chapter** (18 checks total).
- **100% Multiple-Choice Hands-On Lab:** 20 practical scenario challenges across Lab 1A (Architecture Triage), Lab 1B (Config & `.sppkg` Audit), and Lab 1C (Farm Checks & REST Lab) with instant scoring and explanations.
- **Portable Farm Field Kit & Offline `.sppkg` Audit Checklist:** Live read-only REST URL generator with OData single-quote doubling & `%20` URL encoding plus a 6-step offline `.sppkg` -> `.zip` checklist.
- **Mastery Gate Exam & Dual-Mode Hosting:** 10 auto-graded MCQs (60 pts) + 4 short real-world scenarios (40 pts), Download Report (`.md`), GitHub Pages `localStorage` fallback + local Node.js workspace sync, Light/Dark mode, and GitHub Actions Pages auto-deployment.
