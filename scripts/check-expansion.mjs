// Katalogdan açılan her yeni dersin içerik ve klavye etkileşimini iki ekran genişliğinde sınar.
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

const { values } = parseArgs({ options: {
  base: { type: "string" }, round: { type: "string" }, lesson: { type: "string" },
  width: { type: "string" }, jobs: { type: "string", default: "3" }
} });
const root = fileURLToPath(new URL("../", import.meta.url));
const rounds = JSON.parse(await readFile(new URL("expansion-rounds.json", import.meta.url), "utf8"));
const jobs = Number(values.jobs);
assert(Number.isInteger(jobs) && jobs >= 1 && jobs <= 4, "--jobs 1–4 olmalı");
const widths = values.width ? [Number(values.width)] : [360, 1280];
assert(widths.every(w => Number.isInteger(w) && w >= 320), "Geçersiz ekran genişliği");
const lessons = rounds.flatMap((round, i) => values.round && Number(values.round) !== i + 1 ? [] : round.lessons)
  .filter(slug => !values.lesson || slug === values.lesson);
assert(lessons.length && new Set(lessons).size === lessons.length, "Tur veya ders bulunamadı ya da ders yineleniyor");
if (!values.round && !values.lesson) {
  assert.deepEqual(rounds.map(r => r.lessons.length), [...Array(15).fill(10), 9], "Turlar 10 × 15 + 9 ders içermeli");
  assert.equal(lessons.length, 159, "Genişletme manifesti");
}

async function serve() {
  const mime = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
    ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2" };
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      const parts = pathname.split("/");
      const extension = path.extname(pathname);
      if (parts.some(p => p.startsWith(".")) || !mime[extension]) {
        res.writeHead(404).end();
        return;
      }
      const data = await readFile(path.join(root, pathname));
      res.writeHead(200, { "Content-Type": mime[extension] }).end(data);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((resolve, reject) => server.once("error", reject).listen(0, "127.0.0.1", resolve));
  return { address: "http://127.0.0.1:" + server.address().port + "/", close: () => server.close() };
}

async function checkWitnesses(lab) {
  const choices = lab.locator("input[name=gorunum]");
  const cards = lab.locator("[data-belge]");
  assert.equal(await cards.count(), 2);
  const texts = [];
  for (const index of [0, 1]) {
    const choice = choices.nth(index);
    await choice.focus();
    await choice.press("Space");
    assert(await choice.isChecked() && await cards.nth(index).isVisible(), "Seçilen tanık gösterilmeli");
    assert(await cards.nth(1 - index).isHidden(), "Diğer tanık kapanmalı");
    texts.push((await cards.nth(index).innerText()).trim());
  }
  assert(texts.every(Boolean) && texts[0] !== texts[1], "İki tanık aynı içeriği gösteriyor");
  await choices.last().press("Space");
  assert.equal(await lab.locator("[data-belge]:visible").count(), 2, "Tanıklar birlikte okunabilmeli");
}

