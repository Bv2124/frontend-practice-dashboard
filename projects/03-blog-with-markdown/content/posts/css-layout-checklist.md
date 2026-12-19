---
title: A CSS layout checklist
date: 2025-01-20
tags: css, fundamentals
summary: Five questions to ask before you reach for position absolute.
---
Before you write layout CSS, ask these questions:

- Is it one row or column? Use `flex`.
- Is it rows **and** columns? Use `grid`.
- Does it need a maximum width? Use `max-width` and `margin: 0 auto`.
- Does it need to wrap? Use `flex-wrap` or `grid-template-columns: repeat(auto-fill, minmax(200px, 1fr))`.
- Does it need to stick? Try `position: sticky` before JavaScript.

Most layouts need no `position: absolute` at all.
