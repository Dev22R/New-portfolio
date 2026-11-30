# Devendra Mukati — Portfolio

Personal portfolio website for **Devendra Mukati**, Full Stack Developer (MERN). Built with React 19, Vite, Tailwind CSS v4, Framer Motion, and build-time static prerendering (SSG).

## Local Development

```bash
npm install
npm run dev
```

## Production Build (with Asset Generation & SSG Prerendering)

```bash
npm run build
npm run preview
```

The build runs:
1. `scripts/generate-assets.mjs` — generates `public/Devendra_Mukati_Resume.pdf`, `public/og-image.png`, and `public/apple-touch-icon.png` from `src/data/portfolio.js`.
2. `vite build` — builds the client bundle to `dist/`.
3. `vite build --ssr src/entry-server.jsx --outDir dist-ssr` — builds the SSR bundle.
4. `scripts/prerender.mjs` — prerenders all routes to static HTML in `dist/` and generates `sitemap.xml` and `robots.txt`.

## Where to Edit Content

All personal info, bio, projects, experience, education, skills, and social links live in a single file:

- `src/data/portfolio.js`

Look for `[ADD: ...]` placeholders in `src/data/portfolio.js` to fill in any missing details.

## Environment Variables

Copy `.env.example` to `.env` (or configure in Vercel Project Settings -> Environment Variables):

- `VITE_SITE_URL` — Canonical site URL (default: `https://devendra-mukati.vercel.app`)
- `VITE_WEB3FORMS_KEY` — Optional Web3Forms access key for the Contact form (falls back to `mailto:` if unset)

## Deploy to Vercel

1. Push to GitHub and import the repository in Vercel.
2. Framework Preset: **Vite** (Build Command: `npm run build`, Output Directory: `dist`).
3. Set `VITE_SITE_URL` and `VITE_WEB3FORMS_KEY` in Vercel Environment Variables.
4. Deploy. `vercel.json` handles clean fallback routing.
