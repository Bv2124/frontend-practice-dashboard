# Classes: access modifiers and implements

**TypeScript adds `public`, `private`, `protected` and `readonly` modifiers to class members, plus `implements` to prove a class satisfies an interface.** They are checked by the compiler only; the compiled JavaScript has no such restrictions.

## Analogy
A class is a **vending machine**. The buttons on the front are `public`; the coin box inside is `private`; the serial number engraved on the plate is `readonly`. `implements` is the machine's **certificate**: "this machine does everything in the standard spec".

## Key points
- `public` is the default; `private` limits use to the class; `protected` allows subclasses too.
- `readonly` fields can be set only at declaration or in the constructor.
- Constructor **parameter properties** (`constructor(private age: number)`) declare and assign the field in one line.
- `implements Describable` makes the compiler check every member of the interface; a missing method is a compile error.
- A class can implement several interfaces: `implements A, B`.
- Modifiers are compile-time only. For real runtime privacy use `#field`.

## Syntax cheat sheet
| Syntax | Why |
|---|---|
| `private count = 0;` | Only code inside the class can touch it. |
| `readonly label: string;` | Set once in the constructor. |
| `constructor(public readonly name: string, private age: number) {}` | Shorthand: declares and assigns both fields. |
| `class Person implements Describable` | Compiler checks the contract. |
| `#secret = 1;` | JavaScript private field, enforced at runtime too. |

## What to say in the interview
"I use `private` and `readonly` to make a class's invariants explicit, and parameter properties to remove constructor boilerplate. I use `implements` so the compiler checks a class against an interface. I remember that TypeScript's `private` is erased, so if I need real runtime privacy I use `#` fields."

## Common mistakes
- Believing `private` hides the field at runtime (it is plain JavaScript after compiling).
- Writing both a parameter property and a separate field with the same name.
- Forgetting `implements` does not add any members; you still write them.
- Making every member `public` by default and exposing mutable state.

## Common follow-up questions
- What is `protected` and when is it useful?
- Interface vs abstract class: when would you use each?
- How do `static` members work?
