# Tabs

**Tabs show one panel at a time and let the user switch with a row of buttons.** The state is a single `activeId`; the accessibility rules (roles and keyboard) are what make it a senior level answer.

## Analogy
The dividers in a ring binder. You flip to one section, and the binder knows which section is open. With the roving tabindex, the whole divider row counts as one stop when you Tab through the page.

## Key points
- State: `activeId`. The active panel is **derived** with `find`. No "panel" state.
- WAI-ARIA tabs pattern: `tablist` > `tab` (with `aria-selected`, `aria-controls`) and `tabpanel` (`aria-labelledby`).
- **Roving tabindex**: active tab `tabIndex=0`, others `-1`. Arrow keys move between tabs, Tab leaves the group. This keeps long tab lists from trapping keyboard users.
- Keyboard: Left/Right (wrap with modulo), Home, End. `preventDefault()` so the page does not scroll.
- Moving focus programmatically needs refs: `tabRefs.current[id]?.focus()`.
- Automatic activation (focus moves and selects) is fine for cheap panels. For heavy panels use manual activation: arrows move focus only, Enter or Space selects.
- Unmounting inactive panels loses their internal state; keeping them mounted with `hidden` preserves it. Choose on purpose.

## What to say in the interview
"The only state is the active id, and the panel is derived. I follow the ARIA tabs pattern: tablist, tab, tabpanel with the right ids, plus a roving tabindex so the list is one tab stop. Arrow keys, Home and End move and activate tabs and I use refs to move focus. If panels were expensive I would keep them mounted but hidden, or use manual activation."

## Common mistakes
- Using `div`s or links instead of `button`s.
- Every tab in the tab order (`tabIndex` left at 0) so keyboard users must press Tab many times.
- Updating `activeId` on arrow keys but not moving the DOM focus.
- Forgetting `preventDefault()` on Home/End/arrows.
- Missing `aria-controls` / `aria-labelledby` links.
- Mutating state objects or storing the whole tab object instead of its id.

## Common follow-up questions
- Manual versus automatic activation?
- Mounted versus unmounted inactive panels?
- How would you sync the tab with the URL?
- How would you support disabled tabs and vertical tabs?
