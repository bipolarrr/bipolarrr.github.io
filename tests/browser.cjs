const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const path = require("node:path");
const base = process.env.TEST_URL || "http://127.0.0.1:4173";

(async () => {
  const { scenes: expectedScenes } = await import("../scripts/content.mjs");
  const core = expectedScenes.filter((scene) => scene.core);
  fs.mkdirSync("test-results", { recursive: true });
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
  const ids = await page
    .locator(".scene")
    .evaluateAll((els) => els.map((e) => e.id));
  assert.deepEqual(ids, [...expectedScenes.map((scene) => scene.id), "sources"]);
  assert(ids.length >= 61, "Expected separate pages for formerly small content blocks");
  assert.equal(await page.locator(".site-header").count(), 0);
  assert.equal(await page.locator("main").evaluate(el => el.getBoundingClientRect().top), 0);
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "intro");
  assert.equal(await page.locator("iframe").count(), 0);
  assert.equal(
    await page.locator("#next, #previous, #presentation-tools, #contents-button, #notes-button, #mode-button, #fullscreen-button, #lab-button, #route-select, [data-close]").count(),
    0,
    "Removed controls must be absent",
  );
  async function checkButtons() {
    const unexpected = await page
      .locator("button, [role=button], input[type=button], input[type=submit], input[type=reset]")
      .evaluateAll((nodes) => nodes
        .filter((node) => !node.matches(
          ".scene button.track[data-track], #listening-panel #track-choices button[data-track], #listening-panel button:is(#replay-excerpt, [data-back-to-scene], [data-next-scene], .lyric-line[data-cue])",
        ))
        .map((node) => node.outerHTML));
    assert.deepEqual(unexpected, [], "Every button must belong to YouTube listening");
  }
  await checkButtons();
  const eraIds = ["bronx", "resistance", "industry", "dream", "mainstream", "fusion"];
  const eraItems = page.locator(".era-timeline > li[data-era]");
  const currentEra = page.locator(".era-timeline [aria-current=step]");
  assert.deepEqual(await eraItems.evaluateAll((items) => items.map((item) => item.dataset.era)), eraIds);
  assert.equal(await page.locator(".era-timeline :is(a, button, [tabindex], [role=button])").count(), 0);
  assert(
    requests.every((u) => u.startsWith(base)),
    "Unexpected remote asset on startup",
  );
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
      const textSizes = await eraItems.evaluateAll((items) => items.map((item) => ({
        en: parseFloat(getComputedStyle(item.querySelector("en-text")).fontSize),
        ko: parseFloat(getComputedStyle(item.querySelector("ko-text")).fontSize),
      })));
      assert(textSizes.every(({ en, ko }) => en >= 14 && ko >= 12), "Mobile timeline label sizes");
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
        const cities = [...s.querySelectorAll(".city-label[data-city]")];
        return {
          hiddenCities: cities.filter((city) => {
            const { width, height } = city.getBoundingClientRect();
            return !width || !height || getComputedStyle(city).visibility === "hidden";
          }).map((city) => city.dataset.city),
          wrappedCities: cities.filter((city) => {
            return [...city.querySelectorAll("en-text, ko-text")].some((label) => {
              const range = document.createRange();
              range.selectNodeContents(label);
              return range.getClientRects().length !== 1;
            });
          }).map((city) => city.dataset.city),
          overlappingCities: cities.flatMap((city, i) => cities.slice(i + 1).flatMap((other) => {
            const a = city.getBoundingClientRect(), b = other.getBoundingClientRect();
            return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
              ? [`${city.dataset.city}/${other.dataset.city}`] : [];
          })),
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
      assert.deepEqual(metrics.hiddenCities, [], `${id}: hidden city labels at ${viewport.width}`);
      assert.deepEqual(metrics.wrappedCities, [], `${id}: wrapped city labels at ${viewport.width}`);
      assert.deepEqual(metrics.overlappingCities, [], `${id}: city labels overlap at ${viewport.width}`);
      if (viewport.width >= 1000 && id !== "sources")
        assert(
          !metrics.vertical,
          `${id} overflows the presentation viewport at ${viewport.width}`,
        );
      results.layouts.push({ width: viewport.width, id, ...metrics });
      if (
        (viewport.width === 1440 &&
          [
            "intro",
            "bronx",
            "resistance",
            "industry",
            "south",
            "mental-health",
            "internet",
            "inner-voice",
          ].includes(id)) ||
        (viewport.width === 390 &&
          ["intro", "south", "mental-health", "global"].includes(id))
      )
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
  const timeline = expectedScenes.filter((scene) => scene.groupId === "timeline");
  assert.equal(timeline.length, eraIds.length);
  for (const [i, scene] of timeline.entries()) {
    await page.evaluate((id) => { location.hash = id; }, scene.id);
    await page.waitForFunction(
      (id) => document.querySelector(".scene.active")?.id === id,
      scene.id,
    );
    assert.equal(await currentEra.count(), 1, scene.id);
    assert.equal(await currentEra.getAttribute("data-era"), eraIds[i], scene.id);
    assert.equal(await currentEra.locator("en-text").textContent(), scene.title);
  }
  results.functional.push("Static chronology marks each summary decade and retains mobile label sizes");
  await page.keyboard.press("Home");
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "intro");
  assert.equal(await page.locator("#page-number").textContent(), "01");
  assert.equal(await page.locator("#page-total").textContent(), `/ ${core.length + 1}`);
  await page.keyboard.press("ArrowRight");
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    "bronx",
  );
  assert.equal(await page.locator("#page-number").textContent(), "02");
  assert.equal(
    await page.locator("#page-era").textContent(),
    await page.locator("#bronx").getAttribute("data-era"),
  );
  assert.equal(await currentEra.count(), 1);
  assert.equal(await currentEra.getAttribute("data-era"), "bronx");
  const progress = await page.locator("#progress-bar").evaluate((bar) => parseFloat(bar.style.width));
  assert(Math.abs(progress - 200 / (core.length + 1)) < 0.01);
  await page.keyboard.press("Space");
  assert.equal(await page.locator(".scene.active").getAttribute("id"), core[2].id);
  await page.keyboard.press("Shift+Space");
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    "bronx",
  );
  await page.keyboard.press("n");
  assert(await page.locator("#notes-dialog").isVisible());
  await checkButtons();
  await page.keyboard.press("Escape");
  assert(!(await page.locator("#notes-dialog").isVisible()));
  await page.keyboard.press("m");
  assert(await page.locator("#contents-dialog").isVisible());
  assert.deepEqual(
    await page.locator('.contents-list [data-goto]').evaluateAll((links) =>
      links.map((link) => [link.tagName, link.getAttribute("href")]),
    ),
    ids.map((id) => ["A", `#${id}`]),
  );
  await checkButtons();
  await page.keyboard.press("c");
  assert(await page.locator("#contents-dialog").isVisible());
  await page.click('.contents-list a[data-goto="fair-use"]');
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    "fair-use",
  );
  assert.equal(await page.locator("#page-total").textContent(), `/ ${ids.length}`);
  await page.keyboard.press("c");
  assert.equal(await page.locator("#page-total").textContent(), "APPENDIX");
  await page.keyboard.press("m");
  await page.route("https://www.youtube.com/embed/**", (r) =>
    r.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<p>Isolated player transport test</p>",
    }),
  );
  await page.route("https://www.youtube.com/iframe_api", (r) => r.abort());
  const lastIndustry = core.filter((scene) => scene.groupId === "industry").at(-1);
  assert(lastIndustry.body.includes("data-track"), "The regional record example should retain its listening step");
  await page.click(`.contents-list a[data-goto="${lastIndustry.id}"]`);
  assert.equal(await currentEra.getAttribute("data-era"), "industry");
  await page.keyboard.press("ArrowRight");
  assert(await page.locator("#listening-panel").isVisible());
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    lastIndustry.id,
  );
  await page.keyboard.press("ArrowRight");
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    "dream",
    "Core route should skip law appendix",
  );
  assert.equal(await currentEra.getAttribute("data-era"), "dream");
  await page.evaluate(() => { location.hash = "south"; });
  await page.waitForFunction(() => document.querySelector(".scene.active").id === "south");
  const cityNames = ["New York", "Los Angeles", "Houston", "Memphis", "New Orleans", "Atlanta"];
  assert.deepEqual(
    await page.locator("#south .city-label[data-city] en-text").allTextContents(),
    cityNames,
  );
  assert.equal(await page.locator("#city-detail, #south .city-label:is(button, a, [tabindex], [role=button])").count(), 0);
  const southPages = core.filter((scene) => scene.groupId === "south").slice(1);
  const seenCities = [];
  assert.equal(southPages.at(-1)?.id, "south-atlanta");
  for (const scene of southPages.slice(0, -1)) {
    await page.locator(".scene.active .atlas-map").click();
    assert.equal(await page.locator(".scene.active .atlas-pin.selected").count(), 1);
    assert.equal(await page.locator(".scene.active").getAttribute("id"), scene.id);
    const description = page.locator(".scene.active .focus-copy p");
    const english = (await description.locator("en-text").allTextContents()).join(" ");
    const korean = (await description.locator("ko-text").allTextContents()).join(" ");
    assert(english.trim() && /[가-힣]/.test(korean), `${scene.id}: expected a bilingual city description`);
    seenCities.push(scene.title);
  }
  assert.deepEqual(seenCities.sort(), [...cityNames].sort());
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "south-atlanta");
  await page.keyboard.press("m");
  const migosScene = await page.locator('.scene [data-track="migos"]').first().evaluate((button) => button.closest(".scene").id);
  await page.click(`.contents-list a[data-goto="${migosScene}"]`);
  await page.click(`#${migosScene} [data-track="migos"]`);
  assert(await page.locator("#listening-panel").isVisible());
  assert.equal(
    await page.locator("iframe").count(),
    1,
    "Selecting a track embeds YouTube directly",
  );
  assert(
    (await page.locator("iframe").getAttribute("src")).includes("autoplay=0"),
  );
  await checkButtons();
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.querySelector("iframe"));
  assert.equal(
    await page.locator("iframe").count(),
    0,
    "Media removed on close",
  );
  results.functional.push(
    "Navigation, all/core routes, notes, dialogs, city map, lazy embed and media cleanup",
  );
  await page.keyboard.press("r");
  assert(
    await page
      .locator("body")
      .evaluate((el) => el.classList.contains("is-reading")),
  );
  assert.equal(await page.locator(".scene:visible").count(), ids.length);
  assert(await page.locator("#culture section.reading-notes > h3").isVisible());
  assert(await page.locator("#culture section.reading-notes > .notes-copy").isVisible());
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
  assert.equal(await lab.locator("button, [role=button], input, select, [data-beat]:not(span), [data-beat][tabindex]").count(), 0);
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
  assert.equal(await p.locator(".scene.active").getAttribute("id"), "bronx");
  results.functional.push(
    "file:// offline navigation and all five nonzero Web Audio signals, stop and dialog-close cleanup",
  );
  await offline.close();

  await page.goto(base + "/_site/hip-hop.html#bronx");
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "bronx");
  assert(
    await page
      .locator("#bronx img")
      .evaluate((el) => el.complete && el.naturalWidth > 0),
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
