# Shruchi Jaiswal site, 2026 design

A 1:1 desktop build of the Figma frame "Website Home page" (file `Shruchi_Resume2026`), with Work and Contact placeholder pages.

- `site/` is the Next.js project. `npm run dev` to preview, `npm run build` for the static site in `site/out`.
- `figma_assets/export/` holds layers exported from Figma, named by node id (`2448-69.svg`).
- `site/scripts/asset-list.mjs` lists every layer the page needs and where it sits.

## Replacing the stand-ins

A layer with no export shows a labelled stand-in. To replace them, put the exports in `figma_assets/export/` and run, inside `site/`:

```bash
npm run assets
```

It prints how many of the 60 layers are real and which are still stand-ins.

`npm run fetch-figma` downloads all missing layers through Figma's REST API. It needs `FIGMA_TOKEN` set to a personal access token and has not been run yet.

## Things set in code, not in Figma

- Live motif position and timing: `MOTIF` in `site/src/components/MotifCycle.tsx`.
- Cursor size: `SIZE` in `site/src/components/MotifCursor.tsx`.
- Tile tray step and arrows: `site/src/components/Tray.tsx`.
- Light/dark switch: `site/src/components/ThemeToggle.tsx`, part of the header (`site/src/components/Header.tsx`) on every page.
- `figma_assets/layers.json` lists each layer's position, size, font and colour as read from Figma.

## Hosting

The repository is `gadineeraj/ras_ruchi`; this folder is its working copy. Every push to `main` builds `site/` and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). Earlier sites are kept on the branches `v1` and `archive/shade-card-site-v2-with-studio-editor`.

`site/public/figma/` and `site/src/data/assets.json` are not committed: they are rebuilt from `figma_assets/export/` before every `npm run dev` and `npm run build`.
