# Index as key bug

The app renders the same list twice, side by side. Each row has a name, an uncontrolled **notes** input (typing is stored by the browser, not by React state) and a **Remove** button. A **Add to top** button prepends a new item.

## Your task
1. In both lists type a note in the row **Apple** (for example `hello`).
2. Click **Remove** on Apple in both lists. Predict what happens to your note.
3. Look at the console: which row was unmounted?
4. Fix the right-hand list so notes stay with their item. Then try **Add to top** and check again.

## What you should observe (solution)
| Action | Left list (`key={index}`) | Right list (`key={item.id}`) |
|---|---|---|
| Type `hello` in Apple, remove Apple | `hello` now sits next to **Banana** (wrong) | Apple and its note are gone, Banana's note is empty (correct) |
| Console | `Row unmounted: Cherry` (the last row was destroyed) | `Row unmounted: Apple` |
| Type in the top row, click Add to top | the note stays on the top row, which is now a new item | the note stays with its item, which moved down |
