# Generics: your first generic

A **generic** is a type variable, so one function or interface can work with many types while **remembering** which one. Replace the `any`s with a type parameter `T`.

| Item | Requirement |
|---|---|
| `last(items)` | returns the **last** item, or `undefined` for an empty array. `last([1, 2, 3])` has type `number \| undefined`; `last(["a"])` has type `string \| undefined` |
| `Box<T>` | an interface with one property `value` of type `T` |
| `makeBox(value)` | returns a `Box` of the same type: `makeBox(42)` is a `Box<number>` |
| `longest(a, b)` | returns whichever argument has the larger `length`. It must accept anything with a `length` (strings, arrays) and return the same type it was given; `longest(1, 2)` must be a compile error |

## Syntax you need

```ts
// T is a placeholder for a type, filled in from the argument
function first<T>(items: T[]): T | undefined {
  return items[0];
}
const n = first([10, 20]);        // number | undefined
const s = first(["a", "b"]);      // string | undefined

// a generic interface
interface Pair<T> {
  left: T;
  right: T;
}
const p: Pair<string> = { left: "a", right: "b" };
```

```ts
// a constraint: T must have at least these members
function lengthOf<T extends { length: number }>(thing: T): number {
  return thing.length;
}
lengthOf("hello");     // ok
lengthOf([1, 2, 3]);   // ok
// lengthOf(42);       // error: number has no length
```

## How it is checked

* **Run** prints `PASS` or `FAIL` lines. All lines must say `PASS`.
* **Check types** (`tsc --noEmit`, strict) must report no errors: the inferred types of `last(...)`, `makeBox(...)` and `longest(...)` are compared with the expected ones.
* The `@ts-expect-error` lines in the CHECKS block (`longest(1, 2)`, a `Box<string>` holding a number, assigning `number | undefined` to `number`) must stay valid, so `any` is not accepted. Do not edit the CHECKS block.
