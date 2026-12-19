import { chromium } from "playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
const browser = await chromium.launch();
const failures = [];
const base = "http://127.0.0.1:3043";
const sizes = [
  [320, 568],
  [568, 320],
  [844, 390],
  [768, 1024],
  [1024, 768],
  [390, 844],
  [360, 640],
  [667, 375],
  [932, 430],
  [600, 800],
  [720, 540],
  [1024, 1366],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [2560, 1080],
];
try {
  for (const mobile of [true, false]) {
    const page = await browser.newPage({ isMobile: mobile, hasTouch: mobile });
    page.on("pageerror", (err) => failures.push(err.message));
    for (const route of ["/", "/resume"]) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      if (route === "/") await page.waitForTimeout(1200);
      for (const [width, height] of sizes.filter(
        ([w]) => mobile === w <= 1024,
      )) {
        const key = width + "x" + height;
        await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await page.setViewportSize({ width, height });
        await page.waitForTimeout(route === "/" ? 550 : 100);
        const shot = async (name) => {
          if ([568, 844, 320, 768, 1024, 390, 1440].includes(width))
            await sharp(await page.screenshot())
              .resize(Math.min(width, 680))
              .toFile("output/playwright/" + key + "-" + name + ".jpg");
        };
        const bad = await page.evaluate(() => {
          const errors = [];
          if (document.documentElement.scrollWidth > innerWidth + 1)
            errors.push("overflow");
          for (const el of document.querySelectorAll(
            "h1,h2,h3,p,summary,a,button,.tools,footer,pre",
          )) {
            if (
              !el.offsetWidth ||
              el.closest(".system") ||
              el.matches(".space,.sr-only")
            )
              continue;
            if (el.scrollWidth > el.clientWidth + 3 && el.clientWidth)
              errors.push(el.tagName + " " + el.innerText.slice(0, 18));
          }
          return errors;
        });
        if (bad.length) failures.push([key, route, bad]);
        if (route != "/") {
          await shot("cv");
          continue;
        }
        await shot("hero");
        if (width <= 1000) {
          await page.locator(".menu").click();
          if (
            await page
              .locator("nav")
              .evaluate((n) => n.getBoundingClientRect().bottom > innerHeight)
          )
            failures.push([key, "menu"]);
          await page.locator(".menu").click();
        }
        for (const scene of ["portrait", "skills"]) {
          await page.evaluate((scene) => {
            const el = document.querySelector(
              scene === "skills" ? ".skill-run" : ".pin-spacer",
            );
            scrollTo({
              top:
                el.getBoundingClientRect().bottom +
                scrollY -
                innerHeight -
                (scene === "skills"
                  ? 90
                  : Math.max(1050, innerHeight * 1.75) * 0.18),
              behavior: "instant",
            });
          }, scene);
          await page.waitForTimeout(530);
          await shot(scene);
          const issue = await page.evaluate((scene) => {
            const rect = (s) =>
              document.querySelector(s).getBoundingClientRect();
            const nodes = scene === "skills" ? ".system-copy" : ".nextFrame";
            const top = rect(
              scene === "skills" ? ".skill-heading" : "header",
            ).bottom;
            const bottom = scene === "skills" ? innerHeight : rect(".foot").top;
            return [...document.querySelectorAll(nodes)]
              .map((el) => el.getBoundingClientRect())
              .filter(
                (r) =>
                  r.top < top - 1 ||
                  r.bottom > bottom + 1 ||
                  r.left < 0 ||
                  r.right > innerWidth,
              )
              .map((r) => [r.top, r.bottom, top, bottom].map(Math.round));
          }, scene);
          if (issue.length) failures.push([key, scene, issue]);
        }
        console.log(key);
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify(failures));
assert.equal(failures.length, 0);
