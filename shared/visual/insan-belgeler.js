/* Atölye için üretilen iki tanık, aynı arşiv masasının üzerinde okunur. */
(() => {
  const records = [
    [
      "nusha-farklari-ve-elestirel-aygit",
      "Bir fiilin iki tanığı",
      "fiil",
      "Kıyı nüshası",
      "Akşam çeşmenin|başında onu|gördüm.",
      "Tepe nüshası",
      "Akşam çeşmenin|başında onu|duydum.",
      "gördüm",
      "duydum",
      "İlk fiili oku",
      "Kıyı nüshasında anlatıcı kendisini görgü tanığı olarak sunuyor.",
      "İkinci nüshayı aç",
      "Tepe nüshasının aynı yerinde duymak fiili var. Diğer sözcükler yerinde duruyor.",
      "İki okumayı sakla",
      "Aygıtta fiil ile nüsha adı birlikte verilir. Seçilen fiilin dayandığı tanık yeniden bulunabilir.",
    ],
    [
      "satir-atlama-ve-goz-yanilmasi",
      "Göz hangi satıra döndü?",
      "atlama",
      "Uzun tanık",
      "Hanı geçtik.|Çayı geçtik.|Kaleye vardık.",
      "Kısa tanık",
      "Hanı geçtik.|Kaleye vardık.",
      "Çayı geçtik.",
      "Kaleye vardık.",
      "Benzer sonları bul",
      "İlk iki satır aynı fiille biter. Kopyacının gözünün dönebileceği iki ayrı yer vardır.",
      "Okuma izini takip et",
      "İz ilk satırın sonundan üçüncü satırın başına sıçrayınca çay geçişi kaybolur.",
      "Varsayımı sınırla",
      "Bu sıçrama kısa tanığı üretebilir. İki tanığı görmek tek başına kopyacının niyetini açıklamaz.",
    ],
    [
      "hasarli-metinde-tamamlama",
      "Yırtığın iki kenarı",
      "yirtik",
      "Korunan metin",
      "İki çuval|            |ambara girdi.",
      "Editörün önerisi",
      "İki çuval|[arpa?]|ambara girdi.",
      "İki çuval",
      "[arpa?]",
      "Kalan izi ayır",
      "Solda miktar, sağda varış yeri korunmuş. Aradaki mal adı kaybolmuş.",
      "Öneriyi boşluğa taşı",
      "Arpa sözcüğü hasarlı yere oturuyor. Ayraçlar onun editörce eklendiğini gösteriyor.",
      "Eksik kanıtı gör",
      "Benzer teslim listesi öneriyi destekleyebilir. Yırtık yerde görünür harf sayısı yine sıfırdır.",
    ],
    [
      "kisaltmalarin-acilimi",
      "İki harften para birimine",
      "bag",
      "Kayıt 7",
      "Hasan|12 kr.",
      "Komşu hesap",
      "Ödenen kuruş|Hasan 12 kr.|Elif 8 kuruş",
      "kr.",
      "kuruş",
      "İşareti kopyala",
      "Kayıtta miktarın yanında iki harf ve bir nokta duruyor.",
      "Komşu sütunu getir",
      "İkinci belgenin başlığı ve Elif satırındaki açık yazım aynı para birimine işaret eder.",
      "Açılımı gerekçelendir",
      "Tutar, sütun başlığı ve komşu yazım birlikte düşünüldüğünde kuruş okumasının dayanağı görülebilir.",
    ],
    [
      "yazar-duzeltmeleri-ve-taslaklar",
      "Çizginin altındaki fiil",
      "redaksiyon",
      "İlk taslak",
      "Kapının önünde|bekledim.",
      "Çalışma kâğıdı",
      "duraksadım.|Kapının önünde|bekledim.",
      "bekledim",
      "duraksadım",
      "Önceki eylemi oku",
      "İlk kâğıtta bekleme süresi açık bırakılmıştır.",
      "Kalemin hareketini izle",
      "Çizgi bekledim fiilini keser. Yeni fiil satırın üstüne girer.",
      "Kararı tart",
      "Duraksama kısa bir tereddüdü düşündürür. Çizilmiş sözcük taslağın önceki kararını saklar.",
    ],
    [
      "diplomatik-ve-normallestirilmis-ceviriyazi",
      "Kapusu nasıl kapısı olur?",
      "fiil",
      "Kayda yakın aktarım",
      "Bugün mekteb|kapusu önünde|toplandık.",
      "Güncel yazım",
      "Bugün mektep|kapısı önünde|toplandık.",
      "kapusu",
      "kapısı",
      "Harfleri karşılaştır",
      "İlk tanıkta mekteb ve kapusu biçimleri okunur.",
      "Eş konumları çakıştır",
      "Güncel aktarımda iki sözcüğün yazımı değişir. Öteki kelimeler korunur.",
      "Soruyu seç",
      "Yazım tarihi araştırması eski harfleri, güncel okuma ise anlaşılır biçimi gerektirebilir.",
    ],
    [
      "kenar-notu-ve-ana-metin",
      "Yazın yanına düşülen güz",
      "kenar",
      "Ana satır",
      "Köprü o yaz|tamamlandı.",
      "Kenar notu",
      "o yaz|Hayır, güzde!",
      "yaz",
      "güzde",
      "Satırın mürekkebini izle",
      "Köprünün tamamlanışı ana metinde yaz mevsimine bağlanmış.",
      "Kenar işaretini izle",
      "Farklı renkteki düzeltme, o yaz ifadesinin hizasında duruyor.",
      "İki sesi ayır",
      "Kenar notunun yerini ve rengini aktarmak, iki mevsimi iki ayrı iddia olarak korur.",
    ],
    [
      "reddade-ve-yaprak-sirasi",
      "Sonraki yaprağın ilk sözü",
      "yaprak",
      "Yaprak sonu",
      "Çarşı boşaldı.| |Sonra",
      "Yaprak M",
      "Sonra yağmur|başladı.",
      "Sonra",
      "Sonra",
      "Alt köşeyi tara",
      "Metnin son satırının altında bağımsız bir Sonra sözcüğü bulunuyor.",
      "Yaprağı çevir",
      "M yaprağı aynı sözcükle başlar. K yaprağının ilk sözcüğü Derken'dir.",
      "Sırayı denetle",
      "Reddade M yaprağını destekler. Kâğıt yapısı ve devam eden cümle de bu eşleşmeyle karşılaştırılabilir.",
    ],
    [
      "siirde-satir-ve-dize-siniri",
      "Daralan sayfa, aynı dize",
      "dize",
      "Geniş sayfa",
      "Göl yavaşça uyandı|Kıyıda kamış sustu",
      "Dar sütun",
      "Göl yavaşça|uyandı|Kıyıda kamış sustu",
      "uyandı",
      "uyandı",
      "Dizeyi seslendir",
      "İlk görünümde gölün uyanışı tek baskı satırına sığar.",
      "Sütunu daralt",
      "Uyandı sözcüğü alta kayar. Dizideki kelimelerin sırası korunur.",
      "Sonu işaretle",
      "Satırın basımda kırıldığı yerle şiirin dize sınırı ayrı işaretlenince okuma yeniden kurulabilir.",
    ],
    [
      "ozel-adlarda-yazim-varyantlari",
      "Bir ada üç eşlikçi",
      "bag",
      "İlk sipariş",
      "Meryem|Yokuş Mahallesi|ciltçi",
      "İkinci sipariş",
      "Meriem|Yokuş Mahallesi|ciltçi",
      "Meryem",
      "Meriem",
      "Adı bul",
      "Birinci siparişte Meryem iki deste kâğıt istemiş.",
      "Mahalle ile işi eşle",
      "İkinci siparişte ad değişik yazılmış. Mahalle ve meslek iki kayıtta ortaktır.",
      "Açık olasılığı bırak",
      "Bu işaretler eşlemeyi güçlendirir. Aynı mahallede iki ciltçinin bulunma olasılığı ayrıca araştırılır.",
    ],
    [
      "arsiv-fonu-ve-koken",
      "Aynı mektubun iki yolu",
      "fon",
      "Belediye evrakı",
      "14 Mart|Gelen 18|Su taşları örttü.",
      "Değirmencinin sureti",
      "14 Mart|Giden 5|Belediyeye",
      "Gelen 18",
      "Giden 5",
      "Alıcıyı belirle",
      "Belediyede mektup gelen evrak dizisine girer.",
      "Suretin yolunu izle",
      "Gönderenin elinde kalan kopya onun giden evrakına kaydedilir.",
      "Kökeni koru",
      "Tarih ve içerik ortak olsa da sıra numaraları iki kurumun ayrı dosyalama işlemlerini kaydeder.",
    ],
    [
      "envanter-ve-hane-kaydi",
      "Kapı numarasıyla birleştir",
      "esya",
      "Eşya defteri",
      "Kapı 3 · 1 tencere|Kapı 4 · 2 tencere",
      "Hane defteri",
      "Kapı 3 · 3 kişi|Kapı 4 · 4 kişi",
      "Kapı 4",
      "Kapı 4",
      "Nesneleri say",
      "Eşya kaydı kapı başına bakır tencere sayısını verir.",
      "Aynı kapıyı bul",
      "Hane kaydında kişilerin sayısı yer alır. Kapı numarası iki sayfayı birleştirir.",
      "Çıkarımın sınırını gör",
      "Dört kişiye iki tencere kaydedilmiştir. Bu satırlar tencerelerin kim tarafından kullanıldığını göstermez.",
    ],
    [
      "dilekce-ve-imza-listesi",
      "İmzalar nerede toplandı?",
      "imzalar",
      "Dilekçe",
      "Meydan aydınlatılsın.|12 imza|80 hane",
      "Toplama notu",
      "Salı sabahı|Çarşı|İmza masası",
      "12 imza",
      "Çarşı",
      "İşaretleri say",
      "Dilekçede on iki imza bulunuyor. Sayfanın birimi imzadır.",
      "Masanın yerini gör",
      "Salı sabahı çarşıya uğrayanlar imza masasıyla karşılaşabilmiş.",
      "Temsili tart",
      "Seksen hane ile on iki imzanın birimleri farklıdır. Görüşünü bildirmeyenlerin ne düşündüğü açık kalır.",
    ],
    [
      "posta-damgasi-ve-mektup-tarihi",
      "Mektubun üç günü",
      "damga",
      "Mektup",
      "4 Mayıs|Akşam|Yarın uğrayacağım.",
      "Zarf",
      "Çıkış · 6 Mayıs|Varış · 8 Mayıs",
      "4 Mayıs",
      "8 Mayıs",
      "Kalemin tarihini oku",
      "Dört Mayıs metnin içinde yazan gündür.",
      "Zarfın izini sür",
      "Çıkış damgası altı Mayıs, varış damgası sekiz Mayıs taşır.",
      "Tarihleri sırala",
      "Yazma, postanın işlemesi ve şubeye varış üç ayrı olaydır. Mektubun okunma zamanı bu izlerden çıkmaz.",
    ],
    [
      "sozlu-tarihte-gorusmeci",
      "Sorunun açtığı anlatı",
      "ses",
      "İlk görüşme",
      "Kalabalık sizi|korkuttu mu?|Biraz tedirgindim.",
      "İkinci görüşme",
      "Nasıl hatırlıyorsunuz?|Önce fenerleri gördüm.|Sonra gürültü arttı.",
      "korkuttu",
      "fenerleri",
      "Sorunun yönünü dinle",
      "İlk görüşmeci duyguyu korku sözcüğüyle adlandırıyor.",
      "İkinci açılışı duy",
      "Açık soru anlatıcıya ilk ayrıntıyı seçme alanı bırakır.",
      "Tanıklığı bağlamla oku",
      "Işık ve gürültü ikinci anlatıda kendine yer bulur. İki kaydı soru cümleleriyle birlikte yorumla.",
    ],
    [
      "gazete-baskilari-ve-duzeltme",
      "Aynı günün iki baskısı",
      "redaksiyon",
      "Sabah baskısı",
      "5 Nisan · s. 2|Toplantı|saat dörtte.",
      "Akşam baskısı",
      "5 Nisan · s. 2|Düzeltme|saat beşte.",
      "dörtte",
      "beşte",
      "Sabah nüshasını aç",
      "Dördü duyuran haber erken baskıda yer alır.",
      "Düzeltmeyi yerleştir",
      "Akşam aynı sayfada beş bilgisi yayımlanmıştır.",
      "Kanıtı tarihle",
      "Baskı sırası duyurudaki değişimi gösterir. Toplantının başladığı an ayrı bir kayıtla sınanabilir.",
    ],
    [
      "ilanlarda-fiyat-ve-olcu",
      "Kumaşı metreye ayır",
      "bez",
      "Birinci ilan",
      "3 metre bez|18 kuruş|Peşin",
      "İkinci ilan",
      "2 metre bez|14 kuruş|Peşin",
      "18 kuruş",
      "14 kuruş",
      "Bezleri aç",
      "İlk rulo üç, ikinci rulo iki metrelik satışa karşılık geliyor.",
      "Eşit uzunluk kes",
      "Bir metrelik paylar için ilk fiyatı üçe, ikincisini ikiye böl.",
      "Birim fiyatı karşılaştır",
      "Aynı sınıftaki bezin metresi ilk ilanda altı, ikinci ilanda yedi kuruşa sunulmuş.",
    ],
    [
      "sefer-tarifesi-ve-seyir-defteri",
      "İskelenin iki saati",
      "saat",
      "Tarife",
      "Salı|Kuzey İskelesi|09.10",
      "Seyir defteri",
      "Salı|Halatlar alındı|09.22",
      "09.10",
      "09.22",
      "Tarifeyi oku",
      "Planlanan hareket saati dokuzu on geçedir.",
      "Defteri aç",
      "Mürettebat halatların alındığı saati dokuzu yirmi iki geçe yazmış.",
      "İki ibreyi karşılaştır",
      "Kalkış kaydı planın on iki dakika sonrasındadır. Aynı haftanın diğer seferleri için ayrıca kayıt gerekir.",
    ],
    [
      "muzede-nesne-biyografisi",
      "Tasın üzerindeki iki perçin",
      "tas",
      "Nesnenin yüzeyi",
      "Bakır tas|İki perçin|Aşınmış taban",
      "Müze fişi",
      "1972|Bağışla alındı|A. K.",
      "perçin",
      "1972",
      "Onarım izini bul",
      "Bakır tasın kenarındaki yama iki perçinle tutturulmuş.",
      "Kayıt fişini aç",
      "Müzenin 1972 tarihli kaydı bağış yoluyla alımı belgeliyor.",
      "İki zamanı ayır",
      "Onarım kullanıma dair izdir. Fişteki yıl tasın yapım yılını vermez.",
    ],
    [
      "tarihi-adres-ve-sokak-adi",
      "Sokak adı değişince",
      "harita",
      "Eski adres",
      "Çam Mahallesi|Değirmen Sokağı 6|Kemer Han yanı",
      "Karar",
      "Çam Mahallesi|Pınar Sokağı|Yeni sokak adı",
      "Değirmen",
      "Pınar",
      "Sabit işareti bul",
      "Adresin mahalle ve han bilgisi aynı yeri aramada iki dayanak sunar.",
      "Sokak levhasını değiştir",
      "Adlandırma kararında Değirmen Sokağı bundan böyle Pınar adını alır.",
      "Kapıyı denetle",
      "Sokak adını eşlemek mümkündür. Kapı numaralarının ayrıca değişip değişmediği planla kontrol edilir.",
    ],
  ];
  const ink = "#302b2a",
    sheet = "#f2dfb4",
    blue = "#244b69",
    wine = "#8e3e3c",
    olive = "#8f826b";
  function leaf(g, x, y, w, h, angle, head, lines, key, p, mode) {
    const c = g.ctx;
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.shadowColor = "#0009";
    c.shadowOffsetY = 8;
    c.shadowBlur = 10;
    g.rect(0, 0, w, h, sheet);
    c.shadowBlur = 0;
    c.shadowOffsetY = 0;
    g.rect(8, 8, w - 16, h - 16, null, "#a99470", 1);
    g.line(21, 48, w - 22, 48, olive, 1);
    for (let i = 0; i < 36; i++) {
      const a = (i * 67 + 11) % w,
        b = (i * 43 + 19) % h;
      g.line(a, b, a + 3, b + 1, "#a88d6125", 1);
    }
    g.text(22, 34, head, 19, wine);
    lines.split("|").forEach((line, i) => {
      const yy = 85 + i * 38;
      g.text(22, yy, line, 20, ink);
      const offset = line.indexOf(key);
      if (offset >= 0 && p > 0) {
        c.font = "20px sans-serif";
        const xx = 22 + c.measureText(line.slice(0, offset)).width;
        const ww = Math.min(w - xx - 12, c.measureText(key).width);
        g.line(xx, yy + 6, xx + ww * p, yy + 6, wine, 3);
      }
    });
    if (mode === "yirtik") {
      g.path(
        [
          [18, 95],
          [55, 91],
          [72, 98],
          [103, 89],
          [145, 95],
          [165, 110],
          [154, 125],
          [110, 121],
          [82, 132],
          [47, 122],
          [18, 128],
        ],
        "#9f795d",
        1,
        "#1e2933",
        true,
      );
    }
    if (mode === "redaksiyon" && p > 0) g.line(20, h - 36, 20 + 126 * p, h - 40, wine, 3);
    c.restore();
  }
  function stamp(g, x, y, r, label, ratio) {
    const c = g.ctx;
    c.save();
    c.globalAlpha = ratio;
    c.translate(x, y);
    c.rotate(-0.14);
    g.circle(0, 0, r, null, wine, 3);
    g.circle(0, 0, r - 5, null, wine, 1);
    g.text(0, 6, label, 17, wine, "center");
    c.restore();
  }
  function foot(g, mode, t, slug, keyA, keyB) {
    const x = 400,
      y = 338,
      a = g.phase(t, 0.18, 0.87),
      c = g.ctx,
      teal = "#66dbcc",
      gold = "#edc078";
    if (mode === "damga" || mode === "saat") {
      for (const [i, minute] of (mode === "saat" ? [10, 22] : [4, 6, 8]).entries()) {
        const xx = 260 + i * (mode === "saat" ? 270 : 140);
        g.circle(xx, y, 33, null, gold, 2);
        if (mode === "saat") {
          const angle = (minute * Math.PI) / 30 - Math.PI / 2;
          g.line(xx, y, xx + 24 * Math.cos(angle), y + 24 * Math.sin(angle), gold, 3);
          g.line(xx, y, xx - 14, y - 3, teal, 4);
        } else g.text(xx, y + 6, minute + " Mayıs", 15, gold, "center");
      }
    } else if (mode === "bez" || mode === "esya") {
      const n = mode === "bez" ? 5 : 3;
      for (let i = 0; i < n; i++) {
        const xx = 210 + i * 78;
        const ca = i < (mode === "bez" ? 3 : 1) ? teal : gold;
        if (mode === "bez") {
          g.rect(xx + (i - 2) * a * 7, y - 19, 64, 40, ca);
          for (let j = 0; j < 5; j++)
            g.line(
              xx + (i - 2) * a * 7 + j * 12,
              y - 19,
              xx + (i - 2) * a * 7 + j * 12,
              y + 21,
              "#244455",
              1,
            );
        } else {
          g.path(
            [
              [xx, y - 10],
              [xx + 54, y - 10],
              [xx + 45, y + 19],
              [xx + 9, y + 19],
            ],
            ca,
            3,
            null,
            true,
          );
          g.line(xx + 10, y - 15, xx + 44, y - 15, ca, 3);
        }
      }
    } else if (mode === "harita" || mode === "imzalar") {
      for (let i = 0; i < 26; i++) {
        const xx = 140 + (i % 13) * 40,
          yy = y - 30 + Math.floor(i / 13) * 32;
        g.rect(xx, yy, 23, 19, i < 12 && mode === "imzalar" ? gold : "#637e85");
      }
      g.line(132, y - 4, 664, y - 4, teal, 3);
      const xx = 150 + a * 448;
      g.circle(xx, y - 4, 6, gold);
    } else if (mode === "tas") {
      c.save();
      c.translate(400, y - 12);
      c.scale(1, 0.48);
      g.circle(0, 0, 65, "#bf794b", gold, 3);
      g.circle(0, 0, 48, "#694534", gold, 2);
      g.path(
        [
          [27, -52],
          [66, -27],
          [47, 19],
          [13, -1],
        ],
        ink,
        2,
        "#d5a776",
        true,
      );
      g.circle(27, -28, 4, ink);
      g.circle(50, -14, 4, ink);
      c.restore();
    } else if (mode === "ses") {
      for (let i = 0; i < 84; i++) {
        const xx = 122 + i * 6.6,
          hh = Math.abs(Math.sin(i * 2) * Math.cos(i * 0.13)) * (i < 38 ? 15 : 32);
        g.line(xx, y - hh, xx, y + hh, i / 84 <= t ? teal : "#496572", 3);
      }
      g.line(122 + 550 * t, y - 34, 122 + 550 * t, y + 34, gold, 2);
    } else if (slug === "nusha-farklari-ve-elestirel-aygit") {
      c.save();
      c.translate(251, y);
      c.beginPath();
      c.moveTo(-46, 0);
      c.quadraticCurveTo(0, -49, 46, 0);
      c.quadraticCurveTo(0, 41, -46, 0);
      c.fillStyle = "#dbc8a7";
      c.fill();
      g.circle(0, 0, 13, "#527d7d");
      g.circle(0, 0, 6, ink);
      c.restore();
      c.save();
      c.translate(537, y);
      c.beginPath();
      c.moveTo(-16, 18);
      c.bezierCurveTo(-38, -29, -3, -43, 18, -31);
      c.bezierCurveTo(48, -13, 6, 9, 4, 28);
      c.bezierCurveTo(-1, 42, -15, 39, -16, 18);
      c.strokeStyle = gold;
      c.lineWidth = 5;
      c.stroke();
      c.restore();
      g.line(313, y, 313 + 153 * a, y, teal, 2);
    } else if (slug === "diplomatik-ve-normallestirilmis-ceviriyazi") {
      for (const [j, word] of ["kapusu", "kapısı"].entries()) {
        for (let k = 0; k < word.length; k++) {
          const xx = 99 + j * 350 + 41 * k;
          g.rect(xx, y - 22, 34, 43, k === 3 || k === 5 ? (j ? gold : teal) : "#52616a");
          g.text(xx + 17, y + 8, word[k], 25, ink, "center");
        }
      }
    } else if (mode === "atlama") {
      for (let i = 0; i < 3; i++) {
        g.line(196, y - 25 + i * 23, 379, y - 25 + i * 23, i === 1 ? gold : teal, 4);
        if (i !== 1) g.line(498, y - 25 + (i * 23) / 2, 611, y - 25 + (i * 23) / 2, teal, 4);
      }
      const bx = 377 + 102 * a,
        by = y - 24 + 46 * a;
      g.path(
        [
          [377, y - 25],
          [402, y - 25],
          [bx, by],
        ],
        gold,
        2,
      );
      g.circle(bx, by, 6, gold);
    } else if (mode === "yirtik") {
      for (let k = 0; k < 2; k++) {
        let xx = 224 + k * 86;
        g.path(
          [
            [xx - 20, y - 28],
            [xx + 20, y - 28],
            [xx + 13, y - 16],
            [xx + 32, y + 21],
            [xx + 20, y + 31],
            [xx - 20, y + 31],
            [xx - 32, y + 21],
            [xx - 13, y - 16],
          ],
          gold,
          2,
          "#b1946b",
          true,
        );
        g.line(xx - 16, y - 15, xx + 15, y - 15, ink, 3);
      }
      g.text(546, y + 11, "[arpa?]", 31, teal, "center");
      g.line(463, y + 24, 463 + 152 * a, y + 24, teal, 2);
    } else if (slug === "kisaltmalarin-acilimi") {
      for (let i = 0; i < 12; i++) {
        const xx = 174 + (i % 6) * 29,
          yy = y + 10 - Math.floor(i / 6) * 28;
        g.circle(xx, yy, 13, "#b29765", gold, 2);
        g.circle(xx, yy, 8, null, "#786040", 1);
      }
      g.text(537, y + 9, a > 0.48 ? "12 kuruş" : "12 kr.", 27, a > 0.48 ? gold : teal, "center");
    } else if (slug === "ozel-adlarda-yazim-varyantlari") {
      for (let i = 0; i < 2; i++) {
        const xx = 223 + i * 340;
        g.rect(xx - 37, y - 30, 74, 58, "#7a6963", gold, 2);
        g.rect(xx - 29, y - 28, 3, 54, ink);
        g.path(
          [
            [xx + 12, y - 30],
            [xx + 23, y - 30],
            [xx + 23, y - 8],
            [xx + 18, y - 14],
            [xx + 12, y - 8],
          ],
          null,
          0,
          i ? teal : gold,
          true,
        );
      }
      g.line(276, y, 276 + 234 * a, y, teal, 3);
      g.text(398, y + 36, "Aynı mahalle  •  aynı meslek", 17, "#dccbb2", "center");
    } else if (slug === "gazete-baskilari-ve-duzeltme") {
      for (let i = 0; i < 2; i++) {
        const xx = 269 + i * 263,
          angle = ((4 + i) * Math.PI) / 6 - Math.PI / 2;
        g.circle(xx, y, 33, "#dfcfac", gold, 2);
        g.line(xx, y, xx, y - 25, ink, 2);
        g.line(xx, y, xx + 19 * Math.cos(angle), y + 19 * Math.sin(angle), ink, 3);
      }
    } else if (mode === "redaksiyon") {
      g.text(223, y + 8, keyA, 25, teal, "center");
      g.line(153, y, 153 + 139 * a, y, gold, 3);
      const xx = 427 + 87 * a;
      g.path(
        [
          [xx, y + 5],
          [xx + 28, y - 32],
          [xx + 35, y - 27],
          [xx + 7, y + 10],
          [xx - 1, y + 13],
        ],
        ink,
        1,
        gold,
        true,
      );
      g.text(610, y + 21, keyB, 23, gold, "center");
    } else if (mode === "fon") {
      for (let i = 0; i < 2; i++) {
        let xx = 212 + 330 * i;
        g.path(
          [
            [xx - 57, y + 22],
            [xx - 57, y - 22],
            [xx - 31, y - 22],
            [xx - 21, y - 31],
            [xx + 47, y - 31],
            [xx + 47, y + 22],
          ],
          gold,
          2,
          "#826f52",
          true,
        );
        g.rect(xx - 45, y - 12, 78, 27, "#dbcaac");
        g.text(xx - 5, y + 8, i ? "Giden 5" : "Gelen 18", 15, ink, "center");
      }
      g.line(276, y, 276 + 199 * a, y, teal, 3);
    } else if (mode === "dize") {
      for (let i = 0; i < 2; i++) {
        const xx = 189 + i * 332;
        g.line(xx, y - 19, xx + (i ? 88 : 166), y - 19, teal, 5);
        g.line(xx, y + 4, xx + 114, y + 4, gold, 5);
        if (i) g.line(xx, y + 27, xx + 83, y + 27, teal, 5);
      }
      g.text(396, y + 8, "↔", 28, "#dbcaac", "center");
    } else if (mode === "kenar") {
      g.rect(188, y - 25, 407, 56, "#dccbac");
      g.line(452, y - 24, 452, y + 30, wine, 1);
      g.line(206, y - 3, 411, y - 3, ink, 3);
      g.line(206, y + 12, 354, y + 12, ink, 3);
      g.text(512, y + 8, "güzde!", 21, wine, "center");
      g.path(
        [
          [417, y - 2],
          [437, y - 12],
          [452 + 19 * a, y - 12],
        ],
        wine,
        2,
      );
    } else if (mode === "yaprak") {
      for (let i = 0; i < 2; i++) {
        let xx = 232 + 268 * i - (i ? 26 * a : 0);
        g.rect(xx - 50, y - 31, 100, 64, "#daccaf", gold, 1);
        g.text(xx, y + (i ? -11 : 24), "Sonra", 17, wine, "center");
      }
      g.path(
        [
          [291, y + 20],
          [346, y + 20],
          [405, y - 14],
          [442 - 26 * a, y - 14],
        ],
        teal,
        2,
      );
    }
  }
  const leads = [
    "Bir tanıkta göz, diğerinde kulak. Aynı olay iki nüshada hangi bilgiye dönüşüyor?",
    "Kopyacı aynı fiille biten iki satıra bakıyor. Tek sıçramayla bir yer adı nasıl kaybolur?",
    "Bir teslim kaydının ortası yırtılmış. Çuval sayısından malın adına geçmek için hangi ek kanıt gerekir?",
    "Hesap defterindeki “kr.” işaretini komşu kayıttaki açık yazımla karşılaştır.",
    "Çalışma kâğıdına eklenen ikinci fiili izle. Karalanan sözcük metnin hangi eski durumunu saklıyor?",
    "Kök ve ek yazımındaki harfleri yan yana getir. Güncel aktarım kaynak metinde hangi izi değiştiriyor?",
    "Ana satırın yanına farklı bir ses gelip “Hayır, güzde!” yazıyor. Bu iki zamanı nasıl aktarırdın?",
    "Bir sayfanın dibindeki sözcük sonraki yaprağın başına işaret edebilir. İki yaprağı izle.",
    "Sayfa daralınca aynı sözcük alt satıra düşüyor. Dizenin sonu bundan nasıl ayırt edilir?",
    "İki kayıtta adı farklı yazılmış bir ciltçi var. Mahalle ile meslek bilgileri kimlik yorumunu ne kadar taşır?",
    "Aynı olayın mektubu iki kurumda farklı numaralar alıyor. Kurumdan dosyaya giden yolu izle.",
    "Kapı numaraları eşleşince hane ile envanter birleşiyor. Bir tencere kaç kişiyi temsil eder?",
    "On iki imza görüyoruz. Masanın nerede ve ne zaman kurulduğu bu sayının yorumunu nasıl değiştirir?",
    "Mektup yazılıyor, yola çıkıyor ve yerine ulaşıyor. Üç tarihlendirme aynı olaya mı ait?",
    "Aynı hatırayı önce yönlendirici, sonra açık uçlu soruyla dinle. Cevabın sözcükleri nasıl değişiyor?",
    "Gazetenin iki baskısında aynı toplantı için hangi saatler veriliyor? Sonradan gelen düzeltmenin izini sür.",
    "İki ilandaki bezin boyları ve fiyatları farklı. Aynı uzunluk başına bedeli nasıl çıkarırsın?",
    "Tarife ile halatın alındığı anı ayrı saatlerde izle. On iki dakikalık farkın dayanakları nerede?",
    "Bir tas üzerindeki tamir iziyle müzeye giriş tarihini karşılaştır. Nesnenin ömrünün hangi parçaları kayıtlı?",
    "Sokak adı değişiyor. Mahalle, kapı numarası ve komşu yapı eski adresin izini sürmeye nasıl yardım eder?",
  ];
  const scenes = {};
  for (const [i, r] of records.entries()) {
    const [
      slug,
      title,
      kind,
      left,
      linesA,
      right,
      linesB,
      keyA,
      keyB,
      stepA,
      bodyA,
      stepB,
      bodyB,
      stepC,
      bodyC,
    ] = r;
    scenes[slug] = {
      title,
      lead: leads[i],
      steps: [
        { title: stepA, text: bodyA },
        { title: stepB, text: bodyB },
        { title: stepC, text: bodyC },
      ],
      draw(g, t) {
        const q = g.phase(t, 0.18, 0.72),
          a = g.phase(t, 0, 0.33);
        leaf(g, 77, 62, 300, 207, -0.036, left, linesA, keyA, a, kind === "yirtik" ? kind : "");
        leaf(
          g,
          488 - 57 * q,
          112 - 58 * q,
          295,
          205,
          0.09 - 0.07 * q,
          right,
          linesB,
          keyB,
          g.phase(t, 0.45, 0.9),
          kind === "redaksiyon" && slug.startsWith("yazar") ? kind : "",
        );
        if (kind === "damga") stamp(g, 671, 204, 29, "POSTA", g.phase(t, 0.5, 0.78));
        if (kind === "fon") stamp(g, 634, 195, 32, "SURET", g.phase(t, 0.5, 0.8));
        if (kind === "atlama") {
          const k = g.phase(t, 0.14, 0.57);
          g.circle(101 + 144 * k, 144 + 75 * k, 7, "#a64040");
        }
        if (kind === "kenar") {
          g.path(
            [
              [310, 143],
              [352, 132],
              [383, 121],
              [421 + 59 * q, 119],
            ],
            "#a14847",
            2,
          );
        }
        foot(g, kind, t, slug, keyA, keyB);
      },
    };
  }
  window.AcelyaScenes.register(scenes);
})();
