import { useRef, useState } from "react";
import { uploadFile } from "./fakeApi";
import "./styles.css";

const MAX_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED_TYPES = ["image/png", "image/jpeg", "application/pdf"];
let nextId = 1;

// Returns an error message, or "" when the file is fine.
function validate(file) {
  // TODO: return "Only PNG, JPG or PDF files are allowed" when file.type is not in ALLOWED_TYPES.
  // TODO: return "File is larger than 2 MB" when file.size > MAX_BYTES.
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
  // TODO: keep one AbortController per upload id in a ref: useRef(new Map())
  const controllers = useRef(new Map());

  function patch(id, changes) {
    setUploads((prev) => prev.map((upload) => (upload.id === id ? { ...upload, ...changes } : upload)));
  }

  async function startUpload(id, file) {
    // TODO: create an AbortController and store it in controllers.current under `id`.
    // TODO: patch the upload to status "uploading", progress 0.
    // TODO: await uploadFile(file, { signal, onProgress: (value) => patch(id, { progress: value }) }).
    // TODO: patch to "done" / "cancelled" (AbortError) / "error" (with the message).
    // TODO: always remove the controller from the Map afterwards.
  }

  function addFiles(fileList) {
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
    // TODO: call startUpload(record.id, record.file) for every record that is not rejected.
  }

  function cancel(id) {
    // TODO: abort the controller stored for this id.
  }

  function retry(upload) {
    // TODO: start the upload again with the stored file.
  }

  function remove(id) {
    setUploads((prev) => prev.filter((upload) => upload.id !== id));
  }

  // TODO: abort every running upload when the component unmounts (useEffect cleanup).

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
