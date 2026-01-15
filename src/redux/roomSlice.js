import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  roomList: [
    {
      id: 1,
      type: "Deluxe",
      price: 2500,
      amenities: ["AC", "WiFi", "TV"],
      availableRooms: 5,
      bookedQty: 0,
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    },
    {
      id: 2,
      type: "Luxury",
      price: 4000,
      amenities: ["AC", "WiFi", "TV", "Bathtub"],
      availableRooms: 3,
      bookedQty: 0,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    },
  ],
  totalAmount: 0,
};

const roomSlice = createSlice({
  name: "room",
  initialState,
  reducers: {
    bookRoom: (state, action) => {
      const room = state.roomList.find(
        (r) => r.id === action.payload
      );

      if (room && room.availableRooms > 0) {
        room.availableRooms -= 1;
        room.bookedQty += 1;
        state.totalAmount += room.price;
      }
    },

    removeRoom: (state, action) => {
      const room = state.roomList.find(
        (r) => r.id === action.payload
      );

      if (room && room.bookedQty > 0) {
        room.availableRooms += 1;
        room.bookedQty -= 1;
        state.totalAmount -= room.price;
      }
    },

    clearBooking: (state) => {
      state.roomList.forEach((room) => {
        room.availableRooms += room.bookedQty;
        room.bookedQty = 0;
      });
      state.totalAmount = 0;
    },
  },
});

export const { bookRoom, removeRoom, clearBooking } =
  roomSlice.actions;

export default roomSlice.reducer;
