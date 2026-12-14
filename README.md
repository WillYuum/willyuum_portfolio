# William AB Game Developer Portfolio

A lightweight, responsive portfolio website built with SolidJS, TypeScript, and Vite.

## Tech stack

- SolidJS
- TypeScript
- Vite
- Plain CSS

## Features

- Home page with a hero introduction and links to Development and Games
- Original portfolio at `#/development` and an empty Games page at `#/games` (hash routing supports GitHub Pages)
- Skill explorer with clickable skill cards
- Skill-driven game filtering flow
- Reusable game cards and detailed game view
- About and contact sections
- Mobile-first responsive layout

## Project structure

```text
src/
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── GameCard.tsx
│   ├── GameDetails.tsx
│   ├── GamesGrid.tsx
│   ├── Hero.tsx
│   ├── SkillCard.tsx
│   └── SkillExplorer.tsx
├── data/
│   └── portfolioData.ts
├── styles/
│   └── global.css
├── types/
│   └── portfolio.ts
├── App.tsx
└── main.tsx
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview production build:

```bash
npm run preview
```

## Deployment (GitHub Pages)

This repo is configured to deploy automatically to GitHub Pages via GitHub Actions.

- Workflow file: `.github/workflows/deploy-pages.yml`
- Trigger: every push to `main` (and manual runs via Actions tab)
- Build output: `dist/`
- Base path: auto-detected from `GITHUB_REPOSITORY` in CI

If this is your first deploy, set Pages source to **GitHub Actions**:

1. Open your repository on GitHub.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Source: GitHub Actions**.
