import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { getRelatedSolutions, solutions } from "../content/solutions";

const coreRoutes = [
  "/platform",
  "/solutions",
  ...solutions.map((solution) => `/solutions/${solution.slug}`),
  "/industries",
  "/industries/domiciliary-care",
  "/about",
  "/integrations",
  "/trust-security",
  "/partnerships",
];

async function expectNoHorizontalOverflow(page: Page, tolerance = 1) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content, `Horizontal overflow on ${page.url()}: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport + tolerance);
}

async function expectAccessible(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(
    results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })),
    })),
  ).toEqual([]);
}

test.describe.configure({ mode: "serial" });

test("all core routes render with one primary heading, no overflow and passing accessibility", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const route of coreRoutes) {
    await page.goto(route, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expectNoHorizontalOverflow(page);
    await expectAccessible(page);
  }
});

test("solution overview exposes all eight dedicated solution routes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/solutions", { waitUntil: "networkidle" });

  for (const solution of solutions) {
    const link = page.getByRole("link", { name: new RegExp(solution.name, "i") }).first();
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", `/solutions/${solution.slug}`);
  }

  await expect(page.getByRole("link", { name: "Explore the Platform" })).toHaveAttribute("href", "/platform");
  await expect(page.getByRole("link", { name: "Workforce Compliance" }).first()).toHaveAttribute("href", "/solutions/workforce-compliance");
});

test("each solution page presents capabilities, limitations and connected routes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const solution of solutions) {
    await page.goto(`/solutions/${solution.slug}`, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(`${solution.headlineLines[0]}${solution.headlineLines[1]}`);
    await expect(page.getByRole("heading", { name: "Responsible use and limitations" })).toBeVisible();
    await expect(page.getByText(solution.limitation)).toBeVisible();
    await expect(page.getByText("No guarantee of regulatory compliance is expressed or implied.")).toBeVisible();
    await expect(page.locator("#capabilities article")).toHaveCount(solution.capabilities.length);
    for (const relatedSolution of getRelatedSolutions(solution.slug)) {
      await expect(page.getByRole("link", { name: relatedSolution.name })).toHaveAttribute("href", `/solutions/${relatedSolution.slug}`);
    }
  }
});

test("platform presents all thirteen proposed modules and clear concept qualifications", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/platform", { waitUntil: "networkidle" });

  const moduleNames = [
    "Executive Intelligence Dashboard",
    "Workforce Register",
    "Predictive Risk Command Centre",
    "Operational Impact Centre",
    "Financial Exposure Centre",
    "Preventive Action Centre",
    "Digital Workforce Passport",
    "Employee Training and Evidence Portal",
    "Inspection Readiness Centre",
    "Cross-System Integration Hub",
    "Management Intelligence Assistant",
    "Customer Administration",
    "Audit and Activity History",
  ];

  for (const name of moduleNames) {
    await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
  }

  await expect(page.getByText("The demonstrator uses fictional data and simulated workflows.", { exact: false })).toBeVisible();
  await expect(page.getByText("No production integrations, customer dashboards, subscriptions or live commercial services are represented here.")).toBeVisible();
});

test("industry pages distinguish current care focus from future opportunities", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/industries", { waitUntil: "networkidle" });
  await expect(page.getByText("These are potential development opportunities, not currently available sector products.")).toBeVisible();
  await expect(page.getByRole("link", { name: /Explore Domiciliary Care/ })).toHaveAttribute("href", "/industries/domiciliary-care");

  await page.goto("/industries/domiciliary-care", { waitUntil: "networkidle" });
  await expect(page.getByText("Our approach supports inspection preparation, not regulatory judgement.")).toBeVisible();
  await expect(page.getByText("No patient information, real workforce records or regulatory assessment is used.").first()).toBeVisible();
});

test("company pages retain responsible-technology qualifications", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  await page.goto("/trust-security", { waitUntil: "networkidle" });
  await expect(page.getByText("These are proposed architecture and development requirements, not a statement that every control is already implemented or independently verified.")).toBeVisible();
  await expect(page.getByText("We do not provide regulatory certification, official inspection ratings or guarantees of compliance.")).toBeVisible();

  await page.goto("/integrations", { waitUntil: "networkidle" });
  await expect(page.getByText("No confirmed integration partners or supported integrations are claimed.")).toBeVisible();
  await expect(page.getByText("Simulated synchronisation in the demonstrator is not a functioning integration.")).toBeVisible();

  await page.goto("/about", { waitUntil: "networkidle" });
  await expect(page.getByText("A technology initiative in customer discovery and validation, not a live commercial SaaS service.")).toBeVisible();

  await page.goto("/partnerships", { waitUntil: "networkidle" });
  await expect(page.getByText("No current integration partners are implied.")).toBeVisible();
});

test("mobile and 320px layouts remain reflow-safe on representative core routes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const representativeRoutes = ["/platform", "/solutions", "/solutions/financial-intelligence", "/industries/domiciliary-care", "/about", "/integrations", "/trust-security", "/partnerships"];

  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of representativeRoutes) {
    await page.goto(route, { waitUntil: "networkidle" });
    await expectNoHorizontalOverflow(page);
  }

  await page.setViewportSize({ width: 320, height: 740 });
  for (const route of ["/platform", "/solutions/predictive-risk", "/industries/domiciliary-care", "/trust-security"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    await expectNoHorizontalOverflow(page);
  }
});

test("no public pricing, checkout or login language appears on core routes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const prohibited = [/buy now/i, /checkout/i, /subscription price/i, /log in/i, /customer login/i, /guaranteed compliance/i];

  for (const route of coreRoutes) {
    await page.goto(route, { waitUntil: "networkidle" });
    const bodyText = await page.locator("main").innerText();
    for (const phrase of prohibited) {
      expect(bodyText, `${phrase} appeared on ${route}`).not.toMatch(phrase);
    }
  }
});
