/**
 * WHAT:  Behaviour of Object.freeze on top level and nested values.
 * WHY:   People believe freeze gives deep immutability, which is not true.
 * HOW:
 *   1. Freeze an object with nested object and array.
 *   2. Try changing top level and nested values.
 *   3. Compare sloppy and strict mode, then freeze deeply.
 * EDGE CASES: frozen arrays, silent failures.
 */

// STEP 1: freeze the outer object only.
// Analogy: the cabinet is sealed, but the papers inside can be rewritten.
const config = Object.freeze({
  port: 80,
  db: { host: "localhost" },
  list: [1],
});

// STEP 2: top level writes are silently ignored (this file is in sloppy mode).
config.port = 99;
config.extra = true;
delete config.port;
console.log("1. top level:", config.port, config.extra);

// STEP 3: nested values are NOT frozen.
// COMMON MISTAKE: thinking freeze is deep.
config.db.host = "remote";
config.list.push(2);
console.log("2. nested:", config.db.host, config.list.join(","));
console.log("3. frozen?", Object.isFrozen(config), Object.isFrozen(config.db));

// STEP 4: strict mode turns the silent ignore into an error.
// INTERVIEW TIP: say that strict mode / modules / classes make freeze violations visible.
function strictWrite() {
  "use strict";
  config.port = 1;
}
try {
  strictWrite();
} catch (e) {
  console.log("4.", e.name + ":", e.message);
}

// STEP 5: push on a frozen array always throws.
try {
  Object.freeze([1]).push(2);
} catch (e) {
  console.log("5.", e.name + ":", e.message);
}

// STEP 6: deep freeze = freeze every nested object too.
function deepFreeze(value) {
  Object.values(value).forEach((child) => {
    if (typeof child === "object" && child !== null) deepFreeze(child);
  });
  return Object.freeze(value);
}
const safe = deepFreeze({ db: { host: "localhost" } });
safe.db.host = "remote";
console.log("6. deep frozen host:", safe.db.host);
