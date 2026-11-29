# Tuan Nguyen

A personal website for Tuan Nguyen — a little corner of the internet for sharing the things I make, the ideas I explore, and what I learn along the way.

## About the project

- **Bio**: a short introduction to Tuan — product builder and developer — with links to GitHub and LinkedIn.
- **Notes**: the things I care about, including building useful software, sweating the details of interfaces, and learning in public.
- **Writing**: a space for notes on product, design, and engineering.
- **Design**: a minimal, light-themed, content-focused layout with an illustration of the Ninh Binh countryside (Tam Coc Bich Dong, Vietnam) on the homepage.
- **SEO**: metadata, Open Graph and Twitter Card setup.

## Tech stack

- Plain HTML and CSS (no framework)
- One source CSS file (`styles/main.css`) with no `@import`s and no comments
- System fonts only: a serif reading font and `--font-ui` for labels; no webfont files or external font requests
- CSS was generated once with Bun's Lightning CSS-based bundler, so no build step is needed at runtime
- Bun as the static file server (`Bun.serve`); the request handler lives in `app.js`, and the same files are served in dev and production
- Bun's built-in linter and formatter (`bun lint`, `bun fmt`) — no ESLint/Prettier packages
- Bun-native APIs only (`Bun.serve`, `Bun.file`) — no Hono and no `node:*` imports
- External SVG sprite (`public/sprite.svg`) with `<use href="/sprite.svg#...">` icons
- Single-stage Dockerfile that serves the source directly as a non-root user
- Vercel Container runtime deployment from the root `Dockerfile` (`vercel.json` pins the Container framework)

## Getting started

```bash
bun install     # No dependencies to install
bun dev         # Dev server at http://localhost:3004
bun start       # Same files, production server at http://localhost:3004
bun preview     # Alias for bun start
PORT=8080 bun start  # Use a different port
bun lint        # Lint JS files
bun lint:fix    # Apply safe lint fixes
bun format      # Format HTML, CSS, JS, JSON and Markdown
bun format:check  # Check formatting without writing (for CI)
```

`bun lint` and `bun fmt` are built into Bun, so there is nothing to install. Formatter options live in `bunfig.toml` (keeps the old Prettier style: 2 spaces, double quotes, `trailingComma = "es5"`).

`styles/main.css` is the only stylesheet: the original reset, typography and component files were merged into it once with `Bun.build`, then formatted. It has no comments and no `@import`s. There is no `build.js` and no `dist/` directory — the server serves these same files in every environment. You can also open `index.html` directly in a browser.

## Docker

The Dockerfile copies the source directly into a small Bun image running as the `bun` user. The image listens on port `80` to match Vercel's Container runtime default:

```bash
docker build -t tuan-thich-in .
docker run --rm -p 3004:80 tuan-thich-in

# Use a different host port
docker run --rm -p 8080:8080 -e PORT=8080 tuan-thich-in
```

`bun dev` and `bun start` default to port `3004` outside the image. The server binds to `0.0.0.0` and stops accepting new connections on `SIGTERM`.

## Deploying to Vercel

Vercel can build a plain root `Dockerfile` with its Container runtime. `vercel.json` sets `"framework": "container"` so the Dockerfile is used even if another framework is detected.

```bash
vercel               # preview deployment
vercel --prod        # production deployment
```

For an existing project, you can also run `vercel project update --framework container --yes`. A `Dockerfile.vercel` would take precedence over a detected framework, but is not needed here.

Vercel routes traffic to port `80` by default, which the image already uses. To use another port, set `PORT` in the Vercel project settings and map that same port in the container. No build command or output directory needs to be configured: the Dockerfile serves the source files directly.

## Project structure

- `index.html` — homepage markup and metadata.
- `styles/main.css` — the single CSS file for the whole site.
- `public/` — static assets (`favicon.svg`, `og.png`, `ninh-binh.svg`, `sprite.svg`).
- `app.js` — the `fetch` handler: path validation and static file responses.
- `server.js` — starts `Bun.serve` with that handler and handles `SIGTERM`.
- `bunfig.toml` — formatter options for `bun fmt`.
- `Dockerfile` — single-stage runtime image for production.
- `.dockerignore` — keeps VCS, editor and generated files out of the image context.
- `vercel.json` — pins Vercel's Container framework for the root Dockerfile.

## Additional notes

- https://piccalil.li/blog/a-more-modern-css-reset/

# Implement SSH agent on host

**MacOS**

```
ssh-add --apple-use-keychain ~/.ssh/id_ed25519
```
