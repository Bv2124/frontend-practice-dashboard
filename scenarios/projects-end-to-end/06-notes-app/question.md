# Notes app with search and tags

Build a notes app end to end in **60 minutes**: create, edit and delete notes, then find them with a search box and tag filters.

## Requirements
1. List notes, newest edited first. Each shows its title, a short snippet and its tags.
2. A form to **add** a note (title, body, tags typed as `react, interview`) and to **edit** an existing one.
3. **Delete** a note.
4. A **search box** that matches the title, body or tags, **case insensitive**. Matches are highlighted.
5. **Tag chips** (with counts) that filter the list. Search and tag filter work together. The chips must not disappear while you search.
6. Loading, error and two different empty states: "no notes yet" and "no notes match your search".
7. A real API with route handlers and data in a **local JSON file** (no database). Validate on the server.

## Examples
| Input | Result |
|---|---|
| `GET /api/notes?q=REACT` | notes whose title, body or a tag contains "react" |
| `GET /api/notes?tag=interview` | only notes tagged `interview` |
| `GET /api/notes?q=debounce&tag=interview` | both conditions must match |
| `POST /api/notes` with tags `["React", " react ", "New"]` | stored as `["react", "new"]` |
| `POST /api/notes` with an empty title | `400` |

## How to practise
- Try it in your own editor first, using the plan in `projects/06-notes-app/README.md` as a time budget (read only the timeline, not the code).
- Then use **Install & Run** on the *Try it* tab to run the reference solution, and compare.
