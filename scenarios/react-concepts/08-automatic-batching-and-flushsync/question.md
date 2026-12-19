# Automatic batching and flushSync

`App` has three state values `a`, `b`, `c` and a **renders** counter. Buttons update them in different ways. Open the console panel: each render logs a numbered line.

## Your task
1. Predict how many renders each button causes, then click and compare with the `renders` badge.
   * **3 setters in an event handler**
   * **3 setters in a setTimeout**
   * **3 setters after an await**
   * **3 setters, each wrapped in flushSync**
2. The **Read DOM right after setState** button logs what the DOM shows right after calling the setter. Predict the output.
3. Implement **Read DOM after flushSync** with `flushSync` from `react-dom` so the log shows the *new* value.

## What you should observe (solution)
| Button | Renders added | Why |
|---|---|---|
| 3 setters in an event handler | `1` | batched |
| 3 setters in a setTimeout | `1` | React 18 batches everywhere (React 17 would give 3) |
| 3 setters after an await | `1` | same |
| 3 setters, each in flushSync | `3` | flushSync renders immediately |
| Read DOM right after setState | logs the **old** value | state is a snapshot, DOM not updated yet |
| Read DOM after flushSync | logs the **new** value | DOM was updated synchronously |
