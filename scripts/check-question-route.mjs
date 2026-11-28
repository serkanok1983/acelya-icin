#!/usr/bin/env node
// Kullanım: node scripts/check-question-route.mjs [--base https://.../acelya-icin/]
import assert from "node:assert/strict";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const baseArg = process.argv.indexOf("--base");
const base = new URL(baseArg === -1 ? "http://yol.test/atlas/" : process.argv[baseArg + 1]);
if (!base.pathname.endsWith("/")) base.pathname += "/";
const id = "bir-goruntu-neyi-kanitlar";
const guide = "ogrenme-yollari.html#" + id;
const revisedRecord = "İlk seferde yolcu biniyor mu? O saatin çekim kaydını isterim.";
const stops = [
  {
    page: "belgesel-ve-deneysel-sinema", anchor: "bos-iskele-atolyesi",
    text: { yorum: "İskele yalnız bu çekimde boş.", kayit: "Bir seferin geliş saatini görmek isterim." },
    evidence: /06\.10[\s\S]*08\.10/,
  },
  {
    page: "tarihsel-veri-ve-haritalar", anchor: "iki-halka-atolyesi",
    choices: { sayi: "dis", yogunluk: "ic" }, text: { gerekce: "Dış halka daha geniş bir alanı kapsıyor." },
    evidence: /İç diskte 227 kayıt[\s\S]*dış halkada 283 kayıt/,
  },
  {
    page: "metinlerarasilik-ve-uyarlama", anchor: "cekmece-atolyesi",
    choices: { yorum: "acik" }, text: { gerekce: "Ayak sesi duyulduğunda eli mektuptan çekiliyor." },
    evidence: /Ayak sesinin kime ait olduğunu gösteren bir plan yok/,
  },
];
const stopHref = (stop) => stop.page + ".html?yol=" + id + "#" + stop.anchor;
const absolute = (href) => new URL(href, base).href;

async function serveLocalFile(route) {
  const url = new URL(route.request().url());
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return route.abort();
  const file = resolve(root, decodeURIComponent(url.pathname.slice(base.pathname.length)) || "index.html");
  if (!file.startsWith(root + sep)) return route.fulfill({ status: 403, body: "" });
  try {
    await route.fulfill({ path: file });
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    await route.fulfill({ status: 404, body: "" });
  }
}

