# DIGITAL SIGNATURE — Frontend implementation

**Owner:** Hamayoon Jan Hassand  
**Status:** Integrated preview; public content and production readiness remain subject to owner/operator approval.  
**Source design:** `../03-website-ui-ux-design/`  
**Motion source:** `../04-motion-design/`

The approved foundation is Hybrid Digital Signature / Palette D / Typography B / full-name primary wordmark / HJH secondary monogram / light reading theme / SVG-first Signature Lattice. This document describes the current implementation; it does not authorize publishing content, enabling indexing, or deployment.

## Environment

- Node.js 24.x (repository pin: `.node-version` 24.22.1; package range: `>=24.0.0 <25.0.0`)
- npm 10+ (lockfile v3; use the npm version bundled with the selected Node runtime)
- Next.js 16.4.6 / React 19.3.1 / TypeScript 5.9.3 / Tailwind CSS 4.3.5
- Django API is a separate service in `../backend/`; see `../backend/README.md`.

## Local development

Start/configure Django first using the backend's local development instructions. In a separate terminal, from `frontend/`:

```bash
cp .env.example .env.local
npm ci
npm run dev
```

The example frontend environment points the private server-side API client at `http://127.0.0.1:8000/api/v1`, leaves `NEXT_PUBLIC_SITE_URL` blank, and sets `NEXT_PUBLIC_CONTENT_STAGE=preview`. Keep these example preview safeguards unless separately authorized to configure another environment. Never rename the private API setting to `NEXT_PUBLIC_*` or put credentials in a browser-visible variable.

The development server binds to `0.0.0.0` for preview support. Local development settings are not production deployment instructions.

## Commands

- `npm run dev` — development server
- `npm run typecheck` — TypeScript validation
- `npm run build` — production build
- `npm run start` — serve a previously built app
- `node --test scripts/sitemap.qa.test.cjs` — isolated sitemap/client behavior tests using mocked API responses; no database records are created or changed

## Routes

- `/` — owner-reviewed local portfolio draft with profile, selected projects, and direct contact links
- `/work` — selected local project cards; links to user-supplied public repositories where available
- `/work/[slug]` — Django API-backed published project detail; missing or unpublished API slugs remain unavailable
- `/expertise` — local profile learning areas, explicitly not proficiency claims
- `/about` — local owner-provided biography, education, portrait, languages, and learning areas
- `/resume` — concise online résumé assembled from previously confirmed profile/project details; no uploaded résumé file is published
- `/contact` — visible email and user-supplied public profiles; no message form or message delivery service
- `/journal`, `/journal/[slug]`, `/lab`, and `/now` — existing local-static routes; Journal and Lab have no supplied authored content

## Architecture and content sources

- `src/app/` — App Router pages, metadata, global styles, sitemap and robots metadata
- `src/components/` — layout, navigation, project, content and shared UI components
- `src/data/portfolio-profile.ts` — local draft profile, public links, selected project summaries, learning areas, and languages for the owner review preview
- `src/data/` — other typed local-static content records, including `/now`, Journal, and Lab data
- `src/lib/api/` — server-only Django API client, wire contracts and DTO adapters (still used by published project-detail routes and sitemap generation)
- `src/types/` — frontend domain types
- `public/fonts/` — local WOFF2 fonts and OFL texts
- `public/images/portfolio/` — resized, optimized owner-approved portrait and selected project screenshots
- `public/images/placeholders/` — remaining illustration and placeholder assets

### Local owner-review content vs. Django

The homepage, work archive, About, Expertise, Contact, and résumé view use a local static content draft in `src/data/portfolio-profile.ts`. It was assembled from the owner-confirmed profile, project documentation, and direct contact/repository/profile links supplied in this conversation. The owner asked not to use the uploaded portfolio-CV HTML as a source. Employment claims from that HTML are excluded; no job or internship history is asserted. The phone number, uploaded CV/cover-letter files, and résumé PDF download are not shown publicly in this preview.

This local content does **not** create or edit Django records. Project-detail routes and the request-time sitemap continue to use the server-only Django client. Until matching records are separately approved and entered into Django, those dynamic detail routes may remain unavailable even though the local `/work` archive shows the owner-reviewed summaries. Do not expose the private API URL, credentials, or internal error details in browser-delivered output.

The APPLICATIO card links to the public repository URL supplied by the owner; its description retains local-first and demo-content limitations from the project notes. The Omnifood card links to the supplied repository and explicitly identifies template/sample business claims as demo content. AREA is described as in requirements gathering and architecture; proposal features are not described as implemented and no public repository is claimed.

