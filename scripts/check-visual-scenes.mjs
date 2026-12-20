// node scripts/check-visual-scenes.mjs [--slug pong] [--partial] [--base https://.../] [--jobs 3] [--webkit]
import assert from "node:assert/strict";
import { createReadStream, existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { assertCanvasDrawn, canvasInk } from "./lib/canvas-check.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const { values: opts } = parseArgs({
  options: {
    base: { type: "string" },
    slug: { type: "string", multiple: true },
    partial: { type: "boolean" },
    webkit: { type: "boolean" },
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

function inspectFlow(host) {
  const problems = [];
  const check = (ok, message) => { if (!ok) problems.push(message); };
  const section = document.querySelector(".lesson-opening");
  const example = document.getElementById("deney-yeni-ornek");
  const menu = document.getElementById("ders-akisi");
  check(section?.contains(host), "Animasyon ders girişinde değil");
  check(document.querySelectorAll("h1").length === 1 && document.querySelector("h1")?.checkVisibility(), "Tek görünür ders başlığı");
  check(document.documentElement.scrollWidth <= innerWidth + 2, "Sayfa yatay taşıyor");
  check(menu?.hidden, "Akış menüsü açılışta kapalı olmalı");
  check(menu?.querySelector('a[href="#gorsel-anlatim"]'), "Animasyon bağlantısı eksik");
  check(menu?.querySelector('a[href="#deney-yeni-ornek"]'), "Örneğe doğrudan bağlantı");
  for (const a of menu?.querySelectorAll('a[href^="#"]') || []) {
    check(document.getElementById(a.hash.slice(1)), "Eksik bölüm " + a.hash);
  }
  const content = window.ACELYA_DIGEST[document.body.dataset.page].transfer;
  const field = example?.querySelector("textarea");
  check(field?.labels[0]?.textContent === content?.prompt, "Örnek sorusu doğru yanıt alanına bağlı");
  if (field) {
    const answer = example.querySelector("details");
    check(!answer.open, "Gerekçe seçimden önce kapalı olmalı");
    field.value = "Benim yorumum <deneme>";
    example.querySelector("form").requestSubmit();
    check(answer.open && answer.querySelector("p").textContent === content.answer &&
      answer.querySelector("blockquote").textContent === field.value, "Yanıt ve gerekçe birlikte açılmadı");
    check(!answer.querySelector("a").hidden, "Defter bağlantısı eksik");
  } else problems.push("Yeni örnek eksik");
  for (const tabs of document.querySelectorAll('[role="tablist"]')) {
    const guide = tabs.closest(".lesson-steps");
    if (!guide) { problems.push("Adım denetimi eksik"); continue; }
    const active = () => tabs.querySelector('[aria-selected="true"]');
    const previous = active();
    if (guide.classList.contains("reading-steps")) {
      const entries = [...tabs.querySelectorAll('[role="tab"]')];
      check(tabs.scrollWidth <= tabs.clientWidth + 1 && entries.every(tab => tab.checkVisibility()), "Tüm deneyler görünür olmalı");
      previous.click();
      for (const [i, tab] of entries.entries()) {
        tab.click();
        const panel = document.getElementById(tab.getAttribute("aria-controls"));
        check(tab === active() && panel?.checkVisibility(), "Deney açılmadı " + tab.id);
        if (i + 1 < entries.length) {
          panel.querySelector(".reading-continue").click();
          check(active() === entries[i + 1], "Sonraki deney seçilemedi");
        }
      }
      previous.click();
      check(active() === previous, "İlk deneye dönülemedi");
      continue;
    }
    const count = guide.querySelector(".step-count");
    count.click();
    check(count.getAttribute("aria-expanded") === "true", "Adım listesi açılmadı");
    count.click();
    const arrows = guide.querySelectorAll(":scope > button:not(.step-count)");
    const index = arrows[1].disabled ? 0 : 1;
    arrows[index].click();
    check(active() && active() !== previous, "Sonraki veya önceki adım seçilemedi");
    arrows[1 - index].click();
    check(active() === previous, "İlk adıma dönülemedi");
  }
  return problems;
}

// Göstergenin gerçek çözünürlüğündeki tüm RGBA piksellerini karşılaştır.
// Küçülterek örneklemek, tek piksel kalınlığındaki kılavuz çizgilerini atlayabilir.
function inspectLesson(host) {
  const shadow = host.shadowRoot,
    canvas = shadow.querySelector("canvas"),
    rail = shadow.querySelector(".time");
  const chapters = [...shadow.querySelectorAll(".chapters button")],
    options = [...shadow.querySelectorAll(".scenarios input")];
  const result = { problems: [], options: options.length, forecasts: 0 };
  const require = (cond, detail) => {
    if (!cond) result.problems.push(detail);
  };
  require(options.length >= 2, "İki koşul arasında seçim yapılamıyor");
  require(shadow.querySelector('.rate select')?.options.length === 6, "Oynatma hızı seçenekleri eksik");
  const panel = shadow.querySelector(".comparison");
  require(panel, "Koşula özgü sonuç paneli eksik");
  if (panel) {
    panel.querySelector("summary").click();
    require(panel.open, "Sonuç karşılaştırması açılmadı");
    const both = panel.querySelector(".compare-time input");
    const original = rail.value;
    for (const value of [25, 75, 100]) {
      both.value = String(value);
      both.dispatchEvent(new Event("input"));
      const frames = [...panel.querySelectorAll("canvas")];
      require(frames.length === options.length && frames.every((el, i) =>
        el.width > 0 && el.getAttribute("aria-label").includes(options[i].parentElement.textContent.trim())),
        "Eşzamanlı gösterimde koşul veya kare eksik");
      require(rail.value === original, "Karşılaştırma ana animasyonun zamanını değiştirdi");
    }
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
  // İlk olarak çizimleri defter boşken denetledik. Şimdi aynı dersin koşullarında
  // tahminler birbirine karışmadan normal form ve zaman cetveliyle ilerlemeli.
  const form = shadow.querySelector(".forecast");
  const review = shadow.querySelector(".forecast-review");
  const comparison = shadow.querySelector(".trial-comparison");
  require(form && review, "Tahmin formu veya sonuç karşılaştırması eksik");
  require(comparison?.hidden, "Boş defterde iki denemenin karşılaştırması kapalı olmalı");
  if (!form || !review || !panel || !comparison) return result;
  const input = form.querySelector("textarea");
  const submit = form.querySelector("button[type=submit]");
  const reflectionForm = review.querySelector(".reflection-form");
  const reflectionInput = reflectionForm?.querySelector("textarea");
  const reflectionSubmit = reflectionForm?.querySelector("button");
  require(reflectionInput && reflectionSubmit, "Okurun gözlemini kaydedebileceği alan eksik");
  if (!reflectionInput || !reflectionSubmit) return result;
  const rows = [...panel.querySelectorAll("dl > div")];
  const slug = document.body.dataset.page;
  const trials = [];
  function resultAfterCaption() {
    const description = canvas.getAttribute("aria-label");
    const caption = shadow.querySelector(".caption p").textContent;
    // Bazı son adımların anlatımı zaten sonuçla aynı cümledir. Yalnız anlatımdan
    // sonra ayrıca eklenen koşul sonucunun zamanını denetle.
    const index = description.indexOf(caption);
    require(index >= 0, "Erişilebilir açıklamada adım anlatımı eksik");
    return description.slice(index + caption.length);
  }
  for (const [i, radio] of options.entries()) {
    radio.click();
    const name = radio.parentElement.textContent.trim();
    const outcome = rows[i]?.querySelector("dd")?.textContent;
    if (i > 0) {
      require(rail.value === "0", name + " · tamamlanan denemeden yeni koşula geçiş ilk kareyi açmalı");
      require(!resultAfterCaption().includes(outcome), name + " · yeni koşul seçilir seçilmez sonuç seslendirildi");
    }
    const answer = slug + " · " + name + " için <tahmin " + (i + 1) + ">";
    const reflection = name + " için son karede gördüğüm ayrıntı <" + (i + 1) + ">.";
    require(input.value === "" && review.hidden, name + " · diğer koşulun tahmini göründü");
    require(input.labels[0]?.textContent.includes(name), name + " · girişin etiketi seçili koşulu belirtmeli");
    require(input.labels[0]?.textContent.includes(window.ACELYA_DIGEST[slug].predict), name + " · derse özgü tahmin sorusu eksik");
    input.value = answer;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    submit.click();
    require(rail.value === "0", name + " · kayıt yeni izlemeyi başlatmadı");
    require(!form.querySelector("a").hidden, name + " · kaydedilen tahminin defter bağlantısı eksik");
    seek(999);
    require(review.hidden && panel.hidden && !review.querySelector(".observed").textContent,
      name + " · son kareden önce karşılaştırma açıldı");
    if (i < 2) require(comparison.hidden, name + " · iki deneme tamamlanmadan kişisel karşılaştırma açıldı");
    require(!resultAfterCaption().includes(outcome), name + " · son kareden önce sonuç seslendirildi");
    seek(1000);
    require(canvas.getAttribute("aria-label").includes(outcome), name + " · son karede erişilebilir sonuç eksik");
    require(!review.hidden && review.querySelector(".own").textContent === answer,
      name + " · karşılaştırmada okurun tahmini kayboldu");
    require(outcome && review.querySelector(".observed").textContent === outcome,
      name + " · animasyonda seçili koşulun sonucu gösterilmedi");
    require(!panel.hidden, name + " · sonuç tamamlandıktan sonra koşul karşılaştırması açılmadı");
    if (i === 0) require(comparison.hidden, "Tek denemenin sonucuyla iki koşullu karşılaştırma açıldı");
    if (i === 1) {
      require(comparison.getBoundingClientRect().height > 0, "İki sonuç hazırken kişisel karşılaştırma açılmadı");
      const cells = comparison.querySelectorAll("tbody tr:last-child td");
      require(cells[0]?.textContent.trim() === trials[0].reflection &&
        cells[1]?.textContent.trim() === "Henüz gözlem yazmadın.",
        "İkinci gözlem yazılmadan önce birinci gözlem ve boş gözlem durumu birlikte gösterilmeli");
    }
    require(reflectionInput.value === "" && reflectionInput.labels[0]?.textContent.trim(),
      name + " · gözlem alanı boş ve etiketlenmiş olmalı");
    reflectionInput.value = reflection;
    reflectionInput.dispatchEvent(new Event("input", { bubbles: true }));
    const moments = window.ACELYA_DIGEST[slug].moments;
    const preview = reflectionForm.querySelector(".moment");
    if (moments) {
      const item = moments[name];
      require(item && item.at > 0 && item.at < 1000 && Number.isInteger(item.at) &&
        item.question.endsWith("?") && item.description.length > 15, name + " · ara kare verisi eksik");
      require(preview && !preview.open && !preview.querySelector("canvas") &&
        reflectionInput.labels[0].textContent === item.question, name + " · ara kare yanlış koşulda");
      if (preview && item) {
        preview.open = true;
        // Denetim tek bir tarayıcı görevi içinde çalışıyor. Yerel toggle olayı bir sonraki görevde gelir.
        preview.dispatchEvent(new Event("toggle"));
        const still = preview.querySelector("canvas");
        require(still?.getAttribute("aria-label") === name + " · " + item.description &&
          still.width > 0 && still.getContext("2d").getImageData(0, 0, still.width, still.height).data.some(v => v),
          name + " · ara karenin çizimi veya açıklaması eksik");
        require(rail.value === "1000" && reflectionInput.value === reflection &&
          review.querySelector(".observed").textContent === outcome && preview.scrollWidth <= preview.clientWidth + 2,
          name + " · ara karede zaman, taslak, sonuç veya yerleşim bozuldu");
        preview.open = false;
        preview.dispatchEvent(new Event("toggle"));
        require(!preview.querySelector("canvas") && still?.width === 0,
          name + " · kapalı ara karenin çizim yüzeyi bırakılmadı");
      }
    } else require(!preview, name + " · bu dersin ara kare verisi yok");
    reflectionSubmit.click();
    const cardId = form.querySelector("a").hash.slice(1);
    const note = window.AcelyaExperimentNotes.read(slug, cardId.slice(slug.length + 1));
    require(note?.reflection === reflection && note.first === answer && note.answer === answer &&
      note.observation === outcome && note.condition === name,
      name + " · gözlem, kendi tahmini ve animasyon sonucuyla birlikte kaydedilmedi");
    for (const el of [form, review, reflectionForm])
      require(el.scrollWidth <= el.clientWidth + 2, name + " · tahmin veya sonuç yatay taşıyor");
    seek(999);
    require(!resultAfterCaption().includes(outcome), name + " · geri sarılan karede sonuç seslendirildi");
    trials.push({ condition: name, trial: note?.trial, answer, outcome, reflection });
    result.forecasts++;
  }
  const heading = shadow.getElementById(comparison.getAttribute("aria-labelledby"));
  const expectedHeading = trials.length === 2 ? "İki denemem yan yana" : "Denemelerim yan yana";
  require(heading?.textContent.trim() === expectedHeading, "Kişisel karşılaştırmanın erişilebilir başlığı eksik");
  const conditionHeaders = [...comparison.querySelectorAll("thead th[scope=col]")].slice(-options.length);
  require(options.every((radio, i) => conditionHeaders[i]?.textContent.trim() === radio.parentElement.textContent.trim()),
    "Karşılaştırma sütunları koşulların adlarını ve sırasını korumalı");
  const tableRows = [...comparison.querySelectorAll("table tbody tr")];
  require(tableRows.length === 3, "Koşul karşılaştırmasında üç satır bulunmalı");
  const labels = ["Tahminim", "Animasyondaki sonuç", "Kendi gözlemim"];
  const values = ["answer", "outcome", "reflection"];
  for (const [i, row] of tableRows.entries()) {
    require(row.querySelector("th[scope=row]")?.textContent.trim() === labels[i], "Karşılaştırma satırının başlığı eksik");
    const cells = [...row.querySelectorAll("td")];
    require(cells.length === trials.length && cells.every((cell, j) =>
      cell.textContent.trim() === trials[j][values[i]]), labels[i] + " · içerik kendi koşulunun sütununda görünmeli");
    const bounds = cells.map(cell => cell.getBoundingClientRect());
    require(bounds.every(box => box.width > 0 && box.height > 0 &&
      box.left >= hostBox.left - 1 && box.right <= hostBox.right + 1), labels[i] + " · karşılaştırma ekrana sığmalı");
    require(bounds.slice(1).every((box, j) => box.left >= bounds[j].right - 1 &&
      Math.abs(box.top - bounds[j].top) <= 1), labels[i] + " · iki koşul yan yana okunmalı");
    require(cells.every(cell => cell.scrollWidth <= cell.clientWidth + 2), labels[i] + " · hücre metni kendi sütununu aşıyor");
  }
  for (const [i, radio] of options.entries()) {
    radio.click();
    require(input.value === trials[i].answer && !review.hidden &&
      review.querySelector(".own").textContent === trials[i].answer &&
      review.querySelector(".observed").textContent === trials[i].outcome &&
      reflectionInput.value === trials[i].reflection,
      "Kayıtlı koşulun tahmini, sonucu ve okurun gözlemi birlikte açılmadı");
  }
  options[0].click();
  const comment = comparison.querySelector("form.comparison-comment");
  const conclusion = comment?.elements.namedItem("conclusion");
  const evidence = comment?.elements.namedItem("evidence");
  require(conclusion?.labels[0]?.textContent.trim() && evidence?.labels[0]?.textContent.trim(),
    "Karşılaştırma yorumu için etiketli sonuç ve gözlem alanları gerekli");
  if (!conclusion || !evidence) return result;
  function fill(field, value) {
    field.value = value;
    field.dispatchEvent(new Event("input", { bubbles: true }));
  }
  // WebKit aynı görevde değişen hidden durumunu yerleşimden önce eski hâliyle okuyabiliyor.
  // Önce güncel kutuyu ölç, ardından görünürlüğü de denetle.
  function visibleRecord(element) {
    if (!element) return false;
    const { width, height } = element.getBoundingClientRect();
    return width > 0 && height > 0 && element.checkVisibility();
  }
  for (const [field, value] of [[conclusion, slug + " · iki denemeden çıkardığım sonuç <1>."],
    [evidence, trials[0].reflection + " / " + trials[1].reflection]]) {
    const rect = field.getBoundingClientRect();
    require(rect.width > 0 && rect.left >= hostBox.left - 1 && rect.right <= hostBox.right + 1,
      "Karşılaştırma yorumu alanı ekrana sığmalı");
    fill(field, value);
  }
  comment.requestSubmit();
  const link = comment.querySelector("a");
  require(visibleRecord(link) && link.pathname.endsWith("/defterim.html") && link.hash.startsWith("#" + slug + "-"),
    "Karşılaştırma yorumu kendi defter kaydına açılmalı");
  const notes = window.AcelyaComparisonNotes;
  const firstId = link?.hash.slice(slug.length + 2);
  const saved = notes?.read(slug, firstId);
  require(saved?.trials?.length === trials.length && saved.conclusion === conclusion.value && saved.evidence === evidence.value &&
    trials.every((trial, i) => {
      const snapshot = saved.trials[i];
      return snapshot.condition === trial.condition && snapshot.trial === trial.trial && snapshot.answer === trial.answer &&
        snapshot.observation === trial.outcome && snapshot.reflection === trial.reflection;
    }), "Vardığım sonuç ve dayanağım defterde iki özgün denemenin tamamıyla saklanmalı");
  const history = () => shadow.querySelector("section.comment-history");
  require(!visibleRecord(history()), "Aynı derste ilk yorum tek başına değişim karşılaştırması oluşturmamalı");
  if (!saved) return result;

  for (const [i, radio] of options.entries()) {
    radio.click();
    fill(input, "İkinci tur · " + trials[i].answer);
    submit.click();
    seek(1000);
    fill(reflectionInput, "Yeniden baktığımda · " + trials[i].reflection);
    reflectionSubmit.click();
    result.forecasts++;
  }
  require(!visibleRecord(history()), "İkinci yorum yazılmadan önce değişim değerlendirmesi açıldı");
  const newFinding = slug + " · tekrar denediğimde vardığım sonuç <2>.";
  const newEvidence = reflectionInput.value;
  fill(conclusion, newFinding);
  fill(evidence, newEvidence);
  comment.requestSubmit();
  const currentId = link.hash.slice(slug.length + 2);
  const view = history();
  require(currentId !== firstId && visibleRecord(view), "Tekrarlanan iki koşulun yorumları birlikte açılmalı");
  if (!view) return result;
  const columns = [...view.querySelectorAll(".history-column")];
  const expected = [["Önceki yorumum", saved.conclusion, saved.evidence], ["Yeni yorumum", newFinding, newEvidence]];
  require(columns.length === 2 && columns.every((column, i) => {
    const [title, result, evidence] = expected[i];
    const values = [...column.querySelectorAll("dd")].map(cell => cell.textContent);
    return column.querySelector("h4")?.textContent === title && values[0] === result && values[1] === evidence;
  }), "Her yorum kendi turunun sonucu ve dayanağıyla görünmeli");
  const bounds = columns.map(column => column.getBoundingClientRect());
  require(bounds.length === 2 && bounds[0].width > 0 && bounds[1].width > 0 &&
    bounds[0].left >= hostBox.left - 1 && bounds[1].left >= bounds[0].right - 1 &&
    bounds[1].right <= hostBox.right + 1 && Math.abs(bounds[1].top - bounds[0].top) < 2,
    "Eski ve yeni yorum kendi sütunlarında ekrana sığmalı");
  const field = view.querySelector('textarea[name="change"]');
  require(field?.labels[0]?.textContent.trim() === "Bu iki yorum arasında fikrin nasıl değişti?", "Değişim notunun etiketi eksik");
  if (!field) return result;
  const changeText = "İkinci turda önceki gerekçemi yeniden değerlendirdim · " + slug;
  fill(field, changeText);
  field.form.requestSubmit();
  const record = notes.readChange(slug, currentId);
  require(record?.text === changeText && record.previous.id === firstId && record.current.id === currentId &&
    record.previous.conclusion === saved.conclusion && record.previous.evidence === saved.evidence &&
    record.current.conclusion === newFinding && record.current.evidence === newEvidence,
    "Değişim notu her iki özgün yorumu ve dayanağını birlikte saklamalı");
  require(notes.readChange(slug === "integral" ? "pong" : "integral", currentId) === null,
    "Bir dersin değişim notu başka derste görünmemeli");
  const historyLink = [...shadow.querySelectorAll("a")].find(a => a.textContent === "Değişim notumu defterde aç");
  require(visibleRecord(historyLink) && historyLink.href === link.href, "Değişim notu yeni yorumun defter kartına gitmeli");
  return result;
}

const musicScores = new Map([
  ["legato-ve-staccato", [24, 24]],
  ["ostinato-ve-degisen-ezgi", [36, 54]],
  ["motifte-zamansal-genisleme", [18, 18]],
  ["icrada-vurgu-ve-aksan", [12, 12]],
  ["kanonda-giris-araligi", [18, 18]],
  ["muzik-kurami-ve-akort", [14, 14]],
  ["ritim-olcu-ve-poliritmi", [15, 18]],
]);

// Hoparlöre ses göndermeden gerçek oynatıcının planladığı notaları ölç.
async function checkMusic(host, slug) {
  const scores = await host.evaluate(async el => {
    const root = el.shadowRoot;
    const listen = root.querySelector(".listen");
    if (listen?.getAttribute("aria-pressed") !== "false") throw Error("Sahne sessiz başlamalı");
    const play = root.querySelector(".play"), rail = root.querySelector(".time");
    const speed = root.querySelector(".rate select"), oldRate = speed.value;
    const scheduled = [];
    const prototype = (window.AudioContext || window.webkitAudioContext).prototype;
    const make = prototype.createOscillator;
    prototype.createOscillator = function () {
      const osc = make.call(this);
      const start = osc.start, stop = osc.stop;
      const entry = {};
      osc.start = function (at) {
        Object.assign(entry, { at, hz: this.frequency.value });
        scheduled.push(entry);
        this.disconnect();
        start.call(this, at);
      };
      osc.stop = function (at) {
        if (at === undefined) entry.cancelled = true;
        else entry.end = at;
        stop.call(this, at);
      };
      return osc;
    };
    try {
      rail.value = 0;
      rail.dispatchEvent(new Event("input"));
      listen.click();
      // İlk ses bağlamının açılması asenkron olabilir.
      play.click();
      for (let i = 0; !scheduled.length && i < 100; i++) await new Promise(r => setTimeout(r, 25));
      play.click();
      return [...root.querySelectorAll(".scenarios input")].map((radio, i) => {
        radio.click();
        rail.value = 0;
        rail.dispatchEvent(new Event("input"));
        speed.value = String(i + 1);
        speed.dispatchEvent(new Event("change"));
        scheduled.length = 0;
        play.click();
        const notes = scheduled.slice();
        if (i === 1) document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
        if (!notes.every(n => n.cancelled) && i === 1) throw Error("Esc sesi kesmedi");
        play.click();
        return notes;
      });
    } finally {
      prototype.createOscillator = make;
      speed.value = oldRate;
      speed.dispatchEvent(new Event("change"));
    }
  });
  assert.deepEqual(scores.map(s => s.length), musicScores.get(slug));
  const [first, second] = scores;
  assert(scores.flat().every(n => n.cancelled), "Duraklatma bekleyen notaları iptal etmedi");
  assert.equal(first[0].hz, second[0].hz, "Oynatma hızı perdeyi değiştirdi");
  const period = new Map([
    ["legato-ve-staccato", 1.6], ["ostinato-ve-degisen-ezgi", 2.1], ["motifte-zamansal-genisleme", 2],
  ]).get(slug);
  if (period) {
    const cards = await host.page().locator("[data-listen]").evaluateAll(nodes =>
      nodes.map(node => JSON.parse(node.dataset.listen)));
    assert.equal(cards.length, 2);
    for (const [choice, notes] of scores.entries()) {
      const card = cards[choice], rate = choice + 1;
      assert.equal(notes.length, card.length * 6);
      notes.forEach(({ at, end, hz }, i) => {
        const [start, midi, duration] = card[i % card.length];
        const offset = Math.floor(i / card.length) * period + start;
        assert(Math.abs((at - notes[0].at) * rate - offset) < 1e-5, "Nota başlangıcı");
        assert(Math.abs((end - at) * rate - duration) < 1e-5, "Nota süresi");
        assert(Math.abs(hz - 440 * 2 ** ((midi - 69) / 12)) < 0.001, "Nota perdesi");
      });
    }
  } else {
    assert(Math.abs(first[1].at - first[0].at - 2 * (second[1].at - second[0].at)) < 1e-5);
  }
  if (slug === "kanonda-giris-araligi") {
    assert.equal(first[3].at, first[1].at);
    assert.equal(second[3].at, second[2].at);
  }
  if (slug === "muzik-kurami-ve-akort") {
    assert(Math.abs(first[13].hz - first[12].hz - 3.60) < 0.01);
    assert.equal(second[13].hz, second[12].hz);
  }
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
  const portrait = page.viewportSize();
  if (portrait.width >= portrait.height) return;
  // Duraklatılmış bir sahne de telefon döndüğünde yeni çözünürlükte çizilmeli.
  const position = await rail.inputValue();
  for (const size of [{ width: portrait.height, height: portrait.width }, portrait]) {
    await page.setViewportSize(size);
    await page.waitForFunction(({ width }) => {
      const canvas = document.querySelector("#gorsel-anlatim").shadowRoot.querySelector(".frame canvas");
      const pixels = canvas.getBoundingClientRect().width * Math.min(devicePixelRatio, 2);
      return innerWidth === width && pixels > 120 &&
        Math.abs(canvas.width - pixels) <= 1 && canvas.width === 2 * canvas.height;
    }, size, { timeout: 5000 });
    assert.equal(await rail.inputValue(), position, "Yön değişince oynatma konumu değişti");
    assertCanvasDrawn(await canvasInk(host.locator(".frame canvas")), { minInk: 40, minDistinct: 3 });
  }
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

// Okurun klavyeyle izlediği yol. Zaman cetvelini kullanmadan oynatmayı
// başlatıp rAF saatini ilerletmek, sonucun oynatım bitince yazıldığını sınar.
async function checkForecastNotebook(browser, url) {
  const page = await browser.newPage({ reducedMotion: "reduce", serviceWorkers: "block" });
  try {
    await page.clock.install();
    await page.clock.pauseAt(new Date(Date.now() + 1000));
    await page.goto(url);
    const host = page.locator("acelya-sahne[data-ready=true]");
    const form = host.locator(".forecast");
    const input = form.getByRole("textbox");
    const save = form.getByRole("button");
    const review = host.locator(".forecast-review");
    const comparison = host.locator(".trial-comparison");
    const compared = row => comparison.getByRole("row").filter({
      has: page.getByRole("rowheader", { name: row, exact: true }),
    }).getByRole("cell").allTextContents();
    const reflectionForm = review.locator(".reflection-form");
    const reflectionInput = reflectionForm.getByRole("textbox");
    const saveReflection = reflectionForm.getByRole("button");
    const radio = host.locator(".scenarios input");
    const last = host.locator(".chapters button").last();
    const initial = "Birinci koşul için ilk tahminim <A>.";
    const revised = "Animasyonu yeniden izlerken sınayacağım ikinci tahmin.";
    const other = "Öteki koşul için farklı bir beklentim var.";
    const firstEvidence = "İlk denemede işaretin yerini başlangıçla karşılaştırdım.";
    const revisedEvidence = "İkinci izleyişte son karedeki ayrıntıya dikkat ettim.";
    const otherEvidence = "Diğer koşulda farklı bir ayrıntı gördüm <B>.";
    const expected = (await host.locator(".comparison dd").allTextContents()).slice(0, 2);
    assert.equal(expected.length, 2);
    await input.fill("   ");
    await save.press("Enter");
    assert(!(await input.evaluate(el => el.validity.valid)));
    assert(await form.getByRole("link", { includeHidden: true }).isHidden());
    await input.fill(initial);
    await save.press("Enter");
    assert(await review.isHidden());
    await host.locator(".rate select").selectOption("2");
    await host.locator("canvas").evaluate(el => el.scrollIntoView({ block: "center" }));
    await page.clock.runFor(80);
    await host.locator(".play").evaluate(el => el.click());
    await page.clock.runFor(512);
    const progress = Number(await host.locator(".time").inputValue());
    assert(progress > 0 && progress < 1000);
    assert(await review.isHidden(), "Oynatma sırasında sonuç erken göründü");
    await page.clock.runFor(10000);
    assert.equal(await host.locator(".time").inputValue(), "1000");
    assert(await review.isVisible());
    assert.equal(await review.locator(".own").textContent(), initial);
    assert.equal(await review.locator(".observed").textContent(), expected[0]);
    await reflectionInput.fill("   ");
    await saveReflection.press("Enter");
    assert(!(await reflectionInput.evaluate(el => el.validity.valid)), "Boş gözlem kaydedilemez");
    await reflectionInput.fill(firstEvidence);
    await saveReflection.press("Enter");
    await page.reload();
    assert.equal(await reflectionInput.inputValue(), firstEvidence, "Kayıtlı gözlem yeniden açılmalı");
    await input.fill(revised);
    await save.press("Enter");
    assert(await review.isHidden(), "Güncellenen tahmin önceki sonucu devraldı");
    await page.reload();
    assert.equal(await input.inputValue(), revised, "Bekleyen tahmin yeniden açılmadı");
    assert(await review.isHidden(), "Sayfayı yenilemek gözlemi tamamladı");
    await last.press("Enter");
    assert.equal(await reflectionInput.inputValue(), "", "Yeni tahmin önceki denemenin gözlemini devraldı");
    await reflectionInput.fill(revisedEvidence);
    await saveReflection.press("Enter");
    const nextCondition = review.locator(".next-condition");
    assert(await nextCondition.isVisible(), "İlk denemeden sonra öteki koşulu deneme düğmesi görünmeli");
    await nextCondition.press("Enter");
    assert(await radio.nth(1).isChecked(), "Diğer koşulu deneme düğmesi bekleyen koşulu seçmeli");
    assert(await radio.nth(1).evaluate(el => el.getRootNode().activeElement === el),
      "Diğer koşulu deneme düğmesi odağı seçilen koşula taşımalı");
    assert.equal(await host.locator(".time").inputValue(), "0", "Kısayol yeni koşulu ilk karede açmalı");
    const caption = await host.locator(".caption p").textContent();
    const description = await host.locator("canvas").getAttribute("aria-label");
    assert(description.includes(caption) && !description.slice(description.indexOf(caption) + caption.length).includes(expected[1]),
      "Kısayol kullanıldığında yeni koşulun sonucu ilk karede seslendirilmemeli");
    assert.equal(await input.inputValue(), "");
    await page.clock.runFor(48);
    await input.fill(other);
    await save.press("Enter");
    await last.press("Enter");
    assert.equal(await reflectionInput.inputValue(), "", "İkinci koşulun gözlem alanı ayrı olmalı");
    if (await radio.count() === 2)
      assert(await nextCondition.isHidden(), "İki deneme tamamlanınca geçiş düğmesi kapanmalı");
    await reflectionInput.fill(otherEvidence);
    await saveReflection.press("Enter");
    await page.reload();
    assert(await radio.nth(1).isChecked(), "Yenileme en son kaydedilen koşulu açmalı");
    assert.equal(await review.locator(".own").textContent(), other);
    assert.equal(await reflectionInput.inputValue(), otherEvidence);
    assert(await comparison.isVisible(), "İki tamamlanmış koşulun karşılaştırması yenilemeden sonra görünmeli");
    assert.deepEqual(await compared("Tahminim"), [revised, other]);
    assert.deepEqual(await compared("Animasyondaki sonuç"), expected);
    assert.deepEqual(await compared("Kendi gözlemim"), [revisedEvidence, otherEvidence]);
    await form.getByRole("link").press("Enter");
    const cards = page.locator(".notebook-entry");
    const current = page.locator(".notebook-entry[open]");
    await current.waitFor();
    assert.equal(await cards.count(), 2, "Tek dersteki koşullar ayrı defter kayıtları olmalı");
    assert.equal(await current.getByText(other, { exact: true }).count(), 1);
    assert.equal(await current.getByText(expected[1], { exact: true }).count(), 1);
    assert.equal(await current.getByText(otherEvidence, { exact: true }).count(), 1);
    const first = cards.filter({ has: page.getByText(initial, { exact: true }) });
    await first.locator("summary").press("Enter");
    const answers = first.locator("section").filter({ has: page.getByRole("heading", { name: "Tahminim", exact: true }) });
    assert(await answers.getByText(initial, { exact: true }).isVisible(), "İlk tahminin geçmişi kayboldu");
    assert(await answers.getByText(revised, { exact: true }).isVisible());
    const observed = first.locator("section").filter({ has: page.getByRole("heading", { name: "Animasyondaki sonuç", exact: true }) });
    assert(await observed.getByText(expected[0], { exact: true }).isVisible());
    assert(await observed.getByText(revisedEvidence, { exact: true }).isVisible());
    const previous = first.locator("section").filter({ has: page.getByRole("heading", { name: "Önceki denemem", exact: true }) });
    assert(await previous.getByText(initial, { exact: true }).isVisible());
    assert(await previous.getByText(expected[0], { exact: true }).isVisible());
    assert(await previous.getByText(firstEvidence, { exact: true }).isVisible());
    // En yeni kayıt ikinci koşuldadır. İlk kaydın bağlantısı kendi koşulunu açmalı.
    await first.getByRole("link", { name: "Seçtiğim koşulla animasyonu aç" }).press("Enter");
    await input.waitFor();
    assert(await radio.nth(0).isChecked());
    assert.equal(await input.inputValue(), revised);
    assert(await review.isVisible());
    assert.equal(await review.locator(".observed").textContent(), expected[0]);
    assert.equal(await reflectionInput.inputValue(), revisedEvidence);
    await radio.nth(1).press("Space");
    assert.equal(await review.locator(".own").textContent(), other);
    assert.equal(await reflectionInput.inputValue(), otherEvidence);
    await radio.nth(0).press("Space");
    const editedEvidence = "İlk koşula dönüp son karedeki ayrıntıyı yeniden inceledim.";
    await reflectionInput.fill(editedEvidence);
    assert.deepEqual(await compared("Kendi gözlemim"), [revisedEvidence, otherEvidence], "Taslak gözlem kayıtlı karşılaştırmayı değiştirdi");
    await saveReflection.press("Enter");
    assert.deepEqual(await compared("Kendi gözlemim"), [editedEvidence, otherEvidence]);
    await page.goto(url);
    assert(await radio.nth(0).isChecked(), "Doğrudan ders adresi en son gözlemin kaydedildiği koşulu açmalı");
    assert.equal(await reflectionInput.inputValue(), editedEvidence);
    const finalPrediction = "Yeni denemede iki koşul arasında farklı bir ayrıntı bekliyorum.";
    await input.fill(finalPrediction);
    await save.press("Enter");
    assert(await comparison.isHidden(), "Yenilenen tahmin tamamlanmadan önceki sonuçla yan yana gösterildi");
    await page.reload();
    assert(await comparison.isHidden(), "Yeniden açılışta bekleyen tahmin tamamlanmış göründü");
    await last.press("Enter");
    assert.deepEqual(await compared("Tahminim"), [finalPrediction, other]);
    assert.deepEqual(await compared("Animasyondaki sonuç"), expected);
    assert.deepEqual(await compared("Kendi gözlemim"), ["Henüz gözlem yazmadın.", otherEvidence]);
  } finally {
    await page.close();
  }
}

const targets = [
  { name: "telefon", width: 390, height: 844, mobile: true },
  { name: "masaüstü", width: 1280, height: 900, mobile: false },
];
const queue = targets.flatMap((profile) =>
  // Bir ders listesi verildiğinde yön değişimini her seçili derste sına.
  slugs.map((slug, index) => ({ slug, profile, sample: !!opts.slug || index === 0 })),
);
const failures = [];
let server,
  browser,
  base,
  index = 0,
  completed = 0,
  choices = 0,
  forecastTrials = 0;
try {
  if (opts.base) {
    base = new URL(opts.base);
    if (!base.pathname.endsWith("/")) base.pathname += "/";
  } else {
    server = localServer();
    await new Promise((ready, reject) => server.once("error", reject).listen(0, "127.0.0.1", ready));
    base = new URL("http://127.0.0.1:" + server.address().port + "/");
  }
  browser = await (opts.webkit ? webkit : chromium).launch();
  const sampleUrl = new URL(slugs[0] + ".html", base).href;
  await checkPlaybackRates(browser, sampleUrl);
  await checkForecastNotebook(browser, sampleUrl);
  async function worker() {
    // Yüzlerce çizim ve deneme kaydı aynı tarayıcıda birikmesin.
    // Bir dersin bütün adımları ve kayıt kontrolleri tek oturumda kalır.
    let page, layout, visits = 0;
    try {
      while (index < queue.length) {
        const { slug, profile, sample } = queue[index++];
        if (!page || layout !== profile.name || visits >= 50) {
          await page?.context().close();
          const context = await browser.newContext({
            viewport: { width: profile.width, height: profile.height },
            isMobile: profile.mobile,
            hasTouch: profile.mobile,
            locale: "tr-TR",
            reducedMotion: "reduce",
            serviceWorkers: "block",
          });
          await context.addInitScript(() => localStorage.setItem("acelya-sound-muted", "1"));
          // WebKit'te hızlandırılmış tuvalden üst üste okuma, aynı kenarın birkaç
          // pikselini farklı yuvarlayabiliyor. Yalnızca kareleri taranan tuvali sık
          // okumaya ayarla. Her RGBA değerini yine tam çözünürlükte karşılaştır.
          if (opts.webkit) await context.addInitScript(() => {
            const getContext = HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext = function (type, options) {
              if (type === "2d" && this.matches(".frame > canvas") &&
                this.getRootNode().host?.localName === "acelya-sahne")
                return getContext.call(this, type, { ...options, willReadFrequently: true });
              return getContext.apply(this, arguments);
            };
          });
          page = await context.newPage();
          layout = profile.name;
          visits = 0;
          page.setDefaultTimeout(10000);
        }
        visits++;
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
          await page.locator(".lesson-opening").waitFor();
          const flow = await host.evaluate(inspectFlow);
          const audit = await host.evaluate(inspectLesson);
          assert.deepEqual(flow, []);
          assert.deepEqual(audit.problems, []);
          if (sample) await checkPlayerControls(page, host);
          if (profile.mobile && musicScores.has(slug)) await checkMusic(host, slug);
          assert.deepEqual(errors, [], "Ders sayfasında tarayıcı hatası: " + errors.join(" / "));
          if (profile.mobile && audit.options) choices++;
          forecastTrials += audit.forecasts;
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
      await page?.context().close();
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
      " koşul seçilebilen sahne · " + forecastTrials + " tahmin, sonuç ve kişisel gözlem kaydı · " +
      (2 * completed) + " iki denemeye dayalı defter yorumu · " + completed + " yorum karşılaştırması ve değişim notu doğrulandı.",
  );
} finally {
  await browser?.close();
  if (server) await new Promise((r) => server.close(r));
}
