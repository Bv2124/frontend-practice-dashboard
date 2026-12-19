# async / await order

What does this program print? Write your prediction first, then press **Run**.

```js
async function async1() {
  console.log("2. async1 start");
  await async2();
  console.log("5. async1 end");
}

async function async2() {
  console.log("3. async2");
}

console.log("1. script start");

setTimeout(() => console.log("8. setTimeout"), 0);

async1();

new Promise((resolve) => {
  console.log("4. promise executor");
  resolve();
}).then(() => console.log("6. promise then"));

console.log("7. script end");
```

Predict the order of all 8 lines and explain what `await` does to the rest of the function.
