import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { buildNickname } from "./nickname/build.mjs";
import { scenes, sources } from "./content.mjs";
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
<div class="source-intro"><p>${b("Connections between social conditions and music are interpretations drawn from these sources.", "사회적 조건과 음악의 관계는 아래 자료를 종합한 해석이다.")}</p><p>${b("Accessed December 1, 2026 · Historical periods overlap", "확인일 2026년 12월 1일 · 시대 구분은 중첩된다.")}</p></div>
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
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#efefeb"><meta name="description" content="From community creativity in the Bronx to global influence: hip-hop and American society. An English presentation with Korean translations."><title>Hip-Hop: From the Streets to the Mainstream</title><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="assets/fonts/BarlowCondensed-ExtraBold.ttf" as="font" type="font/ttf" crossorigin><link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="archive.css"><script src="music-excerpts.js" defer></script><script src="lyrics.js" defer></script><script src="app.js" defer></script></head>
<body><a class="skip-link" href="#main">Skip to content</a>
<main id="main" tabindex="-1">${scenes.map((s) => `<section class="scene theme-${s.theme}${s.body.includes("focus-exhibition") ? " focus-scene" : ""}" id="${s.id}" data-group="${s.groupId || s.id}" data-page-index="${s.pageIndex || 1}" data-page-count="${s.pageCount || 1}" data-title="${esc(s.title)}" data-title-ko="${esc(s.titleKo)}" data-era="${esc(s.era)}" data-core="${s.core}" aria-labelledby="scene-label-${s.id}"><span class="sr-only" id="scene-label-${s.id}">${esc(s.title)}</span><div class="scene-body">${s.body}</div><footer class="scene-source">${s.refs.length ? `<span>${b("Sources", "근거")}</span> ${sourceList(s.refs)}` : `<span>${s.id === "conclusion" ? b("Synthesis · Sources cited throughout", "종합 해석 · 각 장의 출처 참조") : b("HIP-HOP / CULTURE & AMERICA", "힙합 / 문화와 미국")}</span>`}</footer>${s.notes ? `<details class="reading-notes"><summary>${b("Speaker notes", "발표자 해설")}</summary><div class="notes-copy" lang="en">${s.notes}${s.refs.length ? `<p class="notes-refs">References: ${sourceList(s.refs)}</p>` : ""}</div></details>` : ""}</section>`).join("")}
<section id="listening-panel" class="listening-panel" aria-labelledby="track-title" tabindex="-1" hidden>
<div class="listening-top"><p class="eyebrow">${b("LISTENING ROOM", "음악 감상")}</p><button data-back-to-scene>${b("Back", "본문으로")}</button></div>
<div class="listening-layout"><div class="listening-column"><div class="listening-heading"><h2 id="track-title"></h2><p id="track-meta"></p><p id="excerpt-range"></p></div><div class="listening-copy" id="lyrics-pane" data-keep-scene><div id="lyrics-scroll" class="lyrics-scroll" tabindex="0" role="region" aria-label="English lyrics and Korean translation" hidden><ol id="lyrics-lines"></ol></div></div></div><div class="listening-video"><div id="player-slot"></div><div id="track-choices" class="track-choices" role="group" aria-label="Track selection"></div><a id="official-track" target="_blank" rel="noopener">YouTube ↗</a></div></div>
<div class="listening-bottom"><button id="replay-excerpt">${b("Replay excerpt", "구간 다시 듣기")}</button><button class="solid" data-next-scene>${b("Next scene", "다음 장면")}</button></div></section></main>
<footer class="deck-footer"><div class="progress-track"><div id="progress-bar"></div></div><div class="page-position"><b id="page-number">01</b><span id="page-total">/ ${scenes.filter((s) => s.core).length}</span><span id="page-era">1973 — TODAY</span></div><nav class="era-nav" aria-label="Jump to a period">${[
  ["bronx", "1970"],
  ["resistance", "1980"],
  ["industry", "1990"],
  ["dream", "2000"],
  ["mainstream", "2010"],
  ["fusion", "2020"],
]
  .map(
    ([id, year]) =>
      `<button data-goto="${id}">${b(year + "s", year + "년대")}</button>`,
  )
  .join(
    "",
  )}</nav><div class="footer-controls"><details id="presentation-tools"><summary>${b("Tools", "도구")}</summary><nav aria-label="Presentation tools"><a href="index.html" class="hub-link">${b("Presentations", "발표 자료")}</a><button id="lab-button">${b("Rhythm Lab", "리듬 비교")}</button><button id="notes-button">${b("Notes", "해설")}</button><button id="mode-button" aria-pressed="false">${b("Read", "열람")}</button><button id="fullscreen-button">${b("Fullscreen", "전체화면")}</button></nav></details><button id="contents-button" aria-haspopup="dialog">${b("Contents ☰", "목차")}</button><div class="paging"><button id="previous">${b("Previous", "이전")}</button><button id="next">${b("Next", "다음")}</button></div></div></footer>
