/**
 * WHAT:  A multi file uploader with per file progress bars, cancel, retry and client side
 *        validation. The network is simulated (uploadFile reports progress with a callback).
 * WHY:   Upload UIs mix many async ideas: independent state per item, progress events,
 *        cancellation, error recovery and cleanup. A very common "real life" interview task.
 * HOW:
 *   1. Every file becomes a record { id, file, status, progress, error } in one array.
 *   2. validate() rejects wrong type or size BEFORE any request (cheap and instant).
 *   3. startUpload() gives each upload its own AbortController (kept in a ref Map) and
 *      patches ONLY that record as progress arrives.
 *   4. cancel() aborts one upload, retry() restarts it, the unmount cleanup aborts all.
 * EDGE CASES: invalid files, several uploads at once, cancel mid way, failure then retry,
 *             picking the same file twice, leaving the page during an upload.
 */
import { useEffect, useRef, useState } from "react";
import { uploadFile } from "./fakeApi";
import "./styles.css";

const MAX_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED_TYPES = ["image/png", "image/jpeg", "application/pdf"];
let nextId = 1;

// Returns an error message, or "" when the file is fine.
// INTERVIEW TIP: client validation is only for speed and kindness. The server MUST validate too.
function validate(file) {
  if (!ALLOWED_TYPES.includes(file.type)) return "Only PNG, JPG or PDF files are allowed";
  if (file.size > MAX_BYTES) return "File is larger than 2 MB";
  return "";
}

function formatSize(bytes) {
  return bytes < 1024 * 1024 ? Math.round(bytes / 1024) + " KB" : (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

// Makes files you can use without opening the file picker.
function makeSampleFiles() {
  return [
    new File(["x".repeat(300 * 1024)], "photo.png", { type: "image/png" }),
    new File(["x".repeat(1200 * 1024)], "report.pdf", { type: "application/pdf" }),
    new File(["x".repeat(200 * 1024)], "fail-once.png", { type: "image/png" }),
    new File(["x".repeat(3 * 1024 * 1024)], "huge.png", { type: "image/png" }),
    new File(["hello"], "notes.txt", { type: "text/plain" }),
  ];
}

export default function App() {
  // Each upload: { id, file, name, size, status, progress, error }
  // status: "queued" | "uploading" | "done" | "error" | "cancelled" | "rejected"
  const [uploads, setUploads] = useState([]);
  // STEP 1: one AbortController per running upload. A ref, because changing it must not re-render.
  const controllers = useRef(new Map());

  // Change ONE record without touching the others (functional update, no mutation).
  function patch(id, changes) {
    setUploads((prev) => prev.map((upload) => (upload.id === id ? { ...upload, ...changes } : upload)));
  }

  async function startUpload(id, file) {
    // STEP 2: a private cancel button for this upload.
    const controller = new AbortController();
    controllers.current.set(id, controller);
    patch(id, { status: "uploading", progress: 0, error: "" });

    try {
      await uploadFile(file, {
        signal: controller.signal,
        // STEP 3: progress events update only this record.
        // COMMON MISTAKE: one shared `progress` number for all files, so bars jump together.
        onProgress: (value) => patch(id, { progress: value }),
      });
      patch(id, { status: "done", progress: 100 });
    } catch (err) {
      // An abort is a user decision, not a failure.
      if (err.name === "AbortError") patch(id, { status: "cancelled", error: "" });
      else patch(id, { status: "error", error: err.message });
    } finally {
      controllers.current.delete(id);
    }
  }

  function addFiles(fileList) {
    // Array.from turns the FileList into a real array we can map.
    const records = Array.from(fileList).map((file) => {
      const error = validate(file);
      return {
        id: nextId++,
        file,
        name: file.name,
        size: file.size,
        status: error ? "rejected" : "queued",
        progress: 0,
        error,
      };
    });
    setUploads((prev) => [...prev, ...records]);
    // Valid files start right away and run in parallel. Rejected ones never touch the network.
    records.filter((record) => record.status !== "rejected").forEach((record) => startUpload(record.id, record.file));
  }

  function cancel(id) {
    const controller = controllers.current.get(id);
    if (controller) controller.abort();
  }

  function retry(upload) {
    // Keeping the File object in the record is what makes retry possible.
    startUpload(upload.id, upload.file);
  }

  function remove(id) {
    setUploads((prev) => prev.filter((upload) => upload.id !== id));
  }

  // STEP 4: leaving the page must stop running uploads.
  useEffect(() => {
    // Copy the ref value now, so the cleanup uses the same Map (and satisfies the lint rule).
    const running = controllers.current;
    return () => running.forEach((controller) => controller.abort());
  }, []);

  return (
    <main className="card">
      <h1>Upload files</h1>
      <p className="muted">PNG, JPG or PDF, up to 2 MB each. Several files upload at the same time.</p>

      <div className="row">
        <label>
          <span className="sr-only">Choose files</span>
          <input
            type="file"
            multiple
            accept=".png,.jpg,.jpeg,.pdf"
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = ""; // lets the user pick the same file again
            }}
          />
        </label>
        <button onClick={() => addFiles(makeSampleFiles())}>Add sample files</button>
      </div>

      {uploads.length === 0 && <p className="muted">No files yet.</p>}
      <ul className="plain">
        {uploads.map((upload) => (
          <li key={upload.id} style={{ flexWrap: "wrap" }}>
            <span>
              {upload.name} <span className="muted">({formatSize(upload.size)})</span>
            </span>
            <span className="spacer" />
            <span className={upload.status === "done" ? "ok" : upload.status === "uploading" ? "muted" : "error"}>
              {upload.status}
            </span>
            <div
              className="bar"
              style={{ width: "100%" }}
              role="progressbar"
              aria-label={"Upload " + upload.name}
              aria-valuenow={upload.progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span style={{ width: upload.progress + "%" }} />
            </div>
            {upload.error && <span className="error">{upload.error}</span>}
            {upload.status === "uploading" && <button onClick={() => cancel(upload.id)}>Cancel</button>}
            {(upload.status === "error" || upload.status === "cancelled") && (
              <button onClick={() => retry(upload)}>Retry</button>
            )}
            {upload.status !== "uploading" && <button onClick={() => remove(upload.id)}>Remove</button>}
          </li>
        ))}
      </ul>
    </main>
  );
}
