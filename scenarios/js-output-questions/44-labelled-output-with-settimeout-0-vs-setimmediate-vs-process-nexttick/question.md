# Labelled output with setTimeout(0) vs setImmediate vs process.nextTick

What does this program print? Write your prediction first, then press **Run**.

```js
const fs = require("node:fs");

console.log("1. sync start");

fs.readFile(__filename, () => {
  console.log("5. readFile callback (I/O phase)");

  setTimeout(() => console.log("10. setTimeout 0 (next timers phase)"), 0);
  setImmediate(() => console.log("9. setImmediate (check phase)"));
  process.nextTick(() => console.log("7. nextTick inside callback"));
  Promise.resolve().then(() => console.log("8. promise microtask inside callback"));

  console.log("6. end of readFile callback (sync)");
});

process.nextTick(() => console.log("3. nextTick in main module"));
Promise.resolve().then(() => console.log("4. promise microtask in main module"));

console.log("2. sync end of main module");
```

Explain the Node.js queues involved: nextTick queue, promise microtasks, timers phase and check phase.

Why do the timer and the immediate run **inside** the `readFile` callback?
