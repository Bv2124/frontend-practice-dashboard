# Reference solution notes

The complete project is in `projects/06-notes-app/`.

## Walkthrough
1. `lib/notes-store.js`: reads and writes `data/notes.json` (demo notes on first run), `normalizeTags`, the pure `filterNotes`, `allTags` counts, and a write queue.
2. `app/api/notes/route.js`: `GET` with `q` and `tag` query parameters, `POST` with validation (201 / 400).
3. `app/api/notes/[id]/route.js`: `PUT` edits (400 / 404), `DELETE` removes (204 / 404).
4. `app/page.js`: search box, tag chips, list with highlighting, one form for add and edit; the fetch effect debounces and aborts in its cleanup.

## Things to say out loud
- Why filtering is a pure function.
- Why the tag counts come from all notes, not the filtered list.
- What the effect cleanup prevents (race conditions).
- What you would change for production: real search index, pagination, autosave, markdown sanitising, auth, tests.
