# Design autocomplete

Design a **search-as-you-type autocomplete** (typeahead) for the search bar of a large e-commerce site. As the user types, a popup shows up to 8 suggestions (product names, categories, recent searches). Choosing one navigates to a results page.

You have about 45 minutes. Talk through the design out loud, draw boxes where it helps.

## Requirements

**Functional**
- Suggestions update as the user types, starting from the 2nd character.
- Keyboard: arrow up and down move the highlight, Enter selects, Escape closes, Tab leaves.
- Mouse and touch: click or tap a suggestion to select it.
- Matching part of each suggestion is highlighted.
- Show recent searches when the input is focused and empty.
- Empty, loading and error states are handled.

**Non-functional**
- Feels instant: suggestions visible within about 100 ms of a pause in typing for popular queries.
- 50 million searches a day: the backend must not be hammered by one request per keystroke.
- Fully accessible (screen readers, keyboard only).
- Works on slow mobile networks and on low-end devices.

## What to cover

1. Clarifying questions and scope (what is out of scope?).
2. Component design: which components, which props, who owns what state.
3. Data flow from keystroke to rendered suggestion, including race conditions.
4. API shape: request, response, caching headers.
5. Performance: debounce, caching, prefetching, rendering.
6. Accessibility: roles, ARIA attributes, announcements.
7. Trade-offs and what you would do differently at larger scale.

## Example flow

| User action | Expected behaviour |
|---|---|
| Focuses empty input | Recent searches appear |
| Types `ip` | After a short pause, suggestions for `ip` appear |
| Types `iph` quickly, then `iphone` | Only one request for `iphone` is needed, and the popup never shows results for an older query after newer ones |
| Presses Down twice then Enter | The second suggestion is selected and the results page opens |
| Presses Escape | Popup closes, text stays |
