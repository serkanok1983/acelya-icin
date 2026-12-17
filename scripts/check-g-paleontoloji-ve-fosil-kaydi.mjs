// paleontoloji-ve-fosil-kaydi: bağımsız çekirdek + isteğe bağlı tarayıcı denetimi.
// Referanslar sayfayı kopyalamaz: (1−p)^N logaritması, üstel bozunma λ=ln2/t½,
// doğrusal yaş enterpolasyonu, Monte Carlo Signor–Lipps gecikmesi ayrı RNG ile.
// Kullanım: node scripts/check-g-paleontoloji-ve-fosil-kaydi.mjs [--browser]
import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import { canvasInkAll, assertCanvasDrawn } from "./lib/canvas-check.mjs";

const SLUG = "paleontoloji-ve-fosil-kaydi";
const html = fs.readFileSync(new URL(`../${SLUG}.html`, import.meta.url), "utf8");
const source = html.split("/* KERNEL-BEGIN */")[1]?.split("/* KERNEL-END */")[0];
assert(source, "KERNEL sınırları gerekli");

const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context);
const K = context.window.PaleontolojiLab;
assert(K && Object.isFrozen(K), "PaleontolojiLab donmuş olmalı");

let checks = 0;
const near = (a, b, tol = 1e-9, msg = "") => {
  assert(Number.isFinite(a) && Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${msg} ${a} ≠ ${b}`);
  checks++;
};
const ok = (c, msg) => { assert(c, msg); checks++; };
const eq = (a, b, msg) => { assert.equal(a, b, msg || `${a} ≠ ${b}`); checks++; };

const probOne = (N, p) => 1 - Math.exp(N * Math.log1p(-p));
const parentRef = (age) => Math.exp(-(Math.LN2 / 1248) * age);

{
  const title = html.match(/<title>([^<]+)<\/title>/)[1];
  ok(title.length <= 80, "başlık ≤ 80");
  ok(html.includes('data-page="paleontoloji-ve-fosil-kaydi"'), "data-page");
  ok(!/[̀-ͯ]/.test(html), "birleşik işaret yok");
  ok(!/<script[^>]+src="https?:/i.test(html), "dış betik yok");
  ok(/name="length"/.test(html) === false, 'name="length" yok');
  ok(!html.match(/type="number"/), "type=number yok");
}

for (const [N, p] of [[200, 0.02], [10, 0.001], [10000, 0.2], [50, 0.05]]) {
  near(K.expectedFinds(N, p), N * p, 1e-12, "E");
  near(K.probAtLeastOne(N, p), probOne(N, p), 1e-12, "P≥1");
}

{
  const E = K.expectedFinds(200, 0.02);
  const Pa = K.probAtLeastOne(200, 0.02);
  near(E, 4, 1e-12, "varsayılan E");
  near(Pa, probOne(200, 0.02), 1e-12, "varsayılan P≥1");
  ok(Pa > 0.97 && Pa < 0.995, "varsayılan P≥1 aralığı");
}

function rngLocal(seed) {
  let a = (seed >>> 0) || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function simulateLocal(N, p, H, seed, ext = 0) {
  const r = rngLocal(seed);
  const common = [];
  const Nr = Math.max(1, Math.round(N / 10));
  const rare = [];
  const find = (n) => {
    for (let i = 0; i < n; i++) if (r() < p) return true;
    return false;
  };
  for (let i = 0; i < H; i++) {
    const alive = i > ext;
    common.push(alive && find(N));
    rare.push(alive && find(Nr));
  }
  return { common, rare };
}

function gapLocal(flags, ext) {
  let lad = null;
  for (let i = 0; i < flags.length; i++) if (flags[i]) { lad = i; break; }
  if (lad == null) return null;
  return Math.max(0, lad - ext - 1);
}

function meanLagLocal(N, p, H, reps, seed) {
  const ext = 0;
  let sC = 0; let sR = 0; let nC = 0; let nR = 0;
  for (let k = 0; k < reps; k++) {
    const col = simulateLocal(N, p, H, seed + k * 9973, ext);
    const gc = gapLocal(col.common, ext);
    const gr = gapLocal(col.rare, ext);
    if (gc != null) { sC += gc; nC++; }
    if (gr != null) { sR += gr; nR++; }
  }
  return { common: nC ? sC / nC : null, rare: nR ? sR / nR : null };
}

{
  const col = K.simulateColumn(200, 0.02, 20, 42, 0);
  eq(col.common.length, 20);
  eq(col.rare.length, 20);
  eq(col.Nr, 20);
  const loc = simulateLocal(200, 0.02, 20, 42, 0);
  eq(col.common.map((v) => +v).join(","), loc.common.map((v) => +v).join(","), "tohum 42 yaygın");
}

{
  const lag = K.meanLag(200, 0.02, 20, 500, 42);
  const ref = meanLagLocal(200, 0.02, 20, 500, 42);
  near(lag.common, ref.common, 1e-12, "lag yaygın");
  near(lag.rare, ref.rare, 1e-12, "lag nadir");
  ok(lag.rare > lag.common, "nadir tür daha büyük ortalama gecikme");
}

{
  const br = K.bracketAge(252, 248, 0.45);
  near(br.age, 248 + 0.45 * (252 - 248), 1e-12, "enterpolasyon");
  near(br.age, 249.8, 1e-12, "varsayılan yaş");
  assert.throws(() => K.bracketAge(248, 252, 0.5));
  checks++;
}

for (const age of [0, 100, 252, 500]) {
  near(K.parentFraction(age), parentRef(age), 1e-12, `K–Ar ${age}`);
}
near(K.parentFraction(252), parentRef(252), 1e-12, "varsayılan kalan");

{
  const curve = K.decayCurve(252, 9);
  eq(curve.ages.length, 9);
  near(curve.frac[8], parentRef(252), 1e-12, "eğri son");
}

{
  const s = K.diversitySeries(40, 0.02, 0.9, false);
  near(s.survivor, 0.1, 1e-12, "hayatta");
  ok(s.dropTheory > 0.85, "teorik düşüş PT");
  const sm = K.diversitySeries(40, 0.02, 0.9, true);
  ok(sm.dropRecord < sm.dropTheory, "smear yumuşatır");
  const kpg = K.diversitySeries(40, 0.015, 0.75, false);
  near(kpg.survivor, 0.25, 1e-12, "K–Pg hayatta");
}

{
  const ws = K.workshopStats(2000, 20, 0.02, 20, 300, 7);
  near(ws.probCommon, probOne(2000, 0.02), 1e-12, "WS P yaygın");
  near(ws.probRare, probOne(20, 0.02), 1e-12, "WS P nadir");
  // Her iki örneklem de doğrudan verilen sayıda birey kullanmalı.
  near(ws.lagCommon, meanLagLocal(2000, 0.02, 20, 300, 7).common, 1e-12, "WS 2000 birey");
  near(ws.lagRare, meanLagLocal(20, 0.02, 20, 300, 24).common, 1e-12, "WS 20 birey");
  ok(ws.lagRare > ws.lagCommon, "WS lag");
}

console.log(`G ${SLUG}: ${checks.toLocaleString("tr-TR")} bağımsız çekirdek kontrolü PASS`);

if (process.argv.includes("--browser")) {
  const { createRequire } = await import("node:module");
  const { createServer } = await import("node:http");
  const { join, extname } = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const root = fileURLToPath(new URL("../", import.meta.url));
  let chromium;
  for (const dir of [root, ...(process.env.NODE_PATH || "").split(":").filter(Boolean)]) {
    try {
      ({ chromium } = createRequire(join(dir, "package.json"))("playwright"));
      break;
    } catch (_) { /* sonraki */ }
  }
  if (!chromium) {
    try {
      ({ chromium } = await import("playwright"));
    } catch (e) {
      throw new Error("Playwright yüklenemedi: " + e.message);
    }
  }

  const MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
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
  const shotDir = join(root, ".shots", "tmp-g-paleontoloji-ve-fosil-kaydi");
  fs.mkdirSync(shotDir, { recursive: true });
  let browser;
  const before = checks;

  try {
    browser = await chromium.launch();
    for (const [theme, width] of [["light", 390], ["dark", 1280]]) {
      const ctx = await browser.newContext({
        viewport: { width, height: 900 },
        deviceScaleFactor: width < 500 ? 2 : 1,
        locale: "tr-TR",
      });
      await ctx.addInitScript((t) => {
        localStorage.setItem("acelya-theme", t);
        localStorage.setItem("acelya-sound-muted", "1");
      }, theme);
      const page = await ctx.newPage();
      page.setDefaultTimeout(12000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error" && !/Failed to load resource|404/.test(m.text())) errors.push(m.text());
      });
      await page.goto(`http://127.0.0.1:${server.address().port}/${SLUG}.html`, { waitUntil: "load" });
      await page.waitForTimeout(250);

      const unlabeled = await page.evaluate(() =>
        [...document.querySelectorAll("main input, main select")].filter(
          (e) => e.type !== "hidden" && !document.querySelector(`label[for="${e.id}"]`)
        ).map((e) => e.id)
      );
      eq(unlabeled.join(","), "", "etiketli kontroller");

      const readResults = () =>
        page.locator("#ornekleme .lesson-metrics [data-result]").allTextContents();
      const rr = await readResults();
      ok(rr[0].includes("4"), "varsayılan E≈4");
      ok(rr[1].includes("%"), "olasılık yüzde");

      await page.locator("#tarihleme-frac").evaluate((el) => {
        el.value = "0.45";
        el.dispatchEvent(new Event("input", { bubbles: true }));
      });
      const tarih = await page.locator("#tarihleme .lesson-metrics [data-result]").nth(1).textContent();
      ok(tarih.includes("249"), "enterpolasyon yaşı");
      const ashAge = async (id, value) => page.locator("#tarihleme-" + id).evaluate((el, next) => {
        el.value = next;
        el.dispatchEvent(new Event("input", { bubbles: true }));
        return document.querySelectorAll("#tarihleme [data-result]")[1].textContent;
      }, value);
      ok((await page.locator('label[for="tarihleme-frac"]').textContent()).includes("0 = üst kül, 1 = alt kül"), "kül yönü");
      ok((await ashAge("frac", 0)).includes("248"), "üstte genç kül");
      ok((await ashAge("frac", 1)).includes("252"), "altta yaşlı kül");
      ok((await ashAge("Tyounger", 260)).includes("261"), "alt yaş üstten büyük kalır");
      await ashAge("Tolder", 100);
      eq(await page.locator("#tarihleme-Tyounger").inputValue(), "99", "üst yaş alttan küçük kalır");
      await page.locator("#tarihleme button[type=reset]").click();

      await page.locator("#yokolus-preset").selectOption("pt");
      await page.waitForTimeout(150);
      const yok = await page.locator("#yokolus .lesson-metrics [data-result]").nth(0).textContent();
      ok(yok.includes("10") || yok.includes("% 10"), "PT hayatta payı");

      await page.locator("#fosil-son-gorunus-atolyesi").scrollIntoViewIfNeeded();
      await page.locator("#fosil-atolye-secim").selectOption("nadir");
      await page.locator("#fosil-atolye-gerekce").fill("Düşük N ile bulunma olasılığı küçülür.");
      await page.locator("#fosil-son-gorunus-atolyesi form").evaluate((f) => f.requestSubmit());

      ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        "yatay taşma yok"
      );

      for (const id of ["ornekleme", "tarihleme", "yokolus"]) {
        await page.locator(`#${id}`).scrollIntoViewIfNeeded();
        for (const st of await canvasInkAll(page, `#${id} canvas`)) assertCanvasDrawn(st, { minDistinct: 3, label: `${id}/${st.id}` });
        checks++;
      }

      await page.screenshot({ path: join(shotDir, `${theme}-${width}.png`), fullPage: true });
      assert.deepEqual(errors, []);
      checks++;
      await ctx.close();
    }
    console.log(`${SLUG}: ${checks - before} tarayıcı kontrolü PASS`);
  } finally {
    await browser?.close();
    await new Promise((r) => server.close(r));
  }
}
