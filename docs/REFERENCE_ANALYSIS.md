# Portfolio redesign — Phase 0 design and implementation blueprint

## Scope and evidence

Phase 0 is analysis and planning only. No application code, assets, dependencies or existing styles were changed. The next implementation phase requires approval.

The primary reference is the supplied *WhatsApp Video 2026-12-31 at 21.24.11.mp4*. It runs approximately 84.4 seconds at 854 × 480 and 30 fps. All 2,533 frames were decoded and timestamped samples at half-second intervals were visually reviewed. The recording shows a desktop browser filmed from a screen, so exact color and pixel measurements cannot be taken from it.

The live [Bhishm reference](https://www.bhishm.site/) was also inspected in a desktop browser at 1440 × 900 and a touch-emulated mobile viewport at 390 × 844. Desktop scrolling was captured from top to bottom. Navigation to Skills and Projects was checked, and mobile hero, skills and projects were viewed. Live content can differ from the recording. The website’s underlying implementation and exact shader parameters were not established by visual inspection.

The live website was inaccessible through the web-reading tool but loaded in the local browser. The reference observations below combine the recording and browser views. All numerical design tokens and engineering budgets in the proposal are starting values, not extracted source code.

## Reference sequence

| Scene | Recording evidence | Observed composition |
| --- | --- | --- |
| Intro | 0–5 s, return at 79–84 s | Near-black hero, oversized sans-serif headline with one italic serif accent, small uppercase metadata, short introduction, technical labels and two actions. A large fine-particle portrait sits on the right and visually overlaps the text area. Hover creates a localized bright patch. |
| Identity | 5–11 s | Large multiline heading and biography on the left, compact bordered identity panel on the right. The portrait remains in the atmosphere behind the panel and dissolves toward the next scene. |
| Expertise | 11–26 s | Section number and uppercase label above a large heading. Three pillar panels lead into categorized stack controls and a denser grid. A particle network forms behind the introduction. Category and presentation controls are visible. |
| Selected projects | 26–52 s | A large section heading and short supporting copy precede broad case studies. Featured projects alternate text and a structured interactive diagram. Smaller project cards and expandable private concepts follow. |
| Milestones | 52–56 s | Numbered timeline with a vertical rail, compact metadata, bordered rows and occasional large figures. The background becomes sparse radial particles. |
| Services | 56–62 s | Large heading followed by a selected capability panel beside a list of options. Selection updates the detail panel. |
| Workflow | 62–68 s | Sequential cards connected by a fine progress line. Desktop presents the steps horizontally. |
| Connect | 68–77 s | Closing statement and links on the left, a structured inquiry form on the right, social links and compact footer below. The portrait reappears behind the contact content. |
| Return | 77–84 s | Rapid scrolling returns to the hero. The portrait and headline remain the dominant first impression. |

The live DOM exposes eight sections in this order. The desktop navigation links directly to Identity, Skills, Projects, Milestones, Services and Connect. Workflow is reachable through the scene sequence and progress controls. A fixed scene indicator shows the current scene and progress. These observations establish the information architecture, not a requirement to copy the reference’s content or metrics.

## Visual language

### Typography and composition

The live headline uses a Geist variable sans-serif stack. Computed desktop sizes at 1440 px were approximately 82 px for the hero, 60–64 px for section headings and 78 px for the contact heading. The hero’s italic accent uses a contrasting serif treatment. Technical labels appear monospaced, uppercase and widely tracked. Body text is smaller, muted and comfortably spaced.

The desktop composition uses a centered content area of roughly 1150–1200 px at 1440 px, with generous outer margins. Hero text occupies the left half and the portrait dominates the right half. Section introductions often use a large heading left and a short description right, separated from the following content by a thin rule. Panels are dark, subtly translucent or tinted, with restrained borders and modest radii. The layout varies between full-width feature panels, grids, timelines and split views.

Navigation is visually quiet and floating. A compact brand chip sits at the upper left, with a thin outlined link group on the upper right. The active link receives a subdued highlight. A small scene-progress control sits near the lower right on desktop. At 390 px, the reference shows a brand chip and menu button, a portrait above the hero copy, stacked cards and a single-column project layout. The mobile layout is a live-browser observation, not evidence from the supplied desktop video.

### Proposed tokens

These values are proposed starting tokens for the new portfolio. Validate contrast on rendered surfaces before finalizing them.

| Token | Value | Intended use |
| --- | --- | --- |
| Canvas | `#0B0E10` | Main midnight background |
| Canvas deep | `#080A0C` | Outer atmosphere and footer |
| Surface | `#12191F` | Panels and controls |
| Surface raised | `#18232C` | Selected or hovered panel |
| Border | `#29333B` | Thin separators |
| Ink | `#F1F1EB` | Headlines and primary text |
| Muted | `#A3AFBA` | Body copy |
| Subtle | `#788693` | Secondary metadata, subject to contrast checks |
| Accent | `#91B9B2` | Desaturated teal labels and active state |
| Accent bright | `#B1D2CB` | Focus and restrained highlights |
| Network | `#9AAFAE` | Low-opacity points and links |

Use a modern sans stack led by Geist when a properly licensed local font is added, with system sans fallback. Use a monospace stack for scene numbers, tags and technical labels. Reserve a serif italic stack for a small optional accent phrase. The reference uses the italic contrast sparingly, so the proposed hero should not revert to an all-serif headline.

| Type role | Proposed desktop | Proposed mobile |
| --- | --- | --- |
| Hero | clamp(3rem, 5.7vw, 6rem), line-height 1.0–1.08 | clamp(2.1rem, 8.5vw, 3.5rem) |
| Section heading | clamp(2.4rem, 4.2vw, 4.25rem), line-height 1.08 | 2–2.8rem |
| Panel heading | 1.25–1.5rem, weight 550–650 | 1.2–1.4rem |
| Body | 1–1.125rem, line-height 1.6–1.75 | 1–1.0625rem |
| Metadata | 0.68–0.78rem, mono, tracking 0.12–0.2em | 0.68–0.75rem, allow wrapping |

Use a maximum content width around 72rem, fluid gutters from 1.25rem to 5rem, section spacing around 5–8rem desktop and 3–4.5rem mobile, and 1.25–2rem panel padding. Start with 1 px borders, 0.5rem control radii and 1–1.5rem panel radii. Avoid decorative gradients. A low-opacity atmospheric layer can add depth without reducing text contrast.

## Proposed page composition

### Hero

Use the existing identity and copy from the current hero. Preserve the two actions, with Work and Contact targeting real sections when those phases land. Desktop places the portrait behind the right side of the composition, with a subtle transition at its left edge and lower shoulders. Keep text readable over the canvas. Mobile places the portrait above the text, with a controlled crop and no horizontal overflow. The portrait must be recognizable at rest.

### About and engineering pillars

Introduce the student’s CSE background, class of 2028 and backend focus. Pair concise paragraphs with a factual identity panel containing the available location, interests and internship availability. Follow with three compact pillars for Backend Engineering, Applied AI and Systems Engineering. Describe interests without asserting production experience.

### Technical skills

Group the supplied technologies into meaningful categories, such as Backend and Data for Java, Spring Boot and PostgreSQL, Web for React and JavaScript, and Systems and Tools for C and Docker. Offer an accessible category filter with an All view. Include context from confirmed projects. Avoid percentage ratings and unverified tool expertise. A 3D map is optional and should only be added if it improves navigation over the readable grid.

### Projects and case studies

Present SAMAARO and MessMate as the featured case studies, with ProxyGuard identified as an initial implementation. The user supplied React, Spring Boot, PostgreSQL and Docker for SAMAARO, and Java, Spring Boot, PostgreSQL and Gemini API for MessMate. ProxyGuard’s supplied stack is C, POSIX threads and networking.

Use alternating text and interactive diagrams for the two application case studies. A diagram selection reveals an explanation of a confirmed component or data flow. Mark any proposed flow as conceptual until the owner confirms implementation details. Do not invent endpoints, database schemas, metrics, deployment status or business outcomes. Present ProxyGuard’s supplied summary without implying completion. Keep additional project cards optional.

### Milestones

Use a vertical timeline for Google Gemini Student Ambassador and GirlScript Summer of Code. Include community and leadership activity only when details are supplied. Dates, responsibilities and outcomes remain unspecified until confirmed. Do not copy the reference’s achievements or counts.

### Services and engineering workflow

Use a selected detail panel and list to describe the owner’s engineering interests and collaboration areas. Avoid claims of paid services or production delivery. The workflow can propose five steps around understanding, architecture, implementation, testing and iteration. Confirm the wording with the owner before presenting it as personal practice.

### Contact and footer

Use a closing statement, verified social links and a labeled inquiry form. The form needs a chosen delivery mechanism, real contact details, validation and success/error states before it can be called functional. Until those details are supplied, do not fabricate addresses or ship a form that silently discards messages. Include a compact footer with genuine navigation and attribution.

## Particle rendering specification

### Portrait

Reuse `public/images/portrait.webp`. The current implementation already uses native WebGL points and custom GLSL, not Three.js. Retain that renderer unless Three.js would materially simplify scene management. A library migration is optional and needs a clear benefit.

- Sample the photograph’s luminance and alpha with an explicit silhouette mask for this crop. Use signed local contrast and edge strength to prioritize facial features and hair. Keep a fixed particle budget initially near 55,000 and validate the result at rest.
- Use irregular positions, varied subpixel point sizes and restrained brightness. Preserve natural proportions. Fade shoulders and outer edges smoothly, without a rectangular boundary.
- Model shallow depth from the supplied portrait and constrain parallax. A single photograph cannot provide true 3D geometry.
- Calculate pointer distance in aspect-corrected screen space. Smoothly interpolate light position and intensity. The shader should brighten and slightly enlarge nearby points, with a small per-point halo. Fade the light after pointer exit.
- Keep the Canvas fallback, touch-safe static presentation, reduced-motion support, resize handling and GPU resource disposal. No continuous loop is needed when the scene is idle.

### Atmospheric background

Propose one reusable, non-interactive background layer behind content. Use a bounded set of points and short links between nearby nodes, with a spatial grid for neighbor lookup. Start with 80–160 nodes and a small maximum link count per node. Use slow drift and low opacity. The visual states can transition from portrait to network to sparse radial points, informed by the observed scroll scenes.

Keep a single renderer per active viewport where practical. Pause when hidden or offscreen, cap pixel ratio at 2, reduce density on small screens and offer a static CSS background when WebGL is unavailable. Do not run independent loops for every card. Ensure pointer events reach the content and that text stays legible over the effect.

## Motion and interaction inventory

| Pattern | Observation | Proposed behavior |
| --- | --- | --- |
| Entry | Reference shows a loading sequence before the hero in live inspection | Avoid a mandatory delay. Render readable content immediately and reveal the portrait when ready. |
| Scroll | Sections enter with short fades and upward movement; the video shows transitional overlap | Use one-time reveals around 400–650 ms and 12–20 px translation. Keep native scrolling and disable movement for reduced motion. |
| Scene progress | Fixed scene indicator updates with position | Use an IntersectionObserver or scroll progress calculation with a keyboard-accessible jump list. Avoid covering content. |
| Navigation | Active section is highlighted in the floating link group | Use real anchor targets, scroll offsets and `aria-current`. Mobile disclosure supports Escape and focus return. |
| Panels | Borders and selected controls brighten subtly | Use 160–240 ms color/border transitions. Preserve visible focus. |
| Skills | Category tabs and Stack Grid / 3D Map controls are visible | Start with semantic tabs or buttons and a readable grid. Add an alternate view only if useful. |
| Projects | Featured case studies have selectable layers | Selecting a layer updates the explanation and active state. Provide buttons with clear labels and keyboard support. |
| Services | Selection list changes the detail panel | Use a controlled selection with an accessible description and stable layout. |
| Workflow | Connected cards and an active step line | Provide a readable ordered list; optional selection updates the detail and line. |
| Contact | Form fields and send action appear alongside social links | Validate locally, submit only to a configured endpoint, report success or failure and preserve entered content on error. |

These are observations and proposed equivalents. The reference’s exact animation timings, underlying library choices and backend behavior were not verified.

## Responsive and accessibility plan

Use a wide layout above roughly 1024 px, a compact two-column layout where content fits, and a single-column layout below roughly 700 px. Verify 320, 390, 768, 1024 and 1440 px. Use a mobile menu button with an accessible name and expanded state. Close it after navigation and on Escape.

At mobile widths, place the portrait above the hero text, keep the face visible and prevent the decorative layer from obscuring copy. Stack panels and case-study diagrams. Replace horizontal timelines or workflow cards with vertical sequences. Hide or relocate the floating progress control when it would cover content. Do not require hover for information.

Use semantic landmarks and ordered heading levels. Provide focus indicators, sufficient text contrast, touch targets around 44 px and reduced-motion handling. Decorative canvases must not intercept input or duplicate accessible portrait descriptions. Test keyboard navigation, zoom, screen-reader labels, form errors and no-WebGL fallback.

## Existing codebase audit

| Existing area | Current state | Planned treatment |
| --- | --- | --- |
| `src/App.tsx` | Navigation and hero only | Compose the scene sequence incrementally. Do not add future placeholders. |
| `src/components/navigation/Navigation.tsx` | Static desktop links and mobile disclosure; future anchors have no targets | Retain disclosure mechanics, redesign the visual treatment in Phase 1 and connect links as sections land. |
| `src/components/hero/Hero.tsx` | Serif-led heading, olive accent, two-column layout | Rework the composition and typography in Phase 2. Keep the supplied identity and copy. |
| `src/components/hero/Portrait.tsx` | Motion entrance, pointer interpolation, resize and fallback lifecycle | Retain lifecycle concepts; refine integration with the hero and shared scene state. |
| `src/components/hero/portraitParticles.ts` | Native WebGL and GLSL, fixed 55,000-point sampling, silhouette mask, hover light, Canvas fallback | Reuse the renderer and photograph. Evaluate against reference at rest and on hover. Keep depth approximate and restrained. |
| `src/styles/globals.css` | Olive/cream tokens, Georgia heading stack, combined global and component styles | Replace tokens and establish new typography in Phase 1. Split component styles as sections grow. Preserve working accessibility rules. |
| `src/components/layout/Container.tsx` | Shared wide and reading widths | Keep the API and adjust token-driven widths and gutters. |
| `package.json` and `vite.config.ts` | React, Vite, TypeScript, Tailwind, Motion and Lucide | Keep the stack. No Three.js dependency currently exists; add one only if the implementation warrants it. |
| `public/images/portrait.webp` | User-supplied optimized image | Retain the asset and avoid substituting another face. |
| `README.md` | Describes the previous visual direction | Update documentation when implementation changes are approved. |

The current application has no actual About, Skills, Projects, Milestones, Workflow or Contact sections. The old navigation points to future anchors. It has no global particle-network system. The current hero already uses a point cloud, so the brief’s description of a grayscale portrait is not the current code state. The visual redesign remains justified by the requested new direction.

## Implementation sequence and acceptance gates

| Phase | Work | Acceptance gate |
| --- | --- | --- |
| 0 | This audit and blueprint | Owner approves the direction and scope. |
| 1 | Global tokens, typography, atmosphere infrastructure and floating navigation | Verify readable contrast, responsive navigation, fallback and reduced motion. Keep existing hero behavior until Phase 2. |
| 2 | Hero composition and portrait integration | Compare default and hover captures with the recording, check mobile crop and both CTA destinations as available. |
| 3 | About and engineering pillars | Verify factual copy and responsive identity panel. |
| 4 | Skills | Verify filters, keyboard interaction and accurate categories. |
| 5 | Projects and case studies | Verify layer selection, confirmed technical descriptions and real links. |
| 6 | Milestones and experience | Use only confirmed dates, roles and outcomes. |
| 7 | Workflow and collaboration areas | Verify ordered steps and selected detail state. |
| 8 | Contact and footer | Verify configured delivery, validation, errors and real social links. |
| 9 | Motion, responsive and performance QA | Test keyboard, touch, reduced motion, fallback, browser console and performance on representative devices. |

Each phase should be requested and approved separately. New work should explain any necessary changes to previously approved sections. No future section should be built as a placeholder.

## Verification and open decisions

For each implementation phase, run TypeScript and the production build, inspect desktop and mobile screenshots, and exercise the changed controls. Test the portrait at rest, on hover, during movement and after exit. Compare screenshot crops with the recording’s intended density and scale. Measure frame time and memory on representative hardware before setting a final particle budget.

Before later content phases, confirm the owner’s name or monogram, milestone dates and roles, project links and actual architecture details, preferred contact address, social URLs and inquiry delivery method. Do not infer these from the reference. The optional terminal and 3D skills map need separate justification and can be omitted if they add complexity without helping visitors.

The desktop video and live mobile inspection establish the visual direction. Exact shader construction, animation timing, reference font files and backend behavior remain unverified. The blueprint intentionally uses original content and implementation decisions.
