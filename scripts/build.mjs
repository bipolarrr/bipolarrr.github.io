import { readFile, writeFile, mkdir, cp } from "node:fs/promises";
import { scenes, sources } from "./content.mjs";

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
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
      `<figure class="credit-item"><img src="${c.file}" alt="${esc(c.caption)}" loading="lazy"><figcaption><b>${c.caption}</b><span>${esc(c.author)}</span><span>${external(c.source, "원자료")} · ${external(c.licenseUrl, c.license)}</span><small>${c.changes} 화면 비율에 맞춰 크롭. 변형본 라이선스: ${c.derivativeLicense}.</small></figcaption></figure>`,
  )
  .join("");
const bibliography = `<div class="heading"><p class="eyebrow">SOURCES & CREDITS</p><h2>기록의 <em>근거.</em></h2><p class="lede">역사적 사실, 통계, 제도적 변화와 사진의 출처.</p></div><div class="source-intro"><p>본문의 인과 관계 설명은 자료를 종합한 해석이다. 통계·사례의 측정 범위와 한계는 각 장면의 해설에 명시하였다.</p><p>확인일 2026.12.01 · 시대 구분은 중첩됨</p></div><h3 class="source-subhead">참고문헌</h3><ol class="bibliography">${sources.map((s) => `<li id="source-${s[0]}"><div><span>${s[1]} · ${s[3]}</span>${external(s[4], esc(s[2]))}</div><p>${s[5]}</p></li>`).join("")}</ol><h3 class="source-subhead">사진과 라이선스</h3><p>기록사진의 촬영자, 원자료와 이용 조건.</p><div class="credits-grid">${gallery}</div><h3 class="source-subhead">음원과 자체 제작 리듬</h3><p>수록곡은 권리자·공식 채널의 영상이다. 장르별 리듬 예시는 자체 제작 합성음이다.</p><p class="font-credit">Pretendard · Barlow Condensed: SIL Open Font License.</p>`;
scenes.push({
  id: "sources",
  title: "출처와 이미지 크레딧",
  chapter: "SOURCES & CREDITS",
  era: "REFERENCE",
  theme: "paper",
  core: false,
  body: bibliography,
  notes: "",
  refs: [],
});
const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#efefeb"><meta name="description" content="브롱크스의 공동체 문화에서 세계적 음악으로. 힙합의 발전과 미국 사회의 상호 영향을 살펴보는 한국어 웹 프레젠테이션."><title>Hip-Hop: From the Streets to the Mainstream</title><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="assets/fonts/BarlowCondensed-ExtraBold.ttf" as="font" type="font/ttf" crossorigin><link rel="stylesheet" href="styles.css"><script src="app.js" defer></script></head>
<body><a class="skip-link" href="#main">본문으로 이동</a><header class="site-header"><a class="masthead" href="#intro" aria-label="처음으로"><span class="brand-symbol" aria-hidden="true">///</span><span>CULTURE<br><b>& AMERICA</b></span></a><div class="header-center">HIP-HOP / A CULTURAL HISTORY</div><nav aria-label="발표 도구"><button id="lab-button">소리 비교</button><button id="notes-button">해설</button><button id="mode-button" aria-pressed="false">열람 모드</button><button id="fullscreen-button" aria-label="전체화면 전환 (F)">전체화면</button><button id="contents-button" aria-haspopup="dialog">목차 <span aria-hidden="true">☰</span></button></nav></header>
<main id="main" tabindex="-1">${scenes.map((s, i) => `<section class="scene theme-${s.theme}" id="${s.id}" data-title="${esc(s.title)}" data-era="${esc(s.era)}" data-core="${s.core}" aria-labelledby="scene-label-${s.id}"><span class="sr-only" id="scene-label-${s.id}">${esc(s.title)}</span><div class="scene-body">${s.body}</div><footer class="scene-source">${s.refs.length ? `<span>근거</span> ${sourceList(s.refs)}` : `<span>${s.id === "conclusion" ? "종합 해석 · 각 장의 출처 참조" : "HIP-HOP / CULTURE & AMERICA"}</span>`}</footer>${s.notes ? `<details class="reading-notes"><summary>해설</summary><div class="notes-copy">${s.notes}${s.refs.length ? `<p class="notes-refs">참고: ${sourceList(s.refs)}</p>` : ""}</div></details>` : ""}</section>`).join("")}<section id="listening-panel" class="listening-panel" aria-labelledby="track-title" tabindex="-1" hidden><div class="listening-top"><p class="eyebrow">LISTENING ROOM</p><button data-back-to-scene>본문으로</button></div><div class="listening-layout"><div class="listening-copy"><h2 id="track-title"></h2><p id="track-meta"></p><p id="track-reason"></p><div id="track-choices" class="track-choices" role="group" aria-label="곡 선택"></div><a id="official-track" target="_blank" rel="noopener">YouTube</a></div><div class="listening-video"><div id="player-slot"></div></div></div><div class="listening-bottom"><button class="solid" data-next-scene>다음 장면</button></div></section></main>
<footer class="deck-footer"><div class="progress-track"><div id="progress-bar"></div></div><div class="page-position"><b id="page-number">01</b><span id="page-total">/ ${scenes.filter((s) => s.core).length}</span><span id="page-era">1973 — TODAY</span></div><nav class="era-nav" aria-label="시대 바로가기"><button data-goto="bronx">1970s</button><button data-goto="resistance">1980s</button><button data-goto="industry">1990s</button><button data-goto="dream">2000s</button><button data-goto="mainstream">2010s</button><button data-goto="fusion">2020s</button></nav><div class="paging"><button id="previous" aria-label="이전 장면">이전</button><button id="next" aria-label="다음 장면">다음</button></div></footer>
<dialog id="contents-dialog" aria-labelledby="contents-title" class="contents-dialog"><div class="dialog-top"><p class="eyebrow">CONTENTS</p><button data-close aria-label="목차 닫기">닫기 ×</button></div><h2 id="contents-title">목차</h2><div class="route-control"><label for="route-select">발표 경로</label><select id="route-select"><option value="core">핵심 발표</option><option value="all">전체 자료 · 보충 포함</option></select></div><div class="contents-list">${scenes.map((s, i) => `<button data-goto="${s.id}"><span>${String(i + 1).padStart(2, "0")}</span><b>${s.title}</b><small>${s.core ? s.era : "보충 · " + s.era}</small></button>`).join("")}</div></dialog>
<dialog id="notes-dialog" aria-labelledby="notes-title"><div class="dialog-top"><p class="eyebrow">READ DEEPER</p><button data-close aria-label="해설 닫기">닫기 ×</button></div><h2 id="notes-title">해설</h2><div id="notes-content" class="notes-copy"></div></dialog>

