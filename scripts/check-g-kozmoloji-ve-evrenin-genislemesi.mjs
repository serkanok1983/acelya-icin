#!/usr/bin/env node
// G · kozmoloji-ve-evrenin-genislemesi.html kalıcı denetimi.
// Çekirdek kontrolleri sayfanın kendi formüllerini kopyalamaz:
//   1) Bütün tayf çizgilerinde Δλ/λ₀ sabitliği, çizgi çiftleri dalga boyu oranının genişleme altında değişmezliği ve özel-göreli Doppler karşılaştırması;
//   2) SI 2019 tam sabitlerinden (h, c, k_B) Planck enerji yoğunluğu integralinin (4π/c)∫B_λ dλ sayısal Simpson hesabı ile (1 + z)⁴ Stefan–Boltzmann ölçeklenmesi ve Wien tepesinin sayısal türev kökü;
//   3) Küresel/disk yoğunluk profillerinin ∫4πr²ρ(r)dr hacim integralleri ve v²/r = GM(r)/r² kütleçekimsel merkezcil ivme dengesi;
//   4) --browser bayrağıyla 390 px açık ve 1280 px koyu temada her üç laboratuvar, SVG tayf şeridi, tuval mürekkebi ve kayıtlı tahmin atölyesi denetimleri.
// Kullanım: node scripts/check-g-kozmoloji-ve-evrenin-genislemesi.mjs [--browser]

import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SLUG = "kozmoloji-ve-evrenin-genislemesi";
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

