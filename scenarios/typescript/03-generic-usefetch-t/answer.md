# Generic useFetch<T>

**A generic hook takes the response type as a type parameter**, so every caller gets a precisely typed `data` instead of `any`. Modelling the state as a discriminated union makes impossible states (loading and error at once) unrepresentable.

## Analogy
`useFetch<T>` is a **delivery service with a typed parcel label**. You say "I expect a box of `User[]`" when you order. The driver (hook) hands over the box only when it has arrived (`status: "success"`), never a half-packed one.

## Key points
- Signature: `function useFetch<T>(url: string): FetchState<T> & { refetch: () => void }`.
- `FetchState<T>` is a union discriminated by `status`. Checking `status` narrows the rest of the object.
- `T` cannot be inferred from a URL string. The caller writes `useFetch<User[]>(url)` explicitly.
- `fetch().json()` returns `Promise<any>`. Declaring it as `T` is a **promise to the compiler, not a guarantee**. Validate with zod if the server is not trusted.
- The effect depends on `[url, reloadKey]`. The cleanup sets `ignore = true` to stop stale responses (race condition).
- In `catch`, the error is `unknown` (strict mode), so narrow it with `err instanceof Error`.
- Do not destructure the union before narrowing (`const { status, data } = result`): narrowing works on the object, not on separate variables (TypeScript only follows aliased destructured discriminants in some cases).

## What to say in the interview
"I make the hook generic in the response type and return a discriminated union on `status`, so `data` is only accessible after the success check. I guard against races with an ignore flag in the effect cleanup, I treat `unknown` errors safely, and I mention that the generic is an assertion, so for untrusted APIs I validate at runtime with a schema."

## Common mistakes
- Returning `{ data: any, loading: boolean, error: any }`: it defeats the purpose of generics.
- Three independent optional fields, which allow impossible combinations.
- `useState<T>()` then using `data!.name` everywhere (non-null assertion hides bugs).
- Missing cleanup, so an old response overwrites a newer one.
- Forgetting that `refetch` needs a stable identity (`useCallback`).

## Common follow-up questions
- How would you validate the JSON with zod and infer `T` from the schema?
- How would you cancel the request with `AbortController`?
- How do you type a hook that accepts a fetcher function `() => Promise<T>`?
- What does TanStack Query's `useQuery<TData, TError>` do differently?
