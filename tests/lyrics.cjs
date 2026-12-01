const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const catalog = { window: {} };
vm.runInNewContext(fs.readFileSync("music-excerpts.js", "utf8"), catalog);
const data = catalog.window.PRESENTATION_LYRICS;
assert.equal(Object.keys(data).length, 10);
for (const [id, item] of Object.entries(data)) {
  assert.equal(item.end - item.start, 20, `${id}: duration`);
  assert(
    item.cues.every(
      (c) => c.start >= item.start && c.end <= item.end && c.end > c.start,
    ),
  );
  const quote = item.cues
    .filter((c) => c.kind === "lyric")
    .map((c) => c.en)
    .join(" ");
  assert(quote.split(/\s+/).length <= 10, `${id}: brief quotation`);
  assert(item.cues.every((c) => c.en && c.ko));
}
const sdk = `window.players=[];window.YT={Player:class {
 constructor(frame,options){this.time=Number(new URL(frame.src).searchParams.get("start"))||0;this.seek=this.time;this.state=2;this.events=options.events;this.frame=frame;this.destroyed=false;window.players.push(this);setTimeout(()=>this.events.onReady({target:this}),0);}
 getCurrentTime(){return this.time;} getPlayerState(){return this.state;}
 seekTo(t){this.time=t;this.seek=t;} pauseVideo(){this.state=2;this.pauses=(this.pauses||0)+1;}
 playVideo(){this.state=1;this.events.onStateChange({data:1});}
 destroy(){this.destroyed=true;this.frame.remove();}
}};window.onYouTubeIframeAPIReady();`;
(async () => {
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
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("https://www.youtube.com/embed/**", (r) =>
      r.fulfill({ contentType: "text/html", body: "<button>Video</button>" }),
    );
    await page.route("https://www.youtube.com/iframe_api", (r) =>
      r.fulfill({ contentType: "text/javascript", body: sdk }),
    );
    await page.goto("http://127.0.0.1:4173/#resistance");
    await page.click('[data-track="message"]');
    await page.waitForFunction(
      () => window.players?.length === 1 && window.players[0].seek === 62,
    );
    const src = new URL(
      await page.locator("#player-slot iframe").getAttribute("src"),
    );
    assert.equal(src.searchParams.get("start"), "62");
    assert.equal(src.searchParams.get("end"), "82");
    assert.equal(await page.locator(".lyric-line").count(), 3);
    const setTime = async (time, state = 1) => {
      await page.evaluate(
        ({ time, state }) => {
          const p = window.players.at(-1);
          p.time = time;
          p.state = state;
        },
        { time, state },
      );
      await page.waitForTimeout(160);
    };
    await setTime(65);
    assert.equal(
      await page.locator(".lyric-line[aria-current] .lyric-kind").textContent(),
      "LYRIC EXCERPT · 가사 인용",
    );
    const mainScroll = await page.locator("main").evaluate((x) => x.scrollTop);
    await setTime(72);
    assert.equal(
      await page.locator(".lyric-line[aria-current]").getAttribute("data-cue"),
      "2",
    );
    await setTime(65, 2); // paused backwards seek must resync
    assert.equal(
      await page.locator(".lyric-line[aria-current]").getAttribute("data-cue"),
      "1",
    );
    assert.equal(
      await page.locator("main").evaluate((x) => x.scrollTop),
      mainScroll,
      "lyric scroll must not move scene",
    );
    const pair = await page
      .locator(".lyric-line:not(.is-commentary)")
      .evaluate((e) => {
        const en = e.querySelector("en-text"),
          ko = e.querySelector("ko-text");
        return {
          en: parseFloat(getComputedStyle(en).fontSize),
          ko: parseFloat(getComputedStyle(ko).fontSize),
          ef: getComputedStyle(en).fontFamily,
          kf: getComputedStyle(ko).fontFamily,
        };
      });
    assert(Math.abs(pair.ko / pair.en - 0.9) < 0.01);
    assert.equal(pair.ef, pair.kf);
    await page.locator('.lyric-line[data-cue="1"]').click();
    assert.equal(await page.evaluate(() => window.players.at(-1).seek), 64.64);
    await page.keyboard.press("ArrowDown");
    assert.equal(
      await page.locator(".scene.active").getAttribute("id"),
      "resistance",
    );
    await setTime(82.1);
    assert.equal(
      await page.evaluate(() => window.players.at(-1).state),
      2,
      "clip stops at end",
    );
    await page.click("#replay-excerpt");
    assert.equal(await page.evaluate(() => window.players.at(-1).seek), 62);
    await setTime(10);
    assert.equal(
      await page.evaluate(() => window.players.at(-1).seek),
      62,
      "outside seek returns to excerpt",
    );
    await page.screenshot({ path: "test-results/lyrics-desktop.png" });
    await page.click("#next");
    assert.equal(await page.locator("#player-slot iframe").count(), 0);
    assert(await page.evaluate(() => window.players.every((p) => p.destroyed)));
    assert.equal(await page.locator(".lyric-line").count(), 0);
    // Synthetic, original fixture: rendering, masking, empty cues, and no HTML injection.
    await page.evaluate(() => {
      window.PRESENTATION_LYRICS.tribe = {
        video: "O3pyCGnZzYA",
        start: 100,
        end: 120,
        source: "https://www.youtube.com/watch?v=O3pyCGnZzYA",
        cues: [
          {
            start: 100,
            end: 103,
            en: "An invented test phrase",
            ko: "시험 문구",
          },
          {
            start: 103,
            end: 106,
            en: "Fuck this fictional test",
            ko: "씨발 시험",
          },
          { start: 106, end: 110, en: "", ko: "" },
          {
            start: 110,
            end: 120,
            en: "<img src=x onerror=alert(1)>",
            ko: "안전한 문자",
          },
        ],
      };
      location.hash = "industry";
    });
    await page.click('[data-track="tribe"]');
    await page.waitForFunction(() => window.players.at(-1).seek === 100);
    assert(
      (await page.locator("#lyrics-lines").textContent()).includes("F***"),
    );
    assert(
      !(await page.locator("#lyrics-lines").textContent()).includes("Fuck"),
    );
    assert.equal(await page.locator("#lyrics-lines img").count(), 0);
    await setTime(107);
    assert.equal(await page.locator(".lyric-line[aria-current]").count(), 0);
    await setTime(111);
    assert.equal(
      await page.locator(".lyric-line[aria-current]").getAttribute("data-cue"),
      "3",
    );
    await page.evaluate(() => (location.hash = "resistance"));
    await page.click('[data-track="message"]');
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
    }
    await page.screenshot({ path: "test-results/lyrics-mobile.png" });
    assert.deepEqual(errors, []);
    console.log(
      "10 bounded excerpts; synchronization, seek, pause, replay, cleanup, masking, typography and responsive lyric UI passed.",
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
