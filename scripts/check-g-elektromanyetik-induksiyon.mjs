#!/usr/bin/env node
// G · elektromanyetik-induksiyon.html kalıcı denetimi.
// Çekirdek (KERNEL-BEGIN / KERNEL-END arası) sayfadan okunur.
// Bağımsız başvurular sayfanın kendi kapalı formüllerini yeniden kullanmaz:
//   1) Dikdörtgen çerçeve üzerinde 2B uzaysal ızgara ile manyetik akı integrali,
//   2) Φ(t) için merkezi sonlu fark türevi −[Φ(t+Δt) − Φ(t−Δt)] / (2Δt),
//   3) Simpson ve orta-nokta integralleriyle ∫ P_el dt = F_dış · d mekanik iş ve net yük ∫ I dt = 0,
//   4) Dış kuvvetsiz manyetik frenlemede bağımsız RK4 çözücüsüyle ½ m v₀² = ∫ I²R dt enerji korunumu,
//   5) Dönen sarımda merkezi farkla −dΦ/dt ve bileşik Simpson kuralıyla etkin EMK √((1/T)∫ ℰ² dt).
// Kullanım: node scripts/check-g-elektromanyetik-induksiyon.mjs [--browser]

import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SLUG = "elektromanyetik-induksiyon";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const htmlPath = resolve(ROOT, `${SLUG}.html`);
const html = fs.readFileSync(htmlPath, "utf8");

let checks = 0;
function ok(cond, label) {
  assert.ok(cond, label);
  checks++;
}
function eq(actual, expected, label) {
  assert.deepEqual(actual, expected, label);
  checks++;
}
function near(actual, expected, tol, label) {
  assert.ok(
    Number.isFinite(actual) && Math.abs(actual - expected) <= tol,
    `${label}: ${actual} ≠ ${expected} (±${tol})`,
  );
  checks++;
}

