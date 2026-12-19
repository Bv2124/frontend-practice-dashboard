/**
 * WHAT:  <AsyncState> renders the loading, error, empty and success states of a request.
 * WHY:   Every screen needs the same four branches. Interviewers check that you pull the
 *        repetition into one component, treat "empty" as different from "error", and care
 *        about accessibility (screen reader announcements, a working Retry).
 * HOW:
 *   1. The parent passes a plain `status` plus `error`, `isEmpty` and `onRetry`.
 *   2. We return early for loading, then error, then empty. Each state has one place.
 *   3. Anything else is the happy path, so we render `children`.
 *   4. The component knows nothing about APIs, so it works for any list or panel.
 * EDGE CASES: empty list is a success, missing error object, no onRetry given,
 *             a decorative spinner that must not be read out loud.
 */
export default function AsyncState({
  status,
  error,
  isEmpty = false,
  onRetry,
  loadingLabel = "Loading...",
  emptyTitle = "Nothing here yet",
  emptyMessage = "",
  children,
}) {
  // STEP 1: loading. role="status" is a polite live region, screen readers read the label.
  // INTERVIEW TIP: the spinner is decoration, so aria-hidden keeps it out of the a11y tree.
  if (status === "loading") {
    return (
      <div className="loading" role="status">
        <span className="spinner" aria-hidden="true" />
        <span>{loadingLabel}</span>
      </div>
    );
  }

  // STEP 2: error. role="alert" is announced at once. Always offer a way out.
  // COMMON MISTAKE: showing "Something went wrong" with no Retry, or hiding the real message.
  if (status === "error") {
    return (
      <div className="error-box" role="alert">
        <p>{error?.message ?? "Something went wrong."}</p>
        {onRetry && (
          <button type="button" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
    );
  }

  // STEP 3: empty. The request WORKED, there is just nothing to show.
  // COMMON MISTAKE: treating an empty array as an error (or rendering a blank gap).
  if (isEmpty) {
    return (
      <div className="empty">
        <h3>{emptyTitle}</h3>
        {emptyMessage && <p>{emptyMessage}</p>}
      </div>
    );
  }

  // STEP 4: the happy path belongs to the caller.
  // Analogy: AsyncState is a stage curtain, it only opens for the real show.
  return <>{children}</>;
}
