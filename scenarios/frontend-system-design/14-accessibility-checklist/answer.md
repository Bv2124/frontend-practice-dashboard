# Accessibility checklist

**Accessibility (a11y) means everyone, including people using keyboards, screen readers, magnification, voice control or with cognitive and motor differences, can perceive, operate and understand your UI.** The reliable route is semantic HTML, visible focus and keyboard support first, ARIA only where HTML falls short, and checks in CI plus manual testing.

## Analogy
A **building with ramps, lifts, signs and braille**. Stairs-only buildings technically work for most people, but a ramp helps wheelchair users, parents with prams and delivery staff too. Retrofitting later costs far more than building it in, and a ramp that leads to a locked door (a button you can click but not focus) is not accessible.

## The checklist by WCAG principle (POUR)

### Perceivable (can users sense the content?)
- [ ] Every meaningful image has `alt` text describing its purpose. Decorative images use `alt=""` (or CSS backgrounds). Icon-only buttons have an accessible name (`aria-label` or visually hidden text).
- [ ] Colour contrast: text at least **4.5:1** (3:1 for large text 18.66px bold or 24px), UI components and focus indicators at least **3:1**.
- [ ] Never use colour alone to convey meaning (errors, status, links in text): add an icon, text or underline.
- [ ] Video has captions, audio has transcripts, no auto-playing audio. Provide controls.
- [ ] Content reflows at 320 CSS px width and at 200 percent zoom without horizontal scrolling or lost content. Use relative units (`rem`), never block pinch zoom (`user-scalable=no`).
- [ ] Respect user preferences: `prefers-reduced-motion`, `prefers-color-scheme`, forced colours (high contrast mode).
- [ ] Text spacing can be increased without breaking the layout, and information is not conveyed only through images of text.

### Operable (can users use it?)
- [ ] **Everything works with the keyboard alone**: Tab, Shift+Tab, Enter, Space, arrow keys, Escape. No keyboard traps.
- [ ] **Visible focus** on every interactive element (do not `outline: none` without a replacement; use `:focus-visible`).
- [ ] Logical tab order that follows the visual order (avoid positive `tabindex`).
- [ ] A **skip link** ("Skip to main content") at the top of the page.
- [ ] Touch and click targets at least **24x24 CSS px** (WCAG 2.2 AA), ideally 44x44 for primary actions.
- [ ] No time limits without a way to extend. Nothing flashes more than three times per second.
- [ ] Pointer gestures (drag, swipe, pinch) have a single-pointer alternative (buttons).
- [ ] Each page has a unique, descriptive `<title>`, and link text makes sense out of context (not "click here").
- [ ] Focus is not hidden behind sticky headers or cookie banners (WCAG 2.2 "focus not obscured").

### Understandable (does it make sense?)
- [ ] `<html lang="en">` is set, and `lang` on inline foreign phrases.
- [ ] Every form control has a programmatically associated `<label>` (`htmlFor`/`id`, or wrapping). Placeholders are not labels.
- [ ] Required fields are marked in text and with `required`/`aria-required`. Inputs have the right `type` and `autocomplete` values.
- [ ] Errors are specific and tell how to fix them ("Enter a date like 31/12/2026"), are linked with `aria-describedby`, the field has `aria-invalid="true"`, and on submit focus moves to the first error or an error summary.
- [ ] Navigation and component behaviour are consistent across pages. Do not change context on focus or input without warning.
- [ ] Avoid redundant entry: do not ask for the same data twice in a flow (WCAG 2.2).
- [ ] Plain language, clear headings, instructions that do not rely on shape, colour or position ("the green button on the right").

### Robust (does it work with assistive technology?)
- [ ] Valid, **semantic HTML**: landmarks (`header`, `nav`, `main`, `footer`, `aside`), one `h1`, headings in order, lists as `ul`/`ol`, tables with `th scope`, `button` for actions and `a href` for navigation.
- [ ] ARIA used correctly: valid roles, states updated (`aria-expanded`, `aria-selected`, `aria-pressed`, `aria-current`), and no ARIA that contradicts native semantics.
- [ ] Status messages are announced without moving focus (live regions).
- [ ] Works with at least two screen reader and browser pairs (NVDA with Firefox or Chrome, VoiceOver with Safari, TalkBack on Android).

## Semantic HTML first, ARIA second

| Need | Do this | Not this |
|---|---|---|
| Action | `<button type="button">` | `<div onClick>` (no focus, no Enter or Space, no role) |
| Navigation | `<a href="/cart">` | `<span onClick={navigate}>` |
| Checkbox, radio, select | native inputs, styled | custom `div`s needing hundreds of lines of ARIA |
| Dialog | `<dialog>` with `showModal()` or a library (Radix, React Aria, Headless UI) | `div` with `display: block` |
| Heading | `<h2>` | bold `div` |

The first rule of ARIA: if a native element does the job, use it. ARIA changes what assistive technology is told, not how the element behaves. A `role="button"` still needs focus, Enter and Space handling.

## Custom widgets: keyboard and focus

