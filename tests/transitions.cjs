const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");

(async () => {
  const { scenes: expectedScenes } = await import("../scripts/content.mjs");
  const coreIds = expectedScenes.filter((scene) => scene.core).map((scene) => scene.id);
  const delightScene = expectedScenes.find((scene) => scene.core && scene.body.includes('data-track="delight"')).id;
  const afterDelight = coreIds[coreIds.indexOf(delightScene) + 1];
  const beforeResistanceAll = expectedScenes[expectedScenes.findIndex((scene) => scene.id === "resistance") - 1].id;
  const afterMCingAll = expectedScenes[expectedScenes.findIndex((scene) => scene.id === "culture-mcing") + 1].id;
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
    async function go(id) {
      await page.evaluate((id) => { location.hash = id; }, id);
      await page.waitForFunction((id) => document.querySelector(".scene.active").id === id, id);
      await waitForTurn();
    }
    const touch = (type, x) => page.evaluate(({ type, x }) => {
      const target = document.querySelector("main");
      target.dispatchEvent(new TouchEvent(type, {
        bubbles: true,
        changedTouches: [new Touch({ identifier: 1, target, clientX: x, clientY: 10 })],
      }));
    }, { type, x });
    async function sampleZoom(scroll = 0) {
      const sample = await page.evaluate(() => {
        const main = document.querySelector("main");
        const outgoing = document.querySelector("#culture-mcing");
        const incoming = document.querySelector("#resistance");
        const animations = main.getAnimations({ subtree: true });
        animations.forEach((animation) => { animation.pause(); animation.currentTime = 0; });
        const startY = outgoing.getBoundingClientRect().y;
        animations.forEach((animation) => { animation.currentTime = 600; });
        const label = outgoing.querySelector("[data-zoom-to] h3 en-text").getBoundingClientRect();
        const frame = main.getBoundingClientRect();
        return {
          from: "culture-mcing", to: "resistance", kind: "zoom", startY,
          count: animations.length, inert: outgoing.inert, turning: main.classList.contains("is-page-turning"),
          scale: new DOMMatrix(getComputedStyle(outgoing).transform).a,
          focusX: label.x + label.width / 2 - frame.x,
          focusY: label.y + label.height / 2 - frame.y,
          width: frame.width, height: frame.height, scroll: main.scrollTop,
          outgoingOpacity: Number(getComputedStyle(outgoing).opacity),
          incomingOpacity: Number(getComputedStyle(incoming).opacity),
        };
      });
      assert(sample.turning && sample.inert);
      assert.equal(sample.count, 2);
      assert(Math.abs(sample.startY + scroll) < 2, "Zoom must preserve the initial scroll position");
      assert(sample.scale >= 2, "MCing must visibly enlarge");
      assert(Math.abs(sample.focusX - sample.width / 2) < 2, "Zoom must center MCing horizontally");
      assert(Math.abs(sample.focusY - sample.height / 2) < 2, "Zoom must center MCing vertically");
      assert(sample.outgoingOpacity > 0 && sample.incomingOpacity > 0, "Scenes must crossfade");
      assert.equal(sample.scroll, 0);
      turns.push(sample);
      return sample;
    }
    async function sampleTurn(from, to, direction = 1, scroll = 0) {
      if (from === "culture-mcing" && to === "resistance" && direction === 1) return sampleZoom(scroll);
      if (await page.locator(`#${from} .atlas-camera`).count() && await page.locator(`#${to} .atlas-camera`).count()) {
        const sample = await page.locator(`#${to} .atlas-camera`).evaluate((camera, from) => {
          const previous = document.getElementById(from).querySelector(".atlas-camera");
          const animation = camera.getAnimations()[0];
          animation.pause();
          animation.currentTime = 0;
          const start = getComputedStyle(camera).transform;
          animation.currentTime = animation.effect.getTiming().duration / 2;
          const middle = getComputedStyle(camera).transform;
          animation.finish();
          const end = getComputedStyle(camera).transform;
          return { start, middle, end, expectedStart: getComputedStyle(previous).transform };
        }, from);
        assert.equal(sample.start, sample.expectedStart);
        assert.notEqual(sample.middle, sample.start);
        assert.notEqual(sample.middle, sample.end);
        if (from === "south-houston" && to === "south-memphis") {
          assert(Number(sample.middle.match(/matrix\(([^,]+)/)[1]) > 2.4, "Nearby cities should stay in regional view");
        }
        if (from === "south-new-york" && to === "south-los-angeles") {
          assert(Number(sample.middle.match(/matrix\(([^,]+)/)[1]) < 1.4, "A coast-to-coast move should show national context");
        }
        turns.push({ from, to, kind: "map", ...sample });
        return sample;
      }
      // Inspect actual rendered geometry halfway through the live animations.
      const sample = await page.evaluate(({ from, to }) => {
        const main = document.querySelector("main");
        const animations = main.getAnimations({ subtree: true });
        const outgoing = document.getElementById(from), incoming = document.getElementById(to);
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
      assert.deepEqual(await page.locator(".page-outgoing, .page-zoom-outgoing, main > [inert]").evaluateAll(
        (elements) => elements.map((el) => ({ id: el.id, className: el.className, inert: el.inert })),
      ), [], `${to}: cleanup; browser errors: ${errors.join(", ")}`);
      assert.equal(await page.locator(`#${to}`).evaluate((el) => el.getBoundingClientRect().x), 0);
      if (to !== "listening-panel") assert.equal(await page.locator("#player-slot iframe").count(), 0);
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
    for (const route of ["core", "all"]) {
      await page.keyboard.press("Home");
      await waitForTurn();
      if (route === "all") await page.keyboard.press("c");
      const scenes = await page.locator(".scene").evaluateAll((elements, route) =>
        elements.filter((el) => route === "all" || el.dataset.core === "true" || el.id === "sources")
          .map((el) => ({ id: el.id, track: Boolean(el.querySelector("[data-track]")) })), route);
      assert.deepEqual(scenes.map((s) => s.id), [
        ...expectedScenes.filter((s) => route === "all" || s.core).map((s) => s.id), "sources",
      ]);
      for (let i = 0; i < scenes.length; i++) {
        const scene = scenes[i];
        assert.equal(await page.locator(".scene.active").getAttribute("id"), scene.id);
        let from = scene.id;
        if (scene.track) {
          await nextActions[i % nextActions.length]();
          await sampleTurn(from, "listening-panel");
          // Repeated keys, main clicks and wheel/touch events must not skip a page.
          await page.locator("main").dispatchEvent("wheel", { deltaY: 20 });
          await touch("touchstart", 200);
          await page.keyboard.press("ArrowRight");
          await page.mouse.click(8, 8);
          assert.equal(await page.locator(".scene.active").getAttribute("id"), scene.id);
          await finishTurn("listening-panel", i === 1 && route === "core" ? "to-music" : null);
          assert(await page.locator(`#${scene.id}`).isHidden());
          from = "listening-panel";
        }
        if (i + 1 < scenes.length) {
          if (from === "listening-panel") await page.click("[data-next-scene]");
          else await nextActions[i % nextActions.length]();
          await sampleTurn(from, scenes[i + 1].id);
          await finishTurn(scenes[i + 1].id,
            route === "core" && i < 3 ? `next-${i}` : null);
        }
      }
      await page.keyboard.press("ArrowRight");
      assert.equal(await page.locator(".scene.active").getAttribute("id"), "sources");
      assert.equal(await page.locator(".page-outgoing").count(), 0);
    }

    // Backward turns, including the music-to-explanation return.
    await page.keyboard.press("c");
    await go("south-houston");
    await page.keyboard.press("ArrowLeft");
    await sampleTurn("south-houston", "south-los-angeles", -1);
    await finishTurn("south-los-angeles");
    await go(delightScene);
    await page.click(`#${delightScene} [data-track="delight"]`);
    await waitForTurn();
    await page.keyboard.press("Escape");
    await sampleTurn("listening-panel", delightScene, -1);
    await finishTurn(delightScene);
    await go(afterDelight);
    await page.keyboard.press("ArrowLeft");
    await sampleTurn(afterDelight, delightScene, -1);
    await finishTurn(delightScene);

    // A long mobile page must leave at its current scroll position.
    await page.setViewportSize({ width: 390, height: 844 });
    const scroll = await page.locator("main").evaluate((main) => {
      main.scrollTop = 120;
      return main.scrollTop;
    });
    await touch("touchstart", 340);
    await touch("touchend", 30);
    await sampleTurn(delightScene, "listening-panel", 1, scroll);
    await finishTurn("listening-panel", "mobile");

    // Resizing and changing motion preferences settle an in-progress turn cleanly.
    await page.keyboard.press("ArrowRight");
    await sampleTurn("listening-panel", afterDelight);
    await page.setViewportSize({ width: 400, height: 844 });
    await waitForTurn();
    assert.equal(await page.locator(".page-outgoing, main > [inert]").count(), 0);
    await go("culture-mcing");
    await page.keyboard.press("ArrowRight");
    await sampleZoom();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await waitForTurn();
    assert.equal(await page.locator("#player-slot iframe").count(), 0);
    await page.keyboard.press("ArrowRight");
    assert(await page.locator("#listening-panel").isVisible());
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
    await checkNewRhythm("intro", "bronx");
    await go(delightScene);
    await page.keyboard.press("ArrowRight");
    await waitForTurn();
    await page.keyboard.press("Escape");
    await checkNewRhythm("listening-panel", delightScene, -1);
    await page.keyboard.press("ArrowRight");
    await waitForTurn();
    await page.keyboard.press("ArrowRight");
    await checkNewRhythm("listening-panel", afterDelight);

    // Every forward control uses the MCing focus; reverse returns by the normal page turn.
    async function openCulture() {
      await page.evaluate(() => { location.hash = "culture-mcing"; });
      await page.waitForFunction(() => document.querySelector(".scene.active").id === "culture-mcing");
      await waitForTurn();
    }
    const focusHeading = page.locator('#culture-mcing [data-zoom-to="resistance"] h3');
    assert.equal(await focusHeading.count(), 1);
    assert.equal(await focusHeading.locator("button, a, [role=button], [tabindex]").count(), 0);
    assert.equal(await focusHeading.locator("en-text").textContent(), "MCing");
    for (const action of nextActions) {
      await openCulture();
      await action();
      await sampleZoom();
      await page.keyboard.press("ArrowRight");
      await page.mouse.click(8, 8);
      assert.equal(await page.locator(".scene.active").getAttribute("id"), "resistance");
      assert.equal(await page.locator("iframe").count(), 0);
      await finishTurn("resistance", action === nextActions[0] ? "mcing-zoom" : null);
      assert.equal(await page.locator("main").evaluate((el) => el.getAnimations({ subtree: true }).length), 0);
      await page.keyboard.press("ArrowLeft");
      await sampleTurn("resistance", "culture-mcing", -1);
      await finishTurn("culture-mcing");
    }
    // The full route follows the cultural supplements between MCing and resistance.
    await page.keyboard.press("c");
    assert.match(afterMCingAll, /^culture-tools(?:-|$)/);
    await page.keyboard.press("ArrowRight");
    await sampleTurn("culture-mcing", afterMCingAll);
    await finishTurn(afterMCingAll);
    await go("resistance");
    await page.keyboard.press("ArrowLeft");
    await sampleTurn("resistance", beforeResistanceAll, -1);
    await finishTurn(beforeResistanceAll);
    await page.keyboard.press("c");

    // A mobile camera can find MCing both below the fold and after scrolling to it.
    await page.setViewportSize({ width: 390, height: 844 });
    for (const scrolled of [false, true]) {
      await openCulture();
      const offset = await page.locator("main").evaluate((main, scrolled) => {
        if (scrolled) document.querySelector('#culture-mcing [data-zoom-to="resistance"] h3').scrollIntoView({ block: "center" });
        else main.scrollTop = 0;
        return main.scrollTop;
      }, scrolled);
      await touch("touchstart", 340);
      await touch("touchend", 30);
      await sampleZoom(offset);
      await finishTurn("resistance", scrolled ? "mcing-mobile-scrolled" : "mcing-mobile");
    }
    // Motion preferences, resize, read mode and hash jumps all settle a zoom cleanly.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openCulture();
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator(".scene.active").getAttribute("id"), "resistance");
    assert.equal(await page.locator("main").evaluate((el) => el.getAnimations({ subtree: true }).length), 0);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await openCulture();
    await page.keyboard.press("ArrowRight");
    await sampleZoom();
    await page.setViewportSize({ width: 1440, height: 900 });
    await waitForTurn();
    assert.equal(await page.locator(".page-outgoing, .page-zoom-outgoing, main > [inert]").count(), 0);
    await openCulture();
    await page.keyboard.press("ArrowRight");
    await sampleZoom();
    await page.keyboard.press("r");
    assert(await page.locator("body").evaluate((el) => el.classList.contains("is-reading")));
    assert.equal(await page.locator(".page-outgoing, .page-zoom-outgoing, main > [inert]").count(), 0);
    await page.keyboard.press("r");
    await openCulture();
    await page.keyboard.press("ArrowRight");
    await sampleZoom();
    await page.evaluate(() => { location.hash = "bronx"; });
    await page.waitForFunction(() => document.querySelector(".scene.active").id === "bronx");
    await waitForTurn();
    assert.equal(await page.locator(".page-outgoing, .page-zoom-outgoing, main > [inert]").count(), 0);

    // Home/End follow the same duplicate-input guard as next/previous.
    await page.keyboard.press("End");
    await waitForTurn();
    await page.setViewportSize({ width: 390, height: 844 });
    const sourceScroll = await page.locator("main").evaluate((main) => {
      main.scrollTop = 120;
      return main.scrollTop;
    });
    assert.equal(sourceScroll, 120);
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
    console.log(`Passed ${turns.length} slide, MCing zoom and city map transition samples: both routes, all scenes, listening controls, reverse, keys, clicks, swipe, repeated input, resize, reduced motion, read mode, hash jumps and rhythm cleanup.`);
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exit(1); });
