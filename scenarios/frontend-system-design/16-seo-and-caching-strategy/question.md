# SEO and caching strategy

You are designing the frontend delivery for a **product catalogue and blog site** with 200,000 product pages, a few hundred editorial pages, a search page, and a logged-in account area. Organic search traffic is the main acquisition channel. Prices and stock change frequently (every few minutes), and editors publish blog posts and expect them to appear quickly. The current site is a client-rendered SPA and ranks poorly, loads slowly on mobile, and has expensive server bills at peak.

## Task
Propose the SEO and caching strategy.

1. Choose a **rendering strategy per page type** (home, category, product, blog, search, account) with reasons: SSG, ISR, SSR, CSR, streaming.
2. List the **technical SEO** essentials: crawlability, metadata, canonical URLs, structured data, sitemaps, robots, internal linking, pagination, status codes, redirects, hreflang, and Core Web Vitals.
3. Design the **caching layers** (browser, CDN or edge, server and data cache, API) with concrete `Cache-Control` headers for each resource type.
4. Explain **invalidation**: how a price change or a blog edit reaches users (TTL, `stale-while-revalidate`, on-demand revalidation, cache tags, content hashing).
5. Handle **personalisation and private data** without destroying cacheability.
6. Say how you would **measure** SEO and performance, and list the **pitfalls**.

## What a strong answer covers
- Matching rendering mode to data freshness and SEO value.
- Correct, specific cache headers and an invalidation story.
- Awareness of crawler behaviour (JavaScript rendering, status codes, canonicalisation).
- Trade-offs between freshness, cost and speed.
