# Deployment

## Preferred Platform

Vercel is the preferred deployment target because the project is a Next.js App Router application with serverless API routes and generated OpenGraph images.

## Required Environment

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=
```

## Vercel Setup

1. Connect the GitHub repository to Vercel.
2. Set install command to `npm ci`.
3. Set build command to `npm run build`.
4. Add environment variables.
5. Deploy.
6. Run health check:

```bash
npm run healthcheck -- https://your-vercel-url.vercel.app
```

## Netlify Fallback

Use the official Next.js runtime integration. Configure:

- build command: `npm run build`
- publish directory: `.next`

## Cloudflare Pages Fallback

Use Cloudflare's Next.js adapter only if Vercel and Netlify are unavailable. Validate serverless API compatibility before launch.

## Rollback

- Vercel: open deployments, select the previous healthy deployment, and promote it.
- GitHub: revert the problematic commit and redeploy.
- CMS: if content caused the issue, roll back Sanity document history or disable CMS env values to fall back to local content.

## Deployment Blockers Observed Locally

- `git` is not installed in the local environment.
- `gh` is not installed in the local environment.
- `npx vercel` and `npx netlify` failed to fetch CLIs due OS/network permission errors.

These blockers prevent this environment from creating the GitHub repository and live deployment without additional authenticated tooling.
