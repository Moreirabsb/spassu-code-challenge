from django.db import models


class Produto(models.Model):
    codigo = models.CharField(max_length=50, unique=True)
    descricao = models.CharField(max_length=200)
    valor_unitario = models.DecimalField(max_digits=10, decimal_places=2)
    percentual_comissao = models.DecimalField(max_digits=4, decimal_places=2)


class Cliente(models.Model):
    nome = models.CharField(max_length=100)
    email = models.EmailField()
    telefone = models.CharField(max_length=20)


class Vendedor(models.Model):
    nome = models.CharField(max_length=100)
    email = models.EmailField()
    telefone = models.CharField(max_length=20)


class Venda(models.Model):
    numero_nf = models.CharField(max_length=50, unique=True)
    data_hora = models.DateTimeField()
    cliente = models.ForeignKey(Cliente, on_delete=models.CASCADE)
    vendedor = models.ForeignKey(Vendedor, on_delete=models.CASCADE)


class ItemVenda(models.Model):
    venda = models.ForeignKey(Venda, related_name="itens", on_delete=models.CASCADE)
    produto = models.ForeignKey(Produto, on_delete=models.CASCADE)
    quantidade = models.PositiveIntegerField()
    preco_unitario = models.DecimalField(max_digits=10, decimal_places=2)
    percentual_comissao = models.DecimalField(max_digits=4, decimal_places=2)
    valor_comissao = models.DecimalField(max_digits=10, decimal_places=2)


class ParametroComissao(models.Model):
    dia_semana = models.CharField(max_length=20)
    min_percentual = models.DecimalField(max_digits=4, decimal_places=2)
    max_percentual = models.DecimalField(max_digits=4, decimal_places=2)


class LogSistema(models.Model):
    data_hora = models.DateTimeField(auto_now_add=True)
    usuario = models.CharField(max_length=100)
    acao = models.CharField(max_length=100)
    entidade_afetada = models.CharField(max_length=100)
    detalhes = models.TextField()


class MetricaSistema(models.Model):
    data_hora = models.DateTimeField(auto_now_add=True)
    tipo = models.CharField(max_length=100)
    valor = models.DecimalField(max_digits=10, decimal_places=2)
    contexto = models.JSONField(null=True, blank=True)
