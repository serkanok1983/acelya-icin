// Kişisel defterin normal giriş noktaları ve daha önce saklanan yanıtlarla uyumu.
import assert from "node:assert/strict";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const arg = process.argv.indexOf("--base");
const base = new URL(arg < 0 ? "http://defter.test/atlas/" : process.argv[arg + 1]);
if (!base.pathname.endsWith("/")) base.pathname += "/";
const url = name => new URL(name, base).href;
const browser = await chromium.launch();
try {
  for (const width of [360, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: "reduce", serviceWorkers: "block" });
    if (arg < 0) await context.route("**/*", async route => {
      const uri = new URL(route.request().url());
      const path = resolve(root, decodeURIComponent(uri.pathname.slice(base.pathname.length)) || "index.html");
      if (uri.origin !== base.origin || !uri.pathname.startsWith(base.pathname) || !path.startsWith(root + sep)) return route.abort();
      try { await route.fulfill({ path }); } catch { await route.fulfill({ status: 404, body: "" }); }
    });
    const errors = [];
    context.on("page", p => p.on("pageerror", e => errors.push(e.message)));
    const page = await context.newPage();
    await page.goto(url("index.html"));
    await page.getByRole("link", { name: "Defterim", exact: true }).press("Enter");
    await page.getByText(/Defterin henüz boş/).waitFor();
    const book = await context.newPage();
    await book.addInitScript(() => {
      const delayed = [];
      window.addEventListener("storage", event => {
        if (!window.holdNotebookUpdates) return;
        delayed.push(event);
        event.stopImmediatePropagation();
      }, true);
      window.hasNotebookUpdate = key => delayed.some(event => event.key === key);
      window.deliverNotebookUpdates = () => {
        window.holdNotebookUpdates = false;
        for (const event of delayed.splice(0)) window.dispatchEvent(new StorageEvent("storage", event));
      };
    });
    await book.goto(url("defterim.html"));
    const slug = "epistemoloji";
    const anchor = "taniklik-atolyesi";
    const card = book.locator("#kayit-" + slug);
    const route = "tekrar-ne-zaman-daha-guclu-kanit-saglar";
    await page.goto(url(slug + ".html?yol=" + route + "#" + anchor));
    const section = page.locator("#" + anchor);
    const form = section.locator("form[data-ready]");
    const original = "Ada iki mesajın kaynağını öğrensin. <ilk ölçüt>";
    const updated = "İki ayrı kapıdan bakanları tek duyurudan aktaranlarla karşılaştırırım.";
    await form.locator('[name="yargi"]').selectOption("askida");
    await form.locator('[name="olcut"]').fill(original);
    await form.locator('[type="submit"]').click();
    await card.locator("summary").click();
    await card.getByText(original, { exact: true }).waitFor();
    await card.getByText(/Ece salona girip öğretmenin/).waitFor();
    assert.ok((await card.innerText()).includes("Yargımı şimdilik askıya alıyorum."));
    const note = card.getByRole("textbox");
    const finalText = "Kaynağı aynı olan ikinci mesaj ayrı bir gözlem sağlamadı.";
    await note.fill(finalText);
    await section.getByRole("button", { name: "Yanıtımı düzenle" }).click();
    await form.locator('[name="olcut"]').fill(updated);
    await form.locator('[type="submit"]').click();
    await card.getByText(updated, { exact: true }).waitFor();
    assert.equal(await note.inputValue(), finalText);
    await card.getByRole("button", { name: "Son yorumumu kaydet" }).click();
    await card.getByText("Son yorumun bu tarayıcıya kaydedildi.").waitFor();
    const revision = section.locator("[data-route-revision]");
    await revision.getByRole("textbox").fill("İki bağımsız gözlem ararım.");
    await revision.locator('[type="submit"]').click();
    await book.locator("#yol-" + route + " summary").click();
    await book.getByText("İki bağımsız gözlem ararım.", { exact: true }).waitFor();
    await section.getByRole("link", { name: "Defterimde aç", exact: true }).click();
    const reopened = page.locator("#kayit-" + slug);
    await reopened.getByRole("textbox").waitFor();
    assert.equal(await reopened.getByRole("textbox").inputValue(), finalText);
    await reopened.getByText(original, { exact: true }).waitFor();
    await reopened.getByText(updated, { exact: true }).waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    const oldTabEdit = "Eski sürümde açık kalan sekmede farklı bir gerekçe yazdım.";
    await book.evaluate(({ slug, anchor, oldTabEdit }) => {
      localStorage.setItem("acelya-atolye-v1:" + slug + ":" + anchor, JSON.stringify({ yargi: "askida", olcut: oldTabEdit }));
    }, { slug, anchor, oldTabEdit });
    await reopened.getByText(oldTabEdit, { exact: true }).waitFor();
    await reopened.getByText(original, { exact: true }).waitFor();
    await reopened.getByRole("link", { name: "Düzenlediğim yanıtın karşılaştırmasını aç" }).waitFor();
    assert.equal(await reopened.getByText(updated, { exact: true }).count(), 0);
    // Pilotların ve ortak atölyelerin önceki sürümlerindeki kayıtları da okunur.
    await page.evaluate(() => {
      localStorage.setItem("acelya-sarkac-tahmin-v1", JSON.stringify({ guess: 0.0001, short: 1.42, long: 2.84 }));
      localStorage.setItem("acelya-frankenstein-ayna-v1", JSON.stringify({ ayna: "Aynaya bakıyor.", son: "Yansıması değişti.", yorum: "İki karşılaşma." }));
      localStorage.setItem("acelya-atolye-v1:sosyal-psikoloji:cizgi-oylamasi-atolyesi", JSON.stringify({ gorunurluk: "gizli", fark: "ayni", gerekce: "Kayıtlı eski gerekçe" }));
    });
    await page.reload();
    for (const [key, text] of [["sarkac","2,840 s"], ["film-cozumleme-atolyesi","İki karşılaşma."], ["sosyal-psikoloji","Yanıtını gizlice işaretleyenlerde"]]) {
      const item = page.locator("#kayit-" + key);
      await item.locator("summary").click();
      await item.getByText(text, { exact: true }).waitFor();
    }
    await page.locator("#kayit-sarkac").getByText("0,0001 kat", { exact: true }).waitFor();
    await page.locator("#kayit-sarkac").getByText("2,000 kat", { exact: true }).waitFor();
    await page.evaluate(() => localStorage.removeItem("acelya-sarkac-tahmin-v1"));
    await page.goto(url("sarkac.html#sarkac-atolyesi"));
    const trial = page.locator("#trialGuess");
    const submitTrial = page.locator("#trialSubmit");
    await trial.fill("1,25");
    await submitTrial.click();
    await page.locator("#trialTheory").waitFor();
    const firstTrial = await page.locator("#trialResults dd").allTextContents();
    assert.equal(firstTrial[3], "2,000 kat");
    await trial.fill("3,5");
    await submitTrial.click();
    await submitTrial.click();
    const pendulumCard = book.locator("#kayit-sarkac");
    await pendulumCard.locator("summary").click();
    const firstEvidence = pendulumCard.locator("section").filter({ has: book.getByRole("heading", { name: "Karşılaştırdığım kanıt", exact: true }) });
    await pendulumCard.getByText("3,5 kat", { exact: true }).waitFor();
    assert.deepEqual(await firstEvidence.locator("dd").allTextContents(), firstTrial.slice(1));
    // İkinci denemeyi yenilemeden sonra tamamla. İlk sonuç, yeniden ölçümlerden bağımsız kalır.
    await page.reload();
    await submitTrial.click();
    await page.locator("#trialTheory").waitFor();
    const secondTrial = await page.locator("#trialResults dd").allTextContents();
    await book.reload();
    await pendulumCard.locator("summary").click();
    await pendulumCard.getByText(firstTrial[0], { exact: true }).waitFor();
    await pendulumCard.getByText(secondTrial[0], { exact: true }).waitFor();
    assert.deepEqual(await firstEvidence.locator("dd").allTextContents(), firstTrial.slice(1));
    const latestEvidence = pendulumCard.locator("section").filter({ has: book.getByRole("heading", { name: "Yeni yanıtın karşılaştırması" }) });
    assert.deepEqual(await latestEvidence.locator("dd").allTextContents(), secondTrial.slice(1));
    await page.goto(url("bellek-ve-ogrenme.html?yol=" + route + "#yol-sonu-ornegi"));
    const transfer = page.locator("form[data-route-transfer]");
    await transfer.locator('[name="yorum"]').fill("Üç ekrandan okumak üç ayrı ölçüm olmayabilir.");
    const reason = "Ekranları besleyen sensörleri ayrı ayrı görmek isterim.";
    await transfer.locator('[name="kanit"]').fill(reason);
    await transfer.getByRole("button").click();
    await page.locator("a.transfer-notebook").click();
    const routeNote = page.locator("#yol-" + route);
    await routeNote.getByText(reason, { exact: true }).waitFor();
    await routeNote.getByText(/Farklı köşelerdeki ayrı, kalibre edilmiş sensörleri/).waitFor();
    // Eşzamanlı iki sekmenin taslağı ve kaydedilen tahmin birbirine karışmasın.
    const lesson = url("integral.html#gorsel-anlatim");
    await page.goto(lesson);
    const second = await context.newPage();
    await second.goto(lesson);
    const forecast = tab => tab.locator("acelya-sahne .forecast");
    const saved = "Aynı sürede daha çok yol alır.";
    await forecast(page).getByRole("textbox").fill(saved);
    await forecast(page).getByRole("button").click();
    await second.waitForFunction(expected =>
      document.querySelector("acelya-sahne").shadowRoot.querySelector(".forecast textarea").value === expected, saved);
    const draft = "Henüz kaydetmediğim düşüncem.";
    await forecast(second).getByRole("textbox").fill(draft);
    const revised = "Alan iki katına çıkar.";
    await forecast(page).getByRole("textbox").fill(revised);
    await forecast(page).getByRole("button").click();
    await page.locator("acelya-sahne .chapters button").last().click();
    const otherResult = second.locator("acelya-sahne .forecast-review");
    await otherResult.getByText(revised, { exact: true }).waitFor();
    assert.equal(await forecast(second).getByRole("textbox").inputValue(), draft);
    const noteHref = await forecast(second).getByRole("link").getAttribute("href");
    await book.goto(url(noteHref));
    // Önceki sürümün kaydında okurun gözlemi ve geçmiş deneme alanları bulunmuyordu.
    await book.evaluate(() => {
      const key = Object.keys(localStorage).find(key => key.startsWith("acelya-deney-tahmini-v1:integral:gorsel-"));
      const legacy = JSON.parse(localStorage.getItem(key));
      delete legacy.reflection;
      delete legacy.previousReflection;
      localStorage.setItem(key, JSON.stringify(legacy));
    });
    await book.reload();
    const sceneCard = book.locator(".notebook-entry[open]");
    const currentEvidence = sceneCard.locator("section").filter({ has: book.getByRole("heading", { name: "Animasyondaki sonuç", exact: true }) });
    const previousTrial = sceneCard.locator("section").filter({ has: book.getByRole("heading", { name: "Önceki denemem", exact: true }) });
    const observed = await otherResult.locator(".observed").innerText();
    await currentEvidence.getByText(observed, { exact: true }).waitFor();
    assert.equal(await currentEvidence.getByText("Kendi gözlemim", { exact: true }).count(), 0);
    assert.equal(await previousTrial.count(), 0);

    const observation = tab => tab.locator("acelya-sahne .forecast-review .reflection-form");
    const comparison = tab => tab.locator("acelya-sahne .trial-comparison");
    const comment = tab => comparison(tab).locator("form.comparison-comment");
    const conclusion = tab => comment(tab).getByRole("textbox", { name: "İki koşulu karşılaştırınca hangi sonuca vardın?" });
    const evidence = tab => comment(tab).getByRole("textbox", { name: "Bu sonucu hangi gözleme dayandırıyorsun?" });
    const conditions = page.locator("acelya-sahne .scenarios input");
    const conditionNames = await conditions.evaluateAll(radios => radios.map(radio => radio.parentElement.textContent.trim()));
    const alternativeGuess = "İvme yarıya inince aynı sürede daha az yol alır.";
    await conditions.nth(1).check();
    await forecast(page).getByRole("textbox").fill(alternativeGuess);
    await forecast(page).getByRole("button").click();
    assert(await comparison(second).isHidden());
    await page.locator("acelya-sahne .chapters button").last().click();
    await comparison(second).getByRole("cell", { name: alternativeGuess, exact: true }).waitFor();
    assert.deepEqual(await comparison(second).locator("tbody tr").first().locator("td").allTextContents(), [revised, alternativeGuess]);
    const missingReflection = "Henüz gözlem yazmadın.";
    assert.deepEqual(await comparison(second).locator("tbody tr").last().locator("td").allTextContents(), [missingReflection, missingReflection]);
    const finding = "Aynı sürede daha küçük ivme, daha az yol veriyor.";
    const support = "İki üçgenin tabanı eşitken yükseklikleri farklıydı.";
    // İki sonuç izlendiğinde, koşul alanlarında kişisel gözlem olmasa da dayanak yazılabilir.
    await conclusion(page).fill("   ");
    await evidence(page).fill(support);
    await comment(page).getByRole("button", { name: "Yorumumu kaydet" }).press("Enter");
    assert(await comment(page).getByRole("link", { includeHidden: true }).isHidden());
    await conclusion(page).fill(finding);
    await evidence(page).fill("   ");
    await comment(page).getByRole("button").press("Enter");
    assert(await comment(page).getByRole("link", { includeHidden: true }).isHidden());
    await evidence(page).fill(support);
    await comment(page).getByRole("button").press("Enter");
    const commentLink = comment(page).getByRole("link", { name: "Yorumumu defterde aç" });
    const originalHref = await commentLink.getAttribute("href");
    await comment(second).getByRole("button", { name: "Yorumumu güncelle" }).waitFor();
    assert.equal(await evidence(second).inputValue(), support);
    const conclusionDraft = "Bu deneme çifti için henüz kaydetmediğim sonuç.";
    await conclusion(second).fill(conclusionDraft);
    const alternativeReflection = "Üçgenin tabanı aynı kaldı, yüksekliği yarıya indi.";
    await observation(page).getByRole("textbox").fill(alternativeReflection);
    await observation(page).getByRole("button").click();
    await comparison(second).getByRole("cell", { name: alternativeReflection, exact: true }).waitFor();
    assert.equal(await forecast(second).getByRole("textbox").inputValue(), draft);
    await conditions.first().check();
    const firstObservation = "Taralı üçgenin yüksekliği her karede arttı.";
    const editedObservation = "İki saniyede üçgenin alanı dört metrelik yolu verdi.";
    const reflectionDraft = "Bu sekmede yazdığım, henüz kaydetmediğim ayrıntı.";
    await observation(second).getByRole("textbox").fill(reflectionDraft);
    await observation(page).getByRole("textbox").fill(firstObservation);
    await observation(page).getByRole("button").click();
    await currentEvidence.getByText(firstObservation, { exact: true }).waitFor();
    await observation(page).getByRole("textbox").fill(editedObservation);
    await observation(page).getByRole("button").click();
    await currentEvidence.getByText(editedObservation, { exact: true }).waitFor();
    assert.equal(await currentEvidence.getByText(firstObservation, { exact: true }).count(), 0);
    assert.equal(await observation(second).getByRole("textbox").inputValue(), reflectionDraft);
    const snapshotBeforeUpdate = await book.evaluate(href => {
      const id = new URL(href, location.href).hash.slice("#integral-".length);
      return window.AcelyaComparisonNotes.read("integral", id).trials.map(trial => trial.reflection || "");
    }, originalHref);
    assert.deepEqual(snapshotBeforeUpdate, ["", ""], "Bağımsız gözlem düzenlemeleri kaydedilmiş yorumun dayanaklarını değiştirmemeli");
    const revisedFinding = "İvme yarıya inince aynı sürede taranan alan da yarıya indi.";
    const revisedSupport = "İki grafikte taban aynı kaldı; ikinci hız çizgisinin yüksekliği yarıya indi.";
    await conclusion(page).fill(revisedFinding);
    await evidence(page).fill(revisedSupport);
    await comment(page).getByRole("button", { name: "Yorumumu güncelle" }).press("Enter");
    assert.equal(await commentLink.getAttribute("href"), originalHref, "Aynı çiftin güncellemesi yeni kart açmamalı");
    assert.equal(await conclusion(second).inputValue(), conclusionDraft, "Başka sekmedeki kayıt taslağı silmemeli");
    // İlk karşılaştırmayı, değişim notları eklenmeden önceki kayıt biçiminde aç.
    await book.evaluate(href => {
      const id = new URL(href, location.href).hash.slice("#integral-".length);
      const store = window.AcelyaComparisonNotes;
      const { title, trials, conclusion, evidence, savedAt } = store.read("integral", id);
      localStorage.setItem(store.key("integral", id), JSON.stringify({ title, trials, conclusion, evidence, savedAt }));
    }, originalHref);
    await forecast(second).getByRole("button").click();
    await page.locator("acelya-sahne .forecast-review").waitFor({state: "hidden"});
    assert(await comparison(page).isHidden());
    assert.equal(await page.locator("acelya-sahne .time").inputValue(), "0");
    await sceneCard.getByText(saved, { exact: true }).waitFor();
    await sceneCard.getByText(draft, { exact: true }).waitFor();
    assert.equal(await currentEvidence.count(), 0);
    assert.deepEqual(await previousTrial.locator("dd").allTextContents(), [revised, observed, editedObservation]);
    await conditions.nth(1).check();
    await second.locator("acelya-sahne .chapters button").last().click();
    await comparison(page).getByRole("cell", { name: draft, exact: true }).waitFor();
    assert.equal(await conclusion(second).inputValue(), "", "Önceki çiftin taslağı yeni çifte taşınmamalı");
    assert.equal(await evidence(page).inputValue(), "", "Önceki çiftin dayanağı yeni çifte taşınmamalı");
    assert.deepEqual(await comparison(page).locator("tbody tr").last().locator("td").allTextContents(), [missingReflection, alternativeReflection]);
    assert.equal(await observation(second).getByRole("textbox").inputValue(), "", "Önceki denemenin taslağı yeni sonuca taşındı.");
    const latestObservation = "İvme sabitken hız çizgisi doğrusal yükseldi.";
    await observation(second).getByRole("textbox").fill(latestObservation);
    await observation(second).getByRole("button").click();
    await currentEvidence.getByText(latestObservation, { exact: true }).waitFor();
    await comparison(page).getByRole("cell", { name: latestObservation, exact: true }).waitFor();
    await book.reload();
    assert.deepEqual(await currentEvidence.locator("dd").allTextContents(), [observed, latestObservation]);
    assert.deepEqual(await previousTrial.locator("dd").allTextContents(), [revised, observed, editedObservation]);
    const nextFinding = "İkinci karşılaştırmamda doğrusal hız artışını da izledim.";
    await conclusion(page).fill(nextFinding);
    await evidence(page).fill(latestObservation);
    await comment(page).getByRole("button").press("Enter");
    const nextHref = await commentLink.getAttribute("href");
    assert.notEqual(nextHref, originalHref, "Yeni çift önceki yorumun üzerine yazmamalı");
    await commentLink.press("Enter");
    const newCard = page.locator(".notebook-entry:target[open]");
    await newCard.getByText(nextFinding, { exact: true }).waitFor();
    await newCard.getByText(draft, { exact: true }).waitFor();
    await book.goto(url(originalHref));
    const originalCard = book.locator(".notebook-entry:target[open]");
    await originalCard.getByText(revisedFinding, { exact: true }).waitFor();
    await originalCard.getByText(revisedSupport, { exact: true }).waitFor();
    const alternativeResult = await comparison(second).locator("tbody tr").nth(1).locator("td").nth(1).innerText();
    const snapshots = [[revised, observed, editedObservation], [alternativeGuess, alternativeResult, alternativeReflection]];
    for (const [i, name] of conditionNames.entries()) {
      const group = originalCard.locator("section").filter({ has: book.getByRole("heading", { name, exact: true }) });
      assert.deepEqual(await group.locator("dd").allTextContents(), snapshots[i], name + " koşulunun kayıtlı denemesi");
    }
    assert.equal(await originalCard.getByText(latestObservation, { exact: true }).count(), 0,
      "Eski yorumun dayandığı denemeler sonradan değişmemeli");
    assert(await book.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await page.goto(lesson);
    assert.equal(await conclusion(page).inputValue(), nextFinding, "Derse dönünce güncel çiftin yorumu açılmalı");
    assert.equal(await evidence(page).inputValue(), latestObservation);
    const lessonHistory = page.locator("acelya-sahne .comment-history");
    const changeField = view => view.getByRole("textbox", { name: "Bu iki yorum arasında fikrin nasıl değişti?" });
    const historyCard = href => {
      const id = new URL(href, lesson).hash.slice(1);
      return book.locator('.notebook-entry[open][id="' + id + '"] .comment-history');
    };
    const assertSides = async (view, left, right) => {
      await view.waitFor();
      assert.deepEqual(await view.locator(".history-column").nth(0).locator("dd").allTextContents(), left);
      assert.deepEqual(await view.locator(".history-column").nth(1).locator("dd").allTextContents(), right);
    };
    const repeat = async (index, answer, reflection, tab = page) => {
      await tab.locator("acelya-sahne .scenarios input").nth(index).check();
      await forecast(tab).getByRole("textbox").fill(answer);
      await forecast(tab).getByRole("button").click();
      await tab.locator("acelya-sahne .chapters button").last().click();
      if (reflection) {
        await observation(tab).getByRole("textbox").fill(reflection);
        await observation(tab).getByRole("button").click();
      }
    };
    const saveComment = async (finding, support, tab = page) => {
      await conclusion(tab).fill(finding);
      await evidence(tab).fill(support);
      await comment(tab).getByRole("button").click();
    };
    // Ara yorum yalnız ilk koşulu yeniledi. İkinci koşul da yeniden denendiğinde
    // eski iki denemenin yorumu sol sütunda kalmalı.
    assert(await lessonHistory.isHidden(), "Tek yenilenmiş koşul ikinci tam tur sayıldı");
    await book.goto(url(nextHref));
    assert(await historyCard(nextHref).isHidden());
    const secondRoundGuess = "İkinci izleyişte de taralı alanın küçülmesini bekliyorum.";
    const secondRoundReflection = "Daha dar açıyla yükselen çizgi daha küçük bir alan kapladı.";
    await repeat(1, secondRoundGuess, secondRoundReflection);
    const roundTwo = ["Alanı belirleyen iki ölçüyü birlikte okumalıyım.", "Süre sabitken son hız değişti."];
    // Arka plandaki defter, yeni tur bağlantısını depolama bildiriminden önce alabilir.
    await book.evaluate(() => {
      window.holdNotebookUpdates = true;
      window.notebookNavigation = new Promise(resolve => window.addEventListener("hashchange", resolve, { once: true }));
    });
    await saveComment(...roundTwo);
    await assertSides(lessonHistory, [revisedFinding, revisedSupport], roundTwo);
    const roundTwoHref = await commentLink.getAttribute("href");
    const bookHistory = historyCard(roundTwoHref);
    const roundTwoHash = new URL(roundTwoHref, lesson).hash;
    const roundTwoKey = await book.evaluate(hash => window.AcelyaComparisonNotes.key("integral", hash.slice("#integral-".length)), roundTwoHash);
    await book.waitForFunction(key => window.hasNotebookUpdate(key), roundTwoKey);
    assert.equal(await book.locator(roundTwoHash).count(), 0, "Bağlantı açılmadan önce yeni tur defterde henüz çizilmemeli");
    await book.goto(url(roundTwoHref));
    await book.evaluate(async () => { await window.notebookNavigation; window.deliverNotebookUpdates(); });
    await assertSides(bookHistory, [revisedFinding, revisedSupport], roundTwo);
    const linkedCard = book.locator(roundTwoHash);
    const linkedSummary = linkedCard.locator("summary");
    await linkedSummary.click();
    const clarified = "Süreyi sabit tutunca farklı hızlar taralı alanı değiştirdi.";
    await saveComment(clarified, roundTwo[1]);
    await linkedSummary.filter({ hasText: clarified }).waitFor();
    assert.equal(await linkedCard.evaluate(card => card.open), false, "Okurun kapattığı kart yeni kayıt bildirimiyle tekrar açıldı");
    await saveComment(...roundTwo);
    await linkedSummary.filter({ hasText: roundTwo[0] }).waitFor();
    await linkedSummary.click();
    const timeline = slug => book.locator('.lesson-history[data-lesson="' + slug + '"]');
    const integral = timeline("integral");
    const roundList = integral.locator("ol.round-list > li > details");
    assert.deepEqual(await roundList.evaluateAll(cards => cards.map(card => card.id)),
      [originalHref, nextHref, roundTwoHref].map(href => new URL(href, lesson).hash.slice(1)));
    const bookDraft = "Defterde yazdığım taslak.";
    await changeField(bookHistory).fill(bookDraft);
    await changeField(lessonHistory).fill("   ");
    await lessonHistory.getByRole("button").click();
    assert(await page.getByRole("link", { name: "Değişim notumu defterde aç" }).isHidden());
    const changed = "İlk turda yüksekliğe, ikinci turda üçgenin hem tabanına hem yüksekliğine baktım.";
    await changeField(lessonHistory).fill(changed);
    await lessonHistory.getByRole("button").click();
    await bookHistory.getByRole("button", { name: "Değişim notumu güncelle" }).waitFor();
    assert.equal(await changeField(bookHistory).inputValue(), bookDraft, "Diğer sekmeden kaydetmek defter taslağını sildi");
    const editedChange = "İkinci denememde yüksekliğin etkisini süreyi sabit tutarak ayırdım.";
    await changeField(bookHistory).fill(editedChange);
    await bookHistory.getByRole("button").click();
    await book.reload();
    assert.equal(await changeField(bookHistory).inputValue(), editedChange);
    await page.reload();
    assert.equal(await changeField(lessonHistory).inputValue(), editedChange);
    const revisedRoundTwo = ["Sabit süre karşılaştırmayı daha açık kılıyor.", "Hız çizgilerinin farklı eğimlerini izledim."];
    await saveComment(...revisedRoundTwo);
    await assertSides(lessonHistory, [revisedFinding, revisedSupport], roundTwo);
    // Üçüncü tur ayrı bir değişim notu açar. İkinci turdaki not özgün metinlerle kalır.
    const thirdReflections = ["İlk grafikte taralı bölge karelerin dördünü kapladı.", "İkinci grafikte aynı sürede iki kare tarandı."];
    await repeat(0, "İki durumda da alanın süreyle artmasını bekliyorum.", thirdReflections[0]);
    await repeat(1, "Daha küçük ivmede aynı sürede daha az yol bekliyorum.", thirdReflections[1]);
    const roundThree = ["Hızın zaman boyunca nasıl değiştiğini de göz önüne alıyorum.", "İki eğrinin altında kalan alanlara baktım."];
    await saveComment(...roundThree);
    await assertSides(lessonHistory, revisedRoundTwo, roundThree);
    assert.equal(await changeField(lessonHistory).inputValue(), "", "Eski değişim notu yeni yorum çiftine taşındı");
    const thirdChange = "Hıza ilişkin çıkarımımı, aynı süre boyunca taranan alanlarla sınadım.";
    await changeField(lessonHistory).fill(thirdChange);
    await lessonHistory.getByRole("button").click();
    await book.reload();
    await assertSides(bookHistory, [revisedFinding, revisedSupport], roundTwo);
    assert.equal(await changeField(bookHistory).inputValue(), editedChange);
    const roundThreeHref = await commentLink.getAttribute("href");
    await book.goto(url(roundThreeHref));
    const lastHistory = historyCard(roundThreeHref);
    await assertSides(lastHistory, revisedRoundTwo, roundThree);
    assert.equal(await changeField(lastHistory).inputValue(), thirdChange);
    // Eski yorumlarda oluşturulma zamanı yoktu. Birinci yorum en son düzenlenmiş
    // olsa da kaydedilen denemelerin kimlikleri turların sırasını korur.
    const historyIds = [originalHref, nextHref, roundTwoHref, roundThreeHref]
      .map(href => new URL(href, lesson).hash.slice("#integral-".length));
    const legacyPredecessors = await book.evaluate(ids => {
      const store = window.AcelyaComparisonNotes;
      const legacy = store.list("integral").map(({ slug, id, note }) => {
        const { title, trials, conclusion, evidence, savedAt } = note;
        return { slug, id, note: { title, trials, conclusion, evidence, savedAt } };
      }).reverse();
      legacy.find(item => item.id === ids[0]).note.savedAt = Math.max(...legacy.map(item => item.note.savedAt)) + 1;
      return ids.map(id => store.previous(legacy.find(item => item.id === id), legacy)?.id ?? null);
    }, historyIds);
    assert.deepEqual(legacyPredecessors, [null, null, historyIds[0], historyIds[2]],
      "Eski kayıtlarda bir yorumun düzenlenmesi veya yalnız bir koşulun tekrarı yeni tur sayılmamalı");

    // Defter, tek koşul değiştiğinde yazılan ara yorumu da kendi kayıt sırasında gösterir.
    const left = integral.getByRole("combobox", { name: "Soldaki tur" });
    const right = integral.getByRole("combobox", { name: "Sağdaki tur" });
    const columns = integral.locator(".round-picker .round-columns > .round-column");
    const assertOrder = async () => {
      assert.deepEqual(await roundList.evaluateAll(cards => cards.map(card => card.id)), historyIds.map(id => "integral-" + id));
      const summaries = await roundList.locator("summary").allTextContents();
      summaries.forEach((text, index) => assert.match(text, new RegExp("^" + (index + 1) + "\\. tur\\b")));
      for (const picker of [left, right]) {
        assert.deepEqual(await picker.locator("option").evaluateAll(options => options.map(option => option.value)), historyIds);
      }
    };
    const roundComments = [[revisedFinding, revisedSupport], [nextFinding, latestObservation], revisedRoundTwo, roundThree];
    const roundTrials = [
      snapshots,
      [[draft, observed, latestObservation], [alternativeGuess, alternativeResult, alternativeReflection]],
      [[draft, observed, latestObservation], [secondRoundGuess, alternativeResult, secondRoundReflection]],
      [["İki durumda da alanın süreyle artmasını bekliyorum.", observed, thirdReflections[0]],
        ["Daha küçük ivmede aynı sürede daha az yol bekliyorum.", alternativeResult, thirdReflections[1]]],
    ];
    const assertRoundColumns = async (visibleColumns, leftIndex, rightIndex) => {
      for (const [side, index] of [leftIndex, rightIndex].entries()) {
        const column = visibleColumns.nth(side);
        assert.equal(await column.getAttribute("data-round-id"), historyIds[index]);
        assert.deepEqual(await column.locator(":scope > dl dd").allTextContents(), roundComments[index]);
        for (const [option, condition] of conditionNames.entries()) {
          const trial = column.locator("section.round-trial").filter({ has: book.getByRole("heading", { name: condition, exact: true }) });
          assert.deepEqual(await trial.locator("dd").allTextContents(), roundTrials[index][option], (index + 1) + ". tur · " + condition);
        }
      }
    };
    const assertPair = async (leftIndex, rightIndex) => {
      assert.deepEqual([await left.inputValue(), await right.inputValue()], [historyIds[leftIndex], historyIds[rightIndex]]);
      await assertRoundColumns(columns, leftIndex, rightIndex);
    };
    await assertOrder();
    await assertPair(2, 3);
    await left.selectOption(historyIds[0]);
    await right.selectOption(historyIds[2]);
    await assertPair(0, 2);
    await left.selectOption(historyIds[2]);
    await assertPair(2, 0);
    await right.selectOption(historyIds[1]);
    await assertPair(2, 1);
    const comparisonWidth = width === 360 ? 320 : width;
    const assertSideBySide = async columns => {
      await book.setViewportSize({ width: comparisonWidth, height: 800 });
      const rects = await columns.evaluateAll(items => items.map(item => {
        const { left, top, right, width } = item.getBoundingClientRect();
        return { left, top, right, width, overflows: item.scrollWidth > item.clientWidth + 1 };
      }));
      assert.equal(rects.length, 2);
      assert(rects.every(rect => rect.width > 0 && !rect.overflows));
      assert(rects[0].right <= rects[1].left + 1 && Math.abs(rects[0].top - rects[1].top) < 2,
        comparisonWidth + " px genişlikte karşılaştırmanın iki sütunu yan yana okunmalı");
      assert(await book.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await book.setViewportSize({ width, height: 800 });
    };
    await assertSideBySide(columns);

    const otherLesson = "mandelbrot-fraktali";
    const otherTab = await context.newPage();
    await otherTab.goto(url(otherLesson + ".html#gorsel-anlatim"));
    await repeat(0, "Başlangıç noktasına döneceğini düşünüyorum.", "Yörünge iki nokta arasında gidip geldi.", otherTab);
    await repeat(1, "Noktaların dışarı çıkacağını düşünüyorum.", "Son noktalar çemberin dışına çıktı.", otherTab);
    const otherFinding = "Seçtiğim ikinci parametrede yörünge dışarı kaçtı.";
    const otherSupport = "İkinci dizinin noktaları giderek uzaklaştı.";
    await saveComment(otherFinding, otherSupport, otherTab);
    const otherTimeline = timeline(otherLesson);
    const otherCards = otherTimeline.locator("ol.round-list > li > details");
    await otherCards.locator("summary").click();
    await otherCards.getByText(otherFinding, { exact: true }).waitFor();
    assert.equal(await otherTimeline.getByRole("combobox").count(), 0, "Tek kayıtla iki tur seçimi sunulmamalı");
    await assertPair(2, 1);
    await repeat(0, "Yörüngenin iki adımda başa döneceğini düşünüyorum.", "İkinci noktadan sonra sıfırı yeniden gördüm.", otherTab);
    await repeat(1, "Son adımın çemberin dışına çıkmasını bekliyorum.", "Noktalar çemberi geçtikten sonra hızla uzaklaştı.", otherTab);
    const otherSecondFinding = "Birinci yörünge yinelenirken ikinci yörünge sınırı geçti.";
    const otherSecondSupport = "İki çizimde son adımlar farklı yönlere gitti.";
    await saveComment(otherSecondFinding, otherSecondSupport, otherTab);
    const otherPicker = otherTimeline.locator("details.round-picker");
    const otherToggle = otherPicker.locator(":scope > summary");
    const otherLeft = otherPicker.getByRole("combobox", { name: "Soldaki tur" });
    const integralPicker = integral.locator("details.round-picker");
    await otherCards.nth(1).locator("summary").waitFor();
    assert.equal(await otherPicker.evaluate(panel => panel.open), false, "Başka derse ikinci tur eklenince panel kendiliğinden açıldı");
    await otherToggle.click();
    await otherLeft.waitFor();
    const otherSide = index => otherPicker.locator(".round-column").nth(index).locator(":scope > dl dd");
    assert.deepEqual(await otherSide(0).allTextContents(), [otherFinding, otherSupport]);
    assert.deepEqual(await otherSide(1).allTextContents(), [otherSecondFinding, otherSecondSupport]);

    // Genel defter en güncel dersi açar. Doğrudan bir turdan gelince o ders açılır.
    await book.goto(url("defterim.html"));
    await book.reload();
    await otherLeft.waitFor();
    assert.equal(await integralPicker.evaluate(panel => panel.open), false);
    await integralPicker.locator(":scope > summary").click();
    await assertPair(2, 3);
    await otherToggle.click();
    const editedOtherFinding = "İkinci dizinin kaçışını çemberi geçtiği adımda ayırt ettim.";
    await saveComment(editedOtherFinding, otherSecondSupport, otherTab);
    await otherCards.nth(1).locator("summary").filter({ hasText: editedOtherFinding }).waitFor();
    assert.equal(await otherPicker.evaluate(panel => panel.open), false, "Başka sekmede düzenleme kapattığım karşılaştırmayı açtı");
    await assertPair(2, 3);
    await otherToggle.click();
    await otherLeft.waitFor();
    assert.deepEqual(await otherSide(1).allTextContents(), [editedOtherFinding, otherSecondSupport]);
    await otherTab.close();
    await book.goto(url(roundThreeHref));

    // İlk turun sonradan düzenlendiği, oluşturulma zamanı içermeyen eski kayıt biçimi.
    await book.evaluate(id => {
      const store = window.AcelyaComparisonNotes;
      const first = store.read("integral", id);
      delete first.createdAt;
      first.savedAt = Date.now() + 60_000;
      localStorage.setItem(store.key("integral", id), JSON.stringify(first));
    }, historyIds[0]);
    await book.reload();
    await left.waitFor();
    assert.equal(await otherPicker.evaluate(panel => panel.open), false, "Tur bağlantısından açınca diğer ders karşılaştırması kapalı kalmalı");
    await assertOrder();
    await left.selectOption(historyIds[0]);
    await right.selectOption(historyIds[3]);
    await assertPair(0, 3);
    assert.equal(await otherCards.count(), 2);

    // Kaydedilen bağımsız not, iki turun yorum ve deney görüntülerini birlikte taşır.
    const pairForm = integralPicker.locator(".pair-note-form");
    const pairChange = pairForm.getByRole("textbox", { name: "Bu iki tur arasında fikrin nasıl değişti?" });
    const pairSupport = pairForm.getByRole("textbox", { name: "Bu yorumunu hangi gözleme dayandırıyorsun?" });
    const pairSave = pairForm.getByRole("button");
    const openPair = pairForm.getByRole("link", { name: "Kayıtlı notumu aç" });
    const records = integral.locator(".pair-notes .pair-record");
    const writePair = async ([change, support]) => {
      await pairChange.fill(change);
      await pairSupport.fill(support);
      if (await pairSave.isEnabled()) await pairSave.click();
    };
    await right.selectOption(historyIds[2]);
    const note13 = ["Yüksekliğin etkisini süreyi sabit tutarak ayırdım.", "İki denemede tabanlar eşit kaldı."];
    for (const invalid of [["  ", note13[1]], [note13[0], "  "]]) {
      await writePair(invalid);
      assert.equal(await records.count(), 0, "Değişim ve dayanak birlikte yazılmalı");
    }
    const first13 = ["Üçgenlerin yüksekliklerini iki izleyişte de karşılaştırdım.", note13[1]];
    await writePair(first13);
    await openPair.waitFor();
    const link13 = await openPair.getAttribute("href");
    const archive = href => book.locator(new URL(href, book.url()).hash);
    // Sürüm dizisi olmayan gerçek eski kaydı yeni defterde yeniden aç.
    const oldSavedAt = await book.evaluate(([left, right]) => {
      const suffix = "integral:" + window.AcelyaComparisonNotes.pairId(left, right);
      localStorage.removeItem("acelya-tur-notu-surumleri-v1:" + suffix);
      return JSON.parse(localStorage.getItem("acelya-tur-notu-v1:" + suffix)).savedAt;
    }, [historyIds[0], historyIds[2]]);
    await book.reload();
    // Geçmiş anahtarı eklenirken iki farklı storage.key(i) çağrısı aynı eski anahtarı görebilir.
    const copies = await book.evaluate(([left, right]) => {
      const store = window.AcelyaComparisonNotes;
      const id = store.pairId(left, right);
      const key = "acelya-tur-notu-v1:integral:" + id;
      const shifting = [key, key, ...Object.keys(localStorage).filter(other => other !== key)];
      const original = Storage.prototype.key;
      const refresh = () => window.dispatchEvent(new StorageEvent("storage", { key: "acelya-tur-notu-surumleri-v1:integral:" + id }));
      try {
        Storage.prototype.key = function (index) {
          return this === localStorage ? shifting[index] ?? null : original.call(this, index);
        };
        const listed = store.listPairs().filter(pair => pair.slug === "integral" && pair.id === id);
        refresh();
        const cards = document.querySelectorAll('.lesson-history[data-lesson="integral"] .pair-record');
        return [listed.length, [...cards].filter(card => card.dataset.pairId === id).length];
      } finally {
        Storage.prototype.key = original;
        refresh();
      }
    }, [historyIds[0], historyIds[2]]);
    assert.deepEqual(copies, [1, 1], "Anahtar sırası değişse de aynı karşılaştırma bir kez listelenmeli ve tek kart oluşturmalı");
    await archive(link13).locator(":scope > summary").click();
    await archive(link13).locator(".pair-reading").getByText(first13[0], { exact: true }).waitFor();
    assert.equal(await archive(link13).locator(".revision-picker").count(), 0);
    await left.selectOption(historyIds[0]);
    await right.selectOption(historyIds[2]);
    await left.selectOption(historyIds[2]);
    await assertPair(2, 0);
    assert.deepEqual([await pairChange.inputValue(), await pairSupport.inputValue()], first13);
    await writePair(note13);
    await records.locator("summary").filter({ hasText: note13[0] }).waitFor();
    assert.equal(await openPair.getAttribute("href"), link13);
    assert.equal(await records.count(), 1, "Ters sırada güncelleme aynı çift için ikinci not açtı");
    const evidenceOnly = [note13[0], "Üçüncü turda ikinci hız çizgisi aynı tabanın üstünde daha alçakta bitti."];
    const latest13 = ["Taralı alanı belirleyen iki uzunluğu birlikte karşılaştırdım.", "Aynı sürede taban değişmedi, yükseklik azaldı."];
    const expectedVersions = [first13, note13, evidenceOnly, latest13];
    await writePair(evidenceOnly);
    await archive(link13).locator(".pair-reading").getByText(evidenceOnly[1], { exact: true }).waitFor();
    await writePair(evidenceOnly);
    await pairForm.getByText("Notun bu iki turla birlikte kaydedildi.", { exact: true }).waitFor();
    await writePair(latest13);
    await archive(link13).locator(".pair-reading").getByText(latest13[0], { exact: true }).waitFor();
    await left.selectOption(historyIds[0]);
    await right.selectOption(historyIds[3]);
    assert.deepEqual([await pairChange.inputValue(), await pairSupport.inputValue()], ["", ""]);
    const first14 = ["Karar verirken son hızı ve alanı birlikte okudum.", "Dördüncü turda taranan bölgeye baktım."];
    await writePair(first14);
    await openPair.waitFor();
    const link14 = await openPair.getAttribute("href");
    assert.notEqual(link14, link13);
    assert.equal(await records.count(), 2);
    const peer = await context.newPage();
    await peer.goto(url(roundThreeHref));
    const peerPicker = peer.locator('.lesson-history[data-lesson="integral"] .round-picker');
    await peerPicker.getByRole("combobox", { name: "Soldaki tur" }).selectOption(historyIds[0]);
    await peerPicker.getByRole("combobox", { name: "Sağdaki tur" }).selectOption(historyIds[3]);
    const peerRecord = peer.locator(new URL(link14, book.url()).hash);
    await peerRecord.locator("summary").click();
    const peerChange = peerPicker.locator('.pair-note-form textarea[name="change"]');
    const unsaved = "Bu sekmede henüz kaydetmediğim alan yorumu.";
    await peerChange.fill(unsaved);
    const note14 = ["Kararımı son hızdan bütün eğrinin altındaki alana taşıdım.", "Dördüncü turda taralı kareleri saydım."];
    await writePair(note14);
    await peerRecord.locator(".pair-reading").getByText(note14[0], { exact: true }).waitFor();
    assert.equal(await peerChange.inputValue(), unsaved, "Başka sekmeden güncelleme çift notumun taslağını sildi");
    await peerPicker.getByRole("button", { name: "Karşılaştırma notumu güncelle" }).click();
    await peerPicker.getByRole("button", { name: "Taslağı bırakıp güncel kaydı yükle" }).click();
    assert.equal(await peerChange.inputValue(), note14[0], "Eski taslak güncel kaydın üzerine yazıldı");
    assert.equal(await records.count(), 2, "Düzenleme aynı çift için fazladan bir kayıt üretti");
    await peer.close();
    await openPair.click();
    await book.reload();
    const assertArchive = async (href, expected, start, end) => {
      const record = archive(href);
      const reading = record.locator(".pair-reading");
      await reading.waitFor();
      assert.deepEqual(await reading.locator("dd").allTextContents(), expected);
      await assertRoundColumns(record.locator(".round-columns > .round-column"), start, end);
    };
    await assertArchive(link14, note14, 0, 3);
    const revisionsOf = rightIndex => book.evaluate(([a, b]) => window.AcelyaComparisonNotes.readPair("integral", a, b).revisions,
      [historyIds[0], historyIds[rightIndex]]);
    assert.deepEqual((await revisionsOf(3)).map(r => [r.text, r.evidence]), [first14, note14],
      "Diğer tur çifti veya eski sekmedeki taslak bu nota sürüm ekledi");
    await book.setViewportSize({ width: comparisonWidth, height: 800 });
    assert(await book.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Kayıtlı karşılaştırma ekranı taştı");
    await book.setViewportSize({ width, height: 800 });
    const editedLast = ["Karşılaştırmayı eğrilerin altında kalan kare sayısıyla yaptım.", "Dördüncü turdaki iki taralı bölgeyi yeniden saydım."];
    const editedLastReflection = "Yeniden bakınca sınırdaki yarım kareleri de saydım.";
    await conditions.nth(1).check();
    await observation(page).getByRole("textbox").fill(editedLastReflection);
    await observation(page).getByRole("button").click();
    await saveComment(...editedLast);
    await roundList.nth(3).locator("summary").filter({ hasText: editedLast[0] }).waitFor();
    await assertArchive(link14, note14, 0, 3);
    await archive(link14).getByRole("button", { name: "Bu notu düzenle" }).click();
    await assertPair(0, 3);
    await integralPicker.getByRole("button", { name: "Turların güncel hâlini gör" }).click();
    assert.deepEqual(await columns.nth(1).locator(":scope > dl dd").allTextContents(), editedLast);
    await columns.nth(1).getByText(editedLastReflection, { exact: true }).waitFor();
    await integralPicker.getByRole("button", { name: "Notumun dayandığı turlara dön" }).click();
    await assertPair(0, 3);
    assert.deepEqual([await pairChange.inputValue(), await pairSupport.inputValue()], note14);
    await book.goto(url("defterim.html"));
    await book.reload();
    await archive(link13).locator(":scope > summary").click();
    await assertArchive(link13, latest13, 0, 2);
    const versions = await revisionsOf(2);
    assert.deepEqual(versions.map(r => [r.text, r.evidence]), expectedVersions);
    assert.equal(versions[0].savedAt, oldSavedAt, "Eski kaydın zamanı ilk düzenlemede değişti");
    assert(versions.every((r, i) => !i || r.savedAt > versions[i - 1].savedAt));
    const versionView = archive(link13).locator(".revision-picker");
    await versionView.locator("summary").click();
    const versionLeft = versionView.getByRole("combobox", { name: "Soldaki sürüm" });
    const versionRight = versionView.getByRole("combobox", { name: "Sağdaki sürüm" });
    const versionColumns = versionView.locator(".revision-columns > .revision-column");
    await versionLeft.waitFor();
    const assertVersions = async (a, b, columns = versionColumns) => {
      for (const [side, index] of [a, b].entries()) {
        const selected = columns.nth(side);
        await selected.getByRole("heading", { name: (index + 1) + ". sürüm", exact: true }).waitFor();
        assert.equal(await selected.getAttribute("data-saved-at"), String(versions[index].savedAt));
        assert.deepEqual(await selected.locator("dd").allTextContents(), expectedVersions[index]);
      }
    };
    assert.deepEqual(await versionLeft.locator("option").allTextContents(), ["1. sürüm", "2. sürüm", "3. sürüm", "4. sürüm"]);
    await assertVersions(2, 3);
    await versionLeft.selectOption(String(versions[0].savedAt));
    await versionRight.selectOption(String(versions[2].savedAt));
    await assertVersions(0, 2);
    await assertSideBySide(versionColumns);
    const explanation = versionView.locator(".explanation-form");
    const change = explanation.getByRole("textbox", { name: "Bu iki not sürümü arasında fikrin nasıl değişti?" });
    const observationText = explanation.getByRole("textbox", { name: "Hangi gözlem bu değişimde etkili oldu?" });
    const explanationLink = explanation.getByRole("link", { name: "Kayıtlı açıklamamı aç" });
    const explanations = archive(link13).locator(".revision-explanations .explanation-record");
    const explain = async ([idea, observation]) => {
      await change.fill(idea);
      await observationText.fill(observation);
      const save = explanation.getByRole("button", { name: /^Sürüm açıklamamı/ });
      if (await save.isEnabled()) await save.click();
    };
    const why13 = ["Yüksekliği tek başına okumaktan vazgeçip aynı süredeki iki alanı karşılaştırdım.", "İkinci çizgi aynı tabanın üstünde daha alçakta bitti."];
    for (const invalid of [["  ", why13[1]], [why13[0], "  "]]) {
      await explain(invalid);
      assert.equal(await explanations.count(), 0, "Açıklama ve etkili gözlem birlikte kaydedilmeli");
    }
    const firstExplanation = ["Çizgilerin yüksekliklerini birlikte okumaya başladım.", why13[1]];
    await explain(firstExplanation);
    await explanationLink.waitFor();
    const why13Href = await explanationLink.getAttribute("href");
    await versionLeft.selectOption(String(versions[2].savedAt));
    await assertVersions(2, 0);
    assert.deepEqual([await change.inputValue(), await observationText.inputValue()], firstExplanation);
    await explain(why13);
    await explanations.locator(":scope > summary").filter({ hasText: why13[0].slice(0, 32) }).waitFor();
    assert.equal(await explanationLink.getAttribute("href"), why13Href, "Ters seçim aynı açıklamayı açmalı");
    assert.equal(await explanations.count(), 1);
    await versionLeft.selectOption(String(versions[1].savedAt));
    await versionRight.selectOption(String(versions[3].savedAt));
    assert.deepEqual([await change.inputValue(), await observationText.inputValue()], ["", ""]);
    const why24 = ["Süreyi sabit tutmanın neden önemli olduğunu alan hesabıyla açıklayabiliyorum.", "Aynı uzunluktaki tabanların üstünde taralı karelerin sayıları farklıydı."];
    await explain(why24);
    await explanationLink.waitFor();
    const why24Href = await explanationLink.getAttribute("href");
    assert.notEqual(why24Href, why13Href);
    assert.equal(await explanations.count(), 2);
    const assertExplanation = async (href, expected, a, b) => {
      const record = archive(href);
      const reading = record.locator(":scope > .explanation-reading");
      await reading.waitFor();
      assert.deepEqual(await reading.locator("dd").allTextContents(), expected);
      await assertVersions(a, b, record.locator(":scope > .revision-columns > .revision-column"));
    };
    await explanationLink.click();
    await assertExplanation(why24Href, why24, 1, 3);
    await assertArchive(link13, latest13, 0, 2);
    // Sonradan beşinci bir not sürümü yazılsa da arşiv eski açıklamanın iki özgün sürümünü açar.
    await archive(link13).getByRole("button", { name: "Bu notu düzenle", exact: true }).click();
    const fifth = ["Aradaki farkı taban ve yükseklik ölçüleriyle yeniden hesapladım.", "Eşit tabanlarda oranı yükseklikler verdi."];
    await writePair(fifth);
    await archive(link13).locator(":scope > .pair-reading").getByText(fifth[0], { exact: true }).waitFor();
    assert.equal((await revisionsOf(2)).length, 5);
    await book.goto(url("defterim.html"));
    await book.reload();
    await archive(link13).locator(":scope > summary").click();
    await archive(why13Href).locator(":scope > summary").click();
    await assertExplanation(why13Href, why13, 0, 2);
    await book.goto(new URL(why13Href, book.url()).href);
    await book.reload();
    await assertExplanation(why13Href, why13, 0, 2);
    await assertSideBySide(archive(why13Href).locator(":scope > .revision-columns > .revision-column"));
    assert.equal(await explanations.count(), 2);
    await archive(why13Href).getByRole("button", { name: "Bu açıklamayı düzenle" }).click();
    await assertVersions(0, 2);
    assert.deepEqual([await change.inputValue(), await observationText.inputValue()], why13,
      "Beşinci sürüm eklendikten sonra düzenleyici özgün sürüm çiftini ve açıklamasını açmalı");
    await book.goto(url(roundThreeHref));
    await assertSides(lastHistory, revisedRoundTwo, roundThree);
    assert.equal(await changeField(lastHistory).inputValue(), thirdChange, "Keyfi çift notu önceden kaydedilmiş değişim notunun yerini aldı");
    await forecast(second).getByRole("button").click();
    await comparison(page).waitFor({ state: "hidden" });
    await second.close();
    await page.addInitScript(() => Object.defineProperty(window, "localStorage", { get() { throw new Error("depolama kapalı"); } }));
    await page.reload();
    await forecast(page).getByRole("textbox").fill("Kayıt kapalıyken tahminim.");
    await forecast(page).getByRole("button").click();
    await forecast(page).getByText(/Tarayıcı kayda izin vermedi/).waitFor();
    assert(await forecast(page).getByRole("link", {includeHidden: true}).isHidden());
    await page.locator("acelya-sahne .chapters button").last().click();
    await page.locator("acelya-sahne .forecast-review").getByText("Kayıt kapalıyken tahminim.", {exact:true}).waitFor();
    await conditions.nth(1).check();
    await forecast(page).getByRole("textbox").fill(alternativeGuess);
    await forecast(page).getByRole("button").click();
    await page.locator("acelya-sahne .chapters button").last().click();
    await observation(page).getByRole("textbox").fill(alternativeReflection);
    await observation(page).getByRole("button").click();
    await comparison(page).getByRole("cell", { name: alternativeReflection, exact: true }).waitFor();
    assert.deepEqual(await comparison(page).locator("tbody tr").first().locator("td").allTextContents(), ["Kayıt kapalıyken tahminim.", alternativeGuess]);
    await conclusion(page).fill(finding);
    await evidence(page).fill(support);
    await comment(page).getByRole("button").click();
    assert.equal(await conclusion(page).inputValue(), finding);
    assert.equal(await evidence(page).inputValue(), support);
    assert(await comment(page).getByRole("link", { includeHidden: true }).isHidden(),
      "Depolama kapalıyken yorum kalıcı kayıt gibi gösterilmemeli");
    await page.goto(url("defterim.html"));
    await page.getByText("Bu tarayıcıda yerel kayıtlara erişilemiyor.").waitFor();
    assert.deepEqual(errors, []);
    await context.close();
    console.log(width + " px · ilk yanıt, kanıt, yol yorumu, değişim notu, tur ve sürüm seçimi, iki sürüme bağlı açıklamalar, özgün gözlemler, ders ayrımı, iki sekmede taslak, eski kayıtlar ve depolama kesintisi PASS");
  }
} finally { await browser.close(); }
