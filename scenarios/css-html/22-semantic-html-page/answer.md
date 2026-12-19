# Semantic HTML page

**Semantic HTML uses elements that describe the meaning of the content, not just its looks.** Browsers, search engines and assistive technology use that meaning to navigate and understand the page.

## Analogy
A book with a cover, table of contents, chapters and an index is easy to navigate. A book where every page is just "text block" is the `<div>` soup.

## Key points
| Element | Meaning |
|---|---|
| `<header>` | intro or top of the page / of a section |
| `<nav>` | a block of navigation links (label it if there are several) |
| `<main>` | the unique main content (one visible per page) |
| `<article>` | self contained piece that makes sense alone (post, card, comment) |
| `<section>` | a thematic group with a heading |
| `<aside>` | related but secondary content (sidebar) |
| `<footer>` | footer of the page / of a section |
| `<figure>` + `<figcaption>` | media with a caption |
| `<time datetime>` | machine readable date |
| `<button>` vs `<a>` | action vs navigation |

- Landmarks (`header`, `nav`, `main`, `aside`, `footer`) let screen reader users jump around the page.
- Headings give an outline: one `h1`, no skipped levels. Choose by structure, style with CSS.
- Native elements bring keyboard support, focus and roles for free. A `div` with a click handler has none.
- `<div>` and `<span>` are still right when there is no suitable meaning (pure layout wrapper).
- Semantics help SEO because crawlers understand what is the main content, headings and navigation.
- Only add ARIA when there is no native element (`aria-label` for two navs, for example).

## What to say in the interview
"I pick elements by meaning: header, nav, main, article, aside, footer, and a clean heading outline with a single h1. It gives keyboard and screen reader users landmarks to jump to, it helps SEO, and it is less code than adding ARIA to divs. I use a div only when nothing else fits."

## Common mistakes
- Using `<section>` or `<article>` without a heading, or as a generic wrapper.
- Picking `<h3>` because it looks smaller.
- Several `<main>` elements, or nesting `<main>` inside `<article>`.
- Clickable `<div>`s and `<span>`s instead of `<a>` and `<button>`.
- Missing `alt` text, or `alt="image"`.

## Common follow-up questions
- `<section>` vs `<article>` vs `<div>`?
- How do landmarks and headings help screen reader users?
- When does a decorative image need `alt=""`?
