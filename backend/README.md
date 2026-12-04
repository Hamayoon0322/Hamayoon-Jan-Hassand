# DIGITAL SIGNATURE — Django backend foundation

The Django application under `backend/` provides the public read-only API and Django Admin content workflow used by the Next.js app in `../frontend/`. The frontend reads published Projects, Education, and Expertise from Django through a server-only API client. Journal, Lab, and Now remain local-static frontend content; contact delivery is not implemented.

## Stack and versions

- Python 3.13.18 (pinned in the repository-root `.python-version`)
- Django 5.2.19 LTS
- Django REST Framework 3.18.3
- django-cors-headers 4.9.0
- django-environ 0.14.0
- psycopg 3.3.9 (PostgreSQL driver; SQLite is the local default)
- Gunicorn 27.0.1 (production WSGI server; deployment command is documented but not run here)
- WhiteNoise 6.12.0 (Django static-file middleware and compressed manifest storage)

Versions are pinned in `requirements.txt`. Django 5.2 is selected for its LTS support horizon and compatibility with Python 3.13; package versions were checked on 2026-12-01. This local preparation adds the production WSGI/static-serving dependencies only; it does not start or deploy a production service. No container, queue, object store, JWT package, or filtering add-on has been introduced.

## Local setup

From this directory:

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
cp .env.example .env
python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())'
```

Put the generated value into the local, ignored `DJANGO_SECRET_KEY` entry in `.env`. Do not commit `.env`. If the key is left blank while `DJANGO_DEBUG=True`, settings generate a process-local development key and emit a warning; sessions will not survive a restart. Non-debug settings require an explicit, strong key (at least 50 characters with at least five distinct characters) and explicit non-wildcard allowed hosts.

```sh
python manage.py check
python manage.py makemigrations --check --dry-run
python manage.py migrate
python manage.py test
python manage.py runserver 127.0.0.1:8000
```

The runserver command is for local use and is not started automatically. No superuser is created automatically. Use the interactive `python manage.py createsuperuser` procedure in the Admin section when a trusted administrator is needed.

### Database configuration

The default `DATABASE_URL` uses a local SQLite file (`db.sqlite3`, ignored by Git). This is appropriate for setup and automated tests without another service. Settings reject SQLite when `DJANGO_DEBUG=False`; non-debug environments must supply a PostgreSQL URL. Use managed PostgreSQL with backups, monitoring, connection limits, and a TLS connection. Set `DATABASE_URL` from the deployment secret manager and `DATABASE_SSL_REQUIRE=True` when supported by the provider. PostgreSQL connectivity, TLS behavior, pooling limits, and migrations still require deployment-environment verification.

## Applications and schema decisions

- `config/`: project settings, middleware, root URLs, WSGI and ASGI entry points.
- `api/`: versioned API URLs, health check, default pagination, and API tests.
- `content/`: normalized content models and model validation tests.

Content models use explicit relational tables for project categories and technologies rather than storing arrays or JSON blobs. A project's **work stage** is distinct from its `publication_status`; a concept or in-progress record may be kept as a draft. Journal articles, experiments, education records, and expertise areas default to draft. Publishing requires `published_at` through model validation and a database check constraint. Every active public queryset explicitly filters to `publication_status="published"`; model constraints alone are not treated as an API visibility policy.

Implemented models:

- `Project`: unique slug, title, summary, description, stage, editorial publication status/date, featured flag, optional year/role/evidence note, and many-to-many categories, technologies.
- `ProjectCategory` and `Technology`: unique name and slug; reusable many-to-many relations.
- `JournalArticle`: unique slug, title, summary, plain-text body, publication status/date. Arbitrary HTML is not accepted by this foundation.
- `LabExperiment`: unique slug, summary/description, work stage, and separate publication status/date.
- `EducationRecord`: institution, program, optional dates/status, draft/published state/date, and date-order validation.
- `ExpertiseArea`: context and description, draft/published state/date, and optional many-to-many related projects.

Deferred: a `NowUpdate` model/API contract (the current frontend `/now` page uses local-static content and has no agreed update cadence/current-record rule); contact submissions (privacy notice, consent, retention/deletion, abuse controls, and delivery requirements are unresolved); uploads/media (no storage/processing policy); and social links (the current local list is empty). No initial content has been fabricated or imported.

## Active read-only API (`/api/v1/`)

Versioning is a URL prefix with DRF namespace versioning. Content endpoints are now active; there are no write routes.

| Route | Methods | Resource / behavior |
|---|---|---|
| `/api/v1/health/` | GET, HEAD, OPTIONS | Database readiness; `{ "status": "ok" }`, or a generic 503 `{ "status": "unavailable" }`. |
| `/api/v1/projects/` | GET, HEAD, OPTIONS | Paginated published projects. |
| `/api/v1/projects/{slug}/` | GET, HEAD, OPTIONS | Published project detail. Draft and missing slugs return the same 404. |
| `/api/v1/journal/` | GET, HEAD, OPTIONS | Paginated published article previews (body omitted). |
| `/api/v1/journal/{slug}/` | GET, HEAD, OPTIONS | Published article detail, including paragraph array. Draft and missing slugs return the same 404. |
| `/api/v1/lab/` | GET, HEAD, OPTIONS | Paginated published experiments. |
| `/api/v1/education/` | GET, HEAD, OPTIONS | Paginated published education records. |
| `/api/v1/expertise/` | GET, HEAD, OPTIONS | Paginated published expertise records. |

Every list uses the consistent DRF page-number envelope:

```json
{
  "count": 1,
  "next": null,
  "previous": null,
  "results": []
}
```

`page` selects a page. `page_size` defaults to 20 and is capped at 100. An invalid page returns 404 with a `detail` message. Ordering is deterministic, including a stable primary-key tie-breaker. Detail responses are unpaginated.

### Response fields

All resource fields use frontend-compatible camelCase aliases where the existing TypeScript uses camelCase. Required response keys are present on every item unless marked optional/null. Datetimes are ISO 8601 with timezone (normally `Z`); dates are `YYYY-MM-DD`.

| Resource | Response fields and types |
|---|---|
| Project (list/detail) | `slug:string`, `title:string`, `summary:string`, `description:string`, `status:string` (work stage; `completed`, `in-progress`, `experimental`, `research`, or `concept`), `categories:string[]`, `technologies:string[]`, `featured:boolean`, `year:number|null`, `role:string`, `evidenceNote:string`. Category/technology values are display names; their database rows remain normalized. `coverImage` is omitted because there is no approved project-media/storage model. Editorial publication state is not exposed; the endpoint itself only returns published records. |
| Journal list item | `slug:string`, `title:string`, `summary:string`, `publishedAt:string`, `readingMinutes:number`, `status:"published"`. Body is omitted from list payloads. |
| Journal detail | All list fields plus `body:string[]`. Stored plain text is split on blank lines into paragraphs; arbitrary HTML is not returned. `readingMinutes` is derived at 200 words/minute, minimum 1; it is not stored. |
| Lab experiment | `slug:string`, `title:string`, `summary:string`, `status:"concept"|"in-progress"|"published"`, `stage:"concept"|"in-progress"|"completed"`. For a completed, published experiment the frontend-compatible `status` is `published`, while `stage` retains `completed`. Publication visibility is enforced by the queryset and is not user-controlled. `previewImage` is omitted until media policy exists. |
| Education | `institution:string`, `program:string`, `startDate:string|null`, `endDate:string|null`, `status:string`. Blank text may be `""`; nullable dates are `null`. |
| Expertise | `id:string` (the stable slug), `title:string`, `context:string`, `description:string`, `relatedProjectSlugs:string[]`. Related slugs include published projects only. |

Representative project response:

```json
{
  "slug": "example-project",
  "title": "Example project",
  "summary": "Summary text",
  "description": "Verified description",
  "status": "in-progress",
  "categories": ["Academic"],
  "technologies": [],
  "featured": false,
  "year": null,
  "role": "",
  "evidenceNote": ""
}
```

The example is a schema illustration only; it is not portfolio content. No such record is seeded. Other item shapes, also illustrative only:

```json
{
  "slug": "sample-note",
  "title": "Sample note",
  "summary": "Sample summary",
  "publishedAt": "2026-01-01T12:00:00Z",
  "readingMinutes": 1,
  "status": "published",
  "body": ["First paragraph.", "Second paragraph."]
}
```

```json
{
  "institution": "Institution name",
  "program": "Program name",
  "startDate": null,
  "endDate": null,
  "status": ""
}
```

```json
{
  "id": "sample-expertise",
  "title": "Area title",
  "context": "Study",
  "description": "Owner-reviewed description.",
  "relatedProjectSlugs": []
}
```

No example objects are written to the database.

### Query parameters

- Projects: `search` across title/summary/description/category/technology names; `category` and `technology` by their stable slugs; `status` by the project work-stage values; `ordering` from `title`, `featured`, `year`, `published_at`, `updated_at` (comma-separated and optionally `-`-prefixed).
- Journal: `search` across title/summary/body; `ordering=title` or `ordering=published_at` (optional `-` prefix).
- Lab: `search` across title/summary/description; `stage` from `concept`, `in-progress`, `completed`; `ordering=title`, `stage`, or `published_at` (optional `-` prefix).
- Education: `search` across institution/program/status; `ordering=institution`, `program`, `start_date`, or `end_date` (optional `-` prefix).
- Expertise: `search` across title/context/description; `ordering=title`, `context`, or `sort_order` (optional `-` prefix).
- All list endpoints accept `page` and `page_size`. Unknown ordering or stage/status values return 400; unmatched category/technology slugs return an empty list, not an error. Search is limited to 120 characters.

### Errors and access control

Validation/filter errors use a stable field-keyed JSON shape, for example `400 {"status":["Unsupported value."]}`. Unpublished and unknown project/article detail slugs return the same `404 {"detail":"Not found."}` to avoid revealing draft existence. Writes (POST/PUT/PATCH/DELETE) are rejected with 403 by an explicit safe-method-only permission class; viewsets expose only GET/HEAD/OPTIONS. Public querysets filter `publication_status="published"` before search, filters, ordering, or detail lookup. Expertise serialization also suppresses relationships to unpublished projects.

The API has no authentication requirement for these read-only resources. DRF's global default remains authenticated session access for any future view that does not explicitly opt into a public policy. JSON is the only renderer. Django Admin is a separate, session-authenticated management interface at `/admin/`; it is not part of the public API.

### Current frontend integration and content sources

The frontend lives in `../frontend/`. Its `src/lib/api/client.ts` is marked `server-only`; route rendering and sitemap generation call this typed client on the server. It reads `DJANGO_API_BASE_URL`, which must point to the Django `/api/v1/` base URL. This value is private server configuration: do not rename it to `NEXT_PUBLIC_*`, expose it to browser code, or put credentials in it. The client applies request timeouts, validates pagination continuation URLs, limits pages, and supplies `fetchAllProjects`, `fetchAllEducationRecords`, and `fetchAllExpertiseAreas` helpers. DTO adapters map API contracts into frontend types.

| Public frontend area | Current source |
|---|---|
| Work archive, project detail, homepage project context, and project-detail sitemap URLs | Django public Projects API; detail and sitemap paths use only published project records/slugs. |
| About and Résumé education sections | Django public Education API. |
| Expertise page and related homepage content | Django public Expertise API; the API only includes relationships to published projects. |
| Journal and article route | Local-static frontend content arrays. They are currently empty. Django Journal endpoints exist but are not the current frontend source. |
| Lab/experiment archive | Local-static frontend content array, currently empty. The static Signature Lattice is an identity study, not an experiment record. Django Lab endpoint exists but is not the current frontend source. |
| Now page | Local-static frontend context/interests. There is no `NowUpdate` model/API contract, and unpublished project details are not linked as public routes. |
| Contact | No submission model/API or delivery service. The frontend form is an explicitly non-delivering preview. |

For Projects, frontend `status` represents Django `stage`; categories and technologies are displayed names from normalized relationships. `year:null` and blank optional fields are adapted to the frontend contract. Journal preview/detail and Lab serializers remain available to a future frontend integration but are not evidence that the current pages consume those endpoints.

The public API filters every content collection to `publication_status="published"` before returning list/detail data. A draft or unpublished/missing detail slug returns the same 404. Django Admin is the separate, session-authenticated interface for creating and reviewing drafts. Publication requires explicit editorial approval and `published_at`; no database content should be created or published merely to populate an empty state.

### Current empty-content behavior

At the latest local QA inspection, public Projects, Education, and Expertise collections returned zero records; local Journal and Lab arrays were also empty. The frontend renders explicit empty states for those collections. Drafts remain in Admin and are not shown through public endpoints. This state is environment/content-dependent and may change only through an authorized owner workflow; this documentation does not claim content publication is complete.

### Local frontend/API setup

1. Configure and run the backend using the local instructions above. Development commonly uses `http://127.0.0.1:8000` and local CORS allows the existing localhost Next origin; CORS permits only configured origins and safe methods.
2. In `frontend/`, copy `.env.example` to `.env.local`. The example `DJANGO_API_BASE_URL=http://127.0.0.1:8000/api/v1` is a private server-side local address. Keep `NEXT_PUBLIC_SITE_URL` blank unless an owner-approved domain is supplied. `NEXT_PUBLIC_CONTENT_STAGE=preview` preserves noindex/robots safeguards and an empty sitemap.
3. Install the already declared frontend dependencies if required, then run `npm run dev` from `frontend/`. Do not add secrets or the private API URL to any `NEXT_PUBLIC_*` variable.
4. Verify API health at the local `/api/v1/health/`, then check the read-only collection endpoints and frontend empty/unavailable states. Run `npm run typecheck`, `npm run build`, and `node --test scripts/sitemap.qa.test.cjs` from `frontend/` as appropriate. These checks do not publish records.

