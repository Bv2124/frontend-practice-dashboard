/**
 * Fake upload API for the "file upload with progress" scenario. No network, only timers.
 * You do not need to edit this file.
 *
 * uploadFile(file, { onProgress, signal }) -> Promise
 *   - calls onProgress(10), onProgress(20) ... onProgress(100) every 200 ms (about 2 seconds)
 *   - resolves with { name, size, url } at 100
 *   - rejects with an AbortError when the AbortSignal fires (progress stops at once)
 *   - a file whose name contains "fail" is rejected at 60 % the FIRST time it is uploaded
 *     (a retry of the same name works). That lets you practise the retry button.
 */
const failedOnce = new Set();

export function uploadFile(file, { onProgress, signal } = {}) {
  return new Promise((resolve, reject) => {
    if (signal && signal.aborted) {
      reject(new DOMException("Upload cancelled", "AbortError"));
      return;
    }

    let progress = 0;
    const timer = setInterval(() => {
      progress += 10;

      if (file.name.includes("fail") && !failedOnce.has(file.name) && progress >= 60) {
        failedOnce.add(file.name);
        stop();
        reject(new Error("Connection lost at " + progress + " %"));
        return;
      }

      onProgress && onProgress(progress);
      if (progress >= 100) {
        stop();
        resolve({ name: file.name, size: file.size, url: "/files/" + file.name });
      }
    }, 200);

    function stop() {
      clearInterval(timer);
      signal && signal.removeEventListener("abort", onAbort);
    }
    function onAbort() {
      stop();
      reject(new DOMException("Upload cancelled", "AbortError"));
    }
    signal && signal.addEventListener("abort", onAbort, { once: true });
  });
}