async function checkModel(lab, round) {
  if (round >= 9 && round <= 12) return checkWitnesses(lab);
  const paired = round >= 13;
  const control = lab.locator(paired ? "[name=ayar]" : "input[type=range]");
  const result = paired ? lab.locator(".compare-panel").last().locator("output, dl") :
    round <= 4 ? lab.locator("[data-result], tbody") : lab.locator("[data-reading]");
  if (round <= 4) {
    // Bazı deneylerde sonuç sabit kalır, düzeltmenin nedeni değişen ölçüm çiftinde görülür.
    await lab.locator("details:has(tbody) > summary").press("Enter");
    assert(await lab.locator("tbody").isVisible(), "Ölçüm çizelgesi klavyeyle açılmalı");
  }
  const read = async () => (await result.allTextContents()).join("\n").trim();
  await control.focus();
  assert(await control.evaluate(el => el === document.activeElement && el.tabIndex >= 0), "Ayar klavye odağı almıyor");
  assert(await control.evaluate(el => Boolean(el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.labels?.length)), "Ayarın erişilebilir adı bulunmuyor");
  const isSelect = await control.evaluate(el => el.tagName === "SELECT");
  if (isSelect) await control.selectOption({ index: 0 });
  else await control.press("Home");
  const first = await read();
  assert(first, "İlk ayarda model çıktısı eksik");
  if (isSelect) await control.selectOption({ index: await control.locator("option").count() - 1 });
  else await control.press("End");
  if (first === await read()) {
    // Gölgeli süre ve hidrograf gibi deneyler iki uçta da sıfıra dönebilir.
    if (isSelect) await control.selectOption({ index: Math.floor(await control.locator("option").count() / 2) });
    else {
      await control.press("Home");
      const steps = await control.evaluate(el => Math.round((el.max - el.min) / (Number(el.step) || 1) / 2));
      for (let i = 0; i < steps; i++) await control.press("ArrowRight");
    }
  }
  assert.notEqual(await read(), first, "Klavye/ayar değişiminden sonra beklenen kanıt ve sonuç farkı yok");
  if (paired) {
    const panels = lab.locator(".compare-panel");
    assert.equal(await panels.count(), 2);
    await lab.locator("[data-keep]").press("Enter");
    const saved = await panels.first().locator("output").textContent();
    assert.equal(saved, await panels.last().locator("output").textContent(), "Sabitleme seçili sonucu korumalı");
    if (isSelect) await control.selectOption({ index: 0 });
    else await control.press("Home");
    assert.equal(saved, await panels.first().locator("output").textContent(), "Referans, sonraki ayarda değişti");
  }
}

// Dersin kendi cevap metninden bağımsız, elle çözülen örnekler.
// İlk sekiz turda değer bir tablonun satır indisi, son dört turda fiziksel girdidir.
const numericExamples = {
  "ayni-ortalama-farkli-yayilim": [2, "[data-result]", "1,4142 dk"], // 10,11,12,13,14: varyans 2
  "sonlu-evren-duzeltmesi": [8, "[data-result]", "0 puan"], // Evrenin tamamı gözlendi.
  "es-yukselti-cizgilerinden-arazi-kesiti": [0, "[data-result]", "40 %"], // 40 m / 100 m
  "havza-hidrograflari": [4, "[data-reading]", "Hızlı havza 0 m³/s · Yavaş havza 0,556 m³/s"],
  "sefer-araligi-ve-bekleme": [2, "[data-reading]", "Eşit aralıklı hat 5 dk · Kısa ve uzun aralıklı hat 6,25 dk"],
  "yuk-sure-egrisi": [2, "[data-reading]", "Basamaklı yük 108 kWh · Sabit yük 84 kWh"],
  "sacak-geometrisi-ve-golge": [2, "[data-reading]", "Yarım metre saçak 0,5 m · Bir metre saçak 1 m"],
  "lorenz-egrisi-ve-gini": [5, ".compare-panel:last-child dl > div:nth-child(2) dd", "40"], // 15 + 25
  "ekonomik-siparis-miktari": [120, ".compare-panel:last-child dl > div:nth-child(3) dd", "240"], // 120 + 120
  "metin-zemin-karsitligi": [119, ".compare-panel:last-child output", "Beyaz zemin ve gri 119 için oran 4,478:1. Normal metin eşiği sağlanmaz."],
  "donen-kolyelerde-sayma": [4, ".compare-panel:last-child output", "Sabit kalan dizilişlerin ortalaması 6. Yansımalar birleştirilmedi."] // (16+2+4+2)/4
};

