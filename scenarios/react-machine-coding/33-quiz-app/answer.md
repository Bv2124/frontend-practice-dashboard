# Quiz app

**A quiz is a small state machine: a current index and a list of answers.** The score, the progress and whether the quiz is finished are all derived from those two values.

## Analogy
Think of an **exam paper with an answer sheet**. The sheet only records what you ticked. The marker (the score) works it out at the end by comparing the sheet with the answer key. Nobody keeps a running total on the side.

## Key points
- State: `current` (number) and `answers` (array, one slot per question, `null` = unanswered).
- Derived values: `score`, `finished` (`current === questions.length`), progress percentage. No extra state, nothing can drift out of sync.
- Update one answer immutably: `answers.map((a, i) => (i === current ? choice : a))`.
- Radios are **controlled**: `checked={answers[current] === i}`. That is why Back shows the earlier choice.
- Keep the questions in a separate data module. Components stay generic and easy to test.
- Use a `<fieldset>` and `<legend>`, so a screen reader announces the question together with the options.
- Disable Next until answered. This is validation by UI state, simpler than showing an error.
- If asked about scaling: `useReducer` with actions `ANSWER`, `NEXT`, `BACK`, `RESTART` is a natural next step.

## What to say in the interview
"I keep two pieces of state, the current index and an answers array. The score, the finished flag and the progress bar are derived on each render. Radios are controlled from the answers array, so going back restores the previous choice. At the end I show the score with a review list. If requirements grew I would move to `useReducer` with ANSWER, NEXT, BACK and RESTART actions."

## Common mistakes
- Storing `score` in state and incrementing it on click. Going Back and changing an answer then double counts.
- Mutating the answers array (`answers[current] = i`).
- Forgetting that `0` is a valid answer index, then using `if (answer)` instead of `answer !== null`.
- Not resetting both `current` and `answers` on restart.
- Uncontrolled radios that lose their selection when you navigate.

## Common follow-up questions
- How would you add a timer for each question?
- How would you fetch questions from an API?
- How would you shuffle options safely?
- How would you persist progress in `localStorage`?
