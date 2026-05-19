from decimal import Decimal


def calcular_comissao(
    quantidade,
    preco_unitario,
    percentual,
):
    quantidade = Decimal(str(quantidade))

    preco_unitario = Decimal(str(preco_unitario))

    percentual = Decimal(str(percentual))

    return quantidade * preco_unitario * (percentual / Decimal("100"))
