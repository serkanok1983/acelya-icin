// Her ders yalnız kullandığı çizim paketini yükler. Tek kayıt hem sayfayı hem denetimi besler.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import assert from "node:assert/strict";
const root = fileURLToPath(new URL("../", import.meta.url));
const directory = join(root, "shared/visual");
const check = process.argv.includes("--check");
const files = readdirSync(directory)
  .filter((n) => n.endsWith(".js") && n !== "player.js")
  .sort();
const libraries = files.filter((n) => n.endsWith("-cizim.js"));
const text = (name) => readFileSync(join(directory, name), "utf8");
const owners = new Map();
let pack = "";
const window = {
  AcelyaScenes: {
    register(scenes) {
      for (const [slug, scene] of Object.entries(scenes)) {
        assert(/^[a-z0-9+.-]+$/.test(slug), slug + " geçersiz ders kimliği");
        assert(!owners.has(slug), slug + " iki çizim paketinde bulunuyor");
        assert(
          scene.title &&
            scene.lead &&
            scene.steps?.length >= 3 &&
            scene.steps.every((s) => s.title && s.text) &&
            typeof scene.draw === "function",
          slug + " · eksik görsel anlatım",
        );
        const { choices } = scene;
        const validText = (value) => typeof value === "string" && value.trim().length > 0;
        assert(validText(choices?.label), slug + " · koşul başlığı eksik");
        assert(Array.isArray(choices.options) && choices.options.length >= 2 &&
          choices.options.every(validText) && new Set(choices.options).size === choices.options.length,
          slug + " · en az iki ayrı koşul gerekli");
        if (choices.results) {
          assert(choices.results.length === choices.options.length && choices.results.every(validText) &&
            new Set(choices.results).size === choices.results.length, slug + " · karşılaştırma sonuçları eksik");
        }
        if (choices.captions) {
          assert(choices.captions.length === choices.options.length && choices.captions.every(row =>
            row == null || (Array.isArray(row) && row.length <= scene.steps.length &&
              row.every(text => text == null || validText(text)))), slug + " · koşulun adım anlatımı eksik");
        }
        owners.set(slug, pack);
      }
    },
  },
};
const context = vm.createContext({ window, Intl });
for (const file of libraries) vm.runInContext(text(file), context, { filename: file });
for (pack of files.filter((n) => !libraries.includes(n)))
  vm.runInContext(text(pack), context, { filename: pack });
const catalog = new Set(
  readdirSync(join(root, "shared/digest"))
    .filter((f) => f.endsWith(".js"))
    .map((f) => f.slice(0, -3)),
);
if (!process.argv.includes("--partial"))
  assert.deepEqual([...owners.keys()].sort(), [...catalog].sort(), "Her derse bir özgün görsel anlatım");
for (const [slug, file] of owners) {
  assert(catalog.has(slug), slug + " katalogda yok");
  const path = join(root, slug + ".html");
  const html = readFileSync(path, "utf8");
  const deps = libraries.filter((lib) => file.startsWith(lib.split("-")[0] + "-"));
  const scripts = ["player.js", ...deps, file]
    .map((name) => '<script defer src="shared/visual/' + name + '"></script>')
    .join("\n");
  const body = html
    .replace(/<script defer src="shared\/visual\/[a-z0-9-]+\.js"><\/script>\n?/g, "")
    .replace(/<\/head>/i, scripts + "\n</head>");
  if (html !== body) {
    if (check) throw Error(slug + ".html · görsel paket bağlantısı güncel değil");
    writeFileSync(path, body);
  }
}
console.log(owners.size + " derste görsel anlatım · " + new Set(owners.values()).size + " çizim paketi.");
