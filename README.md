# Inspiral public website

Astro and TypeScript static site for the Inspiral public website. The current increment implements the Home page as a private review build; product detail pages and article routes are not published.

## Commands

- `pnpm dev` — start the local development server.
- `pnpm build:review` — build the private review site with `noindex,nofollow` metadata.
- `pnpm build` — build for production only after the Home publication and clearance approvals are recorded in `src/data/publication.json`.
- `pnpm preview` — preview the most recent build.

Review evidence and the current implementation status are in [`docs/wp-web-04-home-review.md`](docs/wp-web-04-home-review.md) and [`docs/inspiral-web-implementation-plan.md`](docs/inspiral-web-implementation-plan.md).

# inspiral.web.dev
