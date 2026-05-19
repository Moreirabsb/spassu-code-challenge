import {
  calcularComissaoComRegra,
} from "../utils/comissaoUtils";

describe(
  "Regra de comissão",
  () => {
    test(
      "deve aplicar comissão normal",
      () => {
        const resultado =
          calcularComissaoComRegra(
            5,
            1000,
            null
          );

        expect(resultado).toBe(50);
      }
    );

    test(
      "deve aplicar percentual mínimo",
      () => {
        const resultado =
          calcularComissaoComRegra(
            2,
            1000,
            {
              min_percentual: 3,
              max_percentual: 5,
            }
          );

        expect(resultado).toBe(30);
      }
    );

    test(
      "deve aplicar percentual máximo",
      () => {
        const resultado =
          calcularComissaoComRegra(
            10,
            1000,
            {
              min_percentual: 3,
              max_percentual: 5,
            }
          );

        expect(resultado).toBe(50);
      }
    );

    test(
      "deve manter percentual dentro da faixa",
      () => {
        const resultado =
          calcularComissaoComRegra(
            4,
            1000,
            {
              min_percentual: 3,
              max_percentual: 5,
            }
          );

        expect(resultado).toBe(40);
      }
    );
  }
);