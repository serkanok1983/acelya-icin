// G · gorsel-sanatlar-ve-kompozisyon.html kalıcı denetimi.
// Çekirdek (KERNEL-BEGIN/END) sayfadan okunur. Başvurular sayfanın formüllerini yeniden kullanmaz:
// üçler kavşakları için W/3 ve 2W/3 doğrudan; centroid için ağırlıklı ortalama; denge skoru için 1/d biçimi;
// Lambert için bağımsız n̂·L̂ toplamı; rehberlik için bağımsız cos(Δα) ve polilin uzunluğu.
// Kullanım: node scripts/check-g-gorsel-sanatlar-ve-kompozisyon.mjs [--browser]
import fs from "node:fs";
import assert from "node:assert/strict";

const SLUG = "gorsel-sanatlar-ve-kompozisyon";
const html = fs.readFileSync(new URL(`../${SLUG}.html`, import.meta.url), "utf8");
const source = html.split("/* KERNEL-BEGIN */")[1]?.split("/* KERNEL-END */")[0];
assert(source, "KERNEL sınırları gerekli");
const win = {};
new Function("window", source)(win);
const K = win.CompositionLab;
let checks = 0;
const abs = (a, b, tol, label = "") => { assert(Number.isFinite(a) && Math.abs(a - b) <= tol, `${label} ${a} ≠ ${b} (±${tol})`); checks++; };
const ok = (c, label) => { assert(c, label); checks++; };
let seed = 19;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const DEG = Math.PI / 180;

