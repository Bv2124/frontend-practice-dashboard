# Promise error handling (then / catch / finally)

What does this program print? Write your prediction first, then press **Run**.

```js
async function main() {
  await Promise.reject(new Error("boom"))
    .then(() => console.log("1. skipped, never printed"))
    .catch((e) => {
      console.log("2. caught:", e.message);
      return "recovered";
    })
    .then((v) => {
      console.log("3. then after catch:", v);
      return v;
    })
    .finally(() => {
      console.log("4. finally runs");
      return "ignored";
    })
    .then((v) => console.log("5. value after finally:", v));

  await Promise.resolve("ok")
    .finally(() => {
      throw new Error("from finally");
    })
    .then(
      () => console.log("never printed"),
      (e) => console.log("6. rejected by finally:", e.message)
    );

  await Promise.resolve(1)
    .then(
      () => {
        throw new Error("in then");
      },
      () => console.log("never printed")
    )
    .catch((e) => console.log("7. catch gets:", e.message));

  await new Promise(() => {
    throw new Error("executor");
  }).catch((e) => console.log("8. executor error:", e.message));

  await Promise.reject(new Error("x"))
    .catch(() => {})
    .then((v) => console.log("9. value:", v));
}

main();
```

Predict every line. Pay attention to what `catch` and `finally` pass to the next `then`.
