// The cart is an array of lines: { id, name, price, qty }  (price in cents).
export const initialCart = [];

// A reducer is a PURE function: (state, action) => newState. Never mutate `cart`.
export function cartReducer(cart, action) {
  switch (action.type) {
    case "add":
      // TODO: if a line with action.product.id exists, return a copy with qty + 1.
      // Otherwise append { ...action.product, qty: 1 }. Hint: cart.find, cart.map, [...cart, x]
      return cart;

    case "increment":
      // TODO: qty + 1 for the line whose id === action.id (use map).
      return cart;

    case "decrement":
      // TODO: qty - 1 for that line, and drop lines that reach 0 (map then filter).
      return cart;

    case "remove":
      // TODO: remove the line whose id === action.id (filter).
      return cart;

    case "clear":
      // TODO: return an empty cart.
      return cart;

    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}
