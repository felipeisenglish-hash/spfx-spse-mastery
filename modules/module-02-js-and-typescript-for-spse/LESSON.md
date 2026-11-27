# Module 2: Modern JavaScript & TypeScript Essentials for SPSE

> **Who this is for:** SharePoint Admins and beginners who passed Module 1 and are learning JavaScript & TypeScript for **SharePoint Server Subscription Edition (SPFx v1.4.1 / v1.5)** from scratch.
>
> **Interactive Study:** Open **http://127.0.0.1:3777**, select **Module 02** in the left sidebar, and complete the 7 chapters (21 review checks), **Module 02 Dev Field Kit** (local VS Code + Node.js setup & starter files), 20-question Multiple-Choice Lab, and Mastery Test (`>= 60%` across all 3 unlocks Module 3 automatically!).

## Chapters Covered
1. **Local Setup: VS Code, Node.js & Running JS/TS** — Installing & verifying Visual Studio Code and Node.js (LTS), running scripts in the Integrated Terminal (`Ctrl + ~`), built-in TypeScript IntelliSense, and handling corporate PowerShell script policies safely (`cmd /c`).
2. **Variables, Types & Template Literals** — `const` vs. `let` (PowerShell variable analogy), backtick template literals `` `${webUrl}/_api/web` ``, `null`/`undefined`.
3. **Objects, Arrays & JSON** — Reading SharePoint REST `data.value`, strict equality `===`, `.filter()` (`Where-Object`), `.map()` (`ForEach-Object` / `Select-Object`), `.length`.
4. **Functions, Arrow Functions & Modules** — Why `=>` preserves `this` in SPSE React Class Components, object destructuring, `export`/`import`.
5. **TypeScript Fundamentals for SPSE** — `interface IAnnouncementItem`, optional properties `?`, typed arrays `IAnnouncementItem[]`, `class`, `public`/`private`/`protected`.
6. **SPSE TypeScript Compiler Limits (TS 2.4 / 3.x)** — Why `?.` and `??` fail in SPFx v1.4.1 builds, and forward-compatible explicit null guards.
7. **Async JavaScript: Promises, `async`/`await` & Error Handling** — `Promise<T>`, checking `if (!response.ok)`, diagnosing HTTP `200`, `403`, `404`, and `500` (5,000-item threshold), and `Promise.all()`.
