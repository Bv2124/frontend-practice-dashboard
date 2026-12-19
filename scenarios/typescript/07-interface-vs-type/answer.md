# interface vs type

**Both name a shape, but `interface` is open (it can merge and be extended) while `type` is a flexible alias that can name any type, including unions, tuples and mapped types.** For plain object shapes either works, so pick one convention and stay consistent.

## Analogy
An `interface` is a **public contract on a notice board**: anyone can pin an extra page to it (declaration merging). A `type` is a **nickname** you give to any type expression: "Status" for `"idle" | "loading" | "done"`. You cannot pin a page on a nickname.

## Key points
| | `interface` | `type` |
|---|---|---|
| Object shape | yes | yes |
| Union, tuple, primitive alias | **no** | yes |
| Mapped / conditional types | **no** | yes |
| Declaration merging (same name twice) | yes | **no** (duplicate identifier error) |
| Extending | `extends` | `&` intersection |
| `class ... implements` | yes | yes (object types) |
| Conflicting members when extending | error | silently becomes `never` |

- Use `interface` for object shapes that people may extend (public API, class contracts, library augmentation).
- Use `type` for unions, tuples, function types, mapped and conditional types.
- Error messages for interfaces are often a bit clearer because they keep the name.
- Pick a team rule (for example "interface for objects, type for everything else") and apply it consistently.

## What to say in the interview
"For object shapes they are nearly interchangeable. I use `interface` when something should be extendable or mergeable, like a public contract or augmenting a library, and `type` when I need a union, tuple, mapped or conditional type, which interfaces cannot express. The important thing is a consistent convention in the codebase."

## Common mistakes
- Saying one is always faster or always better. It is a style and capability choice.
- Trying to write a union with `interface` (not possible).
- Using `&` to "extend" and not noticing that conflicting properties become `never`.
- Accidentally merging two interfaces with the same name in different files.

## Common follow-up questions
- Which do you use for React props?
- What is declaration merging and where is it useful? (`interface Window { myGlobal: string }`)
- What does `{ a: string } & { a: number }` give for `a`? (`never`)
