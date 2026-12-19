import { z } from "zod";

// TODO: describe the whole form. See question.md for every rule and message.
// Hints:
//   - z.string().min(2, "message")        text with a minimum length
//   - z.email("message")                   email (zod 4)
//   - z.number({ error: "message" })       number input (use valueAsNumber in the form)
//   - z.enum([...], { error: "message" })  one of a list
//   - z.literal(true, { error: "..." })    a checkbox that must be checked
//   - .refine(fn, { message, path })       rule that compares two fields
export const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string(),
  age: z.number(),
  role: z.string(),
  password: z.string(),
  confirm: z.string(),
  terms: z.boolean(),
});

export const defaultValues = {
  name: "",
  email: "",
  age: undefined,
  role: "",
  password: "",
  confirm: "",
  terms: false,
};
