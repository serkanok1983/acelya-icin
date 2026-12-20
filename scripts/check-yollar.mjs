#!/usr/bin/env node
// Öğrenme Yolları, Önşart ve ana menü grupları denetimi.
// Kullanım: node scripts/check-yollar.mjs [--browser]
import { readFileSync, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createServer } from "node:http";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";

const root = fileURLToPath(new URL("..", import.meta.url));
let checks = 0;
const ok = (v, m) => { assert.ok(v, m); checks++; };
const eq = (a, b, m) => { assert.deepEqual(a, b, m); checks++; };

async function contrast(text, backgroundSelector) {
  return text.evaluate((el, selector) => {
    const luminance = (color) => {
      const channels = color.match(/[\d.]+/g).map(Number);
      if (channels.length > 3 && channels[3] !== 1) throw new Error(`Saydam karşıtlık rengi: ${color}`);
      return [0.2126, 0.7152, 0.0722].reduce((sum, weight, i) => {
        const channel = channels[i] / 255;
        return sum + weight * (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
      }, 0);
    };
    const ink = luminance(getComputedStyle(el).color);
    const ground = luminance(getComputedStyle(selector ? el.closest(selector) : el).backgroundColor);
    return (Math.max(ink, ground) + 0.05) / (Math.min(ink, ground) + 0.05);
  }, backgroundSelector);
}

const sandbox = { window: {} };
vm.runInNewContext(readFileSync(path.join(root, "shared/catalog.js"), "utf8"), sandbox);
vm.runInNewContext(readFileSync(path.join(root, "shared/yollar.js"), "utf8"), sandbox);
const CAT = sandbox.window.ACELYA_CATALOG;
const D = sandbox.window.ACELYA_YOLLAR;

/* ── Veri ── */
const onsartIds = new Set(D.onsart.map((o) => o.id));
eq(onsartIds.size, D.onsart.length, "önşart kimlikleri tekil");
eq(new Set(D.yollar.map((y) => y.id)).size, D.yollar.length, "yol kimlikleri tekil");
ok(D.onsart.length >= 8 && D.yollar.length >= 11, "en az 8 önşart dizisi ve 11 yol");
for (const id of ["uygulamali-matematik", "teorik-matematik", "temel-fizik", "temel-kimya", "dil-ve-yazi"]) ok(onsartIds.has(id), `önşart dizisi var: ${id}`);
for (const id of ["bilgisayar-muhendisi", "elektrik-elektronik-muhendisi", "genetik-muhendisi", "endustri-muhendisi", "hekim", "mimar", "hukukcu"]) ok(D.yollar.some((y) => y.id === id), `yol var: ${id}`);
const electiveIds = ["edebiyat-cozumleme", "sinema-cozumleme", "dusunce-tarihi", "evren-dunya-yasam", "goz-ve-olcum"];
eq(Array.from(D.yollar.filter((y) => y.elective), (y) => y.id), electiveIds, "seçmeli yollar ayrı ve beşi de tanımlı");
const statistics = D.onsart.find((seq) => seq.id === "olasilik-istatistik");
eq(statistics.stages[0].items[0], "veri-ve-ornekleme", "istatistik veri ve örneklemeyle başlıyor");
for (const id of ["hekim", "iktisatci", "psikolog"]) {
  const track = D.yollar.find((y) => y.id === id);
  ok(track.onsart.includes(statistics.id) && track.stages.some((stage) => stage.items[0] === "veri-ve-ornekleme"),
    `${id}: ortak istatistik basamağı önşart ve yol üzerinden açılır`);
}
const usedPlanned = new Set();
for (const t of [...D.onsart, ...D.yollar]) {
  ok(t.title && t.summary && t.icon && t.stages.length >= 2, `${t.id}: başlık, özet, simge, en az iki basamak`);
  const seen = new Set();
  for (const s of t.stages) {
    ok(s.title && s.items.length >= 1, `${t.id}: basamak dolu`);
    for (const slug of s.items) {
      ok(!seen.has(slug), `${t.id}: ${slug} yol içinde bir kez`);
      seen.add(slug);
      const real = existsSync(path.join(root, `${slug}.html`));
      if (real) ok(CAT[slug], `${t.id}: ${slug} katalogda (defteri var)`);
      else { ok(D.planned[slug], `${t.id}: ${slug} ne sayfa ne planlı`); usedPlanned.add(slug); }
    }
  }
  for (const id of t.onsart || []) ok(onsartIds.has(id), `${t.id}: önşart ${id} tanımlı`);
}
for (const slug of Object.keys(D.planned)) {
  if (existsSync(path.join(root, `${slug}.html`))) continue; // yazıldı: artık bağlantı olarak görünür
  ok(usedPlanned.has(slug), `planlı ders bir yolda kullanılıyor: ${slug}`);
}

/* ── Ana menü ── */
const idx = readFileSync(path.join(root, "index.html"), "utf8");
const a = idx.indexOf("const MENU = [");
const MENU = vm.runInNewContext(idx.slice(a + 13, idx.indexOf("];\n", a) + 1));
ok(MENU.length >= 8 && MENU.length <= 10, `menü 8–10 grup (${MENU.length})`);
const total = MENU.reduce((n, c) => n + c.items.length, 0);
const sizes = MENU.map((c) => c.items.length);
ok(Math.min(...sizes) >= 10, `en küçük grup en az 10 ders (${Math.min(...sizes)})`);
ok(Math.max(...sizes) <= Math.ceil(total * 0.22), `en büyük grup toplamın %22'sini aşmaz (${Math.max(...sizes)}/${total})`);
const hrefs = MENU.flatMap((c) => c.items.map((i) => i.href));
eq(new Set(hrefs).size, hrefs.length, "menüde her ders bir kez");
for (const c of MENU) {
  ok(c.question && c.question.endsWith("?"), `${c.title}: açılış sorusu`);
  // Ara başlıklar ardışık blok olmalı (aynı ara başlık iki yerde açılmasın).
  const order = [];
  for (const it of c.items) if (order[order.length - 1] !== (it.sub || "")) order.push(it.sub || "");
  eq(new Set(order).size, order.length, `${c.title}: ara başlıklar ardışık`);
  if (c.items.length > 20) ok(c.items.every((i) => i.sub), `${c.title}: büyük grupta her dersin ara başlığı var`);
}
for (const slug of Object.keys(CAT)) ok(hrefs.includes(`${slug}.html`), `menüde: ${slug}`);
ok(!existsSync(path.join(root, "bilim-atlasi.html")), "Bilim Atlası kaldırıldı");
ok(!/bilim-atlasi|STEM Omurgas/.test(idx), "ana sayfada atlas ve omurga yok");
ok(/href="ogrenme-yollari\.html"/.test(idx) && /href="onsart\.html"/.test(idx), "ana sayfada iki rehber kartı");

console.log(`yollar veri: ${checks} kontrol PASS · ${D.yollar.length} yol, ${D.onsart.length} önşart dizisi, ${Object.keys(D.planned).filter((s) => !existsSync(path.join(root, `${s}.html`))).length} ders hazırlanıyor · menü ${sizes.join("/")}`);

/* ── Tarayıcı ── */
if (process.argv.includes("--browser")) {
  const { chromium } = await import("playwright");
  const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".m4a": "audio/mp4" };
  const server = createServer((req, res) => {
    const file = path.join(root, decodeURIComponent(new URL(req.url, "http://l").pathname));
    if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404).end(); return; }
    res.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream" });
    res.end(readFileSync(file));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const errors = [];
  try {
    for (const [width, height, touch] of [[1280, 800, false], [375, 800, true], [820, 1180, true]]) {
      const ctx = await browser.newContext({ viewport: { width, height }, isMobile: touch, hasTouch: touch, serviceWorkers: "block", reducedMotion: "reduce" });
      const page = await ctx.newPage();
      page.on("pageerror", (e) => errors.push(e.message));

      await page.goto(`${base}/index.html`);
      eq(await page.locator(".menu-section").count(), MENU.length, `${width}: ana sayfada ${MENU.length} bölüm`);
      eq(await page.locator(".menu-card").count(), total, `${width}: ${total} ders kartı`);
      ok((await page.locator(".sub-head").count()) >= 15, `${width}: ara başlıklar görünüyor`);
      eq(await page.locator(".guide-card").count(), 2, `${width}: iki rehber kartı`);
      if (width === 1280) {
        const unfindable = await page.evaluate(() => {
          const search = document.getElementById("searchInput");
          const results = document.getElementById("menuBody");
          const links = Array.from(results.querySelectorAll(".menu-card"), (card) => card.getAttribute("href"));
          const missing = links.filter((href) => {
            search.value = href.replace(/\.html$/, "");
            search.dispatchEvent(new Event("input"));
            return !results.querySelector(`a.menu-card[href="${CSS.escape(href)}"]`);
          });
          search.value = "";
          search.dispatchEvent(new Event("input"));
          return missing;
        });
        eq(unfindable, [], "katalogdaki her sayfa aramadan doğrudan açılır");
        await page.locator(".menu-card").first().hover();
        await page.mouse.wheel(0, 900);
        await page.waitForFunction(() => document.querySelector(".menu-header").getBoundingClientRect().bottom < 0);
        eq(await page.locator("#menuBody").evaluate((el) => el.scrollTop), 0, "masaüstünde belge kayar");
        await page.keyboard.press("End");
        await page.locator(".menu-card").last().waitFor({ state: "visible" });
        await page.waitForFunction(() => {
          const last = document.querySelector(".menu-section:last-child .menu-card:last-child").getBoundingClientRect();
          return last.top >= 0 && last.bottom <= innerHeight;
        });
        ok(await page.evaluate(() => scrollY > 1000), "masaüstünde son ders belge kaydırmasıyla erişilebilir");
      }
      await page.fill("#searchInput", "türev");
      eq(await page.locator(".sub-head").count(), 0, `${width}: aramada ara başlık yok`);
      ok((await page.locator('.menu-card[href="turev.html"]').count()) === 1, `${width}: arama türevi buluyor`);

      const input = page.getByRole("search", { name: "Katalog" }).getByRole("searchbox", { name: "Ders, kavram, atölye veya oyun ara" });
      const cards = page.locator(".menu-card");
      const picker = page.getByRole("combobox", { name: "Kategori", exact: true });
      const isMobile = width <= 600;
      const categoryButton = (id) => page.locator(`#categoryTabs [data-cat="${id}"]`);
      const pickCategory = (id) => isMobile ? picker.selectOption(id) : categoryButton(id).click();
      const expectCategory = async (id, message) => {
        if (isMobile) eq(await picker.inputValue(), id, message);
        else eq(await categoryButton(id).getAttribute("aria-pressed"), "true", message);
      };
      if (isMobile) {
        ok(await picker.isVisible(), `${width}: kategori seçicisi görünür`);
        eq(await picker.locator("option").count(), MENU.length + 1, `${width}: tüm seçenekler seçicide`);
        ok(!(await categoryButton("mat").isVisible()), `${width}: kategori düğmeleri seçicinin altında çoğalmıyor`);
      }
      for (const query of ["güneş sistemi", "GUNES   SISTEMI", "sistem güneş"]) {
        await input.fill(query);
        eq(await cards.first().getAttribute("href"), "gunes-sistemi.html", `${width}: "${query}" Güneş Sistemi’ni öne çıkarıyor`);
        eq(await cards.filter({ hasText: "Aritmetik ve Sayılar" }).count(), 0, `${width}: alakasız matematik sonucu yok`);
        ok((await page.getByRole("status").textContent()).endsWith(`${await cards.count()} sonuç`), `${width}: sonuç sayısı`);
      }
      for (const [query, href] of [["ISIK", "isik-sondurme.html"], ["fbo", "fibo.html"], ["2048", "oyun-2048.html"]]) {
        await input.fill(query);
        ok(await page.locator(`.menu-card[href="${href}"]`).count(), `${width}: "${query}" → ${href}`);
      }
      for (const [query, term, slug] of [
        ["sicramali kesme", "Sıçramalı kesme", "sinema-akimlari"],
        ["USTKURMACA", "Üstkurmaca", "edebiyat-akimlari"],
        ["mazmun", "Mazmun", "edebiyat-akimlari"],
        ["pKa", "pKa", "asit-baz-titrasyonu"],
      ]) {
        await input.fill(query);
        const href = slug + ".html#kavram-" + encodeURIComponent(term.replace(/\s+/g, "-"));
        ok(await page.locator(`.menu-card[href="${href}"]`).isVisible(), `${width}: "${query}" doğrudan sözlük maddesini bulur`);
      }
      await input.fill("kesme sıçramalı sinema");
      const termCard = cards.filter({ hasText: "Sıçramalı kesme" }).filter({ hasText: "Sinema Akımları · Sözlük" });
      await pickCategory("mat");
      eq(await termCard.count(), 0, `${width}: sözlük sonuçlarında kategori filtresi`);
      await pickCategory("all");
      await termCard.press("Enter");
      await page.waitForFunction(() => {
        const term = document.activeElement;
        if (document.readyState !== "complete" || !term?.matches(".digest-glossary dt") || term.textContent !== "Sıçramalı kesme") return false;
        const bounds = term.getBoundingClientRect();
        return bounds.top >= 0 && bounds.bottom <= innerHeight;
      });
      ok(await page.locator(".digest-glossary dt:focus").evaluate((term) => {
        const { top, bottom } = term.getBoundingClientRect();
        return top >= 0 && bottom <= innerHeight && term.nextElementSibling.textContent.length > 0;
      }), `${width}: eşleşen terim görünümde ve tanımı hemen ardından okunur`);
      await page.getByRole("button", { name: "Uygulamaya git" }).press("Enter");
      ok(await page.evaluate(() => Boolean(document.activeElement.closest(".app-workshop-target"))),
        `${width}: sözlük maddesinden tek adımda dersin atölyesine erişilir`);
      await page.getByRole("link", { name: "Ana sayfaya dön" }).click();
      await page.waitForURL(`${base}/index.html`);
      eq(await input.inputValue(), "kesme sıçramalı sinema", `${width}: tanımdan dönüşte sorgu korunur`);
      ok(await termCard.evaluate((card) => card === document.activeElement), `${width}: tanımdan dönüşte kavram kartı odaklanır`);
      await input.fill("güneş sistemi");
      if (isMobile) {
        await picker.focus();
        await pickCategory("mat");
        ok(await picker.evaluate((el) => el === document.activeElement), `${width}: kategori odağı korunuyor`);
      } else {
        const math = categoryButton("mat");
        await math.press("Enter");
        ok(await math.evaluate((el) => el === document.activeElement), `${width}: kategori odağı korunuyor`);
      }
      await expectCategory("mat", `${width}: kategori seçildi`);
      eq(await cards.count(), 0, `${width}: Matematik filtresinde Güneş Sistemi sonucu yok`);
      const status = page.getByRole("status");
      ok((await status.textContent()).includes("Matematik ·"), `${width}: arama kapsamı görünür`);
      const broaden = page.getByRole("button", { name: "Tüm kategorilerde ara" });
      ok(await broaden.isVisible(), `${width}: boş sonuçta arama genişletilebilir`);
      ok(await contrast(broaden) >= 4.5, `${width}: gece arama düğmesi okunuyor`);
      await broaden.press("Enter");
      await expectCategory("all", `${width}: aramayı genişletince Tümü etkin`);
      eq(await input.inputValue(), "güneş sistemi", `${width}: aramayı genişletince sorgu korunuyor`);
      ok(await status.evaluate((el) => el === document.activeElement), `${width}: odak sonuç durumuna geçiyor`);
      eq(await cards.first().getAttribute("href"), "gunes-sistemi.html", `${width}: filtre kaldırıldığında sorgu korunuyor`);
      await input.fill("zzqj bulunmayan-konu");
      eq(await cards.count(), 0, `${width}: karşılığı olmayan sorgu`);
      ok(await page.locator(".empty-search").isVisible(), `${width}: sonuç yokken açıklama görünür`);
      eq(await broaden.count(), 0, `${width}: arama zaten tüm kategorilerde`);
      await input.press("Escape");
      eq(await input.inputValue(), "", `${width}: Escape aramayı temizliyor`);
      eq(await cards.count(), total, `${width}: temizlenince tam katalog`);
      eq(await page.getByRole("status").textContent(), "", `${width}: temizlenince sonuç sayacı kalkıyor`);

      await input.pressSequentially("sinema");
      await pickCategory("beseri");
      const resultCount = await cards.count();
      const film = cards.last();
      await film.scrollIntoViewIfNeeded();
      const filmHref = await film.getAttribute("href");
      const resultScroll = await page.evaluate(() => window.scrollY);
      if (width === 375) ok(resultScroll > 0, "telefon: arama listesi kaydırıldı");
      await film.click();
      await page.waitForURL(`${base}/${filmHref}`);
      await page.goBack();
      eq(await input.inputValue(), "sinema", `${width}: tarayıcı geri dönüşünde arama sorgusu`);
      ok(await film.evaluate((card) => card === document.activeElement), `${width}: tarayıcı geri dönüşünde odak ders kartında`);
      await expectCategory("beseri", `${width}: geri dönüşte kategori`);
      eq(await cards.count(), resultCount, `${width}: geri dönüşte aynı sonuçlar`);
      const restoredScroll = await page.evaluate(() => window.scrollY);
      ok(Math.abs(restoredScroll - resultScroll) <= 16, `${width}: arama listesinin kaydırma konumu`);
      ok(await film.evaluate((card) => {
        const { top, bottom } = card.getBoundingClientRect();
        return top < window.innerHeight && bottom > 0;
      }), `${width}: açılan kart dönüşte görünümde`);

      await film.click();
      await page.waitForURL(`${base}/${filmHref}`);
      await page.getByRole("link", { name: "Ana sayfaya dön" }).click();
      await page.waitForURL(`${base}/index.html`);
      eq(await input.inputValue(), "sinema", `${width}: üst çubuktan dönüşte arama sorgusu`);
      ok(await film.evaluate((card) => card === document.activeElement), `${width}: üst çubuktan dönüşte odak ders kartında`);
      await expectCategory("beseri", `${width}: üst çubuktan dönüşte kategori`);
      await input.press("Escape");
      await pickCategory("all");

      await page.locator("#themeBtn").click();
      eq(await page.locator("html").getAttribute("data-theme"), "light", `${width}: ana sayfa gündüz teması`);
      const allFilter = isMobile ? picker : categoryButton("all");
      if (!isMobile) {
        await page.waitForFunction(() => {
          const selected = document.querySelector('#categoryTabs [aria-pressed="true"]');
          return getComputedStyle(selected).backgroundColor === "rgb(109, 40, 217)";
        });
      }
      ok(await contrast(allFilter) >= 4.5, `${width}: gündüz etkin kategori okunuyor`);
      for (const label of ["Yolunu seç", "Temeli kur"]) {
        const ratio = await contrast(page.locator(".guide-card-cta").filter({ hasText: label }));
        ok(ratio >= 4.5, `${width}: ${label} kontrastı ${ratio.toFixed(2)}:1`);
      }
      const highlighted = page.locator('.menu-card[href="tek-sayi-toplam4.html"]');
      const checkCard = async (state) => {
        await page.waitForFunction(() => {
          const card = document.querySelector('.menu-card[href="tek-sayi-toplam4.html"]');
          return getComputedStyle(card).backgroundColor === "rgb(231, 241, 238)";
        });
        for (const selector of [".menu-card-copy > span:first-child", ".menu-card-teaser", ".menu-card-meta"]) {
          const ratio = await contrast(highlighted.locator(selector), ".menu-card");
          ok(ratio >= 4.5, `${width}: gündüz kartı ${state}, ${selector} ${ratio.toFixed(2)}:1`);
        }
      };
      await highlighted.hover();
      await checkCard("fare üzerindeyken");
      await page.mouse.move(0, 0);
      const previous = page.locator('.menu-card[href="tek-sayi-toplam3.html"]');
      await previous.focus();
      await page.keyboard.press("Tab");
      ok(await highlighted.evaluate((el) => el.matches(":focus-visible")), `${width}: ders kartında klavye odağı`);
      await checkCard("klavye odağında");

      await page.locator("#themeBtn").click();
      await page.goto(`${base}/tek-sayi-toplam4.html`);
      const idea = page.locator(".digest-idea-label");
      await idea.waitFor();
      ok((await page.locator("html").getAttribute("data-theme")) !== "light", `${width}: defter gece teması`);
      // Dinamik eklenen stil dosyası, kuralları etikete yansımadan listede görünebilir.
      await page.waitForFunction(() => {
        const label = document.querySelector(".digest-idea-label");
        return [...document.styleSheets].some(sheet => sheet.href?.endsWith("/shared/digest.css")) &&
          label && getComputedStyle(label).getPropertyValue("--digest-idea-ink").trim() !== "";
      });
      eq(await idea.evaluate((el) => {
        const style = getComputedStyle(el);
        return [style.color, style.backgroundColor];
      }), ["rgb(128, 242, 221)", "rgb(18, 53, 52)"], `${width}: Büyük Fikir gece renkleri`);
      const ratio = await contrast(idea);
      ok(ratio >= 4.5, `${width}: Büyük Fikir kontrastı ${ratio.toFixed(2)}:1`);
      const menu = page.getByRole("button", { name: "Ders akışı" });
      const openMenu = async () => {
        await menu.press("Enter");
        eq(await menu.getAttribute("aria-expanded"), "true", width + " · ders akışı açıldı");
      };
      await openMenu();
      await menu.press("Escape");
      eq(await menu.getAttribute("aria-expanded"), "false", width + " · Escape menüyü kapatır");
      await openMenu();
      await page.locator("#appDigestBtn").press("Enter");
      eq(await page.evaluate(() => document.activeElement.id), "kesif-defteri-baslik", `${width}: defter başlığına odaklanıyor`);
      await page.keyboard.press("Tab");
      eq(await page.evaluate(() => document.activeElement.id), "digestListenBtn", `${width}: Tab başlıktan sesli anlatıma geçer`);
      ok(await page.locator(".reading-finish #digestDoneBtn").evaluate(button =>
        Boolean(document.getElementById("defter-sinav").compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING)
      ), `${width}: tamamlama düğmesi sınamanın ardından gelir`);
      await openMenu();
      const lessonNav = page.getByRole("navigation", { name: "Ders içi gezinme" });
      await lessonNav.getByRole("link", { name: "Uygulama", exact: true }).press("Enter");
      ok(await page.getByRole("tab", { selected: true }).evaluate((el) => el === document.activeElement), `${width}: atölye etkin sekmeye odaklanır`);
      await openMenu();
      await lessonNav.getByRole("link", { name: "Konu anlatımı", exact: true }).press("Enter");
      eq(await page.evaluate(() => document.activeElement.id), "kesif-defteri-baslik", `${width}: ortak defter bağlantısı başlığa odaklanır`);
      const worked = page.getByRole("region", { name: "Çözümlü örnek", exact: true });
      await openMenu();
      await lessonNav.getByRole("link", { name: "Çözümlü örnek", exact: true }).press("Enter");
      ok(await worked.evaluate((section) => section === document.activeElement), `${width}: defter kısayolu adlandırılmış bölümü odaklar`);
      const digestSuggestion = await page.locator("#defter-sonraki .digest-next a").first().getAttribute("href");
      await openMenu();
      eq(await lessonNav.getByRole("link", { name: /^Sıradaki ders/ }).getAttribute("href"), digestSuggestion, `${width}: bağımsız derste defter önerisi`);

      await page.goto(`${base}/onsart.html#temel-fizik`);
      eq(await page.locator("details.yol").count(), D.onsart.length, `${width}: önşart dizileri çizildi`);
      ok(await page.locator("details#temel-fizik").evaluate((d) => d.open), `${width}: adresteki dizi açık`);
      ok((await page.locator('#temel-fizik .yol-list a[href="hareket-ve-grafikler.html?yol=temel-fizik"]').count()) === 1, `${width}: mekanik rotası Temel Fizik'te`);
      ok((await page.locator("#uygulamali-matematik .is-planned").count()) >= 1 || existsSync(path.join(root, "aritmetik-ve-sayilar.html")), `${width}: hazırlanıyor dersleri sönük`);

      await page.goto(`${base}/ogrenme-yollari.html#hekim`);
      eq(await page.locator("details.yol").count(), D.yollar.length, `${width}: yollar çizildi`);
      const plannedInPaths = D.yollar.flatMap((y) => y.stages.flatMap((s) => s.items)).filter((slug) => usedPlanned.has(slug));
      eq(await page.locator(".is-planned").count(), plannedInPaths.length, `${width}: hazırlanıyor dersleri veriye uygun`);
      ok(await page.locator("details#hekim").evaluate((d) => d.open), `${width}: hekim yolu açık`);
      ok((await page.locator('#hekim a.yol-chip[href="onsart.html#temel-biyoloji"]').count()) === 1, `${width}: yoldan önşarta bağlantı`);
      const box = page.locator('#hekim input[data-done="anatomi-ve-fizyoloji"]');
      await box.check();
      await page.reload();
      ok(await page.locator('#hekim input[data-done="anatomi-ve-fizyoloji"]').isChecked(), `${width}: tamamlandı işareti kalıcı`);
      ok(await page.locator('#psikolog input[data-done="anatomi-ve-fizyoloji"]').isChecked(), `${width}: aynı ders öteki yolda da işaretli`);
      const sw = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      ok(sw <= 1, `${width}: yatay taşma yok (${sw})`);

      await page.goto(`${base}/ogrenme-yollari.html#secmeli-yollar`);
      const electiveGroup = page.getByRole("region", { name: "Seçmeli Yollar" });
      eq(await electiveGroup.locator("details.yol").count(), electiveIds.length, `${width}: seçmeli yollar ayrı bölümde`);
      const cinemaPath = electiveGroup.locator("#sinema-cozumleme");
      ok(await cinemaPath.getByText("Sıradaki ders · Sinema Dili ve Kurgu", { exact: true }).isVisible(), `${width}: kapalı kartta sıradaki ders`);
      const cinemaJump = electiveGroup.getByRole("link", { name: "Sinema ve Film Çözümleme", exact: true });
      await cinemaJump.press("Enter");
      const nextFilm = cinemaPath.locator("a.yol-next");
      await nextFilm.waitFor();
      ok(await cinemaPath.evaluate((detail) => detail.open), `${width}: seçmeli yol doğrudan açıldı`);
      const cinemaSummary = cinemaPath.locator("summary");
      ok(await cinemaSummary.evaluate((summary) => summary === document.activeElement), `${width}: yol kısayolu açılan yolun özetine odaklanır`);
      await cinemaSummary.press("Enter");
      await cinemaJump.press("Enter");
      await nextFilm.waitFor();
      ok(await cinemaSummary.evaluate((summary) => summary === document.activeElement), `${width}: aynı kısayol kapatılan yolu yeniden açar`);
      eq(await nextFilm.getAttribute("href"), "sinema-dili-ve-kurgu.html?yol=sinema-cozumleme", `${width}: sıradaki ilk ders`);
      const firstDone = cinemaPath.locator('input[data-done="sinema-dili-ve-kurgu"]');
      await firstDone.check();
      eq(await nextFilm.getAttribute("href"), "sinemada-mizansen.html?yol=sinema-cozumleme", `${width}: işaretlenince sıradaki ders güncellenir`);
      const firstFilm = cinemaPath.locator('a.yol-link[href="sinema-dili-ve-kurgu.html?yol=sinema-cozumleme"]');
      const route = page.getByRole("navigation", { name: "Seçmeli yol" });
      const pathReturn = route.getByRole("link", { name: "Sinema ve Film Çözümleme" });
      const markDone = page.locator("#digestDoneBtn");
      const activate = (control) => touch ? control.tap() : control.press("Enter");
      await activate(firstFilm);
      await activate(menu);
      await lessonNav.getByRole("link", { name: "Konu anlatımı", exact: true }).waitFor();
      await activate(lessonNav.getByRole("link", { name: "Konu anlatımı", exact: true }));
      eq(await markDone.getAttribute("aria-pressed"), "true", `${width}: yolda tamamlanan ders defterde işaretli`);
      await activate(markDone);
      await activate(pathReturn);
      ok(!(await firstDone.isChecked()), `${width}: defterde işaret kaldırılınca yol güncellenir`);
      await activate(nextFilm);
      await markDone.waitFor();
      await activate(markDone);
      eq(await markDone.getAttribute("aria-pressed"), "true", `${width}: defterde işaretleme çalışır`);
      await page.goBack();
      ok(await firstDone.isChecked(), `${width}: defterden tarayıcıyla dönünce yol ilerlemesi güncel`);
      eq(await nextFilm.getAttribute("href"), "sinemada-mizansen.html?yol=sinema-cozumleme", `${width}: defterden dönüşte ikinci ders önerilir`);
      await firstDone.uncheck();
      eq(await nextFilm.getAttribute("href"), "sinema-dili-ve-kurgu.html?yol=sinema-cozumleme", `${width}: işaret kaldırılınca önceki ders önerilir`);
      await nextFilm.click();
      await route.waitFor();
      eq(await route.getByRole("link", { name: /Önceki/ }).count(), 0, `${width}: ilk derste önceki yok`);
      await openMenu();
      await lessonNav.getByRole("link", { name: "Sıradaki ders · Sinemada Mizansen" }).click();
      await page.waitForURL("**/sinemada-mizansen.html?yol=sinema-cozumleme");
      eq(await route.getByRole("link", { name: /Önceki · Sinema Dili ve Kurgu/ }).getAttribute("href"),
        "sinema-dili-ve-kurgu.html?yol=sinema-cozumleme", `${width}: önceki derse dönüş`);
      await route.getByRole("link", { name: "Sinema ve Film Çözümleme" }).click();
      const finalFilm = cinemaPath.getByRole("link", { name: /Film Çözümleme Atölyesi/ });
      await finalFilm.click();
      await route.getByRole("link", { name: "Sinema ve Film Çözümleme" }).waitFor();
      eq(await route.getByRole("link", { name: /Sıradaki/ }).count(), 0, `${width}: son basamak tamamlanma işareti olmadan açılır`);
      await openMenu();
      ok(!(await lessonNav.getByRole("link", { name: /^Sıradaki ders/ }).isVisible()), `${width}: son basamakta başka yola gidilmez`);
      await page.goto(`${base}/index.html`);
      await input.fill("film cozumleme atolyesi");
      await page.locator('a.menu-card[href="film-cozumleme-atolyesi.html"]').click();
      await page.waitForURL(`${base}/film-cozumleme-atolyesi.html`);
      eq(await route.count(), 0, `${width}: aramadan ders doğrudan açılır`);

      await page.goto(`${base}/onsart.html#olasilik-istatistik`);
      const firstStats = page.locator("#olasilik-istatistik .yol-list a").first();
      eq(await firstStats.getAttribute("href"), "veri-ve-ornekleme.html?yol=olasilik-istatistik", `${width}: dizinin ilk basamağı`);
      await firstStats.click();
      await page.getByRole("navigation", { name: "Önşart dizisi", exact: true }).waitFor();
      await openMenu();
      eq(await lessonNav.getByRole("link", { name: /^Sıradaki ders/ }).getAttribute("href"),
        "kombinatorik-ve-sayma.html?yol=olasilik-istatistik", `${width}: sıradaki önşart basamağı`);
      await lessonNav.getByRole("link", { name: "Uygulama", exact: true }).press("Enter");
      eq(await page.evaluate(() => document.activeElement.id), "durak-anketi-baslik", `${width}: kayıt atölyesinin başlığına odaklanır`);
      const survey = page.locator("#durak-anketi");
      await survey.locator('[name="yorum"]').fill("İki bölgeyi de örneklerim.");
      await survey.locator('[name="gerekce"]').fill("Bölge nüfuslarına göre ağırlık veririm.");
      await survey.locator('[type="submit"]').press("Enter");
      await survey.locator('a[data-case-source]').press("Enter");
      eq(new URL(page.url()).hash, "#ornekleme", `${width}: yanıttan örnekleme deneyine geçilir`);
      const method = page.getByLabel("Örnekleme yöntemi");
      eq(await page.locator("#evren-ort").textContent(), "19,4 dk", `${width}: ağırlıklı evren ortalaması`);
      await method.selectOption("kolayda");
      await page.getByLabel("Örneklem büyüklüğü").press("End");
      ok((await page.locator("#orneklem-durum").textContent()).includes("80 merkez, 0 çeper"), `${width}: kolayda çekilişte kapsama açığı`);
      await method.selectOption("tabakali");
      ok((await page.locator("#orneklem-durum").textContent()).includes("56 merkez, 24 çeper"), `${width}: tabaka payları`);
      await page.getByRole("button", { name: "Yeni örneklem çek" }).click();
      ok((await page.locator("#orneklem-durum").textContent()).includes("2. çekilişte 56 merkez, 24 çeper"), `${width}: yeni çekilişte tabakalı pay sabit`);
      await page.getByText("Dağılımı tablo olarak aç", { exact: true }).click();
      const frequencies = await page.locator("#histogram-tablo tr").evaluateAll((rows) =>
        rows.reduce((totals, row) => totals.map((sum, i) => sum + parseInt(row.cells[i + 1].textContent, 10)), [0, 0]));
      eq(frequencies, [120, 80], `${width}: histogram evren ve örneklem sayıları`);
      await page.getByLabel("Son yolculuk (dk)").press("End");
      eq(await page.locator("#ozet-ort").textContent(), "30 dk", `${width}: uç değer ortalamayı değiştirir`);
      eq(await page.locator("#ozet-medyan").textContent(), "16 dk", `${width}: ortanca sabit`);
      eq(await page.locator("#ozet-aciklik").textContent(), "78 dk", `${width}: açıklık`);
      ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${width}: istatistik dersinde yatay taşma yok`);
      await page.goto(`${base}/index.html`);
      await input.fill("betimsel istatistik");
      await cards.filter({ hasText: "Veri ve Örnekleme" }).click();
      await page.waitForURL(`${base}/veri-ve-ornekleme.html`);
      ok(await page.getByRole("heading", { name: "Veri ve Örnekleme", exact: true }).isVisible(), `${width}: istatistiğe aramadan doğrudan erişim`);
      await ctx.close();
    }
    // Depolama kapalıyken de çalışır.
    const ctx = await browser.newContext({ serviceWorkers: "block" });
    await ctx.addInitScript(() => { Object.defineProperty(window, "localStorage", { get() { throw new Error("kapalı"); } }); });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`${base}/ogrenme-yollari.html#mimar`);
    const b = page.locator('#mimar input[data-done="statik"]');
    await b.check();
    ok(await b.isChecked(), "depolama kapalıyken yol işareti açık sayfada kalır");
    await page.goto(`${base}/statik.html`);
    const localDone = page.locator("#digestDoneBtn");
    await localDone.click();
    eq(await localDone.getAttribute("aria-pressed"), "true", "depolama kapalıyken defter işareti açık sayfada kalır");
    await ctx.close();

    const legacy = await browser.newContext({ serviceWorkers: "block" });
    const pathPage = await legacy.newPage();
    pathPage.on("pageerror", (e) => errors.push(e.message));
    await pathPage.goto(`${base}/ogrenme-yollari.html#sinema-cozumleme`);
    await pathPage.evaluate(() => {
      localStorage.setItem("acelya-yol-ilerleme-v1", JSON.stringify({ "sinemada-mizansen": true }));
      localStorage.setItem("acelya-atlas-progress-v1", JSON.stringify({ "sinema-dili-ve-kurgu": { completedAt: "2026-11-14" } }));
    });
    await pathPage.reload();
    const oldDigestCheck = pathPage.locator('#sinema-cozumleme input[data-done="sinema-dili-ve-kurgu"]');
    const oldPathCheck = pathPage.locator('#sinema-cozumleme input[data-done="sinemada-mizansen"]');
    ok(await oldDigestCheck.isChecked(), "eski defter işareti yol ilerlemesinde korunur");
    ok(await oldPathCheck.isChecked(), "eski yol işareti korunur");
    const lessonPage = await legacy.newPage();
    lessonPage.on("pageerror", (e) => errors.push(e.message));
    await lessonPage.goto(`${base}/sinema-dili-ve-kurgu.html`);
    const migratedDone = lessonPage.locator("#digestDoneBtn");
    await migratedDone.click();
    await pathPage.waitForFunction(() => document.querySelector('#sinema-cozumleme input[data-done="sinema-dili-ve-kurgu"]')?.checked === false);
    ok(await oldPathCheck.isChecked(), "başka sekmedeki değişiklik diğer dersin eski işaretini silmez");
    await pathPage.reload();
    ok(!(await oldDigestCheck.isChecked()), "yenilemede kaldırılmış eski işaret geri gelmez");
    await legacy.close();
    eq(errors, [], "sayfa hatası yok");
  } finally {
    await browser.close();
    server.close();
  }
  console.log(`yollar tarayıcı: toplam ${checks} kontrol PASS`);
}
