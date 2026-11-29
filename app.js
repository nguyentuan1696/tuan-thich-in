const root = import.meta.dir;
const publicDir = `${root}/public`;

export async function fetch(request) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url).pathname);
  } catch {
    return new Response("Bad Request", { status: 400 });
  }

  const relative = pathname.replace(/^\/+/, "") || "index.html";
  if (relative.includes("\0") || relative.split(/[/\\]/).includes("..")) {
    return new Response("Forbidden", { status: 403 });
  }

  // index.html and styles/ live at the root; other assets live in public/.
  const base =
    relative === "index.html" || relative.startsWith("styles/")
      ? root
      : publicDir;
  const file = Bun.file(`${base}/${relative}`);
  if (!(await file.exists())) {
    return new Response("Not Found", { status: 404 });
  }

  // Bun.file sets the correct Content-Type from the file extension.
  return new Response(file);
}
