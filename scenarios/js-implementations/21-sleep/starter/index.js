// Implement sleep(ms) and timeout(promise, ms), then run and read the labelled output.

function sleep(ms) {
  // TODO: return a promise that resolves after ms milliseconds
  return undefined;
}

function timeout(promise, ms) {
  // TODO: race the promise against a timer that rejects with Error("timeout")
  return undefined;
}

// ---- demo (do not change) ----
async function main() {
  const start = Date.now();
  await sleep(50);
  console.log("1. slept at least 45 ms:", Date.now() - start >= 45);

  console.log("2. resolves with:", await sleep(5));

  try {
    console.log("3. fast promise:", await timeout(sleep(10).then(() => "fast"), 100));
    await timeout(sleep(100), 10);
  } catch (err) {
    console.log("4. slow promise rejected:", err && err.message);
  }
}
main();
