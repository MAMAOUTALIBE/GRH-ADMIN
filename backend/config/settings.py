from pathlib import Path
import copy
import sys

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = "django-insecure-placeholder"

DEBUG = True

ALLOWED_HOSTS = ["*"]

INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "corsheaders",
    "rest_framework",    
    "apps.core",
    "apps.employees",
    "apps.leaves",
    "apps.absences",
    "apps.trainings",
    "apps.reviews",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

CORS_ALLOW_ALL_ORIGINS = True


ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.debug",
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.sqlite3",
    }
}

AUTH_PASSWORD_VALIDATORS = [
    {
        "NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.MinimumLengthValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.CommonPasswordValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.NumericPasswordValidator",
    },
]

LANGUAGE_CODE = "fr"
TIME_ZONE = "UTC"
USE_I18N = True
USE_TZ = True

LOCALE_PATHS = [
    BASE_DIR / "locale",
]

STATIC_URL = "/static/"
MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"

REST_FRAMEWORK = {
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.AllowAny",
    ],
}

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# --- Compatibilité Django <> Python 3.14 ----------------------------------
# Django 4.2 n'est pas encore officiellement compatible avec Python 3.14.
# Le moteur d'admin échoue sur l'écran d'ajout des formations (Type de formation)
# avec `AttributeError: 'super' object has no attribute 'dicts'` lors du rendu
# des templates (copy(super()) dans django.template.context.BaseContext).
# On applique un monkey patch minimal pour que la copie du contexte fonctionne
# avec Python 3.14 en attendant une mise à jour de Django ou un downgrade Python.
if sys.version_info >= (3, 14):
    from django.template import context as _dj_context

    def _basecontext_copy(self):
        duplicate = self.__class__.__new__(self.__class__)
        duplicate.dicts = self.dicts[:]
        return duplicate

    def _context_copy(self):
        duplicate = self.__class__.__new__(self.__class__)
        duplicate.autoescape = self.autoescape
        duplicate.use_l10n = self.use_l10n
        duplicate.use_tz = self.use_tz
        duplicate.template_name = self.template_name
        duplicate.template = self.template
        duplicate.render_context = copy.copy(self.render_context)
        duplicate.dicts = self.dicts[:]
        return duplicate

    _dj_context.BaseContext.__copy__ = _basecontext_copy
    _dj_context.Context.__copy__ = _context_copy

