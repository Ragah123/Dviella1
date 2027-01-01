import { test, expect } from "@playwright/test";

// Smoke: setiap halaman publik buka & tampilkan elemen kunci.
const pages = [
  { path: "/id/", heading: "d'Viella" },
  { path: "/id/villa/", heading: "Villa d'Viella" },
  { path: "/id/kirana/", heading: "Kirana" },
  { path: "/id/tedja-family-room/", heading: "Tedja Family Room" },
  { path: "/id/galeri/", heading: "Galeri" },
  { path: "/id/faq/", heading: /Pertanyaan Umum|FAQ/ },
  { path: "/id/rules/", heading: /Ketentuan/ },
  { path: "/id/booking/", heading: "Booking Online" },
  { path: "/id/lacak/", heading: "Lacak Booking" },
  { path: "/id/about/", heading: /d'Viella/ },
];

for (const p of pages) {
  test(`halaman ${p.path} buka & tampil`, async ({ page }) => {
    const res = await page.goto(p.path);
    expect(res.status()).toBeLessThan(400);
    // Beberapa halaman punya 2 h1 (panel desktop + header mobile); pilih
    // yang terlihat pada viewport aktif.
    await expect(
      page.getByRole("heading", { name: p.heading, level: 1 }).filter({ visible: true }).first()
    ).toBeVisible();
  });
}

test("brand d'Viella di header, bukan DVIELLA huruf besar", async ({ page }) => {
  await page.goto("/id/");
  const header = page.locator("header");
  await expect(header.getByText("d'Viella", { exact: true }).first()).toBeVisible();
});

test("tidak ada gambar gagal-muat (broken img) di beranda", async ({ page }) => {
  await page.goto("/id/");
  // scroll agar lazy image ter-load
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
  });
  await page.waitForTimeout(800);
  const broken = await page.evaluate(() =>
    Array.from(document.images)
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src)
  );
  expect(broken, `broken images: ${broken.join(", ")}`).toHaveLength(0);
});

test("en locale menyetel lang=en", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});
