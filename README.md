# Advanced JavaScript & React Practice

A structured collection of hands-on practice files, custom polyfills, core JavaScript concepts, and real-world React mini-projects built throughout a 12-class module (4 JavaScript classes + 8 React classes).

## Repository Overview

This repository serves as a living log of my progression from JavaScript internals to modern React development. Every class focuses on building practical, real-world logic from scratch rather than just reading theory.

- **Module Scope:** 12 Classes (4 Advanced JavaScript, 8 React)
- **Approach:** Incremental, project-based coding
- **Tools:** VS Code, Node.js, Git & GitHub, Babel (conceptual/transpilation context)

---

## Class-by-Class Progress

### Part 1: Advanced JavaScript (Classes 1–4)

| Class       | File / Project                                     | Core Topics Covered                                                                                                                                                                                  | Status    |
| :---------- | :------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------- |
| **Class 1** | [`classOnePractice.js`](./classOnePractice.js)     | `Array.prototype`, `this` keyword, Guard checks, Custom Polyfills (`myIncludes`, `myForEach`, `myMap`, `myFilter`, `myReduce`), Babel overview                                                       | Completed |
| **Class 2** | [`class2practice.js`](./class2practice.js)         | Callbacks, Higher-Order Functions, Call Stack, Stack vs Heap memory, Event Loop, Microtask vs Callback Queue, Callback Hell, Promises (`.then()`, `.catch()`, `.finally()`)                          | Completed |
| **Class 3** | [`classThreePractice.js`](./classThreePractice.js) | Promise static vs prototype methods, Concurrency (`all`, `allSettled`, `any`, `race`), Browser compatibility & polyfills, `async`/`await`, `try/catch`, Sequential `await` loops, Saved Reels filter | Completed |
| **Class 4** | `classFourPractice.js`                             | _Upcoming_                                                                                                                                                                                           | Pending   |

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

## Featured Mini-Projects

### Class 1: Instagram Saved Reels — Custom Array Polyfills

In `classOnePractice.js`, custom polyfills are attached safely to `Array.prototype` and tested against a simulated Instagram `savedReels` dataset:

- **`myIncludes`**: Checks whether a specific tag exists within a reel's tags array (`true` / `false`).
- **`myForEach`**: Iterates through saved reels to perform side effects (logging/notifications) without returning a new array.
- **`myMap`**: Transforms raw reel data into formatted UI feed card objects.
- **`myFilter`**: Filters reels matching specific tags (e.g., reels containing `"js"`).
- **`myReduce`**: Aggregates data across all saved reels using an accumulator and initial value (e.g., total tag count).

### Class 2: Instagram Feed Loader — Callbacks, Event Loop & Promises

In `class2practice.js`, execution order and async flows are practiced using a simulated feed loader:

- **Callbacks & HOFs**: Formatting reel cards via higher-order functions.
- **Event Loop Queues**: Comparing synchronous execution, Microtask Queue (Promises), and Callback Queue (`setTimeout`).
- **Promise Chaining**: Handling dependent async steps (`fetchUser` -> `fetchSavedReels`) with `.then()`, `.catch()`, and `.finally()`.

### Class 3: Concurrency & Filtered Reels — `Promise.*` & `async`/`await`

In `classThreePractice.js`, parallel async handling and sequential flows are practiced:

- **Promise Concurrency**: Comparing `Promise.all`, `Promise.allSettled`, `Promise.any`, and `Promise.race`.
- **Sequential `async`/`await`**: Running per-user requests in order inside a `for` loop with `try/catch`.
- **Async Reels Filter**: Loading simulated saved reels and filtering by tag (`"js"`).

---

## Getting Started (Local Setup)

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/siddharth2580/advanced-js-react-practice.git](https://github.com/siddharth2580/advanced-js-react-practice.git)
   cd advanced-js-react-practice
   ```
   Run a JavaScript practice file using Node.js:

Bash
node classOnePractice.js
node class2practice.js
node classThreePractice.js
Tech Stack
Languages: JavaScript (ES6+), JSX

Libraries/Frameworks: React (upcoming classes)

Runtime & Version Control: Node.js, Git, GitHub

Author
Siddharth
