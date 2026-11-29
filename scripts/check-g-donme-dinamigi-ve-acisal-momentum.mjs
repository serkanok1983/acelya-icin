#!/usr/bin/env node
// G · donme-dinamigi-ve-acisal-momentum.html kalıcı denetimi.
// Çekirdek (KERNEL-BEGIN / KERNEL-END arası) sayfadan okunur.
// Bağımsız başvurular sayfanın kendi kapalı formüllerini yeniden kullanmaz:
//   1) Enerji ve Newton–Euler kısıtından a = g sinθ/(1+c) ve μ_s,min,
//   2) Bağımsız sabit adımlı RK4 ile kaymadan yuvarlanma varış süresi,
//   3) L = Iω korunumu ile Simpson radyal iş integralinin K₂ − K₁ eşitliği,
//   4) Eş eksenli disk kenetlenmesinde ω_son, ΔK ve τ_k · Δθ_kayma ısısı.
// Kullanım: node scripts/check-g-donme-dinamigi-ve-acisal-momentum.mjs [--browser]

import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SLUG = "donme-dinamigi-ve-acisal-momentum";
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
ok(Boolean(titleMatch) && titleMatch[1].length <= 90, `başlık ≤ 90 karakter (${titleMatch?.[1]?.length})`);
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
  "tork-denge.html",
  "dairesel-hareket.html",
  "is-enerji.html",
  "kepler-yasalari.html",
  "onsart.html#temel-fizik",
]) {
  ok(html.includes(`href="${neighbor}"`), `komşu bağlantısı: ${neighbor}`);
}

const externalLinks = [...html.matchAll(/href="(https?:\/\/[^"]+)"/gu)].map((m) => m[1]);
ok(externalLinks.length >= 3, "en az üç dış kaynak bağlantısı var");
for (const url of externalLinks) {
  ok(
    url.startsWith("https://openstax.org/") ||
      url.startsWith("https://ocw.mit.edu/") ||
      url.startsWith("https://www.feynmanlectures.caltech.edu/"),
    `izinli kaynak: ${url}`,
  );
}

ok(html.includes('id="yuvarlanma-yarisi-atolyesi"'), "yuvarlanma yarışı atölyesi var");
ok(html.includes("data-lesson-workshop"), "data-lesson-workshop işaretli");

const G = 9.81;

/* ── Bağımsız: enerji + Newton–Euler kısıtı ── */
function independentRolling(c, L, deg, m, R) {
  const theta = (deg * Math.PI) / 180;
  const a = (G * Math.sin(theta)) / (1 + c);
  const t = Math.sqrt((2 * L) / a);
  const v = a * t;
  const height = L * Math.sin(theta);
  const total = m * G * height;
  const transShare = 1 / (1 + c);
  const rotShare = c / (1 + c);
  const muMin = rotShare * Math.tan(theta);
  return { a, t, v, total, transShare, rotShare, muMin, inertia: c * m * R * R };
}

/* ── Bağımsız RK4 (kısıt sürtünmesiyle) ── */
function independentRk4(c, L, deg, m, R, dt = 0.002) {
  const theta = (deg * Math.PI) / 180;
  const inertia = c * m * R * R;
  const weightAlong = m * G * Math.sin(theta);
  const fs = c > 0 ? weightAlong / (1 + (m * R * R) / inertia) : 0;
  const aLin = (weightAlong - fs) / m;
  let s = 0;
  let v = 0;
  let steps = 0;
  const maxSteps = Math.ceil(120 / dt) + 10;
  while (s < L && steps < maxSteps) {
    const sNext = s + v * dt + 0.5 * aLin * dt * dt;
    const vNext = v + aLin * dt;
    if (sNext >= L) {
      const disc = Math.max(0, v * v + 2 * aLin * (L - s));
      const dtRem = aLin > 1e-14 ? (-v + Math.sqrt(disc)) / aLin : (L - s) / Math.max(v, 1e-14);
      return { time: steps * dt + dtRem, speed: v + aLin * dtRem };
    }
    s = sNext;
    v = vNext;
    steps++;
  }
  throw new Error("bağımsız RK4 yakınsamadı");
}

