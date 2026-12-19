# Utility types: Partial, Pick, Omit, Record

Instead of copying `Todo` into several near-identical types, **derive** them with utility types.

```ts
type Tag = "home" | "work";
interface Todo { id: number; title: string; done: boolean; tag: Tag }
```

| Alias | Meaning | Use |
|---|---|---|
| `TodoPatch` | every `Todo` property optional | `updateTodo(todo, patch)` merges a patch into a todo |
| `TodoPreview` | only `id` and `title` | `preview(todo)` returns just those two fields |
| `NewTodo` | a `Todo` **without** `id` | `createTodo(data)` adds the next id |
| `Counts` | an object with a number for each `Tag` | `countByTag(todos)` counts todos per tag |

## Syntax you need

```ts
interface Car { make: string; year: number; electric: boolean }

type CarPatch   = Partial<Car>;                // every key optional
type CarLabel   = Pick<Car, "make" | "year">;  // only these keys
type CarNoYear  = Omit<Car, "year">;           // everything except year
type Colour     = "red" | "blue";
type StockByColour = Record<Colour, number>;   // { red: number; blue: number }

const patch: CarPatch = { year: 2025 };        // ok: the rest is optional
```

## How it is checked

* **Run** prints `PASS` or `FAIL` lines. All lines must say `PASS`. (The starter's logic already works, so the red part here is **Check types**.)
* **Check types** (`tsc --noEmit`, strict) must report no errors: each alias is compared with the exact object type it should produce.
* The `@ts-expect-error` lines in the CHECKS block (a patch with a wrong value type, an `id` passed to `createTodo`, a preview missing `title`, counts missing a tag) must stay valid. Do not edit the CHECKS block.
