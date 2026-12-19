// The cart state lives here. Shape: { items: [{ id, name, price, qty }] }
export const initialState = { items: [] };

// TODO: implement the reducer. It must be PURE: never mutate `state`.
// Actions: add { product }, setQty { id, qty }, remove { id }, clear.
// Hint: use map / filter / spread to build new arrays and objects.
// Hint: an unknown action type should throw an Error.
export function cartReducer(state, action) {
  switch (action.type) {
    default:
      return state;
  }
}

// TODO: total price = sum of price * qty. Hint: items.reduce(...)
export function selectTotal(items) {
  return 0;
}

// TODO: total number of units = sum of qty.
export function selectCount(items) {
  return 0;
}