/* ── 0. HTML kabuğu, biçim ve kaynak hijyeni ── */
const kernelMatch = html.match(/\/\* KERNEL-BEGIN \*\/([\s\S]+?)\/\* KERNEL-END \*\//u);
ok(Boolean(kernelMatch), "KERNEL-BEGIN / KERNEL-END sınırları mevcut");
const K = vm.runInNewContext(`(() => {${kernelMatch[1]}})()`);
eq(Object.isFrozen(K), true, "çekirdek nesnesi dondurulmuş");

const titleMatch = html.match(/<title>([^<]+)<\/title>/u);
ok(Boolean(titleMatch) && titleMatch[1].length <= 80, `başlık ≤ 80 karakter (${titleMatch?.[1]?.length})`);
ok(/<html[^>]*\blang="tr"/u.test(html), 'lang="tr" mevcut');
ok(new RegExp(`<body[^>]*\\bdata-page="${SLUG}"`, "u").test(html), "data-page eşleşiyor");
ok(!/fonts\.googleapis|cdn\.|unpkg\.com|cloudflare/iu.test(html), "dış yazı tipi veya CDN yok");
ok(!/[\u0300-\u036f\u20d7]/u.test(html), "birleşik harf üstü işaret yok");
ok(!/\p{Extended_Pictographic}/u.test(html), "emoji yok");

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

for (const neighbor of [
  "manyetik-alan.html",
  "lorentz-kuvveti.html",
  "alternatif-akim.html",
  "maxwell-denklemleri-ve-alanlar.html",
  "onsart.html#temel-fizik",
]) {
  ok(html.includes(`href="${neighbor}"`), `komşu bağlantısı: ${neighbor}`);
}

const externalLinks = [...html.matchAll(/href="(https?:\/\/[^"]+)"/gu)].map((m) => m[1]);
ok(externalLinks.length >= 2, "en az iki dış kaynak bağlantısı var");
for (const url of externalLinks) {
  ok(
    url.startsWith("https://openstax.org/") ||
      url.startsWith("https://ocw.mit.edu/") ||
      url.startsWith("https://www.feynmanlectures.caltech.edu/"),
    `izinli kaynak: ${url}`,
  );
}

/* ── Yardımcı bağımsız sayısal integratörler ── */
function simpson(fn, a, b, n = 4000) {
  const steps = n % 2 === 0 ? n : n + 1;
  const h = (b - a) / steps;
  let sum = fn(a) + fn(b);
  for (let i = 1; i < steps; i++) {
    sum += fn(a + i * h) * (i % 2 === 1 ? 4 : 2);
  }
  return (sum * h) / 3;
}

function meshFlux2D(xFront, h, B, d = 0.3, W = 0.6, nx = 300, ny = 60) {
  const dx = d / nx;
  const dy = h / ny;
  const xLeft = xFront - d;
  let sum = 0;
  for (let ix = 0; ix < nx; ix++) {
    const xp = xLeft + (ix + 0.5) * dx;
    const bHere = xp >= 0 && xp <= W ? B : 0;
    if (bHere === 0) continue;
    for (let iy = 0; iy < ny; iy++) {
      sum += bHere * dx * dy;
    }
  }
  return sum;
}

/* ── 1. Lab 1 (#cerceve): 2B alan integrali ve merkezi farkla −dΦ/dt ── */
for (const [x, h, B] of [
  [-0.05, 0.2, 0.5],
  [0, 0.2, 0.5],
  [0.12, 0.2, 0.5],
  [0.15, 0.4, 1.2],
  [0.3, 0.2, 0.5],
  [0.45, 0.35, 1.8],
  [0.6, 0.2, 0.5],
  [0.72, 0.5, 0.9],
  [0.9, 0.2, 0.5],
  [1.05, 0.2, 0.5],
]) {
  const gridVal = meshFlux2D(x, h, B, 0.3, 0.6, 600, 40);
  near(K.fluxAtPosition(x, h, B), gridVal, 1e-4, `2B ızgara akısı x=${x}`);
}

const dtFrame = 1e-6;
for (const [h, R, v, B] of [
  [0.2, 2, 2, 0.5],
  [0.1, 0.5, 0.5, 0.2],
  [0.6, 10, 8, 2.0],
  [0.35, 4, 3.5, 1.4],
]) {
  for (const x of [-0.1, 0.05, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85, 1.0]) {
    const s = K.frame(x, h, R, v, B);
    eq(Object.isFrozen(s), true, "frame çıktısı dondurulmuş");
    const phiPlus = K.fluxAtPosition(x + v * dtFrame, h, B);
    const phiMinus = K.fluxAtPosition(x - v * dtFrame, h, B);
    const emfCentral = -(phiPlus - phiMinus) / (2 * dtFrame);
    near(s.emf, emfCentral, 1e-9, `merkezi fark EMK (x=${x}, v=${v}, B=${B})`);
    near(s.current, emfCentral / R, 1e-9, `Ohm yasası I=ℰ/R (x=${x})`);
    near(s.power, (emfCentral / R) ** 2 * R, 1e-9, `anlık güç I²R (x=${x})`);
  }

  // Tam geçişte net indüklenen yük ∫ I(t) dt = −ΔΦ_toplam / R = 0
  const totalTime = 1.1 / v;
  const steps = 22000;
  const dt = totalTime / steps;
  let netCharge = 0;
  let entryAbsCharge = 0;
  let fullPassHeat = 0;
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.5) * dt;
    const xPos = -0.1 + v * t;
    const snap = K.frame(xPos, h, R, v, B);
    netCharge += snap.current * dt;
    if (xPos > 0 && xPos < 0.3) entryAbsCharge += Math.abs(snap.current) * dt;
    fullPassHeat += snap.power * dt;
  }
  near(netCharge, 0, 1e-5, `tam geçişte net yük sıfır (v=${v}, B=${B})`);
  near(entryAbsCharge, (B * h * 0.3) / R, 2e-4, `girişte geçen yük ΔΦ/R (v=${v}, B=${B})`);
  const bar = K.braking(B, h, v, R, 0.3);
  near(fullPassHeat, 2 * bar.mechanicalWork, 5e-4, `giriş+çıkış toplam Joule ısısı = 2·F·d (v=${v})`);
}

