import {createReducer, createSlice} from "@reduxjs/toolkit";

const cartSlice=createSlice({
    name:"carts",
    initialState:{
        items:[]
    },
    reducers: {

    addToCart: (state, action) => {
      state.items.push(action.payload);
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },
    // // buyItem:(state,action) => {

    // },

    clearCart: (state) => {
      state.items = [];
    },

  },
});
export const {addToCart,removeFromCart,clearCart} = cartSlice.actions;
export default cartSlice.reducer