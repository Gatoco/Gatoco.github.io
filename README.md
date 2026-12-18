# Gatoco.github.io

Personal portfolio of Gatoco, published at https://gatoco.github.io.

Built with [Astro](https://astro.build) and Tailwind CSS v4. Dark theme only.
All content lives in `src/config.ts`.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

## Deploy

GitHub Pages serves the **`gh-pages`** branch, not `main`. `main` holds the
sources; `gh-pages` holds the built output plus a `.nojekyll` file (shipped from
`public/` so Jekyll keeps Astro's `_astro/` directory).

Actions-based deploy is not wired up: the `gh` token used to publish lacks the
`workflow` scope, so `.github/workflows/deploy.yml` cannot be pushed. Until that
is fixed, publishing is manual:

```bash
npm run build
# copy dist/ over a gh-pages checkout, commit, push
bash scripts/deploy-smoke.sh          # verify production after publishing
```

`scripts/deploy-smoke.sh` checks the live site (status codes, metadata,
headings, sitemap and stylesheet). A push to `main` alone publishes nothing.

## Design notes

The layout and code are original. The visual direction follows Nothing OS:
monochrome black, one red signal, dot-matrix display type (Doto), hairline
structure and zero corner radius.
