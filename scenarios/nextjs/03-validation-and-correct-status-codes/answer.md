# Validation and correct status codes

**A status code tells the client what kind of problem happened so it can react without parsing text.** The 4xx family means "the client can fix this", the 5xx family means "the server broke".

## Analogy
A **nightclub door**. No ID at all: *401, who are you?* ID is fine but you are not on the VIP list: *403, I know you, but no*. Your outfit is wrong: *400, fix your request*. Someone with your name is already inside: *409, conflict*. The building is on fire: *500, not your fault*.

## Key points
| Code | Meaning | Typical trigger |
|---|---|---|
| 400 | Bad Request | invalid JSON, failed validation, malformed id |
| 401 | Unauthorized (really "unauthenticated") | missing or invalid credentials |
| 403 | Forbidden | authenticated but lacking permission |
| 404 | Not Found | resource does not exist |
| 409 | Conflict | duplicate unique value, version clash |
| 422 | Unprocessable Content | syntactically fine but semantically invalid (an alternative to 400 for validation) |
| 500 | Internal Server Error | unexpected exception |

- Check in a sensible order: **authenticate, authorize, validate, find, check state, act**.
- `req.json()` throws on bad JSON. That is a client mistake, so catch it and return 400, never let it become a 500.
- Return **all** validation problems in `details` so a form can show them at once.
- A 500 body must be generic. Log the real error on the server.
- `201` for create, `204` (no body) for delete.
- With the App Router, read headers from `req.headers`, and cookies from `req.cookies` inside route handlers.

```ts
export async function POST(req: Request) {
  try {
    const session = authenticate(req);
    if (!session) return Response.json({ error: "Authentication required" }, { status: 401 });
    // validate, then act ...
  } catch (err) {
    console.error(err); // log details server side only
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
```

## What to say in the interview
"I order the checks: authentication gives 401, authorization gives 403, then I validate the body for 400, then I look at state for 404 or 409. Bad JSON is the client's fault so it is a 400. Unexpected errors are caught once, logged, and returned as a generic 500 so I never leak internals. Success is 201 for create and 204 for delete."

## Common mistakes
- Using 200 with `{ success: false }` for every failure.
- 401 and 403 swapped.
- Letting `req.json()` exceptions surface as 500.
- Returning the raw exception message or stack in a 500.
- Checking validation before authentication, which leaks the shape of your API to anonymous users.
- Using 404 for "duplicate" instead of 409.

## Common follow-up questions
- When is 404 better than 403? (to avoid revealing that a resource exists)
- What does the `WWW-Authenticate` header do on a 401?
- 400 vs 422 for validation errors?
- How would you centralise error handling for many routes?
