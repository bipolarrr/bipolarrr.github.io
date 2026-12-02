import {readFile, writeFile, mkdir} from "node:fs/promises";
import {slides} from "./slides.mjs";
const file = path => new URL(path, import.meta.url);
const esc = text => String(text).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const tag = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const data = async (path, mime) => `data:${mime};base64,${(await readFile(file(path))).toString("base64")}`;
const captions = {explain:"논란의 이유 설명",query:"검색어 생성",control:"일상 대조군 조사",binary:"이분 판정",reasons:"판정 사유 선택",screen:"비한글 표기 선별",shape:"모양 힌트",three:"자모 대응 3개",four:"자모 대응 4개와 조합 지시",table:"후보 음절표와 조합 예시"};
function board(b) {
  if (!b) return "";
  let body;
  if (b.metric) body = `<div class="big-value">${esc(b.metric)} <small>${esc(b.denominator)}</small></div><p class="unit">${esc(b.unit)}</p>`;
  if (b.quote) body = `<blockquote>“${esc(b.quote)}”</blockquote>`;
  if (b.rows) body = `<dl class="rows">${b.rows.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
  if (b.table) body = `<table aria-label="${esc(b.label)}"><thead><tr>${b.table[0].map(c=>`<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${b.table.slice(1).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  return `<aside class="proof"><p class="proof-label">${esc(b.label)}</p>${body}</aside>`;
}

export async function buildNickname() {
  const prompts = JSON.parse(await readFile(file("prompts.json")));
  const photos = JSON.parse(await readFile(file("photos.json")));
  const css = (await readFile(file("deck.css"),"utf8"))
    .replace("__KO_FONT__",await data("../../assets/fonts/Pretendard-Regular.subset.woff2","font/woff2"))
    .replace("__KO_BOLD__",await data("../../assets/fonts/Pretendard-SemiBold.subset.woff2","font/woff2"));
  const js = await readFile(file("deck.js"),"utf8");
  const license = (await readFile(file("../../assets/fonts/Pretendard-LICENSE.txt"),"utf8")).replace(/[ \t]+$/gm, "");
  const sections = [];
  const styles = new Map();
  for (const [i,s] of slides.entries()) {
    const p = photos[s.photo];
    const font = i ? "h2" : "h1";
    const recordings = s.prompts.map(key => {
      const items = prompts[key];
      return `<h3>${esc(captions[key])} · 실제 프롬프트</h3>${items.map(([label,t])=>`<h4>${esc(label)}</h4><pre>${esc(t)}</pre>`).join("")}`;
    }).join("");
    if (!s.prompts.some(k => prompts[k].some(([,t]) => t.includes(s.excerpt)))) throw Error("Unverified prompt excerpt in " + s.id);
    const info = `<div class="record-body">${recordings}<h3>실험 메모</h3><p>${esc(s.detail)}</p><p class="source">${esc(s.record)}</p><h3>사진 출처</h3><p class="source">${esc(p.alt)}<br>${tag(p.source,p.credit)} · ${p.license_url ? tag(p.license_url,p.license) : esc(p.license)}${p.modification ? " · " + esc(p.modification) : ""}</p></div>`;
    // Refer to a shared embedded image once, even when two slides use it.
    if (!styles.has(s.photo)) styles.set(s.photo,await data("../../assets/nickname/"+s.photo, s.photo.endsWith(".jpg") ? "image/jpeg" : "image/webp"));
    sections.push(`<section class="tile" id="${s.id}" data-excerpt="${esc(s.excerpt)}" aria-labelledby="t-${s.id}">
      <figure class="visual${s.fit === "contain" ? " contained" : ""}${s.board ? " with-proof" : ""}" style="--position:${s.position || "50% 50%"};background:${s.surface || "#212423"}">
        <div role="img" aria-label="${esc(p.alt)}" class="scene-image pic-${s.photo.split(".")[0]}"></div>${board(s.board)}${s.creditLine ? `<figcaption class="credit-stamp">${esc(s.creditLine)}</figcaption>` : ""}
      </figure>
      <div class="copy"><p class="topic">${esc(s.chapter)}</p><${font} class="title" id="t-${s.id}">${esc(s.title)}</${font}><p class="line">${esc(s.line)}</p></div>
      <p hidden class="print-prompt">실제 프롬프트 · “${esc(s.excerpt)}”</p>
      <details class="nojs-record"><summary>실제 프롬프트와 자료</summary>${info}</details></section>`);
  }
  const imageCss = [...styles].map(([name,uri])=>`.pic-${name.split(".")[0]}{background-image:url("${uri}")}`).join("\n");
  const toc = slides.map((s,i)=>`<li><a href="#${s.id}"><b>${String(i+1).padStart(2,"0")}</b>${esc(s.title)}</a></li>`).join("");
  const head = (title,id) => `<div class="dialog-head"><h2 id="${id}">${title}</h2><button type="button" class="quiet" data-close>닫기</button></div>`;
  const page = `<!doctype html><html lang="ko" data-mode="deck"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f7f7f1"><meta name="description" content="한국어 게임 닉네임을 검색해 운영자가 읽을 한 줄 설명을 만드는 로컬 언어 모델 실험."><link rel="icon" href="data:,"><title>닉네임 검토를 돕는 언어 모델</title><style>${css}\n${imageCss}</style><script type="text/plain" id="font-license">${license}</script></head><body>
  <div class="frame"><header><a href="../index.html" class="home-link"><span class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>발표 자료<span class="project-label">닉네임 검토 실험</span></a><div class="tools js-only"><button class="quiet" id="toc-open" aria-haspopup="dialog">목차</button><button class="quiet full" id="fullscreen" aria-label="전체화면" aria-pressed="false" title="전체화면 (F)">⛶</button></div></header>
  <main id="slides">${sections.join("\n")}</main>
  <footer class="pager js-only"><button id="prompt" class="prompt-button" aria-haspopup="dialog" title="프롬프트와 자료 열기 (P)"><span class="prompt-label">실제 프롬프트 보기</span><span class="excerpt" id="excerpt"></span></button>
  <nav class="paging" aria-label="슬라이드 이동"><span class="position"><span id="current">01</span><small> / ${slides.length}</small></span><button class="pagebtn" id="prev">이전</button><button class="pagebtn" id="next">다음</button></nav></footer></div>
  <div id="progress" class="progress" aria-hidden="true"></div><span id="status" role="status" class="sr-only"></span>
  <dialog id="contents" aria-labelledby="toc-title">${head("발표 목차","toc-title")}<div class="inside"><ol class="toc">${toc}</ol></div></dialog>
  <dialog id="record-dialog" aria-labelledby="record-title">${head("실제 프롬프트","record-title")}<div class="inside" id="record-body"></div></dialog><script>${js}</script></body></html>`;
  await mkdir(file("../../nickname/"),{recursive:true});
  await writeFile(file("../../nickname/index.html"),page);
}
