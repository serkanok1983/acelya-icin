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
const lessons = [...pilots, ...groups.slice(0, 5).flat()];

const engine = process.argv.includes("--webkit") ? webkit : chromium;
const out = process.argv.includes("--shots") && resolve(root, ".shots/ilk-akis");
if (out) mkdirSync(out, { recursive: true });
const live = process.argv.includes("--live");
const origin = live ? "https://serkanok1983.github.io/acelya-icin" : "http://127.0.0.1:8392";
const browser = await engine.launch();
const clicks = async (page, slug) => {
  const el = selector => page.locator(selector);
  const text = selector => el(selector).textContent();
  async function range(sel, value) {
    await el(sel).evaluate((element, x) => {
      element.value = x;
      element.dispatchEvent(new Event("input", { bubbles: true }));
    }, value);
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
        await clicks(page, slug);
        if (groups.slice(1, 5).some(group => group.includes(slug))) {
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
          await page.locator('[role=tabpanel]:visible .reading-continue').press("Enter");
          assert.equal(await page.locator('.reading-steps [role=tab]').nth(2).getAttribute("aria-selected"), "true");
        }
        const form = page.locator("#deney-yeni-ornek");
        await form.locator("textarea").fill("Gözlemim · " + slug);
        await form.locator("button").press("Enter");
        assert.ok(await form.locator("details[open] blockquote").isVisible());
        await page.locator("#digestDoneBtn").click();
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
