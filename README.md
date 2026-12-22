# fitgoal-web

Fitgoal.app website, built with [Astro](https://astro.build) as a static site and
published to GitHub Pages (custom domain `www.fitgoal.app`).

## Develop

Needs Node 22.23+ (`.nvmrc` pins 24).

```sh
nvm use
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs ./dist
```

## Layout

```
src/
  layouts/Base.astro        <head>, GTM, analytics, header + footer slots
  components/Header.astro   nav variants: home | site | back | brand
  components/Footer.astro   footer variants: full | site | legal
  data/site.ts              site constants and social links (edit socials here)
  content/guides/*.md       one Markdown file per guide (frontmatter + HTML/Markdown body)
  content.config.ts         guide frontmatter schema
  pages/                    home, legal, tools, join, links, 404, guides index and [slug]
  pages/sitemap.xml.ts      sitemap, generated from the guides
public/                     copied as-is: styles.css, script.js, analytics.js, img/, CNAME, robots.txt, .well-known/
```

## Add a guide

Create `src/content/guides/<slug>.md` with the frontmatter fields in
`src/content.config.ts`. The page, its list card, breadcrumbs, JSON-LD and
sitemap entry are generated. `order` sets the position in `/guides/`.

## Deploy

`.github/workflows/deploy.yml` builds and publishes `dist/` on every push to `main`.
In the repo, set Settings → Pages → Source to **GitHub Actions** (once).
