# Multi-step form wizard

**A wizard is one form split into pages: a `step` number and one shared `data` object living in the parent.** Each step validates only its own fields before allowing Next.

## Analogy
Think of an **airport check-in**: desk one checks your passport, desk two your baggage, desk three your seat. You cannot move on until the current desk is happy, and the desks all write onto the same boarding card (`data`) you carry with you.

## Key points
- State: `step` (index) and `data` (all fields). The parent owns both, so unmounting a step never loses answers.
- `validateStep(step, data)` is pure and returns errors for that step only.
- `attempted` flag controls when errors show; reset it on step change.
- Navigation uses clamped, functional updates: `setStep((s) => s + 1)`.
- Derived values (plan price, summary text) come from `data` at render time, not stored separately.
- Accessibility: `aria-current="step"` on the indicator, real `<fieldset>` + `<legend>` for radios, real `<button type="button">` for navigation.
- Last step is a real `<form>` submit, so Enter works and the semantics are correct.

## What to say in the interview
"I keep the current step and all form data in the wizard component so going back never loses input. Each step has a pure validate function and Next is blocked until it passes. Errors are shown only after the user tried to continue. The steps themselves are dumb components that get data and a change handler. For persistence I would sync data to sessionStorage, and for deep links I would move step into the URL."

## Common mistakes
- Storing each step's data inside the step component, which loses it on unmount.
- Letting the user skip ahead because Next does not validate.
- Showing errors on first render of a step.
- `<button>` without `type="button"` inside a `<form>` submitting by accident.
- Swapping a `type="button"` Next for a `type="submit"` Submit in the same spot without a `key`: React reuses the DOM node and the very same click can submit the form.
- Mutating `data` (`data.name = ...`) instead of copying.

## Common follow-up questions
- How do you persist progress across refresh?
- How do you let users jump back to completed steps only?
- How would you put the step in the URL?
