import { readFile, writeFile, mkdir } from "node:fs/promises";
import { marked } from "marked";
import { slides } from "./slides.mjs";

const file = path => new URL(path, import.meta.url);
const esc = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const readText = path => readFile(file(path), "utf8");
const data = async (path, mime) => `data:${mime};base64,${(await readFile(file(path))).toString("base64")}`;

const promptNames = { explain: "논란의 이유 설명", shape: "모양 힌트", three: "대응 3개", four: "대응 4개와 조합 지시", table: "후보 음절표와 조합 예시", review: "운영자용 이유 설명" };

function colorDecisionOutputs(table) {
  const index = table.header.findIndex(cell => cell.text === "기대되는 답변");
  if (index < 0) return;
  const binary = ["문제 있음", "문제 없음"];
  for (const row of table.rows) {
    const expected = row[index].text;
    if (!binary.includes(expected)) continue;
    for (const cell of row.slice(index + 1)) {
      if (!binary.includes(cell.text)) continue;
      const matches = cell.text === expected;
      const label = matches ? "기대와 일치" : "기대와 불일치";
      const html = `<span class="answer-${matches ? "match" : "mismatch"}">${esc(cell.text)}<span class="sr-only"> (${label})</span></span>`;
      cell.tokens = [{ type: "html", text: html, raw: html }];
    }
  }
}

function renderResults(markdown) {
  const sections = new Map();
  let id;
  for (const token of marked.lexer(markdown, {gfm:true})) {
    if (token.type === "table") colorDecisionOutputs(token);
    if (token.type === "heading" && token.depth === 2) {
      id = token.text;
      if (sections.has(id) || !slides.some(s => s.id === id)) throw Error("Unknown or duplicate result: " + id);
      sections.set(id, []);
    } else if (id) sections.get(id).push(token);
  }
  return new Map([...sections].map(([key, tokens]) => {
    const full = marked.parser(tokens, {gfm:true});
    const limit = slides.find(slide => slide.id === key).featuredRowCount;
    if (!limit) return [key, {body: full}];
    const table = tokens.find(token => token.type === "table");
    if (!table || limit >= table.rows.length) throw Error("Invalid featured row count: " + key);
    const excerpt = {...table, rows: table.rows.slice(0, limit)};
    const body = marked.parser(tokens.map(token => token === table ? excerpt : token), {gfm:true});
    return [key, {body, full}];
  }));
}

