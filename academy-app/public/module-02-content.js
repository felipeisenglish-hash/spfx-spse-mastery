(function () {
  window.ACADEMY_MODULES = window.ACADEMY_MODULES || {};

  window.ACADEMY_MODULES[2] = {
    id: 2,
    phase: 'Phase 1 · Foundations',
    title: 'Modern JS & TypeScript Essentials for SPSE',
    shortTitle: 'JS & TypeScript for SPSE',
    heroBadge: 'Module 2 · Built for SharePoint Admins Learning Code from Zero',
    heroTitle: 'Modern JavaScript & TypeScript Essentials for SPSE',
    heroSubtitle: 'Set up VS Code & Node.js locally, then master variables, SharePoint REST JSON objects, arrays, TypeScript interfaces, SPSE compiler traps (TS 2.4/3.x), and async/await — explained with PowerShell analogies and zero prior coding required.',
    fieldKitChecklist: [
      { id: 'm2fk1', text: 'Installed **Visual Studio Code (VS Code)** and opened the Integrated Terminal (`Ctrl + ~`).' },
      { id: 'm2fk2', text: 'Installed **Node.js (LTS)** and verified `node -v` prints a version number in your terminal.' },
      { id: 'm2fk3', text: 'Created a clean local practice folder outside OneDrive (e.g., `C:\\SPFx-Practice\\module-02`) and opened it in VS Code.' },
      { id: 'm2fk4', text: 'Created and ran `01-rest-url-and-arrays.js` locally using `node 01-rest-url-and-arrays.js` with zero errors.' },
      { id: 'm2fk5', text: 'Created `02-spse-types-and-async.ts` in VS Code and saw built-in TypeScript IntelliSense & red error squigglies catch a deliberate typo.' },
      { id: 'm2fk6', text: 'Confirmed you do **NOT** need to downgrade your main PC Node.js yet (Node v8.17.0 side-by-side isolation comes in Module 3).' }
    ],
    lessonChapters: [
      {
        id: 'm2_ch0',
        num: '01',
        title: 'Local Setup: VS Code, Node.js & Running JS/TS',
        subtitle: 'What to install on your Windows PC so you can write, run, and type-check JavaScript & TypeScript locally with zero SharePoint server impact.',
        purpose: 'Before writing your first variable or TypeScript interface, you need a clean, safe coding sandbox right on your own computer. Installing VS Code and Node.js takes under 5 minutes and lets you practice every example in Module 2 offline.',
        analogy: 'Think of **Visual Studio Code (VS Code)** as a modern, supercharged PowerShell ISE (with live autocomplete, instant red error squigglies, and a built-in terminal), and **Node.js** as your local script engine — just like `powershell.exe` runs `.ps1` scripts on your laptop, `node.exe` runs `.js` scripts!',
        bodyHtml: `
          <p>Here is everything you need on your computer to practice <strong>Module 2</strong> smoothly:</p>
          <table class="data-table">
            <thead><tr><th>Tool</th><th>Requirement</th><th>Where to Get It</th><th>Purpose in Module 2</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>1. Visual Studio Code</strong></td>
                <td><span class="pill pill-green">Required (Free)</span></td>
                <td><code>https://code.visualstudio.com/</code><br>or <code>winget install Microsoft.VisualStudioCode</code></td>
                <td>Your primary SPFx code editor. Includes built-in TypeScript checking (red squigglies catch typos live!), IntelliSense autocomplete, and an Integrated Terminal (<code>Ctrl + ~</code>).</td>
              </tr>
              <tr>
                <td><strong>2. Node.js (LTS)</strong></td>
                <td><span class="pill pill-green">Required (Free)</span></td>
                <td><code>https://nodejs.org/</code><br>or <code>winget install OpenJS.NodeJS.LTS</code></td>
                <td>Runs JavaScript files locally (<code>node script.js</code>) and provides <code>npm</code>/<code>npx</code>. <strong>Any modern Node.js (v18/v20/v22/v24) works great for Module 2!</strong> (We isolate Node v8.17.0 side-by-side in Module 3 for SPFx v1.4.1 builds.)</td>
              </tr>
              <tr>
                <td><strong>3. TypeScript IntelliSense</strong></td>
                <td><span class="pill pill-teal">Built Into VS Code</span></td>
                <td>Already pre-installed inside VS Code!</td>
                <td>Simply name a file <code>.ts</code> (like <code>demo.ts</code>) and VS Code automatically checks interfaces, data types, and missing fields as you type — zero setup required.</td>
              </tr>
              <tr>
                <td><strong>4. ESLint &amp; Prettier Extensions</strong></td>
                <td><span class="pill pill-muted">Optional (Free)</span></td>
                <td>VS Code Extensions tab (<code>Ctrl + Shift + X</code>)</td>
                <td>Optional official extensions that highlight common bugs early and format indentation automatically on save.</td>
              </tr>
            </tbody>
          </table>

          <h3>Your First 60-Second Workflow in VS Code</h3>
          <ol>
            <li><strong>Create a clean local folder</strong> outside OneDrive/SharePoint sync — for example <code>C:\\SPFx-Practice\\module-02</code>.</li>
            <li>Open <strong>VS Code</strong> &rarr; <strong>File &rarr; Open Folder</strong> &rarr; select your practice folder (or run <code>code .</code> from terminal).</li>
            <li>Press <strong><code>Ctrl + ~</code></strong> (or <em>Terminal &rarr; New Terminal</em>) to open the Integrated Terminal at the bottom of VS Code.</li>
            <li>Click <em>New File</em>, create <code>hello.js</code>, type <code>console.log('SPSE Ready!');</code>, save (<code>Ctrl + S</code>), and run <code>node hello.js</code> in the terminal!</li>
          </ol>

          <div class="callout callout-amber">
            <strong>Windows Admin Classic Gotcha — PowerShell Script Execution Policy:</strong>
            <p>On corporate Windows laptops, PowerShell often blocks <code>npm</code> or <code>npx</code> with <em>"running scripts is disabled on this system"</em>. Note that <code>node hello.js</code> STILL works directly (because <code>node.exe</code> is a binary, not a <code>.ps1</code> script!). For <code>npm</code>/<code>npx</code>, either prefix with <code>cmd /c npm -v</code>, switch VS Code's terminal dropdown from PowerShell to <strong>Command Prompt (cmd)</strong>, or (if IT policy allows) run <code>Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</code>.</p>
          </div>
        `,
        exampleHtml: `
          <div class="example-box">
            <div class="example-box-head">Real-World Example: Verifying Your PC Setup in 10 Seconds (VS Code Terminal)</div>
            <pre class="code-block"><code>PS C:\\SPFx-Practice\\module-02&gt; node -v
v24.x.x   &lt;-- Any Node v18+ works great for Module 2!

PS C:\\SPFx-Practice\\module-02&gt; code --version
1.9x.x    &lt;-- VS Code CLI is ready!

PS C:\\SPFx-Practice\\module-02&gt; node -e "console.log('Ready for SPSE JS &amp; TS!')"
Ready for SPSE JS &amp; TS!</code></pre>
            <p style="margin:0; font-size:13px; color:var(--text-secondary)">Open the <strong>Module 2 Dev Field Kit</strong> tab for copy-paste starter <code>.js</code> &amp; <code>.ts</code> files and a step-by-step setup checklist tailored to your PC!</p>
          </div>
        `,
        farmChecks: [
          {
            label: '1. Verify Node.js Is Installed (Run in VS Code Terminal Ctrl + ~)',
            cmd: 'node -v',
            why: 'Confirms node.exe is on your PATH so you can run local JavaScript files instantly.'
          },
          {
            label: '2. Verify VS Code CLI Is Available',
            cmd: 'code --version',
            why: 'Confirms Visual Studio Code is installed and can open any project folder with `code .`.'
          },
          {
            label: '3. Run Your First 1-Line Node.js Check (Zero Files Needed)',
            cmd: 'node -e "console.log(\'Node \' + process.version + \' is ready for Module 2!\')"',
            why: 'Proves JavaScript executes cleanly right on your computer without touching any SharePoint server.'
          }
        ],
        quizzes: [
          {
            id: 'm2_c0_q1',
            question: '1. Why do we install **Node.js** on our computer for Module 2?',
            options: [
              'To replace IIS on SharePoint Server Subscription Edition.',
              'To run JavaScript files directly from our local terminal (`node script.js`) without needing a browser or touching SharePoint Server.',
              'To install SQL Server Management Studio.',
              'Because VS Code cannot open folders without Node.js.'
            ],
            correctIndex: 1,
            explanation: 'Node.js executes JavaScript locally on your PC (just like PowerShell executes `.ps1` scripts), giving you a safe zero-impact practice sandbox!'
          },
          {
            id: 'm2_c0_q2',
            question: '2. Your laptop already has modern **Node.js v20 / v22 / v24** installed. Should you uninstall it and downgrade to Node v8 right now for Module 2?',
            options: [
              'Yes — modern Node.js cannot run plain JavaScript.',
              'No — modern Node.js works great for learning JS/TS in Module 2! In Module 3, we will safely isolate Node v8.17.0 side-by-side (`nvm-windows` or Docker) ONLY for SPFx v1.4.1 builds.',
              'Yes — VS Code only runs on Node v8.',
              'You do not need Node.js for SPFx at all.'
            ],
            correctIndex: 1,
            explanation: 'Keep your modern Node.js for Module 2 learning! Module 3 teaches clean side-by-side isolation (`nvm-windows` / Docker) so Node v8.17.0 never breaks other tools.'
          },
          {
            id: 'm2_c0_q3',
            question: '3. On a corporate Windows PC, PowerShell blocks `npm -v` with `"running scripts is disabled on this system"`. What is the fastest zero-policy-change workaround inside VS Code?',
            options: [
              'Format Windows and disable all security policies.',
              'Run `node` directly (it is an `.exe`), and use `cmd /c npm -v` or switch VS Code\'s integrated terminal profile to **Command Prompt (`cmd`)**.',
              'Upload your `.js` file to Central Administration.',
              'Switch to Classic SharePoint pages.'
            ],
            correctIndex: 1,
            explanation: '`node.exe` runs directly even under strict PowerShell policies, and `cmd /c ...` (or VS Code\'s Command Prompt terminal profile) runs `npm`/`npx` cleanly without touching corporate GPOs!'
          }
        ]
      },
      {
        id: 'm2_ch1',
        num: '02',
        title: 'Variables, Types & Template Literals',
        subtitle: 'Store SharePoint URLs, list titles, and flags cleanly using const, let, and backtick strings.',
        purpose: 'Every SPFx Web Part starts by storing basic values in memory — like the current site URL, a list title, or whether a user is a Site Admin. Picking const vs. let and using template literals avoids messy string bugs.',
        analogy: 'In PowerShell you write `$siteUrl = "https://..."`. In modern JavaScript/TypeScript, you use `const` for values that never get reassigned (90% of your variables!) and `let` only when a value will change (like a counter). Backtick strings `` `${webUrl}/_api/web` `` work just like PowerShell double-quoted `"$webUrl/_api/web"`!',
        bodyHtml: `
          <p>JavaScript has two modern ways to declare variables (avoid the old <code>var</code> keyword in SPFx):</p>
          <table class="data-table">
            <thead><tr><th>Keyword</th><th>Can Reassign?</th><th>When to Use in SPFx</th><th>Example</th></tr></thead>
            <tbody>
              <tr><td><code>const</code></td><td><span class="pill pill-amber">No (Locked)</span></td><td>Default choice for URLs, list names, fetched arrays, config values.</td><td><code>const listTitle = 'IT Tickets';</code></td></tr>
              <tr><td><code>let</code></td><td><span class="pill pill-teal">Yes (Mutable)</span></td><td>Counters, loop indexes, values rebuilt step by step.</td><td><code>let itemCount = 0; itemCount = 12;</code></td></tr>
            </tbody>
          </table>
          <h3>The 5 Core Value Types You Meet in SharePoint Data</h3>
          <ul>
            <li><strong>String (text):</strong> <code>'Announcements'</code> or template literal <code>\`\${webUrl}/_api/web\`</code></li>
            <li><strong>Number:</strong> <code>42</code>, <code>5000</code> (SharePoint item IDs, ItemCount, top limits)</li>
            <li><strong>Boolean (true/false):</strong> <code>true</code> / <code>false</code> (e.g., <code>IsSiteAdmin</code>, <code>Hidden</code>)</li>
            <li><strong><code>null</code>:</strong> Intentionally empty (SharePoint returns <code>null</code> when a list column is blank!)</li>
            <li><strong><code>undefined</code>:</strong> A property or variable was never set at all.</li>
          </ul>
        `,
        exampleHtml: `
          <div class="example-box">
            <div class="example-box-head">Real-World Example: Building a SharePoint REST URL with Template Literals</div>
            <pre class="code-block"><code>const webUrl = 'https://spse-test.company.local/sites/it';
const listTitle = 'Announcements';
const topLimit = 10;

// Clean backtick template literal (just like PowerShell "$webUrl/..."):
const restUrl = \`\${webUrl}/_api/web/lists/getbytitle('\${listTitle}')/items?$select=Id,Title&$top=\${topLimit}\`;</code></pre>
            <p style="margin:0; font-size:13px; color:var(--text-secondary)">Notice how backticks (<code>\`...\`</code>) with <code>\${...}</code> are far cleaner and less error-prone than gluing strings with <code>+</code>!</p>
          </div>
        `,
        farmChecks: [
          {
            label: 'Try Locally in Node.js — Run a 1-Line Template Literal Test on Your PC',
            cmd: 'node -e "const webUrl=\'https://spse-test.company.local/sites/it\'; const top=10; console.log(`${webUrl}/_api/web/lists?$top=${top}`)"',
            why: 'Lets you practice modern JavaScript instantly on your laptop using Node without touching any SharePoint server.'
          }
        ],
        quizzes: [
          {
            id: 'm2_c1_q1',
            question: '1. You want to store the site URL (`https://spse-test.company.local/sites/it`) in a variable that should NEVER be accidentally overwritten later. Which keyword should you use?',
            options: [
              'var',
              'const',
              'let',
              'global'
            ],
            correctIndex: 1,
            explanation: 'Use `const` by default for any variable that will not be reassigned — it prevents accidental overwrites.'
          },
          {
            id: 'm2_c1_q2',
            question: '2. Which JavaScript string syntax embeds variables cleanly (similar to PowerShell `"$webUrl/_api/web"`)?',
            options: [
              "Single quotes: '${webUrl}/_api/web'",
              'Backtick template literal: `` `${webUrl}/_api/web` ``',
              'Square brackets: [${webUrl}/_api/web]',
              'Double quotes: "$webUrl/_api/web"'
            ],
            correctIndex: 1,
            explanation: 'In JavaScript/TypeScript, ONLY backticks (`` `...` ``) interpolate `${variable}` expressions — single and double quotes treat `${...}` as plain literal text!'
          },
          {
            id: 'm2_c1_q3',
            question: '3. When SharePoint REST API returns a list item whose optional `Description` column was left blank by the user, what value does JavaScript typically receive for `item.Description`?',
            options: [
              'The word "EMPTY"',
              '`null` (or `undefined` if not selected)',
              'The number `-1`',
              'It crashes SharePoint Server'
            ],
            correctIndex: 1,
            explanation: 'Empty SharePoint columns come back as `null` (and omitted fields are `undefined`), which is why checking for null before reading `.length` or nested properties is vital in SPFx!'
          }
        ]
      },
      {
        id: 'm2_ch2',
        num: '03',
        title: 'Objects, Arrays & JSON (SharePoint Data)',
        subtitle: 'Understand the exact JSON shape returned by SharePoint REST API v1 and transform lists with .filter() and .map().',
        purpose: 'Every time SPFx calls `/_api/web/lists/.../items`, SharePoint hands back JSON containing Objects (`{}`) and Arrays (`[]`). Mastering `.filter()` and `.map()` lets you filter active tickets and turn raw items into UI cards.',
        analogy: 'Think of a JavaScript **Object** `{ Id: 1, Title: "Server Patch" }` as one PowerShell `PSCustomObject` (one row in a SharePoint list). An **Array** `[ {...}, {...} ]` is the collection of rows! `.filter()` is PowerShell `Where-Object`, and `.map()` is PowerShell `Select-Object` / `ForEach-Object`!',
        bodyHtml: `
          <p>When SPFx requests <code>/_api/web/lists/getbytitle('IT%20Tickets')/items?$select=Id,Title,Status</code> with <code>odata=nometadata</code>, SharePoint returns a JSON object whose <code>value</code> property is an <strong>Array of Item Objects</strong>:</p>
          <pre class="code-block"><code>{
  "value": [
    { "Id": 1, "Title": "VPN Login Issue", "Status": "Active" },
    { "Id": 2, "Title": "Printer Jam",     "Status": "Closed" },
    { "Id": 3, "Title": "New Laptop",      "Status": "Active" }
  ]
}</code></pre>
          <h3>The 3 Array Superpowers You Use Every Day in SPFx</h3>
          <table class="data-table">
            <thead><tr><th>JS Method</th><th>PowerShell Equivalent</th><th>What It Does</th><th>SPFx Example</th></tr></thead>
            <tbody>
              <tr><td><code>.filter(...)</code></td><td><code>Where-Object</code></td><td>Keeps only items matching a condition (returns a new array).</td><td><code>items.filter(i =&gt; i.Status === 'Active')</code></td></tr>
              <tr><td><code>.map(...)</code></td><td><code>ForEach-Object</code> / <code>Select-Object</code></td><td>Transforms each item into a new shape (e.g., an HTML card or title).</td><td><code>items.map(i =&gt; i.Title)</code></td></tr>
              <tr><td><code>.length</code></td><td><code>.Count</code></td><td>Counts how many items are in the array.</td><td><code>if (items.length === 0) { ... }</code></td></tr>
            </tbody>
          </table>
        `,
        exampleHtml: `
          <div class="example-box">
            <div class="example-box-head">Real-World Example: Filtering Active Tickets & Extracting Titles</div>
            <pre class="code-block"><code>const tickets = [
  { Id: 1, Title: 'VPN Login Issue', Status: 'Active' },
  { Id: 2, Title: 'Printer Jam', Status: 'Closed' },
  { Id: 3, Title: 'New Laptop', Status: 'Active' }
];

const activeTitles = tickets
  .filter(t => t.Status === 'Active')
  .map(t => t.Title);

// Result: ['VPN Login Issue', 'New Laptop']  (activeTitles.length === 2)</code></pre>
            <p style="margin:0; font-size:13px; color:var(--text-secondary)"><strong>Important:</strong> Always use triple-equals (<code>===</code>) in JavaScript/TypeScript instead of <code>==</code> so <code>"1"</code> and <code>1</code> aren't silently confused!</p>
          </div>
        `,
        farmChecks: [
          {
            label: 'Try Locally in Node.js — Filter & Map Sample SharePoint JSON',
            cmd: 'node -e "const v=[{Id:1,Title:\'VPN\',Status:\'Active\'},{Id:2,Title:\'Old\',Status:\'Closed\'}]; console.log(v.filter(i=>i.Status===\'Active\').map(i=>i.Title))"',
            why: 'Practice the exact array pipeline you will use in React render() and SPFx data services.'
          }
        ],
        quizzes: [
          {
            id: 'm2_c2_q1',
            question: '1. In PowerShell you filter a list with `Where-Object { $_.Status -eq "Active" }`. What is the exact JavaScript/TypeScript array method equivalent?',
            options: [
              'items.select(i => i.Status === "Active")',
              'items.filter(i => i.Status === "Active")',
              'items.where(i => i.Status === "Active")',
              'items.length(i => i.Status === "Active")'
            ],
            correctIndex: 1,
            explanation: '`Array.prototype.filter()` creates a new array containing only the elements where the condition returns `true`.'
          },
          {
            id: 'm2_c2_q2',
            question: '2. When SharePoint REST API returns JSON with `odata=nometadata` for `/items`, where is the array of list items located?',
            options: [
              'Inside `data.value` (an array of item objects)',
              'Inside `data.sqlRows`',
              'Inside `data.SharePointItems`',
              'Inside `data.html`'
            ],
            correctIndex: 0,
            explanation: 'SharePoint REST API v1 with `odata=nometadata` wraps list collections inside the `value` array (`data.value`).'
          },
          {
            id: 'm2_c2_q3',
            question: '3. Why do SPFx developers use `===` (strict equality) instead of `==`?',
            options: [
              '`==` is not valid syntax in JavaScript.',
              '`===` checks both value AND data type (so `"1" === 1` is `false`), preventing subtle type-coercion bugs.',
              '`===` runs queries on SQL Server faster.',
              '`===` is required only for SharePoint Online.'
            ],
            correctIndex: 1,
            explanation: 'Strict equality (`===`) prevents surprises like `0 == ""` or `"1" == 1` evaluating to `true`.'
          }
        ]
      },
      {
        id: 'm2_ch3',
        num: '04',
        title: 'Functions, Arrow Functions & Modules',
        subtitle: 'Organize reusable logic with clean functions, arrow syntax (=>), and import/export files.',
        purpose: 'SPFx projects split code cleanly across multiple files (Web Part file, Service file, React component files). Understanding functions, arrow functions, and `import`/`export` lets you read and build any SPFx project effortlessly.',
        analogy: 'Functions in JS/TS work just like PowerShell `function Get-ActiveItems($items) { ... }`. Splitting code into `export` / `import` files works just like organizing PowerShell `.psm1` modules so each file has one clear job!',
        bodyHtml: `
          <p>In SPFx you will see two function styles constantly — classic <code>function</code> declarations and concise <strong>Arrow Functions (<code>=&gt;</code>)</strong>:</p>
          <pre class="code-block"><code>// Classic function declaration:
function buildWebApiUrl(webUrl) {
  return \`\${webUrl}/_api/web\`;
}

// Arrow function (concise & preserves 'this' inside SPFx React Class Components!):
const buildWebApiUrl = (webUrl) => \`\${webUrl}/_api/web\`;</code></pre>
          <h3>Why Arrow Functions Matter Especially on SPSE!</h3>
          <p>Remember Module 1: SPSE uses <strong>React Class Components</strong> (no Hooks!). Inside Class Components, regular methods lose <code>this</code> when wired to button <code>onClick</code> events — whereas arrow class methods (<code>private _handleClick = () =&gt; { this.setState(...); }</code>) keep <code>this</code> bound cleanly!</p>
          <h3>ES Modules: <code>export</code> &amp; <code>import</code></h3>
          <pre class="code-block"><code>// File 1: src/services/urlHelper.ts
export function cleanWebUrl(url: string): string {
  return url.replace(/\\/+$/, '');
}

// File 2: src/webparts/news/NewsWebPart.ts
import { cleanWebUrl } from '../../services/urlHelper';</code></pre>
        `,
        exampleHtml: `
          <div class="example-box">
            <div class="example-box-head">Real-World Example: Default Parameter & Destructuring</div>
            <pre class="code-block"><code>// Destructuring pulls properties straight out of an object:
const formatTicket = ({ Id, Title, Status }) => \`#\${Id} - \${Title} [\${Status}]\`;

console.log(formatTicket({ Id: 42, Title: 'Reset Password', Status: 'Open' }));
// Output: "#42 - Reset Password [Open]"</code></pre>
          </div>
        `,
        farmChecks: [
          {
            label: 'Try Locally in Node.js — Test an Arrow Function + Destructuring',
            cmd: 'node -e "const fmt = ({Id, Title}) => `#${Id}: ${Title}`; console.log(fmt({Id:7, Title:\'SPSE Ready\'}))"',
            why: 'Verify how object destructuring cleanly extracts SharePoint columns like Id and Title.'
          }
        ],
        quizzes: [
          {
            id: 'm2_c3_q1',
            question: '1. Why are Arrow Functions (`() => { ... }`) especially valuable inside SPSE SPFx React Class Components?',
            options: [
              'They enable React 18 Hooks on SPSE.',
              'They automatically preserve the `this` context so button click handlers can safely access `this.props`, `this.state`, and `this.setState`.',
              'They compile TypeScript into PowerShell.',
              'They bypass SharePoint CORS checks.'
            ],
            correctIndex: 1,
            explanation: 'In React Class Components (used on SPSE SPFx v1.4.1/v1.5), arrow functions preserve `this`, avoiding the classic `Cannot read property setState of undefined` bug!'
          },
          {
            id: 'm2_c3_q2',
            question: '2. In `src/services/SharePointService.ts` you define a helper class and want to use it inside `NewsWebPart.ts`. Which keywords connect the two files?',
            options: [
              '`public` and `using`',
              '`export` (in the service file) and `import` (in the Web Part file)',
              '`include` and `load`',
              '`share` and `fetch`'
            ],
            correctIndex: 1,
            explanation: 'ES Modules use `export` to expose functions/interfaces/classes from a file and `import { ... } from \'...\'` to consume them in another file.'
          },
          {
            id: 'm2_c3_q3',
            question: '3. What does `const { Title, ItemCount } = list;` do?',
            options: [
              'Deletes Title and ItemCount from the SharePoint list.',
              'Uses object destructuring to extract `list.Title` and `list.ItemCount` into two local `const` variables in one clean line.',
              'Creates an empty array of 2 strings.',
              'Sorts the SharePoint list alphabetically.'
            ],
            correctIndex: 1,
            explanation: 'Object destructuring unpacks named properties cleanly — you will see it everywhere in SPFx props (`const { description, webUrl } = this.props;`).'
          }
        ]
      },
      {
        id: 'm2_ch4',
        num: '05',
        title: 'TypeScript Fundamentals for SPSE',
        subtitle: 'Catch typos, missing fields, and wrong types at compile time BEFORE you ever package a .sppkg.',
        purpose: 'Plain JavaScript only tells you about a typo (`item.Ttile` instead of `item.Title`) when a user hits a bug in production! TypeScript adds compile-time type checking on top of JavaScript so VS Code & `gulp bundle` catch errors immediately.',
        analogy: 'Think of TypeScript like adding strict parameter types in PowerShell: `param([string]$ListTitle, [int]$Top = 10)`. If someone passes a string where a number belongs, PowerShell rejects it immediately instead of failing halfway through a script!',
        bodyHtml: `
          <p><strong>TypeScript is JavaScript + Types.</strong> When you run <code>gulp bundle</code>, TypeScript checks every type and compiles your <code>.ts</code>/<code>.tsx</code> files into plain browser <code>.js</code> files.</p>
          <h3>1. Interfaces — Describing SharePoint List Items</h3>
          <p>In SPFx, convention prefixes interfaces with <code>I</code> (e.g., <code>IAnnouncementItem</code>, <code>INewsWebPartProps</code>):</p>
          <pre class="code-block"><code>export interface IAnnouncementItem {
  Id: number;
  Title: string;
  Created: string;
  Category?: string; // '?' means optional (might be omitted/undefined)
}

const items: IAnnouncementItem[] = [
  { Id: 1, Title: 'Maintenance Window', Created: '2026-11-27T10:00:00Z' }
];</code></pre>
          <h3>2. Classes &amp; Access Modifiers (Used in Every SPFx Web Part!)</h3>
          <pre class="code-block"><code>export class AnnouncementHelper {
  private _siteUrl: string;

  constructor(siteUrl: string) {
    this._siteUrl = siteUrl;
  }

  public getListUrl(listTitle: string): string {
    return \`\${this._siteUrl}/_api/web/lists/getbytitle('\${listTitle}')/items\`;
  }
}</code></pre>
          <ul>
            <li><code>public</code>: Accessible from outside the class (e.g., <code>render()</code>, service methods).</li>
            <li><code>private</code>: Internal helper only used inside that class (commonly prefixed with <code>_</code> in SPFx).</li>
            <li><code>protected</code>: Accessible inside the class AND subclasses that extend it (like <code>BaseClientSideWebPart</code>!).</li>
          </ul>
        `,
        exampleHtml: `
          <div class="example-box">
            <div class="example-box-head">Real-World Example: Catching a Typo Before Deployment</div>
            <pre class="code-block"><code>function printTitle(item: IAnnouncementItem): void {
  console.log(item.Ttile); // ❌ TypeScript red underline IMMEDIATELY!
  // Error: Property 'Ttile' does not exist on type 'IAnnouncementItem'. Did you mean 'Title'?
}</code></pre>
            <p style="margin:0; font-size:13px; color:var(--text-secondary)">Without TypeScript, <code>item.Ttile</code> would silently print <code>undefined</code> on your company's intranet page!</p>
          </div>
        `,
        farmChecks: [
          {
            label: 'Admin Audit Tip — Why `.ts` Files Never Ship Inside `.sppkg`',
            cmd: 'TypeScript (.ts/.tsx) -> compiled by gulp/Webpack -> standard JavaScript (.js) bundle inside ClientSideAssets/',
            why: 'Browsers cannot run .ts directly! TypeScript protects you during development and compiles cleanly to browser-ready JavaScript.'
          }
        ],
        quizzes: [
          {
            id: 'm2_c4_q1',
            question: '1. What is the main purpose of defining `export interface IAnnouncementItem { Id: number; Title: string; }` in an SPFx project?',
            options: [
              'It automatically creates a new SharePoint List on the SQL Server.',
              'It defines the expected shape and data types of each list item so TypeScript catches typos and wrong types at build time before packaging.',
              'It encrypts the JSON sent over HTTPS.',
              'It enables Microsoft Graph on SPSE.'
            ],
            correctIndex: 1,
            explanation: 'TypeScript interfaces act as compile-time contracts — catching missing properties and typos (`Ttile` vs `Title`) before a `.sppkg` is ever built.'
          },
          {
            id: 'm2_c4_q2',
            question: '2. Inside an interface, what does the question mark mean in `Category?: string;`?',
            options: [
              'Category can only contain question marks.',
              'Category is an optional property — an object is still valid if Category is omitted.',
              'Category is a boolean.',
              'Category is read-only on SharePoint Server.'
            ],
            correctIndex: 1,
            explanation: 'A `?` after a property name marks it as optional in TypeScript.'
          },
          {
            id: 'm2_c4_q3',
            question: '3. What does the browser actually execute when a user opens a SharePoint page containing your TypeScript SPFx Web Part?',
            options: [
              'Raw `.ts` TypeScript source code.',
              'Compiled standard JavaScript (`.js`) bundles generated by the SPFx build toolchain.',
              'C# `.dll` assemblies.',
              'PowerShell scripts.'
            ],
            correctIndex: 1,
            explanation: 'TypeScript is checked and compiled into standard JavaScript bundles during `gulp bundle`.'
          }
        ]
      },
      {
        id: 'm2_ch5',
        num: '06',
        title: 'SPSE TypeScript Compiler Limits (TS 2.4 / 3.x)',
        subtitle: 'CRITICAL SPSE SKILL: Avoid modern syntax (`?.`, `??`) that breaks SPFx v1.4.1 builds!',
        purpose: 'Just like React Hooks fail on SPSE, brand-new TypeScript syntax introduced in TS 3.7+ (2019–2026) fails to compile in SPFx v1.4.1\'s default TypeScript 2.4.2 compiler! Knowing safe SPSE-compatible TypeScript saves hours of frustrating red build errors.',
        analogy: 'Think of PowerShell 5.1 (built into Windows Server) vs. PowerShell 7: the `??` null-coalescing operator works great in PowerShell 7, but throws a syntax error in PowerShell 5.1! In the exact same way, `?.` and `??` work in SharePoint Online SPFx (TS 4.7/5.x), but break SPFx v1.4.1 on SPSE!',
        bodyHtml: `
          <p>When you copy TypeScript snippets from modern tutorials or AI examples written for SharePoint Online, watch out for these <strong>4 syntax traps</strong>:</p>
          <table class="data-table">
            <thead><tr><th>Modern Syntax (Breaks SPFx v1.4.1!)</th><th>Introduced In</th><th>Safe SPSE Equivalent (Works Everywhere!)</th></tr></thead>
            <tbody>
              <tr><td><strong>Optional Chaining:</strong> <code>item?.Author?.Title</code></td><td>TS 3.7</td><td><code>item &amp;&amp; item.Author ? item.Author.Title : ''</code></td></tr>
              <tr><td><strong>Nullish Coalescing:</strong> <code>item.Status ?? 'New'</code></td><td>TS 3.7</td><td><code>(item.Status !== null &amp;&amp; item.Status !== undefined) ? item.Status : 'New'</code></td></tr>
              <tr><td><strong>Numeric Separators:</strong> <code>const max = 5_000;</code></td><td>TS 2.7</td><td><code>const max = 5000;</code></td></tr>
              <tr><td><strong><code>Promise.allSettled()</code> / <code>Array.flat()</code></strong></td><td>ES2019 / ES2020</td><td>Standard <code>Promise.all()</code> + explicit loops / <code>reduce()</code></td></tr>
            </tbody>
          </table>
          <div class="callout callout-amber">
            <strong>Pro SPSE Tip: Community TypeScript Bump</strong>
            <p>Even with the SPSE community workaround that bumps TypeScript from 2.4.2 to 3.6.4 (to support PnPjs v2), <code>?.</code> and <code>??</code> STILL did not exist until TS 3.7! Writing explicit null checks guarantees your code compiles cleanly on EVERY SPSE SPFx project.</p>
          </div>
        `,
        exampleHtml: `
          <div class="example-box">
            <div class="example-box-head">Real-World Example: Safe Author Name Extraction on SPSE</div>
            <pre class="code-block"><code>// ❌ FAILS to compile in SPFx v1.4.1 (TS 2.4.2 / 3.6):
const authorName = item?.Author?.Title ?? 'System';

// ✅ COMPILES CLEANLY on SPSE SPFx v1.4.1 & v1.5 (and modern TS too!):
const authorName: string = (item && item.Author && item.Author.Title)
  ? item.Author.Title
  : 'System';</code></pre>
          </div>
        `,
        farmChecks: [
          {
            label: 'Code Audit Check — Spot Modern TS Syntax Before Running `gulp bundle`',
            cmd: 'Search project src/ for "?." or "??" — replace with explicit null guards for SPFx v1.4.1 compatibility!',
            why: 'Eliminates cryptic "Expression expected" TypeScript compiler errors on SPSE toolchains immediately.'
          }
        ],
        quizzes: [
          {
            id: 'm2_c5_q1',
            question: '1. You paste `const name = item?.Author?.Title ?? "Unknown";` into an SPFx v1.4.1 Web Part for SPSE and `gulp bundle` throws a syntax error. Why?',
            options: [
              'SharePoint blocks the word "Author".',
              'Optional chaining (`?.`) and nullish coalescing (`??`) were introduced in TypeScript 3.7, which is newer than SPFx v1.4.1\'s legacy TS 2.4.2 / 3.6 compiler.',
              'You forgot to run IISRESET.',
              'Strings cannot use double quotes in TypeScript.'
            ],
            correctIndex: 1,
            explanation: 'SPFx v1.4.1 ships with TypeScript 2.4.2 (and even patched PnP setups typically stop at 3.6.4), before `?.` and `??` existed in TS 3.7.'
          },
          {
            id: 'm2_c5_q2',
            question: '2. Which line safely reads `item.Author.Title` (defaulting to `"Unknown"`) in a way that compiles cleanly in SPFx v1.4.1 on SPSE?',
            options: [
              'const name = item?.Author?.Title ?? "Unknown";',
              'const name = (item && item.Author && item.Author.Title) ? item.Author.Title : "Unknown";',
              'const name = item.Author.Title ||| "Unknown";',
              'const name = item->Author->Title;'
            ],
            correctIndex: 1,
            explanation: 'Explicit truthy/null guards `(item && item.Author && item.Author.Title) ? ... : "Unknown"` work in every TypeScript & JavaScript version ever released!'
          },
          {
            id: 'm2_c5_q3',
            question: '3. Why is writing SPSE-safe TypeScript (no `?.` / `??`) also safe if your company later migrates to SharePoint Online?',
            options: [
              'It is NOT safe — SharePoint Online rejects explicit null checks.',
              'Because standard explicit null checks are 100% valid in BOTH legacy TS 2.4 AND modern TS 5.x (forward-compatible everywhere!).',
              'Because SharePoint Online converts TypeScript into Python.',
              'Only if you rename `.ts` to `.aspx`.'
            ],
            correctIndex: 1,
            explanation: 'Clean explicit null guards are valid in every TypeScript version — giving you both SPSE compatibility today and effortless portability to SPO later!'
          }
        ]
      },
      {
        id: 'm2_ch6',
        num: '07',
        title: 'Async JavaScript: Promises, async/await & Errors',
        subtitle: 'Call SharePoint REST APIs cleanly without freezing the page, and handle 403/404 errors gracefully.',
        purpose: 'Network calls to SharePoint Server take 50ms–800ms. JavaScript uses Promises and `async`/`await` so the user\'s page stays smooth while waiting — and `try`/`catch` ensures a missing list or 403 permission error shows a friendly message instead of crashing your Web Part!',
        analogy: 'Think of `Promise` / `async` like kicking off a background job in PowerShell (`Start-Job`) and waiting for its result without locking up the whole console. `try { ... } catch (err) { ... }` works almost identically to PowerShell\'s `try { ... } catch { ... }`!',
        bodyHtml: `
          <p>Every SharePoint REST call via <code>SPHttpClient</code> returns a <strong><code>Promise&lt;T&gt;</code></strong> — an object representing a value that will arrive in the future (either <em>resolved</em> with data or <em>rejected</em> with an error).</p>
          <h3>Clean <code>async</code> / <code>await</code> + <code>try</code> / <code>catch</code> Pattern</h3>
          <pre class="code-block"><code>public async getAnnouncements(webUrl: string): Promise&lt;IAnnouncementItem[]&gt; {
  const url = \`\${webUrl}/_api/web/lists/getbytitle('Announcements')/items?$select=Id,Title,Created&amp;$top=10\`;
  try {
    const response = await this.context.spHttpClient.get(
      url,
      SPHttpClient.configurations.v1
    );
    if (!response.ok) {
      // Handle HTTP 403 (Access Denied), 404 (List Not Found), 500 (Server Error)!
      throw new Error(\`SharePoint returned HTTP \${response.status}\`);
    }
    const data = await response.json();
    return data.value || [];
  } catch (err) {
    console.error('Failed to load announcements:', err);
    return [];
  }
}</code></pre>
          <h3>The 4 HTTP Status Codes Every SPSE Expert Recognizes Instantly</h3>
          <table class="data-table">
            <thead><tr><th>HTTP Code</th><th>Meaning on SPSE</th><th>Most Common Root Cause</th></tr></thead>
            <tbody>
              <tr><td><code>200 OK</code></td><td><span class="pill pill-green">Success</span></td><td>Query worked and returned JSON data.</td></tr>
              <tr><td><code>403 Forbidden</code></td><td><span class="pill pill-amber">Access Denied</span></td><td>Current user lacks Read/Edit permissions on that site or list.</td></tr>
              <tr><td><code>404 Not Found</code></td><td><span class="pill pill-red">Missing Resource</span></td><td>Wrong web URL, typo in list title, or wrong column Internal Name.</td></tr>
              <tr><td><code>500 Server Error</code></td><td><span class="pill pill-red">Threshold / Server</span></td><td>Often triggered by hitting the <strong>5,000-item List View Threshold</strong> on an unindexed <code>$filter</code>!</td></tr>
            </tbody>
          </table>
        `,
        exampleHtml: `
          <div class="example-box">
            <div class="example-box-head">Real-World Trap: <code>fetch()</code> &amp; <code>SPHttpClient</code> Do NOT Auto-Throw on 403/404!</div>
            <p style="margin:0; font-size:13.3px">A huge beginner mistake: <code>await spHttpClient.get(...)</code> only throws into <code>catch</code> on total network failure — NOT on HTTP <code>403</code> or <code>404</code>! That is why checking <code>if (!response.ok)</code> is mandatory in every professional SPFx service.</p>
          </div>
        `,
        farmChecks: [
          {
            label: 'Try Locally in Node.js — Practice async/await + try/catch',
            cmd: 'node -e "async function demo(){ try { const items = await Promise.resolve([{Id:1,Title:\'OK\'}]); console.log(items); } catch(e){ console.error(e); } } demo();"',
            why: 'See how async/await reads cleanly top-to-bottom just like synchronous code while staying non-blocking.'
          }
        ],
        quizzes: [
          {
            id: 'm2_c6_q1',
            question: '1. Why must you check `if (!response.ok)` after `const response = await this.context.spHttpClient.get(...)`?',
            options: [
              'Because `SPHttpClient.get()` returns HTTP 403/404 responses WITHOUT throwing an exception automatically — checking `response.ok` catches permission or missing-list errors cleanly.',
              'Because `response.ok` converts XML into PowerShell.',
              'Because SharePoint requires `response.ok` to enable Dark Mode.',
              'You never need to check `response.ok` if you use `try`/`catch`.'
            ],
            correctIndex: 0,
            explanation: 'Both `fetch()` and `SPHttpClient` resolve normally on HTTP 403/404/500 — always check `if (!response.ok)` so you handle errors explicitly!'
          },
          {
            id: 'm2_c6_q2',
            question: '2. What does the return type `Promise<IAnnouncementItem[]>` mean on an `async` TypeScript method?',
            options: [
              'It immediately returns a plain string.',
              'It returns a Promise that will asynchronously resolve to an array of `IAnnouncementItem` objects.',
              'It saves items to SQL Server synchronously.',
              'It means the method can never fail.'
            ],
            correctIndex: 1,
            explanation: 'Every `async` function returns a `Promise<T>`, and `IAnnouncementItem[]` means an array of announcement items!'
          },
          {
            id: 'm2_c6_q3',
            question: '3. On an SPSE site, your Web Part queries a 12,000-item list with `$filter=Department eq \'HR\'` on an unindexed column and receives HTTP `500`. What is the most likely SPSE cause?',
            options: [
              'The user forgot to clear browser cookies.',
              'SharePoint\'s 5,000-item List View Threshold blocked the unindexed filtered query.',
              'You used `const` instead of `let`.',
              'Local Workbench is offline.'
            ],
            correctIndex: 1,
            explanation: 'Filtering an unindexed column on a list above 5,000 items triggers SharePoint\'s List View Threshold error (HTTP 500) — we will master full threshold defense in Module 6!'
          }
        ]
      }
    ],

    labSections: [
      {
        id: 'lab2a',
        title: 'Lab 2A · JS Basics, JSON & Array Pipelines',
        shortTitle: '2A · JS & JSON Arrays',
        desc: '6 practical JS & SharePoint JSON scenarios (30 pts)',
        maxPoints: 30,
        questions: [
          {
            id: 'L2A_1',
            points: 5,
            title: 'Scenario 1: Choosing the Right Variable Keyword',
            scenario: 'You store the current site URL once at the top of a function and also count how many urgent tickets appear inside a loop.',
            question: 'Which variable declarations follow modern SPFx best practices?',
            options: [
              '`var webUrl = ...; var urgentCount = 0;`',
              '`const webUrl = ...; let urgentCount = 0;`',
              '`let webUrl = ...; const urgentCount = 0;`',
              '`global webUrl = ...; static urgentCount = 0;`'
            ],
            correctIndex: 1,
            explanation: '`const` locks `webUrl` (never reassigned), while `let` allows `urgentCount` to increment!'
          },
          {
            id: 'L2A_2',
            points: 5,
            title: 'Scenario 2: Why Did This REST URL Break?',
            code: "const webUrl = 'https://spse-test.company.local/sites/it';\nconst url = '${webUrl}/_api/web/lists';",
            question: 'A beginner runs this and gets a 404 for literal `${webUrl}/_api/web/lists`. Why?',
            options: [
              'SharePoint blocks `/_api/web/lists`.',
              'They used single quotes (`\'...\'`) instead of backticks (`` `...` ``), so `${webUrl}` was never interpolated.',
              'You must write `const` in ALL CAPS.',
              'Variables cannot contain hyphens.'
            ],
            correctIndex: 1,
            explanation: 'Template literal interpolation (`${...}`) ONLY works inside backticks (`` `...` ``)!'
          },
          {
            id: 'L2A_3',
            points: 5,
            title: 'Scenario 3: Filtering SharePoint REST Items',
            code: "const items = [\n  { Id: 1, Title: 'Outage', Priority: 'High' },\n  { Id: 2, Title: 'FAQ', Priority: 'Low' },\n  { Id: 3, Title: 'Patch', Priority: 'High' }\n];",
            question: 'Which expression returns ONLY the titles of High-priority items (`["Outage", "Patch"]`)?',
            options: [
              "items.filter(i => i.Priority === 'High').map(i => i.Title)",
              "items.map(i => i.Priority === 'High').filter(i => i.Title)",
              "items.where(i => i.Priority === 'High').select(i => i.Title)",
              "items.length(i => i.Priority === 'High')"
            ],
            correctIndex: 0,
            explanation: 'First `.filter()` keeps only the High-priority item objects, then `.map()` extracts each item\'s `Title` string!'
          },
          {
            id: 'L2A_4',
            points: 5,
            title: 'Scenario 4: Checking for an Empty SharePoint List',
            scenario: 'You fetched `const items = data.value;` and want to display `"No announcements found."` when the list has zero items.',
            question: 'Which check is clean, standard JavaScript/TypeScript?',
            options: [
              '`if (items.Count === 0)`',
              '`if (items.length === 0)`',
              '`if (items === "empty")`',
              '`if (items.size() == null)`'
            ],
            correctIndex: 1,
            explanation: 'Unlike PowerShell/C# (`.Count`), JavaScript arrays use `.length`!'
          },
          {
            id: 'L2A_5',
            points: 5,
            title: 'Scenario 5: Strict Equality Bug Hunt',
            code: "const selectedId = '5'; // came from an HTML dropdown (string)\nconst match = items.filter(i => i.Id === selectedId);",
            question: 'Each SharePoint item has numeric `Id: 5`, yet `match` comes back empty `[]`. Why?',
            options: [
              'SharePoint IDs cannot be 5.',
              'Strict equality (`===`) sees string `\'5\'` !== number `5` — convert `Number(selectedId)` (or `parseInt(selectedId, 10)`) first!',
              '`.filter()` only checks the first item.',
              'Dropdowns only work on SharePoint Online.'
            ],
            correctIndex: 1,
            explanation: 'HTML inputs always produce strings; convert to a number with `Number(selectedId)` before comparing against a numeric SharePoint `Id`!'
          },
          {
            id: 'L2A_6',
            points: 5,
            title: 'Scenario 6: Importing a Shared Helper Across Files',
            code: "// src/services/formatters.ts\nexport function formatDate(iso: string): string { return iso.slice(0, 10); }",
            question: 'How do you import `formatDate` inside `src/webparts/news/NewsWebPart.ts`?',
            options: [
              "`import { formatDate } from '../../services/formatters';`",
              "`using formatDate from '../../services/formatters';`",
              "`include('../../services/formatters.ts');`",
              "`import-module formatters;`"
            ],
            correctIndex: 0,
            explanation: 'Named ES Module exports are imported with curly braces: `import { formatDate } from \'...\';`.'
          }
        ]
      },
      {
        id: 'lab2b',
        title: 'Lab 2B · TypeScript & SPSE Compiler Traps',
        shortTitle: '2B · TS & SPSE Traps',
        desc: '7 TypeScript & SPFx v1.4.1 syntax audits (35 pts)',
        maxPoints: 35,
        questions: [
          {
            id: 'L2B_1',
            points: 5,
            title: 'Audit 1: Fixing an SPFx v1.4.1 Build Crash (`?.`)',
            code: "// Fails in SPFx v1.4.1 (TS 2.4.2):\nconst dept = item?.Department?.Title;",
            question: 'Which rewrite compiles cleanly in SPFx v1.4.1 on SPSE?',
            options: [
              '`const dept = item?.Department.Title;`',
              '`const dept = (item && item.Department) ? item.Department.Title : "";`',
              '`const dept = item.Department?.Title ?? "";`',
              '`const dept = item!?.Department;`'
            ],
            correctIndex: 1,
            explanation: 'Explicit truthy checks `(item && item.Department) ? ... : ""` avoid TS 3.7 optional chaining (`?.`) and compile cleanly on SPSE!'
          },
          {
            id: 'L2B_2',
            points: 5,
            title: 'Audit 2: Fixing Nullish Coalescing (`??`) on SPSE',
            code: "// Fails in SPFx v1.4.1 (TS 2.4.2):\nconst maxRows = this.properties.pageSize ?? 20;",
            question: 'Which SPSE-safe replacement properly falls back to `20` ONLY when `pageSize` is `null` or `undefined`?',
            options: [
              '`const maxRows = (this.properties.pageSize !== undefined && this.properties.pageSize !== null) ? this.properties.pageSize : 20;`',
              '`const maxRows = this.properties.pageSize ??= 20;`',
              '`const maxRows = this.properties?.pageSize;`',
              '`const maxRows = "20";`'
            ],
            correctIndex: 0,
            explanation: 'Explicit `!== undefined && !== null` checks work in every TypeScript version and even preserve `0` accurately!'
          },
          {
            id: 'L2B_3',
            points: 5,
            title: 'Audit 3: Designing a SharePoint List Item Interface',
            scenario: 'Your `Announcements` list returns `Id` (number), `Title` (string), `IsPinned` (boolean), and optional `Expires` (string, can be omitted).',
            question: 'Which TypeScript `interface` accurately models this item?',
            options: [
              '`export interface IAnnouncement { Id: number; Title: string; IsPinned: boolean; Expires?: string; }`',
              '`export interface IAnnouncement { Id: text; Title: int; IsPinned: yesno; }`',
              '`export class IAnnouncement = [Id, Title, IsPinned];`',
              '`const IAnnouncement = { Id: 1, Title: "string" };`'
            ],
            correctIndex: 0,
            explanation: 'TypeScript primitives are lowercase (`number`, `string`, `boolean`), and optional fields use `?` (`Expires?: string`).'
          },
          {
            id: 'L2B_4',
            points: 5,
            title: 'Audit 4: Typing an Array of SharePoint Items',
            question: 'How do you type a variable `news` that holds an array of `IAnnouncement` objects?',
            options: [
              '`const news: IAnnouncement = [];`',
              '`const news: IAnnouncement[] = [];`',
              '`const news: array(IAnnouncement) = [];`',
              '`const news: string[] = [{ Id: 1 }];`'
            ],
            correctIndex: 1,
            explanation: '`IAnnouncement[]` (or `Array<IAnnouncement>`) specifies a typed array of announcement objects.'
          },
          {
            id: 'L2B_5',
            points: 5,
            title: 'Audit 5: Preserving `this` in a React Class Component Handler',
            code: "// Inside a React Class Component on SPSE:\nprivate _onRefresh = (): void => {\n  this.setState({ loading: true });\n};",
            question: 'Why did the developer write `_onRefresh = (): void => { ... }` instead of a plain class method `private _onRefresh() { ... }`?',
            options: [
              'So `_onRefresh` keeps `this` bound to the component instance when passed to `<PrimaryButton onClick={this._onRefresh} />`.',
              'Because plain methods cannot call `console.log`.',
              'Because SPFx forbids methods without `=>`.',
              'To automatically call SharePoint REST API.'
            ],
            correctIndex: 0,
            explanation: 'Arrow class properties automatically bind `this` to the React Class Component instance — preventing the #1 React Class Component click-handler bug!'
          },
          {
            id: 'L2B_6',
            points: 5,
            title: 'Audit 6: Access Modifiers in SPFx Services',
            scenario: 'Your `SharePointService` class has a helper `_buildHeaders()` meant ONLY for internal use inside that class, and a `getItems()` method called by your Web Part.',
            question: 'Which access modifiers should you use?',
            options: [
              '`public _buildHeaders()` and `private getItems()`',
              '`private _buildHeaders()` and `public getItems()`',
              '`protected _buildHeaders()` and `static getItems()`',
              'Remove both methods and paste all code into `index.html`'
            ],
            correctIndex: 1,
            explanation: 'Keep internal helpers `private` and the service\'s public API methods `public` for clean, maintainable architecture.'
          },
          {
            id: 'L2B_7',
            points: 5,
            title: 'Audit 7: Catching a Type Mismatch Before Packaging',
            code: "interface ITicket { Id: number; Title: string; }\nfunction renderTicket(t: ITicket): string { return t.Title; }\nrenderTicket({ Id: '99', Title: 'Printer' });",
            question: 'What happens when you run `gulp bundle` on this TypeScript code?',
            options: [
              'TypeScript fails the build immediately because `Id` expects a `number`, not string `\'99\'` — catching the bug before deployment!',
              'It compiles and silently changes SharePoint SQL Server column types.',
              'It works only on Modern Communication Sites.',
              'It deletes the ticket from SharePoint.'
            ],
            correctIndex: 0,
            explanation: 'That is TypeScript\'s superpower: catching type mismatches at build time so broken bundles never reach your SharePoint App Catalog!'
          }
        ]
      },
      {
        id: 'lab2c',
        title: 'Lab 2C · Async REST & Error Handling Lab',
        shortTitle: '2C · Async & Errors',
        desc: '7 async/await & HTTP error handling scenarios (35 pts)',
        maxPoints: 35,
        questions: [
          {
            id: 'L2C_1',
            points: 5,
            title: 'Async Check 1: Missing `await` Keyword',
            code: "const data = this.context.spHttpClient.get(url, SPHttpClient.configurations.v1);\nconsole.log(data.ok); // prints undefined!",
            question: 'Why did `data.ok` print `undefined`?',
            options: [
              'Without `await`, `data` is still a pending `Promise` object rather than the resolved HTTP response!',
              'Because `SPHttpClient` only works with `POST`.',
              'Because `console.log` cannot read booleans.',
              'Because you must use `var` instead of `const`.'
            ],
            correctIndex: 0,
            explanation: 'Forgetting `await` leaves you holding a `Promise` object instead of the HTTP `SPHttpClientResponse`!'
          },
          {
            id: 'L2C_2',
            points: 5,
            title: 'Async Check 2: Handling HTTP 403 Access Denied Gracefully',
            scenario: 'A regular user opens a page containing a Web Part that tries to read a restricted `Finance` list. `SPHttpClient.get()` receives HTTP `403`.',
            question: 'What is the right way to catch and display a friendly UI message?',
            options: [
              'Do nothing — `SPHttpClient.get()` automatically displays a popup modal.',
              'Check `if (!response.ok)` (and specifically `response.status === 403`), throw/handle it in `try`/`catch`, and show a clean "You do not have permission to view this list" MessageBar.',
              'Retry in an infinite `while(true)` loop until SharePoint grants access.',
              'Add `&admin=true` to the query string.'
            ],
            correctIndex: 1,
            explanation: 'Explicitly checking `response.ok` and `response.status === 403` turns confusing blank screens into helpful, professional enterprise UX.'
          },
          {
            id: 'L2C_3',
            points: 5,
            title: 'Async Check 3: Decoding `await response.json()`',
            code: "const response = await this.context.spHttpClient.get(url, SPHttpClient.configurations.v1);\nconst json = await response.json();\nconst items = json.value;",
            question: 'Why are there TWO `await` keywords in this snippet?',
            options: [
              'The second `await` is a typo and should be removed.',
              'First `await` waits for the HTTP response headers from SharePoint; second `await` waits for the response body stream to finish parsing into a JS object!',
              'SharePoint Server SE always requires sending every request twice.',
              'One is for Classic pages and one is for Modern pages.'
            ],
            correctIndex: 1,
            explanation: 'Both `get()` and `response.json()` return Promises — awaiting both cleanly gives you the parsed JSON object (`json.value`).'
          },
          {
            id: 'L2C_4',
            points: 5,
            title: 'Async Check 4: Diagnosing HTTP `404` on a REST Call',
            scenario: 'Your code calls `https://spse-test.company.local/sites/it/_api/web/lists/getbytitle(\'Anouncements\')/items?$top=10` and gets HTTP `404`.',
            question: 'What does HTTP `404` tell you immediately?',
            options: [
              'The SharePoint farm is powered off.',
              'The resource does not exist on that web — here, `Anouncements` is misspelled (missing an `n`) or does not exist on `/sites/it`!',
              'The user is a Site Collection Admin.',
              'The list hit the 5,000-item threshold.'
            ],
            correctIndex: 1,
            explanation: 'HTTP `404` almost always means a typo in the site URL, list title, or endpoint path.'
          },
          {
            id: 'L2C_5',
            points: 5,
            title: 'Async Check 5: Diagnosing HTTP `500` on a 15,000-Item List',
            scenario: 'Your REST query filters a 15,000-item `Archive` list by an unindexed `Region` column and SPSE returns HTTP `500`.',
            question: 'What is the most probable SharePoint Server cause?',
            options: [
              'A missing semicolon in `package.json`.',
              'SharePoint\'s 5,000-item List View Threshold blocked the unindexed filtered query.',
              'Browser Dark Mode is enabled.',
              'TypeScript 2.4 does not support `Region`.'
            ],
            correctIndex: 1,
            explanation: 'Unindexed `$filter` queries on lists exceeding 5,000 items trigger the List View Threshold error (HTTP 500) on SPSE!'
          },
          {
            id: 'L2C_6',
            points: 5,
            title: 'Async Check 6: Loading Two Lists in Parallel',
            scenario: 'Your dashboard Web Part needs to fetch both `Announcements` and `QuickLinks` when it opens.',
            question: 'Which SPSE-safe Promise method runs BOTH read-only requests concurrently so the Web Part loads faster?',
            options: [
              '`Promise.all([getAnnouncements(), getQuickLinks()])`',
              '`Promise.allSettled([getAnnouncements(), getQuickLinks()])` (ES2020 — may lack support on legacy SPSE TS 2.4!)',
              '`Thread.Start(getAnnouncements)`',
              '`await` inside a `for` loop with a 10-second sleep'
            ],
            correctIndex: 0,
            explanation: '`Promise.all([...])` is standard ES6 (fully supported in SPFx v1.4.1!) and runs independent REST calls concurrently.'
          },
          {
            id: 'L2C_7',
            points: 5,
            title: 'Async Check 7: Safe Return Type on `async` Functions',
            code: "public async loadUserTitle(): ??? {\n  const user = await this._getCurrentUser();\n  return user.Title;\n}",
            question: 'What is the correct TypeScript return type for `loadUserTitle()`?',
            options: [
              '`string`',
              '`Promise<string>`',
              '`async<string>`',
              '`void`'
            ],
            correctIndex: 1,
            explanation: 'An `async` function that returns a `string` ALWAYS has the TypeScript return type `Promise<string>`.'
          }
        ]
      }
    ],

    examMcq: [
      {
        id: 'M2_E1',
        points: 6,
        question: '1. When should you choose `const` vs. `let` in SPFx TypeScript code?',
        options: [
          'Always use `var` everywhere.',
          'Use `const` by default for values that are not reassigned, and `let` only when a variable needs to be reassigned.',
          'Use `let` for strings and `const` for numbers.',
          '`const` is only allowed in SharePoint Online.'
        ],
        correctIndex: 1,
        explanation: 'Defaulting to `const` prevents accidental reassignment bugs; use `let` only for genuinely mutable values.'
      },
      {
        id: 'M2_E2',
        points: 6,
        question: '2. Which expression correctly builds a full SharePoint REST URL using a JavaScript template literal?',
        options: [
          "`'${webUrl}/_api/web/lists'`",
          "`` `${webUrl}/_api/web/lists` ``",
          '`"$webUrl/_api/web/lists"`',
          '`webUrl -> /_api/web/lists`'
        ],
        correctIndex: 1,
        explanation: 'Backticks (`` `...` ``) with `${variable}` perform string interpolation in JavaScript & TypeScript.'
      },
      {
        id: 'M2_E3',
        points: 6,
        question: '3. Which JavaScript array methods correspond to PowerShell `Where-Object` (filtering) and `Select-Object` / `ForEach-Object` (transforming)?',
        options: [
          '`.filter()` and `.map()`',
          '`.where()` and `.select()`',
          '`.split()` and `.join()`',
          '`.push()` and `.pop()`'
        ],
        correctIndex: 0,
        explanation: '`.filter()` keeps matching items; `.map()` transforms each item into a new value or UI element.'
      },
      {
        id: 'M2_E4',
        points: 6,
        question: '4. Why are arrow functions (`private _onClick = () => { ... }`) heavily used inside SPSE React Class Components?',
        options: [
          'They allow React 18 Hooks on SPSE.',
          'They preserve `this` binding so click handlers can safely access `this.props` and `this.setState`.',
          'They disable TypeScript checking.',
          'They upload packages automatically to the App Catalog.'
        ],
        correctIndex: 1,
        explanation: 'Arrow functions lexically bind `this`, preventing `undefined` errors inside React Class Component event handlers.'
      },
      {
        id: 'M2_E5',
        points: 6,
        question: '5. What is the main benefit of defining TypeScript `interface` models (like `IAnnouncementItem`) in SPFx?',
        options: [
          'It creates columns automatically in SharePoint Server.',
          'It catches property typos and wrong types at compile time during `gulp bundle` before code reaches SharePoint.',
          'It replaces HTTPS certificates.',
          'It makes browsers run `.ts` files directly without compiling.'
        ],
        correctIndex: 1,
        explanation: 'TypeScript interfaces enforce data shapes at build time, catching typos before packaging `.sppkg`.'
      },
      {
        id: 'M2_E6',
        points: 6,
        question: '6. Why do optional chaining (`item?.Author?.Title`) and nullish coalescing (`x ?? "Default"`) cause build errors in default SPFx v1.4.1 on SPSE?',
        options: [
          'SharePoint Server forbids the `?` character in JavaScript files.',
          'Those operators were added in TypeScript 3.7, newer than SPFx v1.4.1\'s legacy TS 2.4.2 / 3.6 compiler.',
          'They only work in Classic Wiki pages.',
          'They require Node.js v24 at runtime in IIS.'
        ],
        correctIndex: 1,
        explanation: 'Use explicit null guards like `(item && item.Author) ? item.Author.Title : "Default"` for 100% SPSE compatibility.'
      },
      {
        id: 'M2_E7',
        points: 6,
        question: '7. Which line is 100% safe for SPFx v1.4.1 (TS 2.4) AND safely handles a blank `item.Owner` field?',
        options: [
          '`const owner = item?.Owner?.Title ?? "Unassigned";`',
          '`const owner = (item && item.Owner && item.Owner.Title) ? item.Owner.Title : "Unassigned";`',
          '`const owner = item.Owner.Title;`',
          '`const owner = item.Owner ?? "Unassigned";`'
        ],
        correctIndex: 1,
        explanation: 'Explicit truthy checks avoid crashing when `item.Owner` is `null` and compile cleanly in every TypeScript version.'
      },
      {
        id: 'M2_E8',
        points: 6,
        question: '8. What happens if an `SPHttpClient.get()` call returns HTTP `403 Access Denied` and you do NOT check `if (!response.ok)`?',
        options: [
          'JavaScript automatically jumps into the `catch` block.',
          'It does NOT throw automatically — your code tries to treat the 403 error payload as valid list items unless you check `response.ok`!',
          'SharePoint automatically grants Read permission.',
          'The browser restarts.'
        ],
        correctIndex: 1,
        explanation: 'Always check `if (!response.ok)` after `await spHttpClient.get(...)` to handle 403/404/500 cleanly!'
      },
      {
        id: 'M2_E9',
        points: 6,
        question: '9. What is the correct TypeScript return type for `public async getItems(): ???` that returns an array of `IListItem`?',
        options: [
          '`IListItem[]`',
          '`Promise<IListItem[]>`',
          '`Array<async IListItem>`',
          '`string`'
        ],
        correctIndex: 1,
        explanation: 'Every `async` function wraps its returned value in a `Promise<T>` — here `Promise<IListItem[]>`.'
      },
      {
        id: 'M2_E10',
        points: 6,
        question: '10. Which HTTP status code on an SPSE REST call most commonly indicates a missing list / wrong title, vs. lacking permissions?',
        options: [
          '`200` = missing list, `404` = access denied',
          '`404` = missing list / wrong URL, `403` = access denied (lacks permissions)',
          '`500` = success, `200` = threshold exceeded',
          '`403` = wrong JavaScript syntax, `404` = Node version mismatch'
        ],
        correctIndex: 1,
        explanation: '`404 Not Found` points to a wrong URL/list name; `403 Forbidden` means the signed-in user lacks SharePoint permissions.'
      }
    ],

    examScenarios: [
      {
        key: 's1',
        num: 'S1',
        pts: 10,
        title: 'Convert Modern SPO Code to SPSE-Safe TypeScript',
        prompt: 'A teammate wrote `const mgr = item?.Manager?.Title ?? "None";` and `gulp bundle` failed on SPFx v1.4.1. Explain briefly why it failed and write the SPSE-safe replacement.'
      },
      {
        key: 's2',
        num: 'S2',
        pts: 10,
        title: 'Filter & Transform SharePoint REST Items',
        prompt: 'Given `data.value` containing objects `{ Id, Title, Status }`, write a short 2-line JS/TS snippet using `.filter()` and `.map()` to get an array of only the `Title` strings where `Status === "Active"`.'
      },
      {
        key: 's3',
        num: 'S3',
        pts: 10,
        title: 'Defensive `async`/`await` REST Call',
        prompt: 'Why is `try { const r = await spHttpClient.get(...); } catch (e) {}` NOT enough by itself to handle an HTTP `403 Access Denied` or `404 Not Found` from SharePoint? What single check must you add?'
      },
      {
        key: 's4',
        num: 'S4',
        pts: 10,
        title: 'Design a SharePoint List Interface',
        prompt: 'Write a small TypeScript `interface ITicketItem` for a SharePoint list with required `Id` (number), `Title` (string), `IsUrgent` (boolean), and optional `Notes` (string).'
      }
    ]
  };
})();
