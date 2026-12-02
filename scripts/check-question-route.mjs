#!/usr/bin/env node
// Kullanım: node scripts/check-question-route.mjs [--base https://.../acelya-icin/]
import assert from "node:assert/strict";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const baseArg = process.argv.indexOf("--base");
const base = new URL(baseArg === -1 ? "http://yol.test/atlas/" : process.argv[baseArg + 1]);
if (!base.pathname.endsWith("/")) base.pathname += "/";
const id = "bir-goruntu-neyi-kanitlar";
const guide = "ogrenme-yollari.html#" + id;
const revisedRecord = "İlk seferde yolcu biniyor mu? O saatin çekim kaydını isterim.";
const stops = [
  {
    page: "belgesel-ve-deneysel-sinema", anchor: "bos-iskele-atolyesi",
    text: { yorum: "İskele yalnız bu çekimde boş.", kayit: "Bir seferin geliş saatini görmek isterim." },
    evidence: /06\.10[\s\S]*08\.10/,
  },
  {
    page: "tarihsel-veri-ve-haritalar", anchor: "iki-halka-atolyesi",
    choices: { sayi: "dis", yogunluk: "ic" }, text: { gerekce: "Dış halka daha geniş bir alanı kapsıyor." },
    evidence: /İç diskte 227 kayıt[\s\S]*dış halkada 283 kayıt/,
  },
  {
    page: "metinlerarasilik-ve-uyarlama", anchor: "cekmece-atolyesi",
    choices: { yorum: "acik" }, text: { gerekce: "Ayak sesi duyulduğunda eli mektuptan çekiliyor." },
    evidence: /Ayak sesinin kime ait olduğunu gösteren bir plan yok/,
  },
];
const stopHref = (stop) => stop.page + ".html?yol=" + id + "#" + stop.anchor;
const absolute = (href) => new URL(href, base).href;
const votesStops = [
  {
    page: "sosyal-psikoloji", anchor: "cizgi-oylamasi-atolyesi",
    choices: { gorunurluk: "acik", fark: "ayni" },
    text: { gerekce: "Sesli yanıt veren kişi çoğunluğun seçimini duymuş olabilir." },
    evidence: /gizli yanıt veren 40 kişiden/,
    revision: "Oy sayısı çoğunluğu gösterir. Katılan kişinin nedenini anlamak için ona da sormalıyım.",
  },
  {
    page: "sosyolojinin-kuruculari", anchor: "ucuncu-uye-atolyesi",
    choices: { rol: "acik" }, text: { dayanak: "Oylamanın öncesindeki öneriyi ve karşı oyu okumak isterim." },
    evidence: /oylamaya gerek kalmadı[\s\S]*Karar ikiye bir alındı/,
    revision: "Çizgi oylamasında kişinin nedenini soruyordum. Şimdi kimin yeni bir öneri getirdiğini de sorarım.",
  },
  {
    page: "toplum-sozlesmesi-ve-siyaset-felsefesi", anchor: "su-karari-atolyesi",
    choices: { olcut: "birlikte" }, text: { gerekce: "Karar ekini ve itirazı inceleyen heyetin tutanağını görmek isterim." },
    evidence: /beş bahçeye her akşam sulama izni[\s\S]*ayrı bir heyet/,
    revision: "Radyoda kararın nasıl alındığına bakmıştım. Suda ise kararın kimleri etkilediğine ve itiraza da bakarım.",
  },
];
const votingRoute = {
  id: "oylari-sayinca-neyi-ogreniriz",
  title: "Oyları sayınca neyi öğreniriz?",
  seedField: "gerekce",
  firstAmendment: "Açık ve gizli yanıtları ayrı saymalıyım.",
  secondAmendment: "İkinci hafta Ela karşı oy kullandı.",
  stops: votesStops,
};
const repetitionRoute = {
  id: "tekrar-ne-zaman-daha-guclu-kanit-saglar",
  title: "Tekrar ne zaman daha güçlü kanıt sağlar?",
  seedField: "olcut",
  firstAmendment: "İki tanığa da haberi nereden aldığını sorarım.",
  secondAmendment: "Sapmayı bilinen uzunluklarla denetlemeliyim.",
  stops: [
    {
      page: "epistemoloji", anchor: "taniklik-atolyesi",
      choices: { yargi: "askida" }, text: { olcut: "İki mesajın birbirinden bağımsız gözlemlerden gelmesini ararım." },
      evidence: /Can başka bir kapıdan[\s\S]*aynı eski duyuruya dayanıyor/,
      revision: "Ayrı kapılardan görülen ders ikinci bir dayanak sağlıyor. Eski duyurunun aktarılması aynı kaynağa dönüyor.",
    },
    {
      page: "bilimsel-yontem-olcme-ve-belirsizlik", anchor: "yuz-olcum-atolyesi",
      choices: { tekrar: "kayma", kalibrasyon: "azalir" }, text: { gerekce: "Bütün okumalarda aletin aynı sıfır kayması var." },
      evidence: /100 ham okuma[\s\S]*sistematik kısmı \+0,8000 mm[\s\S]*İki referansla düzeltilen aynı 100 okuma/,
      revision: "Tanıklarda kaynağı sormuştum. Ölçümde de yüz okumanın aynı aletin kaymasını taşıdığını iki referansla görebilirim.",
    },
    {
      page: "bellek-ve-ogrenme", anchor: "ikinci-gun-atolyesi",
      choices: { ebbinghaus: "azalir", mack: "azalir" },
      evidence: /%33,7[\s\S]*%27,8[\s\S]*%31,6[\s\S]*%36,5/,
      revision: "Ebbinghaus ve Mack’in iki günlük değişimleri ters yönlü. Farkı yorumlarken kişilerin yanı sıra kullanılan listeleri de karşılaştırırım.",
    },
  ],
};
const bottleneckRoute = {
  id: "sistemi-nerede-hizlandirirsin",
  title: "Bir sistemi hızlandırmak için nereye dokunursun?",
  seedField: "gerekce",
  firstAmendment: "Aynı dolulukta hız ölçeği beklemeyi kısaltıyor.",
  secondAmendment: "Montaj hızlanınca paketleme yeni darboğaz oldu.",
  stops: [
    {
      page: "kuyruk-kurami-ve-benzetim", anchor: "yazici-kuyrugu-atolyesi",
      choices: { sube: "cinar" }, text: { gerekce: "Çınar’da her işin hizmet süresi daha kısa olduğu için kuyruk daha hızlı erir." },
      evidence: /Kuramsal bekleme 13,33 dakika[\s\S]*Kuramsal bekleme 6,67 dakika/,
      revision: "Doluluk oranları eşit olsa da geliş ve hizmet hızının iki katına çıkması beklemeyi yarıya indirdi.",
    },
    {
      page: "uretim-planlama-ve-endustri-muhendisligi", anchor: "darbogaz-atolyesi",
      text: { kesim: "10", montaj: "12" },
      evidence: /Çıktı 10 iş\/saat[\s\S]*Çıktı 12 iş\/saat[\s\S]*Darboğaz paketleme/,
      revision: "Çok aşamalı hatta ise yalnız en yavaş istasyonu hızlandırmak saatlik çıktıyı artırıyor.",
    },
    {
      page: "isletim-sistemleri-ve-linux", anchor: "uc-cizim-atolyesi",
      choices: { ilk: "erken", bitis: "gec" }, text: { gerekce: "Dilim kısalınca iş geçişlerinin sayısı artar." },
      evidence: /P3 ilk kez 10\. birimde çalışıyor[\s\S]*14\. birimde tamamlanıyor[\s\S]*P3 ilk kez 4\. birimde çalışıyor[\s\S]*23\. birimde tamamlanıyor/,
      revision: "Sırayı sıklaştırmak ilk yanıtı hızlandırırken geçiş yükü yüzünden toplam bitişi geciktirdi.",
    },
  ],
};
const perceptionRoute = {
  id: "goz-ve-olcum-araci-neyi-secer",
  title: "Gözümüz ve ölçüm aracımız neyi seçer?",
  seedField: "gerekce",
  firstAmendment: "Çevre taşları kalkınca iki merkez eşit görünüyor.",
  secondAmendment: "Yeşil kanal bağıl luminansta en büyük ağırlığı taşıyor.",
  stops: [
    {
      page: "algi-psikolojisi", anchor: "mozaik-merkezi-atolyesi",
      choices: { izlenim: "sag" }, text: { gerekce: "Küçük çevre taşları sağdaki turuncu merkezi daha büyük gösteriyor." },
      evidence: /Soldaki merkezin çapı 52 birim[\s\S]*sağdaki merkezin çapı 52 birim/,
      revision: "Göz çevredeki taşlarla göreli karşılaştırma yaparken cetvel bağlamı dışarıda bırakıp yalnız çapı ölçüyor.",
    },
    {
      page: "renk-teorisi", anchor: "gri-harita-atolyesi",
      choices: { cift: "ab" }, text: { gerekce: "Göz yeşile maviden daha duyarlı olduğu için 148 yeşil, 255 kırmızıya yaklaşır." },
      evidence: /127 \(#7F7F7F\)[\s\S]*76 \(#4C4C4C\)/,
      revision: "Sayısal RGB kodu eşit olsa bile bağıl luminans gözün dalga boyu duyarlılığına göre ağırlık veriyor.",
    },
    {
      page: "spektroskopi-beer-lambert", anchor: "iki-filtre-atolyesi",
      choices: { cift: "a" }, text: { gerekce: "Soğurma tepelerinde alınan okumalar gürültüye karşı daha dayanıklıdır." },
      evidence: /A kartı · 430 ve 630 nm[\s\S]*B kartı · 490 ve 690 nm/,
      revision: "Ölçüm cihazında da soğurma tepelerine oturan filtre çiftini seçmek aynı okuma gürültüsünde derişim hatasını küçültüyor.",
    },
  ],
};

async function serveLocalFile(route) {
  const url = new URL(route.request().url());
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return route.abort();
  const file = resolve(root, decodeURIComponent(url.pathname.slice(base.pathname.length)) || "index.html");
  if (!file.startsWith(root + sep)) return route.fulfill({ status: 403, body: "" });
  try {
    await route.fulfill({ path: file });
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    await route.fulfill({ status: 404, body: "" });
  }
}

async function createContext(browser, width, height) {
  const touch = width === 360;
  const context = await browser.newContext({
    viewport: { width, height }, isMobile: touch, hasTouch: touch, serviceWorkers: "block",
    reducedMotion: "reduce", locale: "tr-TR",
  });
  if (baseArg === -1) await context.route("**/*", serveLocalFile);
  return context;
}

function activateControl(control, touch) {
  return touch ? control.tap() : control.press("Enter");
}

function disableStorage(page) {
  return page.addInitScript(() => {
    Storage.prototype.getItem = Storage.prototype.setItem = () => { throw new DOMException("Kapalı", "SecurityError"); };
  });
}

async function answerWorkshop(section, stop, touch) {
  const form = section.locator("form[data-ready]");
  for (const [key, val] of Object.entries(stop.choices || {})) await form.locator('[name="' + key + '"]').selectOption(val);
  const textAnswers = stop.text || {};
  for (const [key, val] of Object.entries(textAnswers)) await form.locator('[name="' + key + '"]').fill(val);
  await activateControl(form.locator('[type="submit"]'), touch);
  const comparison = section.locator(".workshop-comparison");
  await comparison.waitFor();
  assert.match(await comparison.innerText(), stop.evidence);
  for (const value of Object.values(textAnswers)) assert.ok((await comparison.innerText()).includes(value));
  return comparison;
}

async function checkRoute(browser, width, height) {
  const touch = width === 360;
  const context = await createContext(browser, width, height);
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    const activate = control => activateControl(control, touch);
    const card = page.locator("details#" + id);
    const start = card.locator("a.yol-next");

    await page.goto(absolute("index.html"));
    const search = page.getByRole("searchbox");
    await search.fill("Bir görüntü neyi kanıtlar?");
    const pathResult = page.locator('#menuBody a[href="' + guide + '"]');
    await pathResult.waitFor();
    assert.match(await pathResult.innerText(), /Bir görüntü neyi kanıtlar\?/i);
    await search.press("Escape");
    await activate(page.locator('a.guide-card[href="ogrenme-yollari.html"]'));
    await start.waitFor();
    assert.ok(await page.getByRole("region", { name: "Soruyla başlayan yollar" }).isVisible());
    assert.ok(await card.evaluate(el => el.open));
    assert.deepEqual(await card.locator("a.yol-link").evaluateAll(links => links.map(a => a.getAttribute("href"))), stops.map(stopHref));
    assert.equal(await start.getAttribute("href"), stopHref(stops[0]));
    assert.equal(await card.locator("input[type=checkbox]").count(), 0);

    // Daha önce dersin tamamlandığını işaretlemek, boş bir atölye yanıtı oluşturmaz.
    await page.evaluate(slug => window.AcelyaLessonProgress.set(slug, true), stops[0].page);
    await page.reload();
    assert.equal(await card.locator(".is-done").count(), 0);
    assert.equal(await start.getAttribute("href"), stopHref(stops[0]));
    const overview = await context.newPage();
    await overview.goto(absolute(guide));
    const ongoing = overview.locator("details#" + id);
    await ongoing.locator("a.yol-next").waitFor();
    await activate(start);

    for (const [index, stop] of stops.entries()) {
      await page.waitForURL(absolute(stopHref(stop)));
      const section = page.locator("#" + stop.anchor);
      await page.waitForFunction(anchor => {
        const title = document.getElementById(anchor)?.querySelector("h2");
        if (!title || document.activeElement !== title) return false;
        const top = title.getBoundingClientRect().top;
        return top >= 0 && top < innerHeight;
      }, stop.anchor);
      const form = section.locator("form[data-ready]");
      const panel = section.getByRole("navigation", { name: "Soru yolu", exact: true });
      await section.locator(".question-route-context").waitFor();
      assert.ok(!(await panel.isVisible()), "Duraklar arası karşılaştırma kayıtla açılır");
      if (index > 0) {
        const recall = section.locator(".question-route-recall");
        await activate(recall.locator("summary"));
        const previous = index === 1 ? revisedRecord : stops[1].text.gerekce;
        assert.ok((await recall.innerText()).includes(previous), "Önceki kayıt yeni durağa taşınır");
      }
      const comparison = await answerWorkshop(section, stop, touch);
      if (index === 0) {
        await activate(comparison.getByRole("button", { name: "Yanıtımı düzenle" }));
        assert.equal(await form.locator('[name="kayit"]').inputValue(), stop.text.kayit);
        await form.locator('[name="kayit"]').fill(revisedRecord);
        await activate(form.locator('[type="submit"]'));
      }
      await page.reload();
      await comparison.waitFor();
      assert.match(await comparison.innerText(), stop.evidence);
      if (index === 0) assert.ok((await comparison.innerText()).includes(revisedRecord));
      await panel.waitFor();
      const bridge = await panel.locator(".question-route-bridge").innerText();
      assert.match(bridge, /\?/);
      if (index === 2) assert.match(bridge, /[İi]skele[\s\S]*harita[\s\S]*çekmece/);
      const nextHref = index + 1 < stops.length ? stopHref(stops[index + 1]) : guide;
      if (index === 0) {
        await ongoing.locator('a.yol-next[href="' + nextHref + '"]').waitFor();
        assert.equal(await ongoing.locator(".is-done").count(), 1);
        await overview.close();
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      const next = panel.getByRole("link", { name: index + 1 < stops.length ? /Sıradaki durak/ : /Yolun duraklarına dön/ });
      assert.equal(await next.evaluate(a => a.href), absolute(nextHref));
      await activate(next);
    }

    await page.waitForURL(absolute(guide));
    await card.locator(".yol-next--done").waitFor();
    assert.equal(await card.locator(".is-done").count(), 3);
    assert.ok(!(await start.isVisible()));
    assert.ok(!(await page.evaluate(slug => Boolean(window.AcelyaLessonProgress.read()[slug]), stops[1].page)));

    // Doğrudan gelen okur ortadaki durakta kayıtlı yanıtını ve yolun her iki yönünü bulur.
    await page.goto(absolute(stopHref(stops[1])));
    const map = page.locator("#" + stops[1].anchor);
    await map.locator(".workshop-comparison").waitFor();
    const panel = map.getByRole("navigation", { name: "Soru yolu", exact: true });
    await panel.locator('a[href="' + stopHref(stops[0]) + '"]').waitFor();
    assert.ok(await panel.locator('a[href="' + stopHref(stops[2]) + '"]').isVisible());

    await page.goto(absolute(stops[1].page + ".html#" + stops[1].anchor));
    await map.locator(".workshop-comparison").waitFor();
    assert.equal(await panel.count(), 0);
    assert.equal(await map.locator(".question-route-context").count(), 0);

    // İlk yolda eski üç atölye yanıtının üstüne yeni yol yorumları yazılabilir.
    // Önce eski kaydın aktarımını, sonra yeni yol yorumunun ona önceliğini doğrula.
    await page.goto(absolute(stopHref(stops[1])));
    await activate(map.locator("[data-route-seed]"));
    assert.equal(await map.locator("[data-route-revision] textarea").inputValue(), revisedRecord);
    let previousNote = stops[0].text.yorum;
    for (const stop of stops) {
      await page.goto(absolute(stopHref(stop)));
      const editor = page.locator("[data-route-revision]");
      await activate(editor.locator("[data-route-seed]"));
      assert.equal(await editor.locator("textarea").inputValue(), previousNote);
      previousNote += " Bu durakta kanıtımı yeniden inceledim.";
      await editor.locator("textarea").fill(previousNote);
      await activate(editor.locator('[type="submit"]'));
    }
    await page.goto(absolute(guide));
    await card.locator("details.yol-saved").last().locator("summary").click();
    assert.equal(await card.locator(".yol-saved blockquote").last().innerText(), previousNote);

    if (!touch) {
      await disableStorage(page);
      await page.goto(absolute(stopHref(stops[0])));
      const first = page.locator("#" + stops[0].anchor);
      await first.locator(".question-route-context").waitFor();
      const form = first.locator("form[data-ready]");
      for (const [field, value] of Object.entries(stops[0].text)) await form.locator('[name="' + field + '"]').fill(value);
      await activate(form.locator('[type="submit"]'));
      await first.locator(".workshop-comparison").waitFor();
      assert.match(await first.locator(":scope > .workshop-storage").innerText(), /izin vermiyor/);
      await first.getByRole("navigation", { name: "Soru yolu", exact: true }).locator('a[href="' + stopHref(stops[1]) + '"]').waitFor();
      await page.goto(absolute(guide));
      assert.equal(await start.getAttribute("href"), stopHref(stops[0]));
      assert.equal(await card.locator(".is-done").count(), 0);
    }
    assert.deepEqual(errors, []);
    console.log(width + " px · üç atölye, yanıt ve kanıt, kaldığı durak, klavye/dokunma ve doğrudan giriş PASS");
  } finally {
    await context.close();
  }
}

async function checkRevisionRoute(browser, route, width, height) {
  const touch = width === 360;
  const activate = control => activateControl(control, touch);
  const context = await createContext(browser, width, height);
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const [first, second] = route.stops;
    const guideHref = "ogrenme-yollari.html#" + route.id;
    const lessonHref = stop => stop.page + ".html?yol=" + route.id + "#" + stop.anchor;
    const seedText = first.text[route.seedField];

    // Doğrudan ikinci durakta başlayan bir okura önceki durak sunulur.
    await page.goto(absolute(lessonHref(second)));
    const previous = page.locator("[data-route-previous]");
    await previous.locator('a[href="' + lessonHref(first) + '"]').waitFor();
    assert.ok(!(await previous.locator("blockquote").isVisible()));
    assert.ok(!(await page.locator("[data-route-revision]").isVisible()));

    // Bağımsız atölye kaydı korunur, soru yolunun kişisel yorumundan ayrı sayılır.
    await page.goto(absolute(first.page + ".html#" + first.anchor));
    await answerWorkshop(page.locator("#" + first.anchor), first, touch);
    assert.equal(await page.locator("[data-route-revision], [data-route-previous]").count(), 0);
    await page.goto(absolute("index.html"));
    await page.getByRole("searchbox").fill(route.title);
    await activate(page.locator('#menuBody a[href="' + guideHref + '"]'));
    await page.waitForURL(absolute(guideHref));
    const card = page.locator("details#" + route.id + "[open]");
    const start = card.locator("a.yol-next");
    await start.waitFor();
    assert.deepEqual(await card.locator("a.yol-link").evaluateAll(links => links.map(a => a.getAttribute("href"))), route.stops.map(lessonHref));
    assert.equal(await card.locator(".is-done").count(), 0);
    assert.equal(await start.getAttribute("href"), lessonHref(first));

    // Bu sekme açıkken diğer sekmedeki gerçek kayıtlarla ilerleme güncellenir.
    const guideTab = await context.newPage();
    await guideTab.goto(absolute(guideHref));
    const guideCard = guideTab.locator("details#" + route.id + "[open]");
    const goOn = guideCard.locator("a.yol-next");
    await goOn.waitFor();
    await activate(start);
    const savedNotes = [];
    for (const [index, stop] of route.stops.entries()) {
      await page.waitForURL(absolute(lessonHref(stop)));
      const section = page.locator("#" + stop.anchor);
      await section.locator(".question-route-context").waitFor();
      const reflection = section.locator("form[data-route-revision]");
      const note = reflection.getByRole("textbox", { name: /.+/ });
      if (index === 0) {
        await section.locator(".workshop-comparison").waitFor();
        assert.ok((await section.locator(".workshop-comparison").innerText()).includes(seedText));
      } else {
        await previous.locator("blockquote").waitFor();
        assert.equal(await previous.locator("blockquote").innerText(), savedNotes[index - 1]);
        assert.ok(!(await reflection.isVisible()));
        await answerWorkshop(section, stop, touch);
      }
      await note.waitFor();
      assert.equal(await guideCard.locator(".is-done").count(), index);
      assert.equal(await goOn.getAttribute("href"), lessonHref(stop));

      if (index === 0) {
        await note.fill("   ");
        await activate(reflection.locator('[type="submit"]'));
        assert.ok(!(await note.evaluate(el => el.validity.valid)));
        assert.equal(await guideCard.locator(".is-done").count(), 0);
        await note.fill("");
      }
      const seed = reflection.getByRole("button", { name: index === 0 ? "Gerekçemle başla" : "Önceki yorumumla başla" });
      await activate(seed);
      const source = index === 0 ? seedText : savedNotes[index - 1];
      assert.equal(await note.inputValue(), source);
      assert.ok(await note.evaluate(el => el === document.activeElement));
      assert.ok(!(await seed.isVisible()));
      assert.equal(await guideCard.locator(".is-done").count(), index);
      let revised = source + " " + stop.revision;
      await note.fill(revised);
      if (index === 2) {
        // Önceki durakta başka sekmeden yapılan düzeltme taslağın üzerine yazmaz.
        const editor = await context.newPage();
        await editor.goto(absolute(lessonHref(second)));
        const previousForm = editor.locator("form[data-route-revision]");
        const amendment = savedNotes[1] + " " + route.secondAmendment;
        await previousForm.getByRole("textbox").fill(amendment);
        await activate(previousForm.locator('[type="submit"]'));
        await previous.locator("blockquote").filter({ hasText: amendment }).waitFor();
        assert.equal(await note.inputValue(), revised);
        savedNotes[1] = amendment;
        await editor.close();
      }
      await activate(reflection.locator('[type="submit"]'));
      if (index === 0) {
        await guideCard.locator('a.yol-next[href="' + lessonHref(second) + '"]').waitFor();
        revised += " " + route.firstAmendment;
        await note.fill(revised);
        await activate(reflection.locator('[type="submit"]'));
      }
      savedNotes.push(revised);
      await page.reload();
      await note.waitFor();
      assert.equal(await note.inputValue(), revised);
      await guideCard.locator(".is-done").nth(index).waitFor();
      assert.equal(await guideCard.locator(".is-done").count(), index + 1);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      const nextHref = index + 1 < route.stops.length ? lessonHref(route.stops[index + 1]) : guideHref;
      const nav = section.getByRole("navigation", { name: "Soru yolu", exact: true });
      const next = nav.locator('a[href="' + nextHref + '"]');
      for (const control of [reflection, note, next]) {
        assert.ok(await control.evaluate(el => {
          const rect = el.getBoundingClientRect();
          const section = el.closest("[data-lesson-workshop]").getBoundingClientRect();
          return rect.width > 0 && rect.left >= section.left - 1 && rect.right <= section.right + 1 &&
            el.scrollWidth <= el.clientWidth + 1;
        }), stop.page + " · " + width + " px · form ve geçiş bağlantısı atölyeye sığıyor");
      }
      await activate(next);
    }
    await page.waitForURL(absolute(guideHref));
    await card.locator(".yol-next--done").waitFor();
    assert.match(await card.locator(".yol-stats").innerText(), /3 kayıtlı yol yorumu/);
    assert.equal(await page.locator(".yol-question:not(#" + route.id + ") .is-done").count(), 0);
    const records = card.locator("details.yol-saved");
    assert.equal(await records.count(), 3);
    for (const [index, value] of savedNotes.entries()) {
      const record = records.nth(index);
      await activate(record.locator("summary"));
      assert.equal(await record.locator("blockquote").innerText(), value);
    }
    if (!touch) {
      await disableStorage(page);
      await page.goto(absolute(lessonHref(first)));
      const section = page.locator("#" + first.anchor);
      await answerWorkshop(section, first, touch);
      const reflection = section.locator("form[data-route-revision]");
      await reflection.getByRole("textbox").fill(first.revision);
      await activate(reflection.locator('[type="submit"]'));
      assert.match(await reflection.getByRole("status").innerText(), /kalıcı kayda izin vermiyor/);
      assert.equal(await reflection.getByRole("textbox").inputValue(), first.revision);
      await page.goto(absolute(guideHref));
      await start.waitFor();
      assert.equal(await card.locator(".is-done").count(), 0);
    }
    assert.deepEqual(errors, []);
    console.log(width + " px · " + route.title + " · üç gelişen yorum, düzenleme, bağımsız kayıt ve rehberde karşılaştırma PASS");
  } finally {
    await context.close();
  }
}

