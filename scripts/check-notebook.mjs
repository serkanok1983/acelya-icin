// Kişisel defterin normal giriş noktaları ve daha önce saklanan yanıtlarla uyumu.
import assert from "node:assert/strict";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const arg = process.argv.indexOf("--base");
const base = new URL(arg < 0 ? "http://defter.test/atlas/" : process.argv[arg + 1]);
if (!base.pathname.endsWith("/")) base.pathname += "/";
const url = name => new URL(name, base).href;
const browser = await chromium.launch();
try {
  for (const width of [360, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: "reduce", serviceWorkers: "block" });
    if (arg < 0) await context.route("**/*", async route => {
      const uri = new URL(route.request().url());
      const path = resolve(root, decodeURIComponent(uri.pathname.slice(base.pathname.length)) || "index.html");
      if (uri.origin !== base.origin || !uri.pathname.startsWith(base.pathname) || !path.startsWith(root + sep)) return route.abort();
      try { await route.fulfill({ path }); } catch { await route.fulfill({ status: 404, body: "" }); }
    });
    const errors = [];
    context.on("page", p => p.on("pageerror", e => errors.push(e.message)));
    const page = await context.newPage();
    await page.goto(url("index.html"));
    await page.getByRole("link", { name: "Defterim", exact: true }).press("Enter");
    await page.getByText(/Defterin henüz boş/).waitFor();
    const book = await context.newPage();
    await book.goto(url("defterim.html"));
    const slug = "epistemoloji";
    const anchor = "taniklik-atolyesi";
    const card = book.locator("#kayit-" + slug);
    const route = "tekrar-ne-zaman-daha-guclu-kanit-saglar";
    await page.goto(url(slug + ".html?yol=" + route + "#" + anchor));
    const section = page.locator("#" + anchor);
    const form = section.locator("form[data-ready]");
    const original = "Ada iki mesajın kaynağını öğrensin. <ilk ölçüt>";
    const updated = "İki ayrı kapıdan bakanları tek duyurudan aktaranlarla karşılaştırırım.";
    await form.locator('[name="yargi"]').selectOption("askida");
    await form.locator('[name="olcut"]').fill(original);
    await form.locator('[type="submit"]').click();
    await card.locator("summary").click();
    await card.getByText(original, { exact: true }).waitFor();
    await card.getByText(/Ece salona girip öğretmenin/).waitFor();
    assert.ok((await card.innerText()).includes("Yargımı şimdilik askıya alıyorum."));
    const note = card.getByRole("textbox");
    const finalText = "Kaynağı aynı olan ikinci mesaj ayrı bir gözlem sağlamadı.";
    await note.fill(finalText);
    await section.getByRole("button", { name: "Yanıtımı düzenle" }).click();
    await form.locator('[name="olcut"]').fill(updated);
    await form.locator('[type="submit"]').click();
    await card.getByText(updated, { exact: true }).waitFor();
    assert.equal(await note.inputValue(), finalText);
    await card.getByRole("button", { name: "Son yorumumu kaydet" }).click();
    await card.getByText("Son yorumun bu tarayıcıya kaydedildi.").waitFor();
    const revision = section.locator("[data-route-revision]");
    await revision.getByRole("textbox").fill("İki bağımsız gözlem ararım.");
    await revision.locator('[type="submit"]').click();
    await book.locator("#yol-" + route + " summary").click();
    await book.getByText("İki bağımsız gözlem ararım.", { exact: true }).waitFor();
    await section.getByRole("link", { name: "Defterimde aç", exact: true }).click();
    const reopened = page.locator("#kayit-" + slug);
    await reopened.getByRole("textbox").waitFor();
    assert.equal(await reopened.getByRole("textbox").inputValue(), finalText);
    await reopened.getByText(original, { exact: true }).waitFor();
    await reopened.getByText(updated, { exact: true }).waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    const oldTabEdit = "Eski sürümde açık kalan sekmede farklı bir gerekçe yazdım.";
    await book.evaluate(({ slug, anchor, oldTabEdit }) => {
      localStorage.setItem("acelya-atolye-v1:" + slug + ":" + anchor, JSON.stringify({ yargi: "askida", olcut: oldTabEdit }));
    }, { slug, anchor, oldTabEdit });
    await reopened.getByText(oldTabEdit, { exact: true }).waitFor();
    await reopened.getByText(original, { exact: true }).waitFor();
    await reopened.getByRole("link", { name: "Düzenlediğim yanıtın karşılaştırmasını aç" }).waitFor();
    assert.equal(await reopened.getByText(updated, { exact: true }).count(), 0);
    // Pilotların ve ortak atölyelerin önceki sürümlerindeki kayıtları da okunur.
    await page.evaluate(() => {
      localStorage.setItem("acelya-sarkac-tahmin-v1", JSON.stringify({ guess: 0.0001, short: 1.42, long: 2.84 }));
      localStorage.setItem("acelya-frankenstein-ayna-v1", JSON.stringify({ ayna: "Aynaya bakıyor.", son: "Yansıması değişti.", yorum: "İki karşılaşma." }));
      localStorage.setItem("acelya-atolye-v1:sosyal-psikoloji:cizgi-oylamasi-atolyesi", JSON.stringify({ gorunurluk: "gizli", fark: "ayni", gerekce: "Kayıtlı eski gerekçe" }));
    });
    await page.reload();
    for (const [key, text] of [["sarkac","2,840 s"], ["film-cozumleme-atolyesi","İki karşılaşma."], ["sosyal-psikoloji","Yanıtını gizlice işaretleyenlerde"]]) {
      const item = page.locator("#kayit-" + key);
      await item.locator("summary").click();
      await item.getByText(text, { exact: true }).waitFor();
    }
    await page.locator("#kayit-sarkac").getByText("0,0001 kat", { exact: true }).waitFor();
    await page.locator("#kayit-sarkac").getByText("2,000 kat", { exact: true }).waitFor();
    await page.evaluate(() => localStorage.removeItem("acelya-sarkac-tahmin-v1"));
    await page.goto(url("sarkac.html#sarkac-atolyesi"));
    const trial = page.locator("#trialGuess");
    const submitTrial = page.locator("#trialSubmit");
    await trial.fill("1,25");
    await submitTrial.click();
    await page.locator("#trialTheory").waitFor();
    const firstTrial = await page.locator("#trialResults dd").allTextContents();
    assert.equal(firstTrial[3], "2,000 kat");
    await trial.fill("3,5");
    await submitTrial.click();
    await submitTrial.click();
    const pendulumCard = book.locator("#kayit-sarkac");
    await pendulumCard.locator("summary").click();
    const firstEvidence = pendulumCard.locator("section").filter({ has: book.getByRole("heading", { name: "Karşılaştırdığım kanıt", exact: true }) });
    await pendulumCard.getByText("3,5 kat", { exact: true }).waitFor();
    assert.deepEqual(await firstEvidence.locator("dd").allTextContents(), firstTrial.slice(1));
    // İkinci denemeyi yenilemeden sonra tamamla. İlk sonuç, yeniden ölçümlerden bağımsız kalır.
    await page.reload();
    await submitTrial.click();
    await page.locator("#trialTheory").waitFor();
    const secondTrial = await page.locator("#trialResults dd").allTextContents();
    await book.reload();
    await pendulumCard.locator("summary").click();
    await pendulumCard.getByText(firstTrial[0], { exact: true }).waitFor();
    await pendulumCard.getByText(secondTrial[0], { exact: true }).waitFor();
    assert.deepEqual(await firstEvidence.locator("dd").allTextContents(), firstTrial.slice(1));
    const latestEvidence = pendulumCard.locator("section").filter({ has: book.getByRole("heading", { name: "Yeni yanıtın karşılaştırması" }) });
    assert.deepEqual(await latestEvidence.locator("dd").allTextContents(), secondTrial.slice(1));
    await page.goto(url("bellek-ve-ogrenme.html?yol=" + route + "#yol-sonu-ornegi"));
    const transfer = page.locator("form[data-route-transfer]");
    await transfer.locator('[name="yorum"]').fill("Üç ekrandan okumak üç ayrı ölçüm olmayabilir.");
    const reason = "Ekranları besleyen sensörleri ayrı ayrı görmek isterim.";
    await transfer.locator('[name="kanit"]').fill(reason);
    await transfer.getByRole("button").click();
    await page.locator("a.transfer-notebook").click();
    const routeNote = page.locator("#yol-" + route);
    await routeNote.getByText(reason, { exact: true }).waitFor();
    await routeNote.getByText(/Farklı köşelerdeki ayrı, kalibre edilmiş sensörleri/).waitFor();
    await page.addInitScript(() => Object.defineProperty(window, "localStorage", { get() { throw new Error("depolama kapalı"); } }));
    await page.reload();
    await page.getByText("Bu tarayıcıda yerel kayıtlara erişilemiyor.").waitFor();
    assert.deepEqual(errors, []);
    await context.close();
    console.log(width + " px · ilk yanıt, kanıt, düzenlenmiş yanıt, yol yorumu, kişisel not, eski kayıtlar ve depolama kesintisi PASS");
  }
} finally { await browser.close(); }
