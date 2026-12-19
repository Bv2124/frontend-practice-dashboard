/**
 * Implement debounce(fn, wait, { leading, trailing }) with cancel() and flush().
 * Read question.md for the full list of rules. The demo at the bottom prints results.
 */

function debounce(fn, wait, { leading = false, trailing = true } = {}) {
  // TODO: keep the timer id and the latest args / this in closure variables.
  // TODO: return a regular function (not an arrow) that restarts the timer on every call.
  // TODO: attach .cancel() and .flush() to the returned function.
}

// ---------- demo (do not change) ----------
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  let calls = [];
  const record = (...args) => calls.push(args);

  const trailing = debounce(record, 30);
  trailing(1);
  trailing(2);
  trailing(3);
  await sleep(60);
  console.log("1. trailing (expect [[3]]):", JSON.stringify(calls));

  calls = [];
  const leadingOnly = debounce(record, 30, { leading: true, trailing: false });
  leadingOnly(1);
  leadingOnly(2);
  console.log("2. leading right away (expect [[1]]):", JSON.stringify(calls));
  await sleep(60);

  calls = [];
  const both = debounce(record, 30, { leading: true });
  both(1);
  both(2);
  both(3);
  await sleep(60);
  console.log("3. leading + trailing (expect [[1],[3]]):", JSON.stringify(calls));

  calls = [];
  const cancelled = debounce(record, 30);
  cancelled(1);
  cancelled.cancel();
  await sleep(60);
  console.log("4. cancel (expect []):", JSON.stringify(calls));
}

main().catch((error) => console.log("Not working yet:", error.message));
