# readonly

`readonly` lets the compiler stop accidental **mutation**. This matters in React and Redux, where mutating state is a classic bug.

```ts
interface Settings {
  theme: string;
  tags: string[];
  profile: { name: string; age: number };
}
```

## Tasks

| # | Task | Expected |
|---|---|---|
| 1 | Make `Point` have `readonly x` and `readonly y`. | `p.x = 5` is a compile error |
| 2 | `sum(numbers)` must accept `readonly number[]` and **cannot** push into it. | both `number[]` and `readonly number[]` work as arguments |
| 3 | `addTag(tags, tag)` returns a **new** `readonly string[]` with the tag appended. | original array is unchanged |
| 4 | `Readonly<Settings>` is only shallow. Show that `settings.profile.age = 1` is still allowed, then write `DeepReadonly<T>` so it is an error. | |
| 5 | `sortedCopy(items)` sorts a `readonly number[]` without mutating it. | `[3,1,2]` gives `[1,2,3]` and the original is still `[3,1,2]` |
| 6 | Show that `readonly` is not a runtime guard: `Object.freeze` is. | frozen object keeps its value |

Press **Run** to see the output and **Check types** to run `tsc --noEmit`.
