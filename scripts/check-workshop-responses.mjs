import assert from "node:assert/strict";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const baseArg = process.argv.indexOf("--base");
const base = new URL(baseArg === -1 ? "http://atolye.test/" : process.argv[baseArg + 1]);
if (!base.pathname.endsWith("/")) base.pathname += "/";
const workshops = [
  {
    page: "siir-cozumleme", id: "dize-sonu-atolyesi",
    answers: { dayanak: "gelen / ışık", yorum: "Dize sonunda durunca ışığı bekledim." },
    invalid: { dayanak: "  ", yorum: "ışık" },
    revision: { yorum: "İkinci dizilişi tek nefeste okudum." },
    evidence: [/A’da dize sonu “gelen” ile “ışık”/, /B’de “karanlığından” ile “gelen”/, /Örnek okuma/],
  },
  {
    page: "fourier-ses", id: "fourier-atolyesi",
    answers: { frequency: "1250,50" }, revision: { frequency: "1.000" },
    invalid: { frequency: "8,2,1" },
    evidence: [/tepe 3\.000 Hz/, /tepe 1\.000 Hz/, /250,5 Hz fark/],
    revisedEvidence: /Tahminin bu tepeyle örtüşüyor/,
  },
  {
    page: "siralama-yarisi", id: "kabarcik-tahmini",
    answers: { dizi: "esit" }, revision: { dizi: "b" },
    evidence: [/13 karşılaştırma, 7 takas/, /28 karşılaştırma, 7 takas/, /15 ek karşılaştırma/],
    revisedEvidence: /Tahminin sayaçlarla örtüşüyor/,
  },
  {
    page: "arkeoloji-ve-tarihleme", id: "kazi-atolyesi",
    answers: { sira: "duvar", dayanak: "Yangın ikisini de örtüyor." }, revision: { sira: "acik" },
    evidence: [/10 tam sıra/, /7 tanesinde önce duvar/, /3 tanesinde önce çukur/],
  },
  {
    page: "besin-agi", id: "baykus-yollari",
    answers: { yol: "fare", gerekce: "Baykuş fareyle doğrudan besleniyor." }, revision: { yol: "esit" },
    evidence: [/baykuşa 4 yol/, /kurbağaya 2 yol kalır/, /bu sayı 0 olur/],
    revisedEvidence: /Tahminin iki ağın sayımıyla örtüşüyor/,
  },
  {
    page: "asit-baz-titrasyonu", id: "esdegerlik-atolyesi",
    answers: { hacim: "asetik", ph: "7" }, revision: { hacim: "esit", ph: "8,72" },
    invalid: { hacim: "esit", ph: "8,7,2" },
    evidence: [/25,00 mL NaOH · pH 7,00/, /25,00 mL NaOH · pH 8,72/, /1,72 pH birimi/],
    revisedEvidence: /iki ondalık basamakta örtüşüyor/,
  },
  {
    page: "epistemoloji", id: "taniklik-atolyesi",
    answers: { yargi: "bilir", olcut: "İki tanık ayrı ayrı gözlem yapmışsa anlatılarına güvenirim." },
    revision: { yargi: "askida" },
    evidence: [/İki ayrı gözlem/, /Tek bir söylenti/, /İkinci durumda da “biliyor” der miydin/],
    revisedEvidence: /tek bir soru sorabilseydi/,
  },
  {
    page: "mikro-ekonomi-ve-uretim-faktorleri", id: "vergi-atolyesi",
    answers: { a: "6,50", b: "6" }, revision: { a: "4", b: "8.00" },
    invalid: { a: "4,5,2", b: "8" },
    evidence: [/Alıcı 64 TL ödüyor/, /Alıcı 68 TL ödüyor/, /tahmininden 2,5 TL az/, /tahmininden 2 TL fazla/],
    revisedEvidence: /Tahminin modelle örtüşüyor/,
  },
  {
    page: "ay-evreleri", id: "gun-batimi-atolyesi",
    answers: { evre: "son", gerekce: "İki günde de Ay’ın yarısı aydınlık." },
    revision: { evre: "ilk" },
    evidence: [/87,0°/, /18\.13/, /05\.47/], revisedEvidence: /Tahminin ufuk çizgisiyle örtüşüyor/,
  },
  {
    page: "bellek-ve-ogrenme", id: "ikinci-gun-atolyesi",
    answers: { ebbinghaus: "azalir", mack: "azalir" }, revision: { mack: "artar" },
    evidence: [/5,9 yüzde puan azaldı/, /4,9 yüzde puan arttı/, /Mack için artış ölçüldü/],
    revisedEvidence: /İki tahminin de ölçümlerin yönüyle örtüşüyor/,
  },
  {
    page: "anlambilim-ve-edimbilim", id: "kapi-acik-atolyesi",
    answers: { okuma: "rica", dayanak: "Koridordaki ses geliyor ve Cem kapının yanında." },
    invalid: { okuma: "baska", dayanak: "   " }, revision: { okuma: "gozlem" },
    evidence: [/Rica açıkça dile geliyor/, /Kapı açık kalıyor/, /hangi ayrıntı ricayı/],
    revisedEvidence: /ilk devamı okuyunca/,
  },
  {
    page: "regresyon-ve-korelasyon", id: "tek-nokta-atolyesi",
    answers: { kume: "ikisi", dayanak: "Her iki grafikte on nokta kalıyor." },
    revision: { kume: "iii" },
    evidence: [/0,500 iken 0,345 oldu/, /hepsinde x = 8/, /eğim belirlenemiyor/],
    revisedEvidence: /Tahminin iki hesapla da örtüşüyor/,
  },
];

