```markdown
# Papelaria API

API desenvolvida em **Django + Django REST Framework** para gerenciar vendas e calcular comissões de uma papelaria.  
O projeto está containerizado com **Docker** e utiliza **PostgreSQL** como banco de dados.

---

## Tecnologias utilizadas
- Django 5.0
- Django REST Framework 3.15
- drf-spectacular 0.27.2 (documentação OpenAPI/Swagger)
- PostgreSQL
- Docker + Docker Compose

---

## Configuração do ambiente

### Variáveis de ambiente
Configure um arquivo `.env` com os seguintes valores:

```
POSTGRES_DB=papelaria
POSTGRES_USER=admin
POSTGRES_PASSWORD=admin
POSTGRES_HOST=db
POSTGRES_PORT=5432
DJANGO_SECRET_KEY=chave_secreta_segura
```

### Subindo os containers
```bash
docker-compose up -d db backend
```

Isso inicia o banco de dados e o backend Django.

---

## Documentação da API
A documentação interativa está disponível via **Swagger/OpenAPI**:

- **Swagger UI**: `http://localhost:8000/api/schema/swagger-ui/`
- **Redoc**: `http://localhost:8000/api/schema/redoc/`

---

## Testes

Os testes estão organizados em `src/vendas/tests/` e cobrem **models**, **services** e **views**.

### Rodar todos os testes
Devido à estrutura em `src/`, a descoberta automática não funciona.  
Use o comando abaixo para rodar todos os arquivos de teste juntos:

```bash
python src/manage.py test vendas.tests.test_models vendas.tests.test_services vendas.tests.test_views
```

### Rodar um arquivo específico
```bash
python src/manage.py test vendas.tests.test_models
```

### Rodar uma classe específica
```bash
python src/manage.py test vendas.tests.test_views.ProdutoViewSetTest
```

---

## Cobertura de testes
Para verificar a cobertura dos testes:

```bash
coverage run src/manage.py test vendas.tests.test_models vendas.tests.test_services vendas.tests.test_views
coverage report -m
```

Exemplo de saída:

```
Name                           Stmts   Miss  Cover
--------------------------------------------------
vendas/models.py                  45      2    96%
vendas/services/comissao.py       30      0   100%
vendas/views.py                   60      5    92%
--------------------------------------------------
TOTAL                            135      7    95%
```

---

## Qualidade de Código (PEP 8)

Este projeto segue o padrão [PEP 8](https://peps.python.org/pep-0008/).

Ferramentas utilizadas:
- **flake8** → análise de estilo
- **black** → formatação automática
- **isort** → organização de imports

### Rodar verificações
```bash
flake8 src/
black src/
isort src/
```

---

## Dependências

As dependências estão listadas em `requirements.txt`:

```
Django==5.0
djangorestframework==3.15
drf-spectacular==0.27.2
psycopg==3.1.18
setuptools>=70.0
wheel>=0.43
flake8>=7.0
black>=24.4
isort>=5.13
```

Instalar no container backend:

```bash
docker exec -it django_backend bash
pip install -r requirements.txt
```

---

## Boas práticas implementadas
- Estrutura de testes organizada em `src/vendas/tests/` com `__init__.py`.
- Uso de Docker para garantir ambiente consistente.
- Documentação automática da API com **drf-spectacular**.
- Configuração de variáveis de ambiente via `.env`.
- Separação de responsabilidades em `models`, `services`, `views`.
- Scripts de conveniência para rodar testes e cobertura.
- Conformidade com PEP 8 usando `flake8`, `black` e `isort`.

---

## Scripts de conveniência

### Makefile
Adicione um `Makefile` para simplificar comandos:

```makefile
run:
	docker-compose up -d db backend

test:
	docker exec -it django_backend python src/manage.py test vendas.tests.test_models vendas.tests.test_services vendas.tests.test_views

coverage:
	docker exec -it django_backend coverage run src/manage.py test vendas.tests.test_models vendas.tests.test_services vendas.tests.test_views
	docker exec -it django_backend coverage report -m

lint:
	docker exec -it django_backend flake8 src/
	docker exec -it django_backend black src/
	docker exec -it django_backend isort src/
```

Agora você pode rodar:
```bash
make run
make test
make coverage
make lint
```

---

## Autor
Fernando de Paula Moreira  
Projeto desenvolvido como parte do **Spassu Code Challenge**.
```

---
