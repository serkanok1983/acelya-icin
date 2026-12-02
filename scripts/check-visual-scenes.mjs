// node scripts/check-visual-scenes.mjs [--slug pong] [--partial] [--base https://.../] [--jobs 3]
import assert from "node:assert/strict";
import { createReadStream, existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { assertCanvasDrawn, canvasInk } from "./lib/canvas-check.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const { values: opts } = parseArgs({
  options: {
    base: { type: "string" },
    slug: { type: "string", multiple: true },
    partial: { type: "boolean" },
    jobs: { type: "string", default: "3" },
  },
});
const jobs = Number(opts.jobs);
assert(Number.isInteger(jobs) && jobs > 0 && jobs <= 12, "--jobs için 1–12 arasında tam sayı seçin");
let slugs = readdirSync(resolve(root, "shared/digest"))
  .filter((f) => f.endsWith(".js"))
  .map((f) => f.slice(0, -3))
  .sort();
if (opts.partial)
  slugs = slugs.filter((slug) =>
    readFileSync(resolve(root, slug + ".html"), "utf8").includes('src="shared/visual/player.js"'),
  );
if (opts.slug) {
  for (const slug of opts.slug)
    assert(slugs.includes(slug), "Katalogda veya seçili kapsamda ders yok: " + slug);
  slugs = [...new Set(opts.slug)];
}
assert(slugs.length, "Denetlenecek görsel anlatım bulunamadı");

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
};
function localServer() {
  return createServer((req, res) => {
    let path;
    try {
      path = resolve(root, "." + decodeURIComponent(new URL(req.url, "http://localhost").pathname));
    } catch {
      res.writeHead(400).end();
      return;
    }
    if (!path.startsWith(resolve(root) + sep) || !existsSync(path) || !statSync(path).isFile()) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { "Content-Type": mime[extname(path)] || "application/octet-stream" });
    createReadStream(path)
      .on("error", () => res.destroy())
      .pipe(res);
  });
}

