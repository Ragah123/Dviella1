import { test, expect } from "@playwright/test";

// Galeri: tab filter harus memisahkan foto per akomodasi (regresi bug
// stale useMemo yang sudah diperbaiki).
test("tab galeri memisahkan foto per akomodasi", async ({ page }) => {
  await page.goto("/id/galeri/");

  const grid = page.locator("div.columns-2");
  const countImgs = () => grid.locator("img").count();

  // "Semua" = gabungan semua akomodasi.
  const all = await countImgs();
  expect(all).toBeGreaterThan(0);

  // Kirana saja = 6 foto (sesuai lib/accommodations.js).
  await page.getByRole("button", { name: "Kirana", exact: true }).click();
  await page.waitForTimeout(200);
  const kirana = await countImgs();
  expect(kirana).toBe(6);
  // Semua src di grid harus dari folder kirana.
  const kiranaSrcs = await grid.locator("img").evaluateAll((els) =>
    els.map((e) => e.getAttribute("src") || "")
  );
  expect(kiranaSrcs.every((s) => s.includes("/images/kirana/"))).toBeTruthy();

  // Tedja saja = 6 foto.
  await page.getByRole("button", { name: "Tedja Family Room", exact: true }).click();
  await page.waitForTimeout(200);
  expect(await countImgs()).toBe(6);

  // Kembali ke Semua = lebih banyak dari salah satu kategori.
  await page.getByRole("button", { name: "Semua", exact: true }).click();
  await page.waitForTimeout(200);
  expect(await countImgs()).toBeGreaterThan(kirana);
});

test("tidak ada watermark: semua img galeri ter-muat dengan benar", async ({ page }) => {
  await page.goto("/id/galeri/");
  await page.waitForTimeout(500);
  const broken = await page.evaluate(() =>
    Array.from(document.images)
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.src)
  );
  expect(broken).toHaveLength(0);
});
