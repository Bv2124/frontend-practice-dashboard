# Notes App with Search and Tags (Next.js + route handlers + JSON file)

A complete reference solution. Create, edit and delete notes, search them, and filter by tag. Data is stored in
`data/notes.json` (created on first change; the first read shows three demo notes). No database.

```bash
npm install
npm run dev      # http://localhost:3000 (or the PORT you set)
```

## API
| Method and path | Body | Answer |
|---|---|---|
| `GET /api/notes?q=text&tag=react` | - | `200 { notes, tags, total }` (notes filtered, tag counts for all notes) |
| `POST /api/notes` | `{ title, body?, tags? }` | `201` note, `400` bad input |
| `PUT /api/notes/:id` | `{ title?, body?, tags? }` | `200` note, `400`, `404` |
| `DELETE /api/notes/:id` | - | `204`, `404` |

## 60-minute interview plan
| Minutes | What to build | What to say out loud |
|---|---|---|
| 0 to 5 | Clarify: is search by title only or body too? Are tags free text? Single or multi tag filter? Create the app. | "Search matches title, body and tags, case insensitive. One tag filter at a time." |
| 5 to 15 | `lib/notes-store.js` (storage, `normalizeTags`) and `GET` / `POST /api/notes`. Test with curl. | "API first. Tags are normalised on save so `React` and `react` are one tag." |
| 15 to 30 | `app/page.js`: list, form to add, loading / error / empty states. | "Three states: loading, error, empty. Empty has two meanings: no notes, or no matches." |
| 30 to 45 | `filterNotes`, the `q` and `tag` query parameters, search box and tag chips, `PUT` / `DELETE`. | "Filtering is a pure function: easy to test. Chip counts come from ALL notes so chips do not vanish while searching." |
| 45 to 55 | Debounce (300 ms) and `AbortController` in the effect cleanup, highlight matches. | "Cleanup cancels the timer and the request, so a slow old response cannot overwrite a newer one." |
| 55 to 60 | Trade-offs and next steps. | "Production: a database with full text search, pagination, autosave, markdown, auth, tests." |

## Files
- `lib/notes-store.js` JSON file storage, `filterNotes`, `normalizeTags`, `allTags`
- `app/api/notes/route.js` search and create
- `app/api/notes/[id]/route.js` update and delete
- `app/page.js` the UI (client component)
- `app/globals.css` styles
