import { createContext, useContext, useReducer } from "react";
import { cartReducer, initialState } from "./cartReducer";

// STEP 4: two contexts. The default `null` lets us detect "no provider".
// Analogy: one notice board for the data (changes often), one mailbox for sending
// requests (the address never changes).
const CartStateContext = createContext(null);
const CartDispatchContext = createContext(null);

export function CartProvider({ children }) {
  // STEP 5: useReducer returns the current state and a dispatch function.
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // INTERVIEW TIP: `dispatch` is stable between renders, so consumers of
  // CartDispatchContext are NOT re-rendered when the cart changes.
  // COMMON MISTAKE: <Ctx.Provider value={{ state, dispatch }}> creates a new object each
  // render, so every consumer re-renders every time.
  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>{children}</CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}

// STEP 6: custom hooks. They fail loudly instead of returning undefined.
export function useCart() {
  const state = useContext(CartStateContext);
  if (state === null) throw new Error("useCart must be used inside <CartProvider>");
  return state;
}

export function useCartDispatch() {
  const dispatch = useContext(CartDispatchContext);
  if (dispatch === null) throw new Error("useCartDispatch must be used inside <CartProvider>");
  return dispatch;
}
