// Kalıcı denetim: kromatografi-ve-ayirma-yontemleri.html
// Çekirdek (window.LessonModel) sayfanın formüllerini kopyalamayan bağımsız referanslarla sınanır:
// Simpson kuralıyla Gauss pik alanı, birinci moment ve ikinci merkezi moment (σ_t² = t_R² / N),
// büküm noktası teğetlerinden taban genişliği W = 4σ_t, ikiye bölmeyle yarı yükseklik genişliği (FWHM),
// iki-pik IUPAC çözünürlüğü 2(t_R2 − t_R1)/(W₁ + W₂) ile Purnell denklemi arasındaki tam cebirsel oran,
// TLC fazlar arası mol korunumu ve R_f sınırları; `--browser` ile 390 px açık ve 1280 px koyu arayüz + atölye denetimi.
import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import { canvasInk, assertCanvasDrawn } from "./lib/canvas-check.mjs";

const SLUG = "kromatografi-ve-ayirma-yontemleri";
const html = fs.readFileSync(new URL(`../${SLUG}.html`, import.meta.url), "utf8");
const source = html.split("/* KERNEL-BEGIN */")[1]?.split("/* KERNEL-END */")[0];
assert(source, "KERNEL sınırları gerekli");

const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context);
const K = context.window.LessonModel;

let checks = 0;
const ok = (cond, msg) => {
  assert(cond, msg);
  checks++;
};
const near = (a, b, tol = 1e-9, msg = "") => {
  assert(
    Number.isFinite(a) && Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)),
    `${msg} ${a} ≠ ${b} (tol=${tol})`
  );
  checks++;
};
const nearAbs = (a, b, tol = 1e-9, msg = "") => {
  assert(
    Number.isFinite(a) && Math.abs(a - b) <= tol,
    `${msg} ${a} ≠ ${b} (±${tol})`
  );
  checks++;
};
const eq = (a, b, msg = "") => {
  assert.equal(a, b, `${msg}: ${a} ≠ ${b}`);
  checks++;
};

// Bağımsız Simpson 1/3 sayısal integrali (sayfanın yamuk kuralını kullanmaz)
function simpson(fn, a, b, n = 4000) {
  const steps = n % 2 === 0 ? n : n + 1;
  const h = (b - a) / steps;
  let sum = fn(a) + fn(b);
  for (let i = 1; i < steps; i++) {
    sum += (i % 2 === 1 ? 4 : 2) * fn(a + i * h);
  }
  return (h * sum) / 3;
}

