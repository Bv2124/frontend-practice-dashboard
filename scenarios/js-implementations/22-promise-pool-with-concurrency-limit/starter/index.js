// Implement promisePool(tasks, limit), then run and read the labelled output.

async function promisePool(tasks, limit) {
  // TODO: start `limit` workers that share a `next` index
  // TODO: each worker runs tasks[next++](), stores results[index], repeats until done
  return undefined;
}

// ---- demo (do not change) ----
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  let running = 0;
  let maxRunning = 0;
  const makeTask = (value, ms) => async () => {
    running++;
    maxRunning = Math.max(maxRunning, running);
    await sleep(ms);
    running--;
    return value;
  };

  const tasks = [makeTask("a", 30), makeTask("b", 10), makeTask("c", 10), makeTask("d", 10), makeTask("e", 10)];
  const results = await promisePool(tasks, 2);
  console.log("1. results in order:", results && results.join(","));
  console.log("2. max running at once:", maxRunning);
}
main();
