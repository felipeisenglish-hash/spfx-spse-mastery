# Module 1 (v2): SPSE & SPFx Fundamentals — From SharePoint Admin to SPFx Developer

> **Who this is for:** You already understand SharePoint from an Admin or Power User perspective (sites, lists, permissions, Central Admin, maybe `.wsp` packages), and you have **zero prior experience with SPFx**.
>
> **Best Way to Study:** Open the interactive web academy at **http://127.0.0.1:3777** — every chapter below includes clickable explorers, **Check On Any Farm** read-only commands, and **2–3 review questions** at the end of every section!

---

## Chapter 1: SharePoint Server SE & The Object Hierarchy (Admin View -> Developer View)

### Plain-English Explanation
As a SharePoint Admin, you already know how SharePoint organizes everything inside Central Administration and IIS. As an SPFx developer, you work inside that **exact same hierarchy** — you just learn the developer names and API addresses for each layer:

```text
SharePoint Farm               (Your Windows + SQL Server cluster — Central Admin & Get-SPFarm)
 └── Web Application          (An IIS Website, e.g. https://intranet.company.local — holds Tenant/WebApp App Catalog)
      └── Site Collection     (Developer name: "site" -> /_api/site  |  e.g. .../sites/hr)
           └── Site / Subsite (Developer name: "web"  -> /_api/web   |  e.g. .../sites/hr/onboarding)
                ├── Lists & Libraries (Tables & File Repositories -> /_api/web/lists)
                └── Items, Files & Pages (Rows, Docs & Web Part Pages)
```

### Purpose — Why This Matters in SPFx
When you write SPFx code to read a list or check permissions, SharePoint gives your code a built-in helper object called `this.context.pageContext`. If you ask for `site` when you meant `web`, your code looks at the **Site Collection container** instead of the **current site/subsite** — and fails to find your lists!

### Concrete Example
Suppose a user opens a page inside the Onboarding subsite: `https://intranet.corp.local/sites/hr/onboarding/SitePages/Home.aspx`
- `pageContext.site.absoluteUrl` -> `https://intranet.corp.local/sites/hr` (the Site Collection)
- `pageContext.web.absoluteUrl` -> `https://intranet.corp.local/sites/hr/onboarding` (the exact current Site/Web)

### Check On Any Farm (100% Read-Only SharePoint REST API v1)
Replace `https://spse-test.company.local/sites/it` with your real full site URL (never rely on legacy `_spPageContextInfo`, which is unavailable on Modern SPSE pages!):
1. **Inspect Web Title, URL & Template:**
   `https://spse-test.company.local/sites/it/_api/web?$select=Id,Title,Url,ServerRelativeUrl,WebTemplate,Configuration,Language`
2. **Compare Parent Site Collection (`site`):**
   `https://spse-test.company.local/sites/it/_api/site?$select=Id,Url,ServerRelativeUrl`
3. **Check Your Identity & Site Admin Flag:**
   `https://spse-test.company.local/sites/it/_api/web/currentuser?$select=Id,Title,LoginName,Email,IsSiteAdmin`

---

## Chapter 2: Classic vs. Modern Pages — And Why SPFx Replaced Legacy Tools

### Plain-English Explanation
In SharePoint Server Subscription Edition, farms commonly contain a mix of **Classic sites** (old top ribbon, Wiki/Web Part/Publishing pages) and **Modern sites** (clean responsive layout, "+" button to add web parts, Modern Lists).

- **SPFx Web Parts** (visual widgets placed inside a page) work on **BOTH Classic AND Modern pages**.
- **SPFx Extensions** (global header/footer banners, custom list column formatting, custom list toolbar buttons) work **ONLY on Modern pages and Modern lists**.

### Purpose — Why Microsoft Built SPFx (Admin Perspective)
As an Admin, remember the headaches of older SharePoint customizations:
1. **Farm Solutions (`.wsp`):** Full-trust C# DLLs running inside IIS (`w3wp.exe`). One buggy web part could leak memory and crash the whole farm, and installing required IIS resets / downtime.
2. **SharePoint Add-ins:** Loaded inside slow `<iframe>` boxes with painful App Domain/OAuth config — and **Microsoft is disabling low-trust SharePoint Add-ins in SPSE (scheduled January 2027)**.
3. **Script Editor Web Parts:** People pasted untrusted JavaScript straight into pages — impossible to govern or audit.
4. **SPFx solves all three:** 100% browser-side (JavaScript/TypeScript + HTML + CSS) — **zero C# code runs on your SharePoint servers**, no `<iframe>`, strictly runs with **the signed-in user's own SharePoint permissions** (never elevates privileges), and is centrally governed via **App Catalogs (`.sppkg`)**.

