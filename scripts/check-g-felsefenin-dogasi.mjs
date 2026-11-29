// Felsefenin doğası: çekirdeğin bağımsız denetimi.
// Soru anahtarı, geçerlilik tablosu ve ızgara yerleşimleri sayfadaki sabit listelerden bağımsız elle yazılmıştır.
import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const SLUG = "felsefenin-dogasi";
const html = fs.readFileSync(new URL(`../${SLUG}.html`, import.meta.url), "utf8");
const source = html.split("/* KERNEL-BEGIN */")[1]?.split("/* KERNEL-END */")[0];
assert(source, "Çekirdek sınırları gerekli");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context);
const K = context.window.FelsefeDoga;
let checks = 0;
const eq = (a, b, m) => {
  assert(JSON.stringify(a) === JSON.stringify(b), (m ? m + ": " : "") + JSON.stringify(a) + " ≠ " + JSON.stringify(b));
  checks++;
};
const ok = (c, m) => {
  assert(c, m);
  checks++;
};

ok(Object.isFrozen(K) && Object.isFrozen(K.QUESTIONS), "çekirdek dondurulmuş");

/* Bağımsız soru anahtarı */
const EXP_Q = {
  q1: "ampirik", q2: "kavramsal", q3: "sozel", q4: "yanlis", q5: "kavramsal",
  q6: "ampirik", q7: "sozel", q8: "kavramsal", q9: "kavramsal", q10: "yanlis",
};
eq(K.QUESTIONS.map((q) => q.id), Object.keys(EXP_Q));
for (const [id, cat] of Object.entries(EXP_Q)) {
  eq(K.QUESTIONS.find((q) => q.id === id).cat, cat, id);
  eq(K.sortVerdict(id, cat).ok, true, id);
  const wrong = cat === "ampirik" ? "kavramsal" : "ampirik";
  eq(K.sortVerdict(id, wrong).ok, false, id + " yanlış");
}
/* puan sayımı: bağımsız sayım */
for (let r = 0; r < 80; r++) {
  const ans = {};
  let n = 0, hit = 0;
  for (const id of Object.keys(EXP_Q)) {
    if (Math.random() < 0.65) {
      const pick = ["ampirik", "kavramsal", "sozel", "yanlis"][(r + n) % 4];
      ans[id] = pick;
      n++;
      if (pick === EXP_Q[id]) hit++;
    }
  }
  eq(K.sortScore(ans), { ok: hit, n, total: 10 }, "sortScore " + r);
}

/* Argüman: bağımsız geçerlilik ve sağlamlık */
const VAL = { barbara: true, sonuc: false };
const SND = { barbara: true, sonuc: false };
eq(Object.keys(K.ARG).sort(), ["barbara", "sonuc"]);
for (const [cid, valid] of Object.entries(VAL)) {
  eq(K.ARG[cid].valid, valid, cid);
  const marks = Object.fromEntries(K.ARG[cid].cards.map((c) => [c.id, c.role]));
  const st = K.argStructure(cid, marks);
  eq(st, { complete: true, correct: 3, total: 3, ok: true }, cid + " yapı");
  const m = K.argMetrics(cid, marks, valid, SND[cid]);
  eq(m.valid, valid);
  eq(m.sound, SND[cid]);
  eq(m.structureOk, true);
  eq(m.valJudgment, true);
  eq(m.soundJudgment, true);
}
/* yapı: tek kart eksik */
eq(K.argStructure("barbara", { b1: "premise", b2: "premise" }).complete, false);
/* kullanıcı geçerliliği ters */
const mBad = K.argMetrics("sonuc", { s1: "premise", s2: "premise", s3: "conclusion" }, true, true);
eq(mBad.valJudgment, false);
eq(mBad.soundJudgment, false);

/* Bilme ızgarası — bağımsız hücreler */
const EXP_G = {
  g1: "apriori-analitik", g2: "aposteriori-sentetik", g3: "apriori-analitik", g4: "aposteriori-sentetik",
  g5: "apriori-sentetik", g6: "aposteriori-sentetik", g7: "apriori-analitik", g8: "aposteriori-sentetik",
};
eq(K.STATEMENTS.map((s) => s.id), Object.keys(EXP_G));
for (const [id, cell] of Object.entries(EXP_G)) {
  eq(K.STATEMENTS.find((s) => s.id === id).cell, cell, id);
  eq(K.gridVerdict(id, cell).ok, true);
  eq(K.gridVerdict(id, "apriori-sentetik").ok, cell === "apriori-sentetik");
}
for (let r = 0; r < 60; r++) {
  const places = {};
  let n = 0, hit = 0;
  for (const id of Object.keys(EXP_G)) {
    if (Math.random() < 0.7) {
      const cell = Object.values(EXP_G)[(n + r) % 4];
      places[id] = cell;
      n++;
      if (cell === EXP_G[id]) hit++;
    }
  }
  eq(K.gridScore(places), { ok: hit, n, total: 8 }, "gridScore " + r);
}

eq(K.WORKSHOP.key, "b");
eq(K.fmt(10000), "10 000");
eq(K.fmt(-1.5, 1), "−1,5");

