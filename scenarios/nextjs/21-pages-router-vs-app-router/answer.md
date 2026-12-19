# Pages Router vs App Router

**The Pages Router (`pages/`) is the original Next.js router built on `getStaticProps`/`getServerSideProps`; the App Router (`app/`) is the newer router built on React Server Components, nested layouts and streaming.** Both are supported and can coexist in one project.

## Analogy
The Pages Router is a **set of separate rooms**: each room is rebuilt completely when you enter. The App Router is a **house with a shared hallway** (layouts) where only the room you visit changes, and some furniture (server components) is delivered ready made, without shipping the toolbox to the visitor.

## Comparison

| Topic | Pages Router | App Router |
|---|---|---|
| Folder | `pages/` | `app/` |
| Route file | `pages/blog/[id].tsx` | `app/blog/[id]/page.tsx` |
| Component default | client (hydrated on the browser) | **Server Component**; add `"use client"` for interactivity |
| Layouts | `_app.tsx`, `_document.tsx`, manual per page layouts | nested `layout.tsx`, preserved on navigation |
| Data fetching | `getStaticProps`, `getServerSideProps`, `getStaticPaths` | `async` components with `fetch` or direct DB calls; `generateStaticParams` |
| Caching and revalidation | `revalidate` in `getStaticProps` | `fetch` options, `revalidate`, `revalidatePath` / `revalidateTag` (defaults differ by version) |
| API endpoints | `pages/api/*.ts` with `(req, res)` | `route.ts` with Web `Request` / `Response` |
| Mutations | API routes plus `fetch` | Server Actions |
| Loading and errors | manual or in `_app` | `loading.tsx`, `error.tsx`, `not-found.tsx`, Suspense streaming |
| Metadata | `next/head` | `metadata` export, `generateMetadata` |
| Middleware | `middleware.ts` | same file, works for both |
| JS sent to the browser | all page components | only Client Components |
| Advanced routing | not available | parallel and intercepting routes, route groups |
| React features | React 18 style | React 19 features (`use`, Actions, `useOptimistic`) |

## Same page in both

```tsx
// Pages Router: pages/posts.tsx
import type { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async () => {
  const posts = await fetch("https://example.com/api/posts").then((r) => r.json());
  return { props: { posts }, revalidate: 60 };
};

export default function Posts({ posts }: { posts: { id: number; title: string }[] }) {
  return <ul>{posts.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}
```

```tsx
// App Router: app/posts/page.tsx (a Server Component)
export const revalidate = 60;

export default async function Posts() {
  const posts: { id: number; title: string }[] = await fetch("https://example.com/api/posts").then((r) => r.json());
  return <ul>{posts.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}
```

## Gains and costs
- **Gains**: less client JavaScript, data fetched next to where it is used, streaming and Suspense, nested layouts without remounting, Server Actions, finer caching.
- **Costs**: a new mental model (server versus client boundary), libraries that rely on context or browser APIs need `"use client"`, caching rules are subtle and changed between versions, and some ecosystem tools are still catching up.

## Migration strategy
1. Upgrade Next.js and React first, keep everything working.
2. Add `app/` next to `pages/`. A route must exist in only one router.
3. Move a low risk route, build the root layout (replaces `_app` and `_document`).
4. Move data fetching into Server Components, add `"use client"` leaf components for interactivity.
5. Replace `next/head` with metadata, API routes with route handlers when convenient (API routes may stay).
6. Repeat route by route, then delete `pages/`.

## What to say in the interview
"The Pages Router is page based with `getStaticProps` and `getServerSideProps`, and every component hydrates in the browser. The App Router uses nested layouts and Server Components by default, so data fetching happens in async components and only interactive parts ship JavaScript. It adds streaming, Server Actions and parallel routes. Both can coexist, so I would migrate route by route, starting with a low risk page, and keep Pages Router for what is not worth moving."

## Common mistakes
- Saying the Pages Router is removed. It is still supported.
- Adding `"use client"` at the top of every file, which removes the benefits.
- Using `useState` or `useEffect` in a Server Component.
- Creating the same route in `pages/` and `app/` (build conflict).
- Passing functions or class instances from a Server to a Client Component (props must be serializable).
- Expecting `getServerSideProps` to work in `app/`.

## Common follow-up questions
- How do Server and Client Components compose? (server can import client, client receives server output as `children`)
- How do you share a layout in `pages/`? (`getLayout` pattern)
- What happens to `_app.tsx` state libraries (Redux, React Query) in the App Router? (providers in a Client Component inside the root layout)
- How do you handle auth in each router?
