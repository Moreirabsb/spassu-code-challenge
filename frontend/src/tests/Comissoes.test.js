import {
  render,
  screen,
} from "@testing-library/react";

import Comissoes from "../pages/Comissoes";

describe(
  "Tela de comissões",
  () => {
    test(
      "deve renderizar título",
      () => {
        render(<Comissoes />);

        expect(
          screen.getByText(
            "Relatório de Comissões"
          )
        ).toBeInTheDocument();
      }
    );

    test(
      "deve renderizar filtros",
      () => {
        render(<Comissoes />);

        expect(
          screen.getByLabelText(
            "Data Início"
          )
        ).toBeInTheDocument();

        expect(
          screen.getByLabelText(
            "Data Fim"
          )
        ).toBeInTheDocument();
      }
    );
  }
);