// Yalnız çizim katmanını denetle. Oynatıcı ve gerçek sayfa için check-visual-scenes.mjs çalışır.
// node scripts/audit-lesson-frames.mjs [--dense] [--strict] [çıktı-klasörü] [ders ...]
import { chromium } from "playwright";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import assert from "node:assert/strict";

const dir = fileURLToPath(new URL("../shared/visual/", import.meta.url));
const { values, positionals: [folder, ...selected] } = parseArgs({
  options: { dense: { type: "boolean" }, strict: { type: "boolean" } },
  allowPositionals: true,
});
// İki yoğunlukta da aynı dört anı dışa aktar.
const intervals = values.dense ? 120 : 12;
const dest = resolve(folder || ".shots/frames");
mkdirSync(dest, { recursive: true });
const packs = readdirSync(dir).filter(n => n.endsWith(".js") && n !== "player.js")
  .sort((a, b) => Number(b.endsWith("-cizim.js")) - Number(a.endsWith("-cizim.js")));
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const read = name => readFileSync(resolve(dir, name), "utf8");
  // Gerçek oynatıcıdaki çizim araçlarını yalnız bu geçici sayfaya aç.
  const player = read("player.js").replace("window.AcelyaScenes = Object.freeze({",
    "window.makeGraphics = graphics; window.AcelyaScenes = Object.freeze({");
  await page.route("https://frames.test/player.js", r => r.fulfill({ contentType: "text/javascript", body: player }));
  await page.addScriptTag({ url: "https://frames.test/player.js" });
  await page.evaluate(() => {
    window.lessons = {};
    window.AcelyaScenes = { register(pack) { Object.assign(window.lessons, pack); } };
  });
  for (const name of packs) await page.addScriptTag({ content: read(name) });
  const slugs = await page.evaluate(() => Object.keys(window.lessons));
  assert.equal(slugs.length, 500);
  const rows = [];
  for (let offset = 0; offset < slugs.length; offset += 10) {
    const block = slugs.slice(offset, offset + 10).filter(s => !selected.length || selected.includes(s));
    if (!block.length) continue;
    const result = await page.evaluate(({ ids, intervals }) => {
      const canvas = (w, h) => {
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        return c.getContext("2d", { willReadFrequently: true });
      };
      const sheet = canvas(1280, ids.length * 188);
      const tiny = canvas(160, 80);
      const stats = [];
      sheet.fillStyle = "#10202b";
      sheet.fillRect(0, 0, sheet.canvas.width, sheet.canvas.height);
      ids.forEach((slug, index) => {
        const scene = window.lessons[slug];
        const ctx = canvas(800, 400), g = window.makeGraphics(ctx);
        const render = ctx.fillText.bind(ctx);
        const clipped = new Set(), overlaps = new Set(), labels = new Set();
        let boxes = [], minSize = 100, minInk = Infinity;
        ctx.fillText = function(value, x, y, ...rest) {
          const line = String(value);
          const m = ctx.measureText(line);
          const tr = ctx.getTransform();
          if (line.trim() && !tr.b && !tr.c && tr.a > 0 && tr.d > 0) {
            minSize = Math.min(minSize, parseFloat(ctx.font.match(/[\d.]+px/)?.[0]) || 100);
            const rect = {
              l: tr.e + tr.a * (x - m.actualBoundingBoxLeft), r: tr.e + tr.a * (x + m.actualBoundingBoxRight),
              t: tr.f + tr.d * (y - m.actualBoundingBoxAscent), b: tr.f + tr.d * (y + m.actualBoundingBoxDescent), line
            };
            labels.add(line);
            if (rect.l < -1 || rect.r > 801 || rect.t < -1 || rect.b > 401) clipped.add(line);
            for (const a of boxes) {
              if (Math.min(a.r, rect.r) - Math.max(a.l, rect.l) > 3 &&
                  Math.min(a.b, rect.b) - Math.max(a.t, rect.t) > 3 && a.line !== line) {
                overlaps.add(a.line + ' / ' + line);
              }
            }
            boxes.push(rect);
          }
          render(value, x, y, ...rest);
        };
        const row = 188 * index;
        sheet.font = "600 15px system-ui";
        sheet.fillStyle = "#a6f3de";
        sheet.fillText(slug, 6, row + 18);
        const motion = [], still = [], other = [];
        for (let choice = 0; choice < 2; choice++) {
          let last, changes = 0, frozen = 0;
          g.choice = choice;
          for (let frame = 0; frame <= intervals; frame++) {
            boxes = [];
            ctx.clearRect(0, 0, 800, 400);
            ctx.save();
            ctx.lineCap = ctx.lineJoin = "round";
            scene.draw(g, frame / intervals);
            ctx.restore();
            const slot = choice === 1 ? frame === intervals ? 3 : -1 :
              [intervals / 12, intervals / 2, intervals].indexOf(frame);
            if (slot >= 0) sheet.drawImage(ctx.canvas, slot * 320, row + 22, 318, 159);
            tiny.clearRect(0, 0, 160, 80);
            tiny.drawImage(ctx.canvas, 0, 0, 160, 80);
            const pixels = tiny.getImageData(0, 0, 160, 80).data;
            let delta = 0, ink = 0;
            for (let i = 0; i < pixels.length; i += 4) {
              if (pixels[i + 3]) ink++;
              if (last && (Math.abs(pixels[i+3] - last[i+3]) > 24 ||
                  (pixels[i+3] > 30 && Math.abs(pixels[i] - last[i]) + Math.abs(pixels[i+1] - last[i+1]) + Math.abs(pixels[i+2] - last[i+2]) > 60))) delta++;
            }
            if (last && delta < 3) frozen++;
            changes += delta;
            minInk = Math.min(minInk, ink);
            last = pixels;
          }
          other.push(last);
          motion.push(+(changes / (intervals * 128)).toFixed(2));
          still.push(frozen);
        }
        const different = other[0].some((p, i) => other[1][i] !== p);
        stats.push({slug, clipped: [...clipped], overlaps: [...overlaps], motion, still, minInk, minSize, different, labels: labels.size});
      });
      return { stats, image: sheet.canvas.toDataURL("image/jpeg", .88).split(",")[1] };
    }, { ids: block, intervals });
    rows.push(...result.stats);
    writeFileSync(resolve(dest, "frames-" + offset + ".jpg"), Buffer.from(result.image, "base64"));
  }
  if (selected.length) assert.equal(rows.length, new Set(selected).size);
  writeFileSync(resolve(dest, "frames.json"), JSON.stringify(rows, null, 2));
  console.log(rows.length, "ders × 2 koşul ×", intervals + 1, "kare.", {
    sinir: rows.filter(x => x.clipped.length).length, kesisme: rows.filter(x => x.overlaps.length).length,
    ayniSon: rows.filter(x => !x.different).length,
    azHareket: rows.filter(x => Math.max(...x.still) >= intervals * 2 / 3).length
  });
  if (values.strict) {
    const problems = rows.filter(x => x.clipped.length || x.overlaps.length)
      .map(({slug, clipped, overlaps}) => ({slug, clipped, overlaps}));
    assert.deepEqual(problems, [], "Sınırı aşan veya çakışan yazılar için frames.json dosyasını incele.");
  }
} finally { await browser.close(); }
