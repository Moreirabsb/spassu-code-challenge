import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Thunk para buscar comissões por período
export const fetchComissoes = createAsyncThunk(
  "comissoes/fetchComissoes",
  async ({ dataInicio, dataFim }) => {
    const response = await axios.get("http://localhost:8000/comissoes/", {
      params: { data_inicio: dataInicio, data_fim: dataFim },
    });
    return response.data;
  }
);

const comissoesSlice = createSlice({
  name: "comissoes",
  initialState: {
    list: [],
    totalGeral: 0,
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchComissoes.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchComissoes.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload.vendedores;
        state.totalGeral = action.payload.total_geral;
      })
      .addCase(fetchComissoes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default comissoesSlice.reducer;