### Production boundary (requirements, not deployment claims)

The repository's `.env.example` files are local examples, not production configuration. In non-debug Django settings, the application requires a strong secret, explicit non-wildcard `DJANGO_ALLOWED_HOSTS`, and PostgreSQL (`DATABASE_URL`); SQLite is rejected. Production CORS origins, TLS/proxy behavior, secure redirect/HSTS, database TLS, backups, and secret management require operator-specific review. The frontend runtime needs a private `DJANGO_API_BASE_URL` reachable from the server; a public domain is required for absolute sitemap/metadata URLs. The frontend example remains at `preview` with a blank site URL. Render is the locally prepared target architecture only: no provider resources or production configuration exist. Do not change preview/domain values, enable indexing, or deploy without separate authorization and environment verification.

### Model and migration changes in 07.2

`EducationRecord` and `ExpertiseArea` inherit the shared publication fields and require `published_at` when marked published. Migration `0002` adds `publication_status` (default draft), nullable `published_at`, and DB checks; existing rows are retained and default to draft so they are not exposed until reviewed. `Project`, `ProjectCategory`, `Technology`, `JournalArticle`, and `LabExperiment` required no schema changes in that phase.

No contact submissions, `NowUpdate` model/API, media storage, social links, frontend write API, production database provisioning, or deployment were added.

