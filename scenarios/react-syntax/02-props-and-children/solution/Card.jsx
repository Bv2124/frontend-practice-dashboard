/**
 * WHAT:  A reusable Card that takes a title, an optional tone and any children.
 * WHY:   Props and children are the base of every React component. Interviewers
 *        check that you can destructure, set defaults and use the children slot.
 * HOW:
 *   1. Destructure the props object right in the parameter list.
 *   2. Give the optional prop a default value with "=".
 *   3. Build the class name from the tone with a template string.
 *   4. Render {children} where the caller's content should appear.
 * EDGE CASES: a missing tone falls back to "info"; no children renders an empty body.
 */
export default function Card({ title, tone = "info", children }) {
  // STEP 1: the parameter list above already did the destructuring.
  // INTERVIEW TIP: say "default value" out loud. It only applies to undefined, not null.
  // COMMON MISTAKE: writing the parameter as one object and then typing p.title everywhere.

  // STEP 2: a template string inside braces turns the tone into a class name.
  return (
    <section className={`card card-${tone}`}>
      {/* STEP 3: a normal prop is just a value in braces. */}
      <h3>{title}</h3>
      {/* STEP 4: children is the slot. Analogy: the cup you slide under the coffee machine. */}
      <div className="card-body">{children}</div>
    </section>
  );
}
