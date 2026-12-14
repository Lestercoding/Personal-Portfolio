# JL.dev: Lester Jimeno's Developer Portfolio

A single-page portfolio built with React, Vite, and Tailwind CSS v4 for the WEBPROG midterm. The site uses one smooth-scrolling layout with anchor navigation to About, Projects, and Contact. Live site: https://lestercoding.github.io/Personal-Portfolio/

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run lint      # oxlint checks
npm run build     # production build in dist/
npm run preview   # serve the production build locally
npm run deploy    # build and publish dist/ to the gh-pages branch
```

## Features

The navigation bar toggles between light and dark mode. The choice is saved in localStorage and synced across open tabs. An inline script in `index.html` applies the saved theme before React loads, so the page does not flash the wrong colors.

The skills and projects sections each have category filters that use `useMemo` and `useTransition`. Project highlights open in a React Portal modal that closes on Escape, on a backdrop click, or with the Close button, and returns focus to the button that opened it.

The contact form validates the name, email, and message fields on submit and shows an inline confirmation when all of them pass.

## Project structure

`src/components/` holds one file per section (Navbar, Hero, About, Projects, Contact, Footer) plus shared pieces (FilterPills, ProjectCard, Modal). `src/context/ThemeContext.jsx` manages the theme. `src/data/portfolioData.js` holds all profile, skill, contact, and project content, so most copy changes happen in one file.

Images live in `public/images/` and are referenced through `import.meta.env.BASE_URL`. That keeps them working under the `/Personal-Portfolio/` base path used by GitHub Pages.
