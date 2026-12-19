# finally return override

What does this program print? Write your prediction first, then press **Run**.

```js
function f1() {
  try {
    return "try";
  } finally {
    console.log("1. finally runs");
  }
}
console.log("2.", f1());

function f2() {
  try {
    return "try";
  } finally {
    return "finally";
  }
}
console.log("3.", f2());

function f3() {
  try {
    throw new Error("lost");
  } finally {
    return "swallowed";
  }
}
console.log("4.", f3());

function f4() {
  let x = 1;
  try {
    return x;
  } finally {
    x = 2;
  }
}
console.log("5.", f4());

function f5() {
  const o = { n: 1 };
  try {
    return o;
  } finally {
    o.n = 2;
  }
}
console.log("6.", f5());

function f6() {
  for (let i = 0; i < 3; i++) {
    try {
      continue;
    } finally {
      console.log("7. finally for i =", i);
    }
  }
}
f6();

function f7() {
  try {
    return "ok";
  } finally {
    throw new Error("from finally");
  }
}
try {
  f7();
} catch (error) {
  console.log("8.", error.message);
}

function f8() {
  try {
    throw new Error("a");
  } catch {
    throw new Error("b");
  } finally {
    return "finally wins";
  }
}
console.log("9.", f8());

Promise.resolve("value")
  .finally(() => "ignored")
  .then((value) => {
    console.log("10.", value);
    return Promise.resolve("x").finally(() => {
      throw new Error("finally threw");
    });
  })
  .catch((error) => console.log("11.", error.message));
```

For each function, say which value wins: the `try` return, the `finally` return, or the error.
