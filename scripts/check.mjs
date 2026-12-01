import { readFile, access } from "node:fs/promises";
import { scenes, sources } from "./content.mjs";
import assert from "node:assert/strict";
const html = await readFile("index.html", "utf8");
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
assert.equal(ids.length, new Set(ids).size, "Duplicate HTML ids");
assert.equal(scenes.length, 19, "Expected 19 content scenes plus bibliography");
assert.equal(
  scenes.filter((s) => s.core).length,
  17,
  "Expected 17 core scenes",
);
assert.equal(
  new Set(sources.map((s) => s[0])).size,
  sources.length,
  "Duplicate source keys",
);
for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  const path = match[1];
  if (!/^(https?:|data:)/.test(path)) await access(path);
}
for (const match of html.matchAll(/data-goto="([^"]+)"/g))
  assert(ids.includes(match[1]), `Missing destination: ${match[1]}`);
const js = await readFile("app.js", "utf8");
for (const match of html.matchAll(/data-track="([^"]+)"/g))
  assert(js.includes(`${match[1]}: {`), `Missing music track: ${match[1]}`);
assert(!html.includes("kendrick-2016"), "Incorrect photograph date");
assert(!/<iframe/.test(html), "No external media until user loads player");
assert(
  !/\b(?:TODO|FIXME|__BODY__|__TITLE__)\b/.test(html),
  "Unresolved placeholder",
);
console.log(
  `Static checks passed: ${scenes.length + 1} scenes, ${sources.length} sources, local assets, navigation and music references.`,
);
