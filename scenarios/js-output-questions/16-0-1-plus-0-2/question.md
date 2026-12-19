# 0.1 + 0.2

What does this program print? Write your prediction first, then press **Run**.

```js
console.log("1. 0.1 + 0.2:", 0.1 + 0.2);
console.log("2. equals 0.3?", 0.1 + 0.2 === 0.3);
console.log("3. 0.1 * 3:", 0.1 * 3);
console.log("4. 0.1 + 0.7:", 0.1 + 0.7);

console.log("5. 0.5 + 0.25:", 0.5 + 0.25);

console.log("6. close enough:", Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);

const fixed = (0.1 + 0.2).toFixed(2);
console.log("7. toFixed:", fixed, typeof fixed);
console.log("8. 1.005.toFixed(2):", (1.005).toFixed(2));

console.log("9. cents:", (10 + 20) / 100);

console.log("10. max safe:", Number.MAX_SAFE_INTEGER);
console.log("11. past the limit:", Number.MAX_SAFE_INTEGER + 1 === Number.MAX_SAFE_INTEGER + 2);
console.log("12. BigInt is exact:", 9007199254740991n + 2n);
```

Predict each line and explain why `0.1 + 0.2` is not `0.3`, then say how you would compare decimals or handle money safely.
