/**
 * WHAT:  Composition demo. Card uses slots and children; ColorScope keeps a wrapper's
 *        state from re-rendering its (expensive) children.
 * WHY:   "Composition over configuration" is a core React design principle and the
 *        children trick is a favourite performance question.
 * HOW:
 *   1. Card accepts `header`, `footer` and `children`: any JSX can go in.
 *   2. Sections render only when the slot exists.
 *   3. ColorScope renders {children} created by App, so its own state changes
 *      reuse the same element objects and React skips them.
 *   4. SlowTree's counter proves it.
 * EDGE CASES: missing slots, children that depend on wrapper state (then pass a function),
 *             parent re-rendering (then children are new elements again).
 */

// STEP 1: slots are just props holding JSX. Analogy: a picture frame, you choose the picture.
export default function Card({ header, footer, children }) {
  return (
    <section className="card">
      {header && <header>{header}</header>}
      {/* STEP 2: `children` is the default slot (the body). */}
      <div className="body">{children}</div>
      {/* INTERVIEW TIP: no `showFooter` boolean needed. No footer element = no footer. */}
      {footer && <footer className="row">{footer}</footer>}
    </section>
  );
}
