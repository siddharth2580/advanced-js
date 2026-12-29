import greet, { x as importedX, sum } from "./a.js";
import * as aModule from "./a.js";

console.log(greet("Siddharth"));
console.log("sum:", sum(importedX, 10));
console.log("namespace:", aModule.x);
