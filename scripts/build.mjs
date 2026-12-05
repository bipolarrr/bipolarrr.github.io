import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { buildNickname } from "./nickname/build.mjs";
import { scenes, sources } from "./content.mjs";
import { chapters as chapterTitles } from "./slides.mjs";
import { b, esc } from "./bilingual.mjs";
const credits = JSON.parse(
  await readFile(
    new URL("../assets/images/credits.json", import.meta.url),
    "utf8",
  ),
);
const sourceMap = new Map(sources.map((s) => [s[0], s]));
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
      `<figure class="credit-item"><img src="${c.file}" alt="${esc(c.title)}" loading="lazy"><figcaption><b>${b(esc(c.title), c.caption)}</b><span>${esc(c.author)}</span><span>${external(c.source, b("Original", "원자료"))} · ${external(c.licenseUrl, c.license === "Public domain" ? b(c.license, "퍼블릭 도메인") : c.license)}</span><small>${b(`Converted to WebP, optimized and resized. Original aspect ratio and full composition retained. Adaptation license: ${c.derivativeLicense}.`, `WebP 변환·용량 최적화·크기 축소. 원본 비율·전체 구도 유지. 변형본 라이선스: ${c.derivativeLicense}.`)}</small></figcaption></figure>`,
  )
  .join("");
