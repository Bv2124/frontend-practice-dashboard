# Tabs

`data.js` exports `TABS` (`{ id, label, heading, body }`). Build a reusable, **accessible** `Tabs` component and show it on the page.

## Requirements
1. One tab button per item, in a row. The first tab is active initially.
2. Clicking a tab shows its panel and hides the others. The active tab looks selected.
3. ARIA: `role="tablist"` on the container; `role="tab"`, `aria-selected`, `aria-controls` and an `id` on each tab; `role="tabpanel"` and `aria-labelledby` on the panel.
4. **Roving tabindex**: only the active tab is in the page's tab order (`tabIndex` 0), the others are `-1`.
5. Keyboard on the tab list: **ArrowRight / ArrowLeft** move to the next / previous tab (wrapping around), **Home** goes to the first and **End** to the last. Moving also activates the tab and moves focus to it.
6. The `Tabs` component receives `tabs` as a prop and keeps its own active state.

## Acceptance checklist
- [ ] Click each tab: the panel text changes and only one panel is visible
- [ ] Press Tab once from the page: focus enters the selected tab; press Tab again: it leaves the tablist
- [ ] Focus a tab, press ArrowRight: the next tab becomes active and focused; at the last tab it wraps to the first
- [ ] ArrowLeft on the first tab wraps to the last; Home and End jump to the ends
- [ ] In dev tools: exactly one tab has `aria-selected="true"` and `tabindex="0"`
