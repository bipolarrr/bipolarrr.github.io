(() => {
  "use strict";
  const pane = document.querySelector("#lyrics-pane");
  const scroll = document.querySelector("#lyrics-scroll");
  const list = document.querySelector("#lyrics-lines");
  const fallback = document.querySelector("#track-reason");
  const credit = document.querySelector("#lyrics-credit");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let cues = [],
    rows = [],
    active = -1,
    offset = 0,
    seek = null,
    resumeAt = 0;

  function mask(text) {
    return String(text || "")
      .replace(
        /\b(?:motherfuck\w*|fuck\w*|cunt\w*|cock(?:s|sucker\w*)?|dick(?:s|head\w*)?|puss(?:y|ies)|bitch\w*|bullshit\w*|shit\w*|asshole\w*|bastard\w*|damn\w*|nigg(?:a|as|er|ers))\b/gi,
        (word) => word[0] + "*".repeat(word.length - 1),
      )
      .replace(
        /(?:씨발|시발|씨팔|시팔|개새끼|새끼|좆|지랄|병신|보지|자지)/g,
        (word) => word[0] + "*".repeat(Math.max(1, word.length - 1)),
      );
  }

  function reset() {
    cues = [];
    rows = [];
    active = -1;
    offset = 0;
    seek = null;
    resumeAt = 0;
    list.replaceChildren();
    credit.textContent = "";
    scroll.scrollTop = 0;
    scroll.hidden = true;
    fallback.hidden = false;
    credit.hidden = true;
    pane.classList.remove("has-lyrics");
  }

  function load(id, video, seekTo) {
    reset();
    const data = window.PRESENTATION_LYRICS?.[id];
    // Never apply timings for one recording to another video.
    if (!data || data.video !== video || !Array.isArray(data.cues))
      return false;
    offset = Number.isFinite(data.offset) ? data.offset : 0;
    cues = data.cues
      .filter(
        (cue) =>
          Number.isFinite(cue.start) &&
          cue.start >= 0 &&
          typeof cue.en === "string" &&
          (cue.end == null ||
            (Number.isFinite(cue.end) && cue.end > cue.start)),
      )
      .map((cue) => ({ ...cue, en: mask(cue.en), ko: mask(cue.ko) }))
      .sort((a, b) => a.start - b.start);
    if (!cues.some((cue) => cue.en.trim())) {
      reset();
      return false;
    }
    seek = seekTo;
    rows = cues.map((cue, index) => {
      const row = document.createElement("li");
      if (!cue.en.trim() && !cue.ko.trim()) {
        row.className = "lyric-gap";
        row.setAttribute("aria-hidden", "true");
        return row;
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = "lyric-line";
      button.dataset.cue = String(index);
      const en = document.createElement("en-text"),
        ko = document.createElement("ko-text");
      en.lang = "en";
      en.textContent = cue.en;
      ko.lang = "ko";
      ko.textContent = cue.ko;
      const label = document.createElement("span");
      label.className = "lyric-kind";
      label.textContent =
        cue.kind === "commentary"
          ? "COMMENTARY · 해설"
          : "LYRIC EXCERPT · 가사 인용";
      button.classList.toggle("is-commentary", cue.kind === "commentary");
      button.append(label, en);
      if (cue.ko) button.append(ko);
      button.addEventListener("click", () => {
        resumeAt = 0;
        seek?.(Math.max(0, cue.start + offset));
      });
      row.append(button);
      return row;
    });
    list.replaceChildren(...rows);
    credit.textContent = data.credit || "";
    credit.hidden = !data.credit;
    fallback.hidden = true;
    scroll.hidden = false;
    pane.classList.add("has-lyrics");
    return true;
  }

  function center(index) {
    if (index < 0 || performance.now() < resumeAt) return;
    const row = rows[index];
    // Scroll only the lyric pane, never the presentation's scene scroller.
    const top =
      scroll.scrollTop +
      row.getBoundingClientRect().top -
      scroll.getBoundingClientRect().top -
      scroll.clientHeight / 2 +
      row.offsetHeight / 2;
    scroll.scrollTo({
      top: Math.max(0, top),
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  }

  function update(seconds) {
    if (!Number.isFinite(seconds) || !cues.length) return;
    const time = seconds - offset;
    let low = 0,
      high = cues.length - 1,
      index = -1;
    while (low <= high) {
      const middle = (low + high) >> 1;
      if (cues[middle].start <= time) {
        index = middle;
        low = middle + 1;
      } else high = middle - 1;
    }
    if (
      index >= 0 &&
      ((cues[index].end != null && time >= cues[index].end) ||
        !cues[index].en.trim())
    )
      index = -1;
    if (index === active) {
      if (resumeAt && performance.now() >= resumeAt) {
        resumeAt = 0;
        center(active);
      }
      return;
    }
    active = index;
    rows.forEach((row, i) => {
      const button = row.firstElementChild;
      if (!button) return;
      button.classList.toggle("is-past", cues[i].start < time && i !== index);
      if (i === index) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    center(index);
  }

  const suspendFollow = () => {
    resumeAt = performance.now() + 4000;
  };
  scroll.addEventListener("wheel", suspendFollow, { passive: true });
  scroll.addEventListener("touchstart", suspendFollow, { passive: true });
  scroll.addEventListener("keydown", (event) => {
    if (
      [
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        " ",
      ].includes(event.key)
    )
      suspendFollow();
  });
  window.addEventListener("resize", () => center(active));
  window.PresentationLyrics = { load, reset, update };
})();
