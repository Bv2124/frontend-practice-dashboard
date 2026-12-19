# Group anagrams

**Group anagrams puts words made of the same letters into the same bucket.**
The bucket label (the key) is the word with its letters sorted, which is identical for all anagrams.

## Analogy
Sorting mail by a canonical address: no matter how the street name is scrambled, once the letters are sorted it points to the same mailbox.

## Key points
- Key = `[...word].sort().join('')`. Anagrams always give the same key.
- Map from key to array of words. Append each word to its bucket.
- Return `[...map.values()]`. Map keeps insertion order, so the output is deterministic.
- Alternative key: count of each letter (for a to z), O(k) per word.
- Brute force compares every pair with an anagram check: O(n squared * k).

## What to say in the interview
For each word I build a key by sorting its letters, because anagrams produce the same key. I store the words in a Map from key to list. At the end I return the map's values. Sorting each word costs k log k, so the total is O(n * k log k). If the alphabet is small I could use letter counts as the key to get O(n * k).

## Common mistakes
- Using the word itself as the key.
- Using a plain object and hitting keys like `constructor` or `__proto__` (use a Map).
- Calling `sort()` on a string. Split it first.
- Mutating the input array or forgetting the empty string case.

## Common follow-up questions
- How would you build the key in O(k) instead of O(k log k)? (count of each letter)
- What is the time complexity in terms of n words and k average length?
- How would you handle upper case letters or non letters?
- Why is a Map safer than a plain object here?
