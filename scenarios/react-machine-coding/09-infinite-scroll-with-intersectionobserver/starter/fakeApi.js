/**
 * A tiny fake paginated feed (in memory, 600 ms delay, works offline).
 * You do NOT need to edit this file.
 *
 *   apiConfig.mode = "ok"     -> normal pages
 *   apiConfig.mode = "error"  -> every call rejects
 *
 * 45 posts in total, 10 per page, so there are 5 pages and the last one has 5 posts.
 */
export const apiConfig = { mode: "ok" };

const DELAY_MS = 600;
const PAGE_SIZE = 10;
const POSTS = Array.from({ length: 45 }, (_, index) => ({
  id: index + 1,
  title: `Post ${index + 1}`,
  body: `This is the body of post number ${index + 1}. Keep scrolling for more.`,
}));

// GET /posts?page=1  ->  { items: Post[], hasMore: boolean, total: number }
export function fetchPosts(page) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (apiConfig.mode === "error") {
        reject(new Error("Could not load more posts"));
        return;
      }
      const start = (page - 1) * PAGE_SIZE;
      const items = POSTS.slice(start, start + PAGE_SIZE);
      resolve({ items, hasMore: start + PAGE_SIZE < POSTS.length, total: POSTS.length });
    }, DELAY_MS);
  });
}
