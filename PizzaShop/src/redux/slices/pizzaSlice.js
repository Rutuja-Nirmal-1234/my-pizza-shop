import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk to fetch pizzas from backend
export const fetchPizzas = createAsyncThunk("pizzas/fetchPizzas", async () => {
  const response = await axios.get("http://localhost:5000/api/pizzas");
  return response.data;
});

const pizzaSlice = createSlice({
  name: "pizzas",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPizzas.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPizzas.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchPizzas.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default pizzaSlice.reducer;