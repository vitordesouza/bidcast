# Bidcast - **Make it happen.**

*Back the videos, podcasts and streams you wish existed.*

A coming-soon landing page for **Bidcast**, a platform where audiences fund the videos, podcasts and streams they want to see made.

The centrepiece is an interactive sample cover. You drag a divider across the artwork and it develops from a black-and-white print into full colour, the way a project "comes to life" as its funding grows. At 100% it gets greenlit.

## Highlights

- **No framework.** Semantic HTML, modern CSS and about 50 lines of vanilla JavaScript. The production bundle is under 10 kB of CSS and JS before compression.
- **Progressive enhancement.** Without JavaScript the cover still renders at a fixed split. The slider and button only appear once the script has wired them up.
- **Accessible by default.** The reveal is a native `<input type="range">` stretched over the image, so keyboard, touch and screen readers work without a custom widget. State changes are announced through a live region, focus styles are visible, and animations respect `prefers-reduced-motion`.
- **Design tokens.** Colour, type, spacing and layout values live in one place, [`src/styles/tokens.css`](src/styles/tokens.css).
- **Fast.** Fonts are self-hosted and subset to Latin, the display face is preloaded, images are WebP with explicit dimensions (no layout shift), and type and spacing scale fluidly with `clamp()`, so only a few breakpoints are needed.

## Tech stack

- [Vite](https://vite.dev) for the dev server and production build
- [pnpm](https://pnpm.io) for package management
- [Vercel](https://vercel.com) for hosting

## Getting started

You need Node.js 22 or later. pnpm downloads the pinned version automatically. Run these from `coming-soon/`.

```sh
pnpm install
pnpm dev        # start the dev server
pnpm build      # build to dist/
pnpm preview    # serve the production build locally
```

## Project structure

```
coming-soon/
├── index.html              # page markup (Vite entry point)
├── src/
│   ├── cover-reveal.js     # interactive cover behaviour
│   ├── steps-track.js      # plays the "How it works" funding track
│   └── styles/
│       ├── tokens.css      # design tokens (CSS custom properties)
│       └── site.css        # layout and components
├── public/                 # copied as-is to the build output
│   ├── assets/             # logo, cover artwork, illustrations
│   └── fonts/              # self-hosted WOFF2 fonts
└── vercel.json             # Vercel build settings
```

## Deployment

This page is what production serves until Bidcast launches. It deploys to Vercel from this folder: the Vercel project's Root Directory is `coming-soon`. [`vercel.json`](vercel.json) selects the Vite preset, runs `pnpm build` and publishes `dist/`. Its `ignoreCommand` skips the deploy when a commit doesn't touch this folder, so work on the app doesn't redeploy production.

## Credits

- Typefaces: [Archivo](https://github.com/Omnibus-Type/Archivo) and [Geist / Geist Mono](https://github.com/vercel/geist-font), licensed under the [SIL Open Font License](public/fonts/OFL.txt)
- Icons: [Lucide](https://lucide.dev), licensed under [ISC](public/assets/LUCIDE-LICENSE.txt)
