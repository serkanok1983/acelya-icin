// Etik ve ahlak felsefesi: çekirdeğin bağımsız denetimi.
// Toplam fayda count×delta ile; evrensellik öğretim tablosu sayfadan bağımsız kopyalanmış; erdem ortası 50 ve sapma |v−50|/50.
import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
const SLUG = "etik-ve-ahlak-felsefesi";
const html = fs.readFileSync(new URL(`../${SLUG}.html`, import.meta.url), "utf8");
const source = html.split("/* KERNEL-BEGIN */")[1]?.split("/* KERNEL-END */")[0];
assert(source, "Çekirdek sınırları gerekli");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context);
const K = context.window.LessonModel;
let checks = 0;
const eq = (a, b, m) => {
  assert(JSON.stringify(a) === JSON.stringify(b), (m ? m + ": " : "") + JSON.stringify(a) + " ≠ " + JSON.stringify(b));
  checks++;
};
const ok = (c, m) => {
  assert(c, m);
  checks++;
};
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, (m || "") + ` ${a} ≈ ${b}`);

function refTotal(groups) {
  return groups.reduce((s, g) => {
    const c = Math.max(0, Math.min(100, Math.round(Number(g.count))));
    const d = Math.max(-10, Math.min(10, Math.round(Number(g.delta))));
    return s + c * d;
  }, 0);
}

/* 1. Utilitarizm */
eq(K.UTIL_OPTIONS.map((o) => o.id), ["A", "B", "C", "D"]);
for (const id of ["A", "B", "C", "D"]) {
  const g = K.UTIL_DEFAULTS[id];
  eq(K.optionTotal(g), refTotal(g), "varsayılan " + id);
}
eq(K.rankUtilities(K.UTIL_DEFAULTS).best, ["B"]);
eq(K.rankUtilities(K.UTIL_DEFAULTS).max, 130);
eq(K.groupUtility(12, 3), 36);
eq(K.groupUtility(12.4, 3.6), 48);
assert.throws(() => K.optionTotal(null));
checks++;

/* 2. Evrensellik — bağımsız tablo */
const REF = {
  soz: { vaat: [true, false], yalan_can: [false, true], sahte_vaat: [false, true] },
  yalan: { vaat: [false, true], yalan_can: [true, false], sahte_vaat: [true, false] },
  zimmet: { vaat: [false, true], yalan_can: [false, true], sahte_vaat: [false, true] },
};
for (const [maxim, cases] of Object.entries(REF)) {
  for (const [cid, [pass, undermine]] of Object.entries(cases)) {
    const u = K.universalTest(maxim, cid);
    eq([u.pass, u.undermine], [pass, undermine], maxim + "/" + cid);
  }
}
eq(K.consistencyScore("soz", ["vaat", "yalan_can", "sahte_vaat"]).score, 1 / 3);
eq(K.consistencyScore("yalan", ["vaat", "yalan_can", "sahte_vaat"]).score, 2 / 3);
eq(K.dutyConflict("yalan_can", { yalan_can: "b" }).conflict, true);
eq(K.dutyConflict("yalan_can", { yalan_can: "a" }).conflict, false);

/* 3. Erdem */
eq(K.VIRTUE_MEAN, 50);
eq(K.virtueDeviation(50).side, "mean");
eq(K.virtueDeviation(47).side, "deficiency");
eq(K.virtueDeviation(53).side, "excess");
near(K.virtueDeviation(75).distance, 0.5, 1e-12, "sapma 75");
near(K.virtueDeviation(25).deviation, -0.5, 1e-12);

/* 4. Atölye */
eq(K.workshopLean("evet", "hayir").lean, "sonuc_agirlikli");
eq(K.workshopLean("evet", "evet").lean, "sonuccu");
eq(K.workshopLean("hayir", "hayir").lean, "odev_agirlikli");
eq(K.workshopLean("hayir", "evet").lean, "celiskili");

