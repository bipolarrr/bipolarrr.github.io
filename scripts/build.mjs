import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { buildNickname } from "./nickname/build.mjs";
import { scenes, sources, timeline } from "./content.mjs";
import { chapters as chapterTitles } from "./slides.mjs";
import { b, esc } from "./bilingual.mjs";

const deckAssets = ["styles.css", "music-excerpts.js", "lyrics.js", "app.js"];
const assetHash = createHash("sha256");
for (const file of deckAssets) assetHash.update(await readFile(new URL(`../${file}`, import.meta.url)));
const deckVersion = assetHash.digest("hex").slice(0, 12);

const displayedImages = new Set(scenes.flatMap(({ body }) =>
  [...body.matchAll(/<img\b[^>]*\bsrc="(assets\/images\/[^"]+)"/g)].map(([, file]) => file),
));
const citedSources = new Set(scenes.flatMap(({ refs }) => refs));
const credits = JSON.parse(
  await readFile(
    new URL("../assets/images/credits.json", import.meta.url),
    "utf8",
  ),
).filter(({ file }) => displayedImages.has(file));
const references = sources.filter(([id]) => citedSources.has(id));
const sourceMap = new Map(references.map((s) => [s[0], s]));
const external = (url, label) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const sourceList = (ids) =>
  ids
    .map((id) => {
      const s = sourceMap.get(id);
      if (!s) throw Error(`Unknown source: ${id}`);
      return external(s[4], esc(s[1]));
    })
    .join('<span aria-hidden="true"> / </span>');
const gallery = credits
  .map(
    (c) =>
      `<figure class="credit-item"><img src="${c.file}" alt="${esc(c.title)}" loading="lazy"><figcaption><b>${b(esc(c.title), c.caption)}</b><span>${esc(c.author)}${c.date ? ` · ${esc(c.date)}` : ""}</span><span>${external(c.source, b("Original", "원자료"))} · ${external(c.licenseUrl, c.license === "Public domain" ? b(c.license, "퍼블릭 도메인") : c.license)}</span><small>${b(`Converted to WebP, optimized and resized. Original aspect ratio and full composition retained. Adaptation license: ${c.derivativeLicense}.`, `WebP 변환·용량 최적화·크기 축소. 원본 비율·전체 구도 유지. 변형본 라이선스: ${c.derivativeLicense}.`)}</small></figcaption></figure>`,
  )
  .join("");
