import { stat } from "node:fs/promises";
import { extname, isAbsolute, join, normalize, resolve, sep } from "node:path";

// Pass a directory (e.g. `dist`) to serve the built site instead.
const rootArg = process.argv[2];
const root = resolve(import.meta.dir, rootArg ?? ".");
const distMode = Boolean(rootArg);
const port = Number(process.env.PORT || 3000);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
};

function resolveFile(pathname) {
  let path;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    return null;
  }

  if (path.includes("\0")) return null;

  const relative = normalize(
    path === "/" ? "index.html" : path.replace(/^\/+/, "")
  );
  if (
    relative === ".." ||
    relative.startsWith(".." + sep) ||
    isAbsolute(relative)
  ) {
    return null;
  }

  // Source mode keeps index.html and styles/ at the root, and serves the rest
  // from public/. In dist mode everything is already flattened into one folder.
  const base =
    distMode || relative === "index.html" || relative.startsWith("styles" + sep)
      ? root
      : join(root, "public");
  const filePath = join(base, relative);

  return filePath !== base && !filePath.startsWith(base + sep)
    ? null
    : filePath;
}

const server = Bun.serve({
  port,
  async fetch(request) {
    const filePath = resolveFile(new URL(request.url).pathname);
    if (!filePath) return new Response("Forbidden", { status: 403 });

    const info = await stat(filePath).catch(() => null);
    if (!info || info.isDirectory()) {
      return new Response("Not Found", { status: 404 });
    }

    return new Response(Bun.file(filePath), {
      headers: {
        "Content-Type":
          mimeTypes[extname(filePath)] ?? "application/octet-stream",
      },
    });
  },
});

// Let platform shutdowns (e.g. Vercel's SIGTERM) finish in-flight requests.
process.on("SIGTERM", () => server.stop(false));

console.log(`Serving ${root} at http://localhost:${port}`);
