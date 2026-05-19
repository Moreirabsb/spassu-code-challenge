from django.urls import path, include

from rest_framework.routers import DefaultRouter

from .views import (
    ProdutoViewSet,
    ClienteViewSet,
    VendedorViewSet,
    VendaViewSet,
    ItemVendaViewSet,
    ParametroComissaoViewSet,
    LogSistemaViewSet,
    MetricaSistemaViewSet,
)

router = DefaultRouter()

router.register(
    r"produtos",
    ProdutoViewSet
)

router.register(
    r"clientes",
    ClienteViewSet
)

router.register(
    r"vendedores",
    VendedorViewSet
)

router.register(
    r"vendas",
    VendaViewSet
)

router.register(
    r"itens-venda",
    ItemVendaViewSet
)

router.register(
    r"parametros-comissao",
    ParametroComissaoViewSet
)

router.register(
    r"logs",
    LogSistemaViewSet
)

router.register(
    r"metricas",
    MetricaSistemaViewSet
)

urlpatterns = [
    path(
        "",
        include(router.urls)
    ),
]