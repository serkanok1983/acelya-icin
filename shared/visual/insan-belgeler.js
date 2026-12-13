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
      "Tepe nüshasında aynı yerde “duydum” yazıyor. Bu kez anlatıcının hangi duyusuna güveniyoruz?",
      "İki okumayı sakla",
      "Eleştirel aygıt, fiili alındığı nüshanın adıyla kaydeder. Kıyı için “gördüm”, Tepe için “duydum” yazarsan okur iki ayrı okumayı denetleyebilir.",
    ],
    [
      "satir-atlama-ve-goz-yanilmasi",
      "Göz hangi satıra döndü?",
      "atlama",
      "Uzun nüsha",
      "Hanı geçtik.|Çayı geçtik.|Kaleye vardık.",
      "Kısa nüsha",
      "Hanı geçtik.|Kaleye vardık.",
      "Çayı geçtik.",
      "Kaleye vardık.",
      "Benzer sonları bul",
      "İlk iki satır aynı fiille biter. Kopyacının gözünün dönebileceği iki ayrı yer vardır.",
      "Okuma izini takip et",
      "İz ilk satırın sonundan üçüncü satırın başına sıçrayınca çay geçişi kaybolur.",
      "Varsayımı sınırla",
      "Satırın atlanması daha kısa bir nüsha, yani kısa bir metin tanığı oluşturabilir. Farkı saptamak kopyacının niyetini bilmek için yeterli mi?",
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
      "“Bekledim” sözcüğü anlatıcının kapının önünde bir süre kaldığını söylüyor. Ne kadar beklediğini bilmiyoruz.",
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
      "Diplomatik aktarım, özgün belgenin yazım özelliklerini koruyan bir çevriyazıdır. Soldaki “mekteb” ve “kapusu” biçimlerine bak.",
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
      "Metnin son satırının altında tek başına “Sonra” yazıyor. Bir sonraki yaprağın ilk sözcüğüne işaret eden bu kayda reddade denir.",
      "Yaprağı çevir",
      "M yaprağının ilk satırında “Sonra yağmur başladı” yazıyor. İlk sözcüğü soldaki yaprağın altındaki işaretle karşılaştır.",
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
      "“Uyandı” sözcüğü alta kayıyor. Sözcüklerin sırası değişmiyor.",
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
      "Bir mektubun üç tarihi",
      "damga",
      "Mektup",
      "4 Mayıs|Akşam|Yarın uğrayacağım.",
      "Zarf",
      "Çıkış · 6 Mayıs|Varış · 8 Mayıs",
      "4 Mayıs",
      "8 Mayıs",
      "Kalemin tarihini oku",
      "Yazar mektuba 4 Mayıs tarihini atmış. Bu, zarfın postaya verildiği gün olmak zorunda mı?",
      "Zarfın izini sür",
      "Zarfın çıkış damgası 6 Mayıs’ı, varış damgası 8 Mayıs’ı gösteriyor. İki damganın arasındaki aralıkları say.",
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
      "Sabah baskısının ikinci sayfasında toplantının saat dörtte başlayacağı yazıyor.",
      "Düzeltmeyi yerleştir",
      "Akşam baskısında aynı sayfada bir düzeltme var. Yeni duyuruda toplantının saati beş olarak verilmiş.",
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
      "Salı günü Kuzey İskelesi için planlanan kalkış saati 09.10.",
      "Defteri aç",
      "Mürettebat, halatların alındığı saati 09.22 olarak kaydetmiş. Bu örnekte o anı kalkış kabul ediyoruz.",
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
    if (mode === "redaksiyon" && p > 0) g.line(20, 156, 20 + 96 * p, 151, wine, 3);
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
      const times = mode === "saat" ? [10, g.choice ? 5 : 22] : [4, 6, g.choice ? 10 : 8];
      if (mode === "damga") {
        const x = 331, stop = x + 78 * (times[2] - 6);
        g.line(175 + 33, y, x - 33, y, olive, 2);
        g.line(x + 33, y, stop - 33, y, olive, 2);
        for (let day = 7; day < times[2]; day++) {
          const tick = x + (day - 6) * 78;
          g.line(tick, y - 6, tick, y + 6, olive, 2);
        }
        g.circle(x + 33 + (stop - x - 66) * a, y, 5, teal);
        if (t > 0.78) g.text((x + stop) / 2, y - 15, (times[2] - 6) + " gün", 17, teal, "center");
      }
      for (const [i, minute] of times.entries()) {
        const xx = mode === "saat" ? 260 + i * 270 : 175 + (minute - 4) * 78;
        g.circle(xx, y, 33, null, gold, 2);
        if (mode === "saat") {
          const hand = 10 + (minute - 10) * a;
          const angle = (hand * Math.PI) / 30 - Math.PI / 2;
          if (i) {
            g.text(395, y + 6, a === 1 ? (g.choice ? "5 dk erken" : "12 dk geç") : "Kalkış", 19, teal, "center");
            c.beginPath();
            c.arc(xx, y, 39, -Math.PI / 6, angle, !!g.choice);
            c.strokeStyle = teal;
            c.lineWidth = 4;
            c.stroke();
          }
          g.line(xx, y, xx + 24 * Math.cos(angle), y + 24 * Math.sin(angle), gold, 3);
          g.line(xx, y, xx - 14 * Math.cos(hand * Math.PI / 360), y - 14 * Math.sin(hand * Math.PI / 360), teal, 4);
        } else g.text(xx, y + 6, minute + " Mayıs", 15, gold, "center");
      }
    } else if (mode === "bez" || mode === "esya") {
      const n = mode === "bez" ? (g.choice ? 7 : 5) : 3;
      for (let i = 0; i < n; i++) {
        const xx = (mode === "bez" && g.choice ? 113 : 210) + i * 78;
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
      if (mode === "esya" && g.choice) {
        g.line(375, y, 432, y, gold, 2);
        g.line(479, y, 526, y, gold, 2);
        g.line(446, y - 10, 464, y + 10, gold, 2);
        g.line(464, y - 10, 446, y + 10, gold, 2);
        g.text(602, y + 8, "Eski 4 / yeni 14", 19, gold, "center");
      }
    } else if (mode === "harita" || mode === "imzalar") {
      for (let i = 0; i < 26; i++) {
        const xx = 140 + (i % 13) * 40,
          yy = y - 30 + Math.floor(i / 13) * 32;
        g.rect(xx, yy, 23, 19, mode === "imzalar" && (g.choice ? i % 13 < 6 : i < 12) ? gold : "#637e85");
      }
      g.line(132, y - 4, 664, y - 4, teal, 3);
      const xx = 150 + a * 448;
      g.circle(xx, y - 4, 6, gold);
      if (g.choice && mode === "harita") {
        g.line(157, y + 50, 631, y + 50, gold, 3);
        g.text(656, y + 56, "Yeni yol", 16, gold);
      }
      if (g.choice && mode === "imzalar") {
        g.circle(220, y - 20, 15, null, teal, 2);
        g.circle(299, y + 11, 15, null, teal, 2);
        g.line(235, y - 19, 287, y + 6, teal, 2);
      }
    } else if (mode === "tas") {
      c.save();
      c.translate(g.choice ? 294 : 400, y - 12);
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
      if (g.choice) {
        g.rect(437, y - 40, 183, 75, "#d9c8ad", gold, 2);
        g.text(529, y - 13, "1956 · iki perçin", 17, ink, "center");
        g.line(452, y - 4, 603, y - 4, wine, 1);
        g.text(529, y + 20, "1972 · müzeye giriş", 16, ink, "center");
        g.line(363, y, 363 + 62 * a, y, teal, 2);
      }
    } else if (mode === "ses") {
      for (let i = 0; i < 84; i++) {
        const xx = 122 + i * 6.6,
          hh = Math.abs(Math.sin(i * 2) * Math.cos(i * 0.13)) * (i < 38 ? 15 : 32);
        g.line(xx, y - hh, xx, y + hh, i / 84 <= t ? teal : "#496572", 3);
      }
      g.line(122 + 550 * t, y - 34, 122 + 550 * t, y + 34, gold, 2);
      if (g.choice) {
        for (const xx of [133, 417]) {
          g.rect(xx, y + 35, 82, 9, gold);
          g.line(xx + 41, y + 35, xx + 41, y + 21, gold, 2);
        }
        g.text(400, y - 38, "İki soruda da korku sözcüğü", 16, gold, "center");
      }
    } else if (slug === "nusha-farklari-ve-elestirel-aygit") {
      const eye = (cx) => {
        c.save();
        c.translate(cx, y);
        c.beginPath();
        c.moveTo(-46, 0);
        c.quadraticCurveTo(0, -49, 46, 0);
        c.quadraticCurveTo(0, 41, -46, 0);
        c.fillStyle = "#dbc8a7";
        c.fill();
        g.circle(0, 0, 13, "#527d7d");
        g.circle(0, 0, 6, ink);
        c.restore();
      };
      eye(251);
      if (g.choice) eye(537);
      else {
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
      }
      g.line(313, y, 313 + 153 * a, y, teal, 2);
      g.text(135, y + 6, "Kıyı", 18, teal, "center");
      g.text(658, y + 6, "Tepe", 18, gold, "center");
      g.text(135, y + 32, keyA, 19, "#f2dfb4", "center");
      if (t > 0.53) g.text(658, y + 32, keyB, 19, "#f2dfb4", "center");
      if (t > 0.8) g.text(392, y - 12, keyA === keyB ? "aynı fiil" : "farklı fiil", 17, teal, "center");
    } else if (slug === "diplomatik-ve-normallestirilmis-ceviriyazi") {
      for (const [j, word] of ["kapusu", g.choice ? "kapusu" : "kapısı"].entries()) {
        for (let k = 0; k < word.length; k++) {
          const xx = 99 + j * 350 + 41 * k;
          const active = g.phase(t, k * 0.14, k * 0.14 + 0.23);
          const changed = j && !g.choice && (k === 3 || k === 5);
          g.rect(xx, y - 22, 34, 43, "#72808a");
          if (active) g.rect(xx, y + 21 - 43 * active, 34, 43 * active, changed ? gold : teal);
          if (changed && active === 1) g.line(xx, y + 28, xx + 34, y + 28, gold, 3);
          g.text(xx + 17, y + 8, word[k], 25, ink, "center");
        }
      }
    } else if (mode === "atlama") {
      for (let i = 0; i < 3; i++) {
        g.line(196, y - 25 + i * 23, 379, y - 25 + i * 23, i === 1 ? gold : teal, 4);
        if (g.choice || i !== 1) {
          const yy = y - 25 + (g.choice ? i * 23 : (i * 23) / 2);
          const enter = i === 0 ? 0 : g.choice && i === 2 ? 0.78 : 0.58;
          const amount = g.phase(t, enter, enter + 0.2);
          g.line(498, yy, 498 + 113 * amount, yy, i === 1 ? gold : teal, 4);
          if (amount === 1) g.text(636, yy + 6, ["Han", "Çay", "Kale"][i], 16, "#f2dfb4");
        }
      }
      const jump = g.phase(t, 0.2, 0.58);
      const bx = 402 + 93 * jump,
        by = y - 25 + (g.choice ? 23 : 46) * jump;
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
      if (g.choice) {
        g.rect(458, y - 29, 173, 57, "#ded0b5", gold, 2);
        g.text(545, y - 9, "Teslim alındı", 15, wine, "center");
        g.text(545, y + 16, "iki çuval arpa", 19, ink, "center");
      } else g.text(546, y + 11, "[arpa?]", 31, teal, "center");
      g.line(463, y + 24, 463 + 152 * a, y + 24, teal, 2);
    } else if (slug === "kisaltmalarin-acilimi") {
      for (let i = 0; i < 12; i++) {
        const xx = 174 + (i % 6) * 29,
          yy = y + 10 - Math.floor(i / 6) * 28;
        g.circle(xx, yy, 13, "#b29765", gold, 2);
        g.circle(xx, yy, 8, null, "#786040", 1);
      }
      if (g.choice) {
        for (const [i, n] of [12, 8, 5].entries()) {
          const yy = y - 24 + i * 24;
          g.line(457, yy + 5, 597, yy + 5, "#7d8c89");
          g.text(527, yy, n + " kr.", 18, gold, "center");
        }
      } else g.text(537, y + 9, a > 0.48 ? "12 kuruş" : "12 kr.", 27, a > 0.48 ? gold : teal, "center");
    } else if (slug === "ozel-adlarda-yazim-varyantlari") {
      for (let i = 0; i < 2; i++) {
        const xx = 223 + i * 340;
        if (g.choice && i) {
          g.circle(xx - 18, y + 14, 11, null, gold, 3);
          g.circle(xx + 15, y + 16, 11, null, gold, 3);
          g.line(xx - 11, y + 7, xx + 24, y - 30, teal, 4);
          g.line(xx + 9, y + 6, xx - 25, y - 30, teal, 4);
          g.circle(xx, y - 4, 4, gold);
          continue;
        }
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
      g.text(
        398,
        y + 36,
        g.choice ? "Aynı mahalle  •  iki ayrı meslek" : "Aynı mahalle  •  aynı meslek",
        17,
        "#dccbb2",
        "center",
      );
    } else if (slug === "gazete-baskilari-ve-duzeltme") {
      for (let i = 0; i < 2; i++) {
        const xx = 269 + i * 263,
          angle = ((4 + (g.choice ? 0 : i * a)) * Math.PI) / 6 - Math.PI / 2;
        if (i && a === 1) g.text(400, y + 6, g.choice ? "Aynı saat" : "1 saat fark", 18, teal, "center");
        g.circle(xx, y, 33, "#dfcfac", gold, 2);
        const m = i && !g.choice ? a * Math.PI * 2 : 0;
        g.line(xx, y, xx + 25 * Math.sin(m), y - 25 * Math.cos(m), ink, 2);
        g.line(xx, y, xx + 19 * Math.cos(angle), y + 19 * Math.sin(angle), ink, 3);
      }
    } else if (mode === "redaksiyon") {
      g.text(223, y + 8, keyA, 25, teal, "center");
      if (!g.choice) g.line(153, y, 153 + 139 * a, y, gold, 3);
      else g.rect(494, y - 29, 194, 55, "#d5c6a6", gold, 1);
      const xx = 427 + 87 * a;
      if (!g.choice)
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
      g.text(598, g.choice ? y + 8 : y + 21, keyB, 23, g.choice ? ink : gold, "center");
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
        g.text(xx - 5, y + 8, i ? (g.choice ? "Fihrist 18" : "Giden 5") : "Gelen 18", 15, ink, "center");
        if (i && g.choice) {
          for (let k = 0; k < 3; k++) g.rect(xx + 44, y - 22 + 12 * k, 10, 8, k % 2 ? gold : teal);
        }
      }
      g.line(276, y, 276 + 199 * a, y, teal, 3);
      g.circle(276 + 199 * a, y, 6, gold);
      g.text(379, y - 13, g.choice ? "18 = 18" : "18 ≠ 5", 19, teal, "center");
      if (t > 0.8) g.text(379, y + 27, g.choice ? "Tek kurum" : "İki kurum", 17, gold, "center");
    } else if (mode === "dize") {
      for (let i = 0; i < 2; i++) {
        const xx = 189 + i * 332;
        g.line(xx, y - 19, xx + (i ? 88 : 166), y - 19, teal, 5);
        g.line(xx, y + 4, xx + 114, y + 4, gold, 5);
        if (i) {
          g.line(xx, y + 27, xx + 83, y + 27, teal, 5);
          if (g.choice) {
            for (const [dy, w] of [
              [4, 114],
              [27, 83],
            ]) {
              g.circle(xx + w + 8, y + dy, 4, gold);
              g.line(xx + w + 12, y + dy - 3, xx + w + 12, y + dy + 7, gold, 2);
            }
          }
        }
      }
      g.text(396, y + 8, "↔", 28, "#dbcaac", "center");
    } else if (mode === "kenar") {
      g.rect(188, y - 25, 407, 56, "#dccbac");
      g.line(452, y - 24, 452, y + 30, wine, 1);
      g.line(206, y - 3, 411, y - 3, ink, 3);
      g.line(206, y + 12, 354, y + 12, ink, 3);
      if (g.choice) {
        g.rect(350, y - 18, 99, 30, "#dccbac");
        g.text(400, y + 1, "güzde", 21, wine, "center");
      } else g.text(512, y + 8, "güzde!", 21, wine, "center");
      if (!g.choice)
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
        g.text(xx, y + (i ? -11 : 24), i && g.choice ? "Önce" : "Sonra", 17, wine, "center");
      }
      g.path(
        [
          [291, y + 20],
          [346, y + 20],
          [405, y - 14],
          [g.choice ? 395 : 442 - 26 * a, y - 14],
        ],
        teal,
        2,
      );
      if (g.choice) {
        g.line(401, y - 25, 418, y - 8, gold, 3);
        g.line(418, y - 25, 401, y - 8, gold, 3);
      }
    }
  }
  const leads = [
    "Kıyı nüshasının son sözcüğünü Tepe nüshasının aynı yerindeki fiille karşılaştır. Anlatıcının bilgi kaynağı değişiyor mu?",
    "Kopyacı aynı fiille biten iki satıra bakıyor. Tek sıçramayla bir yer adı nasıl kaybolur?",
    "Bir teslim kaydının ortası yırtılmış. Çuval sayısından malın adına geçmek için hangi ek kanıt gerekir?",
    "Hesap defterindeki “kr.” işaretini komşu kayıttaki açık yazımla karşılaştır.",
    "Çalışma kâğıdına eklenen ikinci fiili izle. Karalanan sözcük metnin hangi eski durumunu saklıyor?",
    "Kök ve ek yazımındaki harfleri yan yana getir. Güncel aktarım kaynak metinde hangi izi değiştiriyor?",
    "Ana satırın yanına farklı bir ses gelip “Hayır, güzde!” yazıyor. Bu iki zamanı nasıl aktarırdın?",
    "Bir sayfanın dibindeki sözcük sonraki yaprağın başına işaret edebilir. İki yaprağı izle.",
    "Sayfa daralınca aynı sözcük alt satıra düşüyor. Dizenin sonu bundan nasıl ayırt edilir?",
    "İki kayıtta adı farklı yazılmış bir ciltçi var. Mahalle ile meslek bilgileri kimlik yorumunu ne kadar taşır?",
    "Solda belediyenin gelen evrakı var. Sağdaki kaydın numarasını ve kimde tutulduğunu kontrol et.",
    "Kapı numaraları eşleşince hane ile envanter birleşiyor. Bir tencere kaç kişiyi temsil eder?",
    "On iki imza görüyoruz. Masanın nerede ve ne zaman kurulduğu bu sayının yorumunu nasıl değiştirir?",
    "Mektup yazılıyor, yola çıkıyor ve yerine ulaşıyor. Üç tarihlendirme aynı olaya mı ait?",
    "Aynı hatırayı önce yönlendirici, sonra açık uçlu soruyla dinle. Cevabın sözcükleri nasıl değişiyor?",
    "Gazetenin iki baskısında aynı toplantı için hangi saatler veriliyor? Akşam sayfasında bir düzeltme olup olmadığını denetle.",
    "İki ilandaki bezin boyları ve fiyatları farklı. Aynı uzunluk başına bedeli nasıl çıkarırsın?",
    "Tarife ile halatın alındığı anı ayrı saatlerde izle. Defterdeki saat tarifenin önünde mi, gerisinde mi?",
    "Bir tas üzerindeki tamir iziyle müzeye giriş tarihini karşılaştır. Nesnenin ömrünün hangi parçaları kayıtlı?",
    "Sokak adı değişiyor. Mahalle, kapı numarası ve komşu yapı eski adresin izini sürmeye nasıl yardım eder?",
  ];
  // İkinci tanık değiştiğinde yalnız bu karşılaştırmaya ait kayıtlar masaya gelir.
  const alternatives = {
    "nusha-farklari-ve-elestirel-aygit": {
      label: "Tepe nüshasındaki fiil",
      options: ["duydum", "gördüm"],
      results: [
        "İki nüsha farklı duyulara dayanan tanıklıklar sunar.",
        "İki nüshada da görme fiili var. Bu sözcük için varyant kalmaz.",
      ],
      title: "Tepe nüshası",
      lines: "Akşam çeşmenin|başında onu|gördüm.",
      key: "gördüm",
      compare:
        "Tepe nüshasında bu kez “gördüm” yazıyor. Kıyı nüshasında aynı olayı bildiren fiilin altını izle.",
    },
    "satir-atlama-ve-goz-yanilmasi": {
      label: "Kopyacının dönüşü",
      options: ["Üçüncü satıra", "İkinci satıra"],
      results: [
        "İkinci satır atlanınca kısa kayıtta çay geçişi kaybolur.",
        "İkinci satıra dönüldüğünde çay geçişi yeni nüshada da yer alır.",
      ],
      title: "Tam kopya",
      lines: "Hanı geçtik.|Çayı geçtik.|Kaleye vardık.",
      key: "Çayı geçtik.",
      compare:
        "Kopyacının gözü birinci satır sonundan hemen sonraki satıra dönüyor. “Çayı geçtik” satırı iki yaprakta da kalıyor.",
    },
    "hasarli-metinde-tamamlama": {
      label: "Ek belgenin türü",
      options: ["Editörün önerisi", "Teslim makbuzu"],
      results: [
        "Köşeli ayraç içindeki arpa editörün varsayımıdır.",
        "Aynı teslimata ait makbuz arpa okumasına bağımsız dayanak sağlar. Yırtıktaki harfler yine okunamaz.",
      ],
      title: "Teslim makbuzu",
      lines: "İki çuval|arpa|teslim alındı.",
      key: "arpa",
      compare:
        "Yeni makbuzdaki çuval sayısını soldaki teslim kaydıyla eşleştir. Makbuzda yükün adı açıkça yazılmış.",
    },
    "kisaltmalarin-acilimi": {
      label: "Komşu hesap",
      options: ["Birim açık yazılmış", "Yalnız kısaltma"],
      results: [
        "Komşu kayıtta “kuruş” sözcüğü açılım için dayanak verir.",
        "Üç satırda da yalnız “kr.” görülür. Tekrarlanma işareti doğrular, para biriminin açılımını doğrulamaz.",
      ],
      title: "Komşu hesap",
      lines: "Hasan 12 kr.|Elif 8 kr.|Ayşe 5 kr.",
      key: "kr.",
      compare:
        "Hasan, Elif ve Ayşe satırlarında birim hep aynı iki harfle kısaltılmış. Açık birim adı aradığında ne buluyorsun?",
    },
    "yazar-duzeltmeleri-ve-taslaklar": {
      label: "Tanık olarak hangi yaprak?",
      options: ["Düzeltme yaprağı", "Temize çekilmiş nüsha"],
      results: [
        "Üstü çizilmiş bekledim fiili düzenlemenin sırasını gösterir.",
        "Temiz nüsha son fiili doğrular. Tek başına hangi sözcüğün çizildiğini göstermez.",
      ],
      title: "Temiz nüsha",
      lines: "Kapının önünde|duraksadım.",
      key: "duraksadım",
      compare:
        "Sağdaki temiz nüsha yalnız “duraksadım” fiilini koruyor. Silme ya da üzerine yazma izi aradığında ne buluyorsun?",
    },
    "diplomatik-ve-normallestirilmis-ceviriyazi": {
      label: "Aktarım ilkesi",
      options: ["Güncel yazım", "Harf izlerini koru"],
      results: [
        "Güncel aktarım iki sözcükteki tarihî yazım farklarını örter.",
        "Kayda yakın aktarımda “mekteb” ve “kapusu” biçimlerinin ikisi de yeniden bulunur.",
      ],
      title: "Kayda yakın ikinci aktarım",
      lines: "Bugün mekteb|kapusu önünde|toplandık.",
      key: "kapusu",
      compare:
        "İki aktarımda kapusu sözcüğünün dördüncü ve altıncı harflerini karşılaştır. Mekteb sözcüğünün sonuna da bak.",
    },
    "kenar-notu-ve-ana-metin": {
      label: "Notun konumu",
      options: ["Sayfa kenarı", "Satır içine alınmış"],
      results: [
        "Kenardaki itiraz ayrı bir elin veya ayrı bir zamanın sözü olabilir.",
        "Kopyacı kenar notunu cümle içine alınca “güzde” ana metnin sesi gibi okunur. Önceki sayfa bu geçişi belgeler.",
      ],
      title: "Sonraki kopya",
      lines: "Köprü o güzde|tamamlandı.",
      key: "güzde",
      compare:
        "Sonraki kopyanın içinde “güzde” doğrudan köprünün tamamlanmasını anlatıyor. Sözcüğün metindeki konumu değişti.",
    },
    "reddade-ve-yaprak-sirasi": {
      label: "Sonraki yaprak adayı",
      options: ["“Sonra” ile başlıyor", "“Önce” ile başlıyor"],
      results: [
        "Sonraki yaprağın “Sonra” ile başlaması reddadeyle örtüşür.",
        "“Önce” ile başlayan yaprak, alttaki “Sonra” işaretiyle eşleşmez. Sıralamayı savunmak için başka bir tanık gerekir.",
      ],
      title: "Yaprak N",
      lines: "Önce pazar|kuruldu.",
      key: "Önce",
      compare: "N yaprağı “Önce” ile açılıyor. Önceki yaprağın altında ise tek başına “Sonra” okunuyor.",
    },
    "siirde-satir-ve-dize-siniri": {
      label: "Dar sütundaki iz",
      options: ["Yalnız satır sonu", "Dize sonu imi de var"],
      results: [
        "Dar sütunda bir dize iki baskı satırına yayılır.",
        "İmler “uyandı” ve “sustu”dan sonra bulunur. Sütun genişliği aynıyken dize sınırları iki yerde açıkça işaretlenmiştir.",
      ],
      title: "İşaretli sütun",
      lines: "Göl yavaşça|uyandı ¶|Kıyıda kamış sustu ¶",
      key: "¶",
      compare:
        "Dar sütunda uyandı bir sonraki satıra düşüyor. Dize sonu imlerinin hangi iki sözcükten sonra belirdiğine bak.",
    },
    "ozel-adlarda-yazim-varyantlari": {
      label: "İkinci kaydın mesleği",
      options: ["Ciltçi", "Terzi"],
      results: [
        "Mahalle ve meslek iki adı aynı kişiyle ilişkilendirmeye yardımcı olur.",
        "Aynı mahalle korunur ama meslek uyuşmaz. Benzer ad artık daha zayıf bir kimlik eşleşmesi verir.",
      ],
      title: "İkinci sipariş",
      lines: "Meriem|Yokuş Mahallesi|terzi",
      key: "terzi",
      compare:
        "İki siparişte mahalle yine aynı. İkinci kaydın meslek hanesinde ciltçi yerine terzi okunuyor.",
    },
    "arsiv-fonu-ve-koken": {
      label: "Sağdaki kaydı tutan",
      options: ["Gönderenin sureti", "Alıcının ikinci fişi"],
      results: [
        "Gönderenin sureti ile belediyenin gelen evrakı ayrı kurumsal izlerdir.",
        "İki kayıt aynı kurumun aynı gelen numarasına dönüyor. Fihrist, ikinci bağımsız gönderen tanıklığı sağlamaz.",
      ],
      title: "Belediye fihristi",
      lines: "14 Mart|Gelen 18|Su baskını",
      key: "Gelen 18",
      compare:
        "Fihristin gelen evrak numarasını belediyenin kaydıyla eşleştir. İki iz de aynı kurumda tutulmuş.",
    },
    "envanter-ve-hane-kaydi": {
      label: "Hane defteri",
      options: ["Aynı kapı numarası", "Kapılar yeniden numaralanmış"],
      results: [
        "Ortak kapı numarası eşya ile kişi kaydını hane düzeyinde birleştirir.",
        "Eski 4 ile yeni 14’ün aynı evi gösterdiği eşleştirme cetveli olmadan bilinmez. Tencere sayısından kişi sayısı çıkarılamaz.",
      ],
      title: "Yeni hane defteri",
      lines: "Yeni 13 · 3 kişi|Yeni 14 · 4 kişi|Yeni numaralar",
      key: "Yeni 14",
      compare:
        "İki defterdeki kapı numaralarını karşılaştır. Yeni numaraları eski numaralara bağlayan bir cetvel gösteriliyor mu?",
    },
    "dilekce-ve-imza-listesi": {
      label: "İmza masasının erişimi",
      options: ["Hafta içi çarşı", "Hafta sonu iki meydan"],
      results: [
        "Salı sabahı çarşıdaki on iki imza o saatte oraya uğrayanları yansıtır.",
        "İki mahalleye gidilmesi olası erişim alanını genişletir. On iki imza yine bütün hanelerin görüşünü saymaz.",
      ],
      title: "Toplama notu",
      lines: "Cumartesi ve pazar|İki mahalle meydanı|12 imza",
      key: "İki mahalle",
      compare: "İki mahalle meydanı ve iki gün kayda geçirilmiş. Dilekçenin üstündeki imza sayısını da oku.",
    },
    "posta-damgasi-ve-mektup-tarihi": {
      label: "Varış damgası",
      options: ["8 Mayıs", "10 Mayıs"],
      results: [
        "Çıkıştan varışa iki gün geçer.",
        "Yazım ve çıkış tarihleri aynıyken 6 Mayıs’tan 10 Mayıs’a posta yolculuğu dört gün sürer.",
      ],
      title: "Zarf",
      lines: "Çıkış · 6 Mayıs|Varış · 10 Mayıs",
      key: "10 Mayıs",
      compare:
        "Mektuptaki 4 Mayıs ile zarftaki çıkış ve varış günlerini sırala. Çıkış damgası 6 Mayıs, varış damgası 10 Mayıs.",
    },
    "sozlu-tarihte-gorusmeci": {
      label: "İkinci görüşmenin sorusu",
      options: ["Açık hatırlama", "Korkuyu varsayan"],
      results: [
        "Açık soru, fener ve ses ayrıntılarını anlatıcının kendi sırasıyla getirmesine yer açar.",
        "“En çok neyden korktunuz?” korkunun varlığını baştan kabul eder. İki anlatıdaki benzerlik soru biçiminden de gelebilir.",
      ],
      title: "İkinci görüşme",
      lines: "En çok neyden|korktunuz?|Gürültüden.",
      key: "korktunuz",
      compare:
        "İkinci soru “En çok neyden korktunuz?” diye başlıyor. Hangi duyguyu, yanıt verilmeden önce adlandırıyor?",
    },
    "gazete-baskilari-ve-duzeltme": {
      label: "Akşam baskısı",
      options: ["Düzeltme yayımlandı", "Saat tekrarlandı"],
      results: [
        "İkinci baskıda saat beşe çevrilmiş ve düzeltme açıkça işaretlenmiştir.",
        "Her iki baskıda da dört yazıyor. Baskıların uyuşması toplantının gerçekten kaçta başladığını tek başına göstermez.",
      ],
      title: "Akşam baskısı",
      lines: "5 Nisan · s. 2|Toplantı|saat dörtte.",
      key: "dörtte",
      compare: "Akşam baskısında “saat dörtte” deniyor. Sabahın ibresiyle akşamın ibresini karşılaştır.",
    },
    "ilanlarda-fiyat-ve-olcu": {
      label: "İkinci ilandaki kumaş",
      options: ["2 metre", "4 metre"],
      results: [
        "İkinci ilanın metre fiyatı 7 kuruş, birincininki 6 kuruştur.",
        "İkinci ilandaki 14 kuruş dört metreye bölününce metre fiyatı 3,5 kuruş olur. Birinci ilan hâlâ metre başına 6 kuruştur.",
      ],
      title: "İkinci ilan",
      lines: "4 metre bez|14 kuruş|Peşin",
      key: "4 metre",
      compare: "İkinci ilandaki dört metrelik parçayı eşit boylara ayır. Toplam bedel yine 14 kuruş.",
    },
    "sefer-tarifesi-ve-seyir-defteri": {
      label: "Fiilî kalkış",
      options: ["09.22", "09.05"],
      results: [
        "Halat, tarifedeki kalkıştan on iki dakika sonra alınmıştır.",
        "Halat 09.05’te alınırsa vapur aynı tarifeye göre beş dakika erken kalkmıştır.",
      ],
      title: "Seyir defteri",
      lines: "Salı|Halatlar alındı|09.05",
      key: "09.05",
      compare: "Tarifedeki 09.10 ile seyir defterindeki 09.05’i iki kadranda bul. Erken olan hangisi?",
    },
    "muzede-nesne-biyografisi": {
      label: "Bağış dosyasına eklenen kayıt",
      options: ["Yalnız kabul fişi", "Tarihli tamir kaydı"],
      results: [
        "1972 müzeye giriş tarihidir. Perçinlerin ne zaman takıldığını tek başına göstermez.",
        "Aynı tasa ait makbuz iki perçini 1956’ya bağlar. Onarım ile müzeye giriş arasında on altı yıl vardır.",
      ],
      title: "Tamir ve bağış fişleri",
      lines: "1956 · iki perçin|1972 · müzeye giriş|Aynı bakır tas",
      key: "1956",
      compare:
        "Tamir fişinin 1956 tarihi ile bağış fişinin 1972 tarihini karşılaştır. İki perçin hangi kayıtla eşleşiyor?",
    },
    "tarihi-adres-ve-sokak-adi": {
      label: "Belediye kararı",
      options: ["Sokak yeniden adlandırılmış", "Ayrı bir sokak açılmış"],
      results: [
        "Yeniden adlandırma kararı ve komşu yapı eski adresin izlenmesine yardım eder.",
        "Yeni bir yolun açılışı ad değişikliğini belgelemez. Eski 6 numaranın yeni sokakta aranması henüz gerekçesizdir.",
      ],
      title: "Karar",
      lines: "Çam Mahallesi|Pınar Sokağı|Yeni yol açılışı",
      key: "Yeni yol",
      compare:
        "Yeni kararda Pınar Sokağı’nın açıldığı yazıyor. Değirmen Sokağı ile yeni yol arasında eski adı belirten bir ibare var mı?",
    },
  };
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
    const alternative = alternatives[slug];
    scenes[slug] = {
      choices: {
        label: alternative.label,
        options: alternative.options,
        results: alternative.results,
        captions: [null, [bodyA, alternative.compare, alternative.results[1]]],
      },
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
          60 - 6 * q,
          295,
          205,
          0.09 - 0.07 * q,
          g.choice ? alternative.title : right,
          g.choice ? alternative.lines : linesB,
          g.choice ? alternative.key : keyB,
          g.phase(t, 0.45, 0.9),
          !g.choice && kind === "redaksiyon" && slug.startsWith("yazar") ? kind : "",
        );
        if (kind === "damga") stamp(g, 671, 204, 29, "POSTA", g.phase(t, 0.5, 0.78));
        if (!g.choice && kind === "fon") stamp(g, 634, 195, 32, "SURET", g.phase(t, 0.5, 0.8));
        if (kind === "atlama") {
          const k = g.phase(t, 0.2, 0.58);
          g.circle(226 - 135 * k, 136 + (g.choice ? 42 : 80) * k, 5, "#a64040");
        }
        if (!g.choice && kind === "kenar") {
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
        foot(g, kind, t, slug, keyA, g.choice ? alternative.key : keyB);
      },
    };
  }
  window.AcelyaScenes.register(scenes);
})();
