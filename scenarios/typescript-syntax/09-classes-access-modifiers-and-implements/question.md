# Classes: access modifiers and implements

Add access control and an interface contract to two classes.

**`Counter`**
* `label` is `readonly` (set once in the constructor, never changed).
* `count` is `private`: outside code must use `increment()` / `getCount()`.

**`Person`** implements the `Describable` interface
* Use **constructor parameter properties**: `name` is `public readonly`, `age` is `private`.
* `class Person implements Describable` (the interface requires `describe(): string`).
* `describe()` returns `"Asha (30)"`, `isAdult()` returns `age >= 18`.

## Syntax you need

```ts
interface Walker {
  walk(): string;
}

class Robot implements Walker {
  // explicit fields with modifiers
  readonly serial: string;
  private battery = 100;

  constructor(serial: string) {
    this.serial = serial;
  }

  walk(): string {
    this.battery -= 1;
    return `${this.serial} walks`;
  }
}
```

```ts
// parameter properties: declare + assign in the constructor signature
class Pet {
  constructor(
    public readonly name: string,
    private secret: string,
  ) {}
}
const pet = new Pet("Rex", "buried a bone");
pet.name;        // ok
// pet.secret;   // error: private
```

## How it is checked

* **Run** prints `PASS` or `FAIL` lines. All lines must say `PASS`. One check reads this file's own source to confirm `class Person implements Describable` is written, because `implements` is erased at compile time.
* **Check types** (`tsc --noEmit`, strict) must report no errors. `keyof Counter` and `keyof Person` list only the **public** members, which proves `count` and `age` are private.
* The `@ts-expect-error` lines in the CHECKS block (reading a private field, writing a readonly field, an incomplete `implements`) must stay valid. Do not edit the CHECKS block.
