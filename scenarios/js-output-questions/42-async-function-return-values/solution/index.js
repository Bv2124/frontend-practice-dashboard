/**
 * WHAT:  Shows what async functions return and when their code runs.
 * WHY:   Tests promises, await ordering and `return await` in try/catch.
 * HOW:
 *   1. An async function wraps its result in a promise.
 *   2. Code before the first await runs synchronously.
 *   3. Code after an await runs later as a microtask.
 * EDGE CASES: returning a promise, throwing, return vs return await.
 */

// STEP 1: four async functions with different bodies.
async function a() {
  return 1;
}
async function b() {
  return Promise.resolve(2);
}
async function c() {
  throw new Error("c failed");
}
async function d() {}

// STEP 2: the call returns a promise immediately.
console.log("1.", a() instanceof Promise);
// `a` returned a plain value, so its promise is already fulfilled.
console.log("2.", a());
// `b` returned a promise: the outer promise needs extra ticks to follow it.
console.log("3.", b());
// No return value means fulfilled with undefined.
console.log("4.", d());

async function main() {
  // STEP 3: await unwraps the promises.
  console.log("5.", await Promise.all([a(), b(), d()]));

  // STEP 4: a throw becomes a rejection, caught with try/catch around await.
  try {
    await c();
  } catch (error) {
    console.log("6.", error.message);
  }

  // STEP 5: return vs return await inside try/catch.
  async function withoutAwait() {
    try {
      // The promise is returned as is, so this catch never runs.
      // COMMON MISTAKE: expecting "caught locally".
      return c();
    } catch {
      return "caught locally";
    }
  }
  async function withAwait() {
    try {
      // INTERVIEW TIP: `return await` keeps the failure inside the try block.
      return await c();
    } catch {
      return "caught locally";
    }
  }
  console.log("7.", await withoutAwait().catch((error) => "rejected outside: " + error.message));
  console.log("8.", await withAwait());

  // STEP 6: ordering. The body runs synchronously until the first await.
  async function order() {
    console.log("9. inside, before await");
    await null;
    console.log("11. inside, after await");
  }
  const pending = order();
  console.log("10. after calling order()");
  await pending;
}

main().then(() => console.log("12. done"));
