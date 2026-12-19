# A page with params (async server component)

Edit `page.jsx` so the dynamic page `/blog/[slug]` shows the slug it was opened with. The test file `page.test.jsx` is provided: **Run tests** and turn every test green.

> In a real app this file is `app/blog/[slug]/page.tsx`. Here it is `page.jsx` so the test runner stays simple.

## Requirements
- Make the page component `async`.
- `params` arrives as a **Promise**: `await` it to get `{ slug }`.
- Render a level 1 heading `Post: <slug>`.
- Render a paragraph `Path: /blog/<slug>`.

| URL | `params` | Output |
|---|---|---|
| `/blog/hello` | `{ slug: "hello" }` | `<h1>Post: hello</h1>` and `<p>Path: /blog/hello</p>` |
| `/blog/intro` | `{ slug: "intro" }` | `<h1>Post: intro</h1>` and `<p>Path: /blog/intro</p>` |

## Syntax you need
The folder name in square brackets becomes the key in `params`:

```text
app/users/[id]/page.tsx   ->  /users/42   ->  params = Promise<{ id: "42" }>
```

An async server component awaits what it needs, then returns JSX:

```tsx
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <h1>User {id}</h1>;
}
```

In JSX, `{value}` prints a variable. In a paragraph, `<p>Path: /blog/{slug}</p>` mixes text and a value.

## How it is checked
Vitest calls your page like Next.js does: `render(await Page({ params: Promise.resolve({ slug: "hello" }) }))`. Five tests check:
1. `Page(...)` returns a Promise (the component is `async`).
2. The `h1` reads `Post: hello-world`.
3. A different slug gives a different heading.
4. The paragraph reads `Path: /blog/intro`.
5. A `params` Promise that resolves later (after 20 ms) still works, which proves you used `await`.
