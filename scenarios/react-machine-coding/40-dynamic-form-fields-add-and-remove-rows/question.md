# Dynamic form fields (add and remove rows)

Build an "Invite teammates" form where the user can add and remove rows, each with a **name** and an **email**.

## Requirements
1. Start with **one** empty row. Each row has a labelled Name input, a labelled Email input and a **Remove** button.
2. **Add teammate** appends an empty row. Allow at most **5** rows (disable the button at 5 and show "Maximum reached").
3. **Remove** deletes that row only. It is disabled when only one row is left.
4. Typing in a row updates only that row. Existing text in other rows must stay put when a row is added or removed.
5. On **Submit** validate every row:
   - name is required (after trim)
   - email must look like an email (`something@something.tld`)
   Show the error under the offending input. If everything is valid show the submitted data as formatted JSON (`JSON.stringify(data, null, 2)`) and trim values.
6. Fixing a field clears its error on the next submit (errors are derived from validation, not hand edited).
7. Use stable ids as keys. No state mutation.
8. Accessibility: each input has a `<label>` (include the row number), invalid inputs have `aria-invalid` and `aria-describedby` pointing to the error text.

## Expected behaviour
| Action | Result |
|---|---|
| Click Add twice | three rows |
| Type "Ann" in row 1, remove row 2 | row 1 still shows "Ann" |
| Submit with an empty name | "Name is required" under that input |
| Submit with `bob@` | "Enter a valid email" |
| Submit valid data | JSON preview of the rows |

## Acceptance checklist
- [ ] Add (max 5) and Remove (min 1) work
- [ ] Row state is preserved correctly after removal (stable keys)
- [ ] Validation per row with messages
- [ ] Valid submit shows the trimmed JSON
- [ ] Labels, `aria-invalid` and `aria-describedby`
