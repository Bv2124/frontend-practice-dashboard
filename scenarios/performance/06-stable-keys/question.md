# Stable keys

A list of tasks lets you type a note in an input on each row. There are buttons to **add a task at the top**, **reverse** the list and **remove the first task**.

The list uses `key={index}`, and it behaves wrongly: after you add a task at the top, the notes you typed appear on the **wrong rows**. Fix it.

## Requirements
1. Every task has a permanent, unique `id` created **when the task is created** (not during render).
2. Use that `id` as the React `key`.
3. After the fix, a note typed in a row stays with its own task when you add, reverse or remove rows.
4. The console logs `mounted <id>` when a row mounts. After the fix, adding one task mounts exactly **one** row (not the whole list).
5. Do not store the notes in React state: the input stays uncontrolled on purpose, so you can see which component instance React reused.

## Steps to reproduce the bug (starter)
1. Type `AAA` in the first row (Buy milk).
2. Click **Add task at top**.
3. `AAA` is now on the new first row, not next to "Buy milk".

## Expected behaviour (solution)
| Action | Result |
|---|---|
| Type `AAA` on "Buy milk", click **Add task at top** | `AAA` stays next to "Buy milk" |
| Click **Reverse** | each note moves with its task |
| Click **Remove first** | only that row disappears, other notes unchanged |
