# Quiz app

Build a multiple-choice quiz that shows one question at a time and a score summary at the end.

## Requirements
1. Use the provided `questions` array (5 questions, 4 options each, `correct` is the index of the right option).
2. Show "Question 2 of 5", a progress bar and the question text with its options as **radio buttons**.
3. **Next** is disabled until an option is chosen. On the last question the button says **Finish**.
4. **Back** goes to the previous question and keeps the earlier answer selected. It is disabled on the first question.
5. After Finish show **"You scored X / 5"** and a review list: each question, the user's answer, the correct answer, and whether it was right.
6. **Restart** clears everything and returns to question 1.
7. The score is **derived** from the answers (no `score` state).
8. Accessibility: options are inside a `<fieldset>` with the question as `<legend>`; the progress bar uses `role="progressbar"` with `aria-valuenow`.

## Expected behaviour
| Action | Result |
|---|---|
| Open the app | "Question 1 of 5", Next disabled |
| Pick an option | Next becomes enabled |
| Click Next, then Back | the first answer is still selected |
| Answer all 5 correctly | "You scored 5 / 5" |
| Click Restart | back to question 1, no option selected |

## Acceptance checklist
- [ ] One question at a time with working radios
- [ ] Back keeps previous answers
- [ ] Final screen shows the correct score and a review
- [ ] Restart fully resets
- [ ] No `score` or `finished` stored in state
