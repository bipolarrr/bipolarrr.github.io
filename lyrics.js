(() => {
  "use strict";
  const pane = document.querySelector("#lyrics-pane");
  const scroll = document.querySelector("#lyrics-scroll");
  const list = document.querySelector("#lyrics-lines");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let cues = [],
    rows = [],
    active = -1,
    range = null,
    seek = null,
    resumeAt = 0;

  function mask(text) {
    return String(text || "")
      .replace(
        /\b(?:motherfuck\w*|fuck\w*|cunt\w*|cock(?:s|sucker\w*)?|dick(?:s|head\w*)?|puss(?:y|ies)|bitch\w*|bullshit\w*|shit\w*|asshole\w*|bastard\w*|damn\w*|nigg(?:a|as|er|ers))\b/gi,
        (word) => word[0] + "*".repeat(word.length - 1),
      )
      .replace(
        /(?:씨발|시발|씨팔|시팔|개새끼|새끼|좆|지랄|병신|(?<![가-힣])(?:보지|자지))/g,
        (word) => word[0] + "*".repeat(Math.max(1, word.length - 1)),
      );
  }

  function reset() {
    cues = [];
    rows = [];
    active = -1;
    range = null;
    seek = null;
    resumeAt = 0;
    list.replaceChildren();
    scroll.scrollTo({ top: 0, behavior: "instant" });
    scroll.hidden = true;
    showGap(true);
    pane.classList.remove("has-lyrics");
  }

  function load(id, video, seekTo) {
    reset();
    const data = window.PRESENTATION_LYRICS?.[id];
    // Never apply timings for one recording to another video.
    if (
      !data ||
      data.video !== video ||
      !Array.isArray(data.cues) ||
      !Number.isFinite(data.start) ||
      !Number.isFinite(data.end) ||
      data.end <= data.start
    )
      return false;
    range = { start: data.start, end: data.end };
    cues = data.cues
      .filter(
        (cue) =>
          cue.kind === "lyric" &&
          Number.isFinite(cue.start) &&
          cue.start >= 0 &&
          Number.isFinite(cue.end) &&
          cue.end > cue.start &&
          cue.start < range.end &&
          cue.end > range.start &&
          typeof cue.en === "string" &&
          cue.en.trim() &&
          typeof cue.ko === "string" &&
          cue.ko.trim(),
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
      button.append(en);
      if (cue.ko) button.append(ko);
      button.addEventListener("click", () => {
        resumeAt = 0;
        seek?.(Math.max(range.start, cue.start));
      });
      row.append(button);
      return row;
    });
    list.replaceChildren(...rows);
    scroll.hidden = false;
    pane.classList.add("has-lyrics");
    return true;
  }

  function showGap(empty) {
    scroll.classList.toggle("is-gap", empty);
    list.inert = empty;
    list.setAttribute("aria-hidden", String(empty));
  }

  function restart() {
    active = -1;
    resumeAt = 0;
    rows.forEach((row) => {
      row.firstElementChild?.removeAttribute("aria-current");
      row.firstElementChild?.classList.remove("is-past");
    });
    showGap(true);
    if (range) update(range.start);
    scroll.scrollTo({ top: 0, behavior: "instant" });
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
    const time = seconds;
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
      (time >= cues[index].end || time < range.start || time >= range.end)
    )
      index = -1;
    showGap(index < 0);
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
    if (event.key === " " && event.target.closest("button")) return;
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
    ) {
      // Own the scroll animation so replay can cancel it immediately.
      event.preventDefault();
      suspendFollow();
      const page = scroll.clientHeight * 0.8;
      const top =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? scroll.scrollHeight
            : scroll.scrollTop +
              {
                ArrowUp: -48,
                ArrowDown: 48,
                PageUp: -page,
                PageDown: page,
                " ": event.shiftKey ? -page : page,
              }[event.key];
      scroll.scrollTo({
        top,
        behavior: reducedMotion.matches ? "instant" : "smooth",
      });
    }
  });
  window.addEventListener("resize", () => center(active));
  window.PresentationLyrics = { load, reset, restart, update };
})();
