from django.test import TestCase
from django.utils import timezone

from vendas.models import (
    Produto,
    Cliente,
    Vendedor,
    Venda,
)

from vendas.serializers import (
    VendaSerializer,
)


class VendaSerializerTest(TestCase):
    def setUp(self):
        self.cliente = Cliente.objects.create(
            nome="Cliente", email="cliente@email.com", telefone="99999-9999"
        )

        self.vendedor = Vendedor.objects.create(
            nome="Vendedor", email="vendedor@email.com", telefone="88888-8888"
        )

        self.produto = Produto.objects.create(
            codigo="P001", descricao="Caneta", valor_unitario=10, percentual_comissao=5
        )

    def test_create_venda_serializer(self):

        payload = {
            "numero_nf": "1",
            "data_hora": timezone.now(),
            "cliente": self.cliente.id,
            "vendedor": self.vendedor.id,
            "itens": [
                {
                    "produto": self.produto.id,
                    "quantidade": 2,
                    "preco_unitario": 10,
                    "percentual_comissao": 5,
                    "valor_comissao": 1,
                }
            ],
        }

        serializer = VendaSerializer(data=payload)

        self.assertTrue(serializer.is_valid(), serializer.errors)

        venda = serializer.save()

        self.assertEqual(venda.itens.count(), 1)

    def test_valor_total_serializer(self):

        venda = Venda.objects.create(
            numero_nf="1",
            data_hora=timezone.now(),
            cliente=self.cliente,
            vendedor=self.vendedor,
        )

        venda.itens.create(
            produto=self.produto,
            quantidade=2,
            preco_unitario=10,
            percentual_comissao=5,
            valor_comissao=1,
        )

        serializer = VendaSerializer(venda)

        self.assertEqual(serializer.data["valor_total"], 20)

    def test_update_venda_serializer(self):
        venda = Venda.objects.create(
            numero_nf="1",
            data_hora=timezone.now(),
            cliente=self.cliente,
            vendedor=self.vendedor,
        )

        venda.itens.create(
            produto=self.produto,
            quantidade=1,
            preco_unitario=10,
            percentual_comissao=5,
            valor_comissao=0.5,
        )

        payload = {
            "numero_nf": "2",
            "data_hora": timezone.now(),
            "cliente": self.cliente.id,
            "vendedor": self.vendedor.id,
            "itens": [
                {
                    "produto": self.produto.id,
                    "quantidade": 3,
                    "preco_unitario": 10,
                    "percentual_comissao": 5,
                    "valor_comissao": 1.5,
                }
            ],
        }

        serializer = VendaSerializer(venda, data=payload)

        self.assertTrue(serializer.is_valid(), serializer.errors)

        venda_atualizada = serializer.save()

        self.assertEqual(venda_atualizada.numero_nf, "2")

        self.assertEqual(venda_atualizada.itens.count(), 1)
