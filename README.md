<div align="center">

# Advanced JavaScript & React Practice

A structured, hands-on repository documenting JavaScript internals, custom polyfills, asynchronous concurrency patterns, and ES Module scope isolation.

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=000000)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=FFFFFF)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?style=flat-square&logo=nodedotjs&logoColor=FFFFFF)
![Status](https://img.shields.io/badge/Classes_1--4-Completed-success?style=flat-square)

</div>

---

## Table of Contents

- [Repository Structure](#repository-structure)
- [Completed Modules (Classes 1–4)](#completed-modules-classes-14)
- [Lab Highlights](#lab-highlights)
- [Quick Start](#quick-start)
- [Tech Stack](#tech-stack)
- [Author](#author)

---

## Repository Structure

```text
advanced-js-react-practice/
├── class1practice.js       # Array prototype polyfills & Saved Reels mini-project
├── class2practice.js       # Callbacks, HOFs, Event Loop & Promise chaining
├── class3practice.js       # Promise concurrency, async/await & sequential loops
├── class4-esm-lab/
│   ├── index.html          # Browser harness comparing classic vs module scripts
│   ├── classic.js          # Global/window scope leakage demonstration
│   ├── a.js                # Named & default ES Module exports
│   └── b.js                # Combined, aliased & namespace ES Module imports
└── README.md

Completed Modules (Classes 1–4)ClassDeliverableCore Concepts CoveredStatusClass 1class1practice.jsArray.prototype, this binding, guard checks, custom polyfills (myIncludes, myForEach, myMap, myFilter, myReduce), Babel overview✅ CompletedClass 2class2practice.jsCallbacks, Higher-Order Functions, Call Stack, Stack vs Heap memory, Event Loop, Microtask vs Callback Queue, Callback Hell, Promises (.then, .catch, .finally)✅ CompletedClass 3class3practice.jsStatic vs prototype Promise methods, concurrency (all, allSettled, any, race), browser compatibility & polyfills, async/await, try/catch, sequential await loops, tag filtering✅ CompletedClass 4class4-esm-lab/Classic scripts vs window/script scope, IIFE limitations, ES Modules (type="module"), strict/deferred execution, named/default/alias/* as imports & exports✅ CompletedLab Highlights1. Custom Array Polyfills — class1practice.jsImplements core array methods from scratch directly on Array.prototype and validates them against a simulated Instagram savedReels dataset:myIncludes — Tag membership check returning a boolean (true / false).myForEach — Side-effect iteration without returning a new array.myMap — Transforms raw reel objects into formatted card structures.myFilter — Filters reels by target tag criteria (e.g., "js").myReduce — Aggregates values across the dataset using an accumulator.2. Async Execution & Promises — class2practice.jsDemonstrates JavaScript's single-threaded async model using a simulated feed loader:Execution order comparison between synchronous code, the Microtask Queue (Promises), and the Callback Queue (setTimeout).Refactoring nested callbacks into maintainable Promise chains with .then(), .catch(), and .finally().3. Concurrency & Sequential Flows — class3practice.jsCompares parallel and ordered asynchronous patterns:Promise.all / allSettled / any / race — Handling fail-fast, full settlement summaries, first fulfillment, and first settled response.Sequential for + await — Processing user requests in strict order with per-step try/catch error handling.Async Reels Filter — Awaiting simulated data before filtering entries by tag.4. ES Module Isolation Lab — class4-esm-lab/A browser-verified scope lab contrasting classic scripts with native ES Modules:classic.js — Declares a top-level var that leaks onto window.a.js & b.js — Isolates variables inside module scope and shares them via named exports, a single default export, import aliasing (x as importedX), and namespace imports (import * as aModule).index.html — Loads both scripts so behavior can be inspected side-by-side in DevTools Console.Quick Start1. Clone the repositoryBashgit clone [https://github.com/siddharth2580/advanced-js-react-practice.git](https://github.com/siddharth2580/advanced-js-react-practice.git)
cd advanced-js-react-practice
2. Run Node.js practice files (Classes 1–3)Bashnode class1practice.js
node class2practice.js
node class3practice.js
3. Run the ES Modules lab (Class 4)ES Modules require a local HTTP server (do not open index.html via file://).Open class4-esm-lab/index.html with the VS Code Live Server extension (or run npx serve class4-esm-lab).Open browser DevTools (F12 → Console) to view output and verify window.leakedVar vs window.x (undefined).Tech StackCategoryTools & TechnologiesLanguagesJavaScript (ES6+), HTML5RuntimeNode.jsDev ToolsVS Code, Live Server, Chrome DevToolsVersion ControlGit, GitHubAuthorSiddharth
