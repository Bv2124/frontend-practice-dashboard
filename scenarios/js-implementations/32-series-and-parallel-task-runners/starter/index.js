// Implement series(tasks) and parallel(tasks), then run and read the labelled output.

async function series(tasks) {
  // TODO: run tasks one after another, collect the results in order
  return undefined;
}

async function parallel(tasks) {
  // TODO: start every task right away, resolve with results in input order
  return undefined;
}

// ---- demo (do not change) ----
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const events = [];
  const task = (name, ms) => async () => {
    events.push("start " + name);
    await sleep(ms);
    events.push("end " + name);
    return name;
  };

  const s = await series([task("A", 30), task("B", 10), task("C", 20)]);
  console.log("1. series results:", s && s.join(","));
  console.log("2. series events:", events.join(" | "));

  events.length = 0;
  const p = await parallel([task("A", 30), task("B", 10), task("C", 20)]);
  console.log("3. parallel results:", p && p.join(","));
  console.log("4. parallel events:", events.join(" | "));
}
main();
