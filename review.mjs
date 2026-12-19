import { chromium } from "playwright";
import sharp from "sharp";
import { AxeBuilder } from "@axe-core/playwright";
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    baseURL: "http://127.0.0.1:3043",
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => console.log(e.message));
  for (const path of ["/resume", "/"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    console.log(await page.title());
    if (!(await page.title())) throw Error("Missing title");
    if (path === "/resume") {
      const data = await page.pdf({
        path: "public/Abdulloh-Sadirov-CV.pdf",
        tagged: true,
        preferCSSPageSize: true,
        printBackground: true,
      });
      const pdf = await import("pdfjs-dist/legacy/build/pdf.mjs");
      const doc = await pdf.getDocument({ data: new Uint8Array(data) }).promise;
      const first = await doc.getPage(1);
      console.log(
        doc.numPages,
        (await first.getTextContent()).items
          .map((t) => t.str)
          .join(" ")
          .slice(-180),
      );
      const canvas = doc.canvasFactory.create(595, 842);
      await first.render({
        canvasContext: canvas.context,
        viewport: first.getViewport({ scale: 1 }),
      }).promise;
      await sharp(canvas.canvas.toBuffer("image/png"))
        .resize(400)
        .toFile("output/playwright/pdf.png");
    }
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(240);
      console.log(
        width,
        await page.evaluate(() => document.documentElement.scrollWidth),
      );
      if (path === "/" && [1440, 390, 768].includes(width))
        await sharp(await page.screenshot())
          .resize(width === 1440 ? 800 : 360)
          .toFile("output/playwright/" + width + ".png");
    }
    if (path === "/") {
      await page.getByRole("button", { name: "Navigation menu" }).click();
      await page.keyboard.press("Escape");
      await page.locator("nav").waitFor({ state: "hidden", timeout: 2000 });
      await page.locator("#workflow summary").last().press("Enter");
      if (
        (await page
          .locator("#workflow details")
          .last()
          .getAttribute("open")) === null
      )
        throw Error("Workflow");
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.locator(".reel:not(.playing)").waitFor({ timeout: 3000 });
    } else {
      const download = page.waitForEvent("download");
      await page.getByText("Download CV").click();
      console.log((await download).suggestedFilename());
    }
    const result = await new AxeBuilder({ page }).analyze();
    console.log(result.violations.map((v) => [v.id, v.nodes[0].target]));
  }
} finally {
  await browser.close();
}
