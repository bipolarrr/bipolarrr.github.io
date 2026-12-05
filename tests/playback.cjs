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
  const waitForTurn = () => page.waitForFunction(
    () => !document.querySelector("main").classList.contains("is-page-turning"),
  );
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
  await page.goto("http://127.0.0.1:4173/hip-hop.html");
  await page.evaluate(() => document.fonts.ready);
  const trackScene = (id) => page.locator(`.scene [data-track="${id}"]`).first()
    .evaluate((button) => button.closest(".scene").id);
  const delightScene = await trackScene("delight");
  const gfunkScene = await trackScene("gfunk");
  const coreIds = await page.locator('.scene[data-core="true"], #sources').evaluateAll((scenes) => scenes.map((scene) => scene.id));
  const afterDelight = coreIds[coreIds.indexOf(delightScene) + 1];
  async function go(id) {
    await page.evaluate((id) => { location.hash = id; }, id);
    await page.waitForFunction((id) => document.querySelector(".scene.active").id === id, id);
    await waitForTurn();
  }
  await go(delightScene);
  assert.equal(await page.locator("iframe").count(), 0);
  await page.mouse.click(8, 8);
  await page.waitForTimeout(160);
  const mid = await page.evaluate(() => ({
    y: document.querySelector("main").scrollTop,
    outgoing: document.querySelector(".scene.active").getBoundingClientRect().x,
    incoming: document.querySelector("#listening-panel").getBoundingClientRect().x,
    width: document.querySelector("main").clientWidth,
  }));
  assert.equal(mid.y, 0, "Page turns must not scroll vertically");
  assert(mid.outgoing < 0 && mid.outgoing > -mid.width, "Current page must slide left");
  assert(mid.incoming > 0 && mid.incoming < mid.width, "Next page must enter from the right");
  await waitForTurn();
  assert(await page.locator("#listening-panel").isVisible());
  assert.equal(await page.locator(".scene.active").getAttribute("id"), delightScene);
  assert.equal(referer, "http://127.0.0.1:4173/");
  const src = new URL(
    await page.locator("#player-slot iframe").getAttribute("src"),
  );
  assert.equal(src.hostname, "www.youtube.com");
  assert.equal(src.searchParams.get("autoplay"), "0");
  await page.frameLocator("#player-slot iframe").locator("button").click();
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    delightScene,
    "Player controls must not navigate",
  );
  await page.mouse.click(8, 8);
  await waitForTurn();
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    afterDelight,
  );
  assert.equal(await page.locator("iframe").count(), 0);
  await go(gfunkScene);
  await page.click(`#${gfunkScene} [data-track="gfunk"]`);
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
  await page.click(`#${gfunkScene} [data-track="gfunk"]`);
  await waitForTurn();
  await page.click("#listening-panel [data-back-to-scene]");
  await waitForTurn();
  assert.equal(await page.locator(".scene.active").getAttribute("id"), gfunkScene);
  assert(await page.locator(`#${gfunkScene}`).isVisible());
  assert.equal(await page.locator("iframe").count(), 0);
  const layouts = [];
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 1366, height: 768 },
    { width: 1280, height: 720 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await go(delightScene);
    await page.click(`#${delightScene} [data-track="delight"]`);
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
    await page.click("#listening-panel [data-next-scene]");
    assert.equal(
      await page.locator(".scene.active").getAttribute("id"),
      afterDelight,
    );
  }
  await page.keyboard.press("r");
  await page.locator(`#${delightScene} [data-track="delight"]`).click();
  assert.equal(
    await page
      .locator("#listening-panel")
      .evaluate((p) => p.previousElementSibling.id),
    delightScene,
  );
  await page.keyboard.press("r");
  assert(await page.locator("#listening-panel").isHidden());
  assert.equal(await page.locator("iframe").count(), 0);
  assert.deepEqual(errors, []);
  fs.writeFileSync(
    "test-results/playback-report.json",
    JSON.stringify({ intermediateTurn: mid, referer, layouts }, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        passed:
          "Horizontal page turns, click-to-player, second-click navigation, player controls, track selection, return, reduced motion, responsive and reading mode",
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
