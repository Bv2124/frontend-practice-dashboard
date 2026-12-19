interface Product {
  readonly id: number;
  title: string;
  price: number;
  note?: string;
}

// TODO 1: MyPartial<T> = every property optional.  { [K in keyof T]?: T[K] }
type MyPartial<T> = T;

// TODO 2: Mutable<T> = remove readonly and ? from every property.
// Use the minus modifiers:  { -readonly [K in keyof T]-?: T[K] }
type Mutable<T> = T;

// TODO 3: Nullable<T> = every property can also be null.
type Nullable<T> = T;

// TODO 4: Getters<T> = for each key x a method getX(): T[x].
// Hint: { [K in keyof T as `get${Capitalize<K & string>}`]: () => T[K] }
type Getters<T> = T;

// TODO 5: PickByType<T, V> = only keys whose value type extends V.
// Hint: remap non-matching keys to never:  as T[K] extends V ? K : never
type PickByType<T, V> = T;

// TODO 6: build the getter functions at runtime. Capitalise each key and return a function.
function toGetters<T extends object>(obj: T): Getters<T> {
  return {} as Getters<T>;
}

const draft: MyPartial<Product> = { title: "Mug" };
const editable: Mutable<Product> = { id: 1, title: "Mug", price: 9, note: "blue" };
editable.id = 2; // allowed once readonly is removed
const maybe: Nullable<Product> = { id: 1, title: null, price: 9, note: null };
const numbers: PickByType<Product, number> = { id: 1, price: 9 };
const product: Product = { id: 7, title: "Lamp", price: 30 };
const getters = toGetters(product) as any;

console.log("1. partial:", draft);
console.log("2. mutable id changed:", editable.id);
console.log("3. nullable:", maybe);
console.log("4. only numbers:", numbers);
console.log("5. getters:", Object.keys(getters), getters.getTitle?.());

export {};