async function setAnswers(form, answers) {
  const displayed = [];
  for (const [name, value] of Object.entries(answers)) {
    const field = form.locator(`[name="${name}"]`);
    if (await field.evaluate(el => el.tagName === "SELECT")) {
      await field.selectOption(value);
      displayed.push(await field.locator("option:checked").textContent());
    } else {
      await field.fill(value);
      displayed.push(value);
    }
  }
  return displayed;
}

async function checkWorkshop(page, item) {
  await page.goto(new URL(item.page + ".html", base).href);
  const hash = "#" + item.id;
  const trial = page.locator(hash);
  const form = trial.locator("form");
  const submit = form.locator("button[type=submit]");
  const comparison = trial.locator(".workshop-comparison");
  const reader = comparison.locator("dl").first().locator("dd");
  const key = "acelya-atolye-v1:" + item.page + ":" + item.id;
  const saved = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);

  const nav = page.getByRole("link", { name: "Atölye", exact: true });
  await nav.waitFor();
  assert.equal(await nav.getAttribute("href"), hash);
  await nav.click();
  assert.ok(await trial.isVisible(), item.page + " · ders içi bağlantı görünür bir atölyeye gitmeli");
  assert.ok(await trial.locator("h2").evaluate(el => el === document.activeElement), item.page + " · atölye başlığına odak");
  const digestLink = page.locator(`#defter-laboratuvar a[href="${hash}"]`);
  await digestLink.click();
  assert.equal(new URL(page.url()).hash, hash);
  assert.ok(await comparison.isHidden());
  await submit.click();
  assert.ok(await comparison.isHidden());
  assert.equal(await saved(), null);

  if (item.invalid) {
    await setAnswers(form, item.invalid);
    await submit.click();
    assert.ok(await comparison.isHidden());
    assert.equal(await saved(), null);
  }

  const displayed = await setAnswers(form, item.answers);
  await submit.click();
  assert.ok(await comparison.isVisible());
  assert.deepEqual(await reader.allTextContents(), displayed);
  assert.deepEqual(await saved(), item.answers);
  for (const match of item.evidence) assert.match(await comparison.innerText(), match);
  assert.ok(await trial.evaluate(el => el.scrollWidth <= el.clientWidth + 1), "Atölyede yatay taşma");
  await page.reload();
  await comparison.waitFor();
  assert.deepEqual(await reader.allTextContents(), displayed);

  await comparison.getByRole("button", { name: "Yanıtımı düzenle" }).click();
  assert.ok(await comparison.isHidden());
  for (const [name, value] of Object.entries(item.answers)) {
    assert.equal(await form.locator(`[name="${name}"]`).inputValue(), value);
  }
  const revised = { ...item.answers, ...item.revision };
  const revisedDisplay = await setAnswers(form, revised);
  await submit.click();
  assert.deepEqual(await saved(), revised);
  assert.deepEqual(await reader.allTextContents(), revisedDisplay);
  if (item.revisedEvidence) assert.match(await comparison.innerText(), item.revisedEvidence);

  if (item.page === "siralama-yarisi") {
    for (const [lane, count] of [["a", "13"], ["b", "28"]]) {
      await trial.locator("#" + lane + "-adimlari").click();
      await page.locator("#finishBtn").click();
      assert.equal(await page.locator("#bubblecomparisons").textContent(), count);
      assert.equal(await page.locator("#bubblewrites").textContent(), "14");
    }
  }
  if (item.page === "fourier-ses") {
    for (const [rate, freq] of [["8000", "3.000"], ["4000", "1.000"]]) {
      await trial.locator(`[data-trial-rate="${rate}"]`).click();
      assert.ok(await page.locator("#samplePeak").isVisible());
      assert.ok((await page.locator("#samplePeak").textContent()).includes(freq));
    }
  }
  if (item.page === "besin-agi") {
    for (const [button, species] of [["inspectWithoutMouse", "fare"], ["inspectWithoutGrasshopper", "cekirge"]]) {
      await trial.locator("#" + button).click();
      assert.equal(await page.locator("#removeSelect").inputValue(), species);
      assert.match(await page.locator("#pathComparison").innerText(), /Önce 4 yol; sonra 2 yol/);
      assert.equal(await page.locator("#targetPaths li").count(), 2);
    }
  }
  if (item.page === "asit-baz-titrasyonu") {
    for (const [sample, prefix, ph] of [["strong", "s", "7.00"], ["weak", "w", "8.72"]]) {
      await trial.locator(`[data-equivalence-sample="${sample}"]`).click();
      await page.locator("#" + prefix + "V").filter({ hasText: /^25\.00 mL$/ }).waitFor();
      assert.equal(await page.locator("#" + prefix + "PH").innerText(), ph);
    }
  }
  if (item.page === "epistemoloji") {
    await trial.locator("#taniklik-vakalari").click();
    assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-taniklik");
  }
  if (item.page === "mikro-ekonomi-ve-uretim-faktorleri") {
    for (const [id, buyer, seller, quantity] of [["a", "64 TL", "52 TL", "32 birim"], ["b", "68 TL", "56 TL", "36 birim"]]) {
      await trial.locator(`[data-pazar="${id}"]`).click();
      assert.equal(await page.locator("#ivPbM").innerText(), buyer);
      assert.equal(await page.locator("#ivPsM").innerText(), seller);
      assert.equal(await page.locator("#ivQM").innerText(), quantity);
    }
  }
  if (item.page === "ay-evreleri") {
    for (const [phase, altitude] of [["90", "87,0°"], ["270", "ufkun altında (−87,0°)"]]) {
      await trial.locator(`[data-sunset-phase="${phase}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-rise");
      assert.equal(await page.locator("#rClock").inputValue(), "1080");
      assert.equal(await page.locator("#rE").inputValue(), phase);
      assert.equal(await page.locator("#rAltSunset").innerText(), altitude);
    }
  }
  if (item.page === "bellek-ve-ogrenme") {
    for (const [dataset, expected] of [["ebbinghaus", "27,8"], ["mack", "36,5"]]) {
      await trial.locator(`[data-bellek-dizisi="${dataset}"]`).click();
      assert.equal(await page.locator("#fgData").inputValue(), dataset);
      const row = page.locator("#fgTable tr").filter({ hasText: "2 gün" });
      assert.ok((await row.locator("td").nth(1).innerText()).includes(expected));
    }
  }
  if (item.page === "anlambilim-ve-edimbilim") {
    await trial.locator("#kapi-soz-edimleri").click();
    assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-soz");
    assert.equal(await page.locator("#saU-soguk").getAttribute("aria-pressed"), "true");
  }
  if (item.page === "regresyon-ve-korelasyon") {
    const charts = trial.locator("canvas");
    const images = () => charts.evaluateAll(canvases => canvases.map(c => c.toDataURL()));
    const fitted = await images();
    assert.equal(fitted.length, 2);
    await comparison.getByRole("button", { name: "Yanıtımı düzenle" }).click();
    assert.ok(await trial.locator("[data-after-comparison]").isHidden());
    const pointsOnly = await images();
    assert.ok(fitted.every((data, index) => data !== pointsOnly[index]), "Her iki grafikte de tahminden sonra doğru gösterilir");
  }
}

async function checkUnavailableStorage(page) {
  const item = workshops.find(item => item.page === "siir-cozumleme");
  await page.goto(new URL(item.page + ".html", base).href);
  const trial = page.locator("#" + item.id);
  const form = trial.locator("form");
  await page.evaluate(() => localStorage.setItem("acelya-atolye-v1:siir-cozumleme:dize-sonu-atolyesi", "{"));
  await page.reload();
  await form.waitFor();
  assert.ok(await trial.locator(".workshop-comparison").isHidden());
  await page.addInitScript(() => {
    Storage.prototype.getItem = Storage.prototype.setItem = () => { throw new DOMException("Depolama kapalı", "SecurityError"); };
  });
  await page.reload();
  await setAnswers(form, item.answers);
  await form.locator("button[type=submit]").click();
  assert.ok(await trial.locator(".workshop-comparison").isVisible());
  assert.match(await trial.getByRole("status").innerText(), /izin vermiyor/);
}

const browser = await chromium.launch();
try {
  for (const viewport of [{width: 360, height: 740}, {width: 1280, height: 800}]) {
    const context = await browser.newContext({viewport, locale: "tr-TR", reducedMotion: "reduce", serviceWorkers: "block"});
    // Gerçek sayfaları aynı kökenden sun; dış fontlar ve ağ erişimi testin sonucunu değiştirmesin.
    if (baseArg === -1) await context.route("**/*", async route => {
      const url = new URL(route.request().url());
      if (url.origin !== base.origin) return route.abort();
      const path = resolve(root, "." + decodeURIComponent(url.pathname));
      if (!path.startsWith(root + sep)) return route.fulfill({status: 403, body: ""});
      try { await route.fulfill({path}); }
      catch (error) {
        if (error.code !== "ENOENT") throw error;
        await route.fulfill({status: 404, body: ""});
      }
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const item of workshops) {
      await checkWorkshop(page, item);
      console.log(viewport.width + " px · " + item.page + " PASS");
    }
    if (viewport.width === 360) await checkUnavailableStorage(page);
    assert.deepEqual(errors, []);
    await context.close();
  }
  console.log(workshops.length + " atölye, 2 ekran boyutu, yerel kayıt ve depolama kesintileri PASS");
} finally {
  await browser.close();
}
