# Purple Spider Conglomerate

Corporate website for Purple Spider Company Limited. Fleet CNG and estate energy lead equally; aviation concierge, rice milling and seven wider business areas follow. This replaces the original minimal Vite starter with Next.js App Router because the website needs server-rendered content and a server-only enquiry endpoint.

## Develop and verify

Node 24, npm, pinned dependencies and committed lockfile. No Appwrite credentials are needed to build or read the site.

```sh
npm ci
npm run dev
npm run check
npx playwright install chromium
npm run test:browser
```

`check` runs formatting, lint, strict types, isolated tests and production build. Browser tests use the production server and synthetic request interception only inside the test runner; the application has no mock or local-storage persistence fallback. Unconfigured submissions return 503. Use `npm run format` after changes. Screenshots go to ignored `.qa`, browser reports to ignored `playwright-report`.

## Routes

`/`, `/projects`, `/energy`, `/energy/fleets`, `/energy/estates`, `/aviation-concierge`, `/rice-mill`, `/businesses`, `/about`, `/partnerships`, `/contact`, `/privacy`; plus POST `/api/enquiries`, GET `/api/health`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, and a useful 404. Direct page loads are supported. Contact accepts only allowlisted category/sector query values; private inputs never enter URLs.

## Structure

- `src/lib/content.ts`: approved copy, project state, navigation, metadata, category names and verified contact fields.
- `src/lib/fields.ts`, `validation.ts`: shared conditional fields and strict discriminated server validation.
- `src/components`: responsive layout, editorial pages and accessible form interactions.
- `src/server`: configuration, Appwrite adapter, durable submission/idempotency, distributed limiter and schema definitions.
- `scripts`: idempotent setup, limiter cleanup, private configuration check and opt-in isolated live verification.
- `tests`: schema/service/editorial regression tests and browser/accessibility coverage.
- `public`: locally hosted Pexels photography, original SVG assets and licensed fonts. Photo sources and free commercial-use terms are recorded in the asset register. No private launch notes live here.

The website is server rendered with per-request CSP nonces; marketing pages require no Appwrite call. Public environment values and secrets are not compiled into browser bundles. Runtime `SITE_URL` controls canonical URLs; indexing is off unless explicitly enabled. Notifications, analytics, payments, accounts and a public dashboard are deliberately absent.

## UI and local preview

The photography-led layout uses a purple homepage, equally weighted fleet and estate journeys, individual project imagery, breadcrumbs, section shortcuts and accessible enquiry panels. Stock photographs are illustrative; they do not imply company ownership or staff affiliation. Images are served locally through responsive Next.js optimisation.

Run `npm run build` followed by `npm run start` to preview the production website at `http://localhost:3000`. Stop the existing preview before rebuilding. On Windows, use `npm.cmd` if PowerShell blocks `npm.ps1`. The development preview is available with `npm run dev`.

## Backend and hosting

Copy `.env.example` to `.env.local` for local configuration. Keep secrets outside Git. Read [Appwrite setup](docs/APPWRITE.md), [staff guide](docs/STAFF.md), [deployment](DEPLOYMENT.md), [asset register](docs/ASSETS.md) and [private launch checklist](docs/LAUNCH-CHECKLIST.md).

```sh
npm run launch:check
docker build -t purple-spider .
docker run --rm -p 3000:3000 purple-spider
```

The image builds without secrets and runs as a non-root user. It hosts only the website, not Appwrite. The health endpoint confirms liveness, not backend readiness. Configure a trusted proxy and shared Appwrite limiter before enabling forms. The setup key never belongs in the image or runtime resource.

Implementation, isolated testing and deployment are distinct. Live Appwrite compatibility, private-row permissions and production proxy behaviour require the configured isolated project and owner inputs listed in the launch checklist. No live deployment is implied by this repository.
