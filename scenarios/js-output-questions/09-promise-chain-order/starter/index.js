// TODO: write your prediction first. Add it here as comments, then press Run.
// Prediction:

const log = (msg) => console.log(msg);

const part1 = Promise.all([
  Promise.resolve()
    .then(() => log("1. A1"))
    .then(() => log("2. A2"))
    .then(() => log("3. A3")),
  Promise.resolve()
    .then(() => log("4. B1"))
    .then(() => log("5. B2")),
]);
log("6. sync end of part 1");

part1
  .then(() => {
    log("--- part 2: returning a promise is slower ---");
    return Promise.all([
      Promise.resolve()
        .then(() => {
          log("7. p1 a");
          return Promise.resolve("value");
        })
        .then(() => log("8. p1 b")),
      Promise.resolve()
        .then(() => log("9. p2 a"))
        .then(() => log("10. p2 b"))
        .then(() => log("11. p2 c"))
        .then(() => log("12. p2 d")),
    ]);
  })
  .then(() => {
    log("--- part 3: non-function argument ---");
    return Promise.resolve(1)
      .then(2)
      .then((value) => log("13. value is still " + value));
  });
