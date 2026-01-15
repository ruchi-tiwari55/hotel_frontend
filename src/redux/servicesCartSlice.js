import { createSlice } from "@reduxjs/toolkit";

const servicesCartSlice = createSlice({
  name: "servicesCart",
  initialState: {
    items: [],
  },
  reducers: {
    addService: (state, action) => {
      state.items.push(action.payload);
    },
    removeService: (state, action) => {
      state.items = state.items.filter(
        (item) => item.item !== action.payload
      );
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addService, removeService, clearCart } =
  servicesCartSlice.actions;

export default servicesCartSlice.reducer;