## Local Render preparation (not deployed)

The repository is a local monorepo with `frontend/` (public Next.js site) and `backend/` (Django API and Admin). The intended Render topology is a public Next.js web service calling a private Django service over the provider's private network. The private Django API is not intended to accept public browser traffic. The existing frontend API client is server-only; keep `DJANGO_API_BASE_URL` private and never expose it through a `NEXT_PUBLIC_*` variable. No `render.yaml`, provider account, service, database, domain, or deployment has been created or configured by this local preparation.

If separately authorized later, the documented Django service plan is:

- Runtime: Python, pinned to `3.13.18` by the repository-root `.python-version`.
- Service visibility: private; do not create a public API/Admin gateway as part of this phase.
- Root directory: `backend/`.
- Build command: `pip install -r requirements.txt && python manage.py collectstatic --noinput`.
- Start command (proposal only):

  ```sh
  exec gunicorn config.wsgi:application --bind 0.0.0.0:${PORT:-10000} --workers 2 --worker-class sync --timeout 30 --graceful-timeout 20 --access-logfile - --error-logfile - --capture-output
  ```

- Health check: `/api/v1/health/` (it reports database readiness, so a future isolated PostgreSQL service must be ready first).
- Required environment configuration must be supplied securely by a future operator: `DJANGO_DEBUG=False`, a generated strong `DJANGO_SECRET_KEY`, explicit non-wildcard `DJANGO_ALLOWED_HOSTS` appropriate to the private service, and a PostgreSQL `DATABASE_URL`; configure database TLS, trusted origins, CORS, TLS/proxy handling, secure redirect/HSTS, backups, and logging only after deployment-specific review. Do not place values in this repository or infer service hostnames now.
- Use a fresh, empty staging PostgreSQL database. Never copy/import the local SQLite database or migrate its records into staging.

