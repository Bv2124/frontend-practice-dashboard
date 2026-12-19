/**
 * Fake API for the "optimistic update with rollback" scenario. No network, only timers.
 * You do not need to edit this file.
 *
 * - saveFavourite(id, favourite) resolves after 800 ms with { id, favourite }.
 * - It REJECTS when the "Make the server fail" switch is on, or always for id 3.
 * - setServerFailing(boolean) is the switch used by the checkbox in the UI.
 */
let serverFailing = false;

export function setServerFailing(value) {
  serverFailing = Boolean(value);
}

export function saveFavourite(id, favourite) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (serverFailing || id === 3) {
        reject(new Error("Server could not save item " + id));
      } else {
        resolve({ id, favourite });
      }
    }, 800);
  });
}
