import assert from "node:assert/strict";
import { cp, readFile, rm } from "node:fs/promises";
import { basename, join } from "node:path";

const root = import.meta.dir;
const out = join(root, "dist");
const sourceLink = '<link rel="stylesheet" href="/styles/main.css" />';

await rm(out, { recursive: true, force: true });

const { outputs, logs, success } = await Bun.build({
  entrypoints: [join(root, "styles/main.css")],
  outdir: join(out, "assets"),
  target: "browser",
  minify: true,
  sourcemap: "none",
  naming: "[name]-[hash].[ext]",
});
if (!success) throw new Error(logs.map(String).join("\n"));

const [css, ...extraCss] = outputs.filter((o) => o.path.endsWith(".css"));
assert(css && extraCss.length === 0, "Expected exactly one CSS bundle");
const cssText = await css.text();
assert(!cssText.includes("/*"), "Minified CSS still contains comments");

let html = await readFile(join(root, "index.html"), "utf8");
assert(html.includes(sourceLink), `Missing stylesheet link: ${sourceLink}`);
const href = `/assets/${basename(css.path)}`;
html = html
  .replace(sourceLink, `<link rel="stylesheet" href="${href}" />`)
  .replace(/<!--[\s\S]*?-->/g, "");
assert.equal((html.match(/rel="stylesheet"/g) ?? []).length, 1);

await cp(join(root, "public"), out, { recursive: true });
await Bun.write(join(out, "index.html"), html);

console.log(
  `Built dist/index.html + ${href} (1 CSS file, 0 comments, ${cssText.length} bytes)`
);
