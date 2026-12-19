# First non-repeating character

**The first non-repeating character is the earliest character in the string whose total count is exactly one.**
Count first, then scan again in the original order.

## Analogy
A queue at a ticket counter. After you note how many times each person appears, you walk the queue from the front and pick the first person who showed up only once.

## Key points
- You cannot decide while reading once, because a later duplicate can cancel an earlier candidate.
- Pass 1 builds a frequency Map. Pass 2 walks the original string and returns the first count of 1.
- Order comes from the original string, not from the Map.
- Return `null` for no answer. Empty string is a valid input.
- Time O(n), space O(k).

## What to say in the interview
I count every character with a Map in one pass. Then I scan the string again in its original order and return the first character whose count is 1. If none is found I return null. That is two linear passes, so O(n) time and O(k) space.

## Common mistakes
- Using `indexOf` and `lastIndexOf` for every character: simple but O(n squared).
- Returning the first character of the Map with count 1 when the Map was built in another order.
- Returning an empty string or `-1` inconsistently when nothing is found.
- Splitting emoji by using index loops over UTF-16 units.

## Common follow-up questions
- Can you do it in one pass? What data structure would help?
- How would the solution change for a stream of characters where you must answer after each one?
- Return the index instead of the character: what changes?
- What if the input is only lower case letters (array of 26)?
