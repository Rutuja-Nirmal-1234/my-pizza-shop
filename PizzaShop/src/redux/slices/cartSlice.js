import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API } from "../../services/api";

// 1. Get Cart
const getCart = createAsyncThunk("cart/getCart", async (_, { rejectWithValue }) => {
  try {
    const response = await API.get("/cart");
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to fetch cart");
  }
});

// 2. Add to Cart
const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ pizzaId, quantity, size }, { rejectWithValue }) => {
    try {
      const response = await API.post("/cart/add", { pizzaId, quantity, size });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to add to cart");
    }
  }
);

// 3. Remove from Cart
const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async (pizzaId, { rejectWithValue }) => {
    try {
      const response = await API.delete(`/cart/remove/${pizzaId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to remove item");
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Get Cart
      .addCase(getCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(getCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add to Cart
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Remove from Cart
      .addCase(removeFromCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export { getCart, addToCart, removeFromCart };
export default cartSlice.reducer;