/* Sayfa kuralları */
const title = html.match(/<title>([^<]*)<\/title>/)[1];
ok(title.length <= 80, title);
ok(html.includes('data-page="felsefenin-dogasi"'));
ok(html.includes('id="soru-turleri"'));
ok(html.includes('id="arguman"'));
ok(html.includes('id="bilme"'));
ok(html.includes('id="felsefi-soru-atolyesi"'));
ok(!/type\s*=\s*["']number["']/i.test(html), "type=number yok");
ok(!/<script[^>]+src="https?:/.test(html), "CDN yok");
ok(!/[\u{1F300}-\u{1FAFF}]/u.test(html), "emoji yok");
ok(html.includes("plato.stanford.edu"));
ok(html.includes("iep.utm.edu"));
ok(html.includes("britannica.com"));
ok(html.includes('href="felsefi-dusunce-deneyleri.html"'));
ok(html.includes('href="mantik-ve-argumantasyon.html"'));
ok(html.includes('href="etik-ve-ahlak-felsefesi.html"'));
ok(html.includes('href="bilinc-kuramlari.html"'));
ok(!/localStorage\.setItem|sessionStorage/.test(html.split("</style>")[1] || ""), "lab oturumu dış depolama yazmıyor");

console.log(`G felsefenin-dogasi: ${checks.toLocaleString("tr-TR")} bağımsız çekirdek kontrolü PASS`);

if (process.argv.includes("--browser")) {
  const { chromium } = await import("playwright");
  const { createServer } = await import("node:http");
  const { join, extname } = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const root = fileURLToPath(new URL("../", import.meta.url));
  const shotDir = join(root, ".shots/tmp-g-felsefenin-dogasi");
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
      page.on("console", (m) => {
        if (m.type() === "error") {
          const t = m.text();
          if (/Failed to load resource.*404/.test(t)) return;
          errors.push(t);
        }
      });
      page.on("response", (r) => { if (r.status() >= 400 && !r.url().includes("digest")) errors.push(r.status() + " " + r.url()); });
      await page.goto(`http://127.0.0.1:${server.address().port}/${SLUG}.html`);
      await page.waitForSelector("#stQIdx", { timeout: 8000 });
      const has = async (id, sub) => {
        const t = await page.locator("#" + id).textContent();
        assert(t.includes(sub), `#${id}: "${t}" içinde "${sub}" yok (${width})`);
        checks++;
      };
      const click = (id) => page.locator("#" + id).click();
      const noflow = async (tag) => ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `taşma ${tag} ${width}`);

      await page.screenshot({ path: join(shotDir, `${width}-${theme}-ust.png`), fullPage: false });
      await has("stQIdx", "1 / 10");
      await click("stQ-ampirik");
      await has("stQScore", "1 / 1");
      await has("stQStatus", "Ampirik");
      await click("stQReset");
      await has("stQScore", "0 / 0");

      await page.locator('a[href="#arguman"]').click();
      await page.locator("#stArgCards [data-card='b1'][data-role='premise']").click();
      await page.locator("#stArgCards [data-card='b2'][data-role='premise']").click();
      await page.locator("#stArgCards [data-card='b3'][data-role='conclusion']").click();
      await has("stArgStruct", "3 / 3");
      await click("stValEvet");
      await click("stSoundEvet");
      await has("stArgStatus", "uyumlu");
      await page.locator("#stArgCounter").check();
      await has("stArgCounterBox", "Karşı model");

      await page.locator("#stArgCase").selectOption("sonuc");
      await page.locator("#stArgCards [data-card='s1'][data-role='premise']").click();
      await page.locator("#stArgCards [data-card='s2'][data-role='premise']").click();
      await page.locator("#stArgCards [data-card='s3'][data-role='conclusion']").click();
      await click("stValHayir");
      await has("stArgTeach", "Geçersiz");
      await page.locator("#stArgCounter").check();
      await has("stArgCounterBox", "sokak");

      await page.locator('a[href="#bilme"]').click();
      await click("stG-aa");
      await has("stGScore", "1 / 1");
      await click("stGReset");

      await page.locator('.lesson-nav a[href="#felsefi-soru-atolyesi"]').click();
      await page.locator("#felsefi-soru").selectOption("b");
      await page.locator("#felsefi-gerekce").fill("Niyet ve sonuç kavramsal tartışma; diğerleri ölçüm.");
      await page.locator("#felsefi-soru-atolyesi form").evaluate((f) => f.requestSubmit());
      await page.waitForSelector(".workshop-comparison:not([hidden])", { timeout: 8000 });
      const cmp = await page.locator(".workshop-comparison").innerText();
      ok(cmp.includes("B · Etik") || cmp.includes("kavramsal"), "atölye karşılaştırma");
      checks++;

      await page.screenshot({ path: join(shotDir, `${width}-${theme}-tam.png`), fullPage: true });
      await noflow("sayfa");
      eq(await page.evaluate(() => Object.isFrozen(FelsefeDoga)), true);
      const unlabeled = await page.evaluate(() => [...document.querySelectorAll(".app-content input,.app-content select")].filter((e) => e.type !== "radio" && e.type !== "hidden" && !document.querySelector(`label[for="${e.id}"]`) && !e.closest("label") && !e.getAttribute("aria-label") && !e.closest("[role=group]")).map((e) => e.id));
      eq(unlabeled, []);
      assert.deepEqual(errors, []);
      checks++;
      await page.close();
    }
    console.log(`G felsefenin-dogasi tarayıcı: +${checks - before} kontrol, ekran görüntüleri ${shotDir} PASS`);
  } finally {
    await browser?.close();
    await new Promise((r) => server.close(r));
  }
}