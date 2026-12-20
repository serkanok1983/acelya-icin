#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("..", import.meta.url));
const shell = readFileSync(resolve(root, "sw.js"), "utf8")
  .split("// --- generated:core ---")[1].split("// --- end:core ---")[0]
  .match(/"[^"]+"/g).map((entry) => JSON.parse(entry));
const contentTypes = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp" };

const baseOption = process.argv.indexOf("--base");
const requests = [];
const prefix = "/atlas/";
const previousCache = "acelya:" + prefix + ":previous-static";
let server;
let base;
let originOffline = false;
if (baseOption !== -1) {
  base = new URL(process.argv[baseOption + 1]);
} else {
  server = createServer((req, res) => {
    if (originOffline) { req.destroy(); return; }
    const pathname = new URL(req.url, "http://localhost").pathname;
    requests.push(pathname);
    if (pathname === prefix + "fixture.html") {
      res.writeHead(200, { "content-type": "text/html" }).end("<title>Önbellek hazırlığı</title>");
      return;
    }
    if (pathname === prefix + "previous-worker.js") {
      // Önceki ana sayfa ağı, çekirdek katalog ise eskiden saklanmış tam URL'yi kullanıyordu.
      res.writeHead(200, { "content-type": "text/javascript" }).end(`
        self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
        self.addEventListener("fetch", event => {
          if (new URL(event.request.url).pathname.endsWith("/shared/catalog.js")) {
            event.respondWith(caches.match(event.request, { cacheName: ${JSON.stringify(previousCache)} })
              .then(hit => hit || fetch(event.request)));
          }
        });
      `);
      return;
    }
    if (!pathname.startsWith(prefix)) { res.writeHead(404).end(); return; }
    const file = resolve(root, pathname.slice(prefix.length) || "index.html");
    try {
      const bytes = readFileSync(file);
      res.writeHead(200, { "content-type": contentTypes[extname(file)] || "application/octet-stream" });
      res.end(bytes);
    } catch (_) {
      res.writeHead(404).end();
    }
  });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  base = new URL("http://127.0.0.1:" + server.address().port + prefix);
}
const url = (file) => new URL(file, base).href;
async function setOffline(context, offline) {
  // İşçi ayrı süreçte kalsa bile çevrimdışı denemede yerel sunucudan veri gelemesin.
  originOffline = offline;
  await context.setOffline(offline);
}
const waitForController = (page) => page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
async function waitForCache(page, urls) {
  // waitForFunction burada Promise nesnesini ilk denemede doğru sayabiliyor.
  // Ağı ancak her dosyanın gerçekten önbelleğe yazıldığını gördükten sonra kes.
  const deadline = Date.now() + 30_000;
  let missing = urls;
  do {
    missing = await page.evaluate(async paths => {
      const matches = await Promise.all(paths.map(path => caches.match(path)));
      return paths.filter((_, i) => !matches[i]?.ok);
    }, urls);
    if (!missing.length) return;
    await new Promise(resolve => setTimeout(resolve, 100));
  } while (Date.now() < deadline);
  assert.fail("Önbelleğe yazılmayan dosyalar " + missing.join(", "));
}

