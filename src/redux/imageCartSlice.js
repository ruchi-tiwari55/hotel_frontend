import { createSlice } from "@reduxjs/toolkit";

const imageCartSlice = createSlice({
  name: "imageCart",
  initialState: {
    items: [],
    totalAmount: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      const room = action.payload;
      const exist = state.items.find((item) => item.id === room.id);

      if (!exist) {
        state.items.push({ ...room, qty: 1 });
        state.totalAmount += 2000; // per room price (example)
      }
    },

    removeFromCart: (state, action) => {
      const room = state.items.find(
        (item) => item.id === action.payload
      );

      if (room) {
        state.items = state.items.filter(
          (item) => item.id !== action.payload
        );
        state.totalAmount -= 2000;
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.totalAmount = 0;
    },
  },
});

export const { addToCart, removeFromCart, clearCart } =
  imageCartSlice.actions;

export default imageCartSlice.reducer;
