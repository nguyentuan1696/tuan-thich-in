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
- Bun's built-in CSS bundler (`Bun.build`, a port of Lightning CSS) inlines `@import`s, adds vendor prefixes, and emits one minified, comment-free CSS file
- Bun as the static file server (`Bun.serve`); serves source files in dev and `dist/` in production
- Bun's built-in linter and formatter (`bun lint`, `bun fmt`) — no ESLint/Prettier packages
- External SVG sprite (`public/sprite.svg`) with `<use href="/sprite.svg#...">` icons
- Multi-stage Dockerfile that builds with Bun and serves `dist/` as a non-root user
- Vercel Container runtime deployment from the root `Dockerfile` (`vercel.json` pins the Container framework)

## Getting started

```bash
bun install     # No dependencies to install
bun dev         # Dev server at http://localhost:3000 (source CSS files)
bun build       # Bundle CSS with Bun.build into dist/assets/main-<hash>.css
bun start       # Serve the built site from dist/ (run bun build first)
bun preview     # Build then serve the result
PORT=8080 bun start  # Use a different port
bun lint        # Lint JS files
bun lint:fix    # Apply safe lint fixes
bun format      # Format HTML, CSS, JS, JSON and Markdown
bun format:check  # Check formatting without writing (for CI)
```

`bun lint`, `bun fmt` and `Bun.build` are built into Bun, so there is nothing to install. Bun's CSS bundler targets Edge 80+, Firefox 78+, Chrome 80+, Safari 14+ and Opera 67+ by default. Formatter options live in `bunfig.toml` (keeps the old Prettier style: 2 spaces, double quotes, `trailingComma = "es5"`).

The production build emits `dist/index.html` (stylesheet link rewritten, HTML comments removed), one minified CSS bundle, and a copy of `public/`. The site is static: you can also open the source `index.html` directly in a browser.

## Docker

The Dockerfile builds `dist/` in a Bun build stage, then copies only the built site and `server.js` into a small runtime image running as the `bun` user. The image listens on port `80` to match Vercel's Container runtime default:

```bash
docker build -t tuan-thich-in .
docker run --rm -p 3000:80 tuan-thich-in

# Use a different host port
docker run --rm -p 8080:8080 -e PORT=8080 tuan-thich-in
```

`bun dev` and `bun start` still default to port `3000` outside the image. The server binds to `0.0.0.0` and stops accepting new connections on `SIGTERM`.

## Deploying to Vercel

Vercel can build a plain root `Dockerfile` with its Container runtime. `vercel.json` sets `"framework": "container"` so the Dockerfile is used even if another framework is detected.

```bash
vercel               # preview deployment
vercel --prod        # production deployment
```

For an existing project, you can also run `vercel project update --framework container --yes`. A `Dockerfile.vercel` would take precedence over a detected framework, but is not needed here.

Vercel routes traffic to port `80` by default, which the image already uses. To use another port, set `PORT` in the Vercel project settings and map that same port in the container. No build command or output directory needs to be configured: the Dockerfile runs `bun run build` itself.

## Project structure

- `index.html` — homepage markup and metadata.
- `styles/` — `main.css` imports reset, typography and component styles.
- `public/` — static assets (favicon, OG image, Ninh Binh illustration, `sprite.svg` icon sprite).
- `build.js` — bundles CSS with `Bun.build`, uses Bun's content hash, rewrites the stylesheet link, copies assets to `dist/`.
- `dist/` — generated production output (gitignored).
- `server.js` — minimal Bun static file server (source files in dev, `dist/` with `bun start`).
- `bunfig.toml` — formatter options for `bun fmt`.
- `Dockerfile` — multi-stage build and runtime image for production.
- `.dockerignore` — keeps VCS, editor and generated files out of the image context.
- `vercel.json` — pins Vercel's Container framework for the root Dockerfile.

## Additional notes

- https://piccalil.li/blog/a-more-modern-css-reset/

# Implement SSH agent on host

**MacOS**

```
ssh-add --apple-use-keychain ~/.ssh/id_ed25519
```
