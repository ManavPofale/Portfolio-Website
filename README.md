# Manav Pofale — Portfolio

A responsive portfolio built with React, TypeScript, Vite, Lucide and GSAP. It uses an editorial black and silver layout, scroll-triggered reveals, and reduced-motion support.

## Run locally

Install Node.js 20.19+ or 22.12+, then run:

```sh
npm install
npm run dev
```

In PowerShell, use `npm.cmd` if the execution policy blocks the `npm` script shim:

```powershell
npm.cmd install
npm.cmd run dev
```

To create and preview a production build:

```sh
npm run build
npm run preview
```

## Content and assets

- `src/data/profile.ts` contains the supplied profile details, verified project notes, technology lists and existing profile links.
- `src/components/` contains the page sections, experience, resume link, achievements, certifications and GSAP/ScrollTrigger motion setup.
- `src/styles.css` contains the responsive visual system and reduced-motion CSS.
- `public/assets/continuum.webp` is the original hero artwork.
- `public/assets/manav-profile-photo.jpg` is the locally served color profile photo used in the hero.
- `public/assets/Manav-Pofale-Resume.pdf` is the resume supplied for this portfolio.
- `public/assets/credentials/` contains the supplied AWS Academy, HackerRank, NPTEL and CodeAlpha offer, internship and recommendation documents.
- ModelVault's README lists its screenshots as future additions, so project cards show architecture summaries instead of product screenshots.
- Experience, coding figures, hackathons and credential names are transcribed from the supplied resume and attached documents.
- Project details and metrics are drawn from the resume and linked repository READMEs. They describe reported run results, system configuration and test fixtures, not independent performance measurements.

## Content not added

No unlisted roles, credentials, or coding-profile URLs have been added. The supplied resume PDF is available from the hero download button.
