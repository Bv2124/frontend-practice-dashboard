# [] + [], [] + {}, {} + []

What does this program print? Write your prediction first, then press **Run**.

```js
const show = (v) => typeof v + ":" + (typeof v === "string" ? '"' + v + '"' : String(v));

console.log("1. [] + []:", show([] + []));

console.log("2. [] + {}:", show([] + {}));

console.log("3. {} + []:", show({} + []));

console.log("4. eval statement:", show(eval("{} + []")));

console.log("5. [1,2] + [3]:", show([1, 2] + [3]));
console.log("6. [] + 1:", show([] + 1));

console.log("7. [] - 1:", show([] - 1));
console.log("8. +[] and +{}:", show(+[]), show(+{}));
```

Predict each line (the `show` helper prints the type and value). Explain the rule behind `+` and why `eval` gives a different answer for `{} + []`.