// Varsayılan ve atölye konumları
{
  const def = K.frame(0.15, 0.2, 2, 2, 0.5);
  near(def.flux, 0.015, 1e-12, "varsayılan akı 0,015 Wb");
  near(def.maxFlux, 0.03, 1e-12, "tepe akı 0,030 Wb");
  near(def.emf, -0.2, 1e-12, "girişte EMK −0,20 V");
  near(def.current, -0.1, 1e-12, "girişte akım −0,10 A");
  near(def.brakingForce, 0.01, 1e-12, "girişte fren kuvveti 0,010 N");
  eq(def.direction, "Saat yönü tersi", "giriş yönü");

  const inside = K.frame(0.45, 0.2, 2, 2, 0.5);
  near(inside.flux, 0.03, 1e-12, "tam içeride Φ = 0,030 Wb");
  eq(inside.emf, 0, "tam içeride ℰ = 0");
  eq(inside.current, 0, "tam içeride I = 0");
  eq(inside.brakingForce, 0, "tam içeride F = 0");

  const exiting = K.frame(0.75, 0.2, 2, 2, 0.5);
  near(exiting.flux, 0.015, 1e-12, "çıkış ortasında Φ = 0,015 Wb");
  near(exiting.emf, 0.2, 1e-12, "çıkışta EMK +0,20 V");
  near(exiting.current, 0.1, 1e-12, "çıkışta akım +0,10 A");
  eq(exiting.direction, "Saat yönünde", "çıkış yönü");
}

/* ── 2. Lab 2 (#lenz-guc): ∫ P_el dt = F · d ve bağımsız RK4 serbest frenleme ── */
for (const [B, L, v, R] of [
  [0.5, 0.2, 2, 2],
  [0.5, 0.2, 4, 2],
  [1.0, 0.2, 2, 2],
  [2.0, 0.6, 8, 0.5],
  [0.2, 0.1, 0.5, 10],
]) {
  const b = K.braking(B, L, v, R, 0.3);
  eq(Object.isFrozen(b), true, "braking çıktısı dondurulmuş");
  near(b.mechanicalPower, b.heatingPower, 1e-15, "P_mek = P_isitma");
  const tEnd = 0.3 / v;
  const tPad = 2e-9 / Math.max(1, v);
  const intPel = simpson((t) => {
    const pos = v * t;
    return K.frame(pos, L, R, v, B).power;
  }, tPad, tEnd - tPad, 1000);
  near(intPel, b.externalForce * 0.3, 1e-6 * Math.max(1, b.mechanicalWork), `Simpson ∫ P_el dt = F·d (B=${B}, v=${v})`);
}

// Ölçeklenme yasaları: P ∝ v² ve P ∝ B²
{
  const pSlow = K.braking(0.5, 0.2, 2, 2);
  const pFast = K.braking(0.5, 0.2, 4, 2);
  const pStrongB = K.braking(1.0, 0.2, 2, 2);
  near(pSlow.heatingPower, 0.02, 1e-12, "2 m/s güç 20 mW");
  near(pFast.heatingPower, 0.08, 1e-12, "4 m/s güç 80 mW");
  near(pFast.heatingPower / pSlow.heatingPower, 4, 1e-12, "hız 2× → güç 4×");
  near(pStrongB.heatingPower / pSlow.heatingPower, 4, 1e-12, "alan 2× → güç 4×");
  near(pStrongB.magneticForce / pSlow.magneticForce, 4, 1e-12, "alan 2× → kuvvet 4×");
}

// Bağımsız RK4 testi: dış kuvvet olmadan fırlatılan çubuğun kinetik enerjisi tamamen Joule ısısına dönüşür
{
  const mass = 0.05;
  const B = 1.2, L = 0.4, R = 1.5, v0 = 5;
  let vel = v0;
  let joule = 0;
  const hStep = 1e-3;
  const rhs = (spd) => ({
    dv: -K.braking(B, L, Math.max(0, spd), R).magneticForce / mass,
    dQ: K.braking(B, L, Math.max(0, spd), R).heatingPower,
  });
  for (let step = 0; step < 30000; step++) {
    const k1 = rhs(vel);
    const k2 = rhs(vel + 0.5 * hStep * k1.dv);
    const k3 = rhs(vel + 0.5 * hStep * k2.dv);
    const k4 = rhs(vel + hStep * k3.dv);
    vel += (hStep / 6) * (k1.dv + 2 * k2.dv + 2 * k3.dv + k4.dv);
    joule += (hStep / 6) * (k1.dQ + 2 * k2.dQ + 2 * k3.dQ + k4.dQ);
  }
  const initialKe = 0.5 * mass * v0 * v0;
  near(joule + 0.5 * mass * vel * vel, initialKe, 1e-8, "RK4 serbest frenleme toplam enerji korunumu");
  near(joule, initialKe, 1e-5, "RK4 başlangıç kinetik enerjisi → Joule ısısı");
}

