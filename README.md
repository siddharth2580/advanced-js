# Advanced JavaScript & React Practice

A structured collection of hands-on practice files, custom polyfills, core JavaScript concepts, and React mini-projects built throughout a 12-class module (4 JavaScript classes + 8 React classes).

## Repository Overview

This repository tracks my progression from JavaScript internals to modern React development using incremental, project-based coding.

- **Module Scope:** 12 Classes (4 Advanced JavaScript, 8 React)
- **Approach:** Incremental, project-based coding
- **Tools:** VS Code, Live Server, Node.js, Vite, Git & GitHub

---

## Class-by-Class Progress

### Part 1: Advanced JavaScript (Classes 1–4)

| Class       | File / Folder                              | Core Topics Covered                                                                                                                                                                                  | Status    |
| :---------- | :----------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------- |
| **Class 1** | [`class1practice.js`](./class1practice.js) | `Array.prototype`, `this` keyword, Guard checks, Custom Polyfills (`myIncludes`, `myForEach`, `myMap`, `myFilter`, `myReduce`), Babel overview                                                       | Completed |
| **Class 2** | [`class2practice.js`](./class2practice.js) | Callbacks, Higher-Order Functions, Call Stack, Stack vs Heap, Event Loop, Microtask vs Callback Queue, Callback Hell, Promises (`.then()`, `.catch()`, `.finally()`)                                 | Completed |
| **Class 3** | [`class3practice.js`](./class3practice.js) | Promise static vs prototype methods, Concurrency (`all`, `allSettled`, `any`, `race`), Browser compatibility & polyfills, `async`/`await`, `try/catch`, Sequential `await` loops, Saved Reels filter | Completed |
| **Class 4** | [`class4-esm-lab/`](./class4-esm-lab/)     | Classic Scripts vs Window/Script Scope, IIFE limitations, ES Modules (`type="module"`), Named/Default/Alias/`* as` imports & exports, React intro, Virtual DOM, Vite React setup                     | Completed |

### Part 2: React (Classes 5–12)

| Class        | File / Project | Core Topics Covered | Status  |
| :----------- | :------------- | :------------------ | :------ |
| **Class 5**  | _TBD_          | _Upcoming_          | Pending |
| **Class 6**  | _TBD_          | _Upcoming_          | Pending |
| **Class 7**  | _TBD_          | _Upcoming_          | Pending |
| **Class 8**  | _TBD_          | _Upcoming_          | Pending |
| **Class 9**  | _TBD_          | _Upcoming_          | Pending |
| **Class 10** | _TBD_          | _Upcoming_          | Pending |
| **Class 11** | _TBD_          | _Upcoming_          | Pending |
| **Class 12** | _TBD_          | _Upcoming_          | Pending |

---

## Featured Practice Labs

### Class 1–3: JavaScript Internals & Async Patterns

- **`class1practice.js`:** Custom array polyfills tested on simulated Instagram `savedReels` data.
- **`class2practice.js`:** Callbacks, HOFs, Event Loop queues, and Promise chaining.
- **`class3practice.js`:** `Promise.*` concurrency, sequential `for` + `await` with `try/catch`, and async reels filtering.

### Class 4: ES Modules Lab (`class4-esm-lab/`)

A two-file ESM isolation lab tested with Live Server and DevTools:

- **`classic.js`:** Demonstrates global `window` scope leakage with classic `<script>`.
- **`a.js` & `b.js`:** Demonstrates isolated module scope with named exports, default export, aliasing (`x as importedX`), and namespace import (`import * as aModule`).
- **`index.html`:** Loads both scripts to compare global vs module scope behavior in the browser console.

---

## Getting Started (Local Setup)

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/siddharth2580/advanced-js-react-practice.git](https://github.com/siddharth2580/advanced-js-react-practice.git)
   cd advanced-js-react-practice
   Run JavaScript practice files with Node.js:
   ```

Bash
node class1practice.js
node class2practice.js
node class3practice.js
Run the Class 4 ESM Lab:

Open class4-esm-lab/index.html using VS Code Live Server (or any local static server).

Open DevTools (F12 -> Console) to inspect outputs and window scope isolation.

Tech Stack
Languages: JavaScript (ES6+), HTML, JSX

Tools & Runtime: Node.js, Vite, VS Code, Git, GitHub

Upcoming: React (Classes 5–12)

Author
Siddharth
