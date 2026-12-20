// node scripts/check-oyun-akisi.mjs [--webkit] [ders ...]
// Gerçek tuş, dokunma ve tıklamalarla birer hamle yapıp yarım kalan çözüme dön.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, webkit } from "playwright";
const games = [
  "hanoi-kuleleri",
  "pong",
  "asteroids",
  "snake",
  "breakout",
  "oyun-2048",
  "yasam-oyunu",
  "tetris",
  "gezegen-savunmasi",
  "formul-hafiza",
  "mayin-tarlasi",
  "uzay-kosucusu",
  "isik-sondurme",
];
const args = process.argv.slice(2);
const selected = args.filter((s) => s !== "--webkit");
assert(selected.every((name) => games.includes(name)));
const mobile = args.includes("--webkit");
const engine = mobile ? webkit : chromium;
const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const base = "https://ders.test/";

async function play(name, page, mobile) {
  const canvas = page.locator("#oyun canvas").first();
  const hit = (sel, options) => page.locator(sel)[mobile ? "tap" : "click"](options);
  const point = async (x, y) => {
    const size = await canvas.boundingBox();
    assert(size && size.width >= 120 && size.height >= 80, "Tuval boyutu");
    await canvas[mobile ? "tap" : "click"]({ position: { x: x * size.width, y: y * size.height } });
  };
  const key = (control, code) =>
    mobile ? hit('#gameTouchBar [data-control="' + control + '"]') : page.keyboard.press(code);
  const count = async (sel) => Number((await page.locator(sel).textContent()).trim());
  const wait = (fn, arg) => page.waitForFunction(fn, arg, { timeout: 4500 });
  switch (name) {
    case "hanoi-kuleleri": {
      assert.equal(await count("#moveCount"), 0);
      await point(0.2, 0.63);
      await point(0.5, 0.63);
      assert.equal(await count("#moveCount"), 1);
      assert.deepEqual(await page.evaluate(() => pegs[1]), [1]);
      await hit("#btnUndo");
      assert.equal(await count("#moveCount"), 0);
      assert(await page.evaluate(() => pegs[0].length === diskCount && !pegs[1].length));
      return "A → B, geri al";
    }
    case "pong": {
      const y = await page.evaluate(() => playerY);
      if (mobile) {
        await point(0.2, 0.2);
        await wait((old) => playerY < old, y);
      } else {
        await page.keyboard.down("ArrowUp");
        try {
          await wait((old) => playerY < old, y);
        } finally {
          await page.keyboard.up("ArrowUp");
        }
        const speed = await count("#speedValue");
        await page.keyboard.press("Space");
        assert((await count("#speedValue")) > speed);
      }
      return "Sol raket yukarı";
    }
    case "asteroids": {
      assert.equal(await page.evaluate(() => ship.lasers.length), 0);
      await key("fire", "Space");
      await wait(() => ship.lasers.some((laser) => laser.dist > 0) || score > 0);
      return "Lazer namludan çıktı";
    }
    case "snake": {
      const y = await page.evaluate(() => snake[0].y);
      await key("up", "ArrowUp");
      await wait((old) => direction === "UP" && snake[0].y < old, y);
      return "Yılan yukarı döndü";
    }
    case "breakout": {
      // Raket kapalı işlev kapsamındadır. Pozisyonu çizilen şeritten oku.
      const paddle = ([x1, x2]) => {
        const ctx = document.querySelector("#breakoutCanvas").getContext("2d");
        const mint = (x) => {
          const [r, g, b] = ctx.getImageData(x, 485, 1, 1).data;
          return r < 145 && g > 185 && b > 165;
        };
        return mint(x1) && !mint(x2);
      };
      await wait(paddle, [375, 475]);
      await key("right", "ArrowRight");
      await wait(paddle, [475, 375]);
      return "Raket sağa 50 piksel";
    }
    case "oyun-2048": {
      const board = () => grid.map((row) => row.slice());
      const before = await page.evaluate(board);
      const sum = (m) => m.flat().reduce((a, b) => a + b, 0);
      // İki başlangıç taşı soldaysa sağa kaydır. Aksi hâlde sola hamle geçerlidir.
      const right = !before.some((row) => row.slice(1).some(Boolean));
      await page.keyboard.press(right ? "ArrowRight" : "ArrowLeft");
      const after = await page.evaluate(board);
      assert([2, 4].includes(sum(after) - sum(before)), "Geçerli hamleden sonra bir yeni taş");
      assert(after.some((row) => row[right ? 3 : 0] > 0));
      return "Yatay kaydırma, yeni taş";
    }
    case "yasam-oyunu": {
      await page.locator("#patternSelect").selectOption("blinker");
      await hit("#btnPattern");
      const live = () => grid.flatMap((row, r) => row.flatMap((v, c) => (v ? [[r, c]] : [])));
      const first = await page.evaluate(live);
      assert.equal(first.length, 3);
      assert.equal(first[0][0], first[2][0]);
      await hit("#btnStep");
      const second = await page.evaluate(live);
      assert.equal(second.length, 3);
      assert.equal(second[0][1], second[2][1]);
      await hit("#btnStep");
      assert.equal(await count("#gen"), 2);
      assert.deepEqual(await page.evaluate(live), first);
      return "Titreşen desen iki nesilde geri döndü";
    }
    case "tetris": {
      const start = await page.evaluate(() => piece.x);
      await key("left", "ArrowLeft");
      assert.equal(await page.evaluate(() => piece.x), start - 1);
      await key("drop", "Space");
      assert.equal(await page.evaluate(() => board.flat().filter(Boolean).length), 4);
      return "Sola taşı, dört kareyi sabitle";
    }
    case "gezegen-savunmasi": {
      assert.equal((await page.locator("#lastShot").textContent()).trim(), "—");
      await hit("#toggleBtn");
      await hit("#fireBtn");
      await wait(() => document.getElementById("lastShot").textContent.includes("90°"));
      assert.match(await page.locator("#kindDisplay").textContent(), /daire/);
      assert.match(await page.locator("#epsDisplay").textContent(), /GM\/R/);
      return "90° atış, dairesel yörünge";
    }
    case "formul-hafiza": {
      const indices = await page.evaluate(() => [
        0,
        cards.findIndex((c, i) => i > 0 && c.pairId === cards[0].pairId),
      ]);
      assert(indices[1] > 0);
      for (const index of indices) await point((0.5 + (index % 4)) / 4, (0.5 + Math.floor(index / 4)) / 4);
      await wait(() => document.getElementById("matched").textContent === "1");
      assert.equal(await count("#moves"), 1);
      assert.equal(await page.evaluate(() => cards.filter((c) => c.matched && c.face).length), 2);
      return "İki kart, bir eşleşme";
    }
    case "mayin-tarlasi": {
      assert(await page.evaluate(() => firstClick));
      await point(8.5 / 16, 8.5 / 16);
      await wait(() => !firstClick && revealed[8 * 16 + 8]);
      assert(
        await page.evaluate(
          () =>
            !gameOver &&
            grid[8 * 16 + 8] === 0 &&
            revealed.filter(Boolean).length >= 9 &&
            grid.filter((v) => v === -1).length === 40,
        ),
      );
      return "İlk hücre ve güvenli komşuları açıldı";
    }
    case "uzay-kosucusu": {
      assert.equal(await count("#distVal"), 0);
      if (mobile) await point(0.5, 0.5);
      else await page.keyboard.press("ArrowUp");
      await wait(() => Number(document.querySelector("#distVal").textContent) > 0);
      return "Zıplama koşuyu başlattı";
    }
    case "isik-sondurme": {
      const initial = await page.evaluate(() => grid.map((r) => r.slice()));
      const n = initial.length;
      await point(0.5 / n, 0.5 / n);
      assert.equal(await count("#moveCount"), 1);
      const current = await page.evaluate(() => grid.map((r) => r.slice()));
      assert.deepEqual(
        current,
        initial.map((row, r) => row.map((v, c) => (r + c <= 1 ? !v : v))),
      );
      return "Köşe ve iki komşu değişti";
    }
    default:
      throw Error("Eksik sınama " + name);
  }
}

