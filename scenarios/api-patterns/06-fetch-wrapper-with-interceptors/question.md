# Fetch wrapper with interceptors

Every real app wraps `fetch` once so that auth headers, base URL, JSON parsing and error handling live in one place. Build `createHttpClient(options)`, a small version of axios, with **request and response interceptors**.

A fake `fetch` (`createFakeFetch`) is in the file, so everything runs offline.

## Requirements
1. `createHttpClient({ baseUrl, headers, fetchImpl })` returns `{ get, post, put, delete, interceptors }`.
2. Build the URL from `baseUrl` + path (no double slashes) and an optional `params` object (`?page=2`).
3. An object body is sent as JSON (`JSON.stringify` and `Content-Type: application/json`).
4. `client.interceptors.request.use(fn)` and `client.interceptors.response.use(onFulfilled, onRejected)` return an id. `eject(id)` removes the interceptor. Interceptors may be async. They run in the order they were added.
5. Parse JSON responses. An empty body (204) gives `null`, not a crash.
6. A non 2xx status **rejects** with an `HttpError` that has `status`, `data` (the parsed body) and `url`. A network failure rejects with an `HttpError` of `status` 0.
7. An error handler in a response interceptor may **recover** by returning a value.
8. Each call resolves with `response.data` only.

## Expected behaviour
| Call | Result |
|---|---|
| `get("users", { params: { page: 2 } })` | requests `https://api.test/users?page=2` |
| request interceptor adds `Authorization` | the fake server sees `Bearer secret` |
| `post("/users", { name: "Ben" })` | body `{"name":"Ben"}` with a JSON content type |
| `get("/nothing")` (server says 404) | rejects with `HttpError`, `status` 404, `data.message` "Not found" |
| response error handler returns a fallback for 404 | resolves with the fallback |
| `get("/offline")` | rejects with `HttpError`, `status` 0 |
| `eject(id)` of the auth interceptor | the next call is `401` again |