const bibliography = `<div class="heading"><p class="eyebrow">${b("SOURCES & CREDITS", "출처와 크레딧")}</p><h2>${b("Behind the <em>record.</em>", "기록의 근거.")}</h2><p class="lede">${b("Evidence for the history, statistics, institutions, and photographs.", "역사적 사실, 통계, 제도적 변화와 사진의 출처.")}</p></div>
<div class="source-intro"><p>${b("Connections between social conditions and music are interpretations drawn from these sources.", "사회적 조건과 음악의 관계는 아래 자료를 종합한 해석이다.")}</p><p>${b("Sources reviewed December 1–5, 2026", "자료 확인 기간 2026년 12월 1~5일")}</p></div>
<h3 class="source-subhead">${b("References", "참고문헌")}</h3><ol class="bibliography">${sources.map((s) => `<li id="source-${s[0]}"><div><span>${s[1]} · ${s[8] ? b(s[3], s[8]) : s[3]}</span>${external(s[4], b(esc(s[2]), s[7]))}</div><p>${b(s[5], s[6])}</p></li>`).join("")}</ol>
<h3 class="source-subhead">${b("Photographs & licenses", "사진과 라이선스")}</h3><p>${b("Photographers, original records, and usage terms.", "기록사진의 촬영자, 원자료와 이용 조건.")}</p><div class="credits-grid">${gallery}</div>
<h3 class="source-subhead">${b("Music & original rhythm examples", "음원과 자체 제작 리듬")}</h3><p>${b("Videos come from rights holders or official channels. Rhythm examples are original synthesized demonstrations.", "수록곡은 권리자·공식 채널의 영상이다. 장르별 리듬 예시는 자체 제작 합성음이다.")}</p><p class="font-credit">${b("Pretendard · Barlow Condensed: SIL Open Font License.", "프리텐다드 · 발로 콘덴스드: SIL 오픈 폰트 라이선스.")}</p>`;
scenes.push({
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
});
const core = scenes.filter((s) => s.core);
const appendix = scenes.filter((s) => !s.core && s.id !== "sources");
const reference = scenes.at(-1);
const chapters = new Map();
for (const scene of core) {
  if (!(scene.chapterNumber > 0)) continue;
  if (!chapters.has(scene.chapterNumber)) chapters.set(scene.chapterNumber, []);
  chapters.get(scene.chapterNumber).push(scene);
}
const number = (n) => String(n).padStart(2, "0");
const contentsLinks = (items, offset = 0) => `<div class="contents-list">${items.map((s, i) =>
  `<a href="#${s.id}" data-goto="${s.id}"><span>${number(offset + i + 1)}</span><b>${b(esc(s.title), s.titleKo)}</b><small>${esc(s.era)}</small></a>`,
).join("")}</div>`;
const introduction = core.filter((s) => s.chapterNumber === 0);
const chapterContents = [...chapters].map(([chapter, pages]) => {
  const [title, titleKo] = chapterTitles[chapter];
  return `<section data-contents-chapter="${chapter}" aria-labelledby="contents-chapter-${chapter}"><h3 id="contents-chapter-${chapter}">${b(`${number(chapter)} · ${esc(title)}`, titleKo)}</h3>${contentsLinks(pages, core.indexOf(pages[0]))}</section>`;
}).join("");
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#efefeb"><meta name="description" content="From community creativity in the Bronx to global influence: hip-hop and American society. An English presentation with Korean translations."><title>${esc(core[0].title)}</title><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="assets/fonts/BarlowCondensed-ExtraBold.ttf" as="font" type="font/ttf" crossorigin><link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="archive.css"><script src="music-excerpts.js" defer></script><script src="lyrics.js" defer></script><script src="app.js" defer></script>
<style>
.chapter-progress::before { left: ${50 / chapters.size}%; right: ${50 / chapters.size}%; }
.chapter-progress li > bi-text :is(en-text, ko-text) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-inline: 4px; }
.chapter-number { display: none; }
#open-contents { margin-inline-start: 8px; white-space: nowrap; }
#open-contents bi-text > * { display: inline; }
#open-contents ko-text { margin-inline-start: 5px; }
#contents-dialog summary { cursor: pointer; }
#contents-dialog [data-contents-chapter] { margin-bottom: 14px; }
@media (max-width: 999px) {
  .chapter-number { display: inline; }
  .chapter-progress li > bi-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
}
</style></head>
<body><a class="skip-link" href="#main">Skip to content</a>
<main id="main" tabindex="-1">${scenes.map((s) => `<section class="scene theme-${s.theme}${s.body.includes("focus-exhibition") ? " focus-scene" : ""}" id="${s.id}" data-group="${s.groupId || s.id}" data-page-index="${s.pageIndex || 1}" data-page-count="${s.pageCount || 1}" data-title="${esc(s.title)}" data-title-ko="${esc(s.titleKo)}" data-era="${esc(s.era)}" data-core="${s.core}"${s.core ? ` data-chapter="${s.chapterNumber}"` : ""} aria-labelledby="scene-label-${s.id}"><span class="sr-only" id="scene-label-${s.id}">${esc(s.title)}</span><div class="scene-body">${s.body}</div><footer class="scene-source">${s.refs.length ? `<span>${b("Sources", "근거")}</span> ${sourceList(s.refs)}` : `<span>${s.id === "conclusion" ? b("Synthesis · Sources cited throughout", "종합 해석 · 각 장의 출처 참조") : b("HIP-HOP / CULTURE & AMERICA", "힙합 / 문화와 미국")}</span>`}</footer>${s.notes ? `<section class="reading-notes" aria-label="Speaker notes"><h3>${b("Speaker notes", "발표자 해설")}</h3><div class="notes-copy" lang="en">${s.notes}${s.refs.length ? `<p class="notes-refs">References: ${sourceList(s.refs)}</p>` : ""}</div></section>` : ""}</section>`).join("")}
<section id="listening-panel" class="listening-panel" aria-labelledby="track-title" tabindex="-1" hidden>
<div class="listening-top"><p class="eyebrow">${b("LISTENING ROOM", "음악 감상")}</p><button data-back-to-scene>${b("Back", "본문으로")}</button></div>
<div class="listening-layout"><div class="listening-column"><div class="listening-heading"><h2 id="track-title"></h2><p id="track-meta"></p><p id="excerpt-range"></p></div><div class="listening-copy" id="lyrics-pane" data-keep-scene><div id="lyrics-scroll" class="lyrics-scroll" tabindex="0" role="region" aria-label="English lyrics and Korean translation" hidden><ol id="lyrics-lines"></ol></div></div></div><div class="listening-video"><div id="player-slot"></div><div id="track-choices" class="track-choices" role="group" aria-label="Track selection"></div><a id="official-track" target="_blank" rel="noopener">YouTube ↗</a></div></div>
<div class="listening-bottom"><button id="replay-excerpt">${b("Replay excerpt", "구간 다시 듣기")}</button><button class="solid" data-next-scene>${b("Next scene", "다음 장면")}</button></div></section></main>
<footer class="deck-footer"><div class="progress-track"><div id="progress-bar"></div></div><div class="page-position"><b id="page-number">01</b><span id="page-total">/ ${core.length + 1}</span><a id="open-contents" href="#contents-dialog" aria-haspopup="dialog">${b("Contents", "목차")}</a><span id="page-era"></span></div><ol class="era-timeline chapter-progress" aria-label="Presentation chapters" style="grid-template-columns:repeat(${chapters.size}, minmax(0, 1fr))">${[...chapters.keys()].map((chapter) => {
  const [title, titleKo] = chapterTitles[chapter];
  return `<li data-chapter="${chapter}" title="${esc(title)}"><span class="chapter-number" aria-hidden="true">${number(chapter)}</span>${b(esc(title), titleKo)}</li>`;
}).join("")}</ol></footer>
<dialog id="contents-dialog" aria-labelledby="contents-title" class="contents-dialog" tabindex="-1"><h2 id="contents-title">${b("Contents", "목차")}</h2><a href="index.html" class="hub-link">${b("Presentations", "발표 자료")}</a><p id="route-label"></p><section data-contents-chapter="0">${contentsLinks(introduction)}</section>${chapterContents}<div class="contents-list"><a href="#sources" data-goto="sources"><span></span><b>${b(esc(reference.title), reference.titleKo)}</b></a></div><details id="appendix-contents"><summary>${b("Appendix", "보충 자료")}</summary>${contentsLinks(appendix)}</details></dialog>
<dialog id="notes-dialog" aria-labelledby="notes-title" tabindex="-1"><p class="eyebrow">${b("SPEAKER NOTES", "발표자 해설")}</p><h2 id="notes-title">Speaker notes</h2><div id="notes-content" class="notes-copy" lang="en"></div></dialog>
<dialog id="exhibit-dialog" aria-labelledby="exhibit-title" tabindex="-1"><p class="eyebrow">${b("ARCHIVE", "아카이브")}</p><h2 id="exhibit-title"></h2><div id="exhibit-content"></div></dialog>
<dialog id="lab-dialog" aria-labelledby="lab-title" tabindex="-1"><p class="eyebrow">${b("THE RHYTHM LAB", "리듬 비교실")}</p><h2 id="lab-title">${b("Rhythms across genres", "장르별 리듬 비교")}</h2><p>${b("Original synthesized examples of different rhythmic styles.", "장르별 리듬의 특징을 담은 자체 제작 합성음.")}</p><div class="rhythm-sequence">${[
  ["oldschool", "Old School", "올드 스쿨"], ["boombap", "Boom Bap", "붐뱁"],
  ["gfunk", "G-Funk", "지펑크"], ["trap", "Trap", "트랩"], ["emo", "Emo Rap", "이모 랩"],
].map(([id, en, ko]) => `<span data-beat="${id}">${b(en, ko)}</span>`).join("")}</div><p id="beat-description"></p><div class="sequencer" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i data-step="${i}"></i>`).join("")}</div><p id="beat-status" role="status"></p><p id="beat-bpm"></p></dialog>
<div id="live-status" class="sr-only" role="status" aria-live="polite"></div></body></html>`;
await writeFile(new URL("../hip-hop.html", import.meta.url), html);
const home = await readFile(new URL("./home.html", import.meta.url), "utf8");
await writeFile(new URL("../index.html", import.meta.url), home.replace("__HIP_HOP_IDS__", JSON.stringify(scenes.map(s => s.id))));
await buildNickname();
const output = new URL("../_site/", import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of [
  "index.html",
  "hip-hop.html",
  "nickname",
  "styles.css",
  "archive.css",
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
  `Built ${scenes.length} bilingual scenes, ${sources.length} sources, ${credits.length} images.`,
);
