/**
 * WHAT:  A signup form built with react-hook-form for form state and zod for validation rules.
 * WHY:   Forms are in almost every interview. They want to see schema based validation,
 *        good error UX, accessible markup and the difference between client and server errors.
 * HOW:
 *   1. schema.js describes every rule and message once, as a zod schema.
 *   2. useForm({ resolver: zodResolver(schema) }) runs that schema on blur and on submit.
 *   3. register("field") wires an uncontrolled input. errors.field.message shows the text.
 *   4. handleSubmit(onValid) only calls our function with valid data. Server errors are
 *      mapped back onto a field with setError.
 * EDGE CASES: empty number input (NaN), passwords that differ, unchecked terms,
 *             email already taken (server), double submit (button disabled while saving).
 */
import { z } from "zod";

// STEP 1: the schema is the single source of truth for the rules AND the messages.
// Analogy: a checklist on the receptionist's desk. Each line says what is wrong if it fails.
export const signupSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),

    // zod 4: z.email() is a top level helper (z.string().email() still works but is deprecated).
    email: z.email("Enter a valid email address"),

    // COMMON MISTAKE: a number input gives the STRING "18". The form uses valueAsNumber to
    // convert it. An empty input becomes NaN, which fails here with our custom message.
    age: z
      .number({ error: "Enter your age" })
      .int("Age must be a whole number")
      .min(18, "You must be 18 or older"),

    role: z.enum(["developer", "designer", "other"], { error: "Pick a role" }),

    password: z
      .string()
      .min(8, "Password needs 8+ characters and a digit")
      .regex(/\d/, "Password needs 8+ characters and a digit"),

    confirm: z.string(),

    // A checkbox registers as a boolean. We need exactly `true`.
    terms: z.literal(true, { error: "You must accept the terms" }),
  })
  // STEP 2: a rule across two fields lives on the OBJECT. `path` decides which field shows it.
  // INTERVIEW TIP: say "cross field validation uses refine on the object with a path".
  .refine((values) => values.password === values.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

// Starting values. Always provide them so the inputs are controlled by RHF from the first render
// and reset() has something to go back to.
export const defaultValues = {
  name: "",
  email: "",
  age: undefined,
  role: "",
  password: "",
  confirm: "",
  terms: false,
};
