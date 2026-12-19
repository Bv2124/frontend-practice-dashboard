# Symbol

What does this program print? Write your prediction first, then press **Run**.

```js
console.log("1.", Symbol("id") === Symbol("id"));

console.log("2.", Symbol.for("app") === Symbol.for("app"));

const id = Symbol("id");
const user = { name: "Ada", [id]: 123 };

console.log("3.", Object.keys(user));
console.log("4.", JSON.stringify(user));

console.log("5.", user[id]);
console.log("6.", Object.getOwnPropertySymbols(user).length);

console.log("7.", id.toString(), id.description);
console.log("8.", typeof id);

console.log("9.", Object.getOwnPropertySymbols(user));

try {
  console.log(id + "");
} catch (error) {
  console.log("10.", error.constructor.name);
}

const iterable = {
  *[Symbol.iterator]() {
    yield 1;
    yield 2;
  },
};
console.log("11.", [...iterable]);
```

Which of these lines would change if the symbol were a plain string key?
