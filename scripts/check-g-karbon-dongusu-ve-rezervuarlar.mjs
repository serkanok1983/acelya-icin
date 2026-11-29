#!/usr/bin/env node
// Karbon döngüsü kutu modeli: bağımsız τ ve havadaki kalım cebiri (+ --browser arayüz).
// Kullanım: node scripts/check-g-karbon-dongusu-ve-rezervuarlar.mjs [--browser]
import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SLUG = "karbon-dongusu-ve-rezervuarlar";
const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const html = fs.readFileSync(join(ROOT, `${SLUG}.html`), "utf8");
const source = html.split("/* KERNEL-BEGIN */")[1]?.split("/* KERNEL-END */")[0];
assert(source, "KERNEL sınırları gerekli");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(`window.LessonModel = (() => {${source}})();`, context);
const K = context.window.LessonModel;
assert(K && Object.isFrozen(K), "LessonModel dondurulmuş olmalı");

let checks = 0;
const ok = (c, msg) => {
  assert(c, msg);
  checks++;
};
const near = (a, b, tol = 1e-9, msg = "") => {
  assert(Number.isFinite(a) && Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${msg} ${a} ≠ ${b}`);
  checks++;
};

const A0 = 870;
const O0 = 900;
const B0 = 2500;
const F0 = 1000;

function tauIndep(A, fao, fab) {
  return A / (fao + fab);
}

function airborneIndep(E, alpha, T) {
  const dA = alpha * E * T;
  const half = (1 - alpha) * E * T / 2;
  return { dA, dO: half, dB: half, total: dA + half + half };
}

/* ── Stoklar ve bir yıl ── */
near(K.STOCKS.A0, A0);
near(K.STOCKS.O0, O0);
near(K.STOCKS.B0, B0);
near(K.STOCKS.F0, F0);

const y0 = K.oneYearStep({ E: 0, fao: 80, fab: 120 });
near(y0.delta.A, 0);
near(y0.end.A, A0);
near(y0.end.F, F0);

const y5 = K.oneYearStep({ E: 5, fao: 80, fab: 120 });
near(y5.delta.A, 5);
near(y5.end.A, A0 + 5);
near(y5.end.F, F0 - 5);
near(y5.theoryDA, 5);

assert.throws(() => K.oneYearStep({ E: -1, fao: 80, fab: 120 }));
checks++;
assert.throws(() => K.oneYearStep({ E: 0, fao: 80, fab: -1 }));
checks++;

/* ── Kalma süresi (bağımsız bölme) ── */
for (const [A, fao, fab] of [
  [870, 80, 120],
  [1000, 50, 50],
  [600, 100, 100],
]) {
  const r = K.residenceTime(A, fao, fab);
  near(r.tau, tauIndep(A, fao, fab), 1e-12, "τ");
  near(r.tauDoubledOutflow, r.tau / 2, 1e-12, "τ/2");
  near(r.outflow, fao + fab, 1e-12);
}

const rDef = K.residenceTime(870, 80, 120);
near(rDef.tau, 4.35, 1e-12, "varsayılan τ");

/* ── Havadaki kalım (bağımsız çarpım) ── */
for (const [E, alpha, T] of [
  [5, 0.45, 10],
  [10, 0.5, 20],
  [0, 0.45, 10],
  [20, 1, 5],
  [8, 0, 15],
]) {
  const a = K.airborne({ E, alpha, T });
  const ref = airborneIndep(E, alpha, T);
  near(a.dA, ref.dA, 1e-12);
  near(a.dO, ref.dO, 1e-12);
  near(a.dB, ref.dB, 1e-12);
  near(a.total, E * T, 1e-12);
  near(a.end.A, A0 + ref.dA, 1e-9);
}

assert.throws(() => K.airborne({ E: 5, alpha: 1.1, T: 10 }));
checks++;

/* ── Yörünge uçları ── */
const traj = K.trajectory({ E: 5, alpha: 0.45, T: 10, points: 5 });
near(traj.seriesA[0], A0);
near(traj.seriesA[traj.seriesA.length - 1], A0 + 0.45 * 5 * 10);
near(traj.labels[0], 0);
near(traj.labels[traj.labels.length - 1], 10);

console.log(`G ${SLUG}: ${checks.toLocaleString("tr-TR")} bağımsız çekirdek kontrolü PASS`);

if (process.argv.includes("--browser")) {
  const { createRequire } = await import("node:module");
  let chromium;
  for (const dir of [ROOT, ...(process.env.NODE_PATH || "").split(":").filter(Boolean)]) {
    try {
      ({ chromium } = createRequire(join(dir, "package.json"))("playwright"));
      break;
    } catch (_) {}
  }
  if (!chromium) ({ chromium } = await import("playwright"));

  const server = createServer((req, res) => {
    const file = join(ROOT, decodeURIComponent(new URL(req.url, "http://localhost").pathname));
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.setHeader(
      "Content-Type",
      {
        ".html": "text/html; charset=utf-8",
        ".js": "text/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
      }[extname(file)] || "application/octet-stream"
    );
    res.end(fs.readFileSync(file));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));

  const shotDir = join(ROOT, ".shots", `tmp-g-${SLUG}`);
  fs.mkdirSync(shotDir, { recursive: true });
  let browser;
  try {
    browser = await chromium.launch();
    const before = checks;
    for (const [width, theme] of [
      [390, "light"],
      [1280, "dark"],
    ]) {
      const ctx = await browser.newContext({
        viewport: { width, height: 900 },
        deviceScaleFactor: width === 390 ? 2 : 1,
        locale: "tr-TR",
      });
      await ctx.addInitScript((t) => {
        localStorage.setItem("acelya-theme", t);
        localStorage.setItem("acelya-sound-muted", "1");
      }, theme);
      const page = await ctx.newPage();
      page.setDefaultTimeout(12_000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text());
      });
      await page.goto(`http://127.0.0.1:${server.address().port}/${SLUG}.html`, { waitUntil: "load" });
      await page.waitForTimeout(500);

      const read = async (sel) => (await page.locator(sel).textContent()).trim();
      const set = (id, v) =>
        page.locator(`#${id}`).evaluate(
          (e, v) => {
            e.value = v;
            e.dispatchEvent(new Event("input", { bubbles: true }));
          },
          v
        );

      eq(await page.evaluate(() => document.body.dataset.page), SLUG);
      eq(await page.evaluate(() => Object.isFrozen(window.LessonModel)), true);

      eq(
        await page.evaluate(
          () => [...document.querySelectorAll(".lesson-controls input, .lesson-controls select")].every((e) => e.labels && e.labels.length)
        ),
        true
      );
      eq(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1),
        true,
        `yatay taşma @${width}`
      );
      eq(await page.evaluate(() => /[̀-ͯ]/.test(document.body.innerText)), false);
      eq(await page.evaluate(() => ![...document.querySelectorAll('[name="length"],#length')].length), true);
      eq(await page.evaluate(() => ![...document.querySelectorAll('input[type="number"]')].length), true);

      // Rezervuar varsayılan
      const rezMetrics = await page.locator("#rezervuar [data-result]").allTextContents();
      ok(rezMetrics[0].includes("0 GtC") || rezMetrics[0].includes("0,0 GtC"), "E=0 ΔA");

      const paintedRez = await page.evaluate(() => {
        const c = document.getElementById("rez-canvas");
        const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
        const set = new Set();
        for (let i = 0; i < d.length; i += 4) set.add(`${d[i] >> 4},${d[i + 1] >> 4},${d[i + 2] >> 4}`);
        return set.size;
      });
      ok(paintedRez > 8, "rezervuar tuvali");

      await set("rez-emis", "5");
      await page.waitForTimeout(80);
      const rezAfter = await page.locator("#rezervuar [data-result]").first().textContent();
      ok(/5/.test(rezAfter), "E=5 ΔA");

      // Kalma
      const kal = await page.locator("#kalma [data-result]").allTextContents();
      ok(kal[0].includes("4,35"), `τ ölçülen: ${kal[0]}`);
      ok(kal[2].includes("2,17") || kal[2].includes("2,18"), `τ yarısı: ${kal[2]}`);

      // Alim varsayılan
      const al = await page.locator("#alim [data-result]").allTextContents();
      ok(al[0].includes("22,5"), `ΔA: ${al[0]}`);
      ok(al[1].includes("13,75") || al[1].includes("13,8"), `ΔO/B: ${al[1]}`);

      await page.screenshot({ path: join(shotDir, `${width}-${theme}.png`), fullPage: true });
      assert.deepEqual(errors, []);
      checks++;
      await ctx.close();
    }
    console.log(`G ${SLUG}: ${checks - before} arayüz kontrolü PASS`);
  } finally {
    await browser?.close();
    await new Promise((r) => server.close(r));
  }
}

function eq(a, b, msg = "") {
  assert.equal(a, b, msg);
  checks++;
}