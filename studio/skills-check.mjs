import { chromium } from "playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const issues = [];
  page.on("pageerror", (e) => {
    issues.push(e.message);
    console.log(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 220));
  });
  await page.goto("http://127.0.0.1:3043/", { waitUntil: "networkidle" });
  await page.locator(".space.loaded").waitFor({ timeout: 8000 });
  const wait = (t) => page.waitForTimeout(t);
  async function shot(label) {
    await sharp(await page.screenshot())
      .resize(Math.min(960, page.viewportSize().width))
      .toFile("output/playwright/skills-" + label + ".jpg");
  }
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [768, 1024],
    [1280, 670],
    [320, 660],
  ]) {
    await page.setViewportSize({ width, height });
    await wait(650);
    const [start, dist] = await page.evaluate(() => {
      const r = document.querySelector(".skill-run").getBoundingClientRect();
      return [
        scrollY + r.top - innerHeight * 0.68,
        r.height - innerHeight * 0.32,
      ];
    });
    await page.evaluate(
      (y) => scrollTo({ top: y, behavior: "instant" }),
      start - 80,
    );
    await wait(430);
    const samples = {};
    for (const p of width === 1440 || width === 390
      ? [0.15, 0.32, 0.48, 0.63, 0.77, 0.93, 0.48, 0.93]
      : [0.93]) {
      const reverse = !!samples[p];
      await page.evaluate(
        (y) => scrollTo({ top: y, behavior: "smooth" }),
        start + dist * p,
      );
      await wait(1200);
      const data = await page.evaluate(() => [
        document.documentElement.scrollWidth,
        ...Array.from(
          document.querySelectorAll(".branch"),
          (el) => +Number(el.style.getPropertyValue("--gap")).toFixed(2),
        ),
        ...Array.from(
          document.querySelectorAll(".system-title"),
          (el) => +Number(el.style.opacity).toFixed(2),
        ),
      ]);
      console.log(width, p, data.join(" "));
      assert.equal(data[0], width);
      if (p === 0.93) {
        assert.deepEqual(data.slice(1), [0, 0, 0, 0, 1, 1, 1, 1]);
        const bounds = await page.locator(".skill-stage").boundingBox();
        assert(Math.abs(bounds.y - Math.min(0, height - bounds.height)) < 2);
      }
      if (reverse) assert.deepEqual(data, samples[p]);
      else await shot(width + "-" + Math.round(p * 100));
      samples[p] = data;
    }
    for (const i of [0, 1, 2, 3]) {
      const btn = page.locator(".system").nth(i);
      await btn.click({ timeout: 2600 });
      await page.locator(".skill-detail").waitFor({ timeout: 1000 });
      assert.equal(
        await page.locator("#selected-system").innerText(),
        await btn.locator(".system-title").innerText(),
      );
      await page.keyboard.press("Escape");
    }
    await page.evaluate(() => document.activeElement.blur());
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await wait(800);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".reel:not(.playing)").waitFor({ state: "attached" });
  await page
    .locator(".skill-stage")
    .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await wait(650);
  await shot("paused");
  console.log("Issues", issues);
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
}
