import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import axios from "axios";

const API_URL =
  process.env.REACT_APP_API_URL
    ? `${process.env.REACT_APP_API_URL}/api/parametros-comissao/`
    : "http://localhost:8000/api/parametros-comissao/";

// LISTAR
export const fetchParametrosComissao =
  createAsyncThunk(
    "parametrosComissao/fetch",
    async () => {
      const response =
        await axios.get(API_URL);

      return response.data;
    }
  );

// ADICIONAR
export const addParametroComissao =
  createAsyncThunk(
    "parametrosComissao/add",
    async (dados) => {
      const response =
        await axios.post(
          API_URL,
          dados
        );

      return response.data;
    }
  );

// EDITAR
export const updateParametroComissao =
  createAsyncThunk(
    "parametrosComissao/update",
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
export const deleteParametroComissao =
  createAsyncThunk(
    "parametrosComissao/delete",
    async (id) => {
      await axios.delete(
        `${API_URL}${id}/`
      );

      return id;
    }
  );

const parametrosComissaoSlice =
  createSlice({
    name: "parametrosComissao",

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
          fetchParametrosComissao.pending,
          (state) => {
            state.status =
              "loading";
          }
        )

        .addCase(
          fetchParametrosComissao.fulfilled,
          (state, action) => {
            state.status =
              "succeeded";

            state.list =
              action.payload;
          }
        )

        .addCase(
          fetchParametrosComissao.rejected,
          (state, action) => {
            state.status =
              "failed";

            state.error =
              action.error.message;
          }
        )

        // ADD
        .addCase(
          addParametroComissao.fulfilled,
          (state, action) => {
            state.list.push(
              action.payload
            );
          }
        )

        // UPDATE
        .addCase(
          updateParametroComissao.fulfilled,
          (state, action) => {
            const index =
              state.list.findIndex(
                (item) =>
                  item.id ===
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
          deleteParametroComissao.fulfilled,
          (state, action) => {
            state.list =
              state.list.filter(
                (item) =>
                  item.id !==
                  action.payload
              );
          }
        );
    },
  });

export default
  parametrosComissaoSlice.reducer;