/* ── 3. Lab 3 (#jenerator): Merkezi farkla −dΦ/dt ve Simpson integraliyle ℰ_etkin ── */
const dtGen = 1e-7;
for (const [N, freq, B] of [
  [50, 10, 0.5],
  [10, 1, 0.1],
  [200, 60, 2.0],
  [120, 50, 0.8],
]) {
  const T = 1 / freq;
  const g90 = K.generator(N, freq, B, 90);
  eq(Object.isFrozen(g90), true, "generator çıktısı dondurulmuş");

  for (let k = 0; k <= 24; k++) {
    const t = (k / 24) * T;
    const snap = K.generatorAtTime(N, freq, B, t);
    const phiP = K.generatorAtTime(N, freq, B, t + dtGen).flux;
    const phiM = K.generatorAtTime(N, freq, B, t - dtGen).flux;
    const numEmf = -(phiP - phiM) / (2 * dtGen);
    near(snap.emf, numEmf, 1e-6 * Math.max(1, snap.emfPeak), `jeneratör merkezi fark −dΦ/dt (N=${N}, f=${freq}, k=${k})`);
    near(
      (snap.flux / snap.fluxPeak) ** 2 + (snap.emf / snap.emfPeak) ** 2,
      1,
      1e-12,
      "faz dördünü cos²θ + sin²θ = 1",
    );
  }

  const meanSquare = simpson((t) => K.generatorAtTime(N, freq, B, t).emf ** 2, 0, T, 4000) / T;
  const rmsSimpson = Math.sqrt(meanSquare);
  near(g90.emfRms, rmsSimpson, 1e-10 * g90.emfPeak, `Simpson etkin EMK (N=${N}, f=${freq})`);

  const fullMean = simpson((t) => K.generatorAtTime(N, freq, B, t).emf, 0, T, 2000) / T;
  near(fullMean, 0, 1e-11 * g90.emfPeak, "tam periyot ortalaması sıfır");

  const halfMean = simpson((t) => K.generatorAtTime(N, freq, B, t).emf, 0, T / 2, 2000) / (T / 2);
  near(halfMean, (2 / Math.PI) * g90.emfPeak, 1e-10 * g90.emfPeak, "yarım periyot ortalaması (2/π)ℰ_tepe");
}

// Varsayılan jeneratör değerleri ve faz ilişkisi
{
  const g0 = K.generator(50, 10, 0.5, 0);
  const g90 = K.generator(50, 10, 0.5, 90);
  near(g90.fluxPeak, 1.0, 1e-12, "varsayılan N·B·A = 1,000 Wb");
  near(g90.emfPeak, 20 * Math.PI, 1e-12, "varsayılan ℰ_tepe = 20π V ≈ 62,83 V");
  near(g90.emfRms, (20 * Math.PI) / Math.SQRT2, 1e-12, "varsayılan ℰ_etkin ≈ 44,43 V");
  near(g0.flux, 1.0, 1e-12, "θ=0° akı tepe");
  near(g0.emf, 0, 1e-12, "θ=0° EMK sıfır");
  near(g90.flux, 0, 1e-12, "θ=90° akı sıfır");
  near(g90.emf, 20 * Math.PI, 1e-12, "θ=90° EMK tepe");
}

/* ── 4. Geçersiz girdi korumaları ── */
for (const bad of [
  () => K.frame(0.1, 0, 2, 2, 0.5),
  () => K.frame(0.1, 0.2, 0, 2, 0.5),
  () => K.frame(0.1, 0.2, 2, -1, 0.5),
  () => K.frame(0.1, 0.2, 2, 2, 0.5, 0.5, 0.3),
  () => K.braking(0.5, 0, 2, 2),
  () => K.braking(0.5, 0.2, 2, -2),
  () => K.generator(0, 10, 0.5, 0),
  () => K.generator(50, 0, 0.5, 0),
  () => K.generator(50, 10, 0.5, Number.NaN),
]) {
  assert.throws(bad, { name: "RangeError" });
  checks++;
}

