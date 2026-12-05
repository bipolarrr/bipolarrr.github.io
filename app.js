(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  function setBilingual(element, en, ko) {
    const primary = document.createElement("en-text");
    primary.lang = "en";
    primary.textContent = en;
    const secondary = document.createElement("ko-text");
    secondary.lang = "ko";
    secondary.textContent = ko;
    const pair = document.createElement("bi-text");
    pair.append(primary, secondary);
    element.replaceChildren(pair);
  }
  const scenes = $$(".scene");
  const coreScenes = scenes.filter((s) => s.dataset.core === "true");
  const appendixScenes = scenes.filter((s) => s.dataset.core !== "true" && s.id !== "sources");
  const reference = $("#sources");
  const appendixContents = $("#appendix-contents");
  const main = $("#main");
  const exhibitDialog = $("#exhibit-dialog");
  const exhibitContent = $("#exhibit-content");
  let current = 0,
    reading = false,
    inAppendix = false,
    route = "core",
    observer;
  let returnFocus = null;
  let exhibitScene = null;
  const tracks = {
    chiefKeefFaneto: {
      title: "Faneto",
      titleKo: "파네토",
      artist: "Chief Keef",
      year: "2014",
      yearKo: "치프 키프 · 2014년",
      video: "zwKTB_-5gtE",
    },
    blasePopIt: {
      title: "Pop It (feat. Koonta)",
      titleKo: "팝 잇 (쿤타 참여)",
      artist: "BLASÉ",
      year: "2022",
      yearKo: "블라세 · 2022년",
      video: "bmoLsbc906w",
    },
    tribe: {
      title: "Can I Kick It?",
      artist: "A Tribe Called Quest",
      year: "1990",
      video: "O3pyCGnZzYA",
      titleKo: "나도 함께해도 될까?",
    },
    migos: {
      title: "Bad and Boujee",
      artist: "Migos feat. Lil Uzi Vert",
      year: "2016",
      video: "S-sJp1FfG7Q",
      titleKo: "거칠고 호화로운",
    },
    outkast: {
      title: "Ms. Jackson",
      artist: "OutKast",
      year: "2000",
      video: "MYxAiK6VnXw",
      titleKo: "잭슨 부인",
    },
    delight: {
      title: "Rapper’s Delight",
      artist: "The Sugarhill Gang",
      year: "1979",
      video: "MyMta4RIrlg",
      titleKo: "래퍼의 기쁨",
    },
    message: {
      title: "The Message",
      artist: "Grandmaster Flash & The Furious Five",
      year: "1982",
      video: "PobrSpMwKk4",
      titleKo: "메시지",
    },
    gfunk: {
      title: "Nuthin’ but a ‘G’ Thang",
      artist: "Dr. Dre feat. Snoop Doggy Dogg",
      year: "1992 album / 1993 single",
      video: "i4B5VcoaS9s",
      titleKo: "갱스터의 방식",
      yearKo: "1992 음반 / 1993 싱글",
    },
    alright: {
      title: "Alright",
      artist: "Kendrick Lamar",
      year: "2015",
      video: "Z-48u_uWMHY",
      titleKo: "괜찮아",
    },
    peep: {
      title: "Star Shopping",
      artist: "Lil Peep",
      year: "First released in 2015",
      video: "m8QQR-wQA0I",
      titleKo: "별을 바라보며",
      yearKo: "2015 최초 공개",
    },
    lucid: {
      title: "Lucid Dreams",
      artist: "Juice WRLD",
      year: "2017 online / 2018 single",
      video: "mzB1VGEGcSU",
      titleKo: "자각몽",
      yearKo: "2017 온라인 공개 / 2018 싱글",
    },
    jesus: {
      title: "Jesus Walks",
      artist: "Kanye West",
      year: "2004",
      video: "1fpkdSfPzio",
      titleKo: "예수는 함께 걷는다",
    },
  };
  let selectedTrack, selectedExcerpt;
  let youtubeAPI,
    youtubePlayer,
    playerGeneration = 0,
    lyricTimer;
  let listening = false;
  let scrollFrame = 0;
  let transitioning = false;
  let finishPageTurn;
  const listeningPanel = $("#listening-panel");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const beats = {
    oldschool: {
      name: "Old School",
      bpm: 110,
      description:
        "110 BPM · Steady kick and snare, with a repeating short bass line: a simple pattern for dancing and call and response.",
      descriptionKo:
        "110 BPM · 규칙적인 킥과 스네어, 짧은 베이스의 반복. 춤과 관객의 응답을 위한 단순한 반복을 강조한 예시.",
    },
    boombap: {
      name: "Boom Bap",
      bpm: 90,
      description:
        "90 BPM · Contrasting kick and snare, with slightly delayed hi-hats.",
      descriptionKo: "90 BPM · 킥과 스네어의 대비, 약간 뒤로 밀린 하이햇.",
    },
    gfunk: {
      name: "G-Funk",
      bpm: 92,
      description:
        "92 BPM · A relaxed rhythm, funk-inspired bass, and high synth lines. One example, not a fixed pattern for an entire region.",
      descriptionKo:
        "92 BPM · 느긋한 리듬, 펑크를 연상시키는 베이스와 높은 신시사이저. 지역 전체를 대표하는 고정 패턴은 아니다.",
    },
    trap: {
      name: "Trap",
      bpm: 140,
      description:
        "140 BPM (70 in half-time) · Long 808-style bass, rapid hi-hats, and widely spaced snares.",
      descriptionKo:
        "140 BPM (하프타임 감각 70) · 긴 808 계열 저음과 빠른 하이햇, 드문 스네어의 대비.",
    },
    emo: {
      name: "Emo Rap",
      bpm: 80,
      description: "80 BPM · Repeated chord arpeggios and a restrained rhythm.",
      descriptionKo: "80 BPM · 반복되는 화음 아르페지오와 절제된 리듬.",
    },
  };
  let selectedBeat = "oldschool",
    audioContext,
    master,
    beatTimer,
    visualTimer,
    playing = false,
    beatEpoch = 0,
    step = 0;

  function activeRoute() {
    if (route === "all") return scenes;
    return [...(inAppendix ? appendixScenes : coreScenes), reference];
  }
  function selectScene(index) {
    current = index;
    if (scenes[index] !== reference) inAppendix = appendixScenes.includes(scenes[index]);
  }
  function setHash(id) {
    try {
      history.replaceState(null, "", `#${id}`);
    } catch {
      /* file: origins can restrict history */
    }
  }
  function sceneFromHash() {
    try {
      return decodeURIComponent(location.hash.slice(1)) || coreScenes[0].id;
    } catch {
      return coreScenes[0].id;
    }
  }
  function status(text) {
    $("#live-status").textContent = text;
  }
  function updateNavigation() {
    const s = scenes[current],
      list = activeRoute(),
      position = list.indexOf(s) + 1;
    const appendix = appendixScenes.includes(s);
    $("#page-number").textContent = String(position).padStart(2, "0");
    $("#page-total").textContent = `/ ${list.length}`;
    $("#page-era").textContent = appendix ? "APPENDIX" : s.dataset.era;
    $("#progress-bar").style.width = `${(position / list.length) * 100}%`;
    $$(".contents-list [data-goto]").forEach((link) => {
      if (link.dataset.goto === s.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    $$(".chapter-progress [data-chapter]").forEach((item) => {
      if (item.dataset.chapter === s.dataset.chapter) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
    setBilingual($("#route-label"),
      route === "all" ? "All scenes, including appendices" : inAppendix ? "Appendix" : "Core presentation",
      route === "all" ? "보충 자료를 포함한 전체 발표" : inAppendix ? "보충 자료" : "핵심 발표");
    if (listening) $("#page-era").textContent += " · LISTEN";
  }
  function go(id, focus = true) {
    const index =
      typeof id === "number" ? id : scenes.findIndex((s) => s.id === id);
    if (index < 0 || index >= scenes.length) return;
    if (exhibitDialog.open) exhibitDialog.close();
    turnPage(scenes[index], index > current ? 1 : -1, () => {
      stopBeat();
      pauseTrack();
      listening = false;
      selectScene(index);
      scenes.forEach((s, i) => s.classList.toggle("active", i === current));
    }, clearPlayer, focus);
    if (reading)
      scenes[current].scrollIntoView({ behavior: "instant", block: "start" });
    setHash(scenes[current].id);
    updateNavigation();
    status(`${$("#page-number").textContent}. ${scenes[current].dataset.title}`);
    if (focus && !reading) main.focus({ preventScroll: true });
  }
  function move(direction) {
    const list = activeRoute();
    const target = list[list.indexOf(scenes[current]) + direction];
    if (target) go(target.id);
  }
  function cancelScroll() {
    cancelAnimationFrame(scrollFrame);
  }
  function turnPage(target, direction, update, onFinish = () => {}, animate = true) {
    finishPageTurn?.();
    cancelScroll();
    const outgoing = listening ? listeningPanel : scenes[current];
    const offset = main.scrollTop;
    const shouldAnimate = animate && !reading && !reducedMotion.matches &&
      outgoing !== target && outgoing.getClientRects().length > 0;
    const zoomCard = shouldAnimate && direction > 0 &&
      outgoing.querySelector(`[data-zoom-to="${target.id}"]`);
    // Measure before hiding the outgoing scene; use the MCing label as the camera focus.
    let zoomTransform;
    if (zoomCard) {
      const label = zoomCard.querySelector("h3 en-text").getBoundingClientRect();
      const page = outgoing.getBoundingClientRect();
      const scale = Math.min(4.5, Math.max(2, main.clientWidth / zoomCard.clientWidth * 0.85));
      const x = label.left + label.width / 2 - page.left;
      const y = label.top + label.height / 2 - page.top;
      zoomTransform = `translate3d(${main.clientWidth / 2 - x * scale}px, ${main.clientHeight / 2 - y * scale}px, 0) scale(${scale})`;
    }
    if (shouldAnimate) {
      outgoing.classList.add("page-outgoing");
      outgoing.classList.toggle("page-zoom-outgoing", Boolean(zoomCard));
      outgoing.inert = true;
    }
    update();
    main.classList.toggle("is-listening", !reading && listening);
    listeningPanel.hidden = !listening && !(shouldAnimate && outgoing === listeningPanel);
    if (!reading) main.scrollTo(0, 0);
    if (!shouldAnimate) {
      onFinish();
      return;
    }
    transitioning = true;
    main.classList.add("is-page-turning");
    const options = { duration: 720, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "both" };
    // Keep a scrolled page at its visible position while it leaves the viewport.
    const previousCamera = outgoing.querySelector(".atlas-camera");
    const camera = target.querySelector(".atlas-camera");
    let animations;
    if (previousCamera && camera) {
      // Pull back between stops so the audience can follow the move across states.
      const from = previousCamera.style.transform;
      const to = camera.style.transform;
      const frames = [{ transform: from }];
      if (outgoing.id !== "south" && target.id !== "south") {
        const start = previousCamera.querySelector(".selected").transform.baseVal.getItem(0).matrix;
        const end = camera.querySelector(".selected").transform.baseVal.getItem(0).matrix;
        const view = camera.ownerSVGElement.viewBox.baseVal;
        const cityScale = new DOMMatrix(to).a;
        const distance = Math.hypot(end.e - start.e, end.f - start.f);
        const visibleWidth = view.width / cityScale;
        const midScale = Math.max(1, cityScale / Math.hypot(1, distance / visibleWidth));
        const x = view.width / 2 - (start.e + end.e) / 2 * midScale;
        const y = view.height / 2 - (start.f + end.f) / 2 * midScale;
        frames.push({ transform: `translate(${x}px, ${y}px) scale(${midScale})`, offset: 0.5 });
      }
      frames.push({ transform: to });
      const travel = { ...options, duration: 1050 };
      animations = [
        outgoing.animate([{ opacity: 0 }, { opacity: 0 }], travel),
        camera.animate(frames, travel),
        target.querySelector(".atlas-layout > :last-child").animate([
          { opacity: 0 }, { opacity: 0, offset: 0.48 }, { opacity: 1 },
        ], travel),
      ];
    } else animations = zoomCard ? [
      outgoing.animate([
        { transform: `translate3d(0, ${-offset}px, 0) scale(1)`, transformOrigin: "0 0", opacity: 1 },
        { transform: zoomTransform, transformOrigin: "0 0", opacity: 1, offset: 0.62 },
        { transform: zoomTransform, transformOrigin: "0 0", opacity: 0 },
      ], { ...options, duration: 960 }),
      target.animate([
        { transform: "scale(1.08)", opacity: 0 },
        { transform: "scale(1.08)", opacity: 0, offset: 0.45 },
        { transform: "scale(1)", opacity: 1 },
      ], { ...options, duration: 960 }),
    ] : [
      outgoing.animate([
        { transform: `translate3d(0, ${-offset}px, 0)` },
        { transform: `translate3d(${-direction * 100}%, ${-offset}px, 0)` },
      ], options),
      target.animate([
        { transform: `translate3d(${direction * 100}%, 0, 0)` },
        { transform: "translate3d(0, 0, 0)" },
      ], options),
    ];
    const finish = () => {
      if (finishPageTurn !== finish) return;
      finishPageTurn = undefined;
      animations.forEach((animation) => animation.cancel());
      outgoing.classList.remove("page-outgoing", "page-zoom-outgoing");
      outgoing.inert = false;
      main.classList.remove("is-page-turning");
      listeningPanel.hidden = !listening;
      transitioning = false;
      onFinish();
    };
    finishPageTurn = finish;
    Promise.all(animations.map((animation) => animation.finished)).then(finish, finish);
  }
  function scrollToPanel(target, onFinish = () => {}) {
    cancelScroll();
    const scroller = reading ? document.scrollingElement : main;
    const top =
      target === main
        ? 0
        : target.getBoundingClientRect().top +
          scroller.scrollTop -
          (reading
            ? 0
            : main.getBoundingClientRect().top);
    const destination = Math.max(
      0,
      Math.min(top, scroller.scrollHeight - scroller.clientHeight),
    );
    const from = scroller.scrollTop;
    if (reducedMotion.matches || Math.abs(destination - from) < 2) {
      scroller.scrollTop = destination;
      onFinish();
      return;
    }
    const started = performance.now();
    function tick(now) {
      const t = Math.min((now - started) / 720, 1);
      const easing = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      scroller.scrollTop = from + (destination - from) * easing;
      if (t < 1) scrollFrame = requestAnimationFrame(tick);
      else {
        onFinish();
      }
    }
    scrollFrame = requestAnimationFrame(tick);
  }
  function advance() {
    if (transitioning) return;
    const firstTrack = $("[data-track]", scenes[current]);
    if (!reading && !listening && firstTrack)
      openTrack(firstTrack.dataset.track);
    else move(1);
  }
  function retreat() {
    if (transitioning) return;
    if (!reading && listening) {
      turnPage(scenes[current], -1, () => {
        stopBeat();
        listening = false;
        pauseTrack();
      }, clearPlayer);
      updateNavigation();
      main.focus({ preventScroll: true });
    } else move(-1);
  }
  function openDialog(id) {
    stopBeat();
    pauseTrack();
    $$("dialog[open]").forEach((d) => d.close());
    returnFocus = document.activeElement;
    $(id).showModal();
    $(id).focus({ preventScroll: true });
  }
  function closeDialogs() {
    $$("dialog[open]").forEach((d) => d.close());
  }
  function openNotes() {
    const notes = $(".notes-copy", scenes[current]);
    if (!notes) return;
    $("#notes-title").textContent = scenes[current].dataset.title;
    $("#notes-content").innerHTML = notes.innerHTML;
    openDialog("#notes-dialog");
  }
  function openExhibit(scene = scenes[current]) {
    const template = scene?.querySelector(".exhibit-template");
    if (!(template instanceof HTMLTemplateElement)) return;
    exhibitScene = scene;
    setBilingual($("#exhibit-title"), scene.dataset.title, scene.dataset.titleKo);
    exhibitContent.replaceChildren(template.content.cloneNode(true));
    openDialog("#exhibit-dialog");
    exhibitDialog.scrollTop = 0;
  }
  function setMode(value) {
    if (exhibitDialog.open) exhibitDialog.close();
    finishPageTurn?.();
    cancelScroll();
    stopMedia();
    listening = false;
    listeningPanel.hidden = true;
    main.classList.remove("is-listening");
    reading = value;
    document.body.classList.toggle("is-reading", reading);
    document.body.classList.toggle("is-deck", !reading);
    observer?.disconnect();
    if (reading) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort(
              (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
            );
          if (visible.length) {
            const scene = visible[0].target;
            const index = scenes.indexOf(scene);
            if (index !== current) {
              if (
                exhibitDialog.open &&
                scene !== exhibitScene
              )
                exhibitDialog.close();
            }
            selectScene(index);
            updateNavigation();
            setHash(scenes[current].id);
          }
        },
        { rootMargin: "-80px 0px -60% 0px", threshold: 0 },
      );
      scenes.forEach((s) => observer.observe(s));
      scenes[current].scrollIntoView({ behavior: "instant", block: "start" });
    } else {
      window.scrollTo(0, 0);
      go(current, false);
    }
  }
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (error) {
      console.warn("Fullscreen request failed", error);
    }
  }
  function openTrack(id) {
    const t = tracks[id];
    if (!t || transitioning) return;
    closeDialogs();
    stopBeat();
    selectedTrack = t;
    selectedExcerpt = window.PRESENTATION_LYRICS[id];
    const timeLabel = (seconds) =>
      `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
    $("#excerpt-range").textContent =
      `${timeLabel(selectedExcerpt.start)}–${timeLabel(selectedExcerpt.end)} · ${selectedExcerpt.end - selectedExcerpt.start} s`;
    setBilingual($("#track-title"), t.title, t.titleKo);
    if (t.yearKo)
      setBilingual($("#track-meta"), `${t.artist} · ${t.year}`, t.yearKo);
    else $("#track-meta").textContent = `${t.artist} · ${t.year}`;
    const official = $("#official-track");
    setBilingual(official, "Open excerpt on YouTube ↗", "YouTube에서 이 구간 열기 ↗");
    official.href = `https://www.youtube.com/watch?v=${t.video}&t=${selectedExcerpt.start}s`;
    const trackIds = [
      ...new Set(
        scenes.filter((scene) => scene.dataset.group === scenes[current].dataset.group)
          .flatMap((scene) => $$("[data-track]", scene).map((b) => b.dataset.track)),
      ),
    ];
    $("#track-choices").replaceChildren(
      ...trackIds.map((trackId) => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.track = trackId;
        setBilingual(button, tracks[trackId].title, tracks[trackId].titleKo);
        button.setAttribute("aria-pressed", String(trackId === id));
        return button;
      }),
    );
    $("#track-choices").hidden = trackIds.length < 2;
    turnPage(listeningPanel, 1, () => {
      if (reading) scenes[current].after(listeningPanel);
      listeningPanel.hidden = false;
      listening = true;
      loadPlayer(id);
    });
    if (reading) scrollToPanel(listeningPanel);
    updateNavigation();
    listeningPanel.focus({ preventScroll: true });
    status(`${t.artist} — ${t.title}`);
  }
  function getYouTubeAPI() {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    if (youtubeAPI) return youtubeAPI;
    youtubeAPI = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      const script = document.createElement("script");
      const timeout = setTimeout(
        () => reject(new Error("YouTube API timeout")),
        15000,
      );
      window.onYouTubeIframeAPIReady = () => {
        clearTimeout(timeout);
        previous?.();
        resolve(window.YT);
      };
      script.src = "https://www.youtube.com/iframe_api";
      script.onerror = () => {
        clearTimeout(timeout);
        reject(new Error("YouTube API unavailable"));
      };
      document.head.append(script);
    }).catch((error) => {
      youtubeAPI = null;
      throw error;
    });
    return youtubeAPI;
  }
  function clearPlayer() {
    playerGeneration++;
    clearInterval(lyricTimer);
    lyricTimer = null;
    youtubePlayer?.destroy?.();
    youtubePlayer = null;
    window.PresentationLyrics.reset();
    $("#player-slot").replaceChildren();
  }
  function loadPlayer(id) {
    if (!selectedTrack) return;
    clearPlayer();
    const generation = playerGeneration;
    const excerpt = selectedExcerpt;
    const frame = document.createElement("iframe");
    frame.id = "youtube-player";
    const url = new URL(`https://www.youtube.com/embed/${selectedTrack.video}`);
    url.search = new URLSearchParams({
      autoplay: "0",
      cc_load_policy: "1",
      cc_lang_pref: "en",
      rel: "0",
      playsinline: "1",
      enablejsapi: "1",
      start: String(selectedExcerpt.start),
      end: String(selectedExcerpt.end),
    });
    if (/^https?:$/.test(location.protocol))
      url.searchParams.set("origin", location.origin);
    frame.src = url.href;
    frame.title = `${selectedTrack.artist} — ${selectedTrack.title} official video`;
    frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    frame.width = "960";
    frame.height = "540";
    $("#player-slot").replaceChildren(frame);
    window.PresentationLyrics.load(
      id,
      selectedTrack.video,
      (seconds) => {
        youtubePlayer?.seekTo?.(
          Math.max(excerpt.start, Math.min(seconds, excerpt.end - 0.1)),
          true,
        );
      },
    );
    // Ordinary embeds keep working even if the optional sync SDK is blocked.
    getYouTubeAPI()
      .then((YT) => {
        if (generation !== playerGeneration || !frame.isConnected) return;
        const sync = () => {
          if (generation !== playerGeneration) return;
          const seconds = youtubePlayer?.getCurrentTime?.();
          if (!Number.isFinite(seconds)) return;
          const state = youtubePlayer?.getPlayerState?.();
          if (seconds >= excerpt.end && state === 1) youtubePlayer.pauseVideo();
          if (seconds < excerpt.start - 0.5 && state === 1)
            youtubePlayer.seekTo(excerpt.start, true);
          window.PresentationLyrics.update(seconds);
        };
        youtubePlayer = new YT.Player(frame, {
          events: {
            onReady: () => {
              if (generation !== playerGeneration) return;
              sync();
              clearInterval(lyricTimer);
              lyricTimer = setInterval(sync, 120);
            },
            onError: () => {
              if (generation !== playerGeneration) return;
              setBilingual($("#official-track"), "Play this excerpt on YouTube ↗", "YouTube에서 이 구간 재생 ↗");
              status("Embedded playback unavailable. Open the excerpt on YouTube.");
            },
            onStateChange: sync,
            onPlaybackRateChange: sync,
          },
        });
      })
      .catch(() => {
        /* Playback stays available through the original iframe. */
      });
  }
  function pauseTrack() {
    const frame = $("#player-slot iframe");
    frame?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
      "https://www.youtube.com",
    );
  }
  function stopMedia() {
    stopBeat();
    clearPlayer();
  }
  function updateBeat() {
    $$(".rhythm-sequence [data-beat]").forEach((item) => {
      if (item.dataset.beat === selectedBeat) item.setAttribute("aria-current", "true");
      else item.removeAttribute("aria-current");
    });
    setBilingual(
      $("#beat-description"),
      beats[selectedBeat].description,
      beats[selectedBeat].descriptionKo,
    );
    $("#beat-bpm").textContent = `${beats[selectedBeat].bpm} BPM`;
  }
  function tone(
    freq,
    time,
    duration,
    type = "sine",
    volume = 0.35,
    endFreq = freq,
  ) {
    const osc = audioContext.createOscillator(),
      gain = audioContext.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(endFreq, 1),
      time + duration,
    );
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    osc.connect(gain);
    gain.connect(master);
    osc.start(time);
    osc.stop(time + duration + 0.02);
  }
  function noise(time, duration, frequency, volume) {
    const len = Math.ceil(audioContext.sampleRate * duration),
      buffer = audioContext.createBuffer(1, len, audioContext.sampleRate),
      data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const source = audioContext.createBufferSource(),
      filter = audioContext.createBiquadFilter(),
      gain = audioContext.createGain();
    source.buffer = buffer;
    filter.type = "highpass";
    filter.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    source.start(time);
    source.stop(time + duration);
  }
  function scheduleStep(n, time) {
    const s = n % 16,
      trap = selectedBeat === "trap",
      emo = selectedBeat === "emo";
    const kicks = trap ? [0, 6, 11] : emo ? [0, 8] : [0, 6, 8, 14];
    if (kicks.includes(s))
      tone(
        trap ? 85 : 150,
        time,
        trap ? 0.55 : 0.15,
        "sine",
        0.7,
        trap ? 40 : 45,
      );
    if ((trap || emo ? [8] : [4, 12]).includes(s)) {
      noise(time, 0.13, 900, 0.38);
      tone(180, time, 0.08, "triangle", 0.2, 110);
    }
    if (trap || s % 2 === 0) noise(time, 0.035, 6000, 0.11);
    if (trap && s === 14) {
      noise(time + 0.05, 0.025, 6000, 0.09);
      noise(time + 0.1, 0.025, 6000, 0.09);
    }
    if (selectedBeat === "oldschool" && [0, 3, 8, 10].includes(s))
      tone(
        [82.41, 98, 110, 98][Math.floor(s / 4)],
        time,
        0.16,
        "triangle",
        0.25,
      );
    if (selectedBeat === "gfunk") {
      if ([0, 3, 6, 8, 11, 14].includes(s))
        tone(
          [65.41, 77.78, 87.31, 77.78][Math.floor(s / 4)],
          time,
          0.28,
          "triangle",
          0.3,
        );
      if (s % 4 === 0)
        tone([523.25, 466.16, 392, 466.16][s / 4], time, 0.3, "sine", 0.13);
    }
    if (emo && s % 2 === 0)
      tone(
        [220, 261.63, 329.63, 261.63, 196, 246.94, 293.66, 246.94][s / 2],
        time,
        0.48,
        "triangle",
        0.21,
      );
  }
  async function playBeat() {
    if (playing) {
      stopBeat();
      return;
    }
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) throw Error("unsupported");
      audioContext = new Audio();
      master = audioContext.createGain();
      master.gain.value = 0.2;
      master.connect(audioContext.destination);
      await audioContext.resume();
      playing = true;
      step = 0;
      beatEpoch = audioContext.currentTime + 0.06;
      setBilingual($("#beat-status"), "Playing", "재생 중");
      const duration = 60 / beats[selectedBeat].bpm / 4;
      const schedule = () => {
        while (
          playing &&
          step < 64 &&
          beatEpoch + step * duration < audioContext.currentTime + 0.12
        ) {
          const swing =
            selectedBeat === "boombap" && step % 2 === 1 ? duration * 0.22 : 0;
          scheduleStep(step, beatEpoch + step * duration + swing);
          step++;
        }
        if (
          playing &&
          audioContext.currentTime > beatEpoch + 64 * duration + 0.5
        ) {
          stopBeat();
          status("Rhythm example finished");
        }
      };
      schedule();
      beatTimer = setInterval(schedule, 25);
      visualTimer = setInterval(() => {
        if (!audioContext) return;
        const n =
          Math.floor((audioContext.currentTime - beatEpoch) / duration) % 16;
        $$(".sequencer i").forEach((el, i) =>
          el.classList.toggle("on", i === n),
        );
      }, 30);
    } catch (error) {
      stopBeat();
      console.warn("Audio playback failed", error);
    }
  }
  function stopBeat() {
    playing = false;
    clearInterval(beatTimer);
    clearInterval(visualTimer);
    if (audioContext) {
      const old = audioContext;
      audioContext = null;
      old.close().catch(() => {});
    }
    $$(".sequencer i").forEach((el) => el.classList.remove("on"));
    setBilingual($("#beat-status"), "Stopped", "정지");
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("#open-contents")) {
      e.preventDefault();
      openContents();
      return;
    }
    const link = e.target.closest(".contents-list a[data-goto]");
    if (link) {
      e.preventDefault();
      closeDialogs();
      go(link.dataset.goto);
      return;
    }
    const b = e.target.closest("button");
    if (!b || exhibitDialog.open) return;
    if (b.hasAttribute("data-next-scene")) {
      if (!transitioning) move(1);
      return;
    }
    if (b.id === "replay-excerpt") {
      window.PresentationLyrics.restart();
      if (youtubePlayer?.seekTo) {
        youtubePlayer.seekTo(selectedExcerpt.start, true);
        youtubePlayer.playVideo();
      } else
        loadPlayer(
          Object.keys(tracks).find((id) => tracks[id] === selectedTrack),
        );
      return;
    }
    if (b.hasAttribute("data-back-to-scene")) {
      if (reading)
        scenes[current].scrollIntoView({
          behavior: reducedMotion.matches ? "instant" : "smooth",
        });
      else retreat();
      return;
    }
    if (b.dataset.track) {
      if (transitioning) return;
      const scene = b.closest(".scene");
      if (scene) selectScene(scenes.indexOf(scene));
      openTrack(b.dataset.track);
      return;
    }
  });
  main.addEventListener("click", (e) => {
    if (reading || transitioning || e.detail > 1 || $("dialog[open]")) return;
    if (
      e.target.closest(
        "button,a,input,select,textarea,summary,iframe,details,[data-keep-scene]",
      )
    )
      return;
    if (window.getSelection()?.toString()) return;
    advance();
  });
  $$("dialog").forEach((d) => {
    d.addEventListener("close", () => {
      if (d === exhibitDialog) {
        if (d.open) return;
        exhibitContent.replaceChildren();
        main.focus({ preventScroll: true });
        exhibitScene = null;
        return;
      }
      stopBeat();
      if (listening) listeningPanel.focus({ preventScroll: true });
      else if (returnFocus?.isConnected)
        returnFocus.focus({ preventScroll: true });
    });
    d.addEventListener("click", (e) => {
      if (e.target === d) {
        const r = d.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          d.close();
      }
    });
  });
  function toggleRoute() {
    route = route === "core" ? "all" : "core";
    appendixContents.open = route === "all" || inAppendix;
    updateNavigation();
  }
  function openContents() {
    appendixContents.open = route === "all" || inAppendix;
    openDialog("#contents-dialog");
  }
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    const dialog = $("dialog[open]");
    if (dialog) {
      if (dialog.id === "contents-dialog" && e.key.toLowerCase() === "c") {
        e.preventDefault();
        toggleRoute();
      }
      if (dialog.id === "lab-dialog") {
        if (/^[1-5]$/.test(e.key)) {
          e.preventDefault();
          const wasPlaying = playing;
          stopBeat();
          selectedBeat = Object.keys(beats)[Number(e.key) - 1];
          updateBeat();
          if (wasPlaying) playBeat();
        } else if (e.key === " ") {
          e.preventDefault();
          playBeat();
        }
      }
      return;
    }
    if (e.target.closest('input,textarea,select,[contenteditable="true"]'))
      return;
    const key = e.key.toLowerCase();
    if (key === "f") {
      e.preventDefault();
      fullscreen();
      return;
    }
    if (key === "n") {
      e.preventDefault();
      openNotes();
      return;
    }
    if (key === "m") {
      e.preventDefault();
      openContents();
      return;
    }
    if (key === "a") {
      e.preventDefault();
      openExhibit();
      return;
    }
    if (key === "l") {
      e.preventDefault();
      updateBeat();
      openDialog("#lab-dialog");
      return;
    }
    if (key === "c") {
      e.preventDefault();
      toggleRoute();
      return;
    }
    if (key === "r") {
      e.preventDefault();
      setMode(!reading);
      return;
    }
    if (reading) return;
    if (e.key === "Escape" && listening) {
      e.preventDefault();
      retreat();
      return;
    }
    if (e.target.closest("[data-keep-scene]")) return;
    if (e.key === " " && e.target.closest("button,a,summary")) return;
    if (
      [
        "ArrowRight",
        "ArrowDown",
        "PageDown",
        "ArrowLeft",
        "ArrowUp",
        "PageUp",
        " ",
        "Home",
        "End",
      ].includes(e.key)
    )
      e.preventDefault();
    if (transitioning) return;
    if (
      ["ArrowRight", "ArrowDown", "PageDown"].includes(e.key) ||
      (e.key === " " && !e.shiftKey)
    )
      advance();
    else if (
      ["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key) ||
      (e.key === " " && e.shiftKey)
    )
      retreat();
    else if (e.key === "Home") go(coreScenes[0].id);
    else if (e.key === "End") go(reference.id);
  });
  let touchStart;
  main.addEventListener(
    "touchstart",
    (e) => {
      touchStart = null;
      if ($("dialog[open]")) return;
      if (e.target.closest("button,a,input,summary,[data-keep-scene]")) return;
      touchStart = {
        x: e.changedTouches[0].clientX,
        y: e.changedTouches[0].clientY,
      };
    },
    { passive: true },
  );
  main.addEventListener(
    "touchend",
    (e) => {
      const start = touchStart;
      touchStart = null;
      if (!start || reading || $("dialog[open]")) return;
      const dx = e.changedTouches[0].clientX - start.x,
        dy = e.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.8)
        dx < 0 ? advance() : retreat();
    },
    { passive: true },
  );
  window.addEventListener("hashchange", () => go(sceneFromHash()));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopBeat();
      pauseTrack();
    }
  });
  for (const event of ["wheel", "touchstart"])
    main.addEventListener(event, cancelScroll, { passive: true });
  window.addEventListener("resize", () => {
    finishPageTurn?.();
  });
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) finishPageTurn?.();
  });
  window.addEventListener("beforeunload", stopMedia);
  document.body.classList.add("is-deck");
  updateBeat();
  go(sceneFromHash(), false);
  if (!$(".scene.active")) go(coreScenes[0].id, false);
})();
