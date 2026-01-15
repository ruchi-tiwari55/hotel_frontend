import { configureStore } from "@reduxjs/toolkit";
import roomReducer from "./roomSlice";
import imageCartReducer from "./imageCartSlice";
import servicesCartReducer from "./servicesCartSlice"
import roomsCartReducer from "./roomsCartSlice"

const store = configureStore({
  reducer: {
    room: roomReducer, // 🔴 VERY IMPORTANT
    imageCart: imageCartReducer,
    servicesCart: servicesCartReducer,
    roomsCart: roomsCartReducer,
  },
});

export default store;
