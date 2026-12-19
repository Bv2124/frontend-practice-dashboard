/**
 * Implement throttle(fn, wait, { leading, trailing }) with cancel().
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function throttle(fn, wait, { leading = true, trailing = true } = {}) {
  // TODO: keep the time of the last run, the pending args / this and a timer in closure variables.
  // TODO: return a regular function (not an arrow) that decides: run now, or remember for later.
  // TODO: attach .cancel() to the returned function.
}

// ---------- demo (do not change) ----------
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  let calls = [];
  const record = (...args) => calls.push(args[0]);

  const both = throttle(record, 40);
  both(1);
  both(2);
  both(3);
  console.log("1. right after 3 calls (expect [1]):", JSON.stringify(calls));
  await sleep(80);
  console.log("2. after the window (expect [1,3]):", JSON.stringify(calls));

  calls = [];
  const leadingOnly = throttle(record, 40, { trailing: false });
  leadingOnly(1);
  leadingOnly(2);
  await sleep(80);
  console.log("3. trailing off (expect [1]):", JSON.stringify(calls));

  calls = [];
  const cancelled = throttle(record, 40);
  cancelled(1);
  cancelled(2);
  cancelled.cancel();
  await sleep(80);
  console.log("4. cancel (expect [1]):", JSON.stringify(calls));
}

main().catch((error) => console.log("Not working yet:", error.message));
