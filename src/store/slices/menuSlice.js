import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const initialState = {
  menuItems: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: '',
  selectedCategory: 'All',
};

// Get menu items
export const getMenuItems = createAsyncThunk(
  'menu/getAll',
  async (category, thunkAPI) => {
    try {
      const url = category && category !== 'All' 
        ? `${API_URL}/menu?category=${category}` 
        : `${API_URL}/menu`;
      const response = await axios.get(url);
      return response.data.data;
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = false;
      state.message = '';
    },
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getMenuItems.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getMenuItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.menuItems = action.payload;
      })
      .addCase(getMenuItems.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset, setCategory } = menuSlice.actions;
export default menuSlice.reducer;
