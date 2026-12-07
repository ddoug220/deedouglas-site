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

## Deploy (Cloudflare Pages)

1. Push this repo to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
3. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
4. After the first deploy, open the project → Custom domains → add `deedouglas.com` and `www.deedouglas.com`.

Old blog URLs (`/musings/<slug>/`) are kept, so existing links keep working.
