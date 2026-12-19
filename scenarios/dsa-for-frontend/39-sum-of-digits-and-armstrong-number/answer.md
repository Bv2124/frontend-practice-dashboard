# Sum of digits and Armstrong number

**Peel digits off a number with `n % 10` (the last digit) and `Math.floor(n / 10)` (everything else).** An Armstrong number is one that equals the sum of its digits each raised to the number of digits.

## Analogy
Unstacking a tower of coins from the top: `% 10` looks at the top coin, `floor(n / 10)` removes it. You keep going until the tower is empty.

## Key points
- Last digit: `n % 10`. Remove last digit: `Math.floor(n / 10)`. Loop `while (n > 0)`.
- Use `Math.abs(n)` for the sum of digits so negatives work. In JavaScript `-123 % 10` is `-3`, which would give a wrong total.
- Armstrong needs the digit COUNT first, because the exponent is the count. 153 has 3 digits (cubes), 9474 has 4 (fourth powers).
- Use `**` for powers. `Math.pow` also works.
- 0 is a special case: the loop `while (n > 0)` never runs, so digit count would be 0. Treat `0` as having one digit.
- Armstrong numbers up to 10,000: 0 to 9, 153, 370, 371, 407, 1634, 8208, 9474.
- A string version (`String(n).split("")`) is shorter and fine, but shows less. The math version has no allocation.
- Time is O(d) where d = number of digits = about log10(n).

## What to say in the interview
"To read digits I use modulo and integer division by 10: `n % 10` is the last digit and `Math.floor(n / 10)` removes it. For the sum I loop until the number is zero, using the absolute value so negatives work. For an Armstrong number I first count the digits, then loop again adding each digit to the power of that count, and compare with the original. It is O(d) time and O(1) space. I treat 0 as a one digit number so it is not rejected by the loop."

## Common mistakes
- Forgetting `Math.floor`, which gives decimals and an endless loop.
- Using `%` on a negative number and getting negative digits.
- Using exponent 3 for every number (only right for 3 digit numbers).
- Mutating the original `n` and then comparing against it. Keep a copy.
- Not handling `0` (zero digits counted).

## Common follow-up questions
- All Armstrong numbers in a range?
- Digital root with a formula?
- Very large numbers with BigInt?
