#!/usr/bin/env node
// G · otegezegenler-ve-yasanabilir-bolge.html kalıcı denetimi.
// Çekirdek: bağımsız δ, K ve T_eq türetimleri (SI sabitleri); --browser 390 açık / 1280 koyu.
// Kullanım: node scripts/check-g-otegezegenler-ve-yasanabilir-bolge.mjs [--browser]

import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SLUG = "otegezegenler-ve-yasanabilir-bolge";
const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const html = fs.readFileSync(join(ROOT, `${SLUG}.html`), "utf8");

let checks = 0;
function ok(cond, label) {
  assert.ok(cond, label);
  checks++;
}
function eq(actual, expected, label) {
  assert.deepEqual(actual, expected, label);
  checks++;
}
function near(actual, expected, relTol = 1e-9, label = "") {
  const scale = Math.max(1e-300, Math.abs(expected));
  assert.ok(
    Number.isFinite(actual) && Math.abs(actual - expected) <= relTol * scale,
    `${label}: ${actual} ≠ ${expected} (göreli tolerans ${relTol})`
  );
  checks++;
}

const RS = 6.957e8;
const RE = 6.371e6;
const MS = 1.98847e30;
const ME = 5.97237e24;
const G = 6.6743e-11;
const LS = 3.828e26;
const AU = 1.495978707e11;
const SIG = 5.670374419e-8;
const DAY = 86400;

function deltaIndep(rStarSolar, rPlanetEarth) {
  const rStar = rStarSolar * RS;
  const rPlanet = rPlanetEarth * RE;
  return (rPlanet / rStar) ** 2;
}

function kIndep(mStarSolar, mPlanetEarth, periodDays, inclDeg) {
  const mStar = mStarSolar * MS;
  const mPlanet = mPlanetEarth * ME;
  const P = periodDays * DAY;
  const sinI = Math.sin((inclDeg * Math.PI) / 180);
  const fac = (2 * Math.PI * G / P) ** (1 / 3);
  return (fac * mPlanet * sinI) / ((mStar + mPlanet) ** (2 / 3));
}

function kApproxIndep(mStarSolar, mPlanetEarth, periodDays, inclDeg) {
  const mStar = mStarSolar * MS;
  const mPlanet = mPlanetEarth * ME;
  const P = periodDays * DAY;
  const sinI = Math.sin((inclDeg * Math.PI) / 180);
  const fac = (2 * Math.PI * G / P) ** (1 / 3);
  return (fac * mPlanet * sinI) / mStar ** (2 / 3);
}

function aIndep(mStarSolar, mPlanetEarth, periodDays) {
  const mStar = mStarSolar * MS;
  const mPlanet = mPlanetEarth * ME;
  const P = periodDays * DAY;
  return ((G * (mStar + mPlanet) * P * P) / (4 * Math.PI ** 2)) ** (1 / 3);
}

function teqIndep(lSolar, albedo, distAu) {
  const L = lSolar * LS;
  const a = distAu * AU;
  return (L * (1 - albedo) / (16 * Math.PI * SIG * a * a)) ** 0.25;
}

/* ── 0 · Kabuk ── */
ok(/<html[^>]*\blang="tr"/u.test(html), "html lang=tr");
ok(new RegExp(`<body class="app-page" data-page="${SLUG}">`, "u").test(html), "body data-page");
const titleMatch = html.match(/<title>([^<]+)<\/title>/u);
ok(Boolean(titleMatch), "title var");
ok([...titleMatch[1]].length <= 80, "başlık ≤ 80 karakter");
for (const asset of [
  "shared/theme.css",
  "shared/lesson-lab.css",
  "shared/workshop-response.css",
  "shared/app.js",
  "shared/lesson-lab.js",
  "shared/workshop-response.js",
]) {
  ok(html.includes(asset), asset);
}
ok(!/type="number"/iu.test(html), "type=number yok");
ok(!/name="length"/iu.test(html), "length denetimi yok");
ok(!/\p{Extended_Pictographic}/u.test(html), "emoji yok");
for (const neighbor of [
  "kepler-yasalari.html",
  "yildiz-yasam-dongusu.html",
  "gunes-sistemi.html",
  "kozmoloji-ve-evrenin-genislemesi.html",
]) {
  ok(html.includes(`href="${neighbor}"`), `komşu: ${neighbor}`);
}
const externalLinks = [...html.matchAll(/href="(https?:\/\/[^"]+)"/gu)].map((m) => m[1]);
ok(externalLinks.length >= 3, "≥3 dış kaynak");
for (const url of externalLinks) {
  ok(
    url.startsWith("https://science.nasa.gov/") ||
      url.startsWith("https://www.nasa.gov/") ||
      url.startsWith("https://www.esa.int/") ||
      url.startsWith("https://www.nobelprize.org/"),
    `izinli ön ek: ${url}`
  );
}

