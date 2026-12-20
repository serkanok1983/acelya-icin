// G · ritim-olcu-ve-poliritmi.html kalıcı denetimi.
// Başvurular sayfanın formüllerini yeniden kullanmaz: bağımsız gcd/lcm, ölçü süresi çarpımı,
// aksak sınıflandırıcı kuralları, birlikte vuruş kümesi taraması.
// Kullanım: node scripts/check-g-ritim-olcu-ve-poliritmi.mjs [--browser]
import fs from "node:fs";
import assert from "node:assert/strict";

const SLUG = "ritim-olcu-ve-poliritmi";
const html = fs.readFileSync(new URL(`../${SLUG}.html`, import.meta.url), "utf8");
const source = html.split("/* KERNEL-BEGIN */")[1]?.split("/* KERNEL-END */")[0];
assert(source, "KERNEL sınırları gerekli");
const win = {};
new Function("window", source)(win);
const K = win.LessonModel;
let checks = 0;
const abs = (a, b, tol, label = "") => { assert(Number.isFinite(a) && Math.abs(a - b) <= tol, `${label} ${a} ≠ ${b} (±${tol})`); checks++; };
const ok = (c, label) => { assert(c, label); checks++; };

const igcd = (a, b) => { let x = a, y = b; while (y) { const t = y; y = x % y; x = t; } return x; };
const ilcm = (a, b) => (a * b) / igcd(a, b);
const barRef = (n, bpm, denom) => n * (60 / bpm) * (4 / denom);

