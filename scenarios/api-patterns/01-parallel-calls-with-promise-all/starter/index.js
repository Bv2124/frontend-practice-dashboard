// Fake API: no network, only timers. Do not change this part.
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

// TODO: fetch the three resources IN PARALLEL and resolve to { user, posts, notifications }.
// Hint: call all three first, then await them together with Promise.all.
async function loadDashboard(api, id) {
  return undefined;
}

// TODO: never reject. Use Promise.allSettled and collect error messages in `errors`.
// Failed user becomes null, failed lists become [].
async function loadDashboardTolerant(api, id) {
  return undefined;
}

async function main() {
  const start = Date.now();
  const data = await loadDashboard(createApi(), 1);
  console.log("1. dashboard:", data, "in", Date.now() - start, "ms (target: about 60 ms)");

  try {
    await loadDashboard(createApi({ failPosts: true }), 1);
    console.log("2. should have rejected");
  } catch (err) {
    console.log("2. rejected with:", err.message);
  }

  const partial = await loadDashboardTolerant(createApi({ failPosts: true }), 1);
  console.log("3. tolerant:", partial);
}
main();
