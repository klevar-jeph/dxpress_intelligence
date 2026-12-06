import { chromium, defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 120_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3000",
    headless: true,
    viewport: { width: 1440, height: 1000 },
    launchOptions: { executablePath: chromium.executablePath() },
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm.cmd run dev -- --hostname 127.0.0.1 --port 3000",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: true,
    timeout: 120_000,
    // Isolate tests from live provider credentials: they must assert the honest
    // unconfigured states and can never file a real HubSpot lead or send email.
    env: {
      HUBSPOT_PORTAL_ID: "",
      HUBSPOT_ENQUIRY_FORM_GUID: "",
      HUBSPOT_PRIVATE_APP_TOKEN: "",
      RESEND_API_KEY: "",
      EMAIL_FROM: "",
      TURNSTILE_SECRET: "",
      TURNSTILE_HOSTNAMES: "",
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: "",
      NEXT_PUBLIC_CAL_BOOKING_URL: "",
      UPSTASH_REDIS_REST_URL: "",
      UPSTASH_REDIS_REST_TOKEN: "",
    },
  },
});
