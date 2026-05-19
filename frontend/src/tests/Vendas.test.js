import {
  render,
  screen,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import { Provider } from "react-redux";

import { configureStore } from "@reduxjs/toolkit";

import Vendas from "../pages/Vendas";

// MOCK DOS REDUCERS
const mockStore =
  configureStore({
    reducer: {
      vendas: (
        state = {
          list: [],
          status: "succeeded",
        }
      ) => state,

      clientes: (
        state = {
          list: [],
        }
      ) => state,

      vendedores: (
        state = {
          list: [],
        }
      ) => state,
    },
  });

describe(
  "Tela de vendas",
  () => {
    test(
      "deve renderizar botão nova venda",
      () => {
        render(
          <Provider store={mockStore}>
            <Vendas />
          </Provider>
        );

        expect(
          screen.getByText(
            "Nova Venda"
          )
        ).toBeInTheDocument();
      }
    );

    test(
      "deve abrir formulário",
      async () => {
        render(
          <Provider store={mockStore}>
            <Vendas />
          </Provider>
        );

        const botao =
          screen.getByText(
            "Nova Venda"
          );

        await userEvent.click(
          botao
        );

        expect(
          screen.getByText(
            "Cadastrar Nova Venda"
          )
        ).toBeInTheDocument();
      }
    );
  }
);