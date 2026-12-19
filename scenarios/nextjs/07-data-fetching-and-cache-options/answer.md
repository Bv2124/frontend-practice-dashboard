# Data fetching and cache options

**Next.js lets you decide, per request or per route, whether fetched data is stored (cached), stored for a limited time (revalidated) or fetched fresh every time.** Fresh data costs latency and load, cached data is fast but can be stale.

## Analogy
A **newspaper stand**. `force-cache` is last year's almanac: print once, keep on the shelf. `no-store` is the live scoreboard: ask every time. `revalidate: 60` is the morning paper: keep it on the shelf, but if it is older than a minute, quietly fetch a new copy for the next customer. A **tag** is a "recall this edition" sticker.

## Key points
| Option | Behaviour | Use for |
|---|---|---|
| `cache: "force-cache"` | store in the Data Cache, reuse until invalidated | rarely changing data (countries, docs) |
| `cache: "no-store"` | never store, fetch on every request, makes the route dynamic | user specific or real time data (cart, balance) |
| `next: { revalidate: 60 }` | cache, treat as stale after 60 s, refresh in the background (ISR style) | semi fresh data (news, listings) |
| `next: { tags: ["posts"] }` | label the entry so it can be invalidated on demand | data changed by a mutation |

- **Default changed**: in Next.js 14 `fetch` defaulted to `force-cache`. From **Next.js 15** the default is **not cached**, so you opt in explicitly. GET Route Handlers also stopped being cached by default.
- **Request memoization**: identical `fetch` GET calls inside **one render pass** are deduplicated automatically, so layouts and pages can fetch the same URL without a second network call. This is separate from the Data Cache.
- **Layers**: request memoization (per render), Data Cache (across requests and deployments), Full Route Cache (rendered HTML and RSC payload of static routes), Router Cache (in the browser).
- **Segment level config** in a `layout`, `page` or route file:
  - `export const revalidate = 3600;` default revalidate time for the segment.
  - `export const dynamic = "force-dynamic" | "force-static";`
- **Using dynamic APIs** (`cookies()`, `headers()`, `searchParams`) makes the route dynamic, so it renders per request.
- **On demand invalidation** after a mutation, for example inside a Server Action or route handler:
  `revalidateTag("posts")` or `revalidatePath("/blog")`. In Next.js 16 `revalidateTag` takes a cache life profile as a second argument (`revalidateTag("posts", "max")`) for stale-while-revalidate behaviour, and `updateTag` gives read-your-own-writes inside Server Actions.
- Newer versions add **Cache Components** (`"use cache"`, `cacheLife`, `cacheTag`) as an explicit opt-in model, so caching is declared on functions and components rather than inferred.
- ORM or database calls do not go through `fetch`, so wrap them with `unstable_cache` / `"use cache"` or set route level config.

```tsx
// app/countries/page.tsx  : almost static
const countries = await fetch("https://api.example.com/countries", { cache: "force-cache" }).then((r) => r.json());

// app/cart/page.tsx       : per user, always fresh
const cart = await fetch(`${API}/cart`, { cache: "no-store", headers: { cookie } }).then((r) => r.json());

// app/news/page.tsx       : at most 60 seconds stale
const news = await fetch(`${API}/news`, { next: { revalidate: 60 } }).then((r) => r.json());

// app/blog/[slug]/page.tsx : cache until an editor publishes
const post = await fetch(`${API}/posts/${slug}`, { next: { tags: [`post-${slug}`] } }).then((r) => r.json());
```
```ts
// app/actions.ts: the editor publishes, we invalidate that one tag
"use server";
import { revalidateTag } from "next/cache";
export async function publish(slug: string) {
  await savePost(slug);
  revalidateTag(`post-${slug}`, "max"); // Next.js 15: revalidateTag(`post-${slug}`)
}
```

## The five cases
| Case | Option |
|---|---|
| Countries list | `force-cache` (or a long `revalidate`) |
| Shopping cart | `no-store` (it also depends on cookies) |
| News up to a minute old | `next: { revalidate: 60 }` |
| Blog post refreshed on publish | tag the fetch, call `revalidateTag` / `revalidatePath` from the publish action |
| Reads cookies or headers | dynamic by definition, never statically cached |

## What to say in the interview
"There are three modes: cache forever with `force-cache`, never cache with `no-store`, or time based with `next.revalidate`. Since Next 15 nothing is cached unless I opt in, so I choose per fetch or per segment. For data that changes on an event, I tag it and call `revalidateTag` or `revalidatePath` from the mutation, which is better than a short timer. User specific data stays dynamic. I also remember request memoization, which dedupes identical fetches within one render."

## Common mistakes
- Assuming the Next.js 14 default (`force-cache`) still applies.
- Caching personalised data and serving it to other users.
- Using `revalidate` for something that must be fresh immediately after a write (use tags or paths).
- Expecting `fetch` options to affect database or ORM calls.
- Confusing the browser Router Cache with the server Data Cache.
- Mixing conflicting settings (`no-store` and `revalidate`) in one route and not knowing which wins: the least cached choice makes the route dynamic.

## Common follow-up questions
- What is the difference between request memoization and the Data Cache?
- `revalidatePath` vs `revalidateTag`: which one and when?
- How does `cookies()` change the rendering mode of a route?
- What does `export const dynamic = "force-dynamic"` do?
