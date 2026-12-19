// Implement createCachedFetcher, then run the file and read the labelled output.

// A fake API: resolves after 10 ms, or fails when the key is "bad".
let apiCalls = 0;
function fakeApi(key) {
  apiCalls++;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (key === "bad") reject(new Error("server error for " + key));
      else resolve({ key, call: apiCalls });
    }, 10);
  });
}

function createCachedFetcher(fetcher, { ttl = 1000, now = Date.now } = {}) {
  // TODO: create `inflight` (key -> Promise) and `cache` (key -> { value, expiresAt }) Maps
  const stats = { calls: 0 };

  function get(key) {
    // TODO: 1) cache hit that is not expired -> return Promise.resolve(value)
    // TODO: 2) in flight -> return the same promise
    // TODO: 3) otherwise call fetcher(key), count it, store the promise in `inflight`,
    //          on success store in `cache`, always delete from `inflight` afterwards
    return Promise.resolve(undefined);
  }

  function invalidate(key) {
    // TODO: remove the key from the cache
  }
  function clear() {
    // TODO: remove everything from the cache
  }

  return { get, invalidate, clear, stats: () => ({ ...stats }) };
}

// ---- demo (do not change) ----
async function main() {
  let time = 0;
  const cached = createCachedFetcher(fakeApi, { ttl: 1000, now: () => time });

  const [a, b, c] = await Promise.all([cached.get("a"), cached.get("a"), cached.get("a")]);
  console.log("1. three parallel gets, same object?", a === b && b === c, "calls:", cached.stats().calls);

  time = 500;
  await cached.get("a");
  console.log("2. after 500 ms, calls:", cached.stats().calls);

  time = 1500;
  await cached.get("a");
  console.log("3. after 1500 ms, calls:", cached.stats().calls);

  try {
    await cached.get("bad");
  } catch (err) {
    console.log("4. rejected with:", err && err.message);
  }
}
main();
