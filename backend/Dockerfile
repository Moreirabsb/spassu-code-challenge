FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt /app/requirements.txt

RUN apt-get update && apt-get install -y \
    gcc \
    libpq-dev \
    build-essential \
    python3-dev \
    libc-dev \
    python3-setuptools \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

RUN pip uninstall -y psycopg2 psycopg2-binary || true

RUN pip install --upgrade pip \
    && pip install --no-cache-dir -r /app/requirements.txt \
    && pip install --no-cache-dir psycopg==3.1.18 \
    && pip install --no-cache-dir setuptools wheel \
    && pip install --no-cache-dir coverage \
    && pip install --no-cache-dir ruff

COPY src/ /app/src/
COPY entrypoint.sh /app/entrypoint.sh

RUN chmod +x /app/entrypoint.sh

EXPOSE 8000

ENTRYPOINT ["/app/entrypoint.sh"]