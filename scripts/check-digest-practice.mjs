// Deneyden kişisel deftere ve şekil üzerindeki dört farklı okumaya gerçek tarayıcıyla git.
import assert from "node:assert/strict";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const index = process.argv.indexOf("--base");
const base = new URL(index < 0 ? "http://deney.test/atlas/" : process.argv[index + 1]);
if (!base.pathname.endsWith("/")) base.pathname += "/";
const href = name => new URL(name, base).href;
const browser = await chromium.launch();
try {
  for (const width of [360, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 820 }, reducedMotion: "reduce", serviceWorkers: "block" });
    if (index < 0) await context.route("**/*", async route => {
      const url = new URL(route.request().url());
      const file = resolve(root, decodeURIComponent(url.pathname.slice(base.pathname.length)));
      if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname) || !file.startsWith(root + sep)) return route.abort();
      try { await route.fulfill({ path: file }); } catch { await route.fulfill({ status: 404, body: "" }); }
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", err => errors.push(err.message));
    await page.goto(href("veri-ve-ornekleme.html#defter-laboratuvar"));
    const card = page.locator(".digest-exp").first();
    const evidence = card.locator(".digest-evidence");
    const id = await card.getAttribute("id");
    assert.equal(await evidence.evaluate(el => el.open), false);
    await card.locator(".digest-prediction summary").press("Enter");
    const input = card.getByRole("textbox");
    const first = "İki bölgenin payı farklıysa <ilk> ortalama değişir.";
    await input.fill("   ");
    await card.locator('[type="submit"]').click();
    assert.equal(await input.evaluate(el => el.validity.valid), false);
    await input.fill(first);
    await card.locator('[type="submit"]').press("Enter");
    await evidence.getByText(first, { exact: true }).waitFor();
    assert.equal(await evidence.locator("summary").evaluate(el => el === document.activeElement), true);
    await evidence.getByRole("link", { name: "Defterimde aç" }).press("Enter");
    await page.waitForLoadState("load");
    await page.waitForFunction(() => document.activeElement?.matches(".notebook-entry[open] > summary"));
    assert.equal(new URL(page.url()).hash, "#veri-ve-ornekleme-" + id);
    const book = await context.newPage();
    await book.goto(page.url());
    await page.goBack();
    await card.locator(".digest-prediction").evaluate(e => { e.open = true; });
    const record = book.locator(".notebook-entry[open]").first();
    await record.getByText(first, { exact: true }).waitFor();
    const revised = "Çeperde süre daha uzunsa ağırlıklar sonucu etkiler.";
    await input.fill(revised);
    await card.locator('[type="submit"]').press("Enter");
    await record.getByText(revised, { exact: true }).waitFor();
    await record.getByText(first, { exact: true }).waitFor();
    await book.reload();
    await record.getByRole("link", { name: "Deneye dön" }).press("Enter");
    assert.equal(new URL(book.url()).hash, "#" + id);
    await book.locator("#" + id + " .digest-prediction summary").press("Enter");
    assert.equal(await book.locator("#" + id + " textarea").inputValue(), revised);

    for (const [slug, value, text] of [
      ["veri-ve-ornekleme", "50", "23,0 dakika"], ["sarkac", "0.5", "1,419 s"],
      ["sinemada-kurgu-ve-zaman", "kutu", "Boş kutunun nedeni"], ["ritim-olcu-ve-poliritmi", "6", "1,50 saniye"],
    ]) {
      await page.goto(href(slug + ".html#ornek-gorseli"));
      const study = page.locator("#ornek-gorseli[open]");
      await study.locator("figure").waitFor();
      const control = study.locator("input, select");
      if (slug === "veri-ve-ornekleme") { await control.press("Home"); for (let i = 0; i < 10; i++) await control.press("ArrowRight"); }
      else await control.selectOption(value);
      assert.ok((await study.innerText()).includes(text), slug + " · şeklin değeri");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
      const worked = page.locator(".digest-worked");
      await worked.getByRole("button", { name: "İlk adımı aç" }).press("Enter");
      assert.equal(await worked.locator(".digest-steps li:not([hidden])").count(), 1);
      await worked.getByRole("button", { name: "Tüm çözümü aç" }).press("Enter");
      await worked.locator(".digest-result").waitFor();
      await worked.getByRole("button", { name: "Çözümü başa al" }).press("Enter");
      assert.ok(await worked.locator(".digest-result").isHidden());
    }
    await page.addInitScript(() => Object.defineProperty(window, "localStorage", { get() { throw new Error("kapalı"); } }));
    await page.goto(href("siir-cozumleme.html#defter-laboratuvar"));
    const poem = page.locator(".digest-exp").first();
    await poem.locator(".digest-prediction summary").click();
    await poem.getByRole("textbox").fill("Sözcük dize sonunda bekliyor.");
    await poem.locator('[type="submit"]').click();
    await poem.getByText(/Tarayıcı kayda izin vermedi/).waitFor();
    await poem.locator("blockquote").getByText("Sözcük dize sonunda bekliyor.", { exact: true }).waitFor();
    assert.ok(await poem.locator(".digest-note-link").isHidden());
    assert.deepEqual(errors, []);
    console.log(width + " px · kayıt, eski tahmin, düzenleme, geri dönüş, kapalı depolama, dört etkileşimli şekil ve çözüm adımları PASS");
    await context.close();
  }
} finally { await browser.close(); }
