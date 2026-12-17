// G · ayrik-olasilik-dagilimlari: çekirdek bağımsız referanslarla; `--browser` arayüz 390/1280.
import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import path from "node:path";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { canvasInkAll, assertCanvasDrawn } from "./lib/canvas-check.mjs";

const SLUG = "ayrik-olasilik-dagilimlari";
const html = fs.readFileSync(new URL(`../${SLUG}.html`, import.meta.url), "utf8");
const source = html.split("/* KERNEL-BEGIN */")[1]?.split("/* KERNEL-END */")[0];
assert(source, "KERNEL sınırları gerekli");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context);
const K = context.window.LessonModel;
let checks = 0;
const near = (a, b, tol = 1e-10, msg = "") => {
  assert(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${msg} ${a} ≠ ${b}`);
  checks++;
};
const ok = (c, msg) => { assert(c, msg); checks++;
};
const eq = (a, b, msg) => { assert.equal(a, b, msg); checks++; };

function pascal(n, k) {
  if (k < 0 || k > n) return 0;
  k = Math.min(k, n - k);
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i;
  return c;
}
function bruteBinomPmf(n, p, k) {
  return pascal(n, k) * p ** k * (1 - p) ** (n - k);
}
function bruteBinomCdf(n, p, k) {
  let s = 0;
  for (let i = 0; i <= k; i++) s += bruteBinomPmf(n, p, i);
  return s;
}
function fact(n) {
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  return f;
}
function brutePoisson(lam, k) {
  return Math.exp(-lam) * lam ** k / fact(k);
}
function bruteGeomPmf(p, k) {
  return (1 - p) ** (k - 1) * p;
}
function coinMcRef(n, k, trials, seed) {
  let a = (seed >>> 0) || 1;
  const rnd = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  let hits = 0;
  for (let t = 0; t < trials; t++) {
    let s = 0;
    for (let i = 0; i < n; i++) if (rnd() < 0.5) s++;
    if (s === k) hits++;
  }
  return hits / trials;
}

const title = html.match(/<title>([^<]+)<\/title>/)[1];
ok(title.length <= 80, "başlık ≤ 80");
ok(/data-page="ayrik-olasilik-dagilimlari"/.test(html));
ok(!html.includes('src="https://') && !html.includes("src='https://"), "dış betik yok");
ok(!/[̀-ͯ]/.test(html.normalize("NFC")), "birleşik işaret yok");
ok(!/type\s*=\s*["']number["']/i.test(html), "type=number yok");
ok(!/name\s*=\s*["']length["']/i.test(html), 'name="length" yok');
ok(Object.isFrozen(K), "LessonModel donmuş");

for (let n = 1; n <= 15; n++) {
  for (const p of [0.05, 0.25, 0.5, 0.75, 0.95]) {
    for (let k = 0; k <= n; k++) {
      near(K.binomPmf(n, p, k), bruteBinomPmf(n, p, k), 1e-14, `binom ${n} ${p} ${k}`);
      near(K.binomCdf(n, p, k), bruteBinomCdf(n, p, k), 1e-14, `cdf ${n} ${k}`);
    }
    let s = 0;
    for (let k = 0; k <= n; k++) s += K.binomPmf(n, p, k);
    near(s, 1, 1e-12, "binom toplamı 1");
    near(K.binomMean(n, p), n * p, 1e-12);
    near(K.binomVar(n, p), n * p * (1 - p), 1e-12);
  }
}
eq(K.choose(10, 7), 120, "C(10,7)");
near(K.coinWorkshopExact(10, 7), 120 / 1024, 1e-15, "7 yazı");
near(K.coinWorkshopExact(10, 7), 0.1171875, 1e-12);

for (const lam of [0.2, 1, 3, 8, 20]) {
  for (let k = 0; k <= 20; k++) {
    near(K.poissonPmf(lam, k), brutePoisson(lam, k), 1e-12, `poisson ${lam} ${k}`);
    near(K.binomialLimitPmf(lam, k, 100), bruteBinomPmf(100, lam / 100, k), 1e-12, `limit ${lam} ${k}`);
  }
  let s = 0;
  const kCap = Math.min(120, Math.ceil(lam + 12 * Math.sqrt(lam) + 4));
  for (let k = 0; k <= kCap; k++) s += K.poissonPmf(lam, k);
  near(s, 1, 1e-6, "poisson kütlesi");
  eq(K.poissonMean(lam), lam);
  eq(K.poissonVar(lam), lam);
}

for (const p of [0.05, 0.25, 0.5, 0.9]) {
  for (let k = 1; k <= 15; k++) {
    near(K.geomPmf(p, k), bruteGeomPmf(p, k), 1e-14, `geom ${p} ${k}`);
  }
  near(K.geomMean(p), 1 / p, 1e-12);
  for (const [m, kk] of [[0, 3], [5, 2], [10, 7], [3, 11]]) {
    const r = K.memorylessCheck(p, m, kk);
    near(r.cond, (1 - p) ** kk, 1e-14, "belleksiz koşul");
    near(r.marginal, (1 - p) ** kk, 1e-14, "belleksiz marj");
    near(r.diff, 0, 1e-14);
  }
}

const mc = K.coinMc(10, 7, 50000, 1);
const mcRef = coinMcRef(10, 7, 50000, 1);
near(mc.rate, mcRef, 1e-15, "mc oran tohum 1");
near(mc.rate, 120 / 1024, 0.02, "mc kurama yakın");
ok(mc.hits > 5000 && mc.hits < 7000, "mc 7 yazı makul aralık");

assert.throws(() => K.binomPmf(0, 0.5, 0));
assert.throws(() => K.poissonPmf(-1, 1));
assert.throws(() => K.geomPmf(0, 1));
checks += 3;

console.log(`G ${SLUG}: ${checks.toLocaleString("tr-TR")} bağımsız çekirdek kontrolü PASS`);

const browserFlag = process.argv.includes("--browser");
if (!browserFlag) process.exit(0);

const root = fileURLToPath(new URL("../", import.meta.url));
const shotDir = path.join(root, ".shots", `tmp-g-${SLUG}`);
fs.mkdirSync(shotDir, { recursive: true });
const beforeBrowser = checks;

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error("Playwright yüklenemedi");
  process.exit(1);
}

const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };
const server = createServer((req, res) => {
  const file = path.join(root, decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname));
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader("Content-Type", MIME[path.extname(file)] || "application/octet-stream");
  res.end(fs.readFileSync(file));
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}/${SLUG}.html`;
const errors = [];

const browser = await chromium.launch();
try {
  for (const [theme, width, tag] of [["light", 390, "390"], ["dark", 1280, "1280"]]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => {
      if (m.type() === "error" && !/Failed to load resource|404/.test(m.text())) errors.push(m.text());
    });
    await page.goto(base, { waitUntil: "load" });
    await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, theme);
    await page.waitForTimeout(300);
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
    ok(fits, `taşma yok ${tag}`);
    const is = async (id, sub) => {
      const t = await page.locator("#" + id).textContent();
      ok(t.includes(sub), `${id} içerir ${sub}`);
    };
    await is("binom-pmf", "0,117");
    await is("binom-mean", "5");
    await is("binom-cdf", "%");
    for (const [tab, shot] of [["tab-binom", "binom"], ["tab-poisson", "poisson"], ["tab-geometrik", "geometrik"]]) {
      await page.locator("#" + tab).click();
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(shotDir, `${shot}-${tag}.png`), fullPage: true });
    }
    await page.locator("#tab-poisson").click();
    await is("poisson-mean", "3");
    await is("poisson-status", "Poisson varyansı 3, binom varyansı 2,91");
    const setValue = (id, value) => page.locator("#" + id).evaluate((input, next) => {
      input.value = next;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }, value);
    await setValue("poisson-k", 40);
    ok((await page.locator("#poissonChart").getAttribute("aria-label")).includes("0–40"), "seçilen 40 grafikte");
    await setValue("poisson-lam", 200);
    await is("poisson-status", "Poisson varyansı 20, binom varyansı 16");
    await page.locator("#tab-geometrik").click();
    await is("geom-gap", "0");
    await setValue("geom-k", 30);
    ok((await page.locator("#geomChart").getAttribute("aria-label")).includes("1–30"), "geometrik son sıra grafikte");
    await setValue("geom-p", 90);
    await is("geom-pmf", "10⁻³⁰");
    await page.locator("#tab-binom").click();
    await page.locator("#tab-binom").focus();
    await page.keyboard.press("ArrowRight");
    eq(await page.locator("#tab-poisson").getAttribute("aria-selected"), "true");
    for (const tab of ["tab-binom", "tab-poisson", "tab-geometrik"]) {
      await page.locator("#" + tab).click();
      await page.waitForTimeout(150);
    }
    for (const st of await canvasInkAll(page, "canvas.aod-canvas")) assertCanvasDrawn(st, { minInk: 80, minDistinct: 3, label: st.id });
    await page.close();
  }
  assert.deepEqual(errors, [], errors.join("\n"));
  console.log(`G ${SLUG}: ${(checks - beforeBrowser).toLocaleString("tr-TR")} tarayıcı kontrolü PASS (390 açık, 1280 koyu)`);
  console.log(`Ekran görüntüleri: ${shotDir}`);
} finally {
  await browser.close();
  server.close();
}
