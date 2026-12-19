# ["1","2","3"].map(parseInt)

What does this program print? Write your prediction first, then press **Run**.

```js
console.log("1.", ["1", "2", "3"].map(parseInt));

console.log("2.", ["1", "2", "3"].map(Number));

console.log("3.", ["1", "2", "3"].map((s) => parseInt(s, 10)));

console.log("4.", ["10", "10", "10"].map(parseInt));

console.log("5.", ["1", "7", "11"].map(parseInt));

console.log(
  "6.",
  ["a", "b"].map(function () {
    return arguments.length;
  })
);
```

Walk through each call to `parseInt` and say which arguments it receives.
