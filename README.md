# deedouglas.com

Personal site for Dee Douglas. Built with [Astro](https://astro.build), plain CSS, no framework runtime.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

| What | File |
| --- | --- |
| Email, LinkedIn, form endpoint, booking link | `src/data/site.ts` |
| Projects and services (add `shot` paths for screenshots) | `src/data/site.ts` |
| Home page sections | `src/pages/index.astro` |
| Colors, fonts, spacing | `src/styles/global.css` (CSS variables at the top) |
| Blog posts | `src/content/musings/*.md` |

## Writing a post

Add a Markdown file to `src/content/musings/`. The file name becomes the URL (`/musings/<file-name>/`).

```md
---
title: "Post title"
date: 2026-12-06
tag: careers
featured: true      # shows on the home page (newest 4 featured posts)
draft: false        # true hides it everywhere
description: "One line for search engines and link previews."
---

Your post here.
```

## Contact form

With `formAction` empty in `src/data/site.ts`, the form opens the visitor's email app with the message filled in.
To receive messages directly, create a free form endpoint (Formspree, Web3Forms or Basin) and paste its URL into `formAction`.

## Deploy (Cloudflare Workers, static assets)

The site deploys as a Cloudflare Worker that serves the built `dist/` folder (see `wrangler.jsonc`).

In Cloudflare: Workers & Pages → Create → Import a repository → `deedouglas-site`, then:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Every push to `main` redeploys. Custom domains live on the Worker under Settings → Domains & Routes.

To deploy from your own machine instead: `npm run deploy` (asks you to log in to Cloudflare the first time).

Old blog URLs (`/musings/<slug>/`) are kept, so existing links keep working.
