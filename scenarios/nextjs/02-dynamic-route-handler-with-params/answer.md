# Dynamic route handler with params

**A dynamic route handler uses folder names in square brackets (`[id]`) to capture URL segments, which Next.js passes to your `GET`/`POST` function as `params`.** In Next.js 15 and later `params` is a Promise, so you `await` it.

## Analogy
Square brackets are a **mail slot with a name tag**: whatever letter arrives (`1`, `42`, `abc`) is dropped in the slot and handed to you as text. You still have to check that the letter is what you expected.

## Key points
- `app/api/users/[userId]/posts/[postId]/route.ts` captures two segments: `{ userId: "1", postId: "2" }`.
- Params are **always strings**. Convert and validate (`Number.isInteger`) before using them.
- `[...path]` is a **catch-all**: `params.path` is a `string[]`. `[[...path]]` is **optional catch-all** and also matches the parent URL (`path` is then `undefined`).
- Ownership check: a resource that exists but belongs to another parent should be a 404 for that URL, not a leak of data.
- Never join user supplied segments into a file system path without rejecting `..` and absolute paths.
- Typing: `{ params }: { params: Promise<{ userId: string; postId: string }> }`.
- Route Handlers do not need `generateStaticParams` to work dynamically, but GET handlers can be statically cached when they use it and no dynamic APIs.

## What to say in the interview
"The folder name in brackets becomes a key on `params`. Since Next 15 it is a Promise, so I await it, then treat every value as untrusted text: parse, validate, then look up. 400 means the id is malformed, 404 means it is well formed but nothing matches, and a post owned by someone else is a 404 under the wrong user. For catch-all segments I get an array and I reject traversal segments."

## Common mistakes
- Forgetting `await params` and reading `params.userId` from a Promise (it is `undefined`).
- Comparing a string id with a number id (`"1" === 1` is false).
- Using `Number("")` which is `0`, or `Number("1abc")` which is `NaN`, without checking.
- Returning 200 with `null` for a missing record.
- Trusting catch-all segments when touching the file system.

## Common follow-up questions
- What is the difference between `[...slug]` and `[[...slug]]`?
- How do you read the query string as well? (`req.nextUrl.searchParams`)
- How do you pre-render known params at build time? (`generateStaticParams`)
- How do you type the context argument?