### Check On Any Farm (100% Read-Only)
- **Check Site Template via REST API:** Open `https://spse-test.company.local/sites/it/_api/web?$select=Title,Url,WebTemplate,Configuration` (`STS` + `3` = Modern Team, `SITEPAGEPUBLISHING` + `0` = Modern Communication, `STS` + `0` = Classic Team).
- **Visual List Check:** Modern lists show the clean command bar (`+ New`, `Edit in grid view`), whereas Classic lists show the top ribbon tabs (`Browse | Items | List`). Confirm Modern experience before promising any SPFx Extension!

---

## Chapter 3: The #1 Rule of SPSE SPFx — The Version Ceiling (v1.4.1 / v1.5)

### Plain-English Explanation
When a user opens a SharePoint page with an SPFx Web Part, your **SharePoint Server itself** supplies the core SPFx engine libraries (like `@microsoft/sp-webpart-base`), and then plugs your custom `.js` bundle into that engine.

- **SharePoint Online** gets weekly cloud updates, so its engine runs SPFx **v1.22+** (Node 18/22, React 17/18 Hooks, Fluent UI v8/v9, Microsoft Graph).
- **SharePoint Server Subscription Edition (On-Premises)** has a fixed on-premises SPFx runtime supporting **SPFx v1.0 through v1.5** (**v1.4.1** is the universal on-premises Yeoman baseline; updated SPSE 23H1+ supports up to **v1.5.x**).

### Purpose — Why Every SPSE Admin & Developer Must Know This
90% of SPFx tutorials on Google and YouTube target **SharePoint Online**. If a developer or vendor hands you an SPFx **v1.18** package, uses **React Hooks** (`useState`/`useEffect`), imports **`@fluentui/react` v8**, or calls **`MSGraphClient`**, it **will NOT work on SPSE**!

### Concrete Comparison Example
| Component | Works on SPSE (On-Prem) | Breaks on SPSE (SPO-Only) |
| :--- | :--- | :--- |
| SPFx Version | `1.4.1` (baseline) up to `1.5.x` | `1.6.0` – `1.24+` |
| Build Node.js | **Node v8.x (`8.17.0`)** | Node v14 / v18 / v22 |
| React Style | **React 15.6.2 / 16.3 — Class Components ONLY** | React 16.8+ / 17 / 18 **Hooks** (`useState`, `useEffect`) |
| UI Library | **Office UI Fabric React v5** | `@fluentui/react` v8 / v9 |
| Data APIs | **`SPHttpClient` + SharePoint REST v1 (`/_api/...`)** | `MSGraphClient`, `AadHttpClient` |

### Check On Any Farm (100% Read-Only)
- **Audit Any Vendor's Code Before Deploying:** Open `package.json` and check `@microsoft/sp-webpart-base`. If the version is `1.6.0` or higher, stop immediately — it was built for SharePoint Online, not SPSE!
- **Optional Server Admin Reference (SharePoint Management Shell):** When you have server access, run `(Get-SPFarm).BuildVersion` (read-only) to confirm the exact SPSE build & Feature Update level (`16.0.14326+` = SPSE).

---

## Chapter 4: Testing Safely Without Changing Any Server (Local & Hosted Workbench)

### Plain-English Explanation
One of the best gifts of SPFx on SPSE is that you can build and preview custom Web Parts **without ever uploading a file to SharePoint**:

1. **Local Workbench (`gulp serve` -> `https://localhost:4321/temp/workbench.html`):** Runs 100% offline on your laptop using fake mock data. Zero contact with SharePoint. *(Bonus: Microsoft removed Local Workbench from modern SPO, but it STILL works in SPSE SPFx v1.4.1/v1.5!)*
2. **Hosted Workbench (`gulp serve --nobrowser` -> `https://spse-test.company.local/sites/it/_layouts/15/workbench.aspx`):** Opens a built-in test canvas page already installed on SharePoint Server. That page connects to **your own laptop's `localhost:4321`** strictly inside **your own browser session**!
   - **Nothing is uploaded or saved to the farm.**
   - **No other user can see your Web Part.**
   - As long as your Web Part only performs read-only `GET` queries, your company's test farm stays **100% untouched**!
3. **App Catalog Deployment (Production / Approved Shared Testing):** Only when ready and approved do admins upload the `.sppkg` package to either a **Site Collection App Catalog** (isolated to 1 site collection — safest!) or a **Web Application App Catalog** (shared across the web app).

### Check On Any Farm (100% Read-Only)
- Open `https://spse-test.company.local/sites/it/_layouts/15/workbench.aspx` (replacing the base URL with your own full site URL). If the blank SharePoint Workbench canvas loads with a `+` button, SPFx Hosted Workbench is ready on that farm — and simply visiting it changes nothing!

---

## Chapter 5: Inside an SPFx Project & `.sppkg` Package (What Every File Does)

