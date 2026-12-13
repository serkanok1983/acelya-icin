#!/usr/bin/env node
// G · faz-diyagramlari-ve-hal-degisimleri.html kalıcı denetimi.
// Bağımsız çekirdek denetimleri sayfanın formüllerini kopyalamaz:
//   1) Küçük zaman adımlı kalorimetre integrali (∫P dt = ΔH) ve ters Q(T) ↔ T(Q) enerji korunumu,
//   2) Tam Clapeyron diferansiyel denkleminin dP/dT = ΔH_vap / (T · V_ideal) RK4 sayısal integrali,
//   3) Faz diyagramı üçlü nokta sürekliliği, erime eğimi işaretleri ve bölge / izobar değişmezleri,
//   4) --browser bayrağıyla 390 px açık ve 1280 px koyu temada tüm laboratuvarlar ve kayıtlı tahmin atölyesi.
// Kullanım: node scripts/check-g-faz-diyagramlari-ve-hal-degisimleri.mjs [--browser]

import fs from "node:fs";
import assert from "node:assert/strict";
import vm from "node:vm";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SLUG = "faz-diyagramlari-ve-hal-degisimleri";
const root = fileURLToPath(new URL("../", import.meta.url));
const html = fs.readFileSync(join(root, `${SLUG}.html`), "utf8");
const kernelBody = html.split("/* KERNEL-BEGIN */")[1]?.split("/* KERNEL-END */")[0];
assert(kernelBody, "KERNEL-BEGIN / KERNEL-END sınırları bulunamadı");

const K = vm.runInNewContext(`(() => {${kernelBody}})()`);
let checks = 0;

function ok(cond, label) {
  assert.ok(cond, label);
  checks++;
}
function near(actual, expected, relTol = 1e-9, label = "") {
  const scale = Math.max(1, Math.abs(expected));
  assert.ok(
    Number.isFinite(actual) && Math.abs(actual - expected) <= relTol * scale,
    `${label}: ${actual} ≠ ${expected} (bağıl tol ${relTol})`
  );
  checks++;
}
function absNear(actual, expected, absTol, label = "") {
  assert.ok(
    Number.isFinite(actual) && Math.abs(actual - expected) <= absTol,
    `${label}: ${actual} ≠ ${expected} (±${absTol})`
  );
  checks++;
}

/* ── 0. Kabuk ve biçim kuralları ── */
ok(Object.isFrozen(K), "LessonModel dondurulmuş");
ok(Object.isFrozen(K.CONSTANTS), "CONSTANTS dondurulmuş");
ok(Object.isFrozen(K.CLAUSIUS_SUBSTANCES), "CLAUSIUS_SUBSTANCES dondurulmuş");
ok(Object.isFrozen(K.PHASE_SUBSTANCES), "PHASE_SUBSTANCES dondurulmuş");

