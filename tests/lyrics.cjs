const { chromium } = require("playwright");
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  vm = require("node:vm");
const catalog = { window: {} };
vm.runInNewContext(fs.readFileSync("music-excerpts.js", "utf8"), catalog);
const data = catalog.window.PRESENTATION_LYRICS;
const expected = {
  myAdidas: ["Qx0huz6TiLo", 40, 70],

  migos: ["S-sJp1FfG7Q", 14, 44],
  delight: ["MyMta4RIrlg", 13, 43],
  message: ["PobrSpMwKk4", 62, 77],
  fightThePower: ["mmo3HFa2vjg", 44, 64],
  fThaPolice: ["ADdpLv3RDhA", 0, 26],
  peep: ["m8QQR-wQA0I", 23, 53],
  lucid: ["mzB1VGEGcSU", 21, 51],
  chiefKeefFaneto: ["zwKTB_-5gtE", 46, 76],
  chiefKeefDontLike: ["2WcRXJ4piHg", 0, 30],
};
const excerptOnly = new Set(["chiefKeefFaneto", "chiefKeefDontLike", "myAdidas", "fThaPolice"]);
const numberedRecordings = new Set(["delight", "message", "fightThePower", "fThaPolice", "chiefKeefDontLike"]);
function checkMetadata(id) {
  const item = data[id];
  assert(item, `${id}: missing excerpt metadata`);
  if (expected[id]) assert.deepEqual([item.video, item.start, item.end], expected[id]);
  assert.match(item.video, /^[\w-]{11}$/);
  assert(Number.isInteger(item.start) && item.start >= 0 && Number.isInteger(item.end) && item.end > item.start);
  assert(Array.isArray(item.cues), `${id}: missing cue list`);
  if (excerptOnly.has(id)) assert.equal(item.cues.length, 0, `${id}: excerpt only`);
  else if (expected[id]) assert(item.cues.length > 1, `${id}: missing bilingual lyrics`);
  item.cues.forEach((c, i) => {
    assert(
      c.start < item.end &&
        c.end > item.start &&
        c.end > c.start &&
        c.start >= 0,
    );
    assert(c.kind === "lyric" && c.en && c.ko && c.timing);
    if (i)
      assert(
        c.start >= item.cues[i - 1].end,
        `${id}: disjoint chronological cues`,
      );
  });
}
const sdk = `window.players=[];window.YT={Player:class {
 constructor(frame,options){this.time=Number(new URL(frame.src).searchParams.get("start"))||0;this.seek=this.time;this.state=2;this.events=options.events;this.frame=frame;this.destroyed=false;window.players.push(this);setTimeout(()=>this.events.onReady({target:this}),0);}
 getCurrentTime(){this.sampled=true;return this.time;} getPlayerState(){return this.state;}
 seekTo(t){this.time=t;this.seek=t;} pauseVideo(){this.state=2;this.pauses=(this.pauses||0)+1;}
 playVideo(){this.state=1;this.events.onStateChange({data:1});}
 destroy(){this.destroyed=true;this.frame.remove();}
}};window.onYouTubeIframeAPIReady();`;
(async () => {
  fs.mkdirSync("test-results", { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    executablePath:
      process.env.BROWSER_PATH || "/run/current-system/sw/bin/brave",
    args: ["--no-sandbox", "--mute-audio"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const errors = [],
      report = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("https://www.youtube.com/embed/**", (r) =>
      r.fulfill({ contentType: "text/html", body: "<button>Video</button>" }),
    );
    await page.route("https://www.youtube.com/iframe_api", (r) =>
      r.fulfill({ contentType: "text/javascript", body: sdk }),
    );
    await page.goto(new URL("hip-hop.html", process.env.TEST_URL || "http://127.0.0.1:4173").href);
    const trackIds = await page.locator(".scene [data-track]").evaluateAll(
      (buttons) => [...new Set(buttons.map((button) => button.dataset.track))],
    );
    assert.deepEqual([...trackIds].sort(), Object.keys(expected).sort(), "Exercise every selected recording");
    Object.keys(expected).forEach(checkMetadata);
    const lines = page.locator("#lyrics-lines .lyric-line"),
      active = page.locator(".lyric-line[aria-current]");
    const open = async (id) => {
      const before = await page.evaluate(() => window.players?.length || 0);
      const scene = await page.evaluate((id) => {
        const scene = document
          .querySelector(`.scene [data-track="${id}"]`)
          .closest(".scene");
        location.hash = scene.id;
        return scene.id;
      }, id);
      await page.waitForFunction(
        (scene) => document.querySelector(".scene.active")?.id === scene,
        scene,
      );
      if (!numberedRecordings.has(id))
        await page.click(`#${scene} .track[data-track="${id}"]`);
      await page.waitForFunction(
        (before) =>
          window.players?.length > before && window.players.at(-1).sampled,
        before,
      );
    };
    const setTime = async (time, state = 1) => {
      await page.evaluate(
        ({ time, state }) => {
          const p = window.players.at(-1);
          p.time = time;
          p.state = state;
          p.sampled = false;
        },
        { time, state },
      );
      await page.waitForFunction(() => window.players.at(-1).sampled);
    };
    for (const id of Object.keys(expected)) {
      const item = data[id];
      await open(id);
      const src = new URL(
        await page.locator("#player-slot iframe").getAttribute("src"),
      );
      assert.equal(src.pathname, `/embed/${item.video}`);
      assert.equal(Number(src.searchParams.get("start")), item.start);
      assert.equal(Number(src.searchParams.get("end")), item.end);
      assert.equal(src.searchParams.get("autoplay"), numberedRecordings.has(id) ? "1" : "0", id);
      assert.match(
        await page.locator("#excerpt-range").textContent(),
        new RegExp(` · ${item.end - item.start} s$`),
      );
      assert.equal(
        await lines.count(),
        item.cues.length,
        `${id}: no stale rows`,
      );
      assert.equal(
        await page
          .locator(
            "#track-reason, #lyrics-credit, #excerpt-source, .educational-use, .lyric-kind, .is-commentary",
          )
          .count(),
        0,
      );
      assert.equal(
        await page.locator("#lyrics-pane p, #lyrics-pane a").count(),
        0,
      );
      assert(
        await page.evaluate(() =>
          window.players.slice(0, -1).every((p) => p.destroyed),
        ),
      );
      if (!item.cues.length) {
        assert(await page.locator("#lyrics-scroll").isHidden());
      }
      const top = await page.locator("main").evaluate((e) => e.scrollTop);
      for (const [i, cue] of item.cues.entries()) {
        await setTime(Math.max(item.start, cue.start) + 0.01);
        assert.equal(
          await active.getAttribute("data-cue"),
          String(i),
          `${id}: cue ${i}`,
        );
        assert.equal(
          await lines.nth(i).locator("ko-text").textContent(),
          cue.ko,
        );
        assert(await lines.nth(i).isVisible());
        const en = await lines.nth(i).locator("en-text").textContent();
        assert(
          !/\b(?:fuck\w*|shit\w*|bitch\w*|nigg(?:a|as|er|ers))\b/i.test(en),
        );
      }
      if (item.cues.length) {
        let end = item.start;
        for (const cue of [...item.cues, { start: item.end, end: item.end }]) {
          if (cue.start > end) {
            await setTime((end + cue.start) / 2, 2);
            assert.equal(await active.count(), 0);
            assert.equal(await lines.first().isVisible(), numberedRecordings.has(id), `${id}: lyrics during gap`);
          }
          end = cue.end;
        }
        const firstStart = Math.max(item.start, item.cues[0].start);
        await setTime(firstStart + 0.01, 2);
        assert.equal(await active.getAttribute("data-cue"), "0", `${id}: paused backward seek`);
        await lines.first().click();
        assert.equal(await page.evaluate(() => window.players.at(-1).seek), firstStart);
        await page.keyboard.press("ArrowDown");
        assert.equal(await page.locator("main").evaluate((e) => e.scrollTop), top, "lyrics must not scroll scene");
      }
      await setTime(item.end + 0.1);
      assert.equal(
        await page.evaluate(() => window.players.at(-1).state),
        2,
        `${id}: stop at end`,
      );
      assert.equal(await lines.first().isVisible(), numberedRecordings.has(id) && item.cues.length > 0);
      if (item.start) {
        await setTime(0);
        assert.equal(
          await page.evaluate(() => window.players.at(-1).seek),
          item.start,
        );
      }
      report.push({
        id,
        video: item.video,
        start: item.start,
        end: item.end,
        cues: item.cues.length,
      });
    }
    await page.keyboard.press("Escape");
    await open("fightThePower");
    await page.frameLocator("#player-slot iframe").locator("button").click();
    await page.evaluate(() => window.players.at(-1).events.onError({ data: 150 }));
    assert(await lines.last().isVisible(), "The numbered listening slide keeps the lyrics visible when embedding fails");
    assert(await page.locator("#official-track").evaluate(el => el === document.activeElement));
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator(".scene.active").getAttribute("id"), "gangsta-rap-and-policing");
    assert.equal(await page.locator("#player-slot iframe").count(), 0);
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator(".scene.active").getAttribute("id"), "f-tha-police");
    assert.equal(await page.locator("#player-slot iframe").count(), 1);
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator(".scene.active").getAttribute("id"), "when-street-stories-sell");
    assert.equal(await page.locator("#player-slot iframe").count(), 0);
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator(".scene.active").getAttribute("id"), "wearing-the-music");
    await open("delight");
    await page
      .locator("#lyrics-scroll")
      .dispatchEvent("wheel", { deltaY: -100 });
    await page.locator("#lyrics-scroll").evaluate((e) => (e.scrollTop = 0));
    await setTime(data.delight.cues.at(-1).start + 0.1);
    assert.equal(
      await page.locator("#lyrics-scroll").evaluate((e) => e.scrollTop),
      0,
    );
    await page.waitForFunction(
      () => document.querySelector("#lyrics-scroll").scrollTop > 0,
      null,
      { timeout: 6000 },
    );
    for (const [id, video] of [
      ["message", "wrong-video"],
      ["missing", "missing"],
    ]) {
      assert.equal(
        await page.evaluate(
          ([id, video]) => window.PresentationLyrics.load(id, video),
          [id, video],
        ),
        false,
      );
      assert.equal(await lines.count(), 0);
    }
    // Original fixture: masks, clipped boundaries, empty text, and HTML escaping.
    await page.evaluate(() => {
      window.PRESENTATION_LYRICS.peep = {
        video: "m8QQR-wQA0I",
        start: 100,
        end: 137,
        cues: [
          {
            start: 98,
            end: 99,
            kind: "lyric",
            en: "Outside before",
            ko: "구간 앞",
          },
          {
            start: 99,
            end: 103,
            kind: "lyric",
            en: "First fixture",
            ko: "첫 시험 문구",
          },
          {
            start: 103,
            end: 106,
            kind: "lyric",
            en: "Fuck this fictional test",
            ko: "씨발 시험",
          },
          { start: 106, end: 110, kind: "lyric", en: "", ko: "" },
          {
            start: 110,
            end: 140,
            kind: "lyric",
            en: "<img src=x onerror=alert(1)>",
            ko: "안전한 문자",
          },
          {
            start: 140,
            end: 145,
            kind: "lyric",
            en: "Outside after",
            ko: "구간 뒤",
          },
        ],
      };
    });
    await open("peep");
    assert.match(
      await page.locator("#excerpt-range").textContent(),
      / · 37 s$/,
    );
    assert.deepEqual(await lines.locator("en-text").allTextContents(), [
      "First fixture",
      "F*** this fictional test",
      "<img src=x onerror=alert(1)>",
    ]);
    assert.equal(
      await lines.nth(1).locator("ko-text").textContent(),
      "씨* 시험",
    );
    assert.equal(await page.locator("#lyrics-lines img").count(), 0);
    await lines.first().click();
    assert.equal(await page.evaluate(() => window.players.at(-1).seek), 100);
    await setTime(108);
    assert.equal(await lines.first().isVisible(), false);
    await setTime(111);
    assert.equal(await active.getAttribute("data-cue"), "2");
    await setTime(137.1);
    assert.equal(await active.count(), 0);
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator("#player-slot iframe").count(), 0);
    assert.equal(await lines.count(), 0);
    assert(await page.evaluate(() => window.players.every((p) => p.destroyed)));
    await open("delight");
    await setTime(data.delight.cues[2].start + 0.1);
    for (const viewport of [
      { width: 1440, height: 900 },
      { width: 1366, height: 768 },
      { width: 1280, height: 720 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);
      const metrics = await page.locator("#listening-panel").evaluate((e) => ({
        h: e.scrollHeight,
        available: document.querySelector("main").clientHeight,
        wide: document.querySelector("main").scrollWidth > innerWidth,
      }));
      assert(!metrics.wide);
      if (viewport.width >= 1000)
        assert(
          metrics.h <= metrics.available + 2,
          JSON.stringify({ viewport, ...metrics }),
        );
      const pair = await active.evaluate((e) => {
        const en = e.querySelector("en-text"),
          ko = e.querySelector("ko-text");
        return {
          en: parseFloat(getComputedStyle(en).fontSize),
          ko: parseFloat(getComputedStyle(ko).fontSize),
          ef: getComputedStyle(en).fontFamily,
          kf: getComputedStyle(ko).fontFamily,
          above: ko.offsetTop >= en.offsetTop + en.offsetHeight - 1,
        };
      });
      assert(pair.en >= 22 && pair.ko >= 19 && pair.ko < pair.en && pair.above);
      assert.equal(pair.ef, pair.kf);
      await page.screenshot({
        path: `test-results/lyrics-${viewport.width}.png`,
      });
    }
    assert.deepEqual(errors, []);
    fs.writeFileSync(
      "test-results/lyrics-report.json",
      JSON.stringify(
        { mode: "mock API; not audio verification", tracks: report },
        null,
        2,
      ),
    );
    console.log(
      `${trackIds.length} tracks passed: excerpt-only playback, lyrics, bounds, gaps, seeks, switching, cleanup, masks, manual follow, and bilingual layout (mock API).`,
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
