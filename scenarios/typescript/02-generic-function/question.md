# Generic function

Write two generic functions so that TypeScript keeps the **exact type** of what goes in.

1. `firstItem(items)` returns the first element, or `undefined` for an empty array.
2. `pluck(items, key)` returns an array with the value of `key` from each object.

```ts
firstItem([10, 20, 30]);            // type: number | undefined
firstItem(["a", "b"]);              // type: string | undefined
pluck(people, "name");              // type: string[]
pluck(people, "age");               // type: number[]
pluck(people, "salary");            // must be a COMPILE error: no such key
```

Press **Run** to execute it and **Check types** to run `tsc --noEmit`.