console.log(`G ${SLUG}: ${checks.toLocaleString("tr-TR")} bağımsız çekirdek ve biçim kontrolü PASS`);

/* ── 5. Tarayıcı denetimleri (390 px açık & 1280 px koyu + atölye) ── */
if (process.argv.includes("--browser")) {
  const { chromium } = await import("playwright");
  const mime = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
  };
  const server = createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const filePath = join(ROOT, pathname === "/" ? "index.html" : pathname.slice(1));
    if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { "Content-Type": mime[extname(filePath)] || "application/octet-stream" });
    res.end(fs.readFileSync(filePath));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));

  const shotDir = process.env.SCREENSHOT_DIR ? resolve(process.env.SCREENSHOT_DIR) : null;
  if (shotDir) fs.mkdirSync(shotDir, { recursive: true });

  const beforeBrowser = checks;
  const browser = await chromium.launch();
  try {
    for (const [width, theme] of [[390, "light"], [1280, "dark"]]) {
      const context = await browser.newContext({
        viewport: { width, height: 860 },
        deviceScaleFactor: 2,
        serviceWorkers: "block",
        reducedMotion: "reduce",
      });
      await context.addInitScript((t) => {
        localStorage.setItem("acelya-theme", t);
        localStorage.setItem("acelya-sound-muted", "1");
      }, theme);
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error" && !/Failed to load resource/u.test(m.text())) {
          errors.push(m.text());
        }
      });
      page.on("response", (r) => {
        if (r.status() >= 400 && !r.url().endsWith(`/shared/digest/${SLUG}.js`)) {
          errors.push(`${r.status()} ${r.url()}`);
        }
      });

      const base = `http://127.0.0.1:${server.address().port}`;
      await page.goto(`${base}/${SLUG}.html`);
      await page.locator("#cerceve-akisi-atolyesi form[data-ready]").waitFor();

      eq(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        true,
        `${width}px (${theme}): yatay taşma yok`,
      );
      eq(
        await page.evaluate(
          () => Object.isFrozen(window.LessonModel) && !Object.getOwnPropertyDescriptor(window, "LessonModel").writable,
        ),
        true,
        `${width}px: window.LessonModel dondurulmuş ve salt okunur`,
      );

      const unlabeled = await page.evaluate(() =>
        [...document.querySelectorAll("main input, main select, main textarea")]
          .filter((el) => !el.labels || el.labels.length === 0)
          .map((el) => el.id || el.name),
      );
      eq(unlabeled, [], `${width}px: tüm denetimlerin <label> karşılığı var`);

      const setRange = (selector, val) =>
        page.locator(selector).evaluate((el, v) => {
          el.value = String(v);
          el.dispatchEvent(new Event("input", { bubbles: true }));
        }, val);

      // Lab 1: #cerceve
      const cRes = page.locator("#cerceve [data-result]");
      const cInit = await cRes.allTextContents();
      eq(cInit.includes("—"), false, "Lab 1 ilk değerler yüklendi");
      eq(cInit[0], "0,015 Wb (15 mWb)", "Lab 1 varsayılan akı");
      eq(cInit[1], "0,030 Wb", "Lab 1 tepe akı");
      eq(cInit[2], "−0,20 V", "Lab 1 giriş EMK");
      eq(cInit[3], "0,10 A · Saat yönü tersi", "Lab 1 giriş akımı ve yönü");
      eq(cInit[4], "0,010 N (10 mN)", "Lab 1 fren kuvveti");

      await setRange("#cerceve-x", "0.45");
      eq(await cRes.nth(0).textContent(), "0,030 Wb (30 mWb)", "Lab 1 tam içeride akı tepe");
      eq(await cRes.nth(2).textContent(), "0 V", "Lab 1 tam içeride EMK sıfır");
      eq(await cRes.nth(3).textContent(), "0 A · Akım yok", "Lab 1 tam içeride akım sıfır");

      await setRange("#cerceve-x", "0.75");
      eq(await cRes.nth(2).textContent(), "+0,20 V", "Lab 1 çıkış EMK pozitif");
      eq(await cRes.nth(3).textContent(), "0,10 A · Saat yönünde", "Lab 1 çıkış akımı saat yönünde");

      await page.locator("#cerceve-x").press("Home");
      eq(await page.locator("#cerceve-x").inputValue(), "0", "Lab 1 Home tuşu alt sınır");
      await page.locator("#cerceve-x").press("End");
      eq(await page.locator("#cerceve-x").inputValue(), "0.9", "Lab 1 End tuşu üst sınır");

      await page.locator("#cerceve .lesson-data summary").click();
      eq(await page.locator("#cerceve .lesson-data tbody tr").count(), 9, "Lab 1 veri tablosu 9 satır");
      eq(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        true,
        `Lab 1 açık tablo ${width}px taşmıyor`,
      );
      await page.locator("#cerceve .lesson-data summary").click();

      await page.locator("#cerceve").getByRole("button", { name: "Başlangıç değerleri" }).click();
      await page.waitForFunction(
        (expected) => [...document.querySelectorAll("#cerceve [data-result]")].every((el, i) => el.textContent === expected[i]),
        cInit,
      );
      checks++;

      // Lab 2: #lenz-guc
      const lRes = page.locator("#lenz-guc [data-result]");
      const lInit = await lRes.allTextContents();
      eq(lInit[0], "0,20 V", "Lab 2 varsayılan |ℰ|");
      eq(lInit[1], "0,10 A", "Lab 2 varsayılan akım");
      eq(lInit[2], "0,010 N (10 mN)", "Lab 2 varsayılan fren kuvveti");
      eq(lInit[3], "0,020 W (20 mW)", "Lab 2 varsayılan P_mek");
      eq(lInit[4], "0,020 W (20 mW)", "Lab 2 varsayılan I²R");
      eq(lInit[5], "0 W", "Lab 2 güç farkı sıfır");

      await setRange("#lenz-v", "4");
      eq(await lRes.nth(3).textContent(), "0,080 W (80 mW)", "Lab 2 v=4 m/s → P_mek 4×");
      eq(await lRes.nth(4).textContent(), "0,080 W (80 mW)", "Lab 2 v=4 m/s → I²R 4×");
      await page.locator("#lenz-guc").getByRole("button", { name: "Başlangıç değerleri" }).click();
      await page.waitForFunction(
        (expected) => [...document.querySelectorAll("#lenz-guc [data-result]")].every((el, i) => el.textContent === expected[i]),
        lInit,
      );
      checks++;

      // Lab 3: #jenerator
      const jRes = page.locator("#jenerator [data-result]");
      const jInit = await jRes.allTextContents();
      eq(jInit[0], "62,83 V", "Lab 3 varsayılan ℰ_tepe");
      eq(jInit[1], "44,43 V", "Lab 3 varsayılan ℰ_etkin");
      eq(jInit[2], "1,000 Wb", "Lab 3 varsayılan N·B·A");
      eq(jInit[3], "0 Wb", "Lab 3 θ=90° akı sıfır");
      eq(jInit[4], "+62,83 V", "Lab 3 θ=90° anlık EMK tepe");
      eq(jInit[5], "100,0 ms", "Lab 3 periyot 100,0 ms");

      await setRange("#jen-aci", "0");
      eq(await jRes.nth(3).textContent(), "1,000 Wb", "Lab 3 θ=0° akı tepe");
      eq(await jRes.nth(4).textContent(), "0 V", "Lab 3 θ=0° EMK sıfır");

      await setRange("#jen-f", "50");
      eq(await jRes.nth(0).textContent(), "314,16 V", "Lab 3 f=50 Hz tepe EMK");
      eq(await jRes.nth(1).textContent(), "222,14 V", "Lab 3 f=50 Hz etkin EMK");
      await page.locator("#jenerator").getByRole("button", { name: "Başlangıç değerleri" }).click();
      await page.waitForFunction(
        (expected) => [...document.querySelectorAll("#jenerator [data-result]")].every((el, i) => el.textContent === expected[i]),
        jInit,
      );
      checks++;

      // Tahmin Atölyesi (#cerceve-akisi-atolyesi)
      const ws = page.locator("#cerceve-akisi-atolyesi");
      await ws.locator("#atolye-iceride").selectOption("en-buyuk");
      await ws.locator("#atolye-guc").selectOption("iki");
      await ws.locator("#atolye-gerekce").fill("   ");
      await ws.locator('button[type="submit"]').click();
      eq(await ws.locator(".workshop-comparison").isHidden(), true, "boşluklu gerekçe reddedildi");

      await ws.locator("#atolye-gerekce").fill("Akı en büyükken akımın da büyük olacağını düşündüm.");
      await ws.locator('button[type="submit"]').click();
      eq(await ws.locator(".workshop-comparison").isVisible(), true, "karşılaştırma görünür");
      const firstCompText = await ws.locator(".workshop-comparison").innerText();
      ok(firstCompText.includes("0,030 Wb") && firstCompText.includes("0 V") && firstCompText.includes("0 A"), "tam içeride değerleri karşılaştırmada var");
      ok(firstCompText.includes("0,20 V") && firstCompText.includes("20 mW") && firstCompText.includes("0,40 V") && firstCompText.includes("80 mW"), "güç bütçesi değerleri karşılaştırmada var");
      ok(!firstCompText.includes("İki tahminin de modelle örtüşüyor."), "yanlış tahminde tam uyum mesajı verilmez");

      await ws.getByRole("button", { name: "Yanıtımı düzenle" }).click();
      await ws.locator("#atolye-iceride").selectOption("sifir");
      await ws.locator("#atolye-guc").selectOption("dort");
      await ws.locator("#atolye-gerekce").fill("Sabit akıda dΦ/dt sıfırdır; hız ikiye katlanınca akım 2 katına, I²R gücü 4 katına çıkar.");
      await ws.locator('button[type="submit"]').click();
      const revisedText = await ws.locator(".workshop-comparison").innerText();
      ok(revisedText.includes("İki tahminin de modelle örtüşüyor."), "doğru tahminde tam örtüşme iletisi");

      // Karşılaştırma sonrası eylem düğmeleri ve odak aktarımı
      await ws.locator('[data-induksiyon-durum="icerde"]').press("Enter");
      eq(await page.locator("#cerceve-x").inputValue(), "0.45", "atölye düğmesi x=0,45 m ayarladı");
      eq(await cRes.nth(2).textContent(), "0 V", "atölye düğmesi sonrası ℰ = 0 V");
      ok(
        await page.locator("#cerceve-olcumleri").evaluate((el) => el === document.activeElement),
        "atölye icerde düğmesi odağı #cerceve-olcumleri öğesine taşıdı",
      );

      await ws.locator('[data-induksiyon-durum="hizli"]').press("Enter");
      eq(await page.locator("#lenz-v").inputValue(), "4", "atölye düğmesi v=4 m/s ayarladı");
      eq(await lRes.nth(4).textContent(), "0,080 W (80 mW)", "atölye düğmesi sonrası I²R = 80 mW");
      ok(
        await page.locator("#lenz-guc-olcumleri").evaluate((el) => el === document.activeElement),
        "atölye hizli düğmesi odağı #lenz-guc-olcumleri öğesine taşıdı",
      );

      // Yeniden yüklemede localStorage kalıcılığı
      await page.reload();
      await page.locator("#cerceve-akisi-atolyesi form[data-ready]").waitFor({ state: "attached" });
      eq(await ws.locator(".workshop-comparison").isVisible(), true, "sayfa yenilenince kayıtlı karşılaştırma açık gelir");

      if (shotDir) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: resolve(shotDir, `${SLUG}-${width}-${theme}-comparison.png`), fullPage: true });
        await ws.getByRole("button", { name: "Yanıtımı düzenle" }).click();
        await page.locator("#cerceve").getByRole("button", { name: "Başlangıç değerleri" }).click();
        await page.locator("#lenz-guc").getByRole("button", { name: "Başlangıç değerleri" }).click();
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: resolve(shotDir, `${SLUG}-${width}-${theme}-default.png`), fullPage: true });
      }

      eq(errors, [], `${width}px (${theme}): konsol ve sayfa hatası yok`);
      await context.close();
    }
    console.log(`G ${SLUG}: ${checks - beforeBrowser} gerçek tarayıcı ve atölye kontrolü PASS (390 açık, 1280 koyu)`);
  } finally {
    await browser.close();
    await new Promise((done) => server.close(done));
  }
}
