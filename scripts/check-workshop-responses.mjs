import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const published = readdirSync(root).filter(file => file.endsWith(".html") &&
  /<section\b[^>]*\bdata-lesson-workshop\b/i.test(readFileSync(resolve(root, file), "utf8")))
  .map(file => file.slice(0, -5)).sort();
const indexed = JSON.parse(readFileSync(new URL("./workshop-summaries.json", import.meta.url), "utf8"));
assert.deepEqual(published, Object.keys(indexed).sort(), "Her atölye için bir kavram araması girdisi bulunmalı");
assert.ok(published.length >= 100, "En az 100 ayrı derste kayıtlı yanıt atölyesi olmalı");
const baseArg = process.argv.indexOf("--base");
const base = new URL(baseArg === -1 ? "http://atolye.test/" : process.argv[baseArg + 1]);
if (!base.pathname.endsWith("/")) base.pathname += "/";
const workshops = [
  {
    page: "siir-cozumleme", id: "dize-sonu-atolyesi",
    answers: { dayanak: "gelen / ışık", yorum: "Dize sonunda durunca ışığı bekledim." },
    invalid: { dayanak: "  ", yorum: "ışık" },
    revision: { yorum: "İkinci dizilişi tek nefeste okudum." },
    evidence: [/A’da dize sonu “gelen” ile “ışık”/, /B’de “karanlığından” ile “gelen”/, /Örnek okuma/],
  },
  {
    page: "fourier-ses", id: "fourier-atolyesi",
    answers: { frequency: "1250,50" }, revision: { frequency: "1.000" },
    invalid: { frequency: "8,2,1" },
    evidence: [/tepe 3\.000 Hz/, /tepe 1\.000 Hz/, /250,5 Hz fark/],
    revisedEvidence: /Tahminin bu tepeyle örtüşüyor/,
  },
  {
    page: "siralama-yarisi", id: "kabarcik-tahmini",
    answers: { dizi: "esit" }, revision: { dizi: "b" },
    evidence: [/13 karşılaştırma, 7 takas/, /28 karşılaştırma, 7 takas/, /15 ek karşılaştırma/],
    revisedEvidence: /Tahminin sayaçlarla örtüşüyor/,
  },
  {
    page: "arkeoloji-ve-tarihleme", id: "kazi-atolyesi",
    answers: { sira: "duvar", dayanak: "Yangın ikisini de örtüyor." }, revision: { sira: "acik" },
    evidence: [/10 tam sıra/, /7 tanesinde önce duvar/, /3 tanesinde önce çukur/],
  },
  {
    page: "besin-agi", id: "baykus-yollari",
    answers: { yol: "fare", gerekce: "Baykuş fareyle doğrudan besleniyor." }, revision: { yol: "esit" },
    evidence: [/baykuşa 4 yol/, /kurbağaya 2 yol kalır/, /bu sayı 0 olur/],
    revisedEvidence: /Tahminin iki ağın sayımıyla örtüşüyor/,
  },
  {
    page: "asit-baz-titrasyonu", id: "esdegerlik-atolyesi",
    answers: { hacim: "asetik", ph: "7" }, revision: { hacim: "esit", ph: "8,72" },
    invalid: { hacim: "esit", ph: "8,7,2" },
    evidence: [/25,00 mL NaOH · pH 7,00/, /25,00 mL NaOH · pH 8,72/, /1,72 pH birimi/],
    revisedEvidence: /iki ondalık basamakta örtüşüyor/,
  },
  {
    page: "epistemoloji", id: "taniklik-atolyesi",
    answers: { yargi: "bilir", olcut: "İki tanık ayrı ayrı gözlem yapmışsa anlatılarına güvenirim." },
    revision: { yargi: "askida" },
    evidence: [/İki ayrı gözlem/, /Tek bir söylenti/, /İkinci durumda da “biliyor” der miydin/],
    revisedEvidence: /tek bir soru sorabilseydi/,
  },
  {
    page: "mikro-ekonomi-ve-uretim-faktorleri", id: "vergi-atolyesi",
    answers: { a: "6,50", b: "6" }, revision: { a: "4", b: "8.00" },
    invalid: { a: "4,5,2", b: "8" },
    evidence: [/Alıcı 64 TL ödüyor/, /Alıcı 68 TL ödüyor/, /tahmininden 2,5 TL az/, /tahmininden 2 TL fazla/],
    revisedEvidence: /Tahminin modelle örtüşüyor/,
  },
  {
    page: "ay-evreleri", id: "gun-batimi-atolyesi",
    answers: { evre: "son", gerekce: "İki günde de Ay’ın yarısı aydınlık." },
    revision: { evre: "ilk" },
    evidence: [/87,0°/, /18\.13/, /05\.47/], revisedEvidence: /Tahminin ufuk çizgisiyle örtüşüyor/,
  },
  {
    page: "bellek-ve-ogrenme", id: "ikinci-gun-atolyesi",
    answers: { ebbinghaus: "azalir", mack: "azalir" }, revision: { mack: "artar" },
    evidence: [/5,9 yüzde puan azaldı/, /4,9 yüzde puan arttı/, /Mack için artış ölçüldü/],
    revisedEvidence: /İki tahminin de ölçümlerin yönüyle örtüşüyor/,
  },
  {
    page: "anlambilim-ve-edimbilim", id: "kapi-acik-atolyesi",
    answers: { okuma: "rica", dayanak: "Koridordaki ses geliyor ve Cem kapının yanında." },
    invalid: { okuma: "baska", dayanak: "   " }, revision: { okuma: "gozlem" },
    evidence: [/Rica açıkça dile geliyor/, /Kapı açık kalıyor/, /hangi ayrıntı ricayı/],
    revisedEvidence: /ilk devamı okuyunca/,
  },
  {
    page: "regresyon-ve-korelasyon", id: "tek-nokta-atolyesi",
    answers: { kume: "ikisi", dayanak: "Her iki grafikte on nokta kalıyor." },
    revision: { kume: "iii" },
    evidence: [/0,500 iken 0,345 oldu/, /hepsinde x = 8/, /eğim belirlenemiyor/],
    revisedEvidence: /Tahminin iki hesapla da örtüşüyor/,
  },
  {
    page: "kent-planlama", id: "kopru-esigi-atolyesi",
    answers: { oniki: "600", onsekiz: "400" }, revision: { oniki: "400", onsekiz: "0" },
    invalid: { oniki: "1001", onsekiz: "-1" },
    evidence: [/400 kişi ilk kez eşiğin içine giriyor/, /Erişime yeni katılan kişi sayısı 0/, /17 dakikadan 5 dakikaya/],
    revisedEvidence: /İki tahminin de modelle örtüşüyor/,
  },
  {
    page: "levha-tektonigi", id: "iki-karot-atolyesi",
    answers: { yas: "esit", gerekce: "İki örnek de eksenden 60 km uzakta." }, revision: { yas: "sol" },
    evidence: [/3 milyon yıl/, /2 milyon yıl/, /normal kutuplanma/, /ters kutuplanma/],
    revisedEvidence: /Tahminin karot yaşlarıyla örtüşüyor/,
  },
  {
    page: "perspektif-ve-simetri", id: "bakis-noktasi-atolyesi",
    answers: { yer: "karsi", ipucu: "Çapların kesişimine baktım." }, revision: { yer: "egik" },
    evidence: [/30° bakış/, /En-boy oranı 1,000/, /En-boy oranı 2,034/],
    revisedEvidence: /Seçtiğin noktada iki çap yeniden eşit/,
  },
  {
    page: "antropoloji-kuramlari", id: "sofra-atolyesi",
    answers: { yorum: "Fırında çalışırken sofraya geç kalana pay ayırıyorlar.", kayit: "gozlem" },
    invalid: { yorum: "  ", kayit: "gozlem" }, revision: { kayit: "defter" },
    evidence: [/Seçtiğin kayıt · Üç cumartesi daha/, /annem de ayırırdı/, /akşam komşusuna götürdü/, /üçüncü cumartesiyi/],
    revisedEvidence: /Seçtiğin kayıt · Altı yıl önceki toplantı defteri/,
  },
  {
    page: "atmosfer-ve-hava", id: "yamac-bulutu-atolyesi",
    answers: { gun: "ikisi", gerekce: "Her iki günde de yükselen hava soğur." }, revision: { gun: "a" },
    evidence: [/448 m/, /1738 m/, /tepeye kadar bulut oluşmaz/],
    revisedEvidence: /Tahminin modelle örtüşüyor/,
  },
  {
    page: "muzik-kurami-ve-akort", id: "besliyi-tasima-atolyesi",
    answers: { klavye: "ikisi", gerekce: "Notalar değişse de ikisi de beşli." }, revision: { klavye: "et" },
    evidence: [/Do–Sol 700,00 sent, Re–La 700,00 sent/, /Do–Sol 701,96 sent, Re–La 680,45 sent/, /21,51 sent daralıyor/],
    revisedEvidence: /Tahminin iki klavyenin ölçümleriyle örtüşüyor/,
  },
  {
    page: "uretim-planlama-ve-endustri-muhendisligi", id: "darbogaz-atolyesi",
    answers: { kesim: "12,5", montaj: "15" }, revision: { kesim: "10", montaj: "12" },
    invalid: { kesim: "3,2,1", montaj: "8" },
    evidence: [/Çıktı 10 iş\/saat/, /Çıktı 12 iş\/saat/, /Darboğaz paketleme/, /2,5 iş fazla/],
    revisedEvidence: /İki tahminin de modelle örtüşüyor/,
  },
  {
    page: "roma-hukuku", id: "sikke-atolyesi",
    answers: { iade: "ikisi", gerekce: "Sikkelerin değeri iki olayda da aynı." }, revision: { iade: "pazar" },
    invalid: { iade: "pazar", gerekce: "   " },
    evidence: [/Tüketim ödüncü \(mutuum\)/, /teslim alınan on sikkenin kendisi/, /İki kesenin değeri eşit/],
    revisedEvidence: /Yorumun iki metindeki ayrımla örtüşüyor/,
  },
  {
    page: "demografi-ve-nufus", id: "nufus-ivmesi-atolyesi",
    answers: { buyuyen: "ikisi", gerekce: "İki ülkede de her kuşak kendini yenileyecek." },
    revision: { buyuyen: "nijerya" },
    evidence: [/330,53 milyon/, /92,29 milyon/, /Modelde yalnız Nijerya/],
    revisedEvidence: /Tahminin modelle örtüşüyor/,
  },
  {
    page: "yenilenebilir-enerji", id: "depo-atolyesi",
    answers: { depo: "ikisi", gerekce: "İki kapasite de akşam açığından büyük." },
    revision: { depo: "buyuk" },
    evidence: [/41,3 MWh/, /0,0 MWh/, /596,2 MWh/],
    revisedEvidence: /Tahminin iki benzetimle örtüşüyor/,
  },
  {
    page: "akademik-yazma-ve-kaynak-kullanimi", id: "mansetten-bulguya-atolyesi",
    answers: { kapsam: "risk", cumle: "Ana caddede riskin yarıya indiğini düşünüyorum." },
    invalid: { kapsam: "risk", cumle: "   " },
    revision: { kapsam: "kayit", cumle: "Polis iki caddede de önceki yılın yarısı kadar yaralanmalı bisiklet kazası kaydetti." },
    evidence: [/ana caddede 12’den 6’ya, komşu caddede 8’den 4’e/, /Manşetteki fiil/, /kaç bisiklet yolculuğu yapıldığını/],
    revisedEvidence: /Seçimin iki caddenin kayıtlarıyla örtüşüyor/,
  },
  {
    page: "kombinatorik-ve-sayma", id: "sapka-atolyesi",
    answers: { iki: "4", uc: "1" }, revision: { iki: "6", uc: "0" },
    invalid: { iki: "25", uc: "-1" },
    evidence: [/6 dağıtım/, /0 dağıtım/, /sayımdan 2 eksik/, /sayımdan 1 fazla/],
    revisedEvidence: /Tahminin sayımla örtüşüyor/,
  },
  {
    page: "robotik-ve-kinematik", id: "cizici-atolyesi",
    answers: { cizgi: "ikisi", gerekce: "İki çizginin de uç noktaları kolun erişim alanında." },
    revision: { cizgi: "b" },
    evidence: [/kalem ortadaki noktaya 10 cm uzakta kalıyor/, /801 konumun tamamına erişiyor/, /İki uca da ulaşmak/],
    revisedEvidence: /Tahminin iki çizginin ölçümüyle örtüşüyor/,
  },
  {
    page: "okyanus-ve-gelgitler", id: "iki-limanda-gelgit-atolyesi",
    answers: { liman: "esit", gerekce: "İki kayıtta da aynı süre geçtiği için sayılar eşit olabilir." },
    revision: { liman: "eastport" },
    evidence: [/5 yüksek su/, /2 yüksek su/, /12,4 · 24,7 · 37,1 · 49,5 · 61,8/, /24,6 · 49,3/],
    revisedEvidence: /Tahminin iki kayıttaki tepe sayısıyla örtüşüyor/,
  },
  {
    page: "takvimler-ve-zaman-olcumu", id: "liman-kayitlari-atolyesi",
    answers: { once: "londra", gerekce: "Londra defterindeki gün daha küçük." },
    invalid: { once: "paris", gerekce: "   " }, revision: { once: "paris" },
    evidence: [/13 Eylül 1752 Çarşamba/, /12 Eylül 1752 Salı/, /1 gün önce gerçekleşti/],
    revisedEvidence: /Sıralaman gün sayımıyla örtüşüyor/,
  },
  {
    page: "dram-ve-tiyatro", id: "tren-sesi-atolyesi",
    answers: { sira: "ses", yorum: "Deniz, Ece’yi biraz daha beklemeye ikna etmeye çalışıyor." },
    invalid: { sira: "ses", yorum: "   " },
    revision: { sira: "replik", yorum: "Treni duyunca ben de Deniz’in az önceki güvenini sorguladım." },
    evidence: [/Önce ses · Bir okuma/, /Önce replik · Bir okuma/, /Sesi öne aldın/],
    revisedEvidence: /Sözü öne aldın/,
  },
  {
    page: "fotosentez-solunum", id: "los-isik-atolyesi",
    answers: { sicaklik: "ikisi", gerekce: "Yaprak iki denemede de aynı ışığı alıyor." },
    invalid: { sicaklik: "serin", gerekce: "   " }, revision: { sicaklik: "serin" },
    evidence: [/net 0,46 µmol CO₂/, /net 0,58 µmol CO₂/, /20,3 ve 43,3/],
    revisedEvidence: /Tahminin iki sıcaklıktaki gaz alışverişiyle örtüşüyor/,
  },
  {
    page: "metalurji-ve-malzeme-muhendisligi", id: "sac-serit-atolyesi",
    answers: { serit: "ikisi", gerekce: "İki şerit de aynı gerilmeye ulaşıyor." }, revision: { serit: "a" },
    evidence: [/Akma sınırı 144 MPa/, /Akma sınırı 218 MPa/, /Aynı gerilmeyi uyguladın/],
    revisedEvidence: /Tahminin iki akma sınırıyla örtüşüyor/,
  },
  {
    page: "veritabanlari", id: "odunc-sayimi-atolyesi",
    answers: { satir: "30", kayit: "32" }, invalid: { satir: "-1", kayit: "2" }, revision: { satir: "32", kayit: "30" },
    evidence: [/Kitap başına sayıları topladığında 32 çıkar/, /Kitap başına sayıları topladığında 30 çıkar/, /Olasılık ve Bilim Tarihi/, /Tahminin sonuçtan 2 eksik/],
    revisedEvidence: /Tahminin sorgu toplamıyla örtüşüyor/,
  },
  {
    page: "sosyolojinin-kuruculari", id: "ucuncu-uye-atolyesi",
    answers: { rol: "araci", dayanak: "Duru bir öneri getirdiğinde diğer iki üyenin ne dediğini dinlerdim." },
    invalid: { rol: "oy", dayanak: "   " }, revision: { rol: "acik", dayanak: "Bir önerinin kabul edilmesi ile çoğunluk oyunu ayırmak için tutanağa bakardım." },
    evidence: [/oylamaya gerek kalmadı/, /Karar ikiye bir alındı/, /o karara da uzlaşma der miydin/],
    revisedEvidence: /Aradığın kanıt hangi notta var/,
  },
  {
    page: "mimarlik-tarihi-ve-yapi", id: "sutun-modulu-atolyesi",
    answers: { yukseklik: "ayni", gerekce: "İki çizimin cephe genişliği aynı." },
    invalid: { yukseklik: "kisalir", gerekce: "   " }, revision: { yukseklik: "kisalir" },
    evidence: [/Sütun yüksekliği 14,87 m/, /Sütun yüksekliği 9,50 m/, /9,5 modül iki çizimde de aynı/],
    revisedEvidence: /Tahminin cephe çizimindeki ölçülerle örtüşüyor/,
  },
  {
    page: "bilgi-kurami-ve-sikistirma", id: "lz-ileti-atolyesi",
    answers: { ileti: "esit", gerekce: "İkisinde de sekiz A ve sekiz B var." },
    invalid: { ileti: "ilk", gerekce: "   " }, revision: { ileti: "ilk" },
    evidence: [/3 simge × 20 bit = 60 bit/, /6 simge × 20 bit = 120 bit/, /H₁ = 1 bit\/bayt/, /Eşit boy tahminin/],
    revisedEvidence: /Tahminin LZ77 çıktısıyla örtüşüyor/,
  },
  {
    page: "uluslararasi-iliskiler", id: "ceviri-fonu-atolyesi",
    answers: { esik: "ikisi", gerekce: "C her iki kurulda da iki oy kullanır." },
    invalid: { esik: "bes", gerekce: "   " }, revision: { esik: "bes" },
    evidence: [/iki koalisyonda kritik/, /hiçbir koalisyonda kritik/, /Her iki eşikte de/],
    revisedEvidence: /Tahminin koalisyon sayımıyla örtüşüyor/,
  },
  {
    page: "karsilastirmali-dinler-tarihi", id: "yazma-etiketi-atolyesi",
    answers: { etiket: "yazi", gerekce: "Örneğin yaprağın neresinden alındığını bilmek isterdim." },
    invalid: { etiket: "deri", gerekce: "   " }, revision: { etiket: "deri" },
    evidence: [/OxA-29418/, /MS 568–645 aralığı %95,4/, /Parşömen boş olarak saklandıysa/],
    revisedEvidence: /laboratuvara giden örneği doğru adlandırıyor/,
  },
  {
    page: "mercek-isinlari", id: "perdede-netlik-atolyesi",
    answers: { konum: "ilk", gerekce: "İlk işarette mercekle perde arasında 30 cm var." },
    invalid: { konum: "ikisi", gerekce: "   " }, revision: { konum: "ikisi" },
    evidence: [/merceğin 30 cm arkasında/, /merceğin 15 cm arkasında/, /Perdede 6 cm boyunda ters/, /Perdede 1,5 cm boyunda ters/, /15 cm işaretindeki tahminin tuttu/],
    revisedEvidence: /İki işaret için de tahminin ölçümle örtüşüyor/,
  },
  {
    page: "genetik-caprazlama", id: "duzgun-tohum-atolyesi",
    answers: { pay: "yarim", gerekce: "Dört hücrenin ikisinde Aa görüyorum." },
    invalid: { pay: "ucte-iki", gerekce: "   " }, revision: { pay: "ucte-iki" },
    evidence: [/düzgün tohumlar arasında Aa olasılığı 2\/3/, /372 bitki hem düzgün hem buruşuk/, /193 bitki yalnız düzgün/, /Yarım tahminin/],
    revisedEvidence: /Tahminin Punnett karesiyle örtüşüyor/,
  },
  {
    page: "isletme-bilimi-ve-yonetim", id: "veresiye-atolyesi",
    answers: { gun: "pazartesi", gerekce: "Ödemeyi pazartesi alınca satış tamamlanır diye düşündüm." },
    invalid: { gun: "ayri", gerekce: "   " }, revision: { gun: "ayri" },
    evidence: [/Dönem kârı 400 TL, kasa 0 TL/, /Dönem kârı 400 TL, kasa 1.000 TL/, /Pazartesi satırında ikinci bir satış var mı/],
    revisedEvidence: /Tahminin iki günün kayıtlarıyla örtüşüyor/,
  },
  {
    page: "etimoloji-ve-dil-aileleri", id: "bastaki-unlu-atolyesi",
    answers: { unlu: "kaynak", gerekce: "İki sözcük de aynı harfle başlıyor." },
    invalid: { unlu: "ekleme", gerekce: "   " }, revision: { unlu: "ekleme" },
    evidence: [/İtalyanca scala → iskele/, /Fransızca station → istasyon/, /Arapça insān → insan/, /Yorumundaki i harfini/],
    revisedEvidence: /Yorumun iki kaynak biçimle örtüşüyor/,
  },
  {
    page: "termodinamik", id: "isi-makinesi-atolyesi",
    answers: { makine: "esit", gerekce: "İki düzeneğin sıcaklık farkı da 300 K." },
    invalid: { makine: "a", gerekce: "   " }, revision: { makine: "a" },
    evidence: [/500 J kadarı net işe dönüşür/, /375 J kadarı net işe dönüşür/, /Soğuk kaynağa 625 J aktarılır/, /Bu farkı önce 600 K’ye/],
    revisedEvidence: /Tahminin enerji hesabıyla örtüşüyor/,
  },
  {
    page: "bilgisayar-sistemleri-ve-mimarisi", id: "ikinci-tarama-atolyesi",
    answers: { onbellek: "ikisi", gerekce: "İkincide de aynı pikseller okunuyor." },
    invalid: { onbellek: "kucuk", gerekce: "   " }, revision: { onbellek: "kucuk" },
    evidence: [/İlk taramada 16 ıska, ikinci taramada 16 ıska/, /İlk taramada 16 ıska, ikinci taramada 0 ıska/, /İki düzenin ilk taramadaki ıska sayısı aynı/],
    revisedEvidence: /Tahminin iki taramanın sayımıyla örtüşüyor/,
  },
  {
    page: "psikometri-ve-olcme", id: "madde-egimi-atolyesi",
    answers: { madde: "esit", gerekce: "Hedef düzeyde iki olasılık da yüzde elli." },
    invalid: { madde: "ikinci", gerekce: "   " }, revision: { madde: "ikinci" },
    evidence: [/Madde 1 için 0,250/, /Madde 2 için 1,000/, /%62,2 ve %73,1/, /İki eğri hedefte kesişiyor/],
    revisedEvidence: /İkinci maddeyi seçmen modelle örtüşüyor/,
  },
  {
    page: "toplum-sozlesmesi-ve-siyaset-felsefesi", id: "su-karari-atolyesi",
    answers: { olcut: "kapsam", gerekce: "Beş bahçeye ayrıcalık tanınmasının gerekçesini arardım." },
    invalid: { olcut: "denetim", gerekce: "   " }, revision: { olcut: "denetim" },
    evidence: [/beş bahçeye her akşam sulama izni/, /ayrı bir heyet/, /İstisnayı önceledin/],
    revisedEvidence: /İtiraz yolunu önceledin/,
  },
  {
    page: "elektrik-devresi-simulasyonu", id: "ikinci-lamba-atolyesi",
    answers: { degisim: "ayni", gerekce: "Paralel kollardaki gerilimlerin aynı olduğunu düşündüm." },
    invalid: { degisim: "azalir", gerekce: "   " }, revision: { degisim: "azalir" },
    evidence: [/Pil akımı 400 mA, uç gerilimi 4 V/, /Pil akımı 600 mA, uç gerilimi 3 V/, /gücü 1,6 W/, /gücü 0,9 W/, /Aynı bağlantıda iki kolun gerilimleri eşit/],
    revisedEvidence: /Tahminin iki ölçümle örtüşüyor/,
  },
  {
    page: "kuyruk-kurami-ve-benzetim", id: "yazici-kuyrugu-atolyesi",
    answers: { sube: "esit", gerekce: "Yazıcılar aynı oranda dolu." },
    invalid: { sube: "cinar", gerekce: "   " }, revision: { sube: "cinar" },
    evidence: [/Kuramsal bekleme 13,33 dakika/, /Kuramsal bekleme 6,67 dakika/, /13,69 dakika/, /6,84 dakika/, /İki yazıcının doluluk oranını/],
    revisedEvidence: /Çınar tahminin kuramsal beklemeyle örtüşüyor/,
  },
  {
    page: "renk-teorisi", id: "gri-harita-atolyesi",
    answers: { cift: "ac", gerekce: "Kırmızı ve mavi kanalların ikisi de 255." },
    invalid: { cift: "ab", gerekce: "   " }, revision: { cift: "ab" },
    evidence: [/A · Kırmızı · #FF0000/, /B · Yeşil · #009400/, /C · Mavi · #0000FF/, /127 \(#7F7F7F\)/, /76 \(#4C4C4C\)/, /İki kanalın kodu da 255/],
    revisedEvidence: /Tahminin gri önizlemeyle örtüşüyor/,
  },
  {
    page: "mantik-ve-argumantasyon", id: "ortak-kitap-atolyesi",
    answers: { sonuc: "zorunlu", gerekce: "İki kişinin bulduğu kitabı üçüncü kişinin de okuduğunu varsaydım." },
    invalid: { sonuc: "olabilir", gerekce: "   " }, revision: { sonuc: "olabilir" },
    evidence: [/Ayşe \(K1, K2\)/, /Üç listede birden yer alan kitap yok/, /K2 her üç listede de var/, /Üç ikilinin verdiği adların/],
    revisedEvidence: /zorunlu olarak çıkmadığını gösteren bir karşı örnek/,
  },
  {
    page: "cizge-teorisi", id: "kulup-saatleri-atolyesi",
    answers: { saatler: "2-2", gerekce: "İki haftada da her kulübün iki çakışması var." },
    invalid: { saatler: "2-3", gerekce: "   " }, revision: { saatler: "2-3" },
    evidence: [/En az 2 saat/, /En az 3 saat/, /C’ye hangi saat kalıyor/],
    revisedEvidence: /Tahminin iki haftanın en kısa programlarıyla örtüşüyor/,
  },
  {
    page: "akiskanlar-mekanigi", id: "yukselen-bogaz-atolyesi",
    answers: { degisim: "ikisi-artar", gerekce: "Yükselen boğazın iki ölçümü de etkileyeceğini düşünüyorum." },
    invalid: { degisim: "basinc-artar", gerekce: "   " }, revision: { degisim: "basinc-artar" },
    evidence: [/Basınç farkı 7,77 kPa/, /Basınç farkı 10,71 kPa/, /sütunların seviye farkı 79,32 cm/, /İki sütunun tepesini/],
    revisedEvidence: /Tahminin iki konumun hesabıyla örtüşüyor/,
  },
  {
    page: "tarihsel-veri-ve-haritalar", id: "iki-halka-atolyesi",
    answers: { sayi: "ic", yogunluk: "dis", gerekce: "Pompaya en yakın noktalar gözüme daha sık göründü." },
    invalid: { sayi: "ic", yogunluk: "dis", gerekce: "   " }, revision: { sayi: "dis", yogunluk: "ic" },
    evidence: [/İç diskte 227 kayıt/, /dış halkada 283 kayıt/, /yaklaşık 2,4 katı/],
    revisedEvidence: /İki tahminin de haritadaki kayıtlarla örtüşüyor/,
  },
  {
    page: "uslup-istatistigi-ve-yazar-tanima", id: "imzasiz-parca-atolyesi",
    answers: { yazar: "OS", gerekce: "Konuşma ile kısa cümleler bir hikâyeyi andırıyor." },
    invalid: { yazar: "X", gerekce: "   " }, revision: { yazar: "X", gerekce: "Aynı anlatım bir anıda da görülebilir." },
    evidence: [/Ömer Seyfettin 0,899/, /Ziya Paşa 1,055/, /Ahmet Haşim 1,081/, /Ahmet Rasim/, /Nedim Bey Merhum/, /Seçtiğin aday modelin en yakın bulduğu yazar/],
    revisedEvidence: /Aday listesini açık tutman kaynak kaydıyla örtüşüyor/,
  },
  {
    page: "oyun-kurami", id: "ortak-katalog-atolyesi",
    answers: { denge: "hep-yayin", gerekce: "İki listeden iki kütüphane de yararlanıyor." },
    invalid: { denge: "sablon", gerekce: "   " }, revision: { denge: "sablon" },
    evidence: [/sen bekleyerek 3, yayımlayarak 2 puan/, /sırasıyla 0 ve −1 puan/, /Denge \(Bekle, Bekle\)/, /Denge \(Yayımla, Yayımla\)/, /kendi listesini geri çeken/],
    revisedEvidence: /Tahminin iki dengeyle örtüşüyor/,
  },
  {
    page: "depremler-ve-sismik-dalgalar", id: "ikinci-dalga-atolyesi",
    answers: { varis: "ayni", gerekce: "P tepeleri çakıştığı için S tepelerinin de çakışacağını düşündüm." },
    invalid: { varis: "b-gec", gerekce: "   " }, revision: { varis: "b-gec" },
    evidence: [/P tepesi 6,06 s, S tepesi 10,51 s/, /P tepesi 6,06 s, S tepesi 14,86 s/, /gecikme 4,44 s/, /gecikme 8,79 s/, /P tepelerinin çakışması/],
    revisedEvidence: /B’de daha geç bir S tepesi beklemen/,
  },
  {
    page: "derleyici-ve-yorumlayicilar", id: "iki-fis-atolyesi",
    answers: { carpma: "hicbiri", gerekce: "İki fişte de dört tepsi var." },
    invalid: { carpma: "degisken", gerekce: "   " }, revision: { carpma: "degisken" },
    evidence: [/9 → 5 komut/, /9 → 7 komut/, /PUSH 12/, /LOAD tepsi · MUL/, /İki fişte de toplamı görebiliyorsun/],
    revisedEvidence: /Tahminin iki komut listesiyle örtüşüyor/,
  },
  {
    page: "anlati-yapisi-ve-edebiyat-cozumlemesi", id: "yara-izi-atolyesi",
    answers: { etki: "bekleyis", gerekce: "Dadının ne yapacağını beklerken anlatı ava dönüyor." },
    invalid: { etki: "tanima", gerekce: "   " }, revision: { etki: "tanima" },
    evidence: [/Dadı 10\. parçada yara izini tanır/, /av 11\. parçada anlatılır/, /Av 1\. sırada, tanıma 10\. sırada/, /Yorumunda saraydaki bekleyişi öne çıkardın/],
    revisedEvidence: /Yorumunun merkezinde dadının tanıklığı var/,
  },
  {
    page: "koch-kar-tanesi", id: "iki-cetvel-atolyesi",
    answers: { kiyi: "ikisi", gerekce: "İki kıyıda da daha çok ölçüm parçası gerekecek." },
    invalid: { kiyi: "b", gerekce: "   " }, revision: { kiyi: "b" },
    evidence: [/1 cm’lik cetvelle 16 parça, 16 cm/, /İnce cetvelle 48 parça, 16 cm/, /İnce cetvelle 64 parça, 21,33 cm/, /A’da 1 cm’lik düzlüğü üçe bölmek/],
    revisedEvidence: /Tahminin iki ölçümle örtüşüyor/,
  },
  {
    page: "kontrol-kurami", id: "pikap-hizi-atolyesi",
    answers: { ayar: "ikisi", gerekce: "İki pikap da hız farkını ölçüyor." },
    invalid: { ayar: "pi", gerekce: "   " }, revision: { ayar: "pi" },
    evidence: [/33,75 dev\/dk/, /29,25 dev\/dk/, /45,00 dev\/dk/, /İki ayar da tablanın hızını ölçüyor/],
    revisedEvidence: /PI ayarını seçmen hız kaydıyla örtüşüyor/,
  },
  {
    page: "turkcenin-ses-yapisi", id: "ikinci-hece-atolyesi",
    answers: { kalan: "ikisi", gerekce: "İki kök de aynı seslerle bitiyor." },
    invalid: { kalan: "burun", gerekce: "   " }, revision: { kalan: "burun" },
    evidence: [/burun → burnu \(bur-nu, 2 hece\)/, /oyun → oyunu \(o-yu-nu, 3 hece\)/, /-rnu/, /İki kökün sonu aynı/],
    revisedEvidence: /Tahminin iki sözcüğün hece sayısıyla örtüşüyor/,
  },
  {
    page: "spektroskopi-beer-lambert", id: "iki-filtre-atolyesi",
    answers: { cift: "esit", gerekce: "Filtrelerin aralığı aynı." },
    invalid: { cift: "a", gerekce: "   " }, revision: { cift: "a" },
    evidence: [/A kartı · 430 ve 630 nm/, /Sarı boyada 0,117 µmol\/L, mavi boyada 0,094 µmol\/L/, /B kartı · 490 ve 690 nm/, /Sarı boyada 0,558 µmol\/L, mavi boyada 0,764 µmol\/L/, /İki kartta da filtre aralığı 200 nm/],
    revisedEvidence: /A kartı için tahminin iki boyanın ölçümleriyle örtüşüyor/,
  },
  {
    page: "kalite-kontrol-ve-istatistiksel-surec-kontrolu", id: "iki-siparis-atolyesi",
    answers: { sinyal: "5", disarida: "3", gerekce: "13. pul ikinci siparişin üst sınırını geçmiş." },
    invalid: { sinyal: "3", disarida: "5", gerekce: "   " }, revision: { sinyal: "3", disarida: "5" },
    evidence: [/Kontrol sinyali veren 3 pul, şartname dışında 0 pul/, /Kontrol sinyali veren 3 pul, şartname dışında 5 pul/, /13\. pul 10,43 mm/, /15\. pul 10,54 mm/, /ilk 12 puldan gelen limitleri kullan/],
    revisedEvidence: /İki sayımın da ölçüm tablosuyla örtüşüyor/,
  },
  {
    page: "yapi-fizigi", id: "iki-aciklik-atolyesi",
    answers: { kapama: "esit", gerekce: "İki açıklığın alanı eşit." },
    invalid: { kapama: "ikinci", gerekce: "   " }, revision: { kapama: "ikinci" },
    evidence: [/İki açıklık varken 19,96 dB/, /Bir açıklık kalınca 22,92 dB/, /İkisi de kapanınca 40 dB/, /Eşit alanları karşılaştırdın/],
    revisedEvidence: /İkinci kapamayı seçmen modelle örtüşüyor/,
  },
  {
    page: "kuantum-hesaplama", id: "ara-olcum-atolyesi",
    answers: { devre: "ikisi", gerekce: "İki devrede de aynı iki H kapısı var." },
    invalid: { devre: "b", gerekce: "   " }, revision: { devre: "b" },
    evidence: [/A devresi · H → H/, /1 olasılığı %0\. 1000 denemede 0 kez 1/, /1 olasılığı %50\. 1000 denemede 495 kez 1/, /İlk H her iki devrede de aynı durumu hazırlar/],
    revisedEvidence: /B devresi için tahminin ölçümle örtüşüyor/,
  },
  {
    page: "algi-psikolojisi", id: "mozaik-merkezi-atolyesi",
    answers: { izlenim: "sag", gerekce: "Küçük taşların arasında sağdaki turuncu merkez daha iri görünüyor." },
    invalid: { izlenim: "ayni", gerekce: "   " }, revision: { izlenim: "ayni" },
    evidence: [/Soldaki merkezin çapı 52 birim/, /sağdaki merkezin çapı 52 birim/, /72 birim/, /18 birim/, /Sağdaki merkezi daha büyük gördün/],
    revisedEvidence: /İki merkezi eşit gördün/,
  },
  {
    page: "finans-matematigi", id: "sahne-perdesi-atolyesi",
    answers: { plan: "a", gerekce: "Yüzde on iki, on bir buçuktan büyük." },
    invalid: { plan: "b", gerekce: "   " }, revision: { plan: "b" },
    evidence: [/Üçüncü yıl sonunda 1404,93 PB/, /eksik kalan 2,07 PB/, /Üçüncü yıl sonunda 1409,67 PB/, /artan 2,67 PB/, /B’de ilk ay eklenen faiz/],
    revisedEvidence: /Tahminin üç yıllık bakiyelerle örtüşüyor/,
  },
  {
    page: "kristal-yapilar", id: "komsu-kabugu-atolyesi",
    answers: { kabuk: "ilk", gerekce: "Katmanların farklı olması en yakın komşuları da değiştirebilir." },
    invalid: { kabuk: "ucuncu", gerekce: "   " }, revision: { kabuk: "ucuncu" },
    evidence: [/Merkezden dışa doğru 12, 6 ve 24 bilye/, /Merkezden dışa doğru 12, 6 ve 2 bilye/, /1,732 katı/, /1,633 katı/, /İlk kabuğu seçtin/],
    revisedEvidence: /Üçüncü kabuk tahminin iki sayımla örtüşüyor/,
  },
  {
    page: "isletim-sistemleri-ve-linux", id: "uc-cizim-atolyesi",
    answers: { ilk: "erken", bitis: "ayni", gerekce: "Üç çizimin toplam işi aynı kalır." },
    invalid: { ilk: "erken", bitis: "gec", gerekce: "   " }, revision: { bitis: "gec" },
    evidence: [/P3 ilk kez 10\. birimde çalışıyor/, /Üç çizim 14\. birimde tamamlanıyor/, /P3 ilk kez 4\. birimde çalışıyor/, /Üç çizim 23\. birimde tamamlanıyor/, /Geçişlere harcanan süreyi de toplama kat/],
    revisedEvidence: /İki tahminin de zaman çizelgesiyle örtüşüyor/,
  },
  {
    page: "metinlerarasilik-ve-uyarlama", id: "cekmece-atolyesi",
    answers: { yorum: "saklama", gerekce: "Elini ayak sesinden hemen sonra çekiyor." },
    invalid: { yorum: "donus", gerekce: "   " }, revision: { yorum: "donus" },
    evidence: [/Anlatıcı korkusunun nedenini kendi ağzından söyler/, /Ayak sesinin kime ait olduğunu gösteren bir plan yok/, /Mektubun görülme ihtimalini öne çıkardın/],
    revisedEvidence: /Koridordaki sesi beklenen kişinin dönüşüne bağladın/,
  },
  {
    page: "zemin-mekanigi", id: "kil-drenaji-atolyesi",
    answers: { gun: "cift", son: "cift", gerekce: "Su daha kısa bir yoldan çıkıyor." },
    invalid: { gun: "cift", son: "esit", gerekce: "   " }, revision: { son: "esit" },
    evidence: [/24,72 mm/, /49,06 mm/, /80 mm/, /Son oturma tahminini/],
    revisedEvidence: /İki tahminin de modelle örtüşüyor/,
  },
  {
    page: "belgesel-ve-deneysel-sinema", id: "bos-iskele-atolyesi",
    answers: { yorum: "İskele o gün kapanmış olabilir.", kayit: "Sabah sefer saatindeki görüntüyü de görmek isterim." },
    invalid: { yorum: "Boş bir iskele görüyorum.", kayit: "   " },
    revision: { yorum: "İlk çekim yalnızca o anda kimsenin görünmediğini gösteriyor." },
    evidence: [/06\.10/, /08\.10/, /vapura biner/, /sefer çizelgesi/],
  },
  {
    page: "bilimsel-yontem-olcme-ve-belirsizlik", id: "yuz-olcum-atolyesi",
    answers: { tekrar: "sifir", kalibrasyon: "tam", gerekce: "Tekrar sayısı artınca sapmaların birbirini götürmesini bekliyorum." },
    invalid: { tekrar: "kayma", kalibrasyon: "azalir", gerekce: "   " },
    revision: { tekrar: "kayma", kalibrasyon: "azalir" },
    evidence: [/\+0,8626 mm/, /\+0,0465 mm/, /−0,0160 mm/],
    revisedEvidence: /İki tahminin de ölçüm serileriyle örtüşüyor/,
  },
  {
    page: "sosyal-psikoloji", id: "cizgi-oylamasi-atolyesi",
    answers: { gorunurluk: "acik", fark: "buyur", gerekce: "Çizgiler benzerse sesli yanıt verenler gruba daha çok güvenebilir." },
    invalid: { gorunurluk: "gizli", fark: "ayni", gerekce: "   " }, revision: { fark: "ayni" },
    evidence: [/14 kişi \(%35\)/, /6 kişi \(%15\)/, /24 kişi \(%60\)/, /16 kişi \(%40\)/, /Aradaki fark 20 yüzde puan/, /Farkın büyümesini bekledin/],
    revisedEvidence: /Farkın aynı kalacağı tahminin bu sayımla örtüşüyor/,
  },
];

// Her örnekte okurun ilk yanıtı ile karşılaştıracağı somut kanıtı ayrıca doğrula.
for (const [page, id, prediction, reason, evidence] of [
  ["veri-ve-ornekleme", "durak-anketi", "Görüşmeleri çepere de taşırım.", "Yolcuların %30’u çeperde.", [/19,4 dakika/, /5,4 dakika/, /28 merkez, 12 çeper/]],
  ["algoritma-karmasikligi", "iki-algoritma", "10 kayıtta B, 100 kayıtta A.", "n² daha hızlı büyür.", [/A 200, B 100/, /A 2.000, B 10.000/, /400 adım/]],
  ["tork-denge", "iki-yuk", "Önce durur, sonra sağ taraf iner.", "Sağın kuvvet kolu büyüyor.", [/11,772 N·m/, /14,715 N·m/, /2,943 N·m saat yönünde/]],
  ["kaldirma-kuvveti", "iki-kup", "K yükselir.", "Tam batarken hacimleri eşit.", [/ikisine de 9,81 N/, /0,60 litre/, /%60’ı su içindedir/]],
  ["derin-zaman-ve-radyometrik-tarihleme", "iki-mineral", "A daha yaşlı görünüyor.", "Kapalı kalmışsa ana ve ürün toplamı başlangıcı verir.", [/200 milyon yıl/, /100 milyon yıl/, /60 ürünün 40’ı/]],
  ["nufus-ekolojisi", "iki-populasyon", "Toplamda B, birey başına A.", "Her grubu kendi nüfusuna bölerim.", [/80 birey\/gün/, /125 birey\/gün/, /0,40\/gün/, /0,25\/gün/]],
  ["anlatim-teknikleri", "anahtar-anlaticisi", "Defne’nin kuşkusunu duyuyorum.", "“Yine” bir değerlendirme içeriyor.", [/serbest dolaylı anlatım/i, /neden beklediğini anlayamadı/, /bir eylem veya tanıklık/]],
  ["aruz-ve-hece-olcusu", "dizenin-duragi", "İlk dizeyi dört ve dört okudum.", "Durak bir sözcüğün ortasına düştü mü diye baktım.", [/1 \+ 3 \/ 1 \+ 3/, /“penceremi”nin içinde/, /2 \+ 6 veya 6 \+ 2/]],
  ["sinemada-kurgu-ve-zaman", "iki-plan-sirasi", "B’de önce anahtarın nereye gittiğini merak ederim.", "Boş kutu ilk plan.", [/görevlinin anahtarı cebine koyduğu plan/, /B’de boş kutu ilk plandır/, /olay saatleri aynıdır/]],
  ["klasik-iktisat", "iki-dokumaci", "A kumaşı verir.", "B kumaş yapmak için bir tahıldan vazgeçiyor.", [/2\/4 = 0,5 tahıl/, /6\/6 = 1 tahıl/, /1 ve 1,5 saattir/]],
  ["ispat-yontemleri", "asal-siniri", "Kırkta formül bileşik verir.", "41’in karesi bileşiktir.", [/1.681 = 41 × 41/, /1.763 = 41 × 43/, /Tek bir karşı örnek/]],
]) {
  workshops.push({ page, id, evidence, answers: { yorum: prediction, gerekce: reason },
    invalid: { yorum: prediction, gerekce: "  " }, revision: { gerekce: reason + " İkinci kanıtı da hesaba kattım." } });
}

async function setAnswers(form, answers) {
  const displayed = [];
  for (const [name, value] of Object.entries(answers)) {
    const field = form.locator(`[name="${name}"]`);
    if (await field.evaluate(el => el.tagName === "SELECT")) {
      await field.selectOption(value);
      displayed.push(await field.locator("option:checked").textContent());
    } else {
      await field.fill(value);
      displayed.push(value);
    }
  }
  return displayed;
}

async function checkWorkshop(page, item) {
  await page.goto(new URL(item.page + ".html", base).href);
  const hash = "#" + item.id;
  const trial = page.locator(hash);
  const form = trial.locator("form");
  const submit = form.locator("button[type=submit]");
  const comparison = trial.locator(".workshop-comparison");
  const reader = comparison.locator("dl").first().locator("dd");
  const key = "acelya-atolye-v1:" + item.page + ":" + item.id;
  const saved = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);

  await page.getByRole("button", { name: "Ders akışı" }).click();
  const nav = page.getByRole("link", { name: "Uygulama", exact: true });
  await nav.waitFor();
  assert.equal(await nav.getAttribute("href"), hash);
  await nav.click();
  assert.ok(await trial.isVisible(), item.page + " · ders içi bağlantı görünür bir atölyeye gitmeli");
  assert.ok(await trial.locator("h2").evaluate(el => el === document.activeElement), item.page + " · atölye başlığına odak");
  const digestLink = page.locator(`#defter-laboratuvar a[href="${hash}"]`);
  await digestLink.click();
  assert.equal(new URL(page.url()).hash, hash);
  assert.ok(await comparison.isHidden());
  await submit.click();
  assert.ok(await comparison.isHidden());
  assert.equal(await saved(), null);

  if (item.invalid) {
    await setAnswers(form, item.invalid);
    await submit.click();
    assert.ok(await comparison.isHidden());
    assert.equal(await saved(), null);
  }

  const displayed = await setAnswers(form, item.answers);
  await submit.click();
  assert.ok(await comparison.isVisible());
  assert.deepEqual(await reader.allTextContents(), displayed);
  assert.deepEqual(await saved(), item.answers);
  for (const match of item.evidence) assert.match(await comparison.innerText(), match);
  if (await trial.getAttribute("data-case-workshop") !== null) {
    const link = trial.locator("[data-case-source]");
    const target = page.locator(await link.getAttribute("href"));
    await link.click();
    assert.ok(await target.isVisible(), item.page + " · ilgili ders bölümü görünür");
    if (await target.getAttribute("role") === "tab") assert.equal(await target.getAttribute("aria-selected"), "true");
  }
  assert.ok(await trial.evaluate(el => el.scrollWidth <= el.clientWidth + 1), "Atölyede yatay taşma");
  await page.reload();
  await comparison.waitFor();
  assert.deepEqual(await reader.allTextContents(), displayed);

  await comparison.getByRole("button", { name: "Yanıtımı düzenle" }).click();
  assert.ok(await comparison.isHidden());
  for (const [name, value] of Object.entries(item.answers)) {
    assert.equal(await form.locator(`[name="${name}"]`).inputValue(), value);
  }
  const revised = { ...item.answers, ...item.revision };
  const revisedDisplay = await setAnswers(form, revised);
  await submit.click();
  assert.deepEqual(await saved(), revised);
  assert.deepEqual(await reader.allTextContents(), revisedDisplay);
  if (item.revisedEvidence) assert.match(await comparison.innerText(), item.revisedEvidence);

  if (item.page === "siralama-yarisi") {
    for (const [lane, count] of [["a", "13"], ["b", "28"]]) {
      await trial.locator("#" + lane + "-adimlari").click();
      await page.locator("#finishBtn").click();
      assert.equal(await page.locator("#bubblecomparisons").textContent(), count);
      assert.equal(await page.locator("#bubblewrites").textContent(), "14");
    }
  }
  if (item.page === "fourier-ses") {
    for (const [rate, freq] of [["8000", "3.000"], ["4000", "1.000"]]) {
      await trial.locator(`[data-trial-rate="${rate}"]`).click();
      assert.ok(await page.locator("#samplePeak").isVisible());
      assert.ok((await page.locator("#samplePeak").textContent()).includes(freq));
    }
  }
  if (item.page === "besin-agi") {
    for (const [button, species] of [["inspectWithoutMouse", "fare"], ["inspectWithoutGrasshopper", "cekirge"]]) {
      await trial.locator("#" + button).click();
      assert.equal(await page.locator("#removeSelect").inputValue(), species);
      assert.match(await page.locator("#pathComparison").innerText(), /Önce 4 yol; sonra 2 yol/);
      assert.equal(await page.locator("#targetPaths li").count(), 2);
    }
  }
  if (item.page === "asit-baz-titrasyonu") {
    for (const [sample, prefix, ph] of [["strong", "s", "7.00"], ["weak", "w", "8.72"]]) {
      await trial.locator(`[data-equivalence-sample="${sample}"]`).click();
      await page.locator("#" + prefix + "V").filter({ hasText: /^25\.00 mL$/ }).waitFor();
      assert.equal(await page.locator("#" + prefix + "PH").innerText(), ph);
    }
  }
  if (item.page === "epistemoloji") {
    await trial.locator("#taniklik-vakalari").click();
    assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-taniklik");
  }
  if (item.page === "mikro-ekonomi-ve-uretim-faktorleri") {
    for (const [id, buyer, seller, quantity] of [["a", "64 TL", "52 TL", "32 birim"], ["b", "68 TL", "56 TL", "36 birim"]]) {
      await trial.locator(`[data-pazar="${id}"]`).click();
      assert.equal(await page.locator("#ivPbM").innerText(), buyer);
      assert.equal(await page.locator("#ivPsM").innerText(), seller);
      assert.equal(await page.locator("#ivQM").innerText(), quantity);
    }
  }
  if (item.page === "ay-evreleri") {
    for (const [phase, altitude] of [["90", "87,0°"], ["270", "ufkun altında (−87,0°)"]]) {
      await trial.locator(`[data-sunset-phase="${phase}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-rise");
      assert.equal(await page.locator("#rClock").inputValue(), "1080");
      assert.equal(await page.locator("#rE").inputValue(), phase);
      assert.equal(await page.locator("#rAltSunset").innerText(), altitude);
    }
  }
  if (item.page === "bellek-ve-ogrenme") {
    for (const [dataset, expected] of [["ebbinghaus", "27,8"], ["mack", "36,5"]]) {
      await trial.locator(`[data-bellek-dizisi="${dataset}"]`).click();
      assert.equal(await page.locator("#fgData").inputValue(), dataset);
      const row = page.locator("#fgTable tr").filter({ hasText: "2 gün" });
      assert.ok((await row.locator("td").nth(1).innerText()).includes(expected));
    }
  }
  if (item.page === "anlambilim-ve-edimbilim") {
    await trial.locator("#kapi-soz-edimleri").click();
    assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-soz");
    assert.equal(await page.locator("#saU-soguk").getAttribute("aria-pressed"), "true");
  }
  if (item.page === "regresyon-ve-korelasyon") {
    const charts = trial.locator("canvas");
    const images = () => charts.evaluateAll(canvases => canvases.map(c => c.toDataURL()));
    const fitted = await images();
    assert.equal(fitted.length, 2);
    await comparison.getByRole("button", { name: "Yanıtımı düzenle" }).click();
    assert.ok(await trial.locator("[data-after-comparison]").isHidden());
    const pointsOnly = await images();
    assert.ok(fitted.every((data, index) => data !== pointsOnly[index]), "Her iki grafikte de tahminden sonra doğru gösterilir");
  }
  if (item.page === "kent-planlama") {
    for (const budget of ["12", "18"]) {
      await trial.locator(`[data-kopru-esigi="${budget}"]`).click();
      assert.equal(await page.locator("#erisim-budget").inputValue(), budget);
      assert.equal(await page.locator("#erisim-bridge").inputValue(), "1");
      assert.ok(await page.locator("#erisim .lesson-data[open] tbody").isVisible());
    }
  }
  if (item.page === "levha-tektonigi") {
    for (const [mode, ages] of [["asym", /Sol 3 milyon yıl · sağ 2 milyon yıl/], ["sym", /Sol 2,4 milyon yıl · sağ 2,4 milyon yıl/]]) {
      await trial.locator(`[data-karot-model="${mode}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-mag");
      await page.locator("#karot-okuma").filter({ hasText: ages }).waitFor();
    }
  }
  if (item.page === "perspektif-ve-simetri") {
    for (const [angle, ratio] of [["30", "1,000"], ["90", "2,034"]]) {
      await trial.locator(`[data-bakis-acisi="${angle}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-an");
      assert.equal(await page.locator("#anDesign").inputValue(), "30");
      assert.equal(await page.locator("#anView").inputValue(), angle);
      assert.equal(await page.locator("#anAspect").innerText(), ratio + " × asıl");
    }
  }
  if (item.page === "antropoloji-kuramlari") {
    await trial.locator("#sofra-yaklasim").click();
    assert.equal(await page.locator("#arguman-sec").inputValue(), "boas");
    assert.match(await page.locator("#argumanlar [data-result]").first().innerText(), /Methods of Ethnology/);
    await comparison.getByRole("button", { name: "Yanıtımı düzenle" }).click();
    await form.locator("[name=kayit]").selectOption("anlati");
    await submit.click();
    assert.match(await comparison.innerText(), /Seçtiğin kayıt · Sofradaki iki ses/);
    await trial.locator("#sofra-yaklasim").click();
    assert.equal(await page.locator("#arguman-sec").inputValue(), "geertz");
  }
  if (item.page === "atmosfer-ve-hava") {
    for (const [day, humidity, height] of [["a", "80", "448 m"], ["b", "40", "1738 m"]]) {
      await trial.locator(`[data-bulut-gunu="${day}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-lift");
      assert.equal(await page.locator("#lfRH").inputValue(), humidity);
      assert.equal(await page.locator("#lfHm").inputValue(), "1500");
      assert.equal(await page.locator("#lfLCL").innerText(), height);
    }
  }
  if (item.page === "muzik-kurami-ve-akort") {
    for (const [system, width] of [["et", "700,00"], ["just", "680,45"]]) {
      await trial.locator(`[data-tasima-akordu="${system}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-tn");
      assert.equal(await page.locator("#tnSys").inputValue(), system);
      assert.ok((await page.locator("#tnSel").innerText()).includes("Re üstünde tam beşli: " + width + " sent"));
    }
  }
  if (item.page === "uretim-planlama-ve-endustri-muhendisligi") {
    for (const [plan, rate] of [["kesim", "10.00"], ["montaj", "12.00"]]) {
      await trial.locator(`[data-hat-plani="${plan}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-flow");
      assert.equal(await page.locator("#flowWip").inputValue(), "4");
      assert.equal(await page.locator("#flowTH").innerText(), rate + " ve " + rate + " iş/saat");
    }
  }
  if (item.page === "roma-hukuku") {
    const sources = trial.locator("details");
    await sources.locator("summary").focus();
    await page.keyboard.press("Enter");
    assert.ok(await sources.getByRole("link", { name: /Institutiones 3\.14/ }).isVisible());
    assert.ok(await sources.getByRole("link", { name: /Digesta 13\.6\.3\.6/ }).isVisible());
  }
  if (item.page === "demografi-ve-nufus") {
    for (const [country, result] of [["NGA", "330,53 milyon (+%45,0)"], ["JPN", "92,29 milyon (−%25,8)"]]) {
      await trial.locator(`[data-ivme-ulke="${country}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-proj");
      assert.equal(await page.locator("#pjBase").inputValue(), country);
      assert.equal(await page.locator("#pjPath").inputValue(), "hemen");
      assert.equal(await page.locator("#pjMig").inputValue(), "0");
      assert.equal(await page.locator("#pjEnd").innerText(), result);
    }
  }
  if (item.page === "yenilenebilir-enerji") {
    for (const [capacity, result] of [["550", "41,3 · 306,3 MWh"], ["650", "0,0 · 254,6 MWh"]]) {
      await trial.locator(`[data-depo-kapasitesi="${capacity}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-hydro");
      assert.equal(await page.locator("#hCap").inputValue(), capacity);
      assert.equal(await page.locator("#hUnmet").innerText(), result);
    }
  }
  if (item.page === "akademik-yazma-ve-kaynak-kullanimi") {
    await trial.locator("#bulgu-kaynagi-ac").click();
    assert.ok(await page.locator("#panel-kanit").isVisible());
    assert.equal(await page.locator("#eSrc").inputValue(), "s3");
    assert.equal(await page.locator("#eTitle").innerText(), "“Bisiklet yolu kazaları yarıya indirdi”");
  }
  if (item.page === "kombinatorik-ve-sayma") {
    await trial.locator("summary").focus();
    await page.keyboard.press("Enter");
    const rows = trial.locator("tbody tr");
    assert.ok(await rows.first().isVisible());
    const deals = [];
    for (const [matches, expected] of [9, 8, 6, 0, 1].entries()) {
      const cells = rows.nth(matches).locator("td");
      assert.equal(await cells.first().innerText(), String(expected));
      const text = await cells.last().innerText();
      const group = expected ? text.split(", ") : [];
      if (!expected) assert.equal(text, "Hiçbir dağıtım yok");
      assert.equal(group.length, expected);
      for (const deal of group) {
        assert.equal([...deal].sort().join(""), "ABCD");
        assert.equal([...deal].filter((letter, position) => letter === "ABCD"[position]).length, matches);
      }
      deals.push(...group);
    }
    assert.equal(new Set(deals).size, 24);
  }
  if (item.page === "robotik-ve-kinematik") {
    for (const [line, height, outcome] of [["a", 0.2, /bu doğru izlenemez/], ["b", 0.4, /Kartezyen doğru tam düz/]]) {
      await trial.locator(`[data-cizici-cizgi="${line}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-traj");
      for (const id of ["trAy", "trBy"]) assert.equal(Number(await page.locator("#" + id).inputValue()), height);
      assert.equal(Number(await page.locator("#trT").inputValue()), 6);
      assert.equal(await page.locator("#trObs").isChecked(), false);
      assert.match(await page.locator("#trStatus").innerText(), outcome);
    }
  }
  if (item.page === "okyanus-ve-gelgitler") {
    for (const [station, inequality] of [["eastport", "36,3 cm"], ["biloxi", "5,7 cm"]]) {
      await trial.locator(`[data-gelgit-istasyonu="${station}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-cal");
      assert.equal(await page.locator("#cSta").inputValue(), station);
      assert.equal(await page.locator("#cDays").inputValue(), "30");
      assert.equal(await page.locator("#cNoise").inputValue(), "0");
      assert.equal(await page.locator("#cIneq").innerText(), inequality);
    }
  }
  if (item.page === "takvimler-ve-zaman-olcumu") {
    for (const [record, calendar, day, gregorian] of [
      ["brit1752", "jul", "2", "13 Eylül 1752"], ["paris1752", "greg", "12", "12 Eylül 1752"],
    ]) {
      await trial.locator(`[data-liman-tarihi="${record}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-cevir");
      assert.equal(await page.locator("#cvCal").inputValue(), calendar);
      assert.equal(await page.locator("#cvD").inputValue(), day);
      assert.equal(await page.locator("#cvG").innerText(), gregorian);
    }
  }
  if (item.page === "dram-ve-tiyatro") {
    const cue = trial.locator("#prova-isareti");
    const next = trial.locator("#prova-sonraki");
    assert.equal(await trial.locator('[data-prova="replik"]').getAttribute("aria-pressed"), "true");
    for (const [order, first, second] of [["ses", /Rayların sesi/, /Daha vaktimiz var/], ["replik", /Daha vaktimiz var/, /Rayların sesi/]]) {
      await trial.locator(`[data-prova="${order}"]`).click();
      assert.match(await cue.innerText(), first);
      await next.click();
      assert.match(await cue.innerText(), second);
      await next.click();
      assert.match(await cue.innerText(), /3 \/ 3 · Ece valizini/);
      assert.ok(await next.isDisabled());
    }
    await page.locator("#yaklasim-sec").selectOption("cehov");
    assert.match(await page.locator("#okuma-metni mark").innerText(), /testere sesi/);
  }
  if (item.page === "fotosentez-solunum") {
    for (const [temperature, net, threshold] of [["25", "0.46", "20.3"], ["35", "−0.58", "43.3"]]) {
      await trial.locator(`[data-yaprak-sicakligi="${temperature}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-curve");
      assert.equal(await page.locator("#cI").inputValue(), "30");
      assert.equal(await page.locator("#cT").inputValue(), temperature);
      assert.equal(await page.locator("#cA").innerText(), net + " µmol m⁻² s⁻¹");
      assert.equal(await page.locator("#cIcTh").innerText(), threshold);
    }
  }
  if (item.page === "metalurji-ve-malzeme-muhendisligi") {
    for (const [strip, grain, stress] of [["a", "100", "144,0 MPa"], ["b", "25", "218,0 MPa"]]) {
      await trial.locator(`[data-sac-serit="${strip}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-difuzyon");
      assert.equal(await page.locator("#hpD").inputValue(), grain);
      assert.equal(await page.locator("#hpNoise").inputValue(), "0");
      assert.equal(await page.locator("#hpSy").innerText(), stress);
    }
  }
  if (item.page === "veritabanlari") {
    for (const [query, count, total] of [["satir", "1", 32], ["kayit", "0", 30]]) {
      await trial.locator(`[data-odunc-sorgusu="${query}"]`).click();
      assert.equal(await page.getByRole("tab", { selected: true }).getAttribute("id"), "tab-sql");
      assert.equal(await page.locator("#sqlPreset").inputValue(), query);
      const rows = page.locator("#sqlResult tbody tr");
      assert.equal(await rows.count(), 10);
      for (const title of ["Olasılık", "Bilim Tarihi"]) {
        assert.deepEqual(await rows.filter({ hasText: title }).locator("td").allTextContents(), [title, count]);
      }
      const counts = await rows.locator("td:last-child").allTextContents();
      assert.equal(counts.reduce((sum, value) => sum + Number(value), 0), total);
    }
  }
  if (item.page === "sosyolojinin-kuruculari") {
    await trial.locator("summary").press("Enter");
    const notes = trial.locator("details[open]");
    assert.match(await notes.innerText(), /Oylama yapılmadı/);
    assert.match(await notes.innerText(), /Ela’nın karşı oyu/);
    await trial.locator("#ucuncu-uye-simmel").click();
    assert.equal(await page.locator("#arguman-sec").inputValue(), "simmel");
    assert.match(await page.locator("#argumanlar [data-result]").first().innerText(), /Grup büyüklüğü/);
    await comparison.getByRole("button", { name: "Yanıtımı düzenle" }).click();
    await form.locator("[name=rol]").selectOption("oy");
    await submit.click();
    assert.match(await comparison.innerText(), /İkinci haftadaki oy kaydı yorumunu destekliyor/);
  }
  if (item.page === "mimarlik-tarihi-ve-yapi") {
    for (const [count, height] of [["4", /14,87 m yüksekliğinde/], ["6", /9,50 m yüksekliğinde/]]) {
      await trial.locator(`[data-sutun-sayisi="${count}"]`).click();
      assert.equal(await page.locator("#tab-oran").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#vtCount").inputValue(), count);
      assert.equal(await page.locator("#vtOrder").inputValue(), "eustyle");
      assert.equal(await page.locator("#vtWidth").inputValue(), "18");
      assert.match(await page.locator("#vtStatus").innerText(), height);
      assert.ok(await page.locator("#vtSvg").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "bilgi-kurami-ve-sikistirma") {
    for (const [choice, message, bits, tokens] of [
      ["ilk", "ABABABABABABABAB", "60 bit", 3], ["ikinci", "AABABBBAABABBAAB", "120 bit", 6],
    ]) {
      await trial.locator(`[data-lz-ileti="${choice}"]`).click();
      assert.equal(await page.locator("#tab-lz").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#zText").inputValue(), message);
      assert.equal(await page.locator("#zW").inputValue(), "256");
      assert.equal(await page.locator("#zL").inputValue(), "15");
      assert.equal(await page.locator("#zAlg").inputValue(), "lz77");
      assert.equal(await page.locator("#z77").innerText(), bits);
      assert.equal(await page.locator("#zTokRows tr").count(), tokens);
      assert.equal(await page.locator("#zH1").innerText(), "16 bit");
      assert.ok(await page.locator("#zTokCap").evaluate(el => el.closest('[role="region"]') === document.activeElement));
    }
  }
  if (item.page === "uluslararasi-iliskiler") {
    for (const [button, quota, swings, wins, dummy] of [
      ["fon-bes", "5", "2", "4 / 8", "Yok"], ["fon-yedi", "7", "0", "2 / 8", "C"],
    ]) {
      await trial.locator("#" + button).click();
      assert.equal(await page.locator("#tab-vt").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#vtPreset").inputValue(), "custom");
      assert.equal(await page.locator("#vtWeights").inputValue(), "4, 3, 2");
      assert.equal(await page.locator("#vtQuota").inputValue(), quota);
      assert.equal(await page.locator("#vtRows tr").last().locator("td:nth-child(4)").innerText(), swings);
      assert.equal(await page.locator("#vtWin").innerText(), wins);
      assert.equal(await page.locator("#vtDummy").innerText(), dummy);
      assert.ok(await page.locator("#vtCaption").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "karsilastirmali-dinler-tarihi") {
    for (const [year, finding] of [["625", /aralığın içinde/], ["652", /parşömen yazımdan önce saklanmış olabilir/]]) {
      await trial.locator(`[data-yazim-yili="${year}"]`).click();
      assert.equal(await page.locator("#tab-metin").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#rcMs").inputValue(), "birmingham");
      assert.equal(await page.locator("#rcYear").inputValue(), year);
      assert.match(await page.locator("#rcStatus").innerText(), finding);
      assert.ok(await page.locator("#rcYear").evaluate(el => el === document.activeElement));
    }
    await comparison.getByRole("button", { name: "Yanıtımı düzenle" }).click();
    await form.locator("[name=etiket]").selectOption("metin");
    await submit.click();
    assert.match(await comparison.innerText(), /İlk yazıya geçiriliş için hangi ek kanıtı arardın/);
  }
  if (item.page === "mercek-isinlari") {
    await page.locator("#tab-iki").click();
    for (const [distance, imageDistance, imageHeight] of [["15", "+30.00 cm", "−6.00 cm"], ["30", "+15.00 cm", "−1.50 cm"]]) {
      await trial.locator(`[data-perde-konumu="${distance}"]`).click();
      assert.equal(await page.locator("#tab-tek").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#aSo").inputValue(), distance);
      assert.equal(await page.locator("#aF").inputValue(), "10");
      assert.equal(await page.locator("#aSiM").innerText(), imageDistance);
      assert.equal(await page.locator("#aHiM").innerText(), imageHeight);
      assert.equal(await page.locator("#aOrient").innerText(), "ters");
      assert.ok(await page.locator("#tek-mercek-olcumleri").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "genetik-caprazlama") {
    for (const target of ["aPq", "aCarOut"]) {
      await trial.locator(`[data-bezelye-hedef="${target}"]`).click();
      assert.equal(await page.locator("#tab-mendel").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#aData").inputValue(), "m1");
      assert.equal(await page.locator("#aGenes").inputValue(), "1");
      assert.equal(await page.locator("#aP1g1").inputValue(), "1");
      assert.equal(await page.locator("#aP2g1").inputValue(), "1");
      assert.equal(await page.locator("#aPq tbody td").count(), 4);
      assert.match(await page.locator("#aCarOut").innerText(), /372\/565/);
      assert.ok(await page.locator("#" + target).evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "isletme-bilimi-ve-yonetim") {
    await trial.locator("#veresiye-defteri-ac").click();
    assert.equal(await page.locator("#tab-books").getAttribute("aria-selected"), "true");
    const rows = page.locator("#veresiye-satirlari tr");
    assert.deepEqual(await rows.evaluateAll(rows => rows.map(row => Array.from(row.cells, cell => cell.innerText))), [
      ["Cuma", "Ticari alacaklar", "Satışlar", "1.000 TL"],
      ["Cuma", "Satılan malın maliyeti", "Stoklar", "600 TL"],
      ["Pazartesi", "Kasa", "Ticari alacaklar", "1.000 TL"],
    ]);
    assert.ok(await page.locator("#veresiye-yevmiye").evaluate(el => el === document.activeElement));
  }
  if (item.page === "etimoloji-ve-dil-aileleri") {
    for (const [button, filter, query, words] of [
      ["unlu-iki-kayit", "prothesis", "", ["istasyon", "iskele"]],
      ["unlu-insan-kaydi", "", "insan", ["insan"]],
    ]) {
      await trial.locator("#" + button).click();
      assert.equal(await page.locator("#tab-layers").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#wdAdapt").inputValue(), filter);
      assert.equal(await page.locator("#wdSearch").inputValue(), query);
      assert.deepEqual(await page.locator("#wdList .et-word b").allTextContents(), words);
      assert.ok(await page.locator("#wdListTitle").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "termodinamik") {
    for (const [choice, hot, cold, work] of [["a", "600", "300", 500], ["b", "800", "500", 375]]) {
      await trial.locator(`[data-carnot-makinesi="${choice}"]`).click();
      assert.equal(await page.locator("#cycleSelect").inputValue(), "carnot");
      assert.equal(await page.locator("#thRange").inputValue(), hot);
      assert.equal(await page.locator("#tcRange").inputValue(), cold);
      assert.equal(await page.locator("#stepRows tr").count(), 4);
      const netWork = parseFloat(await page.locator("#wNetDisplay").innerText());
      const heatIn = parseFloat(await page.locator("#qInDisplay").innerText());
      assert.equal(Math.round(1000 * netWork / heatIn), work);
      assert.ok(await page.locator("#cycleTitle").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "bilgisayar-sistemleri-ve-mimarisi") {
    for (const [size, counts] of [["128", "128 · 96 · 32"], ["256", "128 · 112 · 16"]]) {
      await trial.locator(`[data-simge-onbellegi="${size}"]`).click();
      assert.equal(await page.locator("#tab-cache").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#cSize").inputValue(), size);
      const step = page.locator("#cStep");
      assert.equal(await step.inputValue(), "128");
      assert.ok(await step.evaluate(el => el === document.activeElement));
      assert.equal(await page.locator("#cCounts").innerText(), counts);
      await step.evaluate(el => { el.value = "64"; el.dispatchEvent(new Event("input", { bubbles: true })); });
      assert.equal(await page.locator("#cCounts").innerText(), "64 · 48 · 16");
    }
  }
  if (item.page === "psikometri-ve-olcme") {
    for (const [level, probabilities] of [["0", /^%50,0 · %50,0/], ["0.5", /^%62,2 · %73,1/]]) {
      await trial.locator(`[data-madde-duzeyi="${level}"]`).click();
      assert.equal(await page.locator("#tab-mt").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#mtModel").inputValue(), "2pl");
      assert.equal(await page.locator("#mtTheta").inputValue(), level);
      assert.match(await page.locator("#mtP").innerText(), probabilities);
      if (level === "0") assert.match(await page.locator("#mtI").innerText(), /^0,250 · 1,000/);
      assert.ok(await page.locator("#madde-olcumleri").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "toplum-sozlesmesi-ve-siyaset-felsefesi") {
    await trial.locator("#su-karari-kayitlari summary").press("Enter");
    const records = trial.locator("#su-karari-kayitlari[open]");
    assert.match(await records.innerText(), /Haftada iki akşam/);
    assert.match(await records.innerText(), /yazılı gerekçe istendi/);
    for (const [writer, work] of [["rousseau", /Toplum Sözleşmesi/], ["montesquieu", /Kanunların Ruhu/]]) {
      await trial.locator(`[data-su-sav="${writer}"]`).click();
      assert.equal(await page.locator("#arguman-sec").inputValue(), writer);
      const passage = page.locator("#su-sav-metni");
      assert.match(await passage.innerText(), work);
      assert.ok(await passage.evaluate(el => el === document.activeElement));
    }
    await comparison.getByRole("button", { name: "Yanıtımı düzenle" }).click();
    await form.locator("[name=olcut]").selectOption("birlikte");
    await submit.click();
    assert.match(await comparison.innerText(), /İki kaydı yan yana istedin/);
  }
  if (item.page === "elektrik-devresi-simulasyonu") {
    for (const [count, current, voltage, power] of [
      ["1", "400.0 mA", "4.000 V", "1.60 W"], ["2", "600.0 mA", "3.000 V", "900 mW"],
    ]) {
      await trial.locator(`[data-lamba-sayisi="${count}"]`).click();
      assert.equal(await page.locator("#topoSelect").inputValue(), "paralel");
      assert.equal(await page.locator("#countSelect").inputValue(), count);
      assert.equal(await page.locator("#iMeas").innerText(), current);
      assert.equal(await page.locator("#vTerm").innerText(), voltage);
      assert.equal(await page.locator('#elBody tr[data-el="R1"] td:nth-child(5)').innerText(), power);
      assert.ok(await page.locator("#elTitle").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "kuyruk-kurami-ve-benzetim") {
    for (const [branch, arrival, service, mean, theory] of [
      ["kavak", "6", "9", "13,69 dk", "13,33 dk"], ["cinar", "12", "18", "6,84 dk", "6,67 dk"],
    ]) {
      await trial.locator(`[data-yazici-subesi="${branch}"]`).click();
      assert.equal(await page.locator("#kuyruk-arrival").inputValue(), arrival);
      assert.equal(await page.locator("#kuyruk-service").inputValue(), service);
      assert.equal(await page.locator("#kuyruk-seed").inputValue(), "7");
      const readings = page.locator("#kuyruk-olcumleri");
      assert.equal(await readings.locator("dd").nth(1).innerText(), mean);
      assert.equal(await readings.locator("dd").nth(2).innerText(), theory);
      assert.equal(await readings.locator("dd").nth(5).innerText(), "1,33 kişi");
      assert.ok(await readings.evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "renk-teorisi") {
    for (const [line, color, luminance, gray] of [
      ["a", "#FF0000", "0,2126", "127 (#7F7F7F)"],
      ["b", "#009400", "0,211798", "127 (#7F7F7F)"],
      ["c", "#0000FF", "0,0722", "76 (#4C4C4C)"],
    ]) {
      await trial.locator(`[data-harita-hatti="${line}"]`).click();
      assert.equal(await page.locator("#tab-picker").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#colorMode").inputValue(), "rgb");
      assert.equal(await page.locator("#colorHex").innerText(), color);
      assert.equal(await page.locator("#colorY").innerText(), luminance);
      assert.equal(await page.locator("#colorGrayValue").innerText(), gray);
      assert.ok(await page.locator("#gri-okumasi").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "mantik-ve-argumantasyon") {
    for (const [week, common, checked] of [["ilk", "Yanlış", "false"], ["ikinci", "Doğru", "true"]]) {
      await trial.locator(`[data-okuma-haftasi="${week}"]`).click();
      assert.equal(await page.locator("#tab-gecerlilik").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#qSentence").inputValue(), "0");
      assert.equal(await page.locator("#qR0 em").innerText(), "Doğru");
      assert.equal(await page.locator("#qR1 em").innerText(), common);
      const changed = page.locator("#qc21");
      assert.equal(await changed.getAttribute("aria-pressed"), checked);
      assert.ok(await changed.evaluate(el => el === document.activeElement));
      await changed.press("Space");
      assert.equal(await page.locator("#qR1 em").innerText(), checked === "true" ? "Yanlış" : "Doğru");
    }
    await comparison.getByRole("button", { name: "Yanıtımı düzenle" }).click();
    await form.locator("[name=sonuc]").selectOption("olanaksiz");
    await submit.click();
    assert.match(await comparison.innerText(), /İkinci haftada üç listenin hepsinde K2 var/);
  }
  if (item.page === "cizge-teorisi") {
    const weeks = await comparison.locator("dl").last().locator("dd").allTextContents();
    for (const [index, clashes] of ["AB BC CD DE EF FA", "AB BC CA DE EF FD"].entries()) {
      const slots = Array.from(weeks[index].matchAll(/\d+\. saat \(([A-F, ]+)\)/g), match => match[1].split(", "));
      assert.equal(slots.length, index + 2);
      assert.deepEqual(slots.flat().sort(), [..."ABCDEF"]);
      for (const [a, b] of clashes.split(" ")) assert.ok(slots.every(slot => !(slot.includes(a) && slot.includes(b))));
    }
    for (const [preset, chi, bip] of [["club-ring", "2", "Evet"], ["club-triangles", "3", "Hayır"]]) {
      await trial.locator('[data-kulup-cizgesi="' + preset + '"]').click();
      assert.equal(await page.locator("#tab-color").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#edPreset").inputValue(), preset);
      assert.equal(await page.locator("#colShow").inputValue(), "exact");
      assert.equal(await page.locator("#colChi").innerText(), chi);
      assert.equal(await page.locator("#colBip").innerText(), bip);
      assert.equal(await page.locator("#colConflict").innerText(), "0 kenar");
      assert.ok(await page.locator("#colStatus").evaluate(el => el === document.activeElement));
    }
    for (const [edge, chi] of [["A–C", "3"], ["D–F", "2"]]) {
      const option = page.locator("#edEdge option").filter({ hasText: edge });
      await page.locator("#edEdge").selectOption(await option.getAttribute("value"));
      await page.locator("#edDelEdge").press("Enter");
      assert.equal(await page.locator("#colChi").innerText(), chi);
    }
  }
  if (item.page === "akiskanlar-mekanigi") {
    for (const [position, rise, dp] of [["yatay", "0", "7.767 kPa"], ["yuksek", "0.3", "10.71 kPa"]]) {
      await trial.locator('[data-bogaz-konumu="' + position + '"]').click();
      assert.equal(await page.locator("#tab-venturi").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#vRise").inputValue(), rise);
      assert.equal(await page.locator("#vDP").innerText(), dp);
      assert.equal(await page.locator("#vDhTh").innerText(), "79.32 cm");
      assert.ok(await page.locator("#vTable").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "tarihsel-veri-ve-haritalar") {
    await trial.locator("#iki-halka-haritada").click();
    assert.equal(await page.locator("#tab-snow").getAttribute("aria-selected"), "true");
    assert.equal(await page.locator("#snowR1").innerText(), "227");
    assert.match(await page.locator("#snowR1E").innerText(), /200 m içinde 510/);
    assert.match(await page.locator("#snowBands").innerText(), /dış halkada 283 kayıt/);
    assert.ok(await page.locator("#snowMap").evaluate(el => el === document.activeElement));
  }
  if (item.page === "uslup-istatistigi-ve-yazar-tanima") {
    await trial.locator("#imzasiz-parcayi-ac").click();
    assert.equal(await page.locator("#tab-t").getAttribute("aria-selected"), "true");
    for (const [id, value] of [["tSeed", "14"], ["tN", "100"], ["tKind", "word"], ["tDist", "cosine"], ["tChunk", "0"], ["tG3", "X"]]) {
      assert.equal(await page.locator("#" + id).inputValue(), value);
    }
    const result = page.locator("#tR3");
    assert.match(await result.innerText(), /Gerçek: Ahmet Rasim/);
    assert.match(await result.innerText(), /Yöntem: Ömer Seyfettin/);
    assert.ok(await result.evaluate(el => el === document.activeElement));
  }
  if (item.page === "oyun-kurami") {
    for (const [mode, pair, reward] of [["manual", "(Bekle, Bekle)", "2"], ["template", "(Yayımla, Yayımla)", "4"]]) {
      await trial.locator('[data-katalog-oyunu="' + mode + '"]').press("Enter");
      assert.equal(await page.locator("#tab-ne").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#neGame").inputValue(), mode);
      assert.ok((await page.locator("#neBRres").innerText()).includes(pair));
      assert.ok((await page.locator("#neBrute").innerText()).includes(pair));
      assert.equal(await page.locator("#neA00").inputValue(), reward);
      assert.equal(await page.locator("#neB00").inputValue(), reward);
      assert.ok(await page.locator("#neStatus").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "depremler-ve-sismik-dalgalar") {
    for (const [rock, bulk, shear, velocity, delay] of [["a", "50", "30", "3,332 km/s", "4,44 s"], ["b", "70", "15", "2,356 km/s", "8,79 s"]]) {
      await trial.locator('[data-kayac-kaydi="' + rock + '"]').press("Enter");
      assert.equal(await page.locator("#tab-waves").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#s1K").inputValue(), bulk);
      assert.equal(await page.locator("#s1Mu").inputValue(), shear);
      assert.equal(await page.locator("#s1VPme").innerText(), "5,771 km/s");
      assert.equal(await page.locator("#s1VSme").innerText(), velocity);
      assert.ok((await page.locator("#s1Status").innerText()).includes(delay));
      assert.ok(await page.locator("#s1Status").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "derleyici-ve-yorumlayicilar") {
    for (const [receipt, count] of [["rakam", "9 → 5 komut"], ["degisken", "9 → 7 komut"]]) {
      await trial.locator('[data-fis="' + receipt + '"]').press("Enter");
      assert.equal(await page.locator("#tab-gen").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#genView").inputValue(), "opt");
      assert.ok(await page.locator("#optFold").isChecked());
      assert.ok(!await page.locator("#optSimplify").isChecked());
      assert.ok(!await page.locator("#optDce").isChecked());
      assert.equal(await page.locator("#bcCount").innerText(), count);
      const bytecode = page.locator("#bcRows");
      assert.match(await bytecode.innerText(), receipt === "rakam" ? /PUSH 12/ : /LOAD tepsi[\s\S]*MUL/);
      assert.ok(await page.locator("#fis-komutlari").evaluate(el => el === document.activeElement));
      await page.locator("#genView").selectOption("raw");
      assert.match(await bytecode.innerText(), /MUL/);
    }
  }
  if (item.page === "anlati-yapisi-ve-edebiyat-cozumlemesi") {
    for (const [order, index] of [["anlati", 10], ["olay", 0]]) {
      await trial.locator('[data-yara-sirasi="' + order + '"]').press("Enter");
      assert.equal(await page.locator("#tab-order").getAttribute("aria-selected"), "true");
      const hunt = page.locator("#oList li").nth(index);
      assert.match(await hunt.innerText(), /Parnassos/);
      assert.ok(await hunt.evaluate(el => el === document.activeElement));
    }
    assert.equal(await page.locator("#oDisc").innerText(), "0 / 65");
    assert.equal(await page.locator("#oAna").innerText(), "6 parça (6 dış)");
  }
  if (item.page === "koch-kar-tanesi") {
    for (const [coast, step, pieces, total] of [["a", "2", "48", "16,0000"], ["b", "3", "64", "21,3333"]]) {
      await trial.locator('[data-kiyi="' + coast + '"]').press("Enter");
      assert.equal(await page.locator("#tab-ruler").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#curveN").inputValue(), step);
      assert.equal(await page.locator("#measureM").inputValue(), "3");
      assert.equal(await page.locator("#rulerCount").innerText(), pieces);
      assert.equal(await page.locator("#rulerMeasured").innerText(), total + " / " + total);
      assert.ok(await page.locator("#rulerStatus").evaluate(el => el === document.activeElement));
      await page.locator("#measureM").press("ArrowLeft");
      assert.equal(await page.locator("#rulerCount").innerText(), "16");
      assert.equal(await page.locator("#rulerMeasured").innerText(), "16,0000 / " + total);
    }
  }
  if (item.page === "kontrol-kurami") {
    for (const [mode, ki, error, theory] of [["p", "0", "0,3500", "0,3500"], ["pi", "0.8", "8,343 × 10⁻⁷", "0"]]) {
      await trial.locator('[data-pikap-ayari="' + mode + '"]').press("Enter");
      assert.equal(await page.locator("#tab-pd").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#pdPlant").inputValue(), "fopdt");
      assert.equal(await page.locator("#pdKi").inputValue(), ki);
      assert.equal(await page.locator("#pdEssPost").innerText(), error);
      assert.equal(await page.locator("#pdEssPostTh").innerText(), theory);
      assert.ok(await page.locator("#pikap-hata-olcumu").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "turkcenin-ses-yapisi") {
    for (const [root, form, syllables, intact] of [["burun", "burnu", "bur-nu", "burunu"], ["oyun", "oyunu", "o-yu-nu", "oyunu"]]) {
      await trial.locator('[data-hece-koku="' + root + '"]').press("Enter");
      assert.equal(await page.locator("#tab-engine").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#egWord").inputValue(), root);
      assert.equal(await page.locator("#egCase").inputValue(), "ACC");
      assert.equal(await page.locator("#egForm").innerText(), form);
      assert.equal(await page.locator("#egSyl").innerText(), syllables);
      const rule = page.locator("#rule-drop");
      assert.ok(await rule.evaluate(el => el === document.activeElement));
      assert.ok(await rule.isChecked());
      await rule.press("Space");
      assert.equal(await page.locator("#egForm").innerText(), intact);
    }
  }
  if (item.page === "spektroskopi-beer-lambert") {
    for (const [card, l1, l2, yellow, blue] of [["a", "430", "630", "0,117 / 0,120", "0,094 / 0,094"], ["b", "490", "690", "0,558 / 0,571", "0,764 / 0,766"]]) {
      await trial.locator('[data-filtre-karti="' + card + '"]').press("Enter");
      assert.equal(await page.locator("#tab-uv").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#mxL1").inputValue(), l1);
      assert.equal(await page.locator("#mxL2").inputValue(), l2);
      assert.equal(await page.locator("#mxSY").innerText(), yellow);
      assert.equal(await page.locator("#mxSB").innerText(), blue);
      assert.ok(await page.locator("#mxStatus").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "kalite-kontrol-ve-istatistiksel-surec-kontrolu") {
    for (const [order, tolerance, rejected] of [["genis", "0.8", "0 / 8"], ["dar", "0.35", "5 / 8"]]) {
      await trial.locator('[data-pul-siparisi="' + order + '"]').press("Enter");
      assert.equal(await page.locator("#kalite-shift").inputValue(), "0.4");
      assert.equal(await page.locator("#kalite-tolerance").inputValue(), tolerance);
      const results = page.locator("#kalite [data-result]");
      assert.equal(await results.nth(3).innerText(), "3 / 8");
      assert.equal(await results.nth(4).innerText(), rejected);
      const rows = page.locator("#kalite details[open] tbody tr");
      const customer = order === "genis" ? "Şartname içinde" : "Şartname dışı";
      assert.deepEqual(await rows.nth(12).locator("td").allTextContents(), ["10,43 mm", "Limit içinde", customer]);
      assert.deepEqual(await rows.nth(14).locator("td").allTextContents(), ["10,54 mm", "Sinyal", customer]);
      assert.deepEqual(await rows.nth(19).locator("td").allTextContents(), ["10,35 mm", "Limit içinde", "Şartname içinde"]);
      assert.ok(await rows.nth(12).evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "yapi-fizigi") {
    for (const [state, opening, reduction, share] of [["iki", "1", "19,96 dB", "% 99,02"], ["tek", "0.5", "22,92 dB", "% 98,05"], ["kapali", "0", "40 dB", "% 0"]]) {
      await trial.locator('[data-ses-durumu="' + state + '"]').press("Enter");
      const slider = page.locator("#ses-opening");
      assert.equal(await slider.inputValue(), opening);
      assert.ok(await slider.evaluate(el => el === document.activeElement));
      assert.deepEqual(await page.locator("#ses [data-result]").allInnerTexts(), [reduction, share]);
    }
  }
  if (item.page === "kuantum-hesaplama") {
    for (const [circuit, probability, observed] of [["a", "0,0000", "0"], ["b", "0,5000", "495"]]) {
      await trial.locator('[data-ara-olcum="' + circuit + '"]').press("Enter");
      assert.equal(await page.locator("#tab-circ").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#cxN").inputValue(), "2");
      assert.equal(await page.locator("#cxShots").inputValue(), "1000");
      const row = page.locator("#cxTable tr").nth(2).locator("td");
      assert.equal(await row.nth(2).innerText(), probability);
      assert.equal(await row.nth(3).innerText(), observed);
      assert.ok(await page.locator("#ara-olcum-tablosu").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "algi-psikolojisi") {
    for (const [view, revealed] of [["cevreli", "false"], ["yalin", "true"]]) {
      await trial.locator('[data-mozaik-gorunumu="' + view + '"]').press("Enter");
      assert.equal(await page.locator("#tab-il").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#ilKind").inputValue(), "eb");
      assert.equal(await page.locator("#adj").inputValue(), "100");
      assert.equal(await page.locator("#ilTruthD").innerText(), "iki daire de 52 birim çaplı");
      const reveal = page.locator("#ilReveal");
      assert.equal(await reveal.getAttribute("aria-pressed"), revealed);
      assert.ok(await reveal.evaluate(el => el === document.activeElement));
      await reveal.press("Enter");
      assert.notEqual(await reveal.getAttribute("aria-pressed"), revealed);
    }
  }
  if (item.page === "finans-matematigi") {
    for (const [plan, rate, periods, first, last] of [
      ["a", "12", "1", "1120 PB", "1404,93 PB"], ["b", "11.5", "12", "1121,26 PB", "1409,67 PB"],
    ]) {
      await trial.locator('[data-perde-plani="' + plan + '"]').press("Enter");
      assert.equal(await page.locator("#faiz-rate").inputValue(), rate);
      assert.equal(await page.locator("#faiz-periods").inputValue(), periods);
      assert.equal(await page.locator("#faiz-years").inputValue(), "3");
      const rows = page.locator("#faiz details[open] tbody tr");
      assert.equal(await rows.nth(1).locator("td").first().innerText(), first);
      assert.equal(await rows.nth(3).locator("td").first().innerText(), last);
      assert.ok(await rows.nth(1).evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "kristal-yapilar") {
    for (const [stack, material, note] of [["fcc", "cu", "üçüncü kabuk: 24 atom, oran 1.7321"], ["hcp", "hid", "üçüncü kabuk: 2 atom, oran 1.6330"]]) {
      await trial.locator('[data-istif="' + stack + '"]').press("Enter");
      assert.equal(await page.locator("#tab-hucre").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#aStruct").inputValue(), stack);
      assert.equal(await page.locator("#aMat").inputValue(), material);
      const neighbors = page.locator("#aNeigh");
      assert.ok(await neighbors.isChecked());
      assert.ok(await neighbors.evaluate(el => el === document.activeElement));
      await page.locator("#aD2Note").filter({ hasText: note }).waitFor();
    }
  }
  if (item.page === "isletim-sistemleri-ve-linux") {
    for (const [quantum, first, end, switches] of [["4", "10", "14 birim", "2"], ["1", "4", "23 birim", "11"]]) {
      await trial.locator('[data-cizim-dilimi="' + quantum + '"]').press("Enter");
      assert.equal(await page.locator("#tab-cpu").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#cpuAlgo").inputValue(), "rr");
      assert.equal(await page.locator("#cpuCs").inputValue(), "1");
      assert.equal(await page.locator("#cpuQ").inputValue(), quantum);
      assert.ok(await page.locator("#cpuQ").evaluate(el => el === document.activeElement));
      assert.equal(await page.locator("#cpuRows tr").nth(2).locator("td").nth(2).innerText(), first);
      assert.equal(await page.locator("#cpuEnd").innerText(), end);
      assert.equal(await page.locator("#cpuSwitches").innerText(), switches);
    }
  }
  if (item.page === "metinlerarasilik-ve-uyarlama") {
    for (const [version, marked] of [["oyku", "Onun dönüp dönmeyeceğini öğrenmekten korkuyordum."], ["film", "Koridorda ayak sesi duyulur. Elini çeker."]]) {
      await trial.locator('[data-mektup-taslagi="' + version + '"]').press("Enter");
      assert.equal(await page.locator("#yaklasim-sec").inputValue(), "mektup-" + version);
      assert.equal(await page.locator("#okuma-metni mark").innerText(), marked);
      assert.ok(await page.locator("#okuma-metni").evaluate(el => el === document.activeElement));
    }
  }
  if (item.page === "zemin-mekanigi") {
    await trial.locator("[data-drenaj-karsilastir]").press("Enter");
    assert.equal(await page.locator("#oturma-load").inputValue(), "40");
    assert.equal(await page.locator("#oturma-day").inputValue(), "60");
    const day = page.locator("#oturma details[open] tbody tr").last();
    assert.deepEqual(await day.locator("th, td").allTextContents(), ["60", "24,72 mm", "49,06 mm", "80 mm"]);
    assert.ok(await day.evaluate(el => el === document.activeElement));
  }
  if (item.page === "belgesel-ve-deneysel-sinema") {
    await trial.locator("[data-iskele-kaydi]").press("Enter");
    assert.equal(await page.locator("#sinema-sec").inputValue(), "dusunumsellik");
    const shots = page.locator("#plan-dizisi");
    assert.match(await shots.locator("li").nth(1).innerText(), /vapura biner/);
    assert.match(await shots.locator("li").last().innerText(), /06\.10.*08\.10/);
    assert.ok(await shots.evaluate(el => el === document.activeElement));
  }
  if (item.page === "bilimsel-yontem-olcme-ve-belirsizlik") {
    for (const [series, averageError] of [["ham", "+0,8626 mm"], ["kalibre", "+0,0465 mm"]]) {
      await trial.locator('[data-olcum-serisi="' + series + '"]').press("Enter");
      assert.equal(await page.locator("#tab-sys").getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#syB").inputValue(), "0.8");
      assert.equal(await page.locator("#syS").inputValue(), "1");
      assert.equal(await page.locator("#syNoise").inputValue(), "0.5");
      assert.equal(await page.locator("#sySeed").inputValue(), "1");
      assert.equal(await page.locator("#syN").innerText(), "100");
      const error = page.locator("#syErr");
      assert.equal(await error.innerText(), averageError);
      assert.ok(await error.evaluate(el => el === document.activeElement));
      assert.equal(await page.locator("#syCalStats").isVisible(), series === "kalibre");
    }
    assert.equal(await page.locator("#syCr").innerText(), "−0,0160 mm");
  }
  if (item.page === "sosyal-psikoloji") {
    for (const [task, spoken, privateVote] of [["clear", ["14", "% 35"], ["6", "% 15"]], ["ambiguous", ["24", "% 60"], ["16", "% 40"]]]) {
      await trial.locator('[data-cizgi-gorevi="' + task + '"]').press("Enter");
      assert.equal(await page.locator("#uyma-task").inputValue(), task);
      const table = page.locator("#uyma details[open]");
      const rows = table.locator("tbody tr");
      assert.deepEqual(await rows.first().locator("td").allTextContents(), [spoken[0], "40", spoken[1]]);
      assert.deepEqual(await rows.last().locator("td").allTextContents(), [privateVote[0], "40", privateVote[1]]);
      assert.ok(await table.locator("summary").evaluate(el => el === document.activeElement));
    }
  }
}

async function checkUnavailableStorage(page) {
  const item = workshops.find(item => item.page === "siir-cozumleme");
  await page.goto(new URL(item.page + ".html", base).href);
  const trial = page.locator("#" + item.id);
  const form = trial.locator("form");
  await page.evaluate(() => localStorage.setItem("acelya-atolye-v1:siir-cozumleme:dize-sonu-atolyesi", "{"));
  await page.reload();
  await form.waitFor();
  assert.ok(await trial.locator(".workshop-comparison").isHidden());
  await page.addInitScript(() => {
    Storage.prototype.getItem = Storage.prototype.setItem = () => { throw new DOMException("Depolama kapalı", "SecurityError"); };
  });
  await page.reload();
  await setAnswers(form, item.answers);
  await form.locator("button[type=submit]").click();
  assert.ok(await trial.locator(".workshop-comparison").isVisible());
  assert.match(await trial.getByRole("status").innerText(), /izin vermiyor/);
}

const browser = await chromium.launch();
try {
  for (const viewport of [{width: 360, height: 740}, {width: 1280, height: 800}]) {
    const context = await browser.newContext({viewport, locale: "tr-TR", reducedMotion: "reduce", serviceWorkers: "block"});
    // Gerçek sayfaları aynı kökenden sun; dış fontlar ve ağ erişimi testin sonucunu değiştirmesin.
    if (baseArg === -1) await context.route("**/*", async route => {
      const url = new URL(route.request().url());
      if (url.origin !== base.origin) return route.abort();
      const path = resolve(root, "." + decodeURIComponent(url.pathname));
      if (!path.startsWith(root + sep)) return route.fulfill({status: 403, body: ""});
      try { await route.fulfill({path}); }
      catch (error) {
        if (error.code !== "ENOENT") throw error;
        await route.fulfill({status: 404, body: ""});
      }
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const item of workshops) {
      await checkWorkshop(page, item);
      console.log(viewport.width + " px · " + item.page + " PASS");
    }
    if (viewport.width === 360) await checkUnavailableStorage(page);
    assert.deepEqual(errors, []);
    await context.close();
  }
  console.log(workshops.length + " atölye, 2 ekran boyutu, yerel kayıt ve depolama kesintileri PASS");
} finally {
  await browser.close();
}
