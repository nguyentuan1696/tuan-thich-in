import assert from "node:assert/strict";
import { cp, readFile, rm } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const root = import.meta.dir;
const out = join(root, "dist");
const sourceLink = '<link rel="stylesheet" href="/styles/main.css" />';

await rm(out, { recursive: true, force: true });

// Bun's CSS bundler is a port of Lightning CSS: it inlines @imports, lowers
// modern syntax, adds vendor prefixes and minifies in one step.
const result = await Bun.build({
  entrypoints: [join(root, "styles/main.css")],
  outdir: out,
  minify: true,
  naming: "assets/[name]-[hash].[ext]",
});
assert(result.success, result.logs.map(String).join("\n"));
assert.equal(result.outputs.length, 1, "Expected exactly one CSS output");

const [css] = result.outputs;
assert(css.path.endsWith(".css"), `Unexpected output: ${css.path}`);
const cssText = await css.text();
assert(!cssText.includes("/*"), "Minified CSS still contains comments");

const href = `/${relative(out, css.path).split(sep).join("/")}`;

let html = await readFile(join(root, "index.html"), "utf8");
assert(html.includes(sourceLink), `Missing stylesheet link: ${sourceLink}`);
html = html
  .replace(sourceLink, `<link rel="stylesheet" href="${href}" />`)
  .replace(/<!--[\s\S]*?-->/g, "");
assert.equal((html.match(/rel="stylesheet"/g) ?? []).length, 1);

await cp(join(root, "public"), out, { recursive: true });
await Bun.write(join(out, "index.html"), html);

console.log(
  `Built dist/index.html + ${href} (1 CSS file, 0 comments, ${css.size} bytes)`
);