const titleMatch = html.match(/<title>([^<]+)<\/title>/u);
ok(Boolean(titleMatch), "<title> mevcut");
ok(
  titleMatch[1] === "Faz Diyagramları ve Hâl Değişimleri: Gizli Isı ve Üçlü Nokta" && titleMatch[1].length <= 80,
  `Başlık biçimi ve uzunluğu (${titleMatch[1].length} ≤ 80)`
);
ok(/<html[^>]*\blang="tr"/u.test(html), 'lang="tr"');
ok(/<body[^>]*\bdata-page="faz-diyagramlari-ve-hal-degisimleri"/u.test(html), "data-page eşleşiyor");
ok(/viewport-fit=cover/u.test(html) && /name="description"/u.test(html), "viewport ve meta description");
for (const asset of [
  "shared/theme.css",
  "shared/lesson-lab.css",
  "shared/workshop-response.css",
  "shared/app.js",
  "shared/lesson-lab.js",
  "shared/workshop-response.js",
]) {
  ok(html.includes(asset), `Ortak dosya yüklü: ${asset}`);
}
ok(!/fonts\.googleapis|cdn\.|<script[^>]+src="https?:/iu.test(html), "Dış yazı tipi veya CDN yok");
ok(!/[\u0300-\u036f\u20d7]/u.test(html), "Birleşik harf üstü işaret yok");
ok(!/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(html), "Emoji yok");
ok(!/type="number"/iu.test(html), 'type="number" yok');

for (const neighbor of [
  "termokimya-ve-hess-yasasi.html",
  "ideal-gaz.html",
  "termodinamik.html",
  "cozeltiler-ve-koligatif-ozellikler.html",
  "onsart.html#temel-kimya",
]) {
  ok(html.includes(`href="${neighbor}"`), `Komşu bağlantısı: ${neighbor}`);
}
for (const src of ["https://webbook.nist.gov/", "https://goldbook.iupac.org/", "https://openstax.org/"]) {
  ok(html.includes(`href="${src}"`), `İzinli kaynak: ${src}`);
}
ok(
  html.includes('id="erime-buharlasma-atolyesi"') &&
    html.includes("data-lesson-workshop") &&
    html.includes('data-faz-deney="isinma"') &&
    html.includes('data-faz-deney="co2"'),
  "Tahmin atölyesi kancaları tam"
);

/* ── 1. Isınma eğrisi: NIST sabitleri, ters Q(T) ↔ T(Q) ve zaman adımlı enerji korunumu ── */
{
  const b100 = K.heatingBounds(100);
  near(b100.qIce, 4180, 1e-12, "100 g buz −20→0 °C ısısı");
  near(b100.qMelt, 33355, 1e-12, "100 g erime gizli ısısı");
  near(b100.qWater, 41840, 1e-12, "100 g sıvı 0→100 °C ısısı");
  near(b100.qBoil, 225700, 1e-12, "100 g kaynama gizli ısısı");
  near(b100.qSteam, 4020, 1e-12, "100 g buhar 100→120 °C ısısı");
  near(b100.qTotal, 309095, 1e-12, "100 g toplam −20→120 °C ısısı");
  near(b100.boilToMeltRatio, 2257 / 333.55, 1e-12, "ΔH_buh / ΔH_erime oranı ≈ 6,77");
  absNear(b100.qMelt / 500, 66.71, 1e-9, "500 W erime süresi 66,71 s");
  absNear(b100.qWater / 500, 83.68, 1e-9, "500 W sıvı ısınma süresi 83,68 s");
  absNear(b100.qBoil / 500, 451.4, 1e-9, "500 W kaynama süresi 451,40 s");

  // Ters fonksiyon Q(T) ve T(Q) + kütle kesri toplamı değişmezi
  for (const m of [50, 100, 240, 500]) {
    const bm = K.heatingBounds(m);
    near(bm.qTotal, (m / 100) * 309095, 1e-12, `Kütle ölçeklenmesi m=${m}`);
    near(bm.boilToMeltRatio, b100.boilToMeltRatio, 1e-15, `Plato oranı kütleden bağımsız m=${m}`);

    for (const p of [100, 500, 1000]) {
      for (const tc of [-20, -13.4, -0.2, 0.2, 18.5, 50, 99.8, 100.2, 112.7, 120, 135]) {
        const q = K.heatForTemp(m, tc);
        const s = K.heatingState(m, p, q);
        absNear(s.tempC, tc, 1e-10, `T(Q(T)) = T (m=${m}, T=${tc})`);
        absNear(s.solidFrac + s.liquidFrac + s.vaporFrac, 1, 1e-12, "Tek faz kütle kesri toplamı = 1");
        near(s.timeS * p, q, 1e-12, "P · t = Q enerji korunumu");
      }
      for (const frac of [0, 0.15, 0.5, 0.82, 1]) {
        const qMeltPt = K.heatForTemp(m, 0, frac);
        const sMelt = K.heatingState(m, p, qMeltPt);
        absNear(sMelt.tempC, 0, 1e-12, "Erime platosu T = 0 °C");
        absNear(sMelt.liquidFrac, frac, 1e-12, `Erime sıvı kesri = ${frac}`);
        absNear(sMelt.solidFrac, 1 - frac, 1e-12, `Erime buz kesri = ${1 - frac}`);
        ok(sMelt.phase === "melting", "Erime faz etiketi");

        const qBoilPt = K.heatForTemp(m, 100, frac);
        const sBoil = K.heatingState(m, p, qBoilPt);
        absNear(sBoil.tempC, 100, 1e-12, "Kaynama platosu T = 100 °C");
        absNear(sBoil.vaporFrac, frac, 1e-12, `Kaynama buhar kesri = ${frac}`);
        absNear(sBoil.liquidFrac, 1 - frac, 1e-12, `Kaynama sıvı kesri = ${1 - frac}`);
        ok(sBoil.phase === "boiling", "Kaynama faz etiketi");
      }
    }
  }

  // Bağımsız küçük zaman adımlı entalpi toplayıcısı ile karşılaştırma
  const dt = 0.25;
  const power = 400;
  const mass = 120;
  let elapsed = 0;
  let enthalpy = 0;
  while (elapsed <= 970) {
    const st = K.heatingState(mass, power, enthalpy);
    // Bağımsız olarak durumdan entalpiyi geri hesapla: H(T, f_erime, f_buhar)
    const hReconstructed =
      st.tempC <= 0
        ? mass * 2.09 * (st.tempC + 20) + mass * 333.55 * st.liquidFrac
        : st.tempC <= 100
        ? mass * (2.09 * 20 + 333.55) + mass * 4.184 * st.tempC + mass * 2257 * st.vaporFrac
        : mass * (2.09 * 20 + 333.55 + 4.184 * 100 + 2257) + mass * 2.01 * (st.tempC - 100);
    absNear(hReconstructed, enthalpy, 1e-7, `Adımlı entalpi korunumu t=${elapsed}`);
    elapsed += dt;
    enthalpy += power * dt;
  }
}

/* ── 2. Clausius–Clapeyron: tam dP/dT = ΔH_vap / (T · V_gaz) diferansiyel denkleminin RK4 integrali ── */
{
  const R = 8.314462618;

  // Bağımsız RK4 çözücüsü: dP/dT = ΔH / (T · (R·T / P)) (kapalı eksponansiyel formülü kullanmaz)
  function integrateClapeyronRK4(t0K, p0KPa, dHVap, targetTK) {
    const nSteps = Math.max(200, Math.ceil(Math.abs(targetTK - t0K) / 0.005));
    const h = (targetTK - t0K) / nSteps;
    const rhs = (t, p) => {
      const vIdealM3 = (R * t) / (p * 1000); // m³/mol (p kPa -> Pa)
      const dPdTPa = dHVap / (t * vIdealM3);
      return dPdTPa / 1000; // kPa/K
    };
    let t = t0K;
    let p = p0KPa;
    for (let i = 0; i < nSteps; i++) {
      const k1 = rhs(t, p);
      const k2 = rhs(t + 0.5 * h, p + 0.5 * h * k1);
      const k3 = rhs(t + 0.5 * h, p + 0.5 * h * k2);
      const k4 = rhs(t + h, p + h * k3);
      p += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      t += h;
    }
    return p;
  }

  const refSpecs = [
    ["water", 373.15, 101.325, 40650],
    ["ethanol", 351.5, 101.325, 38560],
  ];

  for (const [key, t0K, p0KPa, dHVap] of refSpecs) {
    for (const tc of [10, 25, 50, 70, 78.35, 90, 100, 115, 125]) {
      const pRK4 = integrateClapeyronRK4(t0K, p0KPa, dHVap, tc + 273.15);
      const vp = K.vaporPressure(key, tc);
      near(vp.pressureKPa, pRK4, 1e-9, `${key} T=${tc} °C RK4 Clapeyron uyumu`);

      // Sonlu fark türevi ile dP/dT kontrolü
      const eps = 1e-4;
      const fdSlope = (K.vaporPressure(key, tc + eps).pressureKPa - K.vaporPressure(key, tc - eps).pressureKPa) / (2 * eps);
      near(vp.slopeKPaPerK, fdSlope, 1e-7, `${key} T=${tc} °C dP/dT sonlu fark`);

      // Ters dönüşüm: boilingPoint(vaporPressure(T)) = T
      const bp = K.boilingPoint(key, vp.pressureKPa);
      absNear(bp.tempC, tc, 1e-10, `${key} T_boil(P_vap(T)) = T`);
    }

    for (const pExt of [20, 33, 80, 91, 101.325, 150, 170, 200]) {
      const bp = K.boilingPoint(key, pExt);
      const vpBack = K.vaporPressure(key, bp.tempC);
      near(vpBack.pressureKPa, pExt, 1e-11, `${key} P_vap(T_boil(${pExt})) = P`);
    }
  }

  // Referans fiziksel noktalar
  absNear(K.boilingPoint("water", 101.325).tempC, 100, 1e-12, "Su 1 atm’de 100 °C");
  absNear(K.boilingPoint("ethanol", 101.325).tempC, 78.35, 1e-12, "Etanol 1 atm’de 78,35 °C");
  absNear(K.boilingPoint("water", 80).tempC, 93.39, 0.01, "Erzurum (~80 kPa) su kaynama ~93,39 °C");
  absNear(K.boilingPoint("water", 33).tempC, 70.57, 0.01, "Everest (~33 kPa) su kaynama ~70,57 °C");
  absNear(K.boilingPoint("water", 200).tempC, 120.43, 0.01, "200 kPa su kaynama ~120,43 °C");

  // Her basınçta etanol sudan daha düşük sıcaklıkta kaynar
  for (const pExt of [20, 50, 80, 101.325, 150, 200]) {
    ok(K.boilingPoint("ethanol", pExt).tempC < K.boilingPoint("water", pExt).tempC, `P=${pExt}: T_etanol < T_su`);
  }
}

/* ── 3. H₂O ve CO₂ faz diyagramları: üçlü nokta kesişimi, eğim işaretleri ve bölge değişmezleri ── */
{
  // NIST / IUPAC çapa noktaları ve üç eğrinin üçlü noktada kesişmesi
  absNear(K.sublimationPressure("H2O", 0.01), 0.611657, 1e-12, "H₂O üçlü nokta süblimleşme basıncı");
  absNear(K.saturationPressure("H2O", 0.01), 0.611657, 1e-12, "H₂O üçlü nokta doygunluk basıncı");
  absNear(K.meltingPressure("H2O", 0.01), 0.611657, 1e-12, "H₂O üçlü nokta erime basıncı");
  absNear(K.saturationPressure("H2O", 100), 101.325, 1e-9, "H₂O 100 °C’de tam 101,325 kPa");
  absNear(K.saturationPressure("H2O", 373.95), 22064, 1e-7, "H₂O kritik nokta 22 064 kPa");

  absNear(K.sublimationPressure("CO2", -78.5), 101.325, 1e-9, "CO₂ 1 atm süblimleşme −78,5 °C");
  absNear(K.sublimationTemp("CO2", 101.325), -78.5, 1e-9, "CO₂ 1 atm T_sub = −78,5 °C");
  absNear(K.sublimationPressure("CO2", -56.56), 518, 1e-9, "CO₂ üçlü nokta süblimleşme 518 kPa");
  absNear(K.saturationPressure("CO2", -56.56), 518, 1e-9, "CO₂ üçlü nokta doygunluk 518 kPa");
  absNear(K.meltingPressure("CO2", -56.56), 518, 1e-9, "CO₂ üçlü nokta erime 518 kPa");
  absNear(K.saturationPressure("CO2", 0), 3485, 1e-7, "CO₂ 0 °C doygunluk 3485 kPa");
  absNear(K.saturationPressure("CO2", 30.98), 7377, 1e-7, "CO₂ kritik nokta 7377 kPa");

  // Erime eğrisi eğim işaretleri: H₂O negatif, CO₂ pozitif
  ok(K.meltingTemp("H2O", 10000) < K.meltingTemp("H2O", 101.325), "H₂O yüksek basınçta erime noktası düşer (dP/dT < 0)");
  ok(K.meltingTemp("H2O", 101.325) < 0.01, "H₂O 1 atm’de T_erime < 0,01 °C");
  ok(K.meltingTemp("CO2", 5000) > K.meltingTemp("CO2", 518), "CO₂ yüksek basınçta erime noktası yükselir (dP/dT > 0)");

  // Bölge sınırı değişmezleri
  for (const [sub, pBelow, pMid, pSuper] of [
    ["H2O", 0.2, 101.325, 25000],
    ["CO2", 101.325, 1000, 9000],
  ]) {
    // Üçlü nokta altında hiçbir sıcaklıkta sıvı faz oluşmaz
    const tSub = K.sublimationTemp(sub, pBelow);
    ok(K.phasePoint(sub, tSub - 0.5, pBelow).phase === "solid", `${sub} P<P_tp T<T_sub katı`);
    ok(K.phasePoint(sub, tSub + 0.5, pBelow).phase === "gas", `${sub} P<P_tp T>T_sub gaz`);
    for (let t = -90; t <= 150; t += 5) {
      ok(K.phasePoint(sub, t, pBelow).phase !== "liquid", `${sub} P<P_tp T=${t} sıvı olamaz`);
    }

    // Üçlü nokta ile kritik nokta arasında katı -> sıvı -> gaz sırası
    const tMelt = K.meltingTemp(sub, pMid);
    const tBoil = K.boilingCurveTemp(sub, pMid);
    ok(tMelt < tBoil, `${sub} P=${pMid}: T_erime (${tMelt}) < T_kaynama (${tBoil})`);
    ok(K.phasePoint(sub, tMelt - 0.5, pMid).phase === "solid", `${sub} P=${pMid} katı bölgesi`);
    ok(K.phasePoint(sub, 0.5 * (tMelt + tBoil), pMid).phase === "liquid", `${sub} P=${pMid} sıvı bölgesi`);
    ok(K.phasePoint(sub, tBoil + 0.5, pMid).phase === "gas", `${sub} P=${pMid} gaz bölgesi`);

    // Kritik nokta üstünde süperkritik akışkan
    const tCrit = K.PHASE_SUBSTANCES[sub].critTC;
    ok(K.phasePoint(sub, tCrit + 5, pSuper).phase === "supercritical", `${sub} T>T_kr, P>P_kr süperkritik`);
  }

  // İzobarik −80 → +40 °C ısıtma yolu değişmezleri
  const co2AtmPath = K.isobarPath("CO2", 101.325, -80, 40);
  ok(!co2AtmPath.liquidAppears && co2AtmPath.transitions.length === 1 && co2AtmPath.transitions[0].type === "sublimation", "CO₂ 1 atm’de doğrudan süblimleşir");
  absNear(co2AtmPath.transitions[0].tempC, -78.5, 1e-9, "CO₂ 1 atm süblimleşme geçişi −78,5 °C");

  const co2HighPath = K.isobarPath("CO2", 1000, -80, 40);
  ok(co2HighPath.liquidAppears && co2HighPath.transitions.length === 2, "CO₂ 1000 kPa’da önce erir sonra kaynar");

  const h2oAtmPath = K.isobarPath("H2O", 101.325, -80, 40);
  ok(h2oAtmPath.liquidAppears && h2oAtmPath.transitions.length === 1 && h2oAtmPath.transitions[0].type === "melting", "H₂O 1 atm −80→+40 °C yolunda 0 °C’de erir");

  const h2oVacPath = K.isobarPath("H2O", 0.2, -80, 40);
  ok(!h2oVacPath.liquidAppears && h2oVacPath.transitions[0].type === "sublimation", "H₂O 0,20 kPa vakumda doğrudan süblimleşir");

  // Geçersiz girdi hataları
  for (const bad of [
    () => K.heatingBounds(0),
    () => K.heatingState(100, 0, 50),
    () => K.heatingState(100, 500, -1),
    () => K.vaporPressure("mercury", 20),
    () => K.boilingPoint("water", 0),
    () => K.phasePoint("H2O", 20, -10),
    () => K.sublimationTemp("CO2", 600),
  ]) {
    assert.throws(bad, { name: "RangeError" });
    checks++;
  }
}

console.log(`G ${SLUG}: ${checks} bağımsız çekirdek kontrolü PASS`);

/* ── 4. Tarayıcı denetimleri (390 px açık, 1280 px koyu + tahmin atölyesi) ── */
if (process.argv.includes("--browser")) {
  const { chromium } = await import("playwright");
  const mime = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".m4a": "audio/mp4",
    ".webmanifest": "application/manifest+json",
  };
  const server = createServer((req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const file = join(root, urlPath === "/" ? "index.html" : urlPath);
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { "Content-Type": mime[extname(file)] || "application/octet-stream" });
    res.end(fs.readFileSync(file));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const hasDigest = fs.existsSync(join(root, "shared", "digest", `${SLUG}.js`));

  const browser = await chromium.launch();
  const beforeBrowser = checks;
  try {
    for (const [theme, width] of [
      ["light", 390],
      ["dark", 1280],
    ]) {
      const ctx = await browser.newContext({
        viewport: { width, height: 860 },
        locale: "tr-TR",
        reducedMotion: "reduce",
        serviceWorkers: "block",
      });
      await ctx.addInitScript((t) => {
        localStorage.setItem("acelya-theme", t);
        localStorage.setItem("acelya-sound-muted", "1");
      }, theme);

      const page = await ctx.newPage();
      page.setDefaultTimeout(15000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error" && !/Failed to load resource/u.test(m.text())) errors.push(m.text());
      });
      page.on("response", (r) => {
        if (r.status() >= 400 && (hasDigest || !r.url().endsWith(`/shared/digest/${SLUG}.js`))) {
          errors.push(`${r.status()} ${r.url()}`);
        }
      });

      await page.goto(`${base}/${SLUG}.html`);

      // Etiket, adım ızgarası, yatay taşma ve tuval çizimi kontrolleri
      const unlabeled = await page.evaluate(() =>
        [...document.querySelectorAll("main input, main select, main textarea")]
          .filter((el) => !el.labels?.length && !el.getAttribute("aria-label"))
          .map((el) => el.id || el.name)
      );
      assert.deepEqual(unlabeled, [], `${width}px etiketsiz form denetimleri`);
      checks++;

      const onStepGrid = () =>
        page.evaluate(() =>
          [...document.querySelectorAll('main input[type="range"]')].every((r) => {
            const q = (+r.value - +r.min) / +r.step;
            return Math.abs(q - Math.round(q)) < 1e-6;
          })
        );
      ok(await onStepGrid(), `${width}px tüm sürgüler adım ızgarasında`);
      ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px yatay taşma yok`);
      ok(
        await page.evaluate(
          () => Object.isFrozen(window.LessonModel) && !Object.getOwnPropertyDescriptor(window, "LessonModel").writable
        ),
        `${width}px window.LessonModel salt okunur ve dondurulmuş`
      );
      ok(
        await page.evaluate(() =>
          [...document.querySelectorAll("main canvas")].every((c) => {
            const g = c.getContext("2d");
            const data = g.getImageData(0, 0, c.width, c.height).data;
            const palette = new Set();
            for (let i = 0; i < data.length; i += 16) {
              palette.add(`${data[i]},${data[i + 1]},${data[i + 2]}`);
              if (palette.size > 12) return true;
            }
            return false;
          })
        ),
        `${width}px üç tuval de çizildi`
      );

      const setRange = (selector, val) =>
        page.locator(selector).evaluate((el, v) => {
          el.value = String(v);
          el.dispatchEvent(new Event("input", { bubbles: true }));
        }, val);

      // Lab 1 (#isinma) varsayılan ve etkileşimler
      const isinmaRes = page.locator("#isinma [data-result]");
      const isinmaInit = await isinmaRes.allTextContents();
      ok(isinmaInit[0].includes("100 °C (373,15 K)"), "Lab 1 varsayılan sıcaklık");
      ok(isinmaInit[1] === "300 s", "Lab 1 varsayılan süre 300 s");
      ok(isinmaInit[2].includes("kaynama"), "Lab 1 varsayılan kaynama platosu");
      ok(isinmaInit[3].includes("68,7") && isinmaInit[3].includes("31,3"), "Lab 1 varsayılan kütle payları");
      ok(isinmaInit[4].includes("33,36 kJ") && isinmaInit[4].includes("66,71 s"), "Lab 1 erime platosu okuması");
      ok(isinmaInit[5].includes("225,7 kJ") && isinmaInit[5].includes("451,4 s") && isinmaInit[5].includes("6,77 kat"), "Lab 1 kaynama platosu okuması");

      await setRange("#isinma-heat", 0);
      ok((await isinmaRes.nth(0).textContent()).includes("−20 °C"), "Lab 1 Q=0 buz −20 °C");
      await setRange("#isinma-heat", 20);
      ok((await isinmaRes.nth(0).textContent()).startsWith("0 °C") && (await isinmaRes.nth(2).textContent()).includes("erime"), "Lab 1 Q=20 kJ erime platosu");
      await setRange("#isinma-heat", 310);
      ok((await isinmaRes.nth(2).textContent()).includes("buharı"), "Lab 1 Q=310 kJ kızgın buhar");
      await setRange("#isinma-mass", 250);
      ok((await page.locator("#isinma-heat").getAttribute("max")) === "775", "Lab 1 250 g üst ısı sınırı 775 kJ");
      await page.locator("#isinma button[type=reset]").click();
      await page.waitForFunction((expected) => {
        const vals = [...document.querySelectorAll("#isinma [data-result]")].map((el) => el.textContent);
        return vals.every((v, i) => v === expected[i]);
      }, isinmaInit);
      assert.deepEqual(await isinmaRes.allTextContents(), isinmaInit, "Lab 1 sıfırlama");
      checks++;

      // Lab 2 (#clausius) varsayılan ve etkileşimler
      const clRes = page.locator("#clausius [data-result]");
      const clInit = await clRes.allTextContents();
      ok(clInit[0] === "93,39 °C" && clInit[1] === "366,54 K", "Lab 2 Erzurum 80 kPa kaynama noktası");
      ok(clInit[2] === "−6,61 K", "Lab 2 1 atm’e göre kayma");
      ok(clInit[3].includes("70,64 kPa"), "Lab 2 90 °C buhar basıncı");
      ok(clInit[4].includes("Kaynama altı"), "Lab 2 90 °C < 93,39 °C durumu");

      await setRange("#clausius-pressure", 33);
      ok((await clRes.nth(0).textContent()) === "70,57 °C", "Lab 2 Everest 33 kPa 70,57 °C");
      await setRange("#clausius-pressure", 200);
      ok((await clRes.nth(0).textContent()) === "120,43 °C", "Lab 2 200 kPa düdüklü tencere 120,43 °C");
      await page.locator("#clausius-substance").selectOption("ethanol");
      ok((await clRes.nth(0).textContent()) === "97,45 °C", "Lab 2 200 kPa etanol 97,45 °C");
      await page.locator("#clausius button[type=reset]").click();
      await page.waitForFunction(() => document.querySelector("#clausius [data-result]").textContent === "93,39 °C");
      assert.deepEqual(await clRes.allTextContents(), clInit, "Lab 2 sıfırlama");
      checks++;

      // Lab 3 (#faz-haritasi) varsayılan ve etkileşimler
      const fazRes = page.locator("#faz-haritasi [data-result]");
      const fazInit = await fazRes.allTextContents();
      ok(fazInit[0].startsWith("Sıvı"), "Lab 3 H₂O 20 °C 1 atm Sıvı");
      ok(fazInit[1].includes("0,01 °C") && fazInit[1].includes("0,612 kPa"), "Lab 3 H₂O üçlü nokta");
      ok(fazInit[2].includes("373,95 °C") && fazInit[2].includes("22\u202f064 kPa"), "Lab 3 H₂O kritik nokta");
      ok(fazInit[3].includes("−13\u202f463 kPa/K") && fazInit[3].includes("negatif"), "Lab 3 H₂O negatif erime eğimi");

      await page.locator("#faz-substance").selectOption("CO2");
      ok((await fazRes.nth(1).textContent()).includes("−56,56 °C") && (await fazRes.nth(1).textContent()).includes("518 kPa"), "Lab 3 CO₂ üçlü nokta");
      ok((await fazRes.nth(4).textContent()).includes("Süblimleşme −78,5 °C"), "Lab 3 CO₂ 1 atm süblimleşme");
      await page.locator("#faz-preset").selectOption("yuksek-co2");
      await setRange("#faz-temp", -50);
      ok((await fazRes.nth(0).textContent()).startsWith("Sıvı"), "Lab 3 CO₂ 1000 kPa −50 °C Sıvı CO₂");
      await page.locator("#faz-preset").selectOption("super-co2");
      await setRange("#faz-temp", 40);
      ok((await fazRes.nth(0).textContent()).startsWith("Süperkritik akışkan"), "Lab 3 CO₂ 9000 kPa 40 °C Süperkritik");
      await page.locator("#faz-haritasi button[type=reset]").click();
      await page.waitForFunction(() => document.querySelector("#faz-haritasi [data-result]").textContent.startsWith("Sıvı (20 °C"));
      assert.deepEqual(await fazRes.allTextContents(), fazInit, "Lab 3 sıfırlama");
      checks++;

      // Tüm veri tablolarını açıp yatay taşma olmadığını doğrula
      for (const summary of await page.locator(".lesson-data summary").all()) {
        await summary.click();
      }
      ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px tablolar açıkken taşma yok`);

      // Kayıtlı tahmin atölyesi (#erime-buharlasma-atolyesi) tam akış
      const trial = page.locator("#erime-buharlasma-atolyesi");
      const wForm = trial.locator("form");
      const submit = wForm.locator("button[type=submit]");
      const comparison = trial.locator(".workshop-comparison");
      const storageKey = `acelya-atolye-v1:${SLUG}:erime-buharlasma-atolyesi`;

      await page.getByRole("button", { name: "Ders akışı" }).click();
      const navLink = page.getByRole("link", { name: "Uygulama", exact: true });
      await navLink.waitFor();
      assert.equal(await navLink.getAttribute("href"), "#erime-buharlasma-atolyesi");
      await navLink.click();
      ok(await trial.locator("h2").evaluate((el) => el === document.activeElement), "Atölye bağlantısı başlığa odaklanır");

      // Geçersiz (boşluk) gönderim reddedilir
      await wForm.locator("[name=sure]").selectOption("yakin");
      await wForm.locator("[name=co2]").selectOption("eri");
      await wForm.locator("[name=gerekce]").fill("   ");
      await submit.click();
      ok(await comparison.isHidden(), "Boş gerekçe ile karşılaştırma açılmaz");
      assert.equal(await page.evaluate((k) => localStorage.getItem(k), storageKey), null);
      checks++;

      // İlk tahmin kaydı ve yenilemede kalıcılık
      await wForm.locator("[name=gerekce]").fill("Buzun kristal örgüsünü çözmenin de çok enerji istediğini düşündüm.");
      await submit.click();
      ok(await comparison.isVisible(), "Karşılaştırma görünür");
      const compText1 = await comparison.innerText();
      for (const pat of [/33\u202f355 J \(66,71 s\)/u, /41\u202f840 J \(83,68 s\)/u, /225\u202f700 J \(451,40 s/u, /6,77 katı/u, /518 kPa/u, /−78,5 °C/u]) {
        assert.match(compText1, pat);
        checks++;
      }

      await page.reload();
      await comparison.waitFor();
      ok(await comparison.isVisible(), "Sayfa yenilenince kayıtlı karşılaştırma korunur");

      // Düzenle -> doğru tahminlerle karşılaştırma
      await comparison.getByRole("button", { name: "Yanıtımı düzenle" }).click();
      ok(await comparison.isHidden(), "Düzenleme modunda karşılaştırma gizlenir");
      await wForm.locator("[name=sure]").selectOption("kaynama-uzun");
      await wForm.locator("[name=co2]").selectOption("sublim");
      await wForm.locator("[name=gerekce]").fill("Buharlaşmada moleküller tamamen ayrılır; CO₂ üçlü noktası 518 kPa > 1 atm olduğundan süblimleşir.");
      await submit.click();
      assert.match(await comparison.innerText(), /İki tahminin de modelle örtüşüyor\./u);
      checks++;

      // Atölye sonrası eylem düğmeleri ve odak aktarımı
      await trial.locator('[data-faz-deney="isinma"]').press("Enter");
      assert.equal(await page.locator("#isinma-mass").inputValue(), "100");
      assert.equal(await page.locator("#isinma-power").inputValue(), "500");
      assert.equal(await page.locator("#isinma-heat").inputValue(), "190");
      ok(await page.locator("#isinma-olcumleri").evaluate((el) => el === document.activeElement), "Isınma deneyi düğmesi odağı taşır");
      ok(await onStepGrid(), "Atölye eyleminden sonra sürgüler adım ızgarasında kalır");

      await trial.locator('[data-faz-deney="co2"]').press("Enter");
      assert.equal(await page.locator("#faz-substance").inputValue(), "CO2");
      assert.equal(await page.locator("#faz-preset").inputValue(), "atm");
      assert.equal(await page.locator("#faz-temp").inputValue(), "-60");
      ok(await page.locator("#faz-olcumleri").evaluate((el) => el === document.activeElement), "CO₂ deneyi düğmesi odağı taşır");

      assert.deepEqual(errors, [], `${width}px konsol / sayfa hatası yok`);
      checks++;
      await ctx.close();
    }
    console.log(`G ${SLUG}: ${checks - beforeBrowser} kalıcı tarayıcı kontrolü (390 px açık, 1280 px koyu + atölye) PASS`);
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
}
