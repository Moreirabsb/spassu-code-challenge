from decimal import Decimal
from django.utils import timezone
from django.test import TestCase

from vendas.models import (
    Cliente,
    Produto,
    Vendedor,
    Venda,
    ItemVenda,
)

from vendas.services.metrics import (
    atualizar_metricas_vendedor,
)

from vendas.services.metrics import (
    total_vendas_por_vendedor,
    total_comissoes_por_vendedor,
)


class MetricasTest(TestCase):
    def setUp(self):
        self.cliente = Cliente.objects.create(
            nome="Cliente Teste", email="cliente@email.com", telefone="99999-9999"
        )

        self.vendedor = Vendedor.objects.create(
            nome="Vendedor Teste", email="vendedor@email.com", telefone="88888-8888"
        )

        self.produto = Produto.objects.create(
            codigo="P001", descricao="Produto", valor_unitario=10, percentual_comissao=5
        )

        self.venda = Venda.objects.create(
            numero_nf="1",
            data_hora=timezone.now(),
            cliente=self.cliente,
            vendedor=self.vendedor,
        )

        ItemVenda.objects.create(
            venda=self.venda,
            produto=self.produto,
            quantidade=2,
            preco_unitario=10,
            percentual_comissao=5,
            valor_comissao=1,
        )

    def test_total_vendas_por_vendedor(self):
        total = total_vendas_por_vendedor(self.vendedor.id)

        self.assertEqual(total, 1)

    def test_total_comissoes_por_vendedor(self):
        total = total_comissoes_por_vendedor(self.vendedor.id)

        self.assertEqual(total, Decimal("1"))

    def test_atualizar_metricas(self):
        resultado = atualizar_metricas_vendedor(self.vendedor.id)

        self.assertEqual(resultado["total_vendas"], 1)

        self.assertEqual(resultado["total_comissao"], Decimal("1"))
