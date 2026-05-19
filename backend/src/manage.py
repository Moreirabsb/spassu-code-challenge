#!/usr/bin/env python
import os
import sys


def main():
    """Ponto de entrada para comandos administrativos do Django."""
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "papelaria.settings")
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Não foi possível importar Django. "
            "Verifique se está instalado e disponível no ambiente."
        ) from exc
    execute_from_command_line(sys.argv)


if __name__ == "__main__":
    main()