When `DJANGO_DEBUG=False`, WhiteNoise middleware is inserted immediately after Django `SecurityMiddleware`. `STATIC_ROOT` remains `backend/staticfiles`; `STORAGES` uses Django's filesystem default storage and selects `CompressedManifestStaticFilesStorage` for static assets only in non-debug mode. Local debug mode retains Django's original middleware and finder-based `StaticFilesStorage` behavior and does not require a manifest. WhiteNoise serves collected static files only, not media. Do not treat this as proof of remote asset behavior until a separately authorized deployment is reviewed.

### Admin boundary

Django Admin remains private and is not exposed through a public route, proxy, gateway, temporary allowlist, or new authentication implementation. The approved architecture defers Admin use to a separately designed and approved operator-access path. Before any Admin operation, the owner/operator must decide the access mechanism (for example, an authenticated VPN/tunnel or identity-aware access layer), enforce MFA and least privilege, define account lifecycle/recovery and audit logging, and verify HTTPS and network restrictions. No Admin gateway, MFA package/code, staff account, or public route was added in this phase.

## Django Admin CMS

The built-in Django Admin is available at `/admin/` when the Django server is running. The seven existing content models are registered with organized change lists, search, status/stage filters, explicit fieldsets, ordering, date navigation, slug prepopulation, and readonly content-review panels. Review panels escape plain text; they are for editorial inspection, not an exact frontend preview.