export async function buildNickname() {
  const prompts = JSON.parse(await readText("prompts.json"));
  const photos = JSON.parse(await readText("photos.json"));
  const markdown = renderResults(await readText("results.md"));
  const css = (await readText("deck.css"))
    .replace("__KO_FONT__", await data("../../assets/fonts/Pretendard-Regular.subset.woff2", "font/woff2"))
    .replace("__KO_BOLD__", await data("../../assets/fonts/Pretendard-SemiBold.subset.woff2", "font/woff2"));
  const js = await readText("deck.js");
  const license = (await readText("../../assets/fonts/Pretendard-LICENSE.txt")).replace(/[ \t]+$/gm, "");
  const images = new Map();
  for (const name of Object.keys(photos)) {
    if (!slides.some(s => s.photo === name || s.photo2 === name)) throw Error("Unused picture: "+name);
    const mime = name.endsWith(".png") ? "image/png" : "image/jpeg";
    images.set(name, await data("../../assets/nickname/"+name, mime));
  }
  function imagePlate(name) {
    const p = photos[name];
    return `<figure class="plate" data-image="${esc(name)}"><img alt="${esc(p.alt)}" src="${images.get(name)}">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}</figure>`;
  }
  const output = JSON.parse(await readText("output.json"));
  const jsonLines = Object.entries(output).map(([key, value]) => {
    const type = typeof value === "string" ? "string" : "literal";
    return `  <span class="json-key">${esc(JSON.stringify(key))}</span>: <span class="json-${type}">${esc(JSON.stringify(value))}</span>`;
  });
  const editor = `<figure class="json-editor"><figcaption>output.json</figcaption><pre><code><b>{</b>
${jsonLines.join(",\n")}
<b>}</b></code></pre></figure>`;
  const config = JSON.parse(await readText("communities.json"));
  const colorString = value => `<span class="json-string">${esc(JSON.stringify(value))}</span>`;
  const configLines = config.map(({name, sites}, index) =>
    `<span class="config-row">{ <span class="json-key">"name"</span>: ${colorString(name)}, <span class="json-key">"sites"</span>: [${sites.map(colorString).join(", ")}] }${index + 1 < config.length ? "," : ""}</span>`
  ).join("\n");
  function configEditor(queries) {
    const comments = queries.map(([label, query]) => `// ${esc(label)}: ${esc(query)}`).join("\n");
    return `<figure class="config-editor"><figcaption>communities.json</figcaption><code class="config-code">[<span class="config-lines">${configLines}</span>]</code><code class="config-comments">${comments}</code></figure>`;
  }
  const notes = [];
  const pages = slides.map((s,i) => {
    const keys = s.prompts ?? [];
    if (keys.length || s.excerpt) {
      if (!s.excerpt || !keys.some(key => prompts[key].some(([,val]) => val.includes(s.excerpt)))) throw Error("Unverified prompt: " + s.id);
    }
    const result = s.answers
      ? `<table><thead><tr><th>모델</th><th>모델 출력 전문</th></tr></thead><tbody>${s.answers.map(([model, answer]) => {
          const name = model.replace(/-(?:Instruct(?:-\d{4})?-)?Q(?:4_K_M|3_K_M|8_0|4_0)$/i, "");
          return `<tr><td>${esc(name)}</td><td>${esc(answer)}</td></tr>`;
        }).join("")}</tbody></table>`
      : markdown.get(s.id)?.body;
    if (["split","stack","terminal"].includes(s.layout) && !result) throw Error("Missing results: " + s.id);
    const source = [s.photo,s.photo2].filter(Boolean).map(name => {
      const p = photos[name];
      return p.source ? `<a href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">${esc(p.credit)}</a>` : esc(p.credit + " · " + p.sourceName);
    }).join("<br>");
    const promptNote = keys.map(key => `<h3>${esc(promptNames[key])}</h3>${prompts[key].map(([k,v]) => `<h4>${esc(k)}</h4><pre>${esc(v)}</pre>`).join("")}`).join("");
    const promptQuote = s.excerpt ? `<div class="prompt"><span>실험 프롬프트 · 발췌</span><q>${esc(s.excerpt)}</q></div>` : "";
    const inputRow = (s.inputs ?? []).map(([label,value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("");
    const queryNotes = (s.queryNotes ?? []).map(([label,value]) => `<h3>${esc(label)}</h3><p class="query-text">${esc(value)}</p>`).join("");
    const answers = s.answers ? "<h3>모델별 출력</h3>" + s.answers.map(([model, answer]) => `<h4>${esc(model)}</h4><p>${esc(answer)}</p>`).join("") : "";
    const fullTable = markdown.get(s.id)?.full;
    const tableNote = fullTable ? `<h3>10건을 모두 판정한 모델</h3>${fullTable}` : "";
    notes.push(`<article id="note-${s.id}" hidden><h2>${esc(s.title)}</h2>${s.detail ? `<p>${esc(s.detail)}</p>` : ""}<p>${[s.record && esc(s.record), source].filter(Boolean).join("<br>")}</p>${tableNote}${queryNotes}${answers}${promptNote}</article>`);
    const heading = i === 0 ? "h1" : "h2";
    const label = String(i).padStart(2,"0")+" / "+(slides.length-1);
    return `<section class="tile ${s.layout}" id="${s.id}" aria-labelledby="title-${s.id}">
      <header class="heading"><${heading} id="title-${s.id}" class="title">${esc(s.displayTitle ?? s.title)}</${heading}>${s.line ? `<p class="line">${esc(s.line)}</p>` : ""}${s.question ? `<p class="cover-question">${esc(s.question)}</p>` : ""}${inputRow ? `<dl class="case-input">${inputRow}</dl>` : ""}</header>
      <div class="exhibit${s.photo2 ? " diptych" : ""}">${s.photo ? imagePlate(s.photo) : ""}${s.photo2 ? imagePlate(s.photo2) : ""}${result ? `<div class="result" aria-label="실험 결과">${result}</div>` : ""}${s.jsonFile ? editor : ""}${s.layout === "config" ? configEditor(s.queryNotes) : ""}</div>${s.record || promptQuote ? `
      <footer>${s.record ? `<p class="record">${esc(s.record)}</p>` : ""}${promptQuote}</footer>` : ""}
      <button class="page-number" aria-label="발표 메뉴, ${label}" title="발표 메뉴 (M)">${label}</button>
    </section>`;
  });
  const toc = slides.map((s,i)=>`<li><a href="#${s.id}">${String(i).padStart(2,"0")}　${esc(s.title)}</a></li>`).join("");
  const page = `<!doctype html><html lang="ko" data-mode="deck"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#10191c"><meta name="description" content="실제 게임 화면과 검색·모델 판정 기록으로 보는 한국어 닉네임 검토 실험."><link rel="icon" href="data:,"><title>${esc(slides[0].title)}</title><style>${css}</style><script type="text/plain" id="font-license">${license}</script></head><body>
    <main id="slides" aria-label="${esc(slides[0].title)}">${pages.join("\n")}</main>
    <nav class="keyboard-tools" aria-label="슬라이드 조작"><button id="prev">이전</button><button id="next">다음</button><button id="menu-button">발표 메뉴</button></nav><span class="sr-only" role="status" id="status"></span>
    <dialog id="menu" aria-label="발표 메뉴"><div class="dialog-bar"><b>발표 메뉴</b><button data-close>닫기</button></div><div class="menu-body"><p>방향키·화면 클릭으로 이동　·　F 전체화면　·　P 발표자 노트</p><div class="commands"><button id="fullscreen">전체화면</button><button id="notes-button">이 장의 노트</button><a href="../index.html">발표 자료 목록</a></div><ol start="0">${toc}</ol></div></dialog>
    <dialog id="notes" aria-label="발표자 노트"><div class="dialog-bar"><b>발표자 노트</b><button data-close>닫기</button></div><div class="menu-body">${notes.join("\n")}</div></dialog>
    <script>${js}</script></body></html>`;
  await mkdir(file("../../nickname/"), {recursive:true});
  await writeFile(file("../../nickname/index.html"),page);
}
