// A reusable "loading / error / empty / success" wrapper.
//
// Props:
//   status        "loading" | "error" | "success"
//   error         an Error (used when status is "error")
//   isEmpty       true when the request worked but returned nothing
//   onRetry       called by the Retry button
//   loadingLabel  text next to the spinner
//   emptyTitle    heading of the empty state
//   emptyMessage  helper text of the empty state
//   children      the happy path (rendered when there is data)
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
  // TODO: if status is "loading" -> return a <div role="status"> with a spinner and the label
  // Hint: <span className="spinner" aria-hidden="true" /> is styled in styles.css

  // TODO: if status is "error" -> return a <div role="alert"> with error.message and a Retry button

  // TODO: if isEmpty -> return the empty state (className "empty") with emptyTitle and emptyMessage

  // Happy path. For now everything falls through to the children.
  return <>{children}</>;
}
