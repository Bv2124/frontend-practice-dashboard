# REST status codes cheat sheet

**An HTTP status code is a three digit number in every response that says what happened to the request.** The first digit gives the family, the rest gives the detail. Picking the right one lets clients react correctly without parsing error text.

## Analogy
Traffic lights and road signs. The colour (family) tells every driver the basic rule at once: green go, red stop, "road closed" is the server's fault, "wrong way" is yours. The detailed sign (the exact code) says why.

## Families
| Family | Meaning | Who is at fault |
|---|---|---|
| 1xx | informational (rarely seen, `101 Switching Protocols` for WebSockets) | n/a |
| 2xx | success | nobody |
| 3xx | redirection or "use your cache" | n/a |
| 4xx | the **client** sent something wrong | client |
| 5xx | the **server** failed on a valid request | server |

## The codes you must know
| Code | Name | Use it when |
|---|---|---|
| **200** | OK | successful GET, or PUT / PATCH that returns the updated resource |
| **201** | Created | POST created a resource. Add a `Location` header and usually return the new resource |
| **202** | Accepted | work was queued and will finish later (async jobs, see polling) |
| **204** | No Content | success with no body (DELETE, or a PUT that returns nothing) |
| **301 / 308** | Moved Permanently | URL changed for good (308 keeps the method) |
| **302 / 307** | Found / Temporary Redirect | temporary move (307 keeps the method) |
| **304** | Not Modified | conditional GET (`If-None-Match` / `ETag`): use your cached copy |
| **400** | Bad Request | malformed JSON, missing or wrong parameters, syntax problems |
| **401** | Unauthorized | **not authenticated**: no or invalid credentials or expired token |
| **403** | Forbidden | authenticated, but **not allowed** to do this |
| **404** | Not Found | the resource does not exist (also used to hide that it exists) |
| **405** | Method Not Allowed | wrong verb for this URL (send an `Allow` header) |
| **409** | Conflict | state conflict: duplicate, edit conflict, version mismatch |
| **410** | Gone | it existed and was removed for good |
| **415** | Unsupported Media Type | the `Content-Type` is not accepted |
| **422** | Unprocessable Content | the JSON is valid but the **values** fail validation (title empty) |
| **429** | Too Many Requests | rate limit hit. Send `Retry-After` |
| **500** | Internal Server Error | unexpected bug or crash |
| **502 / 503 / 504** | Bad Gateway / Service Unavailable / Gateway Timeout | upstream or overload problem, usually temporary |

## Answers to the table in the question
| Situation | Code |
|---|---|
| Todo created | **201** (+ `Location: /api/todos/7`) |
| Todo updated, body returned | **200** |
| Todo deleted, nothing returned | **204** |
| Malformed JSON | **400** |
| Empty title (validation) | **422** (many APIs use 400, be consistent and document it) |
| Not signed in | **401** |
| Signed in, may not delete | **403** |
| Id does not exist | **404** |
| Duplicate title | **409** |
| Too many requests | **429** + `Retry-After` |
| Server crash or database down | **500** (or **503** if it is a known outage) |
| Client already has the latest version | **304** |

## Key pairs that interviewers mix up
- **401 vs 403**: 401 = "who are you?" (log in again or refresh the token). 403 = "I know who you are, and the answer is no" (do not log in again).
- **400 vs 422**: 400 = the request could not be understood. 422 = understood, but the data is invalid.
- **200 vs 201 vs 204**: 200 with a body, 201 for creation, 204 for success without a body.
- **PUT vs PATCH**: PUT replaces the whole resource (idempotent), PATCH changes some fields.
- **404 vs 403**: returning 404 for a resource a user must not even know exists prevents information leaks.

## What the frontend should do
| Status | Reaction |
|---|---|
| 2xx | use the data (204 has no body, do not call `res.json()`) |
| 400 / 422 | show field errors from the response body |
| 401 | refresh the token once or go to the login page |
| 403 | show "you do not have access", do not retry |
| 404 | show a not found state |
| 409 | tell the user about the conflict (reload, merge) |
| 429 | wait `Retry-After`, then retry with backoff |
| 5xx / network error | retry with backoff for **idempotent** calls, then show an error with a retry button |

**`fetch` does not reject on 404 or 500.** It only rejects on network failure, so always check `res.ok`.

## What to say in the interview
"I use the family to decide who is at fault: 2xx success, 4xx the client, 5xx the server. For a create I return 201 with a Location header, for a delete 204. Malformed JSON is 400 and failed validation is 422. 401 means not authenticated, 403 means authenticated but not allowed. Missing is 404, duplicates are 409, rate limits are 429 with Retry-After, and unexpected failures are 500 or 503. On the client I only retry network errors, 429 and 5xx, never 4xx, and I always check `res.ok` because fetch does not throw on error statuses."

## Common mistakes
- Returning `200` with `{ "error": "..." }` in the body. Clients and monitoring rely on the status code.
- Using `500` for validation errors, or `404` for an empty list (an empty list is `200 []`).
- Mixing up 401 and 403.
- Different error body shapes across endpoints.
- Leaking stack traces or SQL in a 500 response.
- Retrying 4xx errors, or retrying non-idempotent POSTs without an idempotency key.

## Common follow-up questions
- What does idempotent mean and which verbs are idempotent?
- How would you design one consistent error response body (`code`, `message`, `fields`)?
- What are `ETag` and `If-None-Match` and how do they produce 304?
- When do you return 202 and how does the client learn the result?