// Göstergenin gerçek çözünürlüğündeki tüm RGBA piksellerini karşılaştır.
// Küçülterek örneklemek, tek piksel kalınlığındaki kılavuz çizgilerini atlayabilir.
function inspectLesson(host) {
  const shadow = host.shadowRoot,
    canvas = shadow.querySelector("canvas"),
    rail = shadow.querySelector(".time");
  const chapters = [...shadow.querySelectorAll(".chapters button")],
    options = [...shadow.querySelectorAll(".scenarios input")];
  const result = { problems: [], options: options.length };
  const require = (cond, detail) => {
    if (!cond) result.problems.push(detail);
  };
  require(options.length >= 2, "İki koşul arasında seçim yapılamıyor");
  require(shadow.querySelector('.rate select')?.options.length === 6, "Oynatma hızı seçenekleri eksik");
  const panel = shadow.querySelector(".comparison");
  if (panel) {
    panel.querySelector("summary").click();
    require(panel.open, "Sonuç karşılaştırması açılmadı");
    const rows = [...panel.querySelectorAll("dl > div")];
    require(rows.length === options.length && rows.every((row, i) =>
      row.querySelector("dt").textContent === options[i].parentElement.textContent &&
      row.querySelector("dd").textContent.trim()), "Her koşul için adıyla eşleşen sonuç gerekli");
  }
  const width = canvas.getBoundingClientRect().width;
  require(width >= 120, "Görsel alan 120 px altında");
  require(Math.abs(canvas.getBoundingClientRect().height * 2 - width) <= 2, "Tuval 2:1 oranını kaybetti");
  const hostBox = host.getBoundingClientRect();
  require(hostBox.left >= -1 &&
    hostBox.right <= document.documentElement.clientWidth + 1, "Oynatıcı sayfada yatay taşıyor");
  for (const selector of [".window", ".transport", ".chapters", ".caption", ".scenarios"]) {
    const el = shadow.querySelector(selector);
    require(el.scrollWidth <= el.clientWidth + 2, selector + " kendi alanını aşıyor");
  }
  const sampled = document.createElement("canvas");
  sampled.width = canvas.width;
  sampled.height = canvas.height;
  const context = sampled.getContext("2d", { willReadFrequently: true });
  function signature() {
    context.clearRect(0, 0, sampled.width, sampled.height);
    context.drawImage(canvas, 0, 0);
    const bytes = context.getImageData(0, 0, sampled.width, sampled.height).data;
    const pixels = new Uint32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4);
    let ink = 0,
      hash = 2166136261;
    for (let i = 0; i < pixels.length; i++) {
      if (bytes[i * 4 + 3] > 12) ink++;
      hash = Math.imul(hash ^ pixels[i], 16777619);
    }
    require(ink > 16, "Çizim boş görünüyor (" + ink + " piksel)");
    return hash >>> 0;
  }
  const seek = (ms) => {
    rail.value = ms;
    rail.dispatchEvent(new Event("input", { bubbles: true }));
  };
  const chapterTexts = [];
  for (const button of chapters) {
    button.click();
    const caption = shadow.querySelector(".caption p").textContent.trim(),
      title = button.textContent.trim();
    require(title &&
      caption &&
      button.getAttribute("aria-pressed") === "true", "Etkin adım veya açıklama eksik");
    require(canvas
      .getAttribute("aria-label")
      ?.includes(caption), "Tuvalin erişilebilir açıklaması adımla değişmedi");
    chapterTexts.push(caption);
  }
  require(chapters.length >= 3 &&
    new Set(chapterTexts).size === chapters.length, "En az üç farklı anlatım adımı gerekli");
  const times = [0, 180, 425, 565, 805, 1000];
  function sequence() {
    return times.map((time) => {
      seek(time);
      require(Number(rail.value) === time, "Zaman değişmedi");
      return signature();
    });
  }
  const first = sequence();
  require(new Set(first).size >= 3, "Altı örnekte üç farklı çizim karesi bulunamadı");
  for (const radio of options.slice(1)) {
    const before = rail.value;
    radio.click();
    require(rail.value === before, "Koşul seçimi zaman imlecini sıfırladı");
    require(canvas.getAttribute("aria-label").includes(radio.parentElement.textContent), "Tuval açıklamasında seçili koşul yok");
    if (panel) require(panel.querySelector(".selected dt")?.textContent === radio.parentElement.textContent,
      "Sonuç karşılaştırmasında seçili koşul güncellenmedi");
    require(radio.checked, "Alternatif koşul seçilemedi");
    const next = sequence();
    require(next.some((hash, i) => hash !== first[i]), "Alternatif koşul görsel sonucu değiştirmedi: " +
      radio.parentElement.textContent.trim());
  }
  if (panel) {
    options[0].click();
    require(sequence().every((hash, i) => hash === first[i]), "İlk koşula dönüldüğünde çizim yeniden üretilemedi");
    panel.querySelector("summary").click();
  } else if (options.length) options[0].click();
  return result;
}

async function checkPlayerControls(page, host) {
  const rail = host.locator(".time"),
    play = host.locator(".play"),
    zoom = host.locator(".zoom");
  await host.scrollIntoViewIfNeeded();
  await rail.focus();
  await rail.press("Home");
  assert.equal(await rail.inputValue(), "0");
  await rail.press("ArrowRight");
  assert(Number(await rail.inputValue()) > 0, "Zaman çubuğu ok tuşuna yanıt vermedi");
  await rail.press("End");
  assert.equal(await rail.inputValue(), "1000");
  await play.focus();
  await play.press("Space");
  await page.waitForFunction(
    () => {
      const s = document.querySelector("#gorsel-anlatim").shadowRoot;
      const v = Number(s.querySelector(".time").value);
      return s.querySelector(".play").dataset.playing === "true" && v > 0 && v < 1000;
    },
    null,
    { timeout: 5000 },
  );
  await play.press("Space");
  assert.equal(await play.getAttribute("data-playing"), "false");
  await zoom.click();
  assert.equal(await zoom.getAttribute("aria-pressed"), "true");
  assert(
    await host.locator(".window").evaluate((w) => w.scrollWidth > w.clientWidth),
    "Büyütme kaydırılabilir alan açmadı",
  );
  await zoom.click();
  assert.equal(await zoom.getAttribute("aria-pressed"), "false");
}

