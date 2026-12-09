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
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("https://www.youtube.com/embed/**", (r) =>
      r.fulfill({ contentType: "text/html", body: "<button>Play</button>" }),
    );
    await page.route("https://www.youtube.com/iframe_api", (r) => r.abort());
    await page.goto(new URL("hip-hop.html", process.env.TEST_URL || "http://127.0.0.1:4173").href);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    const ids = await page
      .locator(".scene")
      .evaluateAll((nodes) => nodes.map((n) => n.id));
    const cover = page.locator("#intro h1");
    for (const language of ["ko", "en", "both"]) {
      await page.keyboard.press("m");
      await page.selectOption("#display-language", language);
      await page.keyboard.press("Escape");
      assert.equal(await cover.locator("en-text").first().isVisible(), language !== "ko");
      assert.equal(await cover.locator("ko-text").first().isVisible(), language !== "en");
    }
    const report = [];
    for (const id of ids) {
      await page.evaluate((id) => (location.hash = id), id);
      await page.waitForFunction(
        (id) => document.querySelector(".scene.active")?.id === id,
        id,
      );
      if (id === "why-i-like-hip-hop") {
        const closing = page.locator(".scene.active .scene-body");
        assert.equal((await closing.textContent()).trim(), "Honesty");
        assert(await closing.getByRole("heading", { name: "Honesty" }).isVisible());
        report.push({ id, pairs: 0, untranslated: [], bad: [] });
        continue;
      }
      const result = await page
        .locator(".scene.active .scene-body")
        .evaluate((root) => {
          const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
          const untranslated = [];
          while (walker.nextNode()) {
            const n = walker.currentNode;
            if (
              /[가-힣]/.test(n.textContent) &&
              !n.parentElement.closest("ko-text")
            )
              untranslated.push(n.textContent);
          }
          if (root.querySelector(".recording-slot")) {
            const title = root.querySelector("#track-title ko-text");
            return {pairs: root.querySelectorAll("ko-text").length, untranslated,
              bad: title?.textContent === root.closest(".scene").dataset.titleKo ? [] : ["missing recording title"]};
          }
          const pairs = [...root.querySelectorAll("ko-text")];
          const bad = pairs
            .filter((ko) => {
              const en = ko.previousElementSibling;
              if (en?.tagName !== "EN-TEXT") return true;
              const size = parseFloat(getComputedStyle(ko).fontSize);
              const primary = parseFloat(getComputedStyle(en).fontSize);
              if (ko.closest(".focus-exhibition")) {
                const minimum = ko.closest(".focus-copy") ? 22
                  : ko.closest(".ex-heading h2") ? 24 : 16;
                return size < minimum || ko.offsetTop < en.offsetTop + en.offsetHeight - 1;
              }
              const heading = !!ko.closest("h1,h2,.protest-type");
              const expected = heading
                ? Math.max(14, primary * 0.3)
                : Math.min(18, Math.max(14, primary * 0.8));
              return (
                (Math.abs(size - expected) > 0.1 &&
                  !ko.closest(".date-note")) ||
                ko.offsetTop < en.offsetTop + en.offsetHeight - 1
              );
            })
            .map((n) => n.textContent);
          return { pairs: pairs.length, untranslated, bad };
        });
      assert(result.pairs >= 3, `${id}: missing translations`);
      assert.deepEqual(
        result.untranslated,
        [],
        `${id}: Korean in primary copy`,
      );
      assert.deepEqual(result.bad, [], `${id}: translation size or placement`);
      report.push({ id, ...result });
    }
    await page.evaluate(() => (location.hash = "party-on-vinyl"));
    await page.waitForFunction(() => document.querySelector(".scene.active").id === "party-on-vinyl");
    await page.keyboard.press("ArrowRight");
    assert.equal(
      await page.locator("#track-title en-text").textContent(),
      "Rapper’s Delight",
    );
    const translatedTitle = page.locator("#track-title ko-text");
    assert(await translatedTitle.isVisible());
    assert.match(await translatedTitle.textContent(), /[가-힣]/);
    const lyricPairs = await page.locator(".lyric-line").evaluateAll((rows) =>
      rows.map((row) => ({
        en: row.querySelector("en-text")?.textContent,
        ko: row.querySelector("ko-text")?.textContent,
      })),
    );
    assert(lyricPairs.length > 0);
    assert(lyricPairs.every(({ en, ko }) => en && ko && !/[가-힣]/.test(en)));
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("n");
    assert(await page.locator("#notes-dialog").isVisible());
    const notes = await page.locator("#notes-content > p").allTextContents();
    assert(
      notes.length > 0 && notes.every((p) => !/[가-힣]/.test(p)),
      "Spoken notes must be English",
    );
    await page.keyboard.press("Escape");
    await page.keyboard.press("l");
    assert(await page.locator("#lab-dialog").isVisible());
    await page.keyboard.press("4");
    assert(
      (await page.locator("#beat-description en-text").textContent()).includes(
        "140 BPM",
      ),
    );
    assert(await page.locator("#beat-description ko-text").textContent());
    assert.deepEqual(errors, []);
    fs.mkdirSync("test-results", { recursive: true });
    fs.writeFileSync(
      "test-results/bilingual-report.json",
      JSON.stringify(report, null, 2),
    );
    console.log(
      JSON.stringify({
        scenes: report.length,
        translationPairs: report.reduce((n, r) => n + r.pairs, 0),
      bodyKorean: "Focus pages: body >=22px, heading >=24px, captions/actions >=16px; Korean below English",
        dynamicCopy: "passed",
        englishNotes: "passed",
      }),
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
