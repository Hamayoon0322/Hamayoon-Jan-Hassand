# DIGITAL SIGNATURE

**A portfolio website and content-management foundation for Hamayoon Jan Hassand.**

DIGITAL SIGNATURE is a Next.js portfolio frontend paired with a Django REST Framework read-only API and Django Admin content workflow. Its current focus is a carefully structured, evidence-led portfolio preview: public pages display only approved, published content, while incomplete areas remain clearly identified instead of being filled with invented project claims.

> **Project status:** local development/preview foundation. This repository does not represent a deployed website. Contact submissions, public content publication and production infrastructure are not configured here.

**Author:** [Hamayoon Jan Hassand](https://github.com/Hamayoon0322) · [GitHub profile](https://github.com/Hamayoon0322)

## Visual preview

![DIGITAL SIGNATURE homepage preview from the local implementation; not a deployed website](docs/screenshots/portfolio-homepage-preview.png)

The homepage preview was captured from the local application for QA. The Signature Lattice shown is an SVG-first identity illustration—not a product screenshot, 3D experience or verified project result.

## Purpose and overview

The project brings together an editorial-style personal portfolio, server-rendered access to public content, and a small Django Admin workflow for maintaining draft records. It includes design-system and motion documentation developed alongside the implementation.

The frontend consumes Django data server-side for published Projects, Education and Expertise. Public API views are read-only. Journal and Lab frontend pages currently use local static arrays (empty in the current source); the corresponding Django endpoints exist but are not wired to those pages. Now is static content. The contact form validates in the browser and explicitly reports that it cannot send or store messages.

## Features that exist

- Next.js App Router pages for Home, Work, project detail, Expertise, About, Résumé, Journal/article, Lab, Now and Contact.
- Server-only typed Django API client with bounded pagination, timeouts, response validation and DTO adapters.
- Published-only, read-only API for Projects, Journal, Lab, Education and Expertise, plus a database readiness endpoint.
- Django Admin registrations for the content models, with draft-first workflow and explicit publication dates.
- Responsive layout, keyboard-accessible navigation patterns, visible focus styles, reduced-motion handling and a local SVG Signature Lattice.
- Preview crawl safeguards: noindex/robots disallow and an empty sitemap remain active unless the site is explicitly configured as ready.
- Explicit empty, not-found and unavailable states; no contact delivery or fabricated portfolio outcomes.

## Current implementation status

- **AREA:** an academic project in development exploring human-in-the-loop AI assistance for requirements engineering. The supplied project brief does not establish a product feature list, implemented workflow, personal contribution, technology stack, results or testing evidence. Its visual is conceptual, not a product screen. Treat it as **work in progress**, not a completed product or verified case study.
- **Projects, Education and Expertise:** Django-backed on the website; only records explicitly marked published are visible. The current local public collections are empty because the existing content is unpublished.
- **Journal and Lab:** frontend shells use local static arrays that are currently empty. Django Journal/Lab API endpoints are present but are not the frontend source today.
- **Now:** local static, undated context; there is no `NowUpdate` model/API contract.
- **Résumé:** screen page with published Education/Project context; no résumé PDF is supplied and it is not a complete CV.
- **Contact:** frontend-only preview. No email address, form service, submission endpoint, privacy/retention workflow or message storage is configured.
- **Deployment:** not configured or claimed. There is no public website URL in this README.

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | Node.js 24 (`.node-version` 24.22.1), Next.js 16.4.6, React 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.5, PostCSS |
| Backend | Python 3.13.18, Django 5.2.19, Django REST Framework 3.18.3, django-cors-headers 4.9.0, django-environ 0.14.0 |
| Database | SQLite for local development/tests; PostgreSQL driver (`psycopg[binary]`) is included for a future non-debug environment. No production database is configured. |
| Local serving | Django development server; Gunicorn and WhiteNoise are declared/configured for a future non-debug deployment, which has not been performed. |

Exact frontend packages are recorded in `frontend/package-lock.json`; backend package pins are in `backend/requirements.txt`.

## Architecture

```text
Browser
  │
  ▼
Next.js App Router (frontend/)
  ├─ renders public pages and local-static Journal/Lab/Now content
  ├─ server-only typed client (DJANGO_API_BASE_URL)
  │       │ GET only
  │       ▼
  └── Django REST API (/api/v1/) ── published content querysets
           └─ Django Admin (/admin/) ── authenticated editorial workflow

Local development database: backend/db.sqlite3 (ignored; never commit or publish)
```

The Django API base URL is server-side configuration. Do not rename it to a `NEXT_PUBLIC_*` variable or place credentials in a browser-visible variable. The public content API exposes safe read methods only; content changes are managed separately through Django Admin and require explicit publication state/date.

## Repository structure

```text
.
├── README.md
├── docs/screenshots/                 Curated local implementation preview
├── frontend/                         Next.js application and static assets
│   ├── src/app/                      Routes, metadata, robots and sitemap
│   ├── src/components/               Shared layout and interactive UI
│   ├── src/lib/api/                  Server-only API client, contracts, adapters
│   ├── src/data/                     Local-static content
│   └── public/                       Fonts, placeholders and SVG identity artwork
├── backend/                          Django project
│   ├── config/                       Settings and ASGI/WSGI entry points
│   ├── api/                          Read-only REST API
│   └── content/                      Models, migrations, Admin and tests
├── 01-creative-direction/            Creative direction and rationale
├── 02-brand-identity-design-system/ Design tokens and identity documentation
├── 03-website-ui-ux-design/          Page studies and developer handoff
├── 04-motion-design/                 Motion system and specifications
└── 06-visual-assets/                 Project visual assets and placeholders
```

The workspace also contains earlier explorations and phase/QA records. The root `.gitignore` excludes generated QA evidence and internal phase/approval reports from the default source-publication set; use an explicit reviewed file list for any initial Git commit.

## Requirements

- Node.js **24.x**, selected by the repository `.node-version`; `frontend/package.json` constrains Node to `>=24 <25`.
- npm 10 or later (the package lock uses lockfile version 3).
- Python 3.13.18 (repository `.python-version`).
- A local terminal. PostgreSQL is not required for local development.

## Local development

### 1. Start the backend

```bash
cd backend
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
cp .env.example .env
```

Generate a local-only Django key and put it in `backend/.env` as `DJANGO_SECRET_KEY` (do not commit the populated file):

```bash
python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())'
```

Then run the local checks and start Django:

```bash
python manage.py check
python manage.py makemigrations --check --dry-run
python manage.py migrate
python manage.py test api content config.tests
python manage.py runserver 127.0.0.1:8000
```

The example configuration uses local SQLite. The database file and any local records are ignored by Git. There is no pre-created Admin user; create one interactively only when you need a trusted local editor:

```bash
python manage.py createsuperuser
```

### 2. Start the frontend

In a second terminal:

```bash
cd frontend
cp .env.example .env.local
npm ci
npm run dev
```

Open the local address printed by Next.js (typically `http://localhost:3000`). The example `DJANGO_API_BASE_URL` targets the local Django API at `http://127.0.0.1:8000/api/v1`. The Next server makes that request; the browser does not call Django directly.

Keep `NEXT_PUBLIC_CONTENT_STAGE=preview` and `NEXT_PUBLIC_SITE_URL` blank for local preview unless there is a separately approved reason to change them. The preview notice, noindex/robots safeguards and empty sitemap are intentional. No content is automatically published by these steps.

## Environment variables

Start from the checked-in templates; they contain example settings, not production credentials:

- `backend/.env.example`: `DJANGO_DEBUG`, `DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS`, `DATABASE_URL`, database TLS option, CORS/CSRF origins and HTTPS/HSTS switches.
- `frontend/.env.example`: private `DJANGO_API_BASE_URL`, optional `NEXT_PUBLIC_SITE_URL`, and `NEXT_PUBLIC_CONTENT_STAGE=preview`.

Populate local values only in ignored `.env` / `.env.local` files. Production values, if ever needed, belong in an approved secret manager and deployment configuration—not in source control. Non-debug Django settings require an explicit strong key, explicit non-wildcard hosts and PostgreSQL; production connectivity/security has not been verified.

## API overview

Base path: `/api/v1/`. Lists use a paginated response (`count`, `next`, `previous`, `results`) and expose published records only.

| Endpoint | Behavior |
|---|---|
| `GET /health/` | Database readiness response (`ok` or generic `unavailable`). |
| `GET /projects/`, `GET /projects/{slug}/` | Published projects list/detail; supports constrained search/filter/order options. |
| `GET /journal/`, `GET /journal/{slug}/` | Published article previews/detail; article body is plain text split into paragraphs. |
| `GET /lab/` | Published experiments list. |
| `GET /education/` | Published education list. |
| `GET /expertise/` | Published expertise list; related project links include published projects only. |

The content endpoints expose GET/HEAD/OPTIONS only; writes are not provided through the public API. Django Admin is separate at `/admin/` and requires an authorized staff account. See `backend/README.md` for the complete response contracts, filters, model workflow and deployment caveats.

## Checks and build

Frontend, from `frontend/`:

```bash
npm ls --depth=0
npm run typecheck
node --test scripts/sitemap.qa.test.cjs
npm run build
npm audit --omit=dev
```

Backend, from `backend/` with the virtual environment active:

```bash
python -m pip check
python manage.py check
python manage.py makemigrations --check --dry-run
python manage.py test api content config.tests
```

These commands validate local code and dependency state; they do not establish production readiness. No PostgreSQL deployment, production HTTPS/proxy configuration, live contact delivery, indexing, backup/restore, or production database has been verified. Vulnerability audit coverage depends on the audit tools and network available to the operator; `pip check` checks package consistency, not known vulnerabilities.

## Known limitations

- Published portfolio content is sparse; local draft data is not exposed through public API responses.
- AREA is an academic work-in-progress context, not a verified completed product/case study.
- Journal/Lab pages remain local static and empty even though corresponding backend endpoints exist.
- No Now update model/cadence, contact delivery/storage, media upload/storage, social-link model, portrait, résumé PDF or production domain is supplied.
- Font files are local specimens; full Dari/Persian/Arabic glyph coverage and all redistribution details should be reviewed before localization/public release.
- Responsive/accessibility patterns exist, but this README does not claim WCAG conformance or complete assistive-technology/device testing.
- No deployment, hosting provider or public launch is part of this repository description.

## GitHub repository presentation

Repository name: **`Hamayoon-Jan-Hassand`**  
Owner: **`Hamayoon0322`**  
Suggested description: **“Personal portfolio website built with Next.js, TypeScript, Tailwind CSS, Django, and REST APIs.”**

Suggested topics supported by the implementation: `portfolio`, `nextjs`, `typescript`, `react`, `tailwindcss`, `django`, `python`, `full-stack-development`.

No GitHub repository or remote is created by this project documentation.

## License

No root license file is included. Unless the owner explicitly selects and adds a license, all rights are reserved by default; public visibility alone does not grant permission to reuse, modify or redistribute the code/assets. Choose a license only after reviewing ownership and included asset licenses. MIT is a common option if broad reuse is intended, but no license is added by this README update.

---

© Hamayoon Jan Hassand. Contact details beyond the supplied GitHub profile have not been provided.
