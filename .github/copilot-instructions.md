<!-- .github/copilot-instructions.md - guidance for AI coding agents working on this repo -->

# Repo Overview

- Framework: Vite + React (React 18). Entry is `index.html` -> `src/main.jsx`.
- Routing: `createBrowserRouter` + `RouterProvider` defined in `src/main.jsx` (currently a single `/` route that renders `Home`).
- Component layout: global `Navbar` and `Footer` are mounted in `src/main.jsx` outside the router; primary UI lives under `src/Components/*`.
- Styling: Tailwind CSS (configured in `tailwind.config.js`) with `darkMode: "class"`. Global styles in `src/index.css`.

# Quick Commands

- Install: `npm install`
- Dev server: `npm run dev` (Vite dev server; default port 5173)
- Build: `npm run build` (produces production build)
- Preview build locally: `npm run preview`
- Lint: `npm run lint` (ESLint, configured to fail on warnings)

# Key Integration Points (edit with care)

- EmailJS: `src/Components/Contact/Contact.jsx` — service/template/user IDs are hard-coded; update here when changing credentials.
- Tailwind plugins: `tailwind.config.js` includes `flowbite` and `daisyui`. Content paths include `./src/**/*.{js,ts,jsx,tsx}` and `node_modules/flowbite/**/*.js`.
- Assets: images referenced under `/src/assets/*`. `tailwind.config.js` references `"/src/assets/background.jpg"` for a background image — prefer importing assets or using the `/src/...` absolute path consistent with Vite.

# Architecture / Patterns to follow

- Single-page layout: `Navbar` and `Footer` are global and always rendered from `src/main.jsx`. Routes are mounted inside the container `div.roboto max-w-7xl mx-auto`.
- Components use default exports and PascalCase filenames (e.g. `src/Components/Navbar/Navbar.jsx`). Keep this convention when adding files.
- Styling uses Tailwind utility classes in JSX; global tokens (fonts, animations) are in `src/index.css`.
- Dark mode: toggle by adding/removing the `class` (e.g. `dark`) on the root `<html>` element — `index.html` uses `data-theme="light"` by default.

# How to Add a New Page / Route (example)

- Add new component `src/Components/YourPage/YourPage.jsx` exporting default component.
- Register route in `src/main.jsx` router array, e.g. `{ path: '/contact', element: <Contact /> }`.
- If the page needs global layout, keep `Navbar`/`Footer` in `src/main.jsx` (they are intentionally outside the router).

# Linting & PR Guidance

- Run `npm run lint` before opening a PR; lint errors/warnings are treated strictly.
- Keep changes scoped to `src/` unless you need to update build configs; document any config changes in the PR description.

# Tests and CI

- There are no tests or CI workflows in the repo. If adding CI, ensure it runs `npm ci`, `npm run lint`, and `npm run build` as core checks.

# Things I (AI agent) should not change without approval

- `package.json` dependency versions or `type: "module"` unless asked.
- Hard-coded EmailJS credentials in `Contact.jsx` — these are environment-specific; prefer using environment variables if requested.
- `index.html` root `data-theme` or favicon unless explicitly updating branding.

# Useful file references

- App entry: `index.html`, `src/main.jsx`
- Routes: `src/main.jsx`
- Contact/email example: `src/Components/Contact/Contact.jsx`
- Global styles: `src/index.css`, `tailwind.config.js`
- Components: `src/Components/*` (follow PascalCase + default export)

# If something is unclear

- Ask the repository owner which port/preview target they expect (README mentions `localhost:3000` but Vite defaults to 5173).
- Ask whether EmailJS credentials should be moved to environment variables and where secrets should be stored.

---

Please review and tell me if you want the instructions expanded (examples for editing `tailwind.config.js`, an automated lint+build CI workflow, or environment variable support for EmailJS).
