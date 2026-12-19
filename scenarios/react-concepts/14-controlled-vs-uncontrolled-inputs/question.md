# Controlled vs uncontrolled inputs

A sign-up form with three fields shows both styles:

| Field | Style | How the value is read |
|---|---|---|
| **Name** | controlled | `useState` + `value` + `onChange` |
| **Email** | uncontrolled | `defaultValue` + a `ref` |
| **City** | uncontrolled | `name="city"` + `FormData` on submit |

The form shows a **render counter** and a live greeting for the name.

## Your task
1. Predict: you type 3 letters into **Name**, then 5 letters into **Email**. How many renders happen for each?
2. Implement `handleSubmit`: prevent the default, read all three values (state, ref, FormData) and show them.
3. Implement **Reset**: clear the controlled and uncontrolled inputs.
4. Add live validation to Name ("at least 3 characters"). Can you do that as easily for the uncontrolled Email?

## What you should observe (solution)
| Action | Renders badge |
|---|---|
| Page loads | `1` |
| Type `Ada` in Name | `4` (one render per keystroke) |
| Type 5 letters in Email or City | still `4` (the DOM holds the value, React is not involved) |
| Submit | `5` and a "Submitted" box with all three values |
| Reset | inputs cleared, greeting back to "stranger" |
