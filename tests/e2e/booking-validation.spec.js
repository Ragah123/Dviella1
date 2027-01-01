import { test, expect } from "@playwright/test";

// Validasi SISI-CLIENT pada alur booking. Tes ini sengaja TIDAK menekan
// "Konfirmasi & Buat Booking", jadi tidak ada data yang ditulis ke Supabase.
// Label form tidak terhubung via htmlFor, jadi input dipilih lewat tipe.

const future = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
};

const dateInputs = (page) => page.locator('input[type="date"]');
const guestInput = (page) => page.locator('input[type="number"]');

test("checkout sama dengan checkin ditolak", async ({ page }) => {
  await page.goto("/id/booking/");
  await dateInputs(page).nth(0).fill(future(10)); // check-in
  await dateInputs(page).nth(1).fill(future(10)); // check-out sama = invalid
  await page.getByRole("button", { name: "Cek Ketersediaan" }).click();
  await expect(page.getByText("Check-out harus setelah check-in.")).toBeVisible();
});

test("tanggal kosong ditolak", async ({ page }) => {
  await page.goto("/id/booking/");
  await page.getByRole("button", { name: "Cek Ketersediaan" }).click();
  await expect(
    page.getByText("Isi tanggal check-in dan check-out.")
  ).toBeVisible();
});

test("jumlah tamu Kirana dibatasi kapasitas (input max=2)", async ({ page }) => {
  await page.goto("/id/booking/?accommodation=kirana");
  // UI membatasi lewat atribut max; nilai >kapasitas tak bisa dikirim.
  await expect(guestInput(page)).toHaveAttribute("max", "2");
});

test("input check-in punya batas minimal hari ini (blokir masa lampau di UI)", async ({ page }) => {
  await page.goto("/id/booking/");
  const min = await dateInputs(page).nth(0).getAttribute("min");
  const today = new Date().toISOString().split("T")[0];
  expect(min).toBe(today);
});

test("stepper booking tampil 4 langkah (label teks hanya di layar >=sm)", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "label stepper disembunyikan di mobile (hidden sm:block)");
  await page.goto("/id/booking/");
  for (const s of ["Cari", "Data Pemesan", "Checkout", "Selesai"]) {
    await expect(page.getByText(s, { exact: true })).toBeVisible();
  }
});

test("lacak booking: form + tombol ada, tidak submit data nyata", async ({ page }) => {
  await page.goto("/id/lacak/");
  await expect(page.getByRole("button", { name: "Lacak" })).toBeVisible();
  await expect(page.getByText("Kode Booking", { exact: true })).toBeVisible();
});
