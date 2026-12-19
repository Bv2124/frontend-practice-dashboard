# Pagination vs virtualisation

**Pagination splits data into pages so you fetch and render only one page at a time. Virtualisation keeps all rows "logically" in one long list but only puts the visible rows in the DOM.** They solve different problems: pagination limits what you **load**, virtualisation limits what you **render**.

## Analogy
- **Pagination** is a **book with chapters**: you open only the chapter you need, and you can say "go to page 37".
- **Virtualisation** is a **scroll (one long roll of paper) seen through a window**: you scroll continuously, but only the part in the window is lit.

## Key points
| | Pagination | Virtualisation (windowing) |
|---|---|---|
| Solves | Download size, server load, memory | DOM size, render cost, scroll performance |
| Data on client | One page (50 rows) | Everything loaded so far (can be thousands) |
| Navigation | Next / previous / jump to page | Continuous scroll |
| URL / share / SEO | Easy (`?page=3`), each page is addressable | Hard, one long list |
| Ctrl+F, a11y | Works, all rows on the page are real DOM | Rows outside the window do not exist: find in page and screen readers lose them |
| Implementation | Easy, server does the work | Harder: heights, scroll restoration, focus handling |
| Best for | Admin tables, search results, anything the user "goes to a page" in | Logs, chat history, big feeds, spreadsheets, long dropdowns |

```mermaid
flowchart TD
    A[Big list needed] --> B{Is the DATA big?}
    B -- Yes, from an API --> C[Paginate / cursor / infinite fetch]
    B -- No, already loaded --> D{Is the DOM slow?}
    C --> D
    D -- "Yes, 1000+ heavy rows" --> E[Virtualise the visible window]
    D -- No --> F[Plain list is fine]
```

- **They combine well.** Infinite scroll = fetch the next page when the user nears the end (pagination of the data) + virtualise the rows (control the DOM). This is the standard design for feeds and logs.
- **Pagination flavours:** offset (`?page=3&limit=50`, simple, but slow and unstable for big tables if data changes) versus **cursor / keyset** (`?after=<id>`, fast and stable, no random page jump).
- **Virtualisation needs:** a fixed (or measured) row height, a spacer for the real scrollbar, overscan, and a stable `key`. Use **TanStack Virtual** or **react-window** in production.
- **Do not forget** a plain list is fine up to a few hundred simple rows. Measure before adding complexity.
- Quick recommendation for the question above: **paginate on the server** (cursor or offset with server side search and sort) because 100,000 rows should never be downloaded. Add virtualisation only if each page is large (hundreds of rows) or the UX must be continuous scrolling.

## What to say in the interview
"They solve different bottlenecks. Pagination reduces what I fetch and hold in memory, and gives shareable URLs and good accessibility. Virtualisation reduces what I render in the DOM, giving smooth continuous scrolling but costing me Ctrl+F, some accessibility, and implementation complexity. For 100,000 orders I would paginate on the server with search and sort handled by the API, use cursor based pagination if the data changes often, and only add virtualisation if a page gets very large or the product needs infinite scrolling, in which case I would combine them: fetch pages on demand, render only the visible window."

## Common mistakes
- Virtualising 100,000 rows that you downloaded in one request (the network and memory cost remains).
- Using pagination for a chat or log viewer where continuous scroll is the expected experience.
- Forgetting a11y for virtualised lists (`aria-rowcount`, `aria-rowindex`, keyboard focus, find in page).
- Offset pagination on a table that changes while the user pages (duplicates and skipped rows).
- Filtering and sorting on the client when only one page is loaded (it sorts only that page).
- Not preserving scroll position or the current page when the user navigates away and back.

## Common follow-up questions
- Offset or cursor pagination, and what breaks with each?
- How would you virtualise rows with unknown heights?
- How do you keep the page number in the URL and make the back button work?
- How would you test a virtualised list with Testing Library?
