/**
 * WHAT:  Build an order summary from calls that depend on each other:
 *        user, then orders of that user, then details of every order.
 * WHY:   Interviewers check that you await only where there is a real dependency
 *        and still parallelise the independent part (a mix of await and Promise.all).
 * HOW:
 *   1. await getUser (nothing to do without the user).
 *   2. await getOrders(user.id) (needs the user id).
 *   3. Promise.all over the orders for the details (independent of each other).
 *   4. Sum the totals. Errors bubble up, so later calls never run after a failure.
 * EDGE CASES: no orders, getOrders failing, order of the call log.
 * COMPLEXITY: 3 stages, so about 90 ms here instead of 150 ms.
 */
const assert = require("node:assert");

// Fake API: no network, only timers. It also records every call in `api.events`.
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function createApi({ failOrders = false } = {}) {
  const events = [];
  const orderTable = {
    1: [{ id: 101 }, { id: 102 }, { id: 103 }],
    2: [],
  };
  return {
    events,
    async getUser(userId) {
      events.push("start user");
      await sleep(30);
      events.push("end user");
      return { id: userId, name: "User " + userId };
    },
    async getOrders(userId) {
      events.push("start orders");
      await sleep(30);
      if (failOrders) throw new Error("orders failed");
      events.push("end orders");
      return orderTable[userId] || [];
    },
    async getOrderDetails(orderId) {
      events.push("start detail " + orderId);
      await sleep(30);
      events.push("end detail " + orderId);
      return { id: orderId, total: orderId - 90, items: 2 };
    },
  };
}

async function loadOrderSummary(api, userId) {
  // STEP 1: the user comes first. Everything else needs `user.id`.
  const user = await api.getUser(userId);

  // STEP 2: orders depend on the user, so we await again (a real dependency chain).
  // INTERVIEW TIP: "dependent calls are sequential, independent calls are parallel".
  const orders = await api.getOrders(user.id);

  // STEP 3: details do not depend on each other. Fan out, then wait for all of them.
  // Analogy: walls are built first, then electrician and plumber work at the same time.
  // COMMON MISTAKE: `for (const o of orders) { await api.getOrderDetails(o.id) }`
  // makes N sequential requests. Promise.all(...) makes them concurrent.
  const details = await Promise.all(orders.map((order) => api.getOrderDetails(order.id)));

  // STEP 4: combine. An empty list gives details = [] and grandTotal = 0, no special case.
  const grandTotal = details.reduce((sum, d) => sum + d.total, 0);
  return { user, orders: details, grandTotal };
}

// STEP 5: demo with checks (throws when something is wrong).
async function main() {
  const api = createApi();
  const summary = await loadOrderSummary(api, 1);

  assert.deepStrictEqual(summary.user, { id: 1, name: "User 1" });
  assert.deepStrictEqual(summary.orders.map((o) => o.id), [101, 102, 103]);
  assert.strictEqual(summary.grandTotal, 11 + 12 + 13);
  console.log("1. summary:", JSON.stringify(summary));

  // The call log proves the dependency order.
  const ev = api.events;
  const at = (name) => ev.indexOf(name);
  assert.ok(at("end user") < at("start orders"), "orders must start after the user is loaded");
  for (const id of [101, 102, 103]) {
    assert.ok(at("end orders") < at("start detail " + id), "details must start after the order list");
  }
  // Parallel details: every detail starts before the first detail ends.
  const lastDetailStart = Math.max(...[101, 102, 103].map((id) => at("start detail " + id)));
  const firstDetailEnd = Math.min(...[101, 102, 103].map((id) => at("end detail " + id)));
  assert.ok(lastDetailStart < firstDetailEnd, "details must run in parallel");
  console.log("2. call log:", ev.join(" | "));

  // Timing depends on the machine, so we prove "3 stages" with the call log above.
  console.log("3. three stages (user, orders, details), details overlapped:", lastDetailStart < firstDetailEnd);

  // Failure in the middle: details are never requested.
  const failing = createApi({ failOrders: true });
  await assert.rejects(loadOrderSummary(failing, 1), { message: "orders failed" });
  assert.ok(!failing.events.some((e) => e.startsWith("start detail")));
  console.log("4. orders failed, no detail calls made:", failing.events.join(" | "));

  // No orders is a valid answer.
  const empty = await loadOrderSummary(createApi(), 2);
  assert.deepStrictEqual(empty.orders, []);
  assert.strictEqual(empty.grandTotal, 0);
  console.log("5. user without orders:", JSON.stringify(empty));
}

main().catch((err) => {
  console.error("FAILED:", err.message);
  process.exitCode = 1;
});
