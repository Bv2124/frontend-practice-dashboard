# FizzBuzz

**FizzBuzz replaces numbers by words depending on divisibility by 3 and 5.**
It is a basic screening question: loops, the remainder operator and the order of conditions.

## Analogy
A counting game where you clap on multiples of 3, stomp on multiples of 5 and do both on multiples of 15.

## Key points
- `i % 3 === 0` tests divisibility.
- Check 15 (or both) before 3 and 5, otherwise 15 prints only 'Fizz'.
- String building version: `let out = ''; if (i % 3 === 0) out += 'Fizz'; if (i % 5 === 0) out += 'Buzz'; out || String(i)`.
- The string version scales to more rules without new combined branches.
- Return an array so the function is easy to test (printing is a side effect).

## What to say in the interview
I loop from 1 to n. For each number I start with an empty string, append Fizz if it is divisible by 3 and Buzz if it is divisible by 5, and fall back to the number as a string if nothing was appended. That handles FizzBuzz for 15 without a special branch, and it is easy to extend with more rules. It runs in O(n).

## Common mistakes
- Checking `% 3` before `% 15`, so 15 becomes 'Fizz'.
- Returning numbers instead of strings for the plain case.
- Looping from 0 (0 is divisible by everything).
- Using `console.log` in the function instead of returning the values.

## Common follow-up questions
- How would you make the rules configurable, for example [[3, 'Fizz'], [5, 'Buzz'], [7, 'Bazz']]?
- How would you avoid the modulo operator?
- Why does the order of the if checks matter?
- How would you write it as a generator for very large n?
