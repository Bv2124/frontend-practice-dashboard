# Choosing state management

**Choose by the kind of state, not by the library.** Most "state management problems" are really server state, URL state or form state being forced into one global store, and once those are separated only a small amount of true shared client state remains.

## Analogy
Think of a **household**. Groceries (server data) live in the shop and you keep a cache in the fridge that you refresh when it goes off. Your shopping list for tonight (URL, form) sits on the kitchen table. Only the house keys and the alarm code (truly global client state) go in the safe. You do not put everything in the safe just because it has a lock.

## Step 1: classify the state

| Piece of state | Kind | Where it should live |
|---|---|---|
| Product list from the API | Server state | React Query or SWR cache (key `["products", filters, page]`) |
| Active filters, sort, current page | URL state | Search params, so links are shareable and Back works |
| Cart contents | Client state, shared, persisted | Small store (Zustand or Redux Toolkit) with `localStorage` persistence, synced to the server after login |
| Checkout form values | Form state | React Hook Form with a Zod schema, local to the checkout route |
| Modal open or closed | Local UI state | `useState` in the component that owns it |
| Logged-in user | Server state with a long lifetime | React Query (`["me"]`) exposed through a tiny `useUser` hook, or a Context holding only the session |
| Theme, language | Rarely changing global state | Context (low update frequency) plus `localStorage` or a cookie |
| Toast queue | Global UI state, many writers | Small store or a toast library, not Context with an array that changes often |

Rule of thumb: **if the server owns it, do not copy it into a client store.** Cache it, key it, invalidate it.

## Step 2: the options compared

| Option | Strengths | Weaknesses | Pick it when |
|---|---|---|---|
| `useState` / `useReducer` | Zero dependencies, trivially testable, colocated | Only reaches a subtree | State is used by one component or a small subtree (default choice) |
| Lifting state up | Explicit data flow | Prop drilling past 2 or 3 levels | Siblings need the same value |
| Context | Built in, solves drilling | Every consumer re-renders when the value changes, no selectors, no devtools | Rarely changing values: theme, locale, auth session, DI |
| Redux Toolkit | Predictable, great devtools, time travel, middleware, strong conventions, RTK Query | Boilerplate, learning curve, tempting to store server data | Large team, many writers, complex cross-feature client logic, audit or undo needs |
| Zustand | Tiny, no provider, selectors avoid re-renders, simple API | Fewer enforced conventions, devtools are optional | Small to medium shared client state (cart, toasts, UI preferences) |
| Jotai / Recoil style atoms | Fine-grained subscriptions, derived state composes well | Many atoms can be hard to trace | Many independent pieces of derived state (editors, canvases) |
| React Query / SWR | Caching, dedupe, retries, background refetch, invalidation, optimistic updates | Not for client-only state | Anything fetched from an API (almost all "global" state in a CRUD app) |
| URL (search params, path) | Shareable, bookmarkable, Back button works, survives refresh | Strings only, needs parsing and validation | Filters, sort, pagination, tabs, selected item id |
| React Hook Form (+ Zod) | Uncontrolled inputs mean few re-renders, validation, error handling | Another dependency | Any form with more than a couple of fields |

## Step 3: recommendation for this dashboard

1. **React Query** for all server data (products, user, orders). Query keys include filters so cache entries are per filter set.
2. **URL search params** for filters, sort and page. A `useProductFilters()` hook parses and validates them (Zod) and is the only place that touches `URLSearchParams`.
3. **Zustand** for the cart and toast queue (a few small stores, each with selectors). Persist the cart with the `persist` middleware, and sync with the server on login.
4. **React Hook Form + Zod** for checkout, with the multi-step wizard keeping values in the form provider (or a draft saved to `sessionStorage`), not in a global store.
5. **Context** only for theme, locale and the auth session. Split contexts by concern and memoise the value.
6. **`useState`** for everything else (modals, accordions, input drafts).

If the team is large and already fluent in Redux, Redux Toolkit for the client stores (plus RTK Query instead of React Query) is an equally valid answer. What matters is the same separation of concerns.