const kernelMatch = html.match(/\/\* KERNEL-BEGIN \*\/([\s\S]+?)\/\* KERNEL-END \*\//u);
ok(Boolean(kernelMatch), "KERNEL bloğu");
const K = vm.runInNewContext(`(() => { "use strict"; ${kernelMatch[1]} })()`);
eq(Object.isFrozen(K), true, "LessonModel donmuş");

/* ── 1 · Geçiş derinliği ── */
{
  const earth = K.transit(1, 1);
  near(earth.depth, deltaIndep(1, 1), 1e-12, "Dünya δ bağımsız");
  near(earth.ppm, earth.depth * 1e6, 1e-12, "ppm");
  near(earth.depth, 8.386e-5, 1e-4, "Dünya ~84 ppm mertebesi");

  const jup = K.transit(1, 11.209);
  near(jup.depth, deltaIndep(1, 11.209), 1e-12, "Jüpiter δ");
  ok(jup.ppm > 5000 && jup.ppm < 15000, "Jüpiter ~10⁴ ppm");

  for (const rStar of [0.5, 1, 1.5, 2]) {
    for (const rP of [0.5, 1, 5, 11.209]) {
      const t = K.transit(rStar, rP);
      near(t.depth, deltaIndep(rStar, rP), 1e-12, `δ rStar=${rStar} rP=${rP}`);
      near(t.radiusRatio ** 2, t.depth, 1e-14, "orantı²");
    }
  }

  const curve = K.transitLightCurve(0.01, [-1, 0, 1, 1.2, 2]);
  eq(curve, [0.99, 0.99, 0.99, 1, 1], "ışık eğrisi çukuru");
}

/* ── 2 · Radyal hız ── */
{
  const rv = K.radialVelocity(1, 1, 365, 90);
  near(rv.kExact, kIndep(1, 1, 365, 90), 1e-12, "K tam");
  near(rv.kApprox, kApproxIndep(1, 1, 365, 90), 1e-12, "K yaklaşık");
  near(rv.kExact, rv.kApprox, 1e-4, "Dünya Dünya'da M_p≪M_★");
  near(rv.semiMajor, aIndep(1, 1, 365), 1e-9, "Kepler a");
  near(rv.semiMajorAu, 1, 5e-3, "a ≈ 1 AU");

  const rv0 = K.radialVelocity(1, 1, 365, 0);
  near(rv0.kExact, 0, 1e-15, "i=0 K=0");

  const rv45 = K.radialVelocity(1, 10, 10, 45);
  near(rv45.kExact, kIndep(1, 10, 10, 45), 1e-12, "eğik yörünge K");

  const phases = [0, 0.25, 0.5];
  for (const p of phases) {
    near(K.rvCurve(rv.kExact, [p])[0], rv.kExact * Math.sin(2 * Math.PI * p), 1e-14, `RV evre ${p}`);
  }
}

/* ── 3 · Denge sıcaklığı ── */
{
  const eq = K.equilibrium(1, 0.3, 1, 0);
  near(eq.tEq, teqIndep(1, 0.3, 1), 1e-12, "T_eq tam formül");
  near(eq.tSimplified, eq.tEq, 1e-9, "basitleştirilmiş formül uyumu");
  near(eq.sOverSearth, 1, 1e-12, "S/S⊕ a=1 L=1");
  ok(eq.inHz, "1 AU yaşanabilir kuşakta");
  ok(eq.hzInner > 0.9 && eq.hzOuter < 1.5, "Kopparapu öğretim bandı");

  const cold = K.equilibrium(1, 0.3, 0.1, 0);
  ok(cold.tEq > eq.tEq, "yakın yörünge daha sıcak");

  const hot = K.equilibrium(2, 0.1, 2, 0.2);
  near(hot.tTeaching, hot.tEq * 1.2, 1e-12, "sera öğretim modeli");
}

console.log(`G ${SLUG}: ${checks} bağımsız çekirdek kontrolü PASS`);
const coreChecks = checks;

if (process.argv.includes("--browser")) {
  const { chromium } = await import("playwright");
  const { canvasInk, assertCanvasDrawn } = await import("./lib/canvas-check.mjs");

  const MIME = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
  };

  const server = createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const file = resolve(ROOT, "." + pathname);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[extname(file)] || "application/octet-stream" });
    res.end(fs.readFileSync(file));
  });
  await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
  const baseUrl = `http://127.0.0.1:${server.address().port}/${SLUG}.html`;
  const shotDir = join(ROOT, ".shots", "tmp-g-otegezegenler-ve-yasanabilir-bolge");
  fs.mkdirSync(shotDir, { recursive: true });

  const browser = await chromium.launch();
  try {
    for (const [width, theme] of [[390, "light"], [1280, "dark"]]) {
      const context = await browser.newContext({
        viewport: { width, height: 860 },
        locale: "tr-TR",
        reducedMotion: "reduce",
        serviceWorkers: "block",
      });
      await context.addInitScript((t) => {
        localStorage.setItem("acelya-theme", t);
        localStorage.setItem("acelya-sound-muted", "1");
      }, theme);
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
      page.on("console", (msg) => {
        if (msg.type() === "error" && !/Failed to load resource/u.test(msg.text())) {
          errors.push(`console: ${msg.text()}`);
        }
      });
      page.on("response", (res) => {
        if (res.status() >= 400 && !res.url().endsWith(`/shared/digest/${SLUG}.js`)) {
          errors.push(`http ${res.status()}: ${res.url()}`);
        }
      });

      await page.goto(baseUrl, { waitUntil: "load" });
      await page.waitForTimeout(150);

      const checkNoOverflow = async (where) => {
        const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
        ok(fits, `${width}px yatay taşma yok (${where})`);
      };
      await checkNoOverflow("ilk yükleme");

      await page.screenshot({ path: join(shotDir, `${width}-${theme}.png`), fullPage: true });

      const unlabeled = await page.evaluate(() =>
        [...document.querySelectorAll("main input, main select, main textarea")].filter(
          (el) => !el.id || !document.querySelector(`label[for="${el.id}"]`)
        ).map((el) => el.name || el.tagName)
      );
      eq(unlabeled, [], `${width}px etiketsiz denetim yok`);

      const allResults = await page.locator("main [data-result]").allTextContents();
      eq(allResults.length, 11, `${width}px 11 okuma`);
      ok(
        allResults.every((t) => t.trim() !== "—" && !/NaN|Infinity|undefined/u.test(t)),
        `${width}px okumalar dolu`
      );

      for (const sectionId of ["gecis", "hiz", "yasam"]) {
        const ink = await canvasInk(page, `#${sectionId} canvas`);
        assertCanvasDrawn(ink, { minInk: 300, minDistinct: 3, minSpan: 0.4, label: `${width}px #${sectionId}` });
        checks++;
      }
      for (const extraId of ["gecis-disk-canvas", "yasam-orbit-canvas"]) {
        const ink = await canvasInk(page, `#${extraId}`);
        assertCanvasDrawn(ink, { minInk: 200, minDistinct: 2, minSpan: 0.3, label: `${width}px #${extraId}` });
        checks++;
      }

      await page.locator("#gecis button[type='reset']").click();
      await page.waitForTimeout(40);
      await page.locator("#hiz button[type='reset']").click();
      await page.locator("#yasam button[type='reset']").click();

      await page.locator('.lesson-nav a[href="#gecis-derinligi-atolyesi"]').click();

      const trial = page.locator("#gecis-derinligi-atolyesi");
      const wForm = trial.locator("form");
      const comparison = trial.locator(".workshop-comparison");
      await wForm.locator("[name='dunya']").selectOption("840");
      await wForm.locator("[name='jupiter']").selectOption("10");
      await wForm.locator("[name='gerekce']").fill("Test gerekçesi.");
      await wForm.locator("button[type='submit']").click();
      ok(await comparison.isVisible(), `${width}px atölye karşılaştırma`);
      ok(!/İki tahminin de modelle örtüşüyor\./u.test(await comparison.innerText()), `${width}px yanılgılı geri bildirim`);

      await comparison.getByRole("button", { name: "Yanıtımı düzenle" }).click();
      await wForm.locator("[name='dunya']").selectOption("84");
      await wForm.locator("[name='jupiter']").selectOption("1");
      await wForm.locator("[name='gerekce']").fill("δ karesel; Dünya ppm, Jüpiter yüzde mertebesi.");
      await wForm.locator("button[type='submit']").click();
      ok(/İki tahminin de modelle örtüşüyor\./u.test(await comparison.innerText()), `${width}px doğru atölye`);

      await trial.locator("[data-otegezegen-gorunum='jupiter']").click();
      ok(await page.locator("#gecis details[open]").isVisible(), `${width}px Jüpiter düğmesi tabloyu açar`);

      eq(errors, [], `${width}px konsol hatası yok`);
      await checkNoOverflow("atölye sonrası");
      await context.close();
    }
    console.log(`G ${SLUG}: ${checks - coreChecks} tarayıcı kontrolü PASS`);
  } finally {
    await browser.close();
    server.close();
  }
}
