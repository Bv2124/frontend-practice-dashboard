# File upload with progress

**A file uploader keeps one small state record per file (status, progress, error) and updates only that record as the upload runs.** Cancel and retry are possible because each upload owns its AbortController and its File object.

## Analogy
A post office counter with several parcels. Each parcel has its own tracking slip (record) showing how far it got. You can call back one parcel (cancel) or send it again (retry) without touching the others.

## Key points
- **State shape**: an array of records `{ id, file, status, progress, error }`. Statuses: `queued`, `uploading`, `done`, `error`, `cancelled`, `rejected`.
- **Validate on the client first** (type, size) for instant feedback. The server must still validate, never trust the browser.
- **Independent progress**: `patch(id, changes)` with a functional `setUploads(prev => prev.map(...))`. One shared number makes all bars move together.
- **AbortController per upload** in a `useRef(new Map())`. A ref is right because it must survive renders and changing it must not re-render.
- `AbortError` means "cancelled by the user". Show it differently from a real failure.
- **Retry** needs the original `File`, so keep it in the record.
- **Cleanup**: abort all running uploads on unmount.
- Real browsers: `fetch` has no upload progress yet, so apps use `XMLHttpRequest` (`xhr.upload.onprogress`) or a library (axios `onUploadProgress`). Large files use chunked or resumable uploads, or pre-signed URLs to send directly to storage.

## What to say in the interview
"I model each file as a record with a status and progress. Validation happens first and rejected files never hit the network. Each upload gets its own AbortController in a ref Map, and progress callbacks patch just that record with a functional state update. Cancel aborts the controller, a failure sets an error and shows Retry, and the unmount cleanup aborts everything. For big files I would chunk or use pre-signed URLs, and I would cap parallel uploads with a small queue."

## Common mistakes
- One global `progress` state shared by all files.
- Mutating the record (`upload.progress = 50`) instead of creating a new object.
- Using `uploads` from the closure inside `onProgress` (stale state). Use the functional update.
- Showing "error" when the user cancelled.
- Dropping the `File` object, so retry is impossible.
- Trusting only the client side validation.
- Forgetting `e.target.value = ""`, so choosing the same file twice does nothing.

## Common follow-up questions
- How would you show an overall progress bar for all files?
- How would you restrict to 3 parallel uploads?
- How does a resumable upload (tus, S3 multipart) work?
- How would you make the drop zone accessible (keyboard, labels, live region)?
