from rest_framework import viewsets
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
from .serializers import (
    ProdutoSerializer,
    ClienteSerializer,
    VendedorSerializer,
    VendaSerializer,
    ItemVendaSerializer,
    ParametroComissaoSerializer,
    LogSistemaSerializer,
    MetricaSistemaSerializer,
)
# Importa função de métricas
from vendas.services.metrics import atualizar_metricas_vendedor


class ProdutoViewSet(viewsets.ModelViewSet):
    queryset = Produto.objects.all()
    serializer_class = ProdutoSerializer


class ClienteViewSet(viewsets.ModelViewSet):
    queryset = Cliente.objects.all()
    serializer_class = ClienteSerializer


class VendedorViewSet(viewsets.ModelViewSet):
    queryset = Vendedor.objects.all()
    serializer_class = VendedorSerializer


class VendaViewSet(viewsets.ModelViewSet):
    queryset = (
        Venda.objects
        .select_related(
            "cliente",
            "vendedor",
        )
        .prefetch_related(
            "itens__produto"
        )
    )

    serializer_class = VendaSerializer

    def perform_create(self, serializer):
        venda = serializer.save()

        atualizar_metricas_vendedor(
            venda.vendedor_id
        )

class ItemVendaViewSet(viewsets.ModelViewSet):
    queryset = ItemVenda.objects.all()
    serializer_class = ItemVendaSerializer


class ParametroComissaoViewSet(viewsets.ModelViewSet):
    queryset = ParametroComissao.objects.all()
    serializer_class = ParametroComissaoSerializer


class LogSistemaViewSet(viewsets.ModelViewSet):
    queryset = LogSistema.objects.all()
    serializer_class = LogSistemaSerializer


class MetricaSistemaViewSet(viewsets.ModelViewSet):
    queryset = MetricaSistema.objects.all()
    serializer_class = MetricaSistemaSerializer
