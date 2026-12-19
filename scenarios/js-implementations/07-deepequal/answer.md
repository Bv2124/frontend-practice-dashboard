# deepEqual

**`deepEqual` compares values by structure, not by reference.** `{ a: 1 }` and `{ a: 1 }` are different objects but deeply equal.

## Analogy
Comparing two **LEGO sets**: they are equal if every brick is the same and in the same place, even if they sit in different boxes.

## Key points
- Fast path: `a === b`. Then `NaN`: `a !== a && b !== b`.
- Primitives that are not strictly equal are different. `typeof null === "object"`, so check `null` explicitly.
- Compare the "kind" (`Array.isArray`, `Object.prototype.toString`, prototype) before comparing contents.
- Objects: same number of keys, then for each key of `a`: `b` must have it (`hasOwnProperty`) and values must be deeply equal.
- Date: `getTime()`. RegExp: `source` + `flags`. Map: size + `has` + deep compare values. Set: size + each member found in the other.
- Circular: keep a `Map(a -> b)` of pairs being compared. If the pair is already in progress, assume equal (it is being proven elsewhere).
- Complexity: O(n) over all nodes (Set with objects is O(n squared)).
- In React, deep comparison on every render is costly. Prefer immutable data and cheap reference checks.

## What to say in the interview
"I do the cheap checks first: strict equality and NaN. Then I make sure both are objects of the same kind. I compare built ins by their value, and objects key by key, recursing on the values. To stay safe on cycles I record the pairs I am currently comparing."

## Common mistakes
- `JSON.stringify(a) === JSON.stringify(b)` (key order, `undefined`, Date, NaN, cycles).
- Forgetting `typeof null === "object"`.
- Comparing key counts but not checking that the key exists in `b` (`{a: undefined}` vs `{b: 1}`).
- Letting `[]` equal `{}`.
- Using `==`.

## Common follow-up questions
- Why is `NaN !== NaN` and how do you detect it?
- Cost of deep equal in `useEffect` dependencies?
- How do you compare Sets of objects?
