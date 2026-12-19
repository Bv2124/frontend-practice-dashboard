# A page with params (async server component)

**A page is the default export of `page.tsx`; in the App Router it is a server component, so it can be `async`, and its dynamic route parameters arrive in a `params` Promise that you `await`.**
The folder name in square brackets (`[slug]`) is the key you read from it.

## Analogy
`params` is a **sealed envelope** handed over at the door. You must open it (`await`) before you can read the name inside.

## Key points
- File convention: `app/blog/[slug]/page.tsx` serves `/blog/anything`.
- Server components run only on the server, so they can be `async` and `await` data directly. No `useEffect`, no loading state.
- `params` is a `Promise<{ slug: string }>`; read it with `const { slug } = await params`.
- `[...parts]` catches many segments (`params.parts` is an array); `[[...parts]]` also matches the bare route.
- In a client component you read params with the `useParams()` hook instead (no `await`).
- You can test an async server component by calling it: `render(await Page({ params: Promise.resolve({ slug: "x" }) }))`.

## Syntax cheat sheet
```tsx
// app/blog/[slug]/page.tsx
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <main>
      <h1>Post: {slug}</h1>
      <p>Path: /blog/{slug}</p>
    </main>
  );
}
```
Why: Next.js passes route params lazily (as a Promise) so it can start rendering before every value is known, and `await` is how a server component waits for them.

## What to say in the interview
"A dynamic page lives in a bracketed folder like `app/blog/[slug]/page.tsx`. It is a server component, so I make it async and `await params`, because params is a Promise in current Next.js. Then I use the slug to fetch or render content on the server."

## Common mistakes
- Reading `params.slug` without `await` (gives `undefined`).
- Making a client component async (not allowed; use `useParams()` instead).
- Naming the file `index.tsx`: the file must be `page.tsx`.
- Typing `params` as a plain object instead of `Promise<{ ... }>`.

## Common follow-up questions
- What is `generateStaticParams` for?
- How do you read the query string in a page? (`searchParams`, also a Promise)
- How would a client component read `slug`? (`useParams`)
