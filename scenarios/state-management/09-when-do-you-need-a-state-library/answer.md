# When do you need a state library?

**You need a state library when the simplest tool (local state, lifting state, Context) causes real, repeated pain.** It is not needed on day one, and it is often not needed at all once server state is handled by a query library.

## Analogy
It is like **buying a truck**. For a trip to the shop, a backpack (local state) is perfect. For a family weekend, a car (Context) works. A truck (Redux) is the right answer when you move furniture every day. Buying the truck first means paying for fuel and parking forever.

## Key points
### The ladder (move up only when it hurts)
```mermaid
flowchart TD
  A[1. useState in the component] --> B[2. Lift state to the nearest common parent]
  B --> C[3. Composition: pass children or slots instead of drilling props]
  C --> D[4. Context + useReducer for low frequency shared state]
  D --> E[5. A store: Zustand or Redux Toolkit]
```
- **Server data does not count.** Move API data to TanStack Query or RTK Query first. After that, remaining client state is often tiny.
- **URL and forms** have their own homes (search params, react-hook-form).

### Signals that you do need a store
- State is read and written by many distant components, and drilling or lifting has become unmanageable.
- Context causes **performance problems**: frequent updates re-render every consumer.
- **Complex transitions** with many actions and rules (undo/redo, wizards, editors, drag and drop).
- You need **debugging tools**: time travel, action logs, devtools, middleware.
- State must be used **outside React** (websocket handlers, services, router guards).
- A **large team** benefits from enforced conventions (actions, reducers, slices).

### Signals that you do not
- You can name the owner of the state and it is one or two components.
- The "global" state is theme, locale, current user: Context is fine, they rarely change.
- You mostly fetch and display data.

### Comparison
| | Context + useReducer | Redux Toolkit | Zustand |
|---|---|---|---|
| Setup | None (built in) | Store, slices, Provider | One `create()` call |
| Boilerplate | Low to medium | Medium | Very low |
| Re-render control | Weak (all consumers re-render; split contexts by hand) | Good (selectors) | Good (selectors) |
| Devtools / middleware | None | Excellent | Good (devtools, persist) |
| Works outside React | No | Yes | Yes |
| Best for | theme, auth, small cart | large apps, big teams, complex logic | small to medium apps, fast iteration |
| Watch out for | performance at high frequency | ceremony in small apps | too little structure in big teams |

### Recommendations for the quiz
| App | Recommendation |
|---|---|
| Marketing site with a contact form | No library. `useState` or react-hook-form. |
| Read heavy dashboard | TanStack Query or RTK Query, filters in the URL, `useState` for the rest. |
| Shopping cart across the app | Zustand, or Context + useReducer if updates are rare. Persist to localStorage. |
| Whiteboard with undo/redo | Redux Toolkit or Zustand with a history middleware. Many actions, devtools matter. |
| 20 developers, 100+ screens | Redux Toolkit (+ RTK Query): conventions, devtools, predictable structure. |

## What to say in the interview
"I do not start with a library. I keep state local, lift it when two components need it, and use Context for slow changing things like theme or the current user. I put server data in TanStack Query, which removes most of what people used Redux for. I add Zustand or Redux Toolkit when sharing gets painful, when Context causes re-render problems, or when I need devtools and strict conventions. For a small team I like Zustand because it is light. For a big team on a complex app I prefer Redux Toolkit for its structure and tooling."

## Common mistakes
- Adding Redux "because everyone does" and storing API data in it.
- Using Context for fast changing state (mouse position, typing), which re-renders every consumer.
- Putting every piece of state, including a modal flag, in the global store.
- Treating Context as a state manager. It is a **delivery mechanism**. The state still lives in `useState` or `useReducer`.
- Choosing by hype instead of by team size, complexity and needs.

## Common follow-up questions
- How would you migrate gradually from one solution to another?
- Context vs a store: what exactly makes Context re-render too much?
- How do you test code that uses a global store?
- Signals, Jotai and Recoil: what problem do atom based libraries solve?
