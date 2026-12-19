# Holy grail layout

Build the classic **holy grail** page layout: a header, a footer, and a middle band with a left sidebar, a main area and a right sidebar. The HTML is finished; style it with `styles.css`.

## Visual spec (desktop, wider than 700px)

```
+------------------------------------------+
|                 header                   |  auto height
+--------+--------------------+------------+
|  nav   |        main        |   aside    |  takes all leftover height
| 200px  |       1fr          |   200px    |
+--------+--------------------+------------+
|                 footer                   |  auto height
+------------------------------------------+
```

| Part | Requirement |
|---|---|
| Page | Fills at least the full viewport height (`100vh`); the footer is at the bottom even with little content |
| Header | Background `#1f2937`, white text, `16px` padding |
| nav | `200px` wide, background `#e0f2fe` |
| main | Fills the remaining width, white background |
| aside | `200px` wide, background `#fef3c7` |
| footer | Background `#111827`, white text, centred text, `12px` padding |
| Regions nav / main / aside | `16px` padding |
| Source order | The HTML has `main` **before** `nav` and `aside`, so you must place them with grid areas |

## Mobile (700px and narrower)

Stack everything in **one column** in this order: header, nav, main, aside, footer.

## Acceptance checklist

- [ ] Three columns on desktop with 200px sidebars and a fluid centre
- [ ] The middle band grows to push the footer to the bottom
- [ ] Layout is built with `grid-template-areas`
- [ ] At 700px and narrower everything is stacked in the specified order
- [ ] No fixed height on the page (use `min-height`)