/* Sayfa kuralları */
const title = html.match(/<title>([^<]+)<\/title>/)[1];
ok(title.length <= 80, "başlık uzunluğu");
ok(/data-page="etik-ve-ahlak-felsefesi"/.test(html));
ok(!/<script[^>]+src="https?:/.test(html), "dış betik yok");
ok(!/[̀-ͯ⃗]/.test(html.normalize("NFC")), "birleşik işaret yok");
ok(!/type\s*=\s*["']number["']/i.test(html), "type=number yok");
const text = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
ok(text.includes("hangi görüşün doğru olduğunu ilan etmez"), "yansızlık");
ok(html.includes('href="felsefi-dusunce-deneyleri.html"'));
ok(html.includes('href="mantik-ve-argumantasyon.html"'));
ok(html.includes('href="bilinc-kuramlari.html"'));
ok(html.includes("plato.stanford.edu"));
ok(html.includes("iep.utm.edu"));
ok(html.includes("britannica.com"));
ok(Object.isFrozen(K), "LessonModel dondurulmuş");

console.log(`G etik: ${checks.toLocaleString("tr-TR")} bağımsız çekirdek kontrolü PASS`);

if (process.argv.includes("--browser")) {
  const { chromium } = await import("playwright");
  const { createServer } = await import("node:http");
  const { join, extname } = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const root = fileURLToPath(new URL("../", import.meta.url));
  const shotDir = join(root, ".shots/tmp-g-etik-ve-ahlak-felsefesi");
  fs.mkdirSync(shotDir, { recursive: true });
  const server = createServer((req, res) => {
    const file = join(root, decodeURIComponent(new URL(req.url, "http://localhost").pathname));
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.setHeader("Content-Type", ({ ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" })[extname(file)] || "application/octet-stream");
    res.end(fs.readFileSync(file));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  let browser;
  const before = checks;
  try {
    browser = await chromium.launch();
    for (const [width, theme] of [[390, "light"], [1280, "dark"]]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: width === 390 ? 2 : 1, hasTouch: width === 390 });
      await page.addInitScript((t) => {
        localStorage.setItem("acelya-theme", t);
        localStorage.setItem("acelya-sound-muted", "1");
      }, theme);
      page.setDefaultTimeout(12000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
      page.on("response", (r) => { if (r.status() >= 400 && !r.url().includes(`/shared/digest/${SLUG}.js`)) errors.push(r.status() + " " + r.url()); });
      await page.goto(`http://127.0.0.1:${server.address().port}/${SLUG}.html`);
      await page.waitForSelector("#utBest", { timeout: 8000 });
      await page.screenshot({ path: join(shotDir, `${width}-${theme}.png`), fullPage: true });
      const has = async (id, sub) => {
        const t = await page.locator("#" + id).textContent();
        assert(t.includes(sub), `${id} @ ${width}: "${t}" içinde "${sub}" yok`);
        checks++;
      };
      const noflow = async (tag) => {
        ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `taşma ${tag} ${width}`);
      };
      await has("utBest", "B");
      await has("utDefault", "130");
      await page.locator("#utB1d").evaluate((e, v) => { e.value = String(v); e.dispatchEvent(new Event("input", { bubbles: true })); }, 8);
      await has("utBest", "B");
      await page.locator("#odevMaxim").selectOption("zimmet");
      await has("odevCons", "% 0");
      await page.locator('[data-case="yalan_can"][data-act="b"]').click();
      await has("odevConf", "vaka");
      await page.locator("#vd-courage").evaluate((e) => { e.value = "80"; e.dispatchEvent(new Event("input", { bubbles: true })); });
      await has("vdStatus", "eksen");
      await page.locator("#vgMakas").selectOption("evet");
      await page.locator("#vgKopru").selectOption("hayir");
      await page.locator("#vgGerekce").fill("Makasta yan etki, köprüde araç kullanımı öğretim ayrımı.");
      await page.locator("#vagon-ikilemi-atolyesi form").evaluate((f) => f.requestSubmit());
      await page.waitForSelector(".workshop-comparison:not([hidden])", { timeout: 5000 });
      ok(await page.locator(".workshop-comparison").isVisible(), "atölye karşılaştırma");
      await page.locator("nav.lesson-nav a[href='#sonucculuk']").click();
      await noflow("sonucculuk");
      await page.locator("nav.lesson-nav a[href='#erdem']").click();
      await noflow("erdem");
      const unlabeled = await page.evaluate(() => [...document.querySelectorAll(".app-content input,.app-content select")].filter((e) => !document.querySelector(`label[for="${e.id}"]`) && !e.closest("label") && !e.getAttribute("aria-label")).map((e) => e.id));
      assert.deepEqual(unlabeled, []);
      checks++;
      eq(errors, [], "konsol hatası " + width);
    }
  } finally {
    if (browser) await browser.close();
    server.close();
  }
  console.log(`G etik tarayıcı: +${checks - before} kontrol, ekran görüntüleri ${shotDir}`);
}