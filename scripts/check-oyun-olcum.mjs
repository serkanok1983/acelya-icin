// node scripts/check-oyun-olcum.mjs [--webkit]
// Sayfa içindeki ölçümleri bağımsız örneklerle karşılaştır. Ağ erişimi gerekmez.
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const engine = process.argv.includes("--webkit") ? webkit : chromium;
const browser = await engine.launch();
try {
  for (const width of [320, 390, 1280]) {
    const page = await browser.newPage({
      viewport: { width, height: 830 }, serviceWorkers: "block", locale: "tr-TR",
    });
    const errors = [];
    page.on("pageerror", err => errors.push(err.message));
    page.setDefaultTimeout(7500);
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      const file = resolve(root, "." + decodeURIComponent(url.pathname));
      if (url.host !== "ders.test" || !file.startsWith(resolve(root)+sep) || !existsSync(file))
        return route.abort();
      return route.fulfill({ path: file });
    });
    let checks = 0;
    async function check(slug, values, verify) {
      await page.goto("https://ders.test/" + slug + ".html");
      const field = page.locator(".reading-lesson .lesson-measure #measureSetting");
      await field.waitFor();
      const rows = await field.evaluate((el, values) => values.map(value => {
        el.value = String(value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        const read = id => document.getElementById(id).textContent;
        return [el.value, read("measureValue"), read("measureReason"), document.documentElement.scrollWidth];
      }), values);
      for (const [i,[setting, label, reason, scroll]] of rows.entries()) {
        assert.equal(setting, String(values[i]));
        verify(values[i], label, reason);
        assert(scroll <= width + 1, slug+" yatay taşma "+width);
        checks++;
      }
      if (slug !== "oyun-2048") {
        await field.press("ArrowLeft");
        assert.equal(await field.inputValue(), String(values.at(-1)-1), slug+" klavye");
      }
    }
    const range = (a,b) => Array.from({length:b-a+1},(_,i)=>i+a);
    await check("breakout", range(1,9), (n,label,reason) => {
      const v = Math.sqrt(n*n+9).toLocaleString("tr-TR",{maximumFractionDigits:2});
      assert(label.endsWith(" "+v) && reason.includes(n+" sağa") && reason.includes(n+" sola"));
    });
    const examples = {
      "2,2,2,2": ["4 · 4 · Boş · Boş",8],
      "2,2,4,8": ["4 · 4 · 8 · Boş",4],
      "2,0,2,4": ["4 · 4 · Boş · Boş",4],
      "4,4,0,0": ["8 · Boş · Boş · Boş",8],
      "4,4,4,4": ["8 · 8 · Boş · Boş",16],
    };
    await check("oyun-2048", Object.keys(examples), (row,label,reason) => {
      const [expected, score] = examples[row];
      assert.equal(label, expected);
      assert(reason.includes(" "+score+" puan"));
    });
    assert.equal(await page.locator("#score").textContent(),"0");
    await check("tetris", range(2,6), (holes,label,reason) => {
      assert(label.endsWith((holes-2)+" boşluk kaldı"));
      assert(reason.includes(holes===2 ? "silindi" : (14-holes)+" kare."));
    });
    await check("hanoi-kuleleri", range(2,7), (n,label,reason) => {
      assert(label.includes((2**(n-1))+". hamlede"));
      assert(reason.includes((2**n-1)+" hamle."));
    });
    await page.locator('.reading-map a[href="#oyun"]').click();
    await page.selectOption("#diskCount","2");
    assert.equal(await page.locator("#minMoves").textContent(),"3");
    await page.locator("#btnSolve").click();
    await page.waitForFunction(() => document.getElementById("moveCount").textContent==="3");
    await check("uzay-kosucusu", range(0,35), (n,label,reason) => {
      const height = (3*n*(35-n)/8).toLocaleString("tr-TR");
      assert(label.endsWith(" "+height+" piksel"));
      assert(reason.includes(" "+10*n+",") && reason.includes(" "+5*n+" piksel"));
    });
    assert.deepEqual(errors, []);
    await page.close();
    console.log(engine.name(),width+" px · "+checks+" ayar, klavye ve iki diskli çözüm geçti.");
  }
} finally {
  await browser.close();
}
