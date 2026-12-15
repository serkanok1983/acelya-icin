// 14 rapordaki tamamlanmış çalışmaları, önerilen dersleri yeniden saymadan denetle.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = file => readFileSync(new URL(file, root), "utf8");
const reports = new Map();
const totals = [];
for (let n = 1; n <= 14; n++) {
  const name = "ders-incelemesi" + (n === 1 ? "" : "-" + n) + ".md";
  const report = read("docs/" + name);
  // İlk iki gruptan sonraki 395 satır, ilk değerlendirme tablosunun devamıdır.
  let text = report;
  if (n === 1) text = report.split("### 3. tur")[0];
  else if (n < 14) text = report.slice(0, report.lastIndexOf("\n## "));
  const slugs = Array.from(
    text.matchAll(/^\| \[.+?\]\(https:\/\/serkanok1983\.github\.io\/acelya-icin\/([^/]+?)\.html/gm),
    match => match[1],
  );
  assert.equal(new Set(slugs).size, slugs.length, name + " içinde yinelenen ders");
  const before = reports.size;
  for (const slug of slugs) reports.set(slug, [...(reports.get(slug) || []), n]);
  totals.push(`| [${n}. tur](${name}) | ${slugs.length} | ${reports.size-before} | ${reports.size} |`);
}
const summary = read("docs/ders-incelemesi-14.md");
for (const row of totals) assert(summary.includes(row), "Eksik veya güncel olmayan satır " + row);

const slugs = readdirSync(new URL("shared/digest/", root))
  .filter(name => name.endsWith(".js")).map(name => name.slice(0, -3)).sort();
assert.equal(slugs.length, 500);
assert.deepEqual([...reports.keys()].sort(), slugs, "İnceleme tabloları ile ders dosyaları uyuşmuyor");
const context = vm.createContext({ window: {} });
const fields = new Set();
let extra = 0, questions = 0;
for (const slug of slugs) {
  vm.runInContext(read("shared/digest/" + slug + ".js"), context, { filename: slug });
  const lesson = context.window.ACELYA_DIGEST[slug];
  assert.equal(lesson.slug, slug);
  fields.add(lesson.field);
  const moments = Object.values(lesson.moments ?? {});
  if (moments.length) extra++;
  questions += moments.length;
  if (reports.get(slug).includes(14)) {
    assert.equal(moments.length, 2, slug);
    for (const item of moments) assert(item.question.endsWith("?") && item.description.trim(), slug);
  }
}
console.log(`${fields.size} alan · ${reports.size} farklı ders · ${extra} derste ${questions} ara kare sorusu`);