/* ── 0 · Kabuk, biçim ve kaynak kuralları ── */
ok(/<html[^>]*\blang="tr"/u.test(html), "html lang=tr");
ok(/<body class="app-page" data-page="kozmoloji-ve-evrenin-genislemesi">/u.test(html), "body data-page");
const titleMatch = html.match(/<title>([^<]+)<\/title>/u);
ok(Boolean(titleMatch), "title etiketi var");
eq(titleMatch[1], "Kozmoloji ve Evrenin Genişlemesi: Kırmızıya Kayma ve Arka Plan", "tam sayfa başlığı");
ok([...titleMatch[1]].length <= 80, "başlık ≤ 80 karakter");
ok(/name="viewport"[^>]*viewport-fit=cover/u.test(html), "viewport-fit=cover");
ok(/name="description"/u.test(html), "meta description");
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
ok(!/fonts\.googleapis|cdn\.|unpkg|jsdelivr|<script[^>]+src="http/iu.test(html), "dış CDN veya font yok");
ok(!/\p{Extended_Pictographic}/u.test(html), "emoji yok");
ok(!/[\u0300-\u036f\u20d7]/u.test(html), "birleşik harf üstü işaret yok");
ok(!/type="number"/iu.test(html), "type=number yok");
for (const neighbor of [
  "doppler-etkisi.html",
  "kara-cisim-isimasi.html",
  "yildiz-yasam-dongusu.html",
  "gorelilik-uzayzaman.html",
]) {
  ok(html.includes(`href="${neighbor}"`), `komşu bağlantısı: ${neighbor}`);
}
const externalLinks = [...html.matchAll(/href="(https?:\/\/[^"]+)"/gu)].map((m) => m[1]);
ok(externalLinks.length >= 3, "en az 3 dış kaynak bağlantısı");
for (const url of externalLinks) {
  ok(
    url.startsWith("https://science.nasa.gov/") ||
      url.startsWith("https://www.esa.int/") ||
      url.startsWith("https://www.nobelprize.org/"),
    `izinli kaynak ön eki: ${url}`
  );
}

/* ── Çekirdeği yükle ── */
const kernelMatch = html.match(/\/\* KERNEL-BEGIN \*\/([\s\S]+?)\/\* KERNEL-END \*\//u);
ok(Boolean(kernelMatch), "KERNEL-BEGIN / KERNEL-END sınırları var");
const kernelSource = kernelMatch[1];
ok(!/document\.|window\./u.test(kernelSource), "çekirdek DOM nesnelerine dokunmaz");
const K = vm.runInNewContext(`(() => { "use strict"; ${kernelSource} })()`);
eq(Object.isFrozen(K), true, "LessonModel dondurulmuş");
eq(Object.isFrozen(K.SPECTRAL_LINES), true, "SPECTRAL_LINES dondurulmuş");
eq(Object.isFrozen(K.GALAXY_PARAMS), true, "GALAXY_PARAMS dondurulmuş");

/* ── 1 · Tayf çizgilerinin kırmızıya kayması: Δλ/λ₀ sabitliği ── */
{
  near(K.C_KMS, 299792.458, 1e-15, "SI ışık hızı km/s");
  near(K.H0_PLANCK, 67.4, 1e-12, "Planck H₀");
  near(K.H0_LOCAL, 73.0, 1e-12, "yerel uzaklık merdiveni H₀");
  eq(
    Array.from(K.SPECTRAL_LINES, (l) => [l.id, l.restNm]),
    [
      ["ca2k", 393.37],
      ["hbeta", 486.13],
      ["nad", 589.29],
      ["halpha", 656.28],
    ],
    "dört standart tayf çizgisi"
  );

  for (const d of [10, 50, 150, 300, 428.3, 600]) {
    for (const h0 of [65, 67.4, 70, 73, 75]) {
      const res = K.hubble(d, h0);
      const beta = (h0 * d) / 299792.458;
      near(res.z, beta, 1e-14, `z = v/c (d=${d}, H₀=${h0})`);
      near(1 / res.scaleFactor - 1, res.z, 1e-13, `1/a − 1 = z (d=${d})`);

      const firstRatio = (res.lines[0].observedNm - res.lines[0].restNm) / res.lines[0].restNm;
      for (let i = 0; i < res.lines.length; i++) {
        const line = res.lines[i];
        const indepRatio = (line.observedNm - line.restNm) / line.restNm;
        near(indepRatio, firstRatio, 1e-13, `Δλ/λ₀ tüm çizgilerde sabit (${line.name}, d=${d})`);
        near(line.observedNm * res.scaleFactor, line.restNm, 1e-14, `λ_göz · a = λ₀ (${line.name})`);
        if (i > 0) {
          ok(line.deltaNm > res.lines[i - 1].deltaNm, `Δλ dalga boyuyla büyür (${line.name})`);
          near(
            line.observedNm / res.lines[0].observedNm,
            line.restNm / res.lines[0].restNm,
            1e-14,
            `çizgi çifti dalga boyu oranı genişlemede değişmez (${line.name})`
          );
        }
      }

      // Özel göreli tam Doppler z_SR = √((1+β)/(1−β)) − 1 ile düşük z yaklaşımının mertebe kontrolü
      const zRel = Math.sqrt((1 + beta) / (1 - beta)) - 1;
      const relDiff = Math.abs(zRel - res.z) / res.z;
      if (d <= 150) ok(relDiff < 0.02, `d ≤ 150 Mpc için düşük-z yaklaşım farkı < %2 (${relDiff})`);
      else ok(zRel > res.z && relDiff < 0.09, `d ≤ 600 Mpc için düşük-z yaklaşım farkı < %9 (${relDiff})`);
    }
  }

  // Atölye senaryosu bağımsız kontrolü: 400,0 nm -> 440,0 nm => z = 0,10
  const zWorkshop = K.redshiftFromLine(400, 440);
  near(zWorkshop, 0.1, 1e-14, "atölye referans çizgisi z = 0,10");
  const hAlphaWorkshop = K.shiftedLine(656.28, zWorkshop);
  near(hAlphaWorkshop.observedNm, 721.908, 1e-14, "atölye Hα gözlenen 721,908 nm");
  near(hAlphaWorkshop.deltaNm, 65.628, 1e-13, "atölye Hα kayma +65,628 nm");
}

/* ── 2 · CMB: sayısal Planck integrali ∫B_λ dλ ile (1 + z)⁴ ölçeklenmesi ve Wien kökü ── */
{
  const h = 6.62607015e-34;
  const c = 299792458;
  const kB = 1.380649e-23;
  const aRadAnalytical = (8 * Math.PI ** 5 * kB ** 4) / (15 * h ** 3 * c ** 3);

  function simpson(fn, a, b, n = 4000) {
    const step = (b - a) / n;
    let sum = fn(a) + fn(b);
    for (let i = 1; i < n; i++) {
      sum += fn(a + i * step) * (i % 2 === 1 ? 4 : 2);
    }
    return (sum * step) / 3;
  }

  function lnPlanckSpectralRadiance(lamMeters, tempK) {
    const x = (h * c) / (lamMeters * kB * tempK);
    const lnDenom = x > 40 ? x + Math.log1p(-Math.exp(-x)) : Math.log(Math.expm1(x));
    return Math.log(2 * h * c * c) - 5 * Math.log(lamMeters) - lnDenom;
  }

  // u(T) = (4π / c) ∫₀^∞ B_λ(λ, T) dλ = (4π / c) ∫ B_λ(e^u, T) e^u du
  function numericalRadiationEnergyDensity(tempK) {
    const lamMin = (h * c) / (80 * kB * tempK);
    const lamMax = (h * c) / (1e-6 * kB * tempK);
    const uMin = Math.log(lamMin);
    const uMax = Math.log(lamMax);
    const integral = simpson((u) => Math.exp(lnPlanckSpectralRadiance(Math.exp(u), tempK) + u), uMin, uMax, 4000);
    return (4 * Math.PI * integral) / c;
  }

  function bisectWienPeakNm(tempK) {
    let lo = (0.4e-3 / tempK);
    let hi = (6.0e-3 / tempK);
    const slope = (lam) => {
      const eps = 1e-6;
      return lnPlanckSpectralRadiance(lam * (1 + eps), tempK) - lnPlanckSpectralRadiance(lam * (1 - eps), tempK);
    };
    let sLo = slope(lo);
    assert.ok(sLo > 0 && slope(hi) < 0, "Wien tepe aralığı kökü sarar");
    for (let iter = 0; iter < 90; iter++) {
      const mid = 0.5 * (lo + hi);
      const sMid = slope(mid);
      if ((sMid > 0) === (sLo > 0)) {
        lo = mid;
        sLo = sMid;
      } else {
        hi = mid;
      }
    }
    return 0.5 * (lo + hi) * 1e9;
  }

  const u0 = numericalRadiationEnergyDensity(K.T_CMB0);
  near(u0, aRadAnalytical * K.T_CMB0 ** 4, 1e-8, "T₀ için sayısal Planck integrali = a_rad T₀⁴");
  const lam0Peak = bisectWienPeakNm(K.T_CMB0);

  for (const z of [0, 0.1, 0.5, 1, 2, 9, 99, 500, 1090, 1100]) {
    const state = K.cmb(z);
    const uz = numericalRadiationEnergyDensity(state.temperatureK);
    near(uz / u0, state.radiationRatio, 1e-8, `∫Planck dλ oranı = (1+z)⁴ (z=${z})`);

    const peakNm = bisectWienPeakNm(state.temperatureK);
    near(state.lambdaMaxNm, peakNm, 1e-7, `Wien λ_max sayısal tepeyle uyumlu (z=${z})`);
    near(state.lambdaMaxNm / lam0Peak, state.scaleFactor, 1e-7, `λ_max(z)/λ_max(0) = a (z=${z})`);
    near(state.matterRatio * state.scaleFactor ** 3, 1, 1e-13, `eş-hareketli madde korunumu ρ_m a³ = sabit (z=${z})`);
    near(state.radiationRatio / state.matterRatio, 1 + z, 1e-13, `u/ρ_m oranı = 1 + z (z=${z})`);
    near(state.lambdaMaxUm, state.lambdaMaxNm / 1e3, 1e-14, `λ_max µm dönüşümü (z=${z})`);
    near(state.lambdaMaxMm, state.lambdaMaxNm / 1e6, 1e-14, `λ_max mm dönüşümü (z=${z})`);
  }

  // Son saçılma yüzeyi z = 1090 kontrolü
  near(K.cmb(1090).temperatureK, 2973.5205, 1e-12, "z = 1090 için T ≈ 2973,52 K");
  near(K.cmb(0.1).temperatureK, 2.99805, 1e-12, "atölye z = 0,10 için T = 2,99805 K");
}

/* ── 3 · Gökada dönme eğrileri: yoğunluk hacim integrali ve v²/r = GM(r)/r² dengesi ── */
{
  const gmSunKm3S2 = 1.3271244e11; // IAU 2015 nominal (GM)☉ = 1,3271244×10²⁰ m³/s²
  const auMeters = 149597870700;   // IAU 2012 tam astronomik birim
  const kpcKm = ((648000 / Math.PI) * auMeters); // 1000 pc (m) / 1000 (m/km) = 1 pc (m) sayısal olarak km cinsinden 1 kpc
  const gRef = gmSunKm3S2 / kpcKm;
  near(K.G_KPC_MSUN, gRef, 1e-12, "IAU 2015 GM☉ ve IAU 2012 kpc sabitinden G");

  function simpson0(fn, rMax, n = 4000) {
    const h = rMax / n;
    let sum = fn(1e-12) + fn(rMax);
    for (let i = 1; i < n; i++) {
      sum += fn(i * h) * (i % 2 === 1 ? 4 : 2);
    }
    return (sum * h) / 3;
  }

  const { bulgeMass: mb, bulgeScaleKpc: ab, diskMass: md, diskScaleKpc: rd, haloScaleMassPerKpc: mh0, haloCoreKpc: rc } = K.GALAXY_PARAMS;

  for (const r of [1, 2, 5, 10, 15, 20, 25, 30]) {
    // 3B Hernquist şişkinlik yoğunluğu ρ_b(r') = (M_b a_b / 2π) / [r' (r' + a_b)³]
    const bulgeFromDensity = simpson0(
      (rp) => 4 * Math.PI * rp * rp * ((mb * ab) / (2 * Math.PI * rp * (rp + ab) ** 3)),
      r,
      4000
    );
    // Üstel yüzey yoğunluğu Σ(R') = (M_d / 2π R_d²) e^(−R'/R_d) integrali ∫₀ʳ 2π R' Σ(R') dR'
    const diskFromDensity = simpson0(
      (rp) => 2 * Math.PI * rp * ((md / (2 * Math.PI * rd * rd)) * Math.exp(-rp / rd)),
      r,
      4000
    );
    // Sözde-eşsıcaklıklı hale yoğunluğu ρ_h(r') = [M_h0 / (4π r_c²)] / [1 + (r'/r_c)²]
    const unitHaloFromDensity = simpson0(
      (rp) => 4 * Math.PI * rp * rp * ((mh0 / (4 * Math.PI * rc * rc)) / (1 + (rp / rc) ** 2)),
      r,
      4000
    );

    for (const fHalo of [0, 0.5, 1, 1.5, 2]) {
      const g = K.galaxy(r, fHalo);
      near(g.bulgeMass, bulgeFromDensity, 1e-6, `Hernquist hacim integrali (r=${r})`);
      near(g.diskMass, diskFromDensity, 1e-7, `üstel disk integrali (r=${r})`);
      if (fHalo > 0) {
        near(g.haloMass, fHalo * unitHaloFromDensity, 1e-7, `hale hacim integrali (r=${r}, f=${fHalo})`);
      } else {
        eq(g.haloMass, 0, `f_hale = 0 için hale kütlesi sıfır (r=${r})`);
        eq(g.haloFraction, 0, `f_hale = 0 için hale payı sıfır (r=${r})`);
        near(g.totalSpeedKms, g.visibleSpeedKms, 1e-14, `f_hale = 0 için v_toplam = v_görünür (r=${r})`);
      }

      // Merkezcil ivme v²/r = G M(r) / r² kütleçekim alanı dengesi
      const aCentripetalTotal = (g.totalSpeedKms ** 2) / r;
      const gFieldTotal = (gRef * g.totalMass) / (r * r);
      near(aCentripetalTotal, gFieldTotal, 1e-12, `v_toplam²/r = GM_toplam/r² (r=${r}, f=${fHalo})`);

      const aCentripetalVis = (g.visibleSpeedKms ** 2) / r;
      const gFieldVis = (gRef * g.visibleMass) / (r * r);
      near(aCentripetalVis, gFieldVis, 1e-12, `v_görünür²/r = GM_görünür/r² (r=${r})`);

      // Hızların kareleri toplamı: v_toplam² = v_görünür² + v_hale²
      near(
        g.totalSpeedKms ** 2,
        g.visibleSpeedKms ** 2 + g.haloOnlySpeedKms ** 2,
        1e-13,
        `v_toplam² = v_görünür² + v_hale² (r=${r}, f=${fHalo})`
      );
    }
  }

  // Kepler düşüşü vs düz dönme eğrisi kontrolü
  const g6 = K.galaxy(6, 1);
  const g10 = K.galaxy(10, 1);
  const g20 = K.galaxy(20, 1);
  const g30 = K.galaxy(30, 1);
  ok(
    g30.visibleSpeedKms < g20.visibleSpeedKms &&
      g20.visibleSpeedKms < g10.visibleSpeedKms &&
      g10.visibleSpeedKms < g6.visibleSpeedKms,
    "yalnız görünür kütle dış yarıçaplarda Kepler düşüşü gösterir"
  );
  ok(
    Math.abs(g30.totalSpeedKms - g10.totalSpeedKms) / g20.totalSpeedKms < 0.02,
    "standart karanlık madde halesiyle 10–30 kpc arasında dönme eğrisi düzdür (< %2 değişim)"
  );
}

console.log(`G ${SLUG}: ${checks} bağımsız çekirdek kontrolü PASS`);

/* ── 4 · Tarayıcı ve Atölye Denetimleri (--browser) ── */
if (process.argv.includes("--browser")) {
  const { chromium } = await import("playwright");
  const { canvasInk, assertCanvasDrawn } = await import("./lib/canvas-check.mjs");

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

      const activeTheme = (await page.locator("html").getAttribute("data-theme")) ?? "dark";
      eq(activeTheme, theme, `${width}px tema = ${theme}`);

      const checkNoOverflow = async (where) => {
        const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
        ok(fits, `${width}px yatay taşma yok (${where})`);
      };
      await checkNoOverflow("ilk yükleme");

      // Denetim etiketleri, adım ızgarası ve başlangıç okumaları
      const unlabeled = await page.evaluate(() =>
        [...document.querySelectorAll("main input, main select, main textarea")]
          .filter((el) => !el.id || !document.querySelector(`label[for="${el.id}"]`))
          .map((el) => el.name || el.tagName)
      );
      eq(unlabeled, [], `${width}px etiketsiz form denetimi yok`);

      const offStep = await page.evaluate(() =>
        [...document.querySelectorAll('main input[type="range"]')].filter((r) => {
          const val = Number(r.value);
          const min = Number(r.min);
          const step = Number(r.step);
          const idx = (val - min) / step;
          return Math.abs(idx - Math.round(idx)) > 1e-6;
        }).length
      );
      eq(offStep, 0, `${width}px tüm range varsayılanları adım ızgarasında`);

      const allResults = await page.locator("main [data-result]").allTextContents();
      eq(allResults.length, 12, `${width}px toplam 12 okuma kartı`);
      ok(
        allResults.every((t) => t.trim() !== "—" && !/NaN|Infinity|undefined/u.test(t)),
        `${width}px hiçbir okumada yer tutucu veya NaN yok`
      );

      // Üç tuvalin gerçekten çizildiğini doğrula
      for (const sectionId of ["kirmiziya-kayma", "arka-plan", "donme-egrisi"]) {
        const ink = await canvasInk(page, `#${sectionId} canvas`);
        assertCanvasDrawn(ink, { minInk: 350, minDistinct: 3, minSpan: 0.5, label: `${width}px #${sectionId}` });
        checks++;
      }

      // Lab 1 kontrolleri ve SVG tayf şeridi oransallık doğrulaması
      const lab1Results = page.locator("#kirmiziya-kayma [data-result]");
      eq(
        await lab1Results.allTextContents(),
        ["10\u202f500 km/s", "0,035", "0,9662", "679,27 nm (+22,99 nm)"],
        `${width}px Lab 1 varsayılan okumalar`
      );

      const svgCheck = await page.evaluate(() => {
        const rest = [...document.querySelectorAll("#tayf-seridi [data-rest-line]")].map((el) => Number(el.getAttribute("x1")));
        const obs = [...document.querySelectorAll("#tayf-seridi [data-obs-line]")].map((el) => ({
          x: Number(el.getAttribute("x1")),
          nm: Number(el.getAttribute("data-obs-nm")),
        }));
        return { restCount: rest.length, obsCount: obs.length, shiftsPx: obs.map((o, i) => o.x - rest[i]) };
      });
      eq(svgCheck.restCount, 4, `${width}px SVG 4 durgun çizgi`);
      eq(svgCheck.obsCount, 4, `${width}px SVG 4 gözlenen çizgi`);
      ok(
        svgCheck.shiftsPx.every((dx, i, arr) => dx > 0 && (i === 0 || dx > arr[i - 1])),
        `${width}px SVG tayf şeridinde piksel kayması dalga boyuyla artar`
      );

      // Hubble gerilimi uçları: Planck 67,4 ve yerel 73,0
      await page.locator("#kayma-h0").fill("67.4");
      eq(await lab1Results.nth(0).textContent(), "10\u202f110 km/s", `${width}px H₀ = 67,4 hızı`);
      eq(await lab1Results.nth(1).textContent(), "0,0337", `${width}px H₀ = 67,4 z`);
      await page.locator("#kayma-h0").fill("73");
      eq(await lab1Results.nth(0).textContent(), "10\u202f950 km/s", `${width}px H₀ = 73,0 hızı`);
      eq(await lab1Results.nth(1).textContent(), "0,0365", `${width}px H₀ = 73,0 z`);

      await page.locator("#kayma-distance").press("Home");
      eq(await page.locator("#kayma-distance").inputValue(), "10", `${width}px Lab 1 Home tuşu`);
      await page.locator("#kayma-distance").press("End");
      eq(await page.locator("#kayma-distance").inputValue(), "600", `${width}px Lab 1 End tuşu`);
      await page.locator("#kirmiziya-kayma details summary").click();
      ok(await page.locator("#kirmiziya-kayma tbody tr").first().isVisible(), `${width}px Lab 1 tablo açılır`);
      await checkNoOverflow("Lab 1 tablo açık");
      await page.locator("#kirmiziya-kayma button[type='reset']").click();
      await page.waitForTimeout(50);
      eq(await lab1Results.nth(0).textContent(), "10\u202f500 km/s", `${width}px Lab 1 sıfırlama`);

      // Lab 2 kontrolleri (z = 1 varsayılan, z = 0, z = 9, z = 1090 hazır dönemleri)
      const lab2Results = page.locator("#arka-plan [data-result]");
      eq(
        await lab2Results.allTextContents(),
        ["0,5", "5,451 K", "0,532 mm (531,6 µm)", "16 kat · 8 kat"],
        `${width}px Lab 2 varsayılan (z = 1)`
      );
      await page.locator("#cmb-preset").selectOption("0");
      eq(
        await lab2Results.allTextContents(),
        ["1", "2,726 K", "1,063 mm (1063,2 µm)", "1 kat · 1 kat"],
        `${width}px Lab 2 z = 0`
      );
      await page.locator("#cmb-preset").selectOption("9");
      eq(
        await lab2Results.allTextContents(),
        ["0,1", "27,255 K", "106,32 µm", "10\u202f000 kat · 1000 kat"],
        `${width}px Lab 2 z = 9`
      );
      await page.locator("#cmb-preset").selectOption("1090");
      eq(
        await lab2Results.allTextContents(),
        ["9,17 × 10⁻⁴", "2973,52 K", "974,5 nm (0,975 µm)", "1,42 × 10¹² kat · 1,3 × 10⁹ kat"],
        `${width}px Lab 2 z = 1090 yeniden birleşme`
      );
      await page.locator("#cmb-z").fill("50");
      eq(await page.locator("#cmb-preset").inputValue(), "custom", `${width}px sürgü serbest döneme geçer`);
      await page.locator("#arka-plan details summary").click();
      await checkNoOverflow("Lab 2 tablo açık");
      await page.locator("#arka-plan button[type='reset']").click();
      await page.waitForTimeout(50);
      eq(await page.locator("#cmb-preset").inputValue(), "1", `${width}px Lab 2 sıfırlama preset`);
      eq(await lab2Results.nth(0).textContent(), "0,5", `${width}px Lab 2 sıfırlama okuma`);

      // Lab 3 kontrolleri (r = 20 kpc, f_hale = 1 varsayılan; f_hale = 0 Kepler karşılaştırması)
      const lab3Results = page.locator("#donme-egrisi [data-result]");
      eq(
        await lab3Results.allTextContents(),
        ["209,4 km/s", "112,49 km/s", "20,39 × 10¹⁰ M☉", "% 71,1"],
        `${width}px Lab 3 varsayılan (r = 20 kpc, f_hale = 1)`
      );
      await page.locator("#donme-halo").fill("0");
      eq(
        await lab3Results.allTextContents(),
        ["112,49 km/s", "112,49 km/s", "5,88 × 10¹⁰ M☉", "% 0"],
        `${width}px Lab 3 karanlık hale kapalı (f_hale = 0)`
      );
      await page.locator("#donme-radius").press("End");
      eq(await page.locator("#donme-radius").inputValue(), "30", `${width}px Lab 3 r = 30 kpc`);
      await page.locator("#donme-egrisi details summary").click();
      await checkNoOverflow("Lab 3 tablo açık");
      await page.locator("#donme-egrisi button[type='reset']").click();
      await page.waitForTimeout(50);
      eq(await lab3Results.nth(0).textContent(), "209,4 km/s", `${width}px Lab 3 sıfırlama`);

      // Kayıtlı Tahmin Atölyesi (#tayf-kaymasi-atolyesi) uçtan uca denetimi
      await page.getByRole("button", { name: "Ders akışı" }).click();
      const navWorkshop = page.getByRole("link", { name: "Uygulama", exact: true });
      eq(await navWorkshop.getAttribute("href"), "#tayf-kaymasi-atolyesi", `${width}px ders içi Atölye bağı`);
      await navWorkshop.click();
      ok(
        await page.locator("#tayf-kaymasi-baslik").evaluate((el) => el === document.activeElement),
        `${width}px Atölye bağlantısı başlığa odaklanır`
      );

      const trial = page.locator("#tayf-kaymasi-atolyesi");
      const wForm = trial.locator("form");
      const wSubmit = wForm.locator("button[type='submit']");
      const comparison = trial.locator(".workshop-comparison");
      const storageKey = `acelya-atolye-v1:${SLUG}:tayf-kaymasi-atolyesi`;

      // Boş ve yalnızca boşluklu gönderim reddedilmeli
      await wSubmit.click();
      ok(await comparison.isHidden(), `${width}px boş atölye gönderimi engellenir`);
      await wForm.locator("[name='cizgi']").selectOption("sabit");
      await wForm.locator("[name='sicaklik']").selectOption("ayni");
      await wForm.locator("[name='gerekce']").fill("   ");
      await wSubmit.click();
      ok(await comparison.isHidden(), `${width}px boşluklu gerekçe engellenir`);
      eq(await page.evaluate((k) => localStorage.getItem(k), storageKey), null, `${width}px geçersiz yanıt kaydedilmez`);

      // Yanılgılı tahmin -> karşılaştırma ve kalıcılık
      const initialAnswers = {
        cizgi: "sabit",
        sicaklik: "ayni",
        gerekce: "Her çizginin 40 nm kayacağını ve arka planın sabit kalacağını düşündüm.",
      };
      await wForm.locator("[name='gerekce']").fill(initialAnswers.gerekce);
      await wSubmit.click();
      ok(await comparison.isVisible(), `${width}px karşılaştırma görünür`);
      const compText1 = await comparison.innerText();
      ok(/721,91 nm/u.test(compText1) && /\+65,63 nm/u.test(compText1), `${width}px karşılaştırmada 721,91 nm ve +65,63 nm var`);
      ok(/2,998 K/u.test(compText1) && /3,00 K/u.test(compText1), `${width}px karşılaştırmada 2,998 K ve 3,00 K var`);
      ok(!/İki tahminin de modelle örtüşüyor\./u.test(compText1), `${width}px yanılgılı tahminde tam örtüşme mesajı verilmez`);
      await checkNoOverflow("Atölye karşılaştırma açık");

      // Sayfa yenilenince kayıtlı yanıt korunur
      await page.reload({ waitUntil: "load" });
      await comparison.waitFor();
      eq(
        await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), storageKey),
        initialAnswers,
        `${width}px localStorage kaydı yenilemede korunur`
      );

      // Düzenle -> doğru tahminler -> onay mesajı
      await comparison.getByRole("button", { name: "Yanıtımı düzenle" }).click();
      ok(await comparison.isHidden(), `${width}px düzenlemede karşılaştırma gizlenir`);
      await wForm.locator("[name='cizgi']").selectOption("oransal");
      await wForm.locator("[name='sicaklik']").selectOption("yuksek");
      await wForm.locator("[name='gerekce']").fill("Genişleme her dalga boyunu (1 + z) = 1,10 çarpanıyla büyütür; z = 0,10 iken evren daha küçük ve %10 daha sıcaktı.");
      await wSubmit.click();
      ok(
        /İki tahminin de modelle örtüşüyor\./u.test(await comparison.innerText()),
        `${width}px doğru tahminlerde tam örtüşme onayı`
      );

      // Karşılaştırma sonrası eylem düğmeleri: Lab 1 ve Lab 2'yi yapılandırıp odağı taşır
      await trial.locator("[data-kozmoloji-gorunum='tayf']").click();
      eq(await page.locator("#kayma-distance").inputValue(), "428.3", `${width}px atölye düğmesi Lab 1 uzaklığını ayarlar`);
      eq(await page.locator("#kayma-h0").inputValue(), "70", `${width}px atölye düğmesi Lab 1 H₀ ayarlar`);
      const hAlphaRow = page.locator("#kirmiziya-kayma details[open] tbody tr").last();
      eq(
        await hAlphaRow.locator("th, td").allTextContents(),
        ["Hα", "656,28 nm", "721,91 nm", "+65,63 nm", "0,1"],
        `${width}px Lab 1 Hα satırı atölyeyle birebir uyuşur`
      );
      ok(await hAlphaRow.evaluate((el) => el === document.activeElement), `${width}px odak Lab 1 Hα satırına taşınır`);

      await trial.locator("[data-kozmoloji-gorunum='cmb']").click();
      eq(await page.locator("#cmb-z").inputValue(), "0.1", `${width}px atölye düğmesi Lab 2 z = 0,1 ayarlar`);
      eq(await page.locator("#cmb-preset").inputValue(), "0.1", `${width}px atölye düğmesi Lab 2 preset ayarlar`);
      const cmbRow = page.locator("#arka-plan details[open] tbody tr").nth(1);
      ok((await cmbRow.innerText()).includes("2,998 K"), `${width}px Lab 2 z = 0,1 satırı 2,998 K gösterir`);
      ok(await cmbRow.evaluate((el) => el === document.activeElement), `${width}px odak Lab 2 z = 0,1 satırına taşınır`);

      eq(errors, [], `${width}px konsol / sayfa / ağ hatası yok`);
      await context.close();
    }
    console.log(`G ${SLUG}: ${checks - coreChecks} tarayıcı ve atölye kontrolü (390 açık, 1280 koyu) PASS`);
  } finally {
    await browser.close();
    server.close();
  }
}
