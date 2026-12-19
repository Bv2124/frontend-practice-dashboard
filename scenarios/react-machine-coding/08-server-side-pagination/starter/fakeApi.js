/**
 * A tiny fake paginated backend (in memory, 500 ms delay, works offline).
 * You do NOT need to edit this file.
 *
 *   apiConfig.mode = "ok"     -> normal pages
 *   apiConfig.mode = "error"  -> every call rejects
 *
 * The app has a "Simulate" dropdown that changes `apiConfig.mode` for you.
 * The "server" owns 53 users. The browser never sees all of them at once.
 */
export const apiConfig = { mode: "ok" };

const DELAY_MS = 500;
const ALL_USERS = Array.from({ length: 53 }, (_, index) => ({
  id: index + 1,
  name: `User ${index + 1}`,
  email: `user${index + 1}@example.com`,
}));

// GET /users?page=2&pageSize=8
// -> { items: User[], total: number, page: number, pageSize: number, totalPages: number }
export function fetchUsers({ page, pageSize }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (apiConfig.mode === "error") {
        reject(new Error("Server error: could not load users"));
        return;
      }
      const totalPages = Math.max(1, Math.ceil(ALL_USERS.length / pageSize));
      const safePage = Math.min(Math.max(1, page), totalPages); // the server clamps bad pages
      const start = (safePage - 1) * pageSize;
      resolve({
        items: ALL_USERS.slice(start, start + pageSize),
        total: ALL_USERS.length,
        page: safePage,
        pageSize,
        totalPages,
      });
    }, DELAY_MS);
  });
}
