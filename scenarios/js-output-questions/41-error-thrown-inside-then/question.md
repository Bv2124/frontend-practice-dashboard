# Error thrown inside .then

What does this program print? Write your prediction first, then press **Run**.

```js
async function main() {
  await Promise.resolve("start")
    .then((value) => {
      console.log("2. first then got", value);
      throw new Error("boom");
    })
    .then(() => {
      console.log("never printed");
    })
    .catch((error) => {
      console.log("3. caught:", error.message);
      return "recovered";
    })
    .then((value) => {
      console.log("4. next then got", value);
    })
    .finally(() => {
      console.log("5. finally");
    });

  await Promise.resolve()
    .then(() => {
      throw new Error("first");
    })
    .catch((error) => {
      throw new Error("rethrown after " + error.message);
    })
    .catch((error) => console.log("6.", error.message));

  await Promise.resolve(1)
    .then(
      () => {
        throw new Error("from fulfilled handler");
      },
      () => console.log("not called")
    )
    .catch((error) => console.log("7. outer catch:", error.message));

  await new Promise(() => {
    throw new Error("executor error");
  }).catch((error) => console.log("8.", error.message));
}

console.log("1. sync start");
main().then(() => console.log("9. all done"));
```

Which `.then` callbacks are skipped, and which handler catches each error?
