from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse
from drf_spectacular.views import (
    SpectacularAPIView,
    SpectacularSwaggerView,
    SpectacularRedocView,
)


# Página inicial estilizada com cor padrão #00585e
def home(request):
    html = """
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <title>Papelaria API</title>
        <style>
            body {
                margin: 0;
                font-family: Arial, sans-serif;
                background-color: #00585e; /* cor padrão */
                color: #fff;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                height: 100vh;
                text-align: center;
            }
            h1 {
                font-size: 3em;
                margin-bottom: 0.5em;
            }
            p {
                font-size: 1.2em;
                margin-bottom: 2em;
            }
            .links a {
                display: inline-block;
                margin: 0.5em;
                padding: 0.8em 1.5em;
                background-color: #fff;
                color: #00585e;
                text-decoration: none;
                border-radius: 5px;
                font-weight: bold;
                transition: background-color 0.3s, transform 0.2s;
            }
            .links a:hover {
                background-color: #e0e0e0;
                transform: scale(1.05);
            }
        </style>
    </head>
    <body>
        <h1>Bem-vindo à API da Papelaria</h1>
        <p>Explore nossas rotas e documentação abaixo:</p>
        <div class="links">
            <a href="/admin/">Admin</a>
            <a href="/swagger/">Swagger UI</a>
            <a href="/redoc/">Redoc UI</a>
            <a href="/api/schema/">Schema OpenAPI</a>
        </div>
    </body>
    </html>
    """
    return HttpResponse(html)


urlpatterns = [
    path("", home, name="home"),  # rota inicial estilizada
    path("admin/", admin.site.urls),
    path("api/", include("vendas.urls")),
    path("", include("django_prometheus.urls")),
    path("api/schema/", SpectacularAPIView.as_view(), name="schema"),
    path(
        "swagger/", SpectacularSwaggerView.as_view(url_name="schema"), name="swagger-ui"
    ),
    path("redoc/", SpectacularRedocView.as_view(url_name="schema"), name="redoc"),
]
