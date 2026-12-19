# react-hook-form + zod

**react-hook-form (RHF) manages form state with uncontrolled inputs, and zod describes the rules as a schema.** The resolver connects them: one schema is the single source of truth for validation and error messages.

## Analogy
RHF is a **receptionist** who collects the visitor forms without interrupting you at every keystroke. The zod schema is the **checklist** the receptionist holds. Only when someone hands in the form (or leaves a field) does she check it and tell the visitor exactly what is missing.

## Key points
- `useForm({ resolver: zodResolver(schema), defaultValues, mode })` returns `register`, `handleSubmit`, `formState`, `setError`, `reset`, `watch`...
- `register("name")` returns `{ name, onChange, onBlur, ref }`. Inputs stay **uncontrolled**, so typing does not re-render the whole form.
- `handleSubmit(onValid)` runs the resolver first. `onValid` is called only with valid, typed data.
- `formState.errors.field?.message` is the string from the schema. `isSubmitting` is true while an async `onValid` is pending.
- Number inputs: `register("age", { valueAsNumber: true })`. Checkbox: `register("terms")` gives a boolean.
- Cross field rules belong on the object: `.refine(..., { path: ["confirm"] })` puts the error on the right field.
- Always **set `defaultValues`** so inputs start controlled by RHF and `reset()` knows where to go back to.
- **Server errors** are not part of the schema. Use `setError("email", { type: "server", message })`.
- `mode`: `onSubmit` (default), `onBlur`, `onChange`, `onTouched` (first on blur, then on change).
- In TypeScript use `type FormValues = z.infer<typeof schema>`: one definition for runtime and types.
- Use `Controller` only for controlled UI library components (custom selects, date pickers).

## What to say in the interview
"I define the rules once in a zod schema and connect it with zodResolver, so validation, messages and TypeScript types come from one place. React Hook Form keeps inputs uncontrolled, so large forms stay fast. I show messages from formState.errors, disable the button with isSubmitting, and map server side errors back onto fields with setError. The server must validate again, because client validation is only a convenience."

## Common mistakes
- Forgetting `valueAsNumber`, so `"18"` (string) fails `z.number()`.
- Putting the confirm password check on the field itself. It cannot see the other field. Use `.refine` on the object with a `path`.
- No `defaultValues`: React warns about uncontrolled to controlled switching and `reset()` clears to `undefined`.
- Spreading a controlled value (`value=...`) onto a registered input.
- Trusting client validation only. Anyone can post to your API without the form.
- Logging or displaying passwords.

## Common follow-up questions
- register vs Controller vs useController?
- How do you validate asynchronously (is this username free)?
- How do you build a multi step form with RHF?
- How does `useFormContext` help with large nested forms?
