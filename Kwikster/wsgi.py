"""
WSGI config for Kwikster project.

It exposes the WSGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/6.0/howto/deployment/wsgi/
"""

import os
import sys

sys.path.insert(0, "/home/a17514xd/django")

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "Kwikster.settings")

from django.core.wsgi import get_wsgi_application

application = get_wsgi_application()


