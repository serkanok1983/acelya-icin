// Öğretim vakalarında nesnelerin, belgelerin ve payların hareketini izle.
(() => {
  "use strict";
  const scenes = {},
    p = "#e9cea3",
    sand = "#c6986e",
    clay = "#c87761",
    sea = "#6fa59e",
    deep = "#1c3440",
    paper = "#f1e5ce",
    charcoal = "#32434b";
  function scene(slug, title, lead, chapters, paint, options, results) {
    scenes[slug] = {
      title,
      lead,
      steps: chapters.map(([title, text]) => ({ title, text })),
      draw(g, t) {
        paint(g, t);
      },
    };
    if (options) scenes[slug].choices = { label: "Karşılaştır", options, results };
  }
  function cap(g, s) {
    g.text(400, 373, s, 20, paper, "center");
  }
  function word(g, x, y, s, size = 18) {
    g.text(x, y, s, size, paper, "center");
  }
  function coin(g, x, y, r = 12) {
    g.circle(x, y, r, "#e7b667", "#9b744e", 2);
    g.circle(x, y, r * 0.65, null, "#a7804e", 1);
  }
  function person(g, x, y, c = sea, s = 1) {
    g.circle(x, y - 37 * s, 10 * s, p);
    g.path(
      [
        [x - 16 * s, y],
        [x - 13 * s, y - 20 * s],
        [x, y - 25 * s],
        [x + 12 * s, y - 20 * s],
        [x + 17 * s, y],
      ],
      null,
      0,
      c,
      true,
    );
  }
  function boat(g, x, y, s = 1) {
    let c = g.ctx;
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    g.path(
      [
        [-62, 0],
        [62, 0],
        [46, 18],
        [-43, 18],
      ],
      null,
      0,
      clay,
      true,
    );
    g.line(-2, 0, -2, -65, p, 3);
    g.path(
      [
        [-7, -62],
        [-47, -7],
        [-7, -7],
      ],
      null,
      0,
      paper,
      true,
    );
    g.path(
      [
        [3, -59],
        [34, -13],
        [3, -13],
      ],
      null,
      0,
      sand,
      true,
    );
    c.restore();
  }
  function waves(g, t, y = 228) {
    let pts = [];
    for (let j = 0; j < 60; j++) pts.push([42 + j * 12, y + 4 * Math.sin(j * 0.6 - t * 7)]);
    g.path(pts, sea, 3);
  }
  function sheet(g, x, y, w, h, title = "") {
    g.rect(x + 4, y + 4, w, h, "#815f4c");
    g.rect(x, y, w, h, paper, "#b88e62", 2);
    if (title) g.text(x + w / 2, y + 32, title, 18, charcoal, "center");
  }
  function slip(g, x, y, s = 1) {
    g.rect(x, y, 52 * s, 33 * s, p, sand, 1);
    g.path(
      [
        [x, y],
        [x + 26 * s, y + 20 * s],
        [x + 52 * s, y],
      ],
      "#886c50",
      2,
    );
  }
  function seat(g, x, y, filled = false) {
    g.rect(x - 13, y - 15, 26, 20, filled ? sea : "#41565f", p, 1);
    g.line(x - 10, y + 7, x - 10, y + 13, p, 2);
    g.line(x + 10, y + 7, x + 10, y + 13, p, 2);
  }
  function shelf(g, x, y, w) {
    g.rect(x, y, w, 8, "#997359");
    g.line(x + 8, y + 7, x + 8, y + 31, "#785c4d", 4);
    g.line(x + w - 8, y + 7, x + w - 8, y + 31, "#785c4d", 4);
  }
  function gate(g, x, y) {
    g.rect(x - 25, y - 60, 50, 61, "#506773", p, 2);
    g.rect(x - 14, y - 48, 28, 48, deep);
  }
  function disk(g, x, y, r, t, marks = 12) {
    g.circle(x, y, r, paper, sand, 4);
    for (let i = 0; i < marks; i++) {
      let a = (i * 2 * Math.PI) / marks;
      g.line(
        x + (r - 4) * Math.cos(a),
        y + (r - 4) * Math.sin(a),
        x + (r - 11) * Math.cos(a),
        y + (r - 11) * Math.sin(a),
        charcoal,
        2,
      );
    }
    let a = 2 * Math.PI * t - Math.PI / 2;
    g.line(x, y, x + (r - 16) * Math.cos(a), y + (r - 16) * Math.sin(a), clay, 4);
  }
  function trays(g, x, y, counts, t, cols = 8) {
    counts.forEach((n, i) => {
      let xx = x + i * 296;
      g.rect(xx - 22, y - 95, 196, 113, "#334b52", "#6a7c77", 2);
      for (let k = 0; k < n; k++) {
        let d = g.phase(t, k * 0.012, 0.34 + k * 0.012);
        if (d) g.circle(xx + (k % cols) * 20, y - Math.floor(k / cols) * 19, 7 * d, i ? clay : sea);
      }
    });
  }
  scene(
    "anayasa-hukuku-ve-temel-haklar",
    "Tekliften karara kaç eşik var?",
    "Kurgusal bir mecliste teklifin imza ve oylama kayıtlarını izle.",
    [
      [
        "Teklif",
        "Öğretim dosyasında 210 imza toplanıyor. İmza sayısı, teklifin kimlerce sunulduğunu kayda geçiriyor.",
      ],
      ["Oylama", "İlk oylamadaki 385 kabul oyu başka bir işlemin sonucudur. İmza ve oy aynı sayım değildir."],
      [
        "İz",
        "Teklif, oylama ve izleyen işlemler için ayrı belge gerekir. Bir belgenin bulunması bütün sürecin tamamlandığını kanıtlamaz.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 3; i++) {
        const x = 80 + i * 235;
        const d = g.phase(3 * t, i, i + 1);
        const slide = 1 - g.phase(d, 0, 0.6);
        const y = 100 + 66 * slide * slide;
        if (i === 2 && !g.choice) {
          g.rect(x, y, 178, 166, deep, p, 2);
          word(g, x + 89, y + 36, "Sonraki işlem");
          const xx = x + 48 + 78 * d;
          g.circle(xx, y + 75, 20, null, p, 5);
          g.line(xx + 14, y + 89, xx + 30, y + 104, p, 6);
          if (d > 0.75) word(g, x + 89, y + 141, "Kayıt eksik");
          continue;
        }
        sheet(g, x, y, 178, 166, ["Teklif", "Oylama", "Sonraki işlem"][i]);
        for (let j = 0; j < 4; j++) {
          const w = g.phase(d, 0.15 + j * 0.11, 0.48 + j * 0.11);
          g.line(x + 21, y + 64 + j * 14, x + 21 + 122 * w, y + 64 + j * 14, "#b09c78", 2.5);
        }
        if (g.choice && i === 2 && d > 0.6) {
          g.circle(x + 88, 184, 18 * d, null, clay, 3);
          g.circle(x + 88, 184, 12 * d, null, clay, 1.5);
        }
        if (d > 0.82)
          g.text(
            x + 88,
            238,
            ["210 imza", "385 kabul", "Yayımlandı"][i],
            19,
            "#863f34",
            "center",
          );
      }
      cap(g, "Teklif  •  Oylama  •  Yayımlanma");
    },
  );
  scenes["anayasa-hukuku-ve-temel-haklar"].choices = {
    label: "Dosyadaki son belge",
    options: ["Son kayıt eksik", "Yayımlanma kaydı var"],
    results: [
      "İmzalar ve oylar görülebiliyor. Dosya sonraki işlemi doğrulamıyor.",
      "Üçüncü kâğıtta yayımlanma kaydı bulunduğundan bu işlem de belgeyle izlenebiliyor.",
    ],
    captions: [
      null,
      [
        "Teklif kâğıdındaki 210 imzayı bul.",
        "Oylama tutanağında 385 kabul oyu var. Bu sayı aynı dosyanın ikinci işlemine ait.",
        "Üçüncü kâğıtta yayımlanma kaydı bulunduğundan bu işlem de belgeyle izlenebiliyor.",
      ],
    ],
  };
  scene(
    "antropoloji-kuramlari",
    "Avluda el değiştiren kap",
    "Bir kabın el değiştirdiğini üç kez görmek, bu hareketin anlamını tek başına açıklar mı?",
    [
      ["Hareket", "Avluda bir kişi kabı ötekine uzatır. Gözlem defterine bu fiziksel sıra yazılabilir."],
      ["Tekrar", "Benzer hareketi başka günlerde de kaydetmek düzenliliğe ilişkin kanıt sunar."],
      [
        "Anlam",
        "Hediye, borç veya ritüel yorumu için yerel adlandırma, ilişki ve geçmiş kayıtları araştırmak gerekir.",
      ],
    ],
    (g, t) => {
      g.path(
        [
          [53, 275],
          [53, 93],
          [152, 60],
          [249, 94],
          [249, 275],
        ],
        null,
        0,
        "#394f55",
        true,
      );
      g.path(
        [
          [538, 276],
          [538, 106],
          [654, 64],
          [743, 104],
          [743, 276],
        ],
        null,
        0,
        "#425c60",
        true,
      );
      person(g, 280, 284, sea, 1.6);
      person(g, 528, 284, clay, 1.6);
      let a = g.choice ? g.phase(t, 0, 0.55) : 0.5 - 0.5 * Math.cos(t * 3 * Math.PI);
      let x = 314 + 178 * a,
        y = 227 - 18 * Math.sin(a * Math.PI);
      g.path(
        [
          [x - 27, y],
          [x + 27, y],
          [x + 15, y + 20],
          [x - 14, y + 20],
        ],
        p,
        2,
        sand,
        true,
      );
      cap(g, "Avlu • el değiştirme • yerel açıklama");
    },
  );
  scenes["antropoloji-kuramlari"].choices = {
    label: "Gözlenen hareket",
    options: ["Kap gidip geliyor", "Kap karşıda kalıyor"],
    results: [
      "Gözlem süresinde kap birden çok kez el değiştiriyor.",
      "Tek yönlü aktarım hediye yorumuyla bağdaşır. Bunu doğrulamak için katılımcıların açıklaması gerekir.",
    ],
    captions: [
      null,
      [
        "Kap soldaki kişiden sağdakine geçer.",
        "Gözlem bitene kadar ikinci kişi kabı tutar. Deftere geri dönüş yazılamaz.",
        "Tek yönlü aktarım hediye yorumuyla bağdaşır. Bunu doğrulamak için katılımcıların açıklaması gerekir.",
      ],
    ],
  };
  scene(
    "arkeoloji-ve-tarihleme",
    "Bir kömür hangi katmana ait?",
    "Yüzeyden derine inen bir kesitte örneğin yalnız yaşını değil, bağlamını da izle.",
    [
      [
        "Kesit",
        "Farklı dolguların sınırlarını birbirinden ayır. Bozulmamış bir dizide alttaki katman önce birikmiştir.",
      ],
      [
        "Örnek",
        "Koyu kömür ocağın çevresinden alınır. Örneğin kesitteki yeri ile laboratuvarda ölçülen oran farklı kayıtlardır.",
      ],
      [
        "Yorum",
        "Ölçüm kömürleşmiş organik malzemenin yaşını kestirir. Tarihi bir yapıyla ilişkilendirmek için katman bağını ayrıca sınamak gerekir.",
      ],
    ],
    (g, t) => {
      for (let j = 0; j < 4; j++) {
        let pts = [
          [60, 315],
          [60, 100 + 51 * j],
        ];
        for (let k = 0; k <= 22; k++) pts.push([60 + k * 31, 96 + 50 * j + Math.sin(k * 0.53 + j) * 9]);
        pts.push([742, 315]);
        g.path(pts, null, 0, ["#92765c", "#b19673", "#99846e", "#6d685c"][j], true);
      }
      if (g.choice)
        g.path(
          [
            [455, 102],
            [569, 104],
            [547, 191],
            [521, 246],
            [487, 254],
            [472, 217],
          ],
          sand,
          3,
          "#55483b",
          true,
        );
      let x = g.choice ? 505 : 391,
        y = 207;
      g.path(
        [
          [x - 12, y + 4],
          [x - 6, y - 8],
          [x + 8, y - 9],
          [x + 14, y + 4],
          [x + 1, y + 9],
        ],
        paper,
        1,
        "#252e34",
        true,
      );
      let a = g.phase(t, 0.1, 0.75);
      g.line(585, 77, 585 + (x - 585) * a, 77 + (y - 77) * a, paper, 2);
      g.circle(x, y, 15 + 14 * t, null, p, 2);
      cap(g, "Dolgu • ocak • kömür örneği");
    },
  );
  scenes["arkeoloji-ve-tarihleme"].choices = {
    label: "Örneğin bağlamı",
    options: ["Kesintisiz tabaka", "Sonradan açılmış çukur"],
    results: [
      "Kesintisiz tabaka, örnek ile çevresindeki dolgu arasında ilişki kurmaya dayanak sağlar.",
      "Sonraki çukur eski katmanları kestiği için kömürün yaşı çevredeki tabakayı doğrudan tarihlemez.",
    ],
    captions: [
      null,
      [
        "Katmanların sağındaki çukur sınırlarını bul. Eski dolguların üstünden geçiyorlar.",
        "Kömür parçası kesilmiş tabakanın içinde görünen çukur dolgusundan alınıyor.",
        "Sonraki çukur eski katmanları kestiği için kömürün yaşı çevredeki tabakayı doğrudan tarihlemez.",
      ],
    ],
  };
  scene(
    "bilim-tarihinden-deneyler",
    "Cavendish terazisinin küçük dönüşü",
    "İki büyük kütle yer değiştirince asılı çubuğun burulmasını yukarıdan izle.",
    [
      ["Askı", "Çubuk ortasından ince bir telle asılır. Uçlarında iki küçük küre vardır."],
      [
        "Yaklaştır",
        "Büyük küreleri zıt uçlardaki küçük kürelere yaklaştır. Çekimler çubuğa aynı dönme yönünde moment uygular.",
      ],
      [
        "Ölç",
        "Telin geri çağırıcı momenti ile çekim dengelenir. Çizimde görünürlük için dönme açısı büyütülmüştür.",
      ],
    ],
    (g, t) => {
      let a = (g.choice ? -1 : 1) * 0.14 * g.phase(t, 0.22, 0.95),
        c = g.ctx;
      c.save();
      c.translate(400, 189);
      c.rotate(a);
      g.line(-174, 0, 174, 0, p, 5);
      g.circle(-174, 0, 16, sand);
      g.circle(174, 0, 16, sand);
      c.restore();
      g.circle(400, 189, 16, null, sea, 2);
      g.circle(400, 189, 4, paper);
      let sy = g.choice ? -1 : 1;
      g.circle(226, 189 - sy * (94 - 32 * t), 37, "#799392");
      g.circle(574, 189 + sy * (94 - 32 * t), 37, "#799392");
      cap(g, "Üstten görünüş  •  açı büyütülmüştür");
    },
    ["Birinci konum", "Ters konum"],
    [
      "Üstten bakıldığında sol uç yukarı, sağ uç aşağı kayıyor. İki büyük kürenin çekimi çubuğu saat yönünde buruyor.",
      "Büyük küreler karşı tarafa alındığında sol uç aşağı, sağ uç yukarı kayıyor. Çubuğun dönüş yönü tersine dönüyor.",
    ],
  );

  scene(
    "borclar-ve-sozlesme-hukuku",
    "Mektubun iki ayrı zamanı",
    "A’nın önerisi üst yoldan, B’nin cevabı alt yoldan ilerliyor. Zaman çizelgesinde hangi olayların kayıtlı olduğunu izle.",
    [
      ["Öneri", "İkinci gün saat 10.00’da A önerisini postaya veriyor. Bu ilk saat yalnızca gönderimi gösteriyor."],
      ["Ulaşma", "Mektup üçüncü gün saat 10.00’da B’ye ulaşır. Aynı zarfın iki ayrı zaman kaydı vardır."],
      [
        "Kabul",
        "Dördüncü gün saat 08.00’de cevap yola çıkıyor. Zarfı yolda görüyoruz. A’ya ulaşma saati bu kayıtta yok.",
      ],
    ],
    (g, t) => {
      let a = g.phase(t, 0, 0.5),
        b = g.phase(t, 0.68, 1);
      g.line(130, 75, 670, 75, "#445961", 3);
      g.line(130, 75, 130 + 270 * (a + g.phase(t, 0.5, 0.68)), 75, sea, 4);
      const events = ["Öneri yola çıktı", "Öneri ulaştı", g.choice ? "Cevap masada" : "Cevap yolda"];
      [0, 0.5, 0.68].forEach((at, i) => {
        const x = 130 + 270 * i;
        g.circle(x, 75, 8, t >= at ? p : deep, p, 2);
        word(g, x, 49, ["2. gün · 10.00", "3. gün · 10.00", g.choice ? "4. gün" : "4. gün · 08.00"][i], 18);
        if (t >= at) word(g, x, 105, events[i], 18);
      });
      person(g, 154, 250, sea, 1.6);
      person(g, 647, 250, clay, 1.6);
      g.path(
        [
          [190, 211],
          [402, 118],
          [606, 211],
        ],
        "#637f86",
        2,
      );
      g.path(
        [
          [609, 239],
          [400, 286],
          [190, 239],
        ],
        "#637f86",
        2,
      );
      slip(g, 180 + 402 * a, 197 - 78 * Math.sin(a * Math.PI));
      if (t > 0.53)
        slip(g, 584 - (g.choice ? 0 : 302 * b), 233 + (g.choice ? 0 : 34 * Math.sin(b * Math.PI)));
      word(g, 153, 292, "A");
      word(g, 647, 292, "B");
      cap(g, t < 0.5 ? "Önerinin yolculuğu" : g.choice || t < 0.68 ? "Cevap B’de bekliyor" : "Cevap yolda · ulaşma saati bilinmiyor");
    },
  );
  scenes["borclar-ve-sozlesme-hukuku"].choices = {
    label: "Dördüncü gün",
    options: ["Kabul gönderildi", "Kabul henüz gönderilmedi"],
    results: [
      "İkinci zarfın yalnızca gönderimi kayıtlı. B cevabını dördüncü gün 08.00’de postaya vermiş. A’nın ne zaman aldığı görülmüyor.",
      "Dosyada önerinin ulaşma kaydı var. Bekletilen cevap için gönderme zamanı gösterilemiyor.",
    ],
    captions: [
      null,
      [
        "A, ikinci gün saat 10.00’da önerisini postaya veriyor.",
        "Üçüncü gün saat 10.00’da öneri B’ye varıyor. B’nin cevap zarfı hâlâ masada.",
        "Dosyada önerinin ulaşma kaydı var. Bekletilen cevap için gönderme zamanı gösterilemiyor.",
      ],
    ],
  };
  scene(
    "ceza-hukukunun-genel-ilkeleri",
    "Göl kaydında olgu ve yorum",
    "Kameranın görüş alanı gölün dar bir bölümünü kapsıyor. Teknenin ön ucunu kesikli çizgiyle karşılaştır.",
    [
      ["Kural", "Bu kurgusal örnekte motorlu teknelerin giremediği bölge kesikli çizginin sağında başlıyor."],
      ["Görüntü", "Teknenin ön ucu çizginin hangi tarafında kalıyor? Aradaki mesafeyi gösteren işaretin yönünü izle."],
      [
        "Yorum",
        "Kişinin neyi öngördüğü veya istediği yalnız konumdan okunamaz. Zihinsel unsur için ek kanıt gerekir.",
      ],
    ],
    (g, t) => {
      g.rect(61, 101, 680, 195, "#345b67");
      waves(g, t, 226);
      for (let i = 0; i < 9; i++) g.line(411, 107 + i * 20, 411, 116 + i * 20, p, 2);
      let x = 160 + (g.choice ? 169 * g.phase(t, 0, 0.67) : 453 * t);
      g.path(
        [
          [x - 38, 206],
          [x + 58, 206],
          [x + 36, 221],
          [x - 24, 221],
        ],
        null,
        0,
        sand,
        true,
      );
      g.rect(x - 11, 184, 31, 22, paper);
      g.rect(x - 43, 202, 9, 23, clay);
      const bow = x + 58;
      const side = bow > 411 ? clay : sea;
      g.line(bow, 151, 411, 151, side, 4);
      g.line(bow, 151, bow, 205, side, 2);
      g.circle(bow, 151, 6, p);
      word(g, 411, 79, "Sınır");
      cap(g, bow > 411 ? "Pruva sınırı geçti" : bow < 411 ? "Pruva sınırın solunda" : "Pruva sınırda");
    },
  );
  scenes["ceza-hukukunun-genel-ilkeleri"].choices = {
    label: "Teknenin rotası",
    options: ["Sınırı geçiyor", "Sınıra varmadan duruyor"],
    results: [
      "Kayıt, teknenin kurgusal sınırı geçtiğini gösterir. Kişinin niyeti için ayrı kanıt gerekir.",
      "Bu kayıtta sınırın geçildiği görülmüyor. Sınıra yaklaşma görüntüsü kişinin niyetini de açıklamıyor.",
    ],
    captions: [
      null,
      [
        "Kameranın gördüğü kesikli çizgi sınırı temsil ediyor.",
        "Teknenin pruvasıyla çizgi arasındaki su aralığını izle. Tekne çizgiye ulaşmadan duruyor.",
        "Bu kayıtta sınırın geçildiği görülmüyor. Sınıra yaklaşma görüntüsü kişinin niyetini de açıklamıyor.",
      ],
    ],
  };
  scene(
    "demografi-ve-nufus",
    "Doğan kuşak zamanla nasıl ilerler?",
    "Aynı kişileri yaş sıraları arasında takip ederek yaş ile kuşağı ayır.",
    [
      ["Başlangıç", "Doğumları aynı döneme düşen kişiler bir kuşak oluşturur."],
      ["Birlikte ilerle", "Zaman geçtikçe bu kuşak yaş basamaklarında birlikte yukarı çıkar."],
      [
        "Kesit",
        "Tek bir yıldaki yaş gruplarını karşılaştırmak, aynı kuşağı uzun süre izlemekten farklı bilgi verir.",
      ],
    ],
    (g, t) => {
      let ages = ["0", "10", "20", "30"];
      for (let j = 0; j < 4; j++) {
        let y = 278 - j * 55;
        g.line(134, y, 676, y, "#456670", 1);
        word(g, 98, y + 6, ages[j]);
      }
      let q = 3 * t;
      for (let j = 0; j < 11; j++) {
        const exit = g.choice && j >= 9 ? g.phase(t, 0.31, 0.53) : 0;
        if (exit < 1) person(g, 185 + j * 43 + exit * 135, 278 - q * 55, exit ? clay : sea, 0.65);
      }
      word(g, 407, 43, "Aynı doğum kuşağı", 19);
      cap(g, "Solda yaş  •  her figür aynı kuşaktan bir kişi");
    },
  );
  scenes["demografi-ve-nufus"].choices = {
    label: "İzlenen bölgeden göç",
    options: ["Göç yok", "İki kişi göç ediyor"],
    results: [
      "Otuz yıl sonra bölgede aynı kuşaktan on bir kişi sayılır.",
      "Otuz yaş basamağında bölgede dokuz kişi gözlenir. Göç eden iki kişi de aynı doğum kuşağına aittir.",
    ],
    captions: [
      null,
      [
        "Bölgedeki on bir kişi aynı doğum kuşağından.",
        "On yaş basamağında sağdaki iki kişi bölge dışına çıkar. Çıkışı izlerken yaş çizgisine de bak.",
        "Otuz yaş basamağında bölgede dokuz kişi gözlenir. Göç eden iki kişi de aynı doğum kuşağına aittir.",
      ],
    ],
  };
  scene(
    "finans-matematigi",
    "Aynı tarihe taşınan üç ödeme",
    "Bir yıl sonra 300, iki yıl sonra 400, üç yıl sonra 600 birim alacaksın. Ödemeleri bugüne taşıdığında en uzun şerit hangisi olacak?",
    [
      ["Gelecek", "Üç para işareti farklı tarihlerdeki ödemeleri gösteriyor. Her işaret bugüne doğru gelirken altındaki şeridi izle."],
      [
        "İskonto",
        "Yıllık iskonto yüzde 10 ise her yıl için tutarı 1,10’a bölersin. Üçüncü yılın 600 birimini bugüne getirmek için bu işlemi üç kez yap.",
      ],
      [
        "Bugün",
        "Son ödeme bugün yaklaşık 450,79 birim ediyor. Üç tutarı yuvarlamadan toplarsan bugünkü değerleri yaklaşık 1.054,09 birim eder.",
      ],
    ],
    (g, t) => {
      let a = [300, 400, 600];
      a.forEach((n, i) => {
        let x = 335 + i * 164,
          y = 125 + i * 58;
        g.line(146, y, x, y, "#56757d", 2);
        let q = g.phase(t, i * 0.11, 0.58 + i * 0.11);
        const value = n / (g.choice ? 1 : 1.1) ** ((i + 1) * q);
        g.rect(153, y + 12, value * 0.3, 6, i === 1 ? clay : sea);
        coin(g, x - (x - 153) * q, y, 16);
        word(g, x, 102 + i * 58, (i + 1) + ". yıl  ·  " + n);
        if (q === 1) word(g, 86, y + 5, value.toFixed(2).replace(".", ","), 20);
      });
      g.line(145, 74, 145, 295, sea, 3);
      word(g, 145, 322, "Bugün");
      cap(
        g,
        g.choice
          ? "300 / 1   •   400 / 1   •   600 / 1"
          : "300 / 1,10    •    400 / 1,10²    •    600 / 1,10³",
      );
    },
  );
  scenes["finans-matematigi"].choices = {
    label: "Yıllık iskonto oranı",
    options: ["%10", "%0"],
    results: [
      "Yüzde 10 iskonto ile üç ödemenin bugünkü değerleri toplamı yaklaşık 1.054,09 birimdir.",
      "İskonto sıfırsa bugünkü değer 300 + 400 + 600 = 1.300 birimdir.",
    ],
    captions: [
      null,
      [
        "Tutarları ve ödeme tarihlerini koru. Bu kez iskonto oranını sıfır seçtik.",
        "Her dönem için bölen 1 olur. Bugüne taşınan üç şeridin boyu korunur.",
        "İskonto sıfırsa bugünkü değer 300 + 400 + 600 = 1.300 birimdir.",
      ],
    ],
  };
  scene(
    "frankfurt-okulu-ve-habermas",
    "Açık salonun boş koltukları",
    "Kapı herkese açıkken duyurunun nereye ulaştığını izle.",
    [
      ["Kapı", "Toplantı salonunda iki çevreden katılımcı için koltuklar bulunur."],
      ["Duyuru", "Tek çevreye gönderilen çağrı, yalnız oradaki bazı kişileri harekete geçirir."],
      [
        "Tartışma",
        "Katılabilmek, itirazı dile getirebilmek ve yanıt alabilmek farklı koşullardır. Boş koltuğu tek başına ilgisizlik diye yorumlama.",
      ],
    ],
    (g, t) => {
      gate(g, 400, 167);
      for (let r = 0; r < 2; r++)
        for (let i = 0; i < 7; i++) {
          let x = 159 + i * 80,
            y = 235 + r * 49;
          seat(g, x, y);
          if ((g.choice || i < 3) && t > (r + i) * 0.035 + 0.16)
            person(g, x, y - 4, i < 3 ? sea : clay, 0.55);
        }
      slip(g, 145 + 110 * t, 107, 0.65);
      cap(g, "Duyuru alanı toplantıya gerçek erişimi değiştirir.");
    },
    ["Tek çevreye duyuru", "İki çevreye duyuru"],
    [
      "Duyuru tek çevreye ulaşınca iki sıranın ilk üçer koltuğu doluyor. Toplam altı kişi geliyor.",
      "İki çevreye de duyurulunca iki sıranın yedişer koltuğu doluyor. Örnekteki katılımcı sayısı 14’e çıkıyor.",
    ],
  );
  scene(
    "hukuka-giris",
    "Aynı sütunda üç tarih",
    "Bir dosyada tebliğ tarihiyle birlikte “iki hafta sonra” yazıyor. Takvimde hangi günü bulursun? Peki bu bilgi tek başına neyi gösterir?",
    [
      ["Başlangıç", "Takvimde 13 Temmuz Salı gününü bul. Bu örnekte geçen günleri saydığımız için başlangıçta sayaç sıfırda."],
      ["Bir hafta", "Bir sütun sağa geçmek bir gün, bir satır aşağı inmek yedi gün demek. Sayaç yediyi gösterdiğinde yine salı sütunundasın."],
      ["İki hafta", "13 Temmuz ile 27 Temmuz arasında on dört gün var. Bu sayımın dosyadaki işlem için ne ifade ettiğini anlamak üzere ilgili kuralı ve istisnalarını da incelemek gerekir."],
    ],
    (g, t) => {
      const start = g.choice ? 14 : 13;
      const elapsed = 14 * g.phase(t, 0.08, 0.91);
      const days = Math.floor(elapsed);
      const x = day => 100 + ((day + 2) % 7) * 57;
      const y = day => 127 + Math.floor((day + 2) / 7) * 42;
      g.rect(53, 28, 462, 303, charcoal);
      g.rect(48, 23, 462, 303, paper);
      g.rect(48, 23, 462, 49, "#934937");
      g.text(279, 56, "Temmuz 2027", 24, paper, "center");
      g.rect(x(start) - 23, 74, 46, 242, "#ecd5ac");
      ["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pa"].forEach((s, i) =>
        g.text(100 + i * 57, 99, s, 18, charcoal, "center"));
      for (let d = 1; d <= 31; d++) {
        const passed = d >= start && d <= start + days;
        const milestone = passed && (d - start) % 7 === 0;
        if (passed) g.circle(x(d), y(d), 19, milestone ? "#255f61" : "#bad4c8");
        if (d === start + days) g.circle(x(d), y(d), 21, null, "#934937", 3);
        g.text(x(d), y(d) + 7, d, 21, milestone ? paper : charcoal, "center");
      }
      word(g, 639, 65, "Geçen süre", 22);
      for (let k = 0; k < 14; k++) {
        const a = Math.PI * (k / 7 - 0.5);
        const xx = 639 + 90 * Math.cos(a), yy = 181 + 90 * Math.sin(a);
        g.circle(xx, yy, 8, k < days ? g.colors.teal : "#415660");
      }
      const angle = Math.PI * (elapsed / 7 - 0.5);
      g.circle(639 + 90 * Math.cos(angle), 181 + 90 * Math.sin(angle), 12, g.colors.gold);
      word(g, 639, 193, days + " gün", 35);
      word(g, 639, 316, (start + days) + " Temmuz", 23);
      cap(g, days < 7 ? "Başlangıçtan ilk haftaya" : days < 14 ? "Bir hafta geçti" : "İki hafta  •  14 gün");
    },
  );
  scenes["hukuka-giris"].choices = {
    label: "Tebliğ tarihi",
    options: ["13 Temmuz", "14 Temmuz"],
    results: [
      "13 Temmuz’dan başlayan birer haftalık aralıklar 20 ve 27 Temmuz’a denk gelir.",
      "Başlangıcı bir gün ötelemek üç işareti de bir gün kaydırır. Takvim sayımı tek başına hukuki süreyi belirlemez.",
    ],
    captions: [
      null,
      [
        "Tebliğ tarihini bir gün kaydırınca 14 Temmuz Çarşamba gününe geliyoruz. Geçen günleri bu tarihten başlayarak say.",
        "Yedi adım sonra yine aynı sütundayız. Takvim 21 Temmuz’u gösteriyor. Bir hafta daha ilerleyince hangi sayının üzerine geleceğiz?",
        "Başlangıç günü değişince iki haftanın sonu da 28 Temmuz’a kaydı. Takvim iki tarih arasındaki mesafeyi gösteriyor. Hukuki sonuç için dosyaya uygulanacak kuralı ayrıca incelemek gerekir.",
      ],
    ],
  };
  scene(
    "ibn-haldun-ve-tarih-felsefesi",
    "Limandan hazineye iki iz",
    "Gemilerin gelişi ve gümrük gelirleri aynı deftere yazılmıyor.",
    [
      ["Hareket", "Bir geminin limana geldiği iskele kaydına geçer."],
      [
        "Gelir",
        "Tahsil edilen vergi tutarı başka bir kayıttır. Daha az gelir, tek başına daha az gemi geldiğini kanıtlamaz.",
      ],
      [
        "Açıklama",
        "Tarihleri eşleştirip oran, muafiyet ve yönetim değişimi gibi olası açıklamaları ayrıca araştır.",
      ],
    ],
    (g, t) => {
      waves(g, t, 218);
      boat(g, 163 + 147 * t, 206, 0.84);
      sheet(g, 438, 85, 237, 194, "Gümrük defteri");
      for (let i = 0; i < 4; i++) {
        g.line(457, 145 + i * 25, 652, 145 + i * 25, "#baa991", 1);
        if (t * 5 > i) {
          const exempt = g.choice && i >= 2;
          if (exempt) g.circle(627, 134 + i * 25, 9, null, clay, 2);
          else g.rect(620, 127 + i * 25, 12, 12, sea);
          g.text(471, 140 + i * 25, exempt ? "Muafiyet" : "Tahsilat", 15, charcoal);
        }
      }
      cap(g, "İskele kaydı  ↔  tahsilat kaydı");
    },
  );
  scenes["ibn-haldun-ve-tarih-felsefesi"].choices = {
    label: "Gümrük defterindeki durum",
    options: ["Dört tahsilat", "İki tahsilat, iki muafiyet"],
    results: [
      "Dört satırın her birinde tahsilat izi var.",
      "Dört girişin ikisi muaf tutuldu. Bu dosyada daha az tahsilat, daha az giriş olduğu anlamına gelmiyor.",
    ],
    captions: [
      null,
      [
        "İskele hareketi iki defterde de aynı kalıyor.",
        "Son iki satırda tahsilat işareti yerine muafiyet damgası beliriyor.",
        "Dört girişin ikisi muaf tutuldu. Bu dosyada daha az tahsilat, daha az giriş olduğu anlamına gelmiyor.",
      ],
    ],
  };
  scene(
    "isletme-bilimi-ve-yonetim",
    "Bir ürün, iki talep durumu",
    "Yüksek talepteki kazancı ve düşük talepteki kaybı aynı karar ağacına yerleştir.",
    [
      ["Karar", "Ürünü çıkarma kararı, talebin nasıl gerçekleşeceği bilinmeden verilir."],
      [
        "İki sonuç",
        "Yüksek talebin olasılığı %40, getirisi 300 birim. Düşük talebin olasılığı %60, kaybı 150 birim. Her dalın ağırlığıyla tutarını çarp.",
      ],
      [
        "Beklenen değer",
        "Ağırlıklı sonuç 0,40 × 300 − 0,60 × 150 = 30 birimdir. Tek bir satış döneminde iki sonuçtan yalnız biri gerçekleşir.",
      ],
    ],
    (g, t) => {
      g.rect(128, 161, 92, 72, "#b48c65", p, 2);
      g.path(
        [
          [128, 161],
          [172, 142],
          [220, 161],
        ],
        p,
        2,
        sand,
        true,
      );
      for (let i = 0; i < 2; i++) {
        let y = 139 + i * 110;
        g.path(
          [
            [230, 195],
            [333, 195],
            [465, y],
            [637, y],
          ],
          "#6c8c8d",
          12 * (i ? (g.choice ? 0.8 : 0.6) : g.choice ? 0.2 : 0.4),
        );
        word(g, 585, y - 19, i ? "−150" : " +300", 24);
        let d = g.phase(t, i * 0.14, 0.7 + i * 0.14);
        const x = 242 + 395 * d;
        g.circle(x, 195 + (y - 195) * g.phase(x, 333, 465), 9, i ? clay : sea);
        const share = i ? (g.choice ? 0.8 : 0.6) : g.choice ? 0.2 : 0.4;
        const effect = (i ? -150 : 300) * share;
        word(g, 705, y + 6, (effect > 0 ? "+" : "") + effect, 21);
        word(g, 705, y - 22, "%" + Math.round(share * 100));
      }
      const positive = g.choice ? 60 : 120;
      const end = 400 + 1.5 * positive;
      g.line(178, 62, 622, 62, "#365361", 3);
      g.line(400, 39, 400, 89, p, 2);
      const gain = g.phase(t, 0.22, 0.59), loss = g.phase(t, 0.59, 0.96);
      g.line(400, 53, 400 + 1.5 * positive * gain, 53, sea, 10);
      if (loss) {
        const final = end - 1.5 * (g.choice ? 120 : 90) * loss;
        g.line(end, 73, final, 73, clay, 10);
        g.circle(final, 73, 6, p);
        if (loss === 1) word(g, 125, 70, g.choice ? "Net −60" : "Net +30", 23);
      }
      cap(g, g.choice ? "Talep yüksek %20  •  talep düşük %80" : "Talep yüksek %40  •  talep düşük %60");
    },
  );
  scenes["isletme-bilimi-ve-yonetim"].choices = {
    label: "Yüksek talep olasılığı",
    options: ["%40", "%20"],
    results: [
      "Olasılıklarla ağırlıklandırılmış ortalama sonuç +30 birimdir.",
      "0,20 × 300 − 0,80 × 150 = −60 birim. Bir dönemin gerçekleşen sonucu yine +300 veya −150 olur.",
    ],
    captions: [
      null,
      [
        "Aynı ürün ve aynı iki sonuç için yalnız talep olasılıklarını değiştir.",
        "Kazanç kolu yüzde 20, kayıp kolu yüzde 80 ağırlık taşıyor. Çizgi kalınlıklarını karşılaştır.",
        "0,20 × 300 − 0,80 × 150 = −60 birim. Bir dönemin gerçekleşen sonucu yine +300 veya −150 olur.",
      ],
    ],
  };
  scene(
    "klasik-iktisat",
    "Kumaşın bedeli kaç çuval tahıl?",
    "İki üreticinin aynı süreyi farklı işlerde kullanmasını karşılaştır.",
    [
      [
        "A atölyesi",
        "A iki saatte kumaş, dört saatte tahıl üretir. Bir kumaşın fırsat maliyeti yarım tahıldır.",
      ],
      ["B atölyesi", "B her iki malı altışar saatte üretir. Bir kumaşın fırsat maliyeti bir tahıldır."],
      [
        "Değişim",
        "A kumaşı üretirken yarım çuvaldan vazgeçer, B kendi üretse bir çuvaldan vazgeçerdi. Üç çeyrek çuval bu iki sınırın arasına düşüyor.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 2; i++) {
        let x = 225 + i * 354;
        g.line(x - 69, 91, x - 69, 233, sand, 7);
        g.line(x + 69, 91, x + 69, 233, sand, 7);
        for (let j = 0; j < 11; j++) g.line(x - 56 + j * 11, 100, x - 56 + j * 11, 216, "#ab9980", 1.5);
        for (let j = 0; j < 15; j++) {
          if (j / 15 <= (t * 6) / (i ? (g.choice ? 4 : 6) : 2))
            g.line(x - 60, 217 - j * 6, x + 60, 217 - j * 6, j % 2 ? sea : clay, 5);
        }
        word(g, x, 278, i ? (g.choice ? "B • 4 saat" : "B • 6 saat") : "A • 2 saat", 21);
      }
      const low = 174, high = g.choice ? 324 : 624, offer = 399;
      g.line(106, 61, 696, 61, "#405563", 3);
      g.line(low, 61, low + (high - low) * g.phase(t, 0.26, 0.65), 61, sea, 9);
      for (const end of [low, high]) g.circle(end, 61, 6, deep, paper, 2);
      word(g, low, 39, "A · 1/2");
      word(g, high, 39, g.choice ? "B · 2/3" : "B · 1");
      const marker = 105 + (offer - 105) * g.phase(t, 0.64, 0.94);
      if (t > 0.64) {
        g.path([[marker, 57], [marker - 9, 43], [marker + 9, 43]], null, 0, p, true);
        if (t > 0.93) word(g, offer, 88, "Teklif · 3/4");
      }
      cap(g, "Bir top kumaş karşılığında tahıl miktarı (çuval)");
    },
  );
  scenes["klasik-iktisat"].choices = {
    label: "B’de bir kumaşın süresi",
    options: ["6 saat", "4 saat"],
    results: [
      "A bir top kumaş için yarım çuvaldan vazgeçip 3/4 çuval alır. B bir çuvaldan vazgeçmek yerine 3/4 çuval verir. İkisi de çeyrek çuval kazanır.",
      "B kumaşı kendi dokursa 2/3 çuvaldan vazgeçer. Önerilen 3/4 çuval bunun 1/12 çuval üzerindedir. B için bu değişim kârlı olmaz.",
    ],
    captions: [
      null,
      [
        "A hâlâ iki saatte bir kumaş, dört saatte bir tahıl üretiyor.",
        "B kumaşı dört saatte bitiriyor. Bir tahılın üretimi ise yine altı saat sürüyor.",
        "B kumaşı kendi dokursa 2/3 çuvaldan vazgeçer. Önerilen 3/4 çuval bunun 1/12 çuval üzerindedir. B için bu değişim kârlı olmaz.",
      ],
    ],
  };
  scene(
    "makro-ekonomi-ve-para-politikalari",
    "Aynı para kaç kez el değiştirir?",
    "Sabit bir para stokunu varsayımsal işlemler sırasında izle.",
    [
      ["Stok", "Örnekte dolaşımdaki para miktarı 200 birimdir."],
      [
        "Dolaşım",
        "Aynı 200 birim yıl boyunca ortalama dört kez el değiştirirse nominal işlem karşılığı 800 birim olur.",
      ],
      [
        "Ayrım",
        "El değiştirme sayısını artırmak yeni para basmakla aynı işlem değildir. M × V ile P × Y aynı dönem için tanımlanır.",
      ],
    ],
    (g, t) => {
      let pts = [
        [259, 129],
        [542, 129],
        [542, 260],
        [259, 260],
      ];
      g.path(g.choice ? pts.slice(0, 3) : [...pts, pts[0]], "#54737b", 3);
      pts.forEach(([x, y], i) => person(g, x, y, i % 2 ? sea : clay));
      let u = (g.choice ? 2 : 4) * Math.min(t, 0.999999),
        k = Math.floor(u),
        d = u - k,
        a = pts[k],
        b = pts[(k + 1) % 4];
      coin(g, a[0] + (b[0] - a[0]) * d, a[1] + (b[1] - a[1]) * d - 14, 18);
      cap(g, g.choice ? "M = 200   ×   V = 2   =   400" : "M = 200   ×   V = 4   =   800");
    },
  );
  scenes["makro-ekonomi-ve-para-politikalari"].choices = {
    label: "Yıllık el değiştirme sayısı",
    options: ["Dört devir", "İki devir"],
    results: [
      "200 birim dört kez el değiştirince işlemlerin nominal toplamı 800 birime ulaşır.",
      "200 × 2 = 400 birim işlem gerçekleşir. Dolaşımdaki 200 birimlik stok aynı kalır.",
    ],
    captions: [
      null,
      [
        "İlk kişideki 200 birimi takip et.",
        "Aynı para bu defa yalnız iki kişiye aktarılır. İkinci durakta yıllık çevrim sona erer.",
        "200 × 2 = 400 birim işlem gerçekleşir. Dolaşımdaki 200 birimlik stok aynı kalır.",
      ],
    ],
  };
  scene(
    "marx-ve-marksist-gelenek",
    "Sekiz saatlik iş gününü dokumak",
    "Tezgâhın sekiz dokuma sırası, örnekte sekiz çalışma saatini temsil ediyor.",
    [
      [
        "Gerekli süre",
        "İlk dört saat kurgusal modelde emek gücünün değerine karşılık gelen gerekli emek zamanıdır.",
      ],
      ["Artı süre", "Son dört saat artı emek zamanıdır."],
      ["İki payda", "Artı-değer oranı 4/4 = %100; artı emeğin toplam iş günündeki payı 4/8 = %50’dir."],
    ],
    (g, t) => {
      for (let i = 0; i < 21; i++) g.line(158 + i * 24, 91, 158 + i * 24, 277, "#947f6c", 2);
      for (let j = 0; j < 8; j++) {
        let d = g.phase(t, j * 0.09, 0.31 + j * 0.09);
        g.line(149, 260 - j * 20, 149 + 502 * d, 260 - j * 20, j < (g.choice ? 6 : 4) ? sea : clay, 11);
      }
      cap(
        g,
        g.choice
          ? "Altı saat gerekli emek  +  iki saat artı emek"
          : "Dört saat gerekli emek  +  dört saat artı emek",
      );
    },
  );
  scenes["marx-ve-marksist-gelenek"].choices = {
    label: "Gerekli emek zamanı",
    options: ["4 saat", "6 saat"],
    results: [
      "Gerekli ve artı emek dörder saattir. Artı emeğin gerekli emeğe oranı %100’dür.",
      "Artı emeğin gerekli emeğe oranı 2/6, yaklaşık %33’tür. İş günündeki payı ise 2/8 = %25’tir.",
    ],
    captions: [
      null,
      [
        "Aynı sekiz saatlik günün ilk altı sırası gerekli emeğe ayrılır.",
        "Kalan iki sırayı farklı renkleriyle say.",
        "Artı emeğin gerekli emeğe oranı 2/6, yaklaşık %33’tür. İş günündeki payı ise 2/8 = %25’tir.",
      ],
    ],
  };
  scene(
    "mikro-ekonomi-ve-uretim-faktorleri",
    "Tezgâh önce hazırlanır",
    "Makinelerin sayısı sabit. Her yeni işçi geldiğinde hazırlık yapanlarla üretimde çalışanları ayrı say.",
    [
      ["Hazırlık", "Dört kişi tezgâhı hazırlıyor. Turkuaz renkteki işçileri sayarak doğrudan üretime kimlerin katıldığını bul."],
      ["Üretim", "L toplam işçi sayısı olsun. Dört kişi hazırlıktayken üretimde L − 4 kişi kalır. Bu örnekte 16 makineyle çıktı Q = 4√(L − 4) olur."],
      [
        "Ek işçi",
        "K = 16 için L, 5’ten 6’ya gelince üretim 4’ten yaklaşık 5,66’ya çıkar. Aynı ek işçinin katkısı sonraki adımlarda küçülür.",
      ],
    ],
    (g, t) => {
      let l = 4 + Math.min(5, Math.floor(t * 6));
      for (let i = 0; i < 9; i++)
        person(g, 113 + i * 71, 187, i < (g.choice ? 2 : 4) ? sand : i < l ? sea : "#455a64", 0.9);
      shelf(g, 118, 254, 553);
      const prep = g.choice ? 2 : 4;
      const q = 4 * Math.sqrt(l - prep);
      const prior = 4 * Math.sqrt(Math.max(4, l - 1) - prep);
      const shown = prior + (q - prior) * (t >= 1 ? 1 : Math.min(1, (t * 6 - Math.floor(t * 6)) * 1.8));
      word(g, 400, 71, l + " işçi − " + prep + " hazırlık = " + (l - prep) + " üretim", 23);
      g.line(90, 114, 90 + (prep - 1) * 71 + 45, 114, sand, 4);
      if (l > prep) g.line(90 + prep * 71, 114, 90 + (l - 1) * 71 + 45, 114, sea, 4);
      for (let j = 0; j < Math.ceil(shown); j++) {
        const w = Math.min(1, shown - j) * 36;
        g.rect(145 + j * 43, 225, w, 28, j >= prior ? sand : sea, p, 1);
      }
      cap(
        g,
        "Emek " +
          l +
          " kişi  •  üretim " +
          q.toLocaleString("tr-TR", { maximumFractionDigits: 2 }) +
          " birim",
      );
    },
  );
  scenes["mikro-ekonomi-ve-uretim-faktorleri"].choices = {
    label: "Hazırlık için gereken işçi",
    options: ["Dört kişi", "İki kişi"],
    results: [
      "Dokuz işçinin beşi doğrudan üretime katılır. Modelin çıktısı 4√5 ≈ 8,94 birimdir.",
      "Dokuz kişiyle üretime yedi kişi katılır. Çıktı 4√7 ≈ 10,58 birime yükselir.",
    ],
    captions: [
      null,
      [
        "İlk iki kişi tezgâhı hazırlar. Dört işçinin bulunduğu ilk karede üretime iki kişi kalır.",
        "Modelde kullanılan emek L − 2 olur. Sabit makine sayısı için üretim 4√(L − 2) ile hesaplanır.",
        "Dokuz kişiyle üretime yedi kişi katılır. Çıktı 4√7 ≈ 10,58 birime yükselir.",
      ],
    ],
  };
  scene(
    "modern-siyaset-kurami",
    "En az pay ile toplam pay",
    "Üç kurgusal düzeni aynı küçük kaynak birimleriyle kur.",
    [
      ["Birinci düzen", "Kaynak çifti (8, 8) iki kişiye eşit pay verir."],
      ["İkinci ve üçüncü", "(10, 20) ile (5, 30) çiftlerinde hem toplam hem de en az pay değişir."],
      [
        "Ölç",
        "En düşük payı yükseltmek ikinci düzeni, salt toplamı yükseltmek üçüncü düzeni seçer. Diğer koşullar örnekte eşit tutulur.",
      ],
    ],
    (g, t) => {
      [
        [8, 8],
        [10, 20],
        [5, 30],
      ].forEach(([a, b], i) => {
        let x = 146 + i * 232;
        if (i === (g.choice ? 2 : 1)) g.rect(x - 14, 145, 124, 123, null, p, 3);
        for (let k = 0; k < 2; k++) {
          let n = k ? b : a;
          for (let j = 0; j < n; j++)
            if (j / 32 <= t)
              g.circle(x + k * 66 + (j % 4) * 10, 254 - Math.floor(j / 4) * 12, 4.2, k ? clay : sea);
        }
        word(g, x + 44, 289, "(" + a + ", " + b + ")");
      });
      cap(g, "İki renk aynı düzende iki ayrı kişiyi gösterir.");
    },
  );
  scenes["modern-siyaset-kurami"].choices = {
    label: "Düzenin seçim ölçütü",
    options: ["En düşük payı yükselt", "Toplam payı yükselt"],
    results: [
      "En düşük bireysel payın en büyük olduğu (10, 20) düzeni seçilir.",
      "Toplamı en yüksek olan (5, 30) seçilir. Bu düzende en düşük pay 5’e iner.",
    ],
    captions: [
      null,
      [
        "Her renkteki noktalar bir kişinin payını gösterir.",
        "Toplamları karşılaştır. 16, 30 ve 35 birimli üç düzen var.",
        "Toplamı en yüksek olan (5, 30) seçilir. Bu düzende en düşük pay 5’e iner.",
      ],
    ],
  };
  scene(
    "neoklasik-iktisat-keynes-ve-karsitlari",
    "Bir harcamanın sonraki turu",
    "İlk harcama 20 birim. Her alıcı gelirin seçtiğin oranını harcıyor. Sonraki tutarlar küçülürken toplamı izle.",
    [
      ["İlk tur", "İlk harcama bir başkası için 20 birim gelir yaratır."],
      ["Yeniden harca", "Bir sonraki harcama 12, ardından 7,2 ve 4,32 birimdir."],
      [
        "Topla",
        "Çubukta ilk beş tur var. Aynı oran sürerse toplam 20 / (1 − 0,60) = 50’ye yaklaşır. Beşinci turun sonundaki boşluk, sonraki turlarda yapılacak harcamaların payıdır.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 5; i++) {
        let x = 130 + i * 135;
        const share = g.choice ? 0.4 : 0.6;
        const first = 20 * (1 - share ** i) / (1 - share);
        const part = g.phase(t, i * 0.18, i * 0.18 + 0.18);
        const amount = 20 * share ** i;
        g.rect(110 + first * 11, 89, amount * 11 * part, 28, i % 2 ? clay : sea);
        if (i === 4) {
          const stop = 110 + 220 / (1 - share);
          g.line(stop, 73, stop, 134, p, 3);
          word(g, stop, 56, g.choice ? "Sınır ≈ 33,33" : "Sınır = 50", 19);
          word(g, 195, 56, "İlk harcama · 20", 19);
        }
        person(g, x, 245, i % 2 ? clay : sea, 1.25);
        word(
          g,
          x,
          292,
          (20 * (g.choice ? 0.4 : 0.6) ** i).toLocaleString("tr-TR", { maximumFractionDigits: 2 }),
        );
        if (i < 4) {
          let d = g.phase(t, i * 0.18, 0.35 + i * 0.18);
          coin(
            g,
            x + 36 + 72 * d,
            183 - 23 * Math.sin(d * Math.PI),
            Math.max(3, 20 * Math.sqrt((g.choice ? 0.4 : 0.6) ** (i + 1))),
          );
        }
      }
      cap(g, g.choice ? "Her geçişte bir önceki turun %40’ı" : "Her geçişte bir önceki turun %60’ı");
    },
  );
  scenes["neoklasik-iktisat-keynes-ve-karsitlari"].choices = {
    label: "Sonraki tura aktarılan pay",
    options: ["%60", "%40"],
    results: [
      "Sonsuz harcama dizisinin toplamı 20 / (1 − 0,60) = 50 birimdir.",
      "Çubukta ilk beş tur var. Sonraki küçük harcamalar da eklenince toplam 20 / (1 − 0,40) ≈ 33,33 birime yaklaşır.",
    ],
    captions: [
      null,
      [
        "İlk harcama iki koşulda da 20 birimdir.",
        "Her alıcı gelirin yüzde 40’ını harcar. Sonraki üç tutar 8, 3,2 ve 1,28 birimdir.",
        "Çubukta ilk beş tur var. Sonraki küçük harcamalar da eklenince toplam 20 / (1 − 0,40) ≈ 33,33 birime yaklaşır.",
      ],
    ],
  };
  scene(
    "oyun-kurami",
    "Kaleci hangi köşeyi kapattı?",
    "Vuruşun ve kalecinin iki ayrı seçimini tut. Aynı vuruşun gol olasılığı nasıl değişiyor?",
    [
      [
        "Vuruş",
        "Öğretim tablosunda atıcı sola vuruyor. Şemayı kaleye karşıdan bakan kişinin yönlerine göre oku.",
      ],
      ["Kaleci", "Kaleci de sola atlarsa tabloda gol olasılığı 0,60; sağa atlarsa 0,95’tir."],
      [
        "Belirsizlik",
        "Bir eşleşmenin olasılığı tek vuruşun sonucunu belirlemez. Olasılıklar burada model girdisidir.",
      ],
    ],
    (g, t) => {
      g.rect(189, 88, 423, 153, null, paper, 5);
      for (let j = 0; j < 12; j++) g.line(195 + j * 36, 91, 195 + j * 36, 239, "#426268", 1);
      for (let j = 0; j < 5; j++) g.line(192, 100 + j * 31, 609, 100 + j * 31, "#426268", 1);
      let d = g.phase(t, 0.15, 0.92);
      person(g, 400 + (g.choice ? 139 : -139) * d, 223 - 28 * Math.sin(d * Math.PI), clay, 1.3);
      g.circle(400 - 151 * d, 293 - 144 * d, 11, paper, charcoal, 2);
      cap(
        g,
        g.choice
          ? "Atıcı sol  •  kaleci sağ  •  P(gol) = 0,95"
          : "Atıcı sol  •  kaleci sol  •  P(gol) = 0,60",
      );
    },
    ["Kaleci sola", "Kaleci sağa"],
    [
      "Atıcı ve kaleci sola yöneliyor. Bu eşleşme için öğretim tablosunda gol olasılığı 0,60.",
      "Atıcı sola vururken kaleci sağa gidiyor. Çizimde seçilen eşleşmenin gol olasılığı 0,95’e çıkıyor.",
    ],
  );
  scene(
    "roma-hukuku",
    "Ödeme yapıldı, peki at nerede?",
    "Alıcı solda, satıcı sağda. Atı ve bedeli ayrı ayrı takip et.",
    [
      ["Ödeme", "Alıcı 2.000 sestertius ödüyor. Altın renkli işaretler bedelin hangi tarafa geçtiğini gösteriyor."],
      ["Teslim", "Ödeme tamamlanınca bu kez ata bak. Alıcının yanına geçtiğini gösteren bir hareket var mı?"],
      [
        "Talep",
        "Satıcı bedeli aldı. Atın hâlâ satıcının yanında durması, alıcının talebini anlamak için neden önemli?",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 5; i++)
        coin(g, 130 + i * 24 + 432 * g.phase(t, (4 - i) * 0.03, 0.33 + (4 - i) * 0.03), 65, 9);
      word(g, 185, 301, "Alıcı", 22);
      word(g, 616, 301, "Satıcı", 22);
      g.line(400, 95, 400, 267, "#48606e", 2);
      shelf(g, 166, 245, 210);
      g.ctx.save();
      g.ctx.translate(g.choice ? -281 * g.phase(t, 0.46, 0.96) : 0, 0);
      g.path(
        [
          [487, 222],
          [490, 162],
          [538, 150],
          [569, 107],
          [596, 108],
          [614, 132],
          [601, 146],
          [574, 141],
          [565, 170],
          [582, 225],
          [570, 225],
          [549, 187],
          [517, 190],
          [505, 230],
        ],
        p,
        2,
        "#a68062",
        true,
      );
      g.line(492, 171, 469, 199, sand, 4);
      g.ctx.restore();
      shelf(g, 420, 245, 211);
      cap(
        g,
        t < 0.45 ? "Ödeme · 2.000 sestertius" : g.choice ? "Bedel satıcıda · atın hareketini izle" : "Bedel el değiştirdi  •  at henüz teslim edilmedi",
      );
    },
  );
  scenes["roma-hukuku"].choices = {
    label: "Atın teslimi",
    options: ["At satıcıda kaldı", "At alıcıya götürüldü"],
    results: [
      "Ödeme görülse de at satıcının yanında kalır.",
      "Ödeme ve teslim farklı hareketlerle gözlenir. İki edimin gerçekleştiğini söylemek için iki ayrı dayanak vardır.",
    ],
    captions: [
      null,
      [
        "Bedel yine 2.000 sestertiustur. Paranın nereye gittiğini izle.",
        "Bu defa ödeme sonrasında at karşı tarafa götürülür.",
        "Ödeme ve teslim farklı hareketlerle gözlenir. İki edimin gerçekleştiğini söylemek için iki ayrı dayanak vardır.",
      ],
    ],
  };
  scene(
    "sosyal-modeller-ve-aglar",
    "Komşular ayağa kalkınca",
    "Gözlenebilen bir zincirde kişilerin katılım eşiğini nasıl ayrı ayrı izleyebilirsin?",
    [
      ["Başlangıç", "İlk kişi kendiliğinden ayağa kalkıyor."],
      ["Eşik", "Bu oyuncak ağda sonraki her kişi bir önceki komşusunu ayakta gördüğünde katılıyor."],
      [
        "Sınır",
        "Zincir bu komşuluk ve eşik kuralının sonucudur. Gerçek kalabalığın eşikleri ve bağları ayrıca ölçülmelidir.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 10; i++) {
        let x = 90 + i * 69,
          a = g.choice && i >= 5 ? 0 : g.phase(t, i * 0.07, 0.24 + i * 0.07);
        seat(g, x, 244);
        person(g, x, 236 - 41 * a, a > 0.5 ? sea : "#748087", 0.9);
        if (i < 9 && !(g.choice && i === 4)) g.line(x + 15, 185, x + 50, 185, "#526b73", 2);
      }
      cap(
        g,
        g.choice
          ? "Beşinci koltuktan altıncıya işaret geçmiyor."
          : "Her kişi hemen solundaki komşuya bakıyor.",
      );
    },
  );
  scenes["sosyal-modeller-ve-aglar"].choices = {
    label: "Beşinci ve altıncı koltuk",
    options: ["Bağ açık", "Bağ kopuk"],
    results: [
      "Tek başlangıçtan on kişinin tamamına ulaşılır.",
      "İlk beş kişi ayaktadır. Tek bağlantının kopması sonraki beş kişiye ulaşmayı engeller.",
    ],
    captions: [
      null,
      [
        "İlk koltuktaki kişi yine ayağa kalkar.",
        "Beşinci koltuğa kadar komşuyu görme kuralı işler. Sonraki iki koltuk arasında bağlantı yoktur.",
        "İlk beş kişi ayaktadır. Tek bağlantının kopması sonraki beş kişiye ulaşmayı engeller.",
      ],
    ],
  };
  scene(
    "sosyolojinin-kuruculari",
    "Erken gelen üyelerin üç izi",
    "Aynı kulüp toplantısında gözlemci hangi kaydı tutarsa hangi soruya yaklaşır?",
    [
      [
        "Düzenlilik",
        "Üyelerin kapıya vardığı anlar alttaki sıraya yazılıyor. Birden çok toplantıda aynı saatler tekrarlanırsa bir düzenlilikten söz edebilirsin.",
      ],
      ["Anlam", "İki kişi aynı dakikada gelse bile bunu niçin yaptıklarını saatten anlayamazsın. Gerekçelerini öğrenmek istiyorsan her birine ayrıca sor."],
      [
        "İlişki",
        "Üstteki çizgiler yalnız gözlemcinin birlikte geldiğini gördüğü çiftleri bağlıyor. Saat ve çift bilgisi farklı soruları yanıtlıyor.",
      ],
    ],
    (g, t) => {
      disk(g, 179, 167, 57, (50 + (t - 0.5) / 0.12) / 60);
      let xs = [354, 454, 553, 643];
      xs.forEach((x, i) => {
        let d = g.phase(t, (g.choice ? i : i % 2) * 0.12, 0.5 + (g.choice ? i : i % 2) * 0.12);
        person(g, x, 267 - 67 * d, i % 2 ? clay : sea, 1.1);
        word(g, x, 305, d === 1 ? "09:5" + (g.choice ? i : i % 2) : "…", 18);
      });
      if (!g.choice) {
        for (let i = 0; i < 2; i++) {
          const from = xs[i], to = xs[i+2], y = 108 + 20 * i;
          const k = g.phase(t,0.5 + i * 0.12,0.81 + i * 0.12);
          if (k) {
            g.line(from, y, from + k * (to-from), y, i ? clay : sea, 4);
            g.circle(from, y, 5, p);
            g.circle(from + k * (to-from), y, 5, p);
          }
        }
      }
      word(g, 490, 60, "Birlikte gelen çift  " + (g.choice ? 0 : Number(t >= 0.81) + Number(t >= 0.93)), 21);
      cap(g, "Geliş saati kaydedildi. Gerekçeyi nereden öğrenebilirsin?");
    },
  );
  scenes["sosyolojinin-kuruculari"].choices = {
    label: "Toplantıya geliş biçimi",
    options: ["İkili eşleşmeler", "Tek tek geliş"],
    results: [
      "İki çiftin birlikte gelişini gösteren bağlantılar gözleniyor.",
      "Bireysel saat kayıtları korunur. Bu toplantıdan birlikte gelindiği veya bunun gerekçesi çıkarılamaz.",
    ],
    captions: [
      null,
      [
        "Saat kaydı yine dört kişiyi gösteriyor.",
        "Üyeler bu kez ayrı zamanlarda tek tek geliyor. Aralarında birlikte geliş bağı çizilmiyor.",
        "Bireysel saat kayıtları korunur. Bu toplantıdan birlikte gelindiği veya bunun gerekçesi çıkarılamaz.",
      ],
    ],
  };
  scene(
    "takvimler-ve-zaman-olcumu",
    "Aynı güne üç tarih etiketi",
    "Bir günün üzerindeki tarih yazısını değiştir. Aynı fiziksel gün başka takvimlerde nasıl adlanıyor?",
    [
      ["Belge", "698 sayılı Kanun’un taşıdığı Rumî tarih 26 Kânunuevvel 1341’dir."],
      [
        "Eşle",
        "Bu gün Gregoryen takvimde 26 Aralık 1925, Jülyen takvimde 13 Aralık 1925 olarak adlandırılır.",
      ],
      ["Ayır", "İki Aralık tarihinin gün numarası farklı olsa da aynı olay günü temsil edilir."],
    ],
    (g, t) => {
      let labels = g.choice
          ? ["27 Kânunuevvel", "27 Aralık", "14 Aralık"]
          : ["26 Kânunuevvel", "26 Aralık", "13 Aralık"],
        years = ["1341", "1925", "1925"];
      for (let i = 0; i < 3; i++) {
        let x = 69 + i * 235,
          y = 106 + 12 * (1 - g.phase(t, i * 0.19, 0.49 + i * 0.19));
        if (g.choice) {
          g.rect(x + 9, y + 10, 195, 146, "#ad916c", sand, 1);
          g.rect(x + 4, y + 5, 195, 146, "#d7bd95");
        }
        sheet(g, x, y, 195, 146, ["Rumî", "Gregoryen", "Jülyen"][i]);
        g.text(x + 98, y + 82, labels[i], i ? 23 : 18, charcoal, "center");
        g.text(x + 98, y + 115, years[i], 21, clay, "center");
      }
      cap(g, "Üç tarihlendirme  •  tek olay günü");
    },
  );
  scenes["takvimler-ve-zaman-olcumu"].choices = {
    label: "Gösterilen gün",
    options: ["Belgenin tarihi", "Ertesi gün"],
    results: [
      "Belgenin günü Gregoryen 26 Aralık ve Jülyen 13 Aralık 1925’e karşılık gelir.",
      "Üç yaprak da birer gün ilerler. Gregoryen ve Jülyen etiketleri arasındaki on üç günlük fark korunur.",
    ],
    captions: [
      null,
      [
        "Belgenin tarihinden bir gün sonrasına geç. Yeni gün, örnek takvim yapraklarında gösterilir.",
        "Rumî yaprak 27 Kânunuevvel, Gregoryen 27 Aralık, Jülyen 14 Aralık yazar.",
        "Üç yaprak da birer gün ilerler. Gregoryen ve Jülyen etiketleri arasındaki on üç günlük fark korunur.",
      ],
    ],
  };
  scene(
    "tarihsel-veri-ve-haritalar",
    "Aynı sokakta iki su hattı",
    "Snow’un su şirketi karşılaştırmasını şematik bir sokak üzerinde oku.",
    [
      [
        "Ev",
        "Komşu evler farklı şirketlerden su alabilir. Sokak yakınlığı tek başına su kaynağını belirlemez.",
      ],
      [
        "Hat",
        "İki renkle gösterilen abonelik bağlantıları hangi evlerin aynı kaynağa bağlandığını görünür kılar.",
      ],
      [
        "Payda",
        "Şirketleri karşılaştırırken ölümleri ve ilgili ev sayılarını birlikte kullan. Çizim öğretim şemasıdır; bir Londra sokağının arşiv haritası değildir.",
      ],
    ],
    (g, t) => {
      for (let j = 0; j < 2; j++) {
        let y = 109 + j * 145;
        g.line(77, y, 723, y, j ? clay : sea, 6);
      }
      for (let i = 0; i < 9; i++) {
        let x = 124 + i * 69,
          j = g.choice ? 1 : [0, 1, 1, 0, 1, 0, 0, 1, 0][i],
          y = 183 + (i % 2) * 25;
        g.path(
          [
            [x - 18, y],
            [x - 18, y - 24],
            [x, y - 39],
            [x + 18, y - 24],
            [x + 18, y],
          ],
          p,
          2,
          "#55717a",
          true,
        );
        g.line(
          x,
          y + 2,
          x,
          y + (109 + 145 * j - y) * g.phase(t, i * 0.04, 0.53 + i * 0.04),
          j ? clay : sea,
          3,
        );
      }
      cap(g, g.choice ? "Ev tabanına en yakın hat" : "Ev adresi ile su şirketi kaydını eşleştir.");
    },
  );
  scenes["tarihsel-veri-ve-haritalar"].choices = {
    label: "Evi hatta bağlama yöntemi",
    options: ["Abonelik kaydı", "En yakın hatta ata"],
    results: [
      "Abonelik kaydında dört ev alt hatta, beş ev üst hatta bağlıdır.",
      "Yakınlığa göre dokuz ev alt hatta sayılır. Abonelik kaydı üst hatta bağlı beş ev gösterdiğinden bu beş atama hatalıdır.",
    ],
    captions: [
      null,
      [
        "Evler ve borular yerinde kalsın. Her evin tabanından borulara uzaklığı karşılaştır.",
        "Ev tabanları iki hattın orta çizgisinin altında yer aldığı için en yakın hat kuralı bütün evleri alt hatta atar.",
        "Yakınlığa göre dokuz ev alt hatta sayılır. Abonelik kaydı üst hatta bağlı beş ev gösterdiğinden bu beş atama hatalıdır.",
      ],
    ],
  };
  scene(
    "toplum-sozlesmesi-ve-siyaset-felsefesi",
    "Kurulun üç ayrı işi",
    "Kural koyan, dağıtan ve itirazı karara bağlayan makamları kurgusal bir kasabada yerleştir.",
    [
      ["Yetkiler", "Üç ayrı belge kuralı, dağıtımı ve itirazı temsil eder."],
      [
        "Tek kurul",
        "Bütün belgeler tek masada toplanırsa aynı makam kendi kararına gelen itirazı da inceler.",
      ],
      [
        "Ayrı masalar",
        "Belgeleri ayırmak görev ayrımını görünür kılar. Bu düzenin nasıl gerekçelendirildiği ayrıca tartışılır.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 3; i++) {
        let x = 188 + i * 212;
        shelf(g, x - 61, 239, 123);
        person(g, x, 213, i === 1 ? clay : sea);
        let target = g.choice ? x : 400;
        let q = g.phase(t, 0.12, 0.86);
        slip(g, x + (target - x) * q - 20, 126 + 95 * q, 0.74);
        word(g, x, 296, ["Kural", "Dağıtım", "İtiraz"][i]);
      }
      cap(g, g.choice ? "Üç belgede üç ayrı masa" : "Üç belge aynı masada");
    },
    ["Tek kurul", "Ayrı görevler"],
    [
      "Kural, dağıtım ve itiraz belgeleri ortadaki tek masada birleşiyor. Örnekte itirazı inceleyen kurul aynı zamanda ilk kararın sahibi.",
      "Üç belge üç ayrı masada duruyor. İtirazı inceleme görevi, kural koyma ve dağıtım görevlerinden ayrı gösteriliyor.",
    ],
  );
  scene(
    "uluslararasi-iliskiler",
    "İki kıyı, ortak hedef",
    "İki ülke, limanlarında gemilerin ortalama bekleme süresini iki saate yaklaştırmaya çalışıyor. Birbirlerinin sürelerini de izlerlerse aradaki fark nasıl kapanır?",
    [
      ["Başlangıç", "Bu kurgusal modelde gemiler bir limanda beş saat, ötekinde yarım saat bekliyor. Kesikli çizgi iki limanın ortak hedefini gösteriyor."],
      ["Etkileşim", "Her liman hem kendi hedefine hem öteki limanın süresine yaklaşmaya çalışıyor. Başta büyük olan 4,5 saatlik farkı ortadaki sayaçtan izle."],
      [
        "Denge",
        "İki süre birbirine yaklaştığında hâlâ hedefin biraz üzerinde olabilir. Farkın kapanması ve iki saatte dengeye ulaşılması ayrı koşullar.",
      ],
    ],
    (g, t) => {
      const u = 4 * t,
        mean = 2 + 0.75 * Math.exp(-0.5 * u),
        half = 2.25 * Math.exp(-(g.choice ? 0.5 : 1.5) * u);
      [mean + half, mean - half].forEach((v, i) => {
        let x = 245 + i * 313;
        g.rect(x - 49, 85, 98, 192, null, p, 3);
        g.rect(x - 44, 272 - 35 * v, 88, 35 * v, i ? clay : sea);
        word(g, x, 59, i ? "B limanı" : "A limanı", 22);
        word(g, x, 313, v.toFixed(2).replace(".", ",") + " saat", 22);
        for (let j = 0; j < 7; j++) g.line(x - 53 + j * 16, 202, x - 46 + j * 16, 202, paper, 3);
      });
      if (!g.choice)
        g.path(
          [
            [295, 225],
            [384, 225],
            [414, 201],
            [507, 201],
          ],
          "#71878a",
          5,
        );
      word(g, 400, 97, "Fark", 21);
      word(g, 400, 138, (2 * half).toFixed(2).replace(".", ",") + " saat", 26);
      cap(g, g.choice ? "Bağımsız kararlar  •  Hedef 2 saat" : "Karşılıklı etkileşim  •  Hedef 2 saat");
    },
  );
  scenes["uluslararasi-iliskiler"].choices = {
    label: "İki düzeyin bağlantısı",
    options: ["Karşılıklı etkileşim", "Bağlantı kapalı"],
    results: [
      "Bağlı modelde başlangıç farkı zamanla 4,5 × e^(−1,5t) biçiminde azalır.",
      "Fark 4,5 × e^(−0,5t) ile daha yavaş kapanır. Hedef değeri paylaşmak karşılıklı etkileşim olduğu anlamına gelmez.",
    ],
    captions: [
      null,
      [
        "Gemilerin ortalama bekleme süreleri yine beş saat ve yarım saat. Her limanın hedefi iki saat.",
        "Her liman yalnızca iki saatlik hedefle kendi bekleme süresi arasındaki farkı izliyor. Ortadaki sayaç ne kadar hızlı değişiyor?",
        "İki liman da aynı hedefe yöneldiği için aralarındaki fark yine azalıyor. Sürelerinin yakınlaşması, iki yönetimin birbirini izlediğini kanıtlamaya yeter mi?",
      ],
    ],
  };
  scene(
    "yirminci-yuzyil-sosyal-kurami",
    "Konuşma sırası ile konuşma süresi",
    "Bir sınıf tartışmasında herkes bir kez söz alsa da süreler değişebilir.",
    [
      ["Sıra", "Dört öğrenci de söz sırasına giriyor."],
      [
        "Süre",
        "Kurgusal kayıtta süreler 1, 3, 2 ve 4 dakikadır. Eşit tur sayısı eşit konuşma süresi üretmez.",
      ],
      [
        "İnceleme",
        "Düzenli olarak kimin daha uzun konuştuğu ile bu örüntünün her derste nasıl yeniden üretildiği ayrı araştırma sorularıdır.",
      ],
    ],
    (g, t) => {
      let durations = g.choice ? [2, 3, 3, 2] : [1, 3, 2, 4],
        elapsed = t * 10,
        start = 0;
      durations.forEach((n, i) => {
        let x = 153 + i * 166;
        person(g, x, 220, i % 2 ? clay : sea, 1.35);
        let d = Math.max(0, Math.min(n, elapsed - start));
        for (let j = 0; j < n; j++) g.circle(x - 22 + j * 15, 262, 5, j < d ? p : "#536772");
        if (elapsed >= start && elapsed < start + n) g.circle(x, 140, 11, p);
        start += n;
        word(g, x, 303, n + " dk");
      });
      cap(g, "Dört söz sırası  •  on dakika");
    },
  );
  scenes["yirminci-yuzyil-sosyal-kurami"].choices = {
    label: "Dört kişiye ayrılan süreler",
    options: ["1, 3, 2, 4 dakika", "2, 3, 3, 2 dakika"],
    results: [
      "Toplam on dakikada en uzun ve en kısa konuşmaların farkı üç dakikadır.",
      "Sıra sayısı ve toplam süre aynı kalır. En uzun ile en kısa konuşma arasındaki fark bir dakikaya düşer.",
    ],
    captions: [
      null,
      [
        "Her öğrenci bir kez söz alır. On dakika yeniden paylaştırılır.",
        "Süre taşlarını say. İki kişi üçer, iki kişi ikişer dakika konuşur.",
        "Sıra sayısı ve toplam süre aynı kalır. En uzun ile en kısa konuşma arasındaki fark bir dakikaya düşer.",
      ],
    ],
  };
  window.AcelyaScenes.register(scenes);
})();
