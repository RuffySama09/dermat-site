# Assumptions

## Product Assumptions

- The current project is the dermatology brand website for Dr. Shankar Datturao Desai.
- The brief-provided Manipal address is preserved until the client confirms otherwise.
- Fortis and St. Philomena's are associated hospital references, not confirmed current consultation locations.
- No verified appointment phone or WhatsApp number was provided.
- The booking API is a production-ready interface shape, but it must be connected to the real intake system before launch.

## Technical Assumptions

- Vercel is the preferred hosting platform.
- Sanity is optional and local content must keep the site buildable without CMS credentials.
- Node.js 22+ is acceptable for CI and deployment.
- Machine-readable structure is prioritized over framework magic.

## Environment Blockers

- Local `git` executable is unavailable.
- GitHub CLI `gh` is unavailable.
- No GitHub token or hosting token is exposed in the environment.
- `npx vercel` and `npx netlify` cannot fetch CLI packages in this sandbox.

## Launch Checklist

- Confirm live clinic address.
- Add verified phone and WhatsApp number.
- Connect appointment API to real intake workflow.
- Set production Sanity credentials if CMS editing is needed.
- Connect GitHub repository to Vercel.
- Run `npm run verify`.
- Run `npm run healthcheck -- <production-url>`.
