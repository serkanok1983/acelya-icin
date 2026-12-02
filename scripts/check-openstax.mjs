// Resmî kitabın içindekiler ağacını okuyarak eski veya hatalı bölüm adreslerini bulur.
import { readdir, readFile } from "node:fs/promises";
import vm from "node:vm";

const root = new URL("../shared/digest/", import.meta.url);
const context = vm.createContext({ window: {} });
for (const file of await readdir(root)) {
  if (file.endsWith(".js")) vm.runInContext(await readFile(new URL(file, root), "utf8"), context);
}
const byBook = new Map();
for (const d of Object.values(context.window.ACELYA_DIGEST)) {
  for (const source of d.sources) {
    const url = new URL(source.url);
    if (url.hostname !== "openstax.org" || !url.pathname.startsWith("/books/")) continue;
    const match = /^\/books\/([\w-]+)\/pages\/([\w-]+)\/?$/.exec(url.pathname);
    if (!match) throw new Error(d.slug + " geçersiz kitap bölümü " + source.url);
    const [, book, section] = match;
    if (!byBook.has(book)) byBook.set(book, []);
    byBook.get(book).push({ slug: d.slug, section, title: source.title });
  }
}
let checked = 0;
const errors = [];
for (const [book, refs] of byBook) {
  try {
    const res = await fetch("https://openstax.org/books/" + book + "/pages/preface", { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const html = await res.text();
    const match = /window\.__PRELOADED_STATE__\s*=\s*([\s\S]*?)<\/script>/.exec(html);
    if (!match) throw new Error("Yayınevinin kitap dizini bulunamadı.");
    const record = JSON.parse(match[1].trim().replace(/;$/, "")).content.book;
    if (record.slug !== book) throw new Error("Kitap başka bir baskıya yönlendiriyor: " + record.slug);
    const sections = new Set();
    function collect(node) {
      if (node.slug && !node.contents) sections.add(node.slug);
      for (const child of node.contents || []) collect(child);
    }
    collect(record.tree);
    for (const ref of refs) {
      if (sections.has(ref.section)) { checked++; continue; }
      const number = ref.section.match(/^\d+(?:-\d+)?-/)?.[0];
      const choices = number ? [...sections].filter(s => s.startsWith(number)).slice(0, 8) : [];
      errors.push(ref.slug + " · " + book + "/" + ref.section + " · " + ref.title + " · " + choices.join(", "));
    }
  } catch (err) { errors.push(book + " · " + err.message); }
}
console.log(byBook.size + " kitap · dizinde eşleşen " + checked + " bölüm atfı.");
if (errors.length) { console.error(errors.join("\n")); process.exitCode = 1; }