// Tarayıcı saatini denetleyerek aynı süre boyunca gerçek oynatıcının
// hangi kareye vardığını ölç. Test makinesinin çizim hızından bağımsızdır.
async function checkPlaybackRates(browser, url) {
  const page = await browser.newPage({ reducedMotion: "reduce", serviceWorkers: "block" });
  try {
    await page.clock.install();
    await page.clock.pauseAt(new Date(Date.now() + 1000));
    await page.goto(url);
    const host = page.locator("acelya-sahne[data-ready=true]");
    await host.waitFor({ state: "attached" });
    await host.evaluate(el => el.scrollIntoView());
    await page.clock.runFor(80);
    const rate = host.getByRole("combobox", { name: "Oynatma hızı" });
    const initial = await rate.inputValue();
    assert.equal(initial, "1", "Yeni tarayıcıda varsayılan hız");
    const rail = host.locator(".time");
    const play = host.locator(".play");
    const jump = value => rail.evaluate((el, n) => {
      el.value = n;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }, value);
    const clickPlay = () => play.evaluate(el => el.click());
    const moves = [];
    for (const value of ["0.5", "1", "2"]) {
      await jump(200);
      await rate.selectOption(value);
      await clickPlay();
      await page.clock.runFor(1024);
      moves.push(Number(await rail.inputValue()) - 200);
      await clickPlay();
    }
    assert(moves[0] > 0 && Math.abs(moves[1] - 2 * moves[0]) <= 2 &&
      Math.abs(moves[2] - 2 * moves[1]) <= 2, "Hız zamanla orantılı ilerlemeli: " + moves);
    const paused = await rail.inputValue();
    await rate.selectOption("0.75");
    await page.clock.runFor(240);
    assert.equal(await rail.inputValue(), paused, "Duraklatılmış anlatım hız değişince ilerledi");
    await clickPlay();
    await page.clock.runFor(256);
    const running = await rail.inputValue();
    await rate.selectOption("1.5");
    assert.equal(await play.getAttribute("data-playing"), "true");
    assert.equal(await rail.inputValue(), running, "Hız değişince oynatım konumu kayboldu");
    await page.clock.runFor(256);
    assert(Number(await rail.inputValue()) > Number(running));
    await jump(998);
    await clickPlay();
    await page.clock.runFor(512);
    assert.equal(await rail.inputValue(), "1000");
    assert.equal(await play.getAttribute("data-playing"), "false");
    await clickPlay();
    await page.clock.runFor(256);
    assert(Number(await rail.inputValue()) < 100, "Yeniden oynatma başlangıca dönmedi");
    await page.reload();
    assert.equal(await rate.inputValue(), "1.5", "Tercih yeniden açılışta kayboldu");
    await page.evaluate(() => localStorage.setItem("acelya-gorsel-oynatma-hizi", "99"));
    await page.reload();
    assert.equal(await rate.inputValue(), "1", "Geçersiz kayıtta varsayılan hız kullanılmalı");
    await page.addInitScript(() => {
      for (const method of ["getItem", "setItem"]) {
        const original = Storage.prototype[method];
        Storage.prototype[method] = function(key, ...values) {
          if (key === "acelya-gorsel-oynatma-hizi") throw new DOMException("Depolama kapalı", "SecurityError");
          return original.call(this, key, ...values);
        };
      }
    });
    await page.reload();
    assert.equal(await rate.inputValue(), "1");
    await rate.selectOption("1.25");
    assert.equal(await rate.inputValue(), "1.25", "Kayıt engellendiğinde hız seçimi çalışmalı");
  } finally {
    await page.close();
  }
}

