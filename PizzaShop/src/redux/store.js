import { configureStore } from "@reduxjs/toolkit";
import pizzaReducer from "./slices/pizzaSlice";
import authReducer from "./slices/authSlice";

export const store = configureStore({
  reducer: {
    pizzas: pizzaReducer,
    auth: authReducer,
  },
});