/* ── 1. Kaymadan yuvarlanma: şekil katsayısı, m/R bağımsızlığı, RK4 ── */
eq(K.SHAPES.sphere.c, 0.4, "küre c = 2/5");
eq(K.SHAPES.cylinder.c, 0.5, "silindir c = 1/2");
eq(K.SHAPES.ring.c, 1, "halka c = 1");
eq(K.SHAPES.block.c, 0, "blok c = 0");

for (const [body, c] of [
  ["block", 0],
  ["sphere", 0.4],
  ["cylinder", 0.5],
  ["ring", 1],
]) {
  for (const [L, deg, m, R] of [
    [4, 20, 2, 0.15],
    [4, 30, 2, 0.15],
    [6, 15, 5, 0.25],
    [2, 45, 0.5, 0.05],
  ]) {
    const ref = independentRolling(c, L, deg, m, R);
    const got = K.rolling({ body, length: L, angleDeg: deg, mass: m, radius: R });
    near(got.acceleration, ref.a, 1e-12, `${body} a`);
    near(got.time, ref.t, 1e-12, `${body} t`);
    near(got.speed, ref.v, 1e-12, `${body} v`);
    near(got.totalEnergy, ref.total, 1e-12, `${body} E`);
    near(got.transShare, ref.transShare, 1e-12, `${body} öteleme payı`);
    near(got.rotShare, ref.rotShare, 1e-12, `${body} dönme payı`);
    near(got.muMin, ref.muMin, 1e-12, `${body} μ_min`);
    near(got.inertia, ref.inertia, 1e-12, `${body} I`);

    const rk = K.rollingRk4({ body, length: L, angleDeg: deg, mass: m, radius: R });
    const rkRef = independentRk4(c, L, deg, m, R);
    near(rk.time, rkRef.time, 2e-5, `${body} RK4 t`);
    near(rk.time, got.time, 2e-5, `${body} RK4≈kuram t`);
    near(rk.speed, got.speed, 2e-5, `${body} RK4≈kuram v`);
  }
}

// m ve R sadeleşir
{
  const base = K.rolling({ body: "sphere", length: 4, angleDeg: 20, mass: 2, radius: 0.15 });
  const heavy = K.rolling({ body: "sphere", length: 4, angleDeg: 20, mass: 8, radius: 0.4 });
  near(heavy.acceleration, base.acceleration, 1e-12, "m,R değişince a aynı");
  near(heavy.time, base.time, 1e-12, "m,R değişince t aynı");
  near(heavy.totalEnergy, base.totalEnergy * 4, 1e-10, "E ∝ m");
}

// Varsayılan küre kartları
{
  const d = K.rolling({ body: "sphere", length: 4, angleDeg: 20, mass: 2, radius: 0.15 });
  near(d.acceleration, 2.396584004303436, 1e-12, "varsayılan a");
  near(d.time, 1.8270425650036244, 1e-12, "varsayılan t");
  near(d.speed, 4.378660986469207, 1e-12, "varsayılan v");
  near(d.muMin, 0.10399149550462926, 1e-12, "varsayılan μ");
  near(d.transShare, 1 / 1.4, 1e-12, "öte %71,4");
  near(d.rotShare, 0.4 / 1.4, 1e-12, "dön %28,6");
}

// Atölye senaryosu: silindir halkadan önce, toplam E eşit
{
  const scen = { length: 4, angleDeg: 30, mass: 2, radius: 0.15 };
  const cyl = K.rolling({ ...scen, body: "cylinder" });
  const ring = K.rolling({ ...scen, body: "ring" });
  ok(cyl.time < ring.time, "silindir halkadan önce varır");
  near(cyl.totalEnergy, ring.totalEnergy, 1e-12, "toplam E eşit");
  near(cyl.totalEnergy, 39.24, 1e-10, "m g L sin 30° = 39,24 J");
  near(cyl.transEnergy, 26.16, 1e-10, "silindir öteleme 2/3");
  near(ring.rotEnergy, 19.62, 1e-10, "halka dönme 1/2");
}

