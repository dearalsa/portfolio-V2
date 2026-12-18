# Putri Salsabila — Portfolio

Vite + React + TypeScript. Static site, ready for Vercel.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build locally
```

## Deploy to Vercel

1. Push this folder to a Git repo and import it at vercel.com/new (Vite is auto-detected; `vercel.json` is included),
   **or** run `npx vercel` inside this folder.
2. Build command `npm run build`, output directory `dist` (already configured).

## Edit content

Everything lives in `src/data/profile.ts`:

- `socials` — replace the placeholder GitHub / Instagram URLs.
- `projects` and `certificates` — add objects and they appear automatically (empty = “coming soon” card).
- bio, nicknames, age, greeting text.

## Structure

```
src/
  assets/{fonts,images}   woff2 fonts + optimized webp images
  components/             Navbar, Hero, SearchBand, About, Chips, Sections, Reveal, Icons
  hooks/                  useInView, useActiveSection
  data/profile.ts         all site content
  styles/                 fonts.css, tokens.css (palette + --u unit), global.css
```

## Responsive system

Sizes are written as `calc(N * var(--u))`. On desktop (≥900px) `--u` = viewport/994 (capped at 1440px), so the layout scales exactly like the 994px design artboard. Below 900px `--u` = viewport/390 and a separate mobile layout takes over. Change the palette in `src/styles/tokens.css`.

## Fonts

CS Artesia Pixel (demo font) is used only for “Putri Salsabila”; Aileron (CC0) for everything else. The Artesia file is the *Demo* version supplied with the design — check its license before commercial use.
