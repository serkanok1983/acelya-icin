// Derslerin editoryal öğeleri ve katalogdan açılan Keşif Defterleri.
// node scripts/check-digest-catalog.mjs [--browser] [--base https://.../]
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = file => readFileSync(resolve(root, file), "utf8");
const clean = value => value.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const sandbox = { window: {} };
vm.runInNewContext(read("shared/catalog.js"), sandbox);
const catalog = sandbox.window.ACELYA_CATALOG;
const files = readdirSync(resolve(root, "shared/digest")).filter(file => file.endsWith(".js"));
for (const file of files) vm.runInNewContext(read("shared/digest/" + file), sandbox);
const digests = sandbox.window.ACELYA_DIGEST;
assert.deepEqual(Object.keys(digests).sort(), Object.keys(catalog).sort(), "Defter ve katalog aynı dersleri içerir");
const uniqueText = new Map();
const sourceUrls = new Set();
const fields = new Set();
const totals = { lessons: files.length, experiments: 0, glossary: 0, sources: 0, quiz: 0, next: 0 };
function remember(field, value) {
  if (!uniqueText.has(field)) uniqueText.set(field, []);
  uniqueText.get(field).push(clean(value));
}
for (const [slug, d] of Object.entries(digests)) {
  fields.add(d.field);
  const terms = Array.from(d.glossary, item => clean(item.term));
  assert.deepEqual(terms, Array.from(catalog[slug].glossary), slug + " · aramadaki terimler");
  assert.equal(new Set(terms).size, terms.length, slug + " · terim kimlikleri");
  assert.ok(d.worked.result?.trim(), slug + " · çözümlü örneğin sonucu");
  for (const item of d.core) {
    if (item.more) assert.doesNotMatch(item.more, /<\/?[a-z][^>]*>/i, slug + " · ayrıntı düğmesinde HTML etiketi");
  }
  assert.ok(d.predict?.endsWith("?") && d.predict !== d.transfer?.prompt, slug + " · sahneye özel tahmin sorusu");
  remember("predict", d.predict);
  for (const key of ["prompt", "answer"]) {
    const value = d.transfer?.[key];
    assert.ok(typeof value === "string" && value.trim().length > 30, slug + " · yeni örnek " + key);
    assert.ok(![d.hook, d.worked.prompt, ...d.quiz.map(q => q.question)].map(clean).includes(clean(value)), slug + " · örnek dersten kopyalanmış");
    remember(key, value);
  }
  remember("Açılış", d.hook);
  remember("Ana fikir", d.bigIdea);
  remember("Çözümlü örnek sorusu", d.worked.prompt);
  for (const e of d.lab.experiments) {
    remember("Deneyde tahmin", e.predict);
    remember("Deneyde gözlem", e.observe);
  }
  for (const q of d.quiz) {
    assert.equal(new Set(q.options.map(clean)).size, q.options.length, slug + " · seçenekler birbirinden farklı");
    remember("Sınav sorusu", q.question);
  }
  assert.equal(new Set(d.sources.map(s => s.url)).size, d.sources.length, slug + " · defterde yinelenen kaynak adresi");
  for (const s of d.sources) {
    const url = new URL(s.url);
    assert.ok(["https:", "http:"].includes(url.protocol) && s.note?.trim(), slug + " · açıklamalı kaynak");
    sourceUrls.add(s.url);
  }
  totals.experiments += d.lab.experiments.length;
  totals.glossary += terms.length;
  totals.sources += d.sources.length;
  totals.quiz += d.quiz.length;
  totals.next += d.next.length;
}
console.log(totals, "alan", fields.size, "farklı kaynak adresi", sourceUrls.size);
for (const [field, texts] of uniqueText) {
  if (["predict", "prompt", "answer"].includes(field)) assert.equal(new Set(texts).size, files.length, field + " · her ders için özgün metin");
  console.log(field + " · " + texts.length + " kayıtta " + (texts.length - new Set(texts).size) + " tam metin tekrarı");
}

