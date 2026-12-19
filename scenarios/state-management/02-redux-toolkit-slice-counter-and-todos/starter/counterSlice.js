import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    // TODO: add the reducers: increment, decrement, incrementByAmount(n), reset.
    // Hint: inside createSlice you may write `state.value += 1`. Immer makes it safe.
  },
});

// TODO: once the reducers exist, these exports will have real action creators.
export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;
export const selectCount = (state) => state.counter.value;
export default counterSlice.reducer;
