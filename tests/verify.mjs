import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";

const browser = await chromium.launch({ channel: "chrome", headless: true });
const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:3210";
await mkdir("test-results", { recursive: true });
try {
  for (const viewport of [{width:1440,height:900},{width:768,height:1024},{width:390,height:844}]) {
    const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.goto(base, { waitUntil: "networkidle" });
    await page.locator("h1").waitFor();
    assert.equal(await page.locator("h1").textContent(), "Abdullah Mansoor");
    assert.equal(await page.locator(".project-card").count(), 7);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, "Horizontal overflow");
    await page.screenshot({path: `test-results/portfolio-${viewport.width}.png`, fullPage: true});
    const skills = page.locator(".skill-explorer");
    if (viewport.width === 1440) await skills.screenshot({path:"test-results/skill-sculpture.png"});
    await skills.getByRole("button", {name:"Data", exact:true}).click();
    assert.equal(await skills.getByRole("button", {name:"Data", exact:true}).getAttribute("aria-pressed"), "true");
    assert.equal(await skills.locator(".skill-description").getByText("PostgreSQL", {exact:true}).count(), 1);
    await skills.getByRole("button", {name:"Frontend", exact:true}).click();
    await page.getByRole("navigation", {name:"Profile navigation"}).getByRole("link", {name:"Repositories"}).click();
    await page.getByPlaceholder("Search projects or technologies").fill("Bindery");
    assert.equal(await page.locator(".project-card").count(), 1);
    await page.getByRole("link", {name:"Case study"}).click();
    await page.getByRole("dialog").waitFor();
    if (viewport.width === 1440) await page.getByRole("dialog").screenshot({path:"test-results/case-study.png"});
    assert.equal(await page.getByRole("dialog").getByRole("heading", {name:"Bindery"}).count(), 1);
    assert.equal(await page.getByRole("img", {name:/Bindery system architecture/}).count(), 1);
    if (viewport.width === 1440) await page.locator(".system-sketch").screenshot({path:"test-results/bindery-sketch.png"});
    assert.match(await page.getByRole("link",{name:"View source"}).getAttribute("href"), /^https:\/\/github.com\//);
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({state:"detached"});
    await page.getByPlaceholder("Search projects or technologies").fill("");
    await page.locator(".filters").getByRole("button",{name:"Applied AI",exact:true}).click();
    assert.equal(await page.locator(".project-card").count(), 1);
    await page.locator(".filters").getByRole("button",{name:"All",exact:true}).click();
    for (const card of await page.locator(".project-card").all()) {
      await card.getByRole("link",{name:"Case study"}).click();
      const dialog = page.getByRole("dialog");
      await dialog.getByRole("heading",{name:"System design"}).waitFor();
      assert.equal(await dialog.locator(".system-sketch svg[role=img]").count(), 1);
      await dialog.getByRole("button",{name:"Close case study"}).click();
      await dialog.waitFor({state:"detached"});
    }
    assert.equal(await skills.locator(".block-float").first().evaluate(el => getComputedStyle(el).animationName), "none");
    await page.getByRole("navigation", {name:"Profile navigation"}).getByRole("link",{name:"Experience"}).click();
    assert.equal(await page.getByRole("navigation", {name:"Profile navigation"}).count(), 1);
    const violations = (await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze()).violations;
    assert.deepEqual(violations.map(v=>v.id), []);
    assert.deepEqual(errors, []);
    console.log(`Passed ${viewport.width}px`);
    await context.close();
  }
  const page = await browser.newPage();
  await page.goto(base + "/#project-actordb");
  await page.getByRole("dialog").waitFor();
  assert.equal(await page.getByRole("dialog").getByRole("heading",{name:"ActorDB"}).count(), 1);
  await page.close();
  console.log("Passed project deep link");
  const motionPage = await browser.newPage({reducedMotion:"no-preference"});
  await motionPage.goto(base);
  const motion = motionPage.getByRole("button",{name:"Pause motion"});
  await motion.scrollIntoViewIfNeeded();
  await motionPage.locator('.skill-stage[data-visible="true"]').waitFor();
  assert.equal(await motionPage.locator(".block-float").first().evaluate(el => getComputedStyle(el).animationPlayState), "running");
  await motion.click();
  assert.equal(await motionPage.locator(".skill-stage").getAttribute("data-paused"), "true");
  await motionPage.getByRole("button",{name:"Resume motion"}).click();
  assert.equal(await motionPage.locator(".skill-stage").getAttribute("data-paused"), "false");
  await motionPage.close();
  console.log("Passed motion controls");
} finally {
  await browser.close();
}
