# File upload with progress (simulated)

Build the logic of a multi file uploader. The "network" is a fake `uploadFile(file, { onProgress, signal })` that takes about 2 seconds, calls `onProgress(10)`, `onProgress(20)` ... `onProgress(100)`, and understands an `AbortSignal`. The UI is already in `App.js`. You write the behaviour.

## Try it first
Press **Add sample files**. Five files appear, but nothing uploads and wrong files are not rejected.

## Your task
1. `validate(file)`: only `image/png`, `image/jpeg` and `application/pdf`, and at most **2 MB**. Return a message, or `""` when fine. Invalid files get status `rejected` with the message and **never** start a request.
2. `startUpload(id, file)`: set status `uploading`, call `uploadFile` with `onProgress` that updates **only that file's** progress, then set `done`.
3. Each upload has its own `AbortController` kept in a ref `Map`. **Cancel** aborts one upload and sets status `cancelled` (no error text).
4. A real failure sets status `error` with the message. **Retry** (for `error` and `cancelled`) starts it again.
5. Valid files upload **in parallel** and keep independent progress bars.
6. When the component unmounts, abort every running upload.

## Expected behaviour (sample files)
| File | Result |
|---|---|
| `photo.png` (300 KB) | uploading, bar fills to 100, status `done` |
| `report.pdf` (1.2 MB) | uploading, `done` |
| `fail-once.png` | uploading, fails at 60 % with "Connection lost at 60 %", Retry works the second time |
| `huge.png` (3 MB) | `rejected`: "File is larger than 2 MB", no progress |
| `notes.txt` | `rejected`: "Only PNG, JPG or PDF files are allowed" |
| Cancel during upload | status `cancelled`, bar stops, Retry available |
