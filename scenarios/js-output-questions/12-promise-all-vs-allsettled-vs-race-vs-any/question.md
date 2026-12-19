# Promise.all vs allSettled vs race vs any

What does this program print? Write your prediction first, then press **Run**.

```js
const ok = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const fail = (ms, message) =>
  new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms));

async function main() {
  const all = await Promise.all([ok(40, "slow"), ok(10, "fast"), 3]);
  console.log("1. all:", all.join(","));

  try {
    await Promise.all([ok(40, "slow"), fail(10, "bad")]);
  } catch (e) {
    console.log("2. all rejects:", e.message);
  }

  const settled = await Promise.allSettled([ok(10, "fine"), fail(20, "nope")]);
  console.log(
    "3. allSettled:",
    settled.map((r) => r.status + ":" + (r.status === "fulfilled" ? r.value : r.reason.message)).join(" | ")
  );

  console.log("4. race value:", await Promise.race([ok(40, "slow"), ok(10, "fast")]));
  try {
    await Promise.race([fail(10, "failed first"), ok(40, "too late")]);
  } catch (e) {
    console.log("5. race rejects:", e.message);
  }

  console.log("6. any:", await Promise.any([fail(10, "f1"), ok(40, "winner"), fail(20, "f2")]));

  try {
    await Promise.any([fail(10, "f1"), fail(20, "f2")]);
  } catch (e) {
    console.log("7.", e.name, e.errors.map((x) => x.message).join(","));
  }
}

main();
```

Predict each line. Say which combinator you would choose for: all results needed, never fail, fastest wins, first success wins.
