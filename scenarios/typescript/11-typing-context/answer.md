# Typing Context

**A typed context is `createContext<Value | null>(null)` plus a custom hook that removes the `null` for consumers.** Then every component gets a fully typed value and a clear error if the provider is missing.

## Analogy
Context is the **office intercom**. The provider installs it in the building. Calling `useAuth()` outside the building is like picking up a phone that is not connected: you want a loud, clear error, not silence.

## Key points
- `createContext<AuthValue | null>(null)`: the honest type, because there is no value before a provider exists.
- `useAuth()`: `const ctx = useContext(AuthContext); if (!ctx) throw ...; return ctx;`. Consumers then see plain `AuthValue`.
- Do not cheat with `createContext({} as AuthValue)`: it compiles, then crashes later with "undefined is not a function".
- Type the provider's `children` as `React.ReactNode`.
- Memoise the value (`useMemo`) and the functions (`useCallback`) so consumers do not re-render on every provider render.
- Export the hook, not the raw context. That keeps the `null` check in one place.

## What to say in the interview
"I type the context as `Value | null`, create it with `null`, and expose a `useX` hook that throws if the provider is missing. That way no consumer needs optional chaining or non-null assertions, and a missing provider fails immediately with a readable message. I memoise the value so consumers only re-render when something really changed."

## Common mistakes
- `createContext({} as AuthValue)` (a lie that hides the missing provider).
- Using `!` (non-null assertion) in every consumer.
- Passing a new object literal as `value` on every render.
- Putting frequently changing state and rarely changing functions in the same context.

## Common follow-up questions
- How would you build a generic `createStrictContext<T>()`?
- How do you split a context into state and dispatch contexts?
- When is context the wrong tool? (frequently changing global state: consider a store.)