### Create the first administrator securely

After setting up `.env` and applying migrations, create an account interactively from `backend/`:

```sh
. .venv/bin/activate
python manage.py createsuperuser
```

Enter a unique username/email and a strong, unique password at the prompts. There is no pre-created account, default password, or credential in source. For editors, create a staff account and assign only the necessary built-in model permissions/groups instead of sharing a superuser login.

Start Django locally when needed:

```sh
python manage.py runserver 127.0.0.1:8000
```

Then open `http://127.0.0.1:8000/admin/`. This Phase 07.3 work did not start a Django server or affect the Next.js server on port 3000.

### Content workflow

1. New publication-capable records default to **Draft**. There is no bulk-publish action. Required model fields must be filled before saving; the review panel helps inspect text on the edit screen.
2. Create project categories and technologies first. Project forms use searchable autocomplete for both relationships; Expertise uses searchable project autocomplete. Names are stored relationally, not as comma-separated text.
3. Project **work stage** (`concept`, `in-progress`, `research`, `experimental`, `completed`) is separate from its publication status. Journal articles and Lab experiments also show editorial publication separately from Lab work stage.
4. Journal body is plain text. Separate paragraphs with a blank line; there is no tag model or rich-HTML editor. The displayed reading-time estimate is derived at 200 words per minute and is not stored.
5. Education and Expertise have ordering controls and publication status. Expertise-to-project relationships can be set in its edit form.
6. Publish only after review: select **Published**, enter `published_at`, and save. Model validation and database constraints reject published records without a date; required fields are validated by the Admin ModelForm. To unpublish, explicitly return the record to **Draft** and save. Keeping an old publication date on a draft does not make it public.
7. Public API querysets still independently filter to published records. Admin status changes do not add or alter API write routes. Check the corresponding public endpoint after a reviewed change.

