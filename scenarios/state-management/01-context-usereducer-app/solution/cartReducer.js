/**
 * WHAT:  A shopping cart built with a pure reducer, two React contexts and custom hooks.
 * WHY:   "Context + useReducer" is the standard answer to "how do you manage shared state
 *        without a library?". Interviewers check purity, immutability and re-render awareness.
 * HOW:
 *   1. cartReducer.js: pure function (state, action) => newState, plus selectors.
 *   2. CartContext.js: useReducer inside a provider. State and dispatch go in TWO contexts.
 *   3. Custom hooks (useCart, useCartDispatch) hide the context and guard against misuse.
 *   4. Components read state with useCart() and send actions with useCartDispatch().
 * EDGE CASES: adding the same product twice, qty set to 0 or below, unknown action type,
 *             hook used outside the provider.
 */

// STEP 1: the shape of the state. Analogy: the bank statement the teller keeps.
export const initialState = { items: [] };

// STEP 2: the reducer. Same input must always give the same output.
// INTERVIEW TIP: say "pure, no mutation, no side effects" out loud.
export function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const existing = state.items.find((item) => item.id === action.product.id);
      if (existing) {
        // Already in the cart: build a NEW array, with one NEW item object.
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === existing.id ? { ...item, qty: item.qty + 1 } : item
          ),
        };
      }
      // New product: spread the old items and append a fresh object.
      // COMMON MISTAKE: state.items.push(...) mutates the old array. React compares by
      // reference, sees the same array, and skips the re-render.
      return { ...state, items: [...state.items, { ...action.product, qty: 1 }] };
    }

    case "setQty": {
      // A quantity of 0 or less means "remove it". One rule, no zombie rows.
      if (action.qty <= 0) {
        return { ...state, items: state.items.filter((item) => item.id !== action.id) };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id ? { ...item, qty: action.qty } : item
        ),
      };
    }

    case "remove":
      return { ...state, items: state.items.filter((item) => item.id !== action.id) };

    case "clear":
      return initialState;

    default:
      // COMMON MISTAKE: `return state` here hides typos like "ad" instead of "add".
      throw new Error(`Unknown cart action: ${action.type}`);
  }
}

// STEP 3: selectors. Derived data is computed, never stored.
// Two copies of the same truth (items AND total) will eventually disagree.
export function selectTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

export function selectCount(items) {
  return items.reduce((sum, item) => sum + item.qty, 0);
}
