# Accessibility checklist

Your company is launching an e-commerce site in a market where accessibility is a legal requirement (WCAG 2.1 / 2.2 level AA). The existing UI uses many `div` buttons, low contrast grey text, a custom dropdown and a modal that traps nobody. You are asked to define what "accessible" means for the team and to give developers a checklist for every pull request.

## Task
Produce the checklist and the process.

1. **Structure it** by the four WCAG principles (Perceivable, Operable, Understandable, Robust) with concrete, testable items.
2. Explain **semantic HTML first** and when to use **ARIA** (and when not).
3. Cover **keyboard operation and focus management** for custom widgets (modal, menu, tabs, combobox), including route changes in a single page app.
4. Cover **forms, errors, images, media, colour contrast, motion, zoom and touch targets**.
5. Explain how to **announce dynamic changes** (live regions) and handle loading and error states.
6. Describe **testing**: automated checks, manual keyboard test, screen reader test, and how to put it into the **CI and review process**.
7. List the most **common mistakes** you see in React apps.

## What a strong answer covers
- Practical, verifiable items rather than "make it accessible".
- Native semantics over ARIA, plus correct ARIA patterns when needed.
- Focus management and keyboard support for dynamic UI.
- An honest view of automated testing limits and a repeatable process.
