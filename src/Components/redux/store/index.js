import { configureStore } from "@reduxjs/toolkit";
import bodySlice from "../slice/BodyReducer";
import weatherSlice from "../slice/weatherSlice";

import CartSlice from '../slice/CartSlice'
const store= configureStore({
    reducer: {
        // Define your reducers here
        BodyReducer:bodySlice,
        weather: weatherSlice,
     
        cart: CartSlice
    }
})
export default store ;