window.ACADEMY_CONTENT = {
  modules: [
    {
      id: 1,
      phase: 'Phase 1 · Foundations',
      title: 'From SharePoint Admin to SPFx on SPSE',
      shortTitle: 'SPSE & SPFx Foundations',
      status: 'IN PROGRESS',
      summary: 'Learn SPFx from zero using SharePoint Admin concepts: object hierarchy, Classic vs. Modern, the SPSE v1.4.1/v1.5 ceiling, safe workbenches, .sppkg anatomy, and read-only REST farm checks.',
      topics: [
        'SharePoint Admin view vs. SPFx Developer view (site vs. web)',
        'Classic vs. Modern rules & why SPFx replaces .wsp and Add-ins',
        'The SPSE Version Ceiling (v1.4.1 / v1.5) & spotting SPO traps',
        'Zero-impact testing: Local Workbench & Hosted Workbench',
        'Auditing .sppkg & SPFx config files + Read-only REST checks on any farm'
      ],
      fieldKit: {
        tabLabel: 'Farm Field Kit',
        icon: '🔍',
        title: 'Module 01 · Portable SPSE Read-Only Farm Field Kit',
        badge: '🛡️ 100% Read-Only REST API · Works On ANY SharePoint Server SE Farm',
        subtitle: 'Generate validated full read-only SharePoint REST API v1 GET URLs, open Hosted Workbench, and run the 6-step offline .sppkg audit checklist.'
      }
    },
    {
      id: 2,
      phase: 'Phase 1 · Foundations',
      title: 'Modern JS & TypeScript Essentials for SPSE',
      shortTitle: 'JS & TypeScript for SPSE',
      status: 'ACTIVE',
      summary: 'Local VS Code + Node.js setup followed by beginner-friendly JavaScript & TypeScript from zero, calibrated to SPSE compiler rules (TS 2.4/3.x safe patterns, interfaces, async/await).',
      topics: [
        'Local PC setup: VS Code, Node.js (LTS), Integrated Terminal & PowerShell policy tips',
        'JavaScript basics from scratch (variables, functions, arrays, JSON)',
        'TypeScript types & interfaces for SharePoint list items',
        'SPSE TS 2.4/3.x safe patterns (avoiding unsupported modern syntax)',
        'Promises, async/await & graceful HTTP error handling'
      ],
      fieldKit: {
        tabLabel: 'Dev Field Kit',
        icon: '💻',
        title: 'Module 02 · Local VS Code, Node.js & TypeScript Dev Field Kit',
        badge: '💻 100% Local PC Sandbox · Zero SharePoint Server Impact',
        subtitle: 'Step-by-step PC verification & install commands, PowerShell vs. cmd shell switcher, copy-paste starter .js & .ts practice files, and an interactive setup checklist.'
      }
    },
    {
      id: 3,
      phase: 'Phase 1 · Foundations',
      title: 'SPSE Dev Environment, Toolchain & Scaffolding',
      shortTitle: 'Node v8 Toolchain & Setup',
      status: 'IN DEVELOPMENT',
      summary: 'Safely isolate Node.js v8.17.0 alongside Node v24 via nvm-windows or Docker, scaffold with Yeoman, and run gulp serve locally.',
      topics: [
        'Side-by-side Node v8.17.0 isolation (nvm-windows & Docker)',
        'Scaffolding SPFx v1.4.1 with @microsoft/generator-sharepoint',
        'Gulp build pipeline (serve, bundle, package-solution, trust-dev-cert)',
        'Safe read-only preview on SPSE Hosted Workbench'
      ],
      fieldKit: {
        tabLabel: 'Toolchain Kit',
        icon: '⚙️',
        title: 'Module 03 · SPSE Node v8.17.0 & Gulp Toolchain Field Kit',
        badge: '⚙️ Isolated SPFx v1.4.1 Build Environment Guide',
        subtitle: 'Planned Module 3 Field Kit instructions for safe Node v8.17.0 side-by-side setup, Yeoman scaffolding commands, and dev certificate checks.',
        plannedItems: [
          'nvm-windows & Docker Dev Container side-by-side Node v8.17.0 command generator',
          'Exact @microsoft/generator-sharepoint v1.4.1 / Gulp v3 install & version pinning checks',
          'gulp trust-dev-cert & corporate proxy troubleshooting playbook',
          'Local Workbench & Hosted Workbench (--nobrowser) launch checklist'
        ]
      }
    },
    {
      id: 4,
      phase: 'Phase 2 · Core Web Parts',
      title: 'SPFx Web Parts: Lifecycle, Context, Property Pane & Styling',
      shortTitle: 'Web Parts & Property Pane',
      status: 'IN DEVELOPMENT',
      summary: 'Master BaseClientSideWebPart, pageContext, reactive vs. non-reactive Property Panes, CSS Modules, Theme Tokens, and Localization.',
      topics: [
        'BaseClientSideWebPart lifecycle (onInit, render, onDispose)',
        'Property Pane controls, validation & multi-page configuration',
        'SASS, CSS Modules (.module.scss) & SharePoint Theme Tokens',
        'Localization (loc/ strings) & Classic/Modern CSS isolation'
      ],
      fieldKit: {
        tabLabel: 'Web Part Kit',
        icon: '🧩',
        title: 'Module 04 · Web Part Context, Property Pane & Theme Token Field Kit',
        badge: '🧩 Reusable SPSE Web Part Patterns & Theme Reference',
        subtitle: 'Planned Module 4 Field Kit with pageContext snippet generators, Property Pane field templates, and SPSE Theme Token swatches.',
        plannedItems: [
          'Interactive Property Pane field & onGetErrorMessage validator snippet generator',
          'SharePoint Theme Token reference ([theme:themePrimary, default:#0078d4])',
          'Classic vs. Modern CSS Modules (.module.scss) isolation checklist'
        ]
      }
    },
    {
      id: 5,
      phase: 'Phase 2 · Core Web Parts',
      title: 'React (Class Components) & Office UI Fabric v5',
      shortTitle: 'React 15/16 & Fabric UI v5',
      status: 'IN DEVELOPMENT',
      summary: 'Build rich interactive UIs using SPSE-compatible React Class Components (no Hooks!) and Office UI Fabric React v5.',
      topics: [
        'React from zero: JSX/TSX, Props vs. State, setState & lifecycle',
        'Why React Hooks do not run natively on SPSE SPFx v1.4.1/v1.5',
        'Office UI Fabric v5: DetailsList, Panel, CommandBar, Dialog, MessageBar',
        'Clean component design & avoiding bundle bloat'
      ],
      fieldKit: {
        tabLabel: 'React v5 Kit',
        icon: '⚛️',
        title: 'Module 05 · React Class Component & Office UI Fabric v5 Field Kit',
        badge: '⚛️ SPSE-Compatible React 15.6 / 16.3 Starter Patterns',
        subtitle: 'Planned Module 5 Field Kit with Class Component templates, deep-import Fabric v5 paths, and state-machine UI checklists.',
        plannedItems: [
          'React Class Component boilerplate generator (Props/State interfaces + arrow handlers)',
          'Office UI Fabric React v5 deep-import cheat sheet (avoiding bundle bloat)',
          'Loading / Empty / Error / Ready UI state checklist'
        ]
      }
    },
    {
      id: 6,
      phase: 'Phase 3 · Data & Extensions',
      title: 'SharePoint Data Access: SPHttpClient, REST API v1 & PnPjs',
      shortTitle: 'REST API, SPHttpClient & PnPjs',
      status: 'IN DEVELOPMENT',
      summary: 'Build dual-mode Service Layers (Mock + Live SPSE), OData $select/$expand/$filter, pagination, 5,000-item threshold defense & PnPjs.',
      topics: [
        'Service Layer Pattern switched via Environment.type',
        'SharePoint REST API v1: Lookups, Person fields, pagination, ETags',
        'Defending against the 5,000-item List View Threshold',
        'SPSE-compatible PnPjs setup, batching & caching'
      ],
      fieldKit: {
        tabLabel: 'Data API Kit',
        icon: '📡',
        title: 'Module 06 · SPHttpClient, OData & 5,000-Item Guard Field Kit',
        badge: '📡 Dual-Mode Mock/Live SPSE Data Service Generator',
        subtitle: 'Planned Module 6 Field Kit with OData $expand/$filter builders, Mock vs. SPSE Service Layer templates, and threshold safety audits.',
        plannedItems: [
          'Interactive OData $select / $expand (Lookup & Person) query builder',
          'IDataService + MockDataService + SharePointDataService starter generator',
          '5,000-Item List View Threshold & indexed-column safety checklist'
        ]
      }
    },
    {
      id: 7,
      phase: 'Phase 3 · Data & Extensions',
      title: 'SPFx Extensions on SharePoint Server SE',
      shortTitle: 'SPFx Extensions (Modern)',
      status: 'IN DEVELOPMENT',
      summary: 'Create Application Customizers, Field Customizers, and ListView Command Sets for Modern SPSE pages and debug safely via serve.json.',
      topics: [
        'Application Customizers (Top/Bottom banners & SPA navigation)',
        'Field Customizers (KPI badges & conditional formatting in Modern lists)',
        'ListView Command Sets & @microsoft/sp-dialog custom modals',
        'Zero-deployment debugging via serve.json query parameters'
      ],
      fieldKit: {
        tabLabel: 'Extensions Kit',
        icon: '🔌',
        title: 'Module 07 · SPFx Extensions serve.json Zero-Impact Debug Field Kit',
        badge: '🔌 Modern-Only SPSE Extension Debug URL Generator',
        subtitle: 'Planned Module 7 Field Kit to generate safe serve.json profiles for Application Customizers, Field Customizers, and Command Sets.',
        plannedItems: [
          'Live config/serve.json generator for Modern SPSE list & page URLs',
          'Placeholder & disposal leak-prevention checklist for SPA navigation',
          'Classic vs. Modern fallback decision matrix'
        ]
      }
    },
    {
      id: 8,
      phase: 'Phase 4 · Enterprise & Expert',
      title: 'Security, Auth & External APIs on SPSE',
      shortTitle: 'Security & External APIs',
      status: 'IN DEVELOPMENT',
      summary: 'Master SPFx browser security boundaries, XSS/CSP defense, SPPermission checks, HttpClient + IIS CORS, Windows Auth & Kerberos double-hop.',
      topics: [
        'Zero-elevation user security context & SPPermission UI gating',
        'XSS prevention & SPSE Content Security Policy (CSP)',
        'Calling external on-prem REST APIs (CORS, credentials: include)',
        'Kerberos double-hop & reverse-proxy integration architecture'
      ],
      fieldKit: {
        tabLabel: 'Security Kit',
        icon: '🔐',
        title: 'Module 08 · SPSE Security, CSP & On-Prem CORS Field Kit',
        badge: '🔐 Enterprise Security Audit & IIS CORS Playbook',
        subtitle: 'Planned Module 8 Field Kit with XSS/CSP review checklists, SPPermission templates, and IIS CORS / Windows Auth diagnostics.',
        plannedItems: [
          'SPFx XSS & Content Security Policy (CSP) pre-release audit checklist',
          'IIS / ASP.NET Core CORS & credentials: include config reference',
          'Kerberos double-hop troubleshooting decision tree'
        ]
      }
    },
    {
      id: 9,
      phase: 'Phase 4 · Enterprise & Expert',
      title: 'Enterprise Packaging, CDN, App Catalogs & ALM',
      shortTitle: 'Packaging, CDN & ALM',
      status: 'IN DEVELOPMENT',
      summary: 'Full enterprise admin & DevOps depth (zero changes to your test farm): .sppkg internals, Site Collection App Catalogs, On-Prem CDNs & CI/CD.',
      topics: [
        'Production --ship builds & dissecting .sppkg manifests',
        'Web Application vs. Site Collection App Catalog governance',
        'Webpack Bundle Analyzer, externals & performance optimization',
        'Azure DevOps Server CI/CD, PowerShell rollbacks & Add-in migration'
      ],
      fieldKit: {
        tabLabel: 'ALM & Ops Kit',
        icon: '📦',
        title: 'Module 09 · Enterprise Packaging, CDN & Rollback Runbook Field Kit',
        badge: '📦 Production --ship Governance & ALM Playbook',
        subtitle: 'Planned Module 9 Field Kit with production packaging checklists, On-Prem CDN config templates, and rollback runbooks.',
        plannedItems: [
          'gulp bundle --ship & gulp package-solution --ship verification checklist',
          'App Catalog scope & skipFeatureDeployment governance selector',
          'Azure DevOps Server YAML & PowerShell rollback runbook template'
        ]
      }
    },
    {
      id: 10,
      phase: 'Phase 4 · Enterprise & Expert',
      title: 'Expert Capstone & Final Certification Defense',
      shortTitle: 'Capstone & Certification',
      status: 'IN DEVELOPMENT',
      summary: 'Architect and deliver a complete enterprise SPSE Intranet Solution and pass the 25-question Final Expert Certification Exam (85%+).',
      topics: [
        'End-to-end React + Fabric v5 Web Part + Extension + Service Layer',
        'Security audit, permission controls & production deployment runbook',
        '25-question Final Expert Architecture & Troubleshooting Defense'
      ],
      fieldKit: {
        tabLabel: 'Capstone Kit',
        icon: '🏆',
        title: 'Module 10 · Expert Capstone Architecture & Defense Field Kit',
        badge: '🏆 End-to-End SPSE Production Readiness Rubric',
        subtitle: 'Planned Module 10 Field Kit with full architecture defense checklist, performance budget targets, and final submission packager.',
        plannedItems: [
          'Capstone architecture & SPSE compatibility sign-off rubric',
          'Bundle size, accessibility, security & rollback verification scorecard',
          'Final Certification Defense preparation guide'
        ]
      }
    }
  ],

  spseComparison: [
    { dim: 'Supported SPFx Versions', spse: 'v1.0 – v1.5 (v1.4.1 universal Yeoman baseline; SPSE 23H1+ up to v1.5.x)', spo: 'Latest cloud release (v1.22+ continuous)', trap: 'High' },
    { dim: 'Required Node.js (Build)', spse: 'Node.js v8.x (v8.17.0 recommended via nvm-windows or Docker)', spo: 'Node.js v18 / v20 / v22+', trap: 'High' },
    { dim: 'React Version & Style', spse: 'React 15.6.2 (v1.4.1) / 16.3.2 (v1.5.1) — Class Components ONLY (no Hooks)', spo: 'React 17 / 18 — Functional Components + Hooks', trap: 'High' },
    { dim: 'TypeScript Version', spse: 'TS 2.4.2 default (up to TS 3.x with community resolution patches)', spo: 'TS 4.7 / 5.x (supports ?., ??, etc.)', trap: 'Medium' },
    { dim: 'UI Component Library', spse: 'Office UI Fabric React v5.x', spo: 'Fluent UI React v8 / v9', trap: 'High' },
    { dim: 'Build Toolchain', spse: 'Gulp v3 + Webpack v3 (@microsoft/sp-build-web)', spo: 'Heft / Gulp v4 + Webpack v5', trap: 'Medium' },
    { dim: 'Local Workbench', spse: 'Available (https://localhost:4321/temp/workbench.html)', spo: 'Removed (Hosted Workbench only)', trap: 'Info' },
    { dim: 'Hosted Workbench', spse: 'Available (e.g. https://spse-test.company.local/sites/it/_layouts/15/workbench.aspx)', spo: 'Available (/_layouts/15/workbench.aspx)', trap: 'Info' },
    { dim: 'Classic vs. Modern Support', spse: 'Web Parts: Classic & Modern | Extensions: Modern ONLY', spo: 'Primarily Modern sites & pages', trap: 'High' },
    { dim: 'Authentication & Data APIs', spse: 'On-prem Auth (NTLM/Kerberos/SAML/OIDC) + SPHttpClient + REST API v1', spo: 'Microsoft Entra ID + MSGraphClient + AadHttpClient', trap: 'High' },
    { dim: 'Legacy Add-ins Status', spse: 'Low-trust SharePoint Add-ins scheduled for disablement (Jan 2027) -> migrate to SPFx', spo: 'Retired', trap: 'Medium' }
  ],

  hierarchyNodes: [
    {
      id: 'farm',
      depth: 0,
      name: 'SharePoint Farm',
      badge: 'Infrastructure',
      adminTool: 'Central Administration & Get-SPFarm (Optional Server Admin Reference)',
      example: 'Company cluster: Web Front-End + App + SQL Servers',
      api: 'No browser REST endpoint — managed strictly by Farm Admins',
      spfx: 'SPFx NEVER runs C# code on farm servers, protecting IIS & SQL stability.',
      farmCheck: '(Optional Server Shell) (Get-SPFarm).BuildVersion'
    },
    {
      id: 'webapp',
      depth: 1,
      name: 'Web Application',
      badge: 'IIS Website',
      adminTool: 'Central Admin -> Manage Web Applications / IIS Manager',
      example: 'https://spse-test.company.local',
      api: 'Hosts the Web Application App Catalog (central app store for all sites in this web app)',
      spfx: 'Controls authentication mode (Windows NTLM/Kerberos/SAML/OIDC).',
      farmCheck: '(Optional Server Shell) Get-SPWebApplication | Select Url, DisplayName'
    },
    {
      id: 'site',
      depth: 2,
      name: 'Site Collection (SPSite)',
      badge: 'site',
      adminTool: 'Central Admin -> View All Site Collections / Site Settings',
      example: 'https://spse-test.company.local/sites/it',
      api: '/_api/site',
      spfx: 'this.context.pageContext.site (absoluteUrl, id) — also the boundary for Site Collection App Catalog!',
      farmCheck: 'https://spse-test.company.local/sites/it/_api/site?$select=Id,Url,ServerRelativeUrl'
    },
    {
      id: 'web',
      depth: 3,
      name: 'Site / Subsite (SPWeb)',
      badge: 'web',
      adminTool: 'Site Contents & Site Settings',
      example: 'https://spse-test.company.local/sites/it/helpdesk',
      api: '/_api/web',
      spfx: 'this.context.pageContext.web — 95% of your SPFx REST queries start with /_api/web!',
      farmCheck: 'https://spse-test.company.local/sites/it/_api/web?$select=Id,Title,Url,ServerRelativeUrl,WebTemplate,Configuration,Language'
    },
    {
      id: 'list',
      depth: 4,
      name: 'Lists & Document Libraries',
      badge: 'Data Store',
      adminTool: 'Site Contents -> List Settings / Library Settings',
      example: "Lists: 'Announcements', 'IT Tickets' | Libraries: 'Policies'",
      api: "/_api/web/lists/getbytitle('Announcements')",
      spfx: 'SPFx Web Parts read/write items here using SPHttpClient (obeying user permissions).',
      farmCheck: 'https://spse-test.company.local/sites/it/_api/web/lists?$select=Title,ItemCount,BaseTemplate&$filter=Hidden eq false'
    },
    {
      id: 'item',
      depth: 5,
      name: 'List Items, Files & Site Pages',
      badge: 'Content',
      adminTool: 'List Views & Site Pages Library',
      example: 'Row #42 (Title, Status) or Home.aspx hosting your SPFx Web Part',
      api: "/_api/web/lists/getbytitle('Announcements')/items?$select=Id,Title&$top=10",
      spfx: 'Rendered directly inside the page DOM (no iframe!), inheriting your SharePoint theme.',
      farmCheck: "https://spse-test.company.local/sites/it/_api/web/lists/getbytitle('Announcements')/items?$select=Id,Title,Created&$orderby=Created desc&$top=10"
    }
  ],

  spfxFiles: [
    {
      path: 'package.json',
      role: 'SPFx Version & Library List',
      critical: true,
      purpose: 'Tells Node.js which packages this project uses. This is the #1 file an Admin opens first to confirm whether a project is compatible with SPSE!',
      adminCheck: 'Verify @microsoft/sp-webpart-base is 1.4.1 (or <= 1.5.x), React is 15.6.2/16.3.2, and UI uses office-ui-fabric-react (NOT @fluentui/react v8/v9).',
      snippet: `{\n  "name": "company-news",\n  "version": "1.0.0",\n  "dependencies": {\n    "@microsoft/sp-core-library": "1.4.1",\n    "@microsoft/sp-webpart-base": "1.4.1",\n    "react": "15.6.2",\n    "office-ui-fabric-react": "5.21.0"\n  }\n}`
    },
    {
      path: 'config/package-solution.json',
      role: '.sppkg Packaging & Deployment Scope',
      critical: true,
      purpose: 'Defines the final .sppkg file an Admin uploads to the App Catalog — its unique solution ID, 4-part SharePoint version, asset hosting mode, and deployment scope.',
      adminCheck: 'Check: (1) solution.id is DIFFERENT from Web Part manifest id, (2) 4-part version like "1.0.0.0", (3) includeClientSideAssets is true unless an on-prem CDN is configured, (4) skipFeatureDeployment is false for safer opt-in rollout.',
      snippet: `{\n  "solution": {\n    "name": "company-news-client-side-solution",\n    "id": "b72e4c11-94c8-4b7d-9b30-2a1d6f9e4c01",\n    "version": "1.0.0.0",\n    "includeClientSideAssets": true,\n    "skipFeatureDeployment": false\n  },\n  "paths": { "zippedPackage": "solution/company-news.sppkg" }\n}`
    },
    {
      path: 'src/webparts/.../WebPart.manifest.json',
      role: 'Web Part Identity Card',
      critical: true,
      purpose: 'Registers ONE individual Web Part in SharePoint\'s "+" toolbox: its permanent GUID, display name, icon, description, and where it is allowed to run.',
      adminCheck: 'Verify componentType is "WebPart", manifestVersion is 2, and supportedHosts contains ONLY ["SharePointWebPart"] (no TeamsTab or SPO-only hosts).',
      snippet: `{\n  "id": "e4a912f0-3c14-4d8a-a720-5581b3d8f110",\n  "alias": "CompanyNewsWebPart",\n  "componentType": "WebPart",\n  "version": "*",\n  "manifestVersion": 2,\n  "supportedHosts": ["SharePointWebPart"]\n}`
    },
    {
      path: 'config/write-manifests.json',
      role: 'External On-Prem CDN Path',
      critical: false,
      purpose: 'Used ONLY when includeClientSideAssets is set to FALSE. Tells SharePoint which IIS static server or SharePoint Asset Library serves the compiled JS/CSS files.',
      adminCheck: 'If includeClientSideAssets is false AND this file still says "<!-- PATH TO CDN -->", the Web Part will fail to load in every user\'s browser!',
      snippet: `{\n  "cdnBasePath": "https://cdn.company.local/spfx/company-news/"\n}`
    },
    {
      path: 'config/serve.json',
      role: 'Local Preview Server Settings',
      critical: false,
      purpose: 'Controls your local development HTTPS server (port 4321) and debug query URLs for previewing SPFx Extensions safely without deploying to the farm.',
      adminCheck: 'Never deployed to production — strictly for safe local testing.',
      snippet: `{\n  "port": 4321,\n  "https": true,\n  "initialPage": "https://localhost:4321/temp/workbench.html"\n}`
    },
    {
      path: 'config/config.json',
      role: 'Bundle & External Library Map',
      critical: false,
      purpose: 'Maps each TypeScript entry file and manifest into output JavaScript bundles, and lists external scripts so huge libraries do not bloat the bundle.',
      adminCheck: 'Helps diagnose why a Web Part bundle became too large or slow to load.',
      snippet: `{\n  "version": "2.0",\n  "bundles": {\n    "company-news-web-part": {\n      "components": [{\n        "entrypoint": "./lib/webparts/companyNews/CompanyNewsWebPart.js",\n        "manifest": "./src/webparts/companyNews/CompanyNewsWebPart.manifest.json"\n      }]\n    }\n  }\n}`
    },
    {
      path: 'src/webparts/.../WebPart.module.scss',
      role: 'Scoped CSS Modules (Safe Styling)',
      critical: false,
      purpose: 'Writes CSS that automatically gets unique random class names when compiled — so a Web Part\'s styling NEVER breaks SharePoint\'s top bar, ribbon, or other Web Parts!',
      adminCheck: 'Replaces dangerous global CSS overrides from the old Script Editor days.',
      snippet: `.banner {\n  background-color: "[theme:themePrimary, default:#0078d7]";\n  color: #ffffff;\n  padding: 16px;\n}`
    }
  ],

  // ===== ALL 6 CHAPTERS WITH PURPOSE + ADMIN ANALOGY + EXAMPLES + CHECK ON ANY FARM + 3 QUESTIONS EACH (18 TOTAL) =====
  lessonChapters: [
    {
      id: 'ch1',
      num: '01',
      title: 'SPSE & The Object Hierarchy',
      subtitle: 'Map what you already know as a SharePoint Admin directly to SPFx developer concepts.',
      purpose: 'Every SPFx API call, permission check, and App Catalog scope targets a specific level of SharePoint. Knowing the exact developer name for each layer prevents 80% of beginner "404 Not Found" errors.',
      analogy: 'You already know Farm -> Web Application -> Site Collection -> Subsite -> List from Central Admin and Site Settings. SPFx uses the EXACT same structure — it simply names Site Collection "site" and the current Site/Subsite "web"!',
      interactive: 'hierarchy',
      bodyHtml: `
        <p><strong>SharePoint Server Subscription Edition (SPSE)</strong> is Microsoft's on-premises SharePoint Server hosted in your company's own servers/private cloud. Unlike older SharePoint 2013/2016/2019 releases, SPSE stays current via biannual Feature Updates (e.g., 23H1, 24H1, 25H1, 26H1) without full server migrations.</p>
        <p><strong>Click each layer below</strong> to compare the <em>Admin tool</em> you already know with the <em>SPFx developer API</em> and a <em>safe read-only farm check</em>:</p>
      `,
      exampleHtml: `
        <div class="example-box">
          <div class="example-box-head">Real-World Example: Subsite URL Breakdown</div>
          <p style="margin:0 0 8px">Suppose an HR coordinator opens a page inside a subsite:<br/><code>https://intranet.corp.local/sites/hr/onboarding/SitePages/Home.aspx</code></p>
          <ul style="margin:0; padding-left:18px; font-size:13.3px">
            <li><strong>Web Application:</strong> <code>https://intranet.corp.local</code> (IIS website &amp; central Web App App Catalog)</li>
            <li><strong>Site Collection (<code>site</code>):</strong> <code>https://intranet.corp.local/sites/hr</code> (permissions &amp; Site Collection App Catalog boundary)</li>
            <li><strong>Current Site / Subsite (<code>web</code>):</strong> <code>https://intranet.corp.local/sites/hr/onboarding</code> (where Onboarding's Lists live!)</li>
          </ul>
        </div>
      `,
      farmChecks: [
        {
          label: 'REST API (Read-Only GET) — Inspect Web Title, Exact URL & Site Template',
          cmd: 'https://spse-test.company.local/sites/it/_api/web?$select=Id,Title,Url,ServerRelativeUrl,WebTemplate,Configuration,Language',
          why: 'Works on both Classic and Modern SPSE sites! Confirms the exact Web URL, title, and template without opening Central Admin.'
        },
        {
          label: 'REST API (Read-Only GET) — Compare Parent Site Collection URL (`site`)',
          cmd: 'https://spse-test.company.local/sites/it/_api/site?$select=Id,Url,ServerRelativeUrl',
          why: 'Returns the Site Collection root URL and GUID so you can clearly distinguish site vs. web.'
        },
        {
          label: 'REST API (Read-Only GET) — Check Logged-In User & Site Admin Status',
          cmd: 'https://spse-test.company.local/sites/it/_api/web/currentuser?$select=Id,Title,LoginName,Email,IsSiteAdmin',
          why: 'Replaces legacy _spPageContextInfo (which is unavailable on Modern SPSE pages) using pure SharePoint REST API!'
        }
      ],
      quizzes: [
        {
          id: 'c1_q1',
          question: '1. You are on a subsite at https://intranet.corp.local/sites/hr/onboarding and want to inspect its Lists via REST. Which URL targets that specific subsite?',
          options: [
            'https://intranet.corp.local/sites/hr/onboarding/_api/site/lists',
            'https://intranet.corp.local/sites/hr/onboarding/_api/web/lists',
            'https://intranet.corp.local/_api/farm/lists',
            'https://intranet.corp.local/sites/hr/_api/webapp/lists'
          ],
          correctIndex: 1,
          explanation: 'Lists belong to a specific Site/Subsite (SPWeb), which is always addressed via /_api/web — whereas /_api/site refers to the parent Site Collection container.'
        },
        {
          id: 'c1_q2',
          question: '2. What is the main purpose of understanding the difference between pageContext.site and pageContext.web when writing SPFx?',
          options: [
            'It chooses whether the Web Part runs in Chrome or Edge.',
            'It ensures your code queries the exact current subsite (web) instead of accidentally looking at the parent Site Collection container (site).',
            'It gives your Web Part Farm Administrator privileges automatically.',
            'It converts Classic sites into Modern sites.'
          ],
          correctIndex: 1,
          explanation: 'Mixing up site (Site Collection) and web (current Site/Subsite) is a classic beginner bug that causes SPFx code to look for lists in the wrong place.'
        },
        {
          id: 'c1_q3',
          question: '3. You want to inspect the exact Web URL, parent Site Collection URL, and your Site Admin status on ANY Classic or Modern SPSE site — safely and read-only. What works reliably on SPSE?',
          options: [
            'Run IISRESET on the Web Front-End server.',
            'Rely on legacy `_spPageContextInfo` in the browser console on Modern pages.',
            'Open the read-only SharePoint REST API URLs (`/_api/web`, `/_api/site`, and `/_api/web/currentuser`) using the full site URL in your browser.',
            'Edit web.config on the SharePoint server.'
          ],
          correctIndex: 2,
          explanation: 'Legacy `_spPageContextInfo` is not reliably available on Modern SPSE pages. SharePoint REST API v1 (`/_api/web`, `/_api/site`, `/_api/web/currentuser`) works cleanly across both Classic and Modern SPSE sites!'
        }
      ]
    },
    {
      id: 'ch2',
      num: '02',
      title: 'Classic vs. Modern & Why SPFx Exists',
      subtitle: 'Understand why Microsoft replaced Farm Solutions (.wsp) & Add-ins — and where SPFx can run on SPSE.',
      purpose: 'Before saying "yes" to any business request on SPSE, you must know whether the target site is Classic or Modern — and why SPFx is vastly safer for your SharePoint farm than legacy solutions.',
      analogy: 'Think of Farm Solutions (.wsp) like installing a kernel driver on Windows: one bug crashes the whole server (w3wp.exe) and requires downtime. SPFx is like running a modern web app strictly inside the user\'s browser tab — zero server C# code, zero IIS resets!',
      bodyHtml: `
        <p>Most SPSE farms contain both <strong>Classic sites</strong> (traditional ribbon, Wiki/Web Part/Publishing pages) and <strong>Modern sites</strong> (clean responsive pages, "+" web part toolbox, Modern Lists). Here is the golden compatibility rule:</p>
        <table class="data-table">
          <thead><tr><th>Experience on SPSE</th><th>SPFx Web Parts (Page Widgets)</th><th>SPFx Extensions (Banners, Column UI, Toolbar Buttons)</th></tr></thead>
          <tbody>
            <tr><td><strong>Classic Pages &amp; Classic Lists</strong></td><td><span class="pill pill-green">Supported</span></td><td><span class="pill pill-red">NOT Supported</span></td></tr>
            <tr><td><strong>Modern Pages &amp; Modern Lists</strong></td><td><span class="pill pill-green">Supported</span></td><td><span class="pill pill-green">Supported</span></td></tr>
          </tbody>
        </table>
        <h3>How SPFx Improves on Legacy SharePoint Customizations</h3>
        <ul>
          <li><strong>vs. Farm Solutions (.wsp):</strong> No full-trust C# DLLs in IIS (<code>w3wp.exe</code>), no farm crashes, no IIS resets during deployment.</li>
          <li><strong>vs. SharePoint Add-ins:</strong> No ugly slow <code>&lt;iframe&gt;</code> boxes or complex App Domain OAuth — and <strong>Microsoft is disabling low-trust SharePoint Add-ins in SPSE (scheduled January 2027)</strong>, making SPFx the mandatory modern replacement!</li>
          <li><strong>vs. Script Editor Web Parts:</strong> Governed via App Catalog approval, version-controlled, CSS-isolated, and works on Modern pages.</li>
          <li><strong>Built-in Permission Safety:</strong> SPFx runs in the browser strictly as the <strong>currently logged-in user</strong> — it can NEVER accidentally bypass SharePoint list permissions.</li>
        </ul>
      `,
      exampleHtml: `
        <div class="example-box">
          <div class="example-box-head">Real-World Example: Two Stakeholder Requests</div>
          <p style="margin:0 0 6px"><strong>Request A:</strong> "Put a Company News Web Part on both our Modern Intranet Home and our old Classic HR Publishing page." -> <strong>YES!</strong> SPFx Web Parts work on both Classic and Modern pages.</p>
          <p style="margin:0"><strong>Request B:</strong> "Add an SPFx Field Customizer to color-code the Priority column on our Classic Task List." -> <strong>NO (unless switched to Modern)!</strong> SPFx Extensions do NOT run on Classic lists.</p>
        </div>
      `,
      farmChecks: [
        {
          label: 'REST API (Read-Only GET) — Check Site Template (`WebTemplate` + `Configuration`)',
          cmd: 'https://spse-test.company.local/sites/it/_api/web?$select=Title,Url,WebTemplate,Configuration',
          why: 'Identifies site type cleanly via REST: `STS` + `3` = Modern Team Site, `SITEPAGEPUBLISHING` + `0` = Modern Communication Site, `STS` + `0` = Classic Team Site, `CMSPUBLISHING` = Classic Publishing.'
        },
        {
          label: 'Visual UI Check on Any Farm — Confirm Modern vs. Classic List Experience',
          cmd: 'Modern List = clean command bar ("+ New", "Edit in grid view"). Classic List = top ribbon tabs ("Browse | Items | List").',
          why: 'Never promise an SPFx Field Customizer or Command Set before confirming the target list runs in Modern experience!'
        }
      ],
      quizzes: [
        {
          id: 'c2_q1',
          question: '1. Why can a buggy SPFx Web Part NEVER crash your SharePoint Server IIS worker process (w3wp.exe)?',
          options: [
            'Because Microsoft automatically rewrites SPFx into C# on SQL Server.',
            'Because SPFx is 100% client-side (HTML/CSS/JS running inside the user\'s browser) — no custom server-side code executes on SharePoint servers.',
            'Because SPFx runs inside a separate Virtual Machine on Central Admin.',
            'Because IIS ignores SPFx completely.'
          ],
          correctIndex: 1,
          explanation: 'SPFx executes purely in the user\'s browser! Even if a Web Part throws a JavaScript error, it only affects that user\'s browser tab — never farm uptime.'
        },
        {
          id: 'c2_q2',
          question: '2. A team asks for an SPFx Application Customizer (global top alert banner) on a Classic Publishing Portal in SPSE. What is true?',
          options: [
            'It works out of the box on Classic Publishing pages.',
            'SPFx Extensions (Application Customizers, Field Customizers, Command Sets) ONLY work on Modern pages — NOT Classic pages.',
            'It works if you rename .sppkg to .wsp.',
            'SPFx Web Parts only work on Modern pages, while Extensions work everywhere.'
          ],
          correctIndex: 1,
          explanation: 'Remember the rule: SPFx Web Parts = Classic AND Modern. SPFx Extensions = Modern ONLY.'
        },
        {
          id: 'c2_q3',
          question: '3. Why is learning SPFx especially urgent for SPSE farms still using low-trust SharePoint Add-ins?',
          options: [
            'Low-trust SharePoint Add-ins are scheduled for disablement in SPSE (January 2027), and SPFx is the supported strategic replacement.',
            'SharePoint Add-ins require Node.js v24 on the SQL server.',
            'SPSE only allows Add-ins on mobile phones.',
            'Low-trust Add-ins cannot open in HTTPS.'
          ],
          correctIndex: 0,
          explanation: 'With low-trust SharePoint Add-ins retiring in SPSE by January 2027, migrating legacy iframe Add-ins to SPFx is a top enterprise priority.'
        }
      ]
    },
    {
      id: 'ch3',
      num: '03',
      title: 'The SPSE Version Ceiling (v1.4.1 / v1.5)',
      subtitle: 'The #1 knowledge gap that breaks 90% of tutorials copied from the internet.',
      purpose: 'Most SPFx blogs, YouTube videos, and GitHub samples target SharePoint Online (SPFx v1.18–v1.24). Mastering SPSE\'s version ceiling lets you immediately spot incompatible code or vendor deliverables BEFORE wasting days.',
      analogy: 'As a SharePoint Admin, you know you cannot install a SharePoint 2019 .wsp compiled for .NET 4.8 onto SharePoint 2010. In the exact same way, SPSE ships a fixed built-in SPFx runtime (v1.0–v1.5) — it physically lacks the newer v1.18+ cloud libraries!',
      bodyHtml: `
        <p>When a page loads your Web Part, SharePoint Server provides the core engine libraries (<code>@microsoft/sp-core-library</code>, <code>@microsoft/sp-webpart-base</code>, <code>@microsoft/sp-http</code>) and plugs your custom bundle into them. Here is the exact compatibility boundary for <strong>SharePoint Server Subscription Edition</strong>:</p>
        <table class="data-table">
          <thead><tr><th>Layer</th><th>Works on SPSE (On-Premises)</th><th>SharePoint Online ONLY (Fails on SPSE!)</th></tr></thead>
          <tbody>
            <tr><td><strong>SPFx Version</strong></td><td><code>v1.0 – v1.5</code> (<strong>v1.4.1</strong> Yeoman on-prem baseline)</td><td><code>v1.6.0</code> through <code>v1.24+</code></td></tr>
            <tr><td><strong>Node.js (Local Build)</strong></td><td><strong>Node.js v8.x</strong> (<code>v8.17.0</code> isolated via NVM/Docker)</td><td>Node.js v14 / v18 / v20 / v22+</td></tr>
            <tr><td><strong>React</strong></td><td><strong>React 15.6.2</strong> / 16.3.2 — <strong>Class Components ONLY</strong></td><td>React 16.8+ / 17 / 18 <strong>Hooks</strong> (<code>useState</code>, <code>useEffect</code>)</td></tr>
            <tr><td><strong>UI Controls</strong></td><td><strong>Office UI Fabric React v5.x</strong></td><td><code>@fluentui/react</code> v8 / v9</td></tr>
            <tr><td><strong>Data &amp; Auth APIs</strong></td><td><strong><code>SPHttpClient</code></strong> + SharePoint REST v1 + <code>HttpClient</code></td><td><code>MSGraphClient</code>, <code>AadHttpClient</code> (Entra ID)</td></tr>
          </tbody>
        </table>
      `,
      exampleHtml: `
        <div class="example-box">
          <div class="example-box-head">Real-World Example: 10-Second Vendor Audit</div>
          <p style="margin:0 0 8px">A contractor emails you a project to deploy to your SPSE farm. You open <code>package.json</code> and see:</p>
          <pre class="code-block"><code>"@microsoft/sp-webpart-base": "1.18.2",
"@fluentui/react": "^8.106.4",
"react": "17.0.1"</code></pre>
          <p style="margin:0"><strong>Instant Verdict: REJECT!</strong> All three packages exceed SPSE's v1.4.1 / v1.5 server runtime ceiling. Deploying this package to SPSE will fail at installation or crash at runtime.</p>
        </div>
      `,
      farmChecks: [
        {
          label: 'REST API (Read-Only GET) — Confirm Site REST Endpoint & Metadata Respond Cleanly',
          cmd: 'https://spse-test.company.local/sites/it/_api/web?$select=Id,Title,Url,WebTemplate,Configuration',
          why: 'Verifies SharePoint REST API v1 is reachable with your current browser authentication — zero server changes!'
        },
        {
          label: 'Optional Server Admin Reference (SharePoint Management Shell — Read-Only)',
          cmd: '(Get-SPFarm).BuildVersion',
          why: 'When you have SharePoint server access, this read-only PowerShell command reports the exact SPSE build & Feature Update level (16.0.14326+ = SPSE).'
        }
      ],
      quizzes: [
        {
          id: 'c3_q1',
          question: '1. Which SPFx version range is officially supported on SharePoint Server Subscription Edition, and which Node.js major version is required to build v1.4.1 projects?',
          options: [
            'SPFx v1.18–v1.24 with Node.js v22',
            'SPFx v1.0–v1.5 (v1.4.1 universal Yeoman baseline) with Node.js v8.x (e.g. v8.17.0)',
            'SPFx v2.0+ with Node.js v16',
            'SPSE supports every SharePoint Online SPFx version automatically'
          ],
          correctIndex: 1,
          explanation: 'SPSE supports SPFx v1.0–v1.5 (with v1.4.1 as the universal Yeoman on-prem baseline), built using Node.js v8.x (v8.17.0).'
        },
        {
          id: 'c3_q2',
          question: '2. A developer writes a React component using useState() and useEffect() Hooks for your SPSE SPFx v1.4.1 Web Part. Why will it fail?',
          options: [
            'SharePoint blocks all JavaScript functions starting with "use".',
            'React Hooks were introduced in React 16.8, whereas SPFx v1.4.1/v1.5 on SPSE runs React 15.6.2 / 16.3.2 (Class Components only).',
            'Hooks only work in Firefox.',
            'You must enable Kerberos first to use React Hooks.'
          ],
          correctIndex: 1,
          explanation: 'SPSE SPFx uses React 15.6.2 (v1.4.1) / 16.3.2 (v1.5.1), before React Hooks existed — so SPSE Web Parts use React Class Components!'
        },
        {
          id: 'c3_q3',
          question: '3. You see `this.context.msGraphClientFactory.getClient()` inside an online SPFx tutorial. Can you use that on an on-premises SPSE farm?',
          options: [
            'Yes — Microsoft Graph is built into IIS on every Windows Server.',
            'No — MSGraphClient and AadHttpClient are SharePoint Online / Microsoft Entra ID APIs. On SPSE, you use SPHttpClient with SharePoint REST API v1 (/_api/...).',
            'Yes, if you install Office UI Fabric v5.',
            'Only on Classic Wiki pages.'
          ],
          correctIndex: 1,
          explanation: 'MSGraphClient does not exist in SPSE SPFx. Use SPHttpClient + SharePoint REST API v1 (/_api/...) for SharePoint data and HttpClient for external on-prem APIs.'
        }
      ]
    },
    {
      id: 'ch4',
      num: '04',
      title: 'Safe Zero-Impact Testing & App Catalogs',
      subtitle: 'How to preview live Web Parts on a company SPSE test farm without deploying or modifying anything.',
      purpose: 'As an Admin or beginner dev on a shared company test farm, your #1 priority is "Do No Harm." SPFx gives you two zero-impact preview environments BEFORE anything ever touches an App Catalog.',
      analogy: 'Think of Hosted Workbench like PowerShell "-WhatIf" meets a private preview tab: SharePoint opens an empty test canvas in YOUR browser only and pulls your code from your own laptop (localhost:4321). Zero files touch the SharePoint server, and no coworker can see it!',
      bodyHtml: `
        <table class="data-table">
          <thead><tr><th>Stage</th><th>How You Open It</th><th>Server Impact</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>1. Local Workbench</strong></td>
              <td><code>gulp serve</code> -> <code>https://localhost:4321/temp/workbench.html</code></td>
              <td><span class="pill pill-green">100% Offline (Zero Contact)</span></td>
              <td>Build UI, layout, and Property Pane with mock data. <em>(Still available in SPSE v1.4.1/v1.5!)</em></td>
            </tr>
            <tr>
              <td><strong>2. Hosted Workbench</strong></td>
              <td><code>gulp serve --nobrowser</code> -> <code>https://spse-test.company.local/sites/it/_layouts/15/workbench.aspx</code></td>
              <td><span class="pill pill-green">Zero Server Changes*</span></td>
              <td>Preview against REAL SharePoint lists, real permissions, and real themes strictly inside YOUR browser tab!</td>
            </tr>
            <tr>
              <td><strong>3. App Catalog Deployment</strong></td>
              <td>Upload <code>.sppkg</code> to <strong>Site Collection App Catalog</strong> or <strong>Web App App Catalog</strong></td>
              <td><span class="pill pill-amber">Installs Solution</span></td>
              <td>Approved shared testing (Site Collection scope = 1 site collection) or full Production rollout.</td>
            </tr>
          </tbody>
        </table>
      `,
      exampleHtml: `
        <div class="example-box">
          <div class="example-box-head">Real-World Example: Isolated Legal Department App</div>
          <p style="margin:0">Legal wants a custom contract tracker Web Part available <strong>ONLY</strong> on <code>/sites/legal</code> — never visible to HR or Finance. Instead of deploying globally in the Web Application App Catalog with <code>skipFeatureDeployment: true</code>, you enable a <strong>Site Collection App Catalog</strong> on <code>/sites/legal</code> (or keep <code>skipFeatureDeployment: false</code> so only Legal installs it)!</p>
        </div>
      `,
      farmChecks: [
        {
          label: 'Browser Address Bar (Read-Only) — Verify Hosted Workbench Exists on Your SPSE Site',
          cmd: 'https://spse-test.company.local/sites/it/_layouts/15/workbench.aspx',
          why: 'Opens SharePoint\'s built-in blank SPFx test canvas in your browser only — makes zero modifications to the server.'
        },
        {
          label: 'Optional Server Admin Reference (SharePoint Management Shell — Read-Only)',
          cmd: 'Get-SPSiteCollectionAppCatalog',
          why: 'When working on the SharePoint server, lists which Site Collections have isolated Site Collection App Catalogs enabled (100% read-only).'
        }
      ],
      quizzes: [
        {
          id: 'c4_q1',
          question: '1. When you run `gulp serve --nobrowser` and open `https://spse-test.corp.local/sites/it/_layouts/15/workbench.aspx`, what happens on the SharePoint test server?',
          options: [
            'Your Web Part is automatically uploaded to the Web Application App Catalog for everyone.',
            'Nothing is uploaded or changed on the server — your local code streams from localhost:4321 strictly into YOUR own browser tab.',
            'SharePoint triggers an IIS recycle on all front-end servers.',
            'It permanently overwrites the site\'s Home.aspx page.'
          ],
          correctIndex: 1,
          explanation: 'Hosted Workbench runs strictly in your own browser session! As long as your code only executes read-only GET queries, it leaves zero footprint on the company test farm.'
        },
        {
          id: 'c4_q2',
          question: '2. Why is a Site Collection App Catalog preferred over a Web Application App Catalog for a department-only app (like /sites/legal)?',
          options: [
            'Site Collection App Catalogs run faster SQL queries.',
            'It isolates the .sppkg strictly to that single Site Collection so other departments never see or accidentally install it.',
            'Web Application App Catalogs do not support SPFx Web Parts.',
            'Site Collection App Catalogs allow React 18 Hooks on SPSE.'
          ],
          correctIndex: 1,
          explanation: 'Site Collection App Catalogs enforce clean governance boundaries — apps uploaded there are strictly isolated to that single Site Collection.'
        },
        {
          id: 'c4_q3',
          question: '3. A blog post says: "Microsoft removed the Local Workbench, so you can never test SPFx offline." Is that true for SPSE v1.4.1 / v1.5?',
          options: [
            'True — Local Workbench never existed.',
            'False — Local Workbench was removed only in newer SharePoint Online SPFx versions (v1.13+). On SPSE (v1.4.1/v1.5), Local Workbench STILL works at localhost:4321/temp/workbench.html!',
            'True — Local Workbench only works in SharePoint 2013.',
            'False — Local Workbench runs inside Central Administration.'
          ],
          correctIndex: 1,
          explanation: 'Another classic SPO vs. SPSE difference! Local Workbench is alive and well in SPFx v1.4.1/v1.5 and is awesome for 100% offline development.'
        }
      ]
    },
    {
      id: 'ch5',
      num: '05',
      title: 'Inside an SPFx Project & .sppkg Audit',
      subtitle: 'Recognize every key file in an SPFx solution and audit any .sppkg BEFORE uploading to a farm.',
      purpose: 'Whether you build your own Web Part or review a package handed to you by an external vendor, knowing these 7 files lets you spot broken GUIDs, missing CDNs, wrong versions, and risky global deployments in under 60 seconds.',
      analogy: 'Just like a classic SharePoint .wsp file is really a .cab archive you can peek inside, an SPFx .sppkg file is literally a standard .zip file! Rename solution.sppkg -> solution.zip on your laptop to audit everything safely offline.',
      interactive: 'files',
      bodyHtml: `
        <p><strong>Click any file in the project tree below</strong> to see its plain-English purpose, what a SharePoint Admin should audit inside it, and a real SPSE-safe example:</p>
      `,
      exampleHtml: `
        <div class="example-box">
          <div class="example-box-head">Real-World Example: 4 Deadly .sppkg Config Bugs</div>
          <ul style="margin:0; padding-left:18px; font-size:13.3px">
            <li><strong>Duplicate GUIDs:</strong> Setting <code>package-solution.json -> solution.id</code> to the SAME GUID as <code>WebPart.manifest.json -> id</code> causes SharePoint packaging/deployment conflicts. They must be TWO distinct UUID v4 GUIDs!</li>
            <li><strong>2-Part Version:</strong> Setting <code>"version": "1.0"</code> fails — SharePoint requires a <strong>4-part version</strong> like <code>"1.0.0.0"</code>.</li>
            <li><strong>Missing CDN:</strong> Setting <code>includeClientSideAssets: false</code> while leaving <code>cdnBasePath: "&lt;!-- PATH TO CDN --&gt;"</code> breaks script loading in every browser! (Set <code>includeClientSideAssets: true</code> for self-contained on-prem packages.)</li>
            <li><strong>Accidental Global Rollout:</strong> Leaving <code>skipFeatureDeployment: true</code> in a Web Application App Catalog immediately exposes the app across ALL sites!</li>
          </ul>
        </div>
      `,
      farmChecks: [
        {
          label: 'Offline Laptop Audit (Zero Farm Contact) — Inspect ANY Vendor .sppkg Safely',
          cmd: 'Copy "vendor-app.sppkg" -> rename to "vendor-app.zip" -> open AppManifest.xml & ClientSideAssets/',
          why: 'Lets any SharePoint Admin inspect version numbers, included JS bundles, and external URLs BEFORE approving App Catalog upload.'
        },
        {
          label: 'Optional Server Admin Reference (SharePoint Management Shell — Read-Only)',
          cmd: 'Get-SPAppInstance -Web "https://spse-test.company.local/sites/it" | Select Title, Status, Id',
          why: 'When working on the SharePoint server, lists installed apps/SPFx packages on that specific site without modifying anything.'
        }
      ],
      quizzes: [
        {
          id: 'c5_q1',
          question: '1. An admin uploads a .sppkg where `includeClientSideAssets` is `false`, and the developer forgot to update `write-manifests.json` (still `<!-- PATH TO CDN -->`). What happens?',
          options: [
            'SharePoint automatically downloads the scripts from GitHub.',
            'The Web Part fails to load in users\' browsers because the JS/CSS files were NOT bundled inside the .sppkg and no valid CDN URL was provided.',
            'It works fine on Classic pages only.',
            'SharePoint converts it into a Farm Solution.'
          ],
          correctIndex: 1,
          explanation: 'When includeClientSideAssets is false, SharePoint expects scripts at cdnBasePath. For easy self-contained on-prem SPSE deployments, set includeClientSideAssets: true!'
        },
        {
          id: 'c5_q2',
          question: '2. Which pair of `package-solution.json` settings is valid and safest for a controlled SPSE rollout?',
          options: [
            'version: "1.0" and skipFeatureDeployment: true',
            'version: "1.0.0.0" (4 parts), unique solution.id distinct from Web Part id, includeClientSideAssets: true, skipFeatureDeployment: false',
            'version: "v1.4.1" and identical solution.id + Web Part id',
            'supportedHosts: ["TeamsTab"] and manifestVersion: 1'
          ],
          correctIndex: 1,
          explanation: 'SharePoint requires a 4-part version ("1.0.0.0"), distinct GUIDs for solution vs. component, includeClientSideAssets: true (unless hosting on a dedicated on-prem CDN), and skipFeatureDeployment: false for opt-in site control.'
        },
        {
          id: 'c5_q3',
          question: '3. How can a SharePoint Admin inspect the contents of a vendor\'s `.sppkg` file safely on their laptop before uploading it to a test or production farm?',
          options: [
            'Upload it to Production first and check ULS logs.',
            'Copy the file, rename `.sppkg` to `.zip`, and open it to inspect AppManifest.xml and ClientSideAssets.',
            'Open it in Microsoft Excel.',
            'Run Add-SPSolution in PowerShell.'
          ],
          correctIndex: 1,
          explanation: 'Every .sppkg is a standard ZIP archive! Renaming a copy to .zip lets you audit its manifest and bundled assets completely offline.'
        }
      ]
    },
    {
      id: 'ch6',
      num: '06',
      title: 'Reading Live Data Safely with REST API v1',
      subtitle: 'Use read-only SharePoint URLs (/_api/...) right in your browser or SPFx Web Part on any SPSE farm.',
      purpose: 'Because SPSE has no Microsoft Graph, SharePoint REST API v1 is how SPFx reads and writes lists, libraries, and user info — and it doubles as an incredible read-only inspection superpower you can run directly in your browser on ANY farm!',
      analogy: 'Think of a SharePoint REST API URL like a read-only database query written inside a web address. Instead of returning a human web page with menus and logos, `/_api/...` returns clean structured data (XML/JSON) — while STILL obeying 100% of SharePoint permissions!',
      bodyHtml: `
        <p>Use the <strong>full site URL</strong> followed by <code>/_api/...</code> — never copy angle-bracket placeholders into your browser! Below are validated <strong>100% read-only GET</strong> examples (replace <code>https://spse-test.company.local/sites/it</code> with your site URL, or set your URL once in the <strong>🔍 Farm Field Kit</strong> tab to auto-fill every box):</p>
        <table class="data-table">
          <thead><tr><th>What You Want to Check</th><th>Validated Read-Only SharePoint REST API v1 Full URL</th></tr></thead>
          <tbody>
            <tr><td>Current Site (Web) &amp; Template</td><td><code>https://spse-test.company.local/sites/it/_api/web?$select=Id,Title,Url,ServerRelativeUrl,WebTemplate,Configuration,Language</code></td></tr>
            <tr><td>Parent Site Collection (<code>site</code>)</td><td><code>https://spse-test.company.local/sites/it/_api/site?$select=Id,Url,ServerRelativeUrl</code></td></tr>
            <tr><td>Logged-in user &amp; Site Admin flag</td><td><code>https://spse-test.company.local/sites/it/_api/web/currentuser?$select=Id,Title,LoginName,Email,IsSiteAdmin</code></td></tr>
            <tr><td>All visible Lists &amp; Item Counts</td><td><code>https://spse-test.company.local/sites/it/_api/web/lists?$select=Title,ItemCount,BaseTemplate&amp;$filter=Hidden eq false</code></td></tr>
            <tr><td>Newest 10 items from a List</td><td><code>https://spse-test.company.local/sites/it/_api/web/lists/getbytitle('Announcements')/items?$select=Id,Title,Created&amp;$orderby=Created desc&amp;$top=10</code></td></tr>
          </tbody>
        </table>
        <h3>4 Golden REST Rules Every SPSE Expert Follows</h3>
        <ul>
          <li><strong>Rule 1 — Always use <code>$select</code> and <code>$top</code>:</strong> Querying <code>/items</code> without them pulls 50+ hidden system columns and excessive rows, slowing down the user's browser AND hammering your farm's SQL Server!</li>
          <li><strong>Rule 2 — Escape Spaces &amp; Apostrophes:</strong> Spaces become <code>%20</code> (<code>IT Tickets</code> -> <code>IT%20Tickets</code>) and apostrophes inside OData single quotes must be doubled (<code>CEO's Corner</code> -> <code>CEO''s%20Corner</code>).</li>
          <li><strong>Rule 3 — Use Internal Column Names in <code>$filter</code>:</strong> Always filter by the SharePoint column's <strong>Internal Name</strong> (not Display Name), and ensure columns filtered on lists &gt; 5,000 items are indexed.</li>
          <li><strong>Rule 4 — Zero Privilege Elevation:</strong> REST calls from SPFx run as the logged-in user. If an employee lacks Read permission on an <code>HR Salary</code> list, SharePoint enforces security and returns <code>403 Access Denied</code>!</li>
        </ul>
      `,
      exampleHtml: `
        <div class="example-box">
          <div class="example-box-head">Real-World Example: Filtering an "IT Tickets" List</div>
          <p style="margin:0 0 6px">Goal: Fetch only <code>Id</code> and <code>Title</code> of up to <code>10</code> tickets whose <code>Status</code> equals <code>In Progress</code>:</p>
          <pre class="code-block"><code>https://spse-test.company.local/sites/it/_api/web/lists/getbytitle('IT%20Tickets')/items?$select=Id,Title&amp;$filter=Status eq 'In%20Progress'&amp;$top=10</code></pre>
          <p style="margin:0; font-size:13px; color:var(--text-secondary)"><strong>Why REST beats <code>_spPageContextInfo</code>:</strong> Legacy global variables like <code>_spPageContextInfo</code> are missing on Modern SPSE pages, whereas SharePoint REST API v1 works consistently on both Classic and Modern SPSE sites (returning XML in the browser bar, or clean JSON when SPFx calls it with <code>Accept: application/json;odata=nometadata</code>).</p>
        </div>
      `,
      farmChecks: [
        {
          label: 'REST API (Read-Only GET) — Audit Every Visible List & Item Count (Spot 5k Threshold Lists!)',
          cmd: 'https://spse-test.company.local/sites/it/_api/web/lists?$select=Title,ItemCount,BaseTemplate&$filter=Hidden eq false',
          why: 'Instantly shows every visible list, BaseTemplate, and how close any list is to the 5,000-item List View Threshold!'
        },
        {
          label: 'REST API (Read-Only GET) — Verify Your Exact Login Name & Admin Status',
          cmd: 'https://spse-test.company.local/sites/it/_api/web/currentuser?$select=Id,Title,LoginName,Email,IsSiteAdmin',
          why: 'Confirms which claims identity (Windows/ADFS/OIDC) SPSE sees for your current browser session.'
        }
      ],
      quizzes: [
        {
          id: 'c6_q1',
          question: '1. Why should SPFx developers ALWAYS include `$select` and `$top` when querying SharePoint list `/items`?',
          options: [
            'SharePoint blocks all GET requests unless $top is set to 5.',
            'To avoid downloading 50+ unneeded system columns and huge row sets, keeping both the browser fast and the SPSE SQL Server healthy.',
            'Because $select bypasses list permissions.',
            'They are only needed in Local Workbench.'
          ],
          correctIndex: 1,
          explanation: 'Targeted $select and $top queries dramatically shrink payload sizes and protect SPSE front-end and SQL Server performance.'
        },
        {
          id: 'c6_q2',
          question: '2. How must a list titled `CEO\'s News` be written inside `getbytitle(\'...\')` in a SharePoint REST URL?',
          options: [
            "getbytitle('CEO's News')",
            "getbytitle('CEO''s%20News')",
            "getbytitle('CEO_s_News')",
            "getbytitle('CEO\\\'s+News')"
          ],
          correctIndex: 1,
          explanation: "In SharePoint OData URLs, single quotes inside a string literal must be doubled (' -> '') and spaces URL-encoded as %20: getbytitle('CEO''s%20News')."
        },
        {
          id: 'c6_q3',
          question: '3. A manager asks you to build an SPFx Web Part that reads a restricted "HR Salaries" list via SPHttpClient and displays it to regular employees who do NOT have Read permission on that list. What happens?',
          options: [
            'SPFx automatically elevates privileges to System Account and shows the salaries.',
            'SharePoint rejects the request (403 Access Denied) because SPFx runs in the browser strictly as the signed-in user — you would need a secured server-side API if controlled elevated access were genuinely required.',
            'It works if you add `&$admin=true` to the REST URL.',
            'It works on Classic pages only.'
          ],
          correctIndex: 1,
          explanation: 'SPFx NEVER elevates user permissions! Security is enforced server-side by SharePoint using the logged-in user\'s identity.'
        }
      ]
    }
  ],

  // ===== HANDS-ON LAB v2: 100% MULTIPLE CHOICE (20 QUESTIONS · 100 POINTS TOTAL) =====
  labSections: [
    {
      id: 'lab1a',
      title: 'Lab 1A · Farm & Architecture Triage',
      shortTitle: '1A · Architecture Triage',
      desc: '6 real stakeholder requests on an SPSE farm (30 pts)',
      maxPoints: 30,
      questions: [
        {
          id: 'L1A_1',
          points: 5,
          title: 'Scenario 1: Microsoft Graph User Profile Card',
          scenario: 'A business analyst asks: "I found a Microsoft tutorial using MSGraphClient in SPFx to pull a user\'s manager and calendar from Microsoft 365. Build that for our on-premises SPSE intranet."',
          question: 'What is the correct SPSE architecture verdict and recommendation?',
          options: [
            'SUPPORTED — Install @microsoft/microsoft-graph-client and call this.context.msGraphClientFactory on SPSE.',
            'NOT SUPPORTED natively — MSGraphClient is SharePoint Online / Entra ID only. On SPSE, read user profile data via SharePoint REST API v1 (SPHttpClient) or an authorized on-prem API.',
            'SUPPORTED — As long as the site uses a Classic Team Site template.',
            'SUPPORTED — Enable skipFeatureDeployment: true in package-solution.json to unlock MSGraphClient.'
          ],
          correctIndex: 1,
          explanation: 'MSGraphClient and AadHttpClient do not exist in SPSE SPFx (v1.4.1/v1.5). Use SPHttpClient + SharePoint REST API v1 (/_api/SP.UserProfiles.PeopleManager or /_api/web/currentuser) or an internal on-prem Web API.'
        },
        {
          id: 'L1A_2',
          points: 5,
          title: 'Scenario 2: Colored Badges on a Classic Task List',
          scenario: 'The PMO asks: "We have a Classic Team Site on SPSE with a Classic Task List. Build an SPFx Field Customizer to turn the Priority column into colored badges."',
          question: 'What must you tell the PMO?',
          options: [
            'SUPPORTED — SPFx Field Customizers work identically on Classic and Modern lists.',
            'NOT SUPPORTED on Classic lists — SPFx Extensions only run on Modern views/pages. The list must switch to the Modern experience first (or use a supported Web Part / Modern view).',
            'SUPPORTED — Just run gulp serve --classic to enable Field Customizers on Classic lists.',
            'NOT SUPPORTED — SPSE does not support SPFx Extensions on ANY page.'
          ],
          correctIndex: 1,
          explanation: 'SPSE DOES support SPFx Extensions, but ONLY on Modern pages and Modern lists — never on Classic lists!'
        },
        {
          id: 'L1A_3',
          points: 5,
          title: 'Scenario 3: React 18 Hooks & Fluent UI v8',
          scenario: 'A frontend developer says: "Let\'s install @fluentui/react v8 and write our new SPSE SPFx Web Part with React 18 functional components using useState and useEffect."',
          question: 'How should you guide this developer for SPSE?',
          options: [
            'Approve it — React 18 Hooks and Fluent UI v8 are the SPSE standard.',
            'Stop them — SPSE SPFx v1.4.1/v1.5 runs React 15.6.2 / 16.3.2 (Class Components ONLY, no Hooks) and Office UI Fabric React v5.x.',
            'Approve Fluent UI v8, as long as they use Node.js v24.',
            'Tell them SPFx does not support React at all on SPSE.'
          ],
          correctIndex: 1,
          explanation: 'React Hooks require React 16.8+ and Fluent UI v8 requires newer React/TS. On SPSE, build with React Class Components and Office UI Fabric React v5.'
        },
        {
          id: 'L1A_4',
          points: 5,
          title: 'Scenario 4: Legacy Low-Trust SharePoint Add-in',
          scenario: 'Your SharePoint Admin asks: "We still maintain a low-trust SharePoint-hosted Add-in displaying KPIs inside an iframe on our SPSE farm. Should we keep extending it or plan a migration to SPFx?"',
          question: 'What is the right strategic advice?',
          options: [
            'Keep investing in the low-trust Add-in — Microsoft recommends Add-ins over SPFx for SPSE.',
            'Plan migration to SPFx — low-trust SharePoint Add-ins in SPSE are scheduled for disablement (Jan 2027), and SPFx is the supported modern replacement without iframes.',
            'Rewrite it as a Full-Trust Farm Solution (.wsp) running inside IIS.',
            'Replace it with a Script Editor Web Part on Modern pages.'
          ],
          correctIndex: 1,
          explanation: 'With low-trust SharePoint Add-ins scheduled for disablement in SPSE (Jan 2027), migrating to SPFx removes iframe overhead and ensures long-term support.'
        },
        {
          id: 'L1A_5',
          points: 5,
          title: 'Scenario 5: Safe Preview Against Shared Company Test Farm',
          scenario: 'You want to preview a new read-only Web Part against live data in an "IT Announcements" list at https://spse-test.company.local/sites/it — without uploading a .sppkg or affecting other testers.',
          question: 'Which workflow guarantees ZERO changes to the test server?',
          options: [
            'Upload the .sppkg to the Web Application App Catalog with skipFeatureDeployment: true, test it, and delete it later.',
            'Run `gulp serve --nobrowser` locally and open `https://spse-test.company.local/sites/it/_layouts/15/workbench.aspx` in your browser using read-only GET queries.',
            'Copy your compiled JS files directly into C:\\inetpub\\wwwroot on the SharePoint server.',
            'It is impossible to preview against live SharePoint data without uploading a .sppkg.'
          ],
          correctIndex: 1,
          explanation: 'Hosted Workbench streams your local bundle into YOUR browser tab only — nothing is uploaded to the server and nobody else can see it.'
        },
        {
          id: 'L1A_6',
          points: 5,
          title: 'Scenario 6: One Web Part for Both Classic & Modern Pages',
          scenario: 'Corporate Comms wants ONE Company News SPFx Web Part that works on BOTH their Modern Communication Sites AND their older Classic Publishing Pages in SPSE.',
          question: 'Can a single SPFx Web Part support both?',
          options: [
            'NO — SPFx Web Parts only work on Modern pages.',
            'YES — SPFx Web Parts work on BOTH Classic and Modern pages in SPSE (using SPFx v1.4.1/v1.5, supportedHosts: ["SharePointWebPart"], and scoped CSS Modules).',
            'NO — You must build a Classic .wsp for Publishing pages and SPFx for Modern pages.',
            'YES — Only if you convert it into an Application Customizer.'
          ],
          correctIndex: 1,
          explanation: 'SPFx Web Parts are supported on both Classic and Modern pages in SPSE — making them ideal for hybrid Classic+Modern enterprise intranets!'
        }
      ]
    },
    {
      id: 'lab1b',
      title: 'Lab 1B · SPFx Package & Config Inspector',
      shortTitle: '1B · Config & .sppkg Audit',
      desc: '7 real manifest/JSON bug-hunting audits (35 pts)',
      maxPoints: 35,
      questions: [
        {
          id: 'L1B_1',
          points: 5,
          title: 'Audit 1: Duplicate GUID Trap',
          code: `// CompanyNewsWebPart.manifest.json\n"id": "11111111-1111-4111-8111-111111111111"\n\n// config/package-solution.json\n"solution": {\n  "id": "11111111-1111-4111-8111-111111111111"\n}`,
          question: 'What is wrong with these two configuration files?',
          options: [
            'GUIDs must be all uppercase letters.',
            'solution.id (the package GUID) and webPartManifest.id (the component GUID) MUST be two DIFFERENT unique UUID v4 values.',
            'package-solution.json should not contain an "id" property.',
            'Nothing is wrong — they are supposed to match.'
          ],
          correctIndex: 1,
          explanation: 'The solution package and each individual Web Part/Extension inside it must always have their own distinct UUID v4 GUIDs.'
        },
        {
          id: 'L1B_2',
          points: 5,
          title: 'Audit 2: Unsupported Hosts Copied from SPO',
          code: `// CompanyNewsWebPart.manifest.json\n"componentType": "WebPart",\n"manifestVersion": 2,\n"supportedHosts": ["SharePointWebPart", "TeamsTab", "SharePointFullPage"]`,
          question: 'Which `supportedHosts` array is clean and valid for an SPSE Web Part?',
          options: [
            '["SharePointWebPart", "TeamsTab"]',
            '["SharePointWebPart"]',
            '["SharePointFullPage"]',
            '["ClassicWebPart", "ModernWebPart"]'
          ],
          correctIndex: 1,
          explanation: 'TeamsTab and SharePointFullPage are SharePoint Online / M365 cloud hosts. On SPSE, keep supportedHosts strictly to ["SharePointWebPart"].'
        },
        {
          id: 'L1B_3',
          points: 5,
          title: 'Audit 3: Broken SharePoint Solution Version',
          code: `// config/package-solution.json\n"solution": {\n  "name": "company-news-client-side-solution",\n  "version": "1.0"\n}`,
          question: 'Why will SharePoint reject `"version": "1.0"` inside `package-solution.json`?',
          options: [
            'SharePoint solutions require a 4-part version string like "1.0.0.0" (Major.Minor.Build.Revision).',
            'Versions must start with the letter "v" (e.g., "v1.0").',
            'SharePoint only accepts version "1.4.1".',
            'Version must be an integer without quotes.'
          ],
          correctIndex: 0,
          explanation: 'Unlike npm\'s 3-part semver ("1.0.0"), SharePoint .sppkg manifests require a 4-part version string like "1.0.0.0"!'
        },
        {
          id: 'L1B_4',
          points: 5,
          title: 'Audit 4: Missing CDN / Broken Script Loading',
          code: `// config/package-solution.json\n"includeClientSideAssets": false\n\n// config/write-manifests.json\n{ "cdnBasePath": "<!-- PATH TO CDN -->" }`,
          question: 'You have NO separate on-prem CDN server. How should you fix this so your JS/CSS assets deploy safely inside the `.sppkg`?',
          options: [
            'Leave includeClientSideAssets: false and set cdnBasePath to "http://localhost:4321".',
            'Set "includeClientSideAssets": true in package-solution.json so SharePoint bundles and hosts the assets automatically in the App Catalog\'s ClientSideAssets library.',
            'Delete write-manifests.json and rename the project.',
            'Change zippedPackage to end in .wsp.'
          ],
          correctIndex: 1,
          explanation: 'Setting includeClientSideAssets: true packages your JS/CSS right inside the .sppkg — the cleanest, zero-extra-server approach for SPSE!'
        },
        {
          id: 'L1B_5',
          points: 5,
          title: 'Audit 5: Governance Risk of `skipFeatureDeployment`',
          code: `// config/package-solution.json\n"solution": {\n  "name": "hr-only-tool",\n  "skipFeatureDeployment": true\n}`,
          question: 'If an admin uploads this to the Web Application App Catalog and checks the global deploy box, what is the risk?',
          options: [
            'The Web Part will fail to compile.',
            'The HR-only Web Part becomes immediately available on ALL sites across the entire Web Application — setting skipFeatureDeployment: false (or using a Site Collection App Catalog) enforces tighter opt-in control.',
            'It disables HTTPS across the farm.',
            'It prevents the Web Part from loading on Modern pages.'
          ],
          correctIndex: 1,
          explanation: 'With skipFeatureDeployment: true, tenant/web-app-wide deployment exposes the component everywhere immediately. Keeping it false (or scoping via a Site Collection App Catalog) gives admins controlled rollout.'
        },
        {
          id: 'L1B_6',
          points: 5,
          title: 'Audit 6: Checking a Vendor `package.json` for SPSE Compatibility',
          code: `// vendor-package/package.json\n"dependencies": {\n  "@microsoft/sp-core-library": "1.14.0",\n  "@microsoft/sp-webpart-base": "1.14.0",\n  "react": "16.13.1"\n}`,
          question: 'Is this vendor project compatible with SharePoint Server Subscription Edition?',
          options: [
            'YES — Anything starting with 1.x works on SPSE.',
            'NO — SPFx 1.14.0 exceeds SPSE\'s v1.0–v1.5 ceiling (and React 16.13.1 exceeds SPSE\'s runtime).',
            'YES — As long as you install Node.js v8.17.0 on your laptop.',
            'YES — As long as includeClientSideAssets is true.'
          ],
          correctIndex: 1,
          explanation: 'SPSE only supports SPFx v1.0 through v1.5 (v1.4.1 baseline). Changing your local Node version cannot make SPSE\'s server runtime support SPFx 1.14.0!'
        },
        {
          id: 'L1B_7',
          points: 5,
          title: 'Audit 7: Why `.module.scss` Matters on Enterprise Portals',
          code: `// CompanyNewsWebPart.module.scss\n.newsCard {\n  background-color: "[theme:themePrimary, default:#0078d7]";\n}`,
          question: 'What are the TWO benefits of using `.module.scss` with a `[theme:...]` token?',
          options: [
            'It runs SQL queries faster and disables Classic pages.',
            'CSS Modules scope class names uniquely so your styles never break SharePoint\'s ribbon/nav, and the theme token automatically matches each site\'s SharePoint color palette!',
            'It automatically upgrades SPFx 1.4.1 to SPFx 1.20.',
            'It encrypts the .sppkg zip file with a password.'
          ],
          correctIndex: 1,
          explanation: 'CSS Modules prevent global CSS collisions with SharePoint chrome, and theme tokens make your Web Part look native on any site theme!'
        }
      ]
    },
    {
      id: 'lab1c',
      title: 'Lab 1C · Any-Farm Inspector & REST URL Lab',
      shortTitle: '1C · Farm Checks & REST Lab',
      desc: '7 real-world farm inspection & REST URL challenges (35 pts)',
      maxPoints: 35,
      questions: [
        {
          id: 'L1C_1',
          points: 5,
          title: 'Farm Check 1: Opening Hosted Workbench Safely',
          scenario: 'You walk onto a new SPSE test site at `https://portal.corp.local/sites/finance/`.',
          question: 'Which exact URL opens the SharePoint Hosted Workbench on that site without deploying anything?',
          options: [
            'https://portal.corp.local/sites/finance/_api/workbench',
            'https://portal.corp.local/sites/finance/_layouts/15/workbench.aspx',
            'https://portal.corp.local/_layouts/15/centraladmin/workbench.aspx',
            'https://portal.corp.local/sites/finance/temp/workbench.html'
          ],
          correctIndex: 1,
          explanation: 'Every modern-capable SPSE site has Hosted Workbench built in at `/_layouts/15/workbench.aspx` appended to the full site URL (e.g. `https://portal.corp.local/sites/finance/_layouts/15/workbench.aspx`)! (`temp/workbench.html` is the Local Workbench on localhost:4321.)'
        },
        {
          id: 'L1C_2',
          points: 5,
          title: 'Farm Check 2: Checking Logged-In Identity & Admin Rights',
          scenario: 'You want to quickly verify what LoginName, Email, and IsSiteAdmin status SPSE sees for your current browser session on `https://portal.corp.local/sites/finance`.',
          question: 'Which read-only REST URL can you paste directly into your browser address bar?',
          options: [
            'https://portal.corp.local/sites/finance/_api/web/currentuser?$select=Title,LoginName,Email,IsSiteAdmin',
            'https://portal.corp.local/sites/finance/_api/graph/me',
            'https://portal.corp.local/sites/finance/_api/farm/whoami',
            'https://portal.corp.local/sites/finance/_layouts/15/currentuser.json'
          ],
          correctIndex: 0,
          explanation: '/_api/web/currentuser returns the exact claims identity, email, and IsSiteAdmin boolean for your current authenticated browser session.'
        },
        {
          id: 'L1C_3',
          points: 5,
          title: 'Farm Check 3: Best-Practice List Items Query',
          scenario: 'You need to read the newest 10 items from a list named `IT Tickets` at `https://portal.corp.local/sites/it`, pulling ONLY `Id`, `Title`, and `Created`.',
          question: 'Which REST URL follows SPSE performance & encoding best practices?',
          options: [
            "https://portal.corp.local/sites/it/_api/web/lists/getbytitle('IT Tickets')/items",
            "https://portal.corp.local/sites/it/_api/web/lists/getbytitle('IT%20Tickets')/items?$select=Id,Title,Created&$orderby=Created desc&$top=10",
            "https://portal.corp.local/sites/it/_api/site/lists/IT_Tickets/allitems?limit=10",
            "https://portal.corp.local/sites/it/_api/web/items('IT%20Tickets')?$max=10"
          ],
          correctIndex: 1,
          explanation: 'It targets /_api/web, URL-encodes the space (%20), limits columns with $select, sorts with $orderby=Created desc, and caps rows with $top=10!'
        },
        {
          id: 'L1C_4',
          points: 5,
          title: 'Farm Check 4: Escaping Apostrophes in OData Filters',
          scenario: 'You need to filter a `Staff` list where `LastName` equals `O\'Brien` (with an apostrophe).',
          question: 'Which `$filter` clause is valid in SharePoint REST API v1?',
          options: [
            "$filter=LastName eq 'O'Brien'",
            "$filter=LastName eq 'O''Brien'",
            "$filter=LastName == \"O'Brien\"",
            "$filter=LastName eq 'O\\'Brien'"
          ],
          correctIndex: 1,
          explanation: "OData requires doubling single quotes inside string literals (' -> ''): $filter=LastName eq 'O''Brien'."
        },
        {
          id: 'L1C_5',
          points: 5,
          title: 'Farm Check 5: Spotting Lists Near the 5,000-Item Threshold',
          scenario: 'Before building a Web Part on a new farm site, you want a fast read-only list of every visible List/Library AND its exact `ItemCount` right in your browser.',
          question: 'Which read-only REST URL gives you that immediately?',
          options: [
            'https://portal.corp.local/sites/ops/_api/web/lists?$select=Title,ItemCount&$filter=Hidden eq false',
            'https://portal.corp.local/sites/ops/_api/site/allcounts',
            'https://portal.corp.local/sites/ops/_api/web/sql/tables',
            'https://portal.corp.local/sites/ops/_layouts/15/threshold.aspx'
          ],
          correctIndex: 0,
          explanation: 'Querying /_api/web/lists?$select=Title,ItemCount&$filter=Hidden eq false immediately exposes every visible list and its item count on any site!'
        },
        {
          id: 'L1C_6',
          points: 5,
          title: 'Farm Check 6: Identifying a Site\'s Template & Classic/Modern Type via Pure REST API',
          scenario: 'On a Modern SPSE page, typing `_spPageContextInfo` in the browser console fails because that legacy global is unavailable. You want to safely inspect the site\'s exact URL, `WebTemplate`, and `Configuration` (e.g., `STS#3` Modern Team vs. `STS#0` Classic Team) at `https://portal.corp.local/sites/ops`.',
          question: 'Which validated read-only SharePoint REST API v1 URL gives you that cleanly?',
          options: [
            'https://portal.corp.local/sites/ops/_api/web?$select=Id,Title,Url,ServerRelativeUrl,WebTemplate,Configuration,Language',
            'https://portal.corp.local/sites/ops/_api/pagecontextinfo',
            'https://portal.corp.local/sites/ops/package.json',
            'https://portal.corp.local/sites/ops/_layouts/15/template.json'
          ],
          correctIndex: 0,
          explanation: 'Using `/_api/web?$select=Id,Title,Url,ServerRelativeUrl,WebTemplate,Configuration,Language` works reliably on both Classic and Modern SPSE sites without relying on deprecated `_spPageContextInfo`!'
        },
        {
          id: 'L1C_7',
          points: 5,
          title: 'Farm Check 7: Offline Inspection of an `.sppkg` Package',
          scenario: 'A vendor emails you `hr-widget.sppkg` and asks you to upload it to your test farm\'s App Catalog today.',
          question: 'What is the safest FIRST step before touching the farm?',
          options: [
            'Upload it straight to the Web Application App Catalog and see if errors appear.',
            'Make a copy on your PC, rename `hr-widget.sppkg` to `hr-widget.zip`, and inspect AppManifest.xml, version, GUIDs, and ClientSideAssets offline first.',
            'Run it with Node.js v24 on your laptop.',
            'Convert it to a .wsp using Central Admin.'
          ],
          correctIndex: 1,
          explanation: 'Renaming a copy of .sppkg to .zip lets you safely audit everything inside completely offline with zero risk to the farm.'
        }
      ]
    }
  ],

  // ===== MASTERY GATE EXAM v2 (Section A: 10 MCQ x 6 pts = 60 pts + Section B: 4 Short Scenarios x 10 pts = 40 pts = 100 pts) =====
  examMcq: [
    {
      id: 'E1',
      points: 6,
      question: '1. In SharePoint REST APIs and SPFx `pageContext`, what is the exact difference between `site` and `web`?',
      options: [
        '`site` is the subsite and `web` is the IIS Web Application.',
        '`site` is the Site Collection container (SPSite), while `web` is the specific current Site or Subsite (SPWeb) where Lists live.',
        'They are identical aliases that return the same object.',
        '`site` is for Classic pages and `web` is for Modern pages.'
      ],
      correctIndex: 1,
      explanation: 'site = Site Collection (SPSite); web = specific Site/Subsite (SPWeb).'
    },
    {
      id: 'E2',
      points: 6,
      question: '2. Why is SPFx safer for a SharePoint Server SE farm than legacy Farm Solutions (.wsp)?',
      options: [
        'SPFx runs purely in the user\'s browser (HTML/CSS/JS) with zero custom server-side C# running in IIS (w3wp.exe) and zero privilege elevation.',
        'SPFx runs inside SQL Server stored procedures instead of IIS.',
        'SPFx automatically disables user permissions so errors never happen.',
        'SPFx runs inside an isolated iframe on a separate server.'
      ],
      correctIndex: 0,
      explanation: 'Client-side browser execution protects farm uptime and enforces exact user permissions.'
    },
    {
      id: 'E3',
      points: 6,
      question: '3. What is the maximum officially supported SPFx version range on SharePoint Server Subscription Edition, and what Node.js version is needed to build v1.4.1 solutions?',
      options: [
        'SPFx v1.0–v1.18 with Node.js v18',
        'SPFx v1.0–v1.5 (v1.4.1 universal Yeoman baseline) with Node.js v8.x (e.g., v8.17.0)',
        'SPFx v1.0–v1.10 with Node.js v12',
        'All SharePoint Online SPFx versions with Node.js v24'
      ],
      correctIndex: 1,
      explanation: 'SPSE supports SPFx v1.0–v1.5 (v1.4.1 Yeoman baseline) built with Node.js v8.x (v8.17.0).'
    },
    {
      id: 'E4',
      points: 6,
      question: '4. Which UI framework combination works natively on SPSE SPFx v1.4.1 / v1.5?',
      options: [
        'React 18 Functional Components with Hooks + @fluentui/react v9',
        'React 15.6.2 / 16.3.2 Class Components (no Hooks) + Office UI Fabric React v5.x',
        'React 17 Hooks + @fluentui/react v8',
        'SPFx on SPSE forbids React completely'
      ],
      correctIndex: 1,
      explanation: 'SPSE SPFx runs pre-Hooks React (15.6.2 / 16.3.2 Class Components) and Office UI Fabric React v5.'
    },
    {
      id: 'E5',
      points: 6,
      question: '5. Which statement accurately describes Classic vs. Modern page support for SPFx in SPSE?',
      options: [
        'Both SPFx Web Parts and SPFx Extensions work on Classic and Modern pages.',
        'SPFx Web Parts work on BOTH Classic and Modern pages; SPFx Extensions work ONLY on Modern pages and Modern lists.',
        'SPFx Web Parts work only on Modern pages; Extensions work on Classic pages.',
        'Neither works on Classic pages.'
      ],
      correctIndex: 1,
      explanation: 'Web Parts = Classic & Modern. Extensions (App Customizer, Field Customizer, Command Set) = Modern ONLY.'
    },
    {
      id: 'E6',
      points: 6,
      question: '6. Which statement is TRUE about testing with SharePoint Hosted Workbench (`/_layouts/15/workbench.aspx`) while `gulp serve --nobrowser` runs on your laptop?',
      options: [
        'It uploads a temporary .sppkg into the App Catalog that all users on the site can see.',
        'It loads your local bundle strictly in YOUR browser tab with zero server upload or farm changes — safe for read-only live data previews!',
        'It only works with fake mock data and cannot read real lists.',
        'It requires Farm Administrator permissions to open.'
      ],
      correctIndex: 1,
      explanation: 'Hosted Workbench runs strictly in your own browser session against real SharePoint auth & data without modifying the farm.'
    },
    {
      id: 'E7',
      points: 6,
      question: '7. Inspecting `package-solution.json`, which set of bugs would break deployment or cause unintended farm-wide exposure on SPSE?',
      options: [
        '4-part version "1.0.0.0", unique solution.id, includeClientSideAssets: true, skipFeatureDeployment: false',
        '2-part version "1.0", solution.id copied identical to webPartManifest.id, includeClientSideAssets: false with placeholder cdnBasePath, and skipFeatureDeployment: true',
        'zippedPackage set to "solution/hr-portal.sppkg"',
        'Using UUID v4 format for both distinct IDs'
      ],
      correctIndex: 1,
      explanation: 'Every single one of those four issues (2-part version, duplicate GUID, missing CDN with includeClientSideAssets: false, unintended global skipFeatureDeployment: true) is a real production pitfall!'
    },
    {
      id: 'E8',
      points: 6,
      question: '8. Why must you avoid `MSGraphClient` in SPSE SPFx projects, and what replaces it for SharePoint data?',
      options: [
        'MSGraphClient is cloud-only (Microsoft Entra ID / M365). On SPSE, use `SPHttpClient` with SharePoint REST API v1 (`/_api/...`).',
        'MSGraphClient only works on Classic sites; use CSOM C# instead.',
        'MSGraphClient is too slow; use Local Workbench instead.',
        'MSGraphClient works fine on SPSE if you install Node v8.'
      ],
      correctIndex: 0,
      explanation: 'On-premises SPSE uses SPHttpClient + SharePoint REST API v1 (/_api/...) for SharePoint data and HttpClient for external on-prem APIs.'
    },
    {
      id: 'E9',
      points: 6,
      question: '9. You need a read-only REST URL on `https://spse-test.corp.local/sites/comms` to fetch ONLY `Id`, `Title`, and `Created` for the newest 10 items in `Announcements`. Which URL is right?',
      options: [
        "https://spse-test.corp.local/sites/comms/_api/site/lists/Announcements/items?top=10",
        "https://spse-test.corp.local/sites/comms/_api/web/lists/getbytitle('Announcements')/items?$select=Id,Title,Created&$orderby=Created desc&$top=10",
        "https://spse-test.corp.local/sites/comms/_api/web/lists/getbytitle('Announcements')/items",
        "https://spse-test.corp.local/sites/comms/_layouts/15/Announcements.json?$top=10"
      ],
      correctIndex: 1,
      explanation: 'Uses /_api/web, getbytitle(\'Announcements\'), $select for exact columns, $orderby=Created desc for newest first, and $top=10!'
    },
    {
      id: 'E10',
      points: 6,
      question: '10. What is the safest way for a SharePoint Admin to audit a vendor\'s `.sppkg` file AND inspect a target SPSE site\'s template, user identity, and lists without changing anything?',
      options: [
        'Upload the .sppkg to Central Admin and restart IIS.',
        'Rename a local copy of `.sppkg` to `.zip` to audit its manifest/assets offline, and inspect the target site via read-only SharePoint REST API v1 (`/_api/web`, `/_api/web/currentuser`, `/_api/web/lists`).',
        'Install the .sppkg on the root site collection and inspect `_spPageContextInfo` in the console.',
        'Edit web.config to enable verbose SPFx logging.'
      ],
      correctIndex: 1,
      explanation: 'Offline `.sppkg` -> `.zip` auditing and read-only SharePoint REST API v1 `GET` URLs work reliably across SPSE with zero footprint on the farm.'
    }
  ],

  examScenarios: [
    {
      key: 's1',
      num: 'S1',
      pts: 10,
      title: 'New Farm First-Day Audit (Read-Only REST API)',
      prompt: 'You are assigned to a brand-new SPSE test site at `https://spse-qa.corp.local/sites/ops`. Write **3 exact full read-only SharePoint REST API v1 URLs** (no placeholders, no `_spPageContextInfo`) you would open in your browser to check: (1) Web title, URL & Classic/Modern template (`WebTemplate`/`Configuration`), (2) your authenticated identity & `IsSiteAdmin` flag, and (3) all visible lists & their `ItemCount` (plus note the Hosted Workbench URL).'
    },
    {
      key: 's2',
      num: 'S2',
      pts: 10,
      title: 'Explaining a Broken Vendor Package to Management',
      prompt: 'A contractor sends you a project whose `package.json` uses `@microsoft/sp-webpart-base: 1.18.2`, `react: 17.0.1`, `@fluentui/react: 8.106.4`, and code calling `this.context.msGraphClientFactory`. In 3–4 clear sentences, explain to your manager why this will NOT work on SharePoint Server Subscription Edition and list the SPSE-compatible alternatives.'
    },
    {
      key: 's3',
      num: 'S3',
      pts: 10,
      title: 'Zero-Impact Preview on a Restricted Company Test Farm',
      prompt: 'Your IT Ops lead says: "Do not upload any `.sppkg` files to our shared SPSE test farm while you learn." Explain in plain steps how you develop your Web Part offline first, and then preview it against a real list on the test farm with zero server changes.'
    },
    {
      key: 's4',
      num: 'S4',
      pts: 10,
      title: 'Security Boundaries & Department-Scoped App Catalog Governance',
      prompt: 'Answer both parts briefly: (a) Can an SPFx Web Part using `SPHttpClient` reveal a restricted HR Salary list to regular employees who lack SharePoint permissions? Why? (b) When Legal approves a custom Web Part meant ONLY for `/sites/legal`, which App Catalog scope and `skipFeatureDeployment` setting should you recommend?'
    }
  ],

  sppkgAuditChecklist: [
    { id: 'chk1', text: 'Copied file and renamed `.sppkg` -> `.zip` locally (zero farm upload yet).' },
    { id: 'chk2', text: 'Verified `package.json` / manifests target SPSE-supported SPFx v1.0–v1.5 (v1.4.1 baseline), NOT SPO v1.6–v1.24+.' },
    { id: 'chk3', text: 'Verified `solution.id` and every component `manifest.id` are valid, DIFFERENT UUID v4 GUIDs.' },
    { id: 'chk4', text: 'Verified 4-part SharePoint version number (e.g., `1.0.0.0`) in `AppManifest.xml` / `package-solution.json`.' },
    { id: 'chk5', text: 'Verified asset hosting: `ClientSideAssets/` is bundled inside the `.sppkg` OR `cdnBasePath` points to an approved internal IIS/SharePoint URL (never `<!-- PATH TO CDN -->`).' },
    { id: 'chk6', text: 'Verified `skipFeatureDeployment` and App Catalog target scope (Site Collection App Catalog for department-only apps vs. Web App App Catalog for global apps).' }
  ],

  changelog: [
    {
      version: 'v2.3',
      date: '2026-11-27',
      status: 'Current Release on main',
      badgeClass: 'pill-green',
      reviewer: 'AI-Generated · Reviewed by Felipe Coutinho Ferrezin',
      highlights: [
        'Simple Automatic 60% Unlock Engine: Reaching `>= 60%` on Lesson Review Checks, Hands-On Lab (Multiple Choice), AND Mastery Test Section A now automatically unlocks the next module immediately — no manual waiting!',
        'Module 2 Active & Live (7 Chapters · 21 Checks): Released complete **Module 2: Modern JS & TypeScript Essentials for SPSE** (active immediately alongside Module 1), starting with **Chapter 01: Local Setup (VS Code, Node.js & Running JS/TS)**, plus PowerShell analogies, SPSE TS 2.4/3.x compiler guardrails, 20 multiple-choice lab challenges, and a 10-question auto-graded Mastery Test.',
        'Dedicated Per-Module Field Kit: Every module now has its own Field Kit with tailored instructions — **Module 1** keeps the Read-Only SPSE Farm Field Kit, **Module 2** introduces the **Local VS Code, Node.js & TypeScript Dev Field Kit** (live folder/shell generator, starter `.js`/`.ts` files & setup checklist), and Modules 3–10 include tailored Field Kit blueprints.',
        'Clear In-Development Status for Modules 03–10: Added visible `In Dev` badges across the sidebar, top notice bar, Roadmap tab, and locked previews so learners clearly see that **Modules 01–02 are active** while **Modules 03–10 are still in development**.'
      ]
    },
    {
      version: 'v2.2',
      date: '2026-11-27',
      status: 'Released on main',
      badgeClass: 'pill-green',
      reviewer: 'AI-Generated · Reviewed by Felipe Coutinho Ferrezin',
      highlights: [
        'Wide-Monitor Adaptive Layout: Removed the cramped `1160px` centered cap so the workspace adapts smoothly to standard laptops, Full HD (`1920px`), and ultrawide monitors with zero wasted left margin.',
        'Left-Aligned Full-Title Chapters Menu: Positioned the **Chapters** navigation rail flush to the left beside the sidebar with adaptive width (`248px–310px`) and full readable chapter titles (no more cut-off titles).',
        'Improved Table Column Readability: Wrapped long URL code pills cleanly inside tables and expanded wide-table `PURPOSE` columns (`min-width: 280px`, `34%` share) so descriptions read smoothly across wide lines instead of narrow vertical strips.',
        'Adaptive Multi-Column Grids: Upgraded Farm Field Kit and Roadmap grids to auto-adapt cleanly (`auto-fit`) to wider screens.'
      ]
    },
    {
      version: 'v2.1',
      date: '2026-11-27',
      status: 'Released on main',
      badgeClass: 'pill-green',
      reviewer: 'AI-Generated · Reviewed by Felipe Coutinho Ferrezin',
      highlights: [
        'Validated Pure SharePoint REST API v1 (`GET`) Only: Removed deprecated `_spPageContextInfo`, `.CanvasZone` checks, and `/_vti_pvt/service.cnf` across all Lessons, Farm Field Kit, Lab 1C, and Mastery Exam.',
        'Zero-Placeholder Full URLs + Live Auto-Fill: Eliminated `<webUrl>` / `<your-spse-site>` placeholders everywhere. Setting your SPSE site URL once in **Farm Field Kit** automatically updates every Lesson chapter\'s farm checks locally.',
        'Optional Server Admin Reference: Tucked read-only `Get-SP*` SharePoint Management Shell commands into a collapsible drawer inside Farm Field Kit so all primary checks stay 100% browser REST API.',
        'Dedicated Changes Section & Governance: Added this Changelog section + `View Changes` quick button, isolated ongoing updates to the `dev` branch, added attribution/in-development tags, and hardened `.gitignore` to never upload `.env` or secret files.'
      ]
    },
    {
      version: 'v2.0',
      date: '2026-11-26',
      status: 'Released on main',
      badgeClass: 'pill-green',
      reviewer: 'AI-Generated · Reviewed by Felipe Coutinho Ferrezin',
      highlights: [
        'Admin-First Lesson Redesign: Rewrote Module 1 specifically for SharePoint Admins new to SPFx with Purpose cards, Admin Analogies, Real-World Examples, Interactive Hierarchy & File Tree Explorers, and 3 Review Questions in every chapter (18 checks total).',
        '100% Multiple-Choice Hands-On Lab: 20 practical scenario challenges across Architecture Triage (1A), Config & `.sppkg` Audit (1B), and Farm Checks & REST Lab (1C) with instant auto-grading and explanations.',
        'Portable Farm Field Kit & Offline `.sppkg` Audit Checklist: Live read-only URL builder with OData escaping plus a 6-step `.sppkg` -> `.zip` pre-upload audit checklist.',
        'Dual-Mode GitHub Pages Architecture: Automatic browser `localStorage` persistence on GitHub Pages + local Node.js workspace sync + 1-click Download Report (`.md`).'
      ]
    }
  ]
};
