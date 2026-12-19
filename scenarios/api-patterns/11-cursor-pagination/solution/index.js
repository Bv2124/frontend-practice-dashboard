/**
 * WHAT:  createPaginator(fetchPage, options) loads a cursor paginated feed page by page.
 * WHY:   Cursor pagination is how big feeds (timelines, inboxes, infinite scroll) work.
 *        Interviewers check that you treat the cursor as opaque, avoid double fetches,
 *        keep retries safe and ignore stale responses.
 * HOW:
 *   1. Keep items, the cursor, a `done` flag and the in-flight promise.
 *   2. loadMore() sends the CURRENT cursor and appends the page it gets back.
 *   3. Only after success do we move the cursor, so a failure can be retried.
 *   4. A `generation` number lets reset() invalidate requests that are still running.
 * EDGE CASES: double loadMore, call after the last page, failed request, reset during
 *             a request, a new item inserted at the top while paging.
 * COMPLEXITY: O(page size) per call.
 */
const assert = require("node:assert");

// ---- fake API (same as the starter) ----
// 25 items, newest first (ids 25..1). The cursor is an opaque base64 string.
const db = Array.from({ length: 25 }, (_, i) => ({ id: 25 - i }));
const api = { failNext: false, calls: 0, delay: 10 };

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
    }, api.delay);
  });
}

// ---- the solution ----
function createPaginator(fetchPage, { limit = 5 } = {}) {
  // STEP 1: the paginator's memory. Analogy: a bookmark in a book. The server tells you
  // where the bookmark goes, you never compute the page number yourself.
  let items = [];
  let cursor = null;
  let done = false;
  let inflight = null;
  let generation = 0;

  function loadMore() {
    // STEP 2: nothing left to load.
    if (done) return Promise.resolve([]);

    // STEP 3: dedupe. A double click returns the SAME promise.
    // COMMON MISTAKE: without this guard two requests use the same cursor
    // and the same page is appended twice.
    // (loadMore is not `async` on purpose: an async function would wrap
    // the result in a new promise and the two callers would not share one.)
    if (inflight) return inflight;

    const myGeneration = generation;
    // STEP 4: send the cursor back exactly as we got it.
    // INTERVIEW TIP: the cursor is OPAQUE. The server may change its format any time.
    const sentCursor = cursor;
    const request = Promise.resolve()
      .then(() => fetchPage({ cursor: sentCursor, limit }))
      .then((page) => {
        // STEP 5: ignore the result if reset() ran while we waited.
        if (myGeneration !== generation) return [];

        // Move the cursor only after success, so a failed page can be retried.
        items = [...items, ...page.items];
        cursor = page.nextCursor;
        done = page.nextCursor === null;
        return page.items;
      })
      .finally(() => {
        // Free the slot only if it is still ours (reset may have replaced it).
        if (myGeneration === generation) inflight = null;
      });
    inflight = request;
    return request;
  }

  function reset() {
    // STEP 6: start over and invalidate anything still running.
    generation++;
    items = [];
    cursor = null;
    done = false;
    inflight = null;
  }

  return {
    loadMore,
    reset,
    items: () => [...items],
    hasMore: () => !done,
  };
}

// ---- demo and checks ----
async function main() {
  // pages of 10: 10 + 10 + 5
  const pager = createPaginator(fetchPage, { limit: 10 });
  await pager.loadMore();
  assert.deepStrictEqual(pager.items().map((i) => i.id), [25, 24, 23, 22, 21, 20, 19, 18, 17, 16]);
  console.log("1. first page ids:", pager.items().map((i) => i.id).join(","));

  await pager.loadMore();
  await pager.loadMore();
  assert.strictEqual(pager.items().length, 25);
  assert.strictEqual(pager.hasMore(), false);
  console.log("2. total items:", pager.items().length, "hasMore:", pager.hasMore());

  // after the end: no API call
  const callsBefore = api.calls;
  assert.deepStrictEqual(await pager.loadMore(), []);
  assert.strictEqual(api.calls, callsBefore);
  console.log("3. after the end, extra api calls:", api.calls - callsBefore);

  // double loadMore shares one request
  pager.reset();
  api.calls = 0;
  const p1 = pager.loadMore();
  const p2 = pager.loadMore();
  assert.strictEqual(p1, p2);
  await p1;
  assert.strictEqual(api.calls, 1);
  assert.strictEqual(pager.items().length, 10);
  console.log("4. double loadMore, api calls:", api.calls, "items:", pager.items().length);

  // a failed page is retried with the same cursor
  api.failNext = true;
  await assert.rejects(pager.loadMore(), { message: "network down" });
  assert.strictEqual(pager.items().length, 10);
  await pager.loadMore();
  assert.strictEqual(pager.items().length, 20);
  console.log("5. retry after failure, items:", pager.items().length);

  // reset while a request is running: the late answer is dropped
  pager.reset();
  const late = pager.loadMore();
  pager.reset();
  await late;
  assert.strictEqual(pager.items().length, 0);
  console.log("6. stale response ignored, items:", pager.items().length);

  // a new item inserted at the top while paging: no duplicates, no skips
  pager.reset();
  await pager.loadMore(); // ids 25..16
  db.unshift({ id: 26 }); // a brand new post arrives
  await pager.loadMore(); // cursor says "after id 16", so the new post does not shift anything
  const ids = pager.items().map((i) => i.id);
  assert.strictEqual(new Set(ids).size, ids.length);
  assert.deepStrictEqual(ids, [25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6]);
  console.log("7. insert at top, no duplicates:", ids.length, "unique ids");
  // With OFFSET pagination page 2 would start at index 10 of the new list, which is id 16 again.
}
main();
