import { configureStore } from "@reduxjs/toolkit";
import bodySlice from "../slice/BodyReducer";


import CartSlice from '../slice/CartSlice'
const store= configureStore({
    reducer: {
        // Define your reducers here
        BodyReducer:bodySlice,
  
     
        cart: CartSlice
    }
})
export default store ;