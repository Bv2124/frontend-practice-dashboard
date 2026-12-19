# Arrays and tuples

**An array type (`string[]`) says "any number of items, all of this type"; a tuple type (`[string, number]`) says "exactly these positions, each with its own type".** Add `readonly` to forbid changing an array after it is created.

## Analogy
An array is a **shopping bag of apples**: any number, all the same kind. A tuple is a **meal tray with fixed compartments**: soup here, bread there, exactly one each. A `readonly` array is a sealed bag: you can look and take, but not add.

## Key points
- `string[]` and `Array<string>` are identical; `string[]` is more common.
- A mixed array `(string | number)[]` forgets which position holds what; a tuple remembers.
- Tuples are checked for length and position: `entry[2]` on a 2-tuple is an error.
- `readonly string[]` (or `ReadonlyArray<string>`) removes mutating methods from the type; it does not freeze the array at runtime.
- Destructuring a tuple gives each variable its own type: `const [key, value] = entry;`.
- `useState` returns a tuple `[state, setState]`.

## Syntax cheat sheet
| Syntax | Why |
|---|---|
| `const names: string[] = [...]` | Array of one type. |
| `const scores: Array<number> = [...]` | Generic spelling, same meaning. |
| `const days: readonly string[] = [...]` | No `push`/`pop`: safe to share. |
| `const entry: [string, number] = ["age", 31]` | Fixed length, typed per position. |
| `function minMax(nums: number[]): [number, number]` | Annotate the tuple, or you get `number[]`. |

## What to say in the interview
"I use `T[]` for lists of the same kind and a tuple when position carries meaning, like `[state, setState]` or `[min, max]`. I annotate a function's return type when I want a tuple, because inference would widen it to an array. I mark arrays `readonly` when I do not want callers to mutate them."

## Common mistakes
- Using `(string | number)[]` when the order and length are fixed (use a tuple).
- Expecting a function that returns `[a, b]` to be inferred as a tuple (it is `(number)[]`).
- Thinking `readonly` freezes the array at runtime (use `Object.freeze` for that).
- Mixing item types in `any[]`.

## Common follow-up questions
- What is the difference between `readonly string[]` and `const`?
- How do you type an array of objects?
- What are labelled tuple elements, e.g. `[name: string, age: number]`?
