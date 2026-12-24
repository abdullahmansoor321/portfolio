import { chromium } from "playwright";
import fs from "node:fs";

// Render and downsample once, keeping trigonometry and canvas work out of the site.
const browser = await chromium.launch(
  process.env.CHROME ? { channel: "chrome" } : {},
);
try {
  const page = await browser.newPage();
  await page.setContent(fs.readFileSync("tools/forms.html", "utf8"));
  for (let index = 0; index < 3; index++) {
    await page.evaluate((i) => draw(i), index);
    for (const width of [1440, 720]) {
      const data = await page.evaluate((width) => {
        const output = document.createElement("canvas");
        output.width = width;
        output.height = (width * 2120) / 2400;
        const context = output.getContext("2d");
        context.imageSmoothingQuality = "high";
        context.drawImage(
          document.querySelector("canvas"),
          0,
          0,
          width,
          output.height,
        );
        return output.toDataURL("image/webp", 0.91).split(",")[1];
      }, width);
      fs.writeFileSync(
        "public/form-" + index + (width === 720 ? "-small" : "") + ".webp",
        Buffer.from(data, "base64"),
      );
    }
  }
} finally {
  await browser.close();
}
