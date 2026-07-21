# LifeFlow 2050 — Blood Bank Network

A fully modularized React + Vite application, refactored from a single-file JSX prototype into a proper multi-file project structure.

## Structure

```
src/
  main.jsx                 # App entry point
  App.jsx                  # Root component: wires providers + shell
  context/                 # React Context providers (Theme, Toast, Auth, Data, Route)
  hooks/                    # Reusable hooks (useCountUp, useCountdown)
  components/               # Shared/reusable UI components
  pages/                     # One file per route/page
  data/seedData.js          # Seed/mock data
  utils/storage.js          # localStorage helpers
```

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build
npm run preview   # preview the production build
```

This app uses hash-based routing (no react-router dependency), Context API for state,
and localStorage for persistence — all preserved from the original prototype, just
split into standalone, reusable modules.
