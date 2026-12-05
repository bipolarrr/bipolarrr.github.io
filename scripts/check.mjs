import { readFile, access } from "node:fs/promises";
import { scenes, sources } from "./content.mjs";
import assert from "node:assert/strict";
const html = await readFile("hip-hop.html", "utf8");
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
assert.equal(ids.length, new Set(ids).size, "Duplicate HTML ids");
for (const [button] of html.matchAll(/<button\b[^>]*>/g))
  assert(/\bdata-track=|\bdata-back-to-scene\b|\bdata-next-scene\b|\bid="replay-excerpt"/.test(button),
    `Only YouTube-related buttons belong in the presentation: ${button}`);
const progress = html.match(/<ol class="era-timeline chapter-progress"[\s\S]*?<\/ol>/)?.[0];
assert(progress && !/<(?:a|button|input|select)\b|tabindex=|role="button"/.test(progress),
  "The footer chapter markers must remain non-interactive");
const chapterNumbers = [1, 2, 3, 4, 5, 6, 7, 8];
assert.deepEqual([...progress.matchAll(/<li data-chapter="(\d+)"/g)].map((m) => Number(m[1])), chapterNumbers);
assert.equal(scenes.length, 17, "The deck contains seventeen core scenes");
assert(scenes.every((scene) => scene.core), "Only core scenes belong in the deck");
assert.deepEqual([...new Set(scenes.map((s) => s.chapterNumber))], [0, ...chapterNumbers]);
assert.deepEqual(scenes.map((s) => s.chapterNumber), scenes.map((s) => s.chapterNumber).sort((a, b) => a - b));
assert.deepEqual(scenes.filter((s) => s.chapterNumber === 0), [scenes[0]], "One introductory scene starts the deck");
assert.equal(scenes.at(-1).id, "conclusion", "The conclusion ends the core scenes");
const deckIds = [...scenes.map((s) => s.id), "sources"];
assert.deepEqual([...html.matchAll(/<section class="scene [^"]+" id="([^"]+)"/g)].map((m) => m[1]), deckIds);
assert.deepEqual([...html.matchAll(/data-contents-chapter="(\d+)"/g)].map((m) => Number(m[1])), [0, ...chapterNumbers]);
assert.deepEqual([...html.matchAll(/data-goto="([^"]+)"/g)].map((m) => m[1]), deckIds);
assert(!/appendix-contents|route-label|route-select|exhibit-dialog|exhibit-template|data-exhibit/.test(html),
  "Removed navigation and archive controls must be absent");
for (const page of scenes) {
  assert(page.body && page.title && page.titleKo && page.notes, `${page.id}: missing bilingual content or notes`);
  for (const ref of page.refs)
    assert(sources.some((source) => source[0] === ref), `${page.id}: missing source ${ref}`);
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
for (const [, destination] of html.matchAll(/href="#([^"]+)"/g))
  assert(ids.includes(destination), `Missing destination: ${destination}`);
const citedSources = new Set(scenes.flatMap((s) => s.refs));
const displayedSources = [...html.matchAll(/<li id="source-([^"]+)"/g)].map((m) => m[1]);
assert.deepEqual(new Set(displayedSources), citedSources, "References cover only the sources cited by the deck");
const displayedImages = new Set(scenes.flatMap(({ body }) =>
  [...body.matchAll(/<img\b[^>]*\bsrc="(assets\/images\/[^"]+)"/g)].map((m) => m[1]),
));
const creditedImages = [...html.matchAll(/<figure class="credit-item"><img src="([^"]+)"/g)].map((m) => m[1]);
assert.equal(creditedImages.length, new Set(creditedImages).size, "Each photograph is credited once");
assert.deepEqual(new Set(creditedImages), displayedImages, "Image credits cover only photographs in the deck");
const js = await readFile("app.js", "utf8");
const trackIds = new Set([...html.matchAll(/data-track="([^"]+)"/g)].map((m) => m[1]));
assert(!trackIds.has("delight") && !trackIds.has("jesus"), "Removed tracks must be absent from the deck");
for (const id of ["myAdidas", "war", "vinxenSong"]) assert(trackIds.has(id), `Missing listening example: ${id}`);
for (const id of trackIds) assert(js.includes(`${id}: {`), `Missing music track: ${id}`);
assert(!html.includes("kendrick-2016"), "Incorrect photograph date");
assert(!/<iframe/.test(html), "No external media until user loads player");
assert(
  !/\b(?:TODO|FIXME|__BODY__|__TITLE__)\b/.test(html),
  "Unresolved placeholder",
);
console.log(
  `Static checks passed: ${deckIds.length} scenes, ${displayedSources.length} sources, local assets, navigation and music references.`,
);

const home = await readFile("index.html", "utf8");
const deck = await readFile("nickname/index.html", "utf8");
const { slides: nicknameSlides } = await import("./nickname/slides.mjs");
for (const page of ["index.html", "hip-hop.html", "nickname/index.html"]) {
  assert.equal(await readFile(page, "utf8"), await readFile("_site/" + page, "utf8"), page + " deployment copy");
}
for (const page of ["hip-hop.html", "nickname/index.html"]) assert(home.includes('href="' + page + '"'));
const rootLinks = home.match(/if \(\((\[.*?\])\)\.includes\(location\.hash/)?.[1];
assert(rootLinks, "Missing root bookmark redirects");
assert.deepEqual(JSON.parse(rootLinks), deckIds);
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
console.log("Verified presentation index, deck bookmarks and " + nicknameSlides.length + " nickname slides.");