async function check(browser, name) {
  const viewport = mobile ? { width: 390, height: 844 } : { width: 1280, height: 900 };
  const context = await browser.newContext({
    viewport,
    isMobile: mobile,
    hasTouch: mobile,
    locale: "tr-TR",
    reducedMotion: "reduce",
    serviceWorkers: "block",
  });
  await context.route("**/*", (route) => {
    const url = new URL(route.request().url());
    const file = resolve(root, "." + decodeURIComponent(url.pathname));
    if (!url.href.startsWith(base) || !file.startsWith(root + sep) || !existsSync(file)) return route.abort();
    return route.fulfill({ path: file });
  });
  // Denetimler ses çıkarmadan yürüsün.
  await context.addInitScript(() => {
    HTMLMediaElement.prototype.play = async function () {};
  });
  const page = await context.newPage(),
    errors = [];
  page.setDefaultTimeout(7500);
  page.on("pageerror", (err) => errors.push(err.stack || err.message));
  const hit = (sel) => page.locator(sel)[mobile ? "tap" : "click"]();
  const next = "#defter-ornek [data-next-step]";
  const canvas = page.locator("#oyun canvas").first();

  try {
    const nav = await page.goto(base + name + ".html", { waitUntil: "domcontentloaded" });
    assert(nav.ok());
    await page.waitForSelector('.reading-map a[href="#oyun"]');
    await page.waitForFunction(() => !!window.AcelyaGame && !!window.AcelyaPlay);
    assert.equal(await page.locator("details.lesson-game#oyun").count(), 1);
    assert(
      await page.evaluate(
        () =>
          !document.getElementById("oyun").open &&
          !AcelyaPlay.active() &&
          !document.body.classList.contains("game-in-view"),
      ),
    );
    assert.equal(await canvas.count(), 1);
    assert(!(await canvas.isVisible()));
    assert.equal(await page.locator("#ornek-cozum-adimlari li:visible").count(), 0);
    // Okur oyuna geçmeden ilk çözüm adımını açar.
    await hit(next);
    await page.locator("#ornek-cozum-adimlari li").first().waitFor({ state: "visible" });
    assert.equal(await page.locator("#ornek-cozum-adimlari li:visible").count(), 1);
    await hit('.reading-map a[href="#oyun"]');
    await page.waitForFunction(
      () =>
        location.hash === "#oyun" &&
        document.getElementById("oyun").open &&
        AcelyaPlay.active() &&
        document.body.classList.contains("game-in-view"),
    );
    await canvas.waitFor({ state: "visible" });
    const result = await play(name, page, mobile);
    await hit("details#oyun > summary");
    await page.waitForFunction(
      () =>
        !document.getElementById("oyun").open &&
        !AcelyaPlay.active() &&
        !document.body.classList.contains("game-in-view"),
    );
    assert(!(await canvas.isVisible()));
    assert(!(await page.locator("#gameTouchBar").isVisible()));
    await hit('.reading-map a[href="#defter-ornek"]');
    assert.equal(await page.locator("#ornek-cozum-adimlari li:visible").count(), 1);
    await hit(next);
    await page.locator("#ornek-cozum-adimlari li").nth(1).waitFor({ state: "visible" });
    assert.equal(await page.locator("#ornek-cozum-adimlari li:visible").count(), 2);
    assert(await page.evaluate(() => !document.getElementById("oyun").open && !AcelyaPlay.active()));
    assert.deepEqual(errors, []);
    return result;
  } finally {
    await context.close();
  }
}
const browser = await engine.launch();
try {
  for (const name of selected.length ? selected : games) {
    console.log(engine.name(), name, await check(browser, name), "PASS");
  }
} finally {
  await browser.close();
}
