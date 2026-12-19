import { createContext, useContext } from "react";
import { initialState } from "./cartReducer";

// TODO: create TWO contexts, one for the state and one for dispatch.
// For now there is a single placeholder so the app renders.
const CartStateContext = createContext(null);
const CartDispatchContext = createContext(null);

export function CartProvider({ children }) {
  // TODO: replace these placeholders with
  //   const [state, dispatch] = useReducer(cartReducer, initialState);
  // and provide `state` and `dispatch` through the two contexts.
  const state = initialState;
  const dispatch = () => {};
  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>{children}</CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}

// TODO: throw a helpful Error when the context is null (used outside the provider).
export function useCart() {
  return useContext(CartStateContext);
}

export function useCartDispatch() {
  return useContext(CartDispatchContext);
}
