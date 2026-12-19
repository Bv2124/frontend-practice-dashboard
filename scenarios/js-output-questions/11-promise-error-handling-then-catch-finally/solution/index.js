/**
 * WHAT:  How errors and values flow through then, catch and finally.
 * WHY:   Real code is full of promise chains; wrong error flow causes silent bugs.
 * HOW:
 *   1. Run each small chain and await it, so the output order is easy to follow.
 *   2. Each chain shows one rule.
 * EDGE CASES: finally throwing, error inside the success handler, executor throw.
 */

async function main() {
  // STEP 1: rejection skips then, catch recovers, finally passes the value through.
  await Promise.reject(new Error("boom"))
    .then(() => console.log("1. skipped, never printed"))
    .catch((e) => {
      console.log("2. caught:", e.message);
      return "recovered";
    })
    .then((v) => {
      console.log("3. then after catch:", v);
      return v;
    })
    .finally(() => {
      // INTERVIEW TIP: finally gets no argument and its return value is ignored.
      console.log("4. finally runs");
      return "ignored";
    })
    .then((v) => console.log("5. value after finally:", v));

  // STEP 2: a throw inside finally replaces the result with a rejection.
  await Promise.resolve("ok")
    .finally(() => {
      throw new Error("from finally");
    })
    .then(
      () => console.log("never printed"),
      (e) => console.log("6. rejected by finally:", e.message)
    );

  // STEP 3: the second argument of then does NOT see errors from the first.
  // COMMON MISTAKE: thinking (ok, bad) is the same as ok then catch.
  await Promise.resolve(1)
    .then(
      () => {
        throw new Error("in then");
      },
      () => console.log("never printed")
    )
    .catch((e) => console.log("7. catch gets:", e.message));

  // STEP 4: a throw in the executor is a rejection.
  await new Promise(() => {
    throw new Error("executor");
  }).catch((e) => console.log("8. executor error:", e.message));

  // STEP 5: a catch without return gives undefined to the next then.
  await Promise.reject(new Error("x"))
    .catch(() => {})
    .then((v) => console.log("9. value:", v));
}

main();
