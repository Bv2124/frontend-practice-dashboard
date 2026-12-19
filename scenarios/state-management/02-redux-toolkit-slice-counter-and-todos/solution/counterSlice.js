import { createSlice } from "@reduxjs/toolkit";

// STEP 5: a second, tiny slice. One slice per feature keeps files small and ownership clear.
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment(state) {
      state.value += 1; // safe: `state` is an Immer draft
    },
    decrement(state) {
      state.value -= 1;
    },
    // The action payload is whatever you pass: incrementByAmount(10) -> payload 10.
    incrementByAmount(state, action) {
      state.value += action.payload;
    },
    reset(state) {
      state.value = 0;
    },
  },
});

export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;
export const selectCount = (state) => state.counter.value;
export default counterSlice.reducer;
