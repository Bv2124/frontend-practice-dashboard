# flatten object

**Flattening an object turns nested keys into path keys.** `{ a: { b: 1 } }` becomes `{ "a.b": 1 }`.

## Analogy
**Postal addresses**: instead of a country containing a city containing a street, you write the full address on one line: `country.city.street`.

## Key points
- Recursion with a `prefix` argument: `path = prefix ? prefix + sep + key : key`.
- A node is "openable" only if it is an array or a plain object. `Date`, `null`, functions are leaves. Check `null` first (`typeof null === "object"`).
- Decide and document the empty container rule. Keeping `{}` / `[]` as leaves avoids silently losing keys.
- Write into one shared result object (pass it down) instead of creating and merging many small objects (merging in a loop is slower).
- Reverse operation (`unflatten`) splits keys by the separator and creates objects or arrays. It is ambiguous if keys contain the separator.
- Complexity: O(n) over all nodes.
- Use cases: form libraries (`user.address.city`), query strings, translation files, analytics events.

## What to say in the interview
"I recurse with the current path as a prefix. When a value is a plain object or an array with content I go deeper, otherwise I write it at the joined path. I agreed with the interviewer how to treat empty objects and keep them as leaves so no key is lost."

## Common mistakes
- Treating `null` as an object and crashing on `Object.keys(null)`.
- Flattening `Date` into nothing (it has no own keys).
- Losing empty objects and arrays.
- Mutating the input or building the result with repeated spread (slow).
- Leading separator in the key (forgetting the empty prefix case).

## Common follow-up questions
- How would you write `unflatten`?
- What if keys contain a dot?
- Circular references?
