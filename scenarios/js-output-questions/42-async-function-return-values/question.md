# async function return values

What does this program print? Write your prediction first, then press **Run**.

```js
async function a() {
  return 1;
}
async function b() {
  return Promise.resolve(2);
}
async function c() {
  throw new Error("c failed");
}
async function d() {}

console.log("1.", a() instanceof Promise);
console.log("2.", a());
console.log("3.", b());
console.log("4.", d());

async function main() {
  console.log("5.", await Promise.all([a(), b(), d()]));

  try {
    await c();
  } catch (error) {
    console.log("6.", error.message);
  }

  async function withoutAwait() {
    try {
      return c();
    } catch {
      return "caught locally";
    }
  }
  async function withAwait() {
    try {
      return await c();
    } catch {
      return "caught locally";
    }
  }
  console.log("7.", await withoutAwait().catch((error) => "rejected outside: " + error.message));
  console.log("8.", await withAwait());

  async function order() {
    console.log("9. inside, before await");
    await null;
    console.log("11. inside, after await");
  }
  const pending = order();
  console.log("10. after calling order()");
  await pending;
}

main().then(() => console.log("12. done"));
```

Explain what each async function returns, and why the two `try/catch` functions behave differently.
