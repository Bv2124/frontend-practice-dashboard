# Symbol

**A Symbol is a unique, immutable primitive often used as a hidden property key.** Two symbols are never equal, unless you get them from the global registry with `Symbol.for`.

## Analogy
A symbol is a **one-of-a-kind ticket stub**. Two stubs may both say "id", but they are different tickets. `Symbol.for("app")` is the **lost-and-found counter**: ask by name and you always get the same ticket.

## Output
```
1. false
2. true
3. [ 'name' ]
4. {"name":"Ada"}
5. 123
6. 1
7. Symbol(id) id
8. symbol
9. [ Symbol(id) ]
10. TypeError
11. [ 1, 2 ]
```

## Key points
- `Symbol("id") === Symbol("id")` is `false`; the text is only a description.
- `Symbol.for("app") === Symbol.for("app")` is `true` (global registry).
- Symbol-keyed properties are NOT included in `Object.keys`, `for...in` or `JSON.stringify`.
- They are still reachable with `obj[sym]` and listed by `Object.getOwnPropertySymbols`.
- `console.log` of the object does show symbol keys, but the exact format depends on the Node version.
- `typeof sym` is `"symbol"`.
- Implicit string conversion throws a `TypeError`; use `String(sym)` or `sym.toString()`.
- Well-known symbols like `Symbol.iterator` let objects customise language behaviour.

## What to say in the interview
"A symbol is a unique primitive. I use it for keys that must not collide, like metadata on an object, and it stays out of `Object.keys` and JSON. The well-known symbols, such as `Symbol.iterator`, let my objects plug into `for...of` and spread."

## Common mistakes
- Thinking two symbols with the same description are equal.
- Expecting symbol properties to be serialised by `JSON.stringify`.
- Concatenating a symbol with a string (TypeError).

## Common follow-up questions
- Does `Object.assign` copy symbol keys?
- How would you make a class iterable?
