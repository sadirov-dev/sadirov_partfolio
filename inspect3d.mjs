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
  page.on("pageerror", (e) => console.log(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") console.log(msg.text().slice(0, 500));
  });
  await page.route("**/*", (r) =>
    new URL(r.request().url()).origin === "http://127.0.0.1:3043"
      ? r.continue()
      : r.abort(),
  );
  await page.goto("http://127.0.0.1:3043/", { waitUntil: "networkidle" });
  const canvas = page.locator(".space canvas");
  await canvas.waitFor({ timeout: 12000 });
  await page.waitForTimeout(1550);
  async function shot(name, width) {
    await sharp(await page.screenshot())
      .resize(width)
      .toFile("output/playwright/" + name + ".jpg");
  }
  await shot("orbit", 900);
  await page.locator(".space").click();
  await page.mouse.move(1040, 420);
  await page.mouse.down();
  await page.mouse.move(1220, 450, { steps: 6 });
  await page.mouse.up();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".reel:not(.playing)").waitFor({ state: "attached" });
  assert.equal(await canvas.count(), 0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await canvas.waitFor();
  await page.locator(".actions a").first().click();
  await page.waitForTimeout(2000);
  assert.equal(
    await page.locator("#projects h2").innerText(),
    "Selected Projects",
  );
  await shot("Projects", 800);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(700);
  for (const width of [1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width > 700 ? 900 : 844 });
    await page.waitForTimeout(500);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    if (width === 390 || width === 768)
      await shot("orbit" + width, width === 768 ? 480 : 390);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForTimeout(250);
  assert.equal(await canvas.count(), 0);
  console.log("Motion preferences, responsive widths, reduced motion OK");
} finally {
  await browser.close();
}
