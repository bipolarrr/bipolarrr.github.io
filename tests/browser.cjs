const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const path = require("node:path");
const base = process.env.TEST_URL || "http://127.0.0.1:4173";

(async () => {
  const { scenes: core, timeline } = await import("../scripts/content.mjs");
  const { chapters } = await import("../scripts/slides.mjs");
  fs.mkdirSync("test-results/story-final", { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    executablePath:
      process.env.BROWSER_PATH || "/run/current-system/sw/bin/brave",
    args: ["--no-sandbox", "--mute-audio"],
  });
  const errors = [],
    requests = [],
    results = { layouts: [], functional: [] };
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (r) => requests.push(r.url()));
  await page.goto(new URL("hip-hop.html", base).href);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.title(), core[0].title);
  const ids = await page
    .locator(".scene")
    .evaluateAll((els) => els.map((e) => e.id));
  assert.deepEqual(ids, [...core.map((scene) => scene.id), "sources"]);
  const pageTotal = `/ ${ids.length}`;
  assert.equal(await page.locator("main").evaluate(el => el.getBoundingClientRect().top), 0);
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "intro");
  assert.equal(await page.locator("iframe").count(), 0);
  const chapterNumbers = chapters.slice(1).map((_, index) => index + 1);
  const eraItems = page.locator(".chapter-progress > li[data-chapters]");
  const currentEra = page.locator(".chapter-progress [aria-current=step]");
  assert.deepEqual(await eraItems.locator("en-text").allTextContents(), timeline.map(({ title }) => title));
  assert.deepEqual(await eraItems.locator("ko-text").allTextContents(), timeline.map(({ titleKo }) => titleKo));
  assert.equal(await page.locator(".chapter-progress :is(a, button, [tabindex], [role=button])").count(), 0);
  assert(
    requests.every((u) => u.startsWith(base)),
    "Unexpected remote asset on startup",
  );
  await page.route("https://www.youtube.com/embed/**", (r) =>
    r.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<p>Isolated player transport test</p>",
    }),
  );
  await page.route("https://www.youtube.com/iframe_api", (r) => r.abort());
  for (const viewport of [
    { width: 1920, height: 1080 },
    { width: 1600, height: 900 },
    { width: 1440, height: 900 },
    { width: 1366, height: 768 },
    { width: 1280, height: 720 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    if (viewport.width === 390) {
      const labels = eraItems.locator(".chapter-decade:visible");
      assert.deepEqual(await labels.allTextContents(), timeline.map(({ decade }) => `${decade}s`));
      assert(await labels.evaluateAll((items) => items.every((item) => parseFloat(getComputedStyle(item).fontSize) >= 14)));
      await page.locator("#open-contents").click();
      assert(await page.locator("#contents-dialog").isVisible());
      await page.keyboard.press("Escape");
    }
    for (const id of ids) {
      await page.evaluate((id) => {
        location.hash = id;
      }, id);
      await page.waitForFunction(
        (id) => document.querySelector(".scene.active")?.id === id,
        id,
      );
      const metrics = await page.evaluate(async () => {
        const s = document.querySelector(".scene.active"),
          m = document.querySelector("main");
        const pictures = [...s.querySelectorAll(".ex-photo img")];
        await Promise.all(pictures.map(async img => {
          img.loading = "eager";
          await img.decode();
        }));
        return {
          smallBody: [...s.querySelectorAll(".focus-copy p en-text, .focus-copy p ko-text")]
            .filter((text) => text.getClientRects().length && !text.closest(".track, .record-link, .chart-note"))
            .filter((text) => parseFloat(getComputedStyle(text).fontSize) < (text.tagName === "KO-TEXT" ? 22 : (innerWidth < 1000 ? 27 : 28)))
            .map((text) => ({ text: text.textContent, size: getComputedStyle(text).fontSize })),
          distorted: pictures.filter(img => {
            const r = img.getBoundingClientRect();
            return Math.abs((r.width / r.height) / (img.naturalWidth / img.naturalHeight) - 1) > .01;
          }).map(img => img.src),
          horizontal:
            Math.max(document.documentElement.scrollWidth, m.scrollWidth) >
            innerWidth + 1,
          vertical: s.scrollHeight > m.clientHeight + 2,
          height: s.scrollHeight,
          available: m.clientHeight,
          broken: [...s.querySelectorAll("img")]
            .filter((i) => i.complete && i.naturalWidth === 0)
            .map((i) => i.src),
        };
      });
      assert(
        !metrics.horizontal,
        `${id} overflows horizontally at ${viewport.width}`,
      );
      assert.equal(metrics.broken.length, 0, `${id}: broken images`);
      assert.deepEqual(metrics.distorted, [], `${id}: photo aspect ratio at ${viewport.width}`);
      assert.deepEqual(metrics.smallBody, [], `${id}: readable bilingual body size at ${viewport.width}`);
      if (viewport.width >= 1000 && id !== "sources")
        assert(
          !metrics.vertical,
          `${id} overflows the presentation viewport at ${viewport.width}`,
        );
      results.layouts.push({ width: viewport.width, id, ...metrics });
      if (viewport.width === 1440) {
        const number = String(ids.indexOf(id) + 1).padStart(2, "0");
        await page.screenshot({ path: `test-results/story-final/${number}-${id}.png` });
      }
      if (viewport.width === 390 &&
          ["intro", "neighborhood-party", "atlanta-streams", "conclusion", "why-i-like-hip-hop", "sources"].includes(id))
        await page.screenshot({
          path: `test-results/${id}-${viewport.width}.png`,
        });
    }
  }
  fs.writeFileSync(
    "test-results/layout-report.json",
    JSON.stringify(results.layouts, null, 2),
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.keyboard.press("End");
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "sources");
  for (const drawer of await page.locator("#sources .reference-drawer").all()) {
    const summary = drawer.locator("summary");
    await summary.click();
    assert(await drawer.evaluate(node => node.open));
    assert(await drawer.locator("a").first().isVisible());
    await summary.click();
    assert.equal(await page.locator(".scene.active").getAttribute("id"), "sources");
  }
  assert.equal(await page.locator("#page-number").textContent(), String(ids.length).padStart(2, "0"));
  assert.equal(await currentEra.count(), 0);
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "sources");
  await page.keyboard.press("ArrowLeft");
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "why-i-like-hip-hop");
  await page.keyboard.press("Home");
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "intro");
  assert.equal(await currentEra.count(), 0);
  assert.equal(await page.locator("#page-number").textContent(), "01");
  assert.equal(await page.locator("#page-total").textContent(), pageTotal);
  await page.keyboard.press("ArrowRight");
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    core[1].id,
  );
  assert.equal(await page.locator("#page-number").textContent(), "02");
  assert.equal(
    await page.locator("#page-era").textContent(),
    core[1].era,
  );
  assert.equal(await currentEra.locator(".chapter-decade").textContent(), "1970s");
  const progress = await page.locator("#progress-bar").evaluate((bar) => parseFloat(bar.style.width));
  assert(Math.abs(progress - 200 / ids.length) < 0.01);
  await page.keyboard.press("Space");
  if (await page.locator("#listening-panel").isVisible()) {
    assert.equal(await page.locator(".scene.active").getAttribute("id"), core[1].id);
    await page.keyboard.press("Space");
  }
  assert.equal(await page.locator(".scene.active").getAttribute("id"), core[2].id);
  await page.keyboard.press("Shift+Space");
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    core[1].id,
  );
  await page.keyboard.press("n");
  assert(await page.locator("#notes-dialog").isVisible());
  assert(await page.locator("#notes-content > p").first().isVisible());
  await page.keyboard.press("Escape");
  assert(!(await page.locator("#notes-dialog").isVisible()));
  await page.keyboard.press("m");
  assert(await page.locator("#contents-dialog").isVisible());
  for (const chapter of [0, ...chapterNumbers]) {
    const group = page.locator(`[data-contents-chapter="${chapter}"]`);
    const pages = core.filter((s) => s.chapterNumber === chapter);
    assert.deepEqual(await group.locator("[data-goto]").evaluateAll((links) => links.map((link) => link.dataset.goto)), pages.map((s) => s.id));
    if (chapter > 0) {
      assert.equal(await group.locator("h3 en-text").textContent(), `${String(chapter).padStart(2, "0")} · ${chapters[chapter][0]}`);
      assert.equal(await group.locator("h3 ko-text").textContent(), chapters[chapter][1]);
    }
  }
  assert.deepEqual(
    await page.locator('.contents-list [data-goto]').evaluateAll((links) =>
      links.map((link) => [link.tagName, link.getAttribute("href")]),
    ),
    ids.map((id) => ["A", `#${id}`]),
  );
  assert(await page.locator('#contents-dialog a[data-goto="sources"]').isVisible());
  const sourceLink = page.locator('#contents-dialog a[data-goto="sources"]');
  await sourceLink.click();
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "sources");
  assert.equal(await sourceLink.getAttribute("aria-current"), "location");
  assert(await page.locator("#contents-dialog").isHidden());
  assert.equal(await page.locator("#page-total").textContent(), pageTotal);
  await page.keyboard.press("Home");
  for (const scene of core) {
    assert.equal(await page.locator(".scene.active").getAttribute("id"), scene.id);
    const era = timeline.find(({ chapters }) => chapters.includes(scene.chapterNumber));
    if (era) assert.equal(await currentEra.locator(".chapter-decade").textContent(), `${era.decade}s`);
    else assert.equal(await currentEra.count(), 0);
    assert.equal(await page.locator("#listening-panel").isVisible(), scene.theme === "recording", scene.id);
    await page.keyboard.press("ArrowRight");
  }
  assert.equal(core.at(-1).id, "why-i-like-hip-hop");
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "sources");
  assert.equal(await currentEra.count(), 0);
  await page.keyboard.press("ArrowLeft");
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "why-i-like-hip-hop");
  await page.keyboard.press("m");
  await page.click('.contents-list a[data-goto="party-on-vinyl"]');
  assert.equal(await page.locator("#party-on-vinyl [data-track]").count(), 0);
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "rappers-delight");
  assert(await page.locator("#listening-panel").isVisible());
  assert.equal(
    await page.locator("iframe").count(),
    1,
    "Entering the listening slide embeds YouTube directly",
  );
  assert(
    (await page.locator("iframe").getAttribute("src")).includes("autoplay=1"),
  );
  assert(await page.locator("#rappers-delight.active #listening-panel #lyrics-scroll").isVisible());
  assert.equal(await page.locator("#listening-panel button:not(.lyric-line)").count(), 0);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.querySelector("iframe"));
  assert.equal(
    await page.locator("iframe").count(),
    0,
    "Media removed on close",
  );
  results.functional.push(
    `${chapterNumbers.length} chapters, navigation across ${ids.length} scenes, Contents, notes, lazy embed and media cleanup`,
  );

  const linkSelector = 'a:is([href^="https://"], [href^="http://"])';
  const linkScene = "beats-by-dre";
  await page.evaluate((id) => { location.hash = id; }, linkScene);
  await page.waitForFunction((id) => document.querySelector(".scene.active")?.id === id, linkScene);
  const resource = page.locator(`.scene.active .scene-source ${linkSelector}:visible`).first();
  const destination = await resource.evaluate((link) => link.href);
  const requestUrl = new URL(destination);
  requestUrl.hash = "";
  await context.route((url) => url.href === requestUrl.href, (r) =>
    r.fulfill({ contentType: "text/plain", body: "Linked resource" }),
  );
  const [linkedPage] = await Promise.all([
    page.waitForEvent("popup"),
    resource.click(),
  ]);
  await linkedPage.waitForURL((url) => url.href === destination);
  assert.equal(await linkedPage.locator("body").textContent(), "Linked resource");
  assert.equal(await page.locator(".scene.active").getAttribute("id"), linkScene);
  assert(await page.locator("#listening-panel").isHidden());
  await linkedPage.close();
  results.functional.push("A slide resource opens separately and leaves the presentation on the same scene");
  await page.keyboard.press("r");
  assert(
    await page
      .locator("body")
      .evaluate((el) => el.classList.contains("is-reading")),
  );
  assert.equal(await page.locator(".scene:visible").count(), ids.length);
  assert(await page.locator("#making-the-break section.reading-notes > h3").isVisible());
  assert(await page.locator("#making-the-break section.reading-notes > .notes-copy").isVisible());
  assert.equal(await page.locator(".reading-notes:is(details, summary), .reading-notes :is(details, summary)").count(), 0);
  await page.keyboard.press("r");
  assert.equal(await page.locator(".scene:visible").count(), 1);
  await page.keyboard.press("f");
  await page.waitForFunction(() => Boolean(document.fullscreenElement));
  await page.keyboard.press("f");
  await page.waitForFunction(() => !document.fullscreenElement);
  results.functional.push(
    "Reading mode, visible speaker notes, fullscreen entry and exit",
  );

  const offline = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    reducedMotion: "reduce",
    offline: true,
  });
  await offline.addInitScript(() => {
    const Native = window.AudioContext;
    window.__contexts = [];
    window.AudioContext = class extends Native {
      constructor(...args) {
        super(...args);
        window.__contexts.push(this);
      }
      createGain() {
        const g = super.createGain(),
          connect = g.connect.bind(g),
          ctx = this;
        g.connect = function (target, ...rest) {
          if (target === ctx.destination) {
            window.__masterGain = g;
            window.__meter = ctx.createAnalyser();
            connect(window.__meter);
            return window.__meter.connect(target, ...rest);
          }
          return connect(target, ...rest);
        };
        return g;
      }
    };
  });
  const p = await offline.newPage();
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("file://" + path.resolve("hip-hop.html"));
  await p.keyboard.press("l");
  const lab = p.locator("#lab-dialog");
  assert(await lab.isVisible());
  const beats = [["oldschool", 110], ["boombap", 90], ["gfunk", 92], ["trap", 140], ["emo", 80]];
  for (const [i, [beat, bpm]] of beats.entries()) {
    await p.keyboard.press(String(i + 1));
    assert.equal(await lab.locator("[data-beat][aria-current]:not([aria-current=false])").count(), 1);
    const selected = lab.locator("[data-beat][aria-current]:not([aria-current=false])");
    assert.equal(await selected.getAttribute("data-beat"), beat);
    assert.equal(await p.locator("#beat-bpm").textContent(), `${bpm} BPM`);
    assert.match(await p.locator("#beat-description en-text").textContent(), new RegExp(`${bpm} BPM`));
    assert.match(await p.locator("#beat-description ko-text").textContent(), /[가-힣]/);
    await p.keyboard.press("Space");
    await p.waitForFunction(() => document.querySelector("#beat-status en-text")?.textContent === "Playing");
    assert.match(await p.locator("#beat-status ko-text").textContent(), /[가-힣]/);
    assert(
      await p.evaluate(() => window.__contexts.at(-1).state === "running"),
    );
    assert(Math.abs(await p.evaluate(() => window.__masterGain.gain.value) - 0.2) < 0.0001);
    const peak = await p.evaluate(
      () =>
        new Promise((resolve) => {
          let max = 0,
            count = 0;
          const timer = setInterval(() => {
            const data = new Float32Array(window.__meter.fftSize);
            window.__meter.getFloatTimeDomainData(data);
            max = Math.max(max, ...data.map(Math.abs));
            if (++count === 10) {
              clearInterval(timer);
              resolve(max);
            }
          }, 60);
        }),
    );
    assert(peak > 0.00001, `${beat}: no audio signal`);
    await p.keyboard.press("Space");
    await p.waitForFunction(() => window.__contexts.at(-1).state === "closed");
    assert.equal(await p.locator("#beat-status en-text").textContent(), "Stopped");
    assert.match(await p.locator("#beat-status ko-text").textContent(), /[가-힣]/);
  }
  await p.keyboard.press("Space");
  await p.waitForFunction(() => window.__contexts.at(-1).state === "running");
  await p.keyboard.press("Escape");
  await p.waitForFunction(() => window.__contexts.at(-1).state === "closed");
  assert(!(await lab.isVisible()));
  await p.keyboard.press("ArrowRight");
  assert.equal(await p.locator(".scene.active").getAttribute("id"), core[1].id);
  results.functional.push(
    "file:// offline navigation and all five nonzero Web Audio signals, stop and dialog-close cleanup",
  );
  await offline.close();

  await page.goto(base + "/_site/index.html#neighborhood-party");
  await page.waitForURL("**/hip-hop.html#neighborhood-party");
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "neighborhood-party");
  assert(
    await page
      .locator("#neighborhood-party img").first()
      .evaluate(async (el) => { await el.decode(); return el.naturalWidth > 0; }),
  );
  assert.equal(errors.length, 0, errors.join("\n"));
  results.functional.push(
    "GitHub Pages subpath assets and zero JavaScript exceptions",
  );
  fs.writeFileSync(
    "test-results/browser-report.json",
    JSON.stringify(results, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        passed: results.functional,
        desktopOverflow: results.layouts
          .filter((r) => r.width >= 1280 && r.vertical && r.id !== "sources")
          .map((r) => ({
            width: r.width,
            id: r.id,
            height: r.height,
            available: r.available,
          })),
        layoutChecks: results.layouts.length,
      },
      null,
      2,
    ),
  );
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
