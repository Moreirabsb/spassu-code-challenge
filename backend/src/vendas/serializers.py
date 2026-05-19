from rest_framework import serializers

from .models import (
    Produto,
    Cliente,
    Vendedor,
    Venda,
    ItemVenda,
    ParametroComissao,
    LogSistema,
    MetricaSistema,
)


class ProdutoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Produto
        fields = "__all__"


class ClienteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cliente
        fields = "__all__"


class VendedorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vendedor
        fields = "__all__"


class ItemVendaSerializer(serializers.ModelSerializer):
    produto = serializers.PrimaryKeyRelatedField(
        queryset=Produto.objects.all()
    )

    produto_nome = serializers.CharField(
        source="produto.descricao",
        read_only=True,
    )

    produto_codigo = serializers.CharField(
        source="produto.codigo",
        read_only=True,
    )

    total = serializers.SerializerMethodField()

    class Meta:
        model = ItemVenda
        fields = [
            "id",
            "produto",
            "produto_nome",
            "produto_codigo",
            "quantidade",
            "preco_unitario",
            "percentual_comissao",
            "valor_comissao",
            "total",
        ]

    def get_total(self, obj):
        return (
            float(obj.quantidade)
            * float(obj.preco_unitario)
        )


class VendaSerializer(serializers.ModelSerializer):
    cliente = serializers.PrimaryKeyRelatedField(
        queryset=Cliente.objects.all()
    )

    vendedor = serializers.PrimaryKeyRelatedField(
        queryset=Vendedor.objects.all()
    )

    cliente_nome = serializers.CharField(
        source="cliente.nome",
        read_only=True,
    )

    vendedor_nome = serializers.CharField(
        source="vendedor.nome",
        read_only=True,
    )

    itens = ItemVendaSerializer(
        many=True
    )

    valor_total = serializers.SerializerMethodField()

    class Meta:
        model = Venda
        fields = [
            "id",
            "numero_nf",
            "data_hora",
            "cliente",
            "cliente_nome",
            "vendedor",
            "vendedor_nome",
            "valor_total",
            "itens",
        ]

    def get_valor_total(self, obj):
        total = 0

        for item in obj.itens.all():
            total += (
                float(item.quantidade)
                * float(item.preco_unitario)
            )

        return total

    # CREATE
    def create(self, validated_data):
        itens_data = validated_data.pop(
            "itens"
        )

        venda = Venda.objects.create(
            **validated_data
        )

        for item_data in itens_data:
            ItemVenda.objects.create(
                venda=venda,
                produto=item_data["produto"],
                quantidade=item_data[
                    "quantidade"
                ],
                preco_unitario=item_data[
                    "preco_unitario"
                ],
                percentual_comissao=item_data[
                    "percentual_comissao"
                ],
                valor_comissao=item_data[
                    "valor_comissao"
                ],
            )

        return venda

    # UPDATE
    def update(
        self,
        instance,
        validated_data,
    ):
        itens_data = validated_data.pop(
            "itens",
            []
        )

        instance.numero_nf = validated_data.get(
            "numero_nf",
            instance.numero_nf,
        )

        instance.data_hora = validated_data.get(
            "data_hora",
            instance.data_hora,
        )

        instance.cliente = validated_data.get(
            "cliente",
            instance.cliente,
        )

        instance.vendedor = validated_data.get(
            "vendedor",
            instance.vendedor,
        )

        instance.save()

        # Remove todos os itens antigos
        instance.itens.all().delete()

        # Recria os itens
        for item_data in itens_data:
            ItemVenda.objects.create(
                venda=instance,
                produto=item_data["produto"],
                quantidade=item_data[
                    "quantidade"
                ],
                preco_unitario=item_data[
                    "preco_unitario"
                ],
                percentual_comissao=item_data[
                    "percentual_comissao"
                ],
                valor_comissao=item_data[
                    "valor_comissao"
                ],
            )

        return instance

    def to_representation(
        self,
        instance,
    ):
        representation = super().to_representation(
            instance
        )

        representation[
            "cliente"
        ] = instance.cliente.id

        representation[
            "cliente_nome"
        ] = instance.cliente.nome

        representation[
            "vendedor"
        ] = instance.vendedor.id

        representation[
            "vendedor_nome"
        ] = instance.vendedor.nome

        representation[
            "itens"
        ] = ItemVendaSerializer(
            instance.itens.all(),
            many=True,
        ).data

        return representation


class ParametroComissaoSerializer(
    serializers.ModelSerializer
):
    class Meta:
        model = ParametroComissao
        fields = "__all__"


class LogSistemaSerializer(
    serializers.ModelSerializer
):
    class Meta:
        model = LogSistema
        fields = "__all__"


class MetricaSistemaSerializer(
    serializers.ModelSerializer
):
    class Meta:
        model = MetricaSistema
        fields = "__all__"