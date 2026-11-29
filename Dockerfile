FROM oven/bun:1.3.14-alpine

WORKDIR /app

# Vercel routes container traffic to port 80 by default; PORT can override it.
ENV PORT=80

COPY package.json server.js app.js index.html ./
COPY styles ./styles
COPY public ./public

USER bun
EXPOSE 80

CMD ["bun", "start"]