/* ── Kabuk ── */
ok(Object.isFrozen(K), "çekirdek dondurulmuş");
ok(!/fonts\.googleapis|cdn\.|<script src="https?:/.test(html), "dış betik yok");
ok(!/<(iframe|video|img|embed|object)\b/i.test(html), "gömülü telif görüntü yok");
const title = html.match(/<title>([^<]+)<\/title>/)[1];
ok(title.startsWith("Görsel Sanatlar ve Kompozisyon: ") && title.length <= 80, "başlık " + title.length);
ok(/<body class="app-page" data-page="gorsel-sanatlar-ve-kompozisyon">/.test(html), "data-page");
ok(/<meta name="description" content="[^"]{60,}"/.test(html), "açıklama");
ok(/shared\/theme\.css/.test(html) && /shared\/app\.js/.test(html), "ortak kabuk");
ok(/viewport-fit=cover/.test(html) && /<html lang="tr" class="app-root">/.test(html), "viewport");
ok(!/[̀-ͯ]/.test(html), "birleşik işaret yok");
ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u.test(html), "emoji yok");
ok(!/type="number"/.test(html) && !/\bname="length"\b/.test(html), "type=number ve name=length yok");
ok(html.includes('id="ucte-bir"') && html.includes('id="isik"') && html.includes('id="bakis"') && html.includes('id="kompozisyon-denge-atolyesi"'), "zorunlu bölüm kimlikleri");
for (const l of ["perspektif-ve-simetri", "renk-teorisi", "muzik-kurami-ve-akort"]) {
  ok(html.includes(`href="${l}.html"`), "komşu bağlantı " + l);
  ok(fs.existsSync(new URL(`../${l}.html`, import.meta.url)), "komşu dosya " + l);
}
ok(/metmuseum\.org/.test(html) && /si\.edu/.test(html) && /gutenberg\.org/.test(html), "kaynak bağlantıları");
ok(/AcelyaWorkshopResponse\.mount/.test(html), "atölye mount");
ok(/AcelyaTouch\?\.guard\(c/.test(html), "dokunma koruması");

/* ── Üçler kuralı ── */
{
  const W = 600, H = 400;
  const thirds = K.thirdsPoints(W, H);
  abs(thirds[0].x, 200, 1e-12);
  abs(thirds[1].x, 400, 1e-12);
  abs(thirds[0].y, H / 3, 1e-12);
  const cent = (ms) => { let s = 0, x = 0, y = 0; for (const m of ms) { s += m.w; x += m.w * m.x; y += m.w * m.y; } return { x: x / s, y: y / s }; };
  for (let t = 0; t < 500; t++) {
    const n = 1 + Math.floor(3 * rnd());
    const ms = [];
    for (let i = 0; i < n; i++) ms.push({ x: W * rnd(), y: H * rnd(), w: 1 + 4 * rnd() });
    const c = K.weightedCentroid(ms), r = cent(ms);
    abs(c.x, r.x, 1e-12); abs(c.y, r.y, 1e-12);
    const M = K.balanceMetrics(W, H, ms);
    const dC = Math.hypot(c.x - W / 2, c.y - H / 2);
    const dT = Math.min(...thirds.map((p) => Math.hypot(c.x - p.x, c.y - p.y)));
    abs(M.dCenter, dC, 1e-9); abs(M.dThird, dT, 1e-9);
    const invC = 1 / (1e-9 + dC), invT = 1 / (1e-9 + dT);
    abs(M.balance, invT / (invC + invT), 1e-12, "denge skoru");
    ok(M.balance >= 0 && M.balance <= 1, "denge aralığı");
  }
  const onThird = K.balanceMetrics(W, H, [{ x: W / 3, y: H / 3, w: 1 }]);
  ok(onThird.balance > K.balanceMetrics(W, H, [{ x: W / 2, y: H / 2, w: 1 }]).balance, "kavşak merkezden daha yüksek skor");
  assert.throws(() => K.weightedCentroid([]));
  assert.throws(() => K.weightedCentroid([{ x: 1, y: 1, w: 0 }]));
  checks += 2;
}

/* ── Işık ── */
{
  const shadeIndep = (u, v, deg, Ik, fr, Ia, shape) => {
    const phi = deg * DEG;
    const nk = (v) => { const L = Math.hypot(v[0], v[1], v[2]); return [v[0] / L, v[1] / L, v[2] / L]; };
    const Lk = nk([Math.cos(phi), Math.sin(phi), 0.55]);
    const Lf = nk([-Math.cos(phi), -Math.sin(phi), 0.35]);
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const If = Ik * fr;
    if (shape === "block") {
      if (Math.abs(u) > 1 || Math.abs(v) > 1) return null;
      return Ia + Ik * Math.max(0, dot([0, 0, 1], Lk)) + If * Math.max(0, dot([0, 0, 1], Lf));
    }
    const r2 = u * u + v * v;
    if (r2 > 1) return null;
    const n = nk([u, -v, Math.sqrt(1 - r2)]);
    return Ia + Ik * Math.max(0, dot(n, Lk)) + If * Math.max(0, dot(n, Lf));
  };
  for (let t = 0; t < 400; t++) {
    const deg = 360 * rnd(), Ik = 0.2 + rnd(), fr = rnd(), Ia = 0.4 * rnd(), shape = t % 2 ? "sphere" : "block";
    for (let k = 0; k < 20; k++) {
      const u = 2 * rnd() - 1, v = 2 * rnd() - 1;
      const a = K.shadeAt(u, v, deg, Ik, fr, Ia, shape);
      const b = shadeIndep(u, v, deg, Ik, fr, Ia, shape);
      if (a === null) ok(b === null, "null eşleşir");
      else abs(a, b, 1e-12);
    }
    const S = K.shadingField(shape, deg, Ik, fr, Ia, 40);
    ok(S.contrast >= 0.999 && S.litFraction >= 0 && S.litFraction <= 1, "ölçütler");
  }
  const S0 = K.shadingField("sphere", 315, 0.85, 0.35, 0.08, 64);
  ok(S0.contrast > 2 && S0.mean > 0.1, "varsayılan küre");
}

/* ── Bakış ── */
{
  for (let t = 0; t < 600; t++) {
    const W = 400 + 400 * rnd(), H = 300 + 300 * rnd();
    const o = { x: W * rnd(), y: H * rnd() }, s = { x: W * rnd(), y: H * rnd() }, g = { x: W * rnd(), y: H * rnd() };
    const ag = Math.atan2(g.y - o.y, g.x - o.x), as = Math.atan2(s.y - o.y, s.x - o.x);
    let d = Math.abs(ag - as);
    if (d > Math.PI) d = 2 * Math.PI - d;
    abs(K.gazeAlignmentDeg(o, g, s), d / DEG, 1e-9);
    const bend = -0.2 + 0.4 * rnd();
    const G = K.guidanceMetrics(o, g, s, bend, W, H);
    abs(G.lineLen, K.polylineLength(K.leadingPolyline(o, g, bend, W, H)), 1e-9);
    ok(G.guidance >= 0 && G.guidance <= 1.001, "rehberlik");
  }
}

/* ── Atölye ── */
{
  const R = K.workshopBalance("counter", 640, 480);
  ok(R.best === "move", "en iyi müdahale move: " + R.best);
  ok(R.scores.counter > R.scores.crop && R.scores.move > R.scores.crop, "kırpma en zayıf");
  ok(R.base.centroid.x > 0.7 * 640, "senaryo sağda");
}

console.log(`G ${SLUG}: ${checks.toLocaleString("tr-TR")} bağımsız çekirdek kontrolü PASS`);

/* ── Tarayıcı ── */
if (process.argv.includes("--browser")) {
  const { chromium } = await import("playwright");
  const { createServer } = await import("node:http");
  const { join, extname } = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const { canvasInkAll, assertCanvasDrawn } = await import("./lib/canvas-check.mjs");
  const root = fileURLToPath(new URL("../", import.meta.url));
  const server = createServer((req, res) => {
    const file = join(root, decodeURIComponent(new URL(req.url, "http://localhost").pathname));
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404).end(); return; }
    res.setHeader("Content-Type", ({ ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" })[extname(file)] || "application/octet-stream");
    res.end(fs.readFileSync(file));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  let browser;
  const before = checks;
  const shotDir = new URL("../.shots/tmp-g-gorsel-sanatlar-ve-kompozisyon/", import.meta.url);
  fs.mkdirSync(shotDir, { recursive: true });
  try {
    browser = await chromium.launch();
    for (const [theme, width] of [["light", 390], ["dark", 1280]]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      await page.addInitScript((t) => { localStorage.setItem("acelya-theme", t); localStorage.setItem("acelya-sound-muted", "1"); }, theme);
      page.setDefaultTimeout(15000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
      page.on("response", (r) => { if (r.status() >= 400 && !r.url().includes("/shared/digest/")) errors.push(r.status() + " " + r.url()); });
      await page.goto(`http://127.0.0.1:${server.address().port}/${SLUG}.html`);
      const has = async (id, s) => { const t = await page.locator("#" + id).textContent(); ok(t.includes(s), `#${id} ⊅ ${s}`); };
      const range = (id, v) => page.locator("#" + id).evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); }, String(v));
      const settle = () => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const drawn = async (panel) => { for (const st of await canvasInkAll(page, `#${panel} canvas`)) assertCanvasDrawn(st, { minInk: 200, minDistinct: 3, label: panel + " " + st.id }); checks++; };
      ok(await page.evaluate(() => Object.isFrozen(CompositionLab)), "çekirdek donmuş");
      await has("ubBalance", "0,"); await has("ubStatus", "Centroid");
      await range("ubN", 3); await settle(); await has("ubCount", "3");
      await page.click("#ubPresetThird"); await settle(); await has("ubBalance", "0,");
      await page.click("#ubReset"); await settle(); await has("ubWOut", "640,0 px");
      await drawn("ucte-bir");
      await page.click("#tab-is"); await settle();
      await has("isContrast", ",");
      await range("isFillR", 0.8); await settle(); await has("isLit", "%");
      await page.click("#isRembrandt"); await settle();
      await drawn("isik");
      await page.click("#tab-bk"); await settle();
      await has("bkGuide", "0,"); await page.click("#bkAlignBtn"); await settle(); await has("bkAlign", "°");
      await drawn("bakis");
      const ws = page.locator("#kompozisyon-denge-atolyesi");
      await ws.scrollIntoViewIfNeeded();
      await ws.locator("form[data-ready]").waitFor({ state: "attached" });
      await ws.locator("#atolye-secim").selectOption("move");
      await ws.locator("#atolye-gerekce").fill("Konuyu sol üst kavşağa taşımak centroidi üçler bölgesine oturtur.");
      await ws.locator('form button[type="submit"]').click();
      ok(await ws.locator(".workshop-comparison").isVisible(), "atölye karşılaştırma");
      await page.screenshot({ path: fileURLToPath(new URL(`${theme}-${width}.png`, shotDir)), fullPage: true });
      await page.locator("#tab-ub").focus(); await page.keyboard.press("End"); ok((await page.locator("#tab-bk").getAttribute("aria-selected")) === "true", "End");
      await page.keyboard.press("Home"); ok((await page.locator("#tab-ub").getAttribute("aria-selected")) === "true", "Home");
      for (const p of ["ucte-bir", "isik", "bakis"]) {
        await page.locator("#" + (p === "ucte-bir" ? "tab-ub" : p === "isik" ? "tab-is" : "tab-bk")).click();
        await settle();
        ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px yatay taşma yok`);
      }
      ok(!(await page.locator("main").textContent()).includes("NaN"), "NaN yok");
      ok(errors.length === 0, "konsol: " + errors.join(" | "));
      await ctx.close();
    }
    console.log(`G ${SLUG}: ${checks - before} tarayıcı kontrolü PASS; ekran görüntüleri .shots/tmp-g-gorsel-sanatlar-ve-kompozisyon/`);
  } finally {
    await browser?.close();
    await new Promise((r) => server.close(r));
  }
}