import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { defaultValues, signupSchema } from "./schema";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// A fake server. It rejects one email so we can practise server side errors.
async function fakeSignup(values) {
  await sleep(500);
  if (values.email.toLowerCase() === "taken@example.com") {
    const error = new Error("That email is already registered");
    error.field = "email";
    throw error;
  }
  return { id: 1, name: values.name, email: values.email };
}

// A small component for the label + input + error pattern, so the markup stays accessible.
// aria-invalid and aria-describedby let screen readers announce the problem.
function Field({ id, label, error, children }) {
  return (
    <div className="field">
      {label && <label htmlFor={id}>{label}</label>}
      {children}
      {error && (
        <p className="error" id={`${id}-error`} role="alert">
          {error.message}
        </p>
      )}
    </div>
  );
}

export default function SignupForm() {
  const [created, setCreated] = useState(null);

  // STEP 3: useForm + resolver. The resolver runs the zod schema and turns issues into
  // `errors`. mode "onTouched": validate on first blur, then on every change.
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues,
    mode: "onTouched",
  });

  // Accessibility props for one input: flag it invalid and link it to its error text.
  const a11y = (id) => ({
    "aria-invalid": !!errors[id],
    "aria-describedby": errors[id] ? id + "-error" : undefined,
  });

  // STEP 4: the submit function only runs when the schema passes.
  // Returning a promise keeps `isSubmitting` true until it settles.
  async function onValid(values) {
    setCreated(null);
    try {
      const user = await fakeSignup(values);
      setCreated(user);
      reset(); // back to defaultValues
    } catch (error) {
      // INTERVIEW TIP: the client schema cannot know the email is taken. The server tells us,
      // and setError puts that message on the right field.
      if (error.field) setError(error.field, { type: "server", message: error.message });
      else setError("root", { type: "server", message: "Something went wrong. Try again." });
    }
  }

  // STEP 5: the markup. `noValidate` turns off the browser's own bubbles so zod's messages show.
  // COMMON MISTAKE: not logging or showing the password. Only show safe values.
  return (
    <main className="layout single">
      <h1>Sign up</h1>
      <form className="panel" onSubmit={handleSubmit(onValid)} noValidate>
        <Field id="name" label="Name" error={errors.name}>
          <input id="name" type="text" {...a11y("name")} {...register("name")} />
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          <input id="email" type="email" {...a11y("email")} {...register("email")} />
        </Field>

        <Field id="age" label="Age" error={errors.age}>
          {/* valueAsNumber converts "18" to 18, and an empty box to NaN. */}
          <input id="age" type="number" {...a11y("age")} {...register("age", { valueAsNumber: true })} />
        </Field>

        <Field id="role" label="Role" error={errors.role}>
          <select id="role" {...a11y("role")} {...register("role")}>
            <option value="">Select...</option>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="other">Other</option>
          </select>
        </Field>

        <Field id="password" label="Password" error={errors.password}>
          <input id="password" type="password" {...a11y("password")} {...register("password")} />
        </Field>

        <Field id="confirm" label="Confirm password" error={errors.confirm}>
          <input id="confirm" type="password" {...a11y("confirm")} {...register("confirm")} />
        </Field>

        <Field id="terms" label="" error={errors.terms}>
          <label className="check">
            <input id="terms" type="checkbox" {...a11y("terms")} {...register("terms")} /> I accept the terms
          </label>
        </Field>

        {errors.root && <p className="error">{errors.root.message}</p>}

        {/* While the promise returned by onValid is pending, isSubmitting is true: no double submit. */}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create account"}
        </button>
        {created && <p className="success">Welcome, {created.name}! Account created.</p>}
      </form>
    </main>
  );
}
