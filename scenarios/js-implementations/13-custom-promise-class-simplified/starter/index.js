/**
 * Build a simplified Promise: MyPromise. Do not use the native Promise inside the class.
 * Read question.md for the rules. The demo at the bottom prints results.
 */

class MyPromise {
  // TODO: keep a state ("pending" | "fulfilled" | "rejected"), a value and a list of waiting callbacks.

  constructor(executor) {
    // TODO: create one shot resolve / reject functions (the first call wins).
    // TODO: call executor(resolve, reject). If it throws, reject with the error.
  }

  then(onFulfilled, onRejected) {
    // TODO: return a NEW MyPromise.
    // TODO: run the handler in queueMicrotask (also when already settled).
    // TODO: handler result fulfils the new promise, a thrown error rejects it.
    // TODO: if the handler returns a promise / thenable, follow it. A missing handler passes the result on.
  }

  catch(onRejected) {
    // TODO: same as then(undefined, onRejected).
  }

  finally(onFinally) {
    // TODO: run onFinally and keep the original value or error.
  }

  static resolve(value) {
    // TODO: return value if it is already a MyPromise, otherwise a promise fulfilled with value.
  }

  static reject(reason) {
    // TODO: return a promise rejected with reason.
  }
}

// ---------- demo (do not change) ----------
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const log = [];

  new MyPromise((resolve) => setTimeout(() => resolve(2), 10))
    .then((n) => n * 10)
    .then((n) => log.push("1. chained value (expect 20): " + n));

  MyPromise.reject(new Error("x"))
    .then(() => "skipped")
    .catch((e) => log.push("2. caught (expect x): " + e.message))
    .finally(() => log.push("3. finally ran"));

  MyPromise.resolve(1).then(() => log.push("5. then runs after the sync code"));
  log.push("4. sync code first");

  await sleep(50);
  console.log(log.join("\n"));
}

main().catch((error) => console.log("Not working yet:", error.message));