async function checkCatalogUpgrade(browser) {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(resolve(root, "shared/catalog.js"), "utf8"), sandbox);
  const catalog = sandbox.window.ACELYA_CATALOG;
  const rounds = JSON.parse(readFileSync(resolve(root, "scripts/expansion-rounds.json"), "utf8"));
  const additions = new Set(rounds.flatMap(round => round.lessons));
  const previous = Object.fromEntries(Object.entries(catalog).filter(([slug]) => !additions.has(slug)));
  const context = await browser.newContext({ serviceWorkers: "allow" });
  try {
    const page = await context.newPage();
    await page.goto(url("fixture.html"));
    await page.evaluate(async ({ data, cacheName }) => {
      const cache = await caches.open(cacheName);
      await cache.put("shared/catalog.js", new Response("window.ACELYA_CATALOG = " + JSON.stringify(data), {
        headers: { "Content-Type": "text/javascript" }
      }));
      await navigator.serviceWorker.register("previous-worker.js");
      await navigator.serviceWorker.ready;
    }, { data: previous, cacheName: previousCache });
    await waitForController(page);
    await page.addScriptTag({ url: url("shared/catalog.js") });
    assert.equal(await page.evaluate(() => Object.keys(window.ACELYA_CATALOG).length), Object.keys(previous).length);
    assert.equal(await page.evaluate(() => !!window.ACELYA_CATALOG["ayni-ortalama-farkli-yayilim"]), false);

    for (const offline of [false, true]) {
      if (offline) {
        await page.waitForFunction(worker => navigator.serviceWorker.controller?.scriptURL === worker, url("sw.js"));
        await setOffline(context, true);
      }
      await page.goto(url("index.html"));
      const cards = page.locator('#menuBody .menu-card[href$=".html"]');
      await cards.first().waitFor();
      const rendered = await cards.evaluateAll(links => links.map(a => {
        const read = selector => {
          const span = a.querySelector(selector);
          return span?.checkVisibility() ? span.innerText : "";
        };
        return [a.getAttribute("href").slice(0, -5), read(".menu-card-teaser"), read(".menu-card-meta")];
      }));
      assert.equal(rendered.length, Object.keys(catalog).length, "Ana sayfada bütün dersler gösterilmeli");
      assert.equal(new Set(rendered.map(([slug]) => slug)).size, rendered.length, "Her dersin tek kartı olmalı");
      for (const [slug, teaser, meta] of rendered) {
        const info = catalog[slug];
        assert.equal(teaser, info.tagline, slug + " · kart açıklaması");
        assert(meta.includes(info.level) && meta.includes("~" + info.minutes + " dk"), slug + " · düzey ve süre");
      }
      await page.getByRole("searchbox").fill("Evren varyansı");
      await page.locator('a[href="ayni-ortalama-farkli-yayilim.html#kavram-Evren-varyans%C4%B1"]').waitFor();
      await page.getByRole("searchbox").press("Escape");
    }
    // Güncellemeyi görmeden açılan bir ders, düz katalog adresini çevrimdışıyken de isteyebilir.
    await page.evaluate(() => { delete window.ACELYA_CATALOG; });
    await page.addScriptTag({ url: url("shared/catalog.js") });
    assert.equal(await page.evaluate(() => Object.keys(window.ACELYA_CATALOG).length), Object.keys(catalog).length,
      "Eski istemci güncel kataloğu düz adresten çevrimdışı da yükleyebilmeli");
    console.log(Object.keys(previous).length + " derslik önbellekten " + Object.keys(catalog).length
      + " karta geçiş: açıklama, düzey, süre, sözlük araması ve çevrimdışı açılış PASS.");
  } finally {
    await context.close();
  }
}

