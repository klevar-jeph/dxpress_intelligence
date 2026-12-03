import { chromium } from "playwright";
import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";

const baseURL = process.env.RECORDING_BASE_URL || "http://127.0.0.1:3001";
const rawDirectory = path.join("artifacts", "video-raw");
await mkdir(rawDirectory, { recursive: true });

async function scrollToSelector(page, selector) {
  const locator = page.locator(selector).first();
  await locator.waitFor({ state: "attached" });
  const target = await locator.evaluate((element) => element.getBoundingClientRect().top + window.scrollY - 92);
  const start = await page.evaluate(() => window.scrollY);
  const distance = target - start;
  const steps = Math.max(12, Math.min(34, Math.ceil(Math.abs(distance) / 55)));

  for (let index = 1; index <= steps; index += 1) {
    const progress = index / steps;
    const eased = 1 - Math.pow(1 - progress, 2);
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), start + distance * eased);
    await page.waitForTimeout(75);
  }
  await page.waitForTimeout(700);
}

async function recordExperience(name, viewport, mobile = false) {
  const browser = await chromium.launch({ executablePath: chromium.executablePath(), headless: true });
  const context = await browser.newContext({
    viewport,
    recordVideo: { dir: rawDirectory, size: viewport },
    reducedMotion: "no-preference",
    isMobile: mobile,
    hasTouch: mobile,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1900);

  if (mobile) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.waitForTimeout(550);
    await page.getByRole("button", { name: "Solutions", exact: true }).click();
    await page.waitForTimeout(650);
    await page.getByRole("button", { name: "Close navigation menu" }).click();
  } else {
    const platformButton = page.getByRole("button", { name: "Platform", exact: true });
    await platformButton.click();
    await page.waitForTimeout(650);
    await page.keyboard.press("Escape");
  }

  for (const selector of ["#platform", "#solutions", "#product-showcase"]) {
    await scrollToSelector(page, selector);
  }

  await page.getByRole("tab", { name: "Risk forecasting" }).click();
  await page.waitForTimeout(650);
  await page.getByRole("tab", { name: "Operational impact" }).click();
  await page.waitForTimeout(650);
  await page.getByRole("tab", { name: "Financial exposure" }).click();
  await page.waitForTimeout(850);
  await page.getByRole("tab", { name: "Executive intelligence" }).click();

  for (const selector of [
    "#risk-records",
    "#connected-intelligence",
    "#industry-focus",
    "#integrations",
    "#trust",
    "#platform-concept",
    "#discovery-call",
  ]) {
    await scrollToSelector(page, selector);
  }

  await page.goto(`${baseURL}/solutions/workforce-compliance`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1700);
  await scrollToSelector(page, "#capabilities");
  await scrollToSelector(page, '[data-story="workflow"]');
  await page.waitForTimeout(650);

  const video = page.video();
  await page.close();
  await context.close();
  await browser.close();

  if (!video) throw new Error(`No video recorded for ${name}`);
  const rawPath = await video.path();
  const output = path.join("artifacts", `dxpress-${name}.webm`);
  await copyFile(rawPath, output);
  if (errors.length) throw new Error(`Browser errors during ${name} recording: ${errors.join("; ")}`);
  console.log(`${name}: ${output}`);
}

await recordExperience("desktop", { width: 1440, height: 1000 });
await recordExperience("mobile", { width: 390, height: 844 }, true);