| Widget | Must do |
|---|---|
| Modal dialog | `role="dialog"` + `aria-modal="true"` + `aria-labelledby`. On open, move focus inside (to the first control or the dialog). **Trap** Tab inside (or make the rest `inert`). Escape closes. On close, **return focus to the trigger**. Lock background scroll |
| Menu / dropdown button | Trigger has `aria-haspopup` and `aria-expanded`. Arrow keys move, Home/End jump, Escape closes and returns focus, type-ahead optional |
| Tabs | `tablist`, `tab`, `tabpanel`; arrow keys switch (roving `tabindex`), `aria-selected`, `aria-controls` |
| Combobox / autocomplete | `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant` for the highlighted option, `role="listbox"` with `role="option"`, Up/Down/Enter/Escape. Announce result count |
| Accordion | Header is a `button` with `aria-expanded` and `aria-controls` |
| Toast / alert | Rendered in a live region: `role="status"` (polite) or `role="alert"` (assertive, for errors only) |
| Tooltip | Appears on focus and hover, dismissible with Escape, linked via `aria-describedby`, never the only place for essential information |

```tsx
// Accessible async search status: announced politely, focus stays in the input.
<input
  type="search"
  aria-label="Search products"
  aria-controls="results"
  value={q}
  onChange={(e) => setQ(e.target.value)}
/>
<div role="status" aria-live="polite" className="visually-hidden">
  {loading ? "Loading results" : `${results.length} results found`}
</div>
<ul id="results">{/* results */}</ul>
```

```css
/* Hidden visually, still read by screen readers */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
:focus-visible { outline: 3px solid #1a56db; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

## Single page app specifics
- On route change, **move focus** to the new page's `h1` (with `tabindex="-1"`) or the main region, and update `document.title`. Otherwise screen reader users hear nothing and keyboard focus stays on a link that disappeared.
- Announce loading and error states with live regions. Do not use `aria-live` on large containers that change constantly.
- Keep focus stable when content updates: do not remount the focused element, and when deleting an item move focus to a sensible neighbour.
- Infinite scroll needs an alternative (a "Load more" button) and a reachable footer.
- Lazy loaded images keep their `width`/`height` so layout does not jump, and are not essential content missing from the DOM.
- Use `useId()` for label and description ids so they stay unique.

## Testing and process

| Layer | Tool | Catches |
|---|---|---|
| Lint | `eslint-plugin-jsx-a11y` | missing alt, click handlers on non-interactive elements, invalid ARIA |
| Component tests | Testing Library queries by role and name (`getByRole("button", { name: "Save" })`), `jest-axe` or `vitest-axe` | broken names and roles. Querying by role is itself an a11y test |
| Browser / e2e | Playwright with `@axe-core/playwright`, Lighthouse CI | contrast, landmarks, labels on real pages |
| Manual keyboard | Unplug the mouse: tab through each flow, check focus is visible and logical | traps, missing focus styles, order issues |
| Screen reader | NVDA, VoiceOver at least on key flows each release | wrong names, silent updates, confusing reading order |
| Zoom, reflow and contrast | 200 percent zoom, 320px width, forced colours, dark mode | layout and legibility |
| Design | Contrast and focus states in the design system tokens | issues before code exists |

Automated tools find roughly a third to a half of issues (missing alt, contrast, labels, invalid ARIA). They **cannot** judge whether alt text is meaningful, whether focus order makes sense, or whether a widget is usable.

**Process:** put the checklist in the PR template, bake accessibility into the design system components (so teams get it by default), run axe in CI as a blocking check, track a11y issues like bugs with severity, test with real users with disabilities when possible, and publish an accessibility statement. Include a11y in the definition of done.

## Key points
- Semantic HTML gives you roles, names, keyboard support and focus for free.
- Every interactive element must be reachable, operable and visibly focused with the keyboard.
- Dynamic UI needs focus management and live regions.
- Colour contrast and not relying on colour alone are cheap wins.
- Build accessibility into shared components and CI so it survives new features.
- Automated testing is necessary but not sufficient.

## What to say in the interview
"I organise it by POUR. Perceivable: alt text, 4.5 to 1 contrast, captions, reflow at 320px, reduced motion. Operable: everything works by keyboard, visible `:focus-visible`, a skip link, sensible tab order, 24px targets minimum. Understandable: `lang`, real labels, errors tied to fields with `aria-describedby` and focus moved to the first error. Robust: semantic HTML, correct ARIA, live regions for status updates. I use native elements first and ARIA only where HTML has no equivalent, and I use a headless library for complex widgets like dialogs and comboboxes. In an SPA I move focus to the new heading on route change. For process I use eslint-plugin-jsx-a11y, role-based Testing Library queries, axe in Playwright in CI, plus a manual keyboard and screen reader pass, because automation catches only part of the problems."

## Common mistakes
- `div` or `span` with `onClick` instead of a `button` or link.
- `outline: none` with no replacement focus style.
- Placeholder used as the only label.
- Adding `role` and `aria-*` everywhere without implementing the keyboard behaviour, or contradicting native semantics (`<button role="link">`).
- Modals that do not trap or restore focus, or leave the background scrollable and focusable.
- `aria-label` on elements that do not support naming, or `aria-hidden="true"` on a focusable element.
- Low contrast placeholder and disabled text, grey on white "for style".
- Toast notifications that appear and vanish without a live region, or disappear too fast.
- Treating a passing axe report as "accessible".
- Fixing once with no regression tests, so the next feature breaks it.

## Common follow-up questions
- How do you make a custom modal dialog accessible? (role, label, move focus in, trap or inert background, Escape to close, restore focus; or use native `<dialog>`)
- How do you announce an async search result count to a screen reader? (a polite live region updated after results load, with focus staying in the input)
- What do automated tools like axe catch, and what do they miss? (structural and contrast issues; not meaning, focus order, or real usability)
- How do you stop accessibility regressions after you fix them once? (accessible design system components, lint and axe in CI, role-based tests, PR checklist, ownership)
