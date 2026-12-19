# Protected route pattern

In Next.js you protect pages in **middleware** (called `proxy` in Next.js 16). The decision logic is easier to test when it is a **pure function**, so write that function. No framework needed: this is plain Node.

## Implement in `index.js`
`guard({ pathname, search }, session, now)` returns one of:

| Result | Meaning |
|---|---|
| `{ action: "next" }` | let the request through |
| `{ action: "redirect", location, status: 307 }` | send the user elsewhere |

`session` is `null` or `{ userId, role, expiresAt }` (`expiresAt` and `now` are millisecond timestamps). A session is **valid** only if it exists and `expiresAt > now`.

## Rules
| Path | Who may enter |
|---|---|
| `/`, `/about`, anything not listed below | everybody |
| `/login` | everybody, but a **valid** session is redirected to the `next` target or `/dashboard` |
| `/dashboard/*`, `/settings/*` | roles `user` and `admin` |
| `/admin/*` | role `admin` only |

- No valid session on a protected path → redirect to `/login?next=<encoded path and search>`.
- Valid session, wrong role → redirect to `/unauthorized`.
- Prefix matching uses whole segments: `/administrator` is **not** `/admin`.
- `next` is only accepted when it is a local path (starts with one `/`, not `//` and not `/\`). Otherwise fall back to `/dashboard`.

## Checks
The bottom of the file has labelled checks using `node:assert`. Make them all pass and exit with code 0.
