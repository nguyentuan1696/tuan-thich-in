# Build stage: bundle CSS and assemble dist/
FROM oven/bun:1.3.14-alpine AS build
WORKDIR /app

COPY package.json ./
COPY build.js index.html ./
COPY styles ./styles
COPY public ./public

RUN bun run build

# Runtime stage: serve only the built site
FROM oven/bun:1.3.14-alpine AS runtime
WORKDIR /app

# Vercel routes container traffic to port 80 by default; PORT can override it.
ENV PORT=80

COPY package.json server.js ./
COPY --from=build /app/dist ./dist

USER bun
EXPOSE 80

CMD ["bun", "start"]
