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

// TODO: 1) await the user, 2) await the orders for user.id,
//       3) fetch all order details in parallel, 4) compute grandTotal.
// Hint: Promise.all(orders.map((order) => api.getOrderDetails(order.id)))
async function loadOrderSummary(api, userId) {
  return undefined;
}

async function main() {
  const api = createApi();
  const summary = await loadOrderSummary(api, 1);
  console.log("1. summary:", summary);
  console.log("2. call log:", api.events.join(" | "));

  const failing = createApi({ failOrders: true });
  try {
    await loadOrderSummary(failing, 1);
    console.log("3. should have rejected");
  } catch (err) {
    console.log("3. rejected with:", err.message);
  }

  const empty = await loadOrderSummary(createApi(), 2);
  console.log("4. user without orders:", empty);
}
main();
