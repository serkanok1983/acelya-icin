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
  function scene(slug, title, lead, chapters, paint, options) {
    scenes[slug] = {
      title,
      lead,
      steps: chapters.map(([title, text]) => ({ title, text })),
      draw(g, t) {
        paint(g, t);
      },
    };
    if (options) scenes[slug].choices = { label: "Karşılaştır", options };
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
        let x = 80 + i * 235;
        sheet(g, x, 100, 178, 166, ["Teklif", "Oylama", "Sonraki işlem"][i]);
        for (let j = 0; j < 4; j++) g.line(x + 21, 164 + j * 14, x + 143, 164 + j * 14, "#cbb997", 1.5);
        let d = g.phase(t, i * 0.24, 0.35 + i * 0.24);
        if (d) g.text(x + 88, 228, ["210 imza", "385 kabul", "Kayıt ara"][i], 19, clay, "center");
      }
      cap(g, "Kurgusal dosyada üç ayrı kayıt");
    },
  );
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
      let a = 0.5 - 0.5 * Math.cos(t * 3 * Math.PI);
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
      let x = 391,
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
  );

  scene(
    "borclar-ve-sozlesme-hukuku",
    "Mektubun iki ayrı zamanı",
    "Gönderme ile ulaşmayı aynı zarfın yolunda ayırt et.",
    [
      ["Öneri", "A, öğretim dosyasındaki öneriyi ikinci gün saat 10.00’da yollar."],
      ["Ulaşma", "Mektup üçüncü gün saat 10.00’da B’ye ulaşır. Aynı zarfın iki ayrı zaman kaydı vardır."],
      [
        "Kabul",
        "B kabulünü dördüncü gün saat 08.00’de gönderir. Bu saati kabulün A’ya ulaştığı saatle karıştırma.",
      ],
    ],
    (g, t) => {
      let a = g.phase(t, 0, 0.5),
        b = g.phase(t, 0.53, 1);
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
      if (t > 0.53) slip(g, 584 - 398 * b, 233 + 34 * Math.sin(b * Math.PI));
      word(g, 153, 292, "A");
      word(g, 647, 292, "B");
      cap(g, t < 0.5 ? "Önerinin yolculuğu" : "Kabulün ayrı yolculuğu");
    },
  );
  scene(
    "ceza-hukukunun-genel-ilkeleri",
    "Göl kaydında olgu ve yorum",
    "Bir kurgusal göl kuralında görülen hareket ile kişinin zihinsel tutumunu ayır.",
    [
      ["Kural", "Öğretim vakası motorlu tekneyle girişe ilişkin kurgusal bir kural varsayar."],
      ["Görüntü", "Tekne sınır çizgisini geçiyor. Kamera konumunu ve hareket sırasını kaydedebilir."],
      [
        "Yorum",
        "Kişinin neyi öngördüğü veya istediği yalnız konumdan okunamaz. Zihinsel unsur için ek kanıt gerekir.",
      ],
    ],
    (g, t) => {
      g.rect(61, 101, 680, 195, "#345b67");
      waves(g, t, 226);
      for (let i = 0; i < 9; i++) g.line(411, 107 + i * 20, 411, 116 + i * 20, p, 2);
      let x = 160 + 453 * t;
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
      cap(g, "Kurgusal göl sınırı  •  teknenin yönü");
    },
  );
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
      for (let j = 0; j < 11; j++) person(g, 185 + j * 43, 278 - q * 55, sea, 0.65);
      word(g, 407, 87, "Aynı doğum kuşağı", 19);
      cap(g, "Solda yaş  •  her figür aynı kuşaktan bir kişi");
    },
  );
  scene(
    "finans-matematigi",
    "Aynı tarihe taşınan üç ödeme",
    "Kurgusal projedeki ödemeleri yüzde 10 iskonto varsayımıyla aynı tarihte karşılaştır.",
    [
      ["Gelecek", "Birinci, ikinci ve üçüncü yıl sonunda 300, 400 ve 600 birim ödeme var."],
      [
        "İskonto",
        "Her ödemeyi bulunduğu yıl sayısı kadar 1,10’a böl. Daha geç ödeme daha çok iskonto dönemi geçirir.",
      ],
      [
        "Bugün",
        "Bugünkü değerler yaklaşık 272,73, 330,58 ve 450,79’dur. Toplamı başlangıç maliyetiyle aynı tarihte karşılaştırabilirsin.",
      ],
    ],
    (g, t) => {
      let a = [300, 400, 600];
      a.forEach((n, i) => {
        let x = 335 + i * 164,
          y = 125 + i * 58;
        g.line(146, y, x, y, "#56757d", 2);
        let q = g.phase(t, i * 0.11, 0.58 + i * 0.11);
        coin(g, x - (x - 153) * q, y, 16);
        word(g, x, 102 + i * 58, n + "");
      });
      g.line(145, 74, 145, 295, sea, 3);
      word(g, 145, 322, "Bugün");
      cap(g, "300 / 1,10    •    400 / 1,10²    •    600 / 1,10³");
    },
  );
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
  );
  scene(
    "hukuka-giris",
    "Tebliğ ile sonraki kaydı ayır",
    "Kurgusal dosyada olay gününü takvimde işaretle. Gün ve hafta sayımlarını ayrı oku.",
    [
      ["Belge", "Tebliğ fişinde 13 Temmuz 2027 yazılıdır."],
      ["Takvim", "Takvimin aynı sütununda salı günleri 13, 20 ve 27 yer alır."],
      [
        "Dosya",
        "Bu çizim takvim aralığını gösterir. Dosyanın tabi olduğu süre, istisna ve işlem türü ayrıca belirlenir.",
      ],
    ],
    (g, t) => {
      sheet(g, 151, 61, 497, 250, "Temmuz 2027");
      let names = ["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pa"];
      names.forEach((s, i) => g.text(208 + i * 63, 126, s, 16, charcoal, "center"));
      for (let i = 0; i < 28; i++) {
        let d = 5 + i;
        if (d > 31) continue;
        let x = 208 + (i % 7) * 63,
          y = 156 + Math.floor(i / 7) * 35;
        if ([13, 20, 27].includes(d) && t >= (d - 13) / 21) g.circle(x, y - 6, 14, null, clay, 2);
        g.text(x, y, d, 18, charcoal, "center");
      }
      cap(g, "13 → 20 → 27 Temmuz  •  aynı haftanın günü");
    },
  );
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
        if (t * 5 > i) g.text(471, 140 + i * 25, i + 1 + ". kayıt", 15, charcoal);
      }
      cap(g, "İskele kaydı  ↔  tahsilat kaydı");
    },
  );
  scene(
    "isletme-bilimi-ve-yonetim",
    "Bir ürün, iki talep durumu",
    "Yüksek talepteki kazancı ve düşük talepteki kaybı aynı karar ağacına yerleştir.",
    [
      ["Karar", "Ürünü çıkarma kararı, talebin nasıl gerçekleşeceği bilinmeden verilir."],
      [
        "İki sonuç",
        "Kurgusal örnekte yüksek talep olasılığı 0,40 ve kazanç 300; düşük talep olasılığı 0,60 ve kayıp 150 birimdir.",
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
          3,
        );
        word(g, 585, y - 19, i ? "−150" : " +300", 24);
        let d = g.phase(t, i * 0.14, 0.7 + i * 0.14);
        g.circle(242 + 220 * d, 195 + (y - 195) * d, 9, i ? clay : sea);
      }
      cap(g, "Talep yüksek %40  •  talep düşük %60");
    },
  );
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
        "Bir kumaşa yarım ile bir birim arasında tahıl verilmesi, örneğin dörtte üç tahıl, iki tarafa da kendi maliyetine göre avantaj sağlayabilir.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 2; i++) {
        let x = 225 + i * 354;
        g.line(x - 69, 91, x - 69, 233, sand, 7);
        g.line(x + 69, 91, x + 69, 233, sand, 7);
        for (let j = 0; j < 11; j++) g.line(x - 56 + j * 11, 100, x - 56 + j * 11, 216, "#ab9980", 1.5);
        for (let j = 0; j < 15; j++) {
          if (j / 15 <= t) g.line(x - 60, 217 - j * 6, x + 60, 217 - j * 6, j % 2 ? sea : clay, 5);
        }
        word(g, x, 278, i ? "B • 6 saat" : "A • 2 saat", 21);
      }
      cap(g, "Bir kumaş için ayrılan çalışma süresi");
    },
  );
  scene(
    "makro-ekonomi-ve-para-politikalari",
    "Aynı para kaç kez el değiştirir?",
    "Sabit bir para stokunu dört varsayımsal işlem sırasında izle.",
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
      g.path([...pts, pts[0]], "#54737b", 3);
      pts.forEach(([x, y], i) => person(g, x, y, i % 2 ? sea : clay));
      let u = t === 1 ? 3.9999 : t * 4,
        k = Math.floor(u),
        d = u - k,
        a = pts[k],
        b = pts[(k + 1) % 4];
      coin(g, a[0] + (b[0] - a[0]) * d, a[1] + (b[1] - a[1]) * d - 14, 18);
      cap(g, "M = 200   ×   V = 4   =   800");
    },
  );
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
        g.line(149, 260 - j * 20, 149 + 502 * d, 260 - j * 20, j < 4 ? sea : clay, 11);
      }
      cap(g, "Dört saat gerekli emek  +  dört saat artı emek");
    },
  );
  scene(
    "mikro-ekonomi-ve-uretim-faktorleri",
    "Tezgâh önce hazırlanır",
    "Sabit makineli bir atölyede hazırlık için ayrılan emek ile ürüne eklenen emeği ayır.",
    [
      ["Hazırlık", "Dersin modelinde ilk dört işçi hazırlık gereksinimini karşılar."],
      ["Üretim", "K sabitken model Q = √K × √(L − 4) ile başlar. Tanımlı bölge L ≥ 4’tür."],
      [
        "Ek işçi",
        "K = 16 için L, 5’ten 6’ya gelince üretim 4’ten yaklaşık 5,66’ya çıkar. Aynı ek işçinin katkısı sonraki adımlarda küçülür.",
      ],
    ],
    (g, t) => {
      let l = 4 + Math.min(5, Math.floor(t * 6));
      for (let i = 0; i < 9; i++) person(g, 113 + i * 71, 187, i < 4 ? sand : i < l ? sea : "#455a64", 0.9);
      shelf(g, 118, 254, 553);
      let q = 4 * Math.sqrt(l - 4);
      for (let j = 0; j < Math.floor(q); j++) g.rect(145 + j * 43, 225, 36, 28, sea, p, 1);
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
  scene(
    "neoklasik-iktisat-keynes-ve-karsitlari",
    "Bir harcamanın sonraki turu",
    "Her gelir turunda yüzde 60’ı yeniden harcanan 20 birimin el değiştirmesini izle.",
    [
      ["İlk tur", "İlk harcama bir başkası için 20 birim gelir yaratır."],
      ["Yeniden harca", "Bir sonraki harcama 12, ardından 7,2 ve 4,32 birimdir."],
      [
        "Topla",
        "Sabit oran varsayımı altında sonsuz dizinin toplamı 20 / (1 − 0,60) = 50’dir. Bu sayı ilk harcamanın kendisini de içerir.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 5; i++) {
        let x = 130 + i * 135;
        person(g, x, 245, i % 2 ? clay : sea, 1.25);
        word(g, x, 292, (20 * 0.6 ** i).toLocaleString("tr-TR", { maximumFractionDigits: 2 }));
        if (i < 4) {
          let d = g.phase(t, i * 0.18, 0.35 + i * 0.18);
          coin(g, x + 36 + 72 * d, 183 - 23 * Math.sin(d * Math.PI), 16 - i * 2);
        }
      }
      cap(g, "Her geçişte bir önceki turun %60’ı");
    },
  );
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
  );
  scene(
    "roma-hukuku",
    "At ile para aynı talep mi?",
    "Klasik Roma dersindeki satış dosyasında önce el değiştiren şeyi bul.",
    [
      ["Ödeme", "Alıcı satım bedelini öder. Öğretim vakasında tutar 2.000 sestertiustur."],
      ["Teslim", "At satıcıda kalır. Ödeme kaydı, teslimin gerçekleştiğini göstermeye yetmez."],
      [
        "Talep",
        "Fiilen istenen nesne ile formula yargılamasında parasal karşılık üzerinden kurulabilen hükmü ayrı oku.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 5; i++)
        coin(g, 186 + 214 * g.phase(t, i * 0.045, 0.56 + i * 0.045), 138 + i * 20, 10);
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
      shelf(g, 420, 245, 211);
      cap(g, "Bedel el değiştirdi  •  at henüz teslim edilmedi");
    },
  );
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
          a = g.phase(t, i * 0.07, 0.24 + i * 0.07);
        seat(g, x, 244);
        person(g, x, 236 - 41 * a, a > 0.5 ? sea : "#748087", 0.9);
        if (i < 9) g.line(x + 15, 185, x + 50, 185, "#526b73", 2);
      }
      cap(g, "Her kişi hemen solundaki komşuya bakıyor.");
    },
  );
  scene(
    "sosyolojinin-kuruculari",
    "Erken gelen üyelerin üç izi",
    "Aynı kulüp toplantısında gözlemci hangi kaydı tutarsa hangi soruya yaklaşır?",
    [
      [
        "Düzenlilik",
        "Kimlerin ne kadar erken geldiğini art arda toplantılarda saymak bir örüntüyü gösterebilir.",
      ],
      ["Anlam", "Kişiye neden erken geldiğini sormak davranışa verdiği anlama ilişkin ayrı bir kayıt sunar."],
      [
        "İlişki",
        "Kimin kiminle birlikte geldiğini işaretlemek ikili ve grup içi ilişkileri araştırmaya açar.",
      ],
    ],
    (g, t) => {
      disk(g, 179, 167, 57, 0.83 + 0.08 * t);
      let xs = [354, 454, 553, 643];
      xs.forEach((x, i) => {
        let d = g.phase(t, i * 0.12, 0.5 + i * 0.12);
        person(g, x, 255 - 24 * d, i % 2 ? clay : sea, 1.1);
      });
      g.line(354, 144, 553, 144, p, 2);
      g.line(454, 157, 643, 157, p, 2);
      cap(g, "Saat kaydı  •  kişisel gerekçe  •  birlikte geliş");
    },
  );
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
      let labels = ["26 Kânunuevvel", "26 Aralık", "13 Aralık"],
        years = ["1341", "1925", "1925"];
      for (let i = 0; i < 3; i++) {
        let x = 69 + i * 235,
          y = 106 + 12 * (1 - g.phase(t, i * 0.19, 0.49 + i * 0.19));
        sheet(g, x, y, 195, 146, ["Rumî", "Gregoryen", "Jülyen"][i]);
        g.text(x + 98, y + 82, labels[i], i ? 23 : 18, charcoal, "center");
        g.text(x + 98, y + 115, years[i], 21, clay, "center");
      }
      cap(g, "Üç tarihlendirme  •  tek olay günü");
    },
  );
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
          j = [0, 1, 1, 0, 1, 0, 0, 1, 0][i],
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
      cap(g, "Ev adresi ile su şirketi kaydını eşleştir.");
    },
  );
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
  );
  scene(
    "uluslararasi-iliskiler",
    "Bir değişiklik karşı kıyıya ne zaman ulaşır?",
    "Kurgusal çift yönlü etkileşimde iki soyut düzeyin birbirine nasıl yaklaştığını izle.",
    [
      ["Başlangıç", "İki gösterge 5 ve 0,5 değerlerinden başlar."],
      ["Etkileşim", "Modelde her düzeyin değişimi hem kendi değerine hem karşı tarafın değerine bağlıdır."],
      [
        "Denge",
        "Her iki değişim aynı anda sıfır olduğunda x = y = 2 elde edilir. Kurgusal parametreler gerçek bir ülke tahmini vermez.",
      ],
    ],
    (g, t) => {
      const u = 4 * t,
        mean = 2 + 0.75 * Math.exp(-0.5 * u),
        half = 2.25 * Math.exp(-1.5 * u);
      [mean + half, mean - half].forEach((v, i) => {
        let x = 245 + i * 313;
        g.rect(x - 49, 85, 98, 192, null, p, 3);
        g.rect(x - 44, 272 - 35 * v, 88, 35 * v, i ? clay : sea);
        word(g, x, 313, (i ? "y = " : "x = ") + v.toFixed(2).replace(".", ","));
      });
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
      cap(g, "Modeldeki iki soyut düzey");
    },
  );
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
      let durations = [1, 3, 2, 4],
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
  window.AcelyaScenes.register(scenes);
})();
