# Parallel calls with Promise.all

A dashboard needs three pieces of data for one user. A small **fake API** (local, offline, simulated delays) is provided in the file.

| Call | Simulated delay |
|---|---|
| `api.getUser(id)` | 40 ms |
| `api.getPosts(id)` | 60 ms |
| `api.getNotifications(id)` | 50 ms |

## Tasks
1. `loadDashboard(api, id)` fetches all three **in parallel** and resolves to `{ user, posts, notifications }`.
   It should take about as long as the **slowest** call (about 60 ms), not the sum (about 150 ms).
2. If any call fails, `loadDashboard` rejects with that error right away (fail fast).
3. `loadDashboardTolerant(api, id)` never rejects. Failed parts become `null` (user) or `[]` (lists) and the error messages are collected in `errors`.

## Expected behaviour
| Situation | Result |
|---|---|
| All calls succeed | `{ user, posts, notifications }` in about 60 ms |
| `getPosts` fails | `loadDashboard` rejects with `posts failed`; `loadDashboardTolerant` still returns user and notifications |

Run the file with **Run**. The solution prints labelled results and throws if a check is wrong.
