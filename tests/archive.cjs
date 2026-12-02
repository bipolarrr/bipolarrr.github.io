const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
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
    const albumRequests = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (/^https?:$/.test(url.protocol) && url.origin !== base.origin)
        externalRequests.push(url.href);
    });
    await page.route("https://embed.music.apple.com/**", (route) => {
      albumRequests.push(route.request().url());
      return route.fulfill({
        contentType: "text/html",
        body: "<button>Play preview</button>",
      });
    });
    await page.goto(new URL("hip-hop.html", base).href);

    const dialog = page.locator("#exhibit-dialog");
    const dialogTitle = dialog.locator("#exhibit-title");
    const content = dialog.locator("#exhibit-content");
    const closeButton = dialog.locator("[data-close]");
    await dialog.waitFor({ state: "hidden" });
    assert.equal(await content.innerHTML(), "", "Archive contents start inert");
    assert.equal(await page.locator("iframe").count(), 0);

    const scenes = await page.locator(".scene").evaluateAll((nodes) =>
      nodes
        .filter((scene) => scene.querySelector("button[data-exhibit]"))
        .map((scene) => ({
          id: scene.id,
          title: scene.dataset.title,
          titleKo: scene.dataset.titleKo,
          hasTrack: Boolean(scene.querySelector("[data-track]")),
          hasAlbum: Boolean(
            scene
              .querySelector("template.exhibit-template")
              ?.content.querySelector("button[data-album]"),
          ),
        })),
    );
    assert(scenes.length >= 2, "Expected archives in multiple scenes");

    const sceneLocator = (scene) => page.locator(`#${scene.id}`);
    const opener = (scene) => sceneLocator(scene).locator("button[data-exhibit]");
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
      await opener(scene).click();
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
    }
    async function verifyClosed(scene) {
      await dialog.waitFor({ state: "hidden" });
      await page.waitForFunction(
        (id) =>
          document.activeElement.matches("button[data-exhibit]") &&
          document.activeElement.closest(".scene")?.id === id,
        scene.id,
      );
    }

    const first = scenes.find((scene) => scene.hasTrack) || scenes[0];
    const second = scenes.find((scene) => scene !== first);
    await go(first);
    await open(first);
    await dialogTitle.click();
    for (const key of ["ArrowRight", "PageDown", "End", "m", "n", "r"])
      await page.keyboard.press(key);
    assert.equal(await activeScene(), first.id);
    assert(await dialog.isVisible());
    assert.equal(await page.locator("iframe").count(), 0);
    await page.keyboard.press("Escape");
    await verifyClosed(first);

    await open(first);
    await page.mouse.click(1, 1);
    await verifyClosed(first);
    assert.equal(await activeScene(), first.id, "Backdrop click stays on scene");

    await open(first);
    await go(second);
    await dialog.waitFor({ state: "hidden" });
    await open(second);
    await closeButton.click();
    await verifyClosed(second);

    await page.setViewportSize({ width: 390, height: 844 });
    let imageCount = 0;
    for (const scene of scenes) {
      await go(scene);
      await open(scene);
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
          try {
            await img.decode();
            return { url: img.currentSrc, width: img.naturalWidth };
          } catch {
            return { url: img.currentSrc || img.src, width: 0 };
          }
        });
        assert(asset.width > 0, `${scene.id}: failed image ${asset.url}`);
        assert.equal(
          new URL(asset.url).origin,
          base.origin,
          `${scene.id}: ${asset.url}`,
        );
        imageCount++;
      }
      await closeButton.click();
      await verifyClosed(scene);
    }
    assert(imageCount > 0, "Expected images in the rendered archives");

    await page.setViewportSize({ width: 1440, height: 900 });
    await go(second);
    await page.locator("#presentation-tools summary").click();
    await page.locator("#mode-button").click();
    assert(await page.locator("body.is-reading").count());
    await open(second);
    await page.keyboard.press("Escape");
    await verifyClosed(second);
    assert(await page.locator("body.is-reading").count());
    assert.deepEqual(externalRequests, [], "Albums and links must start inert");
    assert.deepEqual(albumRequests, []);

    const albumFrame = ".album-player iframe";
    async function showAlbum(record) {
      const button = record.locator("button[data-album]");
      const frame = record.locator(albumFrame);
      assert.equal(await frame.count(), 0);
      assert.equal(await button.locator("en-text").textContent(), "View album");
      assert.equal(await button.locator("ko-text").textContent(), "음반 열람");
      const url = await button.getAttribute("data-album");
      const request = page.waitForRequest((req) => req.url() === url);
      await button.click();
      await frame.scrollIntoViewIfNeeded();
      await request;
      const attributes = await frame.evaluate((node) => ({
        src: node.src,
        title: node.title,
        allow: node.allow,
        loading: node.loading,
        width: node.width,
        height: node.height,
      }));
      assert.equal(attributes.src, url);
      assert.equal(
        attributes.title,
        await button.getAttribute("data-album-title"),
      );
      assert.equal(
        attributes.allow,
        "encrypted-media; clipboard-write; autoplay",
      );
      assert.equal(attributes.loading, "lazy");
      assert.equal(attributes.width, "100%");
      assert.equal(attributes.height, "450");
      assert(!new URL(attributes.src).searchParams.has("autoplay"));
      assert.equal(await button.getAttribute("aria-expanded"), "true");
      assert.equal(await button.locator("en-text").textContent(), "Hide album");
      assert.equal(await button.locator("ko-text").textContent(), "음반 닫기");
      await record
        .frameLocator(albumFrame)
        .getByRole("button", { name: "Play preview" })
        .click();
    }

    await page.locator("#presentation-tools summary").click();
    await page.locator("#mode-button").click();
    const albumScene = scenes.find((scene) => scene.hasAlbum);
    assert(albumScene, "Expected an album button in a scene archive");
    const recordSelector = ".record-entry:has(button[data-album])";
    const archivedAlbum = content.locator(recordSelector).first();
    await go(albumScene);
    await open(albumScene);
    await showAlbum(archivedAlbum);
    assert.equal(
      await activeScene(),
      albumScene.id,
      "Album stays on its scene",
    );
    await archivedAlbum.locator("button[data-album]").click();
    assert.equal(await archivedAlbum.locator(albumFrame).count(), 0);
    assert.equal(
      await archivedAlbum
        .locator("button[data-album]")
        .getAttribute("aria-expanded"),
      "false",
    );
    await showAlbum(archivedAlbum);
    await closeButton.click();
    await verifyClosed(albumScene);
    await dialog.locator(albumFrame).waitFor({ state: "detached" });
    await open(albumScene);
    await page.keyboard.press("Escape");
    await verifyClosed(albumScene);

    const inlineAlbum = page.locator(`.scene ${recordSelector}`).first();
    if (await inlineAlbum.count()) {
      const id = await inlineAlbum.evaluate(
        (record) => record.closest(".scene").id,
      );
      await go({ id });
      await showAlbum(inlineAlbum);
      assert.equal(await activeScene(), id, "Inline album stays on its scene");
      const destination = id === "sources" ? "intro" : "sources";
      await go({ id: destination });
      assert.equal(await inlineAlbum.locator(albumFrame).count(), 0);

      await go({ id });
      await page.locator("#presentation-tools summary").click();
      await page.locator("#mode-button").click();
      await showAlbum(inlineAlbum);
      await page.locator(`#${destination}`).evaluate((scene) =>
        scene.scrollIntoView({ behavior: "instant", block: "start" }),
      );
      await page.waitForFunction((id) => location.hash === `#${id}`, destination);
      assert.equal(await inlineAlbum.locator(albumFrame).count(), 0);
    }
    assert(albumRequests.length > 0);
    assert.deepEqual(externalRequests, albumRequests, "Only opted-in embeds load");
    assert.deepEqual(errors, []);
    console.log(
      `Archive checks passed for ${scenes.length} scenes and ${imageCount} local images, including mobile layout, focus, navigation, reading mode and opt-in album embeds.`,
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
