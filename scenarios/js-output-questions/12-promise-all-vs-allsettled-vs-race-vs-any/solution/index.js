/**
 * WHAT:  Compares Promise.all, allSettled, race and any with timers of fixed length.
 * WHY:   Interviewers ask "which one would you use?" and check the failure behaviour.
 * HOW:
 *   1. Helper functions make promises that succeed or fail after a set time.
 *   2. Each combinator gets the same kind of input.
 *   3. Delays differ by 10 ms or more, so the order is always the same.
 * EDGE CASES: AggregateError, plain values in the array.
 */

const ok = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const fail = (ms, message) =>
  new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms));

async function main() {
  // STEP 1: all = everyone must succeed. Results are in INPUT order, not finish order.
  // Analogy: we only leave if everybody says yes.
  const all = await Promise.all([ok(40, "slow"), ok(10, "fast"), 3]);
  console.log("1. all:", all.join(","));

  // STEP 2: one rejection rejects all.
  try {
    await Promise.all([ok(40, "slow"), fail(10, "bad")]);
  } catch (e) {
    // COMMON MISTAKE: expecting the successful results as well.
    console.log("2. all rejects:", e.message);
  }

  // STEP 3: allSettled = never rejects, reports every outcome.
  const settled = await Promise.allSettled([ok(10, "fine"), fail(20, "nope")]);
  console.log(
    "3. allSettled:",
    settled.map((r) => r.status + ":" + (r.status === "fulfilled" ? r.value : r.reason.message)).join(" | ")
  );

  // STEP 4: race = first to settle wins, success OR failure.
  console.log("4. race value:", await Promise.race([ok(40, "slow"), ok(10, "fast")]));
  try {
    await Promise.race([fail(10, "failed first"), ok(40, "too late")]);
  } catch (e) {
    console.log("5. race rejects:", e.message);
  }

  // STEP 5: any = first SUCCESS wins, failures are ignored.
  console.log("6. any:", await Promise.any([fail(10, "f1"), ok(40, "winner"), fail(20, "f2")]));

  // STEP 6: if everything fails, any rejects with an AggregateError.
  // INTERVIEW TIP: the reasons are in error.errors.
  try {
    await Promise.any([fail(10, "f1"), fail(20, "f2")]);
  } catch (e) {
    console.log("7.", e.name, e.errors.map((x) => x.message).join(","));
  }
}

main();
