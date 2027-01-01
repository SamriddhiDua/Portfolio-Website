# Samriddhi Dua — Developer Portfolio

A responsive, static React and TypeScript portfolio built with Vite, Tailwind CSS, Motion and Lucide React. It includes an interactive particle portrait, shared atmosphere, About, Skills, Projects, Experience and Contact sections.

## Local development

Use Node.js 22.12 or newer (Node 22 is specified in `.nvmrc`).

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To check and preview the production output:

```sh
npm run typecheck
npm run build
npm run preview
```

The production files are generated in `dist/`. The site uses in-page hash links and does not require server-side routing.

## Configuration

- Update verified contact details in `src/components/contact/contactDetails.ts`. The resume is unavailable until a real file is supplied. Put it in `public/resume.pdf` and set the resume URL to the deployed asset path.
- `public/images/portrait.webp` is the portrait source. Replacing it may require adjusting the crop and silhouette in `src/components/hero/portraitParticles.ts`.
- Copy `.env.example` to `.env.local` only if configuring direct inquiry delivery. Without `VITE_CONTACT_ENDPOINT`, the form opens a prefilled email draft for the visitor to send. See [contact delivery](docs/CONTACT_DELIVERY.md).
- Vite exposes `VITE_` variables to the browser at build time. Never put credentials in them. Local environment files are ignored by Git.

## Deployment

Cloudflare Pages is a suitable static host. Connect the existing repository privately, select the intended branch, and configure:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 22 |
| Root directory | Repository root |

The same `dist/` output can be served by another static host. No backend is required for the default email-draft flow. An optional delivery endpoint must be configured separately and accept the JSON described in the contact documentation. Rebuild after changing environment variables.

Cloudflare Pages can host a static site on its free plan within its limits. A custom domain may have separate registration costs. Check current [build settings](https://developers.cloudflare.com/pages/configuration/build-configuration/) and [limits](https://developers.cloudflare.com/pages/platform/limits/) before deploying. No deployment is performed by this repository.

After choosing a real public domain, add its absolute canonical and social image URLs to `index.html` if desired. No domain or social image URL is assumed here.

## Structure

- `src/App.tsx` composes the page.
- `src/components/` contains the sections, navigation, layout and shared atmosphere.
- `src/styles/globals.css` contains design tokens and shared styles.
- `src/motion/` contains progressive scroll reveals and visibility helpers.
- `docs/REFERENCE_ANALYSIS.md` records reference observations.
- `docs/verification/` contains visual QA screenshots.
