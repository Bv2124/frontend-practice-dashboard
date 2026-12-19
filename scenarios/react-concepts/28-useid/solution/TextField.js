/**
 * WHAT:  A reusable text field whose label, hint and error are linked by ids from useId.
 * WHY:   Interviewers ask about useId to test accessibility, SSR / hydration and
 *        "why not Math.random()" reasoning.
 * HOW:
 *   1. useId() returns a unique stable string for THIS component instance.
 *   2. The label points at the input with htmlFor / id.
 *   3. Hint and error ids are suffixes of the same base id.
 *   4. aria-describedby and aria-invalid expose them to screen readers.
 * EDGE CASES: component rendered many times, no hint, no error, server and client
 *             ids must match (useId guarantees it, Math.random() does not).
 */
import { useId } from "react";

export default function TextField({ label, hint, error }) {
  // STEP 1: one call per component. Analogy: a ticket number unique to this instance.
  // COMMON MISTAKE: Math.random() as id. It changes every render and differs between
  // server and client, which causes a hydration mismatch.
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  // STEP 2: only reference ids that exist, otherwise aria-describedby points nowhere.
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        aria-describedby={describedBy}
        aria-invalid={error ? "true" : undefined}
      />
      {hint && (
        <span id={hintId} className="muted">
          {hint}
        </span>
      )}
      {error && (
        <span id={errorId} className="error">
          {error}
        </span>
      )}
    </div>
  );
}
