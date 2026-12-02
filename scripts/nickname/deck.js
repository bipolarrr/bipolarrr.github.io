(() => {
  const $ = selector => document.querySelector(selector);
  const slides = [...document.querySelectorAll(".tile")];
  const menu = $("#menu");
  const notes = $("#notes");
  let active = 0;
  function show() {
    const index = slides.findIndex(slide => "#" + slide.id === location.hash);
    active = Math.max(0, index);
    slides.forEach((slide, i) => slide.classList.toggle("active", i === active));
    const slide = slides[active];
    $("#prev").disabled = active === 0;
    $("#next").disabled = active === slides.length-1;
    $("#status").textContent = (active+1) + "장 · " + slide.querySelector(".title").textContent;
    document.title = slide.querySelector(".title").textContent + " | 닉네임 검토 실험";
    for (const dialog of [menu, notes]) if (dialog.open) dialog.close();
    window.scrollTo(0,0);
  }
  function go(n) { if (slides[n] && n !== active) location.hash = slides[n].id; }
  function openNotes() {
    if (menu.open) menu.close();
    notes.querySelectorAll("article").forEach(a => {a.hidden = a.id !== "note-" + slides[active].id;});
    notes.showModal();
    notes.scrollTop = 0;
  }
  function fullscreen() {
    if (menu.open) menu.close();
    if (!document.fullscreenEnabled) return;
    const action = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    action.catch(() => {$("#status").textContent="이 브라우저에서는 전체화면을 사용할 수 없습니다.";});
  }
  $("#fullscreen").hidden = !document.fullscreenEnabled;
  $("#fullscreen").addEventListener("click", fullscreen);
  $("#notes-button").addEventListener("click", openNotes);
  $("#menu-button").addEventListener("click", () => menu.showModal());
  $("#prev").addEventListener("click", () => go(active-1));
  $("#next").addEventListener("click", () => go(active+1));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.close()));
  document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));
  const stage = $("#slides");
  stage.addEventListener("click", event => {
    if (event.target.closest(".page-number")) {menu.showModal();return;}
    if (event.target.closest("a") || event.defaultPrevented || window.getSelection()?.toString()) return;
    const rect = slides[active].getBoundingClientRect();
    go(active + (event.clientX < rect.left + rect.width*.18 ? -1 : 1));
  });
  let start;
  stage.addEventListener("touchstart", e => {
    start = e.touches.length === 1 ? [e.touches[0].clientX,e.touches[0].clientY] : null;
  },{passive:true});
  stage.addEventListener("touchcancel",()=>{start=null;});
  stage.addEventListener("touchend", e => {
    if (!start || !e.changedTouches.length) return;
    const dx=e.changedTouches[0].clientX-start[0], dy=e.changedTouches[0].clientY-start[1];
    if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*2) {
      e.preventDefault(); go(active+(dx<0?1:-1));
    }
    start=null;
  },{passive:false});
  window.addEventListener("keydown", e => {
    if (menu.open || notes.open || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === " " && e.target.closest("button,a")) return;
    if (["ArrowRight","ArrowDown","PageDown"," "].includes(e.key)) {e.preventDefault();go(active+(e.key===" " && e.shiftKey?-1:1));}
    else if (["ArrowLeft","ArrowUp","PageUp"].includes(e.key)) {e.preventDefault();go(active-1);}
    else if (e.key==="Home" || e.key==="End") {e.preventDefault();go(e.key==="Home"?0:slides.length-1);}
    else if (e.key.toLowerCase()==="f") fullscreen();
    else if (e.key.toLowerCase()==="p") openNotes();
    else if (e.key.toLowerCase()==="m" || e.key==="?") menu.showModal();
  });
  window.addEventListener("hashchange", show);
  show();
  document.documentElement.classList.add("js");
})();
