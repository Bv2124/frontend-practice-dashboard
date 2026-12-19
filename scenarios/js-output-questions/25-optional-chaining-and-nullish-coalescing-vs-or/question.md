# ?. and ?? vs ||

What does this program print? Write your prediction first, then press **Run**.

```js
const user = { name: "Ada", profile: null, count: 0, label: "", active: false };

console.log("1.", user.profile?.city);
console.log("2.", user.address?.street);

console.log("3.", user.count || 10);
console.log("4.", user.count ?? 10);

console.log("5.", user.label || "n/a");
console.log("6.", JSON.stringify(user.label ?? "n/a"));

console.log("7.", user.active ?? true);

console.log("8.", user.greet?.());

let hits = 0;
const nothing = null;
nothing?.[hits++];
console.log("9. hits:", hits);

console.log("10.", NaN ?? 5, NaN || 5);
```

Which lines would give a **wrong** result if you used `||` instead of `??`?