// rollingStateAt sınırları
{
  const p = { body: "cylinder", length: 4, angleDeg: 20, mass: 2, radius: 0.15 };
  const mid = K.rollingStateAt(p, 0.5);
  const end = K.rollingStateAt(p, 99);
  ok(!mid.finished && mid.s > 0, "ara konum");
  ok(end.finished && end.s === 4, "varışta s = L");
}

/* ── 2. Patenci: L korunumu, iç iş = Simpson radyal integral ── */
for (const [i1, w1, i2] of [
  [3.6, 4, 1.2],
  [2, 5, 2],
  [5, 2, 1],
  [4, 3, 3.2],
]) {
  const got = K.skater({ i1, omega1: w1, i2 });
  near(got.L, i1 * w1, 1e-12, "L = I1 ω1");
  near(got.omega2, (i1 * w1) / i2, 1e-12, "ω2 = L/I2");
  near(got.k1, 0.5 * i1 * w1 * w1, 1e-12, "K1");
  near(got.k2, 0.5 * i2 * got.omega2 * got.omega2, 1e-12, "K2");
  near(got.workInternal, got.k2 - got.k1, 1e-12, "W = K2 − K1");
  near(got.workIntegral, got.workInternal, 1e-6, "Simpson ≈ W_iç");
  near(got.L, i2 * got.omega2, 1e-12, "L son = I2 ω2");
}

{
  const d = K.skater();
  near(d.omega2, 12, 1e-12, "varsayılan ω2");
  near(d.L, 14.4, 1e-12, "varsayılan L");
  near(d.k1, 28.8, 1e-12, "varsayılan K1");
  near(d.k2, 86.4, 1e-12, "varsayılan K2");
  near(d.workInternal, 57.6, 1e-12, "varsayılan W");
  near(d.ratio, 3, 1e-12, "I1/I2 = 3");
}

{
  const profile = K.skaterProfile({ steps: 5 });
  eq(profile.length, 5, "profil 5 adım");
  near(profile[0].L, profile[4].L, 1e-12, "profil boyunca L sabit");
  ok(profile[4].k2 > profile[0].k1 || Math.abs(profile[0].i2 - profile[4].i2) < 1e-12, "I düşerken K artar veya sabit");
}

/* ── 3. Kenetlenme: ω_son, ΔK, sürtünme işi ── */
for (const [i1, w1, i2, w2] of [
  [2, 10, 3, -5],
  [1, 8, 1, -8],
  [2.5, 4, 2.5, 4],
  [2, 6, 3, -4],
]) {
  const got = K.clutch({ i1, omega1: w1, i2, omega2: w2 });
  const L = i1 * w1 + i2 * w2;
  const iTot = i1 + i2;
  const wF = L / iTot;
  const kI = 0.5 * i1 * w1 * w1 + 0.5 * i2 * w2 * w2;
  const kF = 0.5 * iTot * wF * wF;
  const heat = kI - kF;
  const muRed = (i1 * i2) / iTot;
  near(got.omegaFinal, wF, 1e-12, "ω_son");
  near(got.LFinal, L, 1e-12, "L korunur");
  near(got.kInitial, kI, 1e-12, "K_ilk");
  near(got.kFinal, kF, 1e-12, "K_son");
  near(got.heatLoss, heat, 1e-12, "ısı");
  near(got.heatLoss, 0.5 * muRed * (w1 - w2) ** 2, 1e-10, "½ μ_red (Δω)²");
  near(got.heatNumeric, got.heatLoss, 2e-3, "τΔθ ≈ ΔK");
  near(got.omegaFinalNumeric, wF, 2e-3, "sayısal ω_son");
}

{
  const d = K.clutch();
  near(d.omegaFinal, 1, 1e-12, "varsayılan ω_son");
  near(d.LFinal, 5, 1e-12, "varsayılan L");
  near(d.kInitial, 137.5, 1e-12, "varsayılan K_ilk");
  near(d.kFinal, 2.5, 1e-12, "varsayılan K_son");
  near(d.heatLoss, 135, 1e-12, "varsayılan ısı");
  near(d.lossFraction, 135 / 137.5, 1e-12, "ısı payı");
}

// Zıt momentum sıfırlanınca durma
{
  const d = K.clutch({ i1: 2, omega1: 6, i2: 3, omega2: -4 });
  near(d.omegaFinal, 0, 1e-12, "ω_son = 0");
  near(d.heatLoss, d.kInitial, 1e-12, "tüm K ısıya");
}