<dialog id="lab-dialog" aria-labelledby="lab-title"><div class="dialog-top"><p class="eyebrow">THE RHYTHM LAB</p><button data-close aria-label="리듬 비교실 닫기">닫기 ×</button></div><h2 id="lab-title">장르별 리듬 비교</h2><p>장르별 리듬의 특징을 담은 <b>자체 제작 합성음</b>.</p><div class="lab-tabs" role="group" aria-label="리듬 선택"><button data-beat="oldschool" aria-pressed="true">Old School</button><button data-beat="boombap" aria-pressed="false">Boom Bap</button><button data-beat="gfunk" aria-pressed="false">G-Funk</button><button data-beat="trap" aria-pressed="false">Trap</button><button data-beat="emo" aria-pressed="false">Emo Rap</button></div><p id="beat-description"></p><div class="sequencer" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i data-step="${i}"></i>`).join("")}</div><div class="lab-controls"><button id="play-beat" class="solid">리듬 재생</button><label>음량 <input id="volume" type="range" min="0" max="0.6" step="0.01" value="0.2"></label><span id="beat-bpm"></span></div></dialog>
<div id="live-status" class="sr-only" role="status" aria-live="polite"></div></body></html>`;
await writeFile(new URL("../index.html", import.meta.url), html);
await mkdir(new URL("../_site", import.meta.url), { recursive: true });
for (const file of [
  "index.html",
  "styles.css",
  "app.js",
  ".nojekyll",
  "assets",
])
  await cp(
    new URL("../" + file, import.meta.url),
    new URL("../_site/" + file, import.meta.url),
    { recursive: true },
  );
console.log(
  `Built ${scenes.length} scenes (${scenes.filter((s) => s.core).length} core), ${sources.length} sources, ${credits.length} images.`,
);