### Plain-English Explanation
Think of an `.sppkg` file as the modern, safe cousin of a `.wsp` file — in fact, just like `.wsp` is a `.cab`, **an `.sppkg` is literally a standard `.zip` file!** You can rename any `my-solution.sppkg` to `my-solution.zip` on your desktop and inspect everything inside before an admin ever touches the App Catalog.

### The 5 Files Every Admin & SPFx Developer Must Recognize
1. **`package.json`** — The shopping list of packages & exact SPFx version (`1.4.1`).
2. **`src/webparts/.../<Name>WebPart.manifest.json`** — The ID card of ONE Web Part:
   - `id`: Unique permanent GUID (UUID v4)
   - `componentType`: `"WebPart"` (or `"Extension"`)
   - `manifestVersion`: `2`
   - `supportedHosts`: Must be `["SharePointWebPart"]` on SPSE (never `TeamsTab`!)
3. **`config/package-solution.json`** — The packaging & deployment rules for the `.sppkg`:
   - `solution.id`: A **DIFFERENT** unique GUID from every Web Part `id`!
   - `solution.version`: **4-part SharePoint version** (`"1.0.0.0"`, NOT `"1.0"`!)
   - `includeClientSideAssets`: `true` bundles JS/CSS inside `.sppkg` (stored in App Catalog's `ClientSideAssets` library — simplest for on-prem!). If `false`, you MUST provide a real on-prem URL in `config/write-manifests.json` (`cdnBasePath`).
   - `skipFeatureDeployment`: `false` = safer (site owners choose where to add the app). `true` = immediately exposes the app across sites in that catalog!
4. **`config/serve.json`** — Local dev server port (`4321`) & Extension debug URLs.
5. **`src/webparts/.../*.module.scss`** — Scoped CSS styles so your Web Part's CSS never breaks SharePoint's navigation or ribbon.

### Check On Any Farm (Offline Audit)
- Rename any `.sppkg` -> `.zip` and open `AppManifest.xml` + `ClientSideAssets/` to verify what scripts will be deployed, what version number it has, and whether external CDNs are referenced!

---

## Chapter 6: Reading Live SharePoint Data Safely with REST API v1 (`/_api/...`)

### Plain-English Explanation
Because SPSE does not have Microsoft Graph (`MSGraphClient`), SPFx talks to SharePoint using **SharePoint REST API v1** — ordinary HTTPS URLs starting with `/_api/`. Every read-only `GET` URL can even be pasted straight into your browser address bar while signed into any SPSE site!

### Concrete Full-URL Examples You Can Try Read-Only Right Now
*(Replace `https://spse-test.company.local/sites/it` with your full SPSE site URL — or enter your URL once in the Web App's **Farm Field Kit** to auto-fill every check locally!)*

| What You Want to Check | Validated Read-Only Full REST URL |
| :--- | :--- |
| Current Site title, URL & template | `https://spse-test.company.local/sites/it/_api/web?$select=Id,Title,Url,ServerRelativeUrl,WebTemplate,Configuration,Language` |
| Parent Site Collection (`site`) | `https://spse-test.company.local/sites/it/_api/site?$select=Id,Url,ServerRelativeUrl` |
| Who am I & am I Site Admin? | `https://spse-test.company.local/sites/it/_api/web/currentuser?$select=Id,Title,LoginName,Email,IsSiteAdmin` |
| All visible Lists & item counts | `https://spse-test.company.local/sites/it/_api/web/lists?$select=Title,ItemCount,BaseTemplate&$filter=Hidden eq false` |
| Newest 10 items from "Announcements" | `https://spse-test.company.local/sites/it/_api/web/lists/getbytitle('Announcements')/items?$select=Id,Title,Created&$orderby=Created desc&$top=10` |
| Only "Active" items from "IT Tickets" | `https://spse-test.company.local/sites/it/_api/web/lists/getbytitle('IT%20Tickets')/items?$select=Id,Title,Status&$filter=Status eq 'Active'&$top=20` |

### Purpose of `$select`, `$top`, Internal Names & OData Encoding
- **`$select` & `$top`:** Without them, SharePoint returns 50+ hidden system columns and huge payloads, slowing down the browser and stressing your farm's SQL Server!
- **Spaces & Apostrophes:** Spaces become `%20` (`IT%20Tickets`) and apostrophes inside OData single quotes must be doubled (`CEO's News` -> `CEO''s%20News`).
- **Internal Column Names:** Always use the column's **Internal Name** in `$filter` (and ensure the column is indexed on lists with > 5,000 items).
- **Built-in Security:** REST API calls from the browser always run as the **logged-in user**. If a user doesn't have permission to read an HR Salary list, `/_api/web/lists/getbytitle('HR%20Salary')/items` automatically returns `403 Access Denied`!
