const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
(async () => {
  const { scenes } = await import("../scripts/content.mjs");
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
  await page.route("https://www.youtube.com/iframe_api", (r) => r.abort());
  const base = new URL(process.env.TEST_URL || "http://127.0.0.1:4173");
  await page.goto(new URL("hip-hop.html", base).href);
  await page.evaluate(() => document.fonts.ready);
  const inlineScene = "atlanta-streams";
  const nextScene = scenes[scenes.findIndex(({ id }) => id === inlineScene) + 1].id;
  async function go(id) {
    await page.evaluate((id) => { location.hash = id; }, id);
    await page.waitForFunction((id) => document.querySelector(".scene.active").id === id, id);
    await waitForTurn();
  }
  await go(inlineScene);
  assert.equal(await page.locator("iframe").count(), 0);
  await page.click(`#${inlineScene} .track[data-track="migos"]`);
  assert(await page.locator(`#${inlineScene}.active #listening-panel`).isVisible());
  assert(await page.locator(`#${inlineScene} .scene-body`).isVisible());
  assert.equal(await page.locator("#listening-panel button:not(.lyric-line)").count(), 0);
  assert.equal(context.pages().length, 1);
  const src = new URL(
    await page.locator("#player-slot iframe").getAttribute("src"),
  );
  assert.equal(src.hostname, "www.youtube.com");
  assert.equal(src.searchParams.get("autoplay"), "0");
  await page.frameLocator("#player-slot iframe").locator("button").click();
  assert.equal(referer, base.origin + "/");
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    inlineScene,
    "Player controls must not navigate",
  );
  await page.mouse.click(8, 8);
  await waitForTurn();
  assert.equal(
    await page.locator(".scene.active").getAttribute("id"),
    nextScene,
  );
  assert.equal(await page.locator("iframe").count(), 0);
  const comparisonScene = await page.locator(".scene").evaluateAll((scenes) =>
    scenes.find((scene) => {
      const tracks = [...scene.querySelectorAll("[data-track]")].map((button) => button.dataset.track);
      return new Set(tracks).size > 1;
    })?.id,
  );
  assert(comparisonScene, "Keep a scene with two distinct tracks to test switching");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await go(comparisonScene);
  const tracks = page.locator(`#${comparisonScene} [data-track]`);
  const firstTrack = await tracks.first().getAttribute("data-track");
  const secondTrack = await tracks.evaluateAll((buttons, first) =>
    buttons.find((b) => b.dataset.track !== first).dataset.track, firstTrack);
  await tracks.first().click();
  await waitForTurn();
  const firstEmbed = await page.locator("#player-slot iframe").getAttribute("src");
  const secondChoice = page.locator(`#${comparisonScene} .track[data-track="${secondTrack}"]`);
  await secondChoice.click();
  assert.equal(await page.locator("iframe").count(), 1);
  const secondEmbed = await page.locator("#player-slot iframe").getAttribute("src");
  assert.notEqual(secondEmbed, firstEmbed, "Switching tracks loads a different recording");
  await page.keyboard.press("Escape");
  await waitForTurn();
  assert.equal(await page.locator("iframe").count(), 0);
  assert(await page.locator("#listening-panel").isHidden());
  await tracks.first().click();
  await waitForTurn();
  await page.keyboard.press("Escape");
  await waitForTurn();
  assert.equal(await page.locator(".scene.active").getAttribute("id"), comparisonScene);
  assert(await page.locator(`#${comparisonScene}`).isVisible());
  assert.equal(await page.locator("iframe").count(), 0);
  fs.mkdirSync("test-results", { recursive: true });
  const layouts = [];
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 1366, height: 768 },
    { width: 1280, height: 720 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await go(inlineScene);
    await page.click(`#${inlineScene} [data-track="migos"]`);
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
    assert(metrics.videoHeight > 0);
    layouts.push({ viewport, ...metrics });
    if (viewport.width === 1440 || viewport.width === 390)
      await page.screenshot({
        path: `test-results/listening-${viewport.width}.png`,
      });
    await page.keyboard.press("ArrowRight");
    await waitForTurn();
    assert.equal(
      await page.locator(".scene.active").getAttribute("id"),
      nextScene,
    );
  }
  await page.keyboard.press("r");
  await page.locator(`#${inlineScene} [data-track="migos"]`).click();
  assert.equal(
    await page
      .locator("#listening-panel")
      .evaluate((p) => p.closest(".scene").id),
    inlineScene,
  );
  await page.keyboard.press("r");
  assert(await page.locator("#listening-panel").isHidden());
  assert.equal(await page.locator("iframe").count(), 0);
  assert.deepEqual(errors, []);
  fs.writeFileSync(
    "test-results/playback-report.json",
    JSON.stringify({ referer, layouts }, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        passed:
          "Inline player, real slide navigation, track switching, responsive layout, reading mode, and cleanup",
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
