#!/usr/bin/env node
/**
 * shared/catalog.js üretir: ana sayfa kartları ve arama için her defterin
 * başlığı, etiketi, alanı, düzeyi, süresi, sözlük terimleri ve varsa atölyesi.
 *
 * Kullanım: node scripts/build-catalog.mjs [--check]
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import vm from "node:vm";
import { catalogAsset } from "./lib/catalog-asset.mjs";

const ROOT = resolve(new URL("..", import.meta.url).pathname);
const CHECK = process.argv.includes("--check");
const DIR = join(ROOT, "shared", "digest");
const OUT = join(ROOT, "shared", "catalog.js");
const summaries = JSON.parse(readFileSync(new URL("./workshop-summaries.json", import.meta.url), "utf8"));

const text = (v) => String(v || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

function readWorkshop(slug) {
  const html = readFileSync(join(ROOT, slug + ".html"), "utf8");
  const sections = [...html.matchAll(/<section\b([^>]*\sdata-lesson-workshop\b[^>]*)>([\s\S]*?)<\/section>/gi)];
  if (!sections.length) return;
  if (sections.length > 1) throw new Error(slug + ": birden fazla atölye bölümü var");
  const [, attributes, contents] = sections[0];
  const anchor = attributes.match(/\sid=["']([\w-]+)["']/)?.[1];
  const title = text(contents.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i)?.[1]);
  if (!anchor || !title) throw new Error(slug + ": atölyenin kimliği veya başlığı eksik");
  const summary = summaries[slug]?.summary?.trim();
  if (!summary) throw new Error(slug + ": scripts/workshop-summaries.json içinde etkinlik açıklaması eksik");
  const concepts = summaries[slug].concepts;
  if (!Array.isArray(concepts) || !concepts.length || concepts.some(term => typeof term !== "string" || !term.trim())) {
    throw new Error(slug + ": atölyede ele alınan kavramlar eksik");
  }
  // Defter eski kayıtları, atölye sayfasını yeniden açmadan okunabilir sözlerle gösterir.
  const fields = {};
  for (const match of contents.matchAll(/<(input|textarea|select)\b([^>]*\bdata-answer-label=[^>]*)>/gi)) {
    const [, tag, attrs] = match;
    const name = attrs.match(/\bname=["']([^"']+)["']/)?.[1];
    const label = attrs.match(/\bdata-answer-label="([^"]+)"/)?.[1];
    if (!name || !label) continue;
    fields[name] = { label: text(label) };
    if (tag.toLowerCase() === "select") {
      const options = contents.slice(match.index + match[0].length).split(/<\/select>/i)[0];
      fields[name].options = Object.fromEntries([...options.matchAll(/<option\b[^>]*\bvalue=["']([^"']+)["'][^>]*>([\s\S]*?)<\/option>/gi)]
        .map(([, value, copy]) => [value, text(copy)]));
    }
  }
  return { anchor, title, summary, concepts, fields };
}

const catalog = {};
if (existsSync(DIR)) {
  for (const file of readdirSync(DIR).filter((f) => f.endsWith(".js")).sort()) {
    const slug = file.replace(/\.js$/, "");
    const sandbox = { window: {} };
    try {
      vm.runInNewContext(readFileSync(join(DIR, file), "utf8"), sandbox, { timeout: 2000 });
    } catch (e) {
      console.error(`${file}: ${e.message}`);
      process.exit(1);
    }
    const d = sandbox.window.ACELYA_DIGEST?.[slug];
    if (!d) continue;
    catalog[slug] = {
      title: text(d.title),
      tagline: text(d.tagline),
      field: d.field || "",
      level: d.level || "",
      minutes: Number(d.minutes) || 0,
      glossary: (d.glossary || []).map(({ term }) => text(term)),
    };
    const workshop = readWorkshop(slug);
    if (workshop) catalog[slug].workshop = workshop;
  }
}
for (const slug of Object.keys(summaries)) {
  if (!catalog[slug]?.workshop) throw new Error(slug + ": açıklamaya karşılık gelen atölye bölümü bulunamadı");
}

const body = `/**
 * Açelya — sayfa kataloğu (scripts/build-catalog.mjs üretir; elle düzenleme)
 * Ana sayfa kartları ve arama için Keşif Defteri özetleri.
 */
window.ACELYA_CATALOG = ${JSON.stringify(catalog, null, 2)};
`;

const asset = catalogAsset(body);
const outputs = new Map([[OUT, body]]);
for (const file of ["index.html", "defterim.html", "onsart.html", "ogrenme-yollari.html", "shared/app.js"]) {
  const path = join(ROOT, file);
  const source = readFileSync(path, "utf8");
  const reference = /"shared\/catalog\.js(?:\?v=[a-f0-9]+)?"/g;
  if (!source.match(reference)) throw new Error(file + ": katalog bağlantısı bulunamadı");
  outputs.set(path, source.replace(reference, JSON.stringify(asset)));
}

let changed = false;
for (const [path, contents] of outputs) {
  if (existsSync(path) && readFileSync(path, "utf8") === contents) continue;
  changed = true;
  if (CHECK) {
    console.error(path + " güncel değil. node scripts/build-catalog.mjs çalıştır.");
    process.exitCode = 1;
  } else {
    writeFileSync(path, contents);
  }
}
if (!process.exitCode) console.log(`Katalog ve bağlantıları ${changed ? "güncellendi" : "güncel"} (${Object.keys(catalog).length} kayıt).`);
