import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchResturant=createAsyncThunk('/data/fetchReturant', async ()=>{
    const response = await axios.get("https://www.swiggy.com/dapi/restaurants/list/v5?lat=25.3176452&lng=82.9739144&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
    return response;
})

const bodySlice=createSlice({
    name:'body',
    initialState: {
        restReponse:[],
        eror:null,
        resturantStatus:'idle'
    },
    reducers: { },
    extraReducers:(builder)=>{
        builder
       .addCase(fetchResturant.pending, (state, action) => {
        state.resturantStatus = 'loading';
        })

        .addCase(fetchResturant.fulfilled, (state, action) => {
            state.resturantStatus ='succeeded';
            state.restReponse = action.payload;
        })
        .addCase(fetchResturant.rejected, (state, action) => {
            state.resturantStatus = 'failed';
            state.error = action.error.message;
        })
       }
    }
    
    
)
export default bodySlice.reducer;