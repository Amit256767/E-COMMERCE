import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async ({ keyword = "", category = "" }) => {
    const res = await axios.get(
      `http://localhost:5000/api/products?keyword=${keyword}&category=${category}`
    );
    return res.data;
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: { products: [], page: 1, pages: 1 },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.products = action.payload.products;
      state.page = action.payload.page;
      state.pages = action.payload.pages;
    });
  },
});

export default productSlice.reducer;
