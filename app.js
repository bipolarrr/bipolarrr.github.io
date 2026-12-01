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
  const main = $("#main");
  const exhibitDialog = $("#exhibit-dialog");
  const exhibitContent = $("#exhibit-content");
  let current = 0,
    reading = false,
    route = "core",
    observer;
  let returnFocus = null;
  let exhibitTrigger = null;
  const tracks = {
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
    return scenes.filter(
      (s) => route === "all" || s.dataset.core === "true" || s.id === "sources",
    );
  }
  function setHash(id) {
    try {
      history.replaceState(null, "", `#${id}`);
    } catch {
      /* file: origins can restrict history */
    }
  }
  function status(text) {
    $("#live-status").textContent = text;
  }
  function updateNavigation() {
    const s = scenes[current],
      list = activeRoute(),
      position = list.indexOf(s);
    $("#page-number").textContent =
      position < 0 ? "＋" : String(position + 1).padStart(2, "0");
    $("#page-total").textContent =
      position < 0 ? "APPENDIX" : `/ ${list.length}`;
    $("#page-era").textContent = s.dataset.era;
    $("#progress-bar").style.width =
      `${position < 0 ? ((current + 1) / scenes.length) * 100 : ((position + 1) / list.length) * 100}%`;
    $("#previous").disabled = current === 0;
    $("#next").disabled = current === scenes.length - 1;
    $$(".contents-list [data-goto]").forEach((b) =>
      b.toggleAttribute("aria-current", b.dataset.goto === s.id),
    );
    const eraIds = [
      "bronx",
      "resistance",
      "industry",
      "dream",
      "mainstream",
      "fusion",
    ];
    const era = eraIds
      .filter((id) => scenes.findIndex((el) => el.id === id) <= current)
      .at(-1);
    $$(".era-nav button").forEach((b) =>
      b.toggleAttribute("aria-current", b.dataset.goto === era),
    );
    $("#notes-button").disabled = !$(".reading-notes", s);
    const hasTrack = Boolean($("[data-track]", s));
    setBilingual(
      $("#next"),
      !reading && !listening && hasTrack ? "Listen" : "Next",
      !reading && !listening && hasTrack ? "음악 감상" : "다음",
    );
    if (listening) $("#page-era").textContent = `${s.dataset.era} · LISTEN`;
  }
  function go(id, focus = true) {
    const index =
      typeof id === "number" ? id : scenes.findIndex((s) => s.id === id);
    if (index < 0 || index >= scenes.length) return;
    if (exhibitDialog.open) exhibitDialog.close();
    closeSlideAlbums();
    turnPage(scenes[index], index > current ? 1 : -1, () => {
      stopBeat();
      pauseTrack();
      listening = false;
      current = index;
      scenes.forEach((s, i) => s.classList.toggle("active", i === current));
    }, clearPlayer, focus);
    if (reading)
      scenes[current].scrollIntoView({ behavior: "instant", block: "start" });
    setHash(scenes[current].id);
    updateNavigation();
    status(`${current + 1}. ${scenes[current].dataset.title}`);
    if (focus && !reading) main.focus({ preventScroll: true });
  }
  function move(direction) {
    const candidates = activeRoute().map((s) => scenes.indexOf(s));
    const target =
      direction > 0
        ? candidates.find((i) => i > current)
        : candidates.filter((i) => i < current).at(-1);
    if (target !== undefined) go(target);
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
    const animations = zoomCard ? [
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
    returnFocus = document.activeElement?.closest("#presentation-tools") ? $("#presentation-tools summary") : document.activeElement;
    $(id).showModal();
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
  function openExhibit(button) {
    const scene = button.closest(".scene");
    const template = scene?.querySelector(".exhibit-template");
    if (!(template instanceof HTMLTemplateElement)) return;
    exhibitTrigger = button;
    setBilingual($("#exhibit-title"), scene.dataset.title, scene.dataset.titleKo);
    exhibitContent.replaceChildren(template.content.cloneNode(true));
    openDialog("#exhibit-dialog");
    exhibitDialog.scrollTop = 0;
  }
  function closeAlbum(button, player) {
    player.replaceChildren();
    button.setAttribute("aria-expanded", "false");
    setBilingual(button, "View album", "음반 열람");
  }
  function closeSlideAlbums(keepScene) {
    for (const button of $$('[data-album][aria-expanded="true"]', main)) {
      if (button.closest(".scene") === keepScene) continue;
      const record = button.closest(".record-entry");
      const player = record?.querySelector(".album-player");
      if (player) closeAlbum(button, player);
    }
  }
  function toggleAlbum(button) {
    const record = button.closest(".record-entry");
    const player = record?.querySelector(".album-player");
    const { album, albumTitle } = button.dataset;
    if (!player || !album.startsWith("https://embed.music.apple.com/")) return;
    if (player.querySelector("iframe")) {
      closeAlbum(button, player);
      return;
    }
    const frame = document.createElement("iframe");
    frame.title = albumTitle || "Apple Music album";
    frame.loading = "lazy";
    frame.width = "100%";
    frame.height = "450";
    frame.allow = "encrypted-media; clipboard-write; autoplay";
    frame.src = album;
    player.append(frame);
    button.setAttribute("aria-expanded", "true");
    setBilingual(button, "Hide album", "음반 닫기");
  }
  function setMode(value) {
    if (exhibitDialog.open) exhibitDialog.close();
    closeSlideAlbums();
    finishPageTurn?.();
    cancelScroll();
    stopMedia();
    listening = false;
    listeningPanel.hidden = true;
    main.classList.remove("is-listening");
    reading = value;
    document.body.classList.toggle("is-reading", reading);
    document.body.classList.toggle("is-deck", !reading);
    setBilingual(
      $("#mode-button"),
      reading ? "Present" : "Read",
      reading ? "발표" : "열람",
    );
    $("#mode-button").setAttribute("aria-pressed", String(reading));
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
              closeSlideAlbums(scene);
              if (
                exhibitDialog.open &&
                scene !== exhibitTrigger?.closest(".scene")
              )
                exhibitDialog.close();
            }
            current = index;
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
    closeSlideAlbums();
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
    $("#official-track").href = `https://www.youtube.com/watch?v=${t.video}`;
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
    $$(".lab-tabs button").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.beat === selectedBeat)),
    );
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
      master.gain.value = Number($("#volume").value);
      master.connect(audioContext.destination);
      await audioContext.resume();
      playing = true;
      step = 0;
      beatEpoch = audioContext.currentTime + 0.06;
      setBilingual($("#play-beat"), "Stop", "정지");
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
    setBilingual($("#play-beat"), "Play rhythm", "리듬 재생");
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.hasAttribute("data-close")) {
      b.closest("dialog")?.close();
      return;
    }
    if (b.hasAttribute("data-album")) {
      if (!exhibitDialog.open || exhibitDialog.contains(b)) toggleAlbum(b);
      return;
    }
    if (exhibitDialog.open) return;
    if (b.hasAttribute("data-exhibit")) {
      openExhibit(b);
      return;
    }
    if (b.dataset.goto) {
      closeDialogs();
      go(b.dataset.goto);
      return;
    }
    if (b.hasAttribute("data-next")) {
      advance();
      return;
    }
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
      if (scene) current = scenes.indexOf(scene);
      openTrack(b.dataset.track);
      return;
    }
    if (b.hasAttribute("data-lab")) {
      if (b.textContent.includes("Trap")) selectedBeat = "trap";
      updateBeat();
      openDialog("#lab-dialog");
      return;
    }
    if (b.dataset.beat) {
      const wasPlaying = playing;
      stopBeat();
      selectedBeat = b.dataset.beat;
      updateBeat();
      if (wasPlaying) playBeat();
      return;
    }
    if (b.dataset.city) {
      const cities = {
        ny: [
          "New York",
          "뉴욕",
          "Early experiments in breaks, samples, and rhyme.\nA major center for boom bap and jazz rap.",
          "브레이크, 샘플과 라임의 초기 실험. 붐뱁과 재즈 랩의 중요한 중심.",
        ],
        la: [
          "Los Angeles",
          "로스앤젤레스",
          "Gangsta rap and G-funk.\nFunk bass and synthesizer grooves.",
          "갱스터 랩과 지펑크. 펑크 베이스와 신시사이저의 그루브.",
        ],
        houston: [
          "Houston",
          "휴스턴",
          "DJ Screw’s chopped and screwed style.\nSlowed playback and repeated passages.",
          "DJ Screw의 촙드 앤 스크루드. 재생 속도를 낮추고 구간을 반복하는 제작.",
        ],
        memphis: [
          "Memphis",
          "멤피스",
          "Dark electronic textures and repeating patterns.\nThree 6 Mafia and connections to later trap.",
          "Three 6 Mafia 등 지역의 어두운 전자음과 반복적 패턴. 이후의 트랩과도 연결.",
        ],
        orleans: [
          "New Orleans",
          "뉴올리언스",
          "Bounce rhythms and audience response.\nLocal labels: No Limit and Cash Money.",
          "바운스의 빠른 리듬과 관객의 응답. No Limit·Cash Money의 지역 레이블.",
        ],
        atlanta: [
          "Atlanta",
          "애틀랜타",
          "OutKast’s genre blending · Lil Jon’s Crunk\nEarly Trap: T.I., Jeezy, Gucci Mane",
          "OutKast의 장르 혼합 · Lil Jon의 크렁크 · T.I., Jeezy, Gucci Mane의 초기 트랩.",
        ],
      };
      const [name, nameKo, desc, descKo] = cities[b.dataset.city];
      setBilingual($("#city-detail h3"), name, nameKo);
      setBilingual($("#city-detail p"), desc, descKo);
      $$(".map-cities button").forEach((el) => {
        el.classList.toggle("active", el === b);
        el.setAttribute("aria-pressed", String(el === b));
      });
    }
  });
  const presentationTools = $("#presentation-tools");
  document.addEventListener("click", (event) => {
    if (!event.target.closest("#presentation-tools") || event.target.closest("#presentation-tools button"))
      presentationTools.open = false;
  });
  $("#previous").addEventListener("click", retreat);
  $("#next").addEventListener("click", advance);
  main.addEventListener("click", (e) => {
    if (reading || transitioning || e.detail > 1 || $("dialog[open]") || presentationTools.open) return;
    if (
      e.target.closest(
        "button,a,input,select,textarea,summary,iframe,details,[data-keep-scene]",
      )
    )
      return;
    if (window.getSelection()?.toString()) return;
    advance();
  });
  $("#contents-button").addEventListener("click", () =>
    openDialog("#contents-dialog"),
  );
  $("#notes-button").addEventListener("click", openNotes);
  $("#mode-button").addEventListener("click", () => setMode(!reading));
  $("#fullscreen-button").addEventListener("click", fullscreen);
  $("#lab-button").addEventListener("click", () => {
    updateBeat();
    openDialog("#lab-dialog");
  });
  $("#play-beat").addEventListener("click", playBeat);
  $("#volume").addEventListener("input", (e) => {
    if (master && audioContext)
      master.gain.setTargetAtTime(
        Number(e.target.value),
        audioContext.currentTime,
        0.03,
      );
  });
  $("#route-select").addEventListener("change", (e) => {
    route = e.target.value;
    updateNavigation();
  });
  $$("dialog").forEach((d) => {
    d.addEventListener("close", () => {
      if (d === exhibitDialog) {
        if (d.open) return;
        exhibitContent.replaceChildren();
        exhibitTrigger?.focus({ preventScroll: true });
        exhibitTrigger = null;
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
  document.addEventListener("fullscreenchange", () => {
    setBilingual(
      $("#fullscreen-button"),
      document.fullscreenElement ? "Exit fullscreen" : "Fullscreen",
      document.fullscreenElement ? "전체화면 해제" : "전체화면",
    );
  });
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (presentationTools.open && !$("dialog[open]")) {
      if (e.key === "Escape") {
        e.preventDefault();
        presentationTools.open = false;
        $("summary", presentationTools).focus();
      }
      return;
    }
    if ($("dialog[open]")) return;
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
      openDialog("#contents-dialog");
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
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(scenes.length - 1);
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
  window.addEventListener("hashchange", () =>
    go(decodeURIComponent(location.hash.slice(1)) || "intro"),
  );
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
  $$(".map-cities button").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.classList.contains("active"))),
  );
  updateBeat();
  go(decodeURIComponent(location.hash.slice(1)) || "intro", false);
  if (!$(".scene.active")) go(0, false);
})();
