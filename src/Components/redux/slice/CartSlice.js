// store/CartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [],
  },
  reducers: {
    addToCart: (state, action) => {

      state.cartItems.push(action.payload);
    },
    removeFromCart: (state, action) => {
      const index = state.cartItems.findIndex(
        (item) => item.id === action.payload
      );

      if (index !== -1) {
        state.cartItems.splice(index, 1);
      }
    },

  },
});

export const { addToCart, removeFromCart } = CartSlice.actions;
export default CartSlice.reducer;
