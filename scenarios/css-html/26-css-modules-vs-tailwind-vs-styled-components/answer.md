# CSS Modules vs Tailwind vs styled-components

**CSS Modules scope plain CSS files per component, Tailwind composes small utility classes in the markup, and styled-components writes CSS inside JavaScript at runtime.** All three solve global CSS collisions; they differ in where styles live and when they are generated.

## Analogy
Dressing a team: **CSS Modules** = each person has their own labelled locker with normal clothes. **Tailwind** = a shared wardrobe of standard pieces everyone mixes (a uniform kit). **styled-components** = a tailor who sews each outfit on demand while people are already on stage.

## Key points
| | CSS Modules | Tailwind CSS | styled-components |
|---|---|---|---|
| Where styles live | `Button.module.css` next to the component | utility classes in JSX (`className="px-4 py-2 rounded"`) | template literals in JS (`styled.button`) |
| Scoping | build step hashes class names | no scoping needed, utilities are atomic | generated unique class names at runtime |
| Dynamic styles | toggle classes (`clsx`), CSS variables | conditional classes, `data-*` variants, CSS variables | props in the template, most natural |
| Theming | CSS variables, any pattern | `tailwind.config` tokens, `dark:` variant, CSS variables | `ThemeProvider` context |
| Runtime cost | none, plain CSS file | none, one small generated CSS file | yes: JS parses and injects styles |
| Server Components | works | works | needs `"use client"` and a registry for SSR |
| Learning curve | low (it is CSS) | medium (learn the utility names) | low to medium |
| Dead CSS | possible, but scoped per file | removed automatically (only used classes) | removed with the component |
| Consistency | up to the team | enforced by the design scale | up to the team |
| Weak spot | naming and composition across files, no built in design scale | long class strings, harder to read | runtime overhead, maintenance mode for the library |

- All three produce scoped or atomic styles, so global collisions are no longer the main issue.
- Build time CSS (Modules, Tailwind) fits React Server Components and streaming best, because no JS has to run to create styles.
- styled-components is in maintenance mode, and runtime CSS in JS has a measurable cost on slow devices; many teams are moving away from it.
- Dynamic values with all three can use **CSS variables**: set `style={{ "--accent": color }}` and read `var(--accent)` in CSS. That keeps styles static and values dynamic.
- Tailwind v4 uses CSS first configuration and `@theme` variables for tokens.

## What to say in the interview
"For a new Next.js app with a team of six, I would pick Tailwind with a small set of shared components, because the design scale enforces consistency and it has no runtime cost, which fits Server Components. I would use CSS Modules for the few places that need real CSS, such as complex animations. I would avoid styled-components in a new project because of its runtime cost and RSC friction, but I would keep it in an existing codebase where migrating is not worth it."

Where I would choose differently: a design system that must ship to many consumers without a build setup, or a team that does not know utility CSS and needs plain CSS skills. Then CSS Modules (or plain CSS with CSS variables) is the safer choice.

## Common mistakes
- Saying one is "best" without naming the context (team, framework, existing code).
- Forgetting runtime cost and Server Components when talking about CSS in JS.
- Claiming Tailwind means no CSS knowledge is needed (it needs more, not less).
- Using inline `style` for everything instead of one of these systems (no pseudo classes, no media queries).
- Mixing all three in one codebase without a rule.

## Common follow-up questions
- How would you build a Button with variants (`primary`, `ghost`, sizes) in each?
- How do you share design tokens between them?
- How do you migrate step by step?
- What are CSS variables and how do they help here?
