# Server vs client components with a decision table

A teammate asks: **"When should this component be a Server Component and when a Client Component in the Next.js App Router?"**

Explain the difference and give them a decision table. Then answer these concrete cases:

1. A product page that reads from a database and renders a list.
2. A "Like" button that keeps a counter in `useState`.
3. A search box that filters a list while typing.
4. A component that needs `window.innerWidth`.
5. A page with a heavy Markdown library that never changes in the browser.
6. A theme provider using React Context.

Be ready to explain what `"use client"` actually does, and how the two kinds of components are composed together.
