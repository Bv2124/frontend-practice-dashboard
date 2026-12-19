# == coercion table

What does this program print? Write your prediction first, then press **Run**.

```js
const rows = [
  ["1 == '1'", 1 == "1"],
  ["0 == ''", 0 == ""],
  ["0 == '0'", 0 == "0"],
  ["'' == '0'", "" == "0"],
  ["null == undefined", null == undefined],
  ["null == 0", null == 0],
  ["null >= 0", null >= 0],
  ["NaN == NaN", NaN == NaN],
  ["false == 'false'", false == "false"],
  ["[] == false", [] == false],
  ["[] == ![]", [] == ![]],
  ["[1] == 1", [1] == 1],
  ["({}) == '[object Object]'", {} == "[object Object]"],
];

rows.forEach(([label, result], index) => {
  console.log(index + 1 + ". " + label + " -> " + result);
});

console.log("14. 1 === '1' ->", 1 === "1");
console.log("15. x == null for undefined ->", undefined == null);
```

Predict `true` or `false` for every row. Then say which rule of `==` decided each one, and which operator you would use in real code.
