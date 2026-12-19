# Specificity quiz

**Specificity is the score a browser uses to decide which of several conflicting CSS rules wins for one element.** The order of comparison is: importance, then specificity (inline, ids, classes, elements), then source order.

## Analogy
A court ranking: an inline style is the judge, an `#id` is a senior lawyer, classes are junior lawyers, element names are interns. One senior lawyer outranks any number of juniors. If two people have the same rank, whoever speaks last wins.

## Key points
- Score is written like **(inline, id, class, element)**:
  - inline `style=""` = (1,0,0,0)
  - `#id` = (0,1,0,0)
  - `.class`, `[attr]`, `:hover`, `:focus-visible` = (0,0,1,0)
  - `div`, `p`, `::before` = (0,0,0,1)
  - `*` and combinators (`>`, `+`, space) add 0
- Columns are compared left to right and never carry over: ten classes still lose to one id.
- **Same score**: later rule in the source wins.
- **`!important`** wins over normal declarations, regardless of specificity (among important ones, the normal rules apply again). Inline `!important` is stronger than stylesheet `!important`.
- **Inherited** values have no specificity at all, so any rule that targets the element wins.
- `:where()` counts as zero. `:is()`, `:not()` and `:has()` count as the most specific argument inside.
- **Cascade layers** (`@layer`) are compared before specificity: a later layer wins over an earlier one, and unlayered styles beat layered ones.

## Output (the quiz)

| Case | Result | Why |
|---|---|---|
| 1 | green | `#c1` is (0,1,0,0); `.case.warn` is only (0,0,2,0) |
| 2 | blue | Both `.c2`, same score, the later one wins |
| 3 | orange | Inline style (1,0,0,0) beats `#c3` |
| 4 | red | `.box p` is (0,0,1,1), `.c4` is (0,0,1,0) |
| 5 | purple | `!important` beats the `#c5` rule |
| 6 | teal | `:where(.box2)` adds 0, so `:where(.box2) .c6` ties with `.c6`; `.c6` is later |
| 7 | blue | `em { color: blue }` targets the element; the red on the parent is only inherited |

## What to say in the interview
"I think of specificity as a four part score: inline, ids, classes and attributes, then elements. Higher columns always win. When the score ties, source order decides. `!important` and inherited values sit outside that score, and `:where()` is zero. In practice I keep specificity low and flat with single class selectors (BEM or CSS Modules), and use cascade layers to control third party CSS."

## Common mistakes
- Thinking 11 classes beat 1 id (the columns do not carry over).
- Forgetting source order when scores tie, so moving an import changes the result.
- Fighting specificity with ever longer selectors or `!important` instead of lowering it.
- Believing an inherited colour can beat a direct rule.
- Overlooking that `:not(.x)` adds the specificity of `.x`.
- Using ids for styling (they are hard to override later).

## Common follow-up questions
- How do you override a third party stylesheet safely? (Put it in an earlier `@layer`, or match its selector and load later.)
- Is `!important` ever correct? (Utility classes, overriding inline styles you cannot edit, accessibility overrides such as reduced motion.)
- How does Tailwind or CSS Modules avoid specificity wars? (Single class selectors everywhere.)
