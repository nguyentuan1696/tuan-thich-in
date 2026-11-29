import { fetch } from "./app.js";

const port = Number(process.env.PORT || 3004);
const server = Bun.serve({ port, fetch });

// Let platform shutdowns (e.g. Vercel's SIGTERM) finish in-flight requests.
process.on("SIGTERM", () => server.stop(false));

console.log(`Serving ${import.meta.dir} at http://localhost:${port}`);