/* ── Kabuk ── */
ok(Object.isFrozen(K), "çekirdek dondurulmuş");
ok(!/fonts\.googleapis|cdn\.|<script src="https?:/.test(html), "dış betik yok");
const title = html.match(/<title>([^<]+)<\/title>/)[1];
ok(title === "Ritim, Ölçü ve Poliritmi: Vuruş ve Döngü" && title.length <= 80, "başlık");
ok(/data-page="ritim-olcu-ve-poliritmi"/.test(html), "data-page");
ok(/viewport-fit=cover/.test(html) && /<html lang="tr" class="app-root">/.test(html), "viewport");
ok(!/[̀-ͯ]/.test(html), "birleşik işaret yok");
ok(!/type="number"/.test(html), "type=number yok");
ok(!/\bname="length"\b/.test(html), 'name="length" yok');
ok(html.includes('id="olcu"') && html.includes('id="aksak"') && html.includes('id="poliritmi"') && html.includes('id="aksak-grup-atolyesi"'), "bölüm kimlikleri");
ok(/AcelyaWorkshopResponse\.mount/.test(html), "atölye mount");
for (const l of ["muzik-kurami-ve-akort", "fourier-ses", "aruz-ve-hece-olcusu", "sinemada-ses-ve-film-muzigi"]) {
  ok(html.includes(`href="${l}.html"`), "komşu " + l);
  ok(fs.existsSync(new URL(`../${l}.html`, import.meta.url)), "dosya " + l);
}
const site = fs.readFileSync(new URL("./check-site.mjs", import.meta.url), "utf8");
const prefixes = [...site.split("const SOURCE_PREFIXES = [")[1].split("];")[0].matchAll(/"(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
for (const u of [...html.matchAll(/href="(https:[^"]+)"/g)].map((m) => m[1])) {
  ok(prefixes.some((p) => u.startsWith(p)), "izinli kaynak " + u);
}
ok([...html.matchAll(/href="(https:[^"]+)"/g)].map((m) => m[1]).length >= 3, "en az üç kaynak");

/* ── LCM ── */
for (let t = 0; t < 80; t++) {
  const a = 2 + (t % 6), b = 2 + ((t * 3) % 6);
  abs(K.lcm(a, b), ilcm(a, b), 1e-12, `lcm ${a},${b}`);
  abs(K.gcd(a, b), igcd(a, b), 1e-12, `gcd ${a},${b}`);
}
abs(K.lcm(3, 2), 6, 1e-12, "LCM(3,2)");
abs(K.coincidencePeriod(3, 2), 6, 1e-12, "dönem 3,2");

/* ── Ölçü süresi ── */
abs(K.beatDurationSec(96, 4), barRef(1, 96, 4), 1e-12, "vuruş 96/4");
abs(K.barDurationSec(4, 96, 4), barRef(4, 96, 4), 1e-12, "varsayılan ölçü");
abs(K.barDurationSec(4, 96, 4), 2.5, 1e-9, "varsayılan 2,5 s");
for (const denom of [2, 4, 8, 16]) {
  for (const n of [2, 5, 9, 12]) {
    for (const bpm of [40, 96, 200]) {
      abs(K.barDurationSec(n, bpm, denom), barRef(n, bpm, denom), 1e-11, `${n}/${denom}@${bpm}`);
    }
  }
}
assert.throws(() => K.barDurationSec(0, 96, 4));
assert.throws(() => K.beatDurationSec(96, 3));
checks += 2;

/* ── Aksak sınıflandırıcı ── */
ok(K.classifyNineEight([3, 3, 3]).kind === "duz", "3+3+3 düz");
ok(K.classifyNineEight([3, 2, 2, 2]).kind === "aksak", "3+2+2+2 aksak");
ok(K.classifyNineEight([2, 2, 2, 3]).kind === "aksak", "2+2+2+3 aksak");
ok(K.classifyNineEight([2, 3, 2, 2]).kind === "aksak", "2+3+2+2 aksak");
ok(K.classifyNineEight([2, 2, 2, 2]).kind === "geçersiz", "8 değil");
const parsed = K.parseGrouping("3+2+2+2");
ok(parsed.join("+") === "3+2+2+2", "parse");
ok(K.workshopAksakAnswer().kind === "aksak", "atölye cevabı");
assert.throws(() => K.parseGrouping("a+b"));
checks++;

/* ── Birlikte vuruşlar ── */
{
  const { period, indices } = K.coincidenceIndices(3, 2, 6);
  abs(period, 6, 1e-12);
  ok(indices.join() === "0,6", "0 ve 6");
  const brute = [];
  for (let t = 0; t <= 6; t++) if (t % 3 === 0 && t % 2 === 0) brute.push(t);
  ok(brute.join() === indices.join(), "brute 3:2");
}

console.log(`G ${SLUG}: ${checks.toLocaleString("tr-TR")} bağımsız çekirdek kontrolü PASS`);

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
  const shotDir = fileURLToPath(new URL("../.shots/tmp-g-ritim-olcu-ve-poliritmi/", import.meta.url));
  fs.mkdirSync(shotDir, { recursive: true });
  const digestExists = fs.existsSync(new URL(`../shared/digest/${SLUG}.js`, import.meta.url));
  const digest404 = (u) => !digestExists && u.includes(`shared/digest/${SLUG}.js`);
  try {
    browser = await chromium.launch({ args: ["--mute-audio", "--autoplay-policy=no-user-gesture-required"] });
    for (const [theme, width] of [["light", 390], ["dark", 1280]]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      await page.addInitScript((t) => { localStorage.setItem("acelya-theme", t); localStorage.setItem("acelya-sound-muted", "0"); }, theme);
      page.setDefaultTimeout(15000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => { if (m.type() === "error" && !(digest404(m.text()) || /Failed to load resource/.test(m.text()))) errors.push(m.text()); });
      page.on("response", (r) => { if (r.status() >= 400 && !digest404(r.url())) errors.push(`${r.status()} ${r.url()}`); });
      await page.goto(`http://127.0.0.1:${server.address().port}/${SLUG}.html`);
      const read = (id) => page.locator("#" + id).textContent();
      const has = async (id, s) => { const t = await read(id); ok(t.includes(s), `#${id} "${t}" ⊅ "${s}"`); };
      const range = (id, v) => page.locator("#" + id).evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); }, String(v));
      const sel = (id, v) => page.locator("#" + id).selectOption(String(v));
      const settle = () => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const labels = async () => {
        const u = await page.evaluate(() => [...document.querySelectorAll("main input, main select")].filter((e) => !document.querySelector(`label[for="${e.id}"]`) && !e.closest("label")).map((e) => e.id));
        ok(u.length === 0, "etiketsiz: " + u.join(","));
      };
      const drawn = async (panel) => {
        for (const st of await canvasInkAll(page, `#${panel} canvas`)) assertCanvasDrawn(st, { minInk: 200, minDistinct: 3, label: panel + " " + st.id });
        checks++;
      };
      await labels();
      ok(await page.evaluate(() => Object.isFrozen(LessonModel)), "salt okunur çekirdek");
      await has("olcuBar", "2,50");
      await has("olcuSig", "4/4");
      await has("olcuBeat", "0,63");
      await drawn("olcu");
      await range("olcuN", 6);
      await sel("olcuUnit", 8);
      await range("olcuBpm", 120);
      await has("olcuBeat", "0,25");
      await has("olcuBar", "1,50");
      await has("olcuStatus", "iki ana vuruşun her biri 0,750 saniyedir");
      await page.click("#tab-aksak"); await settle();
      await sel("aksakPreset", "3+3+3");
      await has("aksakClass", "Düz");
      await sel("aksakPreset", "3+2+2+2");
      await has("aksakClass", "Aksak");
      await drawn("aksak");
      await page.click("#tab-poliritmi"); await settle();
      await has("poliLcm", "6");
      await range("poliA", 5); await range("poliB", 4); await settle();
      await has("poliLcm", "20");
      await drawn("poliritmi");
      await page.click("#poliPlay");
      await page.waitForFunction(() => /Çalıyor|kapalı|desteklemiyor/.test(document.getElementById("soundStatus").textContent));
      await page.click("#poliStop");
      await has("soundStatus", "durduruldu");
      await sel("aksak-mc", "aksak");
      await page.locator("#aksak-atolye-gerekce").fill("Üçlü grup var ve düzen 3+3+3 değil.");
      await page.locator("#aksak-grup-atolyesi form").evaluate((f) => f.requestSubmit());
      await page.waitForSelector("#aksak-grup-atolyesi [data-after-comparison]:not([hidden])");
      for (const t of ["olcu", "aksak", "poliritmi"]) {
        await page.click("#tab-" + t); await settle();
        ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px ${t}: taşma yok`);
      }
      ok(!(await page.locator("main").textContent()).includes("NaN"), "NaN yok");
      ok(errors.length === 0, "konsol: " + errors.join(" | "));
      for (const t of ["olcu", "aksak", "poliritmi"]) {
        await page.click("#tab-" + t); await settle();
        await page.screenshot({ path: `${shotDir}/${theme}-${width}-${t}.png`, fullPage: true });
      }
      await ctx.close();
    }
    console.log(`G ${SLUG}: ${checks - before} kalıcı tarayıcı kontrolü PASS; ekran görüntüleri .shots/tmp-g-ritim-olcu-ve-poliritmi/`);
  } finally {
    await browser?.close();
    await new Promise((r) => server.close(r));
  }
}
