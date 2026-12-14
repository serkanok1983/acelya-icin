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
  function add(slug, title, lead, steps, paint, options, results) {
    scenes[slug] = {
      title,
      lead,
      steps: steps.map(([title, text]) => ({ title, text })),
      draw(g, t) {
        book(g);
        paint(g, t);
      },
    };
    if (options) scenes[slug].choices = { label: "Okuma", options, results };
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
      "Okuma listesi hazırlıyorsun. “Bu ay okuyabileceklerimiz” ile “bu ay okuyabileceklerimizden biri” arasında hangi ek fark yaratıyor?",
      ["oku", "yabil", "ecek", "ler", "imiz", "den"],
      "okuyabileceklerimizden",
      "Eylem kökü",
      "“Oku” tek başına eylemi adlandırır.",
      "Yeterlik ve zaman",
      "“Okuyabilmek” bir işi yapabilecek durumda olmayı anlatır. “Okuyabilecek” dediğinde bunu geleceğe taşırsın. Aradaki y, iki ünlüyü birbirine bağlar.",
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
  const inflections = {
    "sozdizimi-ve-dilbilgisi": {
      parts: ["oku", "yabil", "ecek", "ler", "imiz"],
      result: "okuyabileceklerimiz",
      choices: {
        label: "Son ek",
        options: ["Ayrılma ekiyle", "Ayrılma eki olmadan"],
        results: [
          "“Okuyabileceklerimizden biri” derken -den eki listedeki kitaplar arasından birini seçtiğimizi gösteriyor.",
          "Son ek çıkınca “okuyabileceklerimiz” kalır. Artık grup içinden ayrılma anlamı yoktur.",
        ],
        captions: [
          null,
          [
            "Oku kökü eylemi gösterir.",
            "Yeterlik ve gelecek anlamı korunur. Çoğul ve iyelik ekleri bu eylemi adlaştıran yapıya katılır.",
            "Son ek çıkınca “okuyabileceklerimiz” kalır. Artık grup içinden ayrılma anlamı yoktur.",
          ],
        ],
      },
    },
    "turkce-dilbilgisinin-temelleri": {
      parts: ["kitap", "lık", "lar", "ımız", "a"],
      result: "kitaplıklarımıza",
      choices: {
        label: "Yer veya yön",
        options: ["Bulunma eki", "Yönelme eki"],
        results: [
          "“Kitaplıklarımızda” varlığın bulunduğu yeri gösterir.",
          "Son parça -a olunca “kitaplıklarımıza” yönelmeyi, -da ile biten biçim ise bulunmayı anlatır.",
        ],
        captions: [
          null,
          [
            "Kitap köküne yeniden bak.",
            "Kitaplık adı, çoğul ve iyelik ekleri bu iki biçimde ortaktır.",
            "Son parça -a olunca “kitaplıklarımıza” yönelmeyi, -da ile biten biçim ise bulunmayı anlatır.",
          ],
        ],
      },
    },
    "turkcenin-ses-yapisi": {
      parts: ["ağaç", "lık", "tan"],
      result: "ağaçlıktan",
      choices: {
        label: "İyelikten önceki yapı",
        options: ["İyelik eki var", "İyelik eki yok"],
        results: [
          "İyelik ünlüsünden önce k, ğ’ye döner. Ayrılma ekinden önce n duyulur.",
          "“Ağaçlıktan” biçiminde -tan gelir. İyelikli biçimdeki ğ ve aradaki n bu dizide yoktur.",
        ],
        captions: [
          null,
          [
            "Ağaç kökü ve -lık eki “ağaçlık” biçimini kurar.",
            "İyelik ünlüsü gelmeyince k korunur. Ayrılma eki bu kez doğrudan sert ünsüzlü gövdeye eklenir.",
            "“Ağaçlıktan” biçiminde -tan gelir. İyelikli biçimdeki ğ ve aradaki n bu dizide yoktur.",
          ],
        ],
      },
    },
  };
  lex.forEach(([slug, title, lead, parts, result, ...s]) => {
    const alternative = inflections[slug];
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
        plates(g, t, g.choice ? alternative.parts : parts, g.choice ? alternative.result : result);
        caption(g, "Okuma yönü  →");
      },
    );
    scenes[slug].choices = alternative.choices;
  });
  add(
    "anlambilim-ve-edimbilim",
    "Aynı ziyaretler, iki kapsam",
    "Her sütunun dolmasıyla tek satırın dolmasını ayrı ayrı denetle. Aynı cümlenin iki okuması hangi çizelgede birbirinden ayrılıyor?",
    [
      ["Satırı oku", "Her satır bir hemşire, her sütun bir hastadır. Bir mühür bir ziyareti gösterir."],
      [
        "Bir hemşire",
        "Aynı hemşirenin dört hastayı da ziyaret ettiği okumasını sına. Bunun için tek bir satırda dört mühür aramalısın.",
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
      const count = [0, 0, 0];
      g.text(648, 99, "Ziyaret", 18, ink, "center");
      cells.forEach(([r, c], i) => {
        const p = g.phase(t, i * 0.16, 0.3 + i * 0.16);
        const x = 283 + c * 82;
        if (p) {
          const y = 137 + r * 58;
          g.circle(x, y, 13 * p, sea);
          const trace = g.phase(t, 0.25 + i * 0.16, 0.48 + i * 0.16);
          if (trace > 0) {
            const end = y + (282 - y) * trace;
            g.line(x, y, x, end, "#26716b66", 3);
            if (trace < 1) g.circle(x, end, 6, sea);
          }
        }
        if (p === 1) count[r]++;
        if (t >= 0.48 + i * 0.16) {
          g.line(x - 9, 297, x - 1, 304, sea, 4);
          g.line(x - 1, 304, x + 12, 289, sea, 4);
        }
      });
      for (const [r, n] of count.entries()) {
        g.text(648, 145 + r * 58, n + " / 4", 20, n === 4 ? sea : ink, "center");
        if (n === 4) g.rect(245, 110 + r * 58, 322 * g.phase(t, 0.78, 0.98), 54, null, sea, 3);
      }
      g.text(186, 304, "Ziyaret edildi", 17, ink, "right");
      caption(
        g,
        t < 0.78 ? "Dört ziyaret aynı satırda mı?" : g.choice ? "Ziyaretler üç hemşireye dağıldı." : "Bir kişi dört hastayı da ziyaret etti.",
      );
    },
    ["Dolu satır", "Dağılmış ziyaretler"],
    [
      "İkinci hemşirenin satırında dört mühür var. Aynı kişi dört hastanın hepsini ziyaret etmiş.",
      "Her hastanın sütununda bir mühür var. Ziyaretler üç hemşireye dağıldığı için hiçbir satır baştan sona dolmuyor.",
    ],
  );
  add(
    "anlati-yapisi-ve-edebiyat-cozumlemesi",
    "Öykünün neresindeyiz?",
    "Odysseia’nın on iki parçasını okuma sırasından olay zamanına bağla. Aynı zamana gelen iki bağlantıyla kırmızı çizgileri karşılaştır.",
    [
      ["Anlatma sırası", "Üst sırayı soldan sağa oku. Her sayı metnin bir parçasını gösteriyor. Hareketli noktanın alt sırada hangi zamana ulaştığına bak."],
      [
        "Olay sırası",
        "Telemakhos ve Kalypso parçalarının ikisi de 7’ye bağlanıyor. Farklı olaylar aynı zamanda geçebilir. Bu iki parça arasında zaman geri gitmiyor.",
      ],
      [
        "Geri dönüş",
        "Yedinci parçada zaman 11, sekizinci parçada 6. Kırmızı bağlantı geriye sıçramayı gösteriyor. Aynı sıçramayı başka nerede görüyorsun?",
      ],
    ],
    (g, t) => {
      const order = g.choice ? [1, 2, 3, 4, 5, 6, 7, 7, 8, 9, 10, 11] : [7, 7, 2, 3, 4, 5, 11, 6, 8, 9, 1, 10];
      const done = Math.floor(t * 12);
      g.text(208, 72, "Okuma sırası", 20, ink, "center");
      g.text(576, 72, "Olay zamanı", 20, sea, "center");
      for (let j = 0; j < 11; j++) {
        const x = 83 + j * 63;
        g.circle(x, 262, 10, j === 6 ? honey : sea);
        g.text(x, 301, j + 1, 19, ink, "center");
      }
      let reversals = 0;
      order.forEach((event, j) => {
        const x = 77 + j * 58, X = 83 + (event - 1) * 63;
        const q = g.phase(t * 12 - j, 0, 1);
        const back = j > 0 && order[j - 1] > event;
        const color = back ? red : event === 7 ? honey : sea;
        if (back && j < done) reversals++;
        g.circle(x, 126, 8, j <= done ? color : "#c4af90");
        g.text(x, 106, j + 1, 18, ink, "center");
        if (q === 0) return;
        const u = x + (X - x) * q, v = 138 + 111 * q;
        g.line(x, 138, u, v, q < 1 || back || event === 7 ? color : "#9bad9f", back ? 4 : 2.5);
        if (q < 1) g.circle(u, v, 9, color, "#fff0d3", 2);
      });
      caption(g, "İki parça aynı zamanda   •   Geriye sıçrama sayısı  " + reversals);
    },
  );
  scenes["anlati-yapisi-ve-edebiyat-cozumlemesi"].choices = {
    label: "Anlatım düzeni",
    options: ["Geri dönüşlerle", "Olay sırasına göre"],
    results: [
      "7’den 2’ye, 11’den 6’ya ve 9’dan 1’e geçişte zaman geri gidiyor. 7’den 7’ye geçişte ise aynı zamanda kalıyoruz.",
      "Zaman geriye gitmiyor. Telemakhos ve Kalypso parçaları yine aynı zamana, 7’ye bağlanıyor.",
    ],
    captions: [
      null,
      [
        "Aynı on iki parçayı olay zamanına göre sırala.",
        "Telemakhos ile Kalypso parçalarının çizgileri aynı noktada buluşuyor. İki olay aynı zamanda geçiyor.",
        "Artık her çizgi ya bir öncekiyle aynı zamana ya da daha sonrasına varıyor. Geri dönüş sayısı sıfır.",
      ],
    ],
  };
  add(
    "anlatim-teknikleri",
    "Bakış açısının sınırı",
    "Defne masaya bakıyor. Anlatıcının hangi kişinin düşüncesine eriştiğini değiştir.",
    [
      ["Oda", "Masa ve anahtarın yokluğu dışarıdan gözlenebilir."],
      ["Bakış açısı", "Halka kimin çevresinde? Anlatıcı o kişinin zihninden geçenleri aktarabilir. Diğerinin davranışını dışarıdan görürüz."],
      ["Bilgi sınırı", "Defne’nin bakışında bekleyişin nedeni belirsiz kalır. Yusuf’un bakışında ise okur bu gerekçeye ulaşabilir. Odadaki eşyalardan hangisi bu ayrımı tek başına açıklayabilirdi?"],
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
    [
      "Halka Defne’yi çevreliyor. Yusuf’un bekleyişini görüyoruz, fakat neden beklediği Defne için açık kalıyor.",
      "Halka Yusuf’a geçiyor. Aynı odada bu kez bekleyişin nedenini bilen kişinin bakışına erişiyoruz.",
    ],
  );
  add(
    "aruz-ve-hece-olcusu",
    "Bir dizeye iki ayrı ölçü",
    "“Beni candan usandırdı” parçasında sayma ile ağırlıklandırmayı karşılaştır.",
    [
      ["Hecelere ayır", "Be-ni-can-dan-u-san-dır-dı sekiz hecedir."],
      [
        "Ağırlığı gör",
        "Hece sayısını izlerken her taş eşit büyüklükte. Açık ve kapalı heceleri ayırdığında ünsüzle biten “can” gibi heceler daha büyük bir taşla gösteriliyor.",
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
    [
      "Dize boyunca sekiz eş büyüklükte taş beliriyor. Her taş bir heceyi sayıyor.",
      "“Can”, “dan”, “san” ve “dır” büyük, öteki dört hece küçük taşla gösteriliyor. Sekiz hecenin yapısı iki ayrı gruba ayrılıyor.",
    ],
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
      key(g, 515, 141 + (g.choice ? 0 : 94) * g.phase(t, 0.58, 0.95), 1.6);
      caption(
        g,
        t < 0.47
          ? "[Mühür kırılır.]"
          : t < 0.72
            ? "“Bu mühür senindi.”"
            : g.choice
              ? "[Anahtarı tutmayı sürdürür.]"
              : "[Anahtar elinden düşer.]",
      );
    },
  );
  scenes["dram-ve-tiyatro"].choices = {
    label: "Son sahne yönergesi",
    options: ["Anahtar düşer", "Anahtar elde kalır"],
    results: [
      "Düşen anahtar, bekçinin sözüne gözlenebilir bir bedensel tepki ekler.",
      "Anahtar düşmeyince tanıma yorumunun bedensel dayanağı kaybolur. Mühür ve söz hâlâ yorumlanabilir.",
    ],
    captions: [
      null,
      [
        "Mühür yine ikiye ayrılır.",
        "Bekçi yine aynı sözü söyler. Anahtarı tuttuğu yüksekliği izle.",
        "Anahtar düşmeyince tanıma yorumunun bedensel dayanağı kaybolur. Mühür ve söz hâlâ yorumlanabilir.",
      ],
    ],
  };
  add(
    "edebiyat-akimlari",
    "Memurun iki yönü",
    "Tren uzaklaşırken anahtarın hangi yöne gittiğini izle.",
    [
      ["Yer", "Gişe memuru perondadır. Tren gidebileceği yönü gösterir."],
      ["Söz", "“Görevim burada kalmak” sözünün yanında trenin ayrılması görünür hâle gelir."],
      [
        "Eylem",
        "Memur anahtarı meydanda amirine veriyor. Bu hareket kalma sözüyle uyuşuyor. Memurun işini kaybetmekten korktuğunu söylemek için metinde başka hangi ipucunu arardın?",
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
      const walk = g.phase(t, 0.12, 0.93);
      const left = g.choice ? 371 + 117 * walk : 371 - 210 * walk;
      const y = g.choice ? 247 - 127 * walk : 247;
      g.line(399, 272, 399 + (g.choice ? 117 : -210) * walk, 272, sea, 3);
      g.circle(399, 272, 5, red);
      if (g.choice && walk > 0.6) g.rect(left - 20, y - 17, 91, 37, "#20323b");
      key(g, left, y, 1.15);
      g.text(177, 306, "Meydan · amir", 19, ink, "center");
      g.text(609, 306, "Trenin yönü →", 19, ink, "center");
      caption(
        g,
        t < 0.35 ? "“Görevim burada kalmak.”" : g.choice ? "Anahtar trenin gittiği yönde ilerliyor." : "Tren sağa giderken anahtar meydana dönüyor.",
      );
    },
  );
  scenes["edebiyat-akimlari"].choices = {
    label: "Memurun kararı",
    options: ["Anahtarı meydana götür", "Anahtarla trene bin"],
    results: [
      "Tren uzaklaşırken anahtar ters yönde ilerler. Memurun davranışı meydanda kalma sözüyle uyumludur.",
      "Memurun trene binmesiyle söz ve eylem arasında gerilim doğar. Sözün içtenliği ve koşullar yeni yorumlara açılır.",
    ],
    captions: [
      null,
      [
        "Tren yine perondan ayrılır. Memurun görev hakkında söylediği söz değişmez.",
        "“Görevim burada kalmak” diyen memurun anahtarı trenle aynı yöne gidiyor. Sözle eylem arasındaki farkı izle.",
        "Memurun trene binmesiyle söz ve eylem arasında gerilim doğar. Sözün içtenliği ve koşullar yeni yorumlara açılır.",
      ],
    ],
  };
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
      if (!g.choice) square(g, t);
      else {
        clock(g, 226, 145, 51, t * 0.6);
        g.line(90, 258, 702, 258, honey, 2);
        g.ctx.save();
        g.ctx.globalAlpha = 1 - g.phase(t, 0.15, 0.62);
        bowl(g, 526 + 90 * g.phase(t, 0.15, 0.62), 225);
        g.ctx.restore();
      }
      let x = 226 + (g.choice ? 0 : 300) * g.phase(t, 0.2, 0.9);
      g.line(x - 36, 282, x + 36, 282, red, 3);
      caption(g, g.choice ? "Tası olmayan meydanda saat" : "Kadran ve kap  •  aynı meydanda iki işaret");
    },
  );
  scenes["edebiyat-elestirisi-bicim-ve-gosterge"].choices = {
    label: "Meydandaki su tası",
    options: ["Tas bırakılıyor", "Tas kaldırılıyor"],
    results: [
      "Saat ve su tası, kamusal zaman ile yinelenen bakım eylemini aynı meydanda okumaya imkân verir.",
      "Tası kaldırınca bakıma ilişkin nesnel ipucu kaybolur. Saat hâlâ kamusal zaman yorumuna dayanak verir.",
    ],
    captions: [
      null,
      [
        "Meydanın kadranı görünüyor.",
        "Tası bu kez çerçeveden çıkar. Taş zeminde geriye ne kaldığını izle.",
        "Tası kaldırınca bakıma ilişkin nesnel ipucu kaybolur. Saat hâlâ kamusal zaman yorumuna dayanak verir.",
      ],
    ],
  };
  add(
    "edebiyat-elestirisi-okur-ve-toplum",
    "Tası kim bıraktı?",
    "Soldaki cümle öyküden. Sağdaki resim bir okurun hayal ettiği sabahı gösteriyor. El çekilince saatin altında hangi iz kalacak?",
    [
      [
        "Cümleyi oku",
        "“Bırakılırdı” sözcüğü bir alışkanlığı anlatıyor. Bu işi yapan kişinin adını ya da meydana hangi yönden geldiğini cümlede bulabiliyor musun?",
      ],
      [
        "Eli izle",
        "Tas saatin altına inerken duraklat. Elin hangi kenardan uzandığını görebiliyor musun? Yönü bize anlatıcı mı verdi, sahneyi gözünde canlandıran okur mu?",
      ],
      [
        "Son kareye dön",
        "El çekilip su durulunca öteki koşulun son karesini de aç. İki resimde tas aynı yerde. Peki saati asan kurumun adını nasıl biliyoruz da suyu getirenin adını bilmiyoruz?",
      ],
    ],
    (g, t) => {
      const c = g.ctx;
      g.text(213, 82, "Metin", 21, sea, "center");
      g.text(581, 82, "Okurun hayalinde", 21, sea, "center");
      ["Eski saatin altına", "her sabah bir tas su", "bırakılırdı."].forEach((line, i) => {
        serif(g, 213, 141 + i * 43, line, 30);
      });
      const read = g.phase(t, 0, 0.28);
      g.line(142, 239, 142 + 142 * read, 239, red, 3);
      g.text(213, 295, "Yapanın adı geçiyor mu?", 21, red, "center");
      const dawn = c.createLinearGradient(0, 95, 0, 304);
      dawn.addColorStop(0, "#446679");
      dawn.addColorStop(0.72, "#d7a265");
      dawn.addColorStop(1, "#ffe7ac");
      c.save();
      c.beginPath();
      c.rect(425, 99, 310, 214);
      c.clip();
      g.rect(425, 99, 310, 214, dawn);
      g.circle(670, 245 - 93 * t, 31, "#ffe4a2");
      for (let j = 0; j < 10; j++) {
        const x = 421 + 33 * j, y = 216 - (j * 37 % 42);
        g.rect(x, y, 36, 315 - y, "#516067");
        g.path([[x, y], [x + 18, y - 13], [x + 36, y]], "#304957", 2, "#304957", true);
        for (const dx of [6, 20]) g.rect(x + dx, y + 9, 7, 12, j % 3 ? "#cfb88a" : "#304957");
      }
      g.rect(548, 141, 64, 132, "#7d5446");
      g.rect(558, 184, 44, 80, "#a67a5b");
      clock(g, 580, 150, 39, t * 0.8);
      g.rect(425, 252, 310, 61, "#ba996f");
      for (const x of [434, 510, 650, 726]) g.line(x, 254, x + (x - 580) * 0.27, 316, "#927754", 2);
      g.line(425, 281, 735, 281, "#927754", 2);
      const enter = g.phase(t, 0.17, 0.55);
      const down = g.phase(t, 0.49, 0.64);
      const leave = g.phase(t, 0.64, 0.86);
      const sign = g.choice ? 1 : -1;
      const x = 580 + sign * 214 * (1 - enter) ** 2, y = 197 + 48 * down;
      g.rect(x - 33, 272, 66, 5, "#664e3f");
      bowl(g, x, y);
      if (leave < 1) {
        c.save();
        c.translate(x + sign * (41 + 144 * leave), y + 10 - 35 * leave);
        c.scale(-sign, 1);
        g.path([[-167, -50], [-51, -26], [-54, 11], [-167, 4]], ink, 2, sea, true);
        g.path([[-56, -23], [-35, -20], [-9, -25], [3, -20], [-11, -13], [10, -8],
          [13, -2], [9, 6], [0, 11], [-24, 11], [-57, 5]], ink, 2, "#e1ad7a", true);
        g.line(-10, -3, 9, -1, "#9e6449", 2);
        g.line(-13, 4, 5, 6, "#9e6449", 2);
        c.restore();
      }
      const settle = g.phase(t, 0.6, 0.97);
      if (settle > 0) {
        const h = 5 * (1 - settle);
        g.path(Array.from({length: 31}, (_, i) => [
          x - 39 + i * 2.6, y + 2 + h * Math.sin(i * 0.5 + settle * 12),
        ]), "#d5edf0", 3);
      }
      c.restore();
      caption(g, t < 0.22 ? "İki okur da aynı cümleden yola çıkıyor." :
        t < 0.84 ? (g.choice ? "Sağdan uzanan el" : "Soldan uzanan el") + " okurun eklediği bir ayrıntı." :
          "Son karede elin hangi yönden geldiğini anlayabilir misin?");
    },
    ["Soldan gelen el", "Sağdan gelen el"],
    [
      "El soldan uzanıp tası saatin altına bıraktı. Bu yönü yalnızca ara karelerde gördün. Cümlede suyu getirenin kimliği açık kalıyor.",
      "El sağdan uzanıp tası aynı yere bıraktı. İki okurun kurduğu hareketler farklı olsa da son görüntü ve öykünün cümlesi ikisiyle de uyumlu.",
    ],
  );
  add(
    "edebiyatta-imge-ve-soz-sanatlari",
    "Bir fener, iki benzetme",
    "Fenerin camına yakından bak. İki cümlede de aynı nesneyi görüyorsun. Benzetme değiştiğinde gözün nereye gidiyor?",
    [
      ["Nesne", "Fenerin camından küçük bir bölümü büyüt. Tuz tabakasında birbirinden ayrılmaya başlayan köşelere bak."],
      ["Doku", "Bir çatlağın nasıl dallandığını izle. Işık boyunca kesintiler mi var, yuvarlak yansımalar mı?"],
      [
        "Benzetme",
        "“Kabuk gibi” sözü sana hangi dokuyu düşündürdü? Aynı sözü parlak bir su damlasını anlatmak için kullansan okurun neyi gözden kaçırırdı?",
      ],
    ],
    (g, t) => {
      lantern(g, 200, 209, 1.6);
      const zoom = g.phase(t, 0, 0.26);
      const cx = 202 + 365 * zoom, cy = 202 - 13 * zoom;
      const r = 32 + 76 * zoom;
      g.circle(202, 202, 32, null, sea, 2);
      g.line(202, 170, cx, cy - r, "#678885", 2);
      g.line(202, 234, cx, cy + r, "#678885", 2);
      const c = g.ctx;
      const glass = c.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      glass.addColorStop(0, "#4c777b");
      glass.addColorStop(0.52, "#99c0b8");
      glass.addColorStop(1, "#345860");
      g.circle(cx, cy, r, glass, ink, 4);
      c.save();
      c.beginPath();
      c.arc(cx, cy, r - 2, 0, 2 * Math.PI);
      c.clip();
      c.translate(cx, cy);
      c.scale(r / 108, r / 108);
      if (g.choice) {
        for (let i = 0; i < 12; i++) {
          const a = i * 2.4, len = 26 + i * 6;
          const p = g.phase(t, 0.17 + 0.037 * i, 0.6 + 0.035 * i);
          const x = len * Math.cos(a), y = len * Math.sin(a) - 32 * (1 - p);
          const size = (10 + i % 4 * 2.4) * p;
          if (!size) continue;
          g.circle(x, y + 3, size, "#396065");
          g.circle(x, y, size, "#c9e0d8", "#719695", 2);
          g.circle(x - size * 0.29, y - size * 0.35, size * 0.32, "#fff9d8");
        }
      } else {
        // Dallar, merkezden büyüyen çatlak kendi köklerine ulaştığında açılır.
        const points = [[0, 0], [34, -22], [49, -16], [83, -37], [115, -19]];
        for (let j = 0; j < 5; j++) {
          c.rotate(2 * Math.PI / 5);
          const age = g.phase(t, 0.2 + j * 0.055, 0.7 + j * 0.07);
          for (let k = 0; k < 4; k++) {
            const q = g.phase(age * 4 - k, 0, 1);
            if (!q) break;
            const [x, y] = points[k], [X, Y] = points[k + 1];
            const u = x + (X - x) * q, v = y + (Y - y) * q;
            g.line(x, y, u, v, "#fceccb", 4);
            if (k > 0) g.line(x, y, x + 13 * q, y + (k % 2 ? -30 : 30) * q, "#f9dfb5", 2);
          }
        }
      }
      c.restore();
      caption(g, g.choice ? "“Camda inci gibi damlalar dizildi.”" : "“Tuz, camın üzerinde ince bir kabuk gibi çatladı.”");
    },
  );
  scenes["edebiyatta-imge-ve-soz-sanatlari"].choices = {
    label: "Benzetmeye dayanak olan doku",
    options: ["Kırılgan tuz kabuğu", "Camda inci gibi damlalar"],
    results: [
      "Çatlakların köşeli çizgileri “kabuk gibi” sözünü destekler.",
      "“Camda inci gibi damlalar dizildi” sözü parlaklık ve yuvarlaklığı öne çıkarır. Kabuk imgesinin kırılganlığı bu kez dayanak bulmaz.",
    ],
    captions: [
      null,
      [
        "Aynı fenerin camına bak. Deniz kıyısı ve cam yerinde kalıyor.",
        "Bu betimlemede camdaki küçük damlalar yuvarlak ışık izleri taşıyor.",
        "“Camda inci gibi damlalar dizildi” sözü parlaklık ve yuvarlaklığı öne çıkarır. Kabuk imgesinin kırılganlığı bu kez dayanak bulmaz.",
      ],
    ],
  };
  add(
    "etimoloji-ve-dil-aileleri",
    "Bir ses denkliğinin izinde",
    "İngilizce ve Latince sözcükleri anlamlarına göre eşleştir. Karşılıklı sayfalarda hep aynı iki ses mi buluşuyor?",
    [
      ["İlk ipucu", "İngilizcede father, Latincede pater “baba” demek. Sözcüklerin ilk seslerini karşılaştır. Tek bir eşleşme rastlantı da olabilir."],
      ["İki yeni örnek", "“Balık” anlamındaki fish ve piscis çiftine bak. Sonra “ayak” anlamındaki foot ile Latince sözcüğün çekimlerinde görülen ped- gövdesini karşılaştır."],
      ["Yeni bir tahmin", "Üç satırda da baştaki f sesine p denk geliyor. Yeni bir sözcük çiftinde bu örüntüyü arayabilir, sözcüklerin bir dilden ötekine geçmiş olma ihtimalini de araştırabilirsin."],
    ],
    (g, t) => {
      const pairs = [["father", "pater", "baba"], ["fish", "piscis", "balık"], ["foot", "ped-", "ayak"]];
      const single = g.choice === 1;
      g.text(205, 83, "İngilizce", 22, sea, "center");
      g.text(595, 83, "Latince", 22, red, "center");
      pairs.forEach(([a, b, meaning], i) => {
        const y = 129 + 76 * i;
        if (single && i) {
          const wait = g.phase(t, 0.39 + i * 0.14, 0.68 + i * 0.14);
          g.ctx.save();
          g.ctx.globalAlpha = wait;
          for (const x of [205, 595]) {
            g.line(x - 80 * wait, y + 12, x + 80 * wait, y + 12, "#bca887", 2);
            serif(g, x, y, "?", 28, honey);
          }
          g.ctx.restore();
          return;
        }
        const progress = g.phase(t, i * 0.29, i * 0.29 + (single ? 0.79 : 0.32));
        const settle = g.phase(progress, 0, 0.54);
        const trace = g.phase(progress, 0.31, 0.87);
        const mark = g.phase(progress, 0.6, 1);
        g.ctx.save();
        g.ctx.globalAlpha = i ? settle : 1;
        const left = 155 - 58 * (1 - settle), right = 542 + 66 * (1 - settle);
        for (const [x, word, color] of [[left, a, sea], [right, b, red]]) {
          g.rect(x - 25, y - 33, 157, 49, "#fff3d6", "#dbbf90", 1);
          g.rect(x - 25, y - 33, 43 * mark, 49, color);
          serif(g, x - 5, y + 2, word[0], 36, mark > 0.7 ? "#fff3d6" : color);
          serif(g, x + 17, y + 2, word.slice(1), 34, ink, "left");
        }
        for (const [x, dir, color] of [[left + 132, 1, sea], [right - 25, -1, red]]) {
          const tip = x + (400 - x) * trace;
          g.line(x, y - 8, tip, y - 8, color, 3);
          g.circle(tip - dir * 3, y - 8, 6, color);
        }
        if (mark > 0) {
          g.ctx.globalAlpha = mark;
          g.rect(344, y - 26, 112, 37, "#f4e6c8");
          g.text(400, y, meaning, 23, ink, "center");
        }
        g.ctx.restore();
      });
      caption(g, single ? "Bir eşleşme  •  Başka örnek arayalım mı?" : "Aynı anlam  •  Sözcüğün ilk sesi");
    },
  );
  scenes["etimoloji-ve-dil-aileleri"].choices = {
    label: "Karşılaştırılan sözcük çiftleri",
    options: ["Üç çift", "Yalnız father ve pater"],
    results: [
      "Üç ayrı çiftte kelime başındaki f ile p denk düşer. Bu tekrar düzenli ses denkliği için dayanak sağlar.",
      "Bu çiftte baştaki f sesine p denk geliyor. Eşleşmenin düzenli olup olmadığını anlamak için başka sözcük çiftlerine de bakmak gerekir.",
    ],
    captions: [
      null,
      [
        "İngilizce father ile Latince pater “baba” anlamına geliyor. İki sözcüğün hangi sesle başladığına bak.",
        "Öteki satırları boş bıraktık. Elindeki tek çift, f ile p seslerinin başka sözcüklerde de karşılaşıp karşılaşmadığını söyleyebilir mi?",
        "Bir olasılık bulduk. Bunu sınamak için iki dilde aynı anlamı taşıyan başka sözcükler seçip yine ilk seslerini karşılaştırabiliriz.",
      ],
    ],
  };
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
      key(
        g,
        358 + 151 * (g.choice ? 0.8 * Math.sin(Math.PI * p) : p),
        161 + 52 * (g.choice ? 0.8 * Math.sin(Math.PI * p) : p),
        0.85,
      );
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
  scenes["karakter-ve-karakter-psikolojisi"].choices = {
    label: "Anahtara ne oluyor?",
    options: ["Arkadaşının cebine giriyor", "Geri çekiliyor"],
    results: [
      "Arkadaşının cebine giren anahtar, kuralı savunan söz ile yardım eylemi arasında gerilim oluşturur.",
      "Anahtarın geri çekilmesiyle arkadaşına teslim edildiği yorumu desteğini yitirir. Vazgeçme nedeni hâlâ açık bir sorudur.",
    ],
    captions: [
      null,
      [
        "Defne aynı sözü tekrarlar.",
        "Anahtar cebe yaklaşır, ardından geri çekilir. Cebin ağzı ile anahtar arasındaki mesafeyi izle.",
        "Anahtarın geri çekilmesiyle arkadaşına teslim edildiği yorumu desteğini yitirir. Vazgeçme nedeni hâlâ açık bir sorudur.",
      ],
    ],
  };
  add(
    "metinlerarasilik-ve-uyarlama",
    "Saatin sustuğunu kim söylüyor?",
    "Aynı bilgi doğrudan anlatılabilir ya da bir defterdeki cümleye dayandırılabilir.",
    [
      ["Olay", "Saatin iki ibresini izle. Cümlenin nasıl aktarıldığını değiştirince saatin durduğu an da değişir mi?"],
      ["Ses", "İlk sürümde bilgi anlatıcının sözüdür. İkincisinde anlatıcı defterde yazılanı aktarır."],
      [
        "Dayanak",
        "Defter yazarı zamanı yanlış hatırlamış olabilir mi? Dış sesin olayı anlattığı sürümde aynı kuşkuyu kime yöneltirdin?",
      ],
    ],
    (g, t) => {
      const minute = 56 + 4 * g.phase(t, 0, 0.55);
      clock(g, 218, 166, 54, (minute * Math.PI) / 30, ((3 + minute / 60) * Math.PI) / 6);
      const progress = (minute - 56) / 4;
      g.line(100, 286, 336, 286, "#b6a785", 3);
      for (let i = 0; i <= 4; i++) g.line(100 + 59 * i, 279, 100 + 59 * i, 293, honey, 2);
      g.line(100, 286, 100 + 236 * progress, 286, red, 3);
      g.circle(100 + 236 * progress, 286, 7, red);
      g.text(100, 318, "03.56", 19, ink, "center");
      g.text(336, 318, "04.00", 19, ink, "center");
      if (g.choice) {
        g.rect(448, 95, 242, 153, "#e1c599", ink);
        for (let n = 0; n < 4; n++) g.line(466, 142 + 21 * n, 670, 142 + 21 * n, "#b6a785", 1);
      }
      const relay = g.phase(t, 0.44, 0.98);
      if (relay > 0) {
        g.line(288, 166, 288 + 146 * relay, 166, sea, 3);
        g.circle(288 + 146 * relay, 166, 6, sea);
      }
      g.text(562, 79, g.choice ? "Defter sayfası" : "Anlatıcının sesi", 19, ink, "center");
      if (!g.choice) {
        for (let j = 0; j < 40; j++) {
          const x = 455 + j * 5.5;
          const h = 2 + 13 * Math.abs(Math.sin(j * 0.74) * Math.cos(j * 0.41));
          g.line(x, 121 - h, x, 121 + h, j < relay * 40 ? sea : "#b9ad9b", 3);
        }
      }
      g.ctx.save();
      g.ctx.beginPath();
      g.ctx.rect(447, 143, 240 * Math.min(relay * 1.6, 1), 36);
      g.ctx.rect(447, 179, 240 * g.phase(relay, 0.55, 1), 42);
      g.ctx.clip();
      serif(g, 559, 169, "Saat tam dörtte", 24);
      serif(g, 559, 205, "sustu.", 26, red);
      g.ctx.restore();
      caption(g, g.choice ? "Anlatıcı defterden aktarıyor." : "Anlatıcı olayı doğrudan bildiriyor.");
    },
    ["Anlatıcının sözü", "Defterdeki kayıt"],
    [
      "Saat dörtte duruyor. Olayı okura doğrudan anlatıcı bildiriyor.",
      "Saat yine dörtte duruyor. Bu sürümde bilginin kaynağı anlatıcının aktardığı defter kaydı.",
    ],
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
    [
      "Rüzgâr çizgileri cam boyunca akıyor. Cam yerinde kalıyor. “Yalayan” sözü, ilk dizedeki “dilimde” ile duyusal bir bağ kuruyor.",
      "Cam sağa sola titriyor. “Sarsan” sözü darbeyi öne çıkarıyor ve “dilimde” ile kurulan yalama çağrışımı zayıflıyor.",
    ],
  );
  add(
    "turlerin-poetikasi",
    "Aynı kapı, farklı beklenti",
    "Kapıya üç kez vuruluyor. Görevlinin cebine baktığında aklına gelen ilk soru ne olacak?",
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
      if (g.choice) key(g, 526, 220, 1.05);
      serif(g, 547, 143, g.choice ? "Anahtar burada" : "Anahtar?", 27);
      caption(g, g.choice ? "Üç vuruş  •  eski emir  •  dolu cep" : "Üç vuruş  •  eski emir  •  boş cep");
    },
  );
  scenes["turlerin-poetikasi"].choices = {
    label: "Görevlinin cebi",
    options: ["Cep boş", "Anahtar cebinde"],
    results: [
      "Anahtarın kayıp olması, kapıdaki üç vuruşa ve eski emre yeni bir engel ekler.",
      "Anahtarın varlığı kayıp nesne bilmecesini ortadan kaldırır. Görevlinin kapıyı açmayı seçip seçmeyeceği öne çıkar.",
    ],
    captions: [
      null,
      [
        "Kapının arkasından aynı üç vuruş gelir.",
        "Görevlinin eski emre ilişkin sözü değişmez. Bu kez ceketin cebinde anahtar görünür.",
        "Anahtarın varlığı kayıp nesne bilmecesini ortadan kaldırır. Görevlinin kapıyı açmayı seçip seçmeyeceği öne çıkar.",
      ],
    ],
  };
  add(
    "akademik-yazma-ve-kaynak-kullanimi",
    "Tırnağın dışında ne kaldı?",
    "Ömer Seyfettin’in Diyet öyküsünde Koca Ali’nin nasıl çalıştığını anlatan dört sözcüğü oku. Alıntıyı kısaltınca hangi yorumu hâlâ savunabilirsin?",
    [
      ["İki ipucu bul", "“Tek başına” ustanın yanında biri olup olmadığını, “gece gündüz” ise çalışma düzenini anlatıyor."],
      ["Sözleri aktar", "İki söz öbeğini de tırnak içine al. Yanında biri var mıydı? Ne kadar çok çalışıyordu? Her sorunun altına hangi sözleri yazardın?"],
      ["Yorumu sınırla", "Anlatıcı Koca Ali’nin tek başına ve çok çalıştığını söylüyor. Ustanın kendini yalnız hissettiği ya da kaç saat çalıştığı ayrıca tartışılmalı."],
    ],
    (g, t) => {
      const short = g.choice === 1;
      g.text(216, 87, "Diyet  ·  Ömer Seyfettin", 21, ink, "center");
      g.text(580, 87, "Not defterin", 21, ink, "center");
      for (const [j, s] of ["tek başına,", "gece gündüz"].entries()) {
        const y = 149 + j * 91, take = j || !short;
        const pick = g.phase(t, .04 + j * .11, .22 + j * .11);
        const copy = g.phase(t, .23 + j * .05, .43 + j * .05);
        const proof = g.phase(t, .61 + j * .12, .84 + j * .12);
        const x = 216 + 364 * copy, h = y - 22 * Math.sin(copy * Math.PI);
        g.line(73, y + 14, 361, y + 14, "#c8aa82", 1);
        g.line(444, y + 14, 716, y + 14, "#c8aa82", 1);
        if (take) g.rect(103, y - 31, pick * 226, 41, "#f1cf83");
        if (!take || copy === 0 || x > 423) serif(g, 216, y, s, 32, ink);
        if (take && copy > 0) {
          g.rect(x - 112, h - 31, 224, 40, "#fff5dc");
          serif(g, x, h, s, 32, sea);
          if (j === +short) serif(g, x - 108, h + 1, "“", 38, red);
          if (j) serif(g, x + 103, h + 1, "”", 38, red);
        }
        if (!take && t > .32) serif(g, 580, y, "dışarıda kaldı", 24, red);
        if (proof > 0) {
          const c = take ? sea : red;
          g.line(455, y + 14, 455 + proof * 250, y + 14, c, 3);
          if (proof > .45) g.text(580, y + 42, j ? "Çok çalışır." : take ? "Tek başına çalışır." : "Yanında biri var mı?", 21, c, "center");
        }
      }
      g.text(216, 308, "Koca Ali nasıl çalışır?", 20, ink, "center");
      caption(g, t < .49 ? "Alıntıya hangi sözler giriyor?" : t < .77 ? "Her yorumun altına bir dayanak bul." : "“Gece gündüz” tam bir saat sayısı verir mi?");
    },
  );
  scenes["akademik-yazma-ve-kaynak-kullanimi"].choices = {
    label: "Aktarılan bölüm",
    options: ["İfadenin tamamı", "Yalnız zaman ifadesi"],
    results: [
      "“Tek başına, gece gündüz” iki yoruma dayanak veriyor. Anlatıcı ustanın yanında kimse olmadığını ve çok çalıştığını vurguluyor.",
      "“Gece gündüz” ustanın çok çalıştığını düşündürüyor. Yanında biri olup olmadığını bu alıntıdan çıkaramazsın.",
    ],
    captions: [
      null,
      [
        "Öyküde iki ipucu var. Tırnağı “gece” sözcüğünden başlatırsan hangisini dışarıda bırakırsın?",
        "Aktardığın iki sözcük çalışma düzeni hakkında. “Tek başına” solda, kaynakta kaldı.",
        "Koca Ali’nin tek başına çalıştığını da söylemek istiyorsan okura alıntının öncesini göstermelisin.",
      ],
    ],
  };
  add(
    "uslup-istatistigi-ve-yazar-tanima",
    "On altı mı daha sık, altı mı?",
    "Federalist’in 49. yazısındaki “on” sözcüğüyle 500 sözcüklük kurmaca bir örnekteki “on” sözcüğünü karşılaştır. Hangi metinde daha sık karşına çıkar?",
    [
      ["Her izi say", "A metninde 1.646 sözcük, B metninde 500 sözcük var. Her renkli nokta İngilizcedeki “on” sözcüğünün bir kullanımını gösteriyor."],
      ["İki sayımı oku", "A’da sekizerli iki sıra doluyor. B’de ilk sırada altı iz var. Aynı metni iki kez art arda yazsaydın kullanım sayısı nasıl değişirdi?"],
      ["Birimini belirt", "A’da 16, B’de 6 kullanım saydın. Ham sayılar hangi metinde daha çok örnek bulacağını söyler. Okurken ne sıklıkla rastlayacağını karşılaştırmak için metin uzunluğunu hesaba kat."],
    ],
    (g, t) => {
      const rate = g.choice === 1, stretch = g.phase(t, .52, .85);
      for (let j = 0; j < 2; j++) {
        const x = 216 + 364 * j, n = j ? 6 : 16, size = j ? 500 : 1646;
        const score = rate ? n * 1000 / size : n;
        const c = j ? red : sea, fill = g.phase(t, 0, .4);
        g.text(x, 88, j ? "B  ·  Kurmaca" : "A  ·  Federalist 49", 22, ink, "center");
        g.text(x, 120, j ? "500 sözcük" : "1.646 sözcük", 20, ink, "center");
        for (let k = 0; k < n; k++) {
          const px = x - 126 + 36 * (k % 8), py = 151 + 30 * Math.floor(k / 8);
          g.circle(px, py, 10, null, "#b79873", 1);
          g.circle(px, py, 10 * g.phase(fill * n, k, k + 1), c);
        }
        g.text(x, 222, rate && t > .47 ? (j ? "6 ÷ 500 × 1.000" : "16 ÷ 1.646 × 1.000") : Math.floor(n * fill) + " kez “on”", 22, ink, "center");
        const w = 18 * (n * fill + (score - n) * stretch);
        g.rect(x - 144, 240, 288, 20, "#d6bc96");
        g.rect(x - 144, 240, w, 20, c);
        for (let k = 1; k < 16; k++) g.line(x - 144 + k * 18, 240, x - 144 + k * 18, 260, "#f4e6c8", 2);
        if (stretch === 1) {
          g.text(x, 301, rate ? (j ? "Binde 12" : "Yaklaşık binde 9,72") : n + " kullanım", 23, c, "center");
          g.line(x - 144, 311, x - 144 + w * g.phase(t, .85, .99), 311, c, 3);
        }
      }
      caption(g, t < .47 ? "Her nokta bir “on” sözcüğü." : rate ? "Her bölme bin sözcük başına bir kullanım." : "Her bölme metindeki bir kullanım.");
    },
  );
  scenes["uslup-istatistigi-ve-yazar-tanima"].choices = {
    label: "Sayımın birimi",
    options: ["Metindeki kullanım", "Bin sözcük başına"],
    results: [
      "A’da 16, B’de 6 kullanım var. A daha uzun olduğu için daha çok “on” örneği içermesi şaşırtıcı olmayabilir.",
      "Bin sözcük başına A’da yaklaşık 9,72, B’de 12 kullanım düşüyor. Daha az örnek bulduğun B’de “on” daha sık geçiyor.",
    ],
    captions: [
      null,
      [
        "İki metni değiştirmeden say. A’da 16, B’de 6 kez “on” geçiyor.",
        "Her sayımı kendi metninin uzunluğuna böl. Sonucu 1.000 ile çarptığında A’da yaklaşık 9,72, B’de 12 bulursun.",
        "Ortak ölçekte B öne geçti. Bu oranlar iki metni betimliyor. Yazarların kimliğini belirlemek için daha fazla kanıt gerekir.",
      ],
    ],
  };
  add(
    "zipf-yasasi-ve-dil-istatistigi",
    "Altı taşla iki ayrı sıralama",
    "Her sözcüğe bir taş ver. Aynı sözcükler bir araya geldiğinde en yüksek yığın tek başına mı kalacak?",
    [
      ["Metni böl", "“Kuş öter. Kuş uçar. Kuş konar.” Noktaları kaldır ve büyük harfleri küçült. Altı kullanım sayarsın."],
      ["Taşları eşleştir", "Her taş kendi sözcüğünün üstüne yerleşiyor. Beşinci taşın, daha önce kurulmuş bir yığına nasıl katıldığını izle."],
      ["Yükseklikleri oku", "Kuş üç kez, üç ayrı fiil birer kez geçiyor. Aynı yükseklikteki yığınları birbirleriyle değiştirsen sıklık dizisi değişmez."],
    ],
    (g, t) => {
      const words = g.choice ? ["çocuk", "kuş", "çizer", "bekler"] : ["kuş", "öter", "uçar", "konar"];
      const order = g.choice ? [0, 1, 2, 0, 1, 3] : [0, 1, 0, 2, 0, 3];
      const palette = [sea, red, "#585080", "#80541e"], counts = [0, 0, 0, 0];
      g.text(216, 86, "Metin sırası", 24, ink, "center");
      g.text(580, 86, "Sıklık sırası", 24, ink, "center");
      order.forEach((k, i) => {
        const x = 105 + 110 * (i % 3), y = 162 + 80 * Math.floor(i / 3);
        const p = g.phase(t, i * .15, i * .15 + .145);
        const tx = 455 + 82 * k, ty = 241 - 46 * counts[k];
        const c = palette[k];
        g.rect(x - 49, y - 24, 98, 43, p === 1 ? "#ebd8b5" : "#fff7dc", c, 2);
        serif(g, x, y + 7, words[k], 24, ink);
        if (p > 0) {
          const u = g.phase(p, 0, .55), v = g.phase(p, .55, 1);
          const rail = y - 42, px = x + (407 - x) * u + (tx - 407) * v;
          g.circle(px, rail + (ty - rail) * v - 67 * Math.sin(Math.PI * v), 13 + 7 * v, c, "#fff5dc", 2);
        }
        if (p === 1) counts[k]++;
      });
      words.forEach((word, i) => {
        const x = 455 + 82 * i;
        g.line(x - 32, 266, x + 32, 266, palette[i], 3);
        serif(g, x, 291, word, 21, ink);
        if (counts[i]) g.text(x, 248, counts[i], 21, "#fff7dc", "center");
      });
      const sum = counts.reduce((a, b) => a + b, 0);
      g.text(216, 299, sum + " taş  ·  " + counts.filter(Boolean).length + " tür", 21, ink, "center");
      if (sum === 6) {
        const y = 215 - 46 * (counts[0] - 1);
        g.line(431, y, 431 + (g.choice ? 130 : 48) * g.phase(t, .895, .99), y, ink, 3);
      }
      caption(g, sum < 6 ? "Sıradaki sözcük için yeni bir yığın gerekecek mi?" : "Yığınların toplamı hep altı. Peki en sık sözcük hangisi?");
    },
  );
  scenes["zipf-yasasi-ve-dil-istatistigi"].choices = {
    label: "Altı sözcüklük örnek",
    options: ["Kuş üç kez", "Kuş ve çocuk ikişer kez"],
    results: [
      "Kuş üç kez, öter, uçar ve konar birer kez geçiyor. Altı kullanım dört sözcük türüne dağılıyor.",
      "Çocuk ve kuş ikişer kez, çizer ve bekler birer kez geçiyor. Dört tür yine altı kullanım veriyor.",
    ],
    captions: [
      null,
      [
        "“Çocuk kuş çizer. Çocuk kuş bekler.” İki cümlede toplam kaç ayrı sözcük var?",
        "İkinci cümle “çocuk” ve “kuş” yığınlarını birer taş yükseltiyor. “Bekler” yeni bir yığın başlatıyor.",
        "Çocuk ve kuş ikişer kez geçiyor. Eşit sayıda kullanım ve eşit sayıda tür, aynı sıklık dizisini gerektirmiyor.",
      ],
    ],
  };
  window.AcelyaScenes.register(scenes);
})();
