# App Router folder structure question

**In the App Router the folder tree under `app/` is the route tree: folders are URL segments, and special files inside them define the UI.** A segment is only publicly reachable when it contains a `page` (or `route`) file.

## Analogy
A **building directory**. Each floor (folder) is a part of the address, and a floor only has visitors if there is an office (`page.tsx`) on it. Parentheses are a sign inside the building that groups offices without changing the street address.

## Special files

| File | Purpose |
|---|---|
| `layout.tsx` | shared UI that wraps children, persists across navigation, is not re-rendered |
| `page.tsx` | the unique UI of a route, makes it public |
| `template.tsx` | like a layout but remounted on each navigation |
| `loading.tsx` | instant loading UI (a Suspense boundary) |
| `error.tsx` | error boundary (must be a Client Component) |
| `not-found.tsx` | UI for `notFound()` and unmatched URLs |
| `route.ts` | an API endpoint (Route Handler), cannot share a folder with `page.tsx` |
| `default.tsx` | fallback for parallel route slots |

## Answers

**1. URLs**

```
/                         app/page.tsx
/about                    (marketing)/about
/pricing                  (marketing)/pricing
/products                 (shop)/products
/products/42              (shop)/products/[id]
/cart                     (shop)/cart
/blog/a  /blog/a/b ...    blog/[...slug]  (needs at least one segment)
/dashboard                dashboard/page.tsx (+ @stats and @activity slots)
/api/orders               api/orders/route.ts
/api/orders/7             api/orders/[id]/route.ts
```

**2. Route groups.** `(name)` folders are for organization only: they do not appear in the URL. They also let you give a subset of routes its own layout (`(shop)/layout.tsx`).

**3. Layouts for `/products/42`.** `app/layout.tsx` (root) wraps `(shop)/layout.tsx`, which wraps the page. Nested layouts compose from the root down.

**4. Catch-all.** `[...slug]` matches one or more segments (`/blog/2025/hello`, `params.slug = ["2025", "hello"]`) but not `/blog`. `[[...slug]]` is optional catch-all and also matches `/blog`.

**5. Parallel routes.** `@stats` and `@activity` are slots. They do not change the URL. The `dashboard/layout.tsx` receives them as props `{ children, stats, activity }` and renders them side by side. Each slot can load and fail independently.

**6. Private folders.** `_components` is opted out of routing, and so is any folder without `page` or `route` files. Files are never public by themselves: **colocation is safe**. You can keep components next to the routes that use them.

**7. Errors and not found.** `error.tsx` is an error boundary around that segment's page (not around its own layout), and shows a fallback with a `reset` function. `notFound()` renders the nearest `not-found.tsx`; here that is the root one.

## Rendering hierarchy

```mermaid
flowchart TD
  L["app/layout.tsx"] --> S["(shop)/layout.tsx"]
  S --> E["error.tsx boundary"]
  E --> LD["loading.tsx Suspense"]
  LD --> P["products/id/page.tsx"]
```

## Other conventions worth knowing
- Intercepting routes `(.)photo`, `(..)photo`, `(...)photo` show a route in a modal while keeping the URL.
- Metadata files: `favicon.ico`, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`.
- `middleware.ts` (named `proxy.ts` in Next.js 16) lives at the project root next to `app/`, not inside it.
- A common layout is `src/app` for routes and `src/components`, `src/lib` outside the router.

## What to say in the interview
"Folders are URL segments and a route is public only if it has a `page.tsx` or `route.ts`. Route groups in parentheses organize files and layouts without changing the URL, `[id]` and `[...slug]` are dynamic and catch-all segments, `@slot` folders are parallel routes, and `_folder` is private. Layouts nest from the root and persist across navigation, while `loading`, `error` and `not-found` give each segment its own states."

## Common mistakes
- Expecting `(group)` to appear in the URL.
- Putting `page.tsx` and `route.ts` in the same folder.
- Making `error.tsx` a Server Component (it must be `"use client"`).
- Expecting `layout.tsx` state to reset on navigation (use `template.tsx` for that).
- Two groups that resolve to the same URL (for example `(a)/about` and `(b)/about`), which is a build error.
- Forgetting that `[...slug]` does not match the parent path.

## Common follow-up questions
- How do you share a layout between only some routes? (route groups)
- How do you build a modal route that is also a real page? (intercepting plus parallel routes)
- How do you type `params`? (a Promise in Next.js 15+)
- Where do you place tests and shared code?
