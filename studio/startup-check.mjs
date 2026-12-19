import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  for (const scenario of ["auto", "prompt", "static", "retry"]) {
    const phone = scenario === "prompt" || scenario === "static";
    const page = await browser.newPage({
      viewport: phone
        ? { width: 390, height: 844 }
        : { width: 1280, height: 720 },
      isMobile: phone,
      hasTouch: phone,
      reducedMotion: phone ? "reduce" : "no-preference",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    if (scenario === "retry")
      await page.route("**/sadirov.glb", (r) => r.abort(), { times: 1 });
    await page.goto(process.argv[2] || "http://127.0.0.1:3044/");
    const dialog = page.locator(".motion-entry");
    if (scenario !== "auto") {
      await dialog.waitFor({ timeout: 8000 });
      if (scenario === "static") await page.locator(".skip-motion").tap();
      else if (phone) await page.locator(".launch").tap();
      else await page.locator(".launch").click();
    }
    await dialog.waitFor({ state: "detached" });
    if (scenario === "static") {
      assert.equal(await page.locator("canvas").count(), 0);
      await page.locator(".nextFrame").waitFor();
    } else {
      const model = page.locator(".space.loaded canvas");
      await model.waitFor({ timeout: 10000 });
      await page.waitForTimeout(2150);
      const before = await model.screenshot();
      await page.waitForTimeout(700);
      assert(!before.equals(await model.screenshot()));
      assert.equal(await page.locator(".pin-spacer").count(), 1);
      await page.evaluate(() => scrollTo({ top: 900, behavior: "instant" }));
      await page.waitForTimeout(800);
      assert(
        await page
          .locator(".nextFrame")
          .evaluate((el) => +getComputedStyle(el).opacity > 0.5),
      );
    }
    assert.deepEqual(errors, []);
    console.log(scenario, "OK");
    await page.close();
  }
} finally {
  await browser.close();
}
