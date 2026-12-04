import json
import os
import subprocess
import sys
from pathlib import Path

from django.test import SimpleTestCase


BASE_DIR = Path(__file__).resolve().parent.parent
TEST_SECRET = "A-long-random-test-key-with-more-than-fifty-unique-characters-123456"
TEST_POSTGRES_URL = "postgres://test:test@localhost:5432/testdb"


class ProductionSettingsTests(SimpleTestCase):
    def run_settings(self, *, secret, hosts="portfolio.example", database=TEST_POSTGRES_URL):
        environment = os.environ.copy()
        environment.update(
            {
                "DJANGO_DEBUG": "False",
                "DJANGO_SECRET_KEY": secret,
                "DJANGO_ALLOWED_HOSTS": hosts,
                "DATABASE_URL": database,
                "CORS_ALLOWED_ORIGINS": "https://frontend.example",
                "CSRF_TRUSTED_ORIGINS": "",
            }
        )
        return subprocess.run(
            [sys.executable, "-c", "import config.settings"],
            cwd=BASE_DIR,
            env=environment,
            capture_output=True,
            text=True,
            check=False,
        )

    def test_non_debug_requires_secret_key(self):
        result = self.run_settings(secret="")
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("DJANGO_SECRET_KEY must be set", result.stderr)

    def test_non_debug_rejects_weak_secret_key(self):
        result = self.run_settings(secret="short-secret")
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("strong randomly generated value", result.stderr)

    def test_non_debug_rejects_wildcard_host(self):
        result = self.run_settings(secret=TEST_SECRET, hosts="*")
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("explicit DJANGO_ALLOWED_HOSTS", result.stderr)

    def test_non_debug_rejects_sqlite_database(self):
        result = self.run_settings(secret=TEST_SECRET, database="sqlite:///settings-test.sqlite3")
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("must configure PostgreSQL", result.stderr)

    def test_explicit_strong_secret_host_and_postgres_url_load(self):
        result = self.run_settings(secret=TEST_SECRET)
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_cors_origins_do_not_implicitly_become_csrf_trusted(self):
        environment = os.environ.copy()
        environment.update(
            {
                "DJANGO_DEBUG": "True",
                "DJANGO_SECRET_KEY": "test-key",
                "DJANGO_ALLOWED_HOSTS": "localhost",
                "DATABASE_URL": "sqlite:///settings-test.sqlite3",
                "CORS_ALLOWED_ORIGINS": "https://frontend.example",
                "CSRF_TRUSTED_ORIGINS": "",
            }
        )
        script = (
            "import json, config.settings as s; "
            "print(json.dumps({'cors': s.CORS_ALLOWED_ORIGINS, 'csrf': s.CSRF_TRUSTED_ORIGINS}))"
        )
        result = subprocess.run(
            [sys.executable, "-c", script],
            cwd=BASE_DIR,
            env=environment,
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(result.stdout), {"cors": ["https://frontend.example"], "csrf": []})
