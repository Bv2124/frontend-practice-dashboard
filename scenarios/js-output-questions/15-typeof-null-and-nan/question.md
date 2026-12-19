# typeof null and NaN

What does this program print? Write your prediction first, then press **Run**.

```js
console.log("1. typeof null:", typeof null);
console.log("2. typeof undefined:", typeof undefined);
console.log("3. typeof NaN:", typeof NaN);
console.log("4. typeof []:", typeof []);
console.log("5. typeof class:", typeof class A {});
console.log("6. typeof notDeclared:", typeof notDeclared);
console.log("7. typeof typeof 1:", typeof typeof 1);

console.log("8. NaN === NaN:", NaN === NaN);
console.log("9. 0 / 0:", 0 / 0, "and", "abc" * 2);

console.log("10. isNaN('abc'):", isNaN("abc"));
console.log("11. Number.isNaN('abc'):", Number.isNaN("abc"));
console.log("12. Number.isNaN(NaN):", Number.isNaN(NaN), "| Object.is:", Object.is(NaN, NaN));

console.log("13. includes vs indexOf:", [NaN].includes(NaN), [NaN].indexOf(NaN));

const value = null;
console.log("14. is null:", value === null, "| is array:", Array.isArray([]));
console.log("15. is object (wrong):", typeof value === "object");
```

Predict each line. Which checks would you write in real code to detect `null`, `NaN` and arrays?
