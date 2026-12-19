# Function parameter and return types

Give five functions proper parameter and return types, so wrong calls become compile errors.

| Function | Behaviour | Type |
|---|---|---|
| `add(a, b)` | sum of two numbers | `(number, number) => number` |
| `greet(name, greeting)` | `greet("Asha")` is `"Hello, Asha!"`, `greet("Ben", "Hi")` is `"Hi, Ben!"` | `greeting` has a default, so it is optional |
| `initials(first, last)` | `initials("asha", "rao")` is `"AR"`, `initials("asha")` is `"A"` | `last` is optional |
| `log(message)` | stores the message in `lines` and returns nothing | returns `void` |
| `double` (arrow function) | `double(21)` is `42` | `(n: number) => number` |

## Syntax you need

```ts
// parameter types inside (), return type after )
function area(width: number, height: number): number {
  return width * height;
}

// optional parameter: `?`. Its type inside the function is string | undefined
function shout(text: string, suffix?: string): string {
  return text.toUpperCase() + (suffix ?? "");
}

// default parameter: callers may skip it, type inferred from the default
function repeat(text: string, times = 2): string {
  return text.repeat(times);
}
```

```ts
// void: the function returns nothing useful
function notify(message: string): void {
  console.log(message);
}

// arrow function with types
const half = (n: number): number => n / 2;
```

## How it is checked

* **Run** prints `PASS` or `FAIL` lines. All lines must say `PASS`.
* **Check types** (`tsc --noEmit`, strict) must report no errors: every parameter and return type is compared with the expected one.
* The `@ts-expect-error` lines in the CHECKS block (such as `add("1", 2)`) must stay valid: if your types are too loose they become errors. Do not edit the CHECKS block.
