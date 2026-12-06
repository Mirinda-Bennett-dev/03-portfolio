# Mirinda Bennett — Portfolio

> **🚀 [Live Demo](https://03-portfolio-three.vercel.app/)**

A single-page portfolio for my UI engineering work, built with React, TypeScript, Vite, and the
design tokens from my [design system](https://01-design-system.vercel.app).

## Page structure

The sticky header links to every section and highlights the one you're reading.

| Section | What a visitor finds |
| --- | --- |
| **Hero** | Name, role, availability, and one-click links to work and contact |
| **Work** (`#work`) | Three projects as numbered chapters: screenshot, short case study, tech stack, live demo, and code |
| **About** (`#about`) | Background, location, availability, toolkit, and résumé |
| **Contact** (`#contact`) | Email, LinkedIn, GitHub, and résumé (PDF) |

## Project structure

```
src/
  data/portfolio.ts     ← all content: profile, nav, projects, about (edit here)
  sections/             ← one component per page section (Hero, Work, About, Contact)
  assets/projects/      ← project screenshots
  components/           ← reusable UI: SiteHeader, SiteFooter, ProjectChapter, Badge, ThemeToggle…
  hooks/useActiveSection.ts  ← highlights the current section in the nav
  styles/tokens.css     ← design tokens: colors, font, borders, shadows (light + dark)
  index.css             ← layout and component styles (uses only tokens)
```

**Updating the résumé:** replace `public/Mirinda-Bennett-Resume.pdf` with a new file of the same name (keep phone numbers out of the public copy).
**Adding a project:** add an entry to `projects` in `src/data/portfolio.ts`.
**Adding a section:** create it in `src/sections/`, give it an `id`, render it in `App.tsx`, and
add `{ id, label }` to `navItems` so it shows up in the header and footer.

## Development

```bash
npm install
npm run dev      # start local dev server
npm run build    # type-check and build for production
npm run lint
```
