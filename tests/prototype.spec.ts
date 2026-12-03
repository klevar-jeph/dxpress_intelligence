import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content, `Horizontal overflow: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport + 1);
}

async function expectAccessible(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
  expect(
    results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })),
    })),
  ).toEqual([]);
}

test("desktop homepage: content, product tabs, navigation, accessibility and screenshots", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("See workforce risksbefore they becomebusiness problems.");
  await expect(page.getByText("Concept · Fictional data", { exact: true })).toBeVisible();
  await expectNoHorizontalOverflow(page);

  const platformButton = page.getByRole("button", { name: "Platform", exact: true });
  await platformButton.focus();
  await page.keyboard.press("Enter");
  await expect(platformButton).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(platformButton).toHaveAttribute("aria-expanded", "false");
  await expect(platformButton).toBeFocused();

  const financialTab = page.getByRole("tab", { name: "Financial exposure" });
  await financialTab.click();
  await expect(page.getByText("Scenario only:", { exact: false })).toBeVisible();
  await expect(page.getByText("£1,920", { exact: true })).toBeVisible();
  await financialTab.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("tab", { name: "Operational impact" })).toHaveAttribute("aria-selected", "true");

  await mkdir("artifacts", { recursive: true });
  await page.getByRole("tab", { name: "Executive intelligence" }).click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: "artifacts/home-hero-desktop.png", animations: "disabled" });
  await page.screenshot({ path: "artifacts/home-desktop.png", fullPage: true, animations: "disabled" });
  await expectAccessible(page);
});

test("mobile homepage: layout, focus-managed menu, accessibility and screenshots", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await expectNoHorizontalOverflow(page);
  await page.screenshot({ path: "artifacts/home-hero-mobile.png", animations: "disabled" });

  const trigger = page.getByRole("button", { name: "Open navigation menu" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Site navigation" });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "Close navigation menu" })).toBeFocused();
  await page.getByRole("button", { name: "Solutions", exact: true }).click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Workforce Compliance", exact: true })).toBeVisible();
  await page.screenshot({ path: "artifacts/navigation-mobile.png", animations: "disabled" });
  await expectAccessible(page);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await page.screenshot({ path: "artifacts/home-mobile.png", fullPage: true, animations: "disabled" });
  await expectAccessible(page);
});

test("representative solution page: content, limitations, accessibility and screenshots", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/solutions/workforce-compliance", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Workforce compliancewith greater clarity.");
  await expect(page.getByText("Responsible use and limitations", { exact: true })).toBeVisible();
  await expect(page.getByText("These are proposed capabilities, not a description of a live commercial service.", { exact: false })).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.screenshot({ path: "artifacts/solution-hero-desktop.png", animations: "disabled" });
  await page.screenshot({ path: "artifacts/solution-desktop.png", fullPage: true, animations: "disabled" });
  await expectAccessible(page);

  await page.setViewportSize({ width: 390, height: 844 });
  await expectNoHorizontalOverflow(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: "artifacts/solution-hero-mobile.png", animations: "disabled" });
});

test("320px reflow and no-JavaScript content remain usable", async ({ page, browser }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await expectNoHorizontalOverflow(page);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.goto("/solutions/workforce-compliance", { waitUntil: "networkidle" });
  await expectNoHorizontalOverflow(page);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const staticPage = await context.newPage();
  await staticPage.goto("http://127.0.0.1:3000/");
  await expect(staticPage.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(staticPage.getByText("Concept · Fictional data", { exact: true })).toBeVisible();
  await staticPage.getByRole("link", { name: "Explore the Platform" }).click();
  await expect(staticPage).toHaveURL(/#platform$/);
  await expect(staticPage.locator("#platform")).toBeVisible();
  await context.close();
});

test("narrative timelines complete on homepage and solution page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "networkidle" });

  const stories = [
    { selector: '[data-story="connection"]', target: "[data-connection-output]" },
    { selector: '[data-story="risk"]', target: "[data-risk-card]" },
    { selector: '[data-story="process"]', target: "[data-process-step]" },
    { selector: '[data-story="integration"]', target: "[data-integration-output]" },
  ];

  for (const story of stories) {
    await page.locator(story.selector).evaluate((element) => {
      const top = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + element.clientHeight - window.innerHeight * 0.3, behavior: "instant" });
    });
    await page.waitForTimeout(650);
    const opacities = await page.locator(story.target).evaluateAll((elements) => elements.map((element) => Number(getComputedStyle(element).opacity)));
    expect(opacities.every((opacity) => opacity > 0.99), `${story.selector} did not complete`).toBe(true);
  }

  await page.goto("/solutions/workforce-compliance", { waitUntil: "networkidle" });
  await page.locator('[data-story="workflow"]').evaluate((element) => {
    const top = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + element.clientHeight - window.innerHeight * 0.3, behavior: "instant" });
  });
  await page.waitForTimeout(650);
  const workflowOpacity = await page.locator("[data-workflow-step]").evaluateAll((elements) => elements.map((element) => Number(getComputedStyle(element).opacity)));
  expect(workflowOpacity.every((opacity) => opacity > 0.99)).toBe(true);
});

test("animated mode: scenes resolve and no browser runtime errors occur", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.waitForTimeout(1600);
  const heroOpacity = await page.locator("[data-hero-mask]").first().evaluate((element) => getComputedStyle(element).opacity);
  expect(heroOpacity).toBe("1");
  await page.locator("#product-showcase").scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const showcaseOpacity = await page.locator("#product-showcase [data-motion]").last().evaluate((element) => getComputedStyle(element).opacity);
  expect(showcaseOpacity).toBe("1");
  expect(errors).toEqual([]);
});