## Environment configuration: local vs. production

`frontend/.env.example` documents these names (it contains no real secret):

- `DJANGO_API_BASE_URL` — **private server-side** Django `/api/v1/` base URL. Local example: `http://127.0.0.1:8000/api/v1`.
- `NEXT_PUBLIC_SITE_URL` — blank until an owner-approved public domain is supplied; used for absolute site metadata and sitemap URLs.
- `NEXT_PUBLIC_CONTENT_STAGE` — example is `preview`. In preview, noindex/robots safeguards remain active and the sitemap is empty.

The frontend README does not set production values. Production requires an operator-approved private API address reachable from the server runtime, a verified public domain, and coordinated content/indexing approval. Do not change the stage or domain, enable indexing, or deploy as part of routine local setup. No production service/domain is asserted to exist or to be configured.

For backend environment requirements, local setup, and Django Admin draft workflow, see `../backend/README.md`. Production must use environment-managed configuration; its secret, explicit host/origin allowlists, PostgreSQL, TLS/proxy behavior, backups, and operational controls require deployment-specific verification. This documentation does not claim any such production setup is complete.

## Sitemap and robots behavior

The request-time sitemap preserves fixed public route entries only when the content stage is `ready` and a site URL exists. Dynamic project detail URLs are added only from slugs returned by the Django public Projects API, using the existing all-pages helper. If the API is unavailable, the sitemap keeps valid static entries and emits no project-detail URLs. In preview or with no site URL, the sitemap remains empty and robots disallows crawling. These safeguards are intentional and are not changed by this documentation.

## Contact, design, accessibility, and remaining owner inputs

The Contact page uses a direct `mailto:` link to the email address supplied by the owner and links to the supplied public GitHub, LinkedIn, and YouTube profiles. It does not transmit or store form submissions. The phone number is intentionally omitted from the portfolio preview. Contact by email is the best next step; any later message form requires a separately approved destination, privacy/consent, retention/deletion, abuse-handling, and delivery/failure design.

The owner approved the original `H king.jpg` portrait as a likeness and delegated placement/cropping; the original is used, not the AI-generated variations. APPLICATIO and latest-batch Omnifood screenshots were supplied and the owner delegated selection for portfolio display. Their cards retain caveats about fictional/template data and limitations. Uploaded CV, résumé, and cover-letter files are not offered as downloads; the HTML CV was explicitly excluded as a content source. No employment history is inferred from it.

No theme switch is included; the approved reading theme is light. The Signature Lattice remains SVG-first and is not described as an experiment or product feature. English is the current site language; Pashto/Dari localization and RTL support are not implemented. WebGL/Three.js is not included. Accessibility and responsive source patterns exist, but this README is not a WCAG certification or a completed assistive-technology/physical-device audit.

Still needed before any public release: owner review of the local draft, confirmation of any final copy/image changes, and separate decisions for production domain, indexing, and deployment. Do not change the content stage, publish, or deploy as part of routine local setup.

## Local Render preparation (not deployed)

The repository-root `.node-version` selects Node.js 24.22.1; this package declares the bounded compatible major range `>=24.0.0 <25.0.0`. Next.js 16 declares a Node.js 20.9+ minimum, and Node.js 24 is a supported LTS line. These pins make the intended runtime explicit; this repository change does not create a Render service.

If separately authorized later, the documented frontend service plan is a public Next.js web service with root directory `frontend/`, build command `npm ci && npm run build`, and start command `npm run start`. The existing start script binds to `0.0.0.0`; the Next.js server reads the platform-provided `PORT`. Configure `DJANGO_API_BASE_URL` only as a private server-side setting pointing to the private Django service over the provider network. Do not expose it to browser code or `NEXT_PUBLIC_*` variables. Keep `NEXT_PUBLIC_CONTENT_STAGE=preview` and `NEXT_PUBLIC_SITE_URL` blank until separate owner approval for a domain, content/indexing, and release; no indexing or publication protections were changed.

The backend plan and Admin boundary are documented in `../backend/README.md`. Django remains private/not publicly routed; Admin operator access needs a separately approved MFA-secure path. No `render.yaml`, account connection, service/database/domain provisioning, provider secret, deployment, or public Admin route was added.

## Production readiness boundary

A successful frontend build alone does not prove deployment, production database/API connectivity, email delivery, public content approval, search indexing, performance, or accessibility sign-off. Render is the locally prepared target architecture only; no provider resources, production domain, deployment workflow, contact service, or production content publication are asserted here. Verify those separately with the owner/operator before release.
