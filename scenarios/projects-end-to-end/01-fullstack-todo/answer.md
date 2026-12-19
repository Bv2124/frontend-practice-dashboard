# Full-stack Todo

**A full-stack app** has a UI, an API and storage. In Next.js the UI is a React page, the API is route handlers, and storage here is a JSON file.

## Analogy
A restaurant: the **page** is the dining room, the **route handlers** are the waiters, and the **JSON file** is the kitchen's order book.

## Key points
- Build in layers: storage, API, UI. Test each before moving on.
- Validate on the server. Never trust the browser.
- Return honest status codes: 201, 204, 400, 404.
- Update state immutably (`[...list, item]`, `map`, `filter`).
- Always show loading, error and empty states.
- A write queue stops two requests from overwriting the same file.

## What to say in the interview
"I start with the data layer and API, then the UI. I keep a 60-minute budget: 15 minutes for the API, 15 for the list UI, 15 for update and delete, then validation and polish. I call out that a JSON file is only for the demo; in production I would use a database and add tests and auth."

## Common mistakes
- Starting with styling.
- Mutating state directly.
- No error handling on `fetch` (`res.ok` is not checked).
- Forgetting `await params` in dynamic route handlers.

## Common follow-up questions
- How would you handle concurrent edits?
- How would you paginate a long list?
- How would you deploy it?
