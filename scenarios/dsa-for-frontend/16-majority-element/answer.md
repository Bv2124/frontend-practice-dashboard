# Majority element

**The majority element is the value that occurs more than half the time.**
Boyer-Moore voting finds the only possible candidate in one pass, because a majority cannot be cancelled out by the others.

## Analogy
An election where every vote for someone else cancels one vote for the current leader. A real majority winner still has votes left after all the cancelling.

## Key points
- Map count: O(n) time, O(n) space. Easy to explain.
- Sort and take the middle: O(n log n).
- Boyer-Moore: candidate + count. Equal: count++. Different: count--. At 0 take a new candidate.
- If a majority exists, it is the final candidate. If not, the candidate is meaningless, so verify with a second pass.
- Exactly half is NOT a majority.

## What to say in the interview
I use Boyer-Moore voting. I keep a candidate and a count: the same value increments, a different value decrements, and when the count reaches zero I take the current value as the new candidate. A true majority survives the cancelling. Since a majority is not guaranteed here, I make a second pass to count the candidate and return null if it does not exceed n over two. That is O(n) time and O(1) space.

## Common mistakes
- Returning the candidate without verifying when no majority is guaranteed.
- Using `>=` half instead of strictly more than half.
- Using an object as the counter and having number keys turned into strings.
- Sorting the input array in place and mutating it.

## Common follow-up questions
- Why does Boyer-Moore voting work? What does the count represent?
- When do you need the second verification pass?
- How would you find all elements that appear more than n / 3 times?
- How would you solve it if the data is a stream and you cannot store it?
