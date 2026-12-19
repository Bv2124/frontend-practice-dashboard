import { useState } from "react";
import { useForm } from "react-hook-form";
import { defaultValues } from "./schema";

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

export default function SignupForm() {
  const [created, setCreated] = useState(null);

  // TODO: connect the schema: useForm({ resolver: zodResolver(signupSchema), defaultValues, mode: "onTouched" })
  // (import zodResolver from "@hookform/resolvers/zod" and signupSchema from "./schema")
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues });

  async function onValid(values) {
    // TODO: call fakeSignup(values). On success setCreated(...) and reset().
    // On failure use setError(error.field, { type: "server", message: error.message }).
    console.log("valid values", values);
  }

  return (
    <main className="layout single">
      <h1>Sign up</h1>
      <form className="panel" onSubmit={handleSubmit(onValid)} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" type="text" {...register("name")} />
          {/* TODO: show errors.name?.message here and set aria-invalid on the input */}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" {...register("email")} />
        </div>

        <div className="field">
          <label htmlFor="age">Age</label>
          {/* TODO: a number input needs { valueAsNumber: true } */}
          <input id="age" type="number" {...register("age")} />
        </div>

        <div className="field">
          <label htmlFor="role">Role</label>
          <select id="role" {...register("role")}>
            <option value="">Select...</option>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" {...register("password")} />
        </div>

        <div className="field">
          <label htmlFor="confirm">Confirm password</label>
          <input id="confirm" type="password" {...register("confirm")} />
        </div>

        <div className="field">
          <label className="check">
            <input type="checkbox" {...register("terms")} /> I accept the terms
          </label>
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create account"}
        </button>
        {created && <p className="success">Welcome, {created.name}!</p>}
      </form>
    </main>
  );
}
