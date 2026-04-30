# Back Office

## Overview

A login UI for a Back Office application, built with React, TypeScript, Vite, and Tailwind CSS. The interface features a clean light theme with a subtle grid background, a purple brand accent, and a card-based login form with email and password fields.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Build tool**: Vite 5
- **Styling**: Tailwind CSS 3 (PostCSS-based, properly installed — not via CDN)
- **Fonts**: Inter (loaded via Google Fonts)

### Component Structure
- `src/main.tsx` — React entry point that mounts the App into `#root`
- `src/App.tsx` — Top-level App component
- `src/pages/LoginPage.tsx` — The Back Office login page; manages form state and submit handler
- `src/components/LogoIcon.tsx` — The three-bar brand mark (SVG)
- `src/components/EmailInput.tsx` — Controlled email input with user icon
- `src/components/PasswordInput.tsx` — Controlled password input with eye-toggle visibility and "Reset here" link
- `src/index.css` — Tailwind directives and global styles (grid background, purple glow effect)

### Build & Dev
- `npm run dev` — Starts the Vite dev server on port 5000, host `0.0.0.0`, with all hosts allowed (required for Replit's iframe proxy)
- `npm run build` — Type-checks via `tsc` then builds the production bundle
- `npm run preview` — Previews the production build

### Configuration Files
| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite config: React plugin, port 5000, allowed hosts |
| `tsconfig.json` / `tsconfig.node.json` | TypeScript compiler options |
| `tailwind.config.js` | Tailwind content paths and theme extensions |
| `postcss.config.js` | PostCSS plugins (tailwindcss, autoprefixer) |
| `index.html` | HTML entry point that loads `src/main.tsx` |

## External Dependencies

- **React** & **React DOM** (v18.3.1)
- **Vite** (v5) & **@vitejs/plugin-react**
- **TypeScript** (v5.7)
- **Tailwind CSS** (v3.4) with **PostCSS** and **Autoprefixer**
- **Google Fonts** (Inter) via CSS `@import`
- No backend, database, or authentication system yet — the form currently logs credentials to the console on submit
