// Implement createPaginator, then run the file and read the labelled output.

// ---- fake API (do not change) ----
// 25 items, newest first (ids 25..1). The cursor is an opaque base64 string.
const db = Array.from({ length: 25 }, (_, i) => ({ id: 25 - i }));
const api = { failNext: false, calls: 0 };

function fetchPage({ cursor = null, limit = 5 } = {}) {
  api.calls++;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (api.failNext) {
        api.failNext = false;
        reject(new Error("network down"));
        return;
      }
      // The cursor holds the id of the last item the client saw.
      const lastId = cursor ? Number(Buffer.from(cursor, "base64").toString()) : Infinity;
      const rest = db.filter((item) => item.id < lastId);
      const items = rest.slice(0, limit);
      const hasMore = rest.length > limit;
      const nextCursor = hasMore ? Buffer.from(String(items[items.length - 1].id)).toString("base64") : null;
      resolve({ items, nextCursor });
    }, 10);
  });
}

// ---- your code ----
function createPaginator(fetchPage, { limit = 5 } = {}) {
  let items = [];
  let cursor = null;
  let done = false;
  // TODO: add `inflight` (the running promise) and a `generation` number for reset()

  async function loadMore() {
    // TODO: if done -> resolve []
    // TODO: if a request is running -> return the same promise
    // TODO: call fetchPage({ cursor, limit }), then append items and move the cursor
    // TODO: set done = true when nextCursor is null
    return [];
  }

  function reset() {
    // TODO: clear items, cursor, done, inflight and bump generation
  }

  return {
    loadMore,
    reset,
    items: () => [...items],
    hasMore: () => !done,
  };
}

// ---- demo (do not change) ----
async function main() {
  const pager = createPaginator(fetchPage, { limit: 10 });
  await pager.loadMore();
  console.log("1. first page ids:", pager.items().map((i) => i.id).join(","));
  await pager.loadMore();
  await pager.loadMore();
  console.log("2. total items:", pager.items().length, "hasMore:", pager.hasMore());
}
main();
