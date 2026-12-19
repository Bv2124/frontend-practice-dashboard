# delete and the in operator

What does this program print? Write your prediction first, then press **Run**.

```js
const obj = { a: 1, b: undefined };

console.log("1. 'b' in obj:", "b" in obj, "| value is undefined:", obj.b === undefined);
console.log("2. 'c' in obj:", "c" in obj);

console.log("3. 'toString' in obj:", "toString" in obj);
console.log("4. hasOwn toString:", Object.hasOwn(obj, "toString"));

console.log("5. delete obj.a:", delete obj.a, "| 'a' in obj:", "a" in obj);
console.log("6. delete missing key:", delete obj.nothing);

const child = Object.create({ inherited: "from parent" });
delete child.inherited;
console.log("7. still there:", child.inherited);

const arr = [1, 2, 3];
delete arr[1];
console.log("8. array:", arr.join(","), "| length:", arr.length, "| 1 in arr:", 1 in arr);

console.log("9. in on arrays:", 3 in [10, 20, 30], 2 in [10, 20, 30]);

const locked = {};
Object.defineProperty(locked, "id", { value: 1, configurable: false });
console.log("10. delete locked.id:", delete locked.id, "| id:", locked.id);
```

Predict each line. Pay attention to inherited properties, `undefined` values and what `delete` does to arrays.
