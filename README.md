# Gold Valley Films International — Website

Official website for Gold Valley Films International (animated feature films · international sales · co-productions).

Built with React + TypeScript + Vite + Tailwind CSS + shadcn/ui.

## Develop locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
```

## Deploy (Cloudflare Pages, Git integration)

This repo is connected to Cloudflare Pages for automatic deploys:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** 22 (set `NODE_VERSION=22` in build settings if needed)
- **Custom domain:** `www.goldvalleyfilms.com`

Every push to the connected branch triggers a new production deploy.

## Content

All site copy lives in `src/lib/content.ts` (films, studio, services, stats, news, contact). Posters are in `public/posters/`.