async function checkRoute(browser, width, height) {
  const touch = width === 360;
  const context = await browser.newContext({
    viewport: { width, height }, isMobile: touch, hasTouch: touch, serviceWorkers: "block",
    reducedMotion: "reduce", locale: "tr-TR",
  });
  try {
    if (baseArg === -1) await context.route("**/*", serveLocalFile);
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    const activate = control => touch ? control.tap() : control.press("Enter");
    const card = page.locator("details#" + id);
    const start = card.locator("a.yol-next");

    await page.goto(absolute("index.html"));
    const search = page.getByRole("searchbox");
    await search.fill("Bir görüntü neyi kanıtlar?");
    const pathResult = page.locator('#menuBody a[href="' + guide + '"]');
    await pathResult.waitFor();
    assert.match(await pathResult.innerText(), /Bir görüntü neyi kanıtlar\?/i);
    await search.press("Escape");
    await activate(page.locator('a.guide-card[href="ogrenme-yollari.html"]'));
    await start.waitFor();
    assert.ok(await page.getByRole("region", { name: "Soruyla başlayan yollar" }).isVisible());
    assert.ok(await card.evaluate(el => el.open));
    assert.deepEqual(await card.locator("a.yol-link").evaluateAll(links => links.map(a => a.getAttribute("href"))), stops.map(stopHref));
    assert.equal(await start.getAttribute("href"), stopHref(stops[0]));
    assert.equal(await card.locator("input[type=checkbox]").count(), 0);

    // Daha önce dersin tamamlandığını işaretlemek, boş bir atölye yanıtı oluşturmaz.
    await page.evaluate(slug => window.AcelyaLessonProgress.set(slug, true), stops[0].page);
    await page.reload();
    assert.equal(await card.locator(".is-done").count(), 0);
    assert.equal(await start.getAttribute("href"), stopHref(stops[0]));
    const overview = await context.newPage();
    await overview.goto(absolute(guide));
    const ongoing = overview.locator("details#" + id);
    await ongoing.locator("a.yol-next").waitFor();
    await activate(start);

    for (const [index, stop] of stops.entries()) {
      await page.waitForURL(absolute(stopHref(stop)));
      const section = page.locator("#" + stop.anchor);
      await page.waitForFunction(anchor => {
        const title = document.getElementById(anchor)?.querySelector("h2");
        if (!title || document.activeElement !== title) return false;
        const top = title.getBoundingClientRect().top;
        return top >= 0 && top < innerHeight;
      }, stop.anchor);
      const form = section.locator("form[data-ready]");
      const panel = section.getByRole("navigation", { name: "Soru yolu", exact: true });
      await section.locator(".question-route-context").waitFor();
      assert.ok(!(await panel.isVisible()), "Duraklar arası karşılaştırma kayıtla açılır");
      if (index > 0) {
        const recall = section.locator(".question-route-recall");
        await activate(recall.locator("summary"));
        const previous = index === 1 ? revisedRecord : stops[1].text.gerekce;
        assert.ok((await recall.innerText()).includes(previous), "Önceki kayıt yeni durağa taşınır");
      }
      for (const [key, val] of Object.entries(stop.choices || {})) await form.locator('[name="' + key + '"]').selectOption(val);
      for (const [key, val] of Object.entries(stop.text)) await form.locator('[name="' + key + '"]').fill(val);
      await activate(form.locator('[type="submit"]'));
      const comparison = section.locator(".workshop-comparison");
      await comparison.waitFor();
      assert.match(await comparison.innerText(), stop.evidence);
      for (const value of Object.values(stop.text)) assert.ok((await comparison.innerText()).includes(value));
      if (index === 0) {
        await activate(comparison.getByRole("button", { name: "Yanıtımı düzenle" }));
        assert.equal(await form.locator('[name="kayit"]').inputValue(), stop.text.kayit);
        await form.locator('[name="kayit"]').fill(revisedRecord);
        await activate(form.locator('[type="submit"]'));
      }
      await page.reload();
      await comparison.waitFor();
      assert.match(await comparison.innerText(), stop.evidence);
      if (index === 0) assert.ok((await comparison.innerText()).includes(revisedRecord));
      await panel.waitFor();
      const bridge = await panel.locator(".question-route-bridge").innerText();
      assert.match(bridge, /\?/);
      if (index === 2) assert.match(bridge, /[İi]skele[\s\S]*harita[\s\S]*çekmece/);
      const nextHref = index + 1 < stops.length ? stopHref(stops[index + 1]) : guide;
      if (index === 0) {
        await ongoing.locator('a.yol-next[href="' + nextHref + '"]').waitFor();
        assert.equal(await ongoing.locator(".is-done").count(), 1);
        await overview.close();
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      const next = panel.getByRole("link", { name: index + 1 < stops.length ? /Sıradaki durak/ : /Yolun duraklarına dön/ });
      assert.equal(await next.evaluate(a => a.href), absolute(nextHref));
      await activate(next);
    }

    await page.waitForURL(absolute(guide));
    await card.locator(".yol-next--done").waitFor();
    assert.equal(await card.locator(".is-done").count(), 3);
    assert.ok(!(await start.isVisible()));
    assert.ok(!(await page.evaluate(slug => Boolean(window.AcelyaLessonProgress.read()[slug]), stops[1].page)));

    // Doğrudan gelen okur ortadaki durakta kayıtlı yanıtını ve yolun her iki yönünü bulur.
    await page.goto(absolute(stopHref(stops[1])));
    const map = page.locator("#" + stops[1].anchor);
    await map.locator(".workshop-comparison").waitFor();
    const panel = map.getByRole("navigation", { name: "Soru yolu", exact: true });
    await panel.locator('a[href="' + stopHref(stops[0]) + '"]').waitFor();
    assert.ok(await panel.locator('a[href="' + stopHref(stops[2]) + '"]').isVisible());

    await page.goto(absolute(stops[1].page + ".html#" + stops[1].anchor));
    await map.locator(".workshop-comparison").waitFor();
    assert.equal(await panel.count(), 0);
    assert.equal(await map.locator(".question-route-context").count(), 0);

    if (!touch) {
      await page.addInitScript(() => {
        Storage.prototype.getItem = Storage.prototype.setItem = () => { throw new DOMException("Kapalı", "SecurityError"); };
      });
      await page.goto(absolute(stopHref(stops[0])));
      const first = page.locator("#" + stops[0].anchor);
      await first.locator(".question-route-context").waitFor();
      const form = first.locator("form[data-ready]");
      for (const [field, value] of Object.entries(stops[0].text)) await form.locator('[name="' + field + '"]').fill(value);
      await activate(form.locator('[type="submit"]'));
      await first.locator(".workshop-comparison").waitFor();
      assert.match(await first.getByRole("status").innerText(), /izin vermiyor/);
      await first.getByRole("navigation", { name: "Soru yolu", exact: true }).locator('a[href="' + stopHref(stops[1]) + '"]').waitFor();
      await page.goto(absolute(guide));
      assert.equal(await start.getAttribute("href"), stopHref(stops[0]));
      assert.equal(await card.locator(".is-done").count(), 0);
    }
    assert.deepEqual(errors, []);
    console.log(width + " px · üç atölye, yanıt ve kanıt, kaldığı durak, klavye/dokunma ve doğrudan giriş PASS");
  } finally {
    await context.close();
  }
}

const browser = await chromium.launch();
try {
  await checkRoute(browser, 360, 740);
  await checkRoute(browser, 1280, 800);
} finally {
  await browser.close();
}
