# Build stage: bundle CSS and assemble dist/
FROM oven/bun:1.3.14-alpine AS build
WORKDIR /app

COPY package.json build.js index.html ./
COPY styles ./styles
COPY public ./public

RUN bun run build

# Runtime stage: serve only the built site
FROM oven/bun:1.3.14-alpine AS runtime
WORKDIR /app

ENV PORT=3000

COPY package.json server.js ./
COPY --from=build /app/dist ./dist

USER bun
EXPOSE 3000

CMD ["bun", "start"]
