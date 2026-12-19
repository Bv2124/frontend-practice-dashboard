# var in a loop with setTimeout

What does this program print? Write your prediction first, then press **Run**.

```js
for (var i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log("var loop:", i);
  }, 0);
}

for (let j = 0; j < 3; j++) {
  setTimeout(function () {
    console.log("let loop:", j);
  }, 0);
}
```

Explain **why** the two loops behave differently.