async function checkAllPaths(browser, width, height) {
  const touch = width === 360;
  const context = await createContext(browser, width, height);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.goto(absolute("ogrenme-yollari.html"));
    const paths = await page.evaluate(() => window.ACELYA_YOLLAR.yollar.filter(route => route.question));
    const catalogFields = await page.evaluate(() => Object.fromEntries(
      Object.entries(window.ACELYA_CATALOG).map(([slug, lesson]) => [slug, lesson.field])
    ));
    const known = new Set([id, votingRoute.id, repetitionRoute.id, bottleneckRoute.id, perceptionRoute.id]);
    assert.equal(paths.length, 12);
    assert.equal(new Set(paths.map(path => path.transfer.title)).size, 12);
    for (const path of paths) {
      assert.ok(new Set(path.stages.map(stage => catalogFields[stage.items[0]])).size >= 2,
        path.title + " · en az iki katalog alanı");
      const overview = absolute("ogrenme-yollari.html#" + path.id);
      await page.goto(overview);
      const card = page.locator("details#" + path.id + "[open]");
      const links = await card.locator("a.yol-link").evaluateAll(nodes => nodes.map(a => a.href));
      assert.equal(links.length, 3);
      if (!known.has(path.id)) {
        let last = "";
        for (const [i, stop] of path.stages.entries()) {
          await page.goto(links[i]);
          const activity = page.locator("[data-lesson-workshop]");
          const workshop = activity.locator("form[data-ready]");
          for (const name of stop.answerFields) {
            const input = workshop.locator('[name="' + name + '"]');
            const tag = await input.evaluate(el => el.tagName);
            if (tag === "SELECT") await input.selectOption({ index: 1 });
            else await input.fill(tag === "TEXTAREA" ? "İlk gözlemimi bu kayda dayandırıyorum." : "3");
          }
          await activateControl(workshop.locator('[type="submit"]'), touch);
          await activity.locator(".workshop-comparison").waitFor();
          const revision = activity.locator("form[data-route-revision]");
          await activateControl(revision.locator("[data-route-seed]"), touch);
          const textarea = revision.locator("textarea");
          assert.equal(await textarea.inputValue(), last || "İlk gözlemimi bu kayda dayandırıyorum.");
          last = "Yeni karşılaştırmam · " + stop.title;
          await textarea.fill(last);
          await activateControl(revision.locator('[type="submit"]'), touch);
          assert.equal(await page.evaluate(({ id, slug }) => window.AcelyaWorkshopResponse.readRouteRevision(id, slug),
            { id: path.id, slug: stop.items[0] }), last);
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), stop.title + " yatay genişlik");
        }
        await page.goto(overview);
        await card.locator(".yol-next--done").waitFor();
        assert.equal(await card.locator(".is-done").count(), 3);
      }
      const caseLink = card.getByRole("link", { name: "Yeni örnek · " + path.transfer.title, exact: true });
      await activateControl(caseLink, touch);
      const box = page.locator("#yol-sonu-ornegi[open]");
      const form = box.locator("form[data-route-transfer]");
      const feedback = box.locator(".transfer-feedback");
      await form.waitFor();
      assert.ok(!(await feedback.isVisible()), "Kayıttan önce karşılaştırma gizli");
      if (path.transfer.images) {
        for (const img of await box.locator("img").all()) {
          await img.scrollIntoViewIfNeeded();
          await img.evaluate(el => el.decode());
          assert.ok((await img.getAttribute("alt")).length > 20);
        }
      }
      const comment = "Benim yorumum · " + path.transfer.title;
      const evidence = "İlk yorumumu bu örnekteki iki kayda dayanarak sınarım.";
      await form.locator('[name="yorum"]').fill(comment);
      await activateControl(form.locator('[type="submit"]'), touch);
      assert.ok(!(await feedback.isVisible()), "Kanıt alanı boşken sonuç açılmaz");
      await form.locator('[name="kanit"]').fill(evidence);
      await activateControl(form.locator('[type="submit"]'), touch);
      await feedback.waitFor();
      assert.equal(await feedback.locator("p").innerText(), path.transfer.feedback);
      await page.reload();
      await feedback.waitFor();
      assert.equal(await form.locator('[name="yorum"]').inputValue(), comment);
      assert.equal(await form.locator('[name="kanit"]').inputValue(), evidence);
      if (path.id === id) {
        const changed = evidence + " İki çekimin saatlerini de isterim.";
        await form.locator('[name="kanit"]').fill(changed);
        assert.ok(!(await feedback.isVisible()), "Düzenlenen yanıta kayıttan sonra dönülür");
        await activateControl(form.locator('[type="submit"]'), touch);
        await page.reload();
        await feedback.waitFor();
        assert.equal(await form.locator('[name="kanit"]').inputValue(), changed);
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), path.title + " son örnek genişliği");
      await page.goto(overview);
      await card.locator(".yol-case-saved").waitFor();
    }
    assert.deepEqual(errors, []);
    console.log(width + " px · 12 yol sonu örneği, 7 yeni yolda 21 durak, kanıt, kayıt ve rehbere dönüş PASS");
  } finally {
    await context.close();
  }
}

const browser = await chromium.launch();
try {
  await checkAllPaths(browser, 360, 740);
  await checkAllPaths(browser, 1280, 800);
  await checkRoute(browser, 360, 740);
  await checkRoute(browser, 1280, 800);
  for (const route of [votingRoute, repetitionRoute, bottleneckRoute, perceptionRoute]) {
    await checkRevisionRoute(browser, route, 360, 740);
    await checkRevisionRoute(browser, route, 1280, 800);
  }
} finally {
  await browser.close();
}
