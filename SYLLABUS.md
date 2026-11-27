# Complete Curriculum: Zero to SPFx Expert for SharePoint Server Subscription Edition (SPSE)

## SPSE Platform Reality (Quick Reference)

Before writing a single line of SPFx code, every SPSE expert internalizes how **SharePoint Server Subscription Edition (On-Premises)** differs from **SharePoint Online (Microsoft 365)**. Almost every beginner bug comes from following a SharePoint Online tutorial on an SPSE farm.

| Dimension | SharePoint Server Subscription Edition (SPSE) | SharePoint Online (Microsoft 365) |
| :--- | :--- | :--- |
| **Supported SPFx Versions** | **v1.0 – v1.5** (**v1.4.1** is the universal Yeoman on-prem baseline; updated SPSE 23H1+ supports up to v1.5.x) | Latest (v1.22+ / continuous cloud updates) |
| **Required Node.js (Build)** | **Node.js v8.x (v8.17.0 recommended)** via `nvm-windows` or Docker | Node.js v18 / v20 / v22+ |
| **React Version** | **React 15.6.2** (v1.4.1) / **16.3.2** (v1.5.1) — **Class Components only (NO Hooks)** | React 17 / 18 (Functional Components + Hooks) |
| **TypeScript Version** | **TS 2.4.2** default (up to TS 3.x with community resolution patches) | TS 4.7 / 5.x |
| **UI Component Library** | **Office UI Fabric React v5.x** | Fluent UI React v8 / v9 |
| **Build Toolchain** | Gulp v3 + Webpack v3 (`@microsoft/sp-build-web`) | Heft / Gulp v4 + Webpack v5 |
| **Local Workbench** | **Available** (`https://localhost:4321/temp/workbench.html`) | Removed (Hosted Workbench only) |
| **Hosted Workbench** | Available (e.g., `https://spse-test.company.local/sites/it/_layouts/15/workbench.aspx`) | Available (`/_layouts/15/workbench.aspx`) |
| **Page Support** | Web Parts: **Classic & Modern**; Extensions: **Modern only** | Primarily Modern |
| **Authentication / APIs** | On-prem Auth (NTLM/Kerberos/SAML/OIDC) + **SharePoint REST API v1 (`SPHttpClient`)** + `HttpClient` | Entra ID + `MSGraphClient` + `AadHttpClient` |
| **Cloud-Only Features** | **Not Supported:** MSGraphClient, AadHttpClient, Teams Tabs, Viva ACEs, Form Customizers, Library Components | Supported |
| **Legacy Add-ins Status** | Low-trust SharePoint Add-ins scheduled for disablement (Jan 2027) -> **SPFx is the strategic replacement** | Retired |

---

## The 10-Module Mastery Roadmap

> **Simple Automatic Progression (>= 60%):** Complete each module with at least **60%** on Lesson Review Checks, Hands-On Lab MCQ, and Mastery Test Section A to unlock the next module automatically in the web app.

### Phase 1: Foundations (Runs Immediately on Your Local Machine)

#### Module 1: SharePoint Server SE & SPFx Architecture Fundamentals *(UNLOCKED)*
- SharePoint Server SE hierarchy: Farm -> Web Application -> Site Collection -> Site (Web) -> List/Library -> Item/Document
- Classic vs. Modern pages in SPSE and where SPFx Web Parts vs. Extensions run
- Evolution of SharePoint dev: Farm Solutions -> Sandbox -> Add-ins (retiring Jan 2027) -> Script Editor -> SPFx
- SPSE SPFx version boundaries (v1.4.1 / v1.5) and spotting incompatible SPO tutorials
- Safe zero-impact testing strategy (Local Workbench vs. Hosted Workbench vs. App Catalog)
- Anatomy of an SPFx project (`package.json`, `config.json`, `package-solution.json`, `serve.json`, `manifest.json`)
- Introduction to SharePoint REST API v1 URLs (`/_api/web/...`)
- **Gate:** Architecture Audit + SPFx Config/Manifest Lab + REST URL Builder Code Lab + 10-Question Exam

