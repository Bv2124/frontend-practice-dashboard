# Unit test a pure function

`utils.js` is finished and exports three pure functions. Your job is to write the tests in `utils.test.js`. No rendering is needed.

## The functions
| Call | Result |
|---|---|
| `slugify("  Hello,   World!  ")` | `"hello-world"` |
| `slugify("Café au Lait")` | `"cafe-au-lait"` |
| `slugify("React 19: What's new?")` | `"react-19-what-s-new"` |
| `slugify("---a---b---")` | `"a-b"` |
| `slugify("")`, `slugify("!!!")` | `""` |
| `formatDuration(0)` / `(65)` / `(3599)` | `"0:00"` / `"1:05"` / `"59:59"` |
| `formatDuration(3600)` / `(3723)` | `"1:00:00"` / `"1:02:03"` |
| `formatDuration(59.9)` | `"0:59"` (fraction ignored) |
| `formatDuration(-1)`, `NaN`, `Infinity` | throws `RangeError` |
| `chunk([1,2,3,4,5], 2)` | `[[1,2],[3,4],[5]]` |
| `chunk([], 3)` | `[]` |
| `chunk(items, 0)`, `-2`, `1.5` | throws `RangeError` |

## What to test
1. `slugify`: a table of normal cases and the empty edge cases, using `it.each`.
2. `formatDuration`: a table around the minute and hour boundaries, the fraction case, and the error cases.
3. `chunk`: normal, empty, a size bigger than the array, invalid sizes, and that the **input array is not mutated**.

## How it runs
**Run tests** starts Vitest. The starter has one passing test and a list of `it.todo` entries to replace.

> Good unit tests read like a spec: one behaviour per test, edge cases included, and a failure message that names the broken case.