```mermaid
flowchart TD
  A["New piece of state"] --> B{"Does the server own it?"}
  B -->|Yes| C["React Query or SWR cache"]
  B -->|No| D{"Should it survive refresh or be shareable by link?"}
  D -->|Yes| E["URL search params or path"]
  D -->|No| F{"Is it a form?"}
  F -->|Yes| G["React Hook Form with Zod"]
  F -->|No| H{"Used by one component or a small subtree?"}
  H -->|Yes| I["useState or useReducer, lift up if needed"]
  H -->|No| J{"Changes rarely, like theme or locale?"}
  J -->|Yes| K["Context"]
  J -->|No| L["Small store: Zustand, Jotai or Redux Toolkit"]
```

## Code sketch: a small store with selectors

```ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

type CartItem = { id: string; qty: number };
type CartState = {
  items: CartItem[];
  add: (id: string) => void;
  remove: (id: string) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (id) =>
        set((s) => ({
          items: s.items.some((i) => i.id === id)
            ? s.items.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
            : [...s.items, { id, qty: 1 }],
        })),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
    }),
    { name: "cart-v1" }, // versioned key so a shape change can migrate or reset
  ),
);

// Selector: this component re-renders only when the count changes.
const count = useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));
```

## Key points
- **Server state is a cache, not a store.** It has staleness, loading, error and invalidation concerns. A cache library handles them once instead of every reducer.
- **URL is state.** If a user would want to share or bookmark it, it belongs in the URL.
- **Colocate first, lift second, globalise last.** Moving state up is cheap, pulling it back down is expensive.
- **Context is dependency injection, not a state manager.** Every consumer re-renders on any value change. Split contexts, memoise the value, or use a store with selectors for frequently changing data.
- **Derive, do not duplicate.** Store `items`, compute `total` and `count`. Two copies of one fact will drift.
- **Normalise only when needed.** Large relational client data (chat messages, entities with references) benefits from normalised stores such as RTK `createEntityAdapter`. A simple list does not.
- **Make it replaceable.** Hide the store behind hooks (`useCart`, `useToasts`) so a later swap touches one folder.
- **Testing.** Stores are plain functions: reset them between tests (`useCart.setState(initial)`), and wrap React Query components in a `QueryClientProvider` with `retry: false`.
- **Performance.** Subscribe with selectors, keep state objects immutable, split rarely and frequently changing values, and do not put fast-changing values (mouse position, input text) in a global store.
- **Hydration.** With SSR, a persisted store must start with the server value and read `localStorage` after mount, or you will get a hydration mismatch.

## What to say in the interview
"I start by classifying state, because the right tool follows from the kind. Anything the server owns goes into React Query, so I get caching, dedupe and invalidation for free and avoid copying API data into a store. Filters and pagination go into the URL so they are shareable. Forms use React Hook Form with Zod. What is left, like a cart or a toast queue, is a small amount of client state that I put in Zustand with selectors, or Redux Toolkit if the team is large and wants strict conventions and devtools. Context is reserved for rarely changing values like theme and locale. I hide stores behind hooks so the choice is reversible, and I would revisit it if we saw lots of cross-feature client logic, undo requirements or re-render hotspots."

## Common mistakes
- Putting API responses in Redux and hand-writing loading, error and refetch logic for each.
- One giant `AppContext` with user, theme, cart and filters, so every change re-renders the whole app.
- Keeping filters in `useState` so refresh or a shared link loses them.
- Storing derived data (totals, filtered lists) instead of computing it.
- Choosing a library because it is popular rather than because of the state types in the app.
- Mutating state objects directly, or storing non-serialisable values (class instances, functions) in Redux.
- Reading `localStorage` during render in an SSR app.
- Global state for form inputs, which re-renders the tree on each keystroke.

## Common follow-up questions
- When would you still pick Redux Toolkit over Zustand? (large teams, strict conventions, middleware and audit trails, RTK Query, heavy devtools use)
- How do you avoid duplicating server data in a client store? (cache with query keys, derive selections from ids, store only the selected id)
- How do you stop a Context from re-rendering every consumer? (split by update frequency, memoise the value, separate state and dispatch contexts, or use a store with selectors)
- How would you migrate a large Redux app that stores API data to React Query? (feature by feature: replace one slice's thunks with a query hook, delete the slice, keep Redux for client state)
