/**
 * WHAT:  The cart reducer: every way the cart can change, in one pure function.
 * WHY:   Interviewers want to see pure, immutable updates and a clear action list.
 * HOW:
 *   1. State is an array of lines: { id, name, price (cents), qty }.
 *   2. Each action returns a NEW array (map / filter / spread), never a mutated one.
 *   3. Unknown actions throw, so a typo in a dispatch is caught immediately.
 * EDGE CASES: adding an existing product, decrementing to 0, removing a missing id.
 */
export const initialCart = [];

export function cartReducer(cart, action) {
  switch (action.type) {
    // STEP 1: add. Existing product -> qty + 1, new product -> new line.
    case "add": {
      const exists = cart.some((line) => line.id === action.product.id);
      if (exists) {
        return cart.map((line) =>
          line.id === action.product.id ? { ...line, qty: line.qty + 1 } : line
        );
      }
      return [...cart, { ...action.product, qty: 1 }];
    }

    // STEP 2: +1 on one line. map returns the same line object for every other id.
    // COMMON MISTAKE: `line.qty++` mutates state, React may skip the re-render.
    case "increment":
      return cart.map((line) =>
        line.id === action.id ? { ...line, qty: line.qty + 1 } : line
      );

    // STEP 3: -1, then drop any line that hit zero.
    case "decrement":
      return cart
        .map((line) => (line.id === action.id ? { ...line, qty: line.qty - 1 } : line))
        .filter((line) => line.qty > 0);

    // STEP 4: remove a whole line, and clear everything.
    case "remove":
      return cart.filter((line) => line.id !== action.id);

    case "clear":
      return initialCart;

    // INTERVIEW TIP: throwing on unknown actions turns typos into loud errors.
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}
