// node scripts/check-ders-akisi.mjs [--webkit] [--shots] [--live]
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, readdirSync } from "node:fs";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, webkit } from "playwright";

const root = fileURLToPath(new URL("../", import.meta.url));
const pilots = [
  "sarkac", "turev", "histogram-sinif-baslangici", "dna-replikasyon",
  "platon-felsefesi", "film-cozumleme-atolyesi", "bellek-ve-ogrenme", "legato-ve-staccato"
];
const files = readdirSync(resolve(root, "shared/digest")).filter(name => name.endsWith(".js"));
const schedule = readFileSync(resolve(root, "docs/ders-akisi-turlari.md"), "utf8");
const groups = schedule.split(/^## \d+\. tur ·/m).slice(1).map(text =>
  [...text.matchAll(/\]\(https:\/\/serkanok1983\.github\.io\/acelya-icin\/([\w+-]+)\.html\)/g)].map(m => m[1]));
assert.equal(groups.length, 41);
assert.ok(groups.every(list => list.length === 12));
assert.deepEqual([...pilots, ...groups.flat()].sort(), files.map(name => name.slice(0, -3)).sort());
const lessons = [...pilots, ...groups.flat()];

const engine = process.argv.includes("--webkit") ? webkit : chromium;
const out = process.argv.includes("--shots") && resolve(root, ".shots/ilk-akis");
if (out) mkdirSync(out, { recursive: true });
const live = process.argv.includes("--live");
const origin = live ? "https://serkanok1983.github.io/acelya-icin" : "http://127.0.0.1:8392";
const browser = await engine.launch();
const clicks = async (page, slug) => {
  const el = selector => page.locator(selector);
  const text = selector => el(selector).textContent();
  // Önceki başlıktan türetilen kimlikler, kişisel defterdeki eski kayıtlara da ulaşmalı.
  async function checkExperimentIds(ids) {
    const current = await el("#defter-laboratuvar .digest-exp").evaluateAll(cards => cards.map(card => card.id));
    assert.deepEqual(current, ids);
  }
  async function range(sel, value) {
    await el(sel).evaluate((element, x) => {
      element.value = x;
      element.dispatchEvent(new Event("input", { bubbles: true }));
    }, value);
  }
  // İlk ölçü otomatik ilerlerken ikincisi karşılaştırma koşulunu belirler.
  async function checkMeasure(id, samples) {
    const root = el("#" + id);
    const control = root.locator("#" + id + "-a");
    const other = root.locator("#" + id + "-b");
    const diagrams = new Set();
    for (const [a, b, evidence, label] of samples) {
      await range("#" + id + "-a", a);
      if (typeof b === "boolean") await other.setChecked(b);
      else await range("#" + id + "-b", b);
      assert.ok((await root.locator("output").textContent()).includes(evidence), id + " · " + evidence);
      assert.ok((await root.locator("svg text").allTextContents()).includes(label), id + " · " + label);
      const svg = await root.locator("[data-drawing]").innerHTML();
      assert.doesNotMatch(svg, /NaN|Infinity|undefined/);
      diagrams.add(svg);
    }
    assert.equal(diagrams.size, samples.length);
    await root.locator("button").press("Enter");
    assert.notEqual(Number(await control.inputValue()), samples.at(-1)[0]);
    assert.ok(await root.locator("select").isDisabled(), "Hareket azaltıldığında elle adımla");
  }

  switch (slug) {
    case "sarkac":
      for (let i = 0; i < 3; i++) await el("#bell-play").press("Enter");
      assert.match(await text("#bell-note"), /Üçüncü zil/);
      await el("#bell-check button").nth(1).press("Enter");
      assert.match(await text("#bell-feedback"), /Evet/);
      break;
    case "turev":
      await range("#iki-yan-aralik", 4);
      assert.match(await text("#iki-yan-sonuc"), /1,99.*2,01/);
      await el("#iki-yan-model").selectOption("corner");
      assert.match(await text("#iki-yan-sonuc"), /-1 m\/s.*1 m\/s/);
      break;
    case "histogram-sinif-baslangici":
      await el("#sag-genislik").selectOption("12.5");
      assert.match(await text("#sag-alan"), /12,5 × 0,04 = 0,5/);
      break;
    case "dna-replikasyon":
      await el("#iz-alt").uncheck();
      await el("#iz-koken").check();
      await range("#iz-tur", 3);
      assert.equal(await el("#iz-ciftler > div:last-child i").count(), 8);
      assert.equal(await el("#iz-ciftler > div:last-child .original").count(), 2);
      assert.match(await text("#iz-sonuc"), /8 çiftin 1 tanesinde.*1 tanesi işaretsiz/);
      break;
    case "platon-felsefesi":
      await range("#genislik", 4);
      await range("#aci", 90);
      for (const id of ["#kenarlar", "#acilar"]) assert.match(await text(id), /Kare oldu/);
      break;
    case "film-cozumleme-atolyesi":
      await el("#pencere summary").press("Enter");
      assert.ok(await el("#pencere details[open]").isVisible());
      assert.match(await text("#pencere details"), /0:09/);
      break;
    case "bellek-ve-ogrenme":
      for (const [i, value] of ["%50,0", "%40,0"].entries()) {
        await el("[data-times]").nth(i).press("Enter");
        assert.equal(await text("#svQ"), value);
      }
      break;
    case "legato-ve-staccato":
      await range("#tut", 30);
      assert.equal(await text("#sus"), "0,30 s ses + 0,10 s sessizlik = 0,40 s");
      await el("[data-phrasing]").click();
      assert.equal(await el("[data-phrasing]").getAttribute("aria-pressed"), "true");
      await range("#tut", 40);
      assert.equal(await el("[data-phrasing]").getAttribute("aria-pressed"), "false");
      assert.match(await text("#sus"), /0,00 s sessizlik/);
      break;
    case "psikoloji-ekolleri-ve-tarihi":
      await range("#ezgi-aktar", 3);
      assert.match(await text("#ezgi-sonuc"), /4 ve 3/);
      await el("#ezgi-orta").check();
      assert.match(await text("#ezgi-sonuc"), /5 ve 2/);
      await el("#ezgi-dinle").click();
      await el("#ezgi-izi svg circle.calan").first().waitFor();
      await el("#ezgi-izi svg polyline ~ circle.calan").first().waitFor();
      await el("#ezgi-dinle").click();
      assert.equal(await el("#ezgi-izi .calan").count(), 0);
      assert.match(await text("#ezgi-dinle"), /ezgiyi/);
      break;
    case "psikoloji-ekolleri-dizini":
      await el("#son-soz").selectOption("b");
      assert.match(await text("#bag-sayisi"), /3 bağlantı/);
      await el("#son-soz").selectOption("a");
      assert.match(await text("#bag-sayisi"), /2 bağlantı/);
      await el("#ekol-ara").fill("Bowen üçgen");
      assert.deepEqual(await el(".psychology-directory .history-person:visible h2").allTextContents(), ["Murray Bowen"]);
      break;
    case "gestalt-psikolojisi-ve-algi":
      await range("#satir-arasi", 18);
      assert.match(await text("#yakinlik-sonuc"), /Sütunlar/);
      await range("#satir-arasi", 54);
      assert.match(await text("#yakinlik-sonuc"), /Satırlar/);
      break;
    case "evrimsel-psikoloji-ve-karsilastirmali-yontem":
      await range("#ses-ani", 8);
      assert.match(await text("#sira-sonuc"), /sesten 2 saniye önce/);
      await range("#ses-ani", 3);
      assert.match(await text("#sira-sonuc"), /sesten 3 saniye sonra/);
      break;
    case "kulturel-ve-elestirel-psikoloji":
      await el("#su-duzeyi").selectOption("yuksek");
      assert.match(await text("#yol-yorumu"), /Köprüden/);
      await page.waitForFunction(() => getComputedStyle(document.querySelector("#dere-taslari")).opacity === "0");
      assert.equal(await el("#dere-yolu .secilen").getAttribute("id"), "dere-kopru");
      break;
    case "davraniscilik-ve-ogrenme-kuramlari":
      await range("#ucuncu-basis", 4);
      assert.match(await text("#basis-yorumu"), /4\. saniyede.*8\. saniyede/);
      break;
    case "humanistik-ve-varoluscu-psikoloji":
      await el("#elif-yaniti").selectOption("ara");
      assert.match(await text("#elif-sozu"), /ara vermek/);
      break;
    case "bilissel-psikoloji-ve-terapi":
      await range("#notr-sure", 650);
      assert.match(await text("#sure-yorumu"), /70 ms.*40 ms/);
      break;
    case "kisilik-kuramlari":
      await range("#tanik-sayisi", 3);
      assert.match(await text("#konusma-payi"), /13\/16.*%81,25/);
      break;
    case "motivasyon-ve-duygu-kuramlari":
      await el("#sahne-amaci").selectOption("secme");
      assert.match(await text("#sahne-yorumu"), /seçme.*kaygı/);
      break;
    case "gelisim-psikolojisi":
      await el("#takvim-okuma").selectOption("izle");
      assert.match(await text("#takvim-yorumu"), /2005.*40 yaş/);
      await el("#takvim-okuma").selectOption("yas");
      assert.match(await text("#takvim-yorumu"), /20 yaş/);
      break;
    case "sosyal-psikoloji":
      await range("#kolay-payi", 80);
      assert.match(await text("#ortak-sonuc"), /%76.*%82.*6 yüzde puan/);
      break;
    case "dusunurler-dizini":
      await range("#hareket-karesi", 3);
      assert.match(await text("#top-yorumu"), /2 kare önce/);
      await range("#hareket-karesi", 7);
      assert.match(await text("#top-yorumu"), /2 kare sonra/);
      break;
    case "felsefenin-dogasi":
      await el("#yagmur-var").uncheck();
      assert.match(await text("#sokak-yorumu"), /Taşlar kuru/);
      await el("#sulama-var").check();
      assert.match(await text("#sokak-yorumu"), /Karşı örnek/);
      break;
    case "sokrates-oncesi-felsefe":
      await range("#gorus-alani", 0);
      assert.match(await text("#iz-yorumu"), /Yalnız kül/);
      await range("#gorus-alani", 100);
      assert.match(await text("#iz-yorumu"), /6 duman halkası/);
      break;
    case "aristoteles-felsefesi":
      await el("#tas-duzeni").selectOption("yigin");
      assert.match(await text("#kemer-yorumu"), /7 taş üst üste/);
      await el("#tas-duzeni").selectOption("kemer");
      assert.match(await text("#kemer-yorumu"), /7 taş iki kıyıyı/);
      break;
    case "helenistik-felsefe":
      await range("#gemi-ipucu", 2);
      assert.match(await text("#gemi-yorumu"), /Yalnız Defne/);
      break;
    case "orta-cag-ve-islam-felsefesi":
      await range("#kopru-konumu", 2);
      assert.match(await text("#gecit-yorumu"), /Okul yolu 6 adım, pazar yolu 6 adım/);
      break;
    case "rasyonalist-felsefe":
      await range("#ust-kitap", 3);
      assert.match(await text("#raf-yorumu"), /Üstte 3, altta 1/);
      break;
    case "empirist-felsefe":
      await range("#kayit-asamasi", 1);
      assert.match(await text("#ses-yorumu"), /tek tık/);
      await range("#kayit-asamasi", 2);
      assert.match(await text("#ses-yorumu"), /İki ayrı ses/);
      await el("#ses-parcasi").click();
      await el('#ses-imleci[visibility="visible"]').waitFor({state:"attached"});
      await el('#ses-imleci[visibility="hidden"]').waitFor({state:"attached"});
      assert.match(await text("#ses-parcasi"), /Tamamını dinle/);
      break;
    case "kant-felsefesi":
      await el("#bakis-ve-olay button").click();
      assert.match(await text("#sira-sonucu"), /Önce kapı, sonra çatı/);
      await el("#bakis-ve-olay button").click();
      await el("#sira-deneyi").selectOption("gemi");
      assert.match(await text("#sira-sonucu"), /akıntının yönüyle uyumlu/);
      await el("#bakis-ve-olay button").click();
      assert.match(await text("#sira-sonucu"), /akıntının tersine/);
      break;
    case "alman-idealizmi":
      await el("#kurul-kurali").selectOption("yanit");
      assert.match(await text("#kurul-sonucu"), /itiraz/);
      assert.match(await text("#kurul-sonucu"), /gerekçe/);
      break;
    case "on-dokuzuncu-yuzyil-felsefesi":
      await el("#eser-yeri").selectOption("duvar");
      assert.match(await text("#sergi-sonucu"), /geçiş/);
      assert.match(await text("#sergi-sonucu"), /açık/);
      break;
    case "fenomenoloji-ve-varolusculuk":
      await range("#acilis-saati", 18);
      assert.match(await text("#saat-sonucu"), /18\.00/);
      assert.match(await text("#saat-sonucu"), /ikisi de/);
      break;
    case "donme-dinamigi-ve-acisal-momentum":
      await range("#kol-uzaklik", 50);
      assert.match(await text("#kol-sonuc"), /4 rad\/s/);
      await el("#kol-tabla").check();
      assert.match(await text("#kol-sonuc"), /1,6 rad\/s/);
      break;
    case "kirinim-ve-cozunurluk":
      await range("#ayna-capi", 20);
      assert.match(await text("#ayna-sonuc"), /6,92″.*ayırt edilir/);
      await range("#ayna-capi", 10);
      assert.match(await text("#ayna-sonuc"), /13,84″.*ayırt edilemez/);
      assert.deepEqual(await page.evaluate(() => {
        const m = window.LessonModel;
        return [m.rayleighCriterion(200, 400, 30).peakIntensity(0) < 0.001,
          m.abbeMicroscope(1.3, 550, 350).pairProfile(0) < m.abbeMicroscope(.65, 550, 350).pairProfile(0)];
      }), [true, true]);
      break;
    case "elektromanyetik-induksiyon":
      await range("#gecis-suresi", 75);
      assert.match(await text("#darbe-sonuc"), /−0,20 A.*15 mC/);
      await el("#darbe-cikis").check();
      assert.match(await text("#darbe-sonuc"), /\+0,20 A.*15 mC/);
      break;
    case "karbon-dongusu-ve-rezervuarlar":
      await range("#yaprak-karbon", 6);
      await range("#havaya-karbon", 2);
      assert.match(await text("#orman-sonuc"), /74 ton.*24 ton.*98 ton/);
      break;
    case "kozmoloji-ve-evrenin-genislemesi":
      await range("#tayf-artis", 20);
      assert.match(await text("#cizgi-sonuc"), /480 nm.*720 nm/);
      await el("#sabit-fark").check();
      assert.match(await text("#cizgi-sonuc"), /480 nm.*680 nm/);
      break;
    case "otegezegenler-ve-yasanabilir-bolge":
      await el("#buyuk-yildiz").check();
      assert.match(await text("#golge-sonuc"), /%0,25.*%99,75/);
      await el("#buyuk-gezegen").check();
      assert.match(await text("#golge-sonuc"), /%1\b.*%99/);
      await range("#gecis-rstar", .1);
      await range("#gecis-rplanet", 15);
      assert.equal(await el("#gecis [data-result]").first().textContent(), "% 100");
      break;
    case "faz-diyagramlari-ve-hal-degisimleri":
      await range("#buz-sure", 40);
      assert.match(await text("#buz-sonuc"), /20 kJ.*59,96 g.*0 °C/);
      await el("#buz-guclu").check();
      assert.match(await text("#buz-sonuc"), /40 kJ.*100 g.*15,88 °C/);
      break;
    case "kromatografi-ve-ayirma-yontemleri":
      await range("#pik-fark", 1.5);
      await range("#pik-genislik", 1);
      assert.match(await text("#pik-sonuc"), /1,50/);
      await range("#pik-genislik", 2);
      assert.match(await text("#pik-sonuc"), /0,75/);
      break;
    case "zemin-mekanigi":
      await range("#yuk-gun", 60);
      assert.match(await text("#yuk-sonuc"), /24,7 mm/);
      await el("#yuk-alt").check();
      assert.match(await text("#yuk-sonuc"), /49,1 mm/);
      await range("#yuk-gun", 0);
      assert.match(await text("#yuk-sonuc"), /0 mm/);
      break;
    case "isi-transferi":
      assert.match(await text("#duvar-okuma"), /15 °C.*5 W\/m²/);
      await el("#cevir-duvar").check();
      assert.match(await text("#duvar-okuma"), /25 °C.*5 W\/m²/);
      await range("#olcum-yeri", 75);
      assert.match(await text("#duvar-okuma"), /17,5 °C.*25 °C/);
      break;
    case "yapi-fizigi":
      await range("#cam-adet", 4);
      assert.match(await text("#cam-sonuc"), /112 W.*112 W.*224 W.*eşit/);
      assert.equal(await el('#cam-kareler use[href="#cam-kare"]').count(), 4);
      await el("#cam-adet").press("ArrowRight");
      assert.match(await text("#cam-sonuc"), /140 W.*105 W.*245 W/);
      break;
    case "kent-planlama":
      assert.match(await text("#kapi-sonuc"), /600 kişi.*17 dakika/);
      await el("#gecit-acik").check();
      assert.match(await text("#kapi-sonuc"), /1000 kişi.*5 dakika/);
      await range("#kapanis", 10);
      assert.match(await text("#kapi-sonuc"), /400 kişi.*%40/);
      await range("#kapanis", 11);
      assert.match(await text("#kapi-sonuc"), /1000 kişi.*%100/);
      break;
    case "hukuka-giris":
      await range("#teblig-gunu", 14);
      assert.match(await text("#takvim-yorumu"), /28 Temmuz.*7 Eylül/);
      await el("#isci-davasi").check();
      assert.match(await text("#takvim-yorumu"), /28 Temmuz.*uzamaz/);
      break;
    case "roma-hukuku":
      for (const group of ["timeline", "branchGrid", "corpusGrid"]) {
        const first = el("#" + group + " button").first();
        const detail = "#" + await first.getAttribute("aria-controls");
        const initial = await text(detail);
        await first.press("Enter");
        assert.equal(await first.getAttribute("aria-pressed"), "true");
        assert.equal(await el("#" + group + ' [aria-pressed="true"]').count(), 1);
        assert.notEqual(await text(detail), initial);
      }
      await el("#odeme-kaydi").check();
      assert.match(await text("#alim-yorumu"), /Ödeme kanıtlandı.*teslim belirsiz/);
      await el("#teslim-kaydi").check();
      assert.match(await text("#alim-yorumu"), /İki edim de kanıtlandı/);
      break;
    case "anayasa-hukuku-ve-temel-haklar":
      await range("#kabul-oyu", 399);
      assert.match(await text("#oy-yorumu"), /halkoylaması zorunlu/);
      await range("#kabul-oyu", 400);
      assert.match(await text("#oy-yorumu"), /halkoylaması isteğe bağlı/);
      break;
    case "ceza-hukukunun-genel-ilkeleri":
      await range("#gol-saat", 19);
      assert.match(await text("#gol-sonuc"), /19\.00.*iki koşul da/);
      await el("#gol-kurek").check();
      assert.match(await text("#gol-sonuc"), /Kürekli tekne.*kıyas/);
      break;
    case "borclar-ve-sozlesme-hukuku":
      await range("#geri-saat", 12);
      assert.match(await text("#ileti-sonuc"), /12\.00.*önce öğrenildi.*yapılmamış sayılır/);
      await el("#erken-oku").check();
      assert.match(await text("#ileti-sonuc"), /11\.00.*geri alma etkisiz/);
      break;
    case "hukuk-felsefesi":
      await range("#ada-payi", 4);
      assert.match(await text("#pul-sonuc"), /Ada 4.*Bora 4.*8 geçiş/);
      await range("#ada-payi", 6);
      assert.match(await text("#pul-sonuc"), /Ada 6.*Bora 3.*9 geçiş/);
      break;
    case "toplum-sozlesmesi-ve-siyaset-felsefesi":
      await el("#ayri-uyeler").check();
      assert.match(await text("#kurul-sonuc"), /Ortak üye kalmadı.*tavsiye/);
      await el("#geri-gonder").check();
      assert.match(await text("#kurul-sonuc"), /yeniden incelemek zorunda/);
      break;
    case "modern-siyaset-kurami":
      await range("#saat-aktar", 5);
      assert.match(await text("#pay-sonuc"), /10 ve 25.*eşit/);
      await range("#saat-aktar", 6);
      assert.match(await text("#pay-sonuc"), /11 ve 24.*35.*C planı/);
      break;
    case "ibn-haldun-ve-tarih-felsefesi":
      await el("#diger-gun").check();
      assert.match(await text("#makbuz-sonuc"), /başka güne.*2 ya da 3/);
      await el("#ayni-gun").check();
      assert.match(await text("#makbuz-sonuc"), /aynı gün.*3 tahsilat/);
      break;
    case "sosyolojinin-kuruculari":
      await el("#kapi-gozlem").check();
      assert.match(await text("#kapi-yorum"), /yan yana.*gerekçe/);
      await el("#kapi-gorusme").check();
      assert.match(await text("#kapi-yorum"), /Ela.*Can.*farklı/);
      await el("#kapi-gozlem").uncheck();
      assert.match(await text("#kapi-yorum"), /birlikte geldiklerini göstermez/);
      break;
    case "frankfurt-okulu-ve-habermas":
      assert.ok(await el("#kiyi-evet").isDisabled());
      await range("#kiyi-yanit", 7);
      assert.match(await text("#oy-aralik"), /6 ile 7.*ulaşılamıyor/);
      await range("#kiyi-evet", 2);
      assert.match(await text("#oy-aralik"), /8 ile 9.*desteği kesin/);
      await range("#kiyi-evet", 0);
      await range("#kiyi-yanit", 5);
      assert.match(await text("#oy-aralik"), /6 ile 9/);
      await range("#kiyi-evet", 3);
      assert.match(await text("#oy-aralik"), /9 ile 12/);
      await range("#kiyi-yanit", 8);
      assert.match(await text("#oy-aralik"), /9 kişi.*%64/);
      await range("#kiyi-yanit", 0);
      assert.match(await text("#oy-aralik"), /6 ile 14/);
      assert.ok(await el("#kiyi-evet").isDisabled());
      assert.equal(await el("#kiyi-evet").inputValue(), "0");
      break;
    case "yirminci-yuzyil-sosyal-kurami":
      await el("#sunucu-degis").check();
      assert.match(await text("#sure-yorum"), /A sunuyor.*D.*kişi/);
      await el("#sure-degis").check();
      assert.match(await text("#sure-yorum"), /A sunuyor.*görev/);
      await el("#sunucu-degis").uncheck();
      assert.match(await text("#sure-yorum"), /D sunuyor.*A.*açıklama/);
      break;
    case "edebiyat-akimlari":
      await el("#bilet-ucreti").check();
      assert.match(await text("#peron-yorum"), /iki lira.*gerçekçi/);
      await el("#zil-anisi").check();
      assert.match(await text("#peron-yorum"), /ücret.*anı.*iki okuma/);
      break;
    case "edebiyat-elestirisi-bicim-ve-gosterge":
      await el("#tas-son").check();
      assert.match(await text("#sira-yorum"), /Son söz.*alışkanlığa/);
      await el("#tas-sil").check();
      assert.match(await text("#sira-yorum"), /iki cümle.*vaat/);
      break;
    case "edebiyat-elestirisi-okur-ve-toplum":
      await el("#suyu-adlandir").check();
      assert.match(await text("#kunye-yorum"), /Ayşe.*ekledin/);
      await el("#saati-gizle").check();
      assert.match(await text("#kunye-yorum"), /Ayşe.*belediyenin adı.*açık/);
      break;
    case "karakter-ve-karakter-psikolojisi":
      await el("#gorev-kurali").check();
      assert.match(await text("#kural-yorum"), /gece nöbetçisinin kim olduğunu/);
      await el("#gorev-listesi").check();
      assert.match(await text("#kural-yorum"), /Ece nöbetçi.*kurala uyuyor/);
      break;
    case "anlatim-teknikleri":
      await el("#odak-yusuf").check();
      assert.match(await text("#bakis-yorum"), /Yusuf.*kardeşini/);
      await el("#ben-dili").check();
      assert.match(await text("#bakis-metni"), /bekliyordum/);
      break;
    case "edebiyatta-imge-ve-soz-sanatlari":
      await el("#damla-ses").check();
      assert.match(await text("#cam-yorum"), /işitme.*zil/);
      await el("#cam-dinle").click();
      assert.match(await text("#cam-dinle"), /Durdur/);
      await el("#cam-dinle").click();
      assert.match(await text("#cam-dinle"), /Üç küçük zili dinle/);
      if (page.viewportSize().width === 390) {
        await el("#cam-dinle").click();
        await page.waitForFunction(() => document.querySelector("#cam-dinle").textContent.includes("dinle"), null, {timeout: 6000});
        assert.equal(await text("#cam-ses-durumu"), "");
      }
      await el("#damla-gibi").uncheck();
      assert.match(await text("#cam-yorum"), /metafor/);
      break;
    case "dram-ve-tiyatro":
      await el("#ilan-isik").check();
      assert.match(await text("#ilan-sonuc"), /Seyirci.*Mine henüz/);
      await el("#ilan-bakis").check();
      assert.match(await text("#ilan-sonuc"), /Mine de.*sitem/);
      break;
    case "turlerin-poetikasi":
      await el("#radyo-devami").selectOption("kayit");
      assert.match(await text("#radyo-sonuc"), /kayıt.*kim/);
      await el("#radyo-devami").selectOption("kural");
      assert.match(await text("#radyo-sonuc"), /bilimkurgu.*kural/);
      break;
    case "siir-cozumleme":
      await el("#sazlik-ses").check();
      assert.match(await text("#sazlik-sonuc"), /7 hece.*4 s sesi/);
      await el("#sazlik-fiil").selectOption("geldi");
      assert.match(await text("#sazlik-sonuc"), /7 hece.*3 s sesi/);
      await el("#sazlik-fiil").selectOption("yukseldi");
      assert.match(await text("#sazlik-sonuc"), /8 hece.*4 s sesi/);
      break;
    case "metinlerarasilik-ve-uyarlama":
      assert.equal(await el("#son-plan use").isVisible(), true);
      assert.equal(await el("#eski-plan use").isVisible(), false);
      assert.equal(await el("#tik-tak").isVisible(), false);
      await el("#onceki-plan").check();
      assert.equal(await el("#eski-plan use").isVisible(), true);
      assert.match(await text("#kurgu-yorum"), /03.59.*04.00.*yer değiştirdi/);
      await el("#ses-izi").check();
      assert.equal(await el("#tik-tak").isVisible(), true);
      assert.match(await text("#kurgu-yorum"), /Tik taklar.*kesiliyor/);
      await el("#onceki-plan").uncheck();
      assert.equal(await el("#eski-plan use").isVisible(), false);
      assert.equal(await el("#son-plan use").isVisible(), true);
      assert.equal(await el("#tik-tak").isVisible(), true);
      assert.match(await text("#kurgu-yorum"), /Tek kare.*kesiliyor/);
      break;
    case "anlati-yapisi-ve-edebiyat-cozumlemesi":
      await el("#peron-ilk").selectOption("231");
      assert.match(await text("#peron-okuma"), /1 geriye sıçrama, 2 ters çift.*bedelini/);
      await el("#peron-ilk").selectOption("312");
      assert.match(await text("#peron-okuma"), /1 geriye sıçrama, 2 ters çift.*neden binmedi/);
      await el("#peron-ilk").selectOption("321");
      assert.match(await text("#peron-okuma"), /2 geriye sıçrama, 3 ters çift/);
      break;
    case "aruz-ve-hece-olcusu":
      await el("#ritim-dize").selectOption("1");
      assert.match(await text("#ritim-sonuc"), /4 \+ 4.*“yağmur” sözcüğünü böldü/);
      await el("#ritim-durak").selectOption("5");
      assert.match(await text("#ritim-sonuc"), /5 \+ 3.*“Yağmur” bittiğinde/);
      await el("#ritim-hiz").selectOption("1.5");
      assert.match(await text("#ritim-sonuc"), /sekiz hece/);
      await el("#ritim-cal").click();
      assert.match(await text("#ritim-cal"), /Durdur/);
      await el("#ritim-cal").click();
      assert.match(await text("#ritim-cal"), /Ritmi dinle/);
      if (page.viewportSize().width === 390) {
        await el("#ritim-cal").click();
        await page.waitForFunction(() => document.querySelector("#ritim-durum").textContent.includes("tamamlandı"), null, {timeout: 6000});
        assert.equal(await text("#ritim-cal"), "Ritmi dinle");
      }
      break;
    case "sinema-akimlari":
      await range("#peron-egim", 6);
      assert.match(await text("#peron-yorum"), /tepeleri birbirine yaklaştı/);
      assert.match(await el("#peron-sol").getAttribute("d"), /L100 20/);
      await el("#peron-uzat").check();
      assert.match(await text("#peron-yorum"), /gölge yolcunun ayağına/);
      assert.match(await el("#peron-golge").getAttribute("d"), /L184 149/);
      break;
    case "film-kuramlari":
      assert.equal(await el("#gorus-oda").isVisible(), false);
      await el("#gorus-ac").check();
      assert.match(await text("#gorus-yorum"), /saati görebilir/);
      assert.equal(await el("#gorus-oda").isVisible(), true);
      await el("#gorus-bol").check();
      assert.equal(await el("#gorus-duvar").isVisible(), true);
      assert.match(await text("#gorus-yorum"), /görüşü kesiyor.*saati göremez/);
      break;
    case "senaryo-ve-dramaturji":
      assert.equal(await el("#zarf-vapur").isVisible(), false);
      await el("#zarf-goster").check();
      assert.equal(await el("#zarf-vapur").isVisible(), true);
      assert.match(await text("#zarf-yorum"), /el değiştirmiş olmalı/);
      await el("#zarf-ver").check();
      assert.match(await text("#zarf-yorum"), /son alıcıya/i);
      await el("#zarf-goster").uncheck();
      assert.match(await text("#zarf-yorum"), /cebine mi koydu/);
      break;
    case "sinemada-mizansen":
      await el("#esik-yakin").check();
      assert.match(await text("#esik-yorum"), /çerçevenin dışında/);
      await range("#esik-adim", 2);
      assert.match(await text("#esik-yorum"), /iki adım.*kapı kolu da görünüyor/);
      assert.equal(await el("#esik-plan").getAttribute("viewBox"), "163 21 119 70");
      await el("#esik-yakin").uncheck();
      assert.match(await text("#esik-yorum"), /iki adım.*döşemeyi/);
      break;
    case "sinemada-kurgu-ve-zaman":
      assert.equal(await el("#kurye-erken").isDisabled(), true);
      await el("#kurye-saat").check();
      assert.match(await text("#kurye-yorum"), /17.58’de çakışıyor/);
      await el("#kurye-erken").check();
      assert.match(await text("#kurye-yorum"), /17.55.*17.58.*geriye/);
      assert.equal(await el("#kapi-an").getAttribute("cx"), "38");
      await el("#kurye-saat").uncheck();
      assert.equal(await el("#kurye-an").isVisible(), false);
      await el("#kurye-saat").check();
      await el("#kurye-erken").check();
      break;
    case "sinemada-ses-ve-film-muzigi":
      assert.match(await text("#vurus-yorum"), /12. karede.*14. karede/);
      await el("#vurus-gecikme").check();
      assert.equal(await el("#vurus-bakis").getAttribute("cx"), "244");
      await el("#vurus-muzik").check();
      assert.equal(await el("#vurus-notalar").isVisible(), true);
      assert.match(await text("#vurus-yorum"), /19. karede.*21. karede.*23. karede/);
      await el("#vurus-dinle").click();
      assert.match(await text("#vurus-dinle"), /Durdur/);
      await el("#vurus-dinle").click();
      assert.match(await text("#vurus-durum"), /Durduruldu/);
      if (page.viewportSize().width === 390) {
        await el("#vurus-dinle").click();
        await page.waitForFunction(() => document.querySelector("#vurus-durum").textContent.includes("tamamlandı"), null, {timeout: 8000});
        assert.equal(await el("#tokmak-yuz").getAttribute("transform"), "scale(-1 1)");
        assert.equal(await text("#vurus-dinle"), "Sahneyi dinle");
      }
      break;
    case "sinemada-oyunculuk-yontemleri":
      await range("#zarf-kare", 5);
      assert.match(await text("#zarf-yorum"), /solunda.*gövdeye/);
      await el("#zarf-prova").check();
      assert.match(await text("#zarf-yorum"), /sağında.*uzatıyor/);
      assert.equal(await el("#zarf-yakin").getAttribute("transform"), "translate(305 109)");
      break;
    case "belgesel-ve-deneysel-sinema":
      await el("#vapur-kunye").check();
      assert.match(await text("#vapur-yorum"), /tek kayıt üç kez/);
      await el("#vapur-farkli").check();
      assert.match(await text("#vapur-yorum"), /Üç ayrı sabah.*saat yok/);
      assert.equal(await text("#vapur-f"), "Çarşamba");
      break;
    case "sinema-dili-ve-kurgu":
      assert.match(await text("#kesme-yorum"), /4\. kareyi atladın/);
      await el("#kesme-adim").click();
      assert.match(await text("#kesme-an"), /Yakın plan · 5.*160°/);
      await el("#kesme-ilk").selectOption("3");
      await el("#kesme-adim").click();
      assert.equal(await el("#teker-acisi").getAttribute("transform"), "rotate(80)");
      assert.match(await text("#kesme-yorum"), /iki kez/);
      await el("#kesme-bant").uncheck();
      assert.equal(await el("#serit-bant").isVisible(), false);
      await el("#kesme-ilk").selectOption("4");
      await el("#kesme-bant").check();
      assert.match(await text("#kesme-yorum"), /80°’den 120°/);
      await el("#kesme-hiz").selectOption("2");
      await el("#kesme-oynat").click();
      assert.equal(await text("#kesme-oynat"), "Durdur");
      await el("#kesme-oynat").click();
      assert.equal(await text("#kesme-oynat"), "İzle");
      if (page.viewportSize().width === 390) {
        await el("#kesme-oynat").click();
        await page.waitForFunction(() => document.getElementById("kesme-an").textContent.includes("6. kare"), null, {timeout:5000});
        assert.equal(await text("#kesme-oynat"), "İzle");
      }
      break;
    case "gorsel-sanatlar-ve-kompozisyon":
      assert.match(await text("#fener-sonuc"), /%50 ile tam ortada/);
      assert.ok(await el("#fener-pay").isDisabled());
      await el("#fener-yak").check();
      assert.equal(await el("#fener-parilti").getAttribute("opacity"), "1");
      assert.match(await text("#fener-sonuc"), /%50 .*Fener yandı/);
      await el("#fener-pay").check();
      assert.match(await text("#fener-sonuc"), /%53,3 ile sağ yarıda/);
      await range("#fener-konum", 10);
      assert.match(await text("#fener-sonuc"), /%50 ile tam ortada.*dengeledin/);
      await el("#fener-yak").uncheck();
      assert.match(await text("#fener-sonuc"), /%46 ile sol yarıda/);
      await el("#fener-yak").check();
      await el("#fener-pay").check();
      break;
    case "perspektif-ve-simetri":
      assert.equal(await text("#avlu-uzak"), "24 birim");
      await el("#avlu-plan").check();
      assert.equal(await text("#avlu-uzak"), "48 birim");
      assert.match(await text("#avlu-sonuc"), /48 birim.*Bir karo sağa/);
      await el("#avlu-renk").check();
      assert.match(await text("#avlu-sonuc"), /48 birim.*iki karo/);
      await el("#avlu-plan").uncheck();
      assert.match(await text("#avlu-sonuc"), /48, arka kenar 24 birim.*iki karo/);
      break;
    case "mimarlik-tarihi-ve-yapi":
      assert.match(await text("#kopru-sonuc"), /aşağı doğru 24 kN, dışa doğru 18 kN/);
      await range("#kopru-tepe", 2);
      assert.match(await text("#kopru-sonuc"), /aşağı doğru 24 kN, dışa doğru 36 kN/);
      await el("#kopru-cift").check();
      assert.match(await text("#kopru-sonuc"), /aşağı doğru 48 kN, dışa doğru 72 kN/);
      await range("#kopru-tepe", 3.5);
      assert.match(await text("#kopru-sonuc"), /dışa doğru 41,1 kN/);
      break;
    case "iliskisel-psikanaliz-ve-zihinsellestirme":
      assert.ok(await el("#beklenti-diger").isDisabled());
      await el("#beklenti-arda").check();
      assert.match(await text("#beklenti-yorum"), /Tek kişinin/);
      await el("#beklenti-derya").check();
      assert.match(await text("#beklenti-yorum"), /karşı tarafı/);
      await el("#beklenti-diger").check();
      assert.equal(await text("#beklenti-sol"), "Ben yazacaktım.");
      assert.match(await text("#beklenti-yorum"), /sıranın Derya’da/);
      break;
    case "sistemik-psikoloji-ve-aile-yaklasimlari":
      await el("#yol-hafta").selectOption("iki");
      assert.equal(await el("#yol-araci").isVisible(), false);
      assert.match(await text("#yol-yorum"), /doğrudan Deniz/);
      await el("#yol-gorev").check();
      assert.match(await text("#yol-yorum"), /görevli değildi/);
      await el("#yol-hafta").selectOption("uc");
      assert.ok(await el("#yol-araci").isVisible());
      assert.match(await text("#yol-yorum"), /Can bu hafta duyuru görevlisiydi/);
      break;
    case "freud-ve-klasik-psikanaliz":
      assert.match(await text("#fis-yorum"), /10 dakika geç.*5 dakika erken/);
      await el("#fis-ders").check();
      await el("#fis-dekor").selectOption("cuma");
      assert.equal(await el("#fis-kadran").getAttribute("href"), "#fis-gec");
      assert.match(await text("#fis-yorum"), /İki gün de 17\.50/);
      await el("#fis-dekor").selectOption("persembe");
      assert.match(await text("#fis-yorum"), /açıklanmayan 15 dakika/);
      assert.equal(await text("#fis-sag"), "Çıkış 17.35");
      break;
    case "psikanalizden-ayrilanlar":
      assert.ok(await el("#perde-makine").isDisabled());
      await el("#perde-ac").check();
      assert.match(await text("#perde-yorum"), /Ada kuliste/);
      await el("#perde-makine").check();
      assert.equal(await text("#perde-etiket"), "Motor");
      assert.equal(await el("#perde-oyuncu").isVisible(), false);
      await el("#perde-not").check();
      assert.match(await text("#perde-yorum"), /İpi motor.*Rank’ın/);
      break;
    case "ego-psikolojisi-ve-nesne-iliskileri":
      await range("#kule-an", 14);
      assert.match(await text("#kule-not"), /Halıya 14/);
      await el("#kule-kural").check();
      assert.match(await text("#kule-not"), /bekliyorsun/);
      await range("#kule-an", 18);
      assert.match(await text("#kule-not"), /18.*dört saniye/);
      assert.equal(await el("#kule-blok").getAttribute("y"), "98");
      break;
    case "lacan-fromm-ve-horney":
      await el("#soz-destek").check();
      assert.match(await text("#soz-durum"), /dışarıda.*destekliyor/);
      await el("#soz-izin").check();
      assert.match(await text("#soz-durum"), /herkese açık.*kutuda/);
      await el("#soz-izin").uncheck();
      await el("#soz-uye").check();
      await el("#soz-destek").uncheck();
      assert.match(await text("#soz-durum"), /kutuya ulaştırdı.*başka/);
      assert.equal(await el("#soz-fis").getAttribute("transform"), "translate(282 157)");
      break;
    case "psikopatoloji-ve-psikoterapi-ekolleri":
      await range("#puan-aciklik", 2);
      assert.match(await text("#puan-yorum"), /8 puan.*7 puanı geçti.*1,50/);
      await range("#puan-aciklik", 5);
      assert.match(await text("#puan-oran"), /0,60/);
      await el("#puan-ort").check();
      assert.match(await text("#puan-oran"), /0,20/);
      assert.match(await text("#puan-yorum"), /4, 9, 14.*3, 8, 13/);
      break;
    case "psikiyatri-tarihi-ve-tani-sistemleri":
      await el("#fis-ac").check();
      assert.match(await text("#fis-yorum"), /2 uyuşma.*3’teki mührü/);
      await el("#fis-uyum").check();
      assert.match(await text("#fis-yorum"), /4 uyuşma.*2 ve 3’te yanıldı/);
      assert.equal(await el("#fis-veri rect").count(), 4);
      break;
    case "algi-psikolojisi":
      assert.match(await text("#ayar-yorum"), /%108.*4 puan/);
      await range("#ayar-aralik", 20);
      assert.match(await text("#ayar-yorum"), /%108.*20 puan/);
      assert.match(await text("#ayar-izah"), /%98, %100, %102, %114, %116, %118/);
      const coords = () => el("#ayar-noktalar path").evaluateAll(nodes =>
        nodes.map(n => n.transform.baseVal.getItem(0).matrix.e));
      const pooled = await coords();
      await el("#ayar-baslangic").selectOption("iki");
      assert.deepEqual(await coords(), pooled);
      assert.match(await text("#ayar-yorum"), /%100.*%116/);
      await range("#ayar-aralik", 4);
      assert.match(await text("#ayar-yorum"), /aynı üç değeri/);
      await range("#ayar-aralik", 24);
      assert.match(await text("#ayar-yorum"), /%98.*%118/);
      break;
    case "karar-ve-bilissel-yanliliklar":
      assert.equal(await text("#zarf-sol"), "3.200 puan");
      assert.match(await text("#zarf-sonuc"), /Sağda 3.000 puan kesin/);
      await range("#zarf-sayi", 1);
      assert.match(await text("#zarf-sonuc"), /800 puan, sağda 750 puan.*garantisini kaldırır/);
      await el("#zarf-hedef").selectOption("3000");
      assert.match(await text("#zarf-sonuc"), /4 \/ 20, sağda 5 \/ 20/);
      assert.equal(await el("#zarf-isaret").getAttribute("x"), "198");
      await el("#zarf-hedef").selectOption("3500");
      assert.match(await text("#zarf-sonuc"), /4 \/ 20, sağda 0 \/ 20/);
      await range("#zarf-sayi", 0);
      assert.equal(await el("#zarf-isaret").getAttribute("display"), "none");
      await range("#zarf-sayi", 3);
      break;
    case "bilinc-kuramlari":
      assert.match(await text("#esik-sonuc"), /2 \/ 4 doğru.*13 \/ 16/);
      await range("#esik-k", 3);
      assert.match(await text("#esik-sonuc"), /5 \/ 8 doğru.*13 \/ 16/);
      await el("#esik-ters").check();
      assert.match(await text("#esik-sonuc"), /8 \/ 8 doğru/);
      await range("#esik-k", 5);
      assert.match(await text("#esik-sonuc"), /kayıt yok.*Oran hesaplanamaz/);
      await el("#esik-ters").uncheck();
      assert.match(await text("#esik-sonuc"), /13 \/ 16 doğru/);
      await range("#esik-k", 3);
      break;
    case "psikometri-ve-olcme":
      assert.equal(await el("#norm-gruplar circle").count(), 32);
      assert.equal(await text("#norm-t-1"), "T = 45");
      await el("#norm-yay").check();
      assert.match(await text("#norm-sonuc"), /T = 47,5.*−0,25/);
      await range("#norm-orta", 39);
      assert.match(await text("#norm-sonuc"), /T = 50.*tam ortalamada/);
      await el("#norm-yay").uncheck();
      assert.equal(await text("#norm-t-1"), "T = 50");
      await range("#norm-orta", 30);
      assert.equal(await text("#norm-t-1"), await text("#norm-t-0"));
      await range("#norm-orta", 48);
      assert.equal(await text("#norm-t-1"), "T = 35");
      break;
    case "biyomekanik-ve-eklem-kaldiraci":
      await range("#moment-aci", 30);
      assert.match(await text("#moment-sonuc"), /15 cm.*3 N·m.*Hedefe ulaştın/);
      await el("#moment-yer").selectOption("15");
      assert.match(await text("#moment-sonuc"), /7,5 cm.*1,5 N·m/);
      await range("#moment-aci", 90);
      assert.match(await text("#moment-sonuc"), /15 cm.*3 N·m.*Hedefe ulaştın/);
      await el("#moment-yer").selectOption("10");
      assert.match(await text("#moment-sonuc"), /10 cm.*2 N·m.*aşamaz/);
      await range("#moment-aci", 0);
      assert.match(await text("#moment-sonuc"), /0 cm.*0 N·m/);
      break;
    case "paleontoloji-ve-fosil-kaydi":
      assert.match(await text("#kul-sonuc"), /batıda 4\. katmanda, doğuda 4\./);
      await range("#kul-sayi", 2);
      assert.match(await text("#kul-sonuc"), /doğuda 2\. katmanda.*daha eski/);
      assert.equal(await el("#kul-genc").getAttribute("y"), "126");
      await el("#kul-esle").check();
      assert.equal(await el("#kul-esleme").getAttribute("visibility"), "visible");
      assert.match(await text("#kul-sonuc"), /10 ile 14 milyon yıl/);
      await range("#kul-sayi", 3);
      assert.match(await text("#kul-sonuc"), /doğuda 1\. katmanda.*10 ile 14/);
      break;
    case "tibbi-goruntuleme-fizigi":
      assert.match(await text("#yanki-sonuc"), /duvara ulaştı.*henüz yankı almadı/);
      await el("#yanki-bul").press("Enter");
      assert.match(await text("#yanki-sonuc"), /40 µs.*30,8 mm.*çakışıyor/);
      await el("#yanki-hiz").selectOption("1400");
      assert.equal(await el("#yanki-ekran").getAttribute("visibility"), "hidden");
      await range("#yanki-sure", 44);
      assert.match(await text("#yanki-sonuc"), /44 µs.*33,88 mm.*3,08 mm fazla derinde/);
      await el("#yanki-hiz").selectOption("1600");
      await el("#yanki-bul").press("Enter");
      assert.match(await text("#yanki-sonuc"), /38,5 µs.*29,65 mm.*fazla yakında/);
      break;
    case "farmakokinetik":
      await el('#iz-atolyesi [data-time="2"]').click();
      assert.match(await text("#iz-sonuc"), /Solda 8, sağda 4 birim/);
      assert.equal(await el("#iz-16").getAttribute("height"), "16");
      await el("#iz-pay").check();
      assert.equal(await el("#iz-16").getAttribute("height"), "32");
      assert.equal(await el("#iz-16-esik").getAttribute("transform"), "translate(0 -16)");
      assert.match(await text("#iz-sonuc"), /%12,5, sağda %25/);
      await el("#iz-pay").uncheck();
      await range("#iz-sure", 3);
      assert.match(await text("#iz-sonuc"), /Soldaki iz de dört birime ulaştı/);
      break;
    case "epidemiyoloji-ve-klinik-arastirma":
      assert.match(await text("#iz-sonuc"), /12,5 yüzde puanlık fark/);
      await el('#iz-atolyesi [data-count="4"]').click();
      assert.equal(await el("#iz-b-bant").getAttribute("width"), "148");
      await range("#iz-sayi", 8);
      assert.match(await text("#iz-sonuc"), /A’da %75, B’de %25/);
      await el("#iz-esit").check();
      assert.match(await text("#iz-sonuc"), /A’da %50, B’de %50/);
      assert.equal(await el("#iz-a-dizi circle").count(), 16);
      break;
    case "bagisiklik-ve-mikrobiyoloji":
      assert.equal(await el("#bellek-a use").count(), 10);
      await el("#bellek-sec").selectOption("baklava");
      assert.match(await text("#bellek-yanit"), /3, baklava grubunda 1 simge/);
      await range("#bellek-an", 2);
      assert.equal(await el("#bellek-b use").count(), 7);
      assert.match(await text("#bellek-yanit"), /birincil yanıttı/);
      await el("#bellek-sec").selectOption("yok");
      assert.equal(await el("#bellek-yeni").getAttribute("display"), "none");
      assert.equal(await el("#bellek-a circle").count(), 3);
      break;
    case "gen-muhendisligi":
      assert.match(await text("#yaprak-yorum"), /42 mm.*50 mm/);
      await el("#yaprak-sira").selectOption("bilgi");
      assert.match(await text("#yaprak-yorum"), /bir.*üç/);
      await el("#yaprak-sira").selectOption("isik");
      assert.match(await text("#yaprak-yorum"), /38 mm.*54 mm/);
      assert.equal(await el("#yaprak-dizisi > g").count(), 8);
      assert.equal(await el("#yaprak-dizisi > g").nth(4).getAttribute("transform"), "translate(285 111)");
      break;
    case "biyoinformatik-ve-dizi-hizalama":
      for (const slot of [2, 3, 4]) {
        await range("#boncuk-yer", slot);
        assert.match(await text("#boncuk-yorum"), /5 eşleşme · 8 puan/);
      }
      await el("#boncuk-deseni").check();
      for (const slot of [2, 4, 3]) {
        await range("#boncuk-yer", slot);
        assert.match(await text("#boncuk-yorum"), slot === 3 ? /5 eşleşme · 8 puan/ : /4 eşleşme · 5 puan/);
      }
      break;
    case "populasyon-genetigi":
      assert.match(await text("#cift-yorum"), /%50.*0 Aa.*4 Aa/);
      await range("#cift-takas", 2);
      assert.match(await text("#cift-sayim"), /2 AA.*4 Aa.*2 aa/);
      await range("#cift-takas", 4);
      assert.equal(await el("#cift-kartlar circle").count(), 8);
      await el("#cift-az").check();
      assert.equal(await el("#cift-kartlar circle").count(), 4);
      assert.match(await text("#cift-yorum"), /%25.*4 Aa.*3 Aa/);
      await range("#cift-takas", 1);
      assert.match(await text("#cift-sayim"), /1 AA.*2 Aa.*5 aa/);
      break;
    case "hucre-biyolojisi":
      assert.match(await text("#iz-sonuc"), /4\. katta 64 küçük küpün 40 tanesi.*368.*32 birimkare/);
      await el('[data-split="0"]').click();
      assert.equal(await el("#iz-hucreler rect").count(), 36);
      assert.match(await text("#iz-sonuc"), /28 tanesi.*296.*24 birimkare/);
      await el("#iz-ust").check();
      assert.match(await text("#iz-sonuc"), /64 tanesi.*368.*32 birimkare/);
      assert.equal(await el("#iz-hucreler path").count(), 36);
      await range("#iz-kat", 3);
      assert.match(await text("#iz-sonuc"), /28 tanesi.*368/);
      await el("#iz-on").check();
      assert.match(await text("#iz-sonuc"), /40 tanesi.*416.*40 birimkare/);
      await el('[data-split="3"]').click();
      assert.match(await text("#iz-sonuc"), /48 tanesi.*448.*48 birimkare/);
      assert.equal(await el("#iz-hucreler rect").count(), 16);
      await range("#iz-kat", 8);
      assert.equal(await el("#iz-hucreler circle").count(), 64);
      break;
    case "fotosentez-solunum":
      assert.match(await text("#yaprak-sonuc"), /10 saat aydınlık.*60 birim.*12 birim O₂ verdi/);
      assert.equal(await el("#yaprak-saatler path").count(), 24);
      await range("#yaprak-sure", 8);
      assert.equal(await text("#yaprak-net"), "Net 0");
      await el("#yaprak-hiz").selectOption("4");
      assert.match(await text("#yaprak-sonuc"), /32 birim.*16 birim O₂ aldı/);
      await range("#yaprak-sure", 12);
      assert.equal(await text("#yaprak-net"), "Net 0");
      await el("#yaprak-hiz").selectOption("1");
      await range("#yaprak-sure", 24);
      assert.match(await text("#yaprak-sonuc"), /24 birim O₂ aldı.*tüketim üretimi aşıyor/);
      await range("#yaprak-sure", 0);
      assert.equal(await text("#yaprak-net"), "Net −48");
      assert.equal(await el("#yaprak-brut").getAttribute("width"), "0");
      break;
    case "gen-ifadesi-ve-molekuler-biyoloji":
      assert.equal(await el("#urun-sayim circle").count(), 12);
      assert.equal(await el("#urun-sayim text").count(), 0);
      await el("#urun-iz").check();
      assert.match(await text("#urun-sonuc"), /6 molekül kayboldu.*12 farklı molekül/);
      assert.deepEqual(await el("#urun-sayim text").allTextContents(), Array.from({ length: 12 }, (_, i) => String(i + 1)));
      await range("#urun-kare", 2);
      assert.equal(await el("#urun-sayim path").count(), 2);
      assert.match(await text("#urun-sonuc"), /4 molekül kaldı.*8 farklı molekül/);
      await range("#urun-kare", 1);
      assert.equal(await text("#urun-a"), await text("#urun-b"));
      assert.equal(await el("#urun-sayim circle").count(), 12);
      await el("#urun-iz").uncheck();
      assert.equal(await el("#urun-sayim text").count(), 0);
      break;
    case "veri-ve-ornekleme":
      assert.match(await text("#eksik-yorum"), /22, 26, 30.*17 yanıtın ortalaması 16,1 dakika/);
      await el("#eksik-pay").check();
      assert.match(await text("#eksik-yorum"), /17,6 dakika.*32 yerine 26/);
      await el("#eksik-yon").check();
      assert.match(await text("#eksik-yorum"), /34, 38, 42.*21,2 dakika.*32 yerine 38/);
      await el("#eksik-pay").uncheck();
      assert.match(await text("#eksik-yorum"), /17 yanıtın ortalaması 18,2 dakika/);
      await range("#eksik-sayi", 6);
      assert.match(await text("#eksik-yorum"), /14 yanıtın ortalaması 14 dakika/);
      await el("#eksik-pay").check();
      assert.equal(await el("#eksik-ok").getAttribute("visibility"), "hidden");
      assert.match(await text("#eksik-yorum"), /hesaplayamayız/);
      await range("#eksik-sayi", 0);
      assert.equal(await el("#eksik-ok").getAttribute("visibility"), "visible");
      assert.equal(await text("#eksik-deger"), "19,4");
      await range("#eksik-sayi", 3);
      break;
    case "ayrik-olasilik-dagilimlari":
      assert.equal(await el("#sira-kartlar > g").count(), 16);
      assert.match(await text("#sira-toplam"), /6 kart · 96 \/ 256 · %37,5/);
      await el("#sira-kural").selectOption("ilk");
      assert.match(await text("#sira-toplam"), /4 kart · 64 \/ 256 · %25/);
      await el("#sira-para").check();
      assert.match(await text("#sira-toplam"), /4 kart · 48 \/ 256 · %18,75/);
      assert.equal(await el("#sira-oran").getAttribute("width"), "60");
      await el("#sira-kural").selectOption("az");
      assert.match(await text("#sira-toplam"), /11 kart · 243 \/ 256 · %94,92/);
      await el("#sira-kural").selectOption("tam");
      assert.match(await text("#sira-toplam"), /6 kart · 54 \/ 256 · %21,09/);
      break;
    case "bayes-olasilik":
      assert.match(await text("#dugme-sonuc"), /8 kusurlu ve 9 sağlam.*17 uyarı.*%47,1/);
      await el("#dugme-soru-sec").selectOption("kusur");
      assert.match(await text("#dugme-oran"), /8 \/ \(8 \+ 2\) = %80/);
      await range("#dugme-adet", 20);
      assert.equal(await el("#dugme-tablosu path").count(), 20);
      assert.equal(await el("#dugme-tablosu circle").count(), 80);
      await el("#dugme-soru-sec").selectOption("uyari");
      assert.match(await text("#dugme-sonuc"), /16 kusurlu ve 8 sağlam.*%66,7/);
      await el("#dugme-yanlis").check();
      assert.match(await text("#dugme-sonuc"), /16 kusurlu ve 16 sağlam.*%50/);
      await range("#dugme-adet", 30);
      assert.match(await text("#dugme-sonuc"), /24 kusurlu ve 14 sağlam.*%63,2/);
      break;
    case "hipotez-testi-ve-guven-araligi":
      assert.match(await text("#aralik-sonuc"), /50,2 ile 54,12.*dışarıda.*reddediyoruz/);
      await el("#aralik-genis").check();
      assert.match(await text("#aralik-sonuc"), /49,584 ile 54,736.*içeride.*reddedemiyoruz/);
      await el("#aralik-n").selectOption("400");
      assert.match(await text("#aralik-sonuc"), /hata 0,5 mm.*50,872 ile 53,448.*dışarıda/);
      await el("#aralik-genis").uncheck();
      await el("#aralik-n").selectOption("25");
      assert.match(await text("#aralik-sonuc"), /hata 2 mm.*48,24 ile 56,08.*içeride/);
      break;
    case "regresyon-ve-korelasyon":
      assert.match(await text("#besinci-egim"), /eğim +1/);
      await range("#besinci-y", 0);
      assert.match(await text("#besinci-egim"), /eğim +0/);
      assert.match(await text("#besinci-sonuc"), /değer 2.*Artık -2.*yatay/);
      await el("#besinci-cikar").check();
      assert.match(await text("#besinci-sonuc"), /değer 5.*hatası -5/);
      assert.equal(await el("#besinci-artik path").count(), 4);
      await range("#besinci-y", 10);
      await el("#besinci-cikar").uncheck();
      assert.match(await text("#besinci-egim"), /eğim +2/);
      assert.match(await text("#besinci-sonuc"), /değer 8.*Artık 2/);
      break;
    case "kombinatorik-ve-sayma":
      assert.match(await text("#karo-sayim"), /12 farklı çift.*0 ikiz.*12 pano/);
      await el("#karo-sira").uncheck();
      assert.match(await text("#karo-sayim"), /6 farklı çift.*0 ikiz.*6 pano/);
      await el("#karo-tekrar").check();
      assert.match(await text("#karo-sayim"), /6 farklı çift.*4 ikiz.*10 pano/);
      assert.equal(await el("#karo-izgara > g").evaluateAll(tiles => tiles.filter(tile => tile.style.opacity === "1").length), 10);
      await el("#karo-sira").check();
      assert.match(await text("#karo-sayim"), /12 farklı çift.*4 ikiz.*16 pano/);
      break;
    case "normal-dagilim":
      assert.match(await text("#olcum-yorum"), /Standart hata 2 mm.*%38,29.*%68,27/);
      await el("#olcum-adet").selectOption("16");
      assert.match(await text("#olcum-alan"), /%95,45/);
      await el("#olcum-kayma").check();
      assert.match(await text("#olcum-yorum"), /54 mm.*1 mm.*%24,17.*%2,28/);
      await el("#olcum-adet").selectOption("4");
      assert.match(await text("#olcum-alan"), /%15,73/);
      await el("#olcum-adet").selectOption("1");
      assert.equal(await el("#olcum-egri").getAttribute("d"), await el("#olcum-tek").getAttribute("d"));
      break;
    case "rastgele-yuruyus": {
      for (const [rule,counts] of [["son",[0,8,0,6]],["ilk",[0,8,0,2]],["ugra",[0,8,8,10]]]) {
        await el("#yollar-kural").selectOption(rule);
        for (let step = 1; step <= 4; step++) {
          await range("#yollar-an", step);
          assert.ok((await text("#yollar-toplam")).startsWith(counts[step-1]+" / 16 kart"));
          assert.equal(await el('#yollar-kart rect[stroke="#75e5cf"]').count(), counts[step-1]);
        }
      }
      break;
    }
    case "kuyruk-kurami-ve-benzetim":
      assert.match(await text("#alti-yorum"), /12\. dakikada.*kişi başına 0 dakika/);
      await el("#alti-grup").selectOption("3");
      assert.match(await text("#alti-yorum"), /12\. dakikada.*12 dakika, kişi başına 2 dakika/);
      await el("#alti-grup").selectOption("6");
      assert.match(await text("#alti-yorum"), /12\. dakikada.*30 dakika, kişi başına 5 dakika/);
      await range("#alti-islem", 1);
      assert.match(await text("#alti-yorum"), /6\. dakikada.*kişi başına 2,5 dakika/);
      await range("#alti-islem", 3);
      assert.match(await text("#alti-yorum"), /18\. dakikada.*kişi başına 7,5 dakika/);
      break;
    case "kalite-kontrol-ve-istatistiksel-surec-kontrolu":
      for (const tolerance of [4, 8]) {
        await el("#sinir-tolerans").selectOption(String(tolerance));
        for (const deviation of [-9, -8, -7, -6, -5, 0, 4, 5, 6, 7, 8, 9]) {
          await range("#sinir-sapma", deviation);
          assert.equal(await text("#sinir-sinyal"), Math.abs(deviation) > 6 ? "Sinyal var" : "Sinyal yok");
          assert.equal(await text("#sinir-kabul"), Math.abs(deviation) > tolerance ? "Uygun değil" : "Uygun");
        }
      }
      break;
    case "yoneylem-arastirmasi":
      assert.match(await text("#boya-yorum"), /13 birim.*En iyi/);
      await el("#boya-getiri").selectOption("3,2");
      await range("#boya-mavi", 4);
      assert.match(await text("#boya-yorum"), /14 birim.*En iyi/);
      await el("#boya-getiri").selectOption("2,2");
      assert.match(await text("#boya-yorum"), /10 birim.*3 plan/);
      await range("#boya-sure", 6);
      assert.match(await text("#boya-yorum"), /12 birim.*2 plan/);
      await range("#boya-sure", 8);
      assert.match(await text("#boya-yorum"), /14 birim.*katkısı sıfır/);
      assert.match(await text("#boya-vardiya"), /4 mavi, 3 yeşil, 1 boş/);
      break;
    case "uretim-planlama-ve-endustri-muhendisligi":
      for (const rate of [1, 2, 4, 8]) {
        await el("#parti-sefer").selectOption(String(rate));
        for (const size of [4, 8, 16, 32]) {
          await el("#parti-miktar").selectOption(String(size));
          assert.equal(await el("#parti-raflar circle").count(), 32 / size);
          assert.ok((await text("#parti-yorum")).includes("Toplam " + (32 * rate / size + size) + " ₺"));
        }
      }
      await el("#parti-sefer").selectOption("4");
      for (const size of ["8", "16"]) {
        await el("#parti-miktar").selectOption(size);
        assert.match(await text("#parti-yorum"), /Toplam 24 ₺.*Aynı en düşük/);
      }
      break;
    case "aritmetik-ve-sayilar": {
      for (const n of [10, 12, 14, 15]) {
        await el("#damga-alt").selectOption(String(n));
        const divisors = Array.from({ length: n }, (_, i) => i + 1).filter(d => !(18 % d) && !(n % d));
        for (let d = 1; d <= 9; d++) {
          await range("#damga-en", d);
          const output = await text("#damga-sonuc");
          assert.ok(output.includes("Ortak bölenler " + divisors.join(", ") + "."));
          assert.equal(output.includes("En geniş ortak"), d === divisors.at(-1));
          assert.equal(output.includes("Artan uç"), !divisors.includes(d));
          assert.equal(await el("#damga-izleri rect[rx]").count(), Math.floor(18/d) + Math.floor(n/d));
          assert.equal(await el("#damga-izleri rect:not([rx])").count(), +(18 % d !== 0) + +(n % d !== 0));
        }
      }
      await el("#damga-alt").selectOption("10");
      await range("#damga-en", 7);
      await el("#damga-en").press("ArrowRight");
      assert.match(await text("#damga-sonuc"), /18 = 2 × 8 \+ 2 ve 10 = 1 × 8 \+ 2/);
      break;
    }
    case "cebirin-temelleri": {
      for (const n of [2, 3, 4, 5]) {
        await range("#kok-katsayi", n);
        for (const [step, expected] of [["cikar", [0, n]], ["bol", [n]], ["kare", [-n, 0, n]], ["sifir", Array.from({ length: 11 }, (_, i) => i - 5)]]) {
          await el("#kok-adim").selectOption(step);
          const grid = await el("#kok-iz > g").evaluateAll(rows => rows.map(row => [...row.querySelectorAll("circle")].map(c => +c.getAttribute("r") > 4)));
          assert.deepEqual(grid.flatMap(([on], i) => on ? [i - 5] : []), [0, n]);
          assert.deepEqual(grid.flatMap(([, on], i) => on ? [i - 5] : []), expected);
          assert.match(await text("#kok-sonuc"), { cikar: /kaldı/, bol: /Sıfır kayboldu/, kare: /eklendi/, sifir: /her gerçek sayı/ }[step]);
        }
      }
      await el("#kok-adim").selectOption("kare");
      await el("#kok-katsayi").press("ArrowLeft");
      assert.equal(await text("#kok-son"), "x⁴ = 16x²");
      assert.match(await text("#kok-sonuc"), /−4 eklendi.*256/);
      break;
    }
    case "geometrinin-temelleri": {
      for (const k of [1, 2, 3]) {
        await el("#cerceve-kat").selectOption(String(k));
        for (let shift = 0; shift <= 4; shift++) {
          await range("#cerceve-kayma", shift);
          const area = 12*k*k, border = (8 + 2*Math.sqrt(9+shift**2))*k;
          const measured = await text("#cerceve-olcu");
          assert.ok(measured.startsWith("Alan " + area + " m²"));
          assert.ok(measured.endsWith(border.toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " m"));
          assert.equal(await el('#cerceve-sekil path[stroke="#adf5ed"]').count(), k*k);
        }
      }
      await el("#cerceve-kat").selectOption("2");
      assert.equal(await text("#cerceve-olcu"), "Alan 48 m² · Çevre 36 m");
      await el("#cerceve-kayma").press("Home");
      assert.equal(await text("#cerceve-olcu"), "Alan 48 m² · Çevre 28 m");
      await el("#cerceve-kayma").press("End");
      break;
    }
    case "us-ve-logaritma": {
      const posters = () => el("#baski-desteler rect").evaluateAll(rs =>
        rs.reduce((n, r) => n + Number(r.getAttribute("width")) / 14, 0));
      for (let start = 1; start <= 4; start++) {
        await range("#baski-ilk", start);
        let count = start;
        for (let turn = 0; turn <= 5; turn++, count *= 2) {
          await range("#baski-tur", turn);
          assert.equal(await posters(), count);
          assert.ok((await text("#baski-sonuc")).includes(count + " afiş var."));
        }
      }
      await el("#baski-tam").check();
      assert.match(await text("#baski-sonuc"), /Tam 24 mümkün değil.*16 afişten.*32 afişe/);
      await range("#baski-ilk", 3);
      assert.match(await text("#baski-sonuc"), /3\. turda durmalıydın/);
      await range("#baski-tur", 3);
      assert.match(await text("#baski-sonuc"), /Sayı tam 24 oldu.*8 = 2³/);
      break;
    }
    case "limit-ve-sureklilik": {
      for (const jump of [1, 0]) {
        await el("#kare-kural").selectOption(String(jump));
        for (const [i, h] of [1, 0.5, 0.25, 0.1, 0.01].entries()) {
          await range("#kare-adim", i);
          const a = await text("#kare-sol"), b = await text("#kare-sag");
          assert.equal(Number(a.replace(",", ".")), 3 - h);
          assert.equal(Number(b.replace(",", ".")), 3 + jump + h);
        }
        for (const center of ["", "3.5", "4", "3"]) {
          await el("#kare-merkez").selectOption(center);
          assert.equal(await text("#kare-sol"), "2,99");
          assert.equal(await text("#kare-sag"), jump ? "4,01" : "3,01");
          assert.match(await text("#kare-sonuc"), jump ? /fark 1,02.*sıçramayı/ :
            center === "3" ? /fark 0,02.*hareket sürekli/ : /fark 0,02.*delik kapanır/);
        }
      }
      await range("#kare-adim", 1);
      break;
    }
    case "fonksiyon-grafigi": {
      const curve = () => el("#raptiye-yeni").getAttribute("d");
      const before = await curve();
      assert.match(await text("#raptiye-sonuc"), /raptiye \(3, 0\).*Kökler 1 ve 3/);
      await el("#raptiye-yansit").check();
      assert.equal(await curve(), before);
      assert.match(await text("#raptiye-sonuc"), /raptiye \(1, 0\).*Kökler 1 ve 3/);
      await el("#raptiye-dar").check();
      assert.notEqual(await curve(), before);
      assert.match(await text("#raptiye-sonuc"), /Kökler 1,5 ve 2,5/);
      for (const h of [-2, 0, 2]) {
        await range("#raptiye-h", h);
        assert.equal(await el("#raptiye-sari").getAttribute("cx"), String(168 + 30 * (h - 0.5)));
        for (const k of [2, 0, -2, -1]) {
          await range("#raptiye-k", k);
          assert.equal(await el("#raptiye-kokler circle").count(), k > 0 ? 0 : k === 0 ? 1 : 2);
          assert.equal(await el("#raptiye-tepe").getAttribute("cy"), String(176 - 30 * k));
        }
      }
      break;
    }
    case "pisagor": {
      for (const d of [2, 3, 4, 4.5, 5, 5.5, 6]) {
        await range("#cita-aralik", d);
        const [x, y] = await el("#cita-oynar").evaluate(p => [p.cx.baseVal.value, p.cy.baseVal.value]);
        assert.ok(Math.abs(Math.hypot(x - 146, y - 142) / 32 - 4) < 1e-5);
        assert.ok(Math.abs(Math.hypot(x - 242, y - 142) / 32 - d) < 1e-5);
        assert.equal(await text("#cita-kare"), (d * d).toLocaleString("tr-TR"));
        assert.ok((await text("#cita-yorum")).includes(d === 5 ? "90°" : d < 5 ? "dar" : "geniş"));
      }
      await range("#cita-aralik", 5);
      for (const [a, area] of [[60, 13], [120, 37], [90, 25]]) {
        await el('[data-kpreset="g' + a + '"]').click();
        await page.waitForFunction(n => parseFloat(document.querySelector("#kC2").textContent) === n, area);
        assert.equal((await text("#kAd")).includes("Hipotenüs"), a === 90);
      }
      break;
    }
    case "birim-cember": {
      for (const side of [false, true]) {
        await el("#kabin-sol").setChecked(side);
        for (const h of [2, 7, 12, 17, 18, 22]) {
          await range("#kabin-metre", h);
          const [x, y] = await el("#kabin-diger").evaluate(n => [n.cx.baseVal.value, n.cy.baseVal.value]);
          assert.ok(Math.abs(Math.hypot(x - 139, y - 123) - 95) < 1e-4);
          assert.equal(123 - y, (h - 12) * 9.5);
          assert.equal((await text("#kabin-yorum")).includes("birleşti"), h === 2 || h === 22);
          if (h === 17) assert.equal(await text("#kabin-aci"), side ? "150°" : "30°");
          if (h === 18) assert.equal(await text("#kabin-cos"), side ? "x = -0,8" : "x = 0,8");
        }
      }
      await range("#kabin-metre", 17);
      await el('[data-deg="90"]').click();
      await page.waitForFunction(() => document.querySelector("#aTan").textContent === "tanımsız");
      await el('[data-deg="30"]').click();
      await el("#aPlus90").click();
      await page.waitForFunction(() => document.querySelector("#aP90").textContent.includes("0.866025"));
      break;
    }
    case "konik-kesitler": {
      for (const d of [0, 6, 12, 14, 16, 18, 20, 22, 12]) {
        await range("#ip-mesafe", d);
        assert.equal(await el("#ip-kalem").isDisabled(), d > 20);
        if (d > 20) {
          assert.match(await text("#ip-yorum"), /2 cm açık/);
          continue;
        }
        assert.equal(await text("#ip-boy"), Math.sqrt(100 - d*d/4).toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " cm");
        for (const u of [0, 60, 180, 270, 90]) {
          await range("#ip-kalem", u);
          const [left, right, y] = await el("#ip-uc").evaluate(p => [
            ...["ip-bir", "ip-iki"].map(id => Math.hypot(p.cx.baseVal.value - document.getElementById(id).cx.baseVal.value, p.cy.baseVal.value - 109) / 9.4),
            p.cy.baseVal.value
          ]);
          assert.ok(Math.abs(left + right - 20) < 1e-4);
          if (d === 20) assert.equal(y, 109);
          if (d === 0) assert.ok(Math.abs(left - 10) < 1e-4);
        }
      }
      for (const [preset, type] of [["cember", "çember"], ["parabol", "parabol"], ["hiperbol", "hiperbol"], ["elips", "elips"]]) {
        await el('[data-preset-a="' + preset + '"]').click();
        await page.waitForFunction(v => document.querySelector("#aKind").textContent === v, type);
      }
      break;
    }
    case "ispat-yontemleri":
      await el("#kose-renk").check();
      await el("#kose-tas").check();
      for (const n of [4,6,8]) for (const choice of ["alt","ust"]) {
        await el("#kose-boy").selectOption(String(n));
        await el("#kose-sec").selectOption(choice);
        const cover = await el("#kose-iz [data-domino]").evaluateAll(items =>
          items.map(t => t.dataset.domino.split(",").map(Number)));
        const occupied = new Set([0, choice === "alt" ? n*n-1 : n-1]);
        for (const [r,c] of cover) {
          assert.ok(r >= 0 && r < n && c >= 0 && c+1 < n);
          for (const pos of [r*n+c,r*n+c+1]) {
            assert.ok(!occupied.has(pos));
            occupied.add(pos);
          }
        }
        const free = Array.from({length:n*n},(_,i)=>i).filter(i=>!occupied.has(i));
        assert.equal(free.length,choice === "alt" ? 2 : 0);
        assert.ok(free.every(i=>(Math.floor(i/n)+i%n)%2===1));
        assert.match(await text("#kose-yorum"),choice === "alt" ? /en az iki noktalı kare/ : /Tüm kareler kapandı/);
      }
      await el("#kose-sec").selectOption("alt");
      break;
    case "kumeler-bagintilar-ve-fonksiyonlar": {
      await el("#raf-ters").check();
      const valid = await page.evaluate(() => {
        const ok = [];
        for (const a of [1,2,3]) for (const b of [1,2,3]) for (const c of [1,2,3]) {
          const shelves = [a,b,c];
          ["a","b","c"].forEach((letter,i)=>document.getElementById("raf-"+letter).value=shelves[i]);
          document.getElementById("raf-c").dispatchEvent(new Event("input",{bubbles:true}));
          if (document.getElementById("raf-yorum").textContent.includes("Tersi de fonksiyon")) ok.push(shelves.join(""));
        }
        return ok;
      });
      assert.deepEqual(valid, ["123","132","213","231","312","321"]);
      await el("#raf-a").selectOption("1");
      assert.match(await text("#raf-yorum"),/fonksiyon olamaz.*B ve C.*2. raf boş/);
      await el("#raf-b").selectOption("2");
      assert.match(await text("#raf-yorum"),/Tersi de fonksiyon.*1 → A.*2 → B.*3 → C/);
      await el("#raf-c").selectOption("1");
      await el("#raf-ters").uncheck();
      assert.match(await text("#raf-yorum"),/bir fonksiyon.*bire bir de örten de değil/);
      break;
    }
    case "vektorler":
      for (const water of [3,-3,0,6]) {
        await el("#dumen-su").selectOption(String(water));
        for (const x of [-4,-3,0,3,4]) {
          await range("#dumen-pay",x);
          const result = await text("#dumen-yorum");
          const time = {0:20,3:25,4:100/3}[Math.abs(x)];
          const fmt = n => n.toLocaleString("tr-TR",{maximumFractionDigits:1});
          assert.ok(result.includes("Geçiş "+fmt(time)+" s"));
          if (x + water === 0) assert.match(result,/Tam iskeleye/);
          else assert.ok(result.includes(fmt(Math.abs(x+water)*time)+" m "+(x+water<0?"solunda":"sağında")));
          assert.equal(result.includes("sıfırlayamazsın"),water===6);
        }
      }
      await el("#dumen-su").selectOption("3");
      await range("#dumen-pay",-3);
      assert.match(await text("#dumen-yorum"),/25 s.*iskeleye.*5 s daha/);
      break;
    case "turkcenin-ses-yapisi": {
      for (const [root, single, plural] of [
        ["park", "tan", "lardan"], ["köşk", "ten", "lerden"],
        ["orman", "dan", "lardan"], ["ev", "den", "lerden"]
      ]) {
        await el("#ses-iz-yer").selectOption(root);
        for (const many of [false, true]) {
          await el("#ses-iz-cok").setChecked(many);
          const result = root + (many ? plural : single);
          const stem = result.slice(0, -3);
          assert.ok((await text("#ses-iz-yorum")).startsWith(result + " = " + stem + " + " + result.slice(-3)));
          assert.equal(await text("#ses-iz-son"), stem.at(-1));
          assert.equal(await text("#ses-iz-unlu"), stem.match(/[aeıioöuü]/g).at(-1));
          assert.equal(await text("#ses-iz-ilk"), result.at(-3));
          assert.equal(await text("#ses-iz-orta"), result.at(-2));
        }
      }
      break;
    }
    case "turkce-dilbilgisinin-temelleri": {
      for (const [place, ...forms] of [
        ["raf", "rafta", "rafa", "raftan"], ["dolap", "dolapta", "dolaba", "dolaptan"],
        ["masa", "masada", "masaya", "masadan"]
      ]) {
        await el("#atlas-yer").selectOption(place);
        for (const [i, action] of ["dur", "koy", "al"].entries()) {
          await el("#atlas-eylem").selectOption(action);
          const note = await text("#atlas-yorum");
          assert.ok(note.startsWith((i ? "Atlası " : "Atlas ") + forms[i] + [" duruyor.", " koydum.", " aldım."][i]));
          assert.ok(note.includes(i ? "belirtili nesne" : "öznesi"));
          assert.equal(await text("#atlas-soru"), ["Nerede?", "Nereye?", "Nereden?"][i]);
          assert.equal((await text("#atlas-govde")) + (await text("#atlas-ek")), forms[i]);
          assert.equal(await el("#atlas-" + place).getAttribute("visibility"), "visible");
          assert.equal(!!(await el("#atlas-yol").getAttribute("d")), !!i);
        }
      }
      break;
    }
    case "sozdizimi-ve-dilbilgisi": {
      for (const focus of ["adam", "kedi"]) {
        await el("#yasli-obek").selectOption(focus);
        for (const clue of ["yok", "adam", "kedi"]) {
          await el("#yasli-tanik").selectOption(clue);
          const note = await text("#yasli-yorum");
          assert.ok(note.startsWith(focus === "adam" ? "[yaşlı adamın] kedisi" : "yaşlı [adamın kedisi]"));
          assert.ok(note.includes(clue === "yok" ? "iki okuma" : focus === clue ? "destekliyor" : "çelişiyor"));
          assert.equal(await el("#yasli-halka").getAttribute("cx"), focus === "adam" ? "92" : "237");
          assert.equal(await text("#yasli-okuma"), "Yaşlı olan " + focus + ".");
          assert.equal(await el("#yasli-ic").getAttribute("d"), focus === "adam" ? "M48 66V43H159V66" : "M159 66V43H273V66");
        }
      }
      break;
    }
    case "anlambilim-ve-edimbilim": {
      await el("#film-ay").selectOption("İkisi de");
      assert.match(await text("#film-yorum"), /Evet.*Evet.*Ece/);
      const grids = await page.evaluate(() => {
        const controls = ["dag", "deniz", "ay"].map(s => document.getElementById("film-" + s));
        return Array.from({length:64}, (_, mask) => {
          controls.forEach((control, i) => {
            control.value = ["Hiçbiri", "Ece", "Mert", "İkisi de"][(mask >> (i*2)) & 3];
          });
          controls[2].dispatchEvent(new Event("input", {bubbles:true}));
          return {
            counts: Array.from(document.querySelectorAll("#film-bilet [data-kisi]"), n => +n.textContent),
            full: Array.from(document.querySelectorAll("#film-bilet [data-izledi]"), r => r.dataset.izledi),
            result: document.getElementById("film-yorum").textContent
          };
        });
      });
      grids.forEach(({counts,full,result},mask) => {
        const expected = [1,4,16].map(n => Number(!!(mask & n)) + Number(!!(mask & (2*n))));
        assert.deepEqual(counts, expected);
        assert.deepEqual(full, ["Ece", "Mert"].filter((_,i) => (mask & (21 << i)) === (21 << i)));
        assert.ok(result.startsWith("Her film izlendi mi? " + (expected.every(Boolean) ? "Evet" : "Hayır")));
        assert.ok(result.includes("Üçünü de izleyen biri var mı? " + (full.length ? "Evet" : "Hayır")));
      });
      await el("#film-ay").selectOption("Hiçbiri");
      assert.match(await text("#film-yorum"), /Hayır.*Ay.*Hayır/);
      await el("#film-dag").selectOption("Ece");
      await el("#film-deniz").selectOption("Ece");
      await el("#film-ay").selectOption("Mert");
      assert.match(await text("#film-yorum"), /Evet.*Hayır/);
      break;
    }
    case "etimoloji-ve-dil-aileleri": {
      for (const [item,word,count] of [["dis","fesa",2],["yelken","pani",3]]) {
        await el("#ada-sec").selectOption(item);
        await el("#ada-goster").uncheck();
        await el("#ada-defter").uncheck();
        assert.match(await text("#ada-yorum"), /2 kez p ile f, 2 kez p ile p/);
        assert.equal(await el("#ada-kayit [data-iz=alıntı]").count(), 0);
        assert.ok((await text("#ada-kayit")).includes("?" + word.slice(1)));
        await el("#ada-defter").check();
        assert.equal(await el("#ada-kayit [data-iz=alıntı]").count(), count);
        assert.match(await text("#ada-yorum"), /2 kez p ile f, 0 kez p ile p/);
        assert.ok(!(await text("#ada-yorum")).includes(word));
        await el("#ada-goster").check();
        assert.ok((await text("#ada-yorum")).includes("Doğuda " + word));
        assert.match(await text("#ada-yorum"), count === 2 ? /taş ve el/ : /alıntı açıklıyor/);
        assert.ok((await text("#ada-kayit")).includes(word));
        await el("#ada-defter").uncheck();
        assert.match(await text("#ada-yorum"), /defteri aç/);
      }
      await el("#ada-defter").check();
      break;
    }
    case "akademik-yazma-ve-kaynak-kullanimi": {
      for (const b of ["turnike", "b"]) for (const c of ["turnike", "c", "aktar"]) {
        await el("#haber-b").selectOption(b);
        await el("#haber-c").selectOption(c);
        const claims = 1 + Number(b === "b") + Number(c === "c");
        assert.equal(await el("#haber-kayit [data-sayim]").count(),claims);
        assert.deepEqual(await el("#haber-yol path").evaluateAll(paths => paths.map(p=>p.dataset.kaynak)),["turnike",b,c]);
        assert.equal(await el("#uc-haber svg text").evaluateAll(nodes => nodes.filter(n=>n.textContent==="60 giriş").length),3+claims);
        const note = await text("#haber-yorum");
        assert.ok(note.startsWith("3 haber, " + claims + " ayrı sayım."));
        if (c === "aktar") assert.match(note, b === "b" ? /kaynağı B muhabirinin sayımı/ : /kaynağı turnike dökümü/);
        else assert.ok(!note.includes("C, B’yi aktarıyor"));
      }
      break;
    }
    case "zipf-yasasi-ve-dil-istatistigi": {
      assert.equal(await el("#dize-iz rect[stroke]").count(), 0);
      await el("#dize-hedef").check();
      for (let i = 0; i <= 9; i++) {
        await range("#dize-adim", i);
        const expected = { kuş:12-i, dal:6, göl:4, ay:3+i };
        const rows = await el("#dize-iz g[data-word]").evaluateAll(groups => groups.map(g => ({
          cells: g.querySelectorAll('rect:not([stroke]):not([fill="#284056"])').length,
          marker: Number(g.querySelector("rect[stroke]").getAttribute("x")),
          labels: [...g.querySelectorAll("text")].map(t => t.textContent)
        })));
        assert.equal(rows.length, 4);
        assert.deepEqual(rows.map(r => r.cells), Object.values(expected).sort((a,b) => b-a));
        assert.equal(new Set(rows.map(r => r.labels[1])).size, 4);
        for (const [index, row] of rows.entries()) {
          const word = row.labels[1], rank = index+1;
          assert.equal(row.cells, expected[word]);
          assert.deepEqual(row.labels, [String(rank), word, String(row.cells), String(rank*row.cells)]);
          assert.equal(row.marker, 74 + 13*(12/rank-1));
        }
        assert.ok((await text("#dize-yorum")).includes("25 kullanım"));
      }
      assert.match(await text("#dize-yorum"), /İlk sırada artık “ay”/);
      await el("#dize-adim").press("Home");
      assert.equal(await text("#dize-sayi"), "0 / 9");
      assert.equal(await el("#dize-iz g").first().getAttribute("data-word"), "kuş");
      break;
    }
    case "uslup-istatistigi-ve-yazar-tanima": {
      const reveal = el("#dort-sayfa details");
      assert.equal(await reveal.getAttribute("open"), null);
      for (const extra of [false, true]) {
        await el("#mektup-ekle").setChecked(extra);
        for (const n of [1,2,3,4]) {
          await range("#mektup-sayfa", n);
          const counts = await el("#mektup-iz [data-page-index]").evaluateAll(items =>
            items.map(g => g.querySelectorAll("circle").length));
          assert.deepEqual(counts, [1,3,4,2].map((x,i) => i < n ? x : 0));
          const rate = counts.reduce((s,x) => s+x,0) * 4/n;
          const bars = await el("#mektup-iz [data-line]").evaluateAll(items =>
            items.map(g => [g.dataset.line, g.querySelector("text:last-child").textContent, +g.querySelector("circle").getAttribute("cx")]));
          const expected = [["Mektup",rate],["Ayla",4],["Bora",12]];
          if (extra) expected.push(["Cem",10]);
          assert.deepEqual(bars, expected.map(([label,value]) =>
            [label, value.toLocaleString("tr-TR",{maximumFractionDigits:2}), 81+14*value]));
          const result = (extra ? ["Ayla","Cem","Cem","Cem"] : ["Ayla","eşit uzaklıkta","Bora","Bora"])[n-1];
          assert.ok((await text("#mektup-yorum")).endsWith(result + "."));
        }
      }
      await reveal.locator("summary").press("Enter");
      assert.match(await text("#dort-sayfa details p"), /Mektubu Cem yazdı/);
      await reveal.locator("summary").press("Enter");
      await el("#mektup-sayfa").press("Home");
      assert.equal(await text("#mektup-sayi"), "1 / 4");
      break;
    }
    case "tarihsel-veri-ve-haritalar": {
      assert.equal(await el("#sinir-plan use").count(), 14);
      assert.match(await text("#sinir-sonuc"), /7.*7.*eşit/);
      await el("#sinir-konum").press("ArrowRight");
      assert.match(await text("#sinir-sonuc"), /4 hektarda 8.*2 hektarda 6.*Batı daha çok/);
      await el("#sinir-birim").check();
      assert.match(await text("#sinir-sonuc"), /8 \/ 4 = 2.*6 \/ 2 = 3.*Doğu daha yoğun/);
      const shops = () => el("#sinir-plan use").evaluateAll(nodes => nodes.map(n => [n.getAttribute("x"), n.getAttribute("y")]));
      const original = await shops();
      for (const [i, result] of ["Batı daha yoğun", "Doğu daha yoğun", "İki taraf eşit", "Doğu daha yoğun", "Doğu daha yoğun"].entries()) {
        await range("#sinir-konum", i+1);
        assert.ok((await text("#sinir-sonuc")).includes(result));
        assert.deepEqual(await shops(), original);
      }
      await range("#sinir-konum", 4);
      break;
    }
    case "takvimler-ve-zaman-olcumu": {
      await el("#gece-adim").press("ArrowRight");
      for (const [country, dates, expected] of [
        ["0", /4 Ekim Perşembe.*15 Ekim Cuma.*1 gece.*10 tarih/, /14 Ekim Perşembe/],
        ["2", /2 Eylül Çarşamba.*14 Eylül Perşembe.*1 gece.*11 tarih/, /13 Eylül Çarşamba/],
        ["4", /31 Ocak Çarşamba.*14 Şubat Perşembe.*1 gece.*13 tarih/, /13 Şubat Çarşamba/]
      ]) {
        await el("#gece-yer").selectOption(country);
        assert.match(await text("#gece-sonuc"), dates);
        const nums = await el("#gece-yaprak > text").allTextContents();
        assert.equal(nums.length, 4);
        assert.ok(nums.every((v,i) => Number(v) === Number(nums[0]) + i));
        await el("#gece-esle").check();
        assert.match(await text("#gece-sonuc"), expected);
        assert.deepEqual(await el("#gece-yaprak > text").allTextContents(), nums);
        await el("#gece-esle").uncheck();
      }
      await range("#gece-adim", 3);
      assert.match(await text("#gece-sonuc"), /16 Şubat Cumartesi.*3 gece/);
      await range("#gece-adim", 1);
      break;
    }
    case "muzik-kurami-ve-akort": {
      const comma = 1200*Math.log2(Math.pow(3/2,12)/128);
      for (let i=0; i<=12; i++) {
        await range("#pay-adet", i);
        const offsets = await el("#pay-sutun circle").evaluateAll(nodes => nodes.map(n => (Number(n.getAttribute("cy"))-51)/5));
        assert.equal(offsets.length, 12);
        assert.equal(offsets.filter(x => x > 0).length, i);
        assert.ok(Math.abs(offsets.reduce((a,b) => a+b) - (i ? comma : 0)) < 1e-8);
        if (!i) assert.match(await text("#pay-sonuc"), /23,46 sent aştın/);
        if (i === 1) assert.match(await text("#pay-sonuc"), /678,49 sent.*11 beşli saf/);
      }
      assert.match(await text("#pay-sonuc"), /1,96 sent.*700,00 sent.*Hepsi eşit/);
      await range("#pay-adet", 6);
      assert.match(await text("#pay-sonuc"), /3,91 sent.*698,04 sent.*6 beşli saf/);
      break;
    }
    case "ritim-olcu-ve-poliritmi": {
      for (const beats of [[0,4,8],[0,3,6,9]]) {
        await el("#vur-adet").selectOption(String(beats.length));
        for (let offset=0; offset<12; offset++) {
          await range("#vur-kay", offset);
          const shifted = beats.map(x => (x+offset)%12).sort((a,b) => a-b);
          const hits = shifted.filter(x => x===0 || x===6);
          assert.deepEqual(await el("#vur-iz [data-pair]").evaluateAll(nodes => nodes.map(n => Number(n.dataset.pair))), hits);
          const result = await text("#vur-sonuc");
          assert.ok(result.includes("Sağ el " + shifted.join(", ")));
          assert.ok(result.includes(hits.length ? hits.join(" ve ") + "." : "Ortak vuruş yok."));
        }
      }
      await el("#vur-adet").selectOption("3");
      await range("#vur-kay", 2);
      assert.match(await text("#vur-sonuc"), /2, 6, 10.*Ortak adım 6/);
      break;
    }
    case "programlamaya-giris": {
      const score = async () => el("#puan-iz text").evaluateAll(nodes =>
        nodes.filter(node => node.textContent !== "→").map(node => node.textContent));
      const toggle = el("#puan-sifir");
      assert.equal(await el("#puan-tur").inputValue(), "1");
      await el("#puan-tur").press("ArrowRight");
      assert.match(await text("#puan-sonuc"), /2\. turda A, 2 \+ \(5\) = 7.*B, karttaki 5/);
      for (const changed of [false, true]) {
        await toggle.setChecked(changed);
        const a = changed ? ["0", "2", "0", "−3"] : ["0", "2", "7", "4"];
        const b = changed ? ["0", "2", "−2", "−3"] : ["0", "2", "5", "−3"];
        for (const turn of [0, 1, 2, 3]) {
          await range("#puan-tur", turn);
          const visible = values => values.map((v,i) => i <= turn ? v : "…");
          assert.deepEqual(await score(), [...b.slice(1), ...visible(a), ...visible(b)]);
          assert.equal(await text("#puan-tur-no"), turn + " / 3");
          if (turn === 0) assert.match(await text("#puan-sonuc"), /İki programda da puan 0/);
          if (turn === 1) assert.match(await text("#puan-sonuc"), /aynı sonucu verdi/);
        }
        assert.match(await text("#puan-sonuc"), changed ? /0 \+ \(−3\) = −3.*şimdi yeniden aynı/ : /7 \+ \(−3\) = 4.*karttaki −3/);
      }
      await toggle.press("Space");
      assert.equal(await toggle.isChecked(), false);
      assert.match(await text("#puan-sonuc"), /önceki turdan 7 puan taşıdı/);
      break;
    }
    case "veritabanlari": {
      const left = el("#esle-sol");
      const result = () => el("#esle-iz text").allTextContents();
      const rows = [
        ["K1 · Ekin", "K1 · Can", "K2 · Duru"],
        ["K1 · Can", "K2 · Duru", "K2 · Ekin"],
        ["K1 · Can", "K2 · Duru", "K3 · Ekin"]
      ];
      for (const id of [2, 1, 3]) {
        await el("#esle-ekin").selectOption(String(id));
        for (const keep of [false, true]) {
          await left.setChecked(keep);
          const extra = keep && id !== 3;
          const visible = rows[id - 1];
          assert.deepEqual(await result(), ["K1 · Göl", "K2 · Ada", "K3 · Ada", ...visible, ...(extra ? ["K3 · NULL"] : [])]);
          assert.equal(await text("#esle-join"), keep ? "LEFT JOIN" : "JOIN");
          assert.equal(await el("#esle-iz [stroke-dasharray]").count(), Number(extra));
          assert.match(await text("#esle-sonuc"), extra ? /4 satır, COUNT\(o.id\) ile 3 ödünç/ : /3 satır, COUNT\(o.id\) ile 3 ödünç/);
          assert.match(await text("#esle-sonuc"), id === 3 ? /K3 · Ada → Ekin/ : extra ? /K3 · Ada → NULL/ : /K3 · Ada → sonuçta yok/);
        }
      }
      await el("#esle-ekin").selectOption("2");
      assert.match(await text("#esle-sonuc"), /Duru ve Ekin.*4 satır/);
      assert.equal(await el("#sqlResult tbody tr").count(), 6);
      break;
    }
    case "derleyici-ve-yorumlayicilar": {
      const source = await el("#src").inputValue();
      const stack = () => el("#yigin-goz text").allTextContents();
      await el("#yigin-adim").press("ArrowRight");
      assert.deepEqual(await stack(), ["2", "3", "4"]);
      await el("#yigin-grup").press("Space");
      assert.deepEqual(await stack(), ["5"]);
      for (const factor of [1, 4]) {
        await el("#yigin-bir").setChecked(factor === 1);
        for (const group of [true, false]) {
          await el("#yigin-grup").setChecked(group);
          const out = group ? 5 * factor : 2 + 3 * factor;
          const stacks = [[], [2], [2,3], group ? [5] : [2,3,factor], group ? [5,factor] : [2,3*factor], [out], [], []];
          const commands = ["PUSH 2", "PUSH 3", ...(group ? ["ADD", "PUSH " + factor, "MUL"] : ["PUSH " + factor, "MUL", "ADD"]), "PRINT", "HALT"];
          assert.deepEqual(await el("#yigin-kod text").allTextContents(), commands.map((v,i) => (i+1) + " · " + v));
          for (let n=0; n<=7; n++) {
            await range("#yigin-adim", n);
            assert.deepEqual(await stack(), stacks[n].length ? stacks[n].map(String) : ["boş"]);
            assert.equal(await text("#yigin-cikti"), n>=6 ? String(out) : "—");
            assert.equal(await el("#yigin-kod rect").count(), Number(n>0));
            if (n===3) assert.match(await text("#yigin-sonuc"), group ? /ADD.*2 \+ 3 = 5/ : /PUSH yığına/);
          }
          assert.match(await text("#yigin-sonuc"), /HALT ile program bitti.*Yığın boş/);
        }
      }
      assert.equal(await el("#src").inputValue(), source);
      await range("#yigin-adim", 4);
      assert.match(await text("#yigin-sonuc"), /MUL.*3 × 4 = 12.*2, 12/);
      break;
    }
    case "makine-ogrenmesi-derin-ogrenme-llm": {
      await el("#hedef-adim").press("ArrowRight");
      assert.match(await text("#hedef-sonuc"), /0 → 2.*uzaklık 2.*2² = 4.*azaldı/);
      for (const [rate, values] of [
        ["0.25", [0,2,3,3.5]], ["0.5", [0,4,4,4]], ["0.75", [0,6,3,4.5]],
        ["1", [0,8,0,8]], ["1.25", [0,10,-5,17.5]]
      ]) {
        await el("#hedef-oran").selectOption(rate);
        for (let i=0; i<values.length; i++) {
          await range("#hedef-adim", i);
          const trail = await el("#hedef-iz [data-guess]").evaluateAll(nodes => nodes.map(node => Number(node.dataset.guess)));
          assert.deepEqual(trail, values.slice(0,i+1));
          const value = values[i], output = await text("#hedef-sonuc");
          const loss = (value-4)**2;
          assert.ok(output.includes("² = " + String(loss).replace(".",",") + "."));
          if (!i) continue;
          const old = (values[i-1]-4)**2;
          assert.ok(output.includes(!loss ? "Hedefe ulaştın" : old===loss ? "aynı kaldı" : old>loss ? "azaldı" : "arttı"));
        }
      }
      await el("#hedef-oran").selectOption("0.75");
      break;
    }
    case "veri-yapilari": {
      await el("#ekleme-konum").press("ArrowRight");
      assert.match(await text("#ekleme-sonuc"), /1 kaydı.*3 bağlantı.*B → F.*E → B/);
      for (const [k, pair] of ["AC","CD","DE","EF"].entries()) {
        await range("#ekleme-konum", k+1);
        for (const known of [false,true]) {
          await el("#ekleme-adres").setChecked(known);
          const walk = known ? 0 : k;
          const row = "ACDEF".split("");
          row.splice(k+1, 0, "B");
          const output = await text("#ekleme-sonuc");
          assert.ok(output.includes(row.join(" → ")));
          assert.ok(output.includes((4-k)+" kaydı") && output.includes(walk+" bağlantı"));
          assert.ok(output.includes("Önce B → "+pair[1]+", sonra "+pair[0]+" → B."));
          assert.deepEqual((await el("#ekleme-dizi text").allTextContents()).slice(-6), row);
          for (const [kind,n] of [["shift",4-k],["walk",walk],["write",2]]) {
            assert.equal(await el('#ekleme-yeri [data-link="'+kind+'"]').count(), n);
          }
        }
      }
      await el("#ekleme-adres").uncheck();
      break;
    }
    case "algoritmalar": {
      await el("#kart-adim").press("ArrowRight");
      assert.match(await text("#kart-sonuc"), /11.*Adaylar 14, 17, 20/);
      for (const [target, sorted, swapped] of [
        ["17",[11,17],[11,5,20]], ["5",[11,5],[11,17,2]],
        ["16",[11,17,14],[11,5,20]], ["20",[11,17,20],[11,5,20]]
      ]) {
        await el("#kart-hedef").selectOption(target);
        for (const [changed,trace] of [[false,sorted],[true,swapped]]) {
          await el("#kart-degis").setChecked(changed);
          assert.equal(await el("#kart-adim").getAttribute("max"), String(trace.length));
          for (let i=0; i<=trace.length; i++) {
            await range("#kart-adim", i);
            const seen = await el("#kart-iz [data-probe]").evaluateAll(nodes => nodes.map(node => Number(node.dataset.probe)));
            assert.deepEqual(seen, trace.slice(0,i));
            assert.equal((await text("#kart-sonuc")).includes("1. adımda"), !!i && changed && ["17","5"].includes(target));
          }
          const msg = await text("#kart-sonuc");
          if (trace.at(-1)===Number(target)) assert.ok(msg.includes(target+" bulundu"));
          else if (target==="16") assert.ok(msg.includes(changed ? "kanıt sayılmaz" : "16 dizide yok"));
          else assert.ok(msg.includes("bulunamadı") && msg.includes("elendi"));
        }
      }
      await el("#kart-hedef").selectOption("17");
      await range("#kart-adim",3);
      break;
    }
    case "algoritma-karmasikligi": {
      await el("#menu-adet").press("ArrowRight");
      assert.match(await text("#menu-sonuc"), /5 kutu, 5 serbest seçim.*32 geçerli fişte toplam 160 işaret/);
      for (const fixed of [false,true]) {
        await el("#menu-peynir").setChecked(fixed);
        let recipes = [""];
        for (let n=1; n<=5; n++) {
          recipes = recipes.flatMap(bits => [bits+"0",bits+"1"]);
          await range("#menu-adet",n);
          const expected = recipes.filter(bits => !fixed || bits.startsWith("1"));
          const marks = await el("#menu-fis [data-gecerli=true] text").allTextContents();
          assert.deepEqual(marks,expected);
          assert.equal(await el("#menu-fis [data-tarif] path").count(),recipes.length-expected.length);
          assert.ok((await text("#menu-sonuc")).includes(expected.length+" geçerli fişte toplam "+marks.join("").length+" işaret"));
        }
      }
      assert.match(await text("#menu-sonuc"), /5 kutu, 4 serbest seçim.*16 geçerli fişte toplam 80 işaret.*16 fişin üzerini çizdik/);
      break;
    }
    case "programlama-paradigmalari": {
      const values = key => el("#parantez-agac [data-"+key+"]").evaluateAll(nodes =>
        nodes.map(node => Number(node.textContent.replace("−","-"))));
      for (const op of ["+","-"]) {
        await el("#parantez-islem").selectOption(op);
        for (let n=0; n<=8; n++) {
          await range("#parantez-son",n);
          assert.deepEqual(await values("ara"),op==="+" ? [11,3+n] : [5,3-n]);
          assert.deepEqual(await values("son"),op==="+" ? [11+n,11+n] : [5-n,5+n]);
          assert.ok((await text("#parantez-sonuc")).includes(op==="+" || n===0 ?
            "Sonuçlar eşit." : "Sağdaki sonuç "+(2*n)+" daha büyük."));
        }
      }
      await range("#parantez-son",3);
      await el("#parantez-son").press("ArrowRight");
      assert.match(await text("#parantez-sonuc"), /5 − 4 = 1.*8 − \(−1\) = 9/);
      break;
    }
    case "tasarim-desenleri": {
      const cases = [
        [["Alarm","Ekran","Günlük","Grafik"],"Ekran"],
        [["Ekran","Alarm","Günlük","Grafik"],"Günlük"],
        [["Ekran","Günlük","Alarm","Grafik"],"Grafik"],
        [["Ekran","Günlük","Grafik","Alarm"],null]
      ];
      for (const [i,[start,skip]] of cases.entries()) {
        await range("#alarm-yer",i+1);
        for (const copy of [false,true]) {
          await el("#alarm-kopya").setChecked(copy);
          const expected = start.filter(name => copy || name!==skip);
          assert.deepEqual(await el("#alarm-liste [data-alici]").allTextContents(),expected);
          const result = await text("#alarm-sonuc");
          assert.ok(result.includes("Başlangıç sırası "+start.join(", ")));
          assert.ok(result.includes("İlk ölçümde "+expected.length+" bildirim"));
          assert.ok(result.includes(copy ? "Kopyadaki dört ad" : skip ?
            skip+" "+(i+1)+". sıraya kaydı ve atlandı" : "Kimse atlanmadı"));
          assert.match(result,/İkinci ölçümde üçü de bildirim aldı.*Ekran, Günlük, Grafik/);
        }
      }
      await el("#alarm-kopya").uncheck();
      await range("#alarm-yer",2);
      assert.match(await text("#alarm-sonuc"), /Günlük 2\. sıraya kaydı/);
      break;
    }
    case "siralama-yarisi": {
      for (const n of [8,16,32,64]) {
        await el("#bedel-kart").selectOption(String(n));
        for (const price of [0,1,1.3,2,3]) {
          await range("#bedel-yaz", price);
          const quick = n*(n-1)/2;
          const merge = n*Math.log2(n)*(.5 + 2*price);
          const report = await text("#bedel-sonuc");
          assert.ok(report.includes(quick + " birim."));
          assert.ok(report.includes("= " + merge.toLocaleString("tr-TR", {maximumFractionDigits:1}) + " birim."));
          const verdict = quick === merge ? "berabere" : quick > merge ? "Birleştirmeli yöntem" : "Hızlı sıralama";
          assert.ok(report.split("birim. ").at(-1).includes(verdict));
          const [a,b] = await el("#bedel-cubuk g").evaluateAll(rows => rows.map(row =>
            [...row.querySelectorAll("rect")].slice(1).reduce((sum,r) => sum + Number(r.getAttribute("width")),0)));
          assert.ok(Math.abs(a/b - quick/merge) < 1e-6);
        }
      }
      await el("#bedel-kart").selectOption("32");
      await range("#bedel-yaz",1.3);
      await el("#preset").selectOption("sorted");
      await range("#sizeSlider",32);
      await el("#finishBtn").press("Enter");
      assert.deepEqual(await Promise.all(["quickcost","mergecomparisons","mergewrites","mergebufferWrites"].map(id => text("#"+id))),
        ["496","80","160","160"]);
      break;
    }
    case "siralama-algoritmalari": {
      for (const method of ["insertion","selection"]) {
        await el("#gise-yontem").selectOption(method);
        for (const equal of [true,false]) {
          await el("#gise-esit").setChecked(equal);
          const order = equal ? "ABCD" : method === "insertion" ? "DABC" : "DBCA";
          const n = equal ? 0 : method === "insertion" ? 3 : 1;
          assert.ok((await text("#gise-sonuc")).startsWith([...order].join(", ") + ". " + n + " takas."));
          const names = await el("#gise-iz text").allTextContents();
          assert.equal(names.map(v => v.slice(-1)).join(""),"ABCD" + order);
          assert.equal(await el("#gise-iz > path").count(),8);
        }
        await el("#algo").selectOption(method);
        await el("#counterexample").press("Enter");
        await el("#finishBtn").press("Enter");
        assert.equal(await text("#writes"),method === "insertion" ? "4" : "2");
        assert.match(await text("#stability"),method === "insertion" ? /korundu/ : /bozuldu/);
      }
      break;
    }
    case "yol-bulma-algoritmalari": {
      for (const h of [1,3,2]) {
        await range("#kopru-uzak",h);
        for (const closed of [true,false]) {
          await el("#kopru-kapat").setChecked(closed);
          const cost = closed ? 6+2*h : Math.min(10,6+2*h);
          const report = await text("#kopru-sonuc");
          assert.ok(report.startsWith("En kısa yol " + (closed ? 6+2*h : 6) + " adım. En düşük bedel " + cost + " birim."));
          assert.ok(report.includes(closed ? "tek seçenek" : ["iki adım uzun","bedeli aynı","hem daha kısa"][h-1]));
          const [shortest,cheapest] = await el("#kopru-harita > path").evaluateAll(paths =>
            paths.slice(1,3).map(p => p.getAttribute("d").split("L").length - 1));
          assert.equal(shortest, closed ? 6+2*h : 6);
          if (!closed && h===2) assert.ok([6,10].includes(cheapest));
          else assert.equal(cheapest, closed || h===1 ? 6+2*h : 6);
        }
      }
      for (const [btn,length,cost] of [["fewestSteps","10","46"],["lowestCost","12","12"]]) {
        await el("#"+btn).press("Enter");
        assert.deepEqual(await Promise.all([text("#pathLength"),text("#pathCost")]),[length,cost]);
      }
      break;
    }
    case "klasik-iktisat": {
      const fast = el("#tahil-hiz");
      const offer = el("#tahil-olcu");
      assert.equal(await offer.inputValue(), "9");
      assert.match(await text("#tahil-sonuc"), /3 ölçü kazanç.*3 ölçü kazanç.*İkisi de kazanır/);
      await fast.press("Space");
      assert.match(await text("#tahil-sonuc"), /8 − 9 → 1 ölçü kayıp/);
      for (const quick of [true, false]) {
        await fast.setChecked(quick);
        const max = quick ? 8 : 12;
        for (let n = 4; n <= 12; n++) {
          await range("#tahil-olcu", n);
          const rows = await el("#tahil-kaplar > g").evaluateAll(nodes =>
            nodes.map(node => node.querySelectorAll('g > path[fill][stroke]:not([fill="none"])').length));
          assert.deepEqual(rows, [6, max, n]);
          assert.equal(await offer.getAttribute("aria-valuetext"), n + " ölçü tahıl");
          const result = await text("#tahil-sonuc");
          assert.ok(result.includes(n + " − 6") && result.includes(max + " − " + n));
          assert.equal(result.includes("İkisi de kazanır"), 6 < n && n < max);
          assert.equal(result.includes("başa baş"), n === 6 || n === max);
        }
      }
      await range("#firsat-maliyeti-bCloth", 3);
      assert.match(await text("#firsat-maliyeti dl"), /Karşılıklı kazanç aralığı yok/);
      await range("#firsat-maliyeti-bCloth", 6);
      await range("#tahil-olcu", 9);
      break;
    }
    case "marx-ve-marksist-gelenek": {
      await el("#vardiya-ek").press("ArrowRight");
      assert.match(await text("#vardiya-sonuc"), /6\/10 \(%60\).*6\/4 \(%150\)/);
      await el("#vardiya-sabit").press("Space");
      assert.match(await text("#vardiya-sonuc"), /6\/8 \(%75\).*6\/2 \(%300\)/);
      for (const fixed of [false, true]) {
        await el("#vardiya-sabit").setChecked(fixed);
        for (const extra of [0, 1, 2]) {
          await range("#vardiya-ek", extra);
          const days = el("#vardiya-gunler > g");
          const needed = fixed ? 4 - extra : 4;
          const surplus = 4 + extra;
          const day = needed + surplus;
          assert.deepEqual(await days.first().locator("g text").allTextContents(), [..."GGGGAAAA"]);
          assert.deepEqual(await days.last().locator("g text").allTextContents(),
            [..."G".repeat(needed), ..."A".repeat(surplus)]);
          const output = await text("#vardiya-sonuc");
          assert.ok(output.includes(surplus + "/" + day) && output.includes(surplus + "/" + needed));
          const ratio = fixed ? ["%100", "≈ %166,7", "%300"] : ["%100", "%125", "%150"];
          assert.ok(output.endsWith("(" + ratio[extra] + ")."));
        }
      }
      assert.deepEqual(await el("#is-gunu [data-result]").allTextContents(), ["9 saat", "% 50", "% 33,33"]);
      break;
    }
    case "neoklasik-iktisat-keynes-ve-karsitlari": {
      await el("#kasaba-tur").press("ArrowRight");
      assert.match(await text("#kasaba-sonuc"), /3\. tur sonundaki toplam 39,2 birim/);
      await el("#kasaba-dis").press("Space");
      assert.match(await text("#kasaba-sonuc"), /3\. tur sonundaki toplam 27,8 birim/);
      for (const outside of [false, true]) {
        await el("#kasaba-dis").setChecked(outside);
        const sales = outside ? ["20", "6", "1,8", "0,54", "0,162"] : ["20", "12", "7,2", "4,32", "2,592"];
        const sums = outside ? ["20", "26", "27,8", "28,34", "28,502"] : ["20", "32", "39,2", "43,52", "46,112"];
        for (let n = 1; n <= 5; n++) {
          await range("#kasaba-tur", n);
          assert.deepEqual(await el("#kasaba-fis text").allTextContents(), sales.flatMap((sale, i) =>
            [String(i+1), i < n ? sale : "…", i < n ? sums[i] : "…"]));
          assert.equal(await el("#kasaba-fis path").count(), 2 * n);
          assert.ok((await text("#kasaba-sonuc")).includes("toplam " + sums[n-1] + " birim"));
          assert.match(await text("#kasaba-sonuc"), outside ? /yaklaşık 28,57 birim/ : /sınır 50 birim/);
        }
      }
      assert.equal(await el("#harcama-carpani-spending").inputValue(), "60");
      break;
    }
    case "antropoloji-kuramlari": {
      const open = el("#avlu-sabah");
      const map = await el("#arguman-sec").inputValue();
      const days = [
        ["Ece","Ece","Ece",2,"İki tahmin de tuttu"],
        ["Can","Ece","Ece",1,"Yalnız anahtar tahmini tuttu"],
        ["Ece","Can","Ece",1,"Yalnız kap tahmini tuttu"],
        ["Can","Ece","Nil",0,"İki tahmin de tutmadı"]
      ];
      for (const [i,[bowl,key,cook,count,verdict]] of days.entries()) {
        await el("#avlu-gun").selectOption(String(i));
        assert.equal(await open.isChecked(), false);
        assert.deepEqual(await el("#avlu-iz text").allTextContents(), [bowl,key,"?"]);
        assert.equal(await el("#avlu-iz path[stroke-dasharray]").count(), 2);
        await open.press("Space");
        assert.deepEqual(await el("#avlu-iz text").allTextContents(), [bowl,key,cook]);
        assert.equal(await el("#avlu-iz path[stroke-dasharray]").count(), 2-count);
        const outcome = await text("#avlu-sonuc");
        assert.ok(outcome.includes("kabı "+bowl+", anahtarı "+key+" aldı. Sabah yemeği "+cook+" pişirdi."));
        assert.ok(outcome.includes(verdict));
      }
      await open.uncheck();
      assert.match(await text("#avlu-sonuc"), /Aynı kişiyi mi/);
      assert.equal(await el("#arguman-sec").inputValue(),map);
      break;
    }
    case "finans-matematigi": {
      const order = el("#odeme-erken");
      const amount = v => v.toFixed(2).replace(".",",").replace("-","−");
      await el("#odeme-oran").press("ArrowRight");
      assert.equal(await text("#odeme-yuzde"),"%11");
      for (const rate of [0,10,15,20]) {
        await range("#odeme-oran",rate);
        for (const early of [false,true]) {
          await order.setChecked(early);
          const flows = early ? [600,400,300] : [300,400,600];
          const pv = flows.map((v,i) => v/(1+rate/100)**(i+1));
          const net = pv.reduce((sum,v)=>sum+v,-1000);
          assert.equal(await text("#odeme-net"),amount(net)+" PB");
          assert.deepEqual(await el("#odeme-iz text").allTextContents(),flows.flatMap((v,i)=>[String(i+1),String(v),amount(pv[i])]));
          const widths = await el("#odeme-iz rect").evaluateAll(rects => rects.map(rect=>Number(rect.getAttribute("width"))));
          pv.forEach((v,i) => {
            assert.equal(widths[2*i]*4,flows[i]);
            assert.ok(Math.abs(widths[2*i+1]*4-v)<1e-6);
          });
          if (rate===0) assert.match(await text("#odeme-sonuc"),/sıranın etkisi yok/);
          if (rate===15) assert.match(await text("#odeme-sonuc"),early ? /21,45 PB.*63,61 PB/ : /−42,16 PB/);
        }
      }
      assert.equal(await el("#nbd-discount").inputValue(),"10");
      break;
    }
    case "uluslararasi-iliskiler": {
      const bypass = el("#liman-istisna");
      await bypass.press("Space");
      assert.match(await text("#liman-sonuc"),/B için yok.*hafta sayısı 5/);
      for (const late of [0,1,2,3,4,5,6]) {
        await el("#liman-hafta").selectOption(String(late));
        for (const forgive of [false,true]) {
          await bypass.setChecked(forgive);
          const marks = Array(12).fill("✓");
          const misses = [[],[]];
          for (let j=late; j>0 && j<=6; j++) {
            const side = (j-late)%2;
            marks[2*(j-1)+side]="×";
            misses[side].push(j);
            if (forgive) break;
          }
          const lost = misses.flat().length;
          const report = await text("#liman-sonuc");
          assert.deepEqual(await el("#liman-iz text[font-size]").allTextContents(),marks);
          assert.equal(await el("#liman-iz path").count(),Math.max(0,lost-1));
          assert.ok(report.includes("A için "+(misses[0].join(", ")||"yok")+", B için "+(misses[1].join(", ")||"yok")));
          assert.ok(report.includes("hafta sayısı "+(6-lost)));
          if (late===6) assert.match(report,/yedinci haftaya/);
        }
      }
      assert.equal(await el("#pdNoise").inputValue(),"0");
      break;
    }
    case "mikro-ekonomi-ve-uretim-faktorleri": {
      assert.match(await text("#dokuma-sonuc"),/1,66 metre.*24,85 TL.*4,85 TL artıyor/);
      await el("#dokuma-ekip").press("ArrowRight");
      assert.match(await text("#dokuma-sonuc"),/TL azalıyor/);
      for (const prep of [4,2]) {
        await el("#dokuma-hazir").setChecked(prep === 2);
        for (let n=5;n<=9;n++) {
          await range("#dokuma-ekip",n);
          const extra = 4*(Math.sqrt(n-prep)-Math.sqrt(n-prep-1));
          const width = Number(await el("#dokuma-ek").getAttribute("width"));
          assert.ok(Math.abs(width/28-extra)<1e-9);
          const change = extra*15-20;
          const signed = Math.abs(change).toLocaleString("tr-TR",{maximumFractionDigits:2});
          assert.ok((await text("#dokuma-sonuc")).includes("kâr "+signed+" TL "+(change>0?"artıyor":"azalıyor")));
        }
      }
      await range("#dokuma-ekip",6);
      assert.match(await text("#dokuma-sonuc"),/6,93 metreden 8 metreye.*1,07 metre.*3,92 TL azalıyor/);
      break;
    }
    case "makro-ekonomi-ve-para-politikalari": {
      for (const more of [false,true]) {
        await el("#makbuz-ikinci").setChecked(more);
        for (const t of ["ders","borc"]) {
          await el("#makbuz-tur").selectOption(t);
          const entries = await el("#makbuz-kayit [data-uretim]").allTextContents();
          assert.deepEqual(entries.map(Number),[200,200,200,t==="borc"?0:200]);
          const stock = more ? 400 : 200, total = t==="borc" ? 600 : 800;
          assert.equal(await el("#makbuz-para g").count(),stock/200);
          assert.ok((await text("#makbuz-sonuc")).includes(total+" ÷ "+stock+" = "+(total/stock).toLocaleString("tr-TR")+" devir"));
        }
      }
      assert.match(await text("#makbuz-sonuc"),/800 birim.*üç hizmet.*1,5 devir/);
      break;
    }
    case "isletme-bilimi-ve-yonetim": {
      assert.match(await text("#canta-sonuc"),/4 kazanç, 6 zarar.*= \+30 TL/);
      for (const accept of [false,true]) {
        await el("#canta-iade").setChecked(accept);
        for (let n=0;n<=10;n++) {
          await range("#canta-talep",10*n);
          const cards = await el("#canta-kartlar [data-kar]").allTextContents();
          assert.deepEqual(cards,Array.from({length:10},(_,i)=>i<n?"+300":accept?"−50":"−150"));
          const ev = n*30-(10-n)*(accept?5:15);
          const marker = await el("#canta-isaret").evaluate(p=>p.transform.baseVal[0].matrix.e);
          assert.ok(Math.abs(marker-(130+ev*2/3))<0.001);
          assert.ok((await text("#canta-sonuc")).includes("= "+(ev<0?"−":"+")+Math.abs(ev)+" TL"));
        }
      }
      await range("#canta-talep",20);
      assert.match(await text("#canta-sonuc"),/8 zarar.*= \+20 TL/);
      await el("#canta-iade").uncheck();
      assert.match(await text("#canta-sonuc"),/8 zarar.*= −60 TL/);
      break;
    }
    case "oyun-kurami": {
      const count = el("#yon-sol");
      await count.press("ArrowRight");
      assert.equal(await count.inputValue(), "3");
      for (const role of ["at","tut"]) {
        await el("#yon-rol").selectOption(role);
        for (let n=0; n<=11; n++) {
          await range("#yon-sol",n);
          const [left,right] = role==="at" ? [990-30*n,770+25*n] : [1045-35*n,770+20*n];
          const sums = await el("#yon-ciz [data-total]").evaluateAll(nodes => nodes.map(node => +node.dataset.total));
          assert.deepEqual(sums,[left,right]);
          const note = await text("#yon-sonuc");
          for (const v of sums) assert.ok(note.includes("%"+(v/11).toLocaleString("tr-TR",{maximumFractionDigits:1})));
          if (n===(role==="at"?4:5)) assert.ok(note.startsWith("İki yön de aynı"));
          else assert.ok(note.includes((left<right)===(role==="at")?"solu seçer":"sağı seçer"));
        }
      }
      await range("#yon-sol",5);
      await el("#neGame").selectOption("bos");
      assert.match(await text("#neSupp"),/3 denge/);
      break;
    }
    case "demografi-ve-nufus": {
      await el("#goc-gelen").press("ArrowRight");
      assert.match(await text("#goc-sonuc"),/10 kişi.*Net göç -1/);
      for (let exits=0; exits<=4; exits++) {
        await range("#goc-giden",exits);
        for (let entries=0; entries<=4; entries++) {
          await range("#goc-gelen",entries);
          const result = await text("#goc-sonuc");
          assert.ok(result.includes("= "+(11+entries-exits)+" kişi"));
          assert.ok(result.includes("Toplam "+(entries+exits)+" kişi taşındı."));
          assert.equal(result.includes("kişiler değişti"),exits>0 && entries===exits);
          const moves = await el("#goc-iz [data-move]").evaluateAll(nodes => nodes.map(node=>node.dataset.move));
          assert.deepEqual(moves, [...Array(11-exits).fill("stay"),...Array(exits).fill("exit"),...Array(entries).fill("enter")]);
        }
      }
      await range("#goc-gelen",2);
      await range("#goc-giden",2);
      break;
    }
    case "sosyal-modeller-ve-aglar": {
      await el("#tribun-adim").press("ArrowLeft");
      assert.match(await text("#tribun-sonuc"),/^9\. adımda 5 kişi/);
      for (const mirror of [0,6,7,8,9,10]) {
        await el("#tribun-ayna").selectOption(String(mirror));
        for (const t of [1,4,5,6,10]) {
          await range("#tribun-adim",t);
          const expected = Array.from({length:10},(_,i)=> {
            const seat=i+1;
            const turn = seat<=5?seat:mirror && seat>=mirror?seat-mirror+5:0;
            return turn<=t?turn:0;
          });
          const trace = await el("#tribun-iz [data-seat]").evaluateAll(nodes=>nodes.map(node=>+node.dataset.step));
          assert.deepEqual(trace,expected);
          const result = await text("#tribun-sonuc");
          assert.ok(result.startsWith(t+". adımda "+expected.filter(Boolean).length+" kişi ayakta."));
          if (t===5 && mirror) assert.ok(result.includes("5 ve "+mirror+" numaralı"));
        }
      }
      await el("#tribun-ayna").selectOption("6");
      await range("#tribun-adim",5);
      await el("#smStep").click();
      assert.equal(await text("#smSweeps"),"1");
      break;
    }
    case "mantik-ve-argumantasyon": {
      // Tablonun yanı sıra fenerlerin altına çizilen iki kararı da oku.
      const verdicts = await el("acelya-sahne").evaluate(async host => {
        const root = host.shadowRoot, rail = root.querySelector(".time");
        const ctx = root.querySelector(".frame canvas").getContext("2d");
        const drawText = ctx.fillText, labels = [];
        ctx.fillText = function (s, ...args) {
          if (s === "Elendi" || s === "Gözleme uyuyor") labels.push(s);
          return drawText.call(this, s, ...args);
        };
        try {
          const pairs = [];
          for (const choice of root.querySelectorAll(".scenarios input")) {
            labels.length = 0;
            choice.click();
            rail.value = "1000";
            rail.dispatchEvent(new Event("input"));
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            pairs.push(labels.slice(-2));
          }
          return pairs;
        } finally {
          delete ctx.fillText;
        }
      });
      assert.deepEqual(verdicts, [["Elendi","Gözleme uyuyor"],["Gözleme uyuyor","Gözleme uyuyor"]]);
      const remaining = () => el("#liman-tablo [data-fits=true]").evaluateAll(rows =>
        rows.map(row => +row.querySelector("text").textContent));
      assert.deepEqual(await remaining(), [1,3]);
      await el("#liman-ters").press("Space");
      assert.deepEqual(await remaining(), [1]);
      assert.match(await text("#liman-sonuc"), /3\. satırı eledi/);
      await el("#liman-gozlem").selectOption("0");
      assert.deepEqual(await remaining(), [4]);
      await el("#liman-ters").uncheck();
      assert.deepEqual(await remaining(), [4]);
      assert.match(await text("#liman-sonuc"), /çalmadı/);
      await el("#liman-gozlem").selectOption("1");
      assert.deepEqual(await remaining(), [1,3]);
      break;
    }
    case "epistemoloji": {
      await el("#halka-sayi").press("ArrowRight");
      assert.match(await text("#halka-sonuc"), /3 fotoğrafta 1 ayrı/);
      for (const distinct of [true,false]) {
        await el("#halka-ayri").setChecked(distinct);
        for (let count=1; count<=4; count++) {
          await range("#halka-sayi", count);
          const seen = distinct ? count : 1;
          const ids = await el("#halka-iz [data-candidate=true]").evaluateAll(nodes =>
            nodes.map(node => +node.lastElementChild.textContent));
          assert.deepEqual(ids, [1,2,3,4].slice(seen));
          const sentence = await text("#halka-sonuc");
          assert.ok(sentence.includes(count+" fotoğrafta "+seen+" ayrı"));
          assert.equal(sentence.includes("yalnız A"), seen===4);
        }
      }
      break;
    }
    case "etik-ve-ahlak-felsefesi": {
      await el("#aktarma-pay").press("ArrowLeft");
      assert.equal(await text("#aktarma-dakika"),"5 dk");
      for (const count of [10,15,20,30]) {
        await el("#aktarma-kisi").selectOption(String(count));
        const lost = 120/count;
        for (const gap of [0,lost-1,lost,12]) {
          await range("#aktarma-pay",gap);
          const result = await text("#aktarma-sonuc");
          assert.ok(result.includes(count+" × "+lost+" = 120"));
          assert.ok(result.includes("net kazanç 130 dakika"));
          assert.equal(result.includes(count+" kişi aktarmayı"), gap<lost);
          assert.equal(await el("#aktarma-cubuk [data-missed=true]").count(),gap<lost ? count/5 : 0);
        }
      }
      await range("#aktarma-pay",6);
      await el("#aktarma-kisi").selectOption("10");
      assert.match(await text("#utBars"), /D.*−150/);
      await range("#utB2d",-9);
      assert.match(await text("#utBest"), /C · 60/);
      await el("#utReset").click();
      break;
    }
    case "felsefi-dusunce-deneyleri": {
      await el("#besinci-miktar").press("ArrowRight");
      assert.match(await text("#besinci-sonuc"), /25, 55, 80, 110, 155/);
      for (let n = 0; n <= 140; n += 5) {
        await range("#besinci-miktar", n);
        const expected = [20+n,55,80,110,160-n];
        const shares = await el("#besinci-kapilar [data-share]").evaluateAll(nodes => nodes.map(node => +node.dataset.share));
        assert.deepEqual(shares, expected);
        const note = await text("#besinci-sonuc");
        assert.ok(note.includes("Toplam 425. En küçük pay " + Math.min(...expected) + " birim"));
        assert.equal(note.includes("paylar eşit"), n === 25 || n === 115);
        assert.equal(note.includes("İki ölçüt de"), n > 25 && n < 115);
      }
      await range("#besinci-miktar", 120);
      break;
    }
    case "bilim-felsefesi": {
      await el("#radar-hata").press("ArrowRight");
      assert.match(await text("#radar-sonuc"), /37–43 km/);
      for (const speed of [30,32,39,40,41,47,48,50]) {
        await range("#radar-hiz", speed);
        for (const error of [0,2,9,10,15]) {
          await range("#radar-hata", error);
          const note = await text("#radar-sonuc");
          assert.ok(note.includes((speed-error) + "–" + (speed+error) + " km/sa"));
          const fits = [30,50].filter(v => Math.abs(v-speed) <= error);
          assert.ok(note.endsWith(fits.length === 2 ? "İki öngörü de uyuyor." : fits.length === 0 ?
            "İki öngörü de dışarıda." : fits[0] === 50 ? "Yalnız artış modeli uyuyor." : "Yalnız sabit hız modeli uyuyor."));
        }
      }
      await range("#radar-hiz", 40);
      await range("#radar-hata", 10);
      break;
    }
    case "karsilastirmali-dinler-tarihi": {
      await el("#ek-miktar").press("ArrowRight");
      assert.match(await text("#ek-sonuc"), /37 ay.*3,09 gün erken/);
      for (const years of [1,3,8,19]) {
        await range("#ek-yil", years);
        for (let extra = 0; extra <= 7; extra++) {
          await range("#ek-miktar", extra);
          const months = 12 * years + extra;
          const delta = months * 29.530588861 - years * 365.2421897;
          const note = await text("#ek-sonuc");
          assert.ok(note.startsWith(months + " ay"));
          assert.ok(note.endsWith(Math.abs(delta).toFixed(2).replace(".", ",") + " gün " + (delta < 0 ? "erken" : "geç") + " bitti."));
        }
      }
      assert.match(await text("#ek-sonuc"), /235 ay.*0,09 gün geç/);
      break;
    }
    case "din-felsefesi-ve-kelam": {
      await el("#tas-ikinci").press("ArrowRight");
      assert.match(await text("#tas-sonuc"), /7\/9/);
      for (const copies of [1,4]) {
        await el("#tas-cogalt").setChecked(copies===4);
        for (let n=0; n<=10; n++) {
          await range("#tas-ikinci",n);
          const line = await text("#tas-sonuc");
          assert.ok(line.includes("payı 1/"+(copies+1)+"."));
          assert.ok(line.includes("pay "+n+"/"+(copies*2+n)+" oldu"));
          assert.ok(line.includes(n===2 ? "değişmedi" : n>2 ? "arttı" : "azaldı"));
          assert.equal(await el('#tas-dizisi use[href="#tas-yildiz"]').count(),copies*2+n);
          assert.equal(await el("#tas-dizisi use").count(),10*(copies+1));
        }
      }
      await range("#tas-ikinci",6);
      assert.match(await text("#tas-sonuc"), /6\/14.*arttı.*çoğu I\. türden/);
      break;
    }
    case "analitik-felsefe": {
      for (const noon of ["?", "17", "42"]) {
        await el("#kayit-ogle").selectOption(noon);
        for (const evening of ["bekle", "evet", "hayir"]) {
          await el("#kayit-aksam").selectOption(evening);
          assert.equal(await text("#kayit-numara"),noon);
          const result = evening==="hayir" ? noon==="42" ? /çelişiyor/ : /Yalnız 17/ :
            evening==="evet" || noon==="42" ? /İki farklı/ : noon==="?" ? /belirsiz/ : /erken/;
          assert.match(await text("#kayit-sonuc"),result);
        }
      }
      await el('#kilit [name="bright"]').uncheck();
      assert.equal(await el("#kilit [data-result]").nth(1).textContent(),"Doğru");
      await el('#kilit [name="bright"]').check();
      assert.equal(await el("#kilit [data-result]").nth(1).textContent(),"Yanlış");
      break;
    }
    case "pragmatizm": {
      await el("#su-aktar").press("ArrowRight");
      assert.match(await text("#su-sonuc"), /2 \+ 2 \+ 2 \+ 2/);
      for (const [n,cups] of [[0,[1,2,2,3]],[1,[2,2,2,2]],[2,[3,2,2,1]]]) {
        await range("#su-aktar",n);
        for (const target of [1,2,3]) {
          await range("#su-sinir",target);
          const result = await text("#su-sonuc");
          assert.ok(result.startsWith(cups.join(" + ")+" = 8"));
          assert.ok(result.includes("kap sayısı "+cups.filter(x=>x>=target).length+"."));
          assert.equal(result.includes("en az 12"),target===3);
          assert.deepEqual(await el("#su-kaplar rect").evaluateAll(nodes=>nodes.map(e=>Number(e.getAttribute("height"))/30)),cups);
        }
      }
      await range("#su-sinir",2);
      await range("#su-aktar",1);
      break;
    }
    case "yapisalcilik-ve-sonrasi": {
      const evidence = () => el("#soz-satir text").allTextContents();
      assert.deepEqual((await evidence()).slice(-3),["Ses","Sessiz","Sessiz"]);
      await el("#soz-istek").press("Space");
      assert.deepEqual((await evidence()).slice(0,3),["Talep","Yok","Var"]);
      assert.match(await text("#soz-sonuc"),/geri mi çekti/);
      await el("#soz-karar").check();
      assert.match(await text("#soz-sonuc"),/Salı günü Can söz istemedi.*Cuma günü kurul talebi reddetti/);
      await el("#soz-istek").uncheck();
      assert.match(await text("#soz-sonuc"),/Salı için karar kaydı yok/);
      assert.deepEqual((await evidence()).slice(3,9),["Karar","Kayıt yok","Ret","Ses","Sessiz","Sessiz"]);
      await el("#soz-istek").check();
      await el("#arguman-sec").selectOption("foucault");
      assert.match(await text("#argumanlar .lesson-output"),/Disiplin ve kayıt/);
      break;
    }
    case "bilim-tarihinden-deneyler": {
      await el("#donus-oran").press("ArrowRight");
      assert.equal(await text("#donus-yuzde"),"%80");
      for (const three of [false,true]) {
        await el("#donus-uc").setChecked(three);
        for (let r=50; r<=100; r+=5) {
          await range("#donus-oran",r);
          const error=three ? 2*(1-r/100)**2 : 4*(1-r/100);
          const str=(20+error).toLocaleString("tr-TR",{maximumFractionDigits:3});
          assert.ok((await text("#donus-sonuc")).includes("= "+str+"."));
          assert.ok((await text("#donus-iz")).includes("Tahmin "+str));
          assert.equal((await text("#donus-sonuc")).includes("İki yöntem"), r===100);
        }
      }
      await range("#donus-oran",75);
      assert.match(await text("#donus-sonuc"),/20,125.*0,125/);
      break;
    }
    case "arkeoloji-ve-tarihleme": {
      const status = () => text("#sikke-sonuc");
      await el("#sikke-yil").press("ArrowRight");
      assert.equal(await text("#sikke-damga"),"1190");
      for (const site of ["zemin","kuyu","belirsiz"]) {
        await el("#sikke-konum").selectOption(site);
        for (const y of [1150,1180,1250,1320,1350]) {
          await range("#sikke-yil",y);
          assert.equal(await text("#sikke-damga"),String(y));
          assert.equal(await el("#sikke-iz").getAttribute("visibility"), site==="belirsiz"?"hidden":"visible");
          const note=await status();
          if(site==="belirsiz") assert.match(note,/yer bilgisi kaybolunca/);
          else if(site==="kuyu") assert.ok(note.includes(y>1250?"en erken "+y:"Sikke döşemeden önce"));
          else if(y<1250) assert.match(note,/bu yıldan önce kapanmış olamaz/);
          else assert.ok(note.includes(y===1250?"O yıl":"bozulma ara"));
        }
      }
      await range("#sikke-yil",1320);
      await el("#sikke-konum").selectOption("kuyu");
      assert.match(await status(),/1320.*en geç 1250/);
      break;
    }
    case "mol-ve-stokiyometri": {
      await checkExperimentIds([
        "deney-pirinc-tanesi-ve-0-01-g-lik-terazi",
        "deney-c-vitamininin-dortte-ucu",
        "deney-az-olan-mi-biter",
        "deney-hangi-stp"
      ]);
      await el("#su-h").press("ArrowRight");
      assert.match(await text("#su-sonuc"), /4 mol su elde.*tam yetti/);
      for (const h of [0, 2, 6, 8, 12]) {
        await range("#su-h", h);
        for (const o of [0, 16, 48, 64, 96]) {
          await range("#su-o", o);
          const moles = Math.min(h / 2, o / 16);
          const diff = h - o / 8;
          const note = await text("#su-sonuc");
          assert.ok(note.includes(moles + " mol su elde"));
          assert.ok((await text("#su-iz")).includes(moles + " mol su · " + moles * 18 + " g"));
          assert.equal(await el('#su-iz path[fill="url(#su-isik)"]').count(), moles);
          if (diff > 0) assert.ok(note.includes(diff + " g H₂ arttı"));
          else if (diff < 0) assert.ok(note.includes(-8 * diff + " g O₂ arttı"));
          else assert.ok(note.includes(h ? "tam yetti" : "İki gaz da eksik"));
        }
      }
      await range("#su-o", 64);
      await range("#su-h", 6);
      break;
    }
    case "denklem-denklestirme": {
      await checkExperimentIds([
        "deney-propani-elle-denklestir",
        "deney-atomlar-tamam-yuk-degil",
        "deney-bir-denklem-iki-tepkime",
        "deney-hafif-olan-mi-once-biter"
      ]);
      await el("#amonyak-urun").press("ArrowRight");
      assert.match(await text("#amonyak-sonuc"), /N eşit.*H için sağda 4 atom/);
      for (const [n, h, a] of [[1, 1, 1], [1, 3, 2], [2, 3, 2], [2, 6, 4], [3, 6, 1], [1, 1, 4]]) {
        await range("#amonyak-n", n);
        await range("#amonyak-h", h);
        await range("#amonyak-urun", a);
        const note = await text("#amonyak-sonuc");
        assert.equal(await el("#amonyak-iz circle").count(), 2*n + 2*h + 4*a);
        for (const [symbol, delta] of [["N", a - 2*n], ["H", 3*a - 2*h]]) {
          assert.ok(note.includes(delta ? symbol + " için " + (delta > 0 ? "sağda " : "solda ") +
            Math.abs(delta) + " atom fazla" : symbol + " eşit"));
        }
        assert.equal(note.includes("En küçük"), n === 1 && h === 3 && a === 2);
        assert.equal(note.includes("ikiye bölüp"), n === 2 && h === 6 && a === 4);
      }
      await range("#amonyak-urun", 2);
      await range("#amonyak-h", 3);
      break;
    }
    case "termokimya-ve-hess-yasasi": {
      await checkExperimentIds([
        "deney-termometre-neden-yanilir",
        "deney-hatali-bir-veri-sonuca-nasil-tasinir",
        "deney-bag-enerjileri-nerede-yanilir",
        "deney-sicaklik-h-yi-ve-alevi-nasil-degistirir"
      ]);
      await el("#hal-mol").press("ArrowRight");
      assert.match(await text("#hal-sonuc"), /−88,02 kJ.*farkı buldun/);
      for (const reverse of [true, false]) {
        await el("#hal-ters").setChecked(reverse);
        for (const n of [1, 3, 4, 2]) {
          await range("#hal-mol", n);
          const note = await text("#hal-sonuc");
          const delta = (reverse ? "+" : "−") + (44.01*n).toFixed(2).replace(".", ",");
          assert.ok(note.includes(delta + " kJ"));
          assert.ok(note.includes(reverse ? "buharlaşma" : "yoğuşma"));
          assert.equal(note.includes("farkı buldun"), n === 2);
          assert.equal(await el("#hal-iz use").count(), 2*n);
          const end = (n * (reverse ? 241.82 : 285.83)).toFixed(2).replace(".", ",");
          assert.ok((await text("#hal-iz")).includes("= −" + end + " kJ"));
        }
      }
      break;
    }
    case "kimyasal-kinetik": {
      await el("#saat-an").press("ArrowRight");
      assert.equal(await text("#saat-dakika"), "5 dk");
      for (const factor of [1, 2, 4]) {
        await el("#saat-hiz").selectOption(String(factor));
        for (const minute of [0, 1, 2, 4, 8, 12]) {
          await range("#saat-an", minute);
          const pct = f => "%" + (80 * (1 - Math.pow(.5, minute * f / 4))).toLocaleString("tr-TR", { maximumFractionDigits: 2 });
          const note = await text("#saat-sonuc");
          assert.ok(note.includes("solda " + pct(1) + ", sağda " + pct(factor)));
          assert.equal((await el("#saat-kadran text").allTextContents())[4], pct(factor));
          if (minute && factor > 1) assert.ok(note.includes("sağda " + 4 / factor + " dakikada"));
        }
      }
      await el("#saat-hiz").selectOption("2");
      await range("#saat-an", 4);
      assert.match(await text("#saat-sonuc"), /solda %40, sağda %60/);
      break;
    }
    case "kimyasal-denge-ve-gibbs-enerjisi": {
      await el("#karisim-b").press("ArrowLeft");
      assert.equal(await text("#karisim-miktar"), "5 mmol");
      for (const [k, target] of [[.5, 4], [1, 6], [2, 8]]) {
        await el("#karisim-k").selectOption(String(k));
        for (const b of [1, target - 1, target, target + 1, 11]) {
          await range("#karisim-b", b);
          const groups = el("#karisim-dizileri g");
          assert.equal(await groups.first().locator("rect").count(), b);
          assert.equal(await groups.last().locator("circle").count(), 12 - target);
          const note = await text("#karisim-sonuc");
          const dg = (2.479 * Math.log(b / (12 - b) / k)).toLocaleString("tr-TR", { maximumFractionDigits: 2 });
          assert.ok(note.includes("ΔG ≈ " + dg + " kJ/mol"));
          assert.ok(note.includes(b === target ? "hızları eşit" : b < target ? "İleri" : "Geri"));
          assert.ok((await text("#karisim-dizileri")).includes(b === target ? "Net değişim yok" : Math.abs(b - target) + " mmol net"));
        }
      }
      await range("#karisim-b", 6);
      assert.match(await text("#karisim-sonuc"), /-1,72.*İleri.*8 mmol/);
      break;
    }
    case "cozeltiler-ve-koligatif-ozellikler": {
      await el("#donma-su").press("ArrowRight");
      assert.equal(await text("#donma-kutle"), "1 kg");
      for (const type of [1, 2, 3]) {
        await el("#donma-tur").selectOption(String(type));
        for (const kg of [.5, .75, 1, 1.25, 1.5, 1.75, 2]) {
          await range("#donma-su", kg);
          const point = "−" + (1.86 * (type / 20 / kg)).toLocaleString("tr-TR", { maximumFractionDigits: 3 }) + " °C";
          const note = await text("#donma-sonuc");
          assert.ok(note.includes("solda −0,186 °C, sağda " + point));
          assert.equal(await el("#donma-kaplar text").last().textContent(), point);
          assert.ok(note.includes(kg === type / 2 ? "Eşitledin" : kg < type / 2 ? "Sağdaki daha" : "Soldaki daha"));
        }
      }
      await range("#donma-su", 1.5);
      assert.match(await text("#donma-sonuc"), /0,15 mol.*1,5 kg.*Eşitledin/);
      break;
    }
    case "asit-baz-titrasyonu": {
      await checkExperimentIds([
        "deney-sicrama-derisimle-kisalir",
        "deney-yari-yolda-ph-pka-ve-ne-zaman-degil",
        "deney-esdegerlik-7-de-degil-hcn-de-sicrama-da-yok",
        "deney-fosforik-asit-uc-proton-iki-basamak"
      ]);
      await el("#damla-sayi").press("ArrowRight");
      assert.equal(await text("#damla-hacim"), "24,95 mL");
      for (const [c, expected] of [["0.1", ["3,70", "4,00", "7,00", "10,00", "10,30"]],
                                   ["0.001", ["5,70", "6,00", "7,00", "8,00", "8,30"]]]) {
        await el("#damla-derisim").selectOption(c);
        for (const [n, ph] of expected.entries()) {
          await range("#damla-sayi", n);
          assert.equal(await text("#damla-ph"), ph);
          assert.equal(await el("#damla-okumalar circle").count(), n + 1);
          assert.equal(await el("#damla-imlec").getAttribute("cx"), String(34 + 44*n));
          assert.match(await text("#damla-sonuc"), n < 2 ? /HCl hâlâ fazla/ : n === 2 ? /Eşdeğerlikte/ : /NaOH fazla/);
        }
        assert.ok((await text("#damla-sonuc")).includes(c === "0.1" ? "6,60" : "2,60"));
      }
      assert.equal(await el('#defter-laboratuvar a[href="#esdegerlik-atolyesi"]').count(), 1);
      break;
    }
    case "ph-indikator": {
      await checkExperimentIds([
        "deney-ph-7-00-ne-zaman-notrdur",
        "deney-kisa-yol-nerede-yanilir",
        "deney-bromtimol-mavisi-renk-tayf-ve-es-sogurma-noktasi",
        "deney-pk-sub-in-sub-i-olcmek-dokuz-tampon-bir-sigmoit"
      ]);
      await el("#isik-deger").press("ArrowRight");
      assert.equal(await text("#isik-ayar"), "6,1");
      for (const nm of ["616", "498"]) {
        await el("#isik-sec").selectOption(nm);
        for (const [ph, share, absorbance] of [[6, "7,4", "0,059"], [7.1, "50,0", "0,400"], [8, "88,8", "0,711"]]) {
          await range("#isik-deger", ph);
          assert.ok((await text("#isik-baz")).includes("%" + share));
          assert.equal(await text("#isik-sogurma"), "A = " + (nm === "498" ? "0,089" : absorbance));
          const light = Number((await text("#isik-yuzde")).slice(1).replace(",", "."));
          const a = nm === "498" ? .089 : Number(absorbance.replace(",", "."));
          assert.ok(Math.abs(light - 100 * 10 ** -a) < .2);
        }
      }
      assert.match(await text("#isik-sonuc"), /eşit ölçüde/);
      break;
    }
    case "elektrokimya": {
      await checkExperimentIds([
        "deney-isaret-bir-yondur-cevir-dengele-ters-dondur",
        "deney-on-bin-kat-seyrelt-sonra-egimi-kendin-olc",
        "deney-ayni-yuk-farkli-kutleler-formulun-sessiz-kosulu",
        "deney-pili-ne-bitirir-gerilim-mi-madde-mi"
      ]);
      await el("#ibre-direnc").press("ArrowRight");
      assert.equal(await text("#ibre-ohm"), "110 Ω");
      const dec = (value, digits) => value.toFixed(digits).replace(".", ",");
      for (const mode of ["acik", "kapali"]) {
        await el("#ibre-anahtar").selectOption(mode);
        for (const r of [50, 100, 200, 250]) {
          await range("#ibre-direnc", r);
          const current = mode === "acik" ? 0 : 1.0988 / r;
          assert.equal(await text("#ibre-v"), "1,099 V");
          assert.equal(await text("#ibre-i"), dec(current * 1000, 1) + " mA");
          assert.ok((await text("#ibre-sonuc")).includes(current ? dec(current * 60, 3) + " C" : "yük 0 C"));
        }
      }
      assert.match(await text("#gE0"), /1.099 V/);
      break;
    }
    case "spektroskopi-beer-lambert": {
      await el("#isik-boya").press("ArrowRight");
      assert.match(await text("#isik-sonuc"),/İki küvet de.*iki katına/);
      for (const c of [1,2,3]) {
        await range("#isik-boya",c);
        for (const l of [1,2,3]) {
          await range("#isik-mesafe",l);
          const value = async id => Number((await text(id)).replace(/^[^0-9]+/,"").replace(",","."));
          assert.ok(Math.abs(await value("#isik-pay") - 100 / 2 ** (c*l)) < 0.00051);
          assert.ok(Math.abs(await value("#isik-abs") - Math.LOG10E*Math.LN2*c*l) < 0.00051);
          assert.equal(await el("#isik-kuvet").getAttribute("width"),String(50*l));
          assert.equal((await text("#isik-sonuc")).includes("İki küvet de"),c*l===2);
        }
      }
      await range("#isik-boya",1);
      await range("#isik-mesafe",2);
      assert.match(await text("#isik-sonuc"),/koşulu da eşitledin/);
      break;
    }
    case "organik-kimya-ve-izomeri": {
      const structures = new Map();
      for (const fourth of [2,3]) {
        await el("#iskelet-dort").selectOption(String(fourth));
        for (const fifth of [1,2,3,4]) {
          await el("#iskelet-bes").selectOption(String(fifth));
          const name = (await text("#iskelet-ad")).split(" · ")[0];
          structures.set(name,(structures.get(name)||0)+1);
          const degrees = [0,0,0,0,0];
          for (const [i,parent] of [1,2,fourth,fifth].entries()) {
            degrees[i+1]++;
            degrees[parent-1]++;
          }
          const hydrogens = (await el("#iskelet-atomlar text").allTextContents()).filter(t=>t.endsWith(" H")).map(parseFloat);
          assert.deepEqual(hydrogens,degrees.map(n=>4-n));
          assert.equal(hydrogens.reduce((a,b)=>a+b),12);
          assert.equal(await el("#iskelet-baglar line").count(),4);
          const length = name === "pentan" ? 5 : name === "2-metilbütan" ? 4 : 3;
          assert.ok((await text("#iskelet-sonuc")).includes("zincirde "+length));
        }
      }
      assert.deepEqual(Object.fromEntries(structures),{"pentan":2,"2-metilbütan":5,"2,2-dimetilpropan":1});
      break;
    }
    case "kimya-muhendisligi": {
      await el("#seri-sayi").press("ArrowRight");
      assert.equal(await text("#seri-secim"),"%75");
      for (const q of [5,10,15,20]) {
        await range("#seri-debi",q);
        for (const n of [1,2,3,4]) {
          await range("#seri-sayi",n);
          const value = str => Number(str.slice(1).replace(",","."));
          let a = 100;
          const m = 0.2*100/n;
          const outputs = await el("#seri-kaplar text").allTextContents();
          assert.equal(outputs.length,n);
          for (const reading of outputs) {
            a = a*q/(q+m);
            assert.ok(Math.abs(value(reading)-a)<0.05001);
          }
          assert.ok(Math.abs(value(await text("#seri-secim"))+a-100)<0.05001);
          assert.ok(Math.abs(value(await text("#seri-boru"))-100*(1-Math.exp(-20/q)))<0.05001);
          assert.equal((await text("#seri-sonuc")).includes("Hedefe ulaştın"),a<20 && n>1);
        }
      }
      await range("#seri-debi",10);
      assert.equal(await text("#seri-secim"),"%80,2");
      await range("#seri-sayi",3);
      assert.equal(await text("#seri-secim"),"%78,4");
      break;
    }
    case "mantik-devresi": {
      await checkExperimentIds([
        "deney-fazladan-bir-terim-once-tabloya-sonra-haritaya-sor",
        "deney-iki-nor-ve-bir-dongu-ayni-giris-iki-farkli-cikis",
        "deney-elde-zinciri-bit-sayisini-ikiye-katla-sureyi-olc",
        "deney-kilit-mi-flip-flop-mu-kenara-fazla-yaklasan-veri"
      ]);
      const birds = async (n, seen) => {
        assert.equal(await el("#tunek-kuslar use").count(), n);
        assert.equal(await text("#tunek-sayi"), ["00₂ = 0", "01₂ = 1", "10₂ = 2"][n]);
        assert.equal(await text("#tunek-bit"), String(seen));
        assert.equal(await text("#tunek-durum"), seen ? "Evet" : "Hayır");
        assert.ok((await text("#tunek-sonuc")).includes(n + " kuş var. Bellek " + seen));
      };
      await birds(1, 0);
      for (const [name, count, seen] of [
        ["a", 0, 0], ["b", 1, 0], ["a", 2, 1], ["yeni", 2, 1],
        ["b", 1, 1], ["a", 0, 1], ["yeni", 0, 0], ["a", 1, 0],
        ["b", 2, 1], ["a", 1, 1], ["yeni", 1, 0]
      ]) {
        await el("#tunek-" + name).press(name === "yeni" ? "Enter" : "Space");
        await birds(count, seen);
      }
      break;
    }
    case "mantik-kapilari": {
      await checkExperimentIds([
        "deney-iki-tane-1-iki-farkli-veya",
        "deney-bir-ornek-onaylar-karsi-ornek-curutur",
        "deney-toplam-biti-sifir-olsa-da-toplam-sifir-degil",
        "deney-tasimanin-dort-basamaklik-yolculugu"
      ]);
      await el("#puan-ilk").press("ArrowRight");
      assert.match(await text("#puan-sonuc"), /8 \+ 1 = 9.*1 ışık değişti.*Elde oluşmadı/);
      for (const width of [4, 5]) {
        await el("#puan-bes").setChecked(width === 5);
        for (let n = 0; n <= 15; n++) {
          await range("#puan-ilk", n);
          const end = (n + 1) % (2 ** width);
          const changed = (n ^ end).toString(2).split("1").length - 1;
          assert.equal(await text("#puan-ekran"), "Tabelada " + end.toString(2).padStart(width, "0") + "₂ = " + end);
          assert.equal(await el("#puan-iz circle").count(), 2 * width);
          assert.equal(await el("#puan-iz path[stroke-linecap]").count(), n.toString(2).match(/1*$/)[0].length);
          const note = await text("#puan-sonuc");
          assert.ok(note.includes(changed + " ışık değişti"));
          assert.equal(note.includes("Son elde dışarı çıktı"), end === 0);
        }
      }
      break;
    }
    case "bilgisayar-sistemleri-ve-mimarisi": {
      await checkExperimentIds([
        "deney-0-1-0-2-neden-0-3-degil",
        "deney-bekleme-kac-cevrim-tutar-tahminci-donguyu-ogrenir-mi",
        "deney-satir-satir-mi-sutun-sutun-mu",
        "deney-cekirdek-eklemek-ne-zaman-zarar-eder"
      ]);
      for (const forward of [false, true]) {
        await el("#komut-ilet").setChecked(forward);
        for (const m of [0, 1, 2]) {
          await el("#komut-ara").selectOption(String(m));
          const wait = forward ? 0 : 2 - m;
          assert.equal(await text("#komut-toplam"), "4 komut  ·  " + (8 + wait) + " çevrim");
          const sequence = await el("#komut-takvim g text").allTextContents();
          assert.equal(sequence.filter(c => c === "–").length, wait);
          assert.equal(sequence.filter(c => c !== "–").join(""), "GÇİBY".repeat(4));
          const labels = (await el("#komut-takvim > text").allTextContents()).slice(-4);
          assert.equal(labels.indexOf("Kullan"), m + 1);
          const note = await text("#komut-sonuc");
          assert.ok(note.includes(wait + " çevrim bekleme"));
          assert.ok(note.includes("sonucu " + (forward ? m + 6 : 8) + ". çevrimde yazar"));
        }
      }
      await el("#komut-ara").selectOption("0");
      break;
    }
    case "makine-dili-assembly-c": {
      await checkExperimentIds(["deney-dongunun-bedeli-5n-6", "deney-bir-c-satiri-kac-komut-eder",
        "deney-yigin-ne-kadar-derine-iner-ne-zaman-tasar", "deney-elde-ile-tasma-ayni-sey-degil"]);
      await el("#topla-sayi").press("ArrowRight");
      assert.equal(await text("#topla-deger"), "5");
      await el("#topla-sayi").press("Home");
      assert.ok(await el("#topla-azalt").isDisabled());
      await el("#topla-artir").click();
      assert.equal(await text("#topla-deger"), "1");
      await el("#topla-sayi").press("End");
      assert.ok(await el("#topla-artir").isDisabled());
      await el("#topla-azalt").click();
      await el("#topla-azalt").click();
      assert.equal(await text("#topla-deger"), "253");
      for (const dest of [1, 2]) {
        await el("#topla-hedef").selectOption(String(dest));
        assert.equal(await text("#topla-c"), dest === 1 ? "x = x + y" : "y = y + x");
        assert.equal(await text("#topla-hedef-bit"), dest === 1 ? "001" : "010");
        assert.equal(await text("#topla-kaynak-bit"), dest === 1 ? "00000010" : "00000001");
        for (const n of [0, 4, 124, 252, 254, 255, 253]) {
          await range("#topla-sayi", n);
          const v = (3 + n) % 256, x = dest === 1 ? v : 3, y = dest === 1 ? n : v;
          assert.deepEqual(await el("#topla-yazmaclar text").allTextContents(), ["R1 = " + x, "R2 = " + y]);
          assert.equal(await text("#topla-islem"), "3 + " + n + " = " + (3 + n) + "   ·   elde " + Number(n >= 253));
          const note = await text("#topla-sonuc");
          assert.ok(note.includes("R1 = " + x + ", R2 = " + y));
          assert.equal(note.includes("İkisini de başardın"), dest === 2 && n === 253);
        }
      }
      break;
    }
    case "isaretciler-ve-bellek-yonetimi": {
      await checkExperimentIds(["deney-adim-turun-boyu-kadardir", "deney-bellek-var-ama-bitisik-degil",
        "deney-sekiz-baytlik-diziye-dokuzuncu-harf", "deney-dongu-sayaci-sifira-indirmez"]);
      await el("#olcum-adim").press("End");
      assert.match(await text("#olcum-sonuc"), /adres 108.*bir ötesindesin/);
      for (const [type, width] of [["char", 1], ["short", 2], ["int", 4]]) {
        await el("#olcum-tur").selectOption(type);
        assert.equal(await el("#olcum-dizi rect").count(), width * 4);
        for (const k of [0, 1, 3, 4, 2]) {
          await range("#olcum-adim", k);
          const addr = 100 + width * k;
          assert.equal(await text("#olcum-hesap"), "100 + " + k + " × " + width + " = " + addr);
          assert.equal(await text("#olcum-deger"), k === 4 ? "Dizinin sonu  ·  okuma yok" : "a[" + k + "] = " + (k + 1) * 10);
          const note = await text("#olcum-sonuc");
          assert.ok(note.includes("adres " + addr + "."));
          assert.equal(note.includes("Buldun"), width === 4 && k === 2);
          assert.equal(note.includes("Okunan değer"), k < 4);
        }
      }
      break;
    }
    case "isletim-sistemleri-ve-linux": {
      await checkExperimentIds(["deney-konvoy-uzun-is-ondeyse-herkes-bekler", "deney-belady-bir-cerceve-fazla-bir-hata-fazla",
        "deney-kayip-guncelleme-6-beklerken-2", "deney-adi-sildim-veri-duruyor"]);
      await el("#gecis-dilim").press("ArrowRight");
      assert.equal(await text("#gecis-sure"), "2 birim");
      for (const [order, runs] of [["ABC", ["ABCABA", "AABBCA", "AAABBC"]], ["CBA", ["CBABAA", "CBBAAA", "CBBAAA"]]]) {
        await el("#gecis-sira").selectOption(order);
        for (const [index, run] of runs.entries()) {
          await range("#gecis-dilim", index + 1);
          const paid = [...run].map((job, i) => (i && job !== run[i - 1] ? "G" : "") + job).join("");
          assert.equal((await el("#gecis-sifir g text").allTextContents()).join(""), run);
          assert.equal((await el("#gecis-bir g text").allTextContents()).join(""), paid);
          const note = await text("#gecis-sonuc");
          assert.ok(note.includes("Alt sırada C " + paid.indexOf("C") + " anında"));
          assert.ok(note.includes((paid.length - 6) + " birim geçiş = " + paid.length + " birim"));
          assert.equal(note.includes("Hedefe ulaştın"), order === "CBA" && index > 0);
        }
      }
      assert.equal(await el('#defter-laboratuvar a[href="#uc-cizim-atolyesi"]').count(), 1);
      break;
    }
    case "internet-ve-ag-teknolojileri": {
      await checkExperimentIds(["deney-kopan-baglanti-biten-omur", "deney-ayni-kanal-uc-protokol",
        "deney-onek-uzadikca-ag-daralir", "deney-onbellek-isininca-kac-soru-kalir"]);
      await el("#kartal-adim").press("ArrowRight");
      assert.match(await text("#kartal-sonuc"), /AL tekrar geldi.*4\. sırada.*2 harf/);
      for (const [order, prefixes, repeat] of [
        ["0221", ["—", "KAR", "KAR", "KAR", "KARTAL"], 3],
        ["1210", ["—", "—", "—", "—", "KARTAL"], 3],
        ["2012", ["—", "—", "KAR", "KARTAL", "KARTAL"], 4]
      ]) {
        await el("#kartal-sira").selectOption(order);
        for (const [step, prefix] of prefixes.entries()) {
          await range("#kartal-adim", step);
          assert.equal(await text("#kartal-metin"), "Uygulamaya teslim · " + prefix);
          assert.equal((await text("#kartal-sonuc")).includes("tekrar geldi"), step === repeat);
          assert.equal(await el('#kartal-bellek rect[stroke-width="3"]').count(), prefix === "KARTAL" ? 0 : 1);
        }
      }
      break;
    }
    case "bicimsel-diller-ve-otomata-teorisi": {
      await checkExperimentIds(["deney-dort-daire-neyi-hatirliyor-kac-dizgiyi-geciriyor", "deney-bir-durum-ekle-dfa-ikiye-katlansin",
        "deney-dort-daireyi-tek-satira-sigdir-sonra-siniri-as", "deney-ayni-dizgi-kac-agac"]);
      for (const base of ["", "00", "10", "011", "101"]) {
        await el("#cift-kok").selectOption(base);
        for (const suffix of ["", "0", "1", "00", "01", "10", "11"]) {
          await el("#cift-ek").selectOption(suffix);
          const word = base + suffix;
          const ones = word.replaceAll("0", "").length;
          const zeros = word.length - ones;
          assert.equal(await text("#cift-bir"), ones % 2 ? "Ret" : "Kabul");
          assert.equal(await text("#cift-ikisi"), ones % 2 || zeros % 2 ? "Ret" : "Kabul");
          assert.equal(await el("#cift-iz circle").count(), 2 * (word.length + 1));
          assert.ok((await text("#cift-sonuc")).startsWith((word || "ε") + " dizgisinde " + zeros + " tane 0 ve " + ones + " tane 1"));
        }
      }
      break;
    }
    case "hesaplama-teorisi": {
      await checkExperimentIds(["deney-palindrom-makinesi-girdi-iki-katina-cikinca-adim-kac-katina-cikar",
        "deney-mesgul-kunduz-durmadi-ile-durmaz-ayni-sey-mi", "deney-ayni-terim-iki-sira-fact-3-ve-atilan-arguman",
        "deney-kosegen-tablosu-butceyi-buyutunce-soru-isaretleri-biter-mi"]);
      await el("#hucre-adim").press("ArrowRight");
      assert.match(await text("#hucre-sonuc"), /1111.*4\. adımda durdu/);
      for (const n of [1, 3, 5]) {
        await el("#hucre-girdi").selectOption("1".repeat(n));
        for (const mode of ["yaz", "don"]) {
          await el("#hucre-secim").selectOption(mode);
          for (const limit of [0, n - 1, n, n + 1, 8]) {
            await range("#hucre-adim", limit);
            const halted = mode === "yaz" && limit > n;
            const steps = halted ? n + 1 : limit;
            assert.equal(await text("#hucre-durum"), "Adım " + steps + " · Durum " + (halted ? "dur" : "tara"));
            const head = steps <= n ? steps : halted ? n : n - ((steps - n) % 2);
            assert.equal(await text("#hucre-iz g:last-child text"), String(head));
            const feedback = await text("#hucre-sonuc");
            assert.equal(feedback.includes("sonsuza kadar"), mode === "don" && limit > n);
            if (mode === "don" && limit > n) {
              const earlier = limit === 2 ? "Başlangıçta" : (limit - 2) + ". adımın sonunda";
              assert.ok(feedback.includes(earlier + " ve " + limit + ". adımın sonunda"));
            }
            assert.ok(feedback.startsWith("Bant " + "1".repeat(n + Number(halted)) + ","));
          }
        }
      }
      break;
    }
    case "yazilim-muhendisligi": {
      const middle = el("#gece-ekle"), day = el("#gece-tarih");
      await middle.press("Space");
      assert.match(await text("#gece-sonuc"), /2\/3.*00\.00 satışı/);
      for (const [rule, wrong] of [["gec",1],["tam",-1],["erken",0]]) {
        await el("#gece-kural").selectOption(rule);
        for (const include of [true,false]) {
          await middle.setChecked(include);
          for (const check of [true,false]) {
            await day.setChecked(check);
            const outcomes = await el("#gece-satislar g text:last-child").allTextContents();
            const expected = [0,1,2].map(i => !include && i===1 ? "Atlandı" : check && wrong===i ? "Hata" : "Geçti");
            assert.deepEqual(outcomes, expected);
            const msg = await text("#gece-sonuc");
            assert.ok(msg.startsWith(expected.filter(x=>x==="Geçti").length + "/" + (include?3:2)));
            assert.equal(msg.includes("hiç bakmadın"),!check);
          }
        }
      }
      await day.check();
      await middle.check();
      await el("#gece-kural").selectOption("gec");
      break;
    }
    case "siber-guvenlik": {
      await el("#arsiv-ac").press("Space");
      assert.match(await text("#arsiv-sonuc"),/3\/3.*Dünkü/);
      for (const copy of ["eksik","dun","bugun"]) {
        await el("#arsiv-kopya").selectOption(copy);
        for (const ref of ["dun","bugun","yok"]) {
          await el("#arsiv-kayit").selectOption(ref);
          const matches = ref==="yok" ? 0 : ref===copy ? 3 : copy==="eksik" && ref==="dun" ? 1 : 2;
          const symbols = await el("#arsiv-liste g text:nth-of-type(2)").allTextContents();
          assert.equal(symbols.filter(x=>x==="=").length, matches);
          for (const open of [false,true]) {
            await el("#arsiv-ac").setChecked(open);
            const note = await text("#arsiv-sonuc");
            assert.ok(note.startsWith(ref==="yok"?"Karşılaştırma kaydı yok":matches+"/3"));
            assert.equal(note.includes("C satırı eksik"),copy==="eksik");
            assert.equal(note.includes("program doğrulandı"),open && copy==="bugun" && copy===ref);
          }
        }
      }
      await el("#arsiv-kayit").selectOption("dun");
      break;
    }
    case "kuantum-hesaplama": {
      await el("#evre-aci").press("ArrowRight");
      assert.equal(await text("#evre-oku"),"15°");
      for (const measured of [true,false]) {
        await el("#evre-ara").setChecked(measured);
        for (let a = 0; a <= 180; a += 15) {
          await range("#evre-aci",a);
          const values = (await el("#evre-toplam g text:last-child").allTextContents()).map(s=>Number(s.slice(1).replace(",",".")));
          const p = measured ? 50 : 50 + 50*Math.cos(a*Math.PI/180);
          assert.ok(Math.abs(values[0]-p)<0.051 && Math.abs(values[1]-100+p)<0.051);
          const bars = await el("#evre-toplam g rect:last-of-type").evaluateAll(nodes=>nodes.map(n=>Number(n.getAttribute("width"))));
          assert.ok(Math.abs(bars[0]+bars[1]-138)<1e-6);
          assert.equal(await el("#evre-toplam line").count(),measured ? 0 : 4);
        }
      }
      await range("#evre-aci",90);
      assert.match(await text("#evre-sonuc"),/İki sonuç da %50/);
      assert.equal(await el('#defter-laboratuvar a[href="#ara-olcum-atolyesi"]').count(),1);
      break;
    }
    case "derin-zaman-ve-radyometrik-tarihleme": {
      await checkExperimentIds([
        "deney-baslangic-orani-gerekmez",
        "deney-acik-sistem-mswd-yi-patlatir",
        "deney-konkordiya-kursun-kaybini-geri-sarar",
        "deney-ani-yok-olus-kademeli-gorunum"
      ]);
      assert.match(await text("#kul-sonuc"), /64 Ma.*Sıraya uyuyor/);
      await el("#kul-olc").press("Space");
      assert.match(await text("#kul-sonuc"), /64 Ma.*Çok genç/);
      for (const bound of [60, 66]) {
        await el("#kul-olc").setChecked(bound === 66);
        assert.equal(Number(await el("#kul-olasi").getAttribute("width")), (80-bound)*9);
        for (const age of [59, 60, 64, 66, 67, 79, 80, 83, 72]) {
          await range("#kul-yas", age);
          assert.ok((await text("#kul-sonuc")).includes(age <= bound ? "Çok genç" : age >= 80 ? "Çok yaşlı" : "Sıraya uyuyor"));
          assert.equal(await el("#kul-ok").getAttribute("transform"), "translate(" + (180 + (age - 70) * 9) + " 0)");
        }
      }
      break;
    }
    case "levha-tektonigi": {
      await checkExperimentIds([
        "deney-yas-mi-uzaklik-mi-dikey-eksende-olmali",
        "deney-derinlik-hiza-mi-bagli-yasa-mi",
        "deney-asimetrik-sirt-ve-sirt-sicramasi",
        "deney-hawaii-den-levha-hizi-dagdan-kok-buzdan-geri-sekme"
      ]);
      assert.equal(await el("#sirt-seritler rect").count(), 10);
      await el("#sirt-hiz").press("ArrowLeft");
      assert.match(await text("#sirt-sonuc"), /25 mm.*45 .*75 .*120 km/);
      for (const age of [1, 4, 3]) {
        await range("#sirt-yas", age);
        for (const west of [10, 15, 20, 25, 30]) {
          await range("#sirt-hiz", west);
          const east = 40 - west;
          assert.equal(Number(await el("#sirt-b").getAttribute("cx")), 180 - west * age * 1.25);
          assert.equal(Number(await el("#sirt-d").getAttribute("cx")), 180 + east * age * 1.25);
          assert.ok((await text("#sirt-sonuc")).includes(west*age + " + " + east*age + " = " + 40*age + " km"));
        }
      }
      break;
    }
    case "depremler-ve-sismik-dalgalar": {
      await checkExperimentIds([
        "deney-sivida-s-dalgasi-ne-olur",
        "deney-yaklasik-yuzde-bes-yanlis-hiz-modeli",
        "deney-bir-birim-buyukluk-kac-kat",
        "deney-eksik-katalog-egri-b-ve-olasilik"
      ]);
      assert.equal(await el("#ucuncu-aday").getAttribute("opacity"), "0");
      await el("#ucuncu-veri").selectOption("b");
      assert.equal(await el("#ucuncu-aday").getAttribute("opacity"), "1");
      assert.match(await text("#ucuncu-sonuc"), /İki aday var/);
      for (const [delay, result] of [[8, "Güneydeki aday"], [5, "İki aday da elendi"], [2, "Kuzeydeki aday"]]) {
        await el("#ucuncu-veri").selectOption(String(delay));
        assert.ok((await text("#ucuncu-sonuc")).includes(result));
        assert.equal(Number(await el("#ucuncu-c").getAttribute("r")), delay*15);
        assert.equal((await el("#ucuncu-kuzey").getAttribute("fill")) === "#fff", delay === 2);
        assert.equal((await el("#ucuncu-guney").getAttribute("fill")) === "#fff", delay === 8);
      }
      break;
    }
    case "atmosfer-ve-hava": {
      await checkExperimentIds(["deney-tek-sicaklik-neden-yetmez", "deney-fohn-ruzgar-altindaki-sicak-ruzgar",
        "deney-kararli-hava-yaylanir-kararsiz-hava-kacar", "deney-ruzgar-alcaga-neden-esmez"]);
      await el("#damla-ciy").press("ArrowRight");
      assert.equal(await text("#damla-ciy-oku"), "8 °C");
      for (const top of [250, 1000, 2250, 1500]) {
        await range("#damla-zirve", top);
        for (const dew of [4, 6, 8, 10, 14, 16, 18, 12]) {
          await range("#damla-ciy", dew);
          const base = 125 * (20 - dew);
          const note = await text("#damla-sonuc");
          assert.equal(await text("#damla-taban"), "Doyma · " + base.toLocaleString("tr-TR") + " m");
          assert.equal(await el("#damla-bulut").getAttribute("opacity"), top > base ? "1" : "0");
          assert.equal(note.includes("Tam zirvede"), top === base);
          assert.equal(note.includes("Yamaçta bulut oluşmaz"), top < base);
          assert.equal(note.includes("Hedefi buldun"), top === 1500 && dew === 12);
        }
      }
      assert.equal(await el('#defter-laboratuvar a[href="#yamac-bulutu-atolyesi"]').count(), 1);
      break;
    }
    case "iklim-ve-sera-etkisi": {
      await checkExperimentIds(["deney-isi-sigasi-yolu-degistirir-dengeyi-degil", "deney-bir-katman-iki-katman-uydurma",
        "deney-logaritma-ve-iki-zaman-olcegi", "deney-iki-iklim-tek-gunes"]);
      await el("#aki-oran").press("ArrowLeft");
      assert.equal(await text("#aki-oku"), "%90");
      for (const incoming of [180, 240]) {
        await el("#aki-az").setChecked(incoming === 180);
        for (const percent of [0, 20, 40, 60, 80, 100, 50]) {
          await range("#aki-oran", percent);
          const [sun, surface, through, up, down] = (await el("#aki-oklar text").allTextContents())
            .map(value => Number(value.replace(",", ".")));
          assert.equal(sun, incoming);
          assert.equal(up, down);
          assert.ok(Math.abs(through + up - sun) < .11);
          assert.ok(Math.abs(surface - down - sun) < .11);
          assert.ok(Math.abs(percent * surface / 100 - 2 * down) < .16);
          assert.equal((await text("#aki-sonuc")).includes("Hedefi buldun"), percent === 50 && incoming === 240);
        }
      }
      assert.match(await text("#aki-uzay"), /160 \+ 80 = 240/);
      break;
    }
    case "okyanus-ve-gelgitler": {
      await checkExperimentIds(["deney-uzakligin-kupu", "deney-on-dort-bucuk-gunluk-vuru-ve-kayit-uzunlugu",
        "deney-esit-yogunlukta-iki-su-karisinca-batar", "deney-tsunami-jet-hizinda-ruzgar-dalgasi-degil"]);
      await el("#iskele-aci").press("ArrowRight");
      assert.equal(await text("#iskele-derece"), "15°");
      for (const [angle, gap] of [[0, "80"], [45, "63,2"], [90, "40"], [135, "63,2"], [180, "80"]]) {
        await range("#iskele-aci", angle);
        assert.equal((await text("#iskele-fark")).trim().split(/\s+/)[1], gap);
        assert.equal((await text("#iskele-sonuc")).includes("En dar"), angle === 90);
        await el("#iskele-yalniz").check();
        assert.match(await text("#iskele-fark"), /60 cm/);
        await el("#iskele-yalniz").uncheck();
      }
      assert.equal(await text("#iskele-evre"), "Dolunay");
      assert.equal(await el('#defter-laboratuvar a[href="#iki-limanda-gelgit-atolyesi"]').count(), 1);
      break;
    }
    case "ay-evreleri": {
      await checkExperimentIds(["deney-yarim-ay-ne-zaman-gercekten-yarim", "deney-ay-neden-her-gun-gec-kalir",
        "deney-kac-yeni-ay-tutulma-olur", "deney-mevsimler-uzakliktan-mi"]);
      for (const [a, percent] of [[0, 0], [180, 100], [360, 0], [90, 50], [120, 75], [60, 25]]) {
        await range("#ikiz-aci", a);
        assert.equal(await text("#ikiz-pay"), "%" + percent + " aydınlık");
        assert.equal(await el("#ikiz-cevir").isDisabled(), a % 180 === 0);
        if (a % 180 === 0) continue;
        assert.match(await text("#ikiz-sonuc"), /Sağ kenar aydınlık/);
        assert.ok(parseFloat(await el("#ikiz-bakis").getAttribute("y2")) < 110);
        await el("#ikiz-cevir").press("Enter");
        assert.equal(await el("#ikiz-aci").inputValue(), String(360 - a));
        assert.match(await text("#ikiz-sonuc"), /Sol kenar aydınlık/);
        assert.equal(await text("#ikiz-pay"), "%" + percent + " aydınlık");
        assert.ok(parseFloat(await el("#ikiz-bakis").getAttribute("y2")) > 110);
      }
      break;
    }
    case "gunes-sistemi": {
      await checkExperimentIds(["deney-bir-metrelik-gunes-ve-25-saniyelik-isik", "deney-ayni-formul-farkli-yaricap",
        "deney-venus-un-510-kelvinlik-sirri", "deney-mars-neden-geri-gider"]);
      await range("#mars-aci", 180);
      assert.equal(await el("#mars-gonder").isDisabled(), true);
      assert.match(await text("#mars-sonuc"), /Güneş yolu kapattığı/);
      for (const [a, d, one, both] of [[0, "0,524", "4,4", "8,7"], [60, "1,341", "11,2", "22,3"], [90, "1,823", "15,2", "30,3"]]) {
        await range("#mars-aci", a);
        assert.equal(await text("#mars-mesafe"), "İki gezegen arası " + d + " AB");
        for (const [echo, time] of [[false, one], [true, both]]) {
          await el("#mars-donus").setChecked(echo);
          assert.ok((await text("#mars-sonuc")).includes(time + " dakika"));
          await el("#mars-gonder").press("Enter");
          assert.equal(await text("#mars-saat"), time + " dk");
          assert.equal(await el("#mars-sinyal").getAttribute("visibility"), "visible");
        }
      }
      break;
    }
    case "kepler-yasalari": {
      await checkExperimentIds(["deney-kacis-hizinin-sinirinda", "deney-esit-alanlar-ve-olcme-hatasi",
        "deney-kutle-dogruyu-kaydirir-egimi-degil", "deney-ikiz-yildizlar-daha-hizli-doner"]);
      for (const [e, near, far] of [[0, "12,5", "12,5"], [0.7, "23,6", "7,5"], [0.5, "20,1", "8,5"]]) {
        await range("#odak-e", e);
        await el("#odak-merkez").uncheck();
        assert.equal(await text("#odak-sari"), "Yakın %12,5");
        assert.equal(await text("#odak-yesil"), "Uzak %12,5");
        const trace = await el("#odak-anlar").innerHTML();
        await el("#odak-merkez").check();
        assert.equal(await el("#odak-anlar").innerHTML(), trace);
        assert.equal(await text("#odak-sari"), "Yakın %" + near);
        assert.equal(await text("#odak-yesil"), "Uzak %" + far);
      }
      break;
    }
    case "takimyildiz-haritasi": {
      await checkExperimentIds(["deney-kutup-yildizi-enlemini-soyler-02","deney-gokyuzu-saatten-hizli-doner-01",
        "deney-her-gun-3-dk-56-s-erken-ve-gece-yarisi-gokyuzu-03","deney-formulle-tarama-ayni-saniyeyi-bulur-mu-04"]);
      for (const distance of [30,15]) {
        await el("#kutup-yakin").setChecked(distance === 15);
        for (const lat of [0,15,20,30,40,45]) {
          await range("#kutup-enlem", lat);
          assert.equal(await text("#kutup-alt-deger"), String(lat-distance).replace("-","−") + "°");
          assert.equal(await text("#kutup-ust-deger"), lat+distance + "°");
          assert.match(await text("#kutup-sonuc"), lat === distance ? /teğet/ : lat < distance ? /bir bölümünde/ : /bütün tur/);
          for (const hour of [0,6,12,18,24]) {
            await range("#kutup-saat",hour);
            const alt = parseFloat((await text("#kutup-an")).replace("−","-").replace(",","."));
            if (hour % 12 === 0) assert.equal(alt, hour === 12 ? lat-distance : lat+distance);
            const hidden = (await el("#kutup-yolcu").getAttribute("opacity")) !== "1";
            assert.equal(hidden, alt < 0);
          }
        }
      }
      await range("#kutup-enlem",15);
      await range("#kutup-saat",12);
      break;
    }
    case "yildiz-yasam-dongusu": {
      await checkExperimentIds(["deney-sicak-ama-sonuk-sirius-b-nin-boyu","deney-cetvelsiz-yaricap-h-r-diyagrami-ve-betelgeuse",
        "deney-agir-yildiz-kisa-yasar-ama-tek-us-yetmez","deney-sinirda-dogmak-son-durak-ve-r-sub-s-sub"]);
      await el("#ikiz-r").press("End");
      assert.match(await text("#ikiz-sonuc"), /Güçler eşit/);
      for (const t of [3000,4500,6000,7500,9000,10500,12000]) {
        await range("#ikiz-t",t);
        for (const r of [.25,.75,1,2,4]) {
          await range("#ikiz-r",r);
          const n = parseFloat((await text("#ikiz-toplam")).replace(",","."));
          assert.ok(Math.abs(n - r*r*(t/6000)**4) < .000051);
        }
      }
      await range("#ikiz-r",.25);
      assert.match(await text("#ikiz-sonuc"), /Güçler eşit/);
      break;
    }
    case "gorelilik-uzayzaman": {
      await checkExperimentIds(["deney-bes-tika-karsi-dort-tik","deney-ayni-an-kime-gore","deney-ikizler-10-yila-karsi-6-yil","deney-aralik-degismez-sira-degisebilir"]);
      const years = async sel => parseFloat((await text(sel)).replace(",","."));
      for (const speed of [20,55,60,80,90]) {
        await range("#yolcu-hiz",speed);
        for (const pct of [0,25,50,100]) {
          await range("#yolcu-konum",pct);
          const t = await years("#yolcu-yer"), tau = await years("#yolcu-oz");
          const x = 6*pct/100;
          assert.ok(Math.abs(t - 100*x/speed) < .0051);
          assert.ok(Math.abs(tau - x*Math.sqrt((100/speed)**2-1)) < .0051);
        }
      }
      await range("#yolcu-hiz",80);
      assert.match(await text("#yolcu-sonuc"), /7,5 yıl.*4,5 yıl/);
      break;
    }
    case "makine-muhendisligi": {
      await checkExperimentIds([
        "deney-sicaklik-mi-basinc-orani-mi",
        "deney-avara-disli-neyi-degistirir-neyi-degistirmez",
        "deney-yay-ne-zaman-yalitir",
        "deney-bir-kure-ne-zaman-tek-sicakliktadir"
      ]);
      assert.equal(await text("#tit-mm"), "5,9 mm");
      const initial = await el("#tit-zemin").getAttribute("transform");
      await el("#tit-oynat").press("Enter");
      assert.notEqual(await el("#tit-zemin").getAttribute("transform"), initial);
      for (const damping of [.18, .5]) {
        await el("#tit-sonum").setChecked(damping === .5);
        for (const hz of [4.5, 10, 14, 14.5, 30]) {
          await range("#tit-hz", hz);
          const r = hz / 10, b = 2*damping*r;
          const ratio = Math.sqrt((1+b*b)/((1-r*r)**2+b*b));
          assert.ok(Math.abs(Number(await el("#tit-bar").getAttribute("width")) - 44*ratio) < .0001);
          assert.ok(Math.abs(Number((await text("#tit-oran")).replace(",", ".")) - ratio) <= .005);
          if (damping === .5) assert.ok((await text("#tit-sonuc")).includes(r < Math.SQRT2 ? "azalıyor" : "artıyor"));
        }
      }
      break;
    }
    case "hidrolik-sistemler": {
      await checkExperimentIds([
        "deney-ayni-debi-iki-farkli-hiz",
        "deney-hacim-verimi-ile-mekanik-verimi-ayir",
        "deney-yavaslayan-silindir-artan-motor-gucu",
        "deney-uc-ayri-durma"
      ]);
      const value = async id => parseFloat((await text(id)).replace(",", "."));
      for (const back of [false, true]) {
        await el("#mil-geri").setChecked(back);
        for (const rod of [5, 10, 30, 20]) {
          await range("#mil-alan", rod);
          assert.equal(await value("#mil-kalan"), 40-rod);
          for (const percent of [0, 50, 100]) {
            await range("#mil-zaman", percent);
            const travel = 2*percent / (back ? 40-rod : 40);
            assert.ok(Math.abs(await value("#mil-yazi") - travel) < .0051);
            assert.equal(await value("#mil-giren"), 2*percent);
            assert.ok(Math.abs(await value("#mil-cikan") - 2*percent - (back ? 1 : -1)*rod*travel) < .0051);
          }
        }
      }
      assert.match(await text("#mil-sonuc"), /İki kat hıza/);
      break;
    }
    case "plc-hidrolik-pnomatik-cnc-cadcam": {
      await checkExperimentIds([
        "deney-muhur-durdurma-ve-kopan-kablo",
        "deney-kagitta-dogru-devrede-takilan-sira",
        "deney-yay-tutmazsa-tezgah-durur",
        "deney-takimin-yaricapi-telafi-ve-iz-yuksekligi"
      ]);
      assert.match(await text("#say-toplam"), /Dolu okuma 4.*Sayaç 1/);
      for (const gap of [2, 4, 9, 10, 22]) {
        await range("#say-ara", gap);
        for (const shift of [0, 3, 4, 9, 1]) {
          await range("#say-ilk", shift);
          const seesGap = (shift+1)%10 < gap;
          assert.equal(await el("#say-noktalar .say-artis").count(), seesGap ? 2 : 1);
          assert.ok((await text("#say-sonuc")).includes(seesGap ? "0 okunan anlar" : "hiç 0 okunmadı"));
        }
      }
      break;
    }
    case "mekatronik-muhendisligi": {
      await checkExperimentIds(["deney-diyotlu-pwm-motoru-neden-hizlandirir",
        "deney-yavas-milde-sayim-hizli-milde-saat",
        "deney-ornekleme-suresi-bir-kazanctir",
        "deney-en-iyi-disli-orani-hareketin-uzunluguna-bagli-mi"]);
      for (const n of [12,24,36,72]) {
        await el("#mil-siklik").selectOption(String(n));
        for (const a of [0,29,30,42,44,54,179]) {
          await range("#mil-aci",a);
          assert.equal(await text("#mil-ilk"), Math.floor(42*n/360)+" sayım");
          assert.equal(await text("#mil-son"), Math.floor(a*n/360)+" sayım");
          assert.equal((await text("#mil-sonuc")).includes("Sayaç iki açıyı ayırdı"), Math.floor(42*n/360)!==Math.floor(a*n/360));
        }
      }
      await el("#mil-siklik").selectOption("24");
      await range("#mil-aci",54);
      break;
    }
    case "robotik-ve-kinematik": {
      await checkExperimentIds(["deney-halkanin-alani-ve-izgaranin-payi",
        "deney-iki-cozum-uc-yontem",
        "deney-gergin-kolda-patlayan-eklem-hizi",
        "deney-acilari-duz-cizgide-mi-ucu-duz-cizgide-mi-goturmeli"]);
      for (const b of [6,4]) {
        await el("#dirsek-boy").selectOption(String(b));
        for (const d of [0,1,2,6,10,12,13]) {
          await range("#dirsek-uzak",d);
          const expected = d < 6-b ? "Hedef fazla yakın." : d > 6+b ? "Hedef fazla uzak." : d === 0 ? "Sonsuz duruş var." : Math.abs(d-6) === b ? "Tek duruş var." : "İki duruş var.";
          assert.ok((await text("#dirsek-sonuc")).startsWith(expected),expected);
          assert.equal(Number(await el("#dirsek-kalem").getAttribute("cx")),90+13*Math.max(6-b,Math.min(6+b,d)));
        }
      }
      await range("#dirsek-uzak",7);
      await el("#dirsek-dal").check();
      assert.ok(Number(await el("#dirsek-eklem").getAttribute("y"))>111);
      assert.equal(await el('#defter-laboratuvar a[href="#cizici-atolyesi"]').count(),1);
      break;
    }
    case "otomotiv-muhendisligi": {
      await checkExperimentIds(["deney-piston-en-hizli-90-de-mi",
        "deney-sikistirma-orani-mi-gaz-kelebegi-mi",
        "deney-5-252-nereden-cikar-vites-ne-zaman-degismeli",
        "deney-durma-mesafesi-kilitlenen-aks-kayma-ve-devrilme"]);
      for (const b of [80,100,140,200]) {
        await range("#biyel-uzunluk",b);
        for (const a of [0,45,90,150,180]) {
          await range("#biyel-aci",a);
          const n = Number((await text("#biyel-yol")).match(/[0-9,]+/)[0].replace(",","."));
          const rad = a*Math.PI/180;
          assert.ok(Math.abs(n - (b+40-40*Math.cos(rad)-Math.sqrt(b*b-(40*Math.sin(rad))**2))) < .0051);
        }
      }
      await range("#biyel-uzunluk",140);
      await range("#biyel-aci",82);
      assert.match(await text("#biyel-sonuc"),/Yarı yolu yakaladın/);
      await el("#biyel-izle").press("Enter");
      assert.equal(await el("#biyel-aci").inputValue(),"90");
      assert.match(await text("#biyel-yol"),/45,84/);
      break;
    }
    case "elektrikli-araclar": {
      await checkExperimentIds(["deney-en-uzun-menzil-hangi-hizda-kis-onu-nereye-tasir","deney-sehir-mi-pahali-otoyol-mu-cevap-mevsime-bagli",
        "deney-son-yuzde-20-neden-uzun-surer-800-volt-neyi-degistirir","deney-disli-neyi-degistirir-fren-enerjisinin-ne-kadari-geri-gelir"]);
      for (const v of [0,54,36]) {
        await el("#fren-son").selectOption(String(v));
        const kinetic = 900 * (v/3.6)**2 / 3600;
        for (const room of [0,60,100,40]) {
          await el("#fren-yer").selectOption(String(room));
          const stored = Math.min(room, .7*(100-kinetic));
          const values = await el("#fren-a, #fren-b, #fren-c").allTextContents();
          const [a,b,c] = values.map(s=>parseFloat(s.replace(",",".")));
          assert.ok(Math.abs(kinetic-a)<.0051 && Math.abs(stored-b)<.0051 && Math.abs(a+b+c-100)<.011);
          const widths = await el("#fren-hareket, #fren-pil, #fren-kayip").evaluateAll(parts=>parts.map(r=>Number(r.getAttribute("width"))));
          assert.ok(Math.abs(widths.reduce((x,y)=>x+y,0)-320)<1e-6);
        }
      }
      await el("#fren-oynat").press("Enter");
      assert.match(await text("#fren-sonuc"),/40 Wh.*12,5 Wh.*35 Wh/);
      break;
    }
    case "ucak-muhendisligi-ve-aerodinamik": {
      await checkExperimentIds(["deney-ustteki-hava-alttakini-bekler-mi","deney-suruklemenin-cukuru-ve-uzun-kanat",
        "deney-60-yatis-iki-kat-agirlik-ucte-bir-yaricap","deney-breguet-ne-zaman-tam-tutar"]);
      for (const [front,rear] of [[0,0],[40,0],[0,40],[20,20],[40,40],[10,30],[30,10]]) {
        await range("#yuk-on",front);
        await range("#yuk-arka",rear);
        const force = (front+rear)/2;
        if (!force) {
          assert.equal(await el("#yuk-merkez").getAttribute("visibility"),"hidden");
          assert.equal(await text("#yuk-yeri"),"Bileşke yok");
          continue;
        }
        assert.equal(await el("#yuk-merkez").getAttribute("visibility"),"visible");
        const x = await el("#yuk-merkez").evaluate(async node => {
          await new Promise(requestAnimationFrame);
          await Promise.all(node.getAnimations().map(a => a.finished));
          return new DOMMatrix(getComputedStyle(node).transform).e;
        });
        const moment = (front*.25 + rear*.75)/2;
        assert.ok(Math.abs(force*(x-40)/272 - moment) < .0001);
        assert.ok((await text("#yuk-sonuc")).includes("= "+force+" N"));
      }
      assert.match(await text("#yuk-sonuc"),/37,5 cm.*Hedefe ulaştın/);
      // Basınç etkinliğinin sürgüleri ayrıntılı profil deneyinin girdileri değildir.
      assert.equal(await text("#clP"), "0,7227");
      break;
    }
    case "gemi-makineleri-isletme-muhendisligi": {
      await checkExperimentIds(["deney-ayni-sikistirma-uc-farkli-isi-girisi","deney-hizin-beste-biri-yakitin-ucte-biri",
        "deney-yavaslamanin-dibi-yardimci-makineler","deney-metasantr-nereye-kadar-dogru-soyler"]);
      await range("#duba-aci",0);
      assert.match(await text("#duba-sonuc"),/çakışıyor/);
      for (const angle of [5,15,25,20]) {
        await range("#duba-aci",angle);
        const coord = id=>el(id).evaluate(node=>node.transform.baseVal.getItem(0).matrix.e);
        const center = await coord("#duba-b");
        for (const h of [1.5,2.5,3.5,2]) {
          await range("#duba-kg",h);
          const arm = (center-await coord("#duba-g"))/29;
          assert.equal(await coord("#duba-b"),center);
          const rad = angle*Math.PI/180;
          assert.ok(Math.abs(arm - (2.5-h+.75*Math.tan(rad)**2)*Math.sin(rad)) < .00001);
          const zoom = await el("#duba-kol").evaluate(node=>node.x2.baseVal.value-node.x1.baseVal.value);
          assert.ok(Math.abs(zoom - arm*145)<.001);
          const result = await text("#duba-sonuc");
          assert.ok(result.includes(arm>0?"doğrultma":"artırma"));
        }
      }
      break;
    }
    case "otonom-araclar-ve-iha": {
      await checkExperimentIds([
        "deney-asim-formulu-ne-zaman-tam-tutar-01-denetim",
        "deney-suzgec-kendine-ne-kadar-guvenmeli-02-durum-kestirimi",
        "deney-hangi-aks-yolun-ustunde-03-yol-izleme",
        "deney-menzil-hizi-nasil-sinirlar-ince-bir-direk-nasil-kacar-04-algilama",
      ]);
      assert.match(await text("#koridor-sonuc"), /Kameranın ağırlığı %50/);
      assert.equal(await el("#koridor-gercek").getAttribute("visibility"), "hidden");
      for (const sigma of [4, 3, 2, 1]) {
        await range("#koridor-sapma", sigma);
        for (let z = 4; z <= 10; z++) {
          await range("#koridor-okuma", z);
          const combined = el("#koridor-olcek > g").nth(2);
          const [estimate, uncertainty] = (await combined.locator("text").nth(1).textContent())
            .split(" ± ").map(x => parseFloat(x.replace(",", ".")));
          const precision = 1 / 4 + 1 / sigma ** 2;
          assert(Math.abs(estimate - (6 / 4 + z / sigma ** 2) / precision) < .0051);
          assert(Math.abs(uncertainty - 1 / Math.sqrt(precision)) < .0051);
          assert.match(await text("#koridor-sonuc"), /\. Okumayı sabit tutup/);
        }
      }
      await el("#koridor-kayit").check();
      assert.equal(await el("#koridor-gercek").getAttribute("visibility"), "visible");
      assert.match(await text("#koridor-sonuc"), /m\. Zemin kaydıyla fark 2,2 m\. Gerçek konum turkuaz aralığın dışında/);
      break;
    }
    case "kontrol-kurami": {
      await checkExperimentIds([
        "deney-asmayi-yalniz-aci-belirler",
        "deney-sanal-ekseni-hangi-kazanc-gecer",
        "deney-gecikme-faz-payini-yer-nyquist-sayar",
        "deney-ziegler-nichols-ve-sisen-integral",
      ]);
      // Birim basamak yanıtında ilk giriş, son giriş ve kesintisiz aralık sayısı.
      for (const [ratio, narrow, wide] of [
        [0.26, [1.87, 14.05, 5], [1.82, 10.73, 4]],
        [0.5, [2.36, 8.08, 3], [2.27, 5.29, 2]],
        [0.7, [3.11, 5.98, 2], [2.9, 2.9, 1]],
        [0.8, [3.76, 3.76, 1], [3.39, 3.39, 1]],
        [1, [5.84, 5.84, 1], [4.75, 4.75, 1]],
      ]) {
        await el("#raf-sonum").selectOption(String(ratio));
        for (const expanded of [false, true]) {
          const [first, last, count] = expanded ? wide : narrow;
          await el("#raf-genis").setChecked(expanded);
          assert.equal(await el("#raf-iz rect").count(), count);
          await el("#raf-ilk").press("Enter");
          assert.equal(Number(await el("#raf-saat").inputValue()), first);
          if (count > 1) assert.match(await text("#raf-sonuc"), /yeniden çıkacak/);
          await el("#raf-son").press("Enter");
          assert.equal(Number(await el("#raf-saat").inputValue()), last);
          assert.match(await text("#raf-sonuc"), /Artık aralıkta kalacak/);
        }
      }
      await el("#raf-hiz").selectOption("4");
      await el("#raf-oynat").press("Enter");
      assert.equal(await text("#raf-oynat"), "Durdur");
      await el("#raf-oynat").press("Enter");
      assert.equal(await text("#raf-oynat"), "Hareketi izle");
      assert.equal(await el('#defter-laboratuvar a[href="#pikap-hizi-atolyesi"]').count(), 1);
      break;
    }
    case "elektronik-muhendisligi": {
      await checkExperimentIds([
        "deney-0-7-v-kurali-ne-zaman-yaniltir",
        "deney-kazanci-kim-belirliyor-transistor-mu-direncler-mi",
        "deney-altin-kurallarin-bedeli-kazanc-ve-bant-genisligi",
        "deney-3-db-nin-iki-yuzu-ve-q-nun-bedeli",
      ]);
      for (const sign of [1, -1]) {
        await el("#dalga-ters").setChecked(sign < 0);
        for (const drop of [0.7, 0]) {
          await el("#dalga-ideal").setChecked(drop === 0);
          for (let angle = 0; angle <= 360; angle += 15) {
            await range("#dalga-aci", angle);
            const input = 2 * Math.sin(angle * Math.PI / 180);
            const current = sign > 0 ? Math.max(0, input - drop) : Math.min(0, input + drop);
            const reading = await text("#dalga-cikis");
            if (angle % 180 === 0) assert.equal(await text("#dalga-giris"), "0 V");
            if (Math.abs(current) < 1e-9) assert.equal(reading, "0 V");
            const volts = parseFloat(reading.replace("−", "-").replace(",", "."));
            assert(Math.abs(volts - current) < .0051);
            assert.equal(await el("#dalga-akim").getAttribute("visibility"), Math.abs(current) > 1e-9 ? "visible" : "hidden");
            if (sign < 0 && angle === 270) assert.match(await text("#dalga-sonuc"), /alttan üste/);
          }
        }
      }
      break;
    }
    case "matris-donusumleri": {
      await checkExperimentIds(["deney-aynanin-imzasi-ve-dogrusal-yolun-tuzagi",
        "deney-once-hangisi-geri-donulebilir-mi",
        "deney-yalnizca-uzayan-oklar",
        "deney-ayni-oran-iki-kez-kuvvet-yinelemesi-ve-markov"]);
      for (const [a,b,expected] of [[0,1,"Alan 1 birimkare"],[2,1,"Orta sıra 1"],[-2,-1,"tersine döndü"],[0,0,"doğru parçasına"],[1,1.5,"Alan 1,5"]]) {
        await range("#yatan-kare-a",a);
        await range("#yatan-kare-b",b);
        assert.ok((await text("#yatan-kare-sonuc")).includes(expected),expected);
      }
      await el("#yatan-kare-oynat").press("Enter");
      assert.equal(await el("#yatan-kare-a").inputValue(),"2");
      await range("#yatan-kare-a",1);
      await range("#yatan-kare-b",1);
      break;
    }
    case "lineer-cebir-ve-ozdegerler": {
      await checkExperimentIds(["deney-eleme-ne-kadar-is-n3-3-ne-zaman-dogru",
        "deney-cekirdek-neye-diktir",
        "deney-qr-ne-kadar-hizli-ne-zaman-hic-yakinsamaz",
        "deney-ayni-veri-iki-taban-yuzde-altilik-hata"]);
      for (const [a,b,expected] of [[1,1,"Yeni eğim 0,5"],[2,0.3,"özvektör"],[-2,0,"Yatay ok"],[3,-1,"Yeni eğim -1,5"]]) {
        await range("#ayni-dogru-a",a);
        await range("#ayni-dogru-b",b);
        assert.ok((await text("#ayni-dogru-sonuc")).includes(expected),expected);
      }
      await el("#ayni-dogru-oynat").press("Enter");
      assert.equal(await el("#ayni-dogru-a").inputValue(),"3");
      await range("#ayni-dogru-a",1);
      await range("#ayni-dogru-b",1);
      break;
    }
    case "lissajous": {
      await checkExperimentIds(["deney-3-2-duz-ve-geri-donen",
        "deney-440-ile-440-5-hertz",
        "deney-tohum-1857-sonra-iki-sarkac",
        "deney-15-04-te-duran-16-46-ya-kayan"]);
      for (const [a,b,expected] of [[0,3,"Başlangıç noktasındasın"],[0.5,3,"sağa, düşeyde aşağı"],[0.5,4,"başa döndü"],[1,5,"başa döndü"]]) {
        await range("#iki-saat-a",a);
        await range("#iki-saat-b",b);
        assert.ok((await text("#iki-saat-sonuc")).includes(expected),expected);
      }
      await el("#iki-saat-oynat").press("Enter");
      assert.equal(await el("#iki-saat-a").inputValue(),"1");
      await range("#iki-saat-a",0.5);
      await range("#iki-saat-b",3);
      break;
    }
    case "riemann-toplamlari": {
      await checkExperimentIds(["deney-sol-uc-orta-nokta-simpson-n-yi-ikiye-katla",
        "deney-egimleri-olc-puruzsuz-dikey-teget-sicrama",
        "deney-periyodik-mucize-12-dilimde-11-basamak",
        "deney-rastgele-noktalar-izgaraya-karsi"]);
      for (const [a,b,expected] of [[2,0,"Toplam 0,125."],[2,100,"Toplam 0,625."],[10,50,"Toplam 0,3325."],[20,0,"Hedef aralığa"]]) {
        await range("#dilim-araligi-a",a);
        await range("#dilim-araligi-b",b);
        assert.ok((await text("#dilim-araligi-sonuc")).includes(expected),expected);
      }
      await el("#dilim-araligi-oynat").press("Enter");
      assert.equal(await el("#dilim-araligi-a").inputValue(),"24");
      await range("#dilim-araligi-a",6);
      await range("#dilim-araligi-b",50);
      break;
    }
    case "integral": {
      await checkExperimentIds(["deney-birikimin-egimini-olc-sonra-sicramaya-git",
        "deney-c-yi-gozunle-gor",
        "deney-kureyi-iki-kez-dilimle",
        "deney-sonsuza-uzanip-biten-toplamlar"]);
      for (const [a,b,expected] of [[0,2,"Depoda 12 L"],[2,4,"Depoda 18 L"],[5,2,"Başlangıç düzeyine döndün"],[5,5,"Depoda 3 L"]]) {
        await range("#ters-akis-a",a);
        await range("#ters-akis-b",b);
        assert.ok((await text("#ters-akis-sonuc")).includes(expected),expected);
      }
      await el("#ters-akis-oynat").press("Enter");
      assert.equal(await el("#ters-akis-a").inputValue(),"5");
      await range("#ters-akis-a",4);
      await range("#ters-akis-b",2);
      break;
    }
    case "taylor-serisi": {
      await checkExperimentIds(["deney-sin-x-olculen-hata-ve-lagrange-siniri",
        "deney-puruzsuz-ama-iraksak-1-1-x2",
        "deney-machin-ve-leibniz-terim-basina-basamak",
        "deney-sin-ne-zaman-yetmez-sarkaca-kopru"]);
      for (const [a,b,expected] of [[0.5,1,"Sınır aşıldı"],[0.5,2,"Sınır içinde"],[1,2,"Sınır aşıldı"],[1,3,"Sınır içinde"],[2,4,"derecesi 7"]]) {
        await range("#yaklasim-payi-a",a);
        await range("#yaklasim-payi-b",b);
        assert.ok((await text("#yaklasim-payi-sonuc")).includes(expected),expected);
      }
      await el("#yaklasim-payi-oynat").press("Enter");
      assert.equal(await el("#yaklasim-payi-a").inputValue(),"2");
      await range("#yaklasim-payi-a",1);
      await range("#yaklasim-payi-b",2);
      break;
    }
    case "cok-degiskenli-kalkulus": {
      await checkExperimentIds(["deney-fark-adimi-ne-kadar-kucuk-olmali",
        "deney-en-dik-yokus-ve-teget-duzlemin-hatasi",
        "deney-bir-fiyattir",
        "deney-bir-can-egrisinden"]);
      for (const [a,b,expected] of [[90,1,"Gerçek yükseklik 11."],[90,0.5,"Fark 0,25"],[180,2,"Gerçek yükseklik 16."],[0,2,"Gerçek yükseklik 0."]]) {
        await range("#yol-ve-egim-a",a);
        await range("#yol-ve-egim-b",b);
        assert.ok((await text("#yol-ve-egim-sonuc")).includes(expected),expected);
      }
      await el("#yol-ve-egim-oynat").press("Enter");
      assert.equal(await el("#yol-ve-egim-a").inputValue(),"360");
      await range("#yol-ve-egim-a",90);
      await range("#yol-ve-egim-b",1);
      break;
    }
    case "diferansiyel-denklemler": {
      await checkExperimentIds(["deney-adimi-yariya-indir-hata-kac-kat-kuculur",
        "deney-dogrusallastirma-ne-zaman-susar",
        "deney-limit-cevrim-genlik-neden-hep-2",
        "deney-sonum-tepeyi-nereye-tasir"]);
      for (const [a,b,expected] of [[2,0.5,"aşıp geri"],[3,0.5,"Tek adımda"],[2,0.25,"üstten"],[6,0.5,"20,9375"]]) {
        await range("#soguma-adimi-a",a);
        await range("#soguma-adimi-b",b);
        assert.ok((await text("#soguma-adimi-sonuc")).includes(expected),expected);
      }
      await el("#soguma-adimi-oynat").press("Enter");
      assert.equal(await el("#soguma-adimi-a").inputValue(),"20");
      await range("#soguma-adimi-a",2);
      await range("#soguma-adimi-b",0.5);
      break;
    }
    case "sayisal-analiz": {
      await checkExperimentIds(["deney-newton-u-sasirtmak-dongu-ve-cift-kok",
        "deney-0-1-0-2-ve-donan-harmonik-seri",
        "deney-kucuk-h-her-zaman-iyi-degil",
        "deney-simpson-in-surprizi-ve-runge-nin-salinimi"]);
      for (const [a,b,expected] of [[0,2,"Sınır 500 mm"],[8,2,"Sınır 1,9531"],[9,3,"güvence altında"],[10,2,"Sınır 0,4883"]]) {
        await range("#kok-guvencesi-a",a);
        await range("#kok-guvencesi-b",b);
        assert.ok((await text("#kok-guvencesi-sonuc")).includes(expected),expected);
      }
      await el("#kok-guvencesi-oynat").press("Enter");
      assert.equal(await el("#kok-guvencesi-a").inputValue(),"10");
      await range("#kok-guvencesi-a",6);
      await range("#kok-guvencesi-b",2);
      break;
    }
    case "optimizasyon-ve-gradyan-inisi": {
      await checkExperimentIds(["deney-iki-cukur-iki-kader",
        "deney-esik-nerede-en-iyi-adim-ne-kadar",
        "deney-momentum-kazandirir",
        "deney-havzalar-tavlama-ve-kose"]);
      for (const [a,b,expected] of [[2,0.75,"Konum 0,5."],[4,1,"Aynı yükseklikte"],[1,0.5,"İlk adımda"],[3,1.05,"Sıçramalar büyüyor"]]) {
        await range("#vadi-hamlesi-a",a);
        await range("#vadi-hamlesi-b",b);
        assert.ok((await text("#vadi-hamlesi-sonuc")).includes(expected),expected);
      }
      await el("#vadi-hamlesi-oynat").press("Enter");
      assert.equal(await el("#vadi-hamlesi-a").inputValue(),"8");
      await range("#vadi-hamlesi-a",4);
      await range("#vadi-hamlesi-b",0.75);
      break;
    }
    case "cizge-teorisi": {
      await checkExperimentIds(["deney-sekizinci-kopru-dort-tek-dugumden-ikiye",
        "deney-kupun-384-agaci-ve-cayley-in-sayisi",
        "deney-acgozlu-boyama-siraya-baglidir",
        "deney-ayni-cizge-iki-cizim-sonra-k3-3"]);
      for (const [a,b,expected] of [[0,0,"Tüm adalar çift"],[1,0,"A, D"],[2,0,"En az 2"],[2,1,"C, D"],[3,0,"En az 3"],[3,1,"En az 2"]]) {
        await range("#ada-aglari-a",a);
        await range("#ada-aglari-b",b);
        assert.ok((await text("#ada-aglari-sonuc")).includes(expected),expected);
      }
      await el("#ada-aglari-oynat").press("Enter");
      assert.equal(await el("#ada-aglari-a").inputValue(),"3");
      await range("#ada-aglari-a",2);
      await range("#ada-aglari-b",1);
      assert.equal(await el('#defter-laboratuvar a[href="#kulup-saatleri-atolyesi"]').count(),1);
      break;
    }
    case "grup-teorisi": {
      await checkExperimentIds(["deney-sira-onemli-mi-karede-r-ile-s",
        "deney-hangi-aksiyom-bozuluyor",
        "deney-kart-karistirma-ve-15-bulmacasinin-yasak-yarisi",
        "deney-ilkel-kok-avi-hangi-modul-devirli"]);
      for (const [a,b,expected] of [[0,0,"aynı sonucu"],[1,0,"yeri bile farklı"],[2,0,"4 3 2 1"],[2,1,"aynı sonucu"],[3,1,"yeri bile farklı"]]) {
        await range("#ayna-sirasi-a",a);
        await range("#ayna-sirasi-b",b);
        assert.ok((await text("#ayna-sirasi-sonuc")).includes(expected),expected);
      }
      await el("#ayna-sirasi-oynat").press("Enter");
      assert.equal(await el("#ayna-sirasi-a").inputValue(),"3");
      await range("#ayna-sirasi-a",1);
      await range("#ayna-sirasi-b",0);
      break;
    }
    case "bilimsel-yontem-olcme-ve-belirsizlik": {
      await checkExperimentIds(["deney-yarim-bolme-mi-a-3-mu",
        "deney-sarkactan-g-sonra-1-x-in-cokusu",
        "deney-on-bin-olcumun-ortalamasi-neyi-duzeltir",
        "deney-artiklar-modeli-ele-verir"]);
      for (const [a,b,expected] of [[1,0,"Ortalama 50,6 mm"],[12,0,"Açıklık 0,6"],[12,0.5,"referansla çakışıyor"],[12,1,"Ortalama 49,5 mm"]]) {
        await range("#cetvelin-sifiri-a",a);
        await range("#cetvelin-sifiri-b",b);
        assert.ok((await text("#cetvelin-sifiri-sonuc")).includes(expected),expected);
      }
      await el("#cetvelin-sifiri-oynat").press("Enter");
      assert.equal(await el("#cetvelin-sifiri-a").inputValue(),"12");
      await range("#cetvelin-sifiri-a",6);
      await range("#cetvelin-sifiri-b",0.25);
      assert.equal(await el('#defter-laboratuvar a[href="#yuz-olcum-atolyesi"]').count(),1);
      break;
    }
    case "hareket-ve-grafikler": {
      await checkExperimentIds(["deney-t-yi-yariya-indir-birinci-ve-ikinci-mertebe",
        "deney-yer-degistirme-mi-yol-mu",
        "deney-dikdortgenler-orta-nokta-ve-sabit-ivmenin-siniri",
        "deney-daha-sik-olcmek-neden-daha-kotu"]);
      for (const [a,b,expected] of [[2,2,"Yön değiştirme anı"],[4,2,"Yol 4 m."],[6,3,"Başlangıç çizgisine döndün"],[6,1,"Yer değiştirme -12 m."]]) {
        await range("#donen-vagon-a",a);
        await range("#donen-vagon-b",b);
        assert.ok((await text("#donen-vagon-sonuc")).includes(expected),expected);
      }
      await el("#donen-vagon-oynat").press("Enter");
      assert.equal(await el("#donen-vagon-a").inputValue(),"6");
      await range("#donen-vagon-a",3);
      await range("#donen-vagon-b",2);
      break;
    }
    case "newton-hareket-yasalari": {
      await checkExperimentIds(["deney-surtunme-su-anda-kac-newton",
        "deney-kuvveti-kesince-blogu-ne-durdurur",
        "deney-ip-arabayi-m-g-ile-mi-ceker",
        "deney-esit-kuvvet-esit-olmayan-sonuc"]);
      for (const [a,b,expected] of [[0.9,2,"Temas 4 N."],[1.1,2,"Hız 2 m/s."],[1,1,"Temas 0 N."],[0.5,1,"Temas 3 N."],[2,4,"Hız 1,2 m/s."]]) {
        await range("#temas-kuvveti-a",a);
        await range("#temas-kuvveti-b",b);
        assert.ok((await text("#temas-kuvveti-sonuc")).includes(expected),expected);
      }
      await el("#temas-kuvveti-oynat").press("Enter");
      assert.equal(await el("#temas-kuvveti-a").inputValue(),"2");
      await range("#temas-kuvveti-a",0.7);
      await range("#temas-kuvveti-b",2);
      break;
    }
    case "serbest-dusme": {
      await checkExperimentIds([
        "deney-tek-sayilar-dunya-da-ve-ay-da",
        "deney-g-yi-olc-gurultu-ve-belirsizlik",
        "deney-havada-kutle-sahneye-cikar",
        "deney-tuy-cekic-ve-5-7"
      ]);
      const before = await el("#dususte-ilk-hiz-y").inputValue();
      await el("#dususte-ilk-hiz-oynat").press("Enter");
      assert.notEqual(await el("#dususte-ilk-hiz-y").inputValue(), before);
      for (const [x, y, result] of [[4,0.5,"fark 2 m"],[4,1,"fark 4 m"],[6,2,"ikinci bilye 32 m"],[0,1.5,"aynı yükseklikte"]]) {
        await range("#dususte-ilk-hiz-x", x);
        await range("#dususte-ilk-hiz-y", y);
        assert.ok((await text("#dususte-ilk-hiz-sonuc")).includes(result), result);
        assert.ok(await el("#dususte-ilk-hiz-sahne text").count() >= 2);
      }
      break;
    }
    case "atislar": {
      await checkExperimentIds([
        "deney-boslukta-tumler-acilar",
        "deney-hava-acilinca-45-kurali-bozulur",
        "deney-limit-hiz-masa-tenisi-topu-ve-gulle",
        "deney-gulle-yuksekten-atista-en-iyi-aci"
      ]);
      const before = await el("#iki-yay-y").inputValue();
      await el("#iki-yay-oynat").press("Enter");
      assert.notEqual(await el("#iki-yay-y").inputValue(), before);
      for (const [x, y, result] of [[30,0,"8,66 m"],[15,1,"5 m."],[45,2,"çakışıyor"]]) {
        await range("#iki-yay-x", x);
        await range("#iki-yay-y", y);
        assert.ok((await text("#iki-yay-sonuc")).includes(result), result);
        assert.ok(await el("#iki-yay-sahne text").count() >= 2);
      }
      break;
    }
    case "is-enerji": {
      await checkExperimentIds([
        "deney-it-ama-kimildamasin-is-sifir",
        "deney-dongunun-sirri-2r-yetmez-2-5r-gerekir",
        "deney-kuyunun-dibi-parabol-mu",
        "deney-guc-sureyi-degistirir-isi-degil"
      ]);
      const before = await el("#tepeyi-as-y").inputValue();
      await el("#tepeyi-as-oynat").press("Enter");
      assert.notEqual(await el("#tepeyi-as-y").inputValue(), before);
      for (const [x, y, result] of [[4,3,"2,5 m"],[4,2,"Tam çizgide"],[2,4,"0 m"],[5,1,"geçer"]]) {
        await range("#tepeyi-as-x", x);
        await range("#tepeyi-as-y", y);
        assert.ok((await text("#tepeyi-as-sonuc")).includes(result), result);
        assert.ok(await el("#tepeyi-as-sahne text").count() >= 2);
      }
      break;
    }
    case "momentum-itme-ve-carpismalar": {
      await checkExperimentIds([
        "deney-hava-yastigi-neyi-degistirir",
        "deney-agir-araba-hafife-carpinca",
        "deney-bilardonun-dik-acisi",
        "deney-kutlecekimi-kaybi-ve-kademeleme"
      ]);
      const before = await el("#kenetlenen-vagonlar-y").inputValue();
      await el("#kenetlenen-vagonlar-oynat").press("Enter");
      assert.notEqual(await el("#kenetlenen-vagonlar-y").inputValue(), before);
      for (const [x, y, result] of [[3,2,"durdu. Başka biçimlere dönüşen enerji 15 J"],[6,2,"Sola"],[1,2,"Sağa"],[2,3,"durdu"]]) {
        await range("#kenetlenen-vagonlar-x", x);
        await range("#kenetlenen-vagonlar-y", y);
        assert.ok((await text("#kenetlenen-vagonlar-sonuc")).includes(result), result);
        assert.ok(await el("#kenetlenen-vagonlar-sahne text").count() >= 2);
      }
      break;
    }
    case "dairesel-hareket": {
      await checkExperimentIds([
        "deney-kiris-mi-yay-mi-t-yi-buyut",
        "deney-bir-an-duran-cismin-ivmesi-sifir-mi",
        "deney-konik-sarkac-yari-hiz-yari-aci-mi",
        "deney-donen-diskte-sapma-t2-ile-mi-buyur"
      ]);
      const before = await el("#donus-olcegi-y").inputValue();
      await el("#donus-olcegi-oynat").press("Enter");
      assert.notEqual(await el("#donus-olcegi-y").inputValue(), before);
      for (const [x, y, result] of [[4,4,"4 m/s²."],[4,8,"eşit"],[2,2,"eşit"],[1,1,"İlk pistte"]]) {
        await range("#donus-olcegi-x", x);
        await range("#donus-olcegi-y", y);
        assert.ok((await text("#donus-olcegi-sonuc")).includes(result), result);
        assert.ok(await el("#donus-olcegi-sahne text").count() >= 2);
      }
      break;
    }
    case "tork-denge": {
      await checkExperimentIds([
        "deney-agir-taraf-neden-inmiyor",
        "deney-ayni-tork-iki-farkli-donus",
        "deney-tahta-ne-zaman-devrilir",
        "deney-merdivende-kim-kaydirir"
      ]);
      const before = await el("#anahtarin-kolu-y").inputValue();
      await el("#anahtarin-kolu-oynat").press("Enter");
      assert.notEqual(await el("#anahtarin-kolu-y").inputValue(), before);
      for (const [x, y, result] of [[40,30,"Tork 4 N·m"],[20,90,"Tork 4 N·m"],[50,0,"Tork 0 N·m"],[50,90,"Tork 10 N·m"]]) {
        await range("#anahtarin-kolu-x", x);
        await range("#anahtarin-kolu-y", y);
        assert.ok((await text("#anahtarin-kolu-sonuc")).includes(result), result);
        assert.ok(await el("#anahtarin-kolu-sahne text").count() >= 2);
      }
      break;
    }
    case "basit-makineler": {
      await checkExperimentIds([
        "deney-dort-kolun-kazanci-neden-3-2",
        "deney-rampadaki-271-8627-joule-nereye-gider",
        "deney-carki-buyut-kuvvet-yariya-yol-ikiye",
        "deney-vidanin-adimini-yariya-indir-turu-ikiye-cikar"
      ]);
      const before = await el("#uzayan-rampa-y").inputValue();
      await el("#uzayan-rampa-oynat").press("Enter");
      assert.notEqual(await el("#uzayan-rampa-y").inputValue(), before);
      for (const [x, y, result] of [[2,50,"60 N. Yapılan iş 60 J"],[4,50,"30 N. Yapılan iş 60 J"],[6,100,"20 N. Yapılan iş 120 J"]]) {
        await range("#uzayan-rampa-x", x);
        await range("#uzayan-rampa-y", y);
        assert.ok((await text("#uzayan-rampa-sonuc")).includes(result), result);
        assert.ok(await el("#uzayan-rampa-sahne text").count() >= 2);
      }
      break;
    }
    case "yay-kutle": {
      await checkExperimentIds([
        "deney-periyot-neye-bagli-neye-degil",
        "deney-gizli-yayin-sabitini-iki-bagimsiz-yoldan-bul",
        "deney-uc-sonum-rejimi-ve-dengeye-donus-yarisi",
        "deney-rezonans-egrisini-kendin-cikar"
      ]);
      const before = await el("#donus-enerjisi-y").inputValue();
      await el("#donus-enerjisi-oynat").press("Enter");
      assert.notEqual(await el("#donus-enerjisi-y").inputValue(), before);
      for (const [x, y, result] of [[50,1,"%25 kadarı"],[80,2,"sağda. Uzaklık 5,12"],[100,5,"solda. Uzaklık 8 cm"],[50,0,"%100 kadarı"]]) {
        await range("#donus-enerjisi-x", x);
        await range("#donus-enerjisi-y", y);
        assert.ok((await text("#donus-enerjisi-sonuc")).includes(result), result);
        assert.ok(await el("#donus-enerjisi-sahne text").count() >= 2);
      }
      break;
    }
    case "cift-sarkac": {
      await checkExperimentIds([
        "deney-milyonda-bir-radyan-kopyalar-ne-zaman-ayrilir",
        "deney-on-kat-hassasiyet-kac-saniye-kazandirir",
        "deney-kucuk-acilarda-duzen-normal-modlar",
        "deney-kaos-enerjiyi-bozar-mi"
      ]);
      const before = await el("#iki-ritim-y").inputValue();
      await el("#iki-ritim-oynat").press("Enter");
      assert.notEqual(await el("#iki-ritim-y").inputValue(), before);
      for (const [x, y, result] of [[-3,0,"Üst açı 0°, alt açı 8,49°"],[3,0,"Üst açı 6°, alt açı 0°"],[0,50,"Üst açı -3°"]]) {
        await range("#iki-ritim-x", x);
        await range("#iki-ritim-y", y);
        assert.ok((await text("#iki-ritim-sonuc")).includes(result), result);
        assert.ok(await el("#iki-ritim-sahne text").count() >= 2);
      }
      break;
    }
    case "mitoz-mayoz": {
      await checkExperimentIds([
        "deney-anafazda-kromozom-sayisi-yariya-mi-iner",
        "deney-indirgeme-hangi-bolunmede-olur",
        "deney-kac-mayozda-butun-gamet-tipleri-gorulur",
        "deney-rekombinant-orani-harita-uzakligina-esit-mi"
      ]);
      const before = await el("#kardes-halkalari-y").inputValue();
      await el("#kardes-halkalari-oynat").press("Enter");
      assert.notEqual(await el("#kardes-halkalari-y").inputValue(), before);
      for (const [x, y, result] of [[4,0,"8 kromozom ve 16 DNA"],[4,1,"4 kromozom ve 8 DNA"],[4,2,"4 kromozom ve 4 DNA"],[1,2,"1 kromozom ve 1 DNA"]]) {
        await range("#kardes-halkalari-x", x);
        await range("#kardes-halkalari-y", y);
        assert.ok((await text("#kardes-halkalari-sonuc")).includes(result), result);
        assert.ok(await el("#kardes-halkalari-sahne text").count() >= 2);
      }
      break;
    }
    case "genetik-caprazlama": {
      await checkExperimentIds([
        "deney-3-1-neden-tam-3-1-cikmaz",
        "deney-mendel-in-sayimlari-fazla-mi-iyi",
        "deney-babadan-ogula-gecmeyen-gen",
        "deney-gorunmeyen-krossing-overlar"
      ]);
      const before = await el("#tohumun-ardi-y").inputValue();
      await el("#tohumun-ardi-oynat").press("Enter");
      assert.notEqual(await el("#tohumun-ardi-y").inputValue(), before);
      for (const [x, y, result] of [[1,0,"3 tanesi"],[1,2,"2/3"],[2,2,"2/4"],[0,2,"2/2"]]) {
        await range("#tohumun-ardi-x", x);
        await range("#tohumun-ardi-y", y);
        assert.ok((await text("#tohumun-ardi-sonuc")).includes(result), result);
        assert.ok(await el("#tohumun-ardi-sahne text").count() >= 2);
      }
      break;
    }
    case "enzim-kinetigi": {
      await checkExperimentIds([
        "deney-yaklasim-ne-zaman-coker",
        "deney-cift-ters-grafigin-bedeli-gurultuye-bagli",
        "deney-deseni-oku-uc-inhibitor-uc-iz",
        "deney-tepe-neden-var-tepede-ne-kadari-acik"
      ]);
      const before = await el("#cep-takvimi-y").inputValue();
      await el("#cep-takvimi-oynat").press("Enter");
      assert.notEqual(await el("#cep-takvimi-y").inputValue(), before);
      for (const [x, y, result] of [[1.5,12,"4 ürün"],[0.5,12,"6 ürün"],[0,12,"8 ürün"],[0.5,1.75,"henüz"]]) {
        await range("#cep-takvimi-x", x);
        await range("#cep-takvimi-y", y);
        assert.ok((await text("#cep-takvimi-sonuc")).includes(result), result);
        assert.ok(await el("#cep-takvimi-sahne text").count() >= 2);
      }
      break;
    }
    case "anatomi-ve-fizyoloji": {
      await checkExperimentIds([
        "deney-kol-acilinca-biseps-rahatlar-mi",
        "deney-baldir-kacinci-sinif-kaldirac",
        "deney-ayni-5-litre-farkli-soluk",
        "deney-kitap-neden-uzaklasir"
      ]);
      const before = await el("#soluk-paylari-y").inputValue();
      await el("#soluk-paylari-oynat").press("Enter");
      assert.notEqual(await el("#soluk-paylari-y").inputValue(), before);
      for (const [x, y, result] of [[150,10,"4,5 L/dk"],[150,20,"3 L/dk"],[150,30,"1,5 L/dk"],[0,30,"6 L/dk"]]) {
        await range("#soluk-paylari-x", x);
        await range("#soluk-paylari-y", y);
        assert.ok((await text("#soluk-paylari-sonuc")).includes(result), result);
        assert.ok(await el("#soluk-paylari-sahne text").count() >= 2);
      }
      break;
    }
    case "kalp-dolasim": {
      await checkExperimentIds([
        "deney-hizli-kalp-daha-cok-mu-pompalar",
        "deney-daha-cok-dolan-kalp-daha-cok-atar",
        "deney-direnc-mi-sertlik-mi-rc-yi-olc",
        "deney-agir-egzersizde-oksijen-bohr-kaymasi-ve-fick"
      ]);
      const before = await el("#atim-arasi-y").inputValue();
      await el("#atim-arasi-oynat").press("Enter");
      assert.notEqual(await el("#atim-arasi-y").inputValue(), before);
      for (const [x, y, result] of [[1,1,"%36,8"],[2,2,"altta %36,8"],[1,2,"altta %13,5"],[0.5,1,"daha hızlı"]]) {
        await range("#atim-arasi-x", x);
        await range("#atim-arasi-y", y);
        assert.ok((await text("#atim-arasi-sonuc")).includes(result), result);
        assert.ok(await el("#atim-arasi-sahne text").count() >= 2);
      }
      break;
    }
    case "sinir-hucresi-ve-aksiyon-potansiyeli": {
      await checkExperimentIds([
        "deney-on-kat-potasyum-ucte-bir-egim",
        "deney-hepsi-ya-da-hic-esigin-iki-yani",
        "deney-refrakter-donem-ve-kisa-bir-asiri-duyarlilik",
        "deney-kalinlik-mi-miyelin-mi"
      ]);
      const before = await el("#iki-kayit-y").inputValue();
      await el("#iki-kayit-oynat").press("Enter");
      assert.notEqual(await el("#iki-kayit-y").inputValue(), before);
      for (const [x, y, result] of [[8,2,"henüz ulaşmadı"],[8,6,"B henüz"],[8,7,"Fark 4 ms"],[12,9,"Fark 6 ms"],[2,4,"20 m/s"]]) {
        await range("#iki-kayit-x", x);
        await range("#iki-kayit-y", y);
        assert.ok((await text("#iki-kayit-sonuc")).includes(result), result);
        assert.ok(await el("#iki-kayit-sahne text").count() >= 2);
      }
      break;
    }
    case "homeostaz-ve-geri-besleme": {
      await checkExperimentIds(["deney-kazanc-hatayi-boler-gecikme-kazanci-sinirlar","deney-insulin-yolu-donusu-kisaltir-ama-dogrusal-degildir","deney-uc-etkileyici-kalan-kucuk-bir-hata","deney-histerezis-anahtarin-bellegi"]);
      for (const [a,b,needle,expected] of [["12","5","2 birim",83.33333],["6","0","6 birim",0],["24","11","2 birim",91.6666667]]) {
        await el("#denge-payi-a").selectOption(a);
        await el("#denge-payi-b").selectOption(b);
        assert.ok((await text("#denge-payi-sonuc")).includes(needle),needle);
        const drawn = await el("#denge-payi svg").evaluate(svg => +svg.querySelector("circle:last-of-type").getAttribute("stroke-dasharray").split(" ")[0]);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "salgin-modelleri-sir": {
      await checkExperimentIds(["deney-esigin-iki-yani","deney-esik-nerede-salgin-nerede-durur","deney-ayni-esik-farkli-asi-modeli","deney-sans-zamanlama-ve-ag-yapisi"]);
      for (const [a,b,needle,expected] of [["0","0","2 ile 4",3],["3","0","3 ile 4",2],["1","0","2 ile 3",2],["3","2","kesin",1]]) {
        await el("#eksik-kayit-a").selectOption(a);
        await el("#eksik-kayit-b").selectOption(b);
        assert.ok((await text("#eksik-kayit-sonuc")).includes(needle),needle);
        const drawn = await el("#eksik-kayit svg").evaluate(svg => svg.querySelectorAll("circle").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "dogal-secilim": {
      await checkExperimentIds(["deney-tek-kusakta-hardy-weinberg","deney-cekinik-yararli-alel-neden-yavas-baslar","deney-sansin-sayisi-suruklenme-ve-yeni-bir-mutasyon","deney-mutasyon-secilim-dengesi-ve-cambridge-in-guveleri"]);
      for (const [a,b,needle,expected] of [["2","2","%40",10],["2","3","%50",12],["1","3","%30",10],["4","1","%50",8]]) {
        await el("#guve-aileleri-a").selectOption(a);
        await el("#guve-aileleri-b").selectOption(b);
        assert.ok((await text("#guve-aileleri-sonuc")).includes(needle),needle);
        const drawn = await el("#guve-aileleri svg").evaluate(svg => svg.querySelectorAll("use.yavru").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "besin-agi": {
      await checkExperimentIds(["deney-iki-yol-nasil-uc-baglanti-eder","deney-yuzdeyi-ikiye-katla-sonucu-tahmin-et","deney-kaynagi-buyutmek-verimi-buyutmek-mi","deney-ayni-yol-sayisi-farkli-kirilma"]);
      for (const [a,b,needle,expected] of [["200","20","8 + 8",16],["600","10","6 + 0,6",6.6],["400","50","100 + 100",200]]) {
        await el("#iki-besin-yolu-a").selectOption(a);
        await el("#iki-besin-yolu-b").selectOption(b);
        assert.ok((await text("#iki-besin-yolu-sonuc")).includes(needle),needle);
        const drawn = await el("#iki-besin-yolu svg").evaluate(svg => parseFloat(svg.querySelector(".son").textContent.replace(",",".")));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "av-avci-lotka-volterra": {
      await checkExperimentIds(["deney-genlik-periyodu-uzatir-ortalamaya-dokunmaz","deney-agi-buyut-volterra-ilkesi","deney-zenginlestirme-paradoksu-k-yi-buyut","deney-rekabet-kazanani-kim-secer"]);
      for (const [a,b,needle,expected] of [["30","8","Av artar",146],["40","10","Av değişmez",180],["50","12","avcı artar",214]]) {
        await el("#golet-esikleri-a").selectOption(a);
        await el("#golet-esikleri-b").selectOption(b);
        assert.ok((await text("#golet-esikleri-sonuc")).includes(needle),needle);
        const drawn = await el("#golet-esikleri svg").evaluate(svg => +svg.querySelector("circle").getAttribute("cx"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "nufus-ekolojisi": {
      await checkExperimentIds(["deney-lojistik-egri-basta-gercekten-ustel-mi","deney-kararli-dengeden-kaosa-dort-basamak","deney-yas-dagilimi-neden-bazen-hic-oturmaz","deney-kotayi-en-buyuk-surdurulebilir-verimin-10-ustune-koymak"]);
      for (const [a,b,needle,expected] of [["20","20","1,28 birey",64],["20","80","1,28 birey",64],["20","50","2 birey",100],["10","100","0 birey",0]]) {
        await el("#kiyi-hizi-a").selectOption(a);
        await el("#kiyi-hizi-b").selectOption(b);
        assert.ok((await text("#kiyi-hizi-sonuc")).includes(needle),needle);
        const drawn = await el("#kiyi-hizi svg").evaluate(svg => svg.querySelectorAll("rect").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "elektrostatik": {
      await checkExperimentIds(["deney-uzaklik-ile-test-yukunu-ayri-degistir","deney-sifir-voltun-egimini-olc","deney-icerilen-yuku-ve-yuzey-hesabini-ayir","deney-yuklu-yuzeyin-hangi-tarafindasin"]);
      for (const [a,b,needle,expected] of [["-1","1","18 N/C",108],["1","1","18 V",0],["1","2","9 V",0],["-1","2","4,5 N/C",27]]) {
        await el("#orta-noktada-alan-a").selectOption(a);
        await el("#orta-noktada-alan-b").selectOption(b);
        assert.ok((await text("#orta-noktada-alan-sonuc")).includes(needle),needle);
        const drawn = await el("#orta-noktada-alan svg").evaluate(svg => +svg.querySelector(".toplam").getAttribute("width"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "elektrik-devresi-simulasyonu": {
      await checkExperimentIds(["deney-uc-lamba-seri-mi-paralel-mi","deney-pil-zorlaninca-ic-direnc-ve-uc-gerilimi","deney-ayni-64-w-iki-farkli-verim","deney-sifiri-olcmek-wheatstone-dengesi"]);
      for (const [a,b,needle,expected] of [["12","12","3 A",3],["24","3","12 A",12],["12","6","4 A",4]]) {
        await el("#dugumde-yuk-a").selectOption(a);
        await el("#dugumde-yuk-b").selectOption(b);
        assert.ok((await text("#dugumde-yuk-sonuc")).includes(needle),needle);
        const drawn = await el("#dugumde-yuk svg").evaluate(svg => svg.querySelectorAll("circle").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "elektronik-devre": {
      await checkExperimentIds(["deney-bir-da-ne-kadar-dolar","deney-yarisi-nereye-gitti","deney-kare-dalga-turev-alicidan-integral-aliciya","deney-hangi-direnc-en-hizli-yerlestirir"]);
      for (const [a,b,needle,expected] of [["10","1","6,32 V",6.32121],["20","2","6,32 V",6.32121],["10","4","9,82 V",9.81684],["20","0","0 V",0]]) {
        await el("#kalan-gerilim-a").selectOption(a);
        await el("#kalan-gerilim-b").selectOption(b);
        assert.ok((await text("#kalan-gerilim-sonuc")).includes(needle),needle);
        const drawn = await el("#kalan-gerilim svg").evaluate(svg => (182-Number(svg.querySelector("circle").getAttribute("cy")))/14);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "manyetik-alan": {
      await checkExperimentIds(["deney-bir-tel-halkayi-cokgenle-temsil-etmek","deney-ampere-yolun-bicimi-onemsiz-sarilan-akim-onemli","deney-iki-tel-bir-kuvvet-ve-eski-amper","deney-miknatis-bobinden-gecerken-iki-tepe-ve-lenz"]);
      for (const [a,b,needle,expected] of [["1","2","sıfır",0],["1","4","4 µT aşağı",4],["-1","4","12 µT yukarı",12]]) {
        await el("#iki-tel-a").selectOption(a);
        await el("#iki-tel-b").selectOption(b);
        assert.ok((await text("#iki-tel-sonuc")).includes(needle),needle);
        const drawn = await el("#iki-tel svg").evaluate(svg => +svg.querySelector("rect").getAttribute("height")/5);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "lorentz-kuvveti": {
      await checkExperimentIds(["deney-hiz-iki-katina-cember-mi-buyur-saat-mi-hizlanir","deney-hiz-secici-yalnizca-tek-bir-hiz-dumduz-gecer","deney-e-b-herkes-ayni-yone-ayni-hizla-kayar","deney-neonun-iki-yuzu-kutle-spektrometresi"]);
      for (const [a,b,needle,expected] of [["2","1","1 tur",36],["1","2","2 tur",9],["2","0.5","0,5 tur",72],["2","2","2 tur",18]]) {
        await el("#ortak-tur-a").selectOption(a);
        await el("#ortak-tur-b").selectOption(b);
        assert.ok((await text("#ortak-tur-sonuc")).includes(needle),needle);
        const drawn = await el("#ortak-tur svg").evaluate(svg => +svg.querySelectorAll("circle")[2].getAttribute("r"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "alternatif-akim": {
      await checkExperimentIds(["deney-kaynaktan-buyuk-gerilim","deney-rezonansin-obur-yakasi","deney-dar-bant-uzun-cinlama","deney-watt-mi-voltamper-mi"]);
      for (const [a,b,needle,expected] of [["1","50","5 ms geride",70],["0","100","çakışıyor",0],["-1","50","5 ms ileride",-70],["1","100","2,5 ms geride",35]]) {
        await el("#faz-cetveli-a").selectOption(a);
        await el("#faz-cetveli-b").selectOption(b);
        assert.ok((await text("#faz-cetveli-sonuc")).includes(needle),needle);
        const drawn = await el("#faz-cetveli svg").evaluate(svg => +svg.querySelector("line").getAttribute("x2")-102);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "maxwell-denklemleri-ve-alanlar": {
      await checkExperimentIds(["deney-disaridaki-yuk-akiyi-degistirir-mi","deney-miknatisi-kesmek-tek-kutup-verir-mi","deney-aki-gecmeyen-yolda-e-var-mi","deney-kondansatorde-iki-yuzey-bir-cevap"]);
      for (const [a,b,needle,expected] of [["1","25","0,75 + 0,25",29],["2","100","0 + 2",58],["2","0","2 + 0",0]]) {
        await el("#iki-yuzey-a").selectOption(a);
        await el("#iki-yuzey-b").selectOption(b);
        assert.ok((await text("#iki-yuzey-sonuc")).includes(needle),needle);
        const drawn = await el("#iki-yuzey svg").evaluate(svg => +svg.querySelector("circle:last-of-type").getAttribute("r"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "elektrik-muhendisligi": {
      await checkExperimentIds(["deney-uc-dalga-topla-duz-cizgi-ciksin","deney-kondansatorle-akimi-kis-sonra-fazla-kacir","deney-gerilimi-yukselt-kaybi-karesiyle-dusur","deney-verim-tepesini-ve-kisa-devre-deneyini-sorgula"]);
      for (const [a,b,needle,expected] of [["0","3","600 W",300],["30","2","200 W",100],["90","2","500 W",250],["120","3","600 W",300]]) {
        await el("#faz-gucu-a").selectOption(a);
        await el("#faz-gucu-b").selectOption(b);
        assert.ok((await text("#faz-gucu-sonuc")).includes(needle),needle);
        const drawn = await el("#faz-gucu svg").evaluate(svg => Array.from(svg.querySelectorAll("rect")).reduce((total,r)=>total+Number(r.getAttribute("width")),0));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "sinyal-isleme-ve-modulasyon": {
      await checkExperimentIds(["deney-geri-donen-tekerlek","deney-pencere-ve-gizli-zayif-ton","deney-asiri-modulasyon-ve-iki-dedektor","deney-kutup-birim-cemberi-asinca"]);
      for (const [a,b,needle,expected] of [["250","-1","çakışıyor",0],["125","-1","1,41",98.99495],["250","1","2 birim",140],["500","1","çakışıyor",0]]) {
        await el("#ara-ornek-a").selectOption(a);
        await el("#ara-ornek-b").selectOption(b);
        assert.ok((await text("#ara-ornek-sonuc")).includes(needle),needle);
        const drawn = await el("#ara-ornek svg").evaluate(svg => Math.abs(svg.querySelector("circle").cy.baseVal.value-svg.querySelectorAll("circle")[1].cy.baseVal.value));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "elektromanyetik-dalgalar-ve-polarizasyon": {
      await checkExperimentIds(["deney-dairesel-isigin-iki-adi","deney-ucuncu-polarizor-surprizi","deney-brewster-acisinda-yok-olan-yansima","deney-ceyrek-dalga-yarim-dalga-ve-seker"]);
      await checkMeasure("uc-suzgec", [[45,false,"25 birim","Son ekrana ulaşan pay  %25"],[45,true,"karanlık","Son ekrana ulaşan pay  %0"],[60,false,"18,75 birim","Son ekrana ulaşan pay  %18,75"]]);
      break;
    }
    case "lazer-ve-uyarilmis-salim": {
      await checkExperimentIds(["deney-einstein-in-eksik-terimi","deney-yaridan-fazlasi-yakut-ile-nd-yag","deney-rezonatorun-acilisi-ve-kilitlenen-kazanc","deney-kipler-uyumluluk-ve-darbeler"]);
      await checkMeasure("isik-bilancosu", [[8,25,"Başlangıç sayısını korudun","16 foton"],[12,50,"ortalama 12","24 foton"],[0,20,"12 + 0","0 foton"]]);
      break;
    }
    case "yari-iletkenler-ve-bant-yapisi": {
      await checkExperimentIds(["deney-aralik-nereden-acilir-bant-nasil-daralir","deney-egim-neden-1-12-degil-1-20-ev","deney-donma-katkili-ve-ickin-uc-bolge","deney-diyotun-esigi-bir-esik-mi"]);
      await checkMeasure("isik-ve-aralik", [[620,2,"Bir elektron","2 eV"],[620,2.5,"0,5 eV eksik","2,5 eV"],[400,2.5,"0,6 eV","3,1 eV"]]);
      break;
    }
    case "fotoelektrik": {
      await checkExperimentIds(["deney-esigin-altinda-parlaklik-artarsa-ne-olur","deney-siddet-akimi-buyutur-durdurma-gerilimini-degil","deney-bes-cizgi-bir-dogru-planck-sabitini-olc","deney-metali-degistir-egim-ayni-esik-farkli"]);
      await checkMeasure("ters-gerilim", [[0,1.5,"yüzeyden","Çıkış yok"],[0.5,3.5,"Karşıya 1 eV","Toplayıcıya ulaştı"],[1.5,3.5,"1,5 V","Alan durdurdu"]]);
      break;
    }
    case "kara-cisim-isimasi": {
      await checkExperimentIds(["deney-sicakligi-ikiye-katla-tepe-yariya-guc-on-alti-katina","deney-morotesi-felaketi-imlecin-ucunda","deney-gunes-en-cok-hangi-renkte-isir","deney-venus-neden-dunya-dan-soguk-cikiyor"]);
      await checkMeasure("iki-isinici", [[6000,1,"tepeler ayrı","1 ×"],[4500,16,"5,06","5,06 ×"],[6000,16,"483 nm","16 ×"]]);
      break;
    }
    case "kuantum-mekanigi": {
      await checkExperimentIds(["deney-kac-elektron-bir-sacak-yapar","deney-ikinci-yol-neden-bazi-yerleri-karartir","deney-yol-bilgisi-sacagi-ne-kadar-siler-kuantum-silgi","deney-hangi-sacak-gorulebilir-elektrondan-tenis-topuna"]);
      await checkMeasure("iki-yol-tek-iz", [[0,false,"sinyal azalır","Orta çizgide sinyal  4"],[180,false,"sinyal artar","Orta çizgide sinyal  0"],[180,true,"Tek ok","Orta çizgide sinyal  1"]]);
      break;
    }
    case "kuantum-dalga": {
      await checkExperimentIds(["deney-kutuyu-iki-katina-cikar-enerji-dortte-bire","deney-duragan-mi-salinan-mi-parite-karar-verir","deney-sonlu-kuyu-duvarin-icinde-ne-kadar-elektron-var","deney-tunelleme-saati-engeli-iki-kat-kalinlastir"]);
      await checkMeasure("kutuda-dugum", [[1,2,"düğüm","Enerji  4 E₀"],[2,2,"eşitledin","İç düğüm sayısı  1"],[2,3,"en yüksek","Enerji  2,25 E₀"]]);
      break;
    }
    case "radyoaktif-bozunma": {
      await checkExperimentIds(["deney-her-yari-omurde-yarisi-ama-tam-yarisi-degil","deney-ln-n-dogrusundan-yari-omur-ve-izotoplarin-ortak-saati","deney-az-cekirdek-titrer-cok-cekirdek-cizgiye-yapisir","deney-hastanedeki-inek-mo-99-tc-99m-jeneratoru"]);
      await checkMeasure("iki-sayim", [[0,false,"64 tanesi","64"],[1,false,"38 tanesi","32"],[1,true,"27 tanesi","32"],[4,true,"Beklenen sayı 4.","4"]]);
      break;
    }
    case "nukleer-fizik": {
      await checkExperimentIds(["deney-demir-mi-nikel-mi-tepenin-iki-olcutu","deney-damla-nerede-yanilir-hafif-cekirdekler-ve-kapali-kabuklar","deney-kabuk-bozunmanin-yonunu-degistirir-40k-ve-136xe","deney-kilogram-basina-hangisi-kazanir-fuzyon-mu-fisyon-mu"]);
      await checkMeasure("bagin-payini-bul", [[2,false,"7,07 MeV","28,3"],[3,true,"7,68 MeV","7,68"],[4,true,"7,98 MeV","7,98"]]);
      break;
    }
    case "sicim-teorisi": {
      await checkExperimentIds(["deney-yuksek-kip-daha-hizli-mi-titrer-fark-kimin","deney-durumlari-kendin-say-3200-nereden-geliyor","deney-t-ikiligi-iki-cemberi-spektrumdan-ayirt-edebilir-misin","deney-planck-olcegine-kac-basamak-var"]);
      await checkMeasure("sarili-boyut", [[0.5,false,"Fark 11,25","Toplam 16,25"],[0.5,true,"yer değiştirdi","Toplam 5"],[1,false,"zaten aynı","Toplam 5"]]);
      break;
    }
    case "atom-orbitalleri": {
      await checkExperimentIds(["deney-elektron-en-cok-nerede-bohr-un-yaricapi-ne-ise-yarar","deney-acisal-dugumler-duzlem-koni-ve-donme-simetrisi","deney-bulutu-say-integrali-yakala","deney-hidrojenin-kirmizi-cizgisi-ve-protonun-kutlesi"]);
      await checkMeasure("kabugun-payi", [[0,false,"alanın","Kabuk %0"],[1,false,"tepesindesin","Kabuk %100"],[0.5,true,"0,5 a₀","Kabuk %100"],[1,true,"Tepeyi geçtin","Nokta %1,83"]]);
      break;
    }
    case "periyodik-tablo": {
      await checkExperimentIds(["deney-kural-nerede-tutar-nerede-sapar","deney-iyonlasma-enerjisi-hep-artar-mi","deney-sodyumun-dis-elektronu-kac-birim-yuk-gorur","deney-mendeleyev-gibi-gizli-kutuyu-komsularindan-doldur"]);
      await checkMeasure("on-elektron", [[8,false,"8 − 10 = −2","Net yük  −2"],[10,false,"tek örnek","Net yük  0"],[13,false,"13 − 10 = +3","Net yük  +3"],[13,true,"13 − 13","2 · 8 · 3"]]);
      break;
    }
    case "molekul": {
      await checkExperimentIds(["deney-minimumun-iki-yaninda-kuvvet","deney-enerji-artinca-periyot-ayni-kaliyor-mu","deney-ayni-kuyu-daha-agir-atomlar","deney-iki-kutuplu-bagdan-sifir-toplam"]);
      await checkMeasure("bagin-temposu", [[4,4,"ikincisi 2 tur","Süre 2 T₀"],[3,2.25,"ikincisi 2 tur","Süre 1,5 T₀"],[1,1,"ikincisi 1 tur","Süre 1 T₀"]]);
      break;
    }
    case "molekul-sekli": {
      await checkExperimentIds(["deney-bes-bolge-esit-paylasamaz","deney-cift-sikistirir-ama-bir-ayardir","deney-formulden-sekle-rezonans-ve-oktet-secimi","deney-oklar-birbirini-goturur-mu"]);
      await checkMeasure("oklarin-toplami", [[180,false,"zıt yönlü","Toplam 0"],[180,true,"0,5 birim","Toplam 0,5"],[120,false,"Eşit uzunluk","Toplam 1"]]);
      break;
    }
    case "kristal-yapilar": {
      await checkExperimentIds(["deney-hangi-istif-en-siki","deney-fcc-ile-hcp-ayni-katman-farkli-istif","deney-demir-ile-bakirin-parmak-izi","deney-zayif-cizgiler-tuz-silvin-sezyum-klorur-ve-silisyum"]);
      await checkMeasure("kupun-payi", [[0,1,"bir atom","1 atom"],[60,2,"tamamı içeride","2 atom"],[120,3,"Altı yarım pay","4 atom"]]);
      break;
    }
    case "basinc": {
      await checkExperimentIds(["deney-kabin-bicimi-taban-basincini-degistirir-mi",
        "deney-bilinmeyen-yagi-tartmadan-tart",
        "deney-pascal-in-yuz-adami-147-n-ile-bir-otomobil",
        "deney-torricelli-nin-iki-tupu-ve-everest-in-havasi"]);
      await checkMeasure("es-basinc", [[2,1.5,"eşit","2 m"],[3,2,"60 kPa","60 kPa"],[6,0.5,"eşit","6 m"],[1,1,"artır","10 kPa"]]);
      break;
    }
    case "kaldirma-kuvveti": {
      await checkExperimentIds(["deney-yuzen-cismin-saati",
        "deney-buz-ve-demir-karari-yogunluk-orani-verir",
        "deney-derinlik-kaldirma-kuvvetini-artirir-mi",
        "deney-kral-taci-hangi-dinamometre-hileyi-yakalar"]);
      await checkMeasure("sudaki-tarti", [[0,100,"henüz","Tartı 20 N"],[10,100,"tamamen","Tartı 10 N"],[14,50,"5 N","500 mL"]]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-kup"]').count(),1);
      break;
    }
    case "akiskanlar-mekanigi": {
      await checkExperimentIds(["deney-bogazi-yariya-daralt-hiz-iki-kat-mi-dort-kat-mi",
        "deney-dort-kat-yukseklik-iki-kat-sure-gercek-delikte-ne-degisir",
        "deney-yaricap-yariya-debi-on-altida-bire-bal-on-binde-bire",
        "deney-vanayi-kis-debi-duser-peki-guc"]);
      await checkMeasure("iki-kesit", [[4,0.5,"Hedefe","Çıkış 2 m"],[8,1,"1 m/s","Hız oranı 1"],[4,1,"4 m/s","Hız oranı 4"]]);
      assert.equal(await el('#defter-laboratuvar a[href="#yukselen-bogaz-atolyesi"]').count(),1);
      break;
    }
    case "ideal-gaz": {
      await checkExperimentIds(["deney-boyle-u-molekullerle-sina",
        "deney-herkese-ayni-hiz-duzen-kac-carpismada-cozulur",
        "deney-kalabalik-gaz-ideal-yasa-ne-kadar-yanilir",
        "deney-isitmadan-isitmak-yalitilmis-gazi-sikistir"]);
      await checkMeasure("sabit-basinci-bul", [[2,300,"buldun","100 kPa"],[2,450,"büyüt","150 kPa"],[3,450,"buldun","3 L"]]);
      break;
    }
    case "termodinamik": {
      await checkExperimentIds(["deney-ayni-genlesme-iki-yol-izotermal-ve-adyabatik",
        "deney-ayni-iki-uc-uc-farkli-yol",
        "deney-kendi-isi-makineni-kur-dikdortgen-cevrim",
        "deney-carnot-otto-ve-stirling-verim-neye-bagli"]);
      await checkMeasure("iki-genlesme", [[3,150,"100 J","Fark 100 J"],[1,200,"çakışıyor","Fark 0 J"],[4,200,"300 J","Önce basınç 600 J"]]);
      assert.equal(await el('#defter-laboratuvar a[href="#isi-makinesi-atolyesi"]').count(),1);
      break;
    }
    case "entropi-ve-istatistiksel-fizik": {
      await checkExperimentIds(["deney-dort-paradan-iki-bin-paraya",
        "deney-esit-paylasim-boltzmann-egrisine-dagilir",
        "deney-faz-gecisini-sonlu-orgude-yakalamak",
        "deney-geri-donus-dort-parcacik-ve-on-alti-top"]);
      await checkMeasure("dort-pul", [[16,2,"sayısı 6","Eşleşen 6 / 16"],[16,1,"sayısı 4","Eşleşen 4 / 16"],[16,0,"sayısı 1","Eşleşen 1 / 16"]]);
      break;
    }
    case "yenilenebilir-enerji": {
      await checkExperimentIds(["deney-ruzgari-ne-kadar-yavaslatmali",
        "deney-sicak-catida-gunes-hucresi",
        "deney-kisin-panel-neden-egik",
        "deney-turbin-secimi-ve-gunluk-depo"]);
      await checkMeasure("iki-ruzgar", [[0,5,"eşit","Enerji oranı 1"],[2,5,"1,48 kat","Enerji oranı 1,48"],[5,5,"4 kat","Enerji oranı 4"]]);
      assert.equal(await el('#defter-laboratuvar a[href="#depo-atolyesi"]').count(),1);
      break;
    }
    case "statik": {
      await checkExperimentIds(["deney-ayni-12-kn-farkli-etki-noktasi",
        "deney-denge-var-temas-mumkun-mu",
        "deney-ucgeni-yassilastirinca-ne-buyur",
        "deney-uc-bilinmeyen-iki-bagimsiz-etki"]);
      await checkMeasure("destek-kaybi", [[2,6,"4 kN","Sol 8 kN   ·   Sağ 4 kN"],[3,3,"boşaldı","12 kN"],[6,3,"çekemez","Sol −12 kN   ·   Sağ 24 kN"]]);
      break;
    }
    case "mukavemet": {
      await checkExperimentIds(["deney-alan-iki-kat-enerji-de-iki-kat-mi",
        "deney-ayni-alan-dort-kat-sehim",
        "deney-agi-incelt-fiziksel-modeli-degistirme",
        "deney-uc-kosulu-ile-malzeme-sinirini-ayir"]);
      await checkMeasure("cetveli-cevir", [[100,2,"4 katı","Sehim 0,25"],[100,4,"16 katı","Sehim 0,06"],[0,3,"düz","Sehim 0"]]);
      break;
    }
    case "celik-yapilar": {
      await checkExperimentIds(["deney-ayni-i-kesiti-baska-yonde-eg",
        "deney-bulonlari-hangi-yonde-cogalttigin-onemlidir",
        "deney-boyu-ikiye-katla-sonra-zayif-yonu-bagla",
        "deney-daha-cok-bag-modelin-disina-cikarabilir"]);
      await checkMeasure("liflerin-yolu", [[0.02,20,"uzadı","Boy değişimi 0,4 mm"],[-0.02,20,"kısaldı","Boy değişimi −0,4 mm"],[0.04,0,"sabit","Boy değişimi 0 mm"]]);
      break;
    }
    case "metalurji-ve-malzeme-muhendisligi": {
      await checkExperimentIds(["deney-727-c-yi-bir-derece-yukaridan-bir-derece-asagidan-gec",
        "deney-boyun-nerede-baslar",
        "deney-bosalt-yeniden-yukle-numune-hatirlar",
        "deney-iki-kat-derinlik-dort-kat-sure-bir-de-sabirsiz-adim"]);
      await checkMeasure("tane-siniri", [[5,0,"50 µm","Sol 50 µm"],[5,2,"1 saniye","Kalan 20 µm"],[8,4,"70 µm","Sağ 30 µm"]]);
      assert.equal(await el('#defter-laboratuvar a[href="#sac-serit-atolyesi"]').count(),1);
      break;
    }
    case "maden-muhendisligi": {
      await checkExperimentIds(["deney-daha-uzun-yuzdurmek-daha-cok-kazandirir-mi",
        "deney-esigi-gecen-her-blok-kazilir-mi",
        "deney-elektrik-faturasinin-92-si-nereye-gidiyor",
        "deney-fani-yari-devre-almak-kaca-patlar"]);
      await checkMeasure("iki-urun", [[10,3,"2 ton","Tenör %30"],[20,4,"tamam","Kazanım %80"],[15,4.5,"0,5 ton","Tenör %30"]]);
      break;
    }
    case "dalga-superpozisyonu": {
      await checkExperimentIds(["deney-sessizlik-enerjiyi-yok-eder-mi",
        "deney-dort-vuru-iki-hertzlik-kosinus",
        "deney-dumduz-ipte-dalga-nerede",
        "deney-tepeler-paketten-hizli-kosuyor"]);
      await checkMeasure("iki-atma", [[1,-3,"düz","Ortada 0 cm"],[1,2,"çakıştı","Ortada 5 cm"],[2,-3,"ayrılıyor","Ortada 0 cm"]]);
      break;
    }
    case "duran-dalgalar": {
      await checkExperimentIds(["deney-dugumler-rezonansi-bekler-mi",
        "deney-dort-kat-gerilme-iki-kat-frekans",
        "deney-rezonans-tupuyle-sesin-hizi",
        "deney-teli-nereden-cektigin-neyi-susturur"]);
      await checkMeasure("tel-boncugu", [[25,2,"düğüm","3 düğüm"],[25,3,"karın","Orta nokta −1"],[50,3,"farklı","Orta nokta 0"]]);
      break;
    }
    case "doppler-etkisi": {
      await checkExperimentIds(["deney-onde-sikisma-arkada-seyrelme",
        "deney-kim-kosuyor-kaynak-mi-gozlemci-mi",
        "deney-ses-duvari-ve-mach-konisi",
        "deney-gecen-sirenin-perdesi"]);
      await checkMeasure("sirenden-halkalar", [[2,0,"eşit","Sağ 5 m"],[2,2,"Sağ tarafta","Sol 6 m"],[3,-4,"Sol tarafta","Sağ 7 m"]]);
      break;
    }
    case "metin-zemin-karsitligi": {
      await checkExperimentIds(["deney-metnin-gri-kodu-0-gri-kodu",
        "deney-metnin-gri-kodu-118-gri-kodu",
        "deney-metnin-gri-kodu-119-gri-kodu"]);
      await checkMeasure("komsu-gri", [[118,false,"Yalnız","4,542"],[118,true,"İkisi de geçti","Eşik 3"],[148,true,"Yalnız","Kod 149"],[145,false,"altında","Kod 145"]]);
      break;
    }
    case "hacimde-yankilanma-suresi": {
      await checkExperimentIds(["deney-baslangictaki-iki-salon",
        "deney-sogurmayi-ikiye-katlamak",
        "deney-hacim-oraninin-izi"]);
      await checkMeasure("alkis-izi", [[1,30,"henüz","Süre 1 s"],[1,50,"ulaştın","Düşüş 60 dB"],[0,45,"henüz","Düşüş 0 dB"]]);
      break;
    }
    case "optik-yansima-kirilma": {
      await checkExperimentIds(["deney-snell-yasasini-fermat-a-sor",
        "deney-camin-icinden-brewster-dan-tam-ic-yansimaya",
        "deney-prizmada-renk-yarisi-en-kucuk-sapma-ve-abbe-sayisi",
        "deney-fiberde-isik-hapsi-kabul-konisi-ve-gecikme"]);
      await checkMeasure("kritik-isik", [[30,2,"Sınırda","Kritik açı 30°"],[31,2,"Tam iç","Kritik açı 30°"],[0,1.5,"0°","Kritik açı 41,81°"]]);
      break;
    }
    case "mercek-isinlari": {
      await checkExperimentIds(["deney-cisim-yaklastikca-goruntu-nereye-kacar",
        "deney-ayni-mercek-havada-suda-ve-yagda",
        "deney-mikroskop-iki-kez-buyutmek",
        "deney-kepler-mi-galileo-mu"]);
      await checkMeasure("perde-konumu", [[9,18,"0,5","Perde 9 cm"],[18,9,"birleşti","Perde 18 cm"],[11,12,"uzaklaştır","Perde 11 cm"]]);
      assert.equal(await el('#defter-laboratuvar a[href="#perdede-netlik-atolyesi"]').count(),1);
      break;
    }
    case "klasik-girisim": {
      await checkExperimentIds(["deney-sacak-araligini-iki-katina-cikarmanin-iki-yolu",
        "deney-parlak-tepeler-neden-yuzde-2-iceride",
        "deney-kaybolan-sacak-d-a-3",
        "deney-beyaz-isik-young-in-renk-dizisini-bul"]);
      await checkMeasure("karanlik-serit", [[1.5,0.4,"3 mm","Bağıl şiddet 0"],[1.5,0.2,"6 mm","Bağıl şiddet 0,5"],[1,0.6,"2 mm","Bağıl şiddet 0"]]);
      break;
    }
    case "kirinim-izgarasi": {
      await checkExperimentIds(["deney-iki-yariktan-on-yariga",
        "deney-sodyum-ciftini-ayir-sonra-olc",
        "deney-rydberg-sabiti-ve-protonun-kutlesi",
        "deney-bir-cd-nin-iz-araligini-cetvelle-olc"]);
      await checkMeasure("faz-halkasi", [[60,6,"kapandı","Şiddet %0"],[0,3,"açık","Şiddet %100"],[120,3,"120°","Şiddet %0"]]);
      break;
    }
    case "renk-teorisi": {
      await checkExperimentIds(["deney-renk-ayni-kalirken-sayilar-degisebilir-mi",
        "deney-beyazin-yarisi-neden-188",
        "deney-ortalama-ile-toplama-arasindaki-fark",
        "deney-beyazi-filtrelerle-tart"]);
      await checkMeasure("mavi-kanal", [[0,255,"Sarı","#FFFF00"],[200,200,"Nötr","#C8C8C8"],[255,255,"Beyaz","#FFFFFF"]]);
      assert.equal(await el('#defter-laboratuvar a[href="#gri-harita-atolyesi"]').count(),1);
      break;
    }
    case "genlik-nicemleme": {
      await checkExperimentIds(["deney-kesir-biti-sayisi-2-bit",
        "deney-kesir-biti-sayisi-3-bit",
        "deney-kesir-biti-sayisi-6-bit"]);
      await checkMeasure("kayit-basamagi", [[0.36,2,"0,125 V","Hata −0,11 V"],[0.36,3,"0,0625 V","Kayıt 0,375 V"],[0.26,3,"0,125 V","Hata −0,01 V"]]);
      break;
    }
    case "dogrusal-isik-karisimi": {
      await checkExperimentIds(["deney-beyazin-payi-0",
        "deney-beyazin-payi-50",
        "deney-beyazin-payi-100"]);
      await checkMeasure("gri-gecisi", [[50,0,"60 kod","Kod 188"],[25,0,"73 kod","Kod 137"],[100,80,"Aynı","Fark 0"]]);
      break;
    }
    case "tek-sayi-toplam3": {
      await checkExperimentIds(["deney-bir-sonraki-kare-kac-hucre-ister",
        "deney-40-hucre-gercekten-ayni-40-hucre-mi",
        "deney-kalan-katman-maliyeti-eksik",
        "deney-resim-bittiginde-hesap-da-biter-mi"]);
      await checkMeasure("kose-paylasimi", [[7,4,"9 yeni","Eksik 2"],[9,4,"Kare tamam","Kare tamam"],[18,8,"17 yeni","Artan 1"]]);
      break;
    }
    case "tek-sayi-toplam4": {
      await checkExperimentIds(["deney-7-mi-9-mu-farkin-yonunu-izle",
        "deney-sifir-toplam-bos-toplam-degildir",
        "deney-dort-dikdortgen-tam-alani-bulabilir-mi",
        "deney-ayni-dort-dikdortgen-bu-kez-yaniliyor"]);
      await checkMeasure("ikili-basamak", [[3,false,"ileri fark 7","İkinci fark 2"],[5,true,"ileri fark 91","İkinci fark 30"],[10,true,"Geri","İkinci fark 60"]]);
      break;
    }
    case "tek-sayi-toplam5": {
      await checkExperimentIds(["deney-agirligi-kaldirinca-ne-degisir",
        "deney-otuzuncu-terim-neden-gerekli",
        "deney-ayni-hedef-icin-yuz-terim-yetmeyebilir",
        "deney-katki-mi-tutulanlarin-ortalamasi-mi"]);
      await checkMeasure("seri-kuyrugu", [[3,0.5,"%62,5","Kalan %37,5"],[1,0.25,"%45","Kalan %55"],[1,0.75,"%3,57","Kalan %96,43"]]);
      break;
    }
    case "fibo": {
      await checkExperimentIds(["deney-buyutmek-mi-bir-kare-eklemek-mi",
        "deney-yuz-terim-tek-carpim-ve-bos-toplam",
        "deney-bir-egriyi-sekiz-dogruyla-olcmek",
        "deney-kose-yoksa-egrilik-de-surekli-midir"]);
      await checkMeasure("kiris-yayi", [[1,5,"%9,97","7,85 cm"],[2,10,"0,4 cm","Eksik %2,55"],[8,5,"0,01 cm","7,84 cm"]]);
      break;
    }
    case "fibo+pascal": {
      await checkExperimentIds(["deney-34-u-ucgenin-hangi-hucreleri-yapar",
        "deney-bir-binom-katsayisinin-alti-nesnesi",
        "deney-sifir-uzunluk-ve-cizimin-siniri",
        "deney-iki-renk-sayimi-iki-katina-mi-cikarir"]);
      await checkMeasure("domino-kumesi", [[4,false,"5 döşeme","3 + 2 = 5"],[5,false,"8 döşeme","5 + 3 = 8"],[5,true,"21 döşeme","11 + 10 = 21"]]);
      break;
    }
    case "pascal-ucgeni": {
      await checkExperimentIds(["deney-56-nin-iki-kaynagi",
        "deney-ortalama-ayni-dagilim-farkli-olabilir",
        "deney-agirliklari-degistir-sonra-sinir-durumunu-dene",
        "deney-bir-satir-ekle-dolu-kenari-delik-bir-kenara-cevir"]);
      await checkMeasure("pascal-kavsagi", [[2,5,"10 yol","4 + 6 = 10"],[0,7,"1 yol","0 + 1 = 1"],[7,5,"0 yol","Hedef yok"]]);
      break;
    }
    case "altin-oran": {
      await checkExperimentIds(["deney-alti-basamak-yeter-mi-kesim-ve-kararsiz-dikdortgen","deney-mi-daha-inatci-mi","deney-logaritmik-ama-altin-degil","deney-0-2-derecenin-bedeli"]);
      await checkMeasure("kesilen-kare", [[1.6,false,"taşıyor","Kalan 1,67"],[1.8,false,"daha kısa","Kalan 1,25"],[1.7,true,"tam çakışıyor","Kalan 1,62"]]);
      break;
    }
    case "collatz": {
      await checkExperimentIds(["deney-27-ile-97-iki-ayri-saat","deney-100-adimda-durmak-karsi-ornek-mi","deney-son-basamak-kaybolursa-yol-degisir","deney-yarim-kalanlari-ortalamadan-cikarinca"]);
      await checkMeasure("ortak-yol", [[2,false,"Henüz","İlerlet"],[3,false,"sayı 5","Fark 3 adım"],[8,true,"sayı 3","Fark 1 adım"]]);
      break;
    }
    case "asal-rsa": {
      await checkExperimentIds(["deney-neden-p2-den-baslanir-neden-n-de-durulur","deney-gauss-un-yogunlugu-x-ln-x-mi-li-x-mi","deney-561-in-hilesi-fermat-kanar-miller-rabin-yakalar","deney-40-bitlik-anahtari-kir-egimi-olc"]);
      await checkMeasure("kalan-saati", [[4,false,"işaret 31","1 tur"],[5,true,"işaret 26","3 tur"],[8,true,"işaret 17","15 tur"]]);
      break;
    }
    case "pi-yaklasimi": {
      await checkExperimentIds(["deney-1000-nokta-bir-milyon-nokta-sans-ve-kuram","deney-ayni-noktalardan-iki-tahmin-sonra-igneler","deney-yaris-leibniz-monte-carlo-ya-karsi","deney-96-kenar-iki-kesir-ve-bozulan-bir-formul"]);
      await checkMeasure("iki-cevre", [[0,false,"3,0000","6 kenar"],[0,true,"2,5980","3 kenar"],[4,false,"3,1410","96 kenar"]]);
      break;
    }
    case "karmasik-sayilar": {
      await checkExperimentIds(["deney-1-i-ile-carpmak-45-dondur-2-kat-buyut","deney-euler-serisi-1-e-kac-terimde-varir","deney-kokler-bir-cokgen-kurar-toplamlari-sifirdir","deney-kucuk-kare-z2-1-i-cevresinde-ne-yapar"]);
      await checkMeasure("iki-carpan", [[2,false,"Boy 1","180°"],[4,true,"uç farklı","16"],[3,true,"Boy 8","270°"]]);
      break;
    }
    case "surekli-kesir-yakinsaklari": {
      await checkExperimentIds(["deney-yaklasim-sira-numarasi-0","deney-yaklasim-sira-numarasi-3","deney-yaklasim-sira-numarasi-7"]);
      await checkMeasure("iki-kare-farki", [[2,false,"49 ve 50","Fark −1"],[3,true,"289 ve 288","Fark +1"],[4,false,"altında","41/29"]]);
      break;
    }
    case "mandelbrot-fraktali": {
      await checkExperimentIds(["deney-ayni-cembere-degen-iki-farkli-gelecek","deney-koyu-bir-aday-otuz-ucuncu-adimda-kacar","deney-sinirli-olmak-durmak-degildir","deney-yuz-adim-sakin-karar-yine-de-disarida"]);
      await checkMeasure("kacisin-ani", [[2,-2,"Sınıra","Adım 2"],[3,1,"Kaçış","Adım 3"],[5,0.5,"Kaçış","Adım 5"],[4,0,"Henüz","Adım 4"]]);
      break;
    }
    case "julia-fraktali": {
      await checkExperimentIds(["deney-diskin-ici-siniri-ve-disi","deney-ikiyi-gormek-kacisi-gormek-degildir","deney-yirmi-adimin-sessizligi","deney-daha-cok-piksel-daha-uzun-gecmis-degildir"]);
      await checkMeasure("karede-iki-yon", [[2,0.1,"0,66","Dış 1,46"],[0,0,"çakıştılar","Adım 0"],[5,0.2,"aştı","Adım 5"]]);
      break;
    }
    case "koch-kar-tanesi": {
      await checkExperimentIds(["deney-kuculen-parcalarin-buyuyen-toplami","deney-buyutmek-ile-yeni-ayrinti-eklemek","deney-alanin-binde-birine-ulasmak","deney-daha-ince-cetvel-ne-zaman-yeni-uzunluk-bulamaz"]);
      await checkMeasure("kirik-cetvel", [[2,true,"fark 36","16 parça"],[3,false,"fark 0","Ölçüm 192 cm"],[4,true,"fark 148","256 parça"]]);
      break;
    }
    case "hilbert-egrisi": {
      await checkExperimentIds(["deney-dort-hucreye-kac-baglanti-gerekir","deney-yaklasma-siniri-kuculurken-uzunluk","deney-yan-yana-ama-sirada-elli-uc-adim-uzakta","deney-tek-bir-en-iyi-siralama-var-mi"]);
      await checkMeasure("komsu-odalar", [[2,false,"adım","13 adım"],[2,true,"adım","53 adım"],[1,false,"adım","1 adım"]]);
      break;
    }
    case "sierpinski-fraktali-peano-egrisi-altin-oran": {
      await checkExperimentIds(["deney-alani-cikar-olceklemeyi-ayri-dene","deney-yuzde-yuz-hucre-ortusu-sifir-cizgi-alani","deney-hedefe-ilk-hangi-oran-ulasir","deney-yakinsayan-bir-dizinin-ilk-hatasi-buyuyebilir"]);
      await checkMeasure("kalan-ucgenler", [[2,false,"56,25","9 parça"],[3,true,"57,81","27 parça"],[0,false,"100","1 parça"]]);
      break;
    }
    case "barnsley-egreltiotu": {
      await checkExperimentIds(["deney-yuz-secimde-kaybolan-sap","deney-alan-kuculurken-bir-yon-buyuyebilir","deney-ayni-cekici-farkli-ziyaret-ortalamasi","deney-dort-kuraldan-yalniz-biri-kalirsa"]);
      await checkMeasure("sapin-sayaci", [[100,false,"sayı 1.","100 adım"],[100,true,"sayı 1.","100 adım"],[1000,true,"sayı 10.","1000 adım"]]);
      break;
    }
    case "penrose-dosemesi": {
      await checkExperimentIds(["deney-ayni-kuculme-farkli-parca-sayisi","deney-buyutme-ve-aynalama-neyi-degistirir","deney-rasyonel-sayimlardan-irrasyonel-limite","deney-ayni-sekillerle-bir-periyot-bul"]);
      await checkMeasure("ucgen-aileleri", [[3,false,"13 üçgen","İnce 5"],[3,true,"130 üçgen","Geniş 80"],[0,false,"1 üçgen","Oran 0"]]);
      break;
    }
    case "lorenz-cekici": {
      await checkExperimentIds(["deney-ortalama-yukseklik-neden-27-degil","deney-kararli-denge-ama-kim-yakalanir","deney-milyarda-bir-fark-ongoru-ufku","deney-bir-tepe-sonrakini-soyler-harita-ve-tarama"]);
      await checkMeasure("kanat-cifti", [[0,false,"eşit","Ortak z = 1"],[1,true,"merkezde","Üstten"],[3,false,"Zaman 3.","Yandan"]]);
      break;
    }
    case "lorenz-cekici2": {
      await checkExperimentIds(["deney-kamera-mi-degisti-durum-mu","deney-bir-duzlemden-kac-kez-gecildi","deney-rk4-icin-neden-yaklasik-16","deney-tam-cozumle-hesap-makinesini-sina"]);
      await checkMeasure("kesit-defteri", [[0.5,false,"1 geçiş","Kayıt 1"],[0.5,true,"0 geçiş","Kayıt 0"],[2,false,"27.","Yukarı"]]);
      break;
    }
    case "mandelbrot+lorenz": {
      await checkExperimentIds(["deney-ayni-kural-iki-farkli-baslangic","deney-yirmi-adimin-sakladigi-kacis","deney-baslangicta-durmak-durmaya-devam-etmek-mi","deney-iki-tam-cozumle-siniri-yerli-yerine-koy"]);
      await checkMeasure("kesirli-saat", [[1.5,true,"1 işlem","Yükseklik 0,22"],[2,false,"2 işlem","3 kart"],[3.5,true,"3 işlem","4 kart"]]);
      break;
    }
    case "farey-komsulari": {
      await checkExperimentIds(["deney-sag-kesrin-payi-2","deney-sag-kesrin-payi-4","deney-sag-kesrin-payi-7"]);
      await checkMeasure("aralik-cetveli", [[4,false,"yok","İlk çentik yok"],[5,false,"3/5","İlk çentik 3/5"],[7,true,"4/7","İlk çentik 4/7"]]);
      break;
    }
    case "pick-teoremi": {
      await checkExperimentIds(["deney-dikdortgenin-eni-1","deney-dikdortgenin-eni-4","deney-dikdortgenin-eni-10"]);
      await checkMeasure("yarim-kafes", [[4,true,"3 + 12","Alan 8"],[4,false,"9 + 16","Alan 16"],[5,true,"6 + 10","Alan 10"]]);
      break;
    }
    case "bilgi-kurami-ve-sikistirma": {
      await checkExperimentIds(["deney-hileli-para-kac-bit","deney-harf-mi-harf-cifti-mi","deney-kim-neyi-sikistirir","deney-hizdan-odunc-guvenilirlik"]);
      await checkMeasure("kod-tablosu-payi", [[6,false,"Aynı","Eşit"],[7,false,"112 ve 110","2 bit kazanç"],[1,true,"Yeni","Tablo 0 bit"]]);
      break;
    }
    case "unicode-yazibirimi": {
      await checkExperimentIds(["deney-ekranda-gorunen-isaret-e-tek-kod-noktasi","deney-ekranda-gorunen-isaret-e-birlesen-aksan","deney-ekranda-gorunen-isaret-birlesik-emoji"]);
      await checkMeasure("imlecin-adimi", [[3,false,"konumu 7","7 UTF-16 birimi"],[3,true,"konumu 8","8 UTF-16 birimi"],[4,false,"konumu 8","4 küme · 6 kod noktası"]]);
      break;
    }
    case "base64-bloklari": {
      await checkExperimentIds(["deney-giris-uzunlugu-bayt-1-bayt","deney-giris-uzunlugu-bayt-3-bayt","deney-giris-uzunlugu-bayt-4-bayt"]);
      await checkMeasure("son-altili", [[1,true,"2 dolgu","TQ=="],[3,false,"0 dolgu","TWFu"],[4,true,"2 dolgu","TWFuTQ=="],[5,true,"1 dolgu","TWFuTWE="]]);
      break;
    }
    case "de-bruijn-dongusu": {
      await checkExperimentIds(["deney-okunan-pencere-sayisi-1","deney-okunan-pencere-sayisi-6","deney-okunan-pencere-sayisi-8"]);
      await checkMeasure("boncuk-okuma", [[5,false,"011 ve 011","Aynı"],[6,false,"111 ve 110","Farklı"],[8,false,"100 ve 000","Farklı"],[7,true,"bitti","Eksik"]]);
      break;
    }
    case "kosu-uzunlugu-kodlamasi": {
      await checkExperimentIds(["deney-on-iki-simgenin-dizilisi-aaaaaaaaaaaa","deney-on-iki-simgenin-dizilisi-aabbaabbaabb","deney-on-iki-simgenin-dizilisi-abababababab"]);
      await checkMeasure("bir-renk-degisir", [[5,false,"4, 1, 7","6 bayt"],[1,false,"1, 11","4 bayt"],[5,true,"4, 1, 6, 1","4 koşu"]]);
      break;
    }
    case "huffman-onek-agaci": {
      await checkExperimentIds(["deney-a-simgesinin-sikligi-1-kez","deney-a-simgesinin-sikligi-6-kez","deney-a-simgesinin-sikligi-12-kez"]);
      await checkMeasure("dal-okuma", [[1,false,"1 bit.","A → 0"],[3,true,"9 bit.","C → 110"],[12,false,"21 bit.","D → 111"]]);
      break;
    }
    case "ikinin-tumleyeni": {
      await checkExperimentIds(["deney-bit-deseninin-isaretsiz-degeri-7-isaretsiz-deger","deney-bit-deseninin-isaretsiz-degeri-8-isaretsiz-deger","deney-bit-deseninin-isaretsiz-degeri-15-isaretsiz-deger"]);
      await checkMeasure("bit-cemberi", [[7,false,"7 → −8","1000"],[7,true,"7 → 8","0111"],[15,false,"−1 → 0","0000"]]);
      break;
    }
    case "ikili-sabit-nokta": {
      await checkExperimentIds(["deney-kesir-biti-sayisi-1-bit","deney-kesir-biti-sayisi-3-bit","deney-kesir-biti-sayisi-4-bit"]);
      await checkMeasure("iki-cetvel", [[2,false,"0,05 → 0,05","2 bit · 1/4 = 0,25"],[3,false,"0,05 → 0,0125","4 bit · 5/16 = 0,3125"],[2,true,"0 → 0","3 bit · 2/8 = 0,25"]]);
      break;
    }
    case "goruntu-satir-hizasi": {
      await checkExperimentIds(["deney-goruntu-eni-piksel-1-piksel","deney-goruntu-eni-piksel-4-piksel","deney-goruntu-eni-piksel-5-piksel"]);
      await checkMeasure("satir-bellek", [[3,false,"9 renk ve 3","Toplam 36 bayt"],[4,false,"12 renk ve 0","Toplam 36 bayt"],[4,true,"12 renk ve 4","Toplam 48 bayt"],[5,true,"15 renk ve 1","Toplam 48 bayt"]]);
      break;
    }
    case "sezar-sifre": {
      await checkExperimentIds(["deney-z-den-sonra-hangi-harf-gelir","deney-turkce-harfi-kaydirmak-ve-silmek","deney-26-anahtar-bazen-tek-farkli-sonuc","deney-etiket-degissin-oran-degismesin"]);
      await checkMeasure("harf-halkasi", [[0,false,"YZ → YZ","Y → Y"],[1,false,"YZ → ZA","Z → A"],[5,true,"XY → CD","X → C"],[26,true,"XY → XY","26 adım"]]);
      break;
    }
    case "enigma-makinesi": {
      await checkExperimentIds(["deney-bes-a-ve-dogru-baslangic","deney-orta-rotorun-iki-komsu-adimi","deney-rotorlari-durdur-g-ile-p-bir-cift","deney-halka-degisince-pencere-de-degismeli-mi"]);
      await checkMeasure("rotor-penceresi", [[1,true,"önce AAA","1. basış · Hareketten önce"],[2,false,"sonra AAC","2. basış · Hareketten sonra"],[5,false,"sonra AAF","5. basış · Hareketten sonra"]]);
      break;
    }
    case "gray-kodu": {
      await checkExperimentIds(["deney-gecisten-onceki-sayac-degeri-0","deney-gecisten-onceki-sayac-degeri-7","deney-gecisten-onceki-sayac-degeri-14"]);
      await checkMeasure("gray-disk", [[7,false,"0100 → 1100","1 değişim"],[7,true,"0111 → 1000","4 değişim"],[15,false,"1000 → 0000","1 değişim"],[3,true,"0011 → 0100","3 değişim"]]);
      break;
    }
    case "fourier-ses": {
      await checkExperimentIds(["deney-fazi-degistir-ortalama-kareyi-izle","deney-ayni-sesin-iki-kaydinda-tepe-nerede","deney-pencere-mi-daha-uzun-kayit-mi","deney-canli-analizor-ayni-olcegi-kullaniyor-mu"]);
      for (const [a,b,needle,expected] of [["0","50","0,5",91],["180","100","2",25],["90","50","1",69]]) {
        await el("#ucuncu-harmonik-a").selectOption(a);
        await el("#ucuncu-harmonik-b").selectOption(b);
        assert.ok((await text("#ucuncu-harmonik-sonuc")).includes(needle),needle);
        const drawn = await el("#ucuncu-harmonik svg").evaluate(svg => +svg.querySelector("circle").getAttribute("cy"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "ses-sentezleyici": {
      await checkExperimentIds(["deney-cizilen-zarf-gercekten-uygulaniyor-mu","deney-tepeye-varmadan-birak","deney-filtrenin-kesiminde-ne-yarilanir","deney-oktav-hertz-farki-degildir"]);
      for (const [a,b,needle,expected] of [["400","100","0,25",125],["200","100","0,5",95],["100","400","400 ms",35]]) {
        await el("#erken-birak-a").selectOption(a);
        await el("#erken-birak-b").selectOption(b);
        assert.ok((await text("#erken-birak-sonuc")).includes(needle),needle);
        const drawn = await el("#erken-birak svg").evaluate(svg => +svg.querySelector("circle").getAttribute("cy"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "icrada-vurgu-ve-aksan": {
      await checkExperimentIds(["deney-ilk-sese-vurgu-ilk-okuma","deney-ucuncu-sese-vurgu-karsilastirma","deney-baslangic-araligi-sinir"]);
      for (const [a,b,needle,expected] of [["1","400","1.200 ms",56],["3","300","900 ms",216],["4","600","1.800 ms",296]]) {
        await el("#vurgu-saati-a").selectOption(a);
        await el("#vurgu-saati-b").selectOption(b);
        assert.ok((await text("#vurgu-saati-sonuc")).includes(needle),needle);
        const drawn = await el("#vurgu-saati svg").evaluate(svg => +svg.querySelector("circle.vurgu").getAttribute("cx"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "ostinato-ve-degisen-ezgi": {
      await checkExperimentIds(["deney-yalniz-bas-kalibi-ilk-okuma","deney-bas-ve-ust-ezgi-karsilastirma","deney-ust-ses-sinir"]);
      for (const [a,b,needle,expected] of [["2","3","7. vuruş",6],["2","2","3. vuruş",2],["3","2","7. vuruş",6],["3","3","4. vuruş",3]]) {
        await el("#kalip-donusu-a").selectOption(a);
        await el("#kalip-donusu-b").selectOption(b);
        assert.ok((await text("#kalip-donusu-sonuc")).includes(needle),needle);
        const drawn = await el("#kalip-donusu svg").evaluate(svg => svg.querySelectorAll("rect.alt").length-1);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "motifte-zamansal-genisleme": {
      await checkExperimentIds(["deney-kisa-bicim-ilk-okuma","deney-genisletilmis-bicim-karsilastirma","deney-motif-siniri-sinir"]);
      for (const [a,b,needle,expected] of [["1","3","2 s",150],["2","2","korundu",100],["3","1","değişti",50]]) {
        await el("#motif-cetveli-a").selectOption(a);
        await el("#motif-cetveli-b").selectOption(b);
        assert.ok((await text("#motif-cetveli-sonuc")).includes(needle),needle);
        const drawn = await el("#motif-cetveli svg").evaluate(svg => +Array.from(svg.querySelectorAll("rect")).at(-1).getAttribute("width"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "ezgisel-cevrim": {
      await checkExperimentIds(["deney-yukari-yuruyus-ilk-okuma","deney-asagi-cevrim-karsilastirma","deney-kromatik-aralik-sinir"]);
      for (const [a,b,needle,expected] of [["67","62","la",181],["65","62","si",157],["64","63","re",121]]) {
        await el("#ezgi-aynasi-a").selectOption(a);
        await el("#ezgi-aynasi-b").selectOption(b);
        assert.ok((await text("#ezgi-aynasi-sonuc")).includes(needle),needle);
        const drawn = await el("#ezgi-aynasi svg").evaluate(svg => +Array.from(svg.querySelectorAll("circle")).at(-1).getAttribute("cy"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "kanonda-giris-araligi": {
      await checkExperimentIds(["deney-bir-vurus-sonra-ilk-okuma","deney-iki-vurus-sonra-karsilastirma","deney-ortusme-suresi-sinir"]);
      for (const [a,b,needle,expected] of [["3","1","2 ortak",2],["4","2","2 ortak",2],["3","3","0 ortak",0]]) {
        await el("#kanon-ortak-a").selectOption(a);
        await el("#kanon-ortak-b").selectOption(b);
        assert.ok((await text("#kanon-ortak-sonuc")).includes(needle),needle);
        const drawn = await el("#kanon-ortak svg").evaluate(svg => svg.querySelectorAll(".ortak").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "gurlesme-ve-dinamik-yay": {
      await checkExperimentIds(["deney-gurlesen-cizgi-ilk-okuma","deney-sonen-cizgi-karsilastirma","deney-dinamik-egri-sinir"]);
      for (const [a,b,needle,expected] of [["4","25","gürleşme",290],["2","50","sonra",138],["1","70","sönme",62]]) {
        await el("#doruk-yeri-a").selectOption(a);
        await el("#doruk-yeri-b").selectOption(b);
        assert.ok((await text("#doruk-yeri-sonuc")).includes(needle),needle);
        const drawn = await el("#doruk-yeri svg").evaluate(svg => +svg.querySelector(".tepe").getAttribute("cx"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "pedal-sesi-ve-armoni": {
      await checkExperimentIds(["deney-tek-pes-do-ilk-okuma","deney-hareketli-bas-karsilastirma","deney-hareketli-bas-sinir"]);
      for (const [a,b,needle,expected] of [["3","1","1 giriş",1],["1","0","3 giriş",3],["2","1","2 giriş",2]]) {
        await el("#bas-cizgisi-a").selectOption(a);
        await el("#bas-cizgisi-b").selectOption(b);
        assert.ok((await text("#bas-cizgisi-sonuc")).includes(needle),needle);
        const drawn = await el("#bas-cizgisi svg").evaluate(svg => svg.querySelectorAll(".bas").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "sus-isareti-ve-fraz": {
      await checkExperimentIds(["deney-sonda-sus-ilk-okuma","deney-mi-oncesinde-sus-karsilastirma","deney-cumleleme-sinir"]);
      for (const [a,b,needle,expected] of [["3","400","1,2 saniye",196],["4","400","0,8 saniye",276],["2","500","1,5 saniye",116]]) {
        await el("#sessiz-goz-a").selectOption(a);
        await el("#sessiz-goz-b").selectOption(b);
        assert.ok((await text("#sessiz-goz-sonuc")).includes(needle),needle);
        const drawn = await el("#sessiz-goz svg").evaluate(svg => +svg.querySelector(".sus").getAttribute("x"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "motifte-geriye-okuma": {
      await checkExperimentIds(["deney-ileri-sira-ilk-okuma","deney-geriye-okuma-karsilastirma","deney-perde-sirasi-sinir"]);
      for (const [a,b,needle,expected] of [["0","0","fa · mi",68],["1","0","mi · fa",68],["1","1","mi · fa",34]]) {
        await el("#ters-dizi-a").selectOption(a);
        await el("#ters-dizi-b").selectOption(b);
        assert.ok((await text("#ters-dizi-sonuc")).includes(needle),needle);
        const drawn = await el("#ters-dizi svg").evaluate(svg => +svg.querySelector("rect").getAttribute("width"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "frekans-sayacinda-zaman-penceresi": {
      await checkExperimentIds(["deney-kisa-kapi","deney-tam-cevrim-kontrolu","deney-uzun-kapi"]);
      for (const [a,b,needle,expected] of [["250","0","12 Hz",3],["250","25","8 Hz",2],["300","75","10 Hz",3],["400","50","10 Hz",4]]) {
        await el("#darbe-kapisi-a").selectOption(a);
        await el("#darbe-kapisi-b").selectOption(b);
        assert.ok((await text("#darbe-kapisi-sonuc")).includes(needle),needle);
        const drawn = await el("#darbe-kapisi svg").evaluate(svg => svg.querySelectorAll("circle").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "arsiv-fonu-ve-koken": {
      await checkExperimentIds(["deney-belediyenin-gelen-evraki-ilk-okuma","deney-degirmenin-giden-evraki-karsilastirma","deney-suret-sinir"]);
      for (const [a,b,needle,expected] of [["0","0","2 kayıt",2],["0","1","3 kayıt",3],["1","1","1 kayıt",1],["2","1","2 kayıt",2]]) {
        await el("#evrak-izleri-a").selectOption(a);
        await el("#evrak-izleri-b").selectOption(b);
        assert.ok((await text("#evrak-izleri-sonuc")).includes(needle),needle);
        const drawn = await el("#evrak-izleri svg").evaluate(svg => svg.querySelectorAll("g").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "envanter-ve-hane-kaydi": {
      await checkExperimentIds(["deney-esya-dokumu-ilk-okuma","deney-hane-dokumu-karsilastirma","deney-sayim-birimi-sinir"]);
      for (const [a,b,needle,expected] of [["4","0","bilinmiyor",0],["4","1","4 kişi",2],["4","2","3 kişi",2],["3","2","4 kişi",2]]) {
        await el("#kapi-cetveli-a").selectOption(a);
        await el("#kapi-cetveli-b").selectOption(b);
        assert.ok((await text("#kapi-cetveli-sonuc")).includes(needle),needle);
        const drawn = await el("#kapi-cetveli svg").evaluate(svg => svg.querySelectorAll("line").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "dilekce-ve-imza-listesi": {
      await checkExperimentIds(["deney-imza-sayfasi-ilk-okuma","deney-toplama-gunlugu-karsilastirma","deney-temsil-sinir"]);
      for (const [a,b,needle,expected] of [["0","2","2 ev",2],["1","2","1 ev",1],["1","6","3 ev",3],["0","8","6 ev",6]]) {
        await el("#imza-evleri-a").selectOption(a);
        await el("#imza-evleri-b").selectOption(b);
        assert.ok((await text("#imza-evleri-sonuc")).includes(needle),needle);
        const drawn = await el("#imza-evleri svg").evaluate(svg => svg.querySelectorAll("g[data-dolu]").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "posta-damgasi-ve-mektup-tarihi": {
      await checkExperimentIds(["deney-mektubun-ici-ilk-okuma","deney-zarf-ve-damga-karsilastirma","deney-varis-kaydi-sinir"]);
      for (const [a,b,needle,expected] of [["2","2","önce",135],["2","4","aynı gün",205],["5","4","sonra",310]]) {
        await el("#davet-yolu-a").selectOption(a);
        await el("#davet-yolu-b").selectOption(b);
        assert.ok((await text("#davet-yolu-sonuc")).includes(needle),needle);
        const drawn = await el("#davet-yolu svg").evaluate(svg => +svg.querySelector("circle").getAttribute("cx"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "sozlu-tarihte-gorusmeci": {
      await checkExperimentIds(["deney-yonlendiren-soru-ilk-okuma","deney-acik-cagri-karsilastirma","deney-yonlendirme-sinir"]);
      for (const [a,b,needle,expected] of [["0","0","bilinmiyor",1],["0","1","görüşmeci",2],["1","1","uykusuzluğun",2],["2","1","eksik",2]]) {
        await el("#soru-sirasi-a").selectOption(a);
        await el("#soru-sirasi-b").selectOption(b);
        assert.ok((await text("#soru-sirasi-sonuc")).includes(needle),needle);
        const drawn = await el("#soru-sirasi svg").evaluate(svg => svg.querySelectorAll("path").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "gazete-baskilari-ve-duzeltme": {
      await checkExperimentIds(["deney-sabah-baskisi-ilk-okuma","deney-aksam-baskisi-karsilastirma","deney-kunye-sinir"]);
      for (const [a,b,needle,expected] of [["0","0","iki baskı",2],["0","1","bulunmuyor",1],["0","2","bulundu",1],["1","0","hiçbirinde",2]]) {
        await el("#baski-kunyesi-a").selectOption(a);
        await el("#baski-kunyesi-b").selectOption(b);
        assert.ok((await text("#baski-kunyesi-sonuc")).includes(needle),needle);
        const drawn = await el("#baski-kunyesi svg").evaluate(svg => svg.querySelectorAll("g[stroke-width]").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "ilanlarda-fiyat-ve-olcu": {
      await checkExperimentIds(["deney-kose-dukkani-ilk-okuma","deney-han-ici-dukkan-karsilastirma","deney-islem-fiyati-sinir"]);
      for (const [a,b,needle,expected] of [["3","3","12 kuruş",3],["5","3","15 kuruş",5],["3","4","24 kuruş",6],["5","6","30 kuruş",10]]) {
        await el("#bez-paketleri-a").selectOption(a);
        await el("#bez-paketleri-b").selectOption(b);
        assert.ok((await text("#bez-paketleri-sonuc")).includes(needle),needle);
        const drawn = await el("#bez-paketleri svg").evaluate(svg => svg.querySelectorAll("rect").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "sefer-tarifesi-ve-seyir-defteri": {
      await checkExperimentIds(["deney-basili-tarife-ilk-okuma","deney-sefer-kaydi-karsilastirma","deney-olay-tanimi-sinir"]);
      for (const [a,b,needle,expected] of [["-8","1","3 dakika erken",56],["8","1","13 dakika geç",296],["0","1","5 dakika geç",176],["0","0","hesaplanamaz",176]]) {
        await el("#gece-seferi-a").selectOption(a);
        await el("#gece-seferi-b").selectOption(b);
        assert.ok((await text("#gece-seferi-sonuc")).includes(needle),needle);
        const drawn = await el("#gece-seferi svg").evaluate(svg => +svg.querySelector("circle").getAttribute("cx"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "muzede-nesne-biyografisi": {
      await checkExperimentIds(["deney-nesnenin-yuzeyi-ilk-okuma","deney-muze-kayit-fisi-karsilastirma","deney-kullanim-izi-sinir"]);
      for (const [a,b,needle,expected] of [["1930","0","12 yıl",1],["1938","0","4 yıl",1],["1938","1","başlangıcı",1],["1930","2","1930 yılında",2]]) {
        await el("#kulp-izi-a").selectOption(a);
        await el("#kulp-izi-b").selectOption(b);
        assert.ok((await text("#kulp-izi-sonuc")).includes(needle),needle);
        const drawn = await el("#kulp-izi svg").evaluate(svg => svg.querySelectorAll(".wire").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "tarihi-adres-ve-sokak-adi": {
      await checkExperimentIds(["deney-eski-adres-defteri-ilk-okuma","deney-ad-degisimi-karari-karsilastirma","deney-toponim-sinir"]);
      for (const [a,b,needle,expected] of [["0","0","B parseli 6",163],["0","1","B parseli 8",163],["1","0","başka",56],["0","2","belirsiz",163]]) {
        await el("#han-parsel-a").selectOption(a);
        await el("#han-parsel-b").selectOption(b);
        assert.ok((await text("#han-parsel-sonuc")).includes(needle),needle);
        const drawn = await el("#han-parsel svg").evaluate(svg => +svg.querySelector("line").getAttribute("y1"));
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "nusha-farklari-ve-elestirel-aygit": {
      await checkExperimentIds(["deney-kiyi-nushasi-ilk-okuma","deney-tepe-nushasi-karsilastirma","deney-elestirel-aygit-sinir"]);
      for (const [a,b,needle,expected] of [["0","0","geçtim A C",2],["1","0","gördüm B C",1],["1","1","gördüm B C",2],["0","1","gördüm B",1]]) {
        await el("#tanigin-notu-a").selectOption(a);
        await el("#tanigin-notu-b").selectOption(b);
        assert.ok((await text("#tanigin-notu-sonuc")).includes(needle),needle);
        const drawn = await el("#tanigin-notu svg").evaluate(svg => svg.querySelectorAll("circle").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "satir-atlama-ve-goz-yanilmasi": {
      await checkExperimentIds(["deney-uzun-aktarim-ilk-okuma","deney-kisa-aktarim-karsilastirma","deney-hizalama-sinir"]);
      for (const [a,b,needle,expected] of [["0","1","Üç satır",3],["0","2","benzer",2],["1","2","farklı",2]]) {
        await el("#kopyaci-gozu-a").selectOption(a);
        await el("#kopyaci-gozu-b").selectOption(b);
        assert.ok((await text("#kopyaci-gozu-sonuc")).includes(needle),needle);
        const drawn = await el("#kopyaci-gozu svg").evaluate(svg => svg.querySelectorAll("g").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "hasarli-metinde-tamamlama": {
      await checkExperimentIds(["deney-korunan-iz-ilk-okuma","deney-editorun-onerisi-karsilastirma","deney-isaret-anahtari-sinir"]);
      for (const [a,b,needle,expected] of [["2","17","[kara?]",4],["4","17","[ra?]",2],["5","19","zayıf",1]]) {
        await el("#yitik-harfler-a").selectOption(a);
        await el("#yitik-harfler-b").selectOption(b);
        assert.ok((await text("#yitik-harfler-sonuc")).includes(needle),needle);
        const drawn = await el("#yitik-harfler svg").evaluate(svg => svg.querySelectorAll("g").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "kisaltmalarin-acilimi": {
      await checkExperimentIds(["deney-belirsiz-kayit-ilk-okuma","deney-sutun-basligiyla-karsilastirma","deney-paralel-kullanim-sinir"]);
      for (const [a,b,needle,expected] of [["0","0","okunmuyor",0],["0","1","komşu",1],["1","0","başlık",1],["1","1","iki yerde",2]]) {
        await el("#ambar-birimi-a").selectOption(a);
        await el("#ambar-birimi-b").selectOption(b);
        assert.ok((await text("#ambar-birimi-sonuc")).includes(needle),needle);
        const drawn = await el("#ambar-birimi svg").evaluate(svg => svg.querySelectorAll("rect").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "yazar-duzeltmeleri-ve-taslaklar": {
      await checkExperimentIds(["deney-ilk-katman-ilk-okuma","deney-duzeltilmis-katman-karsilastirma","deney-yazim-katmani-sinir"]);
      for (const [a,b,needle,expected] of [["0","0","düşük",1],["1","0","sesin",1],["1","1","görünmüyor",0]]) {
        await el("#silinti-izi-a").selectOption(a);
        await el("#silinti-izi-b").selectOption(b);
        assert.ok((await text("#silinti-izi-sonuc")).includes(needle),needle);
        const drawn = await el("#silinti-izi svg").evaluate(svg => svg.querySelectorAll("line").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "diplomatik-ve-normallestirilmis-ceviriyazi": {
      await checkExperimentIds(["deney-yazimi-koruyan-aktarim-ilk-okuma","deney-arama-icin-duzenleme-karsilastirma","deney-arama-anahtari-sinir"]);
      for (const [a,b,needle,expected] of [["0","0","1 sonuç",1],["0","1","2 sonuç",2],["1","0","1 sonuç",1],["1","1","0 sonuç",0]]) {
        await el("#arama-bicimi-a").selectOption(a);
        await el("#arama-bicimi-b").selectOption(b);
        assert.ok((await text("#arama-bicimi-sonuc")).includes(needle),needle);
        const drawn = await el("#arama-bicimi svg").evaluate(svg => svg.querySelectorAll("circle").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "kenar-notu-ve-ana-metin": {
      await checkExperimentIds(["deney-ana-satir-ilk-okuma","deney-kenar-kaydi-karsilastirma","deney-yazi-eli-sinir"]);
      for (const [a,b,needle,expected] of [["0","0","kenarda",2],["1","0","kayboldu",1],["1","1","açıklamada",2]]) {
        await el("#sayfa-kenari-a").selectOption(a);
        await el("#sayfa-kenari-b").selectOption(b);
        assert.ok((await text("#sayfa-kenari-sonuc")).includes(needle),needle);
        const drawn = await el("#sayfa-kenari svg").evaluate(svg => svg.querySelectorAll(".day").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "reddade-ve-yaprak-sirasi": {
      await checkExperimentIds(["deney-ilk-yaprak-ilk-okuma","deney-iki-aday-karsilastirma","deney-forma-sinir"]);
      for (const [a,b,needle,expected] of [["0","0","iki aday",2],["0","1","İlk aday",1],["1","0","Hiçbiri",0],["1","1","İkinci aday",1]]) {
        await el("#reddade-izleri-a").selectOption(a);
        await el("#reddade-izleri-b").selectOption(b);
        assert.ok((await text("#reddade-izleri-sonuc")).includes(needle),needle);
        const drawn = await el("#reddade-izleri svg").evaluate(svg => svg.querySelectorAll("line").length);
        assert.ok(Math.abs(drawn-expected) < .001,drawn+" ≠ "+expected);
      }
      break;
    }
    case "siirde-satir-ve-dize-siniri": {
      await checkExperimentIds(["deney-dize-ayraci","deney-genis-sutun-ilk-okuma","deney-dar-sutun-karsilastirma","deney-sutun-genisligi-sinir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#dize-ayraci"]').count(),1);
      await checkMeasure("dize-ayraci", [[10,false,"10 karakter","4 satır"],[18,true,"İki im","3 satır · 2 dize"],[22,true,"çekildi","2 satır · 2 dize"]]);
      break;
    }
    case "ozel-adlarda-yazim-varyantlari": {
      await checkExperimentIds(["deney-iki-defter","deney-satis-kaydi-ilk-okuma","deney-borc-kaydi-karsilastirma","deney-yetke-kaydi-sinir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-defter"]').count(),1);
      await checkMeasure("iki-defter", [[1,false,"Yalnız","2 aday"],[3,false,"kalmadı","0 aday"],[3,true,"Tek aday","1 aday"]]);
      break;
    }
    case "negatif-alan-ve-siluet": {
      await checkExperimentIds(["deney-vazo-araligi","deney-dar-aciklik-ilk-okuma","deney-genis-aciklik-karsilastirma","deney-ic-kenar-sinir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#vazo-araligi"]').count(),1);
      await checkMeasure("vazo-araligi", [[20,false,"10 birim","Açıklık  20"],[40,false,"20 birim","Açıklık  40"],[40,true,"Koyu vazo","Açıklık  40"]]);
      break;
    }
    case "ortusme-ve-derinlik": {
      await checkExperimentIds(["deney-iki-serit","deney-disk-onde-ilk-okuma","deney-levha-onde-karsilastirma","deney-derinlik-ipucu-sinir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-serit"]').count(),1);
      await checkMeasure("iki-serit", [[150,false,"Sarı şerit","Düşey kenar sürüyor"],[150,true,"Mavi şerit","Yatay kenar sürüyor"],[300,true,"Bir kavşak","Yatay kenar sürüyor"]]);
      break;
    }
    case "tarama-cizgileri-ve-ton": {
      await checkExperimentIds(["deney-tarama-dokusu","deney-seyrek-tarama-ilk-okuma","deney-sik-tarama-karsilastirma","deney-ton-degeri-sinir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#tarama-dokusu"]').count(),1);
      await checkMeasure("tarama-dokusu", [[8,false,"sıklığı","Eşit pay"],[8,true,"8 birimde 4","%50"],[16,true,"iri","Eşit pay"]]);
      break;
    }
    case "baski-kalibinda-ters-goruntu": {
      await checkExperimentIds(["deney-kalip-izi","deney-kalibin-yuzu-ilk-okuma","deney-kagittaki-iz-karsilastirma","deney-asimetri-sinir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kalip-izi"]').count(),1);
      await checkMeasure("kalip-izi", [[20,false,"üstünde","80 mm"],[20,true,"altına","Yarım tur"],[50,true,"50 mm","50 mm"]]);
      break;
    }
    case "iki-renkli-baskida-hizalama": {
      await checkExperimentIds(["deney-iki-kayit-isareti","deney-cakisan-isaretler-ilk-okuma","deney-saga-kayan-katman-karsilastirma","deney-oteleme-sinir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-kayit-isareti"]').count(),1);
      await checkMeasure("iki-kayit-isareti", [[-4,false,"birlikte","−4 mm"],[0,false,"çakıştı","0 mm"],[0,true,"8 mm","Eğik kalıp"]]);
      break;
    }
    case "doseme-motifi-ve-oteleme": {
      await checkExperimentIds(["deney-motif-donusu","deney-tek-yonlu-bordur-ilk-okuma","deney-donusumlu-bordur-karsilastirma","deney-yon-dizisi-sinir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#motif-donusu"]').count(),1);
      await checkMeasure("motif-donusu", [[2,true,"Renk farklı","2 adım"],[3,true,"ters yöne","3 adım"],[6,true,"Bütün desen","6 adım"]]);
      break;
    }
    case "goruntude-kirpma-ve-kadraj": {
      await checkExperimentIds(["deney-kesitin-disinda","deney-genis-kadraj-ilk-okuma","deney-dar-kadraj-karsilastirma","deney-baglam-kaybi-sinir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kesitin-disinda"]').count(),1);
      await checkMeasure("kesitin-disinda", [[40,false,"bütünüyle","2 kişi"],[70,true,"bütünüyle","0 kişi"],[150,false,"dışında","2 kişi"]]);
      break;
    }
    case "saydam-boya-katmanlari": {
      await checkExperimentIds(["deney-boya-sirasi","deney-mavi-ustte-ilk-okuma","deney-sari-ustte-karsilastirma","deney-katman-sirasi-sinir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#boya-sirasi"]').count(),1);
      await checkMeasure("boya-sirasi", [[50,false,"Mavi","Kâğıt  %25"],[50,true,"Sarı","Kâğıt  %25"],[80,true,"alt kat %16","Kâğıt  %4"]]);
      break;
    }
    case "kesik-kontur-ve-tamamlama": {
      await checkExperimentIds(["deney-eksik-yay","deney-kisa-kesinti-ilk-okuma","deney-uzun-kesinti-karsilastirma","deney-algisal-tamamlama-sinir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#eksik-yay"]').count(),1);
      await checkMeasure("eksik-yay", [[0,false,"Düz","Önerilen yol"],[30,false,"yukarı","Açıklık  160"],[30,true,"Yalnız","İki uç"]]);
      break;
    }
    case "acik-koyu-kutleleri": {
      await checkExperimentIds(["deney-ton-sinirlari","deney-damali-yerlesim-ilk-okuma","deney-iki-bitisik-kutle-karsilastirma","deney-alan-orani-sinir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#ton-sinirlari"]').count(),1);
      await checkMeasure("ton-sinirlari", [[1,true,"10 farklı","10 sınır"],[3,true,"4 farklı","4 sınır"],[4,true,"2 farklı","2 sınır"]]);
      break;
    }
    case "sacak-geometrisi-ve-golge": {
      await checkExperimentIds(["deney-golge-camda","deney-alcak-gunesin-kisa-golgesi","deney-pencere-ustundeki-dik-ucgen","deney-alt-kenara-ulasan-golge"]);
      assert.equal(await el('#defter-laboratuvar a[href="#golge-camda"]').count(),1);
      await checkMeasure("golge-camda", [[45,0.5,"0,5 m","Gölgeli cam  %25"],[45,1,"henüz","Gölgeli cam  %0"],[45,0,"1 m","Gölgeli cam  %50"]]);
      break;
    }
    case "gunisigi-carpani": {
      await checkExperimentIds(["deney-iki-isik-olcer","deney-los-gokte-iki-masa","deney-dis-olcumu-iceri-tasimak","deney-parlak-kapali-gok"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-isik-olcer"]').count(),1);
      await checkMeasure("iki-isik-olcer", [[4000,false,"120 lx","Oran  %3"],[4000,true,"Payda","Oran  %1,5"],[16000,true,"480 lx","Oran  %6"]]);
      break;
    }
    case "catida-gunes-sogurmasi": {
      await checkExperimentIds(["deney-cati-enerjisi","deney-gunessiz-andaki-durum","deney-gelen-gucu-iki-paya-bol","deney-ogle-isiniminda-sogurma"]);
      assert.equal(await el('#defter-laboratuvar a[href="#cati-enerjisi"]').count(),1);
      await checkMeasure("cati-enerjisi", [[600,30,"840 W","Yansıyan 360 W"],[600,70,"360 W","Kalan 360 W"],[0,70,"sıfırken","Gelen  0 W"]]);
      break;
    }
    case "levha-kesiminde-fire": {
      await checkExperimentIds(["deney-kesim-payi","deney-dar-levhada-iki-yon","deney-ayni-alanda-farkli-yerlesim","deney-genis-levhanin-son-satiri"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kesim-payi"]').count(),1);
      await checkMeasure("kesim-payi", [[72,false,"8 parça","Kenar artığı  0 cm"],[72,true,"6 parça","Bir sırada  3 parça"],[73,true,"72,6 cm","Kenar artığı  0,4 cm"]]);
      break;
    }
    case "isaretlemede-hedef-genisligi": {
      await checkExperimentIds(["deney-isabet-payi","deney-dar-hedefe-uzanmak","deney-uzaklik-ve-hedef-orani","deney-genis-dugmenin-siniri"]);
      assert.equal(await el('#defter-laboratuvar a[href="#isabet-payi"]').count(),1);
      await checkMeasure("isabet-payi", [[160,false,"12 px","Dışarıda"],[160,true,"24 px","İsabet"],[180,false,"0 px","Etkin en  24 px"]]);
      break;
    }
    case "meydanda-golgeli-oturma": {
      await checkExperimentIds(["deney-ayni-saat","deney-sabah-golgesinin-ilk-saati","deney-ogle-sinirinda-cakisma","deney-kullanimdan-sonra-gelen-golge"]);
      assert.equal(await el('#defter-laboratuvar a[href="#ayni-saat"]').count(),1);
      await checkMeasure("ayni-saat", [[11,12,"2 saat","24 koltuk-saat"],[12.5,10,"0,5 saat","5 koltuk-saat"],[13,10,"0 saat","0 koltuk-saat"]]);
      break;
    }
    case "ayni-ortalama-farkli-yayilim": {
      await checkExperimentIds(["deney-varis-penceresi","deney-simetriyi-koru","deney-dakikalar-geri-gelsin","deney-baglantiya-yetismek"]);
      assert.equal(await el('#defter-laboratuvar a[href="#varis-penceresi"]').count(),1);
      await checkMeasure("varis-penceresi", [[12,false,"18 dakika","3 kişi yetişti"],[14,false,"2 kişi","3 kişi yetişti"],[14,true,"0 kişi","5 kişi yetişti"]]);
      break;
    }
    case "birikimli-gorgul-dagilim": {
      await checkExperimentIds(["deney-esik-kapisi","deney-ilk-kayittan-once","deney-ayni-dakikada-iki-ziyaretci","deney-son-kisiye-ulasmak"]);
      assert.equal(await el('#defter-laboratuvar a[href="#esik-kapisi"]').count(),1);
      await checkMeasure("esik-kapisi", [[5,false,"üç bilet","5 / 6 bilet"],[5,true,"küçük","2 / 6 bilet"],[6,true,"sabit","5 / 6 bilet"]]);
      break;
    }
    case "ceyreklikler-ve-tukey-citleri": {
      await checkExperimentIds(["deney-biyigin-ucu","deney-kutunun-kenarlari","deney-en-uzun-teslimati-buyut","deney-citin-otesi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#biyigin-ucu"]').count(),1);
      await checkMeasure("biyigin-ucu", [[21,1.5,"üzerinde","Bıyık  21"],[22,1.5,"aştı","Bıyık  15"],[22,2,"içinde","Üst çit  24"]]);
      break;
    }
    case "ortanca-mutlak-sapma": {
      await checkExperimentIds(["deney-ikinci-siralama","deney-en-kisa-uc-farki","deney-ortancayi-yeniden-bul","deney-uc-kaydi-zorla"]);
      assert.equal(await el('#defter-laboratuvar a[href="#ikinci-siralama"]').count(),1);
      await checkMeasure("ikinci-siralama", [[12,false,"sıfır","Merkez  10 mm"],[12,true,"Üçüncü","Ortanca uzaklık  1 mm"],[40,true,"30 mm","40 mm"]]);
      break;
    }
    case "kirpilmis-ortalama": {
      await checkExperimentIds(["deney-kirpma-payi","deney-kisa-son-islem","deney-uclari-ayir","deney-gunluk-yuk-ile-olagan-hizmet"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kirpma-payi"]').count(),1);
      await checkMeasure("kirpma-payi", [[40,0,"8,5 dk","Kalan  10 kayıt"],[40,1,"5,5 dk","Kalan  8 kayıt"],[70,3,"11,5 dk","Kalan  4 kayıt"]]);
      break;
    }
    case "esit-mesafede-harmonik-ortalama": {
      await checkExperimentIds(["deney-esit-yol-sure","deney-yavas-donus","deney-esit-mesafe-ve-sure","deney-hizli-donusun-siniri"]);
      assert.equal(await el('#defter-laboratuvar a[href="#esit-yol-sure"]').count(),1);
      await checkMeasure("esit-yol-sure", [[30,false,"100 dakika","Ortalama  24 km/sa"],[30,true,"50 km","Ortalama  25 km/sa"],[60,false,"80 dakika","Ortalama  30 km/sa"]]);
      break;
    }
    case "bilesik-buyume-ve-geometrik-ortalama": {
      await checkExperimentIds(["deney-esit-adim","deney-once-artis-sonra-kayip","deney-baslangici-yakala","deney-iki-artisin-bileskesi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#esit-adim"]').count(),1);
      await checkMeasure("esit-adim", [[20,20,"24 birim","Eşit adım  −%2,02"],[25,20,"100 değerine","Eşit adım  %0"],[44,0,"144 değerine","Eşit adım  %20"]]);
      break;
    }
    case "standart-puan-ve-referans-grubu": {
      await checkExperimentIds(["deney-iki-cetvel","deney-iki-merkezden-asagida","deney-gruplar-arasinda-yer-degisimi","deney-yayilimin-etkisi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-cetvel"]').count(),1);
      await checkMeasure("iki-cetvel", [[70,5,"70 puan","B   ·   z = 0"],[80,5,"80 puan","B   ·   z = 2"],[80,10,"80 puan","B   ·   z = 1"]]);
      break;
    }
    case "simpson-paradoksu-ve-grup-bilesimi": {
      await checkExperimentIds(["deney-is-karmasi","deney-kolay-isi-olmayan-ekip","deney-siralamanin-bulustugu-yer","deney-ayni-ekip-icin-yeni-bilesim"]);
      assert.equal(await el('#defter-laboratuvar a[href="#is-karmasi"]').count(),1);
      await checkMeasure("is-karmasi", [[20,80,"B ekibi 20","A  %50     B  %70"],[60,80,"eşit","A  %70     B  %70"],[80,80,"A ekibi 10","A  %80     B  %70"]]);
      break;
    }
    case "sonlu-evren-duzeltmesi": {
      await checkExperimentIds(["deney-kalan-cekmece","deney-tek-dosya","deney-arsivi-paylasmak","deney-tam-sayim"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kalan-cekmece"]').count(),1);
      await checkMeasure("kalan-cekmece", [[1,true,"10 puan","24 kapalı çekmece"],[25,false,"1,74 puan","75 kapalı çekmece"],[25,true,"0 puan","0 kapalı çekmece"]]);
      break;
    }
    case "kume-ici-benzerlik-ve-etkin-buyukluk": {
      await checkExperimentIds(["deney-sinif-dagilimi","deney-bagimsiz-sinif-arkadaslari","deney-yuz-gozlemin-bilgi-karsiligi","deney-ayni-yaniti-veren-besli"]);
      assert.equal(await el('#defter-laboratuvar a[href="#sinif-dagilimi"]').count(),1);
      await checkMeasure("sinif-dagilimi", [[1,0.5,"100 sınıfa","Etkin büyüklük  100"],[4,0.5,"20 sınıfa","Etkin büyüklük  33,33"],[5,1,"10 sınıfa","Etkin büyüklük  10"]]);
      break;
    }
    case "yanitlamama-ve-grup-agirliklari": {
      await checkExperimentIds(["deney-eksik-zarflar","deney-az-sayida-aksam-yaniti","deney-yanit-sayisini-artir","deney-esit-temsil"]);
      assert.equal(await el('#defter-laboratuvar a[href="#eksik-zarflar"]').count(),1);
      await checkMeasure("eksik-zarflar", [[10,20,"30 akşam","Gelen zarflar   12 dk"],[10,28,"3 dakika","Tüm grup   18 dk"],[40,28,"0 akşam","Gelen zarflar   15 dk"]]);
      break;
    }
    case "dahil-olma-olasiligi-ve-toplam": {
      await checkExperimentIds(["deney-raf-agirligi","deney-nadir-secilen-raf","deney-ters-agirligin-azalmasi","deney-kesin-secilen-raf"]);
      assert.equal(await el('#defter-laboratuvar a[href="#raf-agirligi"]').count(),1);
      await checkMeasure("raf-agirligi", [[2,6,"ağırlık 2","Katkı  12 kitap"],[4,6,"ağırlık 4","Katkı  24 kitap"],[3,8,"Gözlenen 8","Katkı  24 kitap"]]);
      break;
    }
    case "eslestirilmis-farklar-ve-kimlik": {
      await checkExperimentIds(["deney-es-kartlari","deney-dogru-esler","deney-kaymis-sutunun-farklari","deney-ortalamada-sakli-hata"]);
      assert.equal(await el('#defter-laboratuvar a[href="#es-kartlari"]').count(),1);
      await checkMeasure("es-kartlari", [[1,false,"fark -10","-10"],[1,true,"doğru","+2"],[2,false,"fark -6","-6"]]);
      break;
    }
    case "bootstrap-ortalamalarinin-tam-dagilimi": {
      await checkExperimentIds(["deney-cekilis-izleri","deney-cakisan-kayitlar","deney-dagilimin-merkezine-uzaklik","deney-uzak-ucuncu-gozlem"]);
      assert.equal(await el('#defter-laboratuvar a[href="#cekilis-izleri"]').count(),1);
      await checkMeasure("cekilis-izleri", [[0,false,"ortalama 0","1 / 27 kart"],[3,false,"ortalama 3","7 / 27 kart"],[3,true,"ortalama 6","7 / 27 kart"]]);
      break;
    }
    case "permutasyonla-tam-etiket-sinamasi": {
      await checkExperimentIds(["deney-etiket-cifti","deney-alti-etiketleme","deney-karsit-iki-atama","deney-ucluk-sirasi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#etiket-cifti"]').count(),1);
      await checkMeasure("etiket-cifti", [[2,false,"fark -1","p = 4 / 6"],[2,true,"fark -1","p = 5 / 6"],[6,true,"fark 2","p = 1 / 6"]]);
      break;
    }
    case "birini-disarida-birakma-jackknife": {
      await checkExperimentIds(["deney-bos-tarti","deney-iki-esit-tartim","deney-bir-gozlemi-cikar","deney-son-kaydin-etkisi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#bos-tarti"]').count(),1);
      await checkMeasure("bos-tarti", [[1,15,"8,25 g","Kalanların ortalaması  10 g"],[4,15,"−2,25 g","Kalanların ortalaması  6 g"],[4,21,"−3,75 g","Kalanların ortalaması  6 g"]]);
      break;
    }
    case "eksik-yanitta-kismi-tanimlama": {
      await checkExperimentIds(["deney-kapali-pusula","deney-eksiksiz-yanit","deney-iki-uc-senaryo","deney-en-genis-bilinmeyen-pay"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kapali-pusula"]').count(),1);
      await checkMeasure("kapali-pusula", [[0,false,"en çok 35","İki sonuç da mümkün"],[6,true,"en az 21","Çoğunluk kesin"],[15,false,"en çok 20","Çoğunluk yok"]]);
      break;
    }
    case "iki-yontem-arasinda-uyum": {
      await checkExperimentIds(["deney-uyum-bandi","deney-negatif-kayma","deney-merkezde-dengelenme","deney-sabit-yontem-yanliligi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#uyum-bandi"]').count(),1);
      await checkMeasure("uyum-bandi", [[0,1,"2 parçada","3 parça sınır içinde"],[1,1,"fark 1 mm","3 parça sınır içinde"],[1,2,"1 parçada","4 parça sınır içinde"]]);
      break;
    }
    case "sayisal-gostergenin-kuantalama-araligi": {
      await checkExperimentIds(["deney-ekran-esigi","deney-ince-adim","deney-ayni-gostergeye-dusen-mastarlar","deney-kaba-adim-ve-bilgi-kaybi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#ekran-esigi"]').count(),1);
      await checkMeasure("ekran-esigi", [[10.49,3,"Ekran 10 mm","Okuma farkı  −0,49 mm"],[10.5,3,"Ekran 11 mm","Okuma farkı  0,5 mm"],[10.5,1,"Ekran 10,6 mm","Okuma farkı  0,1 mm"]]);
      break;
    }
    case "kalibrasyon-dogrusundan-geri-okuma": {
      await checkExperimentIds(["deney-kalibrasyon-kesi","deney-sifir-banyosunun-gostergesi","deney-ortadaki-banyoya-donus","deney-ust-referansa-ulas"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kalibrasyon-kesi"]').count(),1);
      await checkMeasure("kalibrasyon-kesi", [[54,1.3,"54 − 2","Sıcaklık  40 °C"],[54,2,"52 ÷ 2","Sıcaklık  26 °C"],[62,1.5,"60 ÷","Sıcaklık  40 °C"]]);
      break;
    }
    case "iki-referans-arasinda-suruklenme": {
      await checkExperimentIds(["deney-ara-denetim","deney-oturum-basi","deney-iki-denetimin-ortasi","deney-oturum-sonu"]);
      assert.equal(await el('#defter-laboratuvar a[href="#ara-denetim"]').count(),1);
      await checkMeasure("ara-denetim", [[50,false,"48 mm kalır","Hata farkı  0 mm"],[50,true,"46 mm kalır","Hata farkı  2 mm"],[75,true,"46,5 mm kalır","Hata farkı  1 mm"]]);
      break;
    }
    case "ibre-ve-cetvelde-paralaks": {
      await checkExperimentIds(["deney-goz-hizasi","deney-soldan-okuma","deney-dik-bakis","deney-sagdan-okuma"]);
      assert.equal(await el('#defter-laboratuvar a[href="#goz-hizasi"]').count(),1);
      await checkMeasure("goz-hizasi", [[-45,5,"Soldan","Okuma  5 mm"],[45,5,"Sağdan","Okuma  −5 mm"],[45,0,"cetvel üzerinde","Okuma  0 mm"]]);
      break;
    }
    case "ortak-hatanin-farka-etkisi": {
      await checkExperimentIds(["deney-cift-cetvel","deney-karsit-hareket","deney-ortaklik-yokken","deney-tam-ortak-hareket"]);
      assert.equal(await el('#defter-laboratuvar a[href="#cift-cetvel"]').count(),1);
      await checkMeasure("cift-cetvel", [[2,false,"İlk uç 6","Fark  3     Toplam  15"],[2,true,"ikinci uç 16","Fark  6     Toplam  26"],[-2,true,"ikinci uç 12","Fark  6     Toplam  18"]]);
      break;
    }
    case "yuku-artirip-azaltirken-histerezis": {
      await checkExperimentIds(["deney-iki-kol","deney-alt-ucta-bulusma","deney-ortadaki-en-buyuk-ayrim","deney-ust-ucta-kapanma"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-kol"]').count(),1);
      await checkMeasure("iki-kol", [[50,0,"Artarken 47,5","İki kolun farkı  5"],[50,2,"Artarken 49,5","İki kolun farkı  5"],[100,2,"azalırken 102","İki kolun farkı  0"]]);
      break;
    }
    case "cok-cevrimde-sure-olcumu": {
      await checkExperimentIds(["deney-tepe-sayisi","deney-tek-gecis","deney-cevrimleri-birlestir","deney-uzun-dizide-zamanlama"]);
      assert.equal(await el('#defter-laboratuvar a[href="#tepe-sayisi"]').count(),1);
      await checkMeasure("tepe-sayisi", [[1,0.2,"1 aralığa","200 ms"],[5,0.2,"5 aralığa","40 ms"],[10,0.3,"300 milisaniye","30 ms"]]);
      break;
    }
    case "terazi-kollarini-degistirme": {
      await checkExperimentIds(["deney-destegin-yeri","deney-kisa-kol","deney-esit-kollar","deney-uzun-kol"]);
      assert.equal(await el('#defter-laboratuvar a[href="#destegin-yeri"]').count(),1);
      await checkMeasure("destegin-yeri", [[12,false,"120 g","Diğer konumda  83,33 g"],[12,true,"83,33 g","Diğer konumda  120 g"],[10,false,"100 g","Diğer konumda  100 g"]]);
      break;
    }
    case "cokyuzlu-euler-bagintisi": {
      await checkExperimentIds(["deney-prizma-kosegen","deney-tabanin-kenar-sayisi-3","deney-tabanin-kenar-sayisi-5","deney-tabanin-kenar-sayisi-10"]);
      assert.equal(await el('#defter-laboratuvar a[href="#prizma-kosegen"]').count(),1);
      await checkMeasure("prizma-kosegen", [[4,false,"4 yan yüz","8 − 12 + 6 = 2"],[4,true,"4 köşegenle","8 − 16 + 10 = 2"],[7,true,"14 yan yüz","14 − 28 + 16 = 2"]]);
      break;
    }
    case "toplama-oncesi-yuvarlama": {
      await checkExperimentIds(["deney-onda-bir","deney-asagi-yuvarlanan-citalar","deney-basamagin-oteki-yani","deney-toplamin-son-basamagi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#onda-bir"]').count(),1);
      await checkMeasure("onda-bir", [[5,1.24,"6,2 bulursun","Fark  −0,2"],[5,1.26,"6,3 bulursun","Fark  0,2"],[2,1.22,"2,4 bulursun","Fark  0"]]);
      break;
    }
    case "es-yukselti-cizgilerinden-arazi-kesiti": {
      await checkExperimentIds(["deney-tepe-yeri","deney-dar-sirt","deney-olcegi-izlenen-hat","deney-genis-sirt"]);
      assert.equal(await el('#defter-laboratuvar a[href="#tepe-yeri"]').count(),1);
      await checkMeasure("tepe-yeri", [[100,20,"Batı yamacı","Batı  %40     Doğu  %13,33"],[200,20,"eşit","Batı  %20     Doğu  %20"],[300,15,"Doğu yamacı","Batı  %10     Doğu  %30"]]);
      break;
    }
    case "yuzde-egim-ve-egim-acisi": {
      await checkExperimentIds(["deney-aci-izdusu","deney-inis-yonu","deney-yataydan-cikisa","deney-yuzde-yuz-egim"]);
      assert.equal(await el('#defter-laboratuvar a[href="#aci-izdusu"]').count(),1);
      await checkMeasure("aci-izdusu", [[45,100,"70,71 m yükselip","Eğim  %100"],[45,50,"35,36 m yükselip","Eğim  %100"],[30,100,"50 m yükselip","Eğim  %57,74"]]);
      break;
    }
    case "baski-boyutunda-cizgi-olcek": {
      await checkExperimentIds(["deney-olcek-kopyasi","deney-kucuk-baski","deney-iki-kagit-uzunlugu","deney-buyuk-baski"]);
      assert.equal(await el('#defter-laboratuvar a[href="#olcek-kopyasi"]').count(),1);
      await checkMeasure("olcek-kopyasi", [[150,false,"3 kez","Okunan yol  3 km"],[150,true,"4,5 kez","Okunan yol  4,5 km"],[75,true,"2,25 kez","Okunan yol  2,25 km"]]);
      break;
    }
    case "koordinat-farkindan-semt-acisi": {
      await checkExperimentIds(["deney-kuzey-yayi","deney-kuzeybati-yonu","deney-izgaranin-kuzeyi","deney-kuzeydogu-yonu"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kuzey-yayi"]').count(),1);
      await checkMeasure("kuzey-yayi", [[-50,50,"batıda","Semt açısı  315°"],[50,-50,"güneyde","Semt açısı  135°"],[0,0,"çakıştı","Yön tanımsız"]]);
      break;
    }
    case "iki-kot-arasinda-es-yukselti-yeri": {
      await checkExperimentIds(["deney-yamac-kirigi","deney-batidaki-seviye","deney-yolun-ortasi","deney-dogudaki-seviye"]);
      assert.equal(await el('#defter-laboratuvar a[href="#yamac-kirigi"]').count(),1);
      await checkMeasure("yamac-kirigi", [[100,90,"33,33 m doğusunda","Kıyı  133,33 m"],[100,110,"33,33 m batısında","Kıyı  66,67 m"],[110,100,"tam üzerinde","Kıyı  150 m"]]);
      break;
    }
    case "arazi-profilinde-dusey-abarti": {
      await checkExperimentIds(["deney-gercek-yamac","deney-olcekler-esit","deney-kabartiyi-buyut","deney-gorunen-45-derece"]);
      assert.equal(await el('#defter-laboratuvar a[href="#gercek-yamac"]').count(),1);
      await checkMeasure("gercek-yamac", [[2,10,"eğim %20","Görünen açı  11,31°"],[4,10,"eğim %40","Görünen açı  21,8°"],[5,20,"eğim %100","Görünen açı  45°"]]);
      break;
    }
    case "kapali-guzergahta-kapanmazlik": {
      await checkExperimentIds(["deney-donus-vektoru","deney-guneydoguda-kapanmazlik","deney-tek-bilesen-kaldiginda","deney-artigin-yonunu-cevir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#donus-vektoru"]').count(),1);
      await checkMeasure("donus-vektoru", [[3,4,"bileşeni −3 m","Kapanmazlık  5 m"],[-3,4,"bileşeni 3 m","Kapanmazlık  5 m"],[0,0,"çakışıyor","Kapanmazlık  0 m"]]);
      break;
    }
    case "raster-hucrelerinde-kiyi-siniri": {
      await checkExperimentIds(["deney-kiyi-kareleri","deney-kuru-hucreler","deney-yarim-hucre-karari","deney-seridin-sonu"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kiyi-kareleri"]').count(),1);
      await checkMeasure("kiyi-kareleri", [[14,false,"40 m² eksik","Harita   100 m²"],[14,true,"10 m² fazla","Harita   150 m²"],[20,true,"eşit","Su   200 m²"]]);
      break;
    }
    case "raster-satir-sutundan-harita-konumu": {
      await checkExperimentIds(["deney-piksel-merkezi","deney-ilk-sutunda-satir-katkisi","deney-iki-vektoru-topla","deney-son-sutunun-dogusu"]);
      assert.equal(await el('#defter-laboratuvar a[href="#piksel-merkezi"]').count(),1);
      await checkMeasure("piksel-merkezi", [[0,0,"100 m","Merkez  105, 197"],[2,2,"120 m","Merkez  125, 185"],[2,3,"122 m","Merkez  127, 177"]]);
      break;
    }
    case "mercator-izdusumunde-yerel-alan": {
      await checkExperimentIds(["deney-iki-park","deney-ekvator-olcegi","deney-yonler-birlikte-buyur","deney-yuksek-enlem"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-park"]').count(),1);
      await checkMeasure("iki-park", [[0,2,"daha küçük","2 ha"],[45,2,"eşit","4 ha"],[60,2,"daha büyük","8 ha"]]);
      break;
    }
    case "sefer-araligi-ve-bekleme": {
      await checkExperimentIds(["deney-bekleme-payi","deney-sik-seferli-iki-hat","deney-uzun-araligin-agirligi","deney-seyreklesen-hizmet"]);
      assert.equal(await el('#defter-laboratuvar a[href="#bekleme-payi"]').count(),1);
      await checkMeasure("bekleme-payi", [[5,5,"10 dakikalık","Sınırı aşan  %50"],[10,5,"5 dakikalık","Sınırı aşan  %25"],[10,8,"2 dakikalık","Sınırı aşan  %10"]]);
      break;
    }
    case "aktarma-penceresi-ve-esgudum": {
      await checkExperimentIds(["deney-son-adim","deney-ilk-otobusten-inmek","deney-iki-peron-arasindaki-zaman","deney-cevrimin-yeniden-baslamasi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#son-adim"]').count(),1);
      await checkMeasure("son-adim", [[5,1,"Tam zamanında","Kalkış  08.06"],[6,1,"5 dakika bekledin","Kalkış  08.12"],[6,6,"Tam zamanında","Kalkış  08.12"]]);
      break;
    }
    case "durak-araligi-ve-erisim-suresi": {
      await checkExperimentIds(["deney-iki-komsu","deney-yakin-duragin-bedeli","deney-yuruyus-ile-duruslari-ayir","deney-seyrek-duraklarin-erisimi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-komsu"]').count(),1);
      await checkMeasure("iki-komsu", [[300,false,"0 dakikada","Evden  0 m"],[300,true,"4 dakikada","Evden  300 m"],[600,true,"0 dakikada","Cadde ortalaması  150 m"]]);
      break;
    }
    case "kapida-binis-ve-durus": {
      await checkExperimentIds(["deney-kapi-suresi","deney-bos-duran-kapi","deney-iki-kuyrugun-bitisi","deney-tek-tarafa-yigilma"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kapi-suresi"]').count(),1);
      await checkMeasure("kapi-suresi", [[12,false,"24 saniye","Kalkış  28 sn"],[12,true,"48 saniye","Ön kapı 24 sn boşta"],[16,true,"32 saniye","Kalkış  36 sn"]]);
      break;
    }
    case "bisiklet-erisim-izi": {
      await checkExperimentIds(["deney-kopruya-kadar","deney-bes-dakikalik-erisim","deney-uc-kilometrenin-haritadaki-karsiligi","deney-aglar-arasindaki-aciklik"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kopruya-kadar"]').count(),1);
      await checkMeasure("kopruya-kadar", [[300,7,"1 dakika arttı","Rota  1.200 m"],[500,7,"200 metre kaldı","Rota  1.600 m"],[500,8,"Hedefe vardın","Rota  1.600 m"]]);
      break;
    }
    case "kaldirimda-kesintisiz-genislik": {
      await checkExperimentIds(["deney-ortak-kesit","deney-tek-saksili-kaldirim","deney-panonun-belirledigi-kesit","deney-iki-buyuk-engel-karsi-karsiya"]);
      assert.equal(await el('#defter-laboratuvar a[href="#ortak-kesit"]').count(),1);
      await checkMeasure("ortak-kesit", [[0,1.2,"ikisi de","En dar açıklık  2 m"],[1,1.2,"ikisi de","Ortak bölüm  0,5 m"],[2,1.2,"ayrı","En dar açıklık  2,8 m"]]);
      break;
    }
    case "emsal-ve-taban-oturumu": {
      await checkExperimentIds(["deney-bahce-payi","deney-iki-katta-genis-taban","deney-kat-alanini-zemine-bolustur","deney-alti-katta-daralan-oturum"]);
      assert.equal(await el('#defter-laboratuvar a[href="#bahce-payi"]').count(),1);
      await checkMeasure("bahce-payi", [[2,1.2,"600 m²","Açık alan  400 m²"],[4,1.2,"300 m²","Açık alan  700 m²"],[4,1.6,"400 m²","Açık alan  600 m²"]]);
      break;
    }
    case "yaya-gecidinde-dolambac": {
      await checkExperimentIds(["deney-iki-kapi-gecit","deney-kapilarin-hizasindan-gecis","deney-gecide-gidip-hizaya-donmek","deney-uzak-baglantinin-mesafesi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-kapi-gecit"]').count(),1);
      await checkMeasure("iki-kapi-gecit", [[30,70,"dönmüyorsun","Toplam  70 m"],[75,70,"10 m ekliyor","Toplam  80 m"],[75,50,"50 m ekliyor","Üst kaldırım  25 m"]]);
      break;
    }
    case "yolcu-kilometre-ve-yolculuk": {
      await checkExperimentIds(["deney-yolcu-alani","deney-ilk-durakta-herkes-iner","deney-ikinci-kesitte-yari-doluluk","deney-butun-yolcular-son-durakta"]);
      assert.equal(await el('#defter-laboratuvar a[href="#yolcu-alani"]').count(),1);
      await checkMeasure("yolcu-alani", [[2,15,"4 km.","60 + 60 = 120 yolcu·km"],[3,15,"4,5 km.","90 + 45 = 135 yolcu·km"],[3,0,"3 km.","90 + 0 = 90 yolcu·km"]]);
      break;
    }
    case "havza-hidrograflari": {
      await checkExperimentIds(["deney-kollar-bulusunca","deney-baslangic-debisi","deney-dorduncu-saatte-iki-cikis","deney-egrinin-sonu"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kollar-bulusunca"]').count(),1);
      await checkMeasure("kollar-bulusunca", [[0,2,"birlikte","Ortak tepe  4 m³/s"],[1,2,"ayrı","Ortak tepe  3 m³/s"],[4,3,"ayrı","Ortak tepe  3 m³/s"]]);
      break;
    }
    case "kok-bolgesi-su-deposu": {
      await checkExperimentIds(["deney-kok-yagis","deney-yagistan-once","deney-depoda-kalan-ve-tasan","deney-iki-dolu-depo"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kok-yagis"]').count(),1);
      await checkMeasure("kok-yagis", [[10,10,"fark yok","45 mm"],[20,10,"5 mm daha","Sızan  5 mm"],[30,15,"15 mm daha","Sızan  15 mm"]]);
      break;
    }
    case "gecirimsiz-yuzey-ve-akis": {
      await checkExperimentIds(["deney-meydan-suyu","deney-tam-acik-yuzey","deney-iki-yarim-alan","deney-tam-kapli-yuzey"]);
      assert.equal(await el('#defter-laboratuvar a[href="#meydan-suyu"]').count(),1);
      await checkMeasure("meydan-suyu", [[0,40,"18 m³","Azalma  0 m³"],[200,40,"14,4 m³","Azalma  2 m³"],[200,20,"0,8 m³","Azalma  2,8 m³"]]);
      break;
    }
    case "cati-sarnici-ve-tasma": {
      await checkExperimentIds(["deney-iki-saganak","deney-yeni-suyun-baslangici","deney-sarnica-sigan-pay","deney-tasma-esiginin-otesi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-saganak"]').count(),1);
      await checkMeasure("iki-saganak", [[0,10,"0 L yeni","Taşan  800 L"],[500,10,"500 L yeni","Taşan  300 L"],[500,5,"400 L yeni","Taşan  0 L"]]);
      break;
    }
    case "golde-suyun-kalis-suresi": {
      await checkExperimentIds(["deney-golun-yarisi","deney-baslangictaki-pay","deney-bir-ve-iki-zaman-olcegi","deney-uzun-kuyruk"]);
      assert.equal(await el('#defter-laboratuvar a[href="#golun-yarisi"]').count(),1);
      await checkMeasure("golun-yarisi", [[5,5,"ayrıldı","Kalan  %36,79"],[5,10,"içeride","Kalan  %60,65"],[10,10,"ayrıldı","Yarısı  6,93 gün"]]);
      break;
    }
    case "karin-su-esdegeri": {
      await checkExperimentIds(["deney-kar-sikismasi","deney-ortusuz-zemin","deney-es-kalinlikta-iki-ortu","deney-yogunlugun-izi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kar-sikismasi"]').count(),1);
      await checkMeasure("kar-sikismasi", [[30,150,"45 litre","Son yoğunluk  150 kg/m³"],[15,150,"45 litre","Son yoğunluk  300 kg/m³"],[15,200,"60 litre","60 mm"]]);
      break;
    }
    case "havza-su-butcesi": {
      await checkExperimentIds(["deney-aydan-aya","deney-yagissiz-butce","deney-sifir-degisim-kosulu","deney-paralel-butceler"]);
      assert.equal(await el('#defter-laboratuvar a[href="#aydan-aya"]').count(),1);
      await checkMeasure("aydan-aya", [[50,70,"başlangıca","70 mm"],[70,50,"başlangıca","90 mm"],[70,40,"−10 mm","70 mm"]]);
      break;
    }
    case "darcy-yuku-ve-egim": {
      await checkExperimentIds(["deney-iki-yuk","deney-durgun-sinir","deney-ayni-egimde-iki-tabaka","deney-egim-arttiginda"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-yuk"]').count(),1);
      await checkMeasure("iki-yuk", [[95,2,"sola","Debi  −1 m³/gün"],[100,5,"yok","Debi  0 m³/gün"],[105,4,"sağa","Debi  2 m³/gün"]]);
      break;
    }
    case "bitki-katsayisi-ve-su-talebi": {
      await checkExperimentIds(["deney-iki-evre","deney-serin-bir-gun","deney-dort-milimetrenin-karsiligi","deney-oranin-surekliligi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-evre"]').count(),1);
      await checkMeasure("iki-evre", [[4,5,"33 mm","On günde  43 mm"],[5,5,"12,5 mm","On günde  40 mm"],[5,3,"1,8 mm","On günde  24 mm"]]);
      break;
    }
    case "akiferde-ozgul-verim": {
      await checkExperimentIds(["deney-su-paylari","deney-degismeyen-su-tablasi","deney-bir-metrelik-dusum","deney-iki-farkli-depolama-egimi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#su-paylari"]').count(),1);
      await checkMeasure("su-paylari", [[10,0.5,"200 m³","Süzülen  50 m³"],[25,0.5,"%15","Tutulan  75 m³"],[25,1,"400 m³","Bir kutu  10 m³"]]);
      break;
    }
    case "pompajli-depolamada-enerji": {
      await checkExperimentIds(["deney-enerji-donusu","deney-ayni-kota-gelmek","deney-ust-haznenin-enerji-karsiligi","deney-dusu-buyurken-geri-kazanim"]);
      assert.equal(await el('#defter-laboratuvar a[href="#enerji-donusu"]').count(),1);
      await checkMeasure("enerji-donusu", [[80,80,"16 kWh","Toplam kayıp  36 kWh"],[90,80,"18 kWh","72 kWh"],[100,100,"%100","Toplam kayıp  0 kWh"]]);
      break;
    }
    case "ruzgar-hizinin-dagilimi": {
      await checkExperimentIds(["deney-ruzgar-saati","deney-tek-hizli-iki-gun","deney-kuplerin-agirligi","deney-buyuyen-hiz-salinimi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#ruzgar-saati"]').count(),1);
      await checkMeasure("ruzgar-saati", [[12,4,"460,8 Wh","Ortalama  172,8 W/m²"],[6,4,"691,2 Wh","Ortalama  288 W/m²"],[6,6,"6 m/s","Ortalama  129,6 W/m²"]]);
      break;
    }
    case "yuk-sure-egrisi": {
      await checkExperimentIds(["deney-tepe-saat","deney-suresiz-guc","deney-en-agir-on-iki-saat","deney-tam-gunluk-toplam"]);
      assert.equal(await el('#defter-laboratuvar a[href="#tepe-saat"]').count(),1);
      await checkMeasure("tepe-saat", [[5,false,"8 kWh","4 saat sınırın üstünde"],[5,true,"8 kWh","4 saat sınırın üstünde"],[6,true,"4 kWh","2 saat sınırın üstünde"]]);
      break;
    }
    case "kapasite-faktoru-ve-tam-yuk-saati": {
      await checkExperimentIds(["deney-uretim-seridi","deney-baslangicta-sifir-uretim","deney-yarim-gunluk-iki-isletme","deney-tum-gun-yarim-guc"]);
      assert.equal(await el('#defter-laboratuvar a[href="#uretim-seridi"]').count(),1);
      await checkMeasure("uretim-seridi", [[8,50,"16 MWh","4 tam yük saati"],[4,100,"16 MWh","4 tam yük saati"],[24,75,"%75","18 tam yük saati"]]);
      break;
    }
    case "yerinde-elektrik-kullanimi": {
      await checkExperimentIds(["deney-gunduz-payi","deney-uretim-varken-bos-bina","deney-gunduz-ile-gece-arasinda-paylasim","deney-talep-uretimle-bulustugunda"]);
      assert.equal(await el('#defter-laboratuvar a[href="#gunduz-payi"]').count(),1);
      await checkMeasure("gunduz-payi", [[4,8,"gece 8","Satış  4"],[9,8,"Gündüz 1","Alış  4"],[12,16,"gece 0","Alış  0"]]);
      break;
    }
    case "fotovoltaikte-sicaklik-katsayisi": {
      await checkExperimentIds(["deney-panel-esigi","deney-referanstan-serin-hucre","deney-on-derecelik-isinma","deney-sicak-ogleden-sonra"]);
      assert.equal(await el('#defter-laboratuvar a[href="#panel-esigi"]').count(),1);
      await checkMeasure("panel-esigi", [[25,410,"A paneli 10","A  410 W"],[45,410,"B paneli 11","B  380 W"],[25,400,"eşit","A  400 W"]]);
      break;
    }
    case "bolgesel-isida-hat-kaybi": {
      await checkExperimentIds(["deney-boru-suresi","deney-hat-baslangicindaki-deger","deney-iki-yuz-metre-boyunca-isi","deney-uzayan-dagitim-hatti"]);
      assert.equal(await el('#defter-laboratuvar a[href="#boru-suresi"]').count(),1);
      await checkMeasure("boru-suresi", [[12,100,"9,6 kWh","12 kWh"],[24,180,"0 kWh","43,2 kWh"],[24,250,"16,8 kWh","60 kWh"]]);
      break;
    }
    case "isi-pompasinda-mevsimsel-performans": {
      await checkExperimentIds(["deney-kis-paylari","deney-yalniz-ilik-isletme","deney-iki-donemin-enerji-hesabi","deney-yalniz-soguk-isletme"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kis-paylari"]').count(),1);
      await checkMeasure("kis-paylari", [[50,2,"450 kWh","Mevsimlik oran  2,67"],[25,2,"375 kWh","Mevsimlik oran  3,2"],[50,4,"300 kWh","Mevsimlik oran  4"]]);
      break;
    }
    case "panel-duzleminde-isik-acisi": {
      await checkExperimentIds(["deney-isik-demeti","deney-tam-karsidan-gelen-isik","deney-yuzeyin-izdusumu","deney-siyiran-isin-ve-gokyuzu"]);
      assert.equal(await el('#defter-laboratuvar a[href="#isik-demeti"]').count(),1);
      await checkMeasure("isik-demeti", [[0,1,"800 W","İzdüşüm  1 m²"],[60,2,"800 W","İzdüşüm  1 m²"],[90,2,"0 W","İzdüşüm  0 m²"]]);
      break;
    }
    case "bekleme-gucu-ve-yillik-tuketim": {
      await checkExperimentIds(["deney-bekleme-dizisi","deney-beklemesiz-gun","deney-on-iki-saatlik-dusuk-yuk","deney-kesintisiz-bekleme"]);
      assert.equal(await el('#defter-laboratuvar a[href="#bekleme-dizisi"]').count(),1);
      await checkMeasure("bekleme-dizisi", [[4,20,"80 Wh","Yılda 29,2 kWh"],[8,10,"80 Wh","Yılda 29,2 kWh"],[12,0,"0 Wh","Yılda 0 kWh"]]);
      break;
    }
    case "birlesimlerde-isil-kopru": {
      await checkExperimentIds(["deney-cerceve-payi","deney-birlesimsiz-referans-yuzey","deney-yirmi-metrelik-kenar-detayi","deney-uzun-birlesimde-ayrisma"]);
      assert.equal(await el('#defter-laboratuvar a[href="#cerceve-payi"]').count(),1);
      await checkMeasure("cerceve-payi", [[1,1,"18 m","Ek kayıp  36 W"],[2,1,"24 m","Ek kayıp  48 W"],[1,2,"30 m","Ek kayıp  60 W"]]);
      break;
    }
    case "iadeli-kaplarda-donus-orani": {
      await checkExperimentIds(["deney-raf-omru","deney-iki-esit-baslangic-partisi","deney-iadenin-ikinci-turu","deney-besinci-kullanima-ulasmak"]);
      assert.equal(await el('#defter-laboratuvar a[href="#raf-omru"]').count(),1);
      await checkMeasure("raf-omru", [[1,80,"80 kap","100 kullanım"],[3,80,"51,2 kap","244 kullanım"],[3,100,"100 kap","300 kullanım"]]);
      break;
    }
    case "geri-kazanimda-iki-verim": {
      await checkExperimentIds(["deney-iki-elek","deney-tesise-hic-giris-yok","deney-iki-asamada-kutleyi-izlemek","deney-tam-toplamadaki-kayip"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-elek"]').count(),1);
      await checkMeasure("iki-elek", [[60,80,"120 kg","Toplam verim  %48"],[80,60,"320 kg","Toplam verim  %48"],[0,100,"1.000 kg","Toplam verim  %0"]]);
      break;
    }
    case "karbon-geri-odeme-suresi": {
      await checkExperimentIds(["deney-salim-terazisi","deney-ilk-gunun-ek-yuku","deney-kesismedeki-iki-hesap","deney-uzun-donemde-birikim"]);
      assert.equal(await el('#defter-laboratuvar a[href="#salim-terazisi"]').count(),1);
      await checkMeasure("salim-terazisi", [[3,10,"fark 30","Önlenen  90 kg CO₂e"],[6,10,"eşit","Önlenen  120 kg CO₂e"],[6,0,"fark 30","Önlenen  90 kg CO₂e"]]);
      break;
    }
    case "lorenz-egrisi-ve-gini": {
      await checkExperimentIds(["deney-gelir-noktasi","deney-en-yuksek-gelirden-en-dusuge-aktarim-0-birim","deney-en-yuksek-gelirden-en-dusuge-aktarim-5-birim","deney-en-yuksek-gelirden-en-dusuge-aktarim-15-birim"]);
      assert.equal(await el('#defter-laboratuvar a[href="#gelir-noktasi"]').count(),1);
      await checkMeasure("gelir-noktasi", [[0,false,"10 pul","Gini  0,25"],[0,true,"15 pul","Gini  0,2"],[10,false,"20 pul","Gini  0,1"]]);
      break;
    }
    case "yoksulluk-acigi": {
      await checkExperimentIds(["deney-acik-hedefi","deney-a-hanesinin-geliri-40-birim","deney-a-hanesinin-geliri-80-birim","deney-a-hanesinin-geliri-100-birim"]);
      assert.equal(await el('#defter-laboratuvar a[href="#acik-hedefi"]').count(),1);
      await checkMeasure("acik-hedefi", [[0,100,"50 birim","1 hane  ·  Açık endeksi %12,5"],[15,100,"35 birim","1 hane  ·  Açık endeksi %8,75"],[40,100,"35 birim","2 hane  ·  Açık endeksi %8,75"]]);
      break;
    }
    case "esdeger-hane-geliri": {
      await checkExperimentIds(["deney-sofra-olcegi","deney-14-yasindan-kucuk-cocuk-sayisi-0-cocuk","deney-14-yasindan-kucuk-cocuk-sayisi-1-cocuk","deney-14-yasindan-kucuk-cocuk-sayisi-3-cocuk"]);
      assert.equal(await el('#defter-laboratuvar a[href="#sofra-olcegi"]').count(),1);
      await checkMeasure("sofra-olcegi", [[0,4800,"2,4","Eşdeğer  2.000"],[3,4800,"birimi 3","Eşdeğer  1.600"],[1,3900,"2,6","Eşdeğer  1.500"]]);
      break;
    }
    case "laspeyres-ve-paasche": {
      await checkExperimentIds(["deney-sepet-miktari","deney-birinci-urunun-guncel-fiyati-2-birim","deney-birinci-urunun-guncel-fiyati-4-birim","deney-birinci-urunun-guncel-fiyati-8-birim"]);
      assert.equal(await el('#defter-laboratuvar a[href="#sepet-miktari"]').count(),1);
      await checkMeasure("sepet-miktari", [[5,4,"5 elma","114,29"],[10,4,"10 elma","133,33"],[15,4,"15 elma","160"]]);
      break;
    }
    case "buyumeye-katki": {
      await checkExperimentIds(["deney-atolye-tartisi","deney-birinci-atolyenin-uretim-degisimi-0","deney-birinci-atolyenin-uretim-degisimi-10","deney-birinci-atolyenin-uretim-degisimi-20"]);
      assert.equal(await el('#defter-laboratuvar a[href="#atolye-tartisi"]').count(),1);
      await checkMeasure("atolye-tartisi", [[60,15,"6 puan","Büyüme  %0"],[50,15,"5 puan","Yeni toplam  97,5"],[80,20,"8 puan","Büyüme  %4"]]);
      break;
    }
    case "dis-ticaret-hadleri": {
      await checkExperimentIds(["deney-sandik-degisi","deney-ihracat-fiyat-endeksi-90-endeks","deney-ihracat-fiyat-endeksi-120-endeks","deney-ihracat-fiyat-endeksi-150-endeks"]);
      assert.equal(await el('#defter-laboratuvar a[href="#sandik-degisi"]').count(),1);
      await checkMeasure("sandik-degisi", [[120,120,"3 sandık","Ticaret haddi  100"],[120,150,"2,4 sandık","Ticaret haddi  80"],[150,100,"4,5 sandık","Ticaret haddi  150"]]);
      break;
    }
    case "isgucune-katilim": {
      await checkExperimentIds(["deney-isgucu-gecisi","deney-is-aramaya-baslayan-kisi-0-kisi","deney-is-aramaya-baslayan-kisi-10-kisi","deney-is-aramaya-baslayan-kisi-20-kisi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#isgucu-gecisi"]').count(),1);
      await checkMeasure("isgucu-gecisi", [[0,0,"70 kişi","İşsizlik  %14,29"],[10,5,"80 kişi","İşsizlik  %18,75"],[0,10,"İşsiz sayısı 0.","İşsizlik  %0"]]);
      break;
    }
    case "girdi-cikti-gereksinimi": {
      await checkExperimentIds(["deney-ic-girdi","deney-uretimin-ara-girdiye-giden-payi-0","deney-uretimin-ara-girdiye-giden-payi-20","deney-uretimin-ara-girdiye-giden-payi-50"]);
      assert.equal(await el('#defter-laboratuvar a[href="#ic-girdi"]').count(),1);
      await checkMeasure("ic-girdi", [[20,80,"üretime 20","Gerekli üretim  100"],[50,80,"üretime 80","Gerekli üretim  160"],[75,100,"üretime 300","Gerekli üretim  400"]]);
      break;
    }
    case "shapley-ile-maliyet-paylasimi": {
      await checkExperimentIds(["deney-ortak-depo","deney-birlikte-kurulum-maliyeti-60-birim","deney-birlikte-kurulum-maliyeti-80-birim","deney-birlikte-kurulum-maliyeti-100-birim"]);
      assert.equal(await el('#defter-laboratuvar a[href="#ortak-depo"]').count(),1);
      await checkMeasure("ortak-depo", [[80,40,"payı 30","A’nın payı  50"],[80,60,"payı 40","A’nın payı  40"],[100,40,"payı 40","A’nın payı  60"]]);
      break;
    }
    case "piyasa-yogunlasmasi": {
      await checkExperimentIds(["deney-pay-kareleri","deney-b-den-a-ya-gecen-yuzde-puan-0-puan","deney-b-den-a-ya-gecen-yuzde-puan-10-puan","deney-b-den-a-ya-gecen-yuzde-puan-25-puan"]);
      assert.equal(await el('#defter-laboratuvar a[href="#pay-kareleri"]').count(),1);
      await checkMeasure("pay-kareleri", [[0,false,"400 puan","HHI  2.800"],[10,false,"400 puan","HHI  2.600"],[10,true,"1.600 puan","HHI  3.400"]]);
      break;
    }
    case "banzhaf-oy-gucu": {
      await checkExperimentIds(["deney-karar-kutulari","deney-kabul-icin-gereken-oy-4-oy","deney-kabul-icin-gereken-oy-5-oy","deney-kabul-icin-gereken-oy-8-oy"]);
      assert.equal(await el('#defter-laboratuvar a[href="#karar-kutulari"]').count(),1);
      await checkMeasure("karar-kutulari", [[5,2,"6 kritik","C’nin payı  %33,33"],[6,2,"5 kritik","C’nin payı  %20"],[6,1,"4 kritik","C’nin payı  %0"]]);
      break;
    }
    case "en-buyuk-kalan-yontemi": {
      await checkExperimentIds(["deney-kesir-yarisi","deney-dagitilacak-sandalye-sayisi-5-sandalye","deney-dagitilacak-sandalye-sayisi-10-sandalye","deney-dagitilacak-sandalye-sayisi-15-sandalye"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kesir-yarisi"]').count(),1);
      await checkMeasure("kesir-yarisi", [[46,8,"2 ek","4 · 2 · 2"],[45,8,"B, C","3 · 3 · 2"],[46,5,"1 ek","2 · 2 · 1"]]);
      break;
    }
    case "minimaks-pismanlik": {
      await checkExperimentIds(["deney-iki-olasilik","deney-a-nin-sakin-gunde-getirisi-20-birim","deney-a-nin-sakin-gunde-getirisi-50-birim","deney-a-nin-sakin-gunde-getirisi-80-birim"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-olasilik"]').count(),1);
      await checkMeasure("iki-olasilik", [[80,70,"B için 50","A seçilir"],[60,70,"A için 30","Eşit kayıp"],[60,90,"A için 50","B seçilir"]]);
      break;
    }
    case "pareto-siniri": {
      await checkExperimentIds(["deney-siparis-secimi","deney-m-tasariminin-suresi-4-gun","deney-m-tasariminin-suresi-6-gun","deney-m-tasariminin-suresi-8-gun"]);
      assert.equal(await el('#defter-laboratuvar a[href="#siparis-secimi"]').count(),1);
      await checkMeasure("siparis-secimi", [[5,6,"5 gün","M sınırda"],[6,6,"6 gün","L üstün"],[7,9,"9 birim","K ve L üstün"]]);
      break;
    }
    case "kritik-yol-ve-bolluk": {
      await checkExperimentIds(["deney-acilis-gunu","deney-b-isinin-suresi-3-gun","deney-b-isinin-suresi-5-gun","deney-b-isinin-suresi-8-gun"]);
      assert.equal(await el('#defter-laboratuvar a[href="#acilis-gunu"]').count(),1);
      await checkMeasure("acilis-gunu", [[3,8,"2 gün pay","Açılış  10. günün sonu"],[5,8,"İki yol","Açılış  10. günün sonu"],[6,7,"Panolar","Açılış  11. günün sonu"]]);
      break;
    }
    case "montaj-hatti-dengeleme": {
      await checkExperimentIds(["deney-tezgah-sirasi","deney-izin-verilen-cevrim-suresi-4-dakika","deney-izin-verilen-cevrim-suresi-5-dakika","deney-izin-verilen-cevrim-suresi-10-dakika"]);
      assert.equal(await el('#defter-laboratuvar a[href="#tezgah-sirasi"]').count(),1);
      await checkMeasure("tezgah-sirasi", [[4,false,"sığmadı","4 tezgâh   ·   6 dk boş"],[4,true,"ulaştın","3 tezgâh   ·   2 dk boş"],[5,true,"sığmadı","3 tezgâh   ·   5 dk boş"]]);
      break;
    }
    case "ekonomik-siparis-miktari": {
      await checkExperimentIds(["deney-raf-gideri","deney-siparis-basina-miktar-60-birim","deney-siparis-basina-miktar-120-birim","deney-siparis-basina-miktar-240-birim"]);
      assert.equal(await el('#defter-laboratuvar a[href="#raf-gideri"]').count(),1);
      await checkMeasure("raf-gideri", [[120,12,"eşit","Toplam  240"],[240,12,"5 teslimat","Toplam  300"],[240,48,"eşit","Toplam  480"]]);
      break;
    }
    case "birim-ogrenme-egrisi": {
      await checkExperimentIds(["deney-katlanma-suresi","deney-her-iki-katina-cikista-kalan-sure-70","deney-her-iki-katina-cikista-kalan-sure-80","deney-her-iki-katina-cikista-kalan-sure-100"]);
      assert.equal(await el('#defter-laboratuvar a[href="#katlanma-suresi"]').count(),1);
      await checkMeasure("katlanma-suresi", [[2,80,"16 saat","2. ürün   80 saat"],[4,80,"12,8 saat","4. ürün   64 saat"],[4,90,"8,1 saat","4. ürün   81 saat"]]);
      break;
    }
    case "stok-devir-hizi": {
      await checkExperimentIds(["deney-orta-stok","deney-donem-sonu-stok-maliyeti-40-birim","deney-donem-sonu-stok-maliyeti-60-birim","deney-donem-sonu-stok-maliyeti-100-birim"]);
      assert.equal(await el('#defter-laboratuvar a[href="#orta-stok"]').count(),1);
      await checkMeasure("orta-stok", [[60,60,"60 birim","Yılda 10 devir"],[100,60,"60 birim","Yılda 7,5 devir"],[80,20,"40 birim","Zaman ortalaması  60"]]);
      break;
    }
    case "en-erken-teslim-tarihi": {
      await checkExperimentIds(["deney-vade-seridi","deney-b-isinin-teslim-gunu-3-gun","deney-b-isinin-teslim-gunu-7-gun","deney-b-isinin-teslim-gunu-10-gun"]);
      assert.equal(await el('#defter-laboratuvar a[href="#vade-seridi"]').count(),1);
      await checkMeasure("vade-seridi", [[4,false,"B → A → C","En uzun gecikme  1 gün"],[4,true,"B → C → A","En uzun gecikme  2 gün"],[9,false,"A → C → B","En uzun gecikme  0 gün"]]);
      break;
    }
    case "donen-kolyelerde-sayma": {
      await checkExperimentIds(["deney-kolye-izi","deney-kolye-uzerindeki-boncuk-sayisi-2","deney-kolye-uzerindeki-boncuk-sayisi-4","deney-kolye-uzerindeki-boncuk-sayisi-8"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kolye-izi"]').count(),1);
      await checkMeasure("kolye-izi", [[1,true,"0 renk","6 yuva farklı"],[2,true,"6 renk","Tam çakışma"],[2,false,"2 renk","4 yuva farklı"]]);
      break;
    }
    case "sehir-uzaklik-metrikleri": {
      await checkExperimentIds(["deney-sokak-kosesi","deney-hedefin-dogu-koordinati-0","deney-hedefin-dogu-koordinati-3","deney-hedefin-dogu-koordinati-8"]);
      assert.equal(await el('#defter-laboratuvar a[href="#sokak-kosesi"]').count(),1);
      await checkMeasure("sokak-kosesi", [[4,3,"1 düz","Sokak 7   ·   Düz 5   ·   Adım 4"],[3,3,"0 düz","Sokak 6   ·   Düz 4,24   ·   Adım 3"],[8,6,"2 düz","Sokak 14   ·   Düz 10   ·   Adım 8"]]);
      break;
    }
    case "ramsey-ucgenleri": {
      await checkExperimentIds(["deney-altinci-sandalye","deney-kirmiziya-cevrilen-kiris-sayisi-0","deney-kirmiziya-cevrilen-kiris-sayisi-2","deney-kirmiziya-cevrilen-kiris-sayisi-4"]);
      assert.equal(await el('#defter-laboratuvar a[href="#altinci-sandalye"]').count(),1);
      await checkMeasure("altinci-sandalye", [[0,false,"mavi","5 tek renkli üçgen"],[1,true,"1 altın","3 tek renkli üçgen"],[31,true,"5 altın","5 tek renkli üçgen"]]);
      break;
    }
    case "hanoi-kuleleri": {
      await checkExperimentIds(["deney-coz-u-izle-cetvelin-centikleri","deney-ilk-hamle-kaderdir","deney-bir-disk-daha-iki-kat-sure","deney-en-uzun-yol-yalniz-komsu-cubuklar"]);
      assert.equal(await el('#defter-laboratuvar a[href="#disk-sirasi"]').count(),1);
      await checkMeasure("disk-sirasi", [[3,false,"solda","En az 7 hamle"],[4,true,"sağda","Büyük disk  8. hamlede"],[5,false,"15 + 1","En az 31 hamle"]]);
      break;
    }
    case "pong": {
      await checkExperimentIds(["deney-ortadan-mi-uctan-mi","deney-space-ve-ustel-buyume","deney-bilgisayarin-vurus-acisi","deney-bilgisayari-yenmenin-esigi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#raket-hatti"]').count(),1);
      await checkMeasure("raket-hatti", [[4,2,"sayısı 1","Yerden   3 birim"],[4,1,"sayısı 0","Varış   2 sn"],[2,3,"sayısı 3","Yerden   3 birim"]]);
      break;
    }
    case "asteroids": {
      await checkExperimentIds(["deney-burun-nereye-gemi-nereye","deney-kayma-mesafesi-olcum-ile-v0-k","deney-hiz-siniri-yok-turlar-kisalir-lazer-geride-kalir","deney-puan-muhasebesi-ve-kalp-atisi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#sarilan-iz"]').count(),1);
      await checkMeasure("sarilan-iz", [[35,80,"konum 115","Ekran  15   ·   Geçiş  1"],[135,80,"konum 215","Ekran  15   ·   Geçiş  2"],[20,80,"konum 100","Ekran  0   ·   Geçiş  1"]]);
      break;
    }
    case "snake": {
      await checkExperimentIds(["deney-olumsuz-yilan-ilk-dort-kare","deney-bir-tur-kac-saniye-kod-ile-ekran","deney-kaybolan-tus-tek-kisilik-bekleme-odasi","deney-hic-dusunmeden-39-sag-1-asagi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#kuyruk-izi"]').count(),1);
      await checkMeasure("kuyruk-izi", [[2,3,"3. karede","Yem ileride"],[3,3,"3. karede","Kuyruk bekliyor"],[4,3,"4. karede","Bir kare daha uzun"]]);
      break;
    }
    case "breakout": {
      await checkExperimentIds(["deney-alttan-mi-yandan-mi","deney-ilk-top-1-6-saniyen-var","deney-raketin-ortasi-raketin-ucu","deney-duvarin-arkasina-gec"]);
      assert.equal(await el('#defter-laboratuvar a[href="#sekme-bilesenleri"]').count(),1);
      await checkMeasure("sekme-bilesenleri", [[4,false,"Düşey","Aşağı   3 → −3"],[4,true,"Yatay","Sağa   4 → −4"],[3,false,"4,24 birim","Sağa   3 → 3"]]);
      break;
    }
    case "oyun-2048": {
      await checkExperimentIds(["deney-dort-tane-2-sekiz-eder-mi","deney-on-hamlede-toplam-ne-kadar-buyur","deney-skordan-kac-tane-4-dogdugunu-bul","deney-rastgele-parmak-mi-kose-inadi-mi"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-hamle"]').count(),1);
      await checkMeasure("iki-hamle", [[1,false,"16 puan","Taşların toplamı   8"],[1,true,"12 puan","+4"],[4,true,"96 puan","Taşların toplamı   64"]]);
      break;
    }
    case "yasam-oyunu": {
      await checkExperimentIds(["deney-bes-hucre-iki-ayri-kader","deney-planor-dunyayi-dolasir","deney-tabanca-kendini-vurur","deney-rastgele-corba-ve-kuller"]);
      assert.equal(await el('#defter-laboratuvar a[href="#komsu-sayimi"]').count(),1);
      await checkMeasure("komsu-sayimi", [[2,false,"boş kalır","Boş"],[2,true,"Yaşam sürer","Canlı"],[3,false,"doğar","3 komşu"]]);
      break;
    }
    case "tetris": {
      await checkExperimentIds(["deney-dortlu-mu-dort-tekli-mi","deney-hic-dokunmazsan-en-kotu-oyuncu","deney-zarin-hafizasi-var-mi","deney-donmenin-kosesi-i-cubugu-duvarda"]);
      assert.equal(await el('#defter-laboratuvar a[href="#satir-hesabi"]').count(),1);
      await checkMeasure("satir-hesabi", [[8,false,"6 azaldı","Kalan   2 kare"],[8,true,"4 arttı","Parça üstte kaldı"],[6,true,"6 azaldı","Kalan   0 kare"]]);
      break;
    }
    case "gezegen-savunmasi": {
      await checkExperimentIds(["deney-newton-un-topu-dusmek-nerede-biter","deney-kepler-in-ucuncu-yasasini-kendi-olcumunle-sina","deney-kacis-esigi-ve-yonun-onemsizligi","deney-oyunda-asteroide-sirtini-donerek-ates-et"]);
      assert.equal(await el('#defter-laboratuvar a[href="#teget-ve-merkez"]').count(),1);
      await checkMeasure("teget-ve-merkez", [[90,false,"düşey hız −1","90°"],[90,true,"düşey hız −1","Hız"],[180,true,"Yatay hız 1","İvme"]]);
      break;
    }
    case "formul-hafiza": {
      await checkExperimentIds(["deney-once-bilinmeyeni-ac","deney-sen-hangi-oyuncusun","deney-cevirmeden-once-soyle","deney-banka-kac-oyunda-tukenir"]);
      assert.equal(await el('#defter-laboratuvar a[href="#daire-kartlari"]').count(),1);
      await checkMeasure("daire-kartlari", [[2,true,"4 katı","4π cm²"],[2,false,"2 katı","4π cm"],[3,true,"9 katı","9π cm²"]]);
      break;
    }
    case "mayin-tarlasi": {
      await checkExperimentIds(["deney-ipucunun-kor-noktasi-1-2-1","deney-ilk-tik-kose-mi-orta-mi","deney-ipucunu-sen-hesapla","deney-mecbur-kalinca-nereye-tiklamali"]);
      assert.equal(await el('#defter-laboratuvar a[href="#ortak-kareler"]').count(),1);
      await checkMeasure("ortak-kareler", [[1,false,"C boş","C = 1 − 1 = 0"],[2,false,"C işaretli","C = 2 − 1 = 1"],[3,false,"Fark 2","Geçerli yerleşim yok"]]);
      break;
    }
    case "uzay-kosucusu": {
      await checkExperimentIds(["deney-uc-ziplama-bir-tavan-ve-kristal-kapi","deney-mesafe-sayaci-aslinda-bir-kronometre","deney-yerde-kalmak-ne-zaman-en-iyi-savunmadir","deney-kombo-miknatis-ve-hiz"]);
      assert.equal(await el('#defter-laboratuvar a[href="#sicrama-ani"]').count(),1);
      await checkMeasure("sicrama-ani", [[2,false,"96 piksel","Yol   24 px      Yükseklik   48 px"],[6,true,"alçalıyor","Yol   36 px      Yükseklik   48 px"],[4,true,"tepede","Tepe noktası"]]);
      break;
    }
    case "isik-sondurme": {
      await checkExperimentIds(["deney-sira-onemli-mi","deney-on-iki-hamlelik-hiclik","deney-kovalamaca-ve-yedi-alt-satir","deney-ipucu-seni-cozume-goturur-mu"]);
      assert.equal(await el('#defter-laboratuvar a[href="#iki-dokunus"]').count(),1);
      await checkMeasure("iki-dokunus", [[3,false,"2 × 2 = 6","Yanan   6"],[2,false,"2 × 5 = 0","Yanan   0"],[1,true,"2 × 2 = 4","Yanan   4"]]);
      break;
    }
    default:
      assert.fail(slug + " için etkileşim doğrulaması eksik");
  }
};

try {
  for (const width of live ? [390] : [390, 1280, 320]) {
    const context = await browser.newContext({
      viewport: { width, height: 844 }, locale: "tr-TR", reducedMotion: "reduce", serviceWorkers: "block"
    });
    if (!live) await context.route("**/*", async route => {
      const url = new URL(route.request().url());
      if (url.protocol === "blob:") return route.continue();
      const file = resolve(root, "." + decodeURIComponent(url.pathname));
      if (url.origin !== origin || !file.startsWith(resolve(root) + sep)) return route.abort();
      await route.fulfill({ path: file });
    });
    await context.addInitScript(theme => {
      localStorage.setItem("acelya-theme", theme);
      // Sesi gerçekten çalmadan, derslerde ilk etkileşimin oyun efektlerini
      // başlatmadığını kullanıcının varsayılan ses ayarıyla denetle.
      window.gameSounds = [];
      HTMLMediaElement.prototype.play = async function () {
        if (/\/(hit|explode|laser|thrust)\.m4a(?:[?#]|$)/.test(this.src)) window.gameSounds.push(this.src);
      };
      // Sesin donanımsal kalitesini ölçmez. Türkçe metni ve durdurma sırasını sınar.
      window.readback = [];
      Object.defineProperty(window, "speechSynthesis", { value: {
        getVoices: () => [], cancel: () => {},
        speak: entry => window.readback.push(entry)
      }});
      Object.defineProperty(window, "SpeechSynthesisUtterance", { value: class {
        constructor(text) { this.text = text; }
      }});
    }, width === 390 ? "dark" : "light");
    for (const slug of lessons) {
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", e => errors.push(e.message));
      page.setDefaultTimeout(live ? 30000 : 10000);
      try {
        await page.goto(origin + "/" + slug + ".html");
        await page.locator(".reading-finish").waitFor();
        const places = await page.evaluate(async () => {
          await document.fonts.ready;
          const d = window.ACELYA_DIGEST[document.body.dataset.page];
          const select = s => document.querySelector(s);
          const verify = (ok, message) => { if (!ok) throw new Error(message); };
          const rect = el => el.getBoundingClientRect();
          const order = [".opening-lead", ".reading-intro", ".reading-map", "#gorsel-anlatim", ".digest-idea",
            "#defter-kavramlar", "#defter-ornek", "#uygulama-baslik", "#defter-laboratuvar", "#deney-yeni-ornek",
            "#defter-sinav", ".reading-finish", "#digestDoneBtn", "#defter-sonraki", "#defter-kaynaklar"];
          const positions = order.map(selector => {
            const element = select(selector);
            verify(element && rect(element).height > 0, selector);
            return Math.round(rect(element).top + scrollY);
          });
          verify(positions.every((y, i) => !i || y > positions[i-1]), "Ders sırası " + positions.join(", "));
          verify(select(".opening-lead").textContent === d.reading.question, "Açılış");
          verify(select("#gorsel-anlatim").shadowRoot.querySelector(".heading p").textContent === d.reading.lens, "Bakış yönergesi");
          verify(select(".reading-finish p").textContent === d.reading.takeaway, "Özet");
          verify([...document.querySelectorAll(".reading-map a")].every(link =>
            rect(link).height >= 43 && document.getElementById(link.hash.slice(1))), "Ders haritası");
          for (const label of ["Kendini sına", "Kaynaklar"]) {
            verify([...document.querySelectorAll("h2, h3")].filter(h => rect(h).height && h.textContent.trim() === label).length === 1,
              "Kapanış tekrarı " + label);
          }
          for (const tab of document.querySelectorAll('[role="tab"]')) {
            const box = rect(tab);
            verify(box.left >= 0 && box.right <= innerWidth + 1 && box.height > 0, tab.id);
          }
          for (const p of document.querySelectorAll("p + p")) {
            if (p.textContent.length > 70) verify(p.textContent.trim() !== p.previousElementSibling.textContent.trim(), "Yinelenen paragraf");
          }
          for (const block of document.querySelectorAll(".app-content > section[id]")) {
            verify(parseFloat(getComputedStyle(block).scrollMarginTop) >= rect(select(".app-topbar")).height,
              "Üst çubuk başlığı kapatıyor " + block.id);
          }
          verify(!select(".digest-result").checkVisibility(), "Çözüm erken açıldı");
          verify(document.documentElement.scrollWidth <= innerWidth + 1, "Yatay taşma");
          return [positions[4], positions[6]];
        });
        const snapshot = async (suffix, selector) => {
          if (!out || width === 320) return;
          await page.evaluate(sel => scrollTo(0, sel ? document.querySelector(sel).getBoundingClientRect().top + scrollY - 62 : 0), selector);
          await page.screenshot({ path: resolve(out, slug + "-" + width + suffix + ".jpg"), quality: 87 });
        };
        await snapshot("");
        await page.locator(".reading-map a").nth(1).press("Enter");
        await page.waitForFunction(() => location.hash === "#defter-ornek");
        await page.locator("#defter-ornek .digest-section-head button").click();
        assert.equal(await page.evaluate(() => window.readback[0].text), (await page.locator(".digest-prompt").textContent()).trim());
        await page.locator("#defter-ornek [data-next-step]").click();
        await page.locator("#defter-ornek .digest-section-head button").click();
        const spoken = await page.evaluate(() => {
          const [previous, current] = window.readback;
          previous.onend();
          current.onend();
          window.readback.at(-1).onend();
          return window.readback.map(s => [s.lang, s.text]);
        });
        assert.equal(spoken.length, 3);
        assert.equal(spoken[2][0], "tr-TR");
        assert.equal(spoken[2][1], (await page.locator(".digest-steps li").first().textContent()).trim());
        assert.equal(await page.locator("#defter-ornek .digest-section-head button").textContent(), "Soruyu ve açık adımları dinle");
        await clicks(page, slug);
        if (groups.slice(11).some(group => group.includes(slug)) && width === 390) {
          // Yön değişiminde seçimi koru. Yeniden çizilen etiketler de şeklin içinde kalmalı.
          const lab = page.locator("[data-after-concepts]");
          const values = () => lab.locator("input, select").evaluateAll(nodes =>
            nodes.map(node => [node.id, node.value, node.checked]));
          const before = await values();
          for (const [w, h] of [[844, 390], [390, 844]]) {
            await page.setViewportSize({ width: w, height: h });
            const report = await lab.evaluate(async node => {
              await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
              const clipped = [...node.querySelectorAll("svg text")].filter(text => {
                const box = text.getBoundingClientRect(), frame = text.ownerSVGElement.getBoundingClientRect();
                return box.left < frame.left - 1 || box.right > frame.right + 1 ||
                  box.top < frame.top - 1 || box.bottom > frame.bottom + 1;
              });
              return { overflow: document.documentElement.scrollWidth > innerWidth + 1,
                clipped: clipped.map(text => text.textContent) };
            });
            assert.deepEqual(report, { overflow: false, clipped: [] });
            assert.deepEqual(await values(), before);
          }
        }
        if (groups.slice(1).some(group => group.includes(slug))) {
          assert.equal(await page.locator("[data-after-concepts]:visible").count(), 1);
          const targets = await page.evaluate(() => {
            const d = window.ACELYA_DIGEST[document.body.dataset.page];
            const options = document.querySelector("acelya-sahne").shadowRoot.querySelectorAll(".scenarios input");
            return Array.from(options, input => d.moments?.[input.parentElement.textContent.trim()]?.at);
          });
          assert.ok(targets.length === 2 && targets.every(t => t > 0 && t < 1000), "İki koşulda da ara kare var");
        }
        await snapshot("-dene", {
          sarkac: "#sarkac-gecisleri", "bellek-ve-ogrenme": "#iki-sure", "dna-replikasyon": "#iz-atolyesi",
          "legato-ve-staccato": ".articulation"
        }[slug] || "[data-after-concepts]");
        if (await page.locator(".reading-steps").count()) {
          await snapshot("-deneyler", ".reading-steps");
          await page.locator('.reading-steps [role=tab]').first().press("ArrowRight");
          assert.equal(await page.locator('.reading-steps [role=tab]').nth(1).getAttribute("aria-selected"), "true");
          if (slug === "borclar-ve-sozlesme-hukuku" || slug === "anayasa-hukuku-ve-temel-haklar") {
            const selector = slug === "borclar-ve-sozlesme-hukuku" ? "#fmSvg" : "#tlAxis";
            const view = page.viewportSize();
            for (const width of [view.width > 600 ? 390 : 1280, view.width]) {
              await page.setViewportSize({ ...view, width });
              await page.waitForFunction(sel => {
                const svg = document.querySelector(sel);
                const w = svg.getBoundingClientRect().width;
                const expected = sel === "#fmSvg" ? (w < 520 ? 420 : 720) : Math.max(320, Math.round(w));
                return w > 0 && svg.viewBox.baseVal.width === expected;
              }, selector);
            }
          }
          const nextStep = page.locator('[role=tabpanel]:visible .reading-continue');
          const hasThird = await page.locator('.reading-steps [role=tab]').count() > 2;
          if (!hasThird) assert.equal(await nextStep.getAttribute("href"), "#defter-laboratuvar");
          await nextStep.press("Enter");
          if (hasThird) assert.equal(await page.locator('.reading-steps [role=tab]').nth(2).getAttribute("aria-selected"), "true");
          else await page.waitForFunction(() => location.hash === "#defter-laboratuvar");
          if (["normal-dagilim", "rastgele-yuruyus", "pisagor", "birim-cember", "konik-kesitler"].includes(slug)) {
            const action = page.locator("#labPanel .reading-continue");
            assert.equal(await action.count(), 1);
            assert.equal(await action.getAttribute("href"), "#defter-laboratuvar");
            const tabs = page.locator('.reading-steps [role=tab]');
            await tabs.first().click();
            assert.ok((await action.textContent()).includes((await tabs.nth(1).textContent()).trim()));
            await action.press("Enter");
            assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
          }
        }
        const form = page.locator("#deney-yeni-ornek");
        await form.locator("textarea").fill("Gözlemim · " + slug);
        await form.locator("button").press("Enter");
        assert.ok(await form.locator("details[open] blockquote").isVisible());
        await page.locator("#digestDoneBtn").click();
        assert.deepEqual(await page.evaluate(() => window.gameSounds), [], "Derste oyun sesi başlatıldı");
        if (await page.locator(".lesson-game").count()) {
          const board = page.locator("#oyun canvas").first();
          assert.equal(await board.isVisible(), false);
          await page.locator('.reading-map a[href="#oyun"]').press("Enter");
          await page.locator(".game-in-view #oyun[open] canvas").first().waitFor();
          await page.waitForFunction(() => document.activeElement === document.querySelector("#oyun canvas"));
          if (slug === "pong") {
            await page.reload();
            await page.waitForFunction(() => location.hash === "#oyun" &&
              window.AcelyaPlay?.active() && document.querySelector("#oyun canvas").getBoundingClientRect().top < innerHeight);
            assert.deepEqual(await page.evaluate(() => window.gameSounds), []);
          }
          const bounds = await board.boundingBox();
          assert.ok(bounds.width > 0 && bounds.height > 0 && bounds.x >= -1 &&
            bounds.x + bounds.width <= width + 1, "Oyun alanı ekrana sığıyor");
          await page.locator("#oyun > summary").press("Enter");
          await page.waitForFunction(() => !window.AcelyaPlay.active() && location.hash !== "#oyun");
          assert.equal(await board.isVisible(), false);
          assert.equal(await form.locator("textarea").inputValue(), "Gözlemim · " + slug);
        }
        await page.goto(origin + "/" + slug + ".html#defter-hikaye");
        await page.locator(".reading-more[open] .digest-story").waitFor();
        assert.equal(await page.locator("#digestDoneBtn").getAttribute("aria-pressed"), "true");
        assert.equal(await form.locator("textarea").inputValue(), "Gözlemim · " + slug);
        assert.deepEqual(errors, []);
        console.log(engine.name(), width, slug, "ana fikir ve örnek (px)", ...places, "PASS");
      } catch (e) { throw new Error(slug + " " + width + "px · " + e.message, { cause: e }); }
      finally { await page.close(); }
    }
    await context.close();
  }
} finally { await browser.close(); }
