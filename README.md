# William AB Game Developer Portfolio

A lightweight, responsive portfolio website built with SolidJS, TypeScript, and Vite.

## Tech stack

- SolidJS
- TypeScript
- Vite
- Plain CSS

## Features

- Hero section with quick intro and section shortcuts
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
