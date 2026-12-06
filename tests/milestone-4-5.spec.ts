import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { articles } from "../content/articles";
import { faqs } from "../content/faqs";

const resourceRoutes = [
  "/insights",
  ...articles.map((article) => `/insights/${article.slug}`),
  "/faq",
];

const conversionRoutes = ["/request-demo", "/early-access", "/contact", "/discovery-call"];
const legalRoutes = ["/privacy", "/cookies", "/terms", "/accessibility"];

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

async function dismissCookieBanner(page: Page) {
  const reject = page.getByRole("button", { name: "Reject Optional Cookies" });
  if (await reject.isVisible().catch(() => false)) {
    await reject.click();
  }
}

test.describe.configure({ mode: "serial" });

test("resource, conversion and legal routes render one primary heading without overflow or accessibility violations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const route of [...resourceRoutes, ...conversionRoutes, ...legalRoutes]) {
    await page.goto(route, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expectNoHorizontalOverflow(page);
    await expectAccessible(page);
  }
});

test("insights explorer supports search, category filtering and an empty state", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/insights", { waitUntil: "networkidle" });
  await dismissCookieBanner(page);

  await expect(page.locator("a[href^='/insights/']")).toHaveCount(articles.length);

  await page.getByLabel("Search insights").fill("DBS");
  await expect(page.getByText(/\d+ articles? available/)).toBeVisible();
  const searchedCount = Number((await page.getByText(/\d+ articles? available/).innerText()).split(" ")[0]);
  expect(searchedCount).toBeGreaterThan(0);
  expect(searchedCount).toBeLessThan(articles.length);

  await page.getByRole("button", { name: "Regulatory Assurance" }).click();
  await expect(page.getByRole("button", { name: "Regulatory Assurance" })).toHaveAttribute("aria-pressed", "true");

  await page.getByLabel("Search insights").fill("zzzz-no-such-topic");
  await expect(page.getByText("We couldn’t find any matching resources. Try a different search.")).toBeVisible();
  await page.getByRole("button", { name: "Clear search and filters" }).click();
  await expect(page.locator("a[href^='/insights/']")).toHaveCount(articles.length);
});

test("each article page renders its source-derived content and related links", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const article of articles) {
    await page.goto(`/insights/${article.slug}`, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1, name: article.title })).toBeVisible();
    await expect(page.getByText(article.excerpt).first()).toBeVisible();
    if (article.reviewRequired) {
      await expect(page.getByText(/Editorial review/i).first()).toBeVisible();
    }
  }
});

test("FAQ page presents all fifteen approved questions as disclosures", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/faq", { waitUntil: "networkidle" });
  await dismissCookieBanner(page);

  await expect(page.locator("details")).toHaveCount(faqs.length);
  await expect(page.getByText("No public pricing or package charges are published.")).toBeVisible();
  await expect(page.getByText(faqs[0].answer)).toBeVisible();
});

test("conversion pages expose validated enquiry forms with sensitive-data warnings", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const route of conversionRoutes) {
    await page.goto(route, { waitUntil: "networkidle" });
    await dismissCookieBanner(page);
    await expect(page.getByRole("button", { name: /Submit an Enquiry|Request a Demonstration|Register Your Interest|Request a Discovery Call/i }).first()).toBeVisible();
    await expect(page.getByText(/do not include employee records, patient information, identity documents/i).first()).toBeVisible();
  }
});

test("enquiry form blocks empty submissions with field-level validation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/contact", { waitUntil: "networkidle" });
  await dismissCookieBanner(page);

  await page.getByRole("button", { name: "Submit an Enquiry" }).click();
  await expect(page.getByText("Please complete this field.").first()).toBeVisible();

  await page.getByLabel("First name").fill("Test");
  await page.getByLabel("Last name").fill("Person");
  await page.getByLabel("Business email").fill("not-an-email");
  await page.getByLabel("Organisation").fill("Example Organisation");
  await page.getByRole("button", { name: "Submit an Enquiry" }).click();
  await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
});

test("enquiry API reports honest unconfigured and invalid states", async ({ request }) => {
  const validPayload = {
    firstName: "Test",
    lastName: "Person",
    businessEmail: "test.person@example.com",
    organisation: "Example Organisation",
    enquiryType: "demo",
    marketingConsent: false,
    sourcePage: "/request-demo",
    elapsedMs: 5000,
    honeypot: "",
  };

  const unconfigured = await request.post("/api/enquiry", { data: validPayload });
  expect(unconfigured.status()).toBe(503);
  const unconfiguredBody = (await unconfigured.json()) as { message?: string };
  expect(unconfiguredBody.message).toMatch(/not connected yet/i);

  const invalid = await request.post("/api/enquiry", {
    data: { ...validPayload, businessEmail: "not-an-email" },
  });
  expect(invalid.status()).toBe(400);
  const invalidBody = (await invalid.json()) as { fieldErrors?: Record<string, string> };
  expect(invalidBody.fieldErrors?.businessEmail).toBeTruthy();

  const honeypot = await request.post("/api/enquiry", {
    data: { ...validPayload, honeypot: "https://spam.example" },
  });
  expect(honeypot.status()).toBe(400);

  const tooFast = await request.post("/api/enquiry", { data: { ...validPayload, elapsedMs: 100 } });
  expect(tooFast.status()).toBe(400);
});

