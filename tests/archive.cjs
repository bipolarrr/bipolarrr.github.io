const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const credits = require("../assets/images/credits.json");

(async () => {
  const { scenes: expectedScenes } = await import("../scripts/content.mjs");
  const base = new URL(process.env.TEST_URL || "http://127.0.0.1:4173");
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
    const externalRequests = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (/^https?:$/.test(url.protocol) && url.origin !== base.origin)
        externalRequests.push(url.href);
    });
    await page.route("https://embed.music.apple.com/**", (route) => route.abort());
    await page.goto(new URL("hip-hop.html", base).href);

    const dialog = page.locator("#exhibit-dialog");
    const dialogTitle = dialog.locator("#exhibit-title");
    const content = dialog.locator("#exhibit-content");
    await dialog.waitFor({ state: "hidden" });
    assert.equal(await content.innerHTML(), "", "Archive contents start inert");
    assert.equal(await page.locator("iframe").count(), 0);

    const scenes = await page.locator(".scene").evaluateAll((nodes) =>
      nodes
        .filter((scene) => scene.querySelector("template.exhibit-template"))
        .map((scene) => ({
          id: scene.id,
          title: scene.dataset.title,
          titleKo: scene.dataset.titleKo,
          hasTrack: Boolean(scene.querySelector("[data-track]")),
        })),
    );
    assert(scenes.length >= 2, "Expected archives in multiple scenes");
    assert.deepEqual(
      scenes.map((scene) => scene.id),
      expectedScenes.filter((scene) => scene.body.includes('class="exhibit-template"')).map((scene) => scene.id),
    );

    const sceneLocator = (scene) => page.locator(`#${scene.id}`);
    const activeScene = () => page.locator(".scene.active").getAttribute("id");
    async function go(scene) {
      await page.evaluate((id) => (location.hash = id), scene.id);
      await page.waitForFunction(
        (id) => document.querySelector(".scene.active")?.id === id,
        scene.id,
      );
    }
    async function open(scene) {
      const template = sceneLocator(scene).locator("template.exhibit-template");
      const html = (await template.innerHTML()).trim();
      assert(html, `${scene.id}: expected archive content`);
      assert.equal(await activeScene(), scene.id, "Archive keyboard shortcut uses the active scene");
      await page.keyboard.press("a");
      await dialog.waitFor({ state: "visible" });
      assert.equal(
        await dialogTitle.locator("en-text").textContent(),
        scene.title,
      );
      assert.equal(
        await dialogTitle.locator("ko-text").textContent(),
        scene.titleKo,
      );
      assert.equal((await content.innerHTML()).trim(), html, scene.id);
      assert.equal(await page.locator("iframe").count(), 0, scene.id);
      assert.equal(await dialog.locator("button, [role=button], input, select, [data-album], .album-player").count(), 0, scene.id);
      assert(await dialog.evaluate((node) => node.contains(document.activeElement)));
    }
    async function verifyClosed() {
      await dialog.waitFor({ state: "hidden" });
      await page.waitForFunction(() =>
        document.activeElement.matches("main") &&
        !document.querySelector("#exhibit-content").hasChildNodes(),
      );
    }
    const albumLinks = new Set();
    async function verifyLinks(root) {
      const links = await root.locator(".record-link").evaluateAll((nodes) =>
        nodes.map((node) => ({
          tag: node.tagName,
          href: node.getAttribute("href"),
          target: node.target,
          rel: node.rel.split(/\s+/),
          en: node.querySelector("en-text")?.textContent,
          ko: node.querySelector("ko-text")?.textContent,
          record: Boolean(node.closest(".record-entry")),
        })),
      );
      for (const link of links) {
        assert.equal(link.tag, "A");
        assert.match(link.href, /^https:\/\//);
        assert.equal(link.target, "_blank");
        assert(link.rel.includes("noopener"));
        assert(link.en?.trim() && /[가-힣]/.test(link.ko));
        const url = new URL(link.href);
        assert.notEqual(url.hostname, "embed.music.apple.com");
        if (url.hostname === "music.apple.com") {
          assert(link.record, link.href);
          assert.match(url.pathname, /^\/[^/]+\/album\/.+\/\d+$/);
          albumLinks.add(link.href);
        }
      }
      assert.equal(
        await root.locator(".record-entry:not(:has(a.record-link[href]))").count(),
        0,
        "Every record entry must retain its official link",
      );
    }

    const first = scenes.find((scene) => scene.hasTrack) || scenes[0];
    const second = scenes.find((scene) => scene !== first);
    const noArchive = expectedScenes.find((scene) => !scene.body.includes('class="exhibit-template"'));
    await go(noArchive);
    await page.keyboard.press("a");
    assert(await dialog.isHidden());
    assert.equal(await activeScene(), noArchive.id);
    await go(first);
    await open(first);
    await dialogTitle.click();
    for (const key of ["ArrowRight", "PageDown", "End", "m", "n", "r"])
      await page.keyboard.press(key);
    assert.equal(await activeScene(), first.id);
    assert(await dialog.isVisible());
    assert.equal(await page.locator("iframe").count(), 0);
    await page.keyboard.press("Escape");
    await verifyClosed();

    await open(first);
    await page.mouse.click(1, 1);
    await verifyClosed();
    assert.equal(await activeScene(), first.id, "Backdrop click stays on scene");

    await open(first);
    await go(second);
    await dialog.waitFor({ state: "hidden" });
    await open(second);
    await page.keyboard.press("Escape");
    await verifyClosed();

    await page.setViewportSize({ width: 390, height: 844 });
    let imageCount = 0;
    for (const scene of scenes) {
      await go(scene);
      await open(scene);
      await verifyLinks(content);
      assert(await content.locator("a.record-link").count(), scene.id);
      const layout = await dialog.evaluate((node) => ({
        dialogOverflow: node.scrollWidth - node.clientWidth,
        documentOverflow: document.documentElement.scrollWidth - innerWidth,
        width: node.getBoundingClientRect().width,
        height: node.getBoundingClientRect().height,
        bodyFont: parseFloat(getComputedStyle(node).fontSize),
        koreanFont: Math.min(
          ...Array.from(node.querySelectorAll("ko-text"), (text) =>
            parseFloat(getComputedStyle(text).fontSize),
          ),
        ),
      }));
      assert(
        layout.dialogOverflow <= 1 &&
          layout.documentOverflow <= 1 &&
          layout.width < 390 &&
          layout.height < 844 &&
          layout.bodyFont >= 16 &&
          layout.koreanFont >= 14,
        `${scene.id}: ${JSON.stringify(layout)}`,
      );
      for (const image of await content.locator("img").all()) {
        await image.scrollIntoViewIfNeeded();
        await page.waitForFunction((img) => img.complete && img.currentSrc, await image.elementHandle());
        const asset = await image.evaluate(async (img) => {
          await img.decode();
          const object = img.closest(".exhibit-object");
          return {
            file: img.getAttribute("src"),
            url: img.currentSrc,
            width: img.naturalWidth,
            credit: object.querySelector(".object-credit")?.textContent,
            source: object.querySelector("a.record-link")?.getAttribute("href"),
            en: object.querySelector("figcaption en-text")?.textContent,
            ko: object.querySelector("figcaption ko-text")?.textContent,
          };
        });
        assert(asset.width > 0, `${scene.id}: failed image ${asset.url}`);
        assert.equal(
          new URL(asset.url).origin,
          base.origin,
          `${scene.id}: ${asset.url}`,
        );
        const credit = credits.find((item) => item.file === asset.file);
        assert(credit, `${scene.id}: missing credit for ${asset.file}`);
        assert.equal(asset.credit, `${credit.author} · ${credit.date} · ${credit.license}`);
        assert.equal(asset.source, credit.source);
        assert(asset.en?.trim() && /[가-힣]/.test(asset.ko));
        imageCount++;
      }
      await page.keyboard.press("Escape");
      await verifyClosed();
    }
    assert(imageCount > 0, "Expected images in the rendered archives");

    await page.setViewportSize({ width: 1440, height: 900 });
    await go(second);
    await page.keyboard.press("r");
    assert(await page.locator("body.is-reading").count());
    await open(second);
    await page.keyboard.press("Escape");
    await verifyClosed();
    assert(await page.locator("body.is-reading").count());
    await verifyLinks(page.locator("main"));
    assert.equal(
      await page.locator("[data-album], .album-player, iframe").count(),
      0,
      "Official album links do not create players",
    );
    for (const url of [
      "https://music.apple.com/us/album/the-chronic/1668460963",
      "https://music.apple.com/us/album/stankonia/255836651",
      "https://music.apple.com/vc/album/trap-house/577629542",
      "https://music.apple.com/us/album/to-pimp-a-butterfly/1440871877",
      "https://music.apple.com/us/album/goodbye-good-riddance/1445927022",
    ]) assert(albumLinks.has(url), `Missing official album link: ${url}`);
    assert(albumLinks.size >= 24, "Expected the official album collection");
    assert.deepEqual(externalRequests, [], "Startup and keyboard-opened archives must not request external assets");
    assert.deepEqual(errors, []);
    console.log(
      `Archive checks passed for ${scenes.length} scenes, ${imageCount} local images and ${albumLinks.size} official album links, including mobile layout, credits, focus, navigation and reading mode.`,
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
