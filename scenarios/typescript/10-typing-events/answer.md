# Typing events

**React wraps DOM events in generic types such as `ChangeEvent<T>` and `FormEvent<T>`, where `T` is the element the handler is attached to.** The element type is what makes `e.target.value` or `e.currentTarget.form` typed correctly.

## Analogy
An event is a **delivery note**. The generic says *which kind of shop* sent it. A note from an input shop (`HTMLInputElement`) has a `value`; a note from a form shop has `elements`. Using the wrong shop type is like reading the wrong note.

## Key points
- Input, textarea and select: `React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>`.
- Form submit: `React.FormEvent<HTMLFormElement>`.
- Click: `React.MouseEvent<HTMLButtonElement>`. Keyboard: `React.KeyboardEvent<HTMLInputElement>`.
- Inline arrow functions get their event type by **inference**: do not annotate those.
- Extracted handlers need an explicit annotation (otherwise the parameter is implicit `any`, an error in strict mode).
- `e.currentTarget` is the element the handler is on (typed as `T`). `e.target` is whatever was actually hit and is only a generic `EventTarget` for many events.
- You can type the handler itself instead: `const onChange: React.ChangeEventHandler<HTMLInputElement> = (e) => ...`.

## What to say in the interview
"I type a handler with the React event generic for the element, for example `ChangeEvent<HTMLInputElement>`. For inline handlers I let inference do it, for extracted ones I annotate the parameter. I prefer `e.currentTarget` when I need the element the handler is attached to, because its type is exactly that element."

## Common mistakes
- Importing the DOM `Event` / `MouseEvent` instead of the React ones.
- Typing everything as `any` or `React.SyntheticEvent` and then casting `e.target as HTMLInputElement`.
- Forgetting `e.preventDefault()` on the form submit.
- Using a computed key `[name]` without typing the state, so `setForm` loses safety.

## Common follow-up questions
- Why is `e.target.value` available on `ChangeEvent<HTMLInputElement>` but not on a generic `MouseEvent`?
- How do you type a custom `onValueChange` prop?
- What is `React.ChangeEventHandler<T>`?
