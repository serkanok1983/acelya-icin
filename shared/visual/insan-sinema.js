// Film şeridinde kadraj, zaman ve oyuncu hareketi.
(() => {
  "use strict";
  const scenes = {};
  function scene(slug, title, lead, chapters, draw, options, results) {
    scenes[slug] = { title, lead, steps: chapters.map(([title, text]) => ({ title, text })), draw };
    if (options) scenes[slug].choices = { label: "Prova", options, results };
  }
  function actor(g, x, y, s, c, facing = 1, reach = 0) {
    const ctx = g.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * facing, s);
    g.path(
      [
        [-16, 0],
        [-14, -52],
        [-5, -61],
        [8, -58],
        [17, -45],
        [15, 0],
      ],
      null,
      0,
      c,
      true,
    );
    g.circle(1, -74, 13, "#edbc91");
    g.path(
      [
        [-12, -77],
        [-10, -87],
        [4, -90],
        [14, -82],
        [8, -79],
      ],
      null,
      0,
      "#322e38",
      true,
    );
    g.line(-7, -36, 3 + 23 * reach, -25 - 12 * reach, "#edbc91", 5);
    g.circle(8, -76, 1.8, "#263240");
    ctx.restore();
  }
  function door(g, x, y, w, h, open = 0) {
    g.rect(x, y, w, h, "#162331", "#d1a571", 5);
    g.path(
      [
        [x + 2, y + 2],
        [x + w * (1 - 0.85 * open) - 2, y + 2 + 14 * open],
        [x + w * (1 - 0.85 * open) - 2, y + h - 3],
        [x + 2, y + h - 3],
      ],
      "#6d5142",
      2,
      "#97684c",
      true,
    );
    g.circle(x + w * (0.87 - 0.76 * open), y + h * 0.55, 3, g.colors.gold);
  }
  function clock(g, x, y, r) {
    g.circle(x, y, r, g.colors.paper, "#6b634f", 4);
    for (let i = 0; i < 12; i++) {
      let a = (i * Math.PI) / 6;
      g.line(
        x + (r - 5) * Math.sin(a),
        y - (r - 5) * Math.cos(a),
        x + (r - 2) * Math.sin(a),
        y - (r - 2) * Math.cos(a),
        "#394754",
        1.6,
      );
    }
    g.path(
      [
        [x - r * 0.37, y + r * 0.1],
        [x, y],
        [x + r * 0.14, y - r * 0.7],
      ],
      "#26323d",
      3,
    );
  }
  function envelope(g, x, y, w) {
    g.rect(x, y, w, w * 0.61, "#efcf9d", "#463e37");
    g.path(
      [
        [x, y],
        [x + w * 0.5, y + w * 0.34],
        [x + w, y],
      ],
      "#775a46",
      2,
    );
  }
  function key(g, x, y, s = 1) {
    g.circle(x, y, 8 * s, null, g.colors.gold, 4 * s);
    g.line(x + 8 * s, y, x + 33 * s, y, g.colors.gold, 4 * s);
    g.line(x + 27 * s, y, x + 27 * s, y + 7 * s, g.colors.gold, 4 * s);
  }
  function pier(g, t, people = true) {
    const { teal } = g.colors;
    g.rect(0, 0, 800, 250, "#31495d");
    g.circle(638, 89, 42, "#e0b782");
    [
      [0, 108],
      [130, 86],
      [298, 142],
      [470, 115],
      [630, 139],
      [800, 98],
    ].forEach(([x, y], i, a) => {
      if (i)
        g.path(
          [
            [a[i - 1][0], a[i - 1][1] + 45],
            [x, y + 45],
            [x, 224],
            [a[i - 1][0], 224],
          ],
          null,
          0,
          "#445f70",
          true,
        );
    });
    g.rect(0, 217, 800, 83, "#416d79");
    for (let i = 0; i < 27; i++) {
      let x = ((i * 83 + t * 11) % 820) - 15;
      g.line(x, 229 + (i % 5) * 12, x + 16 + (i % 4) * 3, 229 + (i % 5) * 12, "#79a7a7", 1.4);
    }
    const bx = 462 + 20 * t;
    g.path(
      [
        [bx, 208],
        [bx + 148, 208],
        [bx + 123, 224],
        [bx + 18, 224],
      ],
      null,
      0,
      "#142735",
      true,
    );
    g.rect(bx + 31, 186, 83, 22, "#dfbd93");
    g.rect(bx + 71, 176, 13, 12, "#a16c55");
    g.rect(0, 294, 800, 64, "#71534a");
    g.line(0, 291, 800, 291, "#d8b28c", 5);
    for (let i = 0; i < 8; i++) g.line(i * 120 - 13, 300, i * 120 - 6, 358, "#4b413e", 4);
    if (people)
      for (let i = 0; i < 10; i++)
        actor(
          g,
          30 + i * 71 + 18 * t * (i % 2 ? 1 : -1),
          291,
          0.56 + (i % 3) * 0.12,
          i % 3 ? teal : "#cd936b",
          i % 2 ? 1 : -1,
        );
  }
  function room(g) {
    g.rect(0, 0, 800, 278, "#35485d");
    g.rect(0, 278, 800, 82, "#54463f");
    for (let i = 0; i < 11; i++) g.line(400 + (i - 5) * 58, 279, 400 + (i - 5) * 101, 359, "#766255");
    g.rect(43, 55, 135, 124, "#a3babc", "#716352", 6);
    g.line(111, 55, 111, 178, "#716352", 4);
    g.line(44, 113, 178, 113, "#716352", 4);
  }
  function film(g, label) {
    g.rect(0, 0, 800, 23, "#111a21");
    g.rect(0, 342, 800, 58, "#111a21");
    for (let i = 0; i < 22; i++) {
      g.rect(i * 38 + 5, 6, 18, 9, "#647078");
      g.rect(i * 38 + 5, 345, 18, 8, "#647078");
    }
    g.text(400, 384, label, 19, g.colors.paper, "center");
  }
  function wheel(g, x, y, r, a) {
    g.circle(x, y, r, null, "#e2b57c", 5);
    for (let i = 0; i < 8; i++) {
      let q = a + (i * Math.PI) / 4;
      g.line(x, y, x + (r - 3) * Math.cos(q), y + (r - 3) * Math.sin(q), "#c69869", 4);
    }
    g.circle(x, y, 6, "#f5ddae");
  }
  scene(
    "sinema-dili-ve-kurgu",
    "Tekerlek hangi yöne dönüyor?",
    "Sekiz özdeş çubuğu olan bir tekerleği iki biçimde izle.",
    [
      ["Dönüş", "Soldaki tekerlek iki kamera karesi arasında 40° ilerler. Çubuklar arasındaki açı 45°’dir."],
      [
        "Örnekleme",
        "Sağda yalnız örneklenen açılar çizilir. Yeni çubuk, önceki çubuğun 5° gerisinde görünür.",
      ],
      [
        "Ayırt et",
        "Tek bir çubuğu boya. O çubuğun rengini izleyince birbirine benzeyen komşularını ayırt edebilirsin.",
      ],
    ],
    (g, t) => {
      const n = 14 * t,
        k = Math.floor(n),
        step = (40 * Math.PI) / 180;
      [n, k].forEach((f, i) => {
        const x = 219 + i * 363;
        wheel(g, x, 182, 103, f * step);
        if (g.choice) {
          const a = f * step;
          g.line(x, 182, x + 94 * Math.cos(a), 182 + 94 * Math.sin(a), g.colors.teal, 7);
        }
        g.text(x, 317, i ? "Kamera karesi" : "Sürekli dönüş", 20, g.colors.paper, "center");
      });
      film(g, "Kare başına 40°  ·  Çubuklar arası 45°");
    },
    ["Özdeş çubuklar", "Bir çubuğu boya"],
    [
      "Tekerlek iki kare arasında 40° ilerlerken bir sonraki çubuk, öncekinin 5° gerisinde beliriyor. Özdeş çubuklar dönüşü ters yöndeymiş gibi gösterebiliyor.",
      "Renkli çubuğu iki kare arasında yeniden tanımak mümkün. Aynı çubuğu izlediğinde 40° ileri gittiği görülüyor.",
    ],
  );
  scene(
    "belgesel-ve-deneysel-sinema",
    "Kadrajın dışında kim kaldı?",
    "Aynı iskele kaydını iki kadrajla izle. Yıllık yolcu sayısını görüntüden çıkarabilir misin?",
    [
      ["Tanıklık", "Soldan sağa ilerleyen çizgi, aynı fotoğraftaki yolcuları birer kez saymana yardım ediyor. Çizginin geçtiği her başın üstünde bir işaret beliriyor."],
      [
        "Kırpma",
        "Altın çerçevenin içinde kalan işaretlerle iskeledeki yolcuları karşılaştır. Sayım değiştiyse kim iskeleden ayrıldı?",
      ],
      [
        "İddia",
        "Bu yıl daha az yolcu geçtiğini söyleyebilir misin? İki yılın aynı yöntemle tutulmuş geçiş kayıtlarını iste.",
      ],
    ],
    (g, t) => {
      // Her iki denemede de aynı anı dondur. Yalnız kadrajın kapsadığı alan değişir.
      pier(g, 0, false);
      const people = Array.from({ length: 10 }, (_, j) => 58 + 76 * j);
      people.forEach((x, j) => actor(g, x, 291, 0.65 + (j % 3) * 0.15,
        j % 3 ? g.colors.teal : g.colors.coral, j % 2 ? -1 : 1));
      const seenTo = 31 + 738 * g.phase(t, 0, 0.57);
      const k = g.choice ? g.phase(t, 0.55, 0.96) : 0;
      const edge = 15 + 219 * k * k * (3 - 2 * k);
      const visible = people.filter(x => x <= seenTo && x >= edge && x <= 800 - edge);
      for (const x of people) {
        if (x > seenTo) continue;
        g.line(x, 181, x, 202, g.colors.gold, 2);
        g.circle(x, 176, 6, g.colors.gold, "#322e38", 2);
      }
      if (t < 0.57) {
        g.rect(seenTo - 24, 123, 24, 182, "#ffc46d22");
        g.line(seenTo, 123, seenTo, 305, g.colors.gold, 3);
      }
      g.rect(0, 23, edge, 319, "#081219dc");
      g.rect(800 - edge, 23, edge, 319, "#081219dc");
      g.rect(edge, 26, 800 - 2 * edge, 312, null, g.colors.gold, 3);
      g.rect(263, 52, 274, 45, "#142735dc");
      g.text(400, 82, "Kadrajda sayılan  " + visible.length, 23, g.colors.paper, "center");
      film(g, t < 0.57 ? "Çekim anı sabit    •    İlk sayım" :
        (g.choice ? "Dar kadraj" : "Geniş kadraj") + "    •    Aynı iskele, aynı an");
    },
    ["Geniş kadraj", "Dar kadraj"],
    [
      "Geniş kadrajda on yolcu sayılıyor. Bu sayı yalnızca çekim anındaki görüntüye ait.",
      "Çerçeve iki yandan üçer kişiyi dışarıda bırakıyor. Kadrajda dört kişi kaldı. Oysa on yolcu da aynı yerde duruyor.",
    ],
  );
  scene(
    "film-kuramlari",
    "Bakışın arkasına hangi plan gelir?",
    "Görevli kapıya bakıyor. Ardından gelen planı değiştirerek bakışın nasıl anlam kazandığını incele.",
    [
      ["Bakış", "İlk planda görevlinin bakış yönünü görebilirsin. Beklemesinin nedeni henüz açık değildir."],
      ["Nesne", "Bakışı izleyen yakın planda bir saat var. Görevlinin bir trenin vaktini kolladığını düşündüysen bu bağlantıyı hangi iki görüntü arasında kurdun?"],
      [
        "Karşı kanıt",
        "Peronda hem bekleyenler hem ayrılanlar var. Saat planı zamanla ilgili bir yorum öneriyor ama görevlinin hangi treni beklediğini göstermiyor.",
      ],
    ],
    (g, t) => {
      const i = Math.min(2, Math.floor(t * 3));
      const local = 3 * t - i;
      const insert = (x, y, scale) => {
        g.ctx.save();
        g.ctx.translate(x, y);
        g.ctx.scale(scale, scale);
        if (g.choice) {
          g.rect(-89, -106, 177, 77, "#996947", "#d1ad75", 4);
          g.rect(-104, 11, 207, 22, "#b07c52", "#e3be89", 3);
          for (const side of [-85, 85]) g.line(side, -32, side, 112, "#ae835c", 10);
        } else clock(g, 0, 0, 106);
        g.ctx.restore();
      };
      if (i === 2) {
        pier(g, local, false);
        for (let j = 0; j < 8; j++)
          actor(g, 160 + j * 62 + (j % 2 ? 100 * local : 0), 290, 0.74, j % 2 ? g.colors.coral : g.colors.teal);
        g.rect(50, 41, 198, 78, "#142735", g.colors.paper, 1);
        insert(91, 80, 0.29);
        g.text(180, 86, "2. plan", 19, g.colors.paper, "center");
      } else {
        room(g);
        if (!i) {
          door(g, 470, 74, 108, 204);
          actor(g, 274 + 13 * local, 296, 2.3, g.colors.teal, 1, 0.4 * local);
        } else insert(400, 178, 0.74 + 0.38 * local);
      }
      film(
        g,
        [
          "Görevlinin bakışı",
          g.choice ? "Boş sandalyenin yakın planı" : "Saatin yakın planı",
          "Peronda kalanlar ve gidenler",
        ][i],
      );
    },
  );
  scenes["film-kuramlari"].choices = {
    label: "Bakışı izleyen plan",
    options: ["Saat", "Boş sandalye"],
    results: [
      "Bakıştan sonra gelen saat, görevlinin zamanı kolladığı yorumuna dayanak verir.",
      "Aynı bakış şimdi beklenen bir kişiyi düşündürüyor. Peron görüntüsü, kimin beklendiğini doğrulamıyor.",
    ],
    captions: [
      null,
      [
        "Görevli kapıya doğru bakıyor. İlk planda bir bekleme nedeni görünmüyor.",
        "Bakışı izleyen yakın planda boş bir sandalye var. Sandalyeye kim oturabilirdi?",
        "Aynı bakış şimdi beklenen bir kişiyi düşündürüyor. Peron görüntüsü, kimin beklendiğini doğrulamıyor.",
      ],
    ],
  };
  scene(
    "film-cozumleme-atolyesi",
    "Aynadaki ikinci kişi",
    "Aynanın kenarı kadraja girdiğinde gördüğün ikinci yüzü nasıl açıklarsın?",
    [
      ["Yakın plan", "İki yüz görünür. Kadraj bunların iki ayrı bedene ait olup olmadığını söylemez."],
      ["Geri çekil", "Kamera uzaklaşınca ayna çerçevesi iki görünümün arasına girer."],
      [
        "Sına",
        "Elin ve yansımanın eşzamanlı hareketi ayna yorumunu güçlendirir. Çerçeve ve eşzamanlılık gözlenebilir iki ayrı izdir.",
      ],
    ],
    (g, t) => {
      let ctx = g.ctx,
        p = g.phase(t, 0.18, 0.88),
        s = 1.65 - 0.65 * p;
      ctx.save();
      ctx.translate(400, 185);
      ctx.scale(s, s);
      ctx.translate(-400, -185);
      room(g);
      g.rect(408, 48, 222, 236, "#75939e", "#bb925e", 9);
      actor(g, 352, 307, 2.05, g.colors.coral, 1, g.phase(t, 0.32, 0.9));
      actor(g, 470, 307, 2.05, "#ac8276", -1, g.phase(t, g.choice ? 0.69 : 0.32, g.choice ? 1 : 0.9));
      g.path(
        [
          [418, 136],
          [487, 64],
        ],
        "#a9bdc1",
        2,
      );
      ctx.restore();
      film(g, g.choice ? "İki görünüm • geciken jest" : "Aynı jest • iki görünüm");
    },
  );
  scenes["film-cozumleme-atolyesi"].choices = {
    label: "İki elin hareketi",
    options: ["Eşzamanlı", "İkincisi gecikiyor"],
    results: [
      "Çerçeve ve eşzamanlı ters yönlü jest, sıradan ayna yorumunu destekler.",
      "İkinci el gecikince sıradan yansıma yorumu zayıflar. Kurgu veya ayrı oyuncu gibi açıklamalar için ek görüntü gerekir.",
    ],
    captions: [
      null,
      [
        "Kadrajda aynı yüzün iki görünümü var.",
        "Çerçeve belirirken soldaki el kaldırılıyor. Sağdaki eli hareket boyunca izle.",
        "İkinci el gecikince sıradan yansıma yorumu zayıflar. Kurgu veya ayrı oyuncu gibi açıklamalar için ek görüntü gerekir.",
      ],
    ],
  };
  scene(
    "senaryo-ve-dramaturji",
    "Zarfın değişen rotası",
    "Son vapurun kapısı kapanırken kuryenin hedefi aynı kalıyor. Zarfın izlediği yol nasıl değişiyor?",
    [
      ["Görev", "Kurye elindeki zarfı vapura yetiştirmek için iskeleye gelir."],
      ["Engel", "Kapı kapanınca doğrudan geçiş kesilir. Eylem için başka bir aracı gerekir."],
      ["Seçim", "Kurye zarfı kapının yanındaki yolcuya uzatır. Teslim zincirine bir kişi daha eklenir."],
    ],
    (g, t) => {
      pier(g, t, false);
      const a = g.phase(t, 0, 0.47),
        b = g.phase(t, 0.47, 0.7),
        c = g.phase(t, 0.7, 1);
      let x = 95 + 268 * a;
      actor(g, x, 292, 1.1, g.colors.teal, 1, g.choice ? 0.4 - 0.3 * c : 0.4 + 0.6 * c);
      actor(g, 454, 292, 1.02, g.colors.coral, -1, g.choice ? 0 : c);
      g.line(410, 292, 410, 157, "#5a4235", 8);
      g.line(410, 158, 410 + 94 * b, 158 + 90 * (1 - b), "#e9c697", 7);
      envelope(
        g,
        x + 18 + c * (g.choice ? -15 : 45),
        252 - (g.choice ? 21 * c : 8 * Math.sin(c * Math.PI)),
        30,
      );
      film(g, g.choice ? "Zarf kuryede kalıyor" : "Kurye  →  iskele kapısı  →  yolcu");
    },
  );
  scenes["senaryo-ve-dramaturji"].choices = {
    label: "Kurye kapıda ne yapıyor?",
    options: ["Zarfı uzatıyor", "Zarfı geri çekiyor"],
    results: [
      "Kurye zarfı kapının ötesindeki yolcuya uzatır. Yolcu artık olası bir aracıdır.",
      "Kurye zarfı göğsüne geri çekince yolcu aracılık edemez. Teslim hedefi aynı kalır, eylemin devamı değişir.",
    ],
    captions: [
      null,
      [
        "Kurye zarfla iskeleye gelir.",
        "Kapı kuryenin önünde kapanır. Yolcu öbür taraftadır.",
        "Kurye zarfı göğsüne geri çekince yolcu aracılık edemez. Teslim hedefi aynı kalır, eylemin devamı değişir.",
      ],
    ],
  };
  scene(
    "sinema-akimlari",
    "Bekleyişin ritmi",
    "Perondaki kuyruğu önce kesintisiz izle. Sonra teker ve kaşe planlarıyla kes.",
    [
      ["Bekleyen beden", "Altı yolcu da sağdaki gişeye dönük. Öndeki kişinin ayaklarının altındaki sarı çizgiyi aklında tut."],
      ["Planların ritmi", "Uzun planda beklerken arka plandaki treni izle. Öteki denemede tekerlek ve kaşe yakın planda görünüyor. Hangi ritim sana daha hızlı geliyor?"],
      [
        "Geri dönüş",
        "Öndeki yolcunun yerini sarı çizgiyle karşılaştır. Kurgu sana hız duygusu verdiyse bu duyguyu hangi iki hareket yarattı?",
      ],
    ],
    (g, t) => {
      const i = g.choice ? Math.min(3, Math.floor(t * 4)) : 0;
      if (i === 0 || i === 3) {
        // Sabit kamera, hareketli vagon. Gişenin ve kuyruğun koordinatları değişmez.
        g.rect(0, 23, 800, 319, "#25394c");
        g.rect(0, 68, 800, 153, "#567782");
        const travel = 852 * t;
        for (let j = -8; j < 8; j++) {
          const x = 123 * j + travel;
          g.rect(x, 82, 102, 85, "#203847", "#ceb693", 4);
          g.path([[x + 8, 91], [x + 45, 91], [x + 90, 157], [x + 49, 157]], null, 0, "#405968", true);
          g.line(x + 51, 84, x + 51, 166, "#bfa587", 3);
        }
        g.rect(0, 182, 800, 9, "#d99568");
        g.rect(0, 245, 800, 97, "#705647");
        for (let j = 0; j < 8; j++) g.line(94 + j * 102, 245, 40 + j * 122, 344, "#433d41", 2);
        g.rect(635, 43, 141, 253, "#724b3b", "#bf9878", 4);
        g.rect(649, 91, 113, 100, "#233041");
        g.text(706, 74, "GİŞE", 21, g.colors.paper, "center");
        g.rect(626, 192, 157, 11, "#bf9878");
        g.line(526, 296, 597, 296, g.colors.gold, 6);
        for (let j = 0; j < 6; j++)
          actor(g, 146 + j * 83, 291, 1.22 + (j % 3) * 0.09, j % 2 ? g.colors.coral : g.colors.teal);
      } else if (i === 1) {
        g.rect(0, 23, 800, 319, "#25394c");
        g.rect(0, 290, 800, 18, "#968776");
        const a = (t - 0.25) * Math.PI * 8;
        wheel(g, 400, 169, 119, a);
        const x = 400 + 65 * Math.cos(a), y = 169 + 65 * Math.sin(a);
        g.line(x, y, 795, 169, "#b87557", 16);
        g.circle(x, y, 12, "#142735", g.colors.gold, 5);
      } else {
        const press = Math.sin(g.phase(t, 0.5, 0.75) * Math.PI);
        const y = 65 + 94 * press;
        g.rect(0, 23, 800, 319, "#724b3b");
        g.rect(221, 221, 358, 85, g.colors.paper);
        for (let j = 0; j < 9; j++) g.line(291, 225 + 9 * j, 291, 229 + 9 * j, "#87503a", 2);
        if (t >= 0.625) {
          g.rect(349, 234, 102, 48, null, "#ac4838", 3);
          g.text(400, 267, "GEÇTİ", 21, "#ac4838", "center");
        }
        g.rect(336, y + 47, 128, 15, "#cd926a");
        g.rect(378, y, 44, 50, "#99755c");
        g.circle(400, y, 27, "#97684c", "#e2b57c", 3);
      }
      film(g, ["Peronda kuyruk", "Vagon tekeri", "Gişede kaşe", "Yine aynı kuyruk"][i]);
      if (g.choice) for (const x of [210, 400, 590]) g.line(x, 318, x, 337, g.colors.coral, 4);
      g.line(20, 328, 780, 328, "#132636", 6);
      g.line(20, 328, 20 + 760 * t, 328, g.colors.gold, 4);
    },
    ["Tek uzun plan", "Kesilmiş sıra"],
    [
      "Plan boyunca aynı altı yolcu sırada duruyor. Bekleyiş süresini kesinti olmadan izliyorsun.",
      "Tekerlek ve kaşe planlarından sonra yine aynı altı yolcu görünüyor. Kesme ritmi hızlansa da kuyruk ilerlemiyor.",
    ],
  );
  scene(
    "sinemada-kurgu-ve-zaman",
    "Anahtarın öyküsü iki sırada",
    "Üç planın olay saatleri sabit. Kurgu sırasını değiştirerek seyircinin bilgisine bak.",
    [
      ["İlk plan", "Saat 17.40. Bakıcı anahtarı masadaki kutunun içine bırakıyor. Anahtarın yerini artık biliyorsun."],
      ["İkinci plan", "Saat 18.00. Kapı görevlisi anahtarı kutudan alıyor. Yolcu geldiğinde ne bulmasını bekliyorsun?"],
      [
        "Son plan",
        "Saat 18.20. Yolcunun açtığı kutu boş. Anahtarın kimde olduğunu yolcudan önce biliyorsan bu bilgiyi hangi planda edindin?",
      ],
    ],
    (g, t) => {
      let k = Math.min(2, Math.floor(t * 3)),
        i = (g.choice ? [2, 0, 1] : [0, 1, 2])[k],
        u = t === 1 ? 1 : (t * 3) % 1;
      room(g);
      g.rect(212, 231, 335, 21, "#b98c64");
      g.rect(240, 252, 16, 80, "#916c58");
      g.rect(514, 252, 16, 80, "#916c58");
      const order = g.choice ? ["18.20", "17.40", "18.00"] : ["17.40", "18.00", "18.20"];
      for (let j = 0; j < 3; j++) {
        const x = 255 + 116 * j;
        g.text(x + 49, 66, order[j], 20, k === j ? g.colors.gold : g.colors.paper, "center");
        g.line(x, 81, x + 98, 81, "#1a2d3e", 4);
        if (j <= k) g.line(x, 81, x + 98 * (j === k ? u : 1), 81, g.colors.gold, 4);
      }
      g.rect(295, 184, 112, 46, "#503a36", "#e6ba81", 3);
      g.rect(295, 214, 112, 16, "#95684c", "#b98f68");
      if (i < 2) {
        const move = g.phase(u, 0.1, 0.86);
        const pull = i ? move : 1 - move;
        actor(g, 443 + 59 * pull, 274, 1.5, i ? g.colors.teal : g.colors.gold, -1, 1.35);
        const kx = 336 + 105 * pull, ky = 199 - 30 * Math.sin(pull * Math.PI);
        g.line(392 + 59 * pull, 212, kx + 8, ky, "#edbc91", 6);
        key(g, kx, ky, 1.1);
      } else {
        actor(g, 509 - 53 * u, 284, 1.6, g.colors.coral, -1, 0.7 + 0.7 * u);
        const angle = g.phase(u, 0.08, 0.7) * 0.94;
        g.line(295, 183, 295 + 112 * Math.cos(angle), 183 - 112 * Math.sin(angle), "#d1a571", 6);
      }
      film(
        g,
        [
          "17.40  •  Bakıcı anahtarı kutuya bırakıyor",
          "18.00  •  Görevli anahtarı kutudan alıyor",
          "18.20  •  Kutuyu açan yolcu",
        ][i],
      );
    },
    ["Olay sırası", "Boş kutuyla başla"],
    [
      "Önce anahtarın bırakıldığını, sonra alındığını görüyorsun. 18.20’deki boş kutunun nedeni en son kareye gelmeden biliniyor.",
      "İlk karede kutu boş. Ardından 17.40 ve 18.00 görüntüleri, başlangıçta görülen boşluğun nasıl oluştuğunu açıklıyor.",
    ],
  );
  scenes["sinemada-kurgu-ve-zaman"].choices.captions = [
    null,
    [
      "Saat 18.20. Yolcu masanın üzerindeki kutuyu açıyor. Neden boş olduğunu şu anda söyleyebilir misin?",
      "Saat 17.40’a dönüyoruz. Bakıcı anahtarı aynı kutuya bırakıyor. Hangi olay hâlâ eksik?",
      "Saat 18.00. Görevli anahtarı kutudan alıyor. Açılıştaki soruya bu görüntüyle yanıt verebilirsin.",
    ],
  ];
  scene(
    "sinemada-mizansen",
    "Önce yüz mü, kapı mı?",
    "Oyuncu ile kapının yerini koru. Işık ikisinden hangisini ilk bakışta seçtiriyor?",
    [
      ["Yerleşim", "Solda yüzü kapıya dönük bir oyuncu var. Eşiğe olan uzaklığına ve ikisinin arasındaki boşluğa bak."],
      [
        "Işık",
        "Duvardaki ışık çemberi daralırken kenarını izle. Işık durduğunda hangi ayrıntı aydınlıkta kaldı?",
      ],
      [
        "Yorum",
        "Yüzdeki bakışla kapının eşiğini ayrı ayrı düşün. İki çekimde de yerleşim aynı kaldığı hâlde merak ettiğin şey değişti mi?",
      ],
    ],
    (g, t) => {
      room(g);
      door(g, 529, 65, 115, 212);
      actor(g, 230, 288, 1.65, "#a68573");
      const p = g.phase(t, 0.02, 0.93), u = p * p * (3 - 2 * p);
      const x = 400 + u * (g.choice ? 180 : -167);
      const y = 126 + u * (g.choice ? 123 : 40);
      const radius = 244 - u * (g.choice ? 110 : 143);
      const shade = g.ctx.createRadialGradient(x, y, 12, x, y, radius);
      shade.addColorStop(0, "rgba(255,217,163,0.18)");
      shade.addColorStop(0.58, "rgba(255,210,140,0.08)");
      shade.addColorStop(0.85, "rgba(255,210,140,0.25)");
      shade.addColorStop(0.864, "rgba(7,14,27," + (0.26 + u * 0.41) + ")");
      shade.addColorStop(1, "rgba(7,14,27," + (0.32 + u * 0.46) + ")");
      g.rect(0, 22, 800, 321, shade);
      const beam = g.ctx.createLinearGradient(400, 22, x, y);
      beam.addColorStop(0, "#ffd79608");
      beam.addColorStop(1, "#ffdf991e");
      g.path([[373, 21], [427, 21], [x + radius * 0.64, y + 22],
        [x - radius * 0.64, y + 22]], null, 0, beam, true);
      if (g.choice) {
        g.ctx.save();
        g.ctx.globalAlpha = u;
        g.line(537, 276, 637, 276, "#fff4ba", 6);
        g.path([[537, 279], [637, 279], [683, 342], [493, 342]], null, 0, "#ffcd7b73", true);
        g.ctx.restore();
      }
      film(g, t < 0.78 ? "Sabit kamera   •   Işığın yönünü izle" :
        g.choice ? "Kapı eşiği   •   Kim gelebilir?" : "Oyuncunun yüzü   •   Kimi bekliyor?");
    },
    ["Yüze ışık", "Kapıya ışık"],
    [
      "Işık soldaki oyuncunun yüzünde toplanıyor. İzleyicinin dikkatini çekebilecek en aydınlık ayrıntı yüz oluyor.",
      "Oyuncu yerinde dururken aydınlık bölge sağdaki kapı eşiğine geçiyor. Aynı yerleşim bu kez kapıya dikkat çekiyor.",
    ],
  );
  scene(
    "sinemada-oyunculuk-yontemleri",
    "Bir söz, iki jest",
    "“Ben beklerim.” Oyuncunun zarfı tuttuğu yeri değiştir ve iki provayı karşılaştır.",
    [
      ["Söz", "İki provada da oyuncu aynı cümleyi söyler."],
      ["Jest", "Öne uzatılan zarf partnerin görüşüne girer. Geri çekilen zarf bedenin arkasında kaybolur."],
      [
        "Niyet",
        "Jesti tarif etmekle niyetini yorumlamak arasında bir adım vardır. Açıklık ya da saklama yorumuna hangi kare dayanak sağlar?",
      ],
    ],
    (g, t) => {
      room(g);
      let x = 233 + t * 49;
      let reach = g.phase(t, 0.15, 0.8);
      if (g.choice) envelope(g, x + 2 - 12 * reach, 223, 37);
      actor(g, x, 292, 1.9, g.colors.teal, 1, g.choice ? 0 : reach);
      if (!g.choice) envelope(g, x + 18 + 47 * reach, 238 - 15 * reach, 37);
      actor(g, 542, 292, 1.9, g.colors.coral, -1);
      film(g, "“Ben beklerim.”");
    },
    ["Zarfı göster", "Zarfı sakla"],
    [
      "Oyuncu “Ben beklerim” derken kolunu öne uzatıyor. Zarf karşısındaki kişinin görüşüne giriyor.",
      "Aynı söz söylenirken zarf geri çekilip gövdenin arkasında kalıyor. Yorumunu değiştirebilecek ipucu oyuncunun jesti.",
    ],
  );
  scene(
    "sinemada-ses-ve-film-muzigi",
    "Kapının iki vuruşu",
    "İki vuruşun izini takip et. Görüntü ne zaman odadaki dinleyiciyle bir bağ kuruyor?",
    [
      ["Kaynak", "Kapıya yaklaşan el, vuruş için görünür bir kaynak sunar."],
      ["Eşzaman", "Ses izinde iki kısa tepe vardır. Tokmağa değen elin iki hareketi bu tepelerle eşleşir."],
      [
        "Tepki",
        "İçerideki kişinin kapıya dönmesi, sesin öykü dünyasında duyulduğu yorumuna ek dayanak verir.",
      ],
    ],
    (g, t) => {
      room(g);
      door(g, 474, 52, 157, 227);
      const hit = Math.max(...[0.26, 0.53].map((a) => Math.exp(-Math.pow((t - a) / 0.061, 2))));
      g.line(358, 182, 468 + 69 * hit, 176, "#d5a386", 13);
      actor(g, 219, 287, 1.5, g.colors.teal, t > (g.choice ? 0.82 : 0.58) ? 1 : -1);
      g.rect(61, 302, 678, 30, "#1d2b36");
      let points = [];
      for (let n = 0; n <= 160; n++) {
        let v = n / 160;
        let e = Math.max(
          ...[0.26, g.choice ? 0.77 : 0.53].map((a) => Math.exp(-Math.pow((v - a) / 0.029, 2))),
        );
        points.push([65 + 668 * v, 317 - 14 * e * Math.sin(v * 570)]);
      }
      g.path(points, g.colors.gold, 2);
      g.line(65 + t * 668, 301, 65 + t * 668, 333, g.colors.teal, 2);
      film(g, "Resim ve ses için ortak zaman çizgisi");
    },
  );
  scenes["sinemada-ses-ve-film-muzigi"].choices = {
    label: "İkinci sesin yeri",
    options: ["Vuruşla eşzamanlı", "Vuruştan sonra"],
    results: [
      "Görünür iki vuruş ses çizgisindeki iki tepeyle aynı anda gerçekleşir.",
      "İkinci sesin gecikmesi el ile ses arasındaki bağı zayıflatır. Dinleyicinin yönelmesi de geciken sesi izler.",
    ],
    captions: [
      null,
      [
        "Kapıdaki elin hareketi iki koşulda da aynı kalır.",
        "Birinci iz vuruşla çakışır. İkinci tepe el geri çekildikten sonra gelir.",
        "İkinci sesin gecikmesi el ile ses arasındaki bağı zayıflatır. Dinleyicinin yönelmesi de geciken sesi izler.",
      ],
    ],
  };
  window.AcelyaScenes.register(scenes);
})();
