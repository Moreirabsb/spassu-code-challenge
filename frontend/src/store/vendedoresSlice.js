import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL
  ? `${process.env.REACT_APP_API_URL}/api/vendedores/`
  : "http://localhost:8000/api/vendedores/";

// Buscar lista de vendedores
export const fetchVendedores = createAsyncThunk("vendedores/fetchVendedores", async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

const vendedoresSlice = createSlice({
  name: "vendedores",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVendedores.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchVendedores.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchVendedores.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default vendedoresSlice.reducer;
