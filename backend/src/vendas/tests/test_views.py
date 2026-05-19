from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from vendas.models import Produto


class ProdutoViewSetTest(APITestCase):
    def setUp(self):
        self.produto = Produto.objects.create(
            codigo="P001",
            descricao="Caneta Azul",
            valor_unitario=2.50,
            percentual_comissao=5.0,
        )
        self.url = reverse("produto-list")  # nome gerado pelo DefaultRouter

    def test_list_produtos(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["descricao"], "Caneta Azul")

    def test_create_produto(self):
        data = {
            "codigo": "P002",
            "descricao": "Lápis Preto",
            "valor_unitario": 1.50,
            "percentual_comissao": 4.0,
        }
        response = self.client.post(self.url, data, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Produto.objects.count(), 2)

    def test_update_produto(self):
        url_detail = reverse("produto-detail", args=[self.produto.id])
        data = {"descricao": "Caneta Azul Atualizada"}
        response = self.client.patch(url_detail, data, format="json")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.produto.refresh_from_db()
        self.assertEqual(self.produto.descricao, "Caneta Azul Atualizada")

    def test_delete_produto(self):
        url_detail = reverse("produto-detail", args=[self.produto.id])

        response = self.client.delete(url_detail)

        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)

    def test_detail_produto(self):
        url_detail = reverse("produto-detail", args=[self.produto.id])

        response = self.client.get(url_detail)

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.assertEqual(response.data["codigo"], "P001")
