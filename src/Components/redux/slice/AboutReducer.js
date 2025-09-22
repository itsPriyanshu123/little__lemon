import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios'; // Import axios correctly
import React from 'react';

// Async Thunk for fetching data from JSONPlaceholder API
export const fetchData = createAsyncThunk('data/fetchData', async (_, thunkAPI) => {
  try {
    const [postResponse, userResponse] = await Promise.all([
      axios.get('https://jsonplaceholder.typicode.com/posts'),
      axios.get('https://jsonplaceholder.typicode.com/users')
    ]);
    return { 
      post: postResponse?.data, 
      user: userResponse?.data 
    };
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || error.message);
  }
});

// About Reducer Slice
const AboutReducer = createSlice({
  name: 'about',
  initialState: {
    aboutData: [],
    count: 0,
    error: null,
    aboutReducer: null,
    loading: false
  },
  reducers: {
    increment: (state) => {
      state.count += 7;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchData.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchData.fulfilled, (state, action) => {
      state.loading = false;
      state.aboutData = action.payload.post;
      state.aboutReducer = action.payload.user;
    });
    builder.addCase(fetchData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  }
});

export default AboutReducer.reducer;

// Function for making the Sarathi Bank API request (separate from fetchData)


