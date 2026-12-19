# Mapped types

A **mapped type** builds a new object type by looping over the keys of another type.
Re-implement a few built-in utility types and write two new ones.

```ts
interface Product {
  readonly id: number;
  title: string;
  price: number;
  note?: string;
}
```

| Type | What it does | Example result for `Product` |
|---|---|---|
| `MyPartial<T>` | every property optional | `{ readonly id?: number; title?: string; ... }` |
| `Mutable<T>` | removes `readonly` AND `?` from every property | `{ id: number; title: string; price: number; note: string }` |
| `Nullable<T>` | every property may also be `null` | `{ readonly id: number \| null; ... }` |
| `Getters<T>` | for each key `x` a method `getX(): T[x]` | `{ getId(): number; getTitle(): string; getPrice(): number; getNote(): string \| undefined }` |
| `PickByType<T, V>` | only the properties whose value type extends `V` | `PickByType<Product, number>` is `{ readonly id: number; price: number }` |

Also write `toGetters(obj)` that returns an object with real getter **functions** so `toGetters(product).getTitle()` works and is typed.

Press **Run** to see the output and **Check types** to run `tsc --noEmit`.
