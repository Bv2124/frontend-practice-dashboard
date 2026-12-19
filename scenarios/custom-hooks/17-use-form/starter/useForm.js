import { useState } from "react";

/**
 * useForm({ initialValues, validate, onSubmit })
 *   -> { values, errors, touched, isSubmitting, isValid,
 *        handleChange, handleBlur, handleSubmit, reset }
 *
 * Right now the handlers do nothing, so the inputs cannot be typed into.
 */
export default function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // TODO 1: derive errors from the current values (do NOT store them in state).
  // Hint: const errors = validate ? validate(values) : {};
  const errors = {};
  const isValid = Object.keys(errors).length === 0;

  // TODO 2: one handler for every input.
  // Read { name, type, value, checked } from event.target and update `values` immutably:
  // setValues((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  function handleChange(event) {}

  // TODO 3: mark event.target.name as touched.
  function handleBlur(event) {}

  // TODO 4: handleSubmit(event)
  // - event.preventDefault()
  // - mark every key of `values` as touched
  // - if there are errors, return without calling onSubmit
  // - setIsSubmitting(true); try { await onSubmit(values) } finally { setIsSubmitting(false) }
  async function handleSubmit(event) {
    if (event && event.preventDefault) event.preventDefault();
  }

  // TODO 5: restore initialValues, clear touched.
  function reset() {}

  return { values, errors, touched, isSubmitting, isValid, handleChange, handleBlur, handleSubmit, reset };
}