console.log(`G ${SLUG}: ${checks.toLocaleString("tr-TR")} bağımsız çekirdek kontrolü PASS`);

/* ── Tarayıcı ── */
if (!process.argv.includes("--browser")) process.exit(0);

const { chromium } = await import("playwright");
const root = ROOT;
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".m4a": "audio/mp4",
};
const server = createServer((req, res) => {
  const file = join(root, decodeURIComponent(new URL(req.url, "http://localhost").pathname));
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader("Content-Type", MIME[extname(file)] || "application/octet-stream");
  res.end(fs.readFileSync(file));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const beforeBrowser = checks;
let browser;
try {
  browser = await chromium.launch();
  for (const [width, theme] of [
    [390, "light"],
    [1280, "dark"],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.addInitScript((t) => {
      localStorage.setItem("acelya-theme", t);
      localStorage.setItem("acelya-sound-muted", "1");
    }, theme);
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });

    const hasDigest = fs.existsSync(join(root, "shared", "digest", `${SLUG}.js`));
    page.on("response", (r) => {
      if (r.status() >= 400 && (hasDigest || !r.url().endsWith(`/shared/digest/${SLUG}.js`))) {
        errors.push(`${r.status()} ${r.url()}`);
      }
    });

    await page.goto(`http://127.0.0.1:${port}/${SLUG}.html`);

    const setRange = async (sel, val) => {
      await page.locator(sel).evaluate((el, v) => {
        el.value = v;
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }, val);
    };

    // Lab 1
    const rRes = page.locator("#yuvarlanma [data-result]");
    const rInit = await rRes.allTextContents();
    eq(rInit.includes("—"), false, "Lab 1 ilk değerler yüklendi");
    eq(rInit[0], "2,4 m/s²", "Lab 1 varsayılan a");
    eq(rInit[1], "4,38 m/s", "Lab 1 varsayılan v");
    eq(rInit[2], "1,83 s", "Lab 1 varsayılan t");
    eq(rInit[4], "% 71,4 / % 28,6", "Lab 1 enerji payı");
    eq(rInit[5], "0,104", "Lab 1 μ_min");

    await page.locator("#yuvarlanma-body").selectOption("ring");
    {
      const aRing = await rRes.nth(0).textContent();
      near(
        Number(aRing.replace(" m/s²", "").replace(",", ".")),
        (G * Math.sin((20 * Math.PI) / 180)) / 2,
        0.015,
        "Lab 1 halka a≈g sinθ/2",
      );
    }

    await page.locator("#yuvarlanma").getByRole("button", { name: "Başlangıç değerleri" }).click();
    await page.waitForFunction(
      (expected) => [...document.querySelectorAll("#yuvarlanma [data-result]")].every((el, i) => el.textContent === expected[i]),
      rInit,
    );
    checks++;

    await page.locator("#yuvarlanma .lesson-data summary").click();
    eq(await page.locator("#yuvarlanma .lesson-data tbody tr").count(), 4, "Lab 1 veri tablosu 4 satır");
    eq(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1),
      true,
      `Lab 1 açık tablo ${width}px taşmıyor`,
    );
    await page.locator("#yuvarlanma .lesson-data summary").click();

    // Lab 2
    const sRes = page.locator("#korunum [data-result]");
    const sInit = await sRes.allTextContents();
    eq(sInit[0], "14,4 kg·m²/s", "Lab 2 L");
    eq(sInit[1], "12 rad/s", "Lab 2 ω2");
    eq(sInit[2], "28,8 J", "Lab 2 K1");
    eq(sInit[3], "86,4 J", "Lab 2 K2");
    eq(sInit[4], "+57,6 J", "Lab 2 W");
    eq(sInit[5], "3 kat", "Lab 2 oran");

    await setRange("#korunum-i2", "3.6");
    eq(await sRes.nth(1).textContent(), "4 rad/s", "Lab 2 I2=I1 → ω aynı");
    eq(await sRes.nth(4).textContent(), "0 J", "Lab 2 W=0");
    await page.locator("#korunum").getByRole("button", { name: "Başlangıç değerleri" }).click();
    await page.waitForFunction(
      (expected) => [...document.querySelectorAll("#korunum [data-result]")].every((el, i) => el.textContent === expected[i]),
      sInit,
    );
    checks++;

    // Lab 3
    const cRes = page.locator("#kenetlenme [data-result]");
    const cInit = await cRes.allTextContents();
    eq(cInit[0], "+1 rad/s", "Lab 3 ω_son");
    eq(cInit[1], "+5 kg·m²/s", "Lab 3 L");
    eq(cInit[2], "137,5 J", "Lab 3 K_ilk");
    eq(cInit[3], "2,5 J", "Lab 3 K_son");
    eq(cInit[5], "% 98,2", "Lab 3 ısı payı");

    await setRange("#kenetlenme-w2", "-4");
    await setRange("#kenetlenme-w1", "6");
    eq(await cRes.nth(0).textContent(), "0 rad/s", "Lab 3 zıt L → durma");
    await page.locator("#kenetlenme").getByRole("button", { name: "Başlangıç değerleri" }).click();
    await page.waitForFunction(
      (expected) => [...document.querySelectorAll("#kenetlenme [data-result]")].every((el, i) => el.textContent === expected[i]),
      cInit,
    );
    checks++;

    // Atölye
    const ws = page.locator("#yuvarlanma-yarisi-atolyesi");
    await ws.locator("#yarisi-varis").selectOption("halka");
    await ws.locator("#yarisi-enerji").selectOption("silindir");
    await ws.locator("#yarisi-gerekce").fill("   ");
    await ws.locator('button[type="submit"]').click();
    eq(await ws.locator(".workshop-comparison").isHidden(), true, "boşluklu gerekçe reddedildi");

    await ws.locator("#yarisi-gerekce").fill("Halkanın eylemsizliği büyük olduğu için daha hızlı iner sandım.");
    await ws.locator('button[type="submit"]').click();
    eq(await ws.locator(".workshop-comparison").isVisible(), true, "karşılaştırma görünür");
    const wrongText = await ws.locator(".workshop-comparison").innerText();
    ok(wrongText.includes("1,56") || wrongText.includes("1,81") || wrongText.includes("39,24"), "ölçüm değerleri karşılaştırmada var");
    ok(!wrongText.includes("İki tahminin de modelle örtüşüyor"), "yanlış tahminde tam uyum yok");

    await ws.getByRole("button", { name: "Yanıtımı düzenle" }).click();
    await ws.locator("#yarisi-varis").selectOption("silindir");
    await ws.locator("#yarisi-enerji").selectOption("esit");
    await ws.locator("#yarisi-gerekce").fill("Silindirin c değeri daha küçük; toplam enerji m g h ile eşit kalır.");
    await ws.locator('button[type="submit"]').click();
    const rightText = await ws.locator(".workshop-comparison").innerText();
    ok(rightText.includes("İki tahminin de modelle örtüşüyor"), "doğru tahminde tam örtüşme");

    await ws.locator('[data-yuvarlanma-cisim="cylinder"]').click();
    eq(await page.locator("#yuvarlanma-body").inputValue(), "cylinder", "atölye silindir seçti");
    eq(await page.locator("#yuvarlanma-angle").inputValue(), "30", "atölye θ=30");
    eq(await page.locator("#yuvarlanma-length").inputValue(), "4", "atölye L=4");
    ok(
      await page.locator("#yuvarlanma-olcumleri").evaluate((el) => el === document.activeElement),
      "odak ölçümlere taşındı",
    );

    await page.reload();
    await page.locator("#yuvarlanma-yarisi-atolyesi form[data-ready]").waitFor({ state: "attached" });
    eq(await ws.locator(".workshop-comparison").isVisible(), true, "yenilemede kayıtlı karşılaştırma açık");

    eq(errors, [], `${width}px (${theme}): konsol ve sayfa hatası yok`);
    await context.close();
  }
  console.log(`G ${SLUG}: ${checks - beforeBrowser} gerçek tarayıcı ve atölye kontrolü PASS (390 açık, 1280 koyu)`);
} finally {
  if (browser) await browser.close();
  await new Promise((done) => server.close(done));
}
