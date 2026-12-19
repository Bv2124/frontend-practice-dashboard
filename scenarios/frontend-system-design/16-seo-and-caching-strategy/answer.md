# SEO and caching strategy

**Serve fully rendered, fast, uniquely addressable HTML for pages that need to rank, and cache everything you safely can at the browser, the CDN and the server, with a clear way to invalidate it.** Rendering strategy and caching are one decision: the more a page can be shared between users, the more you can cache and the cheaper and faster it becomes.

## Analogy
A **newsstand**. Yesterday's magazines are stacked at the front (static pages, cached for everyone). The daily paper is replaced each morning (ISR, short TTL). A custom tailor-made suit is built for one customer when they walk in (SSR or personal data, never shared). The warehouse (origin server) is only called when the newsstand runs out, and a courier (revalidation) quietly refreshes the stack while customers keep being served.

## 1. Rendering strategy per page type

| Page | Strategy | Why | Cache |
|---|---|---|---|
| Home, category landing | **ISR** (static + revalidate 60 to 300 s) | High traffic, changes slowly, must rank | CDN with `s-maxage` + `stale-while-revalidate` |
| Product page (200,000) | **ISR with on-demand revalidation**, pre-render top N at build, others generated on first request (`dynamicParams`/`fallback: blocking`) | Too many for a full build, mostly static content with fast changing price and stock | Static shell on CDN. Price and stock fetched client side (small API call) or revalidated by tag when they change |
| Blog and editorial | **SSG/ISR**, revalidate on publish | Rarely changes, best SEO and speed | Long CDN TTL, purge on publish |
| Search results | **SSR** with short cache, or CSR for refinement after an SSR first page | Infinite URL space, personal queries. Index only curated facet pages | `s-maxage=60` for popular queries, otherwise `no-store` |
| Account, cart, checkout | **CSR** or SSR with `private`, `noindex` | Personal data, no SEO value | `Cache-Control: private, no-store` |
| Static assets | Hashed filenames | Content never changes for a URL | `public, max-age=31536000, immutable` |

Streaming SSR (`Suspense`) lets the shell and above-the-fold content flush early (good TTFB and LCP) while slow parts stream in. Do not hide primary content behind client-only fetching on pages that must rank.

## 2. Technical SEO essentials

**Crawling and indexing**
- Search engines render JavaScript, but later and with a queue. Content, title, canonical and links should be in the **initial HTML**. Links must be real `<a href>` elements (not `onClick` navigation) so crawlers can follow them.
- `robots.txt` for crawl control (block internal search results, cart and filter explosions), and `<meta name="robots" content="noindex">` for pages that may be crawled but not indexed. A URL blocked in robots.txt cannot show its noindex, so do not combine them.
- XML **sitemaps** (split at 50,000 URLs or 50 MB), with accurate `lastmod`, referenced from robots.txt and submitted in Search Console.
- Correct **status codes**: real `404` and `410` for missing pages (never a 200 "not found" page, a "soft 404"), `301` for permanent moves, `503` with `Retry-After` for maintenance. Avoid redirect chains.
- **Canonical URLs** (`<link rel="canonical">`) to consolidate duplicates (tracking parameters, sort orders, trailing slash, `http` vs `https`, `www`).
- **Pagination:** plain links to `?page=2` with self canonical and unique titles (Google no longer uses `rel=prev/next`). Avoid infinite scroll without crawlable paginated URLs behind it.
- **Internationalisation:** `hreflang` annotations with self reference and `x-default`.

**On-page**
- Unique `<title>` and meta description per page, one `h1`, logical headings, descriptive link text, `alt` on images.
- **Open Graph and Twitter** tags for sharing.
- **Structured data** (JSON-LD) for `Product` (price, availability, rating), `Article`, `BreadcrumbList`, `Organization`. Keep it in sync with the visible content.
- Clean, stable, readable URLs (`/shoes/trail-runner-x`), lowercase, hyphens, no session ids.
- Internal linking, breadcrumbs and a shallow link depth so important pages are reachable within a few clicks.

