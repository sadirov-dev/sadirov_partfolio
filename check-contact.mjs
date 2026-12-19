import { chromium } from "playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 320, height: 844 } });
  await page.goto("http://127.0.0.1:3043/", { waitUntil: "networkidle" });
  await page.locator("canvas").waitFor();
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await page.waitForTimeout(450);
    await page.evaluate(() => scrollTo({ top: 100000, behavior: "instant" }));
    await page.waitForTimeout(950);
    const rect = await page.locator(".email").boundingBox();
    console.log(width, rect);
    await sharp(await page.screenshot())
      .resize(Math.min(480, width))
      .toFile("output/playwright/m-contact" + width + ".jpg");
    assert(rect.x + rect.width <= width);
    await page.locator(".email").click({ trial: true, timeout: 2000 });
  }
} finally {
  await browser.close();
}
