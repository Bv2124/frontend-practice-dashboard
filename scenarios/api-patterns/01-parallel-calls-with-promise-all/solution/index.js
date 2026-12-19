/**
 * WHAT:  Load three independent resources in parallel with Promise.all, plus a
 *        tolerant version built on Promise.allSettled.
 * WHY:   Interviewers want to see that you spot hidden waterfalls (await, await, await)
 *        and know how Promise.all behaves when something fails.
 * HOW:
 *   1. Call all three API functions first. Each call returns a promise that is already running.
 *   2. Await them together: Promise.all([...]) resolves with results in input order.
 *   3. For partial results use Promise.allSettled and inspect each outcome.
 *   4. The demo measures time and asserts the parallel version is near the slowest call.
 * EDGE CASES: one call fails (fail fast), all fail, results keep input order.
 * COMPLEXITY: time = max(delays) instead of sum(delays).
 */
const assert = require("node:assert");

// Fake API: no network, only timers. Simulated delays: 40, 60, 50 ms (sum 150 ms).
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function createApi({ failPosts = false } = {}) {
  return {
    async getUser(id) {
      await sleep(40);
      return { id, name: "Asha" };
    },
    async getPosts(id) {
      await sleep(60);
      if (failPosts) throw new Error("posts failed");
      return [{ id: 1, userId: id, title: "Hello" }];
    },
    async getNotifications(id) {
      await sleep(50);
      return [{ id: 7, text: "Welcome back" }];
    },
  };
}

// STEP 1: parallel version.
// Analogy: order at all three food counters first, then wait for the buzzers.
async function loadDashboard(api, id) {
  // The three calls do not need each other, so we start them all right now.
  // COMMON MISTAKE: `const user = await api.getUser(id); const posts = await ...`
  // makes each call wait for the previous one (a waterfall, about 150 ms).
  const [user, posts, notifications] = await Promise.all([
    api.getUser(id),
    api.getPosts(id),
    api.getNotifications(id),
  ]);
  return { user, posts, notifications };
}

// STEP 2: tolerant version. Promise.allSettled never rejects.
// INTERVIEW TIP: say "all fails fast, allSettled gives me partial data".
async function loadDashboardTolerant(api, id) {
  const results = await Promise.allSettled([
    api.getUser(id),
    api.getPosts(id),
    api.getNotifications(id),
  ]);
  const [user, posts, notifications] = results;

  // Collect error messages from the rejected results.
  const errors = results.filter((r) => r.status === "rejected").map((r) => r.reason.message);

  return {
    user: user.status === "fulfilled" ? user.value : null,
    posts: posts.status === "fulfilled" ? posts.value : [],
    notifications: notifications.status === "fulfilled" ? notifications.value : [],
    errors,
  };
}

// STEP 3: demo with checks. The script throws if something is wrong.
async function main() {
  // Parallel timing: about 60 ms, definitely less than the 150 ms sum.
  let start = Date.now();
  const data = await loadDashboard(createApi(), 1);
  const parallelMs = Date.now() - start;
  assert.deepStrictEqual(data.user, { id: 1, name: "Asha" });
  assert.strictEqual(data.posts.length, 1);
  assert.strictEqual(data.notifications[0].id, 7);
  console.log("1. parallel result ok");

  // Compare with the sequential version to prove the difference.
  start = Date.now();
  const api = createApi();
  const user = await api.getUser(1);
  const posts = await api.getPosts(1);
  const notifications = await api.getNotifications(1);
  const sequentialMs = Date.now() - start;
  assert.ok(user && posts && notifications);
  // Sequential must wait for 40 + 60 + 50 ms. Parallel only waits for the slowest (60 ms).
  assert.ok(sequentialMs >= 140, `sequential should take about 150 ms, got ${sequentialMs}`);
  assert.ok(parallelMs < sequentialMs, "parallel must be faster than sequential");
  console.log("2. sequential is slower than parallel:", sequentialMs > parallelMs);

  // Fail fast: rejects with the error of the failing call.
  start = Date.now();
  await assert.rejects(loadDashboard(createApi({ failPosts: true }), 1), { message: "posts failed" });
  console.log("3. fail fast, rejected with: posts failed");

  // Tolerant: user and notifications survive, posts become [] and the error is recorded.
  const partial = await loadDashboardTolerant(createApi({ failPosts: true }), 1);
  assert.deepStrictEqual(partial.user, { id: 1, name: "Asha" });
  assert.deepStrictEqual(partial.posts, []);
  assert.strictEqual(partial.notifications.length, 1);
  assert.deepStrictEqual(partial.errors, ["posts failed"]);
  console.log("4. tolerant result keeps good parts, errors:", partial.errors);

  // Order is the input order, not the finishing order.
  const order = await Promise.all([sleep(30).then(() => "slow"), sleep(5).then(() => "fast")]);
  assert.deepStrictEqual(order, ["slow", "fast"]);
  console.log("5. results keep input order:", order.join(","));
}

main().catch((err) => {
  console.error("FAILED:", err.message);
  process.exitCode = 1;
});
