# Type guards

A **type guard** is a function that tells TypeScript "if this returns true, the value has this more specific type". Write four of them.

```ts
interface Circle { kind: "circle"; radius: number }
interface Square { kind: "square"; side: number }
type Shape = Circle | Square;

interface ApiError { code: number; message: string }
```

## Tasks

| # | Function | Behaviour |
|---|---|---|
| 1 | `isCircle(shape: Shape): shape is Circle` | true when `shape.kind === "circle"` |
| 2 | `isDefined<T>(value: T \| null \| undefined): value is T` | lets `[1, null, 2].filter(isDefined)` have type `number[]` |
| 3 | `isApiError(value: unknown): value is ApiError` | true for an object with a numeric `code` and string `message` |
| 4 | `assertIsNumber(value: unknown): asserts value is number` | throws `TypeError("Expected a number")` otherwise; after the call `value` is a `number` |

Then use them:

| Call | Result |
|---|---|
| `area(circle)` using `isCircle` | `Math.round(Math.PI * r * r)` |
| `[1, null, 2, undefined].filter(isDefined)` | `[1, 2]` typed as `number[]` |
| `describeError(new Error("x"))` | `"Error: x"`; for an `ApiError` object `"API 404: Not found"`; otherwise `"Unknown error"` |
| `double(value: unknown)` using `assertIsNumber` | `double(21)` is `42`, `double("x")` throws |

Press **Run** to see the output and **Check types** to run `tsc --noEmit`.