#### Module 2: Modern JavaScript & TypeScript Essentials for SPSE *(UNLOCKED — Active)*
- Core JS/ES6+: `const`/`let`, arrow functions, destructuring, spread, template literals, `map`/`filter`/`reduce`, ES Modules
- TypeScript from scratch: types, interfaces, classes, access modifiers, generics (`Promise<T>`), enums, null-safety
- **SPSE TS 2.4/3.x Constraints:** Avoiding modern syntax unsupported by legacy SPFx compilers (`?.`, `??`)
- Asynchronous JavaScript: Promises, `async`/`await`, error handling, HTTP status codes
- **Gate:** Build a strongly-typed SharePoint Item Processing Engine (automated tests) + TypeScript Debugging Exam

#### Module 3: SPSE Development Environment, Toolchain & Project Scaffolding *(LOCKED)*
- Why Node v8.17.0 is mandatory for SPFx v1.4.1/v1.5 and how to safely isolate it alongside Node v24 (`nvm-windows` vs. Docker Dev Containers)
- Windows setup pitfalls: PowerShell execution policy, corporate proxies, npm cache, `gulp trust-dev-cert`
- Scaffolding with `@microsoft/generator-sharepoint` targeting *"SharePoint 2019 onwards, including SharePoint Online"*
- Gulp build lifecycle (`gulp serve`, `gulp bundle`, `gulp package-solution`, `gulp clean`), Webpack bundling, and source maps
- Safe preview workflow in Local Workbench & read-only Hosted Workbench (`/_layouts/15/workbench.aspx`)
- **Gate:** Verified SPSE-Compatible Toolchain/Project Blueprint + Build Troubleshooting Exam

---

### Phase 2: Core SPFx Web Part Engineering

#### Module 4: SPFx Web Parts Deep Dive — Lifecycle, Context, Property Pane & Styling *(LOCKED)*
- `BaseClientSideWebPart<TProps>` lifecycle (`onInit`, `render`, `onDispose`, `onAfterResize`)
- Mastering `this.context.pageContext` (web URL, user login/email, culture, legacyPageContext)
- Property Pane architecture: Reactive vs. Non-Reactive (`disableReactivePropertyChanges`), all standard fields, multi-page panes, `onGetErrorMessage` validation, `propertiesMetadata`
- Styling for SPSE: SASS + CSS Modules (`.module.scss`), `:global`, SharePoint Theme Tokens (`"[theme:themePrimary, ...]"`), Classic vs. Modern CSS isolation
- Localization (`loc/` strings & multi-language support)
- **Gate:** Build a Localized, Theme-Aware Enterprise Banner Web Part with Non-Reactive Property Pane + Exam