async function checkMobileLaunch(browser) {
  const { start_url } = JSON.parse(readFileSync(resolve(root, "manifest.json"), "utf8"));
  const start = url(start_url);
  const context = await browser.newContext({ viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3, isMobile: true, hasTouch: true, reducedMotion: "no-preference", serviceWorkers: "block" });
  const pendingFonts = [];
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route("https://fonts.googleapis.com/**", route => {
      pendingFonts.push(route);
    });
    await page.addInitScript(start => {
      if (location.href !== start) return;
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...options) {
        return type === "2d" ? null : getContext.call(this, type, ...options);
      };
    }, start);
    await page.goto(start, { waitUntil: "commit" });
    const cards = page.locator('#menuBody .menu-card[href$=".html"]');
    await cards.first().waitFor();
    assert.equal(await cards.count(), 500, "Mobil giriş adresinde tüm dersler açılmalı");
    if (await page.locator('link[rel="stylesheet"][href^="https://fonts.googleapis.com/"]').count())
      assert(pendingFonts.length, "Katalog hazırken harici yazı tipi isteği hâlâ yanıt beklemeli");
    assert(await cards.evaluateAll(links => links.every(link => {
      const style = getComputedStyle(link);
      return style.backdropFilter === "none" && style.animationName === "none";
    })), "Mobil katalog kartları filtre ve giriş animasyonu kullanmamalı");
    assert.equal(await page.locator(".menu-shell").evaluate(el => getComputedStyle(el).animationName), "none");
    await page.getByRole("searchbox").fill("Nüsha Farkları");
    const slug = "nusha-farklari-ve-elestirel-aygit";
    const fontCount = pendingFonts.length;
    await page.locator('#menuBody a[href="' + slug + '.html"]').tap();
    await page.getByRole("heading", { name: "Nüsha Farkları ve Eleştirel Aygıt", level: 1 }).waitFor();
    assert.equal(new URL(page.url()).pathname, new URL(url(slug + ".html")).pathname);
    await page.locator(".lesson-opening acelya-sahne[data-ready=true]").waitFor();
    await page.locator("#deney-yeni-ornek textarea").waitFor();
    assert.ok(pendingFonts.length > fontCount, "Ders yazı tipi beklerken animasyon ve yeni soru açılmalı");
    assert.deepEqual(errors, [], "Mobil girişte ve ders açılırken JavaScript hatası");
    console.log("390×844 dokunmatik açılış · yazı tipi beklerken ve 2B tuval kapalıyken 500 ders, arama ve derse geçiş PASS.");
  } finally {
    await Promise.allSettled(pendingFonts.map(route => route.abort()));
    await context.close();
  }
}

async function checkGameAudio(browser) {
  const context = await browser.newContext({ serviceWorkers: "block", hasTouch: true });
  try {
    await context.addInitScript(() => {
      window.effects = [];
      // Ses aygıtını kullanmadan çağrının kendisini izle. Sessiz hazırlık da bir çağrıdır.
      HTMLMediaElement.prototype.play = async function () {
        window.effects.push({ file: new URL(this.src).pathname.split("/").pop(), muted: this.muted });
      };
    });
    const page = await context.newPage();
    for (const file of ["index.html", "ispat-yontemleri.html", "atislar.html"]) {
      await page.goto(url(file));
      await page.keyboard.press("Tab");
      await page.touchscreen.tap(2, 3);
      assert.deepEqual(await page.evaluate(() => window.effects), [], file + " oyun efekti başlattı");
    }
    await page.evaluate(() => localStorage.setItem("acelya-sound-muted", "1"));
    await page.goto(url("pong.html"));
    await page.keyboard.press("Tab");
    await page.locator('.reading-map a[href="#oyun"]').click();
    await page.locator(".game-in-view #appPauseBtn").waitFor();
    await page.evaluate(() => window.AcelyaSounds.hit());
    assert.deepEqual(await page.evaluate(() => window.effects), []);
    await page.locator("#appSoundBtn").click();
    await page.keyboard.press("Tab");
    await page.evaluate(() => window.AcelyaSounds.hit());
    assert.ok(await page.evaluate(() => window.effects.some(e => e.file === "hit.m4a" && !e.muted)));
    await page.locator("#appSoundBtn").click();
    const count = await page.evaluate(() => window.effects.length);
    await page.evaluate(() => window.AcelyaSounds.hit());
    assert.equal(await page.evaluate(() => window.effects.length), count);
    console.log("Ana sayfa ve derslerde sessiz açılış, oyunda ses tercihi PASS.");
  } finally {
    await context.close();
  }
}

