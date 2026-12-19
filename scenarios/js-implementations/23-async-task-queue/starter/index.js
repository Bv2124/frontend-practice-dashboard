// Implement TaskQueue, then run and read the labelled output.

class TaskQueue {
  constructor(concurrency = 1) {
    // TODO: store concurrency, a waiting array and a running counter
  }

  add(task) {
    // TODO: return a promise for this task's result, push the job, start the pump
    return undefined;
  }

  onIdle() {
    // TODO: resolve when nothing is running and nothing is waiting
    return undefined;
  }
}

// ---- demo (do not change) ----
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const q = new TaskQueue(1);
  const log = [];
  const job = (name, ms) => async () => {
    log.push("start " + name);
    await sleep(ms);
    log.push("end " + name);
    return name;
  };
  q.add && q.add(job("A", 20));
  q.add && q.add(job("B", 5));
  console.log("1. add returns a promise:", q.add && q.add(job("C", 5)) instanceof Promise);
  q.onIdle && (await q.onIdle());
  console.log("2. log:", log.join(" | "));
}
main();