<dialog id="contents-dialog" aria-labelledby="contents-title" class="contents-dialog"><div class="dialog-top"><p class="eyebrow">${b("CONTENTS", "목차")}</p><button data-close>${b("Close ×", "닫기")}</button></div><h2 id="contents-title">${b("Contents", "목차")}</h2><div class="route-control"><label for="route-select">${b("Route", "발표 경로")}</label><select id="route-select"><option value="core">Core presentation</option><option value="all">All scenes, including appendices</option></select></div><div class="contents-list">${scenes.map((s, i) => `<button data-goto="${s.id}"><span>${String(i + 1).padStart(2, "0")}</span><b>${b(esc(s.title), s.titleKo)}</b><small>${s.core ? s.era : "APPENDIX · " + s.era}</small></button>`).join("")}</div></dialog>
<dialog id="notes-dialog" aria-labelledby="notes-title"><div class="dialog-top"><p class="eyebrow">${b("SPEAKER NOTES", "발표자 해설")}</p><button data-close>${b("Close ×", "닫기")}</button></div><h2 id="notes-title">Speaker notes</h2><div id="notes-content" class="notes-copy" lang="en"></div></dialog>
<dialog id="exhibit-dialog" aria-labelledby="exhibit-title"><div class="dialog-top exhibit-header"><p class="eyebrow">${b("ARCHIVE", "아카이브")}</p><button type="button" data-close autofocus>${b("Close ×", "닫기")}</button></div><h2 id="exhibit-title"></h2><div id="exhibit-content"></div></dialog>
<dialog id="lab-dialog" aria-labelledby="lab-title"><div class="dialog-top"><p class="eyebrow">${b("THE RHYTHM LAB", "리듬 비교실")}</p><button data-close>${b("Close ×", "닫기")}</button></div><h2 id="lab-title">${b("Rhythms across genres", "장르별 리듬 비교")}</h2><p>${b("Original synthesized examples of different rhythmic styles.", "장르별 리듬의 특징을 담은 자체 제작 합성음.")}</p><div class="lab-tabs" role="group" aria-label="Rhythm selection">${[
  ["oldschool", "Old School", "올드 스쿨"],
  ["boombap", "Boom Bap", "붐뱁"],
  ["gfunk", "G-Funk", "지펑크"],
  ["trap", "Trap", "트랩"],
  ["emo", "Emo Rap", "이모 랩"],
]
  .map(
    ([id, en, ko]) =>
      `<button data-beat="${id}" aria-pressed="${id === "oldschool"}">${b(en, ko)}</button>`,
  )
  .join(
    "",
  )}</div><p id="beat-description"></p><div class="sequencer" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i data-step="${i}"></i>`).join("")}</div><div class="lab-controls"><button id="play-beat" class="solid">${b("Play rhythm", "리듬 재생")}</button><label>${b("Volume", "음량")} <input id="volume" type="range" min="0" max="0.6" step="0.01" value="0.2"></label><span id="beat-bpm"></span></div></dialog>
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
