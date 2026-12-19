# Route handler CRUD

**Route Handlers** are functions named after HTTP verbs (`GET`, `POST`, ...) exported from a `route.ts` file. Next.js calls the right one for each request.

## Analogy
A route file is a **reception desk** with one clerk per job: the `GET` clerk hands out information, the `POST` clerk files a new form, the `DELETE` clerk shreds one.

## Key points
- Handlers receive a standard `Request` and return a standard `Response`.
- `Response.json(body, { status })` sets the body and the status code.
- Dynamic segment `[id]` arrives as `params`, which is a **Promise** in Next.js 15+.
- Status codes: `200` ok, `201` created, `204` no content, `400` bad input, `404` not found.
- Module-level variables survive between requests in `next dev`, but not on serverless platforms. Use a real database in production.

## What to say in the interview
"I validate input first, then act, then return the right status: 201 for create, 204 for delete, 400 for bad input and 404 when the resource does not exist. The data lives in a module so every handler shares it, which is fine for a demo but would be a database in production."

## Common mistakes
- Forgetting `await params`.
- Returning `200` for everything.
- Mutating shared data without checking the id exists.
- Returning a body with `204`.

## Common follow-up questions
- How do you read query parameters? (`new URL(req.url).searchParams`)
- Where does validation belong? (a schema library such as zod)
- How do you add authentication?
