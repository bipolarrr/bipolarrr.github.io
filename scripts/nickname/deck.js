(() => {
  const $ = (s) => document.querySelector(s);
  const slides = [...document.querySelectorAll(".tile")];
  const sheet = $("#record-dialog");
  const contents = $("#contents");
  const currentPage = $("#current");
  const excerpt = $("#excerpt");
  const home = $("#prompt");
  let active = 0;
  const pad = n => String(n).padStart(2, "0");
  function display() {
    const found = slides.findIndex(s => "#" + s.id === location.hash);
    active = Math.max(0, found);
    const slide = slides[active];
    slides.forEach((item, index) => item.classList.toggle("active", index === active));
    document.querySelectorAll(".toc a").forEach((a, index) => {
      if (index === active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    $("#prev").disabled = active === 0;
    $("#next").disabled = active === slides.length - 1;
    currentPage.textContent = pad(active + 1);
    excerpt.textContent = "“" + slide.dataset.excerpt + "”";
    $("#progress").style.width = ((active + 1) * 100 / slides.length) + "%";
    $("#status").textContent = (active + 1) + "장 · " + slide.querySelector(".title").textContent;
    document.title = slide.querySelector(".title").textContent + " | 닉네임 검토를 돕는 언어 모델";
    if (contents.open) contents.close();
    if (sheet.open) sheet.close();
    window.scrollTo(0, 0);
  }
  function go(index) {
    if (index >= 0 && index < slides.length && index !== active) location.hash = slides[index].id;
  }
  function openRecord() {
    const slide = slides[active];
    $("#record-title").textContent = slide.querySelector(".title").textContent;
    $("#record-body").replaceChildren(slide.querySelector(".record-body").cloneNode(true));
    sheet.showModal();
    sheet.scrollTop = 0;
  }
  function fullscreen() {
    const action = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    action.catch(() => { $("#status").textContent = "이 브라우저에서는 전체화면으로 전환할 수 없습니다."; });
  }
  $("#prev").addEventListener("click", () => go(active - 1));
  $("#next").addEventListener("click", () => go(active + 1));
  home.addEventListener("click", openRecord);
  $("#toc-open").addEventListener("click", () => contents.showModal());
  contents.addEventListener("click", e => { if (e.target.closest("a")) contents.close(); });
  const full = $("#fullscreen");
  if (document.fullscreenEnabled) {
    full.addEventListener("click", fullscreen);
    document.addEventListener("fullscreenchange", () => full.setAttribute("aria-pressed", String(Boolean(document.fullscreenElement))));
  } else full.hidden = true;
  document.querySelectorAll("dialog").forEach(d => {
    d.querySelector("[data-close]").addEventListener("click", () => d.close());
    d.addEventListener("click", e => { if (e.target === d && !e.target.closest(".inside,.dialog-head")) {
      const box = d.getBoundingClientRect();
      if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) d.close();
    } });
  });
  window.addEventListener("hashchange", display);
  window.addEventListener("keydown", e => {
    if (sheet.open || contents.open || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === " " && e.target.closest("button,a,summary")) return;
    if (["ArrowRight","ArrowDown","PageDown"," "].includes(e.key)) { e.preventDefault(); go(active + (e.shiftKey && e.key === " " ? -1 : 1)); }
    else if (["ArrowLeft","ArrowUp","PageUp"].includes(e.key)) { e.preventDefault(); go(active - 1); }
    else if (e.key === "Home" || e.key === "End") { e.preventDefault(); go(e.key === "Home" ? 0 : slides.length - 1); }
    else if (e.key.toLowerCase() === "p") openRecord();
    else if (e.key.toLowerCase() === "f" && document.fullscreenEnabled) fullscreen();
  });
  let start;
  const stage = $("#slides");
  stage.addEventListener("touchstart", e => {start = e.touches.length === 1 ? [e.touches[0].clientX,e.touches[0].clientY] : null;}, {passive:true});
  stage.addEventListener("touchcancel", () => {start=null;});
  stage.addEventListener("touchend", e => {
    if (!start || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - start[0], dy = e.changedTouches[0].clientY - start[1];
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) go(active + (dx < 0 ? 1 : -1));
    start = null;
  },{passive:true});
  display();
  document.documentElement.classList.add("js");
})();
