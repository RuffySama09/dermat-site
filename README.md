# Dr. Shankar Datturao Desai Personal Brand Website

Production-grade personal professional brand website for Dr. Shankar Datturao Desai, Consultant Dermatologist in Bangalore. The site is designed as a premium, calm, medically trustworthy dermatology experience with strong SEO, responsive UI, Sanity CMS support, structured data, and a deployable Next.js architecture.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- GSAP for limited cinematic lightfield motion
- Lenis smooth scrolling
- shadcn-style local UI primitives
- Sanity CMS with local fallback content
- Node.js serverless API route for appointment requests
- Vercel-ready deployment configuration

## Architecture

The source code is rooted in `src/` for predictable machine readability.

```text
src/
  app/                 Next.js routes, API route, SEO routes
  components/          Reusable layout, animation, section, SEO, and UI components
  content/             Local fallback content and clinic data
  hooks/               Reserved for reusable React hooks
  lib/                 CMS, SEO, schema, and utility helpers
  sanity/              Sanity client, schemas, and GROQ queries
  services/            Reserved for external service adapters
  styles/              Reserved for shared style modules
  types/               Reserved for shared TypeScript contracts
  utils/               Reserved for pure helper utilities
```

Supporting folders:

```text
public/                Static visual assets and icons
tests/                 Node test runner unit and integration checks
docs/                  Architecture, deployment, API, testing, assumptions
scripts/               Operational scripts such as health checks
config/                Machine-readable project and deployment metadata
.github/workflows/    CI verification workflow
```

## Main Routes

- `/` Home
- `/about`
- `/expertise`
- `/laser-scar-solutions`
- `/research-publications`
- `/patient-experience`
- `/clinics-consultation`
- `/insights`
- `/insights/[slug]`
- `/faq`
- `/contact`
- `/studio` Sanity Studio
- `/api/appointment` appointment request API

## Setup

Requirements:

- Node.js 22 or newer
- npm

Install:

```bash
npm ci
```

Run locally:

```bash
npm run dev
```

Open `http://127.0.0.1:3000`.

## Environment Variables

Create `.env.local` from `.env.example`.

```bash
NEXT_PUBLIC_SITE_URL=https://drshankardesai.com
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=
```

Notes:

- `NEXT_PUBLIC_WHATSAPP_NUMBER` is intentionally blank until a verified appointment WhatsApp number is provided.
- Sanity is optional. Without Sanity environment values, the site renders from `src/content/site.ts`.

## Build

```bash
npm run build
```

## Test

```bash
npm run lint
npm run typecheck
npm run test:unit
npm run build
npm run test:integration
```

Full local verification:

```bash
npm run verify
```

## API

`POST /api/appointment`

Request:

```json
{
  "name": "Patient Name",
  "phone": "9999999999",
  "reason": "Acne treatment",
  "time": "Morning, 10:00 AM - 01:00 PM",
  "message": "Optional note"
}
```

Success response:

```json
{
  "ok": true,
  "message": "Appointment request received.",
  "submittedAt": "2026-05-21T00:00:00.000Z"
}
```

The route validates malformed JSON and required patient contact fields. Production deployments should connect this route to email, a CRM, Sanity document creation, or hospital appointment infrastructure.

## Deployment

Preferred platform: Vercel.

Vercel settings:

- Install command: `npm ci`
- Build command: `npm run build`
- Output: managed by Next.js
- Environment variables: see `.env.example`

After deployment:

```bash
npm run healthcheck -- https://your-production-domain.example
```

## Security Notes

- No secrets are committed.
- `.env.local` is ignored.
- Appointment API rejects malformed JSON and missing required fields.
- Security headers are configured in `vercel.json`.
- Sanity API read token is server-only.
- User-facing forms should be connected to a production workflow before launch.

## Troubleshooting

- PowerShell may block `npm.ps1`; use `npm.cmd`.
- If `/studio` fails, verify Sanity project ID and dataset.
- If WhatsApp links fall back to the form, set `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- If integration tests fail, run `npm run build` first.
- If deployment fails on Vercel, check Node version, environment variables, and build logs.

## Scaling Suggestions

- Move appointment handling to a durable queue or CRM adapter in `src/services/`.
- Add Sanity webhook revalidation when CMS content becomes primary.
- Add Playwright visual regression tests for critical pages.
- Add analytics with consent-aware configuration.
- Add monitoring for `/api/appointment` failures and production health checks.

## Known Limitations

- The provided Manipal address is preserved as `5/2, 13th Cross Road, 8th Main Road, Malleshwaram`; Manipal's current contact page should be checked before public launch if the clinic location changes.
- No verified phone or WhatsApp number was supplied.
- GitHub repository creation and deployment require authenticated GitHub and hosting credentials.

## Documentation

- [Architecture](docs/architecture.md)
- [Deployment](docs/deployment.md)
- [API](docs/api.md)
- [Testing](docs/testing.md)
- [Changelog](docs/changelog.md)
- [Assumptions](docs/assumptions.md)
