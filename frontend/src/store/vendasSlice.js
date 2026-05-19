import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import axios from "axios";

// URL API
const API_URL = process.env.REACT_APP_API_URL
  ? `${process.env.REACT_APP_API_URL}/api/vendas/`
  : "http://localhost:8000/api/vendas/";

// LISTAR
export const fetchVendas =
  createAsyncThunk(
    "vendas/fetchVendas",
    async () => {
      const response =
        await axios.get(API_URL);

      return response.data;
    }
  );

// ADICIONAR
export const addVenda =
  createAsyncThunk(
    "vendas/addVenda",
    async (novaVenda) => {
      const response =
        await axios.post(
          API_URL,
          novaVenda
        );

      return response.data;
    }
  );

// ATUALIZAR
export const updateVenda =
  createAsyncThunk(
    "vendas/updateVenda",
    async ({ id, dados }) => {
      const response =
        await axios.patch(
          `${API_URL}${id}/`,
          dados
        );

      return response.data;
    }
  );

// EXCLUIR
export const deleteVenda =
  createAsyncThunk(
    "vendas/deleteVenda",
    async (id) => {
      await axios.delete(
        `${API_URL}${id}/`
      );

      return id;
    }
  );

const vendasSlice = createSlice({
  name: "vendas",

  initialState: {
    list: [],
    status: "idle",
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // FETCH
      .addCase(
        fetchVendas.pending,
        (state) => {
          state.status =
            "loading";
        }
      )

      .addCase(
        fetchVendas.fulfilled,
        (state, action) => {
          state.status =
            "succeeded";

          state.list =
            action.payload;
        }
      )

      .addCase(
        fetchVendas.rejected,
        (state, action) => {
          state.status =
            "failed";

          state.error =
            action.error.message;
        }
      )

      // ADD
      .addCase(
        addVenda.fulfilled,
        (state, action) => {
          state.list.push(
            action.payload
          );
        }
      )

      // UPDATE
      .addCase(
        updateVenda.fulfilled,
        (state, action) => {
          const index =
            state.list.findIndex(
              (v) =>
                v.id ===
                action.payload.id
            );

          if (index !== -1) {
            state.list[index] =
              action.payload;
          }
        }
      )

      // DELETE
      .addCase(
        deleteVenda.fulfilled,
        (state, action) => {
          state.list =
            state.list.filter(
              (v) =>
                v.id !==
                action.payload
            );
        }
      );
  },
});

export default vendasSlice.reducer;