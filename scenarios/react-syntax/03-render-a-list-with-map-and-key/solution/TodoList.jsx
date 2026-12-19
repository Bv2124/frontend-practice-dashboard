/**
 * WHAT:  Renders an array of todos as a <ul> with one <li> each.
 * WHY:   "Why do lists need keys?" is one of the most common React questions.
 *        Mapping data to elements is also the most common thing React code does.
 * HOW:
 *   1. Receive the array as a prop (destructured).
 *   2. Call .map inside { } between the <ul> tags.
 *   3. Return one <li> per item.
 *   4. Give each <li> key={todo.id}, a stable unique value from the data.
 * EDGE CASES: an empty array renders an empty <ul>.
 */
export default function TodoList({ todos }) {
  return (
    <ul>
      {/* STEP 1: .map turns each todo object into an <li>. */}
      {todos.map((todo) => (
        // STEP 2: the key goes on the element returned from map.
        // INTERVIEW TIP: key lets React match old items to new ones, so reorders move DOM nodes.
        // COMMON MISTAKE: key={index}. When the list reorders, React reuses the wrong node.
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
