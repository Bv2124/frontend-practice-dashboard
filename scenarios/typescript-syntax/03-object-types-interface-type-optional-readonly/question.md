# Object types: interface, type, optional, readonly

Describe the shape of a user object so TypeScript can check every use of it.

* `Address` (a `type` alias): `city` and `country`, both strings.
* `User` (an `interface`):
  * `id`: number
  * `name`: string
  * `email`: string, **optional**
  * `createdAt`: string, **readonly**
  * `address`: an `Address` (nested object)
* `Admin` (an `interface`): everything a `User` has **plus** `level: number` (use `extends`).

Then the sample object `asha` must match `User` (fix the wrong `address`), and `describeUser(asha)` must return `"Asha (asha@example.com) from Pune"`.

## Syntax you need

```ts
// type alias for an object shape
type Point = { x: number; y: number };

// interface: same idea, can be extended
interface Book {
  title: string;
  subtitle?: string;          // optional
  readonly isbn: string;      // cannot be reassigned
  author: { name: string };   // nested inline object type
}

const book: Book = { title: "TS", isbn: "123", author: { name: "Lee" } };
// book.isbn = "456";         // error: read-only
```

```ts
// extending an interface
interface Ebook extends Book {
  sizeMb: number;
}
```

## How it is checked

* **Run** prints `PASS` or `FAIL` lines. All lines must say `PASS`.
* **Check types** (`tsc --noEmit`, strict) must report no errors. The checks compare your types with the expected ones (`keyof User`, the optional `email`, the readonly `createdAt`...).
* The `@ts-expect-error` lines in the CHECKS block (assigning to a readonly property, missing fields, wrong field types) must stay valid. Do not edit the CHECKS block.