test("discovery call page states that booking is not connected", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/discovery-call", { waitUntil: "networkidle" });
  await dismissCookieBanner(page);

  await expect(page.getByRole("heading", { name: "Online booking is not connected yet" })).toBeVisible();
  await expect(page.getByText("Appointments are not being simulated.")).toBeVisible();
  await expect(page.getByText(/NEXT_PUBLIC_CAL_BOOKING_URL/)).toBeVisible();
});

test("cookie consent stores a real preference and can be reopened from the footer", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });

  const banner = page.getByRole("region", { name: "Your privacy preferences" });
  await expect(banner).toBeVisible();

  await page.getByRole("button", { name: "Manage Preferences" }).click();
  await expect(page.getByLabel("Analytics")).toBeVisible();
  await expect(page.getByLabel("Marketing")).toBeVisible();
  await expect(page.getByText("No analytics technology is currently enabled or loaded.")).toBeVisible();

  await page.getByRole("button", { name: "Reject Optional Cookies" }).click();
  await expect(banner).toBeHidden();

  const stored = await page.evaluate(() => window.localStorage.getItem("dxpress-cookie-consent-v1"));
  expect(stored).toBeTruthy();
  expect(JSON.parse(stored as string)).toMatchObject({ necessary: true, analytics: false, marketing: false, version: 1 });

  await page.reload({ waitUntil: "networkidle" });
  await expect(page.getByRole("region", { name: "Your privacy preferences" })).toBeHidden();

  await page.getByRole("button", { name: "Manage Cookie Preferences" }).click();
  await expect(page.getByRole("region", { name: "Your privacy preferences" })).toBeVisible();
});

test("legal pages render as approved notices without internal draft markers", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  await page.goto("/privacy", { waitUntil: "networkidle" });
  await dismissCookieBanner(page);
  await expect(page.getByText("Pre-publication draft")).toHaveCount(0);
  await expect(page.getByText(/Internal approval:/)).toHaveCount(0);
  await expect(page.getByText(/Founder approval required/)).toHaveCount(0);

  await page.goto("/cookies", { waitUntil: "networkidle" });
  await expect(page.getByText("No optional analytics or marketing technology is currently enabled or loaded.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Manage Cookie Preferences" }).first()).toBeVisible();

  await page.goto("/terms", { waitUntil: "networkidle" });
  await expect(page.getByText("Website information is not an offer to supply a live service unless separately agreed in writing.")).toBeVisible();

  await page.goto("/accessibility", { waitUntil: "networkidle" });
  await expect(page.getByText("We welcome feedback to improve accessibility.")).toBeVisible();
});

test("navigation and footer expose the new resource and legal routes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await dismissCookieBanner(page);

  await expect(page.locator("footer a[href='/insights']")).toBeVisible();
  await expect(page.locator("footer a[href='/faq']")).toBeVisible();
  await expect(page.locator("footer a[href='/request-demo']")).toBeVisible();
  await expect(page.locator("footer a[href='/privacy']")).toBeVisible();
  await expect(page.locator("footer a[href='/cookies']")).toBeVisible();
  await expect(page.locator("footer a[href='/terms']")).toBeVisible();
  await expect(page.locator("footer a[href='/accessibility']")).toBeVisible();
});

test("robots and sitemap are generated with indexing disabled by default", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  const robotsText = await robots.text();
  expect(robotsText).toContain("Disallow: /");
  expect(robotsText).toContain("/sitemap.xml");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const sitemapText = await sitemap.text();
  expect(sitemapText).toContain("/platform");
  expect(sitemapText).toContain("/insights/");
  expect(sitemapText).toContain("/solutions/workforce-compliance");
});

test("canonical metadata is present and noindex applies by default", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/solutions/workforce-compliance", { waitUntil: "networkidle" });

  await expect(page.locator("link[rel='canonical']")).toHaveAttribute("href", /\/solutions\/workforce-compliance$/);
  await expect(page.locator("meta[name='robots']")).toHaveAttribute("content", /noindex/);
});

test("unknown routes show the custom not-found page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/definitely-not-a-real-page", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "We couldn’t find that page." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Return to Homepage" })).toHaveAttribute("href", "/");
});

test("resource and conversion routes avoid prohibited commercial language", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const prohibited = [/buy now/i, /checkout/i, /subscription price/i, /log in/i, /customer login/i, /guaranteed compliance/i, /official cqc rating/i];

  for (const route of [...resourceRoutes, ...conversionRoutes, ...legalRoutes]) {
    await page.goto(route, { waitUntil: "networkidle" });
    const bodyText = await page.locator("main").innerText();
    for (const phrase of prohibited) {
      expect(bodyText, `${phrase} appeared on ${route}`).not.toMatch(phrase);
    }
  }
});

test("resource and conversion routes remain reflow-safe on mobile", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });

  for (const route of ["/insights", "/faq", "/request-demo", "/early-access", "/contact", "/discovery-call", "/privacy", "/cookies"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    await expectNoHorizontalOverflow(page);
  }

  await page.setViewportSize({ width: 320, height: 740 });
  for (const route of ["/insights", "/request-demo", "/discovery-call", "/terms"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    await expectNoHorizontalOverflow(page);
  }
});
