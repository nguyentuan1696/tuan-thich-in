# Tuan Nguyen

A personal website for Tuan Nguyen — a little corner of the internet for sharing the things I make, the ideas I explore, and what I learn along the way.

## About the project

- **Bio**: a short introduction to Tuan — product builder and developer — with links to GitHub and LinkedIn.
- **Notes**: the things I care about, including building useful software, sweating the details of interfaces, and learning in public.
- **Writing**: a space for notes on product, design, and engineering.
- **Design**: a minimal, content-focused layout with an illustration of the Ninh Binh countryside (Tam Coc Bich Dong, Vietnam) on the homepage.
- **SEO**: metadata, Open Graph and Twitter Card setup.

## Tech stack

- Plain HTML and CSS (no framework)
- Bun's built-in bundler (`Bun.build`) combines all CSS into one minified, comment-free file for production
- Bun as the static file server (`Bun.serve`); serves source files in dev and `dist/` in production
- Bun's built-in linter and formatter (`bun lint`, `bun fmt`) — no ESLint/Prettier packages
- External SVG sprite (`public/sprite.svg`) with `<use href="/sprite.svg#...">` icons

## Getting started

```bash
bun install     # No dependencies to install
bun dev         # Dev server at http://localhost:3000 (source CSS files)
bun build       # Bundle CSS into dist/assets/main-<hash>.css (minified, no comments)
bun start       # Serve the built site from dist/ (run bun build first)
bun preview     # Build then serve the result
PORT=8080 bun start  # Use a different port
bun lint        # Lint JS files
bun lint:fix    # Apply safe lint fixes
bun format      # Format HTML, CSS, JS, JSON and Markdown
bun format:check  # Check formatting without writing (for CI)
```

`bun lint`, `bun fmt` and `Bun.build` are built into Bun, so there is nothing to install. Formatter options live in `bunfig.toml` (keeps the old Prettier style: 2 spaces, double quotes, `trailingComma = "es5"`).

The production build emits `dist/index.html` (stylesheet link rewritten, HTML comments removed), one minified CSS bundle, and a copy of `public/`. The site is static: you can also open the source `index.html` directly in a browser.

## Project structure

- `index.html` — homepage markup and metadata.
- `styles/` — `main.css` imports reset, typography and component styles.
- `public/` — static assets (favicon, OG image, Ninh Binh illustration, `sprite.svg` icon sprite).
- `build.js` — bundles CSS with `Bun.build`, rewrites the stylesheet link, copies assets to `dist/`.
- `dist/` — generated production output (gitignored).
- `server.js` — minimal Bun static file server (source files in dev, `dist/` with `bun start`).
- `bunfig.toml` — formatter options for `bun fmt`.

## Additional notes

- https://piccalil.li/blog/a-more-modern-css-reset/

# Implement SSH agent on host

**MacOS**

```
ssh-add --apple-use-keychain ~/.ssh/id_ed25519
```
