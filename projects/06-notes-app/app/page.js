"use client";
/**
 * WHAT:  A notes app: list, search box, tag filter chips, and a form to create or edit a note.
 * WHY:   Tests controlled forms, derived data, fetch-on-change with cleanup (race conditions), and empty states.
 * HOW:
 *   1. `query` and `tag` live in state. A useEffect refetches /api/notes whenever either changes.
 *   2. The effect waits 300 ms before fetching (a simple debounce) and aborts the previous request on cleanup.
 *   3. The form edits one draft object. `editingId` is null for "new note", or the id of the note being edited.
 *   4. After save or delete we refetch with the current filters, so the list is always what the server says.
 * EDGE CASES: no notes, no search results, request failure, stale responses (AbortController), empty title.
 */
import { useCallback, useEffect, useState } from "react";

const EMPTY_DRAFT = { title: "", body: "", tags: "" }; // tags are typed as "react, interview"

// Wrap matches in <mark> so the user sees why a note matched.
function Highlight({ text, query }) {
  const q = query.trim();
  if (!q) return text;
  const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi")); // escape regex characters
  return parts.map((part, i) => (part.toLowerCase() === q.toLowerCase() ? <mark key={i}>{part}</mark> : part));
}

export default function Page() {
  const [notes, setNotes] = useState([]);
  const [tags, setTags] = useState([]);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [editingId, setEditingId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0); // bump this number to force a refetch after save / delete

  // STEP 1 and 2: fetch when the filters change, debounced and cancellable.
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      const params = new URLSearchParams({ q: query, tag });
      setLoading(true);
      fetch(`/api/notes?${params}`, { signal: controller.signal })
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Could not load notes"))))
        .then((data) => {
          setNotes(data.notes);
          setTags(data.tags);
          setTotal(data.total);
          setError("");
          setLoading(false);
        })
        .catch((err) => {
          if (err.name === "AbortError") return; // a newer request replaced this one: ignore
          setError(err.message);
          setLoading(false);
        });
    }, 300);
    // INTERVIEW TIP: cleanup = cancel the timer AND the request, so an old answer never overwrites a newer one.
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, tag, reloadKey]);

  const refresh = useCallback(() => setReloadKey((k) => k + 1), []);

  async function save(event) {
    event.preventDefault();
    if (!draft.title.trim()) {
      setError("Title is required");
      return;
    }
    const payload = { title: draft.title, body: draft.body, tags: draft.tags.split(",") };
    try {
      const res = await fetch(editingId ? `/api/notes/${editingId}` : "/api/notes", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Could not save");
      setDraft(EMPTY_DRAFT);
      setEditingId(null);
      setError("");
      refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(note) {
    try {
      const res = await fetch(`/api/notes/${note.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not delete");
      if (editingId === note.id) {
        setEditingId(null);
        setDraft(EMPTY_DRAFT);
      }
      refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  // STEP 3: copy the note into the form. Tags become a comma separated string.
  function edit(note) {
    setEditingId(note.id);
    setDraft({ title: note.title, body: note.body, tags: note.tags.join(", ") });
  }

  return (
    <main className="layout">
      <aside>
        <h1>Notes</h1>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search notes" aria-label="Search notes" />
        <div className="chips" role="group" aria-label="Filter by tag">
          <button className={`chip${tag === "" ? " active" : ""}`} onClick={() => setTag("")} aria-pressed={tag === ""}>
            All ({total})
          </button>
          {tags.map((t) => (
            <button key={t.tag} className={`chip${tag === t.tag ? " active" : ""}`} onClick={() => setTag(t.tag)} aria-pressed={tag === t.tag}>
              #{t.tag} ({t.count})
            </button>
          ))}
        </div>

        {error && <p className="error" role="alert">{error}</p>}
        {loading && <p className="muted">Loading...</p>}
        {!loading && !error && notes.length === 0 && (
          <p className="muted">{total === 0 ? "No notes yet. Write your first one." : "No notes match your search."}</p>
        )}

        <ul>
          {notes.map((note) => (
            <li key={note.id} className={note.id === editingId ? "selected" : ""}>
              <button className="note-link" onClick={() => edit(note)}>
                <strong><Highlight text={note.title} query={query} /></strong>
                <span className="snippet"><Highlight text={note.body.slice(0, 80)} query={query} /></span>
              </button>
              <div className="meta">
                {note.tags.map((t) => (
                  <span key={t} className="tag">#{t}</span>
                ))}
                <button className="link" onClick={() => remove(note)} aria-label={`Delete ${note.title}`}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </aside>

      <section>
        <h2>{editingId ? "Edit note" : "New note"}</h2>
        <form onSubmit={save}>
          <label>
            Title
            <input type="text" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
          </label>
          <label>
            Body
            <textarea rows={8} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
          </label>
          <label>
            Tags (comma separated)
            <input type="text" value={draft.tags} onChange={(e) => setDraft({ ...draft, tags: e.target.value })} placeholder="react, interview" />
          </label>
          <div className="row">
            <button type="submit">{editingId ? "Save changes" : "Add note"}</button>
            {editingId && (
              <button type="button" className="secondary" onClick={() => { setEditingId(null); setDraft(EMPTY_DRAFT); }}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>
    </main>
  );
}
