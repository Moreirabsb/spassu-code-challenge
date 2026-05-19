from decimal import Decimal

def calcular_comissao(quantidade, preco_unitario, percentual):
    """
    Calcula o valor da comissão de um item de venda.
    """
    return Decimal(quantidade) * Decimal(preco_unitario) * (Decimal(percentual) / 100)
