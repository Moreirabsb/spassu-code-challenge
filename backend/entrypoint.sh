#!/bin/sh

echo "Aplicando migrations..."
python src/manage.py makemigrations
python src/manage.py migrate

echo "Coletando arquivos estáticos..."
python src/manage.py collectstatic --noinput

echo "Criando superusuário padrão..."
python src/manage.py shell <<EOF
from django.contrib.auth import get_user_model

User = get_user_model()

if not User.objects.filter(username="admin").exists():
    User.objects.create_superuser(
        "admin",
        "admin@admin.com",
        "admin"
    )
EOF

echo "Populando banco com dados iniciais..."
python src/manage.py seed

echo "Iniciando servidor Django..."
exec python src/manage.py runserver 0.0.0.0:8000