#!/usr/bin/env node
// G · biyomekanik-ve-eklem-kaldiraci.html — bağımsız moment cebiri + isteğe bağlı tarayıcı.
// Referanslar sayfayı kopyalamaz: τ = mgr sinθ, F_m = τ/d_m, kaldıraç τ = F r, denge artıkları.
// Kullanım: node scripts/check-g-biyomekanik-ve-eklem-kaldiraci.mjs [--browser]
import fs from "node:fs";
import assert from "node:assert/strict";
import vm from "node:vm";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { canvasInkAll, assertCanvasDrawn } from "./lib/canvas-check.mjs";

const SLUG = "biyomekanik-ve-eklem-kaldiraci";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const html = fs.readFileSync(resolve(ROOT, `${SLUG}.html`), "utf8");

let checks = 0;
const ok = (c, label) => { assert.ok(c, label); checks++; };
const near = (a, b, tol, label) => {
  assert.ok(Number.isFinite(a) && Math.abs(a - b) <= tol, `${label}: ${a} ≠ ${b} (±${tol})`);
  checks++;
};

const kernelMatch = html.match(/\/\* KERNEL-BEGIN \*\/([\s\S]+?)\/\* KERNEL-END \*\//u);
ok(Boolean(kernelMatch), "KERNEL sınırları");
const K = vm.runInNewContext(`(() => {${kernelMatch[1]}})()`, { filename: `${SLUG}.html` });
ok(K && Object.isFrozen(K), "LessonModel donmuş");
ok(K.G === 9.81, "g = 9,81");

const G = 9.81;
function refFm({ mass, dload, dm, warm = 0, darm = 0.15, theta, useArm }) {
  const s = theta >= 89.5 ? 1 : Math.sin((theta * Math.PI) / 180);
  const tau = (useArm ? warm * darm : 0) * s + mass * G * dload * s;
  return { Fm: tau / dm, tau, s };
}

/* ── Kabuk ── */
{
  const title = html.match(/<title>([^<]+)<\/title>/u)[1];
  ok(title.length <= 80, `başlık ≤ 80 (${title.length})`);
  ok(/data-page="biyomekanik-ve-eklem-kaldiraci"/.test(html), "data-page");
  ok(!/type="number"/.test(html), "type=number yok");
  ok(!/\bname="length"\b/.test(html), 'name="length" yok');
  ok(!/fonts\.googleapis|cdn\./i.test(html), "CDN yok");
  ok(!/\p{Extended_Pictographic}/u.test(html), "emoji yok");
  ok(html.includes("tıbbi tavsiye") || html.includes("Tıbbi tavsiye"), "tıbbi sınır");
  ok(html.includes("tanı aracı değildir") || html.includes("tanı koymaz"), "tanı uyarısı");
  ok(html.includes('id="dirsek-kuvvet-atolyesi"'), "atölye");
  for (const n of [
    "anatomi-ve-fizyoloji.html",
    "tork-denge.html",
    "homeostaz-ve-geri-besleme.html",
    "statik.html",
  ]) {
    ok(html.includes(`href="${n}"`), "komşu " + n);
    ok(fs.existsSync(resolve(ROOT, n)), "komşu dosya " + n);
  }
  const links = [...html.matchAll(/href="(https?:\/\/[^"]+)"/gu)].map((m) => m[1]);
  ok(links.length >= 3, "≥3 kaynak");
  for (const u of links) {
    ok(
      u.startsWith("https://openstax.org/") ||
        u.startsWith("https://en.wikipedia.org/wiki/") ||
        u.startsWith("https://www.britannica.com/") ||
        u.startsWith("https://www.nobelprize.org/"),
      "izinli kaynak: " + u,
    );
  }
}

/* ── Dirsek ── */
for (const [mass, dload, dm, warm, darm, theta, useArm] of [
  [2, 0.35, 0.04, 15, 0.15, 90, true],
  [2, 0.35, 0.04, 0, 0.15, 90, false],
  [0, 0.35, 0.04, 15, 0.15, 45, true],
  [10, 0.4, 0.06, 25, 0.2, 30, true],
]) {
  const got = K.dirsek({ mass, dload, dm, warm, darm, theta, useArm });
  const ref = refFm({ mass, dload, dm, warm, darm, theta, useArm });
  near(got.Fm, ref.Fm, 1e-12, `Fm θ=${theta}`);
  near(got.torque, ref.tau, 1e-12, `τ θ=${theta}`);
  near(got.Fload, mass * G, 1e-12, "mg");
  near(got.MA, dm / dload, 1e-12, "MA");
}

{
  const ws = K.workshopAnswer();
  near(ws.Fm, (2 * G * 0.35) / 0.04, 1e-10, "atölye F_m");
  near(ws.Fm, 171.675, 0.05, "≈171,7 N");
  ok(ws.choice === "170", "doğru şık");
}

{
  const d = K.dirsek();
  near(d.Fm, (15 * 0.15 + 2 * G * 0.35) / 0.04, 0.02, "varsayılan F_m");
  ok(d.MA < 1, "MA < 1");
  ok(d.Fm > d.Fload, "kas yükten büyük");
}

/* ── Kaldıraç sınıfı ── */
for (const [rc, ry, W] of [
  [0.04, 0.35, 19.62],
  [0.42, 0.18, 700],
  [0.05, 0.12, 50],
]) {
  const got = K.kaldirac({ reff: rc, rres: ry, wres: W });
  near(got.Feff, (W * ry) / rc, 1e-12, "F_ç");
  near(got.MAforce, W / got.Feff, 1e-12, "MA kuvvet");
}

/* ── Denge ── */
{
  const st = K.denge({ mass: 2, theta: 90, ant: 0 });
  const base = K.dirsek({ mass: 2, theta: 90, useArm: false });
  near(st.Fm, base.Fm, 1e-9, "denge Fm ant=0");
  near(Math.abs(st.tauCheck), 0, 1e-9, "Στ");
  near(Math.abs(st.forceCheck), 0, 1e-9, "ΣF_y");
  ok(st.Rmag > base.Fload, "R >> mg");
  ok(st.Rmag / st.Fm > 0.85, "R ≈ F_m");
}

assert.throws(() => K.dirsek({ mass: -1 }), /RangeError/);
checks++;

console.log(`G ${SLUG}: ${checks.toLocaleString("tr-TR")} bağımsız çekirdek kontrolü PASS`);

if (!process.argv.includes("--browser")) process.exit(0);

const { chromium } = await import("playwright");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
};
const server = createServer((req, res) => {
  const file = join(ROOT, decodeURIComponent(new URL(req.url, "http://localhost").pathname));
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader("Content-Type", MIME[extname(file)] || "application/octet-stream");
  res.end(fs.readFileSync(file));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const shotDir = join(ROOT, ".shots", "tmp-g-biyomekanik-ve-eklem-kaldiraci");
fs.mkdirSync(shotDir, { recursive: true });

const beforeBrowser = checks;
let browser;
try {
  browser = await chromium.launch();
  for (const [width, theme] of [[390, "light"], [1280, "dark"]]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 2 });
    const page = await context.newPage();
    await page.addInitScript((t) => {
      localStorage.setItem("acelya-theme", t);
      localStorage.setItem("acelya-sound-muted", "1");
      for (const k of Object.keys(localStorage)) {
        if (k.startsWith("acelya-atolye-v1:biyomekanik-ve-eklem-kaldiraci:")) localStorage.removeItem(k);
      }
    }, theme);
    const errors = [];
    const skipErr = (msg) => /digest|Failed to load resource.*404/.test(msg);
    page.on("pageerror", (e) => { if (!skipErr(e.message)) errors.push(e.message); });
    page.on("console", (m) => { if (m.type() === "error" && !skipErr(m.text())) errors.push(m.text()); });
    const hasDigest = fs.existsSync(join(ROOT, "shared", "digest", `${SLUG}.js`));
    page.on("response", (r) => {
      if (r.status() >= 400 && (hasDigest || !r.url().includes(`/shared/digest/${SLUG}.js`))) {
        errors.push(`${r.status()} ${r.url()}`);
      }
    });

    await page.goto(`http://127.0.0.1:${port}/${SLUG}.html`, { waitUntil: "networkidle" });

    const dirsekRead = await page.locator("#dirsek [data-result]").allTextContents();
    ok(dirsekRead[0].includes("N"), "dirsek F_m yüklendi");
    ok(!dirsekRead.includes("—"), "dirsek boş yok");

    await page.locator("#dirsek").getByRole("button", { name: "Başlangıç değerleri" }).click();
    await page.waitForTimeout(200);

    for (const st of await canvasInkAll(page, "#dirsek canvas, #sinif canvas, #denge canvas")) {
      assertCanvasDrawn(st, { minInk: 120, minDistinct: 4, label: st.id || "canvas" });
      checks++;
    }

    const ws = page.locator("#dirsek-kuvvet-atolyesi");
    await ws.scrollIntoViewIfNeeded();
    await ws.locator("form[data-ready]").waitFor({ state: "visible", timeout: 15000 });
    if (await ws.locator(".workshop-comparison").isVisible()) {
      await ws.getByRole("button", { name: "Yanıtımı düzenle" }).click();
    }
    await page.evaluate(() => {
      const mc = document.getElementById("dirsek-mc");
      mc.value = "20";
      mc.dispatchEvent(new Event("input", { bubbles: true }));
      document.getElementById("dirsek-gerekce").value = "Moment küçük sanıyorum.";
    });
    await ws.locator('button[type="submit"]').click();
    ok(await ws.locator(".workshop-comparison").isVisible(), "atölye karşılaştırma");

    await ws.getByRole("button", { name: "Yanıtımı düzenle" }).click();
    await page.evaluate(() => {
      document.getElementById("dirsek-mc").value = "170";
      document.getElementById("dirsek-gerekce").value = "F_m = m g d / d_m yaklaşık 170 N.";
    });
    await ws.locator('button[type="submit"]').click();
    const cmp = await ws.locator(".workshop-comparison").innerText();
    ok(cmp.includes("örtüşüyor") || cmp.includes("170"), "doğru atölye");

    await page.screenshot({ path: join(shotDir, `page-${width}-${theme}.png`), fullPage: true });
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2), `taşma yok ${width}px`);

    ok(errors.length === 0, `konsol temiz ${width}/${theme}: ${errors.join("; ")}`);
    await context.close();
  }
  console.log(`G ${SLUG}: ${checks - beforeBrowser} tarayıcı kontrolü PASS; ekran görüntüleri ${shotDir}/`);
} finally {
  if (browser) await browser.close();
  await new Promise((done) => server.close(done));
}