from decimal import Decimal

from django.test import TestCase

from vendas.services.comissao import (
    calcular_comissao,
)


class ComissaoServiceTest(TestCase):
    def test_calculo_comissao(self):
        valor = calcular_comissao(10, 2.50, 5.0)

        self.assertEqual(valor, Decimal("1.25"))

    def test_comissao_zero(self):
        valor = calcular_comissao(10, 2.50, 0)

        self.assertEqual(valor, Decimal("0"))

    def test_quantidade_zero(self):
        valor = calcular_comissao(0, 10, 5)

        self.assertEqual(valor, Decimal("0"))

    def test_valores_decimais(self):
        valor = calcular_comissao(2, 19.99, 7.5)

        self.assertEqual(valor, Decimal("2.9985"))
