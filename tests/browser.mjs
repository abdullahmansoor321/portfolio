import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { build, preview } from "astro";
import assert from "node:assert/strict";
import { mkdirSync, cpSync, appendFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const browser = await chromium.launch(
  process.env.CHROME ? { channel: "chrome" } : {},
);
const server = await preview({ server: { host: "127.0.0.1", port: 4431 } });
const base = "http://127.0.0.1:" + server.port;
const errors = [];
const issues = [];
async function audit(page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  for (const v of violations)
    issues.push([
      page.url(),
      v.id,
      v.nodes[0].target,
      v.nodes[0].failureSummary,
    ]);
}
async function inspect(page) {
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    page.url() + " overflow",
  );
  await page.evaluate(() =>
    Promise.all(
      [...document.images]
        .filter((i) => i.getAttribute("src"))
        .map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
    ),
  );
}
let fixture;
try {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 940 },
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.addInitScript(() => {
    window.metrics = { cls: 0 };
    for (const type of ["largest-contentful-paint", "layout-shift"])
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          if (type === "largest-contentful-paint")
            window.metrics.lcp = Math.round(e.startTime);
          else if (!e.hadRecentInput) window.metrics.cls += e.value;
        }
      }).observe({ type, buffered: true });
  });
  await page.goto(base);
  await page.waitForTimeout(1500);
  const metrics = await page.evaluate(() => ({
    ...window.metrics,
    inline: [...document.scripts].map((s) => s.textContent).join(""),
    external: performance
      .getEntriesByType("resource")
      .filter((r) => r.name.endsWith(".js")).length,
  }));
  console.log(
    "Local Chrome, desktop, unthrottled",
    metrics.lcp,
    "ms LCP",
    metrics.cls,
    "CLS",
    gzipSync(metrics.inline).length,
    "gzip inline JS bytes",
    metrics.external,
    "external scripts",
  );
  await inspect(page);
  await ctx.grantPermissions(["clipboard-read", "clipboard-write"], {
    origin: base,
  });
  await page.getByLabel("Copy email").click();
  await page.getByText("Copied", { exact: true }).waitFor();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await audit(page);
  const links = await page
    .locator(".project")
    .evaluateAll((items) => items.map((a) => a.href));
  assert.equal(links.length, 7);
  assert.equal(await page.locator("details").count(), 5);
  assert.equal(
    (await ctx.request.get(base + "/resume.pdf")).headers()["content-type"],
    "application/pdf",
  );
  await page.getByLabel("Next drawing").click();
  await page.waitForSelector('img[alt^="Lemniscate"]');
  await page.getByLabel("Previous drawing").click();
  await page.waitForSelector('img[alt^="Trefoil"]');
  await page.getByLabel("List view").click();
  await page.waitForSelector(".gallery.list");
  await page.getByLabel("Grid view").click();
  await page.waitForSelector(".gallery:not(.list)");
  await page.locator("summary").nth(1).press("Enter");
  assert.equal(await page.locator("details[open]").count(), 2);
  await page.locator(".project").first().click();
  await page.waitForURL(links[0]);
  await page.locator(".enlarge").click();
  await page.waitForSelector("dialog[open]");
  await page.keyboard.press("Escape");
  await page.waitForSelector("dialog", { state: "hidden" });
  for (const [index, link] of links.entries()) {
    await page.goto(link);
    await inspect(page);
    assert.equal(await page.locator("iframe").count(), 0);
    assert.equal(
      await page.locator(".next").getAttribute("href"),
      new URL(links[(index + 1) % links.length]).pathname,
    );
    if (index === 0) await audit(page);
    await page.setViewportSize({ width: 320, height: 700 });
    await inspect(page);
    await page.setViewportSize({ width: 1440, height: 940 });
  }
  const mobileCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  const mobile = await mobileCtx.newPage();
  await mobile.goto(base);
  await mobile.waitForLoadState("networkidle");
  assert.equal(await mobile.locator("iframe").count(), 0);
  await mobile.locator(".menu").tap();
  await mobile.locator("nav a").first().tap();
  await mobile.waitForURL("**/#work");
  await audit(mobile);
  assert.equal(await mobile.evaluate(() => document.getAnimations().length), 0);
  for (const w of [320, 375, 430, 768, 820, 1024, 1920]) {
    await mobile.setViewportSize({ width: w, height: 850 });
    await inspect(mobile);
  }
  console.log({ issues, errors });
  assert.deepEqual(errors, []);
  assert.deepEqual(issues, []);
  // Compile disposable copies so fixtures can never change production metadata.
  const root = "./test-results/site";
  mkdirSync(root, { recursive: true });
  cpSync("src", root + "/src", { recursive: true });
  cpSync("public", root + "/public", { recursive: true });
  appendFileSync(
    root + "/src/data/projects.ts",
    `
 Object.assign(projects[0],{deploymentUrl:'https://fixture.invalid/auth',previewMode:'external',previewUrl:null})
 Object.assign(projects[2],{deploymentUrl:null,previewMode:'embed',previewUrl:'https://fixture.invalid/public'})
 Object.assign(projects[1],{deploymentUrl:'https://fixture.invalid/',previewMode:'embed',previewUrl:'https://fixture.invalid/public'})
 for(const value of ['http://fixture.invalid','https://name@fixture.invalid','javascript:void(0)']){
 let blocked=false
 try{deployment({...projects[0],deploymentUrl:value})}catch{blocked=true}
 if(!blocked)throw Error('Unsafe URL accepted')
 }`,
  );
  await build({ root, logLevel: "error" });
  fixture = await preview({ root, server: { host: "127.0.0.1", port: 4432 } });
  const url = "http://127.0.0.1:" + fixture.port;
  const framePage = await browser.newPage();
  await framePage.goto(url + "/work/cohesance/");
  assert.equal(await framePage.locator("#live,iframe").count(), 0);
  assert.equal(
    await framePage.getByText("Live site", { exact: true }).count(),
    0,
  );
  await framePage.goto(url + "/work/bindery/");
  const live = framePage.getByText("Live site", { exact: true });
  assert.equal(await live.getAttribute("href"), "https://fixture.invalid/auth");
  assert.equal(await live.getAttribute("target"), "_blank");
  assert.equal(await framePage.locator("#live,iframe").count(), 0);
  await framePage.goto(url + "/work/incident-dna/");
  await framePage.clock.install();
  const frame = framePage.locator("iframe");
  for (const mode of ["ready", "blocked", "unavailable"]) {
    await framePage.route("https://fixture.invalid/**", (route) => {
      if (mode === "unavailable") return route.abort();
      return route.fulfill({
        contentType: "text/html",
        headers: mode === "blocked" ? { "X-Frame-Options": "DENY" } : {},
        body: '<p>Public fixture</p><script>parent.postMessage("preview:ready","*")</script>',
      });
    });
    assert.equal(await frame.count(), 0);
    await framePage.getByText("Load live preview").click();
    if (mode === "ready") {
      await frame.waitFor({ state: "visible", timeout: 4000 });
      assert.equal(
        await frame.getAttribute("src"),
        "https://fixture.invalid/public",
      );
      await framePage.keyboard.press("Escape");
    } else {
      await framePage.clock.fastForward(11000);
      assert.match(
        await framePage.locator("#live").innerText(),
        /timed out|unavailable/,
      );
    }
    assert.equal(await frame.count(), 0);
    assert.ok(await framePage.locator(".stage img").isVisible());
    await framePage.unroute("https://fixture.invalid/**");
  }
  console.log(
    "All routes, layout checks, keyboard, touch, reduced motion, accessibility and preview fixtures passed.",
  );
} finally {
  await browser.close();
  await server.stop();
  await fixture?.stop();
}