// Her konunun hesabını tablodan bağımsız kur. Çizim ve metin aynı satırı izlemeli.
// Sonuçları çizimin kendi hesaplarından bağımsız örneklerle denetle.
const measurementModels = {
  spread: k => Math.SQRT2 * k,
  bins: start => [5, 6, 4, 4, 5, 5][start-5],
  quartile: max => (max - 12.5)/7,
  trim: max => (max - 13)/10,
  harmonic: speed => 24 * speed / (12 + speed),
  geometric: change => Math.sqrt(125 * (100 + change)) - 100,
  bootstrap: v => Math.sqrt((9 + v*v + (v-3)**2)/27),
  agreement: offset => offset,
  stability: minute => 49 - minute/50,
  covariance: r => 2 * Math.sin(Math.acos(r)/2),
  gate: t => 1/t,
  roundoff: x => (5*Math.round(x*10) - Math.round(x*50+1e-9))/10,
  slope: dz => Math.atan2(dz,100)*180/Math.PI,
  scalebar: () => 3.5,
  bearing: east => (360 + Math.atan(east/100)*180/Math.PI)%360,
  raster: width => Math.floor((width+5)/10)*100,
  mercator: lat => 1 + Math.tan(lat*Math.PI/180)**2,
  traverse: dy => Math.sqrt(dy*dy+9),
  exaggeration: multiplier => Math.atan2(multiplier,10)*180/Math.PI,
};

async function checkMeasurement(lab) {
  const id = await lab.getAttribute("data-olcum-model");
  if (!Object.hasOwn(measurementModels, id)) return;
  const states = await lab.evaluate(root => {
    const input = root.querySelector("input[type=range]");
    const config = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
    const svg = root.querySelector(".olcum-kesit svg");
    return config.values.map((x,i) => {
      input.value = String(i);
      input.dispatchEvent(new Event("input", { bubbles:true }));
      const {width,height} = svg.viewBox.baseVal;
      const boxes = [...svg.querySelectorAll("text")].map(node => node.getBBox());
      return {
        x, reading:root.querySelector("[data-result]").textContent,
        whisker:svg.querySelector("[data-whisker]")?.getAttribute("x2"),
        caption:root.querySelector(".olcum-kesit figcaption").textContent,
        picture:svg.innerHTML, unit:config.resultUnit,
        fits: boxes.length > 0 && boxes.every((b,j) => b.width > 0 && b.x >= 0 && b.y >= 0 &&
          b.x+b.width <= width && b.y+b.height <= height && boxes.slice(j+1).every(o =>
            o.x >= b.x+b.width || b.x >= o.x+o.width || o.y >= b.y+b.height || b.y >= o.y+o.height)),
      };
    });
  });
  if (id === "quartile") {
    const end = x => Number(states.find(r => r.x === x).whisker);
    assert(end(23) > end(20), "Çite eşit kayıt bıyığın ucunda kalmalı");
    assert(end(24) < end(14), "Çitin ötesinde bıyık 13 dakikaya dönmeli");
    assert.equal(end(30), end(24), "Çit dışındaki kayıt bıyığı uzatmamalı");
  }
  const nf = new Intl.NumberFormat("tr-TR", {maximumFractionDigits:4});
  for (const {x,reading,caption,picture,unit,fits} of states) {
    const expected = measurementModels[id](x);
    const formatted = unit === "%" ? (expected < 0 ? "−%" : "%") + nf.format(Math.abs(expected)) :
      nf.format(expected) + (unit === "°" ? unit : unit ? " " + unit : "");
    assert.equal(reading, formatted, id + " ayarı " + x);
    assert(caption.trim() && fits && !/NaN|Infinity/.test(picture), id + " çizimi " + x);
  }
  assert.equal(new Set(states.map(item => item.picture)).size, states.length, "Çizim her ayarda değişmeli");
  await lab.locator("details:has([data-plot]) > summary").press("Enter");
  assert(await lab.locator("[data-plot]").isVisible());
  await lab.locator("[data-reset]").click();
}


