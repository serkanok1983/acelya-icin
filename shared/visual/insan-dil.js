// Sözcükleri, sesleri ve anlatıdaki somut izleri hareketli sayfada oku.
(() => {
  "use strict";
  const scenes = {},
    ink = "#302d31",
    red = "#994b40",
    sea = "#26716b",
    honey = "#ab7732";
  function book(g) {
    g.rect(37, 43, 726, 310, "#493d37");
    g.rect(32, 36, 727, 310, "#c3a989");
    g.path(
      [
        [29, 31],
        [394, 38],
        [403, 47],
        [411, 38],
        [763, 31],
        [763, 337],
        [412, 345],
        [401, 349],
        [392, 344],
        [29, 338],
      ],
      "#997f64",
      2,
      "#f4e6c8",
      true,
    );
    g.line(401, 51, 401, 330, "#d4ba96", 1.5);
    for (let i = 0; i < 6; i++) {
      g.line(46, 44 + i * 3, 204 - i * 6, 45 + i * 3, "#e9d7ba", 1);
      g.line(603, 327 - i * 2, 749, 324 - i * 2, "#decaac", 1);
    }
  }
  function serif(g, x, y, s, size = 32, color = ink, align = "center") {
    let c = g.ctx;
    c.font = "italic " + size + "px Georgia, serif";
    c.fillStyle = color;
    c.textAlign = align;
    c.textBaseline = "alphabetic";
    c.fillText(s, x, y);
  }
  function add(slug, title, lead, steps, paint, options) {
    scenes[slug] = {
      title,
      lead,
      steps: steps.map(([title, text]) => ({ title, text })),
      draw(g, t) {
        book(g);
        paint(g, t);
      },
    };
    if (options) scenes[slug].choices = { label: "Okuma", options };
  }
  function caption(g, s) {
    g.text(400, 380, s, 18, g.colors.paper, "center");
  }
  function clock(g, x, y, r, t = 0, hourAngle = 0.7) {
    g.line(x, y + r, x, y + r + 57, ink, 6);
    g.circle(x, y, r, "#fcf4e1", ink, 3);
    for (let i = 0; i < 12; i++) {
      let a = (i * Math.PI) / 6;
      g.circle(x + (r - 6) * Math.sin(a), y - (r - 6) * Math.cos(a), 1.8, honey);
    }
    g.line(x, y, x + r * 0.43 * Math.sin(hourAngle), y - r * 0.43 * Math.cos(hourAngle), ink, 3);
    g.line(x, y, x + (r - 9) * Math.sin(t), y - (r - 9) * Math.cos(t), red, 2);
  }
  function bowl(g, x, y) {
    g.path(
      [
        [x - 46, y],
        [x + 46, y],
        [x + 31, y + 20],
        [x + 10, y + 28],
        [x - 12, y + 28],
        [x - 31, y + 20],
      ],
      ink,
      2,
      "#9baeb1",
      true,
    );
    g.line(x - 41, y + 2, x + 41, y + 2, "#d5edf0", 3);
  }
  function key(g, x, y, s = 1) {
    g.circle(x, y, 9 * s, null, honey, 4 * s);
    g.line(x + 9 * s, y, x + 39 * s, y, honey, 5 * s);
    g.line(x + 31 * s, y, x + 31 * s, y + 8 * s, honey, 4 * s);
  }
  function lantern(g, x, y, s = 1) {
    let c = g.ctx;
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    g.path(
      [
        [-26, -42],
        [26, -42],
        [34, 35],
        [-34, 35],
      ],
      ink,
      3,
      "#a8bdb2",
      true,
    );
    g.rect(-39, 36, 78, 8, "#6d5b50");
    g.rect(-32, -52, 64, 10, "#6d5b50");
    g.path(
      [
        [-20, -52],
        [-15, -73],
        [14, -73],
        [20, -52],
      ],
      ink,
      3,
    );
    g.path(
      [
        [-31, -38],
        [0, 31],
        [29, -38],
      ],
      "#718a83",
      2,
    );
    c.restore();
  }
  function plates(g, t, parts, explanation) {
    let c = g.ctx;
    c.font = "bold 28px Georgia,serif";
    let widths = parts.map((s) => Math.max(44, c.measureText(s).width + 13));
    let total = widths.reduce((a, b) => a + b, 0);
    let start = 400 - total / 2;
    parts.forEach((s, i) => {
      let p = g.phase(t, 0.05 + (i * 0.36) / parts.length, 0.52 + (i * 0.4) / parts.length);
      let x = start + (i - (parts.length - 1) / 2) * (1 - p) * 13,
        y = 174 + (1 - p) * (i % 2 ? -46 : 46);
      g.rect(x, y - 35, widths[i] - 2, 52, i ? "#e7cb9b" : "#bed5bf", "#a49878", 1);
      serif(g, x + widths[i] / 2, y + 1, s, 27);
      start += widths[i];
    });
    serif(g, 400, 277, explanation, 26, sea);
  }
  const lex = [
    [
      "sozdizimi-ve-dilbilgisi",
      "Bir sözcüğün içindeki basamaklar",
      "Parçalar yerlerine gelirken bir eylemin nasıl bir ad öbeği içinde kullanılabildiğini izle.",
      ["oku", "yabil", "ecek", "ler", "imiz", "den"],
      "okuyabileceklerimizden",
      "Eylem kökü",
      "“Oku” tek başına eylemi adlandırır.",
      "Yeterlik ve zaman",
      "“Okuyabilecek” biçimi gelecek bir olana işaret eder. Sözcüğün içindeki y sesi iki ünlüyü birbirine bağlar.",
      "Bir grubun içinden",
      "Çoğul, iyelik ve ayrılma parçaları “okuyabileceklerimiz arasından” anlamını kurar.",
    ],
    [
      "turkce-dilbilgisinin-temelleri",
      "Kitap nasıl bir yere dönüşür?",
      "Aynı köke gelen dört parça anlamı adım adım değiştiriyor.",
      ["kitap", "lık", "lar", "ımız", "da"],
      "kitaplıklarımızda",
      "Nesne",
      "Kök bir nesneyi adlandırır.",
      "Yeni ad",
      "“-lık” eklenince kitapların konduğu eşyanın adı oluşur.",
      "Yer bildir",
      "Çoğuldan sonra gelen iyelik ve bulunma ekleri kitaplıkların kiminle ilişkili olduğunu ve konumu anlatır.",
    ],
    [
      "turkcenin-ses-yapisi",
      "Kökün ardından ses seçimi",
      "Ağaç sözcüğünden başlayarak her yeni ekte hangi ünlünün ve ünsüzün duyulduğunu izle.",
      ["ağaç", "lığ", "ı", "ndan"],
      "ağaçlığından",
      "Türet",
      "Ağaç kökü “-lık” ile birleşince “ağaçlık” olur.",
      "Yumuşama",
      "Ünlüyle başlayan iyelik eki önünde türemiş sözcüğün sonundaki k, ğ olur.",
      "Bağlantı",
      "İyelikli biçime ayrılma eki geldiğinde arada n duyulur. Sonuç “ağaçlığından”dır.",
    ],
  ];
  lex.forEach(([slug, title, lead, parts, result, ...s]) =>
    add(
      slug,
      title,
      lead,
      [
        [s[0], s[1]],
        [s[2], s[3]],
        [s[4], s[5]],
      ],
      (g, t) => {
        plates(g, t, parts, result);
        caption(g, "Okuma yönü  →");
      },
    ),
  );
  add(
    "anlambilim-ve-edimbilim",
    "Aynı ziyaretler, iki kapsam",
    "Görev çizelgesinde üç hemşire ile dört hastanın ziyaretleri işaretleniyor.",
    [
      ["Satırı oku", "Her satır bir hemşire, her sütun bir hastadır. Bir mühür bir ziyareti gösterir."],
      [
        "Bir hemşire",
        "“Bir hemşire her hastayı ziyaret etti” diyebilmek için en az bir satırın dolu olması gerekir.",
      ],
      [
        "Her hasta",
        "“Her hastayı bir hemşire ziyaret etti” diyebilmek için her sütunda en az bir mühür yeter. Aynı kişinin tüm sütunlarda bulunması gerekmez.",
      ],
    ],
    (g, t) => {
      let cells = g.choice
        ? [
            [0, 0],
            [1, 1],
            [2, 2],
            [1, 3],
          ]
        : [
            [1, 0],
            [1, 1],
            [1, 2],
            [1, 3],
          ];
      for (let x = 0; x < 4; x++) g.text(283 + x * 82, 99, "H" + (x + 1), 20, ink, "center");
      for (let y = 0; y < 3; y++) {
        g.text(186, 145 + y * 58, "Hemşire " + (y + 1), 18, ink, "right");
        for (let x = 0; x < 4; x++) g.rect(251 + x * 82, 115 + y * 58, 64, 44, null, "#b8a98e", 1.4);
      }
      cells.forEach(([r, c], i) => {
        let p = g.phase(t, i * 0.16, 0.3 + i * 0.16);
        if (p) g.circle(283 + c * 82, 137 + r * 58, 13 * p, sea);
      });
      caption(
        g,
        g.choice ? "Dört hastayı farklı kişiler ziyaret etti." : "Bir kişi dört hastayı da ziyaret etti.",
      );
    },
    ["Dolu satır", "Dağılmış ziyaretler"],
  );
  add(
    "anlati-yapisi-ve-edebiyat-cozumlemesi",
    "Olay zamanı ile anlatma zamanı",
    "Odysseia dersindeki on iki parçanın hangi olay zamanlarına döndüğünü izle.",
    [
      ["Anlatma sırası", "Üst sıradaki her düğüm, metinde karşımıza çıkan bir parçadır."],
      [
        "Olay sırası",
        "Alt sıradaki sayılar kurmaca dünyanın zamanını gösterir. İki anlatı parçası aynı yedinci zamana bağlanır.",
      ],
      [
        "Geri dönüş",
        "Sekizinci parçanın altındaki 6, hemen önceki 11’den erkendir. Anlatım ilerlerken olay zamanı geriye döner.",
      ],
    ],
    (g, t) => {
      let order = [7, 7, 2, 3, 4, 5, 11, 6, 8, 9, 1, 10],
        k = Math.min(11, Math.floor(t * 12));
      for (let i = 0; i < 12; i++) {
        let x = 77 + i * 58;
        g.circle(x, 115, 10, i <= k ? red : "#c4af90");
        g.text(x, 93, i + 1, 16, ink, "center");
        if (i < 11) {
          g.circle(83 + i * 63, 268, 10, sea);
          g.text(83 + i * 63, 302, i + 1, 16, ink, "center");
        }
        if (i <= k)
          g.line(x, 126, 83 + (order[i] - 1) * 63, 254, i === k ? red : "#af9f83", i === k ? 4 : 1.2);
      }
      caption(g, "Yukarıda anlatım sırası  •  aşağıda olay zamanı");
    },
  );
  add(
    "anlatim-teknikleri",
    "Bakış açısının sınırı",
    "Defne masaya bakıyor. Anlatıcının hangi kişinin düşüncesine eriştiğini değiştir.",
    [
      ["Oda", "Masa ve anahtarın yokluğu dışarıdan gözlenebilir."],
      ["Defne", "“Yusuf’un neden beklediğini anlayamadı” cümlesi ile Defne’nin bilgisine erişiriz."],
      ["Yusuf", "Yusuf’un gerekçesini de söyleyen bir anlatıcı, okura Defne’nin bilmediği bir şey verir."],
    ],
    (g, t) => {
      g.rect(286, 211, 223, 14, "#97744f");
      g.rect(305, 225, 11, 56, "#97744f");
      g.rect(481, 225, 11, 56, "#97744f");
      for (let i = 0; i < 2; i++) {
        let x = 203 + 390 * i;
        g.circle(x, 158, 24, i ? "#a87b60" : "#79968f");
        g.path(
          [
            [x - 36, 249],
            [x - 26, 192],
            [x, 182],
            [x + 26, 192],
            [x + 36, 249],
          ],
          null,
          0,
          i ? "#916953" : sea,
          true,
        );
        g.text(x, 287, i ? "Yusuf" : "Defne", 19, ink, "center");
      }
      let x = g.choice ? 593 : 203;
      g.circle(x, 158, 33 + 13 * t, null, red, 2);
      caption(g, g.choice ? "Yusuf bekleyişinin nedenini biliyor." : "Defne bekleyişin nedenini bilmiyor.");
    },
    ["Defne’nin bilgisi", "Yusuf’un bilgisi"],
  );
  add(
    "aruz-ve-hece-olcusu",
    "Bir dizeye iki ayrı ölçü",
    "“Beni candan usandırdı” parçasında sayma ile ağırlıklandırmayı karşılaştır.",
    [
      ["Hecelere ayır", "Be-ni-can-dan-u-san-dır-dı sekiz hecedir."],
      [
        "Ağırlığı gör",
        "Çizimde açık hece küçük, kapalı hece büyük bir taşla gösterilir. Burada sözlükteki hece yapısını izliyorsun.",
      ],
      [
        "Kalıpla karşılaştır",
        "Aruz uygulamasında hecenin mısradaki yeri, ulama ve imale gibi okumalar ayrıca tartışılır. Hece sayısı tek başına kalıbı vermez.",
      ],
    ],
    (g, t) => {
      ["be", "ni", "can", "dan", "u", "san", "dır", "dı"].forEach((h, i) => {
        let x = 100 + 85 * i,
          closed = [2, 3, 5, 6].includes(i),
          lift = 16 * Math.sin(Math.PI * g.phase(t, i * 0.09, 0.25 + i * 0.09));
        g.circle(x, 195 - lift, g.choice ? (closed ? 30 : 16) : 23, i <= t * 8 ? sea : "#c3b18d");
        serif(g, x, 147, h, 26);
      });
      caption(
        g,
        g.choice ? "Kapalı heceler büyük taşlarla gösteriliyor." : "Her hece bir vuruş yerini tutuyor.",
      );
    },
    ["Hece sayısı", "Açık ve kapalı"],
  );
  add(
    "dram-ve-tiyatro",
    "Mühür ne zaman kırıldı?",
    "Bir sahne yönergesinden tanıma anına giden üç somut izi takip et.",
    [
      ["Mühür", "Yazılı yönerge sahnede görünür bir eyleme dönüşür. Mührün iki yarısı birbirinden ayrılır."],
      ["Söz", "Bekçinin “Bu mühür senindi” sözü, nesneyi kişinin geçmişine bağlar."],
      [
        "Tepki",
        "Anahtarın düşüşü karakterin bedensel tepkisidir. Tanıma anını sözle birlikte yorumlayabilirsin.",
      ],
    ],
    (g, t) => {
      let p = g.phase(t, 0.13, 0.5);
      for (let i = 0; i < 2; i++) {
        let ctx = g.ctx;
        ctx.save();
        ctx.translate(235 + (i ? 1 : -1) * (2 + 18 * p), 180);
        ctx.beginPath();
        ctx.rect(i ? 0 : -50, -52, 50, 104);
        ctx.clip();
        g.circle(0, 0, 47, red, "#713d34", 3);
        g.circle(0, 0, 32, null, "#d3a684", 2);
        ctx.restore();
      }
      key(g, 515, 141 + 94 * g.phase(t, 0.58, 0.95), 1.6);
      caption(
        g,
        t < 0.47 ? "[Mühür kırılır.]" : t < 0.72 ? "“Bu mühür senindi.”" : "[Anahtar elinden düşer.]",
      );
    },
  );
  add(
    "edebiyat-akimlari",
    "Memurun iki yönü",
    "Tren uzaklaşırken anahtarın hangi yöne gittiğini izle.",
    [
      ["Yer", "Gişe memuru perondadır. Tren gidebileceği yönü gösterir."],
      ["Söz", "“Görevim burada kalmak” sözünün yanında trenin ayrılması görünür hâle gelir."],
      [
        "Eylem",
        "Memur anahtarı amirine götürür. Aynı ayrılış sahnesi ödev, istek ve geçim üzerinden ayrı ayrı yorumlanabilir.",
      ],
    ],
    (g, t) => {
      let ctx = g.ctx;
      ctx.save();
      ctx.beginPath();
      ctx.rect(47, 71, 704, 191);
      ctx.clip();
      for (let i = 0; i < 3; i++) {
        let x = 78 + i * 176 + 210 * t;
        g.rect(x, 93, 168, 73, "#527d78", ink);
        for (let k = 0; k < 4; k++) g.rect(x + 9 + k * 39, 103, 25, 29, "#d5dcc9");
        g.circle(x + 25, 170, 10, ink);
        g.circle(x + 142, 170, 10, ink);
      }
      ctx.restore();
      g.line(54, 182, 746, 182, ink, 3);
      key(g, 534 - 261 * t, 245, 1.15);
      caption(g, "Tren sağa giderken anahtar meydana dönüyor.");
    },
  );
  function square(g, t) {
    clock(g, 226, 145, 51, t * 0.6);
    bowl(g, 526, 225);
    g.line(90, 258, 702, 258, honey, 2);
  }
  add(
    "edebiyat-elestirisi-bicim-ve-gosterge",
    "Meydanda saat ve tas",
    "Yeni saatin yanında eski su tası duruyor. Metnin bu iki nesneyi nasıl yan yana getirdiğini oku.",
    [
      ["Saat", "Kadran kamusal zamanı okunur kılar."],
      ["Tas", "Her sabah bırakılan su, aynı meydanda yinelenen farklı bir eylemin izidir."],
      [
        "Karşılaşma",
        "İki nesneyi aynı bakışta görmek, yeni düzen ile eski alışkanlık arasındaki ilişkiyi yorumlamayı mümkün kılar.",
      ],
    ],
    (g, t) => {
      square(g, t);
      let x = 226 + 300 * g.phase(t, 0.2, 0.9);
      g.line(x - 36, 282, x + 36, 282, red, 3);
      caption(g, "Kadran ve kap  •  aynı meydanda iki işaret");
    },
  );
  add(
    "edebiyat-elestirisi-okur-ve-toplum",
    "Tası bırakan görünmüyor",
    "İki olası okuma aynı tasın karşısında duruyor. Metin hangisini doğruluyor?",
    [
      ["Ayrıntı", "Saatin altında bir tas ve içinde su görüyoruz."],
      [
        "Boşluk",
        "Su bırakma eyleminin sahibi belirtilmez. Sahiplik hakkında kurduğun varsayım okura aittir.",
      ],
      [
        "Kanıt",
        "İki farklı elin tası bırakabildiğini gör. İkisini ayırmak için metinde yeni bir iz aramak gerekir.",
      ],
    ],
    (g, t) => {
      square(g, t);
      let x = (g.choice ? 671 : 393) + (g.choice ? -1 : 1) * 68 * g.phase(t, 0.15, 0.85),
        y = 204;
      g.line(x + (g.choice ? 55 : -55), y - 13, x, y, g.choice ? "#ad7665" : "#64877b", 13);
      g.circle(x, y, 8, honey);
      caption(g, g.choice ? "İkinci okurun varsayımı" : "İlk okurun varsayımı");
    },
    ["Soldan gelen el", "Sağdan gelen el"],
  );
  add(
    "edebiyatta-imge-ve-soz-sanatlari",
    "Camın üzerinde bir kabuk",
    "Fener camında tuz birikiyor. “Kabuk gibi” sözünün gözünde hangi ayrıntıyı büyüttüğünü incele.",
    [
      ["Nesne", "Fenerin camı ve deniz tuzu, betimlemenin görülebilen ayrıntılarıdır."],
      ["Doku", "İnce çizgiler birleşerek kuru, kırılgan bir yüzey oluşturur."],
      [
        "Benzetme",
        "“Kabuk gibi” sözü camın üstündeki tuz tabakasının dokusunu başka bir deneyimle ilişkilendirir.",
      ],
    ],
    (g, t) => {
      lantern(g, 202, 199, 1.45);
      g.circle(554, 185, 79, "#a5b8b1", ink, 3);
      for (let i = 0; i < 13; i++) {
        let a = i * 2.4,
          r = 18 + 4 * i,
          x = 554 + r * Math.cos(a),
          y = 185 + r * Math.sin(a);
        let p = g.phase(t, i * 0.035, 0.53 + i * 0.035);
        g.path(
          [
            [x - 13 * p, y + 7 * p],
            [x, y],
            [x + 8 * p, y - 11 * p],
            [x + 17 * p, y - 7 * p],
          ],
          "#f5e7d0",
          2.5,
        );
      }
      caption(g, "“Tuz, camın üzerinde ince bir kabuk gibi çatladı.”");
    },
  );
  add(
    "etimoloji-ve-dil-aileleri",
    "Tek sözcükten ses dizisine",
    "Üç örnekte İngilizce f ile Latince p sesinin aynı konumda karşılaşmasını izle.",
    [
      [
        "Bir çift",
        "Father ve pater anlamca yakındır. Bir çift sözcük tek başına düzenli ses denkliği kurmaya yetmez.",
      ],
      [
        "Yineleme",
        "Fish ile piscis ve foot ile ped- aynı başlangıç denkliğine yeni örnekler verir. Ped-, Latince ayak adının çekimde görülen gövdesidir.",
      ],
      [
        "Sınama",
        "Yeni çiftlerde benzer konumda aynı denklik aranır. Ödünçleme ve tesadüf gibi olasılıklar da açıklamada hesaba katılır.",
      ],
    ],
    (g, t) => {
      [
        ["father", "pater"],
        ["fish", "piscis"],
        ["foot", "ped-"],
      ].forEach(([a, b], i) => {
        let y = 123 + i * 70;
        serif(g, 255, y, a, 33);
        serif(g, 550, y, b, 33);
        let p = g.phase(t, i * 0.19, 0.48 + i * 0.19);
        g.line(321, y - 8, 321 + 153 * p, y - 8, red, 3);
      });
      caption(g, "İngilizce f  ↔  Latince p");
    },
  );
  add(
    "karakter-ve-karakter-psikolojisi",
    "Söz ile cebin arasındaki mesafe",
    "Defne’nin sözü ile anahtarı bıraktığı yeri birlikte incele.",
    [
      ["Söz", "Defne bekçinin “Kural kuraldır” sözünü tekrarlar."],
      ["Eylem", "Anahtarı arkadaşının paltosunun cebine koyar."],
      [
        "Yorum",
        "Kuralı savunuyor görünen bir söz ile arkadaşına yardım edebilecek bir eylem yan yana gelir. Gerekçe, sonraki kanıtlarla sınanacak bir yorumdur.",
      ],
    ],
    (g, t) => {
      let p = g.phase(t, 0.27, 0.85);
      serif(g, 218, 158, "“Kural kuraldır.”", 29);
      g.path(
        [
          [489, 102],
          [534, 82],
          [569, 100],
          [593, 218],
          [570, 226],
          [562, 177],
          [567, 292],
          [469, 292],
          [476, 177],
          [459, 226],
          [438, 212],
        ],
        ink,
        3,
        "#79918c",
        true,
      );
      key(g, 358 + 151 * p, 161 + 52 * p, 0.85);
      g.path(
        [
          [493, 213],
          [538, 213],
          [534, 240],
          [500, 249],
        ],
        ink,
        2,
        "#657e78",
        true,
      );
      caption(g, "Söylenen söz ve yapılan iş ayrı kanıtlar sunar.");
    },
  );
  add(
    "metinlerarasilik-ve-uyarlama",
    "Saatin sustuğunu kim söylüyor?",
    "Aynı bilgi doğrudan anlatılabilir ya da bir defterdeki cümleye dayandırılabilir.",
    [
      ["Olay", "Saat dörtte duruyor. Olay çizimde iki sürümde de aynı kalır."],
      ["Ses", "İlk sürümde bilgi anlatıcının sözüdür. İkincisinde anlatıcı defterde yazılanı aktarır."],
      [
        "Dayanak",
        "Defterin doğruluğu sorgulanabilirse ikinci sürümde saat hakkındaki bilgimizi yeniden tartmak gerekir.",
      ],
    ],
    (g, t) => {
      const minute = 56 + 4 * g.phase(t, 0, 0.55);
      clock(g, 218, 166, 54, (minute * Math.PI) / 30, ((3 + minute / 60) * Math.PI) / 6);
      if (g.choice) {
        g.rect(448, 95, 242, 153, "#e1c599", ink);
        for (let n = 0; n < 4; n++) g.line(466, 142 + 21 * n, 670, 142 + 21 * n, "#b6a785", 1);
      }
      serif(g, 559, 169, "Saat tam dörtte", 24);
      serif(g, 559, 205, "sustu.", 26, red);
      caption(g, g.choice ? "Anlatıcı defterden aktarıyor." : "Anlatıcı olayı doğrudan bildiriyor.");
    },
    ["Anlatıcının sözü", "Defterdeki kayıt"],
  );
  add(
    "siir-cozumleme",
    "Rüzgârın iki fiili",
    "Camı yalayan bir rüzgâr ile camı sarsan bir rüzgârın hareketlerini karşılaştır.",
    [
      ["Duyum", "“Dilimde bir tuz kıyısı” dizesi tat ve dokunma duyularına seslenir."],
      ["Fiil", "“Yalayan” cam boyunca kayan bir hareketi, “sarsan” camın yerinden oynamasını çağrıştırır."],
      [
        "Bağ",
        "Dil ile yalama arasındaki bağ, fiili değiştirdiğinde zayıflar. Sözcük seçimi iki dize arasındaki ilişkiyi değiştirir.",
      ],
    ],
    (g, t) => {
      let dx = g.choice ? 6 * Math.sin(t * 40) : 0;
      g.rect(296 + dx, 76, 210, 198, "#b4c9c3", "#745f4c", 6);
      g.line(400 + dx, 79, 400 + dx, 272, "#8b7761", 3);
      for (let i = 0; i < 4; i++) {
        let pts = [];
        for (let n = 0; n < 54; n++) {
          let x = 85 + n * 9,
            y = 143 + i * 25 + Math.sin(n * 0.14 - t * 5 + i) * 13;
          pts.push([x, y]);
        }
        g.path(pts, sea, 2);
      }
      caption(g, g.choice ? "“Camı sarsan rüzgâr”" : "“Camı yalayan rüzgâr”");
    },
    ["Yalayan", "Sarsan"],
  );
  add(
    "turlerin-poetikasi",
    "Aynı kapı, farklı beklenti",
    "Üç vuruşu ve eksik anahtarı gözle. Tür beklentisi ilk sorunu nasıl değiştiriyor?",
    [
      ["Olay", "Kapıya içeriden üç kez vurulur."],
      ["Geçmiş karar", "“Emri veren bendim” sözü görevlinin daha önce aldığı kararı açığa çıkarır."],
      [
        "Engel",
        "Anahtarın yokluğu yeni bir engeldir. Faili arayan okuma ile geçmiş kararın bedelini arayan okuma aynı izleri farklı tartar.",
      ],
    ],
    (g, t) => {
      g.rect(174, 73, 140, 218, "#aa8060", ink, 4);
      g.rect(187, 88, 110, 76, null, "#805a47", 2);
      g.circle(285, 198, 6, honey);
      let p = Math.sin(Math.PI * ((t * 3) % 1));
      g.circle(246, 174, 12 + 25 * p, null, red, 2);
      g.rect(502, 185, 88, 81, null, "#a69276", 2);
      serif(g, 547, 143, "Anahtar?", 27);
      caption(g, "Üç vuruş  •  eski emir  •  boş cep");
    },
  );
  add(
    "akademik-yazma-ve-kaynak-kullanimi",
    "Alıntının sınır çizgisi",
    "Birincil metnin sözleri ile okurun çıkardığı sonucu sayfada ayır.",
    [
      ["Söz", "Diyet’teki “tek başına, gece gündüz” ifadesi kaynak metinden gelir."],
      ["İşaret", "Tırnaklar aktarılan kelimelerin başladığı ve bittiği yeri görünür kılar."],
      [
        "Yorum",
        "Yalnızlık ya da çalışma düzeni üzerine kurulan çıkarım yazara aittir. Alıntı ile yorumun bağını açıklamak, okurun dayanağı denetlemesini sağlar.",
      ],
    ],
    (g, t) => {
      serif(g, 400, 146, "tek başına, gece gündüz", 38);
      let p = g.phase(t, 0.12, 0.7);
      serif(g, 170 + 20 * p, 141, "“", 54, red);
      serif(g, 633 - 20 * p, 141, "”", 54, red);
      g.line(208, 164, 208 + 385 * p, 164, red, 2);
      serif(g, 400, 237, "Yalnız çalışan bir usta.", 27, sea);
      caption(g, "Üstte kaynak sözleri  •  altta okurun yorumu");
    },
  );
  add(
    "uslup-istatistigi-ve-yazar-tanima",
    "Bir denemede üç küçük sözcük",
    "Federalist 49’daki üç sözcüğün her geçişi bir dizgi taşıyla temsil ediliyor.",
    [
      ["Sayı", "1.646 sözcüklük metinde “upon” hiç geçmez, “whilst” bir kez, “on” on altı kez görülür."],
      [
        "Karşılaştır",
        "Yazar örnekleri farklı uzunluktaysa ham sayıları doğrudan karşılaştıramazsın. Aynı uzunluk başına sıklığı hesaplaman gerekir.",
      ],
      ["Sınır", "Bir metinde bir sözcüğün görülmemesi, yazarın onu hiç kullanmadığı anlamına gelmez."],
    ],
    (g, t) => {
      [
        ["upon", 0],
        ["whilst", 1],
        ["on", 16],
      ].forEach(([w, n], i) => {
        let y = 112 + i * 73;
        serif(g, 159, y, w, 27);
        g.text(689, y, n, 22, ink, "center");
        for (let j = 0; j < n; j++) {
          let p = g.phase(t, j * 0.032, 0.42 + j * 0.032);
          g.rect(230 + j * 26, y - 23, 19, 28 * p, sea);
        }
      });
      caption(g, "Her taş bir kullanım  •  metin uzunluğu 1.646 sözcük");
    },
  );
  add(
    "zipf-yasasi-ve-dil-istatistigi",
    "Küçük bir metnin sıklık sırası",
    "Altı sözcüklük bir örnekte her tekrar aynı sözcüğün dizgi sütununa taşınıyor.",
    [
      ["Metin", "“Kuş uçar, kuş konar, kuş susar.” Noktalama ve büyük harf farkını kaldır."],
      ["Say", "Altı sözcük kullanımında “kuş” üç, öteki üç sözcük birer kez görünür."],
      [
        "Sırala",
        "En sık sözcük başa gelir, diğerleri eşit sıradadır. Bu küçük örnek sıralamanın nasıl yapıldığını gösterir. Zipf ilişkisini sınamak için daha büyük bir bütünce gerekir.",
      ],
    ],
    (g, t) => {
      let words = ["kuş", "uçar", "kuş", "konar", "kuş", "susar"],
        rank = [0, 1, 0, 2, 0, 3],
        stack = [0, 0, 1, 0, 2, 0];
      words.forEach((w, i) => {
        let p = g.phase(t, i * 0.065, 0.56 + i * 0.065);
        let x = (96 + i * 120) * (1 - p) + (164 + rank[i] * 153) * p,
          y = 130 * (1 - p) + (261 - stack[i] * 42) * p;
        g.rect(x - 38, y - 29, 76, 37, rank[i] ? "#dfc49a" : "#a3c2ab", "#988062");
        serif(g, x, y, w, 23);
      });
      caption(g, "Altı kullanım  •  dört farklı sözcük");
    },
  );
  window.AcelyaScenes.register(scenes);
})();
