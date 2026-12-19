// Implement chunk(array, size), then run and read the labelled output.

function chunk(array, size = 1) {
  // TODO: throw a RangeError if size is not a positive integer
  // TODO: loop by `size` and push array.slice(i, i + size)
  return undefined;
}

// ---- demo (do not change) ----
console.log("1. uneven:", JSON.stringify(chunk([1, 2, 3, 4, 5], 2)));
console.log("2. exact:", JSON.stringify(chunk([1, 2, 3], 3)));
console.log("3. empty:", JSON.stringify(chunk([], 2)));
console.log("4. default size:", JSON.stringify(chunk([1, 2, 3])));
try {
  chunk([1, 2], 0);
  console.log("5. size 0: no error thrown");
} catch (err) {
  console.log("5. size 0:", err.name);
}