const args = process.argv.slice(2);
if (args.includes("--browser") || args.includes("--base")) {
  const { chromium } = await import("playwright");
  const baseArg = args.indexOf("--base");
  const local = baseArg === -1;
  const base = new URL(local ? "http://ders.test/" : args[baseArg + 1]);
  if (!base.pathname.endsWith("/")) base.pathname += "/";
  const browser = await chromium.launch();
  const pending = Object.entries(catalog)[Symbol.iterator]();
  const errors = [];
  let verifiedLinks = 0;
  async function inspect() {
    const context = await browser.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: "reduce", serviceWorkers: "block" });
    if (local) await context.route("**/*", async route => {
      const url = new URL(route.request().url());
      if (url.origin !== base.origin) return route.abort();
      const file = resolve(root, decodeURIComponent(url.pathname.slice(1)));
      if (!file.startsWith(resolve(root) + sep)) return route.abort();
      try { await route.fulfill({ path: file }); }
      catch (err) { if (err.code !== "ENOENT") throw err; await route.fulfill({ status: 404, body: "" }); }
    });
    for (const [slug, lesson] of pending) {
      const page = await context.newPage();
      try {
        const ids = Array.from(lesson.glossary, term => "kavram-" + term.replace(/\s+/g, "-"));
        await page.goto(new URL(slug + ".html#" + encodeURIComponent(ids[0]), base).href);
        await page.waitForFunction(id => document.activeElement?.id === id, ids[0], { timeout: 10000 });
        const report = await page.locator("#kesif-defteri").evaluate(el => {
          const broken = [...el.querySelectorAll('a[href^="#"]')].map(a => a.hash.slice(1))
            .filter(id => !document.getElementById(decodeURIComponent(id)));
          const sections = [...el.querySelectorAll("section.digest-section")];
          const unnamed = sections.filter(section => !document.getElementById(section.getAttribute("aria-labelledby"))?.textContent.trim());
          const experiments = [...el.querySelectorAll(".digest-exp")];
          const brokenExperiments = experiments.filter(card => {
            const input = card.querySelector(".digest-prediction textarea");
            const evidence = card.querySelector(".digest-evidence");
            if (!input?.required || !input.labels?.length || !evidence || evidence.open) return true;
            evidence.open = true;
            const fits = card.scrollWidth <= card.clientWidth + 1;
            evidence.open = false;
            return !fits || !evidence.querySelector('[data-step="observe"] + dd')?.textContent.trim()
              || !evidence.querySelector('[data-step="explain"] + dd')?.textContent.trim();
          }).map(card => card.id);
          const worked = el.querySelector(".digest-worked");
          const steps = [...worked.querySelectorAll(".digest-steps li")];
          const next = worked.querySelector("[data-next-step]");
          const result = worked.querySelector(".digest-result");
          const reached = [steps.every(li => li.hidden) && result.hidden];
          for (let i = 0; i < steps.length; i++) {
            next.click();
            reached.push(steps.filter(li => !li.hidden).length === i + 1 && result.hidden === (i + 1 < steps.length));
          }
          worked.querySelector("[data-all-steps]").click();
          return {
            glossary: [...el.querySelectorAll(".digest-glossary dt")].map(dt => dt.id),
            broken, unnamed: unnamed.length, brokenExperiments, activityIds: experiments.map(card => card.id),
            completeSolution: reached.every(Boolean) && steps.every(li => li.hidden) && result.hidden,
            sources: [...el.querySelectorAll(".digest-sources a")].map(link => link.getAttribute("href")),
          };
        });
        assert.deepEqual(report.glossary, ids, "Sözlük hedefleri katedilen sırada bulunur");
        assert.deepEqual(report.broken, [], "Defterdeki bölüm ve deney bağlantıları hedefe ulaşır");
        assert.equal(report.unnamed, 0, "Defter bölümlerinin erişilebilir adı var");
        assert.deepEqual(report.brokenExperiments, [], "Deneylerde etiketli yanıt, gözlem ve açıklama dar ekranda okunur");
        assert.equal(new Set(report.activityIds).size, digests[slug].lab.experiments.length, "Her deneyin ayrı kayıt ve bağlantı hedefi var");
        assert.ok(report.completeSolution, "Çözüm adım adım açılıp başa alınıyor");
        assert.deepEqual(report.sources, Array.from(digests[slug].sources, s => s.url), "Görünen kaynak bağlantıları");
        await page.getByRole("button", { name: "Ders akışı" }).press("Enter");
        await page.locator("#appDigestBtn").press("Enter");
        assert.equal(await page.locator(":focus").getAttribute("id"), "kesif-defteri-baslik", "Defter kısayolu odağı başlığa taşır");
        verifiedLinks += ids.length;
      } catch (err) { errors.push(slug + " · " + err.message); }
      finally { await page.close(); }
    }
    await context.close();
  }
  try { await Promise.all(Array.from({ length: 3 }, inspect)); }
  finally { await browser.close(); }
  assert.deepEqual(errors, [], "Katalogdan deftere geçiş");
  console.log(totals.lessons + " derste sözlük odağı, defter kısayolu ve adım adım çözüm; " +
    verifiedLinks + " kavram hedefi, " + totals.experiments + " deney formu ve gözlem alanı PASS.");
}
