// Implement the four decorators and compose, then run and read the labelled output.
// A decorator takes a function and returns a NEW function with extra behaviour.

function withLogging(fn, { logger = console.log, name = fn.name } = {}) {
  // TODO: return a wrapper that logs "name(args) -> result" (or "name(args) threw message")
  return fn;
}

function withTiming(fn, { logger = console.log, now = () => performance.now() } = {}) {
  // TODO: measure the duration of each call and log "name took N ms"
  return fn;
}

function withRetry(fn, { retries = 2 } = {}) {
  // TODO: return an async function that calls fn again when it fails, up to `retries` times
  return fn;
}

function withCache(fn, { key = (args) => JSON.stringify(args) } = {}) {
  // TODO: remember results by key so the same arguments do not call fn again
  return fn;
}

function compose(...decorators) {
  // TODO: compose(a, b)(fn) must equal a(b(fn))
  return (fn) => fn;
}

// ---- demo (do not change) ----
async function main() {
  let runs = 0;
  const slowAdd = (a, b) => {
    runs++;
    return a + b;
  };
  const cached = withCache(slowAdd);
  cached(1, 2);
  console.log("1. cached result:", cached(1, 2), "| runs:", runs);

  const logs = [];
  const add = (a, b) => a + b;
  console.log("2. logged result:", withLogging(add, { logger: (m) => logs.push(m), name: "add" })(2, 3));
  console.log("3. log lines:", logs.join(" / "));

  let attempts = 0;
  const flaky = async () => {
    attempts++;
    if (attempts < 3) throw new Error("fail " + attempts);
    return "ok";
  };
  try {
    console.log("4. retry result:", await withRetry(flaky, { retries: 2 })(), "| attempts:", attempts);
  } catch (err) {
    console.log("4. retry failed with:", err.message, "| attempts:", attempts);
  }
}
main();
