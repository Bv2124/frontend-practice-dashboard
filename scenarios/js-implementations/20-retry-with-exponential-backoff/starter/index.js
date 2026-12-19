// Implement retry(fn, options), then run the file and read the labelled output.

const realSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retry(fn, { retries = 3, baseDelay = 100, maxDelay = 1000, sleep = realSleep } = {}) {
  // TODO: loop attempt = 0..retries, await fn(attempt) inside try/catch
  // TODO: rethrow on the last attempt, otherwise await sleep(min(baseDelay * 2 ** attempt, maxDelay))
  return undefined;
}

// ---- demo (do not change) ----
async function main() {
  const delays = [];
  const sleep = async (ms) => delays.push(ms);

  let calls = 0;
  const flaky = async () => {
    calls++;
    if (calls < 3) throw new Error("boom " + calls);
    return "ok";
  };
  console.log("1. flaky result:", await retry(flaky, { sleep }));
  console.log("2. calls and delays:", calls, delays.join(","));

  try {
    await retry(async () => { throw new Error("always"); }, { retries: 2, sleep });
  } catch (err) {
    console.log("3. rejected with:", err && err.message);
  }
}
main();
