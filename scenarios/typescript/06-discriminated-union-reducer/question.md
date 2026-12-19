# Discriminated union reducer

Type a **todo reducer** so that every action carries exactly the data it needs, and so that forgetting to handle an action is a **compile error**.

## State

```ts
interface Todo { id: number; text: string; done: boolean }
type State = Todo[];
```

## Actions

| `type` | extra fields | effect |
|---|---|---|
| `"add"` | `id: number`, `text: string` | append a new todo with `done: false` |
| `"toggle"` | `id: number` | flip `done` of that todo |
| `"remove"` | `id: number` | remove that todo |
| `"clear-done"` | none | remove every todo that is done |

## Requirements
1. Define `Action` as a **discriminated union** (a union where every member has a literal `type`).
2. Write `reducer(state, action): State` with a `switch`. It must **not mutate** the state.
3. Add an **exhaustiveness check** with `never` in the `default` branch.
4. These lines must be compile errors:

```ts
reducer([], { type: "toggle" });                 // missing id
reducer([], { type: "add", id: 1, text: 5 });    // text must be a string
reducer([], { type: "rename", id: 1 });          // unknown action
```

Press **Run** to see the output and **Check types** to run `tsc --noEmit`.
