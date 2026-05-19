from django.test import TestCase
from vendas.services.comissao import calcular_comissao

class ComissaoServiceTest(TestCase):
    def test_calculo_comissao(self):
        valor = calcular_comissao(10, 2.50, 5.0)
        self.assertEqual(valor, 1.25)  # 10 * 2.50 * 0.05
