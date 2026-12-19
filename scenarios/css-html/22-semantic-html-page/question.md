# Semantic HTML page

The page below looks right in the design but is built only from `<div>` and `<span>` (div soup). Rewrite `index.html` with **semantic elements**, without changing how the page looks. The CSS (`styles.css`) already targets the semantic tags, so correct markup is what makes the layout appear.

| Part of the page | Use |
|---|---|
| Site title bar | `<header>` with the `<h1>` |
| Main menu (Home, Blog, About) | `<nav aria-label="Main">` with a `<ul>` of links |
| The central content | one `<main>` |
| A blog post | `<article>` with `<h2>`, a `<time datetime>` and paragraphs |
| The "Related posts" block | `<aside>` with a heading and a list |
| A "Comments" part of the article | `<section>` with a heading |
| Image with a caption | `<figure>`, `<img alt="...">`, `<figcaption>` |
| Page bottom | `<footer>` |

Rules:
* Edit `index.html` (the entry). Keep the visible text the same.
* One `<h1>`; headings in order (h1, h2, h3), none skipped.
* Menu links are real `<a href>` inside a list, not `<div onclick>`.
* Every `<img>` has a meaningful `alt`.
* No new classes needed; do not edit `styles.css`.
