# Reusable loading / empty / error component

**A request has four visible states: loading, error, empty and success. A reusable component renders the first three so each screen only writes the success view.** It keeps the UI consistent and removes copy-pasted `if` chains.

## Analogy
A theatre **curtain**. While the stage is being set (loading) or something broke (error) or the stage is bare (empty), the curtain shows a sign. It only opens for the real show (children).

## Key points
- Model the request as one `status` (`loading | error | success`) plus `data` and `error`, not as several loose booleans.
- **Empty is a success.** The request worked and returned nothing. Give it its own message and, ideally, an action ("Create your first project").
- Return early per state so each branch is easy to read and test.
- The component is **presentational**: it knows nothing about fetch or URLs. The parent decides what `isEmpty` means.
- Accessibility: `role="status"` for loading (polite), `role="alert"` for errors (assertive), `aria-hidden` on spinner decoration, a real `<button>` for Retry.
- Retry should only re-run the failed request (`reload` from the hook), not reload the whole page.
- Fetch cleanly: an `ignore` flag in the effect cleanup protects against unmount and StrictMode double effects.

```jsx
<AsyncState status={q.status} error={q.error} isEmpty={q.data?.length === 0} onRetry={q.reload}>
  <MemberList members={q.data} />
</AsyncState>
```

## What to say in the interview
"I model a request as a status, and I wrap the four branches in one presentational component. Loading uses a polite live region, errors use an alert with the real message and a Retry button, and empty is treated as a success with its own copy and call to action. Each panel has its own request state, so one failure does not take the page down. For more control I would add skeletons, a delay before showing the spinner to avoid flicker, and an error boundary for render errors."

## Common mistakes
- Showing the empty message while still loading (data is `undefined` at first, so `data.length` crashes or says "No items").
- Treating an empty array as an error, or an error as empty.
- Swallowing the error message and offering no Retry.
- One global `loading` boolean shared by unrelated panels.
- Spinners with no text or live region, so screen reader users get nothing.

## Common follow-up questions
- How would you avoid a flash of a spinner for fast responses?
- How would you show stale data while refetching (keep previous data)?
- When would you use an error boundary instead of this component?
- How would React Query or Suspense change this design?
