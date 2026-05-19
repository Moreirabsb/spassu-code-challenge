from django.db import models
from vendas.models import Venda, ItemVenda


def total_vendas_por_vendedor(vendedor_id):
    return Venda.objects.filter(vendedor_id=vendedor_id).count()


def total_comissoes_por_vendedor(vendedor_id):
    return (
        ItemVenda.objects.filter(venda__vendedor_id=vendedor_id).aggregate(
            total_comissao=models.Sum("valor_comissao")
        )["total_comissao"]
        or 0
    )
