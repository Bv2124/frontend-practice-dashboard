// TODO: before you press Run, write your prediction here as comments.
// Prediction for the var loop:
// Prediction for the let loop:

for (var i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log("var loop:", i);
  }, 0);
}

for (let j = 0; j < 3; j++) {
  setTimeout(function () {
    console.log("let loop:", j);
  }, 0);
}
