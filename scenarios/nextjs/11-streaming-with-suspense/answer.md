# Streaming with Suspense

**Streaming lets the server send a page in pieces: the fast shell first, then each slow section as its data resolves.** In the App Router you mark the slow parts with `<Suspense>`, and the user sees useful content immediately instead of waiting for the slowest query.

## Analogy
A **sushi conveyor belt** compared with a set menu. With a set menu you wait until the kitchen finishes every dish. With the belt, plates arrive as soon as each one is ready, and a placeholder card (the fallback) sits where a plate will land.

## Key points
- A Server Component can be `async`. When it awaits data, React **suspends** it. The nearest `<Suspense>` shows its `fallback` while the rest of the page is sent.
- The initial HTML contains the shell and the fallbacks. When the data resolves, the server streams a small chunk that React uses to **swap the fallback for the real content**, with no extra request from the client.
- **Granularity matters**: one boundary per independent slow section. A single boundary around everything gives you the same long wait.
- `loading.tsx` is the same mechanism applied automatically around the **whole page** of a segment. Use `<Suspense>` for finer control.
- **Avoid waterfalls**: fetches in different Suspense boundaries run in parallel. Inside one component, start independent promises first and then `await Promise.all([...])`.
- Streamed parts can still be interactive early: React hydrates **selectively**, and prioritises what the user interacts with.
- A client component can receive a promise from a server component and read it with React's `use()` inside a `<Suspense>`.
- Pitfalls: the HTTP status and headers are sent with the first chunk, so a `notFound()` or redirect after streaming has begun cannot change a 200 status (Next.js uses a meta tag to keep it out of the index). Avoid layout shift by giving fallbacks the final size (skeletons). Do not wrap trivial content in boundaries, since a flicker of many spinners feels worse than one short wait.
- With **Partial Prerendering** and Cache Components, the static shell is served from the CDN instantly and only the dynamic holes stream in.

```tsx
// app/dashboard/page.tsx  (Server Component)
import { Suspense } from "react";
import { Header } from "./Header";
import { RevenueChart } from "./RevenueChart";
import { RecentOrders } from "./RecentOrders";

export default function Page() {
  return (
    <main>
      <Suspense fallback={<p>Loading user...</p>}>
        <Header /> {/* 50 ms */}
      </Suspense>

      <Suspense fallback={<ChartSkeleton />}>
        <RevenueChart /> {/* 1500 ms, does not block the rest */}
      </Suspense>

      <Suspense fallback={<TableSkeleton />}>
        <RecentOrders /> {/* 800 ms */}
      </Suspense>
    </main>
  );
}
```
```tsx
// app/dashboard/RevenueChart.tsx  (each section fetches its own data)
export async function RevenueChart() {
  const data = await getRevenue(); // suspends only THIS section
  return <Chart data={data} />;
}
```
```tsx
// Two independent fetches inside ONE component: start both, then wait together.
const [orders, stats] = await Promise.all([getOrders(), getStats()]); // not one after the other
```

## What the browser receives
```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Next.js server
    B->>S: GET /dashboard
    S-->>B: chunk 1 at 50 ms: shell, header, two skeletons
    Note over B: user sees the page layout and the header
    S-->>B: chunk 2 at 800 ms: orders table replaces its skeleton
    S-->>B: chunk 3 at 1500 ms: revenue chart replaces its skeleton
    Note over B: page complete without a full reload
```

| Approach | First content | Fully loaded |
|---|---|---|
| Fetch all in sequence, no streaming | about 2.3 s | about 2.3 s |
| `Promise.all`, no streaming | about 1.5 s | about 1.5 s |
| Parallel + Suspense streaming | about 50 ms | about 1.5 s |

## What to say in the interview
"Streaming means I do not block the whole response on the slowest query. I wrap each independent slow section in its own `Suspense` boundary with a skeleton that matches its size. The server sends the shell first and then streams each section when it is ready, and React swaps the fallback in place. I keep the fetches parallel to avoid waterfalls, and `loading.tsx` is just the page level version of the same thing. The trade-off is that the status code is already sent, so I resolve redirects and not-found cases before streaming starts."

## Common mistakes
- One giant `<Suspense>` (or none) around the entire page.
- `await` in the parent component before rendering the boundary, which blocks the shell.
- Sequential awaits that create a waterfall.
- Skeletons with a different size than the content, causing layout shift.
- Putting `<Suspense>` inside the component that suspends, instead of **above** it.
- Expecting a status change (404, redirect) after the first chunk has been sent.

## Common follow-up questions
- Suspense boundary vs `loading.js`: when do you choose each?
- How do you pass a promise to a Client Component and read it with `use()`?
- How does streaming interact with SEO and crawlers?
- What does Partial Prerendering add on top of streaming?
