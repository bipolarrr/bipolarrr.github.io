import { readFile, access } from "node:fs/promises";
import { sceneGroups, scenes, sources } from "./content.mjs";
import assert from "node:assert/strict";
const html = await readFile("hip-hop.html", "utf8");
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
assert.equal(ids.length, new Set(ids).size, "Duplicate HTML ids");
for (const [button] of html.matchAll(/<button\b[^>]*>/g))
  assert(/\bdata-track=|\bdata-back-to-scene\b|\bdata-next-scene\b|\bid="replay-excerpt"/.test(button),
    `Only YouTube-related buttons belong in the presentation: ${button}`);
const timeline = html.match(/<ol class="era-timeline"[\s\S]*?<\/ol>/)?.[0];
assert(timeline && !/<(?:a|button|input|select)\b|tabindex=|role="button"/.test(timeline),
  "The footer timeline must show chronology without navigation controls");
assert.equal(sceneGroups.length, 32, "Preserve the existing 32 content topics");
assert(scenes.length >= 60, "Dense topics must expand into separate readable pages");
assert.equal(new Set(scenes.map((s) => s.id)).size, scenes.length, "Duplicate scene ids");
assert.equal(
  sceneGroups.filter((s) => s.core).length,
  17,
  "Preserve the existing 17 core topics",
);
for (const group of sceneGroups) {
  const pages = scenes.filter((s) => s.groupId === group.id);
  assert.equal(pages[0].id, group.id, `Preserve the ${group.id} anchor`);
  for (const [index, page] of pages.entries()) {
    assert(page.body && page.title && page.titleKo && page.notes, `${page.id}: missing bilingual content or notes`);
    assert.equal(page.core, group.core, `${page.id}: preserve the topic route`);
    assert.equal(page.pageIndex, index + 1);
    assert.equal(page.pageCount, pages.length);
    for (const ref of page.refs)
      assert(sources.some((source) => source[0] === ref), `${page.id}: missing source ${ref}`);
  }
}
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

const home = await readFile("index.html", "utf8");
const deck = await readFile("nickname/index.html", "utf8");
const { slides: nicknameSlides } = await import("./nickname/slides.mjs");
for (const page of ["index.html", "hip-hop.html", "nickname/index.html"]) {
  assert.equal(await readFile(page, "utf8"), await readFile("_site/" + page, "utf8"), page + " deployment copy");
}
for (const page of ["hip-hop.html", "nickname/index.html"]) assert(home.includes('href="' + page + '"'));
for (const { id } of scenes) assert(home.includes(JSON.stringify(id)), "Legacy root link missing: " + id);
assert.equal(new Set(nicknameSlides.map(s => s.id)).size, nicknameSlides.length);
assert.equal((deck.match(/class="case-input"/g) || []).length, nicknameSlides.filter(s => s.inputs?.length).length);
assert(!deck.includes("[닉네임 생략]"), "Expected original experiment inputs");
const experimentSlides = nicknameSlides.filter(s => s.prompts?.length);
assert.equal((deck.match(/class="prompt"/g) || []).length, experimentSlides.length);
const notesWithPrompts = [...deck.matchAll(/<article id="note-([^"]+)" hidden>([\s\S]*?)<\/article>/g)]
  .filter(([, , body]) => body.includes("<pre>"))
  .map(([, id]) => id);
assert.deepEqual(notesWithPrompts, experimentSlides.map(s => s.id));
assert.equal((deck.match(/class="result"/g) || []).length, nicknameSlides.filter(s => ["terminal", "stack", "split"].includes(s.layout)).length);
assert(deck.includes("<blockquote>") && deck.includes("<table>"), "Expected rendered Markdown quotations and tables");
for (const s of nicknameSlides) assert(deck.includes('id="' + s.id + '"') && deck.includes('href="#' + s.id + '"'));
console.log("Verified presentation index, legacy bookmarks and " + nicknameSlides.length + " nickname slides.");