**Performance as a ranking input**
- **Core Web Vitals**: LCP under 2.5 s, INP under 200 ms, CLS under 0.1 at the 75th percentile of real users. They are a ranking signal (modest weight) and a strong conversion factor.
- Image strategy: responsive `srcset`, AVIF or WebP, `width` and `height` set, `fetchpriority="high"` and no lazy loading on the LCP image, lazy loading below the fold.
- Fonts: `font-display: swap`, preload the main font, subset.
- JavaScript: code splitting, Server Components or islands to ship less JS, defer third-party tags.

```tsx
// Next.js App Router: metadata, canonical and JSON-LD in one place
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.name} | Example Shop`,
    description: p.summary,
    alternates: { canonical: `https://example.com/p/${slug}` },
    openGraph: { title: p.name, images: [p.image] },
  };
}

export const revalidate = 300; // ISR: regenerate at most every 5 minutes

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound(); // sends a real 404
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    offers: { "@type": "Offer", price: p.price, priceCurrency: "EUR", availability: "https://schema.org/InStock" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ProductView product={p} />
    </>
  );
}
```

## 3. Caching layers

```mermaid
flowchart LR
  U["Browser cache"] --> C["CDN or edge cache"]
  C --> S["Server render cache and data cache"]
  S --> A["API or database"]
  U -. "private data: no store" .-> S
