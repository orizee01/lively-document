# Lively

## Overview

Lively is a web application featuring a sign-in/login page with a modern, dark-themed UI. The project is currently in its early stages — it consists of a static HTML login page served by a minimal Node.js HTTP server. The frontend uses Tailwind CSS (via CDN) and Google Fonts for styling. There is also an `index.js` file with commented-out JavaScript exercises, suggesting this project may have evolved from a learning/practice environment into a web app.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Single HTML page** (`index.html`) serving as the login/sign-in screen
- **Tailwind CSS** loaded via CDN (`https://cdn.tailwindcss.com`) — no build step required
- **Google Fonts**: Uses "Playfair Display" (serif, for headings) and "Inter" (sans-serif, for body text)
- **Design**: Dark theme with a radial gradient background (`#1a0b0b` base), glassmorphism-style input fields with subtle borders and transparency
- **No frontend framework** (React, Vue, etc.) — just plain HTML/CSS with inline Tailwind classes

### Backend
- **Bare Node.js HTTP server** (`server.js`) — no Express or other framework
- Serves static files from the project root directory
- Handles basic MIME type mapping for HTML, CSS, JS, PNG, JPG, and SVG files
- Runs on port **5000**, bound to `0.0.0.0`
- No API routes, no authentication logic, no database — purely a static file server at this point

### Key Architectural Decisions
1. **No framework on the backend**: The server uses Node.js `http` and `fs` modules directly. This keeps things simple but means any future API routes, authentication, or database integration will need to be built from scratch or a framework (like Express) should be added.
2. **No build tools on the frontend**: Tailwind is loaded via CDN rather than installed as a dependency. This avoids needing a build pipeline but limits Tailwind customization (no `tailwind.config.js` purging, custom plugins, etc.).
3. **Flat file structure**: Everything lives in the project root. As the project grows, files should be organized into directories (e.g., `public/` for static assets, `src/` for server code).

### File Purposes
| File | Purpose |
|------|---------|
| `index.html` | Login/sign-in page UI (incomplete — HTML appears truncated) |
| `server.js` | Static file server using Node.js built-in `http` module |
| `index.js` | Commented-out JavaScript exercises (not currently used by the app) |

## External Dependencies

- **Tailwind CSS** (CDN): `https://cdn.tailwindcss.com` — utility-first CSS framework for styling
- **Google Fonts** (CDN): Playfair Display and Inter font families
- **Node.js built-in modules**: `http`, `fs`, `path` — no npm packages are currently used
- **No database** configured yet
- **No authentication** system implemented yet
- **No package.json** present — one should be created if npm dependencies are added