const cityModels = {
  "kok-bolgesi-su-deposu": x => [15, 45].map(start => Math.min(60, start + x)),
  "cati-sarnici-ve-tasma": x => [2000, 800].map(room => Math.min(room, 100 * x * 0.8)),
  "karin-su-esdegeri": x => [100, 300].map(rho => x * rho / 100),
  "akiferde-ozgul-verim": x => [0.1, 0.25].map(yieldRatio => 1000 * x * yieldRatio),
  "aktarma-penceresi-ve-esgudum": x => [0, 6].map(start => (start + 24 - x - 2) % 12),
  "yaya-gecidinde-dolambac": x => [20, 20 + 2 * x],
  "yuk-sure-egrisi": x => [12 * Math.min(x, 6) + 6 * Math.max(0, Math.min(x, 14) - 6) + 2 * Math.max(0, x - 14), 7 * x],
  "panel-duzleminde-isik-acisi": x => [0, 100].map(sky => 800 * Math.cos(x * Math.PI / 180) + sky),
  "bekleme-gucu-ve-yillik-tuketim": x => [4, 0.5].map(power => power * x * 365 / 1000),
  "sacak-geometrisi-ve-golge": x => [0.5, 1].map(depth => Math.min(2, depth * Math.tan(x * Math.PI / 180))),
  "catida-gunes-sogurmasi": x => [0.25, 0.75].map(r => x * (1 - r)),
  "levha-kesiminde-fire": x => [[24, 18], [18, 24]].map(([w, h]) => Math.floor(x / w) * Math.floor(60 / h)),
  "geri-kazanimda-iki-verim": x => [0.9, 0.6].map(rate => 1000 * x / 100 * rate),
  "karbon-geri-odeme-suresi": x => [100 * x, 120 + 70 * x],
  "kapida-binis-ve-durus": x => [4 + 2 * Math.max(x, 24 - x), 52],
  "bisiklet-erisim-izi": x => [x / 6, x / 8],
  "meydanda-golgeli-oturma": x => [10, 13].map(h => 10 * Math.max(0, 2 - Math.abs(x - h))),
  "kapasite-faktoru-ve-tam-yuk-saati": x => [100 * x / 24, 100 * x / 48],
  "yerinde-elektrik-kullanimi": x => [x, 12 - x],
  "ruzgar-hizinin-dagilimi": x => [129.6, 129.6 + 10.8 * x * x],
  "pompajli-depolamada-enerji": x => [2.725 * x, 2.18 * x],
  "birlesimlerde-isil-kopru": x => [120 + 4 * x, 120 + x],
};

async function checkCityModel(lab, model) {
  const steps = await lab.evaluate(root => {
    const input = root.querySelector("input[type=range]");
    const svg = root.querySelector(".cevre-kesit");
    const data = [];
    for (let i = 0; i <= Number(input.max); i++) {
      input.value = i;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      const selected = root.querySelector("tr.cevre-selected").dataset;
      const boxes = [...svg.querySelectorAll("text")].map(node => node.getBBox());
      data.push({
        x: Number(selected.x), values: [Number(selected.a), Number(selected.b)],
        reading: root.querySelector("[data-reading]").textContent,
        picture: svg.innerHTML,
        fits: boxes.length >= 3 && boxes.every(b => b.width && b.x >= 0 && b.y >= 0 &&
          b.x + b.width <= svg.viewBox.baseVal.width && b.y + b.height <= svg.viewBox.baseVal.height),
      });
    }
    return data;
  });
  const nf = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 3 });
  for (const { x, values, reading, fits } of steps) {
    assert(fits, "Çizimdeki etiketler görünür olmalı, ayar " + x);
    model(x).forEach((value, i) => {
      assert(Math.abs(value - values[i]) < 1e-6, x + " ayarındaki " + (i + 1) + ". seri yanlış");
      assert(reading.includes(nf.format(value)), "Ayarın sonucu metinde yok " + x);
    });
  }
  assert.equal(new Set(steps.map(s => s.picture)).size, steps.length, "Her ayar çizimi değiştirmeli");
  await lab.locator("details:has(canvas) > summary").press("Enter");
  await lab.locator("canvas").waitFor({ state: "visible" });
  await lab.locator("details:has(tbody) > summary").press("Enter");
  assert(await lab.locator("tbody").isVisible(), "Ayrıntılı tablo klavyeyle açılmalı");
}

