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
    {
      slug: "hasarli-metinde-tamamlama",
      title: "Yırtıkta hangi harfi gördün?",
      lead: "Bir ambar pusulasını baskıya hazırlıyorsun. Ortadaki yırtığı açık bırak. Malın adı ilk kez hangi kâğıtta görünecek?",
      steps: [
        { title: "İki kıyıyı oku", text: "Pusulanın solunda iki çuval var. Sağda nereye girdikleri yazıyor. Aradaki boşluğu doldurmadan yükün adını söyleyebilir misin?" },
        { title: "Önerinin izini sür", text: "Editör, pusuladaki boşluğa “arpa” yazmayı düşünüyor. “Un” sözcüğünü de dene. İki okumadan birini seçmek için hangi harfe ihtiyacın var?" },
        { title: "Yayına hazırla", text: "Baskı satırında köşeli ayraçlar eklenen sözcüğü çevreliyor. Soru işaretiyle okura bu seçimin ne kadar güvenilir olduğunu bildiriyorsun." },
      ],
      choices: {
        label: "Ek belgenin türü",
        options: ["Editörün önerisi", "Teslim makbuzu"],
        results: [
          "“Arpa” yalnız editörün notunda geçiyor. Pusulanın sağlam uçları çuval sayısını ve varış yerini veriyor. Malın adı için başka okumalar da mümkün.",
          "Pusula ile makbuz aynı 42 numaralı teslimata ait. “Arpa” makbuzda açıkça okunuyor. Pusulada bu sözcüğe ait hiçbir harf görünmediği için tamamlamayı yine ayraçla gösterdim.",
        ],
        captions: [null, [
          null,
          "Makbuzda “arpa” yazıyor. İki kâğıdın numarasına ve çuval sayısına bak. Bu makbuzu başka bir yükün makbuzundan nasıl ayırdın?",
          "Şimdi arpa için bir dayanağın var. Makbuz teslim edilen ürünü bildiriyor. Pusulayı yazan kişinin hangi sözcükleri kullandığı hâlâ açık bir soru.",
        ]],
      },
      draw(g, t) {
        const { paper, gold, teal } = g.colors;
        const read = g.phase(t, 0, 0.3), slide = g.phase(t, 0.26, 0.53);
        const match = g.phase(t, 0.5, 0.74), print = g.phase(t, 0.72, 1);
        const cx = 380;
        const ctx = g.ctx;
        // Yırtığın iki kenarı yerinde kalır. Ek belge hep ayrı bir katmanda.
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.translate(0, (side < 0 ? 22 : -22) * (1 - read));
          const outer = side < 0 ? 45 : 755;
          const edge = Array.from({ length: 20 }, (_, i) => [cx + side * (69 + (13 * i + i * i) % 23), 25 + i * 7]);
          g.path([[outer, 25], ...edge, [outer, 158]], olive, 2, sheet, true);
          g.path(edge, "#fff4d3", 5);
          g.line(outer - side * 12, 80, cx + side * 99, 80, olive, 1);
          if (side < 0) {
            g.text(70, 65, "Pusula 42", 26, wine);
            g.text(70, 130, "İki çuval", 36, ink);
            g.line(70, 140, 70 + 154 * read, 140, blue, 4);
          } else {
            g.text(514, 65, "Ambar defteri", 24, wine);
            g.text(493, 130, "ambara girdi.", 34, ink);
            g.line(491, 140, 491 + 237 * read, 140, blue, 4);
          }
          ctx.restore();
        }
        for (const x of [cx - 31, cx, cx + 31]) g.circle(x, 119, 4, gold);
        const y = 188 + 30 * (1 - slide);
        g.rect(98, y, 604, 86, g.choice ? "#bce6dd" : "#ffdfa4");
        g.rect(106, y + 8, 588, 70, null, olive, 1);
        g.line(302, y + 14, 302, y + 72, olive, 2);
        g.text(206, y + 52, g.choice ? "Makbuz 42" : "Editör notu", 26, blue, "center");
        g.text(497, y + 54, g.choice ? "İki çuval arpa" : "arpa mı, un mu?", 31, ink, "center");
        if (g.choice && slide) {
          const x = 65;
          g.path([[x, 71], [x - 35, 71], [x - 35, y + 44], [x + 33, y + 44]], teal, 3);
          g.circle(x - 35, 71 + (y - 27) * slide, 7, teal);
          g.line(67, 71, 67 + 133 * match, 71, wine, 3);
        }
        const x = g.choice ? 534 : 370;
        if (match) {
          g.rect(x - 4, y + 19, 91 * match, 46, "#a94a391f", wine, 2);
          g.circle(x - 4 + 91 * match, y + 65, 6, wine);
        }
        if (print) {
          if (print > 0.65) g.text(195, 359, "İki çuval", 32, paper, "center");
          const u = (1 - print) ** 2;
          g.text(380 + (x + 39 - 380) * u, 359 - 53 * u, "[arpa?]", 34, g.choice ? teal : gold, "center");
          if (print > 0.65) g.text(590, 359, "ambara girdi.", 32, paper, "center");

          g.line(318, 373, 318 + 124 * print, 373, gold, 3);
        } else {
          g.text(400, 357, t < 0.29 ? "Pusulada nereye kadar okuyabildin?" :
            g.choice ? "İki belgeyi hangi sayı bağlıyor?" : "İki sözcük de cümleye uyuyor mu?", 26, paper, "center");
        }
      },
    },
    {
      slug: "kisaltmalarin-acilimi",
      title: "“kr.” hangi satırda çözülüyor?",
      lead: "Hasan’ın satırını olduğu gibi bırak. Aynı sütunda Elif’e ne yazıldığını görmek için okuma çerçevesini izle.",
      steps: [
        { title: "İşareti bul", text: "Hasan’ın adından sonra 12 ve yanında “kr.” yazıyor. İki harfin sonundaki noktayı da kopyala. Nerede birim adı görmeyi bekliyorsun?" },
        { title: "Satırı değiştir", text: "Çerçeve aynı sütunda aşağı iniyor. Elif’in satırında 8’in sağındaki sözcüğü oku. Sütun başlığında da bu sözcüğü bulabiliyor musun?" },
        { title: "Açılımı sına", text: "Elif’in satırında 8’in yanına “kuruş” yazılmış. Başlık da bu okumayı destekliyor. Notuna açılımı eklerken Hasan’ın satırındaki özgün biçimi koru." },
      ],
      choices: {
        label: "Komşu hesap",
        options: ["Birim açık yazılmış", "Yalnız kısaltma"],
        results: [
          "Elif’in satırında “kuruş” sözcüğü Hasan’ın “kr.” işaretiyle aynı yerde duruyor. “Ödenen kuruş” başlığıyla birlikte bu, açılım için iki dayanak sağlıyor.",
          "Her iki tutarın yanında da “kr.” yazıyor. Hangi işaretin tekrarlandığını görebiliyoruz. Birimin tam adı için başka bir kayıt gerekiyor.",
        ],
        captions: [null, [
          null,
          "Elif’in tutarı Hasan’ınkinden farklı. Peki 8’in sağında birimin tam adını okuyabiliyor musun? Başlıkta bu eksikliği giderecek bir sözcük ara.",
          "“kr.” iki satırda da aynı görevi üstleniyor. Defterin bir sonraki sayfasına geçebilseydin hangi başlığı ya da toplam satırını arardın?",
        ]],
      },
      draw(g, t) {
        const full = !g.choice;
        const { gold, paper, teal } = g.colors;
        const read = g.phase(t, 0, 0.31);
        const slide = g.phase(t, 0.32, 0.60);
        const mark = g.phase(t, 0.58, 0.75);
        const connect = g.phase(t, 0.73, 0.94);
        const center = (x, y, s, size, color) => g.text(x, y, s, size, color, "center");
        g.rect(33, 45, 416, 271, "#856f56");
        g.rect(27, 38, 416, 271, sheet);
        g.rect(37, 48, 396, 251, null, "#ac8f63");
        for (let i = 0; i < 3; i++) g.line(51, 121 + i * 71, 418, 121 + i * 71, olive, 1.5);
        g.line(190, 73, 190, 279, wine, 1.5);
        g.line(196, 73, 196, 279, wine, 1);
        center(115, 98, "Kayıt 7", 21, wine);
        center(309, 98, full ? "Ödenen kuruş" : "Ödenen", 23, wine);
        const frameTop = 129 + slide * 71;
        g.rect(279, frameTop, 133, 54, "#fff4d5");
        for (const [x, side] of [[279, 1], [412, -1]]) {
          const end = x + side * (slide > 0 && slide < 1 ? 9 : 67);
          g.path([[end, frameTop], [x, frameTop], [x, frameTop + 54], [end, frameTop + 54]], blue, 3);
        }
        for (const i of [0, 1]) {
          const y = 166 + 71 * i;
          g.text(63, y, i ? "Elif" : "Hasan", 26, ink);
          g.text(256, y, i ? "8" : "12", 26, ink, "right");
          center(345, y, i && full ? "kuruş" : "kr.", 28, blue);
        }
        g.line(313, 176, 313 + 64 * read, 176, wine, 3);
        if (mark) g.line(289, 247, 289 + 113 * mark, 247, wine, 3);
        const y = 156 + 71 * slide;
        for (const sign of [-1, 1]) g.line(413, y + sign * 26, 535, 164 + sign * 74, "#96b5b6", 1.8);
        g.circle(624, 164, 111, "#19323b", gold, 3);
        g.circle(624, 164, 102, "#142731", "#79989b", 1);
        center(624, 124, slide < 0.5 ? "Hasan" : "Elif", 23, teal);
        center(624, 196, slide >= 0.5 && full ? "kuruş" : "kr.", 57, paper);
        g.line(562, 214, 562 + 124 * (slide < 0.5 ? read : mark), 214, gold, 3);
        if (connect) {
          const x = 417, end = 242 - 137 * connect;
          g.line(x, 242, x, end, wine, 3);
          g.circle(x, end, 5, wine);
          if (full) g.line(395, 106, 395 - 71 * connect, 106, wine, 3);
        }
        center(400, 365, t < 0.32 ? "Hangi harfleri görüyorsun?" : t < 0.76 ? "Aynı sütunda bir satır aşağı in." :
          full ? "İki dayanak  ·  Elif’in satırı ve başlık" : "İki kısaltma  ·  Açık yazım yok", 24, paper);
      },
    },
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
    {
      slug: "kenar-notu-ve-ana-metin",
      title: "Mevsimi kim değiştirdi?",
      lead: "Köprüyle ilgili cümleyi kopyalıyorsun. Kırmızı notu kenarda tutarsan ve satıra geçirirsen sonraki okur ne görür?",
      steps: [
        { title: "İtirazı bul", text: "Üstteki yaprağın ana satırını oku. Kenarda kırmızı yazılmış “Hayır, güzde!” sözünün hangi iki kelimeye yöneldiğini izle." },
        { title: "İki yere kopyala", text: "Yeni yaprakta yaz mevsiminin altını çiz. Güzü hangi alana aktaracaksın? Sayfanın sağında not için ayrılan yere bak." },
        { title: "Kopyayı tek başına oku", text: "Yaz ve güz aynı sayfada görünüyor. “Hayır” sözü de kaldığı için iki mevsim arasındaki itirazı duyabiliyorsun. Köprü hangi ayda bitti, biliyor musun?" },
      ],
      choices: {
        label: "Notun konumu",
        options: ["Sayfa kenarı", "Satır içine alınmış"],
        results: [
          "Yeni yaprağın ana satırında “o yaz”, kenarında “Hayır, güzde!” duruyor. İtirazın yerini korumak, iki iddiayı ayrı ayrı okumamı sağladı.",
          "Kopyada yalnız “o güzde” kaldı. Eski yaprakla karşılaştırınca hem “yaz”ın hem itirazı bildiren “Hayır”ın kaybolduğunu gördüm. Kopya tek başına bu değişikliği göstermiyor.",
        ],
        captions: [null, [
          null,
          "Kopyacı şimdi kenardaki mevsimi alt satıra taşıyor. Cümlede hangi kelimeye yer kalmayacak? “Hayır” sözü de kopyalanıyor mu?",
          "Alt yaprağı eline alan biri “güzde”yi doğrudan anlatıcının sözü sayabilir. Üstteki yaprak olmasaydı bunu sorgulamak için hangi ipucu kalırdı?",
        ]],
      },
      draw(g, t) {
        const { teal, gold, paper } = g.colors;
        const a = g.phase(t, 0, 0.32), b = g.phase(t, 0.32, 0.72), c = g.phase(t, 0.72, 1);
        // Eski yaprak ile kopyanın üst üste gelen sözcükleri aynı eksende.
        for (const top of [17, 228]) {
          const old = top === 17, margin = old || !g.choice;
          g.rect(34, top, 732, 109, old ? sheet : "#ffedca");
          g.text(56, top + 35, old ? "İlk yaprak" : "Kopya", 23, wine);
          g.line(50, top + 47, 751, top + 47, olive, 1);
          if (margin) g.line(507, top + 4, 507, top + 105, "#b26954", 2);
          const y = top + 86;
          g.text(56, y, "Köprü", 28, ink);
          g.text(301, y, "tamamlandı.", 28, ink);
          if (old || b >= 1) g.text(223, y, margin ? "o yaz" : "o güzde", 28, ink, "center");
          if (old || b >= 1 && margin) g.text(636, y, "Hayır, güzde!", 29, wine, "center");
          if (old) {
            g.line(184, y + 9, 184 + a * 78, y + 9, wine, 4);
            g.rect(532, y - 29, 209 * a, 40, "#bb461e16", wine, 2);
          }
          if (!old && c) {
            const x = margin ? 636 : 223;
            const w = margin ? 104 : 60;
            g.rect(x - w, y - 28, 2 * w * c, 39, "#b7541f1f", wine, 2);
            g.circle(x - w + 2 * w * c, y + 11, 5, wine);
          }
        }
        const xx = g.choice ? 223 : 636;
        // Eğri iz, baştan sona yalnız kenar kaydının izlediği yolu gösterir.
        const route = s => [636 + (xx - 636) * s - 29 * Math.sin(s * Math.PI), 118 + 100 * s];
        g.path(Array.from({ length: 41 }, (_, i) => route(i / 40)), "#496169", 3);
        g.path(Array.from({ length: 41 }, (_, i) => route(i * b / 40)), gold, 4);
        g.circle(...route(b), 8, gold, wine, 2);
        if (!g.choice) {
          g.line(223, 125, 223, 218, "#496169", 3);
          g.circle(223, 125 + 93 * b, 7, teal);
        }
        if (b > 0 && b < 1) {
          const token = (x, y, label, col) => {
            g.rect(x - 60, y - 23, 120, 46, col);
            g.text(x, y + 10, label, 27, ink, "center");
          };
          token(route(b)[0], 149 + 52 * b, "güzde", gold);
          if (!g.choice) token(223, 149 + 52 * b, "yaz", teal);
        }
        g.text(400, 378, t < 0.32 ? "“Hayır” hangi söze karşı çıkıyor?" : t < 0.72 ?
          "Güz sözcüğünün gittiği yeri izle." : g.choice ? "Tek satır  ·  İtirazın izi kayboldu." : "İki konum  ·  İki mevsim", 25, paper, "center");
      },
    },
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
    {
      slug: "ozel-adlarda-yazim-varyantlari",
      title: "Meryem ile Meriem aynı kişi mi?",
      lead: "İki defterin ad, mahalle ve meslek satırlarını sırayla eşleştir. Tek bir satırı değiştirince kararın ne kadar sağlam kalıyor?",
      steps: [
        { title: "Harfleri koru", text: "Adların ilk üç ve son iki harfi aynı. Tam ortada hangi iki farklı harf yazılı? İkisini de kaydet." },
        { title: "Adresteki ayrıntıya bak", text: "İki kişi de Yokuş Mahallesi’nde görünüyor. Aynı dükkânda çalıştıklarını söylemek için adreslerde ne eksik?" },
        { title: "Mesleği karşılaştır", text: "İki kayıt da bir ciltçiden söz ediyor. Peki aynı mahallede iki ayrı ciltçi çalışıyorsa bu ipuçları ne kadar işine yarar?" },
      ],
      choices: {
        label: "İkinci kaydın mesleği",
        options: ["Ciltçi", "Terzi"],
        results: [
          "Yokuş Mahallesi ve ciltçilik iki kayıtta ortak. Meryem ile Meriem’i olası bir eşleşme olarak işaretledim. Aynı mahallede başka bir ciltçi de çalışıyor olabilir.",
          "Mahalle aynı kaldı. Borç kaydındaki terzilik, satış kaydındaki ciltçilikle uyuşmuyor. İki kaydın tarihlerini bilmeden meslek değişikliğini de dışlayamam.",
        ],
        captions: [null, [
          null, null,
          "Meslekler ayrılınca hangi ortak ipucu kaldı? Satışla borç arasında uzun bir süre geçtiğini öğrensen terzilik kaydını nasıl yorumlardın?",
        ]],
      },
      draw(g, t) {
        const { teal, gold, paper, coral } = g.colors;
        const rows = [["Meryem", "Meriem"], ["Yokuş Mahallesi", "Yokuş Mahallesi"], ["ciltçi", g.choice ? "terzi" : "ciltçi"]];
        for (const [i, x] of [26, 474].entries()) {
          g.rect(x, 40, 300, 276, sheet);
          g.rect(x, 40, 300, 53, i ? "#773f41" : "#264e64");
          g.text(x + 150, 76, i ? "Borç kaydı" : "Satış kaydı", 28, paper, "center");
          for (let j = 0; j < 8; j++) g.circle(x + 12, 106 + j * 28, 4, ink);
          rows.forEach((line, r) => {
            const y = 144 + r * 72;
            const trace = g.phase(t, r / 3, (r + 1) / 3);
            const w = 260 * trace;
            g.rect(i ? x + 27 : x + 287 - w, y - 34, w, 46, line[0] === line[1] ? "#91cbba80" : "#ed986353");
            g.line(x + 26, y + 13, x + 287, y + 13, olive, 1);
            if (r === 0) {
              g.rect(x + 159, y - 32, 30, 42, "#fabc83");
              [...line[i]].forEach((ch, k) => g.text(x + 78 + k * 32, y, ch, 35, k === 3 ? wine : ink, "center"));
            } else g.text(x + 157, y, line[i], r === 1 ? 28 : 33, r === 2 ? blue : ink, "center");
          });
        }
        rows.forEach(([left, right], i) => {
          const p = g.phase(t, i / 3, (i + 1) / 3);
          const y = 133 + i * 72;
          const col = left === right ? teal : i === 0 ? gold : coral;
          for (const side of [-1, 1]) {
            const x = 400 + side * 85, end = x - side * 59 * p;
            g.line(x, y, end, y, col, 4);
            g.circle(end, y, 5, col, blue, 1);
          }
          if (p > 0.68) {
            g.circle(400, y, 25, col);
            g.text(400, y + 11, left === right ? "=" : "≠", 34, ink, "center");
          }
        });
        g.text(400, 370, t < 0.33 ? "İki yazım  ·  Dördüncü harfi bul." : t < 0.67 ?
          "Aynı mahallede kaç dükkân olabilir?" : g.choice ? "Yalnız mahalle ortak." : "Mahalle ve meslek ortak.", 26, paper, "center");
      },
    },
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
    {
      slug: "dilekce-ve-imza-listesi",
      title: "Bir eve iki imza düşerse",
      lead: "Dilekçede on iki imza var. İmzacıların hangi evde oturduğunu göstermek için iki örnek liste kurduk. Bu eşleştirmeler asıl belgede yok. Her ev bir haneyi gösteriyor.",
      steps: [
        { title: "İmzayı izle", text: "İlk iki imza aynı eve gidiyor. İkinci imza eklendiğinde hangi sayı artıyor, hangisi yerinde kalıyor?" },
        { title: "Masayı bul", text: "Salı sabahı yalnız çarşıda bir masa kurulmuş. İmza vermek isteyen ama o saatte işe giden biri bu listede nasıl görünebilir?" },
        { title: "Haneleri say", text: "İşaretlenen evleri say. Bu örnek listede iki evden ikişer imza geliyor. Her imzayı ayrı bir hane saysaydın kaç hane fazla bulurdun?" },
      ],
      choices: {
        label: "İmza masasının erişimi",
        options: ["Hafta içi çarşı", "Hafta sonu iki meydan"],
        results: [
          "Örnek listede 12 imza 10 haneye dağılıyor. Salı sabahı çarşıya gelemeyenlerin ne düşündüğünü bu listeyle belirleyemeyiz.",
          "İki meydanda toplanan 12 imza bu örnekte 11 haneden geliyor. Farkın yerden mi, günden mi, katılan kişilerden mi kaynaklandığını ayıramayız.",
        ],
        captions: [null, [
          null,
          "İlk altı imza cumartesi birinci meydanda, kalanlar pazar ikinci meydanda toplanıyor. İki yerde masa kurmak kimlerin katılımını kolaylaştırabilir?",
          "İki imza tek bir eve gitti. Diğerleri ayrı evlere ulaşıyor. On bir evden birer kişinin bile imza vermesi, evdeki herkesin aynı fikirde olduğunu gösterir mi?",
        ]],
      },
      draw(g, t) {
        const { gold, paper, teal } = g.colors;
        const homes = g.choice ? [0, 0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11] : [0, 0, 1, 2, 2, 3, 4, 6, 7, 8, 9, 10];
        const clock = Math.min(12, t * 12.5);
        const done = Math.floor(clock);
        const marked = homes.slice(0, done);
        const address = i => [433 + (i % 4) * 92, 109 + Math.floor(i / 4) * 82];
        const origin = i => [96 + 126 * (i % 2), 85 + 41 * Math.floor(i / 2)];
        const venue = g.choice ? (done < 6 ? "Cumartesi · 1. meydan" : "Pazar · 2. meydan") : "Salı sabahı · Çarşı";
        g.text(159, 37, venue, 21, gold, "center");
        g.text(570, 37, "Örnek hane eşleşmeleri", 21, teal, "center");
        g.rect(31, 56, 268, 264, "#846d53");
        g.rect(26, 51, 268, 264, sheet);
        for (let i = 0; i < 12; i++) {
          const [x, y] = origin(i);
          g.line(x - 46, y + 7, x + 44, y + 7, olive, 1);
          if (i >= done) continue;
          const sign = Array.from({ length: 33 }, (_, n) => [
            x - 36 + 2.2 * n + 8 * Math.sin(n * 0.63 + i),
            y + 4 - n / 4 - 12 * Math.sin(n * (0.37 + i / 50)) * (1 - n / 34),
          ]);
          g.path(sign, blue, 2.5);
        }
        for (let i = 0; i < 12; i++) {
          const [x, y] = address(i);
          const n = marked.filter(h => h === i).length;
          const col = n > 1 ? gold : n ? teal : "#476272";
          g.path([[x - 31, y - 11], [x, y - 36], [x + 31, y - 11], [x + 31, y + 24], [x - 31, y + 24]],
            col, 2, n ? col : "#162731", true);
          g.line(x - 28, y - 10, x + 28, y - 10, "#213644", 2);
          for (let j = 0; j < n; j++) {
            const cx = x + (n === 1 ? 0 : j * 24 - 12);
            g.circle(cx, y + 1, 5, ink);
            g.line(cx, y + 11, cx, y + 16, ink, 10);
          }
        }
        if (done < 12) {
          const [x, y] = origin(done);
          const [u, v] = address(homes[done]);
          const color = marked.includes(homes[done]) ? gold : teal;
          const point = p => [x + (u - x) * p, y + (v - y) * p - 40 * Math.sin(p * Math.PI)];
          const p = clock - done;
          g.rect(x - 51, y - 24, 102, 35, null, wine, 2);
          g.path(Array.from({ length: 26 }, (_, j) => point(j * p / 25)), "#17384a", 6);
          g.path(Array.from({ length: 26 }, (_, j) => point(j * p / 25)), color, 3);
          g.circle(...point(p), 8, color, "#17384a", 2.5);
        }
        g.text(159, 365, done + " imza", 28, paper, "center");
        g.text(570, 365, new Set(marked).size + " farklı hane", 28, paper, "center");
      },
    },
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
    {
      slug: "sozlu-tarihte-gorusmeci",
      title: "İskelede ilk sözü kim aldı?",
      lead: "İlk görüşmede “Kalabalık sizi korkuttu mu?” sorusuna “Evet, biraz tedirgindim.” yanıtı geliyor. İkinci görüşmede soruyu değiştir. Fenerleri, sesi ve korkuyu konuşmaya kim getiriyor?",
      steps: [
        { title: "Soruyu tek başına oku", text: "Anlatıcı henüz konuşmadı. Görüşmeci bir yer ve zaman belirliyor. Anının hangi ayrıntısını öne çıkarmak gerektiğini de söylüyor mu?" },
        { title: "İlk ayrıntıyı yakala", text: "İlk cümlede iskeleyi aydınlatan fenerler beliriyor. Bu sözcüğü soruda da duydun mu? Anlatıcı ilk önce hangi duyusundan söz ediyor?" },
        { title: "Sırayı koru", text: "“Sonra” sözüyle görmeden işitmeye geçiyoruz. Bu sırayı anlatıcı kuruyor. Korku hakkında konuşmaması, o gün hiç korkmadığını gösterir mi?" },
      ],
      choices: {
        label: "İkinci görüşmenin sorusu",
        options: ["Açık hatırlama", "Korkuyu varsayan"],
        results: [
          "Görüşmeci iskeleyi ve günü anıyor. Fenerleri de gürültüyü de anlatıcı kendi sırasıyla dile getiriyor. Korku hakkında bir yargı bildirmiyor.",
          "“En çok neyden korktunuz?” sorusu, anlatıcı konuşmadan korkuyu varsayıyor. “Gürültüden” yanıtı bu duygunun kaynağını belirtiyor. Bu kayıttan korkunun kendiliğinden ilk hatırlanan duygu olduğunu çıkaramam.",
        ],
        captions: [null, [
          "Anlatıcı henüz konuşmadı. “En çok” diye başlayan soru hangi duygunun yaşandığını baştan kabul ediyor?",
          "Yanıtı sorudan ayır. “Gürültüden” sözcüğünü tek başına okuduğunda bu sesin anlatıcıyı nasıl etkilediğini anlayabiliyor musun?",
          "Soru ile yanıtı yan yana getirince gürültünün korkuyla bağı ortaya çıkıyor. Duyguyu kim adlandırdı, neyin korku verdiğini kim söyledi?",
        ]],
      },
      draw(g, t) {
        const { teal, gold, paper } = g.colors;
        const q = g.phase(t, 0, 0.34), first = g.phase(t, 0.34, 0.64);
        const light = g.choice ? 0 : first, sound = g.phase(t, g.choice ? 0.4 : 0.65, 1);
        // Kurmaca görüşmenin canlandırması. Yayılan halkalar, anlatıda sesin geçtiği anı işaretler.
        const ctx = g.ctx;
        const sky = ctx.createLinearGradient(0, 0, 0, 390);
        sky.addColorStop(0, "#132534");
        sky.addColorStop(0.68, "#274c60");
        sky.addColorStop(0.7, "#102734");
        sky.addColorStop(1, "#1b4251");
        g.rect(0, 0, 800, 400, sky);
        g.circle(701, 83, 43, "#fde5b6");
        g.circle(683, 71, 38, "#192f40");
        for (let i = 0; i < 21; i++) g.circle(545 + (i * 71) % 244, (i * 43) % 177, 1.5, "#cce3de");
        // Fenerler ve sudaki yansımaları, tanığın sözcükleriyle görünür.
        for (const x of [570, 696]) {
          const y = x === 570 ? 184 : 157;
          if (light) {
            const glow = ctx.createRadialGradient(x, y, 4, x, y, 89);
            glow.addColorStop(0, "#ffd073ad");
            glow.addColorStop(1, "#ffcc7000");
            ctx.save();
            ctx.globalAlpha = light;
            g.circle(x, y, 89, glow);
            g.line(x, y + 20, x, 258, "#0e1e2b", 10);
            g.path([[x - 22, y - 20], [x + 22, y - 20], [x + 15, y + 21], [x - 15, y + 21]], "#321d1b", 3, "#ffe6a0", true);
            g.path([[x - 29, y - 21], [x, y - 41], [x + 29, y - 21]], ink, 2, "#6f3630", true);
            g.line(x, y - 19, x, y + 21, "#974631", 3);
            for (let i = 0; i < 13; i++) {
              const xx = x + Math.sin(i + t * 17) * (7 + i * 0.8);
              g.line(xx - 22 + i, 292 + i * 8, xx + 22 - i, 292 + i * 8, "#fed37ba1", 3);
            }
            ctx.restore();
          }
        }
        for (let i = 0; i < 35; i++) {
          const x = ((i * 241 + t * 28) % 800);
          g.line(x - 17, 284 + i * 17 % 113, x + 17, 284 + i * 17 % 113, "#7bdad950", 2);
        }
        g.rect(478, 251, 322, 17, "#0c1e2b");
        for (let x = 503; x < 800; x += 83) g.rect(x, 268, 12, 67, "#0c1e2b");
        if (sound) {
          for (let k = 0; k < 4; k++) {
            const r = sound * 128 - k * 28;
            if (r > 0) g.circle(637, 284, r, null, "#abeddfbd", 3);
          }
        }
        g.text(39, 49, "Görüşmeci", 24, gold);
        g.line(40, 60, 40 + 433 * q, 60, gold, 3);
        g.text(40, 104, g.choice ? "En çok neyden" : "İskelede o günü", 33, paper);
        g.text(40, 147, g.choice ? "korktunuz?" : "nasıl hatırlıyorsunuz?", 33, g.choice ? gold : paper);
        g.text(40, 221, "Anlatıcı", 24, teal);
        g.line(40, 233, 40 + 433 * first, 233, teal, 3);
        if (first > 0) {
          g.text(40, 282, g.choice ? "Gürültüden." : "Önce fenerleri gördüm.", 32, paper);
          if (!g.choice && sound) g.text(40, 331, "Sonra gürültü arttı.", 32, paper);
        } else {
          for (let i = 0; i < 3; i++) g.circle(46 + 24 * i, 274, i < q * 3 ? 6 : 3, teal);
        }
      },
    },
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
    {
      slug: "ilanlarda-fiyat-ve-olcu",
      title: "On dört kuruş kaç metre eder?",
      lead: "Aynı sınıf pamuklu bez için iki peşin fiyat var. Bir cetvelle iki parçayı da birer metrelik paylara ayır. Her paya kaç kuruş düşecek?",
      steps: [
        { title: "Boyları hizala", text: "Renkli bezlerin sol uçları cetvelin sıfırında. Hangi dükkânın paketi daha kısa? Hangi paketin tamamına daha az ödersin?" },
        { title: "Fiyatı paylaştır", text: "Üstte 18 kuruşu üç eşit paya böl. Altta 14 kuruşu kaç paya böleceğini cetvelde say. Bölme işleminden hangi birim çıkacak?" },
        { title: "Birer metreyi kıyasla", text: "İlk metreler çerçeveye giriyor. Hanın etiketi 4 kuruş daha düşükken aynı uzunluğa düşen bedeli niçin daha yüksek?" },
      ],
      choices: {
        label: "İkinci ilandaki kumaş",
        options: ["2 metre", "4 metre"],
        results: [
          "Han içindeki dükkân 14 kuruşa 2 metre sunuyor. Metresi 7 kuruşa gelir. Köşedeki 3 metrelik paketin metresi 6 kuruşa geldiği için köşe metre başına 1 kuruş daha ucuz.",
          "Han içindeki dükkânın 14 kuruşluk paketinde bu kez 4 metre var. Metresi 3,5 kuruşa gelir. Köşenin 6 kuruşluk birim fiyatına göre metre başına 2,5 kuruş daha ucuz.",
        ],
        captions: [null, [
          null,
          "Hanın 14 kuruşunu dört eşit parçaya böl. Bir önceki denemeye göre bezin uzunluğu iki katına çıkınca birim fiyatın nasıl değişmesini beklersin?",
          "İlk metrelere bak. Handa 3,5 kuruş, köşede 6 kuruş yazıyor. Etiketler yerinde kaldığı hâlde metre başına fiyat sırası nasıl tersine döndü?",
        ]],
      },
      draw(g, t) {
        const { gold, teal, paper, muted } = g.colors;
        const unroll = g.phase(t, 0, 0.35), split = g.phase(t, 0.35, 0.68);
        const compare = g.phase(t, 0.68, 1);
        const n = g.choice ? 4 : 2;
        const start = 229, metre = 128;
        g.text(36, 58, "Peşin fiyat", 25, paper);
        for (let tick = 0; tick <= 40; tick++) {
          const x = start + tick * metre / 10;
          g.line(x, tick % 10 ? 63 : 46, x, 73, muted, tick % 10 ? 1 : 3);
          if (!(tick % 10)) g.text(x, 34, tick / 10 + " m", 23, paper, "center");
        }
        for (const [i, count] of [3, n].entries()) {
          const total = i ? 14 : 18, color = i ? gold : teal, y = 93 + i * 133;
          const each = String(total / count).replace(".", ",");
          g.text(35, y + 31, i ? "Han içi" : "Köşe", 25, color);
          g.text(35, y + 70, total + " kuruş", 32, paper);
          const width = metre * count * (0.25 + 0.75 * unroll);
          g.rect(start, y, width, 86, color);
          for (let j = 0; j < 16 * count; j++) {
            const x = start + j * 8;
            if (x + 8 > start + width) break;
            g.line(x, y, x, y + 86, "#1932462b", 2);
            for (const v of [y + 9, y + 77]) g.line(x, v + (j % 2 ? -4 : 4), x + 8, v + (j % 2 ? 4 : -4), blue, 2);
          }
          for (let j = 0; j < count; j++) {
            const x = start + j * metre;
            if (j && split) g.line(x, y, x, y + 86 * split, "#112532", 5);
            if (split > 0.6) g.text(x + metre / 2, y + 54, each, 34, ink, "center");
          }
          if (unroll < 1) {
            const x = start + width;
            g.rect(x - 19, y - 3, 25, 93, i ? "#c7874d" : "#408882", ink, 2);
            g.circle(x - 7, y + 1, 11, sheet, ink, 2);
            g.circle(x - 7, y + 1, 4, ink);
          }
        }
        if (compare) {
          g.rect(start - 6, 84, metre + 12, 238 * compare, null, paper, 4);
          g.text(400, 374, "Metre başına  ·  6 kuruş ve " + String(14 / n).replace(".", ",") + " kuruş", 27, paper, "center");
        } else g.text(400, 374, t < 0.35 ? "Her bez kaç metre?" : "18 ÷ 3     ve     14 ÷ " + n, 28, paper, "center");
      },
    },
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
    {
      slug: "muzede-nesne-biyografisi",
      title: "Tasın yaşı mı, yamanın yaşı mı?",
      lead: "Vitrindeki bakır tasın kenarına yakından bak. İki perçinden tarihe giden yolda hangi belgeye ihtiyaç var?",
      steps: [
        { title: "Yüzeyi tara", text: "Işık soldan sağa kayarken yamanın üzerindeki iki perçini say. Bu izlere bakarak hangi işlemi tanıyabilirsin?" },
        { title: "Fişteki eylemi bul", text: "Müzenin kabul fişinde 1972 yılının altında hangi işlem yazılı? Bu tarihle tasın yüzeyinde gördüğün olayı eşleştirebilir misin?" },
        { title: "Eksik tarihi açık bırak", text: "Bağışı bir yıla yerleştirdik. Perçinlerin takıldığı zamanı belirlemek için üzerinde hangi ayrıntılar yazılı bir makbuz arardın?" },
      ],
      choices: {
        label: "Bağış dosyasına eklenen kayıt",
        options: ["Yalnız kabul fişi", "Tarihli tamir kaydı"],
        results: [
          "Yama iki perçinle tutturulmuş. 1972 tarihli fiş tasın bağış yoluyla müzeye girişini belgeliyor. Bu fişte onarımın yılı yok.",
          "Aynı tasa ait tamir kaydı iki perçini 1956’ya tarihlendiriyor. 1972’deki bağışla arasında 16 takvim yılı var. Tasın ne zaman yapıldığını hâlâ bilmiyoruz.",
        ],
        captions: [null, [
          null,
          "Aynı tasın dosyasında şimdi iki belge var. Hangisinde yamadaki perçinlerin sayısını, hangisinde bağışçının baş harflerini buldun?",
          "1956’daki onarımdan 1972’deki bağışa kadar kaç takvim yılı geçti? Bu iki tarih arasındaki her yıl tasın kullanıldığını söyleyebilir misin?",
        ]],
      },
      draw(g, t) {
        const { gold, teal, paper } = g.colors;
        const ctx = g.ctx, scan = g.phase(t, 0, 0.36), file = g.phase(t, 0.31, 0.63), link = g.phase(t, 0.62, 1);
        const oval = (x, y, rx, ry, fill, stroke) => {
          ctx.beginPath();
          ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
          if (fill) { ctx.fillStyle = fill; ctx.fill(); }
          if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); }
        };
        oval(223, 291, 178, 22, "#08141e");
        const copper = ctx.createLinearGradient(37, 0, 401, 0);
        const shine = 0.17 + 0.59 * scan;
        for (const [stop, color] of [[0, "#5e2d21"], [shine - 0.16, "#b15e38"], [shine, "#ffd192"], [shine + 0.17, "#b5623a"], [1, "#6d352c"]]) copper.addColorStop(stop, color);
        g.rect(140, 262, 160, 28, copper, "#713c2a", 3);
        oval(220, 288, 80, 9, copper, "#bc7042");
        ctx.beginPath();
        ctx.moveTo(36, 99);
        ctx.bezierCurveTo(64, 348, 376, 348, 404, 99);
        ctx.closePath();
        ctx.fillStyle = copper;
        ctx.fill();
        oval(220, 99, 184, 54, "#622e21", "#f9ba7b");
        oval(220, 105, 168, 39, "#8a482e", "#4b2b26");
        oval(220, 119, 141, 25, "#ac6342");
        for (let i = 0; i < 58; i++) {
          const y = 169 + i * 29 % 90, x = 220 + (i * 41 % 192 - 96) * (1 - (y - 169) / 260);
          oval(x, y, 6, 3, "#431f1826");
        }
        g.path([[245, 160], [353, 138], [341, 203], [249, 220]], "#592a25", 3, "#c47c53", true);
        for (const [x, y] of [[266, 186], [326, 174]]) {
          g.circle(x, y, 12, "#5c3028");
          g.circle(x - 2, y - 2, 9, "#b9603c");
          g.circle(x - 5, y - 5, 4, "#ffe2af");
          if (scan > x / 404) g.circle(x, y, 18, null, paper, 2);
        }
        for (const [i, date] of [g.choice ? "1956" : "?", "1972"].entries()) {
          const top = 44 + i * 145 + 20 * (1 - file);
          const missing = !i && !g.choice;
          g.rect(455, top, 310, 116, missing ? "#192f38" : sheet, missing ? "#94a6a8" : olive, 2);
          g.circle(473, top + 19, 6, "#10202b");
          g.text(610, top + 44, date, 34, missing ? gold : wine, "center");
          g.text(610, top + 86, i ? "Bağış  ·  A. K." : missing ? "Onarım yılı" : "Tamir  ·  2 perçin", 27, missing ? paper : ink, "center");
        }
        if (file) {
          const end = 361 + 94 * file;
          g.line(361, 162, end, 162 - 41 * file, teal, 3);
          g.circle(end, 162 - 41 * file, 6, teal);
        }
        g.text(400, 370, t < 0.32 ? "Yamadaki iki perçini bul." : t < 0.64 ? "1972 hangi olayın yılı?" :
          g.choice ? "1972 − 1956 = 16 yıl" : "Bağış 1972’de  ·  Onarım yılı açıkta", 26, paper, "center");
        if (link) {
          g.rect(552, 52, 116 * link, 48, "#d989362d", g.choice ? wine : gold, 3);
          g.rect(537, 198, 146 * link, 48, "#d989362d", wine, 3);
        }
      },
    },
    {
      slug: "tarihi-adres-ve-sokak-adi",
      title: "İki harita, bir han",
      lead: "Eski defterde adres “Çam Mahallesi, Değirmen Sokağı 6, Kemer Han yanı”. Bu iki örnek planda önce hanın avlusunu bul. Yeni planı eskisinin üzerine kaydırdığında sokaklar da çakışıyor mu?",
      steps: [
        { title: "Eski iz", text: "Kırmızı çizgi eski Değirmen Sokağı’nı gösteriyor. Sokak, avlulu hanın önünden geçiyor. Eski kayıttaki kapı numarasını aklında tut." },
        { title: "Planları hizala", text: "İki avlunun köşeleri ve kavşaklar üst üste gelince kesik çizginin izlediği yolu kontrol et. Hanın önünden geçen eski çizgiyle nerede buluşuyor?" },
        { title: "Kapıyı ara", text: "İki çizgi boyunca aynı köşeleri dönüyorsun. Belediye kararında da eski ve yeni adlar birlikte geçiyor. Kapı numarası hakkında hangi kayıt hâlâ eksik?" },
      ],
      choices: {
        label: "Belediye kararı",
        options: ["Sokak yeniden adlandırılmış", "Ayrı bir sokak açılmış"],
        results: [
          "Pınar Sokağı eski güzergâhı izliyor. Karar, Değirmen adının Pınar olarak değiştiğini doğruluyor. 6 numaralı kapının yeni numarası için ayrıca kayıt gerekir.",
          "Pınar Sokağı hanın arkasından geçiyor. Yeni yolun açılması, Değirmen Sokağı’ndaki 6 numarayı bu yeni yola taşımak için gerekçe sağlamıyor.",
        ],
        captions: [null, [
          null,
          "İki avlu ve kavşaklar çakışana kadar bekle. Yeni Pınar Sokağı hanın hangi tarafından geçiyor? Eski yolun çizgisi hâlâ seçiliyor mu?",
          "Karar, ayrı bir yolun açıldığını bildiriyor. Yalnız mahalle ve kapı numarasına bakarak dükkânı yeni yola yerleştirseydin haritada ne kadar uzağa düşerdin?",
        ]],
      },
      draw(g, t) {
        const { gold, paper, teal } = g.colors;
        const move = g.phase(t, 0.23, 0.73);
        const slide = 1 - move * move * (3 - 2 * move);
        const dx = slide * 58, dy = slide * 38;
        const path = [[61, 209], [161, 209], [200, 245], [519, 245], [555, 211], [670, 211]];
        const current = g.choice ? [[61, 118], [161, 118], [200, 84], [519, 84], [555, 118], [670, 118]] : path;
        const canvas = g.ctx;
        g.line(38, 31, 85, 31, "#e78974", 6);
        g.text(99, 39, "Değirmen Sokağı", 23, paper);
        for (let i = 0; i < 3; i++) g.line(436 + i * 18, 31, 445 + i * 18, 31, teal, 5);
        g.text(501, 39, "Pınar Sokağı", 23, paper);
        g.rect(26, 59, 681, 235, "#ecd9b2", "#b29a6e");
        for (const x of [54, 236, 454, 605]) {
          for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 2; j++) {
              g.rect(x + 48 * j, 132 + i * 16, 43, 12, i % 2 ? "#ba9a72" : "#d4b485");
            }
          }
        }
        for (const x of [161, 555]) g.line(x, 63, x, 290, "#fff6d8", 16);
        g.rect(343, 107, 97, 94, "#97684a", "#795334", 2);
        g.rect(362, 125, 59, 57, "#f3dda7", "#795334", 2);
        g.rect(385, 179, 13, 22, "#f3dda7");
        g.text(392, 228, "Kemer Han", 20, ink, "center");
        const trace = (points, fraction, col, width) => {
          const x = points[0][0] + (points.at(-1)[0] - points[0][0]) * fraction;
          const k = Math.max(1, points.findIndex(p => p[0] >= x));
          const [a, b] = points[k - 1], [u, v] = points[k];
          const y = b + (v - b) * (x - a) / (u - a);
          g.path([...points.slice(0, k), [x, y]], col, width);
          return [x, y];
        };
        g.path(path, "#fff6d8", 16);
        const tip = trace(path, g.phase(t, 0, 0.29), wine, 12);
        g.circle(...tip, 7, wine, "#fff6d8");
        if (t > 0.21) {
          canvas.save();
          canvas.globalAlpha = g.phase(t, 0.21, 0.33);
          canvas.translate(dx, dy);
          g.rect(26, 59, 681, 235, "#2cae9c1d", "#00776b", 3);
          g.rect(343, 107, 97, 94, null, "#00776b", 3);
          g.rect(362, 125, 59, 57, null, "#00776b", 3);
          for (const x of [161, 555]) g.line(x, 64, x, 289, "#00776b", 2);
          if (g.choice) g.path(current, "#fff6d8", 13);
          canvas.setLineDash([12, 14]);
          g.path(current, "#006d69", 9);
          g.path(current, teal, 5);
          canvas.setLineDash([]);
          if (t > 0.69) {
            const dot = trace(current, g.phase(t, 0.69, 1), "#0000", 1);
            g.circle(...dot, 9, teal, blue, 3);
          }
          canvas.restore();
        }
        const note = t < 0.28 ? "Eski adres  ·  Çam Mahallesi, Değirmen Sokağı 6" :
          t < 0.73 ? "İki planda da hanın avlusunu bul." :
            g.choice ? "Yeni yol  ·  Hanın iki yanında iki ayrı sokak" : "Yeni ad  ·  İki çizgi de hanın önünden geçiyor";
        g.text(400, 371, note, 23, paper, "center");
      },
    },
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
    } else if (mode === "esya") {
      for (let i = 0; i < 3; i++) {
        const xx = 210 + i * 78;
        const ca = i < 1 ? teal : gold;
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
      if (g.choice) {
        g.line(375, y, 432, y, gold, 2);
        g.line(479, y, 526, y, gold, 2);
        g.line(446, y - 10, 464, y + 10, gold, 2);
        g.line(464, y - 10, 446, y + 10, gold, 2);
        g.text(602, y + 8, "Eski 4 / yeni 14", 19, gold, "center");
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
    "Çalışma kâğıdına eklenen ikinci fiili izle. Karalanan sözcük metnin hangi eski durumunu saklıyor?",
    "Kök ve ek yazımındaki harfleri yan yana getir. Güncel aktarım kaynak metinde hangi izi değiştiriyor?",
    "Bir sayfanın dibindeki sözcük sonraki yaprağın başına işaret edebilir. İki yaprağı izle.",
    "Sayfa daralınca aynı sözcük alt satıra düşüyor. Dizenin sonu bundan nasıl ayırt edilir?",
    "Solda belediyenin gelen evrakı var. Sağdaki kaydın numarasını ve kimde tutulduğunu kontrol et.",
    "Kapı numaraları eşleşince hane ile envanter birleşiyor. Bir tencere kaç kişiyi temsil eder?",
    "Mektup yazılıyor, yola çıkıyor ve yerine ulaşıyor. Üç tarihlendirme aynı olaya mı ait?",
    "Gazetenin iki baskısında aynı toplantı için hangi saatler veriliyor? Akşam sayfasında bir düzeltme olup olmadığını denetle.",
    "Tarife ile halatın alındığı anı ayrı saatlerde izle. Defterdeki saat tarifenin önünde mi, gerisinde mi?",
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
  };
  const scenes = {};
  let leafIndex = 0;
  for (const r of records) {
    if (r.draw) {
      const { slug, ...scene } = r;
      scenes[slug] = scene;
      continue;
    }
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
      lead: leads[leafIndex++],
      steps: [
        { title: stepA, text: bodyA },
        { title: stepB, text: bodyB },
        { title: stepC, text: bodyC },
      ],
      draw(g, t) {
        const q = g.phase(t, 0.18, 0.72),
          a = g.phase(t, 0, 0.33);
        leaf(g, 77, 62, 300, 207, -0.036, left, linesA, keyA, a, "");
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
        foot(g, kind, t, slug, keyA, g.choice ? alternative.key : keyB);
      },
    };
  }
  window.AcelyaScenes.register(scenes);
})();