let browser;
try {
  browser = await chromium.launch();
  await checkGameAudio(browser);
  if (server) await checkMobileLaunch(browser);
  const context = await browser.newContext({ serviceWorkers: "allow" });
  const page = await context.newPage();
  if (server) {
    await page.goto(url("fixture.html"));
    await page.evaluate(async ({ home, legacyLesson }) => {
      const old = await caches.open("acelya-1234-static");
      await old.put(home, new Response("Önceki kabuk"));
      await old.put(legacyLesson, new Response("<h1>Önceki ders</h1>", { headers: { "Content-Type": "text/html; charset=utf-8" } }));
      await caches.open("baska-uygulama");
    }, { home: url("index.html"), legacyLesson: url("legacy-lesson.html") });
  }
  await page.goto(url("index.html"));
  await waitForController(page);
  const keys = await page.evaluate(async () => {
    const name = (await caches.keys()).find((key) => key.startsWith("acelya:") && key.endsWith("-static"));
    return (await (await caches.open(name)).keys()).map((request) => request.url);
  });
  assert.deepEqual(keys.sort(), shell.map(url).sort(), "temiz kurulumda yalnızca kabuk dosyaları");
  const firstLesson = "veri-ve-ornekleme.html";
  const untouched = "uslup-istatistigi-ve-yazar-tanima.html";
  if (server) {
    assert(!requests.includes(prefix + firstLesson) && !requests.includes(prefix + untouched), "kurulum dersleri istemiyor");
    assert(await page.evaluate(async () => (await caches.keys()).includes("baska-uygulama")), "başka uygulamanın önbelleği korunur");
  }
  console.log("Temiz kurulum: " + keys.length + " dosya, dersler ziyaretle yüklenir.");

  await setOffline(context, true);
  const home = await page.goto(url(""));
  assert.equal(home.status(), 200, "kök URL çevrimdışı kabuktan açılır");
  await page.getByRole("searchbox").fill("sıçramalı kesme");
  await page.locator('a[href^="sinema-akimlari.html#"]').filter({ hasText: "Sıçramalı kesme" }).first().waitFor();
  for (const [query, route] of [
    ["Bir görüntü neyi kanıtlar?", "bir-goruntu-neyi-kanitlar"],
    ["okul radyosu", "oylari-sayinca-neyi-ogreniriz"],
    ["kalibrasyon bellek", "tekrar-ne-zaman-daha-guclu-kanit-saglar"],
    ["darboğaz kuyruk", "sistemi-nerede-hizlandirirsin"],
    ["mozaik filtre", "goz-ve-olcum-araci-neyi-secer"],
  ]) {
    await page.goto(url("index.html"));
    await page.getByRole("searchbox").fill(query);
    await page.locator(`a[href="ogrenme-yollari.html#${route}"]`).click();
    await page.locator(`#${route}[open] a.yol-next`).waitFor();
  }
  const missing = await page.goto(url(untouched));
  assert.equal(missing.status(), 503, "ziyaret edilmemiş ders için çevrimdışı ekran");
  assert(await page.getByRole("link", { name: "Ana sayfa" }).isVisible(), "çevrimdışı ekrandan kataloğa dönüş");
  await page.goto(url("defterim.html"));
  await page.getByText(/Defterin henüz boş/).waitFor();
  await page.evaluate(() => localStorage.setItem("acelya-sarkac-tahmin-v1", JSON.stringify({guess: 2, short: 1.42, long: 2.84})));
  await page.reload();
  await page.locator("#kayit-sarkac summary").click();
  await page.getByText("2,840 s", { exact: true }).waitFor();
  if (server) {
    await page.goto(url("legacy-lesson.html"));
    assert(await page.getByRole("heading", { name: "Önceki ders" }).isVisible(), "önceki kurulumdan ders çevrimdışı açılır");
  }
  await setOffline(context, false);

  const routeLesson = url(firstLesson + "?yol=olasilik-istatistik");
  const statsDigest = url("shared/digest/veri-ve-ornekleme.js");
  await page.goto(routeLesson);
  await page.locator("#kesif-defteri").waitFor();
  const visualPacks = await page.locator('script[src*="shared/visual/"]').evaluateAll(scripts => scripts.map(s => s.src));
  assert(visualPacks.length >= 2, "Dersin oynatıcısı ve görsel anlatım paketi");
  await waitForCache(page, [routeLesson, statsDigest, url("shared/worked-figures.js"), ...visualPacks, url("shared/visual/player.css")]);
  await setOffline(context, true);
  await page.goto(url(firstLesson));
  assert(await page.getByRole("heading", { name: "Veri ve Örnekleme", exact: true }).isVisible(), "yoldan açılmış ders doğrudan da çevrimdışı açılır");
  await page.locator("#kesif-defteri").waitFor();
  const scene = page.locator("#gorsel-anlatim");
  const speed = scene.getByRole("combobox", { name: "Oynatma hızı" });
  await speed.selectOption("0.75");
  await page.reload();
  assert.equal(await speed.inputValue(), "0.75", "Çevrimdışı oynatma hızı saklanır");
  const alternative = scene.locator(".scenarios input").nth(1);
  await alternative.check();
  assert(await alternative.isChecked(), "Çevrimdışı alternatif koşul seçilebilir");
  const visualAnswer = "Gölü boydan boya tarayınca örnek ortalamasının göl ortalamasına yaklaşmasını bekliyorum.";
  await scene.locator(".forecast textarea").fill(visualAnswer);
  await scene.locator(".forecast button").click();
  assert(await scene.locator(".forecast-review").isHidden(), "Karşılaştırma izleme öncesinde kapalı");
  await page.reload();
  assert(await alternative.isChecked(), "Yeniden açınca kaydedilen koşul korunur");
  assert.equal(await scene.locator(".forecast textarea").inputValue(), visualAnswer);
  await scene.locator(".chapters button").last().click();
  assert.equal(await scene.locator(".time").inputValue(), "1000", "Çevrimdışı anlatımın son karesi");
  assert.equal(await scene.locator(".forecast-review .own").innerText(), visualAnswer);
  const result = await scene.locator(".forecast-review .observed").innerText();
  assert(result.length > 0);
  const reflection = "Dört sıraya yayılan on ölçümün ortalaması 19,8 °C çıktı. Gölün ortalaması 19,4 °C idi.";
  const reflectionForm = scene.locator(".forecast-review .reflection-form");
  const reflectionInput = reflectionForm.getByRole("textbox");
  await reflectionInput.fill(reflection);
  await reflectionForm.getByRole("button").click();
  await page.reload();
  assert(await alternative.isChecked(), "Çevrimdışı gözlem seçilen ölçüm yolunda kalır");
  assert.equal(await reflectionInput.inputValue(), reflection, "Gözlem çevrimdışı yenilemede korunur");
  await scene.locator(".forecast a").click();
  const visualRecord = page.locator(".notebook-entry[open]");
  await visualRecord.getByText(visualAnswer, { exact: true }).waitFor();
  await visualRecord.getByText(result, { exact: true }).waitFor();
  await visualRecord.getByText(reflection, { exact: true }).waitFor();
  await visualRecord.getByRole("link", { name: "Seçtiğim koşulla animasyonu aç" }).click();
  assert(await alternative.isChecked(), "Defterden çevrimdışı dönüş aynı koşulu açar");
  assert.equal(await scene.locator(".forecast-review .own").innerText(), visualAnswer);
  assert.equal(await reflectionInput.inputValue(), reflection, "Defterden dönünce okurun kendi gözlemi açılır");
  await scene.locator(".scenarios input").first().check();
  const shoreGuess = "Kıyıdan alınan örneklerin daha sıcak olmasını bekliyorum.";
  const shoreReflection = "Ölçüm noktaları yalnızca kıyıda toplandı.";
  await scene.locator(".forecast textarea").fill(shoreGuess);
  await scene.locator(".forecast button").click();
  const comparison = scene.locator(".trial-comparison");
  assert(await comparison.isHidden(), "İkinci denemenin sonucu görülene kadar tablo kapalı");
  await scene.locator(".chapters button").last().click();
  const shoreResult = await scene.locator(".forecast-review .observed").innerText();
  await reflectionInput.fill(shoreReflection);
  await reflectionForm.getByRole("button").click();
  await page.reload();
  await comparison.getByRole("table").waitFor();
  const rows = comparison.locator("tbody tr");
  const conditions = await comparison.locator("thead th[scope=col]").allTextContents();
  assert.deepEqual(await rows.nth(0).locator("td").allTextContents(), [shoreGuess, visualAnswer]);
  assert.deepEqual(await rows.nth(1).locator("td").allTextContents(), [shoreResult, result]);
  assert.deepEqual(await rows.nth(2).locator("td").allTextContents(), [shoreReflection, reflection]);
  const comment = comparison.locator(".comparison-comment");
  const conclusion = "Aynı sayıda ölçümü göle yaymak, bu örnekte ortalamayı gölün ortalamasına yaklaştırdı.";
  const evidence = "Kıyıdaki on ölçümde 22,3 °C buldum. On ölçümü dört sıraya yaydığımda 19,8 °C buldum. Gölün ortalaması 19,4 °C idi.";
  await comment.locator('[name="conclusion"]').fill(conclusion);
  await comment.locator('[name="evidence"]').fill(evidence);
  await comment.getByRole("button", { name: "Yorumumu kaydet" }).click();
  await page.reload();
  assert.equal(await comment.locator('[name="conclusion"]').inputValue(), conclusion);
  assert.equal(await comment.locator('[name="evidence"]').inputValue(), evidence);
  await comment.getByRole("link", { name: "Yorumumu defterde aç" }).click();
  await page.waitForURL("**/defterim.html#*");
  await page.reload();
  const comparisonRecord = page.locator(".notebook-entry[open]");
  await comparisonRecord.getByText(conclusion, { exact: true }).waitFor();
  await comparisonRecord.getByText(evidence, { exact: true }).waitFor();
  for (const [index, trial] of [[shoreGuess, shoreResult, shoreReflection], [visualAnswer, result, reflection]].entries()) {
    const condition = comparisonRecord.locator("section").filter({ has: page.getByRole("heading", { name: conditions[index], exact: true }) });
    for (const text of trial) await condition.getByText(text, { exact: true }).waitFor();
  }
  await page.goto(url(firstLesson));
  const repeatedGuesses = ["Kıyı ortalaması gölünkinden birkaç derece yüksek çıkacak.", "Gölü tarayınca küçük de olsa bir fark kalacak."];
  for (const [index, guess] of repeatedGuesses.entries()) {
    await scene.locator(".scenarios input").nth(index).check();
    await scene.locator(".forecast textarea").fill(guess);
    await scene.locator(".forecast button").click();
    await scene.locator(".chapters button").last().click();
  }
  const newConclusion = "Örnekleri göle yayınca ortalama yaklaştı, ama arada küçük bir fark kaldı.";
  const newEvidence = "Kıyıda fark 2,9 °C idi. Dört sıraya yayılan ölçümlerde fark 0,4 °C oldu.";
  await comment.locator('[name="conclusion"]').fill(newConclusion);
  await comment.locator('[name="evidence"]').fill(newEvidence);
  await comment.getByRole("button", { name: "Yorumumu kaydet" }).click();
  const history = scene.locator(".comment-history");
  for (const text of [conclusion, evidence, newConclusion, newEvidence]) await history.getByText(text, { exact: true }).waitFor();
  const change = "İlkinde örneklerin nereden alındığına baktım. Şimdi göl ortalamasına ne kadar yaklaştığımızı da ölçüyorum.";
  await history.locator('[name="change"]').fill(change);
  await history.getByRole("button", { name: "Değişim notumu kaydet" }).click();
  await scene.getByRole("link", { name: "Değişim notumu defterde aç" }).click();
  await page.waitForURL("**/defterim.html#*");
  await page.reload();
  const savedChange = page.locator(".notebook-entry[open] .comment-history");
  for (const text of [conclusion, evidence, newConclusion, newEvidence]) await savedChange.getByText(text, { exact: true }).waitFor();
  assert.equal(await savedChange.locator('[name="change"]').inputValue(), change);
  // Ağ hâlâ kapalıyken ilk ve üçüncü tur, her birinin kayıtlı gözlemleriyle seçilebilmeli.
  await page.goto(url(firstLesson));
  const thirdReflections = ["Noktalar aynı kıyı şeridinde kaldı.", "Noktaların gölün ortasına da dağıldığını gördüm."];
  for (const [index, guess] of ["Kıyıdaki noktaların daha sıcak kalacağını düşünüyorum.", "Ortadaki noktalar ortalamayı düşürecek."].entries()) {
    await scene.locator(".scenarios input").nth(index).check();
    await scene.locator(".forecast textarea").fill(guess);
    await scene.locator(".forecast button").click();
    await scene.locator(".chapters button").last().click();
    await reflectionInput.fill(thirdReflections[index]);
    await reflectionForm.getByRole("button").click();
  }
  const thirdConclusion = "Tahmini değerlendirirken noktaların haritadaki yerine bakacağım.";
  const thirdEvidence = "Her iki koşulda da on nokta saydım, ama yerleri farklıydı.";
  await comment.locator('[name="conclusion"]').fill(thirdConclusion);
  await comment.locator('[name="evidence"]').fill(thirdEvidence);
  await comment.getByRole("button", { name: "Yorumumu kaydet" }).click();
  await comment.getByRole("link", { name: "Yorumumu defterde aç" }).click();
  await page.reload();
  const lessonArchive = page.locator('.lesson-history[data-lesson="veri-ve-ornekleme"]');
  const pick = lessonArchive.locator(".round-picker");
  const left = pick.locator('select[name="left"]');
  const right = pick.locator('select[name="right"]');
  assert.equal(await left.locator("option").count(), 3);
  await left.selectOption({ index: 0 });
  await right.selectOption({ index: 2 });
  const columns = lessonArchive.locator(".round-columns > .round-column");
  for (const [index, texts] of [[conclusion, evidence, shoreReflection, reflection], [thirdConclusion, thirdEvidence, ...thirdReflections]].entries()) {
    for (const text of texts) assert((await columns.nth(index).textContent()).includes(text));
  }
  const pairForm = pick.locator(".pair-note-form");
  const changeInThinking = "İlk turda kaç ölçüm yapıldığına bakıyordum. Üçüncü turda noktaların göle nasıl dağıldığına baktım.";
  const supportingObservation = "Her iki ölçümde on nokta vardı. Gölün ortasını da örnekleyince ortalama 19,8 °C oldu.";
  await pairForm.getByLabel("Bu iki tur arasında fikrin nasıl değişti?").fill(changeInThinking);
  await pairForm.getByLabel("Bu yorumunu hangi gözleme dayandırıyorsun?").fill(supportingObservation);
  await pairForm.locator('[type="submit"]').click();
  await pick.getByRole("link", { name: "Kayıtlı notumu aç" }).click();
  await page.reload();
  const archivedPair = page.locator(".pair-record[open]");
  for (const text of [changeInThinking, supportingObservation, conclusion, evidence, thirdConclusion, thirdEvidence, shoreReflection, ...thirdReflections]) {
    await archivedPair.getByText(text, { exact: true }).waitFor();
  }
  await archivedPair.getByRole("button", { name: "Bu notu düzenle" }).click();
  const revised = "Ölçüm sayısı aynı kalırken örneklerin seçildiği yer ortalamayı değiştirdi.";
  const revisedEvidence = "Kıyıdan alınan on örneğin ortalaması, göle dağılan on örneğin ortalamasından yüksekti.";
  for (const [thought, observation] of [[revised, supportingObservation], [revised, revisedEvidence]]) {
    await pairForm.locator('[name="change"]').fill(thought);
    await pairForm.locator('[name="evidence"]').fill(observation);
    await pairForm.locator('[type="submit"]').click();
    await archivedPair.locator(".pair-reading").getByText(thought, { exact: true }).waitFor();
    await archivedPair.locator(".pair-reading").getByText(observation, { exact: true }).waitFor();
  }
  await page.reload();
  const versions = archivedPair.locator(".revision-picker");
  await versions.locator("summary").click();
  await versions.getByLabel("Soldaki sürüm").selectOption({ index: 0 });
  await versions.getByLabel("Sağdaki sürüm").selectOption({ index: 2 });
  const comparedVersions = versions.locator(".revision-column");
  for (const [i, fields] of [[changeInThinking, supportingObservation], [revised, revisedEvidence]].entries()) {
    assert.deepEqual(await comparedVersions.nth(i).locator("dd").allTextContents(), fields);
  }
  const explanation = "Önce ölçüm sayısını yeterli buluyordum. Şimdi örneklerin konumuna da bakıyorum.";
  const decisiveObservation = "Aynı sayıda noktayı kıyıdan gölün içine dağıtınca ortalama düştü.";
  const explanationForm = versions.locator(".explanation-form");
  await explanationForm.getByLabel("Bu iki not sürümü arasında fikrin nasıl değişti?").fill(explanation);
  await explanationForm.getByLabel("Hangi gözlem bu değişimde etkili oldu?").fill(decisiveObservation);
  await explanationForm.getByRole("button", { name: "Sürüm açıklamamı kaydet" }).click();
  await versions.getByRole("link", { name: "Kayıtlı açıklamamı aç" }).click();
  await page.reload();
  const savedExplanation = page.locator(".pair-record[open] .explanation-record[open]");
  await savedExplanation.locator(".explanation-reading").waitFor();
  assert.deepEqual(await savedExplanation.locator(".explanation-reading dd").allTextContents(), [explanation, decisiveObservation]);
  const originalVersions = savedExplanation.locator(".revision-column");
  for (const [i, fields] of [[changeInThinking, supportingObservation], [revised, revisedEvidence]].entries()) {
    assert.deepEqual(await originalVersions.nth(i).locator("dd").allTextContents(), fields);
  }
  await page.goto(url(firstLesson));
  const estimate = page.locator(".digest-exp").first();
  await estimate.locator(".digest-prediction summary").click();
  await estimate.getByRole("textbox").fill("Çevrimdışı tahminim");
  await estimate.locator('[type="submit"]').click();
  await estimate.getByRole("link", { name: "Defterimde aç" }).click();
  await page.locator(".notebook-entry[open]").getByText("Çevrimdışı tahminim", { exact: true }).waitFor();
  await page.goto(url(firstLesson + "#ornek-gorseli"));
  await page.locator("#ornek-gorseli[open] output").getByText(/19,4 dakika/).waitFor();
  const square = url("metinlerarasilik-ve-uyarlama.html?yol=bir-goruntu-neyi-kanitlar#yol-sonu-ornegi");
  await setOffline(context, false);
  await page.goto(square);
  await page.locator("#yol-sonu-ornegi[open]").waitFor();
  await waitForCache(page, [url("media/yollar/meydan-a.webp"), url("media/yollar/meydan-b.webp")]);
  await setOffline(context, true);
  await page.reload();
  await page.waitForFunction(() => {
    const photos = document.querySelectorAll("#yol-sonu-ornegi[open] img");
    return photos.length === 2 && [...photos].every(photo => photo.complete && photo.naturalWidth > 0);
  });
  await setOffline(context, false);
  await context.close();

  const direct = await browser.newContext({ serviceWorkers: "allow" });
  const lesson = await direct.newPage();
  const film = url("film-cozumleme-atolyesi.html");
  await lesson.goto(film);
  await waitForController(lesson);
  await waitForCache(lesson, [
    film, url("shared/cinema-archive.js"), url("shared/cinema.css"),
    url("shared/digest/film-cozumleme-atolyesi.js"), url("shared/visual/player.css"),
    url("shared/visual/player.js"), url("shared/visual/insan-sinema.js"),
  ]);
  await setOffline(direct, true);
  await lesson.reload();
  await lesson.getByRole("heading", { name: "Film Çözümleme Atölyesi", exact: true, level: 1 }).waitFor();
  await lesson.locator("#kesif-defteri").waitFor();
  await lesson.locator("acelya-sahne[data-ready=true]").waitFor();
  assert(await lesson.getByLabel("Film", { exact: true }).isVisible(), "ilk doğrudan ziyaretin atölyesi çevrimdışı açılır");
  await setOffline(direct, false);
  await direct.close();
  if (server) await checkCatalogUpgrade(browser);
  console.log("PWA PASS · Çevrimdışı kaydedilen açıklama, etkili gözlem ve notun ilk ve üçüncü sürümü defterde birlikte yeniden açıldı.");
} finally {
  await browser?.close();
  server?.close();
}