```

| Layer | What it caches | Controlled by |
|---|---|---|
| Browser (HTTP cache, memory cache, Service Worker) | Assets, HTML, API responses per user | `Cache-Control`, `ETag`/`Last-Modified` |
| CDN / edge | Assets and public HTML and API responses, shared by all users | `s-maxage`, `Surrogate-Control`, `Cache-Tag`, purge API |
| Server | Rendered pages (ISR), fetched data, memoised calls | framework data cache (`revalidate`, tags), Redis |
| Client data cache | API responses in memory (React Query, SWR) | `staleTime`, `gcTime`, invalidation |

**Header recipes**

| Resource | `Cache-Control` | Notes |
|---|---|---|
| Hashed JS, CSS, fonts, images (`/_next/static/...`) | `public, max-age=31536000, immutable` | New content means a new filename |
| HTML shell of a static page | `public, max-age=0, s-maxage=300, stale-while-revalidate=600` | Browser always revalidates, CDN serves for 5 minutes and refreshes in the background |
| HTML that must be fresh but cacheable | `no-cache` + `ETag` | Stored, but revalidated each time (304 when unchanged). `no-cache` does not mean "do not store" |
| Public API (product list) | `public, s-maxage=60, stale-while-revalidate=300` | Tune per endpoint |
| Personalised or private (account, cart, tokens) | `private, no-store` | Never shared, never stored |
| Unversioned images (`/logo.png`) | `public, max-age=86400, stale-while-revalidate=604800` | Or version the filename and use immutable |
| `service-worker.js`, `manifest.json` | `no-cache` | A stale service worker is hard to dislodge |

Add `Vary: Accept-Encoding` (and `Accept` or a locale header only if the response really varies, because each `Vary` value fragments the cache). Use `ETag` for cheap revalidation of unversioned resources.

## 4. Invalidation

> "There are two hard things in computer science: cache invalidation and naming things."

Strategies, from simplest to most precise:
1. **Content hashing** for assets: new URL means no invalidation needed. Keep the previous version's files for a while for open tabs.
2. **TTL**: accept bounded staleness (a price may be up to 5 minutes old).
3. **`stale-while-revalidate`**: serve the cached copy instantly, refresh in the background. Users see fast pages, and staleness is bounded. Risk: a user may see an old price once, so critical values (checkout total) must be re-validated on the server.
4. **On-demand revalidation / purge by tag**: when an editor publishes or a price changes, a webhook calls `revalidateTag("product:123")` or purges the CDN by `Cache-Tag`/surrogate key. Tag by entity (`product:123`, `category:shoes`), so a change touches only the affected pages.
5. **Soft purge** (mark stale and revalidate) rather than hard purge, to avoid a thundering herd of requests hitting the origin together. Use request coalescing at the CDN.
6. **Version in the cache key** for API responses (`/api/products?v=<schemaVersion>`), to roll out breaking changes.

```ts
// Webhook from the CMS or the pricing service
import { revalidateTag } from "next/cache";
export async function POST(req: Request) {
  const { secret, tag } = await req.json();
  if (secret !== process.env.REVALIDATE_SECRET) return new Response("Unauthorized", { status: 401 });
  revalidateTag(tag); // e.g. "product:123"
  return Response.json({ revalidated: true });
}
```

## 5. Personalisation without losing the cache
- Keep the page **static and cacheable**, and fetch personal parts (user name, cart count, recommendations) client side after load, or with a streamed Suspense boundary. Reserve space (skeleton) to avoid layout shift.
- Edge middleware or the CDN can pick a **variant** from a small set (country, A/B bucket) and include it in the cache key, which keeps the number of variants low.
- Never cache responses that include `Set-Cookie` or user data on a shared cache. Mark them `private, no-store`, and use `Vary: Cookie` only as a last resort, because it nearly disables the CDN.
- Prices that depend on the country should be a variant per country or be fetched client side, not computed per user.

## 6. Measure
- **Search Console:** coverage and indexing status, crawl stats, Core Web Vitals report, structured data errors, sitemaps.
- **Real user monitoring** (web-vitals library, RUM) for LCP, INP, CLS segmented by page type and device, plus **Lighthouse CI** budgets as a regression check.
- **CDN metrics:** cache hit ratio (target above 90 percent for assets and 70 to 95 percent for HTML), origin offload, TTFB by region.
- **Server:** origin request rate, regeneration time, error rates, cost.
- Log analysis for crawler behaviour (Googlebot hits, 404s, crawl budget wasted on parameter URLs). Rich result testing for structured data.

## Key points
- Rendering mode is chosen per page by freshness needs and SEO value: static or ISR for rankable, shared content, SSR for dynamic and shared, CSR or private for personal pages.
- Initial HTML must contain content, title, canonical, links and structured data.
- Hashed assets get `immutable` for a year. HTML gets short or revalidated caching. Personal data gets `private, no-store`.
- Invalidate by tag or purge on change, and use `stale-while-revalidate` to keep pages fast with bounded staleness.
- Separate static shell from dynamic data to keep high cache hit rates.
- Measure with real user data and CDN hit ratios, and monitor crawl health.

## What to say in the interview
"I choose rendering per page. Product, category and blog pages are statically generated or ISR so crawlers get complete HTML and the CDN serves them, with the top products pre-rendered and the long tail generated on first request. Price and stock change often, so I either revalidate by tag when they change or fetch them client side, and I always re-check them on the server at checkout. Account and cart pages are private, noindex and `no-store`. For caching I use layers: hashed assets with `max-age=31536000, immutable`, HTML with `s-maxage` plus `stale-while-revalidate` at the CDN, and a data cache in the app. Invalidation is by cache tag when editors publish or prices change, with a soft purge to avoid a stampede. For SEO I ensure real links, unique titles and canonicals, JSON-LD for products, a sitemap, correct status codes, and good Core Web Vitals, and I measure with Search Console, RUM and the CDN hit ratio."

## Common mistakes
- A client-rendered SPA for pages that must rank, with content that appears only after JavaScript and API calls.
- Navigation with `onClick` and `router.push` instead of real links.
- Returning 200 for "not found", or 302 where 301 is meant.
- Missing or wrong canonical tags, so filter and tracking URLs compete with the main page.
- Caching HTML with `immutable`, or giving `index.html` a long TTL, so a release never reaches users.
- Caching personalised responses on the CDN, leaking one user's data to another.
- Confusing `no-cache` (revalidate) with `no-store` (never store).
- `Vary: Cookie` or `Vary: User-Agent`, which destroys the hit rate.
- Blocking CSS or JS in robots.txt so Google cannot render the page.
- Putting JSON-LD that does not match the visible price or availability.
- Purging everything on every change instead of by tag.

## Common follow-up questions
- How do you cache a page that is mostly static but has a personalised header? (cache the shell, load personal parts client side or in a streamed boundary, reserve space)
- What does stale-while-revalidate do and when is it risky? (serves stale instantly while refreshing in the background; risky for values that must be exact, like checkout prices or stock)
- How do you invalidate the CDN cache when an editor publishes a change? (webhook to revalidate by tag or purge by surrogate key, soft purge, then the next request refills)
- How do Core Web Vitals relate to SEO? (they are a page experience ranking signal with modest weight, measured by real users, and mostly drive engagement and conversion)
