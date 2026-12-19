/**
 * WHAT:  useForm({ initialValues, validate, onSubmit }) manages form values,
 *        validation errors, touched fields and the submitting state.
 * WHY:   Forms are in every app. Interviewers want to see controlled inputs,
 *        derived state, async submit handling and immutable updates.
 * HOW:
 *   1. State holds values, touched and isSubmitting.
 *   2. errors are DERIVED by calling validate(values) on every render.
 *   3. One handleChange works for all inputs through the input's `name`.
 *   4. handleSubmit touches all fields, validates, then awaits onSubmit.
 * EDGE CASES: checkboxes, double submit, onSubmit that throws, no validate
 *             function, reset after a failed submit.
 */
import { useRef, useState } from "react";

export default function useForm({ initialValues, validate, onSubmit }) {
  // STEP 1: the three pieces of real state.
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // A ref blocks a second submit in the SAME tick. State would still be `false`
  // until the next render, so two fast clicks could both get through.
  const submittingRef = useRef(false);

  // STEP 2: derive errors. They are computed, not stored.
  // COMMON MISTAKE: keeping `errors` in state means you must remember to
  // update it after every change. Derived data can never be out of date.
  const errors = validate ? validate(values) : {};
  const isValid = Object.keys(errors).length === 0;

  // STEP 3: one handler for every field.
  // COMMON MISTAKE: event.target.value for a checkbox is "on". Use `checked`.
  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    // Functional update + spread: new object each time (never mutate state).
    setValues((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  // STEP 4: touched = "the user has visited this field".
  // INTERVIEW TIP: this is why errors do not appear before the user typed anything.
  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  // STEP 5: submit.
  async function handleSubmit(event) {
    // COMMON MISTAKE: forgetting this reloads the whole page.
    if (event && event.preventDefault) {
      event.preventDefault();
    }
    if (submittingRef.current) {
      return;
    }

    // Show every error now, even for fields the user never touched.
    setTouched(Object.keys(values).reduce((all, key) => ({ ...all, [key]: true }), {}));

    if (!isValid) {
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      // finally = runs even if onSubmit throws, so the button never stays disabled.
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  // STEP 6: back to the starting point.
  function reset() {
    setValues(initialValues);
    setTouched({});
  }

  return { values, errors, touched, isSubmitting, isValid, handleChange, handleBlur, handleSubmit, reset };
}
