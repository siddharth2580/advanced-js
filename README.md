<div align="center">

# Advanced JavaScript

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

Completed Modules (Classes 1–4)

Class    Deliverable           Core Concepts Covered                                                       Status
                                                                                                           
Class 1   class1practice.js    Array.prototype, this binding, guard checks, custom polyfills (             ✅ Completed
                               myIncludes, myForEach, myMap, myFilter, myReduce), Babel overview
                               
Class 2   class2practice.js    Callbacks, Higher-Order Functions, Call Stack, Stack vs Heap memory,        ✅ Completed
                               Event Loop, Microtask vs Callback Queue, Callback Hell, Promises (
                               .then, .catch, .finally)
                               
Class 3   class4practice.js     Static vs prototype Promise methods, concurrency (all, allSettled,         ✅ Completed
                                any, race), browser compatibility & polyfills, async/await, try/
                                catch, sequential await loops, tag filtering
                                
Class 4   class4-esm-lab/       Classic scripts vs window/script scope, IIFE limitations, ES Modules (     ✅ Completed
                                type="module"), strict/deferred execution, named/default/alias/* as
                                imports & exports

Lab Highlights

1. Custom Array Polyfills — class1practice.js

Implements core array methods from scratch directly on Array.prototype
and validates them against a simulated Instagram savedReels dataset:

1. myIncludes — Tag membership check returning a boolean (true / false).

2. myForEach — Side-effect iteration without returning a new array.

3. myMap — Transforms raw reel objects into formatted card structures.

4. myFilter — Filters reels by target tag criteria (e.g., "js").

5. myReduce — Aggregates values across the dataset using an accumulator.  

---------------------------------------------------------------------------------------

2. Async Execution & Promises — class2practice.js

Demonstrates JavaScript's single-threaded async model using a simulated feed loader:

1. Execution order comparison between synchronous code, the Microtask Queue (Promises),
and the Callback Queue (setTimeout).

2. Refactoring nested callbacks into maintainable Promise chains with .then(), .catch(), and .finally().

-------------------------------------------------------------------------------------------------------------

3. Concurrency & Sequential Flows — class3practice.js

Compares parallel and ordered asynchronous patterns:

1. Promise.all / allSettled / any / race — Handling fail-fast, full settlement summaries,
first fulfillment, and first settled response.

2. Sequential for + await — Processing user requests in strict order with per-step try/catch error handling.

3. Async Reels Filter — Awaiting simulated data before filtering entries by tag.

----------------------------------------------------------------------------------------------------------------

4. ES Module Isolation Lab — class4-esm-lab/

A browser-verified scope lab contrasting classic scripts with native ES Modules:

1. classic.js — Declares a top-level var that leaks onto window.

2. a.js & b.js — Isolates variables inside module scope and shares them via named exports,
a single default export, import aliasing (x as importedX), and namespace imports (import * as aModule).

3. index.html — Loads both scripts so behavior can be inspected side-by-side in DevTools Console.

--------------------------------------------------------------------------------------------------------------------------

Quick Start
1. Clone the repository

git clone [https://github.com/siddharth2580/advanced-js-react-practice.git](https://github.com/siddharth2580/advanced-js-react-practice.git)
cd advanced-js-react-practice

2. Run Node.js practice files (Classes 1–3)

node class1practice.js
node class2practice.js
node class3practice.js

------------------------------------------------------------------------------------------------------------------

3. Run the ES Modules lab (Class 4)

ES Modules require a local HTTP server (do not open index.html via file://).

1. Open class4-esm-lab/index.html with the VS Code Live Server extension (or run npx serve class4-esm-lab).

2. Open browser DevTools (F12 → Console) to view output and verify window.leakedVar vs window.x (undefined).

---------------------------------------------------------------------------------------------------------------------

Tech Stack

Category             Tools & Technologies

Languages            JavaScript (ES6+), HTML5

Runtime              Node.js

Dev Tools            VS Code, Live Server, Chrome DevTools

Version Control      Git, GitHub

-----------------------------------------------------------------------------------------------------------------------------

Author
Siddharth

### A Siddharth Production

[Website](https://siddharthproduction.vercel.app/) • [GitHub](https://github.com/siddharth2580) • [Instagram](https://www.instagram.com/thesiddharth.in/) • [Threads](https://www.threads.com/@thesiddharth.in?hl=en)

</div>

