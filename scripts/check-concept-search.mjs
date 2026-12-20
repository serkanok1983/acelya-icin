#!/usr/bin/env node
// Kullanım: node scripts/check-concept-search.mjs [--base https://.../acelya-icin/]
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("../", import.meta.url));
const baseArg = process.argv.indexOf("--base");
const base = new URL(baseArg === -1 ? "http://katalog.test/atlas/" : process.argv[baseArg + 1]);
if (!base.pathname.endsWith("/")) base.pathname += "/";
const home = new URL("index.html", base).href;
const sources = readdirSync(root).filter(file => file.endsWith(".html"));
const targets = sources.flatMap(file => {
  const html = readFileSync(resolve(root, file), "utf8");
  return [...html.matchAll(/<section\b[^>]*\bdata-lesson-workshop\b[^>]*>/gi)].map(([tag]) => {
    const id = tag.match(/\bid=["']([^"']+)["']/i)?.[1];
    assert.ok(id, file + " · kayıt etkinliğinin kalıcı bir bağlantısı olmalı");
    return file + "#" + id;
  });
}).sort();
assert.ok(targets.length >= 74, "İlk 19 turda yayımlanan kayıt etkinlikleri");
const examples = [
  ["Frankenstein", "film-cozumleme-atolyesi.html#ayna-atolyesi", /ayna/i],
  ["sarkaç", "sarkac.html#sarkac-atolyesi", /periyo|salınım/i],
  ["konsolidasyon", "zemin-mekanigi.html#kil-drenaji-atolyesi", /drenaj/i],
  ["iskele", "belgesel-ve-deneysel-sinema.html#bos-iskele-atolyesi", /iskele/i],
  ["sistematik hata", "bilimsel-yontem-olcme-ve-belirsizlik.html#yuz-olcum-atolyesi", /ölç|kalibr/i],
  ["çoğunluk", "sosyal-psikoloji.html#cizgi-oylamasi-atolyesi", /çoğunlu/i],
];

async function serveLocalFile(route) {
  const url = new URL(route.request().url());
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return route.abort();
  const file = resolve(root, decodeURIComponent(url.pathname.slice(base.pathname.length)) || "index.html");
  if (!file.startsWith(resolve(root) + sep)) return route.fulfill({ status: 403, body: "" });
  try {
    await route.fulfill({ path: file });
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    await route.fulfill({ status: 404, body: "" });
  }
}

