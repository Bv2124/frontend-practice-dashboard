# Countries list with select filter by capital (REST Countries API, TypeScript)

**This is the classic "fetch, type, derive, filter" exercise.** You type the API response, load it in an effect with proper error handling, and compute the select options and the filtered list from state instead of storing them.

## Analogy
Think of a **phone book delivered by post**. The parcel may arrive or may be lost (loading, error). If it is lost you keep a small paper copy in the drawer (fallback). The index of cities at the back of the book is never written by hand: you build it from the entries every time you need it (derived state).

## Key points
- **Type the boundary**: `interface Country { name: { common: string }; capital?: string[]; flags: { svg?: string; png?: string; alt?: string }; region: string }`. `capital?` is optional because some territories have none.
- `fetch` only rejects on network failure. A 404 or 500 resolves normally, so check `if (!response.ok) throw new Error(...)`.
- `response.json()` returns `Promise<any>`. A cast `as Country[]` is a promise to the compiler, not a check. In a real app validate with zod or similar.
- **Cleanup with AbortController**: `const controller = new AbortController(); fetch(url, { signal: controller.signal }); return () => controller.abort();`. Ignore the `AbortError` in `catch` (`error instanceof DOMException && error.name === "AbortError"`). This also avoids a state update after unmount and the StrictMode double request causing a race.
- **Fallback**: on a real error set `countries` to the embedded array and a `usingFallback` flag. The UI always works.
- **Derive, do not store**: `capitals = useMemo(() => [...new Set(countries.flatMap(c => c.capital ?? []))].sort((a, b) => a.localeCompare(b)), [countries])` and `visible = selected ? countries.filter(c => c.capital?.includes(selected)) : countries`.
- Typed events: `onChange={(e: ChangeEvent<HTMLSelectElement>) => setSelected(e.target.value)}`. The select is controlled (`value={selected}`), with `""` meaning "All capitals".
- Union state for status: `"loading" | "ready"` keeps impossible combinations out.
- Images: set `alt` and `loading="lazy"` for 250 flags, and give them a fixed width and height to prevent layout shift.

## What to say in the interview
"I start by typing the API shape, making `capital` optional and an array. I fetch in an effect with an AbortController, treat a non-OK response as an error, and abort on cleanup. On failure I fall back to a small embedded list so the UI stays usable and I show a notice. The state is only the countries, the selected capital and a status. The unique sorted capitals and the filtered list are derived with `useMemo` and `filter`. The select is controlled and typed with `ChangeEvent<HTMLSelectElement>`. For production I would validate the response with zod and use TanStack Query for caching."

## Common mistakes
- Assuming `fetch` rejects on HTTP errors.
- Typing the response as `any`, or casting it and forgetting it can be wrong at runtime.
- Treating `capital` as a string instead of `string[] | undefined` (runtime crash on `undefined.includes`).
- Storing the filtered list in state and forgetting to update it when the data arrives.
- Duplicate or unsorted options (`Set` plus `sort`), and using the index as the `key` (use the country name, or `cca3` if you request it).
- No cleanup, so a slow response from an old request overwrites the newer one.

## Common follow-up questions
- How would you validate the response at runtime?
- How would you add pagination or virtualization for 250 rows?
- How would you debounce a search box on top of this?
- How would TanStack Query change the code?
