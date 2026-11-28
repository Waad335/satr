// Renders the concept pages for design review. Run with NODE_PATH pointing at the global playwright.
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const dir = __dirname;
  const browser = await chromium.launch();
  const shots = [
    { file: "homepage-en.html", out: "homepage-en-desktop.png", w: 1280, h: 900, dsf: 2 },
    { file: "homepage-en.html", out: "homepage-en-mobile.png", w: 390, h: 844, dsf: 2, full: true },
    { file: "homepage-ar.html", out: "homepage-ar-desktop.png", w: 1280, h: 900, dsf: 2 },
    { file: "homepage-ar.html", out: "homepage-ar-mobile.png", w: 390, h: 844, dsf: 2, full: true },
  ];
  for (const s of shots) {
    const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: s.dsf });
    const page = await ctx.newPage();
    await page.goto("file://" + path.join(dir, s.file), { waitUntil: "load" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await page.screenshot({ path: path.join(dir, s.out), fullPage: !!s.full });
    console.log(s.out, "horizontal overflow px:", overflow);
    await ctx.close();
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
