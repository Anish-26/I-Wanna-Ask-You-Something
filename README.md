# I Wanna Ask You Something

A single-page, animated proposal/tribute site with a playful medical theme. It is a static React app intended to be personalized with your own text and photos, then deployed as a shareable page.

## Features
- Animated hero section with EKG line and CTA scroll
- Timeline of relationship milestones
- “Diagnosis” cards with iconography and hover motion
- Masonry-style photo gallery
- Proposal section with confetti and a playful “No” button that dodges
- Responsive layout and rich motion throughout

## Tech Stack
- React (Vite)
- Tailwind CSS
- Framer Motion
- Canvas Confetti
- Lucide Icons
- clsx + tailwind-merge

## Installation Steps
1. Install dependencies.
```bash
npm install
```
2. Add missing Tailwind/PostCSS dev dependencies (required for this project to run).
```bash
npm install -D tailwindcss postcss autoprefixer
```
3. Start the dev server.
```bash
npm run dev
```

## Run Locally
1. Install dependencies and required Tailwind tooling.
```bash
npm install
npm install -D tailwindcss postcss autoprefixer
```
2. Start the local dev server.
```bash
npm run dev
```
3. Open the URL printed in the terminal (typically `http://localhost:5173`).

## Usage Instructions
- Personalize the content in `src/App.jsx`.
- Replace gallery images in `public/gallery` and keep the same file names or update the paths in `src/App.jsx`.
- Build for production with:
```bash
npm run build
```
- Preview the production build with:
```bash
npm run preview
```
- Run lint checks with:
```bash
npm run lint
```

## Project Structure
- `src/App.jsx` — Main UI, content, and animations
- `src/index.css` — Tailwind base styles and EKG keyframes
- `src/main.jsx` — App entry point
- `public/gallery` — Photo assets used in the gallery

## Screenshots / Demo
Not included in this repo. Add a screenshot (for example `public/screenshot.png`) and reference it here.

## Known Issues / Limitations
- `tailwindcss`, `postcss`, and `autoprefixer` are referenced but not listed in `package.json`, so a clean install fails without manual fixes.
- All UI and content live in a single large component, which makes maintenance and testing harder.
- Several template assets and styles remain unused.
- Large gallery images are unoptimized and lack responsive sizing.
- No handling for reduced-motion preferences.
- No automated tests.

## Future Improvements
- Split the UI into smaller components and move content into data files.
- Add responsive images and optimize asset sizes.
- Add `prefers-reduced-motion` support.
- Add unit and visual regression tests.
- Load a real font (the design assumes Inter but it is not imported).

## Contribution Guide
1. Fork the repository and create a feature branch.
2. Keep changes focused and include a brief description in your PR.
3. Run `npm run lint` before opening a PR.

## License
No license file is included. Add one if you plan to distribute or open-source this project.
