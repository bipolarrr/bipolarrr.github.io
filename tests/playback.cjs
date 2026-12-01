const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath:
      process.env.BROWSER_PATH || "/run/current-system/sw/bin/brave",
    args: ["--no-sandbox", "--mute-audio"],
  });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  let referer;
  await page.route("https://www.youtube.com/embed/**", (r) => {
    referer = r.request().headers().referer;
    return r.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<button>Video controls</button>",
    });
  });
  await page.goto("http://127.0.0.1:4173/#bronx");
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator("iframe").count(), 0);
  await page.click("#bronx h2");
  await page.waitForTimeout(160);
  const mid = await page.evaluate(() => ({
    y: document.querySelector("main").scrollTop,
    target: document.querySelector(".scene.active").offsetHeight,
  }));
  assert(mid.y > 0 && mid.y < mid.target, "Scroll must interpolate, not jump");
  await page.waitForTimeout(700);
  assert(await page.locator("#listening-panel").isVisible());
  assert.equal(await page.locator(".scene.active").getAttribute("id"), "bronx");
  assert.equal(referer, "http://127.0.0.1:4173/");
  const src = new URL(
    await page.locator("#player-slot iframe").getAttribute("src"),
  );
  assert.equal(src.hostname, "www.youtube.com");
  assert.equal(src.searchParams.get("autoplay"), "0");
  await page.frameLocator("#player-slot iframe").locator("button").click();
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    "bronx",
    "Player controls must not navigate",
  );
  await page.click("#track-title");
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    "resistance",
  );
  assert.equal(await page.locator("iframe").count(), 0);
  await page.evaluate(() => (location.hash = "industry"));
  await page.click('#industry [data-track="gfunk"]');
  await page.waitForTimeout(800);
  await page.click('#track-choices [data-track="tribe"]');
  await page.waitForTimeout(50);
  assert.equal(
    await page.locator("#track-title en-text").textContent(),
    "Can I Kick It?",
  );
  assert.equal(await page.locator("iframe").count(), 1);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(800);
  assert.equal(await page.locator("iframe").count(), 0);
  assert(await page.locator("#listening-panel").isHidden());
  const layouts = [];
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 1366, height: 768 },
    { width: 1280, height: 720 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.evaluate(() => (location.hash = "bronx"));
    await page.waitForFunction(
      () => document.querySelector(".scene.active").id === "bronx",
    );
    await page.click('#bronx [data-track="delight"]');
    const metrics = await page.evaluate(() => {
      const p = document.querySelector("#listening-panel"),
        m = document.querySelector("main"),
        f = p.querySelector("iframe");
      return {
        horizontal: m.scrollWidth > innerWidth,
        top: Math.round(
          p.getBoundingClientRect().top - m.getBoundingClientRect().top,
        ),
        height: p.scrollHeight,
        available: m.clientHeight,
        videoHeight: Math.round(f.getBoundingClientRect().height),
      };
    });
    assert(!metrics.horizontal);
    assert(Math.abs(metrics.top) <= 1);
    assert(metrics.videoHeight >= 200);
    layouts.push({ viewport, ...metrics });
    if (viewport.width === 1440 || viewport.width === 390)
      await page.screenshot({
        path: `test-results/listening-${viewport.width}.png`,
      });
    await page.click("#next");
    assert.equal(
      await page.locator(".scene.active").getAttribute("id"),
      "resistance",
    );
  }
  await page.locator("#presentation-tools summary").click();
  await page.click("#mode-button");
  await page.locator('#bronx [data-track="delight"]').click();
  assert.equal(
    await page
      .locator("#listening-panel")
      .evaluate((p) => p.previousElementSibling.id),
    "bronx",
  );
  await page.locator("#presentation-tools summary").click();
  await page.click("#mode-button");
  assert(await page.locator("#listening-panel").isHidden());
  assert.equal(await page.locator("iframe").count(), 0);
  assert.deepEqual(errors, []);
  fs.writeFileSync(
    "test-results/playback-report.json",
    JSON.stringify({ intermediateScroll: mid, referer, layouts }, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        passed:
          "Easing, click-to-player, second-click navigation, player controls, track selection, return, reduced motion, responsive and reading mode",
        layouts,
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
