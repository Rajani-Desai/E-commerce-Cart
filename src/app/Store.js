import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/productSlice/ProductSlice";
import cartReducer from "../features/cartSlice/CartSlice";

export const store = configureStore({

  reducer: {
    products: productsReducer,
    cart: cartReducer,

  },
});
export default store;