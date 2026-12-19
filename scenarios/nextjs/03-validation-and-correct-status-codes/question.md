# Validation and correct status codes

Build a small **products API** that answers every failure with the **right HTTP status code**. Status codes are the contract between a backend and a frontend, and interviewers love to ask about them.

## Files
| File | Route | Verbs |
|---|---|---|
| `db.ts` | (shared data and a tiny `authenticate(req)` helper, given) | |
| `products/route.ts` | `/api/products` | `GET` list, `POST` create (login required) |
| `products/[id]/route.ts` | `/api/products/:id` | `GET` one, `DELETE` (admin only) |

Tokens: `Bearer user-token` is a normal user, `Bearer admin-token` is an admin. Send it in the `Authorization` header.

## Status code table
| Situation | Status | Body |
|---|---|---|
| No / unknown token on `POST` or `DELETE` | **401** | `{ "error": "Authentication required" }` |
| Logged in but not an admin on `DELETE` | **403** | `{ "error": "Admin only" }` |
| Body is not JSON, or a field is invalid | **400** | `{ "error": "Validation failed", "details": [ ... ] }` |
| Product id does not exist | **404** | `{ "error": "Product not found" }` |
| `sku` already used by another product | **409** | `{ "error": "SKU already exists" }` |
| Created | **201** | the new product |
| Deleted | **204** | no body |
| Anything unexpected is thrown | **500** | `{ "error": "Internal server error" }` (never the real message) |

## Validation rules
- `name`: non empty string after trim.
- `sku`: matches `AAA-123` (three capital letters, a dash, three digits).
- `price`: a number greater than 0.

Press **Run**: the runner fires 11 requests, covering every row of the table except 500 (which only appears if something unexpected is thrown).
