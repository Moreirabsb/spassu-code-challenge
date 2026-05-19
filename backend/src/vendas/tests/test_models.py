from django.test import TestCase
from vendas.models import Produto


class ProdutoModelTest(TestCase):
    def test_criar_produto(self):
        produto = Produto.objects.create(
            codigo="P001",
            descricao="Caneta Azul",
            valor_unitario=2.50,
            percentual_comissao=5.0,
        )
        self.assertEqual(produto.codigo, "P001")
        self.assertEqual(produto.descricao, "Caneta Azul")
