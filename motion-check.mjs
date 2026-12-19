import { chromium } from "playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (["error", "warning"].includes(m.type()))
      console.log(m.text().slice(0, 150));
  });
  await page.route("**/*", (r) =>
    new URL(r.request().url()).origin === "http://127.0.0.1:3043"
      ? r.continue()
      : r.abort(),
  );
  await page.goto("http://127.0.0.1:3043/", { waitUntil: "networkidle" });
  await page.locator(".space canvas").waitFor({ timeout: 10000 });
  const wait = (t) => page.waitForTimeout(t);
  const scroll = async (y) =>
    page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), y);
  const snap = async (name, w = 480) =>
    sharp(await page.screenshot())
      .resize(w)
      .toFile("output/playwright/m-" + name + ".jpg");
  await wait(1600);
  await snap("intro", 800);
  const action = page.locator(".actions a").first();
  await action.hover({ position: { x: 16, y: 14 } });
  await wait(450);
  console.log("magnetic", await action.evaluate((e) => e.style.transform));
  await page.mouse.move(1140, 340);
  await page.locator(".space").click();
  await wait(400);
  await snap("spin");
  for (const y of [180, 360, 540, 715]) {
    await scroll(y);
    await wait(640);
    await snap(y, 840);
    console.log(
      y,
      await page
        .locator(".hero")
        .evaluate((e) => [
          e.getBoundingClientRect().top,
          getComputedStyle(e.querySelector(".photo")).opacity,
        ]),
    );
  }
  const sections = await page.evaluate(() =>
    [...document.querySelectorAll(".content section")].map((s) => [
      s.id,
      scrollY + s.getBoundingClientRect().top,
      s.offsetHeight,
    ]),
  );
  console.log(sections);
  let pos = 715;
  for (const [id, top, height] of sections) {
    for (const offset of [-255, 0, ...(height > 900 ? [height - 750] : [])]) {
      const target = Math.floor(top + offset);
      for (; pos < target; pos += 110) {
        await scroll(pos);
        await wait(20);
      }
      await scroll(target);
      await wait(560);
      await snap(id + offset, 375);
    }
  }
  await scroll(1e5);
  await wait(800);
  await snap("end");
  console.log(
    "end",
    await page.evaluate(() => [
      scrollY,
      innerHeight,
      document.documentElement.scrollHeight,
      document.documentElement.scrollWidth,
      getComputedStyle(document.querySelector(".reading")).transform,
    ]),
  );
  const project = page.locator("#projects article").first();
  await page
    .locator("#projects")
    .evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
  await wait(800);
  const box = await project.boundingBox();
  await page.mouse.move(box.x + 50, box.y + 110);
  await wait(450);
  console.log("tilt", await project.evaluate((e) => e.style.transform));
  await page.locator("#expertise summary").first().click();
  await wait(700);
  await snap("expanded");
  await page.locator("#expertise summary").first().click();
  await scroll(0);
  await wait(800);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".reel:not(.playing)").waitFor({ state: "attached" });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator(".space canvas").waitFor();
  for (const width of [1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await scroll(0);
    await wait(900);
    console.log(
      "width",
      width,
      await page.evaluate(() => document.documentElement.scrollWidth),
    );
    await snap(width, Math.min(width, 460));
    await scroll(470);
    await wait(650);
    await snap(width + "core", Math.min(width, 460));
  }
  await scroll(100000);
  await wait(850);
  await snap("mobileEnd", 320);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await wait(500);
  assert.equal(await page.locator("canvas").count(), 0);
  console.log("errors", errors);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
