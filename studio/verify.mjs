import { chromium } from "playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 300));
  });
  page.on("response", (r) => {
    if (/webm|glb/.test(r.url())) console.log(r.status(), r.url());
  });
  await page.route("**/*", (r) =>
    new URL(r.request().url()).origin === "http://127.0.0.1:3043"
      ? r.continue()
      : r.abort(),
  );
  await page.goto("http://127.0.0.1:3043/", { waitUntil: "networkidle" });
  console.log(await page.title());
  const sleep = (t) => page.waitForTimeout(t);
  async function shot(n, w = 460) {
    await sharp(await page.screenshot())
      .resize(w)
      .toFile("output/playwright/f-" + n + ".jpg");
  }
  const scroll = async (y) => {
    await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), y);
    await sleep(780);
  };
  await page.locator(".space.loaded").waitFor({ timeout: 10000 });
  await sleep(2100);
  await shot("start", 900);
  await page.mouse.move(900, 400);
  await page.mouse.down();
  await page.mouse.move(1020, 400, { steps: 4 });
  await page.mouse.up();
  await shot("drag", 640);
  for (const y of [330, 635, 808]) {
    await scroll(y);
    await shot(y, 680);
  }
  for (const sel of [
    "#about",
    "#projects article:first-child",
    "#projects article:last-child",
    "#expertise",
    "#ai figure",
    "#ai article:nth-child(4)",
    "#workflow",
    "#journey",
    "#approach",
    "#contact",
  ]) {
    const node = page.locator(sel);
    await node.evaluate((e) =>
      e.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await sleep(820);
    const video = node.locator("video");
    if (await video.count()) {
      const status = () =>
        video.evaluate((v) => [
          v.currentTime,
          v.duration,
          v.videoWidth,
          v.paused,
          v.getVideoPlaybackQuality().totalVideoFrames,
        ]);
      const start = await status();
      await sleep(750);
      const end = await status();
      console.log(sel, start, end);
      assert(end[0] !== start[0] && end[4] > start[4] && !end[3]);
      await node
        .locator("figure button, :scope > button")
        .first()
        .click({ timeout: 2500 });
      assert((await status())[3]);
      await node
        .locator("figure button, :scope > button")
        .first()
        .click({ timeout: 2500 });
    }
    await shot(sel.replace(/[^a-z0-9]/gi, ""), 560);
  }
  for (const width of [390, 768, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await scroll(0);
    await sleep(500);
    await page.mouse.move(15, 70);
    await sleep(420);
    await shot(width, Math.min(460, width));
    await scroll(750);
    await shot(width + "portrait", Math.min(460, width));
    console.log(
      width,
      await page.evaluate(() => document.documentElement.scrollWidth),
    );
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await scroll(0);
  await shot("reduced", 320);
  console.log(errors);
} finally {
  await browser.close();
}
