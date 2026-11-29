#!/usr/bin/env node
// G · kirinim-ve-cozunurluk.html kalıcı denetimi.
// Çekirdek: bağımsız kırınım minimumu, J₁ birinci kökünden Rayleigh, Abbe/Rayleigh mikroskop okuması.
// --browser: 390 px açık, 1280 px koyu.

import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SLUG = "kirinim-ve-cozunurluk";
const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const html = fs.readFileSync(join(ROOT, `${SLUG}.html`), "utf8");
const TMP_SHOTS = join(ROOT, ".shots", `tmp-g-${SLUG}`);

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

/* ── 0 · Kabuk ── */
ok(/<html[^>]*\blang="tr"/u.test(html), "html lang=tr");
ok(/<body class="app-page" data-page="kirinim-ve-cozunurluk">/u.test(html), "body data-page");
const titleMatch = html.match(/<title>([^<]+)<\/title>/u);
eq(titleMatch[1], "Kırınım ve Çözünürlük: Tek Yarık, Rayleigh ve Abbe", "sayfa başlığı");
ok([...titleMatch[1]].length <= 80, "başlık ≤ 80 karakter");
ok(/name="viewport"[^>]*viewport-fit=cover/u.test(html), "viewport-fit=cover");
for (const asset of [
  "shared/theme.css",
  "shared/lesson-lab.css",
  "shared/workshop-response.css",
  "shared/app.js",
  "shared/lesson-lab.js",
  "shared/workshop-response.js",
]) {
  ok(html.includes(asset), `${asset} yüklü`);
}
ok(!/fonts\.googleapis|cdn\.|unpkg|jsdelivr|<script[^>]+src="http/iu.test(html), "dış CDN yok");
ok(!/\p{Extended_Pictographic}/u.test(html), "emoji yok");
ok(!/[\u0300-\u036f\u20d7]/u.test(html), "birleşik üst işaret yok");
ok(!/type="number"/iu.test(html), "type=number yok");
ok(!/\bname="length"/u.test(html), "name=length yok");
for (const neighbor of [
  "klasik-girisim.html",
  "optik-yansima-kirilma.html",
  "elektromanyetik-dalgalar-ve-polarizasyon.html",
  "mercek-isinlari.html",
]) {
  ok(html.includes(`href="${neighbor}"`), `komşu: ${neighbor}`);
}
const externalLinks = [...html.matchAll(/href="(https?:\/\/[^"]+)"/gu)].map((m) => m[1]);
ok(externalLinks.length >= 3, "en az 3 dış kaynak");
for (const url of externalLinks) {
  ok(
    url.startsWith("https://openstax.org/") ||
      url.startsWith("https://www.feynmanlectures.caltech.edu/") ||
      url.startsWith("https://ocw.mit.edu/") ||
      url.startsWith("https://en.wikipedia.org/wiki/") ||
      url.startsWith("https://www.nobelprize.org/"),
    `izinli kaynak: ${url}`
  );
}

/* ── Çekirdeği yükle ── */
const kernelMatch = html.match(/\/\* KERNEL-BEGIN \*\/([\s\S]+?)\/\* KERNEL-END \*\//u);
ok(Boolean(kernelMatch), "KERNEL sınırları var");
const kernelSource = kernelMatch[1];
ok(!/document\.|window\./u.test(kernelSource), "çekirdek DOM'suz");
const K = vm.runInNewContext(`(() => { "use strict"; ${kernelSource} })()`);
eq(Object.isFrozen(K), true, "LessonModel dondurulmuş");

/* J₁ birinci pozitif kökü (Abramowitz-Stegun 9.1.27 serisi, çift taraflı kök arama) */
function besselJ1Series(x) {
  let sum = 0;
  let term = x / 2;
  sum = term;
  for (let k = 1; k < 40; k++) {
    term *= -(x * x) / (4 * k * (k + 1));
    sum += term;
  }
  return sum;
}
function firstZeroJ1() {
  let lo = 3;
  let hi = 4.2;
  while (hi - lo > 1e-14) {
    const mid = 0.5 * (lo + hi);
    if (besselJ1Series(mid) > 0) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}
const J1_ZERO = firstZeroJ1();
near(J1_ZERO, 3.8317059701981, 1e-8, "J₁ birinci kök bağımsız");

/* ── 1 · Tek yarık: β=π kökünden sinθ = λ/a ── */
{
  const pairs = [
    [550, 50, 1.5],
    [400, 10, 3],
    [700, 200, 0.5],
    [600, 80, 2],
  ];
  for (const [lambdaNm, slitUm, screenM] of pairs) {
    const r = K.singleSlit(lambdaNm, slitUm, screenM);
    const lambda = lambdaNm * 1e-9;
    const a = slitUm * 1e-6;
    const indepSin = lambda / a;
    near(r.sinThetaMin, indepSin, 1e-14, `sinθ=λ/a (${lambdaNm} nm)`);
    near(r.singleSlitIntensity(0), 1, 1e-14, "merkez maksimum I/I₀=1");
    ok(r.singleSlitIntensity(r.yMin) < 1e-6, "ilk minimumda yoğunluk ≈ 0");
    // β=π kökü: a sinθ = λ (k=1)
    const thetaFromSin = Math.asin(Math.min(1, indepSin));
    near(r.thetaMin, thetaFromSin, 1e-14, "θ = arcsin(λ/a)");
    near(r.yMin, screenM * Math.tan(thetaFromSin), 1e-12, "y = L tanθ");
  }

  const ref = K.singleSlit(550, 50, 1.5);
  near(ref.sinThetaMin, 0.011, 1e-15, "atölye sinθ");
  near(ref.thetaMrad, Math.asin(0.011) * 1000, 1e-12, "atölye θ mrad");
}

/* ── 2 · Rayleigh: θ_min = z₀ λ/(πD), 1,22 λ/D ile aynı ── */
{
  const configs = [
    [20, 550, 10],
    [2, 400, 0.1],
    [200, 700, 30],
    [50, 550, 6.92],
  ];
  for (const [apertureMm, lambdaNm, alphaArcsec] of configs) {
    const D = apertureMm * 1e-3;
    const lambda = lambdaNm * 1e-9;
    const indepRayleigh = 1.22 * (lambda / D);
    const zOverPi = J1_ZERO / Math.PI;
    near(zOverPi, 1.22, 2e-3, "z₀/π ≈ 1,22 öğretim sabiti");
    const r = K.rayleighCriterion(apertureMm, lambdaNm, alphaArcsec);
    near(r.thetaMinRad, indepRayleigh, 1e-14, "çekirdek θ_min");
    const airyAtMin = K.airyCircular(indepRayleigh, D, lambda);
    ok(airyAtMin < 1e-4, "Airy profili θ_min'de ≈ 0");
    const resolvedIndep = alphaArcsec * K.ARCSEC_TO_RAD >= indepRayleigh - 1e-15;
    eq(r.resolved, resolvedIndep, `çözünürlük bayrağı α=${alphaArcsec}″`);
  }

  const def = K.rayleighCriterion(20, 550, 10);
  near(def.thetaMinArcsec, 6.920184249590084, 1e-9, "varsayılan θ_min arcsec");
  ok(def.resolved, "α=10″ çözülmüş");
}

/* ── 3 · Abbe d_min = λ/(2 NA); Rayleigh okuma 0,61 λ/NA ── */
{
  for (const [na, lambdaNm, spacingNm] of [
    [0.65, 550, 350],
    [0.1, 400, 500],
    [1.4, 700, 200],
    [1.0, 550, 550],
  ]) {
    const lambda = lambdaNm * 1e-9;
    const dAbbe = (lambda / (2 * na)) * 1e9;
    const dRay = ((0.61 * lambda) / na) * 1e9;
    const r = K.abbeMicroscope(na, lambdaNm, spacingNm);
    near(r.dAbbeNm, dAbbe, 1e-12, `Abbe d_min NA=${na}`);
    near(r.dRayleighNm, dRay, 1e-12, `Rayleigh d_R NA=${na}`);
    eq(r.abbeResolved, spacingNm >= dAbbe - 1e-9, `Abbe çözünürlük d=${spacingNm}`);
    near(r.dRayleighNm / r.dAbbeNm, 1.22, 1e-12, "d_R/d_min = 1,22");
  }
}

console.log(`G ${SLUG}: ${checks} bağımsız çekirdek kontrolü PASS`);

/* ── 4 · Tarayıcı (--browser) ── */
if (process.argv.includes("--browser")) {
  const { chromium } = await import("playwright");
  const { canvasInk, assertCanvasDrawn } = await import("./lib/canvas-check.mjs");

  fs.mkdirSync(TMP_SHOTS, { recursive: true });

  const MIME = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".json": "application/json; charset=utf-8",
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

  const browser = await chromium.launch();
  const coreChecks = checks;
  try {
    for (const [width, theme] of [
      [390, "light"],
      [1280, "dark"],
    ]) {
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
      await context.route("https://fonts.googleapis.com/**", (route) => route.abort());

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

      await page.screenshot({
        path: join(TMP_SHOTS, `${width}-${theme}.png`),
        fullPage: true,
      });

      const activeTheme = (await page.locator("html").getAttribute("data-theme")) ?? "dark";
      eq(activeTheme, theme, `${width}px tema = ${theme}`);

      const checkNoOverflow = async (where) => {
        const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
        ok(fits, `${width}px yatay taşma yok (${where})`);
      };
      await checkNoOverflow("ilk yükleme");

      const unlabeled = await page.evaluate(() =>
        [...document.querySelectorAll("main input, main select, main textarea")]
          .filter((el) => !el.id || !document.querySelector(`label[for="${el.id}"]`))
          .map((el) => el.name || el.tagName)
      );
      eq(unlabeled, [], `${width}px etiketsiz denetim yok`);

      for (const sectionId of ["tek-yarik", "rayleigh", "abbe"]) {
        const ink = await canvasInk(page, `#${sectionId} canvas`);
        assertCanvasDrawn(ink, { minInk: 300, minDistinct: 3, minSpan: 0.4, label: `${width}px #${sectionId}` });
        checks++;
      }

      const lab1 = page.locator("#tek-yarik [data-result]");
      eq(
        await lab1.allTextContents(),
        ["0,011", "11 mrad", "16,5 mm", "33 mm"],
        `${width}px Lab 1 varsayılan`
      );

      const lab2 = page.locator("#rayleigh [data-result]");
      eq(
        await lab2.allTextContents(),
        ["6,92 arcsn", "10 arcsn", "Çözülmüş", "1,45"],
        `${width}px Lab 2 varsayılan`
      );

      const lab3 = page.locator("#abbe [data-result]");
      eq(
        await lab3.allTextContents(),
        ["423,1 nm", "516,2 nm", "350 nm", "Abbe altında (d < d_min)"],
        `${width}px Lab 3 varsayılan`
      );

      await page.locator("#tek-yarik button[type='reset']").click();
      await page.waitForTimeout(50);
      eq(await lab1.nth(0).textContent(), "0,011", `${width}px Lab 1 sıfırlama`);

      const trial = page.locator("#kirinim-minimum-atolyesi");
      const comparison = trial.locator(".workshop-comparison");
      const storageKey = `acelya-atolye-v1:${SLUG}:kirinim-minimum-atolyesi`;

      await trial.locator("button[type='submit']").click();
      ok(await comparison.isHidden(), `${width}px boş atölye reddedilir`);

      await trial.locator("[name='minimum']").selectOption("dogru");
      await trial.locator("[name='gerekce']").fill("β=π iken a sinθ=λ; 550/50000=0,011.");
      await trial.locator("button[type='submit']").click();
      ok(await comparison.isVisible(), `${width}px atölye karşılaştırma açık`);
      ok(
        /0,011/u.test(await comparison.innerText()) && /11 mrad/u.test(await comparison.innerText()),
        `${width}px atölye sinθ ve mrad`
      );

      await trial.locator("[data-kirinim-gorunum]").click();
      eq(await page.locator("#tek-wavelength").inputValue(), "550", `${width}px atölye düğmesi λ`);
      eq(await page.locator("#tek-slit").inputValue(), "50", `${width}px atölye düğmesi a`);

      eq(errors, [], `${width}px konsol hatası yok`);
      await context.close();
    }
    console.log(`G ${SLUG}: ${checks - coreChecks} tarayıcı kontrolü (390 açık, 1280 koyu) PASS`);
  } finally {
    await browser.close();
    server.close();
  }
}