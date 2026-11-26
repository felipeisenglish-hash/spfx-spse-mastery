# Module 1 (v2) — Mastery Gate Exam (100 Points)

> **Passing Threshold:** **>= 80 / 100** on this Mastery Gate Exam **AND** **>= 80 / 100** on the Hands-On Lab to unlock **Module 2**.
>
> **How to Complete:** Open **http://127.0.0.1:3777** -> click the **Mastery Test** tab (enable **Focus** mode for distraction-free testing!).
> - **Section A (8 Multiple-Choice Questions · 60 pts):** Graded immediately when you submit!
> - **Section B (4 Short Admin/SPFx Scenarios · 40 pts):** Auto-saved to `submissions/test-answers.md` for your mentor to grade and unlock Module 2.

## Section A: Core Mastery Multiple Choice (8 Questions · 60 Points — Auto-Graded in Web App)
Covers: `site` vs. `web`, Classic vs. Modern boundaries, SPSE SPFx v1.4.1/v1.5 ceiling & Node v8, React Class Components vs. Hooks, Local vs. Hosted Workbench impact, `.sppkg` GUID/version/CDN rules, SharePoint REST API v1 `$select`/`$top` & encoding, and SPFx user security context.

## Section B: Short Real-World Farm Scenarios (4 Questions · 40 Points — Mentor Graded)
- **S1 (10 pts) — New Farm First-Day Audit:** You are assigned to a brand-new SPSE test farm (`https://spse-qa.corp.local/sites/ops`). List 3 read-only checks you can run (without changing anything on the farm) to confirm the farm build, whether Hosted Workbench works, and what lists exist on the site.
- **S2 (10 pts) — Rejecting a Broken Vendor Package:** A vendor sends you a zip containing `package.json` with `@microsoft/sp-webpart-base: 1.18.2`, `react: 17.0.1`, `@fluentui/react: 8.106.4`, and code calling `msGraphClientFactory`. In plain English, explain to your manager why this cannot be deployed to SPSE and what the vendor must use instead.
- **S3 (10 pts) — Safe Preview Without App Catalog Upload:** Your IT Ops team forbids uploading `.sppkg` files to the shared SPSE test farm while you experiment. Explain clearly how you test your Web Part UI offline and then preview it against live read-only data on the test farm with zero server impact.
- **S4 (10 pts) — Security & App Catalog Governance:** Explain (a) why an SPFx Web Part using `SPHttpClient` cannot show a restricted HR Salary list to users who lack permissions on that list, and (b) which App Catalog scope + `skipFeatureDeployment` setting you recommend if Legal wants an app available ONLY on `/sites/legal`.
