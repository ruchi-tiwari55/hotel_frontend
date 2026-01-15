import { createSlice } from "@reduxjs/toolkit";

const roomsCartSlice = createSlice({
  name: "roomsCart",
  initialState: {
    rooms: [],
  },
  reducers: {
    addRoom: (state, action) => {
      state.rooms.push(action.payload);
    },
    removeRoom: (state, action) => {
      state.rooms = state.rooms.filter(
        (room) => room.id !== action.payload
      );
    },
    clearRooms: (state) => {
      state.rooms = [];
    },
  },
});

export const { addRoom, removeRoom, clearRooms } =
  roomsCartSlice.actions;

export default roomsCartSlice.reducer;