async function checkSearch(browser, width, height) {
  const mobile = width === 360;
  const context = await browser.newContext({
    viewport: { width, height }, isMobile: mobile, hasTouch: mobile, locale: "tr-TR",
    reducedMotion: "reduce", serviceWorkers: "block",
  });
  try {
    if (baseArg === -1) await context.route("**/*", serveLocalFile);
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    if (mobile) await page.addInitScript(() => {
      // Safari alanı hem ilk çizimde hem de daha sonra boşaltabiliyor.
      window.addEventListener("pageshow", () => {
        if (history.state?.acelyaMenu?.query !== "otonom") return;
        const input = document.querySelector("#searchInput");
        requestAnimationFrame(() => {
          input.value = "";
          requestAnimationFrame(() => { input.value = ""; });
        });
      });
    });
    await page.goto(home);
    const search = page.getByRole("search", { name: "Katalog" }).getByRole("searchbox");
    const body = page.locator("#menuBody");
    const cards = body.locator("a.workshop-card");
    const workshopLink = href => body.locator('a.workshop-card[href="' + href + '"]');

    await search.fill("ATOLYE");
    const listed = await cards.evaluateAll(links => links.map(link => {
      const href = link.getAttribute("href");
      const [file] = href.split("#");
      const info = window.ACELYA_CATALOG[file.replace(/\.html$/, "")]?.workshop;
      return {
        href,
        described: Boolean(info?.summary && link.querySelector(".workshop-summary")?.innerText.trim() === info.summary),
        fits: link.scrollWidth <= link.clientWidth + 1,
      };
    }));
    assert.deepEqual(listed.map(row => row.href).sort(), targets, width + " px · her kayıt bölümü için tam bir bağlantı");
    for (const row of listed) {
      assert.ok(row.described, row.href + " · etkinliğin eylemi sonuçta okunmalı");
      assert.ok(row.fits, row.href + " · kart yatay taşmamalı");
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Arama sayfası yatay taşmamalı");

    for (const [query, href, subject] of examples) {
      await search.fill(query);
      const result = workshopLink(href);
      assert.ok(await result.isVisible(), query + " · beklenen etkinlik sonucu " + href);
      assert.match(await result.innerText(), subject, query + " · somut konu kartta okunmalı");
      if (mobile) await result.tap();
      else await result.press("Enter");
      await page.waitForURL(new URL(href, base).href);
      const id = href.split("#")[1];
      await page.waitForFunction(id => {
        const heading = document.getElementById(id)?.querySelector("h2");
        if (!heading || heading !== document.activeElement) return false;
        const bounds = heading.getBoundingClientRect();
        return bounds.width > 0 && bounds.top >= 0 && bounds.bottom <= innerHeight;
      }, id, { timeout: 10000 });
      assert.ok(await page.locator("#" + id + " form").isVisible(), href + " · yanıt formu açık olmalı");
      await page.goBack();
      await page.waitForURL(home);
      assert.equal(await search.inputValue(), query);
      await page.waitForFunction(href => document.activeElement?.getAttribute("href") === href, href);
    }

    // Ders içindeki bölüm geçişleri tarayıcıda geri alınabilir. Üst çubuktaki
    // Ana sayfa ise tek dokunuşla aramaya ve seçilen karta dönmeli.
    await search.fill("otonom");
    const lesson = body.locator('a.menu-card[href="otonom-araclar-ve-iha.html"]');
    await lesson.click();
    const sections = page.locator(".reading-map");
    const practice = sections.getByRole("link", { name: "Dene", exact: true });
    if (mobile) await practice.tap();
    else await practice.press("Enter");
    await page.waitForURL(url => url.hash === "#uygulama-baslik");
    if (!mobile) {
      await sections.getByRole("link", { name: "Sınama" }).press("Enter");
      await page.goBack();
      await page.waitForURL(url => url.hash === "#uygulama-baslik");
      await sections.getByRole("link", { name: "Örnek" }).press("Enter");
    }
    const back = page.getByRole("link", { name: "Ana sayfaya dön" });
    if (mobile) await back.tap();
    else await back.click();
    await page.waitForURL(home, { timeout: 6000 });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal(await search.inputValue(), "otonom");
    await page.waitForFunction(() => document.activeElement?.getAttribute("href") === "otonom-araclar-ve-iha.html");
    assert.equal(await search.evaluate(input => input.defaultValue), "otonom");
    await search.press("Escape");
    await search.press("Tab");
    assert.equal(await search.evaluate(input => input.defaultValue), "");
    await page.waitForTimeout(400);
    assert.equal(await search.inputValue(), "", "Okurun sildiği sorgu geri gelmemeli");

    await search.fill("boş iskele");
    if (mobile) await page.getByRole("combobox", { name: "Kategori", exact: true }).selectOption("mat");
    else await page.locator('#categoryTabs [data-cat="mat"]').press("Enter");
    const harbor = workshopLink("belgesel-ve-deneysel-sinema.html#bos-iskele-atolyesi");
    assert.equal(await harbor.count(), 0);
    await page.getByRole("button", { name: "Tüm kategorilerde ara" }).press("Enter");
    assert.ok(await harbor.isVisible());
    await search.fill("pKa");
    assert.ok(await body.locator('a[href="asit-baz-titrasyonu.html#kavram-pKa"]').isVisible());
    await search.fill("inode");
    assert.ok(await body.locator('a[href="isletim-sistemleri-ve-linux.html#kavram-inode"]').isVisible());
    assert.equal(await workshopLink("isletim-sistemleri-ve-linux.html#uc-cizim-atolyesi").count(), 0);
    await search.fill("2048");
    assert.ok(await body.locator('a[href="oyun-2048.html"]').isVisible());
    await search.press("Escape");
    assert.equal(await cards.count(), 0);
    assert.deepEqual(errors, [], width + " px · JavaScript hataları");
    console.log(width + " px · " + listed.length + " etkinlik, " + examples.length + " doğrudan geçiş, aramaya dönüş ve kategori süzme PASS");
  } finally {
    await context.close();
  }
}

const browser = await chromium.launch();
try {
  await checkSearch(browser, 360, 740);
  await checkSearch(browser, 1280, 800);
} finally {
  await browser.close();
}
