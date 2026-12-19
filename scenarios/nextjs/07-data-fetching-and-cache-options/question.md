# Data fetching and cache options

In a Next.js App Router Server Component you call `fetch()` directly. Next.js extends `fetch` with caching options.

Explain these three options, when to use each, and how to invalidate cached data:

```ts
fetch(url, { cache: "force-cache" });
fetch(url, { cache: "no-store" });
fetch(url, { next: { revalidate: 60 } });
```

Then pick the right option for each case:
1. A list of countries that almost never changes.
2. A user's shopping cart.
3. A news feed that may be up to a minute old.
4. A blog post that must refresh right after an editor publishes a change.
5. A request that reads cookies or headers.
