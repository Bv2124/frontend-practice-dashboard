/**
 * WHAT:  Shows how errors travel through a promise chain.
 * WHY:   Tests promise error handling and the order of microtasks.
 * HOW:
 *   1. A throw in .then rejects the promise that .then returned.
 *   2. Rejections skip onFulfilled handlers until a .catch.
 *   3. A .catch that returns normally turns the chain back to fulfilled.
 * EDGE CASES: then(ok, fail) vs then(ok).catch(fail), rethrow, executor errors.
 */

async function main() {
  // STEP 1: a chain where the first .then throws.
  await Promise.resolve("start")
    .then((value) => {
      console.log("2. first then got", value);
      throw new Error("boom");
    })
    .then(() => {
      // Skipped: the previous promise is rejected.
      // COMMON MISTAKE: expecting this line to run.
      console.log("never printed");
    })
    .catch((error) => {
      // The error lands here. Returning a value "recovers" the chain.
      console.log("3. caught:", error.message);
      return "recovered";
    })
    .then((value) => {
      // Fulfilled again, with the value returned by the catch.
      console.log("4. next then got", value);
    })
    .finally(() => {
      // finally runs whether the chain failed or not.
      console.log("5. finally");
    });

  // STEP 2: rethrowing inside .catch keeps the chain rejected.
  await Promise.resolve()
    .then(() => {
      throw new Error("first");
    })
    .catch((error) => {
      throw new Error("rethrown after " + error.message);
    })
    .catch((error) => console.log("6.", error.message));

  // STEP 3: the second argument of then does NOT catch errors from the
  // first argument of the SAME then. A later .catch is needed.
  // INTERVIEW TIP: prefer .then(ok).catch(fail) over .then(ok, fail).
  await Promise.resolve(1)
    .then(
      () => {
        throw new Error("from fulfilled handler");
      },
      () => console.log("not called")
    )
    .catch((error) => console.log("7. outer catch:", error.message));

  // STEP 4: a synchronous throw inside a Promise executor also rejects.
  await new Promise(() => {
    throw new Error("executor error");
  }).catch((error) => console.log("8.", error.message));
}

console.log("1. sync start");
main().then(() => console.log("9. all done"));
