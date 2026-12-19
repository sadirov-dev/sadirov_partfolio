import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { once } from "node:events";
import sharp from "sharp";
import { homedir } from "node:os";
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const name of process.argv.slice(2)) {
    const page = await browser.newPage();
    await page.route("**/*", (route) => {
      const asset = new URL(route.request().url()).pathname.slice(1);
      if (!asset)
        return route.fulfill({
          contentType: "text/html",
          body: '<body style="background:black"></body>',
        });
      if (!["films.js", "three.module.js", "three.core.js"].includes(asset))
        return route.abort();
      return route.fulfill({
        path:
          (asset === "films.js" ? "studio/" : "node_modules/three/build/") +
          asset,
        contentType: "application/javascript",
      });
    });
    await page.goto("http://localhost/");
    await page.evaluate(async (name) => {
      const { film } = await import("/films.js");
      window.draw = film(name);
    }, name);
    const ff = spawn(
      homedir() + "/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac",
      [
        "-loglevel",
        "error",
        "-y",
        "-f",
        "image2pipe",
        "-framerate",
        "24",
        "-c:v",
        "mjpeg",
        "-i",
        "pipe:0",
        "-an",
        "-pix_fmt",
        "yuv420p",
        "-c:v",
        "libvpx-vp9",
        "-threads",
        "4",
        "-speed",
        "4",
        "-crf",
        "24",
        "-b:v",
        "0",
        "public/" + name + ".webm",
      ],
      { stdio: ["pipe", "ignore", "inherit"] },
    );
    const closed = once(ff, "close");
    for (let i = 0; i < 144; i++) {
      const data = Buffer.from(
        await page.evaluate((i) => window.draw((i * 2 * Math.PI) / 144), i),
        "base64",
      );
      if (i === 0) {
        await sharp(data)
          .webp({ quality: 91 })
          .toFile("public/" + name + ".webp");
        await sharp(data)
          .resize(480)
          .toFile("output/playwright/" + name + ".jpg");
      }
      if (!ff.stdin.write(data)) await once(ff.stdin, "drain");
    }
    ff.stdin.end();
    if ((await closed)[0]) throw Error(name);
    console.log(name, "complete");
    await page.close();
  }
} finally {
  await browser.close();
}
