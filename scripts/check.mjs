import { readFile, access } from "node:fs/promises";
import { scenes, sources } from "./content.mjs";
import assert from "node:assert/strict";
const html = await readFile("hip-hop.html", "utf8");
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
assert.equal(ids.length, new Set(ids).size, "Duplicate HTML ids");
const progress = html.match(/<ol class="era-timeline chapter-progress"[\s\S]*?<\/ol>/)?.[0];
assert(progress && !/<(?:a|button|input|select)\b|tabindex=|role="button"/.test(progress),
  "The footer timeline markers must remain non-interactive");
assert.deepEqual([...progress.matchAll(/<li data-chapters="([^"]+)"><span class="chapter-decade">([^<]+)<\/span>/g)]
  .map(([, chapters, decade]) => [chapters, decade]), [
  ["1 2", "1970s"], ["3 4", "1980s"], ["5", "1990s"], ["6", "2010s"], ["7", "2020s"],
]);
const chapterNumbers = [1, 2, 3, 4, 5, 6, 7, 8];
assert(scenes.every((scene) => scene.core), "Only core scenes belong in the deck");
assert.deepEqual([...new Set(scenes.map((s) => s.chapterNumber))], [0, ...chapterNumbers]);
assert.deepEqual(scenes.map((s) => s.chapterNumber), scenes.map((s) => s.chapterNumber).sort((a, b) => a - b));
assert.deepEqual(scenes.filter((s) => s.chapterNumber === 0), [scenes[0]], "One introductory scene starts the deck");
assert.deepEqual(scenes.filter(({ chapterNumber }) => chapterNumber === 7).map(({ id }) => id),
  ["rappers-for-harris", "rappers-for-trump"], "Chapter 7 covers both sets of political appearances");
assert.deepEqual(scenes.filter(({ chapterNumber }) => chapterNumber === 8).map(({ id }) => id),
  ["conclusion", "who-gets-heard", "why-i-like-hip-hop"], "Chapter 8 ends with a personal reflection after two summary slides");
const deckIds = [...scenes.map((s) => s.id), "sources"];
const retainedScenes = [
  "intro", "neighborhood-party", "making-the-break", "four-elements",
  "listeners", "wearing-the-music", "beats-by-dre", "bedroom-audience", "hurt-in-public",
];
for (const id of retainedScenes) assert(deckIds.includes(id), `Missing scene bookmark: ${id}`);
assert.equal(deckIds[0], "intro", "The introduction starts the deck");
assert.deepEqual([...html.matchAll(/<section class="scene [^"]+" id="([^"]+)"/g)].map((m) => m[1]), deckIds);
assert.deepEqual([...html.matchAll(/data-contents-chapter="(\d+)"/g)].map((m) => Number(m[1])), [0, ...chapterNumbers]);
assert.deepEqual([...html.matchAll(/data-goto="([^"]+)"/g)].map((m) => m[1]), deckIds);
for (const page of scenes) {
  assert(page.body && page.title && page.titleKo && page.notes, `${page.id}: missing bilingual content or notes`);
  for (const ref of page.refs)
    assert(sources.some((source) => source[0] === ref), `${page.id}: missing source ${ref}`);
}
const sourceFooters = [...html.matchAll(/<footer class="scene-source">([\s\S]*?)<\/footer>/g)];
assert(sourceFooters.some(([, footer]) => /<a\b[^>]*\bhref="https?:\/\/[^"]+"/.test(footer)),
  "Include external source links on slides");
assert.equal(
  new Set(sources.map((s) => s[0])).size,
  sources.length,
  "Duplicate source keys",
);
for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  const path = match[1].split("?")[0];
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
for (const id of ["delight", "myAdidas", "migos", "peep", "lucid"])
  assert(trackIds.has(id), `Missing listening example: ${id}`);
const sceneTracks = (id) => [...scenes.find((scene) => scene.id === id).body.matchAll(/data-track="([^"]+)"/g)]
  .map(([, trackId]) => trackId);
assert.deepEqual(scenes.filter((scene) => scene.chapterNumber === 2).map((scene) => scene.id), ["four-elements"]);
assert.deepEqual(scenes.filter((scene) => scene.chapterNumber === 3).map((scene) => scene.id),
  ["party-to-social-commentary", "the-message", "fight-the-power"]);
assert.deepEqual(sceneTracks("the-message"), ["message"]);
assert.deepEqual(sceneTracks("fight-the-power"), ["fightThePower"]);
assert.deepEqual(scenes.filter((scene) => scene.chapterNumber === 4).map((scene) => scene.id),
  ["gangsta-rap-and-policing", "f-tha-police", "when-street-stories-sell"]);
assert.deepEqual(sceneTracks("f-tha-police"), ["fThaPolice"]);
assert.deepEqual(scenes.filter((scene) => scene.chapterNumber === 6).map((scene) => scene.id),
  ["distribution", "atlanta-streams", "chicago-online", "i-dont-like", "eight-oh-eights", "bedroom-audience", "hurt-in-public"]);
assert.deepEqual(sceneTracks("i-dont-like"), ["chiefKeefDontLike"]);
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
for (const page of ["index.html", "hip-hop.html", "hip-hop-script.html", "research-notes.md", "nickname/index.html"]) {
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
