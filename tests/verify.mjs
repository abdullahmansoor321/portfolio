import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { strict as assert } from "node:assert";
import { execFileSync, spawn } from "node:child_process";
import { appendFileSync, cpSync, mkdirSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

const cli = "node_modules/next/dist/bin/next";
const isFixture = process.argv.includes("--fixtures");
const port = isFixture ? 3202 : 3201;
const origin = "http://127.0.0.1:" + port;
const ids = [
  "bindery",
  "incident-dna",
  "cohesance",
  "actordb",
  "content-flow",
  "cipher-chat",
  "task-tracker",
];
const root = isFixture ? "test-results/previews" : ".";
mkdirSync("test-results", { recursive: true });
if (isFixture) {
  // Compile a separate local copy. No fixture URLs enter the application build.
  mkdirSync(root, { recursive: true });
  for (const file of [
    "src",
    "public",
    "package.json",
    "tsconfig.json",
    "next.config.mjs",
  ])
    cpSync(file, root + "/" + file, { recursive: true });
  appendFileSync(
    root + "/src/data/projects.ts",
    `
 projects[0].deploymentUrl="https://app.invalid/auth"
 Object.assign(projects[1],{deploymentUrl:"https://app.invalid/",previewUrl:"https://app.invalid/public",previewMode:"embed"})
 Object.assign(projects[2],{deploymentUrl:null,previewUrl:"https://app.invalid/public",previewMode:"embed"})
 for (const value of ["http://app.invalid","https://user@app.invalid","javascript:alert(1)"]){
 let blocked=false
 try {deployment({...projects[0],deploymentUrl:value})} catch {blocked=true}
 if(!blocked)throw Error("Unsafe URL")
 }
 `,
  );
  appendFileSync(
    root + "/next.config.mjs",
    "\nconfig.turbopack = {root: " + JSON.stringify(process.cwd()) + "};\n",
  );
  execFileSync(process.execPath, [cli, "build", root], {
    stdio: "inherit",
  });
}
const server = spawn(
  process.execPath,
  [cli, "start", root, "-p", String(port), "-H", "127.0.0.1"],
  { stdio: "inherit", windowsHide: true },
);
let browser;
try {
  for (let i = 0; i < 80; i++) {
    if (server.exitCode !== null) throw Error("Next server exited early");
    try {
      if ((await fetch(origin)).ok) break;
    } catch {}
    await wait(200);
  }
  browser = await chromium.launch(
    process.env.CHROME ? { channel: "chrome" } : {},
  );
  if (isFixture) await verifyLive();
  else await verifySite();
} finally {
  await browser?.close();
  server.kill();
}

async function verifyLive() {
  const page = await browser.newPage();
  page.setDefaultTimeout(13000);
  await page.goto(origin + "/projects/cohesance", { waitUntil: "networkidle" });
  assert.equal(await page.locator(".live, iframe").count(), 0);
  assert.equal(await page.getByText("Live site").count(), 0);
  await page.goto(origin + "/projects/bindery", { waitUntil: "networkidle" });
  const external = page.getByText("Live site", { exact: true });
  assert.equal(await external.getAttribute("href"), "https://app.invalid/auth");
  assert.equal(await external.getAttribute("target"), "_blank");
  assert.equal(await page.locator("iframe,.live").count(), 0);
  await page.goto(origin + "/projects/incident-dna", {
    waitUntil: "networkidle",
  });
  await page.clock.install();
  let requests = 0;
  for (const mode of ["ready", "blocked", "unavailable"]) {
    await page.route("https://app.invalid/**", (route) => {
      requests++;
      if (mode === "unavailable") return route.abort();
      return route.fulfill({
        contentType: "text/html",
        headers: mode === "blocked" ? { "X-Frame-Options": "DENY" } : {},
        body: '<p>Example</p><script>parent.postMessage("preview:ready","*")</script>',
      });
    });
    assert.equal(await page.locator("iframe").count(), 0);
    const response = page.waitForRequest("https://app.invalid/public");
    await page.getByText("Load live preview").click();
    await response;
    if (mode === "ready") {
      await page.locator("iframe").waitFor({ state: "visible" });
      assert.equal(
        await page.locator("iframe").getAttribute("sandbox"),
        "allow-scripts",
      );
      await page.keyboard.press("Escape");
    } else {
      await wait(220);
      await page.clock.fastForward(11000);
      await page.getByText(/Preview unavailable/).waitFor();
    }
    await page.locator("iframe").waitFor({ state: "detached" });
    assert.ok(await page.locator("figure img").isVisible());
    await page.unroute("https://app.invalid/**");
  }
  assert.equal(requests, 3);
  console.log(
    "URL validation, public, authenticated, removed, blocked and unavailable previews passed",
  );
}

async function verifySite() {
  const issues = [],
    errors = [];
  async function audit(page) {
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    for (const v of result.violations)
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
          .filter((el) => !el.closest("dialog"))
          .map((el) => {
            el.loading = "eager";
            return el.decode();
          }),
      ),
    );
  }
  for (const mobile of [false, true]) {
    const context = await browser.newContext({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1440, height: 900 },
      hasTouch: mobile,
      isMobile: mobile,
      reducedMotion: mobile ? "reduce" : "no-preference",
    });
    const page = await context.newPage();
    page.setDefaultTimeout(13000);
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 240));
    });
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.addInitScript(() => {
      window.metrics = { cls: 0 };
      for (const type of ["largest-contentful-paint", "layout-shift"])
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (type === "largest-contentful-paint")
              window.metrics.lcp = Math.round(entry.startTime);
            else if (!entry.hadRecentInput) window.metrics.cls += entry.value;
          }
        }).observe({ type, buffered: true });
    });
    await page.goto(origin, { waitUntil: "networkidle" });
    await page.waitForTimeout(1000);
    console.log(
      mobile ? "Mobile" : "Desktop",
      await page.evaluate(() => ({
        ...window.metrics,
        jsBytes: performance
          .getEntriesByType("resource")
          .filter((r) => r.name.includes(".js"))
          .reduce((total, r) => total + r.encodedBodySize, 0),
      })),
    );
    await inspect(page);
    await page.screenshot({
      path: "test-results/" + (mobile ? "mobile" : "desktop") + ".png",
    });
    await audit(page);
    assert.equal(await page.locator(".catalog button").count(), 7);
    assert.equal(await page.locator("details").count(), 5);
    assert.equal(await page.locator(".school").count(), 2);
    if (mobile) {
      assert.equal(
        await page.evaluate(() => document.getAnimations().length),
        0,
      );
      await page.locator(".openmenu").tap();
      await page
        .locator("dialog[open] a")
        .filter({ hasText: "Projects" })
        .first()
        .tap();
      await page.waitForURL("**/#projects");
      await page.getByLabel("Next project", { exact: true }).tap();
      await page.locator(".feature h3").getByText("Incident DNA").waitFor();
      for (const width of [320, 375, 430, 760, 820, 1024, 1280, 1920]) {
        await page.setViewportSize({ width, height: 900 });
        await inspect(page);
      }
    } else {
      await page.getByLabel("Pause ambient motion").click();
      await page.getByLabel("Play ambient motion").click();
      await page.keyboard.press("Control+k");
      await page.locator("dialog input").fill("Actor");
      await page.keyboard.press("Enter");
      await page.waitForURL("**/projects/actordb");
      await page.goto(origin, { waitUntil: "networkidle" });
      await page.getByText("Hire me").click();
      await page.locator(".hire[open]").waitFor();
      await page.keyboard.press("Escape");
      await page.locator("summary").nth(1).press("Enter");
      await page.locator("details[open]").nth(1).waitFor();
      await context.grantPermissions(["clipboard-read", "clipboard-write"], {
        origin,
      });
      await page.getByLabel("Copy email").click();
      await page.getByText("Copied").waitFor();
      for (let i = 0; i < 5; i++) {
        await page.locator(".skillbuttons button").nth(i).click();
        await page.locator(".blueprint svg.circuit").waitFor();
      }
      for (const [i, id] of ids.entries()) {
        await page.locator(".catalog button").nth(i).click();
        await page
          .locator('.feature a[href="/projects/' + id + '"]')
          .first()
          .waitFor();
        await page.locator(".feature img").evaluate((img) => img.decode());
      }
      assert.ok(
        (await context.request.get(origin + "/resume.pdf"))
          .headers()
          ["content-type"].includes("application/pdf"),
      );
      for (const id of ids) {
        await page.goto(origin + "/projects/" + id, {
          waitUntil: "networkidle",
        });
        await inspect(page);
        assert.equal(await page.locator("iframe").count(), 0);
        assert.match(
          await page.getByText("Source code").getAttribute("href"),
          /^https:\/\/github.com\/abdullahmansoor321\//,
        );
        await page.getByLabel("Enlarge preview").click();
        await page.locator(".zoom[open]").waitFor();
        await page.keyboard.press("Escape");
        await page.getByText("Next step").click();
        await page.getByText(/Step 2 of/).waitFor();
        if (id === "bindery") await audit(page);
        await page.setViewportSize({ width: 320, height: 760 });
        await inspect(page);
        await page.setViewportSize({ width: 1440, height: 900 });
      }
    }
    await context.close();
  }
  console.log({ issues, errors });
  assert.deepEqual(errors, []);
  assert.deepEqual(issues, []);
  console.log(
    "All eight routes, local previews, keyboard, touch, responsive and motion checks passed",
  );
}