async function checkIndependentExample(lab, slug) {
  if (Object.hasOwn(cityModels, slug)) {
    await checkCityModel(lab, cityModels[slug]);
    if (slug === "panel-duzleminde-isik-acisi") {
      const page = lab.page();
      // Son ayar 90°. Aynı açı çembere taşınmalı ve dönüşte yeni açı korunmalı.
      await lab.locator("[data-circle-link]").click();
      assert.equal(await page.locator("#aTheta").inputValue(), "90");
      await page.locator('[data-deg="120"]').click();
      assert(await page.locator("#panelLink").isHidden(), "Panel yalnız 0° ile 90° arasında çalışır");
      await page.locator('[data-deg="60"]').click();
      await page.locator("#panelLink").click();
      assert.equal(await page.locator(".cevre-selected").getAttribute("data-x"), "60");
      assert.match(await page.locator("[data-reading]").innerText(), /400/);
    }
    if (!Object.hasOwn(numericExamples, slug)) return;
  }
  if (["eslestirilmis-farklar-ve-kimlik", "ibre-ve-cetvelde-paralaks", "terazi-kollarini-degistirme",
    "ortanca-mutlak-sapma", "kume-ici-benzerlik-ve-etkin-buyukluk",
    "sayisal-gostergenin-kuantalama-araligi", "cok-cevrimde-sure-olcumu"].includes(slug)) {
    const select = async value => {
      await lab.locator("input[type=range]").evaluate((input, v) => {
        const settings = JSON.parse(input.closest("section").querySelector('script[type="application/json"]').textContent);
        const index = settings.values.indexOf(v);
        if (index < 0) throw new Error("Deney ayarı bulunamadı");
        input.value = String(index);
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }, value);
      const svg = lab.locator("[data-plot]");
      assert(await svg.evaluate(el => [...el.querySelectorAll("text")].every(t => {
        const { x, y, width, height } = t.getBBox();
        return x >= -1 && y >= -1 && x + width <= el.viewBox.baseVal.width + 1 && y + height <= el.viewBox.baseVal.height + 1;
      })), "Çizimdeki sayılar ve birimler görünür olmalı");
      return lab.locator("tbody td").allTextContents();
    };
    const chart = lab.locator("[data-plot]");
    if (slug === "ortanca-mutlak-sapma") {
      for (const length of [11, 12, 15, 20, 30, 50]) {
        await select(length);
        assert.deepEqual((await chart.locator("text").allTextContents()).slice(-5),
          ["0", "1", "1", "2", String(length - 9)]);
        assert.equal(await lab.locator("[data-result]").textContent(), "1 mm");
      }
    } else if (slug === "kume-ici-benzerlik-ve-etkin-buyukluk") {
      for (const rho of [0, 0.05, 0.1, 0.2, 0.4, 0.5, 0.6, 0.8, 1]) {
        const [actual, effective] = await select(rho);
        assert.equal(actual, "100");
        assert(Math.abs(Number(effective.replace(",", ".")) - 100 / (1 + 4 * rho)) < 0.0001);
        assert.equal(await chart.locator("circle").count(), 105, "20 sınıf ve büyütülmüş beş öğrenci");
      }
    } else if (slug === "sayisal-gostergenin-kuantalama-araligi") {
      for (const step of [0.01, 0.02, 0.05, 0.1, 0.2, 0.25, 0.5, 1]) {
        const values = await select(step);
        assert.equal(await chart.locator("rect").count(), new Set(values).size, "Her ayrı okumaya tek kutu");
        if (step === 0.1) assert.equal(await lab.locator("[data-result]").textContent(), "0,0289 mm");
        if (step === 0.2) assert.deepEqual(values, ["10,2 mm", "10,2 mm", "10,4 mm", "10,4 mm"]);
        if (step === 1) assert.deepEqual(values, Array(4).fill("10 mm"));
      }
    } else if (slug === "cok-cevrimde-sure-olcumu") {
      for (const cycles of [1, 2, 4, 5, 8, 10, 15, 20]) {
        await select(cycles);
        assert.equal(await chart.locator("rect").count(), cycles);
        const error = await lab.locator("[data-result]").textContent();
        assert(Math.abs(parseFloat(error.replace(",", ".")) - 0.2 / cycles) < 0.0001);
      }
    } else if (slug === "eslestirilmis-farklar-ve-kimlik") {
      assert.deepEqual(await select(1), ["7 puan", "7 puan", "7 puan", "-13 puan"]);
      assert.match(await lab.locator("[data-comparison]").textContent(), /D ile/);
      assert.deepEqual(await select(0), Array(4).fill("2 puan"));
    } else if (slug === "ibre-ve-cetvelde-paralaks") {
      for (const sign of [-1, 1]) {
        assert.deepEqual(await select(sign * 45), ["0 mm", sign * 5 + " mm"]);
        const x = Number(await lab.locator("ellipse").getAttribute("cx"));
        const hit = Number(await lab.locator("circle").last().getAttribute("cx"));
        assert.equal(Math.sign(hit - x), sign, "İzdüşüm gözün karşı tarafında kalmalı");
      }
    } else {
      for (const ratio of [0.8, 0.9, 1, 1.1, 1.2, 1.25]) {
        await select(ratio);
        const clear = await lab.locator("[data-plot]").evaluate(svg => {
          const beams = svg.querySelectorAll("line");
          return [...svg.querySelectorAll("text")].every((label, index) => {
            const box = label.getBBox();
            return box.y + box.height < beams[Math.floor(index / 2)].y1.baseVal.value;
          });
        });
        assert(clear, "Kütle etiketleri terazinin kirişlerine değmemeli");
      }
      assert.deepEqual(await select(1.2), ["120 g", "83,3333 g"]);
      assert.equal(await lab.locator("[data-result]").textContent(), "100 g");
    }
    return;
  }
  const example = numericExamples[slug];
  if (example) {
    const [value, selector, expected] = example;
    const control = lab.locator('input[type="range"]');
    await control.evaluate((input, x) => {
      input.value = String(x);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }, value);
    const result = await lab.locator(selector).evaluate(el => {
      const copy = el.cloneNode(true);
      copy.querySelector(".cevre-aciklama")?.remove();
      return copy.textContent.trim();
    });
    assert.equal(result, expected, "Elle doğrulanan model sonucu");
    return;
  }
  const evidence = lab.locator("[data-belge]");
  if (slug === "nusha-farklari-ve-elestirel-aygit") {
    assert.deepEqual(await evidence.locator("blockquote").allTextContents(),
      ["Akşam çeşmenin başında onu gördüm.", "Akşam çeşmenin başında onu duydum."]);
  } else if (slug === "arsiv-fonu-ve-koken") {
    const witnesses = await evidence.locator("blockquote").allTextContents();
    assert.match(witnesses[0], /Gelen 18/);
    assert.match(witnesses[1], /Giden 5/);
  } else if (slug === "negatif-alan-ve-siluet") {
    const gaps = await evidence.locator("svg").evaluateAll(figures => figures.map(svg => {
      const [left, right] = svg.querySelectorAll("rect");
      return right.x.baseVal.value - left.x.baseVal.value - left.width.baseVal.value;
    }));
    assert.deepEqual(gaps, [20, 80], "İki siluet arasındaki gerçek açıklık");
  } else if (slug === "motifte-geriye-okuma") {
    const melodies = await evidence.locator("[data-listen]").evaluateAll(buttons =>
      buttons.map(button => JSON.parse(button.dataset.listen).map(note => note[1])));
    assert.deepEqual(melodies, [[62, 65, 64, 69], [69, 64, 65, 62]]);
    assert.equal(await evidence.locator("[data-middle]").count(), 2);
    assert.deepEqual(await evidence.locator("[data-beat]").allTextContents(),
      ["Re", "Fa", "Mi", "La", "La", "Mi", "Fa", "Re"]);
  } else if (slug === "icrada-vurgu-ve-aksan") {
    const accents = await evidence.locator("[data-listen]").evaluateAll(buttons => buttons.map(button => {
      const volume = JSON.parse(button.dataset.listen).map(note => note[3]);
      return volume.indexOf(Math.max(...volume)) + 1;
    }));
    assert.deepEqual(accents, [1, 3], "İki icrada en güçlü sesin sırası");
  }
}

