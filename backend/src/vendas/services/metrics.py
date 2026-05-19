from django.db import models
from prometheus_client import Gauge

from vendas.models import Venda, ItemVenda


# Métricas customizadas
vendas_por_vendedor = Gauge(
    "vendas_por_vendedor", "Total de vendas por vendedor", ["vendedor_id"]
)

comissoes_por_vendedor = Gauge(
    "comissoes_por_vendedor", "Total de comissões por vendedor", ["vendedor_id"]
)


def total_vendas_por_vendedor(vendedor_id):
    return Venda.objects.filter(vendedor_id=vendedor_id).count()


def total_comissoes_por_vendedor(vendedor_id):
    resultado = ItemVenda.objects.filter(venda__vendedor_id=vendedor_id).aggregate(
        total_comissao=models.Sum("valor_comissao")
    )

    return resultado["total_comissao"] or 0


def atualizar_metricas_vendedor(vendedor_id):
    # Conta total de vendas
    total_vendas = total_vendas_por_vendedor(vendedor_id)

    # Soma total de comissão
    total_comissao = total_comissoes_por_vendedor(vendedor_id)

    # Atualiza métricas
    vendas_por_vendedor.labels(vendedor_id=vendedor_id).set(total_vendas)

    comissoes_por_vendedor.labels(vendedor_id=vendedor_id).set(total_comissao)

    return {
        "total_vendas": total_vendas,
        "total_comissao": total_comissao,
    }
