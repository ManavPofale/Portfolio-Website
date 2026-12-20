# Manav Pofale — Portfolio

A responsive portfolio built with React, TypeScript, Vite, GSAP, and Lucide. The visual theme pairs graphite surfaces with copper accents, with scroll-triggered motion and reduced-motion support.

## Run locally

Install Node.js, then open Command Prompt in the project folder and run:

```cmd
npm.cmd install
npm.cmd run dev
```

Vite prints the local address in the terminal, usually `http://localhost:5173/`.

Create and preview a production build with:

```cmd
npm.cmd run build
npm.cmd run preview
```

The production files are generated in `dist/`.

## Portfolio sections

- **Home:** introduction, résumé download, social links, and a technology constellation.
- **Projects:** ModelVault and Reconciliation Engine, with architecture summaries, technologies, reported project figures, and source links.
- **Experience:** Mercor and CodeAlpha experience, including the supplied CodeAlpha documents.
- **Skills and education:** categorized technologies, education details, and coding profile statistics.
- **Achievements and credentials:** coding results, hackathon participation, certificates, and the McKinsey.org Forward badge link.
- **Contact:** email and profile links.

## Project structure

```text
src/
  components/       Page sections and scroll-motion setup
  data/profile.ts   Portfolio content, project details, and links
  styles.css        Layout, responsive styles, theme, and motion details
public/assets/
  credentials/      Supplied certificates and experience documents
  Manav-Pofale-Resume.pdf
  manav-profile-photo.jpg
  continuum.webp
```

Update profile text, project details, links, skills, achievements, and credentials in `src/data/profile.ts`. Place downloadable public documents under `public/assets/` and reference them with paths relative to that directory, such as `assets/credentials/example.pdf`.

Project metrics are presented as reported in the supplied résumé or project documentation. The project cards show architecture summaries because product screenshots were not available in the linked ModelVault documentation.

## Deployment

Build the site with `npm.cmd run build`, then deploy the generated `dist/` directory with a static hosting provider. For Git-connected deployments, set the build command to `npm run build` and the output directory to `dist`.
