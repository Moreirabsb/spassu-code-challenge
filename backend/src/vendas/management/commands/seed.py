from django.core.management.base import BaseCommand

from vendas.models import (
    Cliente,
    Produto,
    Vendedor,
)


class Command(BaseCommand):
    help = "Popula banco com dados iniciais"

    def handle(self, *args, **kwargs):

        vendedores = [
            {
                "nome": "João Silva",
                "email": "joao@email.com",
                "telefone": "61999990001",
            },
            {
                "nome": "Maria Souza",
                "email": "maria@email.com",
                "telefone": "61999990002",
            },
        ]

        clientes = [
            {
                "nome": "Empresa Alpha",
                "email": "alpha@email.com",
                "telefone": "6133331111",
            },
            {
                "nome": "Empresa Beta",
                "email": "beta@email.com",
                "telefone": "6133332222",
            },
        ]

        produtos = [
            {
                "codigo": "P001",
                "descricao": "Caneta Azul",
                "valor_unitario": 2.5,
                "percentual_comissao": 5,
            },
            {
                "codigo": "P002",
                "descricao": "Caderno",
                "valor_unitario": 25,
                "percentual_comissao": 8,
            },
        ]

        for vendedor in vendedores:
            Vendedor.objects.get_or_create(
                email=vendedor["email"],
                defaults=vendedor,
            )

        for cliente in clientes:
            Cliente.objects.get_or_create(
                email=cliente["email"],
                defaults=cliente,
            )

        for produto in produtos:
            Produto.objects.get_or_create(
                codigo=produto["codigo"],
                defaults=produto,
            )

        self.stdout.write(
            self.style.SUCCESS(
                "Dados iniciais carregados com sucesso."
            )
        )
