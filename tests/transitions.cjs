const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");

(async () => {
  const { scenes: expectedScenes } = await import("../scripts/content.mjs");
  const inlineScene = "atlanta-streams";
  const nextScene = expectedScenes[expectedScenes.findIndex(({ id }) => id === inlineScene) + 1].id;
  fs.mkdirSync("test-results", { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.BROWSER_PATH || "/run/current-system/sw/bin/brave",
    args: ["--no-sandbox", "--mute-audio"],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [], turns = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("https://www.youtube.com/embed/**", (route) =>
      route.fulfill({ contentType: "text/html", body: "<button>Video controls</button>" }),
    );
    await page.route("https://www.youtube.com/iframe_api", (route) => route.abort());
    await page.goto(new URL("hip-hop.html", process.env.TEST_URL || "http://127.0.0.1:4173").href);
    await page.evaluate(() => document.fonts.ready);

    const waitForTurn = () => page.waitForFunction(
      () => !document.querySelector("main").classList.contains("is-page-turning"),
    );
    async function jump(id) {
      await page.evaluate((id) => { location.hash = id; }, id);
      await page.waitForFunction((id) => document.querySelector(".scene.active").id === id, id);
    }
    async function go(id) {
      await jump(id);
      await waitForTurn();
    }
    const touch = (type, x) => page.evaluate(({ type, x }) => {
      const target = document.querySelector("main");
      target.dispatchEvent(new TouchEvent(type, {
        bubbles: true,
        changedTouches: [new Touch({ identifier: 1, target, clientX: x, clientY: 10 })],
      }));
    }, { type, x });
    async function sampleTurn(from, to, direction = 1, scroll = 0) {
      // Inspect actual rendered geometry halfway through the live animations.
      const sample = await page.evaluate(({ from, to }) => {
        const main = document.querySelector("main");
        const outgoing = document.getElementById(from), incoming = document.getElementById(to);
        const animations = [...outgoing.getAnimations(), ...incoming.getAnimations()];
        animations.forEach((animation) => {
          animation.pause();
          animation.currentTime = 360;
        });
        const a = outgoing.getBoundingClientRect(), b = incoming.getBoundingClientRect();
        return {
          from, to, count: animations.length, width: main.clientWidth,
          outgoing: { x: a.x, y: a.y, right: a.right, width: a.width },
          incoming: { x: b.x, y: b.y, right: b.right, width: b.width },
          inert: outgoing.inert, y: main.scrollTop,
          turning: main.classList.contains("is-page-turning"),
        };
      }, { from, to });
      assert(sample.turning, `${from} → ${to}: missing page turn`);
      assert.equal(sample.count, 2);
      assert(sample.inert, "Outgoing content must not receive input");
      assert(Math.abs(sample.outgoing.x + direction * sample.width / 2) < 2);
      assert(Math.abs(sample.incoming.x - direction * sample.width / 2) < 2);
      assert(Math.abs(sample.outgoing.y + scroll) < 2,
        `${from} → ${to}: expected outgoing y ${-scroll}, got ${sample.outgoing.y}`);
      assert.equal(sample.incoming.y, 0, "Incoming page must start at the top");
      assert.equal(sample.y, 0, "Page turns must not use vertical scrolling");
      assert.equal(sample.outgoing.width, sample.incoming.width);
      turns.push(sample);
      return sample;
    }
    async function finishTurn(to, screenshot) {
      if (screenshot) await page.screenshot({ path: `test-results/turn-${screenshot}.png` });
      await page.evaluate(() => document.querySelector("main").getAnimations({ subtree: true })
        .forEach((animation) => animation.play()));
      await waitForTurn();
      assert.deepEqual(await page.locator(".page-outgoing, main > [inert]").evaluateAll(
        (elements) => elements.map((el) => ({ id: el.id, className: el.className, inert: el.inert })),
      ), [], `${to}: cleanup; browser errors: ${errors.join(", ")}`);
      assert.equal(await page.locator(`#${to}`).evaluate((el) => el.getBoundingClientRect().x), 0);
      const isRecording = expectedScenes.some(({ id, theme }) => id === to && theme === "recording");
      assert.equal(await page.locator("#player-slot iframe").count(), Number(isRecording), to);
    }
    const nextActions = [
      () => page.keyboard.press("ArrowDown"),
      () => page.keyboard.press("ArrowRight"),
      () => page.keyboard.press("PageDown"),
      () => page.mouse.click(8, 8),
      async () => {
        await page.locator("main").focus();
        await page.keyboard.press("Space");
      },
    ];
    const scenes = await page.locator(".scene").evaluateAll((elements) =>
      elements.map((el) => ({ id: el.id })),
    );
    assert.deepEqual(scenes.map((s) => s.id), [...expectedScenes.map((s) => s.id), "sources"]);
    for (let i = 0; i < scenes.length; i++) {
      const scene = scenes[i];
      assert.equal(await page.locator(".scene.active").getAttribute("id"), scene.id);
      if (i + 1 < scenes.length) {
        await nextActions[i % nextActions.length]();
        await sampleTurn(scene.id, scenes[i + 1].id);
        await finishTurn(scenes[i + 1].id,
          i < 3 ? `next-${i}` : null);
      }
    }
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator(".scene.active").getAttribute("id"), "sources");
    assert.equal(await page.locator(".page-outgoing").count(), 0);

    // Closing the inline player leaves the current slide in place.
    await go(inlineScene);
    await page.click(`#${inlineScene} [data-track="migos"]`);
    await waitForTurn();
    await page.keyboard.press("Escape");
    assert.equal(await page.locator(".scene.active").getAttribute("id"), inlineScene);
    assert(await page.locator("#listening-panel").isHidden());
    await go(nextScene);
    await page.keyboard.press("ArrowLeft");
    await sampleTurn(nextScene, inlineScene, -1);
    await finishTurn(inlineScene);

    // A long mobile page must leave at its current scroll position.
    await page.setViewportSize({ width: 390, height: 620 });
    const scroll = await page.locator("main").evaluate((main) => {
      main.scrollTop = 120;
      return main.scrollTop;
    });
    assert(scroll > 0, "Expected a scrolled mobile scene");
    await touch("touchstart", 340);
    await touch("touchend", 30);
    await sampleTurn(inlineScene, nextScene, 1, scroll);
    await finishTurn(nextScene, "mobile");

    // Resizing and changing motion preferences settle an in-progress turn cleanly.
    await page.keyboard.press("ArrowLeft");
    await sampleTurn(nextScene, inlineScene, -1);
    await page.setViewportSize({ width: 400, height: 844 });
    await waitForTurn();
    assert.equal(await page.locator(".page-outgoing, main > [inert]").count(), 0);
    await go(nextScene);
    await jump(inlineScene);
    await sampleTurn(nextScene, inlineScene, -1);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await waitForTurn();
    assert.equal(await page.locator("#player-slot iframe").count(), 0);
    await page.click(`#${inlineScene} .track[data-track="migos"]`);
    assert(await page.locator(`#${inlineScene} #listening-panel`).isVisible());
    assert.equal(await page.locator(".page-outgoing").count(), 0);

    // Completing an old transition must not stop a rhythm started meanwhile.
    await page.keyboard.press("Home");
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    // Let the browser deliver resize/media events before starting a new turn.
    await page.evaluate(() => new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal(await page.locator(".scene.active").getAttribute("id"), "intro");
    assert.equal(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), false);
    async function checkNewRhythm(from, to, direction = 1) {
      await sampleTurn(from, to, direction);
      await page.keyboard.press("l");
      assert(await page.locator("#lab-dialog").isVisible());
      await page.keyboard.press("Space");
      await page.waitForFunction(() => document.querySelector("#beat-status en-text")?.textContent === "Playing");
      await finishTurn(to);
      assert.equal(await page.locator("#beat-status en-text").textContent(), "Playing",
        "A completed page turn must not stop a newly started rhythm");
      await page.keyboard.press("Escape");
    }
    await page.keyboard.press("ArrowRight");
    await checkNewRhythm("intro", expectedScenes[1].id);
    await go(inlineScene);
    await page.click(`#${inlineScene} .track[data-track="migos"]`);
    await page.locator("main").evaluate((main) => main.scrollTo(0, 0));
    await page.keyboard.press("ArrowRight");
    await checkNewRhythm(inlineScene, nextScene);

    // Contents, reading mode and a second hash jump share the transition lifecycle.
    await go("intro");
    await page.keyboard.press("m");
    await page.locator('.contents-list a[data-goto="atlanta-streams"]').click();
    await sampleTurn("intro", inlineScene);
    await page.keyboard.press("r");
    assert(await page.locator("body").evaluate((el) => el.classList.contains("is-reading")));
    assert.equal(await page.locator(".page-outgoing, main > [inert]").count(), 0);
    await page.keyboard.press("r");
    await go("intro");
    await jump(nextScene);
    await sampleTurn("intro", nextScene);
    await jump("wearing-the-music");
    await waitForTurn();
    assert.equal(await page.locator(".page-outgoing, main > [inert]").count(), 0);

    // Home/End follow the same duplicate-input guard as next/previous.
    await page.keyboard.press("End");
    await waitForTurn();
    await page.setViewportSize({ width: 390, height: 620 });
    await page.locator("#sources .reference-drawer summary").first().click();
    const sourceScroll = await page.locator("main").evaluate((main) => {
      main.scrollTop = 120;
      return main.scrollTop;
    });
    assert(sourceScroll > 0, "Expected the open references to scroll");
    await page.keyboard.press("Home");
    await sampleTurn("sources", "intro", -1, sourceScroll);
    await page.keyboard.press("End");
    assert.equal(await page.locator(".scene.active").getAttribute("id"), "intro");
    await sampleTurn("sources", "intro", -1, sourceScroll);
    await finishTurn("intro");
    await page.keyboard.press("End");
    await sampleTurn("intro", "sources");
    await page.keyboard.press("Home");
    assert.equal(await page.locator(".scene.active").getAttribute("id"), "sources");
    await finishTurn("sources");
    assert.deepEqual(errors, []);
    fs.writeFileSync("test-results/transition-report.json", JSON.stringify({ turns, errors }, null, 2));
    console.log(`Passed ${turns.length} horizontal transition samples: all scenes, listening controls, reverse, keys, clicks, swipe, repeated input, resize, reduced motion, read mode, hash jumps and rhythm cleanup.`);
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exit(1); });
