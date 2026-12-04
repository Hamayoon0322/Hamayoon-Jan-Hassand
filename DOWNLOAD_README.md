# Hamayoon Jan Hassand Portfolio — source package

This archive contains the portfolio website source, the Django API project, design documentation, and the images currently used by the site. It is a local source package, not a deployment.

## Run the website preview

Requirements: Node.js 24.x and npm 10+.

```bash
cd frontend
cp .env.example .env.local
npm ci
npm run dev
```

Open the local URL printed by Next.js (normally http://localhost:3000). To use API-backed project details, start the Django backend too; see the root README and `backend/README.md`. The local SQLite database and populated environment files are intentionally not included. Run Django migrations to create a fresh local database.

## Included / excluded

The archive includes checked-in-style source and safe `.env.example` templates. It excludes Git history, installed dependencies, build/cache outputs, isolated QA workspaces, local databases, and local environment/credential files. No website deployment or database publication is part of this download.
