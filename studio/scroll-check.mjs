import { chromium } from "playwright";
import assert from "node:assert/strict";
import sharp from "sharp";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 },
    reducedMotion: "no-preference",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.url().endsWith("sadirov.glb")) console.log("GLB", r.status());
  });
  const wait = (ms) => page.waitForTimeout(ms);
  await page.goto("http://127.0.0.1:3043/", { waitUntil: "networkidle" });
  const host = page.locator(".space.loaded");
  await host.waitFor({ timeout: 9000 });
  const sample = () => host.evaluate((el) => JSON.parse(el.dataset.frame));
  await wait(2100);
  const idle = await sample();
  await wait(1150);
  const moved = await sample();
  console.log("idle", idle, moved);
  assert(moved[0] > idle[0] && moved[2] > idle[2]);
  for (const [width, height] of [
    [1366, 768],
    [768, 960],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await wait(850);
    if (width < 1000) {
      const menu = page.getByLabel("Navigation menu");
      await menu.click();
      await menu.click();
      assert((await sample())[0] > moved[0]);
    }
    const span = await page
      .locator(".reel")
      .evaluate((e) => e.offsetHeight - innerHeight);
    assert(span >= 1000);
    for (const [name, p] of [
      ["open", 0],
      ["split", 0.46],
      ["portrait", 1],
      ["about", 1.42],
      ["back", 0.46],
      ["reset", 0],
    ]) {
      await page.evaluate(
        (top) => scrollTo({ top, behavior: "smooth" }),
        span * p,
      );
      await wait(1500);
      const data = await sample();
      const top = await page
        .locator(".hero")
        .evaluate((e) => e.getBoundingClientRect().top);
      const alpha = await page
        .locator(".photo")
        .evaluate((e) => +getComputedStyle(e).opacity);
      console.log(width, name, top, alpha, data);
      if (p <= 1) assert(Math.abs(top) < 3);
      if (p === 0.46) assert(data[5] > 2 && data[3] < 12);
      if (p === 1) assert(alpha > 0.95);
      if (p === 0) assert(alpha === 0 && data[1] < 0.01 && data[5] < 0.1);
      await sharp(await page.screenshot())
        .resize(Math.min(width, 600))
        .toFile("output/playwright/verified-" + width + "-" + name + ".jpg");
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".reel:not(.playing)").waitFor({ state: "attached" });
  await wait(500);
  assert.equal(await page.locator(".pin-spacer,canvas").count(), 0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await host.waitFor();
  assert.equal(await page.locator(".pin-spacer").count(), 1);
  console.log("errors", errors);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
