import { chromium } from "playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 800 },
  });
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 200));
  });
  await page.goto("http://127.0.0.1:3043/", { waitUntil: "networkidle" });
  await page.locator(".space.loaded").waitFor({ timeout: 8000 });
  const wait = (ms) => page.waitForTimeout(ms);
  const inspect = async (name, y) => {
    await page.evaluate(
      (top) => scrollTo({ top, behavior: "instant" }),
      Math.round(y),
    );
    await wait(655);
    const result = await page.evaluate(() => [
      scrollY,
      document.documentElement.scrollWidth,
      ...Array.from(document.querySelectorAll(".trace-line"), (el) =>
        Math.round(
          100 *
            (1 - parseFloat(el.style.strokeDashoffset) / el.getTotalLength()),
        ),
      ),
    ]);
    console.log(name, result.join(" "));
    await sharp(await page.screenshot())
      .resize(Math.min(660, page.viewportSize().width))
      .toFile("output/playwright/trace-" + name + ".jpg");
    return result;
  };
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 800 });
    await wait(950);
    const shots = await page.evaluate(() => {
      const center = (sel, ratio = 0.5) => {
        const r = document.querySelector(sel).getBoundingClientRect();
        return r.top + scrollY + r.height * ratio - innerHeight * 0.5;
      };
      const end = document.querySelector(".reel").offsetHeight - innerHeight;
      return {
        emerge: end * 0.81,
        portrait: end,
        link: end + innerHeight * 0.34,
        about: center("#about"),
        iku: center("#projects .film"),
        bridge: center("#projects article:last-child", 0),
        edu: center("#projects article:last-child .film"),
        skills: center(".skill-run"),
        network: center("#ai .film"),
        ai: center("#ai .film") + innerHeight * 0.25,
        workflow: center("#workflow"),
        journey: center("#journey"),
        approach: center("#approach"),
        contact: document.documentElement.scrollHeight,
      };
    });
    const samples = {};
    for (const [k, y] of Object.entries(shots))
      samples[k] = await inspect(width + k, y);
    const rev = await inspect(width + "reverse", shots.network);
    assert.deepEqual(rev, samples.network);
    assert.equal(rev[1], width);
    await inspect(width + "top", 0);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".reel:not(.playing)").waitFor({ state: "attached" });
  assert.equal(await page.locator(".story-trace").count(), 0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator(".space.loaded").waitFor();
  assert.equal(await page.locator(".story-trace").count(), 1);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
