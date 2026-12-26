# CLAUDE.md: fitgoal-web

The fitgoal.app website: Astro static site, published to GitHub Pages at `www.fitgoal.app`. See [README.md](README.md) for the layout. Sibling repos: `../fitgoal-app`, `../fitgoal-backend`.

## Commands

Node 24 (see `.nvmrc`; 22.23+ works).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs ./dist
```

## Layout

`src/layouts/Base.astro` (head, GTM, analytics), `src/components/` (Header, Footer, AppShot), `src/data/site.ts` (site constants and social links), `src/content/guides/*.md` (one file per guide, schema in `src/content.config.ts`), `src/pages/` (home, privacy, terms, delete-account, tools, join, links, guides). `public/` is copied as-is (styles, scripts, images, CNAME, robots, `.well-known`).

## Rules and gotchas

- **Pushing to `main` publishes the site immediately** (`.github/workflows/deploy.yml`). Check `npm run build` first.
- Keep copy accurate. If a page describes a feature that isn't in a Play release yet, say so.
- Privacy and delete-account pages are linked from the Play Console listing; don't move or rename those URLs.
- `public/CNAME` must stay `www.fitgoal.app`.
- Cloudflare may cache a 404 for a new path. If a new page 404s after deploy, purge that URL.
- Edit social handles in `src/data/site.ts`, not in individual pages.

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`) runs `npm ci` and `npm run build` on every push to `main`, then publishes `dist/` to GitHub Pages at `www.fitgoal.app`. It can also be run by hand with `workflow_dispatch`. Check the run in the repo's Actions tab. There is no staging site, so run `npm run build` and `npm run preview` locally first.

To add a guide, create `src/content/guides/<slug>.md` with the frontmatter from `src/content.config.ts`. The page, list card, JSON-LD and sitemap entry are generated, and `order` sets its position.

## Workflow

When a piece of work is finished and verified, commit and push to `main`.
