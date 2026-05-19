import { configureStore } from "@reduxjs/toolkit";
import vendasReducer from "./vendasSlice";
import comissoesReducer from "./comissoesSlice";
import clientesReducer from "./clientesSlice";
import vendedoresReducer from "./vendedoresSlice";
import produtosReducer from "./produtosSlice";
import parametrosComissaoReducer from "./parametrosComissaoSlice";

const store = configureStore({
  reducer: {
    vendas: vendasReducer,
    comissoes: comissoesReducer,
    clientes: clientesReducer,
    vendedores: vendedoresReducer,
    produtos: produtosReducer,
    parametrosComissao: parametrosComissaoReducer,
  },
});

export default store;
