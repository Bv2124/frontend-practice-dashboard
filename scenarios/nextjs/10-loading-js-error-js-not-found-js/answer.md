# loading.js, error.js, not-found.js

**These special files let each route segment declare its own loading, error and "missing" UI, and Next.js wires them in as Suspense and error boundaries for you.** You write the UI, the framework writes the boundaries.

## Analogy
A **shop counter** with three signs. "Back in 5 minutes, please wait" is `loading`. "Sorry, something went wrong, ask us to try again" is `error`. "We do not stock that item" is `not-found`. The shop front (layout) stays open and visible the whole time.

## Key points
| File | Role | Component type | Triggered by |
|---|---|---|---|
| `loading.tsx` | instant fallback while the segment streams in | server or client | the page (or children) is still suspending |
| `error.tsx` | fallback when rendering or data loading throws | **must be a Client Component** | an uncaught error in the page or its children |
| `not-found.tsx` | UI for a missing resource | server or client | calling `notFound()`, or an unmatched URL (root file) |
| `global-error.tsx` | last resort for errors in the **root layout** | client, must render its own `<html>` and `<body>` | an error the root `error.tsx` cannot catch |

- Tree for one segment:
  ```text
  layout.tsx
    template.tsx
      error.tsx          (error boundary)
        loading.tsx      (Suspense boundary)
          not-found.tsx  (not-found boundary)
            page.tsx
  ```
- `error.tsx` wraps the page and its children, but **not the layout or template of the same segment**. To catch errors from a layout, put an `error.tsx` in the parent segment, and for the root layout use `global-error.tsx`.
- `error.tsx` gets `{ error, reset }`. `reset()` re-renders the segment so the user can retry. In production the message of server errors is hidden and only a `digest` id is sent to the client, so log the details on the server.
- `loading.tsx` makes the navigation **instant**: the shared layout stays interactive and the fallback shows while the page streams.
- `notFound()` (from `next/navigation`) stops rendering and shows the nearest `not-found.tsx`. A root `app/not-found.tsx` also handles unmatched URLs. The response status is 404 for non streamed responses. When the page has already started streaming, the status was sent as 200 and Next.js adds a `noindex` meta tag instead.
- Error boundaries do **not** catch errors in event handlers or in async code outside rendering. Handle those with `try/catch`.
- Expected failures (validation, "not found") should be handled as values or with `notFound()`, not thrown to `error.tsx`.

```tsx
// app/products/[id]/loading.tsx
export default function Loading() {
  return <p role="status">Loading product...</p>; // or a skeleton
}
```
```tsx
// app/products/[id]/error.tsx
"use client"; // required: error boundaries are Client Components

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error); // send to your logging service
  }, [error]);

  return (
    <div role="alert">
      <h2>Something went wrong</h2>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
```
```tsx
// app/products/[id]/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h2>Product not found</h2>
      <Link href="/products">Back to all products</Link>
    </div>
  );
}
```
```tsx
// app/products/[id]/page.tsx
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(`https://api.example.com/products/${id}`);
  if (res.status === 404) notFound();            // expected case: show not-found.tsx
  if (!res.ok) throw new Error("Failed to load"); // unexpected case: shows error.tsx
  const product = await res.json();
  return <h1>{product.name}</h1>;
}
```

## What to say in the interview
"Each segment can have `loading.tsx`, `error.tsx` and `not-found.tsx`. Loading becomes a Suspense fallback so navigation is instant. Error becomes an error boundary, it has to be a Client Component and gets `error` and `reset` for a retry button. `notFound()` renders the nearest `not-found.tsx` for expected missing data. The error boundary sits below the layout of its own segment, so layout errors bubble to the parent, and the root layout needs `global-error.tsx`."

## Common mistakes
- Forgetting `"use client"` in `error.tsx`.
- Expecting `error.tsx` to catch errors from the layout in the same folder.
- Throwing for expected cases such as "not found" instead of calling `notFound()`.
- Showing `error.message` to users, which in production is replaced by a generic message anyway.
- Expecting error boundaries to catch errors in event handlers or `setTimeout`.
- A `global-error.tsx` without `<html>` and `<body>`.

## Common follow-up questions
- How do these files relate to React `Suspense` and `ErrorBoundary`?
- How do you show different loading UI for a sidebar and the main content?
- What is `unauthorized()` / `forbidden()` and `unauthorized.tsx` in newer versions?
- How do you log errors from Server Components?
