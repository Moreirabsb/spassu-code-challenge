export const calcularComissaoComRegra = (
  percentualProduto,
  totalItem,
  regraDia
) => {
  let percentualAplicado =
    Number(percentualProduto);

  if (regraDia) {
    const min = Number(
      regraDia.min_percentual
    );

    const max = Number(
      regraDia.max_percentual
    );

    if (percentualAplicado < min) {
      percentualAplicado = min;
    }

    if (percentualAplicado > max) {
      percentualAplicado = max;
    }
  }

  return Number(
    (
      totalItem *
      (percentualAplicado / 100)
    ).toFixed(2)
  );
};