Categories and technologies are managed through their own Admin lists. Project and article slugs are prepopulated from titles on creation and remain editable; keep published slugs stable to avoid changing public URLs. No media upload, contact submissions, fabricated seed data, or additional content fields were introduced.

## Security and deployment notes

- `SECRET_KEY`, debug mode, allowed hosts, database URL, CORS, CSRF origins, SSL redirect and HSTS are read from environment settings. No real secret is committed.
- Debug defaults off. In non-debug mode, an explicit secret and non-wildcard host list are required. Secure session/CSRF cookies are enabled when debug is off.
- CORS is limited to `/api/`, uses an explicit origin allow-list, disallows credentials, and preserves the foundation's GET/OPTIONS allow-list. Production must set the real frontend origin; there is no wildcard fallback.
- CSRF middleware stays enabled. Session authentication requires CSRF for unsafe requests. `CSRF_TRUSTED_ORIGINS` is independent of CORS and empty by default; only add origins if a reviewed cross-origin cookie-authenticated form requires it. The future browser authentication approach must be decided before adding write APIs.
- Django security middleware, content-type nosniff, same-origin referrer policy and `X-Frame-Options: DENY` are configured. TLS redirection/HSTS are opt-in until deployment TLS termination and proxy trust are known. Set trusted proxy headers only after the reverse proxy is configured to overwrite them.
- Protect `/admin/` behind HTTPS, staff accounts, strong unique passwords/MFA at the identity/deployment layer, rate-limiting or network access controls as appropriate, and patching. No admin account is created by this project.
- Production PostgreSQL backups, restore drills, monitoring, secret rotation, logging/alerting, rate limits, media handling, and operational deployment are not part of this foundation.

## Phase 07.4 security and deployment review

Security hardening keeps the existing public API read-only and keeps CORS limited to explicit origins and safe methods. Non-debug startup now rejects missing/weak signing keys, wildcard or empty host lists, and SQLite; use a PostgreSQL `DATABASE_URL`. CSRF trusted origins no longer inherit the CORS allow-list. The CSRF cookie is HttpOnly; session and CSRF cookies are Secure when `DJANGO_DEBUG=False`. Admin continues to require staff authentication and per-model permissions.

`SECURE_SSL_REDIRECT` and HSTS remain deployment-configurable and default off because TLS termination and proxy trust have not been established here. No `SECURE_PROXY_SSL_HEADER` or forwarded-host trust is set; never enable proxy headers until the trusted proxy overwrites them. Production must terminate TLS, redirect HTTP at Django or a trusted edge, set an appropriate HSTS policy only after HTTPS verification, and verify secure cookies and the Admin over HTTPS. `manage.py check --deploy` reports the remaining HTTPS/HSTS warnings until those deployment-specific choices are supplied.

The local Render-preparation phase adds WhiteNoise static serving for non-debug WSGI and verifies it with an isolated `collectstatic` run and local Gunicorn smoke test. No provider, public routing, or production deployment has been exercised. There is no media model or upload path. No PostgreSQL service was provisioned, so PostgreSQL connectivity, schema migration/rollback, TLS, concurrency, and backup/restore behavior remain unverified. Before any later launch, provision a fresh isolated PostgreSQL instance, configure secrets/TLS, run deployment checks and migration plans under operator review, perform a backup/restore drill, and confirm an approved private Admin access method with MFA. Never copy the local SQLite database. This local preparation does not establish production readiness.

## Version references

- Django supported downloads/releases: https://www.djangoproject.com/download/
- Django 5.2 release notes: https://docs.djangoproject.com/en/5.2/releases/5.2/
- Django REST Framework releases: https://github.com/encode/django-rest-framework/releases
- django-cors-headers: https://pypi.org/project/django-cors-headers/
- django-environ: https://pypi.org/project/django-environ/
- Psycopg: https://www.psycopg.org/
