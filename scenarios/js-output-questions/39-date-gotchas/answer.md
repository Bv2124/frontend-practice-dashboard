# Date gotchas

**`Date` has zero-based months, rolls over out-of-range values, is mutable, and compares by reference.** Most bugs come from those four things plus time zones.

## Analogy
A `Date` is a **shared wall calendar with a pencil**: anyone holding the same reference can change it (mutation), and two calendars that look identical are still two different calendars (`===`).

## Output
```
1. 2024-01-31T12:00:00.000Z
2. 0
3. 3 2024 31
4. 2024-03-02T12:00:00.000Z
5. 2024-01-01T00:00:00.000Z
6. 29
7. 2021-01-01T00:00:00.000Z
8. false false true true
9. 3000
10. NaN Invalid Date true
11. 1999
12. 2024-03-10T00:00:00.000Z
```

## Key points
- `getUTCMonth()` is `0` for January; `getUTCDay()` is `0` for Sunday (here `3` = Wednesday).
- `setUTCMonth(1)` on Jan 31 gives "Feb 31", which rolls over to Mar 2 in a leap year.
- `Date.UTC(2023, 12, 1)` (month 12) rolls over to January 2024; day `0` means the last day of the previous month.
- `b = a` copies the reference: mutating `b` also changes `a`. Copy with `new Date(a)`.
- `x === y` and `x == y` are `false` for two equal dates; compare `x.getTime() === y.getTime()` or `+x === +y`.
- Subtraction works on timestamps (`new Date(5000) - new Date(2000)` is `3000`), but `+` concatenates strings.
- An invalid date has `getTime()` of `NaN` and prints "Invalid Date".
- `Date.UTC(99, ...)` maps years 0 to 99 to 1900 to 1999.
- A date-only ISO string (`"2024-03-10"`) is parsed as UTC; a date-time string without `Z` is parsed as local time.
- `toString`, `toLocaleString` and the local getters (`getHours()`) depend on the machine time zone.

## What to say in the interview
"Dates are mutable, months start at zero, and out-of-range values roll over. I compare with `getTime()`, copy before mutating, and store UTC timestamps or ISO strings. Local getters depend on the machine time zone, so I use UTC methods in tests."

## Common mistakes
- Passing month `1` for January.
- Mutating a Date held in React state.
- Comparing dates with `===`.
- Parsing non-ISO date strings and getting browser-specific results.

## Common follow-up questions
- How would you get the last day of a month?
- What problem does the Temporal proposal solve?
