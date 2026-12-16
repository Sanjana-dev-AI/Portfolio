# Sanjana Chauhan — Developer Portfolio

A personal portfolio for **Sanjana Chauhan**, built to introduce her work and background as a software developer. The site brings projects, technical skills, experience, education, and contact details together in a responsive, animated interface.

## Highlights

- Responsive layout for desktop, tablet, and mobile
- Dark and light themes
- Animated introduction and scroll-reveal effects
- Project gallery with technology filters and project detail dialogs
- Skills, experience, education, and achievement highlights
- Contact form that opens a pre-filled Gmail compose window
- Reduced-motion preference support
- SEO title and description metadata

## Tech stack

- React 19 and TypeScript
- Vite
- Framer Motion
- Lucide React
- CSS with responsive layouts and theme variables

## Getting started

### Requirements

- Node.js compatible with Vite 8
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Project structure

```text
.
├── index.html           # Page title and SEO metadata
├── public/              # Static files served as-is
└── src/
    ├── App.tsx          # Portfolio sections and interactive behavior
    ├── App.css          # Components, responsive layout, and themes
    ├── index.css         # Global styles and reset
    ├── main.tsx          # React entry point
    └── assets/           # Source assets
```

## Updating portfolio content

Most portfolio content is maintained in [`src/App.tsx`](./src/App.tsx):

- Edit the `projects` list to update project titles, descriptions, categories, and technology tags.
- Edit the `skills` object to update the skill groups.
- Update the statistics, experience, education, and contact details in their corresponding sections.
- Add verified repository and demo links to a project before presenting those links in its detail dialog.

The contact form uses the recipient address configured in `submitContact`. It opens Gmail with the visitor's name, email, and message pre-filled; it does not send or store messages on a server.

To offer a downloadable resume, add the approved PDF to `public/` and point the Resume link in `src/App.tsx` to that file.

## Production build

```bash
npm run build
npm run preview
```

The generated site is written to `dist/`.
