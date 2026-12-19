# Profiler measurement

"The search box feels laggy." In an interview, the first step is **measure, do not guess**. This app has a search input, a `Sidebar` and a `Results` panel. Use the React `<Profiler>` to find out which part is slow, fix it, and prove the improvement with numbers.

## Requirements
1. Wrap `Sidebar` and `Results` each in its own `<Profiler>` (ids `"Sidebar"` and `"Results"`).
2. In `onRender`, record `{ id, phase, actualDuration }` into a `useRef` array. **No state updates inside `onRender`.** Also log each record with `console.log`.
3. A **Show report** button turns the records into a table: one row per id with `commits`, `last ms`, `avg ms`, `max ms`. A **Clear** button empties the records.
4. Measure first: type 5 letters, press Show report, note the numbers.
5. Fix the two problems you find:
   * `Sidebar` does not depend on the search text, but re-renders on every keystroke.
   * `Results` recomputes `expensiveStats(PRODUCTS)` (it does not depend on the search text) on every render.
6. Measure again: the `Sidebar` average and the `Results` average must drop clearly.

## Expected behaviour
| Step | Sidebar avg | Results avg |
|---|---|---|
| Before the fix, after typing 5 letters | about 25 ms | about 12 ms or more |
| After the fix | about 0 ms | a few ms (only the filtering) |

(Numbers depend on your machine. The point is the **ratio** before and after.)

## Notes
* `burn(ms)` and `expensiveStats` in `data.js` simulate expensive work. They are given.
* The Profiler only reports in development builds (it is stripped from the normal production build).
