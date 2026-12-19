# Route handler: GET returns JSON

**A Route Handler is an exported function named after an HTTP verb, living in a `route.ts` file, that returns a Web `Response`.**
Next.js maps the folder path to the URL, so `app/api/fruits/route.ts` answers `/api/fruits`.

## Analogy
A route file is a **shop counter with labelled windows**: one window says GET (take a look), another says POST (hand something in). If there is no POST window, the customer is told "we do not do that here" (405).

## Key points
- File convention: `app/api/fruits/route.ts` -> `/api/fruits`. The file must be named `route` (`.ts` or `.js`).
- Export `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD` or `OPTIONS` as functions (usually `async`). Names are upper case.
- Return a Web `Response`. `Response.json(data, { status, headers })` sets the body, status and `content-type` for you.
- Default status is 200. Header values are strings.
- A verb you did not export gets **405 Method Not Allowed** automatically.
- A `route.ts` cannot sit next to a `page.tsx` in the same folder: they would both claim the URL.

## Syntax cheat sheet
```ts
// app/api/fruits/route.ts
export async function GET() {
  return Response.json(
    { fruits, count: fruits.length },
    { status: 200, headers: { "X-Total-Count": String(fruits.length) } },
  );
}
```
Why: the file path decides the URL, the exported function name decides the verb, and the returned `Response` decides status, headers and body.

## What to say in the interview
"In the App Router a route handler is a `route.ts` file that exports a function per HTTP verb. I return a standard Web `Response`, usually with `Response.json`, and choose the status and headers explicitly. Verbs I do not export are answered with 405 by Next.js."

## Common mistakes
- `export default` instead of a named `GET`.
- Lower case `get`.
- Returning a plain object (`return { ok: true }`) instead of a `Response`.
- Putting a number in a header (`"X-Total-Count": 3`): use a string.
- Placing `route.ts` and `page.tsx` in the same folder.

## Common follow-up questions
- What does a client see when it POSTs to a route that only exports GET?
- When is a GET handler cached, and how would you opt out?
- How is `Response.json()` different from `NextResponse.json()`?
