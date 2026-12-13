import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const server = createServer(async (request, response) => {
  const file = resolve(root, "." + new URL(request.url, "http://localhost").pathname);
  if (!file.startsWith(root + sep)) return response.writeHead(403).end();
  try {
    const content = await readFile(file);
    response.writeHead(200, { "Content-Type": mime[extname(file)] || "application/octet-stream" }).end(content);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise(ready => server.listen(0, "127.0.0.1", ready));
const target = `http://127.0.0.1:${server.address().port}/sarkac.html#sarkac-atolyesi`;
const key = "acelya-sarkac-tahmin-v1";
let browser;
try {
  browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "tr-TR", serviceWorkers: "block" });
  await context.route("https://fonts.googleapis.com/**", route => route.fulfill({ contentType: "text/css", body: "" }));
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(target);
  const submit = page.locator("#trialSubmit");
  const guess = page.locator("#trialGuess");
  const readTrial = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);

  await page.getByRole("button", { name: "Ders akışı" }).click();
  assert.equal(await page.getByRole("link", { name: "Uygulama", exact: true }).getAttribute("href"), "#sarkac-atolyesi");
  assert.ok(await page.locator("#trialResults").isHidden());
  for (const invalid of ["0", "-2", "1,2,3", "iki"]) {
    await guess.fill(invalid);
    await submit.click();
    assert.ok(await guess.evaluate(el => !el.validity.valid));
    assert.equal(await readTrial(), null);
  }

  await guess.fill("1,5");
  await submit.click();
  assert.deepEqual(await readTrial(), { guess: 1.5, short: null, long: null });
  assert.equal(await page.locator("#lengthRange").inputValue(), "0.5");
  assert.equal(await page.locator("#angleRange").inputValue(), "15");
  assert.equal(await page.locator("#gravitySelect").inputValue(), "9.81");
  assert.ok(await page.locator("#trialTheory").isHidden());

  // Serbest laboratuvara geçmek, değiştirilmiş koşulları tahmine yazmamalı.
  await page.locator("#gravitySelect").selectOption("1.62");
  assert.equal(await guess.getAttribute("readonly"), null);
  assert.equal((await readTrial()).short, null);
  await submit.click();
  await page.waitForFunction(() => document.getElementById("lengthRange").value === "2");
  const first = (await readTrial()).short;
  assert.equal((await readTrial()).long, null);
  await page.reload();
  assert.equal(await guess.inputValue(), "1,5");
  assert.equal((await readTrial()).short, first);
  await submit.click();
  assert.equal(await page.locator("#lengthRange").inputValue(), "2");
  await page.waitForFunction(() => !document.getElementById("trialTheory").hidden);

  // Bağımsız referans: sonlu genlik için 2π√(L/g) · [1 + θ²/16 + 11θ⁴/3072].
  const theta = Math.PI / 12;
  const expected = length => 2 * Math.PI * Math.sqrt(length / 9.81) * (1 + theta ** 2 / 16 + 11 * theta ** 4 / 3072);
  const completed = await readTrial();
  assert.ok(Math.abs(completed.short - expected(0.5)) < 0.00001);
  assert.ok(Math.abs(completed.long - expected(2)) < 0.00001);
  assert.equal(await page.locator("#trialRatio").textContent(), "2,000 kat");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.reload();
  assert.deepEqual(await readTrial(), completed);
  assert.equal(await page.locator("#trialPrediction").textContent(), "1,5 kat");
  assert.ok(await page.locator("#trialTheory").isVisible());
  await guess.fill("4");
  await submit.click();
  assert.deepEqual(await readTrial(), { guess: 4, short: null, long: null });
  await submit.click();
  assert.ok(await guess.isEditable());

  await page.addInitScript(() => {
    Storage.prototype.getItem = Storage.prototype.setItem = () => { throw new DOMException("disabled", "SecurityError"); };
  });
  await page.reload();
  await guess.fill("3");
  await submit.click();
  await page.waitForFunction(() => !document.getElementById("trialTheory").hidden);
  assert.match(await page.locator("#trialStorage").textContent(), /izin vermiyor/);
  assert.equal(await page.locator("#trialPrediction").textContent(), "3 kat");
  assert.deepEqual(errors, []);
  console.log("Sarkaç tahmini, iki RK4 ölçümü, kalıcılık, kesinti ve kapalı depolama PASS");
} finally {
  await browser?.close();
  await new Promise(done => server.close(done));
}