const bibliography = `<div class="heading"><h2>${b("Sources and photo credits", "출처와 사진 크레딧")}</h2></div>
<details class="reference-drawer"><summary>${b(`References (${references.length})`, `참고문헌 ${references.length}건`)}</summary><ol class="bibliography">${references.map((s) => `<li id="source-${s[0]}"><div><span>${s[1]} · ${s[8] ? b(s[3], s[8]) : s[3]}</span>${external(s[4], b(esc(s[2]), s[7]))}</div><p>${b(s[5], s[6])}</p></li>`).join("")}</ol></details>
<details class="reference-drawer"><summary>${b(`Photographs and licenses (${credits.length})`, `사진과 라이선스 ${credits.length}건`)}</summary><div class="credits-grid">${gallery}</div></details>
<p class="supporting-links"><a href="hip-hop-script.html" target="_blank" rel="noopener">${b("Read the full talk ↗", "영어 대본 전문 ↗")}</a><a href="research-notes.md" download>${b("Download the research appendix", "조사 부록 다운로드")}</a></p>
<p class="font-credit">${b("Music via official YouTube recordings · Original rhythm demonstrations · Pretendard and Barlow Condensed under the SIL Open Font License.", "음악은 공식 YouTube 음원, 리듬 예시는 자체 제작. Pretendard와 Barlow Condensed는 SIL 오픈 폰트 라이선스로 사용.")}</p>`;
const reference = {
  id: "sources",
  title: "Sources & Image Credits",
  titleKo: "출처와 이미지 크레딧",
  chapter: "SOURCES & CREDITS",
  era: "REFERENCE",
  theme: "paper",
  core: false,
  body: bibliography,
  notes: "",
  refs: [],
};
const deck = [...scenes, reference];
const chapters = new Map();
for (const scene of scenes) {
  if (!(scene.chapterNumber > 0)) continue;
  if (!chapters.has(scene.chapterNumber)) chapters.set(scene.chapterNumber, []);
  chapters.get(scene.chapterNumber).push(scene);
}
const number = (n) => String(n).padStart(2, "0");
const contentsLinks = (items, offset = 0) => `<div class="contents-list">${items.map((s, i) =>
  `<a href="#${s.id}" data-goto="${s.id}"><span>${number(offset + i + 1)}</span><b>${b(esc(s.title), s.titleKo)}</b><small>${esc(s.era)}</small></a>`,
).join("")}</div>`;
const introduction = scenes.filter((s) => s.chapterNumber === 0);
const chapterContents = [...chapters].map(([chapter, pages]) => {
  const [title, titleKo] = chapterTitles[chapter];
  return `<section data-contents-chapter="${chapter}" aria-labelledby="contents-chapter-${chapter}"><h3 id="contents-chapter-${chapter}">${b(`${number(chapter)} · ${esc(title)}`, titleKo)}</h3>${contentsLinks(pages, scenes.indexOf(pages[0]))}</section>`;
}).join("");
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#efefeb"><meta name="description" content="Hip-hop and American society, from Bronx neighborhood parties to the streaming era. An English presentation with Korean translations."><title>${esc(scenes[0].title)}</title><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="assets/fonts/BarlowCondensed-ExtraBold.ttf" as="font" type="font/ttf" crossorigin><link rel="stylesheet" href="styles.css?v=${deckVersion}"><script src="music-excerpts.js?v=${deckVersion}" defer></script><script src="lyrics.js?v=${deckVersion}" defer></script><script src="app.js?v=${deckVersion}" defer></script>
<style>
.chapter-progress::before { left: ${50 / timeline.length}%; right: ${50 / timeline.length}%; }
.chapter-progress li > bi-text :is(en-text, ko-text) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-inline: 4px; }
.chapter-decade { display: block; }
#open-contents { margin-inline-start: 8px; white-space: nowrap; }
#open-contents bi-text > * { display: inline; }
#open-contents ko-text { margin-inline-start: 5px; }
#contents-dialog [data-contents-chapter] { margin-bottom: 14px; }
@media (max-width: 999px) {
  .chapter-progress li > bi-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
}
</style></head>
<body><a class="skip-link" href="#main">Skip to content</a>
<main id="main" tabindex="-1">${deck.map((s) => `<section class="scene theme-${s.theme}${s.body.includes("focus-exhibition") ? " focus-scene" : ""}" id="${s.id}" data-group="${s.groupId || s.id}" data-title="${esc(s.title)}" data-title-ko="${esc(s.titleKo)}" data-era="${esc(s.era)}"${s.core ? ` data-chapter="${s.chapterNumber}"` : ""} aria-labelledby="scene-label-${s.id}"><span class="sr-only" id="scene-label-${s.id}">${esc(s.title)}</span><div class="scene-body">${s.body}</div><footer class="scene-source">${s.refs.length ? `<span>${b("Sources", "근거")}</span> ${sourceList(s.refs)}` : `<span>${s.id === "conclusion" ? b("Synthesis · Sources cited throughout", "종합 해석 · 각 장의 출처 참조") : b("HIP-HOP / CULTURE & AMERICA", "힙합 / 문화와 미국")}</span>`}</footer>${s.notes ? `<section class="reading-notes" aria-label="Speaker notes"><h3>${b("Speaker notes", "발표자 해설")}</h3><div class="notes-copy" lang="en">${s.notes}${s.refs.length ? `<p class="notes-refs">References: ${sourceList(s.refs)}</p>` : ""}</div></section>` : ""}</section>`).join("")}
<section id="listening-panel" class="listening-panel" aria-labelledby="track-title" tabindex="-1" hidden>
<div class="listening-layout"><div class="listening-column"><div class="listening-heading"><h2 id="track-title"></h2><p id="track-meta"></p><p id="excerpt-range"></p></div><div class="listening-copy" id="lyrics-pane" data-keep-scene><div id="lyrics-scroll" class="lyrics-scroll" tabindex="0" role="region" aria-label="English lyrics and Korean translation" hidden><ol id="lyrics-lines"></ol></div></div></div><div class="listening-video"><div id="player-slot"></div><a id="official-track" target="_blank" rel="noopener">YouTube ↗</a></div></div>
</section></main>
<footer class="deck-footer"><div class="progress-track"><div id="progress-bar"></div></div><div class="page-position"><b id="page-number">01</b><span id="page-total">/ ${deck.length}</span><a id="open-contents" href="#contents-dialog" aria-haspopup="dialog">${b("Contents", "목차")}</a><span id="page-era"></span></div><ol class="era-timeline chapter-progress" aria-label="Presentation timeline" style="grid-template-columns:repeat(${timeline.length}, minmax(0, 1fr))">${timeline.map(({ decade, chapters, title, titleKo }) =>
  `<li data-chapters="${chapters.join(" ")}"><span class="chapter-decade">${decade}s</span>${b(esc(title), titleKo)}</li>`
).join("")}</ol></footer>
<dialog id="contents-dialog" aria-labelledby="contents-title" class="contents-dialog" tabindex="-1"><h2 id="contents-title">${b("Contents", "목차")}</h2><a href="index.html" class="hub-link">${b("Presentations", "발표 자료")}</a><label class="language-setting" for="display-language">${b("Slide language","본문 언어")} <select id="display-language"><option value="both">English + 한국어</option><option value="en">English</option><option value="ko">한국어</option></select></label><section data-contents-chapter="0">${contentsLinks(introduction)}</section>${chapterContents}${contentsLinks([reference], scenes.length)}</dialog>
<dialog id="notes-dialog" aria-labelledby="notes-title" tabindex="-1"><p class="eyebrow">${b("SPEAKER NOTES", "발표자 해설")}</p><h2 id="notes-title">Speaker notes</h2><div id="notes-content" class="notes-copy" lang="en"></div></dialog>
<dialog id="lab-dialog" aria-labelledby="lab-title" tabindex="-1"><p class="eyebrow">${b("THE RHYTHM LAB", "리듬 비교실")}</p><h2 id="lab-title">${b("Rhythms across genres", "장르별 리듬 비교")}</h2><p>${b("Original synthesized examples of different rhythmic styles.", "장르별 리듬의 특징을 담은 자체 제작 합성음.")}</p><div class="rhythm-sequence">${[
  ["oldschool", "Old School", "올드 스쿨"], ["boombap", "Boom Bap", "붐뱁"],
  ["gfunk", "G-Funk", "지펑크"], ["trap", "Trap", "트랩"], ["emo", "Emo Rap", "이모 랩"],
].map(([id, en, ko]) => `<span data-beat="${id}">${b(en, ko)}</span>`).join("")}</div><p id="beat-description"></p><div class="sequencer" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i data-step="${i}"></i>`).join("")}</div><p id="beat-status" role="status"></p><p id="beat-bpm"></p></dialog>
<div id="live-status" class="sr-only" role="status" aria-live="polite"></div></body></html>`;
const transcript = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Hip-hop and American society · Speaker script</title>
<style>body{max-width:66ch;margin:auto;padding:3rem 1.3rem;color:#25271f;background:#f8f7f1;font:1.2rem/1.65 Georgia,serif}a{color:#405b3d}h1,h2{line-height:1.12}h2{margin-top:2.3em;border-top:1px solid #909687;padding-top:.65em}p{margin:1.1em 0}@media print{nav{display:none}h2{break-after:avoid}}</style>
<nav><a href="hip-hop.html">Return to the presentation</a></nav><h1>Hip-hop and American society</h1>
${scenes.map((scene, i) => `${i && scene.chapterNumber !== scenes[i-1].chapterNumber ? `<h2>${esc(scene.chapter)}</h2>` : ""}${scene.notes}`).join("\n")}</html>`;
await writeFile(new URL("../hip-hop-script.html", import.meta.url), transcript);
await writeFile(new URL("../hip-hop.html", import.meta.url), html);
const home = await readFile(new URL("./home.html", import.meta.url), "utf8");
await writeFile(new URL("../index.html", import.meta.url), home.replace("__HIP_HOP_IDS__", JSON.stringify(deck.map(s => s.id))));
await buildNickname();
const output = new URL("../_site/", import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of [
  "index.html",
  "hip-hop.html",
  "hip-hop-script.html",
  "research-notes.md",
  "nickname",
  "styles.css",
  "app.js",
  "lyrics.js",
  "music-excerpts.js",
  ".nojekyll",
  "assets",
])
  await cp(
    new URL("../" + file, import.meta.url),
    new URL("../_site/" + file, import.meta.url),
    { recursive: true },
  );
console.log(
  `Built ${deck.length} bilingual scenes, ${references.length} sources, ${credits.length} images.`,
);
