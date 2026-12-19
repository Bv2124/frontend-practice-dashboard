# Dynamic route handler with params

Build two route handlers that read **dynamic URL segments**, the way you would in the Next.js App Router.

## Files
| File | Route | What it does |
|---|---|---|
| `db.ts` | (shared data) | users and posts, already filled in |
| `users/[userId]/posts/[postId]/route.ts` | `/api/users/:userId/posts/:postId` | `GET` one post of one user |
| `files/[...path]/route.ts` | `/api/files/*` | `GET` echoes the parsed file path (catch-all segment) |

## Rules for the post route
| Request | Response |
|---|---|
| `/api/users/1/posts/2` (post 2 belongs to user 1) | **200** the post `{ id, userId, title }` |
| `/api/users/2/posts/1` (post 1 belongs to user 1, not 2) | **404** `{ "error": "Post not found" }` |
| `/api/users/99/posts/1` (no such user) | **404** `{ "error": "User not found" }` |
| `/api/users/abc/posts/1` (id is not a number) | **400** `{ "error": "Ids must be numbers" }` |

## Rules for the catch-all route
- `/api/files/docs/guide/intro.md` → **200** `{ "path": "docs/guide/intro.md", "segments": 3, "extension": "md" }`
- `/api/files/readme.md` → **200** with `segments: 1`.
- Any segment equal to `..` → **400** `{ "error": "Invalid path" }` (path traversal guard).
- `extension` is the text after the last dot of the last segment, or `null` when there is none.

Press **Run**: the runner fires the requests listed in the meta file and prints each status and body.
