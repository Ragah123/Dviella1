// E2E config — menguji alur publik d'Viella di dev server lokal.
// Tidak menyentuh produksi; tes sengaja BERHENTI sebelum submit booking
// agar tak menulis data ke Supabase.
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    // Mobile pakai Chromium (Pixel 5), bukan WebKit, agar cukup 1 browser.
    { name: "mobile", use: { ...devices["Pixel 5"] } },
  ],
  webServer: {
    command: "NODE_ENV=development npm run dev",
    url: "http://localhost:3000/id/",
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
  },
});