const targets = [
  { name: "telefon", width: 390, height: 844, mobile: true },
  { name: "masaüstü", width: 1280, height: 900, mobile: false },
];
const queue = targets.flatMap((profile) =>
  slugs.map((slug, index) => ({ slug, profile, sample: index === 0 })),
);
const failures = [];
let server,
  browser,
  base,
  index = 0,
  completed = 0,
  choices = 0;
try {
  if (opts.base) {
    base = new URL(opts.base);
    if (!base.pathname.endsWith("/")) base.pathname += "/";
  } else {
    server = localServer();
    await new Promise((ready, reject) => server.once("error", reject).listen(0, "127.0.0.1", ready));
    base = new URL("http://127.0.0.1:" + server.address().port + "/");
  }
  browser = await chromium.launch();
  await checkPlaybackRates(browser, new URL(slugs[0] + ".html", base).href);
  async function worker() {
    // İki genişlik farklı gerçek tarayıcı bağlamlarında çalışır. Ortak bağlam
    // her derste yeni bir gezinme yaparken yerel yazıtiplerini önbellekte tutar.
    const sessions = new Map();
    try {
      while (index < queue.length) {
        const { slug, profile, sample } = queue[index++];
        let page = sessions.get(profile.name);
        if (!page) {
          const context = await browser.newContext({
            viewport: { width: profile.width, height: profile.height },
            isMobile: profile.mobile,
            hasTouch: profile.mobile,
            locale: "tr-TR",
            reducedMotion: "reduce",
            serviceWorkers: "block",
          });
          page = await context.newPage();
          sessions.set(profile.name, page);
          page.setDefaultTimeout(10000);
        }
        const errors = [];
        const onError = (e) => errors.push(e.message);
        page.on("pageerror", onError);
        try {
          const response = await page.goto(new URL(slug + ".html", base).href, {
            waitUntil: "domcontentloaded",
            timeout: 45000,
          });
          assert(response?.ok(), "Ders adresi HTTP " + response?.status());
          const host = page.locator("acelya-sahne[data-ready=true]");
          await host.waitFor({ state: "attached" });
          await page.waitForFunction(
            () => {
              const host = document.querySelector("acelya-sahne");
              return !!host?.shadowRoot?.querySelector('link[rel="stylesheet"]')?.sheet;
            },
            null,
            { timeout: 10000 },
          );
          assert.equal(
            await page.locator("body").getAttribute("data-page"),
            slug,
            "Ders kimliği ile adres uyuşmuyor",
          );
          if (sample) {
            await host.scrollIntoViewIfNeeded();
            assert.equal(
              await host.locator(".play").getAttribute("data-playing"),
              "false",
              "Azaltılmış hareket tercihinde anlatım kendiliğinden başladı",
            );
            assertCanvasDrawn(await canvasInk(host.locator("canvas")), {
              minInk: 40,
              minDistinct: 3,
              label: slug,
            });
          }
          const audit = await host.evaluate(inspectLesson);
          assert.deepEqual(audit.problems, []);
          if (sample) await checkPlayerControls(page, host);
          assert.deepEqual(errors, [], "Ders sayfasında tarayıcı hatası: " + errors.join(" / "));
          if (profile.mobile && audit.options) choices++;
        } catch (e) {
          failures.push(profile.name + " · " + slug + " · " + e.message);
          console.error(failures.at(-1));
        } finally {
          page.off("pageerror", onError);
          completed++;
          if (completed % 100 === 0) console.log(completed + "/" + queue.length + " görünüm denetlendi");
        }
      }
    } finally {
      await Promise.all([...sessions.values()].map((p) => p.context().close()));
    }
  }
  await Promise.all(Array.from({ length: Math.min(jobs, queue.length) }, () => worker()));
  assert.equal(failures.length, 0, failures.length + " ders görünümünde hata");
  console.log(
    slugs.length +
      " ders · " +
      queue.length +
      " telefon/masaüstü görünümü · " +
      choices +
      " koşul seçilebilen sahne · tüm çizim ve denetimler geçti.",
  );
} finally {
  await browser?.close();
  if (server) await new Promise((r) => server.close(r));
}
