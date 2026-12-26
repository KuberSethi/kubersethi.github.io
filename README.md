# kubersethi.com

Personal website and blog for **Kuber Sethi**, built with **Next.js, React, TypeScript, MDX, and Tailwind CSS** (adapted from [`timlrx/tailwind-nextjs-starter-blog`](https://github.com/timlrx/tailwind-nextjs-starter-blog)) with a warm newsprint broadsheet aesthetic inspired by [`edwardtufte/tufte-css`](https://github.com/edwardtufte/tufte-css).

## Local Development

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

## Writing a New Blog Post

Create a new `.mdx` file inside `data/blog/`, for example `data/blog/my-post.mdx`:

```mdx
---
title: 'My Post Title'
date: '2026-12-26'
tags: ['engineering', 'notes']
draft: false
summary: 'Short summary shown on the front page and archive.'
---

Write in Markdown or embed React components directly.
```

Commit and push to `master` — GitHub Actions automatically builds the static export and deploys it to GitHub Pages.

## Updating Content

- **Bio & Socials:** `data/authors/default.mdx` and `data/siteMetadata.js`
- **Projects:** `data/projectsData.ts`
- **Navigation:** `data/headerNavLinks.ts`
- **Resume PDF:** `public/Kuber_Sethi_Resume.pdf`
- **Paper Theme & Styling:** `css/paper.css` and `css/tailwind.css`

## Static Production Build

```bash
EXPORT=1 UNOPTIMIZED=1 yarn build
```

Static output is generated in `./out` (including `CNAME`, `.nojekyll`, `feed.xml`, `search.json`, and `Kuber_Sethi_Resume.pdf`).
