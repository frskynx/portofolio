# Fariski — Portfolio

## Local development

```sh
npm install
npm run dev
```

Run the navigation checks with `npm test` (Node.js 22.6 or newer). Create and preview a production build with:

```sh
npm run build
npm run preview
```

## Deployment

For Vercel, set the project **Root Directory** to `portofolio`, use `npm run build`, and serve the generated `dist` directory. `vercel.json` provides the SPA rewrite required for direct project URLs and refreshes. Other static hosts need an equivalent fallback to `index.html`.

## Project screenshots

Each project has a folder in `public/assets/projects/<slug>/`. Add `cover.webp` and `gallery-01.webp` through `gallery-03.webp` there, then set the matching `cover` and gallery `src` values in `src/data/projects.ts`. The site currently renders neutral image-slot placeholders; no project screenshots are fabricated.