// ── 0 · Kabuk, karakter ve dondurulmuş çekirdek ──
ok(Object.isFrozen(K), "LessonModel dondurulmuş olmalı");
ok(Object.isFrozen(K.ANALYTES) && K.ANALYTES.length === 3, "3 referans TLC analiti dondurulmuş olmalı");
ok(!Object.getOwnPropertyDescriptor(context.window, "LessonModel").writable, "window.LessonModel salt okunur olmalı");
{
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  ok(Boolean(titleMatch) && titleMatch[1].length <= 80, `Başlık ≤ 80 karakter olmalı (${titleMatch?.[1]?.length})`);
  ok(!/[\u0300-\u036f\u20d0-\u20ff]/u.test(html), "Birleşik harf üstü işaret olmamalı");
  ok(!/\p{Extended_Pictographic}/u.test(html), "Emoji olmamalı");
  ok(!/[\u0400-\u04ff]/u.test(html), "Kiril karakteri olmamalı");
  ok(!/<script[^>]+src="https?:/i.test(html) && !/fonts\.googleapis|cdn\./i.test(html), "Dış betik veya CDN olmamalı");
  for (const href of [
    "cozeltiler-ve-koligatif-ozellikler.html",
    "kimyasal-denge-ve-gibbs-enerjisi.html",
    "spektroskopi-beer-lambert.html",
    "organik-kimya-ve-izomeri.html",
    "onsart.html#temel-kimya",
  ]) {
    ok(html.includes(`href="${href}"`), `Komşu bağlantı gerekli: ${href}`);
  }
}

// ── 1 · TLC dağılma dengesi, faz korunumu ve R_f sınırları ──
{
  const def = K.tlcPlate(0.4, 8);
  nearAbs(def.spots[0].k, 0.25, 1e-12, "Varsayılan k_A");
  nearAbs(def.spots[1].k, 1.0, 1e-12, "Varsayılan k_B");
  nearAbs(def.spots[2].k, 3.0, 1e-12, "Varsayılan k_C");
  nearAbs(def.spots[0].rf, 0.8, 1e-12, "Varsayılan R_f,A");
  nearAbs(def.spots[1].rf, 0.5, 1e-12, "Varsayılan R_f,B");
  nearAbs(def.spots[2].rf, 0.25, 1e-12, "Varsayılan R_f,C");
  nearAbs(def.spots[0].distanceCm, 6.4, 1e-12, "Varsayılan z_A");
  nearAbs(def.spots[1].distanceCm, 4.0, 1e-12, "Varsayılan z_B");
  nearAbs(def.spots[2].distanceCm, 2.0, 1e-12, "Varsayılan z_C");
  nearAbs(def.minGapCm, 2.0, 1e-12, "Varsayılan Δz_min");

  for (let pi = 5; pi <= 95; pi += 5) {
    const p = pi / 100;
    for (const zf of [4, 6.5, 8, 10]) {
      const plate = K.tlcPlate(p, zf);
      const [a, b, c] = plate.spots;
      for (const s of plate.spots) {
        ok(s.rf > 0 && s.rf < 1, `0 < R_f < 1 (p=${p})`);
        ok(s.k > 0 && Number.isFinite(s.k), `k > 0 (p=${p})`);
        ok(s.distanceCm > 0 && s.distanceCm < zf, `0 < z < Z_f (p=${p})`);
        // Fazlar arası mol kesri toplamı: x_mobil + x_sabit = 1 ve oran = k
        nearAbs(s.rf + s.stationaryShare, 1, 1e-14, "x_M + x_S = 1");
        near(s.stationaryShare / s.rf, s.k, 1e-12, "n_S / n_M = k");
        // IUPAC ters bağıntı: k = (Z_f − z) / z
        near((zf - s.distanceCm) / s.distanceCm, s.k, 1e-12, "(Z_f − z)/z = k");
        // Düzlemsel yayılma varyans toplamı: σ_z² − σ₀² = H_tlc · z
        nearAbs(s.spotSigmaCm ** 2 - 0.01, 0.02 * s.distanceCm, 1e-14, "TLC leke varyansı");
      }
      // Normal faz polar silika sıralaması: apolar en hızlı, güçlü polar en yavaş
      ok(a.k < b.k && b.k < c.k, `k_A < k_B < k_C (p=${p})`);
      ok(a.rf > b.rf && b.rf > c.rf, `R_f,A > R_f,B > R_f,C (p=${p})`);
      nearAbs(plate.gapAB, a.distanceCm - b.distanceCm, 1e-13, "gapAB");
      nearAbs(plate.gapBC, b.distanceCm - c.distanceCm, 1e-13, "gapBC");
      nearAbs(plate.minGapCm, Math.min(plate.gapAB, plate.gapBC), 1e-13, "minGapCm");
    }
    // Polarite artışıyla R_f kesin artan ve log₁₀(k) eğimi = −m_i
    if (pi < 95) {
      const pNext = (pi + 5) / 100;
      const cur = K.tlcPlate(p, 8).spots;
      const nxt = K.tlcPlate(pNext, 8).spots;
      cur.forEach((s, idx) => {
        ok(nxt[idx].rf > s.rf && nxt[idx].k < s.k, "p arttıkça R_f artar, k düşer");
        const slope = -(Math.log10(nxt[idx].k) - Math.log10(s.k)) / (pNext - p);
        near(slope, K.ANALYTES[idx].slope, 1e-11, "Snyder–Soczewiński log eğimi");
      });
    }
  }
}

// ── 2 · Gauss elüsyon piki: Simpson alanı, 1. ve 2. merkezi moment, büküm teğeti ve FWHM ──
for (const deadTime of [0.5, 1.0, 2.5, 4.0]) {
  for (const [k1, k2] of [[0.5, 1.0], [2.0, 2.5], [3.2, 4.0], [1.5, 6.0], [4.0, 4.0], [5.0, 2.0]]) {
    for (const plates of [200, 625, 1600, 6400, 10000]) {
      const chrom = K.chromatogram(deadTime, k1, k2, plates, 401);
      for (const pk of [chrom.peak1, chrom.peak2]) {
        const lo = Math.max(0, pk.tR - 9 * pk.sigma);
        const hi = pk.tR + 9 * pk.sigma;
        const area = simpson((t) => K.gaussianPeak(t, pk.tR, pk.sigma, 1), lo, hi, 3000);
        const mean = simpson((t) => t * K.gaussianPeak(t, pk.tR, pk.sigma, 1), lo, hi, 3000) / area;
        const variance = simpson(
          (t) => (t - mean) ** 2 * K.gaussianPeak(t, pk.tR, pk.sigma, 1),
          lo,
          hi,
          3000
        ) / area;

        nearAbs(area, 1, 1e-10, `Gauss alanı = 1 (N=${plates})`);
        near(mean, pk.tR, 1e-10, `1. moment = t_R (N=${plates})`);
        near(variance, (pk.tR ** 2) / plates, 1e-8, `2. merkezi moment = t_R²/N (N=${plates})`);
        near(Math.sqrt(variance) * 4, pk.width, 1e-8, "W = 4σ_t");

        // Büküm noktası teğetlerinin taban çizgisi (C=0) kesişimleri arasındaki uzaklık = 4σ_t = W
        const tInflectRight = pk.tR + pk.sigma;
        const tInflectLeft = pk.tR - pk.sigma;
        const eps = pk.sigma * 1e-6;
        const yRight = K.gaussianPeak(tInflectRight, pk.tR, pk.sigma, 1);
        const slopeRight =
          (K.gaussianPeak(tInflectRight + eps, pk.tR, pk.sigma, 1) -
            K.gaussianPeak(tInflectRight - eps, pk.tR, pk.sigma, 1)) /
          (2 * eps);
        const xZeroRight = tInflectRight - yRight / slopeRight;
        const yLeft = K.gaussianPeak(tInflectLeft, pk.tR, pk.sigma, 1);
        const slopeLeft =
          (K.gaussianPeak(tInflectLeft + eps, pk.tR, pk.sigma, 1) -
            K.gaussianPeak(tInflectLeft - eps, pk.tR, pk.sigma, 1)) /
          (2 * eps);
        const xZeroLeft = tInflectLeft - yLeft / slopeLeft;
        near(xZeroRight - xZeroLeft, pk.width, 1e-7, "Büküm teğetleri taban kesişimi = W");

        // İkiye bölmeyle yarı yükseklik genişliği (FWHM) ve N = 8 ln(2) · (t_R / FWHM)²
        const halfMax = 0.5 * pk.height;
        let a = pk.tR, b = pk.tR + 4 * pk.sigma;
        for (let iter = 0; iter < 70; iter++) {
          const mid = 0.5 * (a + b);
          if (K.gaussianPeak(mid, pk.tR, pk.sigma, 1) > halfMax) a = mid;
          else b = mid;
        }
        const fwhmBisect = 2 * (0.5 * (a + b) - pk.tR);
        near(fwhmBisect, pk.fwhm, 1e-11, "FWHM ikiye bölme");
        near(8 * Math.LN2 * (pk.tR / fwhmBisect) ** 2, plates, 1e-9, "N = 5,545 (t_R / w_1/2)²");
      }

      // Çekirdeğin kendi yamuk-kuralı momentleri de kuramsal σ ile örtüşmeli
      near(chrom.moments1.area, 1, 2e-4, "moments1 alan");
      near(chrom.moments2.area, 1, 2e-4, "moments2 alan");
      near(chrom.moments1.sigma, chrom.peak1.sigma, 2e-3, "moments1 σ");
      near(chrom.moments2.sigma, chrom.peak2.sigma, 2e-3, "moments2 σ");

      // k₁ ve k₂ yer değiştirdiğinde çözünürlük simetrik kalmalı
      const swapped = K.chromatogram(deadTime, k2, k1, plates, 101);
      nearAbs(chrom.rsExact, swapped.rsExact, 1e-13, "R_s simetrisi");
      nearAbs(chrom.rsPurnell, swapped.rsPurnell, 1e-13, "Purnell simetrisi");

      if (k1 === k2) {
        eq(chrom.rsExact, 0, "Eşit k iken tam R_s = 0");
        eq(chrom.rsPurnell, 0, "Eşit k iken Purnell R_s = 0");
      }
    }
  }
}

// ── 3 · İki-pik çözünürlük tanımı ↔ Purnell denklemi tam cebirsel köprü ve ölçekleme ──
for (const plates of [400, 625, 1250, 1600, 2500, 6400]) {
  for (const k1 of [0.5, 1.2, 2.0, 3.2, 6.0, 10.0]) {
    for (const alpha of [1.0, 1.02, 1.15, 1.25, 1.5, 2.0]) {
      const p = K.purnell(plates, k1, alpha);
      const chrom = K.chromatogram(p.deadTime, k1, p.k2, plates, 121);

      nearAbs(p.rs, chrom.rsPurnell, 1e-12, "purnell ve chromatogram R_s uyumu");
      nearAbs(p.rsExact, chrom.rsExact, 1e-12, "purnell ve chromatogram tam R_s uyumu");

      // Doğrudan tanım: 2(t_R2 − t_R1)/(W₁ + W₂)
      const directTwoPeak = (2 * (p.tR2 - p.tR1)) / (p.w1 + p.w2);
      nearAbs(p.rsExact, directTwoPeak, 1e-13, "2 Δt_R / (W₁ + W₂)");

      if (alpha === 1.0) {
        eq(p.rs, 0, "α = 1,00 iken Purnell R_s = 0");
        eq(p.rsExact, 0, "α = 1,00 iken tam R_s = 0");
        eq(p.platesForBaseline, Infinity, "α = 1,00 iken gereken plaka sonsuz");
      } else {
        // Tam oran özdeşliği: R_s,tam / R_s,Purnell = 2(1 + k₂) / (2 + k₁ + k₂)
        const exactRatio = (2 * (1 + p.k2)) / (2 + k1 + p.k2);
        near(p.rsExact / p.rs, exactRatio, 1e-12, "R_s,tam / R_s,Purnell tam oranı");
        ok(p.rsExact > p.rs, "α > 1 için W₁ < W₂ olduğundan R_s,tam > R_s,Purnell");

        // Gereken plaka sayısında Purnell R_s tam 1,50 olmalı
        const atTarget = K.purnell(p.platesForBaseline, k1, alpha);
        nearAbs(atTarget.rs, 1.5, 1e-12, "platesForBaseline üzerinde R_s = 1,50");
      }

      // Kolon boyu 2 katına çıkınca R_s √2 katına, t_R2 ise 2 katına çıkar
      const pDouble = K.purnell(2 * plates, k1, alpha);
      nearAbs(pDouble.rs, p.rs * Math.SQRT2, 1e-12, "2N → √2 R_s");
      near(pDouble.tR2 / p.tR2, 2, 1e-12, "2N → 2 t_R2");
      near(pDouble.lengthCm / p.lengthCm, 2, 1e-12, "2N → 2 L");
    }
  }
}

// α → 1⁺ sınırında Purnell yaklaşıklığı tam iki-pik tanımına yakınsar
{
  const nearOne = K.purnell(1600, 2.0, 1.0001);
  near(nearOne.rsExact / nearOne.rs, 1, 1e-4, "α → 1 sınırında iki formül çakışır");
}

// ── 4 · Varsayılan durumlar ve Tahmin Atölyesi referans sayıları ──
{
  // Lab 2 varsayılan: t_M = 1,0 dk, k₁ = 2,0, k₂ = 2,5, N = 1600
  const cDef = K.chromatogram(1.0, 2.0, 2.5, 1600, 241);
  nearAbs(cDef.peak1.tR, 3.0, 1e-12);
  nearAbs(cDef.peak2.tR, 3.5, 1e-12);
  nearAbs(cDef.peak1.sigma, 0.075, 1e-12);
  nearAbs(cDef.peak2.sigma, 0.0875, 1e-12);
  nearAbs(cDef.peak1.width, 0.3, 1e-12);
  nearAbs(cDef.peak2.width, 0.35, 1e-12);
  nearAbs(cDef.rsExact, 20 / 13, 1e-12, "Lab 2 varsayılan tam R_s = 20/13 ≈ 1,54");
  nearAbs(cDef.rsPurnell, 10 / 7, 1e-12, "Lab 2 varsayılan Purnell R_s = 10/7 ≈ 1,43");

  // Lab 3 varsayılan: N = 1600, k₁ = 2,0, α = 1,15
  const pDef = K.purnell(1600, 2.0, 1.15);
  nearAbs(pDef.efficiency, 10, 1e-12);
  nearAbs(pDef.selectivity, 0.15 / 1.15, 1e-12);
  nearAbs(pDef.retention, 2.3 / 3.3, 1e-12);
  nearAbs(pDef.rs, 10 / 11, 1e-12, "Lab 3 varsayılan R_s = 10/11 ≈ 0,91");
  nearAbs(pDef.rsExact, 20 / 21, 1e-12, "Lab 3 varsayılan tam R_s = 20/21 ≈ 0,95");
  nearAbs(pDef.lengthCm, 38.4, 1e-12);
  nearAbs(pDef.tR2, 8.448, 1e-12);
  nearAbs(pDef.platesForBaseline, 4356, 1e-9);
  nearAbs(pDef.timeForBaseline, 22.99968, 1e-9);

  // Atölye senaryoları: N = 625, k₁ = 3,2, α = 1,25
  const wBase = K.purnell(625, 3.2, 1.25);
  nearAbs(wBase.rs, 1.0, 1e-12, "Atölye başlangıç R_s = 1,00");
  nearAbs(wBase.lengthCm, 15.0, 1e-12, "Atölye başlangıç L = 15,0 cm");
  nearAbs(wBase.tR2, 5.0, 1e-12, "Atölye başlangıç t_R2 = 5,00 dk");
  nearAbs(wBase.platesForBaseline, 1406.25, 1e-10, "Atölye 1,50 için N = 1406,25");
  nearAbs(wBase.timeForBaseline, 11.25, 1e-10, "Atölye 1,50 için t_R2 = 11,25 dk");

  const wDoubled = K.purnell(1250, 3.2, 1.25);
  nearAbs(wDoubled.rs, Math.SQRT2, 1e-12, "Atölye 2× kolon R_s = √2");
  nearAbs(wDoubled.tR2, 10.0, 1e-12, "Atölye 2× kolon t_R2 = 10,00 dk");

  const wAchiral = K.purnell(2500, 3.2, 1.0);
  eq(wAchiral.rs, 0, "Atölye akiral α = 1,00 R_s = 0");
  nearAbs(wAchiral.tR2, 16.8, 1e-12, "Atölye akiral 4× kolon t_R2 = 16,80 dk");

  const wSelective = K.purnell(625, 3.2, 1.5);
  nearAbs(wSelective.rs, (6.25 * (1 / 3) * 4.8) / 5.8, 1e-12, "Atölye α = 1,50 R_s ≈ 1,72");
  nearAbs(wSelective.tR2, 5.8, 1e-12, "Atölye α = 1,50 t_R2 = 5,80 dk");
}

// Hatalı girdi koruması
for (const bad of [
  () => K.tlcPlate(0, 8),
  () => K.tlcPlate(1, 8),
  () => K.tlcPlate(0.4, 0),
  () => K.elutionPeak(0, 2, 1000),
  () => K.elutionPeak(1, -0.1, 1000),
  () => K.chromatogram(1, 2, 3, 5),
  () => K.purnell(1600, 2, 0.99),
  () => K.purnell(0, 2, 1.2),
  () => K.purnell(1600, 0, 1.2),
  () => K.numericalMoments([0, 1], [1, 1]),
]) {
  assert.throws(bad);
  checks++;
}

console.log(`G ${SLUG}: ${checks.toLocaleString("tr-TR")} bağımsız çekirdek kontrolü PASS`);

if (process.argv.includes("--browser")) {
  const { createRequire } = await import("node:module");
  const { createServer } = await import("node:http");
  const { join, extname } = await import("node:path");
  const { fileURLToPath } = await import("node:url");

  const root = fileURLToPath(new URL("../", import.meta.url));
  const { chromium } = createRequire(join(root, "package.json"))("playwright");

  const MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
  };

  const server = createServer((req, res) => {
    const file = join(root, decodeURIComponent(new URL(req.url, "http://localhost").pathname));
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.setHeader("Content-Type", MIME[extname(file)] || "application/octet-stream");
    res.end(fs.readFileSync(file));
  });

  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  let browser;
  const before = checks;

  try {
    browser = await chromium.launch();
    for (const [theme, width, height] of [["light", 390, 900], ["dark", 1280, 900]]) {
      const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, locale: "tr-TR" });
      await ctx.addInitScript((t) => {
        localStorage.setItem("acelya-theme", t);
        localStorage.setItem("acelya-sound-muted", "1");
      }, theme);

      const page = await ctx.newPage();
      page.setDefaultTimeout(10000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text());
      });

      await page.goto(`http://127.0.0.1:${server.address().port}/${SLUG}.html`, { waitUntil: "load" });
      await page.waitForTimeout(150);

      const read = (id) => page.locator("#" + id).textContent();
      const setRange = (id, v) =>
        page.locator("#" + id).evaluate((el, val) => {
          el.value = String(val);
          el.dispatchEvent(new Event("input", { bubbles: true }));
        }, v);
      const has = async (id, text) => {
        const val = await read(id);
        assert(val.includes(text), `[${theme} ${width}] #${id}: "${val}" içinde "${text}" yok`);
        checks++;
      };
      const lacks = async (id, text) => {
        const val = await read(id);
        assert(!val.includes(text), `[${theme} ${width}] #${id}: "${text}" bulunmamalı`);
        checks++;
      };
      const noOverflow = async (tag) => {
        eq(
          await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
          true,
          `[${theme} ${width}] yatay taşma (${tag})`
        );
      };
      const painted = async (id) => {
        ok(
          assertCanvasDrawn(await canvasInk(page, "#" + id), { minW: 120, minInk: 300, minDistinct: 4, label: id }),
          `[${theme} ${width}] tuval çizildi: ${id}`
        );
      };

      eq(await page.evaluate(() => document.documentElement.dataset.theme || "dark"), theme, "tema");
      eq(
        await page.evaluate(
          () => Object.isFrozen(window.LessonModel) && !Object.getOwnPropertyDescriptor(window, "LessonModel").writable
        ),
        true,
        "tarayıcıda çekirdek dondurulmuş"
      );

      // Erişilebilirlik: etiketsiz form denetimi olmamalı, tüm tuvaller role="img" + aria-label taşımalı
      eq(
        await page.evaluate(() =>
          [...document.querySelectorAll("main input, main select, main textarea")]
            .filter((e) => !document.querySelector(`label[for="${e.id}"]`))
            .map((e) => e.id || e.name)
            .join(",")
        ),
        "",
        "etiketsiz denetim olmamalı"
      );
      eq(
        await page.evaluate(() =>
          [...document.querySelectorAll("main canvas")].filter(
            (c) => c.getAttribute("role") !== "img" || !c.getAttribute("aria-label")
          ).length
        ),
        0,
        "tüm tuvaller role=img ve aria-label taşımalı"
      );
      eq(
        await page.evaluate(() =>
          [...document.querySelectorAll('main input[type="range"]')].every((e) => {
            const s = +e.step;
            const n = (+e.value - +e.min) / s;
            return Math.abs(n - Math.round(n)) < 1e-6;
          })
        ),
        true,
        "varsayılan kaydırıcı değerleri adım ızgarasında olmalı"
      );

      await noOverflow("ilk-yukleme");
      for (const cid of ["tlc-grafik", "tlc-levha", "krom-grafik", "purnell-grafik"]) {
        await painted(cid);
      }

      // ── Lab 1: TLC ──
      await has("tlc-out-a", "R_f 0,80 · 6,40 cm");
      await has("tlc-out-b", "R_f 0,50 · 4,00 cm");
      await has("tlc-out-c", "R_f 0,25 · 2,00 cm");
      await has("tlc-out-gap", "2,00 cm");
      await has("tlc-rows", "3,00");

      await setRange("tlc-polarity", 0.1);
      await has("tlc-out-c", "R_f 0,06 · 0,45 cm");
      await setRange("tlc-polarity", 0.9);
      await has("tlc-out-a", "R_f 0,96 · 7,66 cm");
      await has("tlc-out-c", "R_f 0,86 · 6,85 cm");
      await setRange("tlc-front", 4);
      await setRange("tlc-front", 10);
      await lacks("tlc-rows", "NaN");
      await painted("tlc-levha");
      await page.locator("#tlc-reset").click();
      await page.waitForTimeout(60);
      await has("tlc-out-a", "R_f 0,80 · 6,40 cm");

      // ── Lab 2: Kolon Elüsyonu ──
      await has("krom-out-p1", "3,00 dk · W=0,30 dk");
      await has("krom-out-p2", "3,50 dk · W=0,35 dk");
      await has("krom-out-sigma", "0,075 · 0,088 dk");
      await has("krom-out-rs", "1,54 (Purnell 1,43)");
      await has("krom-out-moment", "0,0875 dk (fark 0,0000)");
      await lacks("krom-out-moment", "−0,0000");
      await has("krom-out-durum", "Tam ayrım");

      await setRange("krom-n", 200);
      await has("krom-out-durum", "Güçlü binişme");
      await setRange("krom-k1", 2.5);
      await has("krom-out-durum", "Tam çakışma");
      await setRange("krom-n", 10000);
      eq(
        await page.locator('#kromatogram [data-setting="plates"]').textContent(),
        "10\u202f000 plaka",
        "10 000 binler dar boşluk biçimi"
      );
      for (const [id, lo, hi] of [
        ["krom-tm", 0.5, 4.0],
        ["krom-k1", 0.5, 8.0],
        ["krom-k2", 0.5, 10.0],
        ["krom-n", 200, 10000],
      ]) {
        await setRange(id, lo);
        await setRange(id, hi);
        await lacks("krom-rows", "NaN");
        await lacks("krom-rows", "Infinity");
      }
      await page.locator("#krom-reset").click();
      await page.waitForTimeout(60);
      await has("krom-out-rs", "1,54 (Purnell 1,43)");

      // ── Lab 3: Purnell Denklemi ──
      await has("purnell-out-eff", "10,00");
      await has("purnell-out-sel", "0,130");
      await has("purnell-out-ret", "0,697 (k₂=2,30)");
      await has("purnell-out-rs", "0,91 (tam 0,95)");
      await has("purnell-out-time", "38,4 cm · 8,45 dk");
      await has("purnell-out-req", "4356 plaka (23,00 dk)");
      eq(await page.locator("#purnell-iflas-notu").isHidden(), true, "α=1,15 iken uyarı gizli");

      await setRange("purnell-alpha", 1.0);
      eq(await page.locator("#purnell-iflas-notu").isHidden(), false, "α=1,00 iken uyarı görünür");
      await setRange("purnell-n", 6400);
      await has("purnell-out-rs", "0,00 (tam 0,00)");
      await has("purnell-out-req", "Ayrım imkansız (α = 1,00)");
      await page.locator("#purnell-reset").click();
      await page.waitForTimeout(60);
      await has("purnell-out-rs", "0,91 (tam 0,95)");
      eq(await page.locator("#purnell-iflas-notu").isHidden(), true, "sıfırlama sonrası uyarı gizli");

      // ── Tahmin Atölyesi (workshop-response) ──
      const ws = page.locator("#kolon-cozunurluk-atolyesi");
      eq(await ws.locator(".workshop-comparison").isHidden(), true, "karşılaştırma başlangıçta gizli");
      eq(await ws.locator("[data-after-comparison]").isHidden(), true, "ek düğmeler başlangıçta gizli");

      // Önce hatalı tahmin gönder -> yönlendirici geri bildirim
      await page.selectOption("#atolye-boy", "iki");
      await page.selectOption("#atolye-alfa", "ayrilir");
      await page.fill("#atolye-gerekce", "Kolon iki katına çıkınca doğrusal artacağını düşündüm.");
      await ws.locator('button[type="submit"]').click();
      eq(await ws.locator(".workshop-comparison").isHidden(), false, "karşılaştırma açıldı");
      const wrongText = await ws.locator(".workshop-comparison").textContent();
      ok(!wrongText.includes("İki tahminin de modelle örtüşüyor."), "yanlış tahminde tam örtüşme denmemeli");
      ok(wrongText.includes("1,41") && wrongText.includes("R_s = 0"), "yanlış tahminde sayısal açıklama");

      // Düzenle ve doğru tahminlerle kaydet
      await ws.locator("button", { hasText: "Yanıtımı düzenle" }).click();
      eq(await ws.locator("form").first().isHidden(), false, "düzenleme formu yeniden açıldı");
      await page.selectOption("#atolye-boy", "kok-iki");
      await page.selectOption("#atolye-alfa", "sifir");
      await page.fill(
        "#atolye-gerekce",
        "Verimlilik √N ile büyüdüğü için 2 kat kolon √2 ≈ 1,41 verir; α = 1,00 iken seçicilik çarpanı sıfırdır."
      );
      await ws.locator('button[type="submit"]').click();
      const rightText = await ws.locator(".workshop-comparison").textContent();
      ok(rightText.includes("İki tahminin de modelle örtüşüyor."), "doğru tahminde model onayı");
      ok(rightText.includes("10,00 dk") && rightText.includes("1,72") && rightText.includes("5,80 dk"), "atölye süre ve R_s karşılaştırması");
      eq(await ws.locator("[data-after-comparison]").isHidden(), false, "atölye sonrası eylem düğmeleri görünür");

      // Atölye eylem düğmeleri Lab 3 denetimlerini ayarlar ve odak taşır
      await ws.locator('[data-purnell-plan="uzat"]').click();
      await has("purnell-out-rs", "1,41 (tam 1,54)");
      await has("purnell-out-time", "30,0 cm · 10,00 dk");
      eq(await page.evaluate(() => document.activeElement?.id), "purnell-olcumleri", "uzat planı odağı ölçümlere taşır");

      await ws.locator('[data-purnell-plan="es-secicilik"]').click();
      await has("purnell-out-rs", "0,00 (tam 0,00)");
      await has("purnell-out-time", "60,0 cm · 16,80 dk");
      eq(await page.locator("#purnell-iflas-notu").isHidden(), false, "es-secicilik planında α=1,00 uyarısı görünür");

      await ws.locator('[data-purnell-plan="secicilik"]').click();
      await has("purnell-out-rs", "1,72 (tam 2,00)");
      await has("purnell-out-time", "15,0 cm · 5,80 dk");

      // Sayfa yenilendiğinde localStorage kaydı korunmalı
      await page.reload({ waitUntil: "load" });
      await page.waitForTimeout(100);
      eq(await ws.locator(".workshop-comparison").isHidden(), false, "yenileme sonrası kayıtlı atölye yanıtı açık");
      await noOverflow("atolye-sonrasi");

      assert.deepEqual(errors, [], `[${theme} ${width}] konsol/sayfa hatası olmamalı`);
      checks++;
      await ctx.close();
    }
    console.log(`G ${SLUG}: ${checks - before} tarayıcı kontrolü (390 açık + 1280 koyu) PASS`);
  } finally {
    await browser?.close();
    await new Promise((r) => server.close(r));
  }
}
