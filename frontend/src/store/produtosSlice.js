import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import axios from "axios";

const API_URL =
  process.env.REACT_APP_API_URL
    ? `${process.env.REACT_APP_API_URL}/api/produtos/`
    : "http://localhost:8000/api/produtos/";

export const fetchProdutos =
  createAsyncThunk(
    "produtos/fetchProdutos",
    async () => {
      const response =
        await axios.get(API_URL);

      return response.data;
    }
  );

const produtosSlice = createSlice({
  name: "produtos",

  initialState: {
    list: [],
    status: "idle",
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(
        fetchProdutos.pending,
        (state) => {
          state.status = "loading";
        }
      )

      .addCase(
        fetchProdutos.fulfilled,
        (state, action) => {
          state.status = "succeeded";

          state.list =
            action.payload;
        }
      )

      .addCase(
        fetchProdutos.rejected,
        (state, action) => {
          state.status = "failed";

          state.error =
            action.error.message;
        }
      );
  },
});

export default produtosSlice.reducer;