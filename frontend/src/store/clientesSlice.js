import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL
  ? `${process.env.REACT_APP_API_URL}/api/clientes/`
  : "http://localhost:8000/api/clientes/";

// Buscar lista de clientes
export const fetchClientes = createAsyncThunk("clientes/fetchClientes", async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

const clientesSlice = createSlice({
  name: "clientes",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchClientes.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchClientes.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchClientes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default clientesSlice.reducer;
