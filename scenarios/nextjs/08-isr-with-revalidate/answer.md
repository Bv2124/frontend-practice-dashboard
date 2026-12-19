# ISR with revalidate

**Incremental Static Regeneration serves a pre-built static page and rebuilds it in the background after a time limit, so you get static speed with data that is never older than your chosen window.** The rebuild is triggered by a request, not by a clock.

## Analogy
A **bakery shelf**. Loaves baked in the morning are sold instantly (static). Once a loaf is older than the rule, say 60 minutes, the next customer still gets that loaf, but the baker notices and puts a new one in the oven. From then on customers get the fresh loaf. No customer ever waits for the oven.

## Key points
- Enable it with a segment option or a fetch option:
  ```tsx
  // app/blog/[slug]/page.tsx
  export const revalidate = 60; // seconds, must be a literal number

  export async function generateStaticParams() {
    const posts = await getTopPosts(); // pre-build only the popular pages
    return posts.map((p) => ({ slug: p.slug }));
  }

  export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await getPost(slug); // or fetch(url, { next: { revalidate: 60 } })
    return <article><h1>{post.title}</h1></article>;
  }
  ```
- This is **stale-while-revalidate**: the cached page is always returned immediately, the refresh happens in the background.
- Paths **not** returned by `generateStaticParams` are generated **on first request** and then cached (default `dynamicParams = true`). Set `export const dynamicParams = false` to return 404 for unknown paths.
- **On demand revalidation** refreshes right after an event (an editor clicks publish): `revalidatePath("/blog/my-post")` or `revalidateTag("post-my-post")`, called from a Server Action or Route Handler (for example a CMS webhook).
- If the background regeneration throws, Next.js keeps serving the last good page and retries on a later request.
- ISR needs a Node.js server or a platform that supports it. It does not work with a fully static `output: "export"`.
- Using `cookies()`, `headers()` or `no-store` fetches makes a page dynamic, so ISR no longer applies.
- In the newest releases the same idea can be expressed with Cache Components (`"use cache"` with `cacheLife`), but time based revalidation of static pages stays the core concept.

## Sequence diagram
```mermaid
sequenceDiagram
    participant V1 as Visitor 1
    participant V2 as Visitor 2
    participant V3 as Visitor 3
    participant C as Cache
    participant S as Server
    Note over C: revalidate = 60 seconds
    V1->>C: GET /blog/a (first request, nothing cached)
    C->>S: build the page
    S-->>C: HTML, stored at t=0
    C-->>V1: fresh page
    V2->>C: GET /blog/a at t=30s
    C-->>V2: cached page, still fresh
    V3->>C: GET /blog/a at t=90s
    C-->>V3: stale page, served immediately
    C->>S: regenerate in the background
    S-->>C: new HTML, replaces the cache
    Note over V3,C: the next visitor gets the new page
```

## Time based vs on demand
| | Time based (`revalidate = 60`) | On demand (`revalidatePath` / `revalidateTag`) |
|---|---|---|
| Trigger | a request after the window expired | your code (webhook, Server Action) |
| Freshness | up to N seconds old | updated right after the event |
| Setup | one line | needs an endpoint or action |
| Best for | feeds, listings, prices | CMS content, post edits |

## When ISR is the wrong choice
- Per user or personalised pages (use dynamic rendering).
- Data that must be exact on every request (stock levels at checkout, balances).
- Hosts that cannot run a Node server or an equivalent regeneration layer.

## What to say in the interview
"ISR gives me static performance with bounded staleness. I set `revalidate` on the page or the fetch. The first visitor after the window still receives the stale page, and that request triggers a background rebuild, so the next visitor gets the new version. I pre-render the popular paths with `generateStaticParams` and let the rest be generated on first request. When editors need changes to appear immediately, I combine it with on demand `revalidatePath` or `revalidateTag` from a webhook."

## Common mistakes
- Thinking the page refreshes exactly every N seconds with no traffic: it only regenerates when a request arrives.
- Expecting the visitor who triggers regeneration to see fresh content.
- Setting `revalidate` to a computed value (it must be a static literal).
- Using `cookies()` or `no-store` in an ISR page and wondering why it is dynamic.
- Using ISR on user specific data and leaking one user's page to another.

## Common follow-up questions
- What does `dynamicParams` control?
- How do you test ISR locally? (it only behaves like production in `next build` + `next start`)
- ISR vs SSR vs SSG: how do you choose?
- How do you protect an on demand revalidation endpoint? (secret token or signed webhook)
