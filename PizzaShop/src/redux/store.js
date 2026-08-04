import { configureStore } from "@reduxjs/toolkit";
import pizzaReducer from "./slices/pizzaSlice";
import authReducer from "./slices/authSlice";
import cartReducer from "./slices/cartSlice";

export const store = configureStore({
  reducer: {
    pizzas: pizzaReducer,
    auth: authReducer,
    cart: cartReducer,
  },
});