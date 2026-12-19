# lodash get by path

**`get` walks a path through nested data and returns a default instead of crashing when something is missing.** It is a runtime version of optional chaining where the path is data.

## Analogy
Following **directions in a building**: "floor 2, room 5, drawer 1". If a floor or room does not exist you stop and say "not found" rather than walking into a wall.

## Key points
- Normalise the path first: arrays stay as they are, strings become keys with `path.match(/[^.[\]]+/g)`.
- Loop through the keys. Stop as soon as the current value is `null` or `undefined`.
- Apply the default only when the final value is `undefined`. Do not use `||`, it would replace `0`, `""` and `false`.
- Optional chaining `?.` works only for paths known when you write the code. `get` works with paths in variables (form field names, config keys).
- Real lodash also treats a key that exists on the object itself (`{ "a.b": 1 }`) as a direct hit. Mention it as an extension.

## What to say in the interview
"I convert the path into an array of keys, with a regex for strings, then reduce over it, bailing out when the current value is nullish. At the end I return the default only if the result is `undefined`, never with `||`, so `0`, `false` and `null` are preserved."

## Common mistakes
- `result || defaultValue`, which destroys falsy but valid values.
- Splitting on `"."` only, so `a[0]` is not understood.
- Throwing when `object` is `null`.
- Forgetting to accept an array path.

## Common follow-up questions
- Implement `set` and `has`.
- Support keys with dots or `__proto__` safely (prototype pollution).
- Compare with `?.` and `??`.
