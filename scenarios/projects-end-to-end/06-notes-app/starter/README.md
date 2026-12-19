# Your workspace

Build the app in your own folder or editor. Suggested order:

1. Storage in `lib/notes-store.js` (JSON file, write queue, `normalizeTags`) and `GET` / `POST /api/notes`
2. List and add UI with loading / error / empty states
3. `filterNotes`, the `q` and `tag` query parameters, search box and tag chips
4. `PUT` / `DELETE /api/notes/[id]`, edit and delete in the UI
5. Debounce plus `AbortController`, match highlighting, polish

Time budget: 60 minutes. See `projects/06-notes-app/README.md` for the plan.
