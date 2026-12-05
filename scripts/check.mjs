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
const core = scenes.filter((s) => s.core);
const appendix = scenes.filter((s) => !s.core);
assert.deepEqual([...new Set(core.map((s) => s.chapterNumber))], [0, ...chapterNumbers]);
assert.deepEqual(core.map((s) => s.chapterNumber), core.map((s) => s.chapterNumber).sort((a, b) => a - b));
assert.deepEqual(scenes, [...core, ...appendix], "Core scenes must precede the appendix");
assert.deepEqual(core.filter((s) => s.chapterNumber === 0), [core[0]], "One introductory scene starts the core route");
assert.equal(core.at(-1).id, "conclusion", "The conclusion ends the core route");
assert.deepEqual([...html.matchAll(/data-contents-chapter="(\d+)"/g)].map((m) => Number(m[1])), [0, ...chapterNumbers]);
const appendixContents = html.match(/<details id="appendix-contents"[\s\S]*?<\/details>/)?.[0];
assert(appendixContents && /<summary>/.test(appendixContents), "Expected access to the appendix in Contents");
assert.deepEqual([...appendixContents.matchAll(/data-goto="([^"]+)"/g)].map((m) => m[1]), appendix.map((s) => s.id));
assert(ids.includes("sources") && html.includes('href="#sources" data-goto="sources"'));
assert.equal(new Set(scenes.map((s) => s.id)).size, scenes.length, "Duplicate scene ids");
const legacyIds = `
  intro bronx bronx-breaks bronx-party-record bronx-city bronx-city-expressway bronx-city-fiscal-crisis
  break-to-record break-to-record-sample break-to-record-replay culture culture-breaking culture-graffiti culture-mcing
  culture-tools culture-tools-tr808 culture-tools-mpc2000 resistance resistance-nwa eighties-records eighties-records-public-enemy
  industry industry-can-i-kick-it industry-west-coast la-1992 la-1992-state-verdict la-1992-unrest la-1992-the-chronic
  women women-lauryn-hill women-salt-n-pepa fair-use dream dream-rocawear dream-beats dream-ownership
  south south-new-york south-los-angeles south-houston south-memphis south-new-orleans south-atlanta-context south-atlanta
  southern-records southern-records-houston southern-records-memphis southern-records-new-orleans
  politics politics-2008 politics-2012 politics-alright politics-chain politics-chain-organize politics-chain-participate
  mainstream mainstream-measure mainstream-pulitzer mainstream-trap mainstream-records mainstream-records-good-kid
  mainstream-records-ds2 mainstream-records-butterfly mainstream-records-culture mainstream-records-astroworld
  internet internet-distribution internet-platforms inner-voice inner-voice-juice-wrld inner-voice-jocelyn-flores
  emo-lineage emo-lineage-kid-cudi emo-lineage-lil-peep emo-lineage-xxxtentacion emo-lineage-juice-wrld mental-health mental-health-limits
  fusion fusion-old-town-remix fusion-whole-lotta-red fusion-my-everything digital-sounds digital-sounds-emo
  digital-sounds-look-at-me digital-sounds-stop-breathing digital-sounds-miss-the-rage digital-sounds-dior digital-sounds-my-everything digital-sounds-fisherrr
  lyrics-law lyrics-law-literal-truth lyrics-law-prejudice faith faith-coloring-book faith-jesus-is-king faith-five-percent
  global global-nujabes global-iam global-exchange global-exchange-toronto global-exchange-london-breaking global-exchange-paris
  contradictions contradictions-beats contradictions-country-chart conclusion timeline timeline-1980s timeline-1990s timeline-2000s timeline-2010s timeline-2020s
`.trim().split(/\s+/);
const sceneIds = new Set(scenes.map((s) => s.id));
for (const id of legacyIds) assert(sceneIds.has(id) && ids.includes(id), `Missing original scene bookmark: ${id}`);
for (const page of scenes) {
  assert(page.body && page.title && page.titleKo && page.notes, `${page.id}: missing bilingual content or notes`);
  const index = page.pageIndex ?? 1;
  assert(index > 0 && index <= (page.pageCount ?? 1), `${page.id}: invalid group page position`);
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
