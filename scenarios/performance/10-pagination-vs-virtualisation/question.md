# Pagination vs virtualisation

Your product team wants a screen showing **100,000 orders** that support staff scan, search and sort all day. A developer proposes "just virtualise it". Another says "paginate it, 50 per page".

**Question:** What problem does each technique solve, when would you choose each (or both), and what are the trade-offs?

## What the interviewer wants to hear
1. You separate the three costs: **network / data volume**, **memory**, and **DOM size / render cost**.
2. You can name the user-experience and accessibility impact of each approach.
3. You give a clear recommendation for a given scenario, not "it depends" and stop.

## Think about
| Question | Why it matters |
|---|---|
| Is all the data already on the client, or does it come from an API? | Virtualisation alone does not reduce the download. |
| Do users jump to "page 37", or scan continuously? | Navigation model. |
| Do rows have a fixed height? | Difficulty of virtualisation. |
| Must URLs be shareable, and does SEO matter? | Pagination gives each page a URL. |
| Do users rely on Ctrl+F, screen readers, keyboard navigation? | Accessibility cost of virtualisation. |
