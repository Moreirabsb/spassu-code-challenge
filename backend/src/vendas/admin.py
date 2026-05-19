from django.contrib import admin

from .models import (
    Cliente,
    ItemVenda,
    LogSistema,
    MetricaSistema,
    ParametroComissao,
    Produto,
    Venda,
    Vendedor,
)

# Personalização do Admin
admin.site.site_header = "Papelaria Admin"
admin.site.site_title = "Papelaria Admin"
admin.site.index_title = "Bem-vindo ao painel administrativo"


@admin.register(Produto)
class ProdutoAdmin(admin.ModelAdmin):
    list_display = (
        "codigo",
        "descricao",
        "valor_unitario",
        "percentual_comissao",
    )
    search_fields = (
        "codigo",
        "descricao",
    )


@admin.register(Cliente)
class ClienteAdmin(admin.ModelAdmin):
    list_display = (
        "nome",
        "email",
        "telefone",
    )
    search_fields = (
        "nome",
        "email",
    )


@admin.register(Vendedor)
class VendedorAdmin(admin.ModelAdmin):
    list_display = (
        "nome",
        "email",
        "telefone",
    )
    search_fields = (
        "nome",
        "email",
    )


class ItemVendaInline(admin.TabularInline):
    model = ItemVenda
    extra = 1


@admin.register(Venda)
class VendaAdmin(admin.ModelAdmin):
    list_display = (
        "numero_nf",
        "data_hora",
        "cliente",
        "vendedor",
    )

    search_fields = (
        "numero_nf",
        "cliente__nome",
        "vendedor__nome",
    )

    inlines = [ItemVendaInline]


@admin.register(ParametroComissao)
class ParametroComissaoAdmin(admin.ModelAdmin):
    list_display = (
        "dia_semana",
        "min_percentual",
        "max_percentual",
    )


@admin.register(LogSistema)
class LogSistemaAdmin(admin.ModelAdmin):
    list_display = (
        "data_hora",
        "usuario",
        "acao",
        "entidade_afetada",
    )

    search_fields = (
        "usuario",
        "acao",
        "entidade_afetada",
    )


@admin.register(MetricaSistema)
class MetricaSistemaAdmin(admin.ModelAdmin):
    list_display = (
        "data_hora",
        "tipo",
        "valor",
    )

    search_fields = ("tipo",)