const local = values.base ? null : await serve();
const base = (values.base || local.address).replace(/\/?$/, "/");
const browser = await chromium.launch().catch(error => { local?.close(); throw error; });
const pending = widths.flatMap(width => lessons.map(slug => ({ slug, width })));
const failures = [], questions = new Map();
async function checkLesson(page, { slug, width }) {
  const round = rounds.findIndex(r => r.lessons.includes(slug)) + 1;
  await page.setViewportSize({ width, height: 900 });
  await page.goto(new URL("index.html", base).href, { waitUntil: "domcontentloaded" });
  const card = page.locator('#menuBody a.menu-card[href="' + slug + '.html"]');
  await card.waitFor();
  assert.equal(await card.count(), 1, "Katalog kartı tek olmalı");
  const title = await card.locator(".menu-card-copy > span").first().textContent();
  await page.getByRole("searchbox", { name: "Ders, kavram, atölye veya oyun ara" }).fill(title);
  assert.equal(await page.locator(".search-grid").locator('a[href="' + slug + '.html"]').count(), 1, "Ders başlığı aramasında sonuç eksik");
  await Promise.all([page.waitForURL(new URL(slug + ".html", base).href), card.press("Enter")]);
  assert.equal(await page.locator("body").getAttribute("data-page"), slug, "Katalog yanlış sayfaya ulaştı");
  assert.equal((await page.getByRole("heading", { level: 1 }).innerText()).trim(), title.trim(), "Kart ve ders başlığı uyuşmuyor");
  const lab = page.locator(round <= 4 ? ".olcum-bench" : round <= 8 ? ".cevre-lab" : round <= 12 ? ".insan-lab" : "#karsilastirma");
  await lab.waitFor();
  const question = page.locator(".digest-exp-question > p:nth-of-type(2)").first();
  await question.waitFor({ state: "attached" });
  const rendered = (await question.textContent()).trim();
  const expected = await page.evaluate(slug => {
    const markup = window.ACELYA_DIGEST[slug].lab.experiments[0].predict;
    return new DOMParser().parseFromString(markup, "text/html").body.textContent.trim();
  }, slug);
  assert(rendered && rendered === expected, "Derse özgü tahmin sorusu eksik");
  assert(!questions.has(rendered) || questions.get(rendered) === slug, "İlk tahmin sorusu farklı derslerde aynı");
  questions.set(rendered, slug);
  await checkModel(lab, round);
  if (round <= 4) await checkMeasurement(lab);
  await checkIndependentExample(lab, slug);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), "Sayfada yatay taşma var");
}
async function worker() {
  const context = await browser.newContext({ serviceWorkers: "block" });
  const origin = new URL(base).origin;
  await context.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  try {
    while (pending.length) {
      const task = pending.shift();
      errors.length = 0;
      try {
        await checkLesson(page, task);
        assert.deepEqual(errors, [], "Tarayıcı sayfa hatası");
      } catch (err) {
        const message = task.slug + " (" + task.width + " px) " + err.message;
        failures.push(message);
        console.error(message);
      }
    }
  } finally { await context.close(); }
}
try {
  await Promise.all(Array.from({ length: Math.min(jobs, pending.length) }, worker));
  assert.equal(failures.length, 0, failures.length + " sayfa ve genişlik eşleşmesi başarısız");
  console.log(lessons.length + " yeni ders × " + widths.join(" ve ") + " px: katalog, tahmin, klavye, sonuç ve taşma denetimleri geçti.");
} finally {
  await browser.close();
  local?.close();
}
