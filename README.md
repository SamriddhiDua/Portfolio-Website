# Developer Portfolio

A phased React, Vite and TypeScript portfolio with responsive navigation, an interactive particle hero and an engineering identity section.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite.

```sh
npm run typecheck
npm run build
npm run preview
```

## Structure

- `src/App.tsx` composes the navigation, hero, atmosphere and About section.
- `src/components/navigation/Navigation.tsx` contains desktop navigation and the mobile disclosure.
- `src/components/hero/` contains the hero and portrait.
- `src/components/about/` contains the About section and engineering pillars.
- `src/components/atmosphere/` contains the shared particle background.
- `docs/verification/` contains browser captures.
- `src/components/layout/Container.tsx` provides shared layout widths.
- `src/styles/globals.css` contains design tokens, typography, responsive styles and reduced-motion defaults.
- `public/images/portrait.webp` is the optimized portrait crop. Replacing the photograph may require updating the crop and silhouette mask in `portraitParticles.ts`.
- `vite.config.ts` configures React and Tailwind.

The font stacks use modern sans-serif and monospace fonts, with occasional italic serif emphasis.

About is available at `#about`. Work, Journey and Contact use stable IDs for future phases.