#### Module 5: React (Class Components) & Office UI Fabric React v5 for SPSE *(LOCKED)*
- React fundamentals from zero, calibrated for **React 15.6.2 / 16.3** (Class Components, JSX/TSX, Props vs. State, `setState`, `this` binding, lifecycle methods — and why Hooks aren't available on SPSE)
- Component composition, lifting state, controlled inputs, clean UI state machines (`loading` / `empty` / `error` / `ready`)
- **Office UI Fabric React v5**: `DetailsList`, `CommandBar`, `Panel`, `Dialog`, `SearchBox`, `Dropdown`, `Spinner`, `MessageBar`, `Persona`, deep imports to prevent bundle bloat
- **Gate:** Build an Interactive Directory/Ticket Explorer Web Part in React + Fabric v5 (Local Workbench + Mock Data) + Exam

---

### Phase 3: Data, Integrations & Extensions on SPSE

#### Module 6: SharePoint Data Access on SPSE — `SPHttpClient`, REST API v1 & PnPjs *(LOCKED)*
- Clean Architecture: Service Abstraction (`IDataService`, `MockDataService`, `SharePointDataService`) switched via `Environment.type`
- SharePoint REST API v1 mastery: `$select`, `$expand` (Lookups & Person fields), `$filter`, `$orderby`, `$top`, pagination (`odata.nextLink`), Attachments, CAML via `GetItems`
- Defending against the **5,000-Item List View Threshold** (indexed columns, selective queries, paging)
- `SPHttpClient`: GET vs. POST/MERGE/DELETE, `X-RequestDigest` automation, `IF-MATCH` ETag concurrency handling
- **PnPjs (v1/v2 SPSE-compatible)**: setup, fluent queries, batching, caching, and TS resolution strategy
- Safe **read-only** testing against company SPSE Hosted Workbench
- **Gate:** Build a Dual-Mode (Mock + Live Read-Only SPSE) Paginated List Dashboard Web Part + Exam

#### Module 7: SPFx Extensions on SharePoint Server Subscription Edition *(LOCKED)*
- Modern-only architecture in SPSE (and fallback strategies for Classic sites)
- **Application Customizer:** Top/Bottom placeholders, persistent corporate alerts/nav bars, SPA navigation handling, clean disposal
- **Field Customizer:** Custom column visualizations (KPI bars, status pills), performance on large Modern views
- **ListView Command Set:** Custom toolbar & context menu actions, `selectedRows` rules, `@microsoft/sp-dialog` custom modals
- **Zero-Impact Debugging:** Testing all three extensions live via `serve.json` URL query parameters without deploying to SharePoint
- **Gate:** Build Application Customizer + Field Customizer + Command Set with verified `serve.json` debug profiles + Exam

---

### Phase 4: Enterprise Architecture, Security, Deployment & Expert Mastery

#### Module 8: Security, Authentication & External API Integrations on SPSE *(LOCKED)*
- Browser security context (why SPFx runs as the signed-in user — zero privilege elevation)
- Preventing XSS, injection, and unsafe DOM manipulation; SPSE Content Security Policy (CSP) considerations
- Permission-aware UI (`SPPermission` checks on web/list)
- Calling external on-premises APIs: `HttpClient`, IIS/ASP.NET Core CORS, Windows Authentication (`credentials: 'include'`), Kerberos double-hop architecture, reverse proxy patterns
- Hybrid identity awareness (SPSE OIDC/SAML vs. SPO Entra ID limitations)
- **Gate:** Security Audit & Vulnerability Fix Lab (5 injected flaws) + External API Architecture Exam

#### Module 9: Enterprise Packaging, Deployment, CDN, ALM & Governance on SPSE *(LOCKED)*
- *(Full enterprise admin & DevOps depth — taught thoroughly without changing your company test farm)*
- Production builds (`--ship`) and dissecting `.sppkg` internals (`AppManifest.xml`, `ClientSideAssets`)
- Hosting architectures: `includeClientSideAssets: true` vs. On-Prem CDN / Dedicated IIS Static Host / SharePoint Asset Library (`write-manifests.json`)
- **App Catalog Governance:** Web Application App Catalog vs. **Site Collection App Catalog**, `skipFeatureDeployment`, Feature Framework XML (`elements.xml`, `ClientSideInstance.xml`), versioning & upgrades
- Performance & Bundle Optimization: Webpack Bundle Analyzer in `gulpfile.js`, `config.json` externals, dynamic imports, eliminating Classic/Modern regressions
- CI/CD & ALM: Azure DevOps Server pipelines, SharePoint Management Shell / PnP PowerShell deployment & rollback scripts, and migrating legacy SharePoint Add-ins to SPFx
- **Gate:** Production Packaging, Bundle Optimization & Enterprise Deployment/Rollback Runbook Lab + Exam

#### Module 10: Expert Capstone Project & Final Certification Defense *(LOCKED)*
- **Capstone:** Design and build a production-grade SPSE Intranet Solution combining a React + Fabric v5 Web Part, Service Layer (Mock + SPSE REST), an SPFx Extension, Security/Permission controls, and an Enterprise Deployment/Rollback Package
- **Certification Exam:** Comprehensive 25-question architecture, code review, and production troubleshooting defense (**>= 85%** required for Expert certification)
