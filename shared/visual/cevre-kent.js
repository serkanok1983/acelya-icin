// Su, enerji, kent ve malzeme deneylerinin kesitleri ve saha modelleri.
(() => {
  "use strict";
  const scenes = {};
  const teal = "#69dfcf",
    gold = "#ffcf7a",
    rose = "#f59782",
    blue = "#88bcec",
    paper = "#f7edda",
    muted = "#acbfca",
    edge = "#45606c",
    ink = "#122634",
    stone = "#344d53",
    water = "#306884",
    earth = "#614e40",
    leaf = "#337967";
  const clamp = (v) => Math.max(0, Math.min(1, v)),
    part = (t, l, h) => clamp((t - l) / (h - l)),
    ease = (v) => v * v * (3 - 2 * v),
    mix = (v, w, u) => v + (w - v) * u;
  const fmt = (v) => Number(v.toFixed(2)).toLocaleString("tr-TR");
  function add(id, title, lead, steps, draw, choices) {
    scenes[id] = {
      title,
      lead,
      steps: steps.map(([title, text]) => ({ title, text })),
      draw,
      ...(choices ? { choices } : {}),
    };
  }
  function label(g, x, y, text, col = paper, size = 21) {
    g.text(x, y, text, size, col, "center");
  }
  function box(g, x, y, w, h, fill, stroke = edge) {
    g.rect(x, y, w, h, fill, stroke, 2);
  }
  function dot(g, x, y, r, fill, stroke) {
    g.circle(x, y, r, fill, stroke, 2);
  }
  function shape(g, points, fill, stroke = edge, w = 2) {
    g.path(points, stroke, w, fill, true);
  }
  function arrow(g, x, y, X, Y, col = teal, r = 9) {
    const ang = Math.atan2(Y - y, X - x);
    g.line(x, y, X, Y, col, 2.6);
    shape(
      g,
      [
        [X, Y],
        [X - r * Math.cos(ang - 0.45), Y - r * Math.sin(ang - 0.45)],
        [X - r * Math.cos(ang + 0.45), Y - r * Math.sin(ang + 0.45)],
      ],
      col,
      col,
      1,
    );
  }
  function ell(g, x, y, rx, ry, fill, stroke) {
    const k = g.ctx;
    k.beginPath();
    k.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      k.fillStyle = fill;
      k.fill();
    }
    if (stroke) {
      k.strokeStyle = stroke;
      k.lineWidth = 2;
      k.stroke();
    }
  }
  function person(g, x, y, col = paper, size = 1) {
    dot(g, x, y - 12 * size, 3.7 * size, col);
    g.line(x, y - 7 * size, x, y + 1 * size, col, 3 * size);
    g.line(x, y + size, x - 4 * size, y + 7 * size, col, 2 * size);
    g.line(x, y + size, x + 4 * size, y + 7 * size, col, 2 * size);
  }
  function cloud(g, x, y, s = 1) {
    ell(g, x, y, 37 * s, 9 * s, "#3d5c6d");
    dot(g, x - 13 * s, y - 6 * s, 12 * s, "#3d5c6d");
    dot(g, x + 4 * s, y - 10 * s, 15 * s, "#3d5c6d");
  }
  function droplet(g, x, y, col = blue, r = 5) {
    shape(
      g,
      [
        [x, y - r * 1.5],
        [x + r * 0.85, y - 0.1 * r],
        [x + r, y + 0.6 * r],
        [x + r * 0.5, y + r],
        [x - r * 0.5, y + r],
        [x - r, y + 0.6 * r],
        [x - r * 0.85, y - 0.1 * r],
      ],
      col,
      col,
      1,
    );
  }
  function tree(g, x, y, s = 1) {
    g.line(x, y, x, y - 26 * s, gold, 3 * s);
    ell(g, x - 6 * s, y - 29 * s, 10 * s, 12 * s, leaf);
    ell(g, x + 5 * s, y - 33 * s, 12 * s, 16 * s, leaf);
    g.line(x, y - 12 * s, x + 6 * s, y - 26 * s, teal, 1.4 * s);
  }
  function polylinePoint(pts, t) {
    let k = clamp(t) * (pts.length - 1),
      i = Math.min(pts.length - 2, Math.floor(k));
    return [mix(pts[i][0], pts[i + 1][0], k - i), mix(pts[i][1], pts[i + 1][1], k - i)];
  }
  function iso(g, x, y, w, d, h, top = "#658b7f", front = "#376459", side = "#284d4c") {
    const dx = d * 0.66,
      dy = -d * 0.4;
    shape(
      g,
      [
        [x, y],
        [x + w, y],
        [x + w, y - h],
        [x, y - h],
      ],
      front,
    );
    shape(
      g,
      [
        [x + w, y],
        [x + w + dx, y + dy],
        [x + w + dx, y + dy - h],
        [x + w, y - h],
      ],
      side,
    );
    shape(
      g,
      [
        [x, y - h],
        [x + w, y - h],
        [x + w + dx, y + dy - h],
        [x + dx, y + dy - h],
      ],
      top,
    );
  }
  function tank(g, x, y, w, h, f, col = water) {
    box(g, x, y, w, h, ink, muted);
    if (f > 0) {
      const depth = (h - 4) * clamp(f),
        surface = y + h - 2 - depth;
      const dye = g.ctx.createLinearGradient(x, surface, x + w * 0.36, y + h);
      dye.addColorStop(0, col);
      dye.addColorStop(1, "#173744");
      g.rect(x + 2, surface, w - 4, depth, dye);
      g.line(x + 3, surface, x + w - 3, surface, teal, 2);
      if (depth > 13) g.line(x + 7, surface + 4, x + 7, y + h - 8, "#568897", 1.5);
    }
    for (let i = 1; i < 5; i++) g.line(x + w - 14, y + (i * h) / 5, x + w - 4, y + (i * h) / 5, muted, 1);
  }
  function bus(g, x, y, w = 78, col = teal) {
    const h = Math.min(89, w * 0.41);
    const shell = g.ctx.createLinearGradient(x, y - h, x, y);
    shell.addColorStop(0, col);
    shell.addColorStop(0.72, col);
    shell.addColorStop(1, "#3d6067");
    box(g, x, y - h, w, h, shell, col);
    for (let i = 0; i < 5; i++)
      box(g, x + w * (0.07 + 0.174 * i), y - h * 0.82, w * 0.13, h * 0.39, ink, ink);
    g.line(x + 3, y - h * 0.21, x + w - 3, y - h * 0.21, ink, Math.max(1, Math.min(3, w / 55)));
    if (w > 65) {
      g.line(x + w - 4, y - h * 0.4, x + w - 4, y - h * 0.29, gold, 3);
      g.line(x + 4, y - h * 0.4, x + 4, y - h * 0.29, rose, 3);
    }
    dot(g, x + w * 0.2, y + 1, Math.min(10, w * 0.067), ink, paper);
    dot(g, x + w * 0.82, y + 1, Math.min(10, w * 0.067), ink, paper);
  }
  function sun(g, x, y, r = 20) {
    const light = g.ctx.createRadialGradient(x, y, 2, x, y, r * 2.35);
    light.addColorStop(0, "#ffdfa76b");
    light.addColorStop(0.58, "#ffc37030");
    light.addColorStop(1, "#ffc37000");
    dot(g, x, y, r * 2.35, light);
    dot(g, x, y, r, gold);
    for (let i = 0; i < 10; i++) {
      const a = (2 * Math.PI * i) / 10;
      g.line(
        x + (r + 5) * Math.cos(a),
        y + (r + 5) * Math.sin(a),
        x + (r + 11) * Math.cos(a),
        y + (r + 11) * Math.sin(a),
        gold,
        2,
      );
    }
  }
  add(
    "havza-hidrograflari",
    "Aynı yağmur, iki ayrı varış saati",
    "Yağıştan sonra iki dereden de aynı miktarda su geçecek. Dere ağzına bir sayaç koysan hangi derede kısa sürede daha çok su sayarsın?",
    [
      [
        "Damlalara bir ölçek ver",
        "Bir kilometrekareye düşen 10 mm etkin yağış 10.000 m³ su eder. On damlanın her biri bu suyun 1.000 m³’ünü temsil ediyor.",
      ],
      [
        "Akış yollarını izle",
        "Damlalar çıkışa ulaştıkça alttaki şeride birer nokta ekleniyor. Aynı zaman aralığında gelen noktalar üst üste diziliyor.",
      ],
      [
        "Çıkışları karşılaştır",
        "En yüksek sütun, birim zamanda en çok suyun geçtiği aralığı gösterir. Solda bu an daha erken gelir. İki şeritte de toplam on nokta var.",
      ],
    ],
    (g, t) => {
      for (let k = 0; k < 2; k++) {
        const x = 45 + 392 * k;
        const color = k ? blue : teal;
        const counts = Array(10).fill(0);
        label(g, x + 145, 31, k ? "Yavaş havza" : "Hızlı havza", color);
        g.ctx.save();
        g.ctx.translate(0, -12);
        g.ctx.scale(1, 0.91);
        shape(
          g,
          [
            [x, 181],
            [x + 83, 91],
            [x + 143, 124],
            [x + 220, 88],
            [x + 286, 196],
            [x + 156, 305],
          ],
          "#284944",
          leaf,
        );
        // Sırtlar ve vadiler aynı çıkışa bağlanan alanın derinliğini gösterir.
        for (const [dx, dy, spread] of [
          [82, 94, 62],
          [219, 91, 55],
        ]) {
          for (let level = 1; level <= 4; level++) {
            const v = level / 5;
            g.path(
              [
                [x + dx - spread * v, dy + v * 66],
                [x + dx - 13 * v, dy + v * 43],
                [x + dx + 10 * v, dy + v * 48],
                [x + dx + spread * v, dy + v * 70],
              ],
              level % 2 ? "#48655a" : "#38564d",
              1.4,
            );
          }
        }
        g.path(
          [
            [x + 144, 225],
            [x + 149, 254],
            [x + 156, 304],
          ],
          "#345f6b",
          6,
        );
        for (let i = 0; i < 10; i++) {
          const xx = x + 27 + (i % 5) * 51,
            yy = 152 + Math.floor(i / 5) * 34;
          const pts = [
            [xx, yy],
            [mix(xx, x + 147, 0.5), 202 + (i % 3) * 9],
            [x + 149, 254],
            [x + 156, 304],
          ];
          g.path(pts, edge, 1.6);
          const delay = g.choice && i >= 5 ? 0.16 : 0;
          const start = (i % 5) * 0.025 + delay;
          const arrival = (k ? 0.455 + 0.04 * i : 0.322 + 0.019 * i) + delay;
          const u = part(t, start, arrival);
          if (t < start) continue;
          if (u < 1) droplet(g, ...polylinePoint(pts, u), color, 5.5);
          else counts[Math.floor(arrival * 10)]++;
        }
        g.ctx.restore();
        // İki havza için de aynı genişlikteki aralıkları ve aynı hacim ölçeğini kullan.
        arrow(g, x, 356, x + 303, 356, muted);
        for (let j = 0; j < 10; j++) {
          g.line(x + j * 29, 351, x + j * 29, 361, edge, 2);
          for (let n = 0; n < counts[j]; n++)
            dot(g, x + 14.5 + j * 29, 345 - n * 14, 6, color);
        }
        const cursor = x + t * 290;
        g.line(cursor, 277, cursor, 356, gold, 2);
        label(g, x + 145, 385, "Çıkışa varış zamanı", muted, 19);
      }
    },
    {
      label: "Etkin yağışın zamanlaması",
      options: ["Tek sağanak", "İki sağanak"],
      results: [
        "On damla aynı yağışta yola çıkar. Hızlı havzada çıkışa varışlar birbirine daha yakındır.",
        "Yağış ikiye bölünür. Son beş damlanın gecikmesi çıkışları zamana yayar. Her havzadan yine 10.000 m³ geçer.",
      ],
      captions: [
        [],
        [
          "Her havza iki kez 5 mm etkin yağış alır. Her damla 1.000 m³ suyu temsil eder.",
          "Son beş damla yola geç çıkıyor. Aynı zaman aralığında çıkışa ulaşan damlaları alttaki şeritte üst üste göreceksin.",
          "Soldaki şeritte iki varış grubu arasındaki boşluğa bak. İkinci sağanak gecikse de her havzadan yine on damla geçti.",
        ],
      ],
    },
  );
  add(
    "kok-bolgesi-su-deposu",
    "Köklerin altındaki depo",
    "Kök bölgesi dolana kadar yağmur orada birikir. Eşit yağmurun iki toprakta farklı miktarda derine süzüldüğünü kesitte izle.",
    [
      [
        "İki başlangıcı gör",
        "İki parselin 60 mm kullanılabilir kapasitesi vardır. Biri 15, diğeri 45 mm ile başlar.",
      ],
      [
        "Yağışı ekle",
        "Yağış boyunca her iki depoya aynı miktar gelir. Nemli parsel 15 mm eklendiğinde kapasitesine ulaşır.",
      ],
      [
        "Depodan taşanı bul",
        "Kuru toprakta 45 mm tutulur. Nemli toprakta 60 mm kalır ve 15 mm kök bölgesinin altına iner.",
      ],
    ],
    (g, t) => {
      const rain = (g.choice ? 15 : 30) * ease(t);
      for (let i = 0; i < 2; i++) {
        const x = 89 + i * 370,
          old = i ? 45 : 15,
          fill = Math.min(60, old + rain);
        cloud(g, x + 90, 64);
        for (let j = 0; j < (g.choice ? 3 : 6); j++)
          if (t < 0.96) droplet(g, x + 22 + j * 27, 84 + ((j * 0.17 + t * 2) % 1) * 45, blue, 3.7);
        tank(g, x, 157, 186, 113, fill / 60, "#32656a");
        for (let n = 0; n < 3; n++) {
          const xx = x + 36 + n * 55;
          tree(g, xx, 157, 0.64);
          g.path(
            [
              [xx, 157],
              [xx - 8, 181],
              [xx - 14, 202],
            ],
            gold,
            1.3,
          );
          g.path(
            [
              [xx - 8, 181],
              [xx + 5, 197],
            ],
            gold,
            1.3,
          );
        }
        const overflow = Math.max(0, old + rain - 60);
        if (overflow > 0)
          for (let z = 0; z < 4; z++)
            droplet(g, x + 36 + z * 39, 283 + ((z * 0.21 + t * 3) % 1) * 24, teal, 4);
        label(g, x + 94, 341, "Depoda " + fmt(fill) + " mm", paper);
        label(g, x + 94, 371, "Derine " + fmt(overflow) + " mm", muted, 17);
      }
    },
    {
      label: "Yağış yüksekliği",
      options: ["30 mm", "15 mm"],
      results: [
        "Başlangıçta 15 mm içeren depo 45 mm’ye çıkar. 45 mm içeren depo dolar ve 15 mm su derine geçer.",
        "İki depoda 30 ve 60 mm su kalır. İkincisi tam dolarken derine sızıntı başlamaz.",
      ],
      captions: [
        [],
        [
          null,
          "Yağış 15 mm ekler. Başlangıçta nemli toprak dolma sınırına kadar gelir.",
          "Kök bölgesinde 30 ve 60 mm su tutulur. Bu olayda iki sütunun altında da damla görülmez.",
        ],
      ],
    },
  );
  add(
    "gecirimsiz-yuzey-ve-akis",
    "Meydanı kaplayınca yağmur nereye gider?",
    "Yağış aynı kalırken meydanın kaplı kısmını genişlet. Depodaki mavi bölüm taşlardan, yeşil bölüm açık zeminden gelen suyu gösteriyor.",
    [
      [
        "Bir yağış tabakası ser",
        "1.000 m² meydana düşen 20 mm yağışın hacmi 20 m³. Kareler eş alanlı zemin parçalarını temsil eder.",
      ],
      [
        "Zemini kapla",
        "Taş döşeli yüzeye düşen suyun %90’ı kolektöre ulaşıyor. Bu oran sıkışmış toprakta %40, bitkili zeminde %20. Her yüzeyin payını ayrı ayrı izle.",
      ],
      [
        "İki açık zemini dene",
        "Yarı yarıya bölünmüş meydanda her yüzeye 10 m³ su düşer. Kaplama 9 m³ su gönderir. Açık zemin için seçtiğin katsayıya göre bu miktara 4 ya da 2 m³ eklenir.",
      ],
    ],
    (g, t) => {
      const s = g.choice === 1 ? 0.2 : 0.4,
        cover = 0.5 * ease(t),
        x = 100;
      for (let i = 0; i < 10; i++)
        for (let j = 0; j < 4; j++) {
          const xx = x + i * 38 + j * 13,
            yy = 167 + j * 24;
          const q = clamp(cover * 10 - i);
          shape(
            g,
            [
              [xx, yy],
              [xx + 36, yy],
              [xx + 48, yy + 21],
              [xx + 12, yy + 21],
            ],
            s === 0.2 ? leaf : earth,
            edge,
            1,
          );
          if (q > 0)
            shape(
              g,
              [
                [xx, yy],
                [xx + 36 * q, yy],
                [xx + 36 * q + 12, yy + 21],
                [xx + 12, yy + 21],
              ],
              "#63808a",
              edge,
              1,
            );
          if (q < 0.1 && s === 0.2 && (i + j) % 3 === 0) tree(g, xx + 19, yy + 12, 0.35);
        }
      cloud(g, 278, 84);
      for (let i = 0; i < 10; i++) droplet(g, 128 + i * 35, 94 + ((t * 2 + i * 0.14) % 1) * 55, blue, 3);
      const paved = 20 * cover * 0.9;
      const open = 20 * (1 - cover) * s;
      const flow = paved + open;
      arrow(g, 514, 244, 566, 244, teal);
      // İki yüzeyin katkısını tek bir 20 m³ ölçeğinde üst üste göster.
      tank(g, 587, 125, 105, 154, flow / 20);
      const level = 277 - 7.5 * paved;
      g.rect(589, level, 101, paved * 7.5, blue);
      g.rect(589, level - open * 7.5, 101, open * 7.5, teal);
      label(g, 635, 64, "Taş · " + fmt(paved) + " m³", blue, 19);
      label(g, 635, 96, "Açık zemin · " + fmt(open) + " m³", teal, 19);
      label(g, 640, 321, fmt(flow) + " m³", teal, 26);
      label(g, 277, 332, "Kaplama %" + fmt(cover * 100), paper, 22);
    },
    {
      label: "Açık zemin",
      options: ["Sıkışmış toprak", "Bitkili zemin"],
      results: [
        "Taş döşeli kesimden 9 m³, sıkışmış topraktan 4 m³ gelir. Toplam akış 13 m³ olur.",
        "Taşlardan yine 9 m³ gelir. Bitkili zemin 2 m³ daha ekler. Kolektörde toplam 11 m³ birikir.",
      ],
    },
  );
  add(
    "cati-sarnici-ve-tasma",
    "Çatıdan taşma ağzına",
    "İki çatının oluklarından eşit hacimde su akar. Sarnıçlardan hangisinin taşma borusuna önce su göndereceğini gözle.",
    [
      [
        "Başlangıç seviyesine bak",
        "Her iki sarnıç 2.000 litre alır. Soldaki boş, sağdaki 1.200 litre doludur.",
      ],
      [
        "Oluktaki akışı biriktir",
        "100 m² çatı ve 0,8 toplama oranı her milimetrede 80 litre verir. 10 mm yağış sağdaki sarnıcı doldurur.",
      ],
      [
        "Taşanı takip et",
        "20 mm yağışta her çatıdan 1.600 litre gelir. Sağda bunun 800 litresi taşar, solda bütün su sarnıçta kalır.",
      ],
    ],
    (g, t) => {
      const rain = (g.choice ? 10 : 20) * ease(t);
      for (let i = 0; i < 2; i++) {
        const x = 56 + i * 382,
          vol = rain * 80 + (i ? 1200 : 0),
          over = Math.max(0, vol - 2000);
        shape(
          g,
          [
            [x, 139],
            [x + 70, 92],
            [x + 136, 139],
          ],
          "#75584c",
          gold,
        );
        box(g, x + 15, 141, 101, 99, stone);
        g.path(
          [
            [x + 130, 140],
            [x + 151, 140],
            [x + 151, 169],
            [x + 167, 169],
          ],
          muted,
          5,
        );
        tank(g, x + 168, 153, 101, 115, Math.min(1, vol / 2000));
        for (let j = 0; j < (g.choice ? 3 : 6); j++)
          if (t < 0.96) droplet(g, x + 18 + j * 21, 50 + ((t * 110 + j * 11) % 41), blue, 3);
        g.path(
          [
            [x + 270, 160],
            [x + 294, 160],
            [x + 294, 218],
          ],
          muted,
          3,
        );
        if (over > 0)
          for (let j = 0; j < 3; j++) droplet(g, x + 294, 228 + ((t * 77 + j * 12) % 37), teal, 4);
        label(g, x + 151, 317, fmt(Math.min(2000, vol)) + " L depoda", paper);
        label(g, x + 151, 350, fmt(over) + " L taşma", i ? gold : muted, 18);
      }
    },
    {
      label: "Çatıya düşen yağış",
      options: ["20 mm", "10 mm"],
      results: [
        "Çatıdan 1.600 L gelir. Başlangıçta 1.200 L içeren sarnıçtan 800 L taşar.",
        "Çatıdan 800 L gelir. Boş sarnıç 800 L tutar, öteki tam 2.000 L’ye ulaşır.",
      ],
      captions: [
        [],
        [
          null,
          "Çatının her milimetrede topladığı 80 L su, 10 mm yağışta 800 L eder.",
          "Sağdaki sarnıç tam dolar. İki sarnıcın taşma borusu da kuru kalır.",
        ],
      ],
    },
  );
  add(
    "golde-suyun-kalis-suresi",
    "Gölün ilk suyunun izi",
    "Turkuaz noktalar gözleme başladığın gün gölde bulunan suyu, gri noktalar sonradan gelen suyu gösteriyor. Aynı gün sayısında hangi gölde daha çok turkuaz nokta kalıyor?",
    [
      [
        "Başlangıcı renklendir",
        "Her gölde 100 nokta var. Bir turkuaz nokta ilk suyun yaklaşık yüzde birini temsil ediyor. Alt şerit, ilk suyun kalan payını daha hassas gösteriyor.",
      ],
      [
        "Karışmayı izle",
        "Her çıkışta etiketli ve etiketsiz su birlikte ayrılır. Kısa kalış süreli gölde etiket daha hızlı seyrelir.",
      ],
      [
        "Son gündeki payı karşılaştır",
        "Geçen süreyi ortalama kalış süresine böl. İki gölde de bir kalış süresi sonunda ilk suyun yaklaşık %36,8’i kalır. On gün sonunda solda iki, sağda bir kalış süresi geçmiştir.",
      ],
    ],
    (g, t) => {
      const day = (g.choice ? 5 : 10) * t;
      label(g, 400, 97, fmt(day) + " gün", paper, 19);
      for (let j = 0; j < 2; j++) {
        const x = 215 + 370 * j,
          tau = j ? 10 : 5,
          rem = Math.exp(-day / tau);
        label(g, x, 54, "Kalış süresi " + tau + " gün", paper);
        ell(g, x, 201, 123, 78, "#233e55", blue);
        for (let i = 0; i < 100; i++) {
          // Her yüzdeyi gölün ayrı bir noktasına dağıt. Seyrelme merkezle sınırlı kalmasın.
          const rank = (i * 37) % 100;
          const ang = i * 2.39996 + day / tau * 0.56,
            r = Math.sqrt((i + 0.5) / 100);
          dot(
            g,
            x + 114 * r * Math.cos(ang),
            201 + 68 * r * Math.sin(ang),
            3,
            (rank + 0.5) / 100 < rem ? teal : "#587184",
          );
        }
        arrow(g, x - 158, 181, x - 124, 190, blue);
        arrow(g, x + 118, 217, x + 154, 229, teal);
        g.rect(x - 123, 302, 246, 11, edge);
        g.rect(x - 123, 302, 246 * rem, 11, teal);
        const marker = x - 123 + 246 / Math.E;
        g.line(marker, 297, marker, 318, gold, 3);
        label(g, x, 344, "İlk sudan kalan · %" + fmt(rem * 100), teal, 20);
      }
      label(g, 400, 383, "Sarı çizgi · bir kalış süresi sonundaki pay", gold, 17);
    },
    {
      label: "İzleme süresi",
      options: ["10 gün", "5 gün"],
      results: [
        "On gün sonra ilk suyun kısa kalış süreli gölde yaklaşık %13,5’i, ötekinde %36,8’i kalır.",
        "Beş gün sonra ilk suyun kısa kalış süreli gölde yaklaşık %36,8’i, ötekinde %60,7’si kalır.",
      ],
      captions: [
        [],
        [
          null,
          "Beş günlük gözlem boyunca ilk suyun payını turkuaz noktalardan oku.",
          "Beş gün, soldaki gölün bir kalış süresi, sağdakinin yarım kalış süresidir.",
        ],
      ],
    },
  );
  add(
    "karin-su-esdegeri",
    "Eşit yükseklikte iki kar sütununu erit",
    "Aynı kar kalınlığı farklı miktarda su barındırabilir. Kristaller arasındaki boşlukla altta toplanan suyun yüksekliğini eşleştir.",
    [
      ["Kar sütunlarını ölç", "İki alan da 1 m². Seyrek karın yoğunluğu 100, sıkı karınki 300 kg/m³."],
      [
        "Kristalleri erit",
        "Kar tabakaları eridikçe kütleleri su olarak altta kalır. Aynı anda eriyen eş hacim sıkı tarafta üç kat su verir.",
      ],
      [
        "Suyun yüksekliğini oku",
        "20 cm kar solda 20 mm, sağda 60 mm suya karşılık gelir. Her iki durumda da suyun alanı aynıdır.",
      ],
    ],
    (g, t) => {
      const u = ease(t),
        depth = g.choice ? 0.5 : 1;
      for (let j = 0; j < 2; j++) {
        const x = 127 + j * 355,
          h = 150 * depth * (1 - u),
          wh = (j ? 45 : 15) * depth * u;
        box(g, x, 95, 180, 162, ink, muted);
        if (wh > 0) g.rect(x + 2, 255 - wh, 176, wh, water);
        if (h > 0) {
          g.rect(x + 2, 255 - wh - h, 176, h, "#4e6b79");
          g.ctx.save();
          g.ctx.beginPath();
          g.ctx.rect(x + 2, 255 - wh - h, 176, h);
          g.ctx.clip();
          const n = j ? 108 : 36;
          for (let i = 0; i < n; i++) {
            const xx = x + 7 + ((i * 47) % 169),
              yy = 253 - wh - ((i * 31) % 148);
            g.line(xx - 3, yy, xx + 3, yy, paper, 1.4);
            g.line(xx, yy - 4, xx, yy + 4, paper, 1.4);
          }
          g.ctx.restore();
        }
        label(g, x + 90, 304, j ? "Sıkı kar" : "Seyrek kar", paper);
        label(g, x + 90, 346, fmt((j ? 60 : 20) * depth * u) + " mm su", teal, 24);
      }
    },
    {
      label: "Başlangıçtaki kar kalınlığı",
      options: ["20 cm", "10 cm"],
      results: [
        "Seyrek kardan 20 mm, sıkı kardan 60 mm su çıkar.",
        "Kar tabakası yarıya inince aynı yoğunluklarda 10 ve 30 mm su çıkar.",
      ],
      captions: [
        [],
        [
          "İki sütunun kalınlığı 10 cm, yoğunlukları 100 ve 300 kg/m³.",
          null,
          "Sıkı kar üç kat su verir. Toplanan su yükseklikleri 10 ve 30 mm’dir.",
        ],
      ],
    },
  );
  add(
    "havza-su-butcesi",
    "Ayın sonunda depoda ne kalır?",
    "Havzadaki suyun yüksekliğini sağdaki depodan oku. Kesikli beyaz çizgi ayın başındaki 20 mm’yi gösteriyor. Ay sonunda su bu çizginin neresinde kalacak?",
    [
      [
        "Aylık girdiyi topla",
        "70 mm yağışı depoya ekle. Bütün miktarları, suyu havzanın tamamına eşit yaysaydın ulaşacağı yükseklikle gösteriyoruz.",
      ],
      [
        "Çıkışları izle",
        "Akarsu 25 mm götürür. Buharlaşma ve terleme için seçilen 35 veya 55 mm de havzadan ayrılır.",
      ],
      [
        "Depo değişimini hesapla",
        "Göstergedeki düzey ile kesikli çizgi arasındaki farkı oku. Çizginin üstündeki 10 mm birikme, altındaki 10 mm ise önceden depolanmış sudan harcama anlamına gelir.",
      ],
    ],
    (g, t) => {
      const et = g.choice === 1 ? 55 : 35,
        inflow = 70 * part(t, 0, 0.36),
        out = 25 * part(t, 0.3, 0.65),
        vap = et * part(t, 0.52, 1);
      cloud(g, 188, 73, 1.3);
      shape(
        g,
        [
          [60, 173],
          [182, 251],
          [300, 222],
          [379, 242],
          [474, 161],
          [542, 225],
          [542, 302],
          [60, 302],
        ],
        earth,
        muted,
      );
      tree(g, 345, 230);
      tree(g, 393, 226, 0.75);
      g.path(
        [
          [71, 178],
          [184, 254],
          [304, 226],
          [380, 246],
        ],
        blue,
        4,
      );
      arrow(g, 177, 116, 177, 187, blue);
      if (inflow < 70) droplet(g, 157, 108 + inflow, blue, 6);
      if (out > 0 && out < 25) droplet(g, 278 + 277 * out / 25, 244 + 24 * out / 25, teal, 6);
      if (vap > 0 && vap < et) dot(g, 390 + 42 * vap / et, 211 - 101 * vap / et, 6, gold);
      arrow(g, 390, 211, 432, 110, gold);
      arrow(g, 278, 244, 555, 268, teal);
      const change = inflow - out - vap;
      const base = 275 - 162 * 0.2;
      tank(g, 593, 111, 93, 166, (20 + change) / 100);
      label(g, 642, 62, "Depodaki su", muted, 19);
      label(g, 642, 91, fmt(20 + change) + " mm", teal, 22);
      g.ctx.save();
      g.ctx.setLineDash([7, 5]);
      g.line(577, base, 699, base, paper, 2);
      g.ctx.restore();
      label(g, 735, base + 6, "20 mm", paper, 16);
      if (Math.abs(change) > 1) arrow(g, 562, base, 562, base - 1.62 * change, change > 0 ? teal : rose, 6);
      label(g, 166, 350, "Yağış " + fmt(inflow) + " mm", blue, 18);
      label(g, 353, 350, "ET " + fmt(vap) + " mm", gold, 18);
      label(g, 518, 350, "Akış " + fmt(out) + " mm", teal, 18);
      label(g, 643, 316, "Değişim " + (change > 0 ? "+" : "") + fmt(change) + " mm", change < 0 ? rose : paper, 20);
    },
    {
      label: "Aylık buharlaşma ve terleme",
      options: ["35 mm", "55 mm"],
      results: [
        "70 − 25 − 35 = +10 mm. Başlangıçta 20 mm vardı. Ay sonunda depoda 30 mm su kalır.",
        "70 − 25 − 55 = −10 mm. Başlangıçtaki 20 mm’nin 10 mm’si kullanılır. Ay sonunda hâlâ 10 mm su vardır.",
      ],
    },
  );
  add(
    "darcy-yuku-ve-egim",
    "İki gözlem borusu arasında",
    "Soldaki su düzeyini yükselt. İki düzeyi birleştiren kesikli doğru ile gözenekli katmandaki okları birlikte izle. Daha iletken zeminde akışın yönü de değişiyor mu?",
    [
      [
        "Eşit yükleri kur",
        "Başta borularda su aynı seviyededir. Yüz metre boyunca hidrolik yük farkı yoktur.",
      ],
      [
        "Soldaki yükü artır",
        "Soldaki su yükseldikçe kesikli doğrunun eğimi artar. Akış sağa doğru başlar. Sarı çizgi iki seviye arasındaki yük farkını gösterir.",
      ],
      [
        "Zemini değiştir",
        "Düzey farkı 10 m’ye ulaştığında eğim 10 / 100 = 0,1 olur. İletkenliği 10 m² kesit alanıyla ve bu eğimle çarp. Hangi zeminde bir günde daha çok su geçiyor?",
      ],
    ],
    (g, t) => {
      const u = ease(t),
        K = g.choice === 1 ? 4 : 1;
      box(g, 98, 188, 597, 98, earth, edge);
      for (let i = 0; i < 77; i++)
        ell(g, 110 + ((i * 79) % 565), 200 + ((i * 37) % 70), 5 + (i % 4), 3, stone);
      for (let j = 0; j < 2; j++) {
        const x = 189 + 413 * j,
          lev = j ? 154 : 154 - 80 * u;
        box(g, x, 59, 27, 196, ink, muted);
        g.rect(x + 2, lev, 23, 253 - lev, water);
        g.line(x + 2, lev, x + 24, lev, teal, 3);
      }
      g.ctx.setLineDash([5, 7]);
      g.line(216, 154 - 80 * u, 602, 154, teal, 2);
      g.ctx.setLineDash([]);
      g.line(163, 154, 163, 154 - 80 * u, gold, 4);
      for (const h of [154, 154 - 80 * u]) g.line(153, h, 173, h, gold, 3);
      label(g, 405, 55, "İletkenlik · " + K + " m/gün", paper, 21);
      if (u > 0) {
        arrow(g, 228, 234, 228 + 354 * u, 234, teal, 13);
        // Hareketin hızı, debiyle aynı oranda değişir.
        const offset = 190 * K * (t ** 3 - 0.5 * t ** 4);
        for (let i = 0; i < 8; i++) {
          const x = 228 + ((i * 87 + offset) % 344);
          const y = i % 2 ? 210 : 261;
          arrow(g, x, y, x + 16 * u, y, blue, 6);
        }
      }
      label(g, 402, 372, "Eğim · " + fmt(10 * u) + " m / 100 m", gold, 18);
      label(
        g,
        400,
        332,
        "Yük farkı " + fmt(10 * u) + " m     ·     Debi " + fmt(K * u) + " m³/gün",
        paper,
        22,
      );
    },
    {
      label: "Katmanın iletkenliği",
      options: ["1 m/gün", "4 m/gün"],
      results: [
        "Borular arasındaki yük farkı 10 metreye ulaşınca su sağa akar. Debi 1 m³/gündür.",
        "Aynı yük farkında su yine sağa akar. İletkenlik dört katına çıktığı için debi 4 m³/güne ulaşır.",
      ],
    },
  );
  add(
    "bitki-katsayisi-ve-su-talebi",
    "Aynı gökyüzü altında iki parsel",
    "İki parsel de aynı güneşi görüyor. Referans yüzeyin günlük su kaybını seç. İki parselde okların ne kadar uzadığını ve hesaplanan su gereksinimini karşılaştır.",
    [
      [
        "Aynı havayı paylaş",
        "İyi sulanan örnek parsellerde bitki katsayıları seyrek örtü için 0,5, sık örtü için 1,1 alınır.",
      ],
      [
        "Referansı yükselt",
        "Referans değeri her parselin katsayısıyla çarp. 5 mm/gün değerine ulaşınca seyrek örtü için hesabın 5 × 0,5, sık örtü için 5 × 1,1 olur.",
      ],
      [
        "İki gereksinimi karşılaştır",
        "Son durumda seyrek örtü 2,5 mm/gün, sık örtü 5,5 mm/gün ister. Oklar hesaplanan akının yönünü gösterir.",
      ],
    ],
    (g, t) => {
      const u = ease(t) * (g.choice ? 0.6 : 1);
      sun(g, 400, 68, 18);
      label(g, 400, 133, "Referans", muted, 18);
      label(g, 400, 163, fmt(5 * u) + " mm/gün", paper, 20);
      label(g, 400, 318, "Fark", muted, 17);
      label(g, 400, 350, fmt(3 * u), paper, 22);
      for (let j = 0; j < 2; j++) {
        const x = 68 + j * 380;
        iso(g, x, 273, 234, 68, 25, "#42654d", earth, stone);
        for (let i = 0; i < (j ? 12 : 4); i++) {
          const xx = x + 24 + (i % 6) * 33 + (i > 5 ? 14 : 0),
            yy = 247 - (i > 5 ? 17 : 0);
          tree(g, xx, yy, j ? 0.88 : 0.59);
        }
        label(g, x + 126, 62, "Katsayı × " + (j ? "1,1" : "0,5"), j ? teal : gold);
        for (let i = 0; i < 3 && u > 0; i++) {
          const xx = x + 42 + i * 70;
          arrow(g, xx, 174, xx, 174 - u * (j ? 77 : 35), j ? teal : gold, 6);
        }
        label(g, x + 126, 332, j ? "Sık örtü" : "Seyrek örtü", paper);
        label(g, x + 126, 367, fmt((j ? 5.5 : 2.5) * u) + " mm/gün", j ? teal : gold);
      }
    },
    {
      label: "Referans su tüketimi",
      options: ["5 mm/gün", "3 mm/gün"],
      results: [
        "Katsayıları 0,5 ve 1,1 olan örtüler için günlük gereksinim 2,5 ve 5,5 mm olur. Sık örtü günde 3 mm daha fazla su ister.",
        "Aynı örtülerde referans değer 3 mm/güne inince gereksinim 1,5 ve 3,3 mm’ye düşer. Aradaki fark günde 1,8 mm olur.",
      ],
      captions: [
        [],
        [
          "Referans yüzey bir günde 3 mm su kaybediyor. İki parseldeki hava koşulları aynı.",
          "3 mm/gün değerini seyrek örtü için 0,5 ile, sık örtü için 1,1 ile çarp.",
          "Gereksinim, 3 mm ile örtü katsayısının çarpımıdır. Okların uzunluğu 1,5 ve 3,3 mm/günü gösterir.",
        ],
      ],
    },
  );
  add(
    "akiferde-ozgul-verim",
    "Aynı düşüşte farklı hacim boşalır",
    "Serbest su tablasının alçalmasını kesitte izle. Seviye aynı miktarda inse de yerçekimiyle ayrılan su zemine bağlıdır.",
    [
      [
        "Aynı alanı karşılaştır",
        "Her iki akifer 1.000 m² alan kaplar. İşaretli başlangıç çizgileri aynı kottadır.",
      ],
      [
        "Su tablasını düşür",
        "Taralı hacim, su tablasının geçtiği bölgedir. Bu hacmin yalnız bir bölümü yerçekimiyle boşalan suya dönüşür.",
      ],
      [
        "Çıkışı iki kapta topla",
        "Özgül verimler 0,10 ve 0,25 ise aynı 1.000 m³ zemin hacminden sırasıyla 100 ve 250 m³ su ayrılır.",
      ],
    ],
    (g, t) => {
      const u = ease(t) * (g.choice ? 0.5 : 1);
      for (let j = 0; j < 2; j++) {
        const x = 72 + 379 * j,
          yy = 138 + 65 * u;
        box(g, x, 95, 202, 169, earth, edge);
        g.rect(x + 2, yy, 198, 262 - yy, water);
        for (let i = 0; i < 43; i++) ell(g, x + 10 + ((i * 57) % 183), 108 + ((i * 31) % 142), 6, 3.5, stone);
        g.line(x, 138, x + 202, 138, muted, 1);
        g.line(x, yy, x + 202, yy, teal, 3);
        arrow(g, x + 201, 235, x + 226, 235, blue);
        tank(g, x + 231, 179, 53, 84, u * (j ? 1 : 0.4));
        label(g, x + 135, 318, "Özgül verim " + (j ? "0,25" : "0,10"), muted, 19);
        label(g, x + 135, 358, fmt(u * (j ? 250 : 100)) + " m³", teal, 26);
      }
    },
    {
      label: "Su tablasındaki düşüş",
      options: ["1 m", "0,5 m"],
      results: [
        "1.000 m² alanda bir metrelik düşüş, iki zeminden 100 ve 250 m³ su verir.",
        "Yarım metrelik düşüşte boşalan su 50 ve 125 m³ olur. İki hacmin oranı yine 2,5’tir.",
      ],
      captions: [
        [],
        [
          null,
          "Su tablasını yarım metre aşağı indir. Etkilenen zemin hacmi 500 m³ olur.",
          "500 m³ zeminin özgül verimle çarpımı solda 50, sağda 125 m³ su verir.",
        ],
      ],
    },
  );
  add(
    "sefer-araligi-ve-bekleme",
    "Son yolcu ne kadar bekledi, ortalama ne çıktı?",
    "Yolcunun durağa geliş anını soldan sağa kaydır. Çizgi, o anda gelen yolcunun bekleyeceği süreyi gösteriyor. Sağdaki ortalama ise yirmi dakikanın bütün olası geliş anlarını hesaba katıyor.",
    [
      ["Yirmi dakikalık bir pencere aç", "Düzenli hatta araçlar 0, 10 ve 20. dakikalarda durağa uğrar."],
      [
        "Aynı sayıda seferi kaydır",
        "Alt hatta ortadaki araç 5. dakikada gelir. Geriye 15 dakika kaldığından yolcunun uzun aralığa denk gelme olasılığı 15 / 20’dir.",
      ],
      [
        "Beklenen süreyi tart",
        "Rastgele gelişte her aralığın ortalama beklemesi kendi uzunluğunun yarısıdır. Süreyle ağırlıklandırılmış ortalama düzenlide 5, düzensizde 6,25 dakikadır.",
      ],
    ],
    (g, t) => {
      const x = (m) => 70 + 24 * m;
      for (let j = 0; j < 2; j++) {
        const y = 100 + 170 * j,
          middle = j ? (g.choice ? 8 : 5) : 10,
          stops = [0, middle, 20],
          minute = 20 * t;
        label(
          g,
          308,
          y - 52,
          j ? middle + " ve " + (20 - middle) + " dakikalık aralıklar" : "10 ve 10 dakikalık aralıklar",
          j ? gold : teal,
          20,
        );
        const mean = (middle ** 2 + (20 - middle) ** 2) / 40;
        const col = j ? gold : teal;
        box(g, 604, y - 45, 157, 113, ink);
        label(g, 682, y - 10, "Ortalama", muted, 18);
        label(g, 682, y + 31, fmt(mean) + " dk", col, 24);
        g.rect(615, y + 45, mean * 20, 6, col);
        g.line(x(0), y + 12, x(20), y + 12, edge, 4);
        stops.forEach((s) => bus(g, x(s) - 18, y, 36, j ? gold : teal));
        const next = stops.find((s) => s >= minute) ?? 20;
        g.line(x(minute), y + 34, x(next), y + 34, j ? gold : teal, 4);
        person(g, x(minute), y + 29, paper, 0.72);
        label(g, 310, y + 72, "Bu yolcunun bekleme süresi · " + fmt(next - minute) + " dk", paper, 18);
      }
    },
    {
      label: "Düzensiz hatta sefer aralıkları",
      options: ["5 ve 15 dk", "8 ve 12 dk"],
      results: [
        "Rastgele gelen yolcu düzenli hatta ortalama 5, düzensiz hatta 6,25 dakika bekler.",
        "Aralıklar yaklaşınca düzensiz hattın ortalama beklemesi 5,2 dakikaya iner. Düzenli hattınki 5 dakikadır.",
      ],
      captions: [
        [],
        [
          "Yirmi dakikada üst hatta iki eşit aralık, alt hatta 8 ve 12 dakikalık aralıklar vardır.",
          "Alt hatta ortadaki araç 8. dakikada gelir. Sonraki 12 dakikalık aralığa denk gelme olasılığı 12 / 20’dir.",
          "Alt hatta ortalama bekleme (8² + 12²) / 40 = 5,2 dakikadır. Uzun aralığa rastlama olasılığı daha yüksektir.",
        ],
      ],
    },
  );
  add(
    "aktarma-penceresi-ve-esgudum",
    "İki peron ve kaçan bir dakika",
    "Bir yolcuyu besleme hattından ikinci perona götür. Kalkış saati ile iki dakikalık yürüyüşün sonu yan yana görünür.",
    [
      ["Terminalde in", "Örnekte yolcu 3. dakikada ilk perona iner. İkinci perona varışı 5. dakikadır."],
      [
        "Kalkışları karşılaştır",
        "Bir tarifenin sonraki aracı 12. dakikada, diğerinin aracı 6. dakikada kalkar. Her iki hat da 12 dakikada bir çalışır.",
      ],
      [
        "Beklemeyi ölç",
        "Yürüyüşten sonra birinci tarifede 7, ikinci tarifede 1 dakika beklenir. Yürüyüş bu bekleme sürelerine dahil değildir.",
      ],
    ],
    (g, t) => {
      const minute = 3 + 9 * t,
        P = part(minute, 3, 5);
      bus(g, 78, 169, 79, blue);
      g.line(67, 186, 727, 186, edge, 7);
      for (let j = 0; j < 10; j++) g.line(189 + j * 27, 187, 199 + j * 27, 187, paper, 2);
      person(g, mix(165, 474, P), 178, gold, 1.23);
      const dep = g.choice === 1 ? 6 : 12;
      bus(g, 490 + 174 * part(minute, dep, dep + 2), 168, 85, teal);
      label(g, 151, 238, "İniş · 3 dk", muted, 18);
      label(g, 481, 238, "İkinci peron · 5 dk", muted, 18);
      label(g, 400, 313, "Saat " + fmt(minute) + " dk", paper, 26);
      label(g, 400, 350, "Kalkış " + dep + ". dakikada", teal, 20);
    },
    {
      label: "İkinci hattın tarifesi",
      options: ["0, 12, 24…", "6, 18, 30…"],
      results: [
        "Yolcu ikinci perona 5. dakikada varır. 12. dakikadaki kalkışa kadar 7 dakika bekler.",
        "Yolcu yine 5. dakikada perondadır. Araç 6. dakikada kalktığı için bekleme 1 dakikaya iner.",
      ],
    },
  );
  add(
    "durak-araligi-ve-erisim-suresi",
    "Bir durağı kaldırınca kimin yolu uzar?",
    "Duraklar arasındaki mesafeyi artır. Evlerden en yakın durağa giden çizgilerin yönü nasıl değişiyor? Üstteki işaret iki durağın tam ortasında oturan birini gösteriyor.",
    [
      ["Evleri koridora diz", "Çizimdeki evler örnek konumlardır. Ortalama için evlerin yol boyunca her noktada eşit olasılıkla bulunabileceğini varsay. En uzak konum, iki durağın tam ortasıdır."],
      [
        "Durakları seyrekleştir",
        "Durak aralığı 300 metreden 600 metreye çıkar. Yolcunun ortalama yürüyüş uzaklığı aralığın dörtte biridir.",
      ],
      [
        "İki süreyi oku",
        "600 m aralık ve 75 m/dk yürüme hızıyla ortalama yürüyüş 2 dakikadır. Altı kilometrede modelin on duruşu toplam 4 dakika ekler.",
      ],
    ],
    (g, t) => {
      const s = 300 + (g.choice ? 150 : 300) * ease(t),
        px = 650 / 1800,
        stops = [];
      for (let z = 0; z <= 2400; z += s) stops.push(z);
      const mid = 70 + s * px / 2;
      g.line(70, 64, 70 + s * px, 64, edge, 3);
      g.line(70, 64, mid, 64, gold, 5);
      for (const x of [70, mid, 70 + s * px]) g.line(x, 58, x, 71, gold, 2);
      person(g, mid, 48, gold, 1.15);
      label(g, 534, 59, "En uzun yürüyüş · " + fmt(s / 2) + " m", gold, 21);
      g.line(68, 207, 731, 207, edge, 8);
      for (let i = 0; i < 19; i++) {
        const d = 100 * i,
          x = 70 + d * px,
          near = stops.reduce((n, q) => (Math.abs(q - d) < Math.abs(n - d) ? q : n), 0);
        box(g, x - 8, 102, 16, 17, stone);
        shape(
          g,
          [
            [x - 12, 102],
            [x, 91],
            [x + 12, 102],
          ],
          rose,
          rose,
        );
        g.path(
          [
            [x, 124],
            [x, 152],
            [Math.min(737, 70 + near * px), 186],
          ],
          edge,
          1.5,
        );
      }
      stops
        .filter((z) => z <= 1800)
        .forEach((z) => {
          const xx = 70 + z * px;
          g.line(xx, 173, xx, 206, teal, 3);
          box(g, xx - 8, 164, 16, 12, teal);
        });
      bus(g, 91 + 505 * t, 241, 60, gold);
      label(g, 400, 310, "Durak aralığı " + fmt(s) + " m", paper, 22);
      label(g, 400, 352, "Ortalama · " + fmt(s / 4) + " m ÷ 75 m/dk = " + fmt(s / 300) + " dk", teal, 22);
    },
    {
      label: "Son durak aralığı",
      options: ["600 m", "450 m"],
      results: [
        "600 m aralık ortalama 150 m, yani 2 dakika yürüyüş gerektirir.",
        "450 m aralıkta ortalama 112,5 m yürünür. Dakikada 75 metreyle bu yol 1,5 dakika sürer.",
      ],
      captions: [
        [],
        [
          null,
          "Durak aralığı 300 metreden 450 metreye çıkar. Evlerin en yakın durağa giden yolları yeniden çizilir.",
          "450 metrelik aralıkta ortalama yürüyüş, aralığın dörtte biri olan 112,5 metredir.",
        ],
      ],
    },
  );
  add(
    "kapida-binis-ve-durus",
    "Son yolcunun saati",
    "Kronometre kapılar açılmaya başlarken çalışıyor. Durakta bekleyen 24 kişiden ilk 12’si bindiğinde saati oku.",
    [
      ["Açılış", "Kapıların açılması iki saniye sürer. Sonra her açık kapıdan iki saniyede bir kişi geçer. Sarı işaretler durakta bekleyenleri gösteriyor."],
      ["Yarı yol", "Yolcuların yarısı içeride. İki sıranın birlikte ilerleyip ilerlemediğini pencerelerdeki yolculardan ve alttaki sayaçtan kontrol et."],
      ["Kapanış", "24. yolcu bindiği anda üstteki saat 50 saniyeyi gösterir. Kalkış için iki saniye daha gerekir. Şeridin iki ucundaki mavi parçalar açılmayı ve kapanmayı gösterir."],
    ],
    (g, t) => {
      const doors = g.choice + 1, duration = 48 / doors + 4, sec = t * duration;
      const progress = Math.min(24 / doors, Math.max(0, (sec - 2) / 2));
      const count = Math.floor(progress + 1e-8), inBus = count * doors;
      const shutter = clamp(Math.min(sec / 2, (duration - sec) / 2));
      const positions = doors === 1 ? [614] : [614, 186];
      const state = sec < 2 ? "Kapı açılıyor" : inBus < 24 ? "Biniş" : t < 1 ? "Kapı kapanıyor" : "Kalkış";
      g.text(53, 42, state, 24, muted);
      label(g, 400, 42, inBus + " / 24 yolcu", paper, 27);
      g.text(747, 42, sec.toFixed(1).replace(".", ",") + " sn", 26, gold, "right");
      // Otobüsün tek parça cam şeridinde her kapı için on iki ayrı koltuk.
      const shell = g.ctx.createLinearGradient(0, 70, 0, 175);
      shell.addColorStop(0, "#7de1cb");
      shell.addColorStop(0.8, "#348d90");
      shell.addColorStop(1, "#1e5260");
      shape(g, [[69, 69],[705, 69],[731, 88],[744, 153],[736, 172],[55, 172],[55, 88]], shell, teal);
      g.rect(66, 81, 646, 58, ink);
      g.line(60, 153, 734, 153, paper, 4);
      g.line(59, 136, 59, 149, rose, 6);
      g.line(736, 136, 738, 148, gold, 6);
      for (const x of [113, 682]) {
        dot(g, x, 171, 17, ink, muted);
        dot(g, x, 171, 7, muted);
      }
      for (let i = 0; i < 24; i++) {
        const x = 235 + i * 14.3;
        if (i < inBus) person(g, x, 115, teal, 1.24);
        else g.rect(x - 4, 122, 8, 3, edge);
      }
      g.line(54, 195, 746, 195, edge, 2);
      for (let j = 0; j < doors; j++) {
        const dx = positions[j];
        g.rect(dx - 24, 80, 48, 92, ink, paper, 1.5);
        for (const sign of [-1, 1]) {
          const x = dx + sign * 23;
          g.rect(x, 81, -sign * 23 * (1 - shutter), 90, "#326479");
          g.line(x, 163, x - sign * 23 * (1 - shutter), 163, teal, 3);
        }
        const waiting = 24 / doors - count, front = doors === 1 ? dx : dx + 116;
        g.ctx.save();
        g.ctx.lineCap = "butt";
        for (let i = 0; i < waiting; i++) {
          const x = front - 24 * i + (i ? 24 * ease(clamp(progress - count)) : 0);
          const phase = i === 0 ? ease(clamp(progress - count)) : 0;
          person(g, mix(x, dx, phase), mix(241, 134, phase), gold, 1.52);
        }
        g.ctx.restore();
        label(g, doors === 1 ? 400 : dx, 292, (j ? "Arka" : "Ön") + " · " + waiting + " kişi kaldı", gold, 21);
      }
      // Aynı zaman ölçeği iki koşulda da 52 saniyeye kadar uzanır.
      const X = s => 62 + 13 * s;
      g.line(X(0), 327, X(52), 327, edge, 12);
      for (const [a, b, col] of [[0, 2, blue],[2, duration - 2, teal],[duration - 2, duration, blue]]) {
        if (sec > a) g.rect(X(a), 319, X(Math.min(sec, b)) - X(a), 16, col);
      }
      for (const s of [0, 14, 28, 40, 52]) {
        g.line(X(s), 341, X(s), 350, muted);
        label(g, X(s), 377, s + " sn", s === duration && t === 1 ? paper : muted, 19);
      }
      dot(g, X(sec), 327, 9, paper, ink);
    },
    {
      label: "Binişe açık kapı",
      options: ["Bir kapı", "İki kapı"],
      results: [
        "26. saniyede 12 kişi içeride. Son yolcu 50. saniyede bindi. Açılış, biniş ve kapanış birlikte 2 + 48 + 2 = 52 saniye sürdü.",
        "14. saniyede altışar kişi bindi. Son iki yolcu 26. saniyede eşikten geçti. Kapılar 28. saniyede kapandı.",
      ],
      captions: [[], [null, null, "İki kapı aynı anda çalıştı. 12 çiftin geçişi 24 saniye sürdü. İki uçtaki mavi parçalarla birlikte saat 28 saniyede durdu."]],
    },
  );
  add(
    "bisiklet-erisim-izi",
    "Aynı yol, farklı uzaklık",
    "İki bisiklet aynı hızda gidiyor. Renkli yolu kıvrımlarıyla izle. Başlangıçtan bitişe uzanan kesikli çizgiyle karşılaştır.",
    [
      ["Sayaçları sıfırla", "Her iki bisiklet de dakikada 200 metre gidiyor. Yolların çizim ölçeği aynı. Alttaki yolun dönüşleri daha keskin."],
      ["Dördüncü dönüş", "Sürüşün tam yarısında iki bisiklet de düz çizginin üstüne dönüyor. İki sayacın eşit olduğunu kontrol et. Başlangıçtan ne kadar uzaklaştılar?"],
      ["Uçları birleştir", "Aynı 2.000 metreyi 1,2 ve 1,6’ya böl. Kesikli çizgiler yaklaşık 1.667 metre ve 1.250 metre. Bu iki örnek rota, her yönde aynı uzaklığa erişebileceğimiz anlamına gelir mi?"],
    ],
    (g, t) => {
      const minutes = g.choice ? 5 : 10, distance = minutes * 200;
      const x0 = 65;
      for (let j = 0; j < 2; j++) {
        const k = j ? 1.6 : 1.2, col = j ? gold : teal, y0 = 164 + 162 * j;
        // Sekiz eşit eğik parça. Yatay izdüşüm her parçada yolun tam 1/k katı.
        const side = distance * 0.34 / 8, dx = side / k, dy = Math.sqrt(side * side - dx * dx);
        const pts = Array.from({ length: 9 }, (_, n) => [x0 + n * dx, y0 - (n % 2) * dy]);
        g.text(x0, y0 - 115, "Katsayı " + fmt(k), 22, col);
        const pieces = Math.min(7, Math.floor(8 * t)), u = 8 * t - pieces;
        const [a, b] = pts[pieces], [c, d] = pts[pieces + 1], x = mix(a, c, u), y = mix(b, d, u);
        const direct = Math.hypot(x - x0, y0 - y) / 0.34;
        g.text(740, y0 - 115, "Kuş uçuşu " + Math.round(direct).toLocaleString("tr-TR") + " m", 23, paper, "right");
        for (let m = 0; m < 16; m++) {
          const left = x0 + m * 43;
          g.rect(left, y0 - 97, 35, 87, m % 3 ? "#172e39" : "#1b353f");
          g.line(left, y0 - 55, left + 36, y0 - 55, ink, 6);
        }
        g.path(pts, ink, 13);
        g.path(pts, edge, 5);
        g.path([...pts.slice(0, pieces + 1), [x, y]], col, 6);
        g.ctx.setLineDash([6, 6]);
        g.line(x0, y0 + 10, x, y + 10, paper, 2.5);
        g.ctx.setLineDash([]);
        dot(g, x0, y0, 6, col);
        g.line(pts[8][0], y0, pts[8][0], y0 - 27, muted, 2);
        g.rect(pts[8][0], y0 - 28, 19, 11, col);
        const ctx = g.ctx;
        ctx.save();
        ctx.translate(x, y);
        const turn = Math.atan2(d - b, c - a);
        const entering = pieces === 0 ? 1 : ease(part(u, 0, 0.13));
        const leaving = pieces === 7 ? 0 : ease(part(u, 0.87, 1));
        ctx.rotate(turn * (entering - leaving));
        for (const s of [-12, 12]) dot(g, s, -9, 8, ink, paper);
        g.path([[-12,-9],[0,-9],[8,-23],[-4,-23],[-12,-9]], col, 3);
        g.line(-4, -23, 0, -9, col, 3);
        g.line(12, -9, 7, -29, paper, 2);
        g.line(-7, -25, -1, -25, paper, 3);
        ctx.restore();
      }
      label(g, 400, 380, fmt(t * minutes) + " dk  ·  İki sayaç da " + Math.round(distance * t).toLocaleString("tr-TR") + " m", paper, 23);
    },
    {
      label: "Sürüş süresi",
      options: ["10 dakika", "5 dakika"],
      results: [
        "İki sayaç da 2.000 metreye ulaştı. Başlangıca düz uzaklık ilk rotada yaklaşık 1.667 metre, ikinci rotada 1.250 metre.",
        "İki bisiklet de 1.000 metre gitti. Düz uzaklıklar yaklaşık 833 ve 625 metre. Alt rotada 375 metrelik fark var.",
      ],
      captions: [[], [null, null, "Beş dakikada 1.000 metre yol aldın. Kesikli çizgilerin boyları yaklaşık 833 ve 625 metre. Alttaki parkurda daha fazla yolu yanlara doğru gittin."]],
    },
  );
  add(
    "kaldirimda-kesintisiz-genislik",
    "İki engel aynı kesitte mi?",
    "Kaldırıma yukarıdan bak. Ağaç saksısı sabit kalırken panoyu ileri taşı. İki engelin karşılıklı durduğu bölümün genişliğini, geçidin en dar yeriyle birlikte izle.",
    [
      [
        "Dört metreyi bölüş",
        "Ağaç saksısı bir kenardan 0,8 m, pano öbür kenardan 1,2 m yer kaplar. Karşılıklı durdukları kesitte 4 − 0,8 − 1,2 = 2 m kalır.",
      ],
      [
        "Panoyu ileri kaydır",
        "Taralı alan iki engelin karşı karşıya geldiği bölümdür. Bu bölüm kısalsa bile ortak kesitteki açıklık değişmez.",
      ],
      [
        "En dar geçişi bul",
        "İzler ayrılınca saksı yanında 3,2 m, pano yanında 2,8 m boşluk vardır. Sürekli yolun en dar genişliği 2,8 metredir.",
      ],
    ],
    (g, t) => {
      const x = 287 + (g.choice ? 45 : 243) * ease(t);
      box(g, 80, 77, 650, 217, "#344953", muted);
      for (let i = 1; i < 13; i++) g.line(80 + 50 * i, 80, 80 + 50 * i, 292, edge, 1);
      box(g, 287, 78, 79, 43, earth, gold);
      tree(g, 326, 115, 0.62);
      box(g, x, 229, 79, 65, "#78564c", rose);
      label(g, 327, 54, "Ağaç saksısı · 0,8 m", gold, 19);
      label(g, x + 39, 320, "Pano · 1,2 m", rose, 18);
      const overlap = x < 366,
        mx = overlap ? Math.min(364, (366 + x) / 2) : x + 39,
        top = overlap ? 122 : 80;
      if (overlap) {
        g.rect(x, top, 366 - x, 229 - top, "#f5978245");
        for (let i = 0; i < 6; i++) g.line(x, top + 14 + i * 16, 366, top + 14 + i * 16, rose, 1);
      } else {
        arrow(g, 326, 121, 326, 291, muted);
        arrow(g, 326, 291, 326, 121, muted);
        label(g, 270, 212, "3,2 m", paper, 18);
      }
      arrow(g, mx, 229, mx, top, teal);
      arrow(g, mx, top, mx, 229, teal);
      label(g, 400, 367, overlap ? "4 − 0,8 − 1,2 = 2 m" : "En dar geçiş · 4 − 1,2 = 2,8 m", teal, 23);
    },
    {
      label: "Panonun son konumu",
      options: ["Ağacın ilerisinde", "Ağaçla kısmen karşılıklı"],
      results: [
        "Pano ağaç hizasını geçince iki engelin enleri ayrı kesitlere düşer. En dar geçiş 2,8 m olur.",
        "Pano ile ağaç bazı kesitlerde karşılıklı kalır. En dar geçiş 2 m’dir.",
      ],
      captions: [
        [],
        [
          null,
          "Panoyu biraz ileri kaydır. İki engelin kaldırım boyunca kapladığı aralıklar hâlâ kesişiyor.",
          "İkisinin karşılıklı durduğu kesitte kalan açıklık 2 metredir.",
        ],
      ],
    },
  );
  add(
    "meydanda-golgeli-oturma",
    "Gölge hangi saatte işe yarar?",
    "Gölge 11.00’de on koltuğu birden örtüyor. İki saat sonra kalkıyor. Sayacın hangi iki koşul bir araya gelince ilerlediğini bul.",
    [
      ["İki saat çizelgesi", "Üst şerit koltukların dolu olduğu zamanı, alt şerit gölgeyi gösterir. Dikey çizginin ikisine birden değdiği saatleri ara."],
      ["Yarım saatlik iz", "Bir saat boyunca dolu ve gölgede kalan on koltuk, on koltuk-saat eder. Ortak geçen süreyi alttaki şeritten izle."],
      ["Biriken süre", "Koltuklar 12.00’de boşaldı. Gölge 13.00’e kadar sürse de son bir saatte kullanım artmadı. Toplam on koltuk-saat."],
    ],
    (g, t) => {
      const start = g.choice ? 13 : 10, end = start + 2;
      const minutes = Math.round(t * 300), hour = 10 + minutes / 60;
      const occupied = hour >= start && hour < end, shade = hour >= 11 && hour < 13;
      const from = Math.max(11, start), until = Math.min(13, end, hour);
      const amount = Math.max(0, until - from) * 10;
      const X = h => 184 + (h - 10) * 111;
      const sky = g.ctx.createLinearGradient(0, 0, 0, 200);
      sky.addColorStop(0, "#122c44");
      sky.addColorStop(1, "#33657a");
      g.rect(36, 18, 728, 181, sky);
      const sunX = 108 + 580 * t, sunY = 82 - 27 * Math.sin(Math.PI * t);
      for (const r of [33, 25, 16]) dot(g, sunX, sunY, r, r === 16 ? gold : "#fcd47020");
      for (let i = 0; i < 14; i++) {
        const h = 12 + (i * 23) % 31;
        g.rect(36 + i * 52, 144 - h, 49, h, "#224352");
      }
      g.rect(36, 144, 728, 55, earth);
      if (shade) {
        shape(g, [[58, 96], [704, 96], [746, 191], [97, 191]], "#132d42cf", teal, 1.5);
        g.line(58, 96, 704, 96, teal, 6);
      }
      for (let i = 0; i < 10; i++) {
        const x = 116 + i * 63;
        g.rect(x - 23, 158, 46, 7, paper);
        for (const u of [-16,16]) g.rect(x + u - 2, 165, 4, 15, muted);
        if (occupied) {
          const col = shade ? teal : gold;
          dot(g, x - 5, 123, 8, col);
          g.line(x - 5, 136, x - 5, 153, col, 10);
          g.path([[x - 5, 153],[x + 10, 153],[x + 10, 176],[x + 16, 176]], col, 5);
        }
      }
      label(g, 400, 226, Math.floor(hour) + "." + String(minutes % 60).padStart(2, "0") + (occupied ? "  ·  10 dolu" : "  ·  10 boş") + (shade ? "  ·  Gölgede" : "  ·  Güneşte"), paper, 23);
      for (let h = 10; h <= 15; h++) {
        label(g, X(h), 262, String(h), muted, 19);
        g.line(X(h), 270, X(h), 339, edge, 1.5);
      }
      for (const [title, a, b, y, col] of [["Oturma", start, end, 282, gold],["Gölge", 11, 13, 322, teal]]) {
        g.text(55, y + 7, title, 22, col);
        g.rect(X(a), y - 9, X(b) - X(a), 18, col + "35", col, 1.6);
        if (hour > a) g.rect(X(a), y - 9, X(Math.min(b, hour)) - X(a), 18, col);
      }
      if (amount > 0) g.rect(X(from), 292, X(until) - X(from), 20, paper);
      g.line(X(hour), 268, X(hour), 340, paper, 3);
      dot(g, X(hour), 340, 4, paper);
      label(g, 400, 380, "Gölgeli kullanım  ·  " + fmt(amount) + " koltuk-saat", paper, 25);
    },
    {
      label: "Meydan kullanımı",
      options: ["Sabah 10–12", "Öğleden sonra 13–15"],
      results: [
        "Gölge 11.00’de geldi. 12.00’ye kadar on koltuğun tamamı doluydu. Bir saatte 10 koltuk-saat birikti.",
        "Gölge tam grup geldiği anda, 13.00’te çekildi. Şeritlerin ortak bir süresi yok. Sayaç sıfırda kaldı.",
      ],
      captions: [[], [null, "Gölge varken kaç koltuk dolu? İki şeridin uçlarının aynı saate denk gelmesiyle üst üste gelmesi arasında ne fark var?", "Gölge 13.00’te biterken grup geldi. Dolu koltuklar güneşte kaldı. Gölgeli kullanım sıfır koltuk-saat."]],
    },
  );
  add(
    "emsal-ve-taban-oturumu",
    "Yükselen binanın ayak izi",
    "İki katlı bir binaya yeni katlar ekle. Her yeni katın alanını alttaki katlardan alırsan bahçeye ne kadar yer kalır?",
    [
      [
        "Parseli çiz",
        "İki parsel de 1.000 m². Örnek toplam kat alanları 1.200 ve 1.800 m² olduğundan emsalleri 1,2 ve 1,8.",
      ],
      [
        "Katları ayır",
        "İki kattan altı kata geçerken aynı toplam alanı her yeni kat sayısına eşit paylaştır. Zemindeki kare taban küçülür.",
      ],
      [
        "Binanın taban izini ölç",
        "Son durumda tabanlar 200 ve 300 m² kaplar. Kat alanlarının toplamı her binada başlangıçtaki değerini korur.",
      ],
    ],
    (g, t) => {
      const stage = (g.choice ? 2 : 4) * part(t, 0.05, 0.93);
      const n = 2 + Math.floor(stage);
      const share = ease(stage % 1);
      for (let j = 0; j < 2; j++) {
        const x = 77 + j * 385,
          area = (j ? 1800 : 1200) / (n + share),
          w = Math.sqrt(area / 1000) * 160;
        iso(g, x, 273, 160, 160, 6, "#36534e", stone, ink);
        // Üst kat büyürken bütün katların alanı n·A + pay·A sabit kalır.
        for (let k = 0; k < n || (k === n && share > 0); k++) {
          const side = k === n ? w * Math.sqrt(share) : w;
          const bx = x + (160 - side) * 0.83;
          const by = 267 - (160 - side) * 0.2 - k * 20;
          iso(g, bx, by, side, side, 18, j ? "#bb9b6c" : "#75b5ac", j ? "#8b6d50" : "#447e77", stone);
          if (side > 35) g.line(bx + 6, by - 6, bx + side - 5, by - 6, muted, 1);
        }
        label(g, x + 132, 55, share > 0 ? (n + 1) + ". kat ekleniyor" : n + " eş kat", paper, 20);
        label(g, x + 132, 326, "Taban " + fmt(area) + " m²", j ? gold : teal, 21);
        label(g, x + 132, 358, "Toplam " + (j ? "1.800" : "1.200") + " m²", muted, 18);
      }
    },
    {
      label: "Bina yüksekliği",
      options: ["6 kat", "4 kat"],
      results: [
        "6 katta 1.200 ve 1.800 m² toplam alan için tabanlar sırasıyla 200 ve 300 m² olur.",
        "4 katta aynı toplam alanlar için 300 ve 450 m² taban gerekir.",
      ],
      captions: [
        [],
        [
          null,
          "Her yeni kat, aynı toplam alanı daha küçük bir tabana dağıtır.",
          "Dört eş kat için taban alanları 1.200 / 4 = 300 ve 1.800 / 4 = 450 m² olur.",
        ],
      ],
    },
  );
  add(
    "yaya-gecidinde-dolambac",
    "Karşı kapı neden uzaklaştı?",
    "Karşılıklı iki kapı yerinde kalır. Yaya geçidini yana kaydırınca yürüyüşe katılan iki yatay parçayı izle.",
    [
      ["Kapıları hizala", "Kaldırımlar arasında 20 metre vardır. Başlangıçta geçit kapıların tam önündedir."],
      [
        "Geçidi yana al",
        "İlk kaldırımda geçide kadar yana yürü, sokağı geç, karşı kaldırımda aynı miktar geri dön.",
      ],
      [
        "Ek yolu say",
        "Geçit 30 m yana taşındığında yol 30 + 20 + 30 = 80 m olur. Kuş uçuşu uzaklık hâlâ 20 metredir.",
      ],
    ],
    (g, t) => {
      const x = 236 + (g.choice ? 78 : 234) * ease(t),
        y1 = 121,
        y2 = 277;
      box(g, 70, 133, 654, 133, stone, edge);
      for (let i = 0; i < 12; i++) g.line(79 + i * 56, 199, 102 + i * 56, 199, muted, 2);
      for (let i = 0; i < 7; i++) box(g, x - 17, 144 + i * 17, 34, 7, paper, paper);
      box(g, 223, 72, 27, 37, earth, gold);
      box(g, 223, 287, 27, 37, earth, gold);
      g.path(
        [
          [236, y1],
          [x, y1],
          [x, y2],
          [236, y2],
        ],
        teal,
        4,
      );
      person(g, 236, 116, gold, 0.84);
      label(g, 400, 365, "Yürünen yol " + fmt(20 + (g.choice ? 20 : 60) * ease(t)) + " m", teal, 24);
    },
    {
      label: "Geçidin hedef hizasına uzaklığı",
      options: ["30 m", "10 m"],
      results: [
        "Doğrudan 20 m olan yol, iki yandaki 30’ar metreyle 80 m’ye çıkar.",
        "Geçit yalnız 10 m ötede olunca iki kaldırım boyunca toplam 20 m eklenir. Yaya 40 m yürür.",
      ],
      captions: [
        [],
        [
          null,
          "Geçit hedefin hizasından 10 metre uzaklaşır. Yeşil iz, gidilip dönülen iki kaldırım parçasını gösterir.",
          "10 m gidiş, 20 m karşıya geçiş ve 10 m dönüş toplam 40 metredir.",
        ],
      ],
    },
  );
  add(
    "yolcu-kilometre-ve-yolculuk",
    "Kaç kişi, yolun ne kadarında?",
    "İkinci kilometrede sarı noktalar araçtan iniyor. Turkuaz noktalar yoluna devam ediyor. Otobüs yol aldıkça iki kesitin toplam yolcu-kilometreye katkısını karşılaştır.",
    [
      [
        "Otuz kişiyi bindir",
        "İlk iki kilometrede 30 yolcunun tamamı araçtadır. İlk kesit tek başına 60 yolcu-km üretir.",
      ],
      [
        "İnenleri ayır",
        "İkinci kilometrede 20 kişi iner, 10 kişi araçta kalır. Bundan sonra gidilen her kilometre toplama 10 yolcu-kilometre ekler.",
      ],
      [
        "İkinci izi ekle",
        "Kalan 10 yolcu dörder kilometre daha gider. İlk kesitteki 60 yolcu-km’ye 40 eklenir. Herkesin üç kilometre gittiği bir hatta toplam 30 × 3 = 90 yolcu-km olurdu.",
      ],
    ],
    (g, t) => {
      const aboard = g.choice ? 20 : 10,
        d = 6 * t,
        X = (v) => 96 + v * 101;
      g.line(X(0), 182, X(6), 182, edge, 8);
      for (const s of [0, 2, 6]) {
        dot(g, X(s), 182, 7, gold);
        label(g, X(s), 226, s + " km", muted, 18);
      }
      bus(g, X(d) - 39, 171, 77, teal);
      for (let j = 0; j < 30; j++) {
        const x =
            j < aboard
              ? X(d) - 35 + (j % 5) * 15
              : d < 2
                ? X(d) - 35 + (j % 5) * 15
                : X(2) - 46 + ((j - aboard) % 10) * 10,
          y =
            j < aboard
              ? 104 - Math.floor(j / 5) * 13
              : d < 2
                ? 92 - Math.floor(j / 5) * 12
                : 262 + Math.floor((j - aboard) / 10) * 13;
        dot(g, x, y, 3.4, j < aboard ? teal : gold);
      }
      const first = 30 * Math.min(2, d);
      const last = aboard * Math.max(0, d - 2);
      // İki bölümün katkısını 140 yolcu-km’lik ortak ölçekte biriktir.
      g.rect(120, 299, 560, 12, edge);
      g.rect(120, 299, 4 * first, 12, blue);
      g.rect(120 + 4 * first, 299, 4 * last, 12, teal);
      label(g, 214, 345, "İlk 2 km · " + fmt(first), blue, 19);
      label(g, 588, 345, "Son 4 km · " + fmt(last), teal, 19);
      label(g, 400, 383, "Toplam " + fmt(first + last) + " yolcu-km", paper, 22);
    },
    {
      label: "İkinci bölümde kalan yolcu",
      options: ["10 kişi", "20 kişi"],
      results: [
        "30 kişi ilk 2 km’yi, 10 kişi sonraki 4 km’yi gider. Toplam 100 yolcu-km olur.",
        "20 kişi sonraki 4 kilometreyi de gidince 60 yolcu-km’ye 80 daha eklenir. Toplam 140 yolcu-km olur. Otobüse yine 30 kişi binmiştir.",
      ],
      captions: [
        [],
        [
          null,
          "İkinci kilometrede on yolcu iner, yirmi yolcu otobüste kalır.",
          "İlk kesimde 30 × 2, ikincide 20 × 4 yolcu-km üretilir. Toplam 140 yolcu-km’dir.",
        ],
      ],
    },
  );
  add(
    "yuk-sure-egrisi",
    "Bir günün saatlerini güçlerine göre diz",
    "Atölyedeki her saat bir enerji dilimidir. Saatleri en güçlüden en zayıfa dizerken toplam alanın korunmasını izle.",
    [
      [
        "Saat kartlarını aç",
        "Altı kart 12 kW, sekizi 6 kW, onu 2 kW gücü temsil eder. Her kartın genişliği bir saattir.",
      ],
      [
        "Kartları sırala",
        "Yüksek kartlar sola, düşük kartlar sağa kayar. Böylece her gücün kaç saat sürdüğü yan yana görünür.",
      ],
      [
        "Alanı topla",
        "Altı kez 12, sekiz kez 6 ve on kez 2 kWh toplam 140 kWh eder. Sıralama günün saatlerini değiştirir ama toplamı korur.",
      ],
    ],
    (g, t) => {
      const vals = [12, 6, 2, 2, 6, 12, 2, 6, 2, 12, 6, 2, 2, 6, 12, 2, 6, 2, 12, 6, 2, 12, 6, 2].map((v) =>
          g.choice && v === 12 ? 10 : v,
        ),
        order = vals.map((v, i) => ({ v, i })).sort((q, r) => r.v - q.v || q.i - r.i),
        u = ease(part(t, 0.12, 0.83));
      vals.forEach((v, i) => {
        const pos = order.findIndex((q) => q.i === i),
          x = 66 + mix(i, pos, u) * 28,
          y = 276 - v * 13 - Math.sin(Math.PI * u) * (i % 4) * 7;
        box(g, x, y, 24, v * 13, v > 6 ? gold : v === 6 ? teal : blue);
        for (let j = 2; j < v; j += 2) g.line(x + 2, y + j * 13, x + 22, y + j * 13, edge, 1);
      });
      label(g, 400, 60, "24 saatlik atölye günü", paper, 24);
      label(
        g,
        400,
        341,
        "6 saat × " + (g.choice ? 10 : 12) + " kW    +    8 saat × 6 kW    +    10 saat × 2 kW",
        muted,
        20,
      );
    },
    {
      label: "En yüksek saatlik yük",
      options: ["12 kW", "10 kW"],
      results: [
        "Altı yoğun saatin katkısı 72 kWh, günün toplamı 140 kWh’dir.",
        "Altı yoğun saatin yükü 10 kW’a inince katkısı 60 kWh olur. Günlük toplam 128 kWh’ye iner.",
      ],
      captions: [
        [],
        [
          "Yükün en yüksek olduğu altı saatte 10 kW çekilir. Diğer saatlerin yükü sabittir.",
          null,
          "Altı saat 10, sekiz saat 6 ve on saat 2 kW tüketimle toplam 128 kWh bulunur.",
        ],
      ],
    },
  );
  add(
    "kapasite-faktoru-ve-tam-yuk-saati",
    "Yarım dolu saatler nereye gitti?",
    "Üsttekiyle alttaki tesis aynı anda çalışmaya başlıyor ve birlikte duruyor. Bir kutu, tam güçte bir saatlik üretimi gösteriyor.",
    [
      ["Saati izle", "İki tesisin de anma gücü 2 MW. Üstte her saat bir kutu doluyor. Altta güç 1 MW olunca bir saatte ne kadar doluyor?"],
      ["Sayaçları oku", "Şimdi ikisi de durdu. Her iki sırada da sekiz kutuya renk geldi. Peki iki sayacın gösterdiği enerji neden farklı?"],
      ["Yarımları birleştir", "İki yarım kutuyu üst üste koy. Altta dört tam kutu elde ettin. Günün 24 kutusundan dördü, yaklaşık %16,7 eder."],
    ],
    (g, t) => {
      const hours = g.choice ? 12 : 8,
        elapsed = hours * part(t, 0, 0.45),
        center = (i) => 56 + 30 * i,
        x = center(elapsed) - 15;
      label(g, 194, 36, "1 tam kutu = 2 MWh", paper, 22);
      label(g, 603, 36, "Çalışma süresi  " + fmt(elapsed) + " saat", paper, 22);
      for (const i of [0, 6, 12, 18, 24]) {
        const u = center(i) - 15;
        g.line(u, 80, u, 234, edge, 1);
        label(g, u, 71, i, muted, 19);
      }
      for (const [row, y, color] of [[0, 87, teal], [1, 178, gold]]) {
        for (let i = 0; i < 24; i++) {
          const start = center(i) - 13;
          box(g, start, y, 26, 46, i < hours ? "#294550" : ink, edge);
          g.line(start + 3, y + 23, start + 23, y + 23, edge, 1);
          if (i >= hours) continue;
          const fill = Math.min(1, Math.max(0, elapsed - i));
          if (!fill) continue;
          const pair = Math.floor(i / 2);
          const slide = row ? ease(part(t, 0.59 + pair * 0.041, 0.79 + pair * 0.041)) : 0;
          // İkinci yarım, ilk yarımın üstünden geçip onun üzerine oturur.
          const dx = mix(start, center(pair) - 13, slide),
            height = fill * (row ? 20 : 41),
            dy = y + 43 - height - (i % 2) * 21 * slide - (i % 2 ? 29 : 8) * Math.sin(slide * Math.PI);
          g.rect(dx + 2, dy, 22, height, color);
        }
        label(g, 588, y + 73, (row ? "1 MW" : "2 MW") + "   ·   " + fmt((row ? 1 : 2) * elapsed) + " MWh", color, 22);
      }
      if (t < 0.6) g.line(x, 79, x, 230, paper, 3);
      g.line(40, 276, 760, 276, edge, 1);
      const packed = t > 0.79 + (hours / 2 - 1) * 0.041;
      if (packed) {
        label(g, 400, 320, hours + " tam yük saati   →   " + hours + " / 24   " + (g.choice ? "=" : "≈") + "   %" + fmt(100 * hours / 24), teal, 24);
        label(g, 400, 362, hours / 2 + " tam yük saati   →   " + hours / 2 + " / 24   " + (g.choice ? "=" : "≈") + "   %" + fmt(50 * hours / 24), gold, 24);
      } else {
        label(g, 400, 320, t < 0.45 ? "Her sütun bir saat" : "Üretim durdu. Şimdi enerjiyi say.", paper, 23);
        label(g, 400, 360, "Kaç yarım kutu bir tam yük saati eder?", gold, 22);
      }
    },
    {
      label: "Günlük çalışma süresi",
      options: ["8 saat", "12 saat"],
      results: [
        "İki tesis de 8 saat çalıştı. Üstteki 16 MWh ile 8 tam yük saatine, alttaki 8 MWh ile 4 tam yük saatine ulaştı.",
        "İki tesis de 12 saat çalıştı. Üstteki 24 MWh ile 12 tam yük saatine, alttaki 12 MWh ile 6 tam yük saatine ulaştı.",
      ],
      captions: [[], [
        null,
        "İki tesiste de on iki saat geçti. Aynı sayıda kutuya renk geldiği hâlde sayaçlardan biri neden ötekinin yarısını gösteriyor?",
        "On iki yarım kutu altı tam kutuya sığdı. Bunlar günün 24 kutusunun dörtte biri. Kapasite faktörleri üstte %50, altta %25.",
      ]],
    },
  );
  add(
    "yerinde-elektrik-kullanimi",
    "Gün batınca sayaç yön değiştiriyor",
    "Çatı gün içinde 12 kWh üretiyor. Ev bir günde tam bu kadar elektrik tüketiyor. Pil yoksa iki yönde birden elektrik akabilir mi?",
    [
      ["Çatıyı izle", "Her ışık noktası 1 kWh. Güneşli saatlerde evin kullandığı noktalar içeride kalıyor. Çatıdan çıkan diğer noktalara ne oluyor?"],
      ["Günü kapat", "Gündüz 8 kWh evde kullanıldı, 4 kWh şebekeye aktı. Güneş battığında günlük tüketimin kaç kilovatsaatlik kısmı hâlâ karşılanmayı bekliyor?"],
      ["Yönü tersine çevir", "Gece şebekeden 4 kWh alındı. İki sayaç arasındaki fark sıfır, ama sayaçların ikisi de ilerledi."],
    ],
    (g, t) => {
      const local = g.choice ? 4 : 8,
        traded = 12 - local,
        night = ease(part(t, 0.48, 0.65)),
        ctx = g.ctx;
      const sky = ctx.createLinearGradient(0, 0, 0, 245);
      sky.addColorStop(0, "#143344");
      sky.addColorStop(1, "#54747c");
      g.rect(20, 15, 760, 233, sky);
      ctx.save();
      ctx.globalAlpha = 1 - night;
      sun(g, 344 + t * 164, 60 + 156 * night, 19);
      ctx.globalAlpha = night;
      g.rect(20, 15, 760, 233, "#121f38");
      dot(g, 477, 68, 19, paper);
      dot(g, 470, 62, 17, "#121f38");
      for (let k = 0; k < 22; k++) dot(g, 40 + (k * 173) % 720, 28 + (k * 29) % 90, 1.5, muted);
      ctx.restore();
      // Pencerelerde gündüz öz tüketilen enerji, iki sayaçta şebeke alışverişi birikir.
      box(g, 85, 119, 197, 128, "#173141", muted);
      shape(g, [[57, 128], [176, 53], [308, 128]], "#335071", blue);
      shape(g, [[115, 97], [223, 97], [240, 121], [132, 121]], "#325583", blue);
      for (let k = 0; k < 4; k++) {
        const x = 128 + 27 * k;
        g.line(x, 98, x + 14, 120, blue, 2);
      }
      for (const dx of [-1, 1]) {
        g.line(667, 52, 667 + dx * 38, 243, muted, 6);
        g.line(667, 52, 667 + dx * 55, 109, muted, 4);
      }
      for (let k = 0; k < 3; k++) {
        const w = 10 + 7 * k, y = 104 + 45 * k;
        g.line(667 - w, y, 667 + w + 8, y + 45, muted, 2);
        g.line(667 + w, y, 667 - w - 8, y + 45, muted, 2);
      }
      g.line(599, 109, 735, 109, muted, 4);
      g.line(282, 179, 602, 179, muted, 1);
      if (t < 0.48) arrow(g, 394, 145, 488, 145, gold);
      if (t > 0.65) arrow(g, 488, 145, 394, 145, blue);
      label(g, 447, 226, t < 0.5 ? "Gündüz" : t < 0.63 ? "Gün batımı" : "Gece", paper, 23);
      let used = 0, sent = 0, received = 0;
      for (let i = 0; i < 12; i++) {
        const localUse = i < local, k = i - local,
          day = clamp((t - i * 0.027) / 0.16),
          back = clamp((t - 0.63 - 0.23 * k / traded) / 0.16),
          x = 118 + 43 * (i % 4), y = 152 + 35 * Math.floor(i / 4);
        box(g, x - 13, y - 12, 26, 24, ink);
        if (localUse) {
          if (day === 0) continue;
          if (day >= 1) used++;
          dot(g, mix(137 + 27 * (i % 4), x, day), mix(103 + Math.floor(i / 4) * 14, y, day), 8, teal);
        } else {
          if (day >= 1) sent++;
          else if (day > 0) dot(g, ...polylinePoint([[176, 95], [282, 179], [447, 179], [602, 179]], day), 8, gold);
          if (back >= 1) received++;
          if (back > 0) dot(g, ...polylinePoint([[602, 179], [447, 179], [282, 179], [x, y]], back), 8, blue);
        }
      }
      for (const [i, name, n, c] of [[0, "Evde üretip kullandın", used, teal], [1, "Şebekeye verdin", sent, gold], [2, "Şebekeden aldın", received, blue]]) {
        const x = 147 + 253 * i;
        label(g, x, 286, name, paper, 20);
        for (let j = 0; j < 8; j++) dot(g, x - 84 + 24 * j, 318, 8, j < n ? c : ink, j < n ? c : edge);
        label(g, x, 370, n + " kWh", c, 28);
      }
    },
    {
      label: "Gündüze aktarılan tüketim",
      options: ["8 kWh", "4 kWh"],
      results: [
        "Gündüz 8 kWh evde kullanıldı. Şebekeye 4 kWh verildi, gece şebekeden 4 kWh alındı.",
        "Gündüz 4 kWh evde kullanıldı. Şebekeye 8 kWh verildi, gece şebekeden 8 kWh alındı.",
      ],
      captions: [[], [
        null,
        "Ev gündüz 4 kWh kullandı. Kalan 8 kWh şebekeye gitti. Karanlık pencereleri say. Gece kaç birim gerekiyor?",
        "Gece şebekeden 8 kWh alındı. Günlük toplamlar eşit olsa da gündüz üretilen elektriğin yalnızca üçte biri evde kullanıldı.",
      ]],
    },
  );
  add(
    "fotovoltaikte-sicaklik-katsayisi",
    "Aynı ışıkta ısınan iki panel",
    "Hücre sıcaklığı artarken iki termometre birlikte yükseliyor. Her panelin 400 W üzerinden kaybettiği gücü üstteki şeritte aynı ölçekte izle.",
    [
      [
        "25 °C referansını kur",
        "Her iki modül de başlangıçta 400 W verir. Aynı ışık altında yalnız hücre sıcaklığı değişir.",
      ],
      [
        "Hücreleri ısıt",
        "25 °C’den 50 °C’ye çıkarken modüllerden biri derece başına referans gücün yüzde 0,4’ünü, diğeri yüzde 0,3’ünü kaybeder.",
      ],
      [
        "Çıkış uçlarını oku",
        "25 derecelik artış birinci modülü 360 W, ikinciyi 370 W düzeyine getirir. Bu doğrusal örnek seçilen sıcaklık aralığını temsil eder.",
      ],
    ],
    (g, t) => {
      const u = ease(t) * (g.choice ? 0.4 : 1);
      for (let j = 0; j < 2; j++) {
        const x = 86 + 383 * j;
        for (let row = 0; row < 4; row++)
          for (let col = 0; col < 6; col++) {
            const xx = x + col * 28 + row * 9,
              yy = 98 + row * 29;
            shape(
              g,
              [
                [xx, yy],
                [xx + 25, yy],
                [xx + 31, yy + 25],
                [xx + 7, yy + 25],
              ],
              "#315676",
              blue,
              1,
            );
            g.line(xx + 6, yy + 12, xx + 26, yy + 12, edge, 1);
          }
        box(g, x + 210, 110, 13, 112, ink, muted);
        g.rect(x + 212, 218 - 90 * u, 9, 90 * u, rose);
        dot(g, x + 216, 230, 11, rose);
        const loss = (j ? 30 : 40) * u;
        label(g, x + 110, 39, "Güç kaybı · " + fmt(loss) + " W", paper, 20);
        g.rect(x + 10, 55, 200, 11, edge);
        g.rect(x + 10, 55, 5 * loss, 11, j ? gold : teal);
        label(g, x + 110, 275, fmt(25 + 25 * u) + " °C", rose, 18);
        label(g, x + 110, 330, fmt(400 - loss) + " W", j ? gold : teal, 27);
        label(g, x + 110, 363, j ? "−%0,3 / °C" : "−%0,4 / °C", muted, 18);
      }
      label(g, 400, 295, "Güç farkı", muted, 18);
      label(g, 400, 331, fmt(10 * u) + " W", paper, 23);
    },
    {
      label: "Son hücre sıcaklığı",
      options: ["50 °C", "35 °C"],
      results: [
        "Hücreler 25 °C ısınınca güçler 360 ve 370 W’a düşer. Derece başına %0,3 kaybeden sağdaki panel 10 W daha fazla güç verir.",
        "Hücreler 10 °C ısınınca güçler 384 ve 388 W olur. Derece başına %0,3 kaybeden sağdaki panel 4 W daha fazla güç verir.",
      ],
      captions: [
        [],
        [
          null,
          "Hücreleri 25 °C’den 35 °C’ye ısıt. Işınım aynı kalır.",
          "400 W başlangıç gücünde her derece solda 1,6 W, sağda 1,2 W götürür.",
        ],
      ],
    },
  );
  add(
    "ruzgar-hizinin-dagilimi",
    "Yavaş esen sabahı öğleden sonra telafi eder mi?",
    "İlk on iki saati solda, ikinci on iki saati sağda izle. Rüzgârın taşıdığı gücü iki eşit pencereden ölç. Kesikli çizgi sabit 6 m/s hızla esen günü gösteriyor.",
    [
      ["Havayı say", "İki pencere de 1 m². Daha hızlı rüzgâr aynı sürede daha çok hava taşır. Üstelik geçen her kilogramın hareket enerjisi de hızın karesiyle artar."],
      ["Güçleri karşılaştır", "Hız 4’ten 8 m/s’ye çıkınca hava akışının taşıdığı güç sekiz katına çıkıyor. Soldaki eksikle sağdaki fazlayı kesikli çizgiden ölç."],
      ["Ortada buluştur", "İki süre eşit. Şerit uçları aynı yüksekliğe geldiğinde ortalama 172,8 W/m². Sabit rüzgâra göre fazlalık 43,2 W/m²."],
    ],
    (g, t) => {
      const d = g.choice ? 1 : 2, v = [6 - d, 6 + d], power = v.map(s => 0.6 * s ** 3);
      const avg = (power[0] + power[1]) / 2,
        fold = ease(part(t, 0.61, 1)), rise = ease(part(t, 0, 0.4)),
        yFor = p => 289 - p * 0.5, ref = yFor(129.6);
      label(g, 400, 33, "İki yarının ortalama hızı  6 m/s", paper, 23);
      for (let j = 0; j < 2; j++) {
        const x = j ? 461 : 38, c = j ? gold : teal, speed = v[j];
        label(g, x + 151, 73, (j ? "Son 12 saat" : "İlk 12 saat") + "   ·   " + speed + " m/s", c, 23);
        for (let k = 0; k < 32; k++) {
          const xx = x + ((k * 71 + 130 * t * speed) % 277),
            yy = 88 + (k * 13) % 31;
          g.line(xx, yy, xx + speed * 2.6, yy, k % 4 ? edge : c, 2);
        }
        ell(g, x + 145, 103, 7, 22, null, paper);
        const p = mix(power[j], avg, fold);
        const y = yFor(p * rise);
        g.rect(x + 30, y, 242, 289 - y, j ? "#8e663d" : "#207165");
        if (t >= 0.4) {
          const height = yFor(power[j]);
          g.line(x + 29, height, x + 273, height, c, 1.5);
          if (fold > 0 && fold < 1) {
            arrow(g, x + 150, height, x + 150, y, paper, 7);
          }
        }
        g.line(x + 30, y, x + 272, y, c, 4);
        g.line(x, 291, x + 300, 291, muted, 2);
        label(g, x + 151, 324, fmt(power[j]) + " W/m²", c, 23);
      }
      g.ctx.setLineDash([8, 7]);
      for (const x of [38, 461]) g.line(x, ref, x + 300, ref, paper, 2);
      g.ctx.setLineDash([]);
      label(g, 400, ref - 6, "129,6", paper, 23);
      label(g, 400, ref + 20, "W/m²", muted, 19);
      if (t < 0.61) label(g, 400, 375, "Güç yoğunluğu = 0,6 × hız³", paper, 23);
      else label(g, 400, 375, "Ortalama   (" + fmt(power[0]) + " + " + fmt(power[1]) + ") / 2 = " + fmt(avg) + " W/m²", paper, 24);
    },
    {
      label: "Eş süreli rüzgâr hızları",
      options: ["4 ve 8 m/s", "5 ve 7 m/s"],
      results: [
        "Ortalama hız 6 m/s. Rüzgârın ortalama güç yoğunluğu 172,8 W/m². Sabit 6 m/s hızındaki güne göre fark 43,2 W/m².",
        "Ortalama hız yine 6 m/s. Rüzgârın ortalama güç yoğunluğu 140,4 W/m². Sabit 6 m/s hızındaki güne göre fark 10,8 W/m².",
      ],
      captions: [[], [
        null,
        "Rüzgâr hızı 6 m/s’nin iki yanında birer birim değişti. İki şeridin uçları kesikli çizgiye eşit uzaklıkta mı?",
        "Şeritleri eşitleyince 140,4 W/m² elde ediyorsun. Daha dar bir hız aralığında da ortalama, kesikli çizginin üzerinde kaldı.",
      ]],
    },
  );
  add(
    "bolgesel-isida-hat-kaybi",
    "Boru boyunca kaçan ısı",
    "Dağıtım hattını parça parça uzat. Aynı sıcaklık koşullarında her ek metre sürekli bir ısı kaybı getirir.",
    [
      [
        "Gidiş ve dönüşü tanı",
        "Her renk bir dağıtım seçeneğini gösterir. Birim uzunluk katsayıları gidiş ve dönüşün birlikte kaybıdır.",
      ],
      [
        "Hattı uzat",
        "Bir hattın her metresinde 18 W, diğerinde 10 W güç kaybı var. Hat uzadıkça çevreye ısı geçişini gösteren kıvrımlı izleri say.",
      ],
      [
        "Bir günü hesapla",
        "100 metrede anlık kayıplar 1.800 ve 1.000 W’tır. 24 saatlik enerji kaybı sırasıyla 43,2 ve 24 kWh olur.",
      ],
    ],
    (g, t) => {
      const u = ease(t) * (g.choice ? 0.5 : 1),
        x = 145 + 490 * u;
      for (let j = 0; j < 2; j++) {
        const y = 132 + j * 134;
        box(g, 70, y - 23, 70, 47, stone, muted);
        g.line(145, y, x, y, edge, 16);
        g.line(145, y, x, y, j ? teal : rose, 7);
        for (let i = 0; i < 10; i++) {
          const xx = 158 + i * 48;
          if (xx >= x) continue;
          const h = j ? 16 : 30;
          g.path(
            [
              [xx, y - 10],
              [xx - 4, y - 14 - h / 4],
              [xx + 4, y - 14 - (2 * h) / 3],
              [xx, y - 14 - h],
            ],
            j ? teal : rose,
            1.6,
          );
        }
        label(g, 393, y + 48, fmt((j ? 24 : 43.2) * u) + " kWh / gün", paper, 19);
      }
      label(g, 400, 44, "Hat uzunluğu " + fmt(100 * u) + " m", gold, 23);
    },
    {
      label: "Boru hattı uzunluğu",
      options: ["100 m", "50 m"],
      results: [
        "100 metrede iki borunun günlük kayıpları 43,2 ve 24 kWh olur.",
        "Hattı 50 metreye kısaltınca aynı yalıtım ve sıcaklık farkıyla günlük kayıplar 21,6 ve 12 kWh’ye iner.",
      ],
      captions: [
        [],
        [
          null,
          "Hatları 50 metreye kadar uzat. Sıcaklık farkı ve metre başına kayıp sabit kalır.",
          "Yarım uzunluktaki hatlarda günlük kayıplar da yarıya iner.",
        ],
      ],
    },
  );
  add(
    "isi-pompasinda-mevsimsel-performans",
    "Soğuk günlerde elektriğin ne kadarı kullanılır?",
    "Bir mevsimde binaya verilen toplam ısı sabit. İki ev simgesi aynı binanın ılık ve soğuk günlerini gösteriyor. Isının ne kadarını soğuk günlerde verdiğinde elektriğin ne kadarı o günlere düşüyor?",
    [
      [
        "1.200 kWh ısıyı ayır",
        "Soldaki her dolu kutu ılık, sağdaki her dolu kutu soğuk günlerde binaya verilen 100 kWh ısıyı temsil ediyor.",
      ],
      [
        "Isıyı soğuk döneme taşı",
        "Aynı miktar ısıyı sağlamak için soğuk günlerde iki kat elektrik gerekiyor. Ortadaki sütun toplam elektrik tüketiminin soğuk günlere düşen payını gösteriyor.",
      ],
      [
        "Mevsimlik oranı hesapla",
        "Binaya ılık ve soğuk günlerde 600’er kWh ısı verilir. Ilık günlerde 150, soğuk günlerde 300 kWh elektrik harcanır. Mevsimlik oran 1.200 / 450 ≈ 2,67 olur.",
      ],
    ],
    (g, t) => {
      const share = (g.choice ? 0.25 : 0.5) * ease(t),
        mild = 1200 * (1 - share),
        cold = 1200 * share;
      for (let j = 0; j < 2; j++) {
        const x = 89 + 373 * j,
          L = j ? cold : mild,
          col = j ? blue : gold;
        shape(
          g,
          [
            [x, 126],
            [x + 107, 62],
            [x + 214, 126],
          ],
          stone,
          col,
        );
        box(g, x + 17, 127, 181, 123, ink, col);
        for (let i = 0; i < 12; i++) {
          const frac = clamp(L / 100 - i),
            xx = x + 30 + (i % 6) * 26,
            yy = 146 + Math.floor(i / 6) * 35;
          box(g, xx, yy, 20, 23, ink, edge);
          if (frac > 0) g.rect(xx + 1, yy + 22 - 21 * frac, 18, 21 * frac, col);
        }
        label(g, x + 107, 37, j ? "Soğuk günler" : "Ilık günler", col, 19);
        label(g, x + 107, 288, fmt(L) + " kWh ısı", col, 20);
        label(g, x + 107, 321, fmt(L / (j ? 2 : 4)) + " kWh elektrik", muted, 17);
      }
      const total = mild / 4 + cold / 2;
      const fraction = cold / 2 / total;
      label(g, 383, 99, "Elektrik", paper, 18);
      g.rect(362, 120, 42, 129, gold);
      g.rect(362, 249 - 129 * fraction, 42, 129 * fraction, blue);
      label(g, 383, 281, "%" + fmt(fraction * 100), blue, 20);
      label(g, 400, 376, "Mevsimlik oran · 1.200 / " + fmt(total) + " ≈ " + fmt(1200 / total), paper, 21);
    },
    {
      label: "Soğuk dönemin ısı payı",
      options: ["%50", "%25"],
      results: [
        "Soğuk günlerde toplam 450 kWh elektriğin 300 kWh’ı, yani üçte ikisi kullanılır. Binaya verilen ısının ise yarısı o günlere düşer. Mevsimlik oran yaklaşık 2,67’dir.",
        "Soğuk günlerde toplam 375 kWh elektriğin 150 kWh’ı, yani %40’ı kullanılır. Binaya verilen ısının %25’i o günlere düşer. Mevsimlik oran 3,2 olur.",
      ],
      captions: [
        [],
        [
          null,
          "1.200 kWh ısının dörtte birini soğuk, dörtte üçünü ılık döneme ayır.",
          "Ilık dönemin 225 kWh ve soğuk dönemin 150 kWh elektrik tüketimi birlikte 375 kWh eder.",
        ],
      ],
    },
  );
  add(
    "panel-duzleminde-isik-acisi",
    "Panelin ışığa sunduğu açıklık",
    "Paralel ışınlar bir panelin üzerine düşer. Paneli döndürünce ışına dik görünen genişliği izleyerek kosinüs çarpanını gör.",
    [
      [
        "Işına dik başla",
        "Panelin normali ışın doğrultusuyla çakışır. Doğrudan bileşen başlangıçta 800 W/m²’dir.",
      ],
      [
        "Paneli döndür",
        "Açı normal ile ışın arasından ölçülür. Altın parantez panelin ışına dik izdüşümünü taşır.",
      ],
      [
        "Son açıdaki ışınımı oku",
        "Kosinüs 0,5 olduğundan doğrudan bileşen 400 W/m² kalır. Örnekteki 100 W/m² sabit yayılı katkı eklenirse toplam 500 W/m² olur.",
      ],
    ],
    (g, t) => {
      const angle = (Math.PI / (g.choice ? 6 : 3)) * ease(t),
        cx = 478,
        cy = 185,
        ux = Math.sin(angle),
        uy = Math.cos(angle),
        h = 103;
      for (let j = -5; j <= 5; j++) {
        const y = cy + j * 18;
        if (Math.abs(y - cy) > h * uy) continue;
        const end = cx + ((y - cy) * ux) / uy;
        arrow(g, 123, y, end - 7, y, gold, 7);
      }
      g.line(cx - h * ux, cy - h * uy, cx + h * ux, cy + h * uy, blue, 9);
      arrow(g, cx, cy, cx + 71 * uy, cy - 71 * ux, teal);
      g.line(99, cy - h * uy, 99, cy + h * uy, gold, 4);
      for (const d of [-1, 1]) g.line(91, cy + d * h * uy, 107, cy + d * h * uy, gold, 2);
      dot(g, cx, cy, 6, paper);
      label(g, 400, 321, "Normal ile ışın " + fmt((angle * 180) / Math.PI) + "°", muted, 19);
      label(g, 400, 362, fmt(800 * uy) + " W/m² doğrudan ışınım", gold, 24);
    },
    {
      label: "Panel normaliyle ışın arasındaki açı",
      options: ["60°", "30°"],
      results: [
        "60° eğimde panelin ışına sunduğu izdüşüm yarıya iner. Doğrudan ışınım 400 W/m²’dir.",
        "30° eğimde izdüşüm ilk alanın yaklaşık %86,6’sıdır. Panel yaklaşık 693 W/m² doğrudan ışınım alır.",
      ],
      captions: [
        [],
        [
          null,
          "Paneli, normali ışınla 30° yapana kadar döndür.",
          "Gelen 800 W/m², cos 30° ile çarpılınca yaklaşık 693 W/m² olur.",
        ],
      ],
    },
  );
  add(
    "pompajli-depolamada-enerji",
    "Aynı suyu iki ayrı yükseklikten bırak",
    "İki haznenin su yüzeyleri arasındaki ortalama yükseklik farkına düşü denir. 1.000 m³ suyu alt hazneye aktar. Hangi enerjinin ne kadarını elektriğe çevirebildin?",
    [
      ["Düşüyü ölç", "İki kesikli çizgi ortalama su düzeylerini gösteriyor. Hesapta bu farkı sabit alıyoruz. 100 m yukarıdaki suyun her metreküpünde 0,2725 kWh enerji depolanmış."],
      ["Hacmi izle", "Şeritlerin boyu, geçen suyun enerjisini gösteriyor. Türbinle üreteç bunun %80’ini elektriğe çeviriyor. Suyun yarısı geçtiğinde iki şerit kaçar kilovatsaat gösteriyor?"],
      ["İki payı topla", "Elektriğe dönüşen 218 kWh ile aradaki 54,5 kWh farkı topla. Bu toplam, suyu yukarıya pompalamak için çekilen elektriği bulmaya yeter mi?"],
    ],
    (g, t) => {
      const h = g.choice ? 50 : 100, volume = 1000 * t, energy = 2.725 * h * t,
        high = 221 - 1.42 * h, low = 221,
        number = n => n.toLocaleString("tr-TR", { maximumFractionDigits: 3 });
      g.rect(25, 25, 750, 240, "#173442");
      shape(g, [[25, 182], [80, 107], [145, 157], [263, 38], [425, 205], [607, 94], [775, 244], [775, 265], [25, 265]], "#224955", "#224955");
      shape(g, [[25, high + 30], [247, high + 30], [436, 251], [775, 251], [775, 266], [25, 266]], earth);
      // Kesikli çizgiler iki ortalama düzeyi gösterir. Hacim aktarılırken düzeyler zıt yönde kayar.
      for (const [x, y, fill] of [[62, high, 1 - t], [554, low, t]]) {
        tank(g, x, y - 19, 160, 49, (20 + 16 * fill) / 45);
      }
      const path = [[222, high + 14], [256, high + 14], [424, low + 11], [552, low + 11]];
      g.path(path, muted, 13);
      g.path(path, water, 9);
      for (let i = 0; i < 9; i++) {
        const [x, y] = polylinePoint(path, (3 * t + i / 9) % 1);
        dot(g, x, y, 3, teal);
      }
      dot(g, 470, 232, 30, ink, muted);
      for (let i = 0; i < 7; i++) {
        const a = t * 18 + i * 2 * Math.PI / 7;
        const spoke = (r, b) => [470 + r * Math.cos(b), 232 + r * Math.sin(b)];
        shape(g, [spoke(4, a), spoke(21, a), spoke(23, a + 0.42)], teal, teal);
      }
      dot(g, 470, 232, 6, paper);
      for (const [x, y] of [[62, high], [714, low]]) {
        g.ctx.setLineDash([6, 6]);
        g.line(x, y, 365, y, paper, 1.5);
        g.ctx.setLineDash([]);
      }
      arrow(g, 365, high + 1, 365, low - 1, gold);
      arrow(g, 365, low - 1, 365, high + 1, gold);
      label(g, 421, (high + low) / 2 + 7, h + " m", gold, 23);
      label(g, 595, 62, "Başlangıçta  " + number(2.725 * h) + " kWh", paper, 21);
      label(g, 143, high - 29, "Kalan " + fmt(1000 - volume) + " m³", paper, 21);
      label(g, 636, low - 29, "Geçen " + fmt(volume) + " m³", paper, 21);
      // Aynı ölçekte iki pay, uzunlukları toplamı suyla taşınan enerjiye eşit.
      const width = 700 * energy / 272.5;
      box(g, 50, 285, 700, 22, ink);
      g.rect(50, 285, width * 0.8, 22, teal);
      g.rect(50 + width * 0.8, 285, width * 0.2, 22, gold);
      label(g, 215, 341, "Elektrik  ·  %80", muted, 20);
      label(g, 215, 377, number(energy * 0.8) + " kWh", teal, 25);
      label(g, 575, 341, "Kayıp  ·  %20", muted, 20);
      label(g, 575, 377, number(energy * 0.2) + " kWh", gold, 25);
    },
    {
      label: "Rezervuarlar arası düşü",
      options: ["100 m", "50 m"],
      results: [
        "100 m yükseklik farkında suyun 272,5 kWh enerjisinden 218 kWh elektrik elde edildi. Aradaki fark 54,5 kWh.",
        "50 m yükseklik farkında suyun 136,25 kWh enerjisinden 109 kWh elektrik elde edildi. Aradaki fark 27,25 kWh.",
      ],
      captions: [[], [
        "İki su düzeyini ayıran ok 50 m. Bir metreküp suyu bu yükseklikten indirince 0,13625 kWh enerji açığa çıkıyor.",
        null,
        "Yükseklik farkı yarıya inince alınan elektrik de kayıp da yarıya indi. İki payın birbirine oranı değişti mi?",
      ]],
    },
  );
  add(
    "bekleme-gucu-ve-yillik-tuketim",
    "Küçük bekleme ışığının takvimdeki izi",
    "İki aygıtın önündeki ışık aynı görünebilir. Bekleme gücünü gün gün bir sayaçta biriktirip farkını gör.",
    [
      [
        "Günlük süreyi sabitle",
        "Her aygıt günde 20 saat beklemede. Güçleri 4 W ve 0,5 W olduğunda bir günlük enerji 80 ve 10 Wh olur.",
      ],
      [
        "Takvimi ilerlet",
        "Her takvim noktası bir günü temsil eder. Sabit güç ve süre ile sayaçlar gün sayısına orantılı büyür.",
      ],
      [
        "Dönem tüketimini oku",
        "365 gün sonunda bir aygıt 29,2 kWh, diğeri 3,65 kWh kullanır. Birincinin bekleme enerjisi sekiz kat büyüktür.",
      ],
    ],
    (g, t) => {
      const days = Math.round((g.choice ? 180 : 365) * t);
      for (let j = 0; j < 2; j++) {
        const x = 73 + j * 380;
        box(g, x + 18, 74, 222, 70, ink, muted);
        g.line(x + 42, 105, x + 96, 105, edge, 3);
        dot(g, x + 204, 111, 5, j ? teal : gold);
        for (let i = 0; i < 365; i++)
          dot(
            g,
            x + 8 + (i % 26) * 10,
            181 + Math.floor(i / 26) * 7,
            2.1,
            i < days ? (j ? teal : gold) : edge,
          );
        label(g, x + 130, 323, fmt(days * (j ? 0.01 : 0.08)) + " kWh", paper, 25);
        label(g, x + 130, 355, j ? "0,5 W bekleme" : "4 W bekleme", muted, 17);
      }
      label(g, 400, 43, days + ". gün", paper, 21);
    },
    {
      label: "Beklemenin sürdüğü gün sayısı",
      options: ["365 gün", "180 gün"],
      results: [
        "Günde 20 saat beklemede bir yılda 4 W cihaz 29,2 kWh, 0,5 W cihaz 3,65 kWh harcar.",
        "180 günde aynı cihazlar 14,4 ve 1,8 kWh harcar. Noktaların her biri bir günün katkısıdır.",
      ],
      captions: [
        [],
        [
          null,
          "Takvimde 180 günü doldur. Her gün iki cihaz da 20 saat beklemede kalır.",
          "180 günlük bekleme süreleri iki cihaz için de 3.600 saattir. Güçle çarpınca 14,4 ve 1,8 kWh bulunur.",
        ],
      ],
    },
  );
  add(
    "sacak-geometrisi-ve-golge",
    "Saçağın gölge ucu duvarda yürür",
    "Cepheyi yandan kesip güneşin yüksekliğini artır. Saçak ucuna değen son ışın pencerenin gölgeli bölümünün sınırını çizer.",
    [
      [
        "Pencereyi ölç",
        "Pencere 2 metre yüksekliğinde. Saçak yatay olarak yarım metre veya bir metre uzanabilir.",
      ],
      [
        "Son ışını takip et",
        "Saçak ucundan duvara gelen ışın, yatayla güneş yüksekliği kadar açı yapar. Duvar üzerindeki gölge uzunluğu derinlik × tan α olur.",
      ],
      [
        "45 derecede karşılaştır",
        "Işın 45 dereceye çıktığında gölge uzunluğu saçak derinliğine eşittir. Pencerede 0,5 veya 1 metre gölge oluşur.",
      ],
    ],
    (g, t) => {
      const D = g.choice === 1 ? 1 : 0.5,
        A = ((15 + 30 * ease(t)) * Math.PI) / 180,
        wall = 524,
        y = 120,
        tip = wall - 100 * D,
        yy = y + 100 * D * Math.tan(A);
      box(g, wall, y - 32, 52, 259, stone, muted);
      box(g, wall - 5, y, 10, 200, blue, muted);
      box(g, tip, y - 9, wall - tip + 16, 9, earth, gold);
      shape(
        g,
        [
          [tip, y],
          [wall, y],
          [wall, yy],
        ],
        "#394651",
        muted,
        1,
      );
      for (let j = 0; j < 4; j++) {
        const xx = tip - 100 - j * 42,
          base = y - (tip - xx) * Math.tan(A) + 26 * j;
        arrow(g, xx, base, xx + 62, base + 62 * Math.tan(A), gold, 7);
      }
      g.line(tip, y, wall, yy, gold, 3);
      g.line(wall + 71, y, wall + 71, yy, teal, 4);
      label(
        g,
        400,
        351,
        fmt((A * 180) / Math.PI) + "° güneş   ·   " + fmt(D * Math.tan(A)) + " m gölge",
        paper,
        24,
      );
    },
    {
      label: "Saçak derinliği",
      options: ["0,5 metre", "1 metre"],
      results: [
        "Güneş 45° yükselince gölge ucu duvarda 0,5 metre aşağıya düşer. İki metrelik pencerenin dörtte biri gölgede kalır.",
        "Güneş 45° yükselince gölgenin duvardaki uzunluğu 1 metredir. Pencerenin yarısı gölgede kalır.",
      ],
    },
  );
  add(
    "hacimde-yankilanma-suresi",
    "Bir alkış salonu nasıl terk eder?",
    "Duvarlardan dönen ses izlerini takip et. Alkıştan sonra her salonda ses düzeyinin 60 desibel azalması için gereken süreyi alttaki zaman çizgisinde karşılaştır.",
    [
      [
        "Bir alkış bırak",
        "Salonlardan birinin hacmi 150, diğerininki 300 m³. Seçtiğin eşdeğer soğurma alanı her ikisinde de aynı. Yeşil parçalar soğurucu yüzeyleri temsil ediyor.",
      ],
      [
        "Döndükçe sönmeyi gör",
        "Altın izler örnek ses yollarıdır. Yoğunluğun azalması, duvara her gelişte ses enerjisinin bir bölümünün soğurulmasını temsil eder.",
      ],
      [
        "Soğurucu yüzeyi değiştir",
        "Sabine yaklaşımında T₆₀ ≈ 0,161 V/A. Soğurma alanı iki katına çıktığında aynı hacimde sönme süresi yarıya iner.",
      ],
    ],
    (g, t) => {
      const A = g.choice === 1 ? 60 : 30,
        time = 1.7 * t;
      label(g, 400, 41, "Alkıştan sonra · " + fmt(time) + " s", paper, 20);
      for (let j = 0; j < 2; j++) {
        const x = 79 + j * 373,
          w = j ? 262 : 222,
          h = j ? 152 : 125,
          rt = (0.161 * (j ? 300 : 150)) / A;
        box(g, x, 87, w, h, ink, muted);
        for (let i = 0; i < (A === 60 ? 10 : 5); i++)
          box(g, x + 6 + (i * (w - 10)) / (A === 60 ? 10 : 5), 90, 8, 12, leaf, teal);
        const fold = (a) => {
          const n = ((a % 2) + 2) % 2;
          return n > 1 ? 2 - n : n;
        };
        // Ayna odalarına uzatılan ışınları asıl salona katlayarak sekmeleri göster.
        for (let i = 0; i < 22; i++) {
          const direction = i * 2.39996;
          const at = (q) => [
            x + 5 + (w - 10) * fold(0.44 + q * 1.53 * Math.cos(direction)),
            93 + (h - 12) * fold(0.57 + q * 2.21 * Math.sin(direction)),
          ];
          const span = Math.min(time, 0.26),
            path = [];
          for (let j = 0; j <= 10; j++) path.push(at(time - span + (span * j) / 10));
          g.ctx.save();
          g.ctx.globalAlpha = 0.13 + 0.73 * Math.pow(0.13, time / rt);
          g.path(path, i % 3 ? gold : blue, 1.6);
          dot(g, ...at(time), 2.7, gold);
          g.ctx.restore();
        }
        const mid = x + w / 2;
        const start = mid - 120;
        const cut = start + 240 * rt / 1.7;
        g.line(start, 367, start + 240, 367, edge, 3);
        g.line(start, 367, cut, 367, teal, 5);
        g.line(cut, 354, cut, 380, gold, 3);
        dot(g, start + 240 * t, 367, 6, paper);
        label(g, mid, 284, j ? "300 m³ salon" : "150 m³ salon", muted, 18);
        label(g, x + w / 2, 334, "T₆₀ ≈ " + fmt(rt) + " s", teal, 24);
      }
      label(g, 385, 374, "−60 dB", gold, 18);
    },
    {
      label: "Eşdeğer soğurma alanı",
      options: ["30 m²", "60 m²"],
      results: [
        "150 m³ salonda yankılanma süresi yaklaşık 0,81 saniye, 300 m³ salonda 1,61 saniyedir. Büyük salondaki izler daha geç söner.",
        "Soğurma alanını iki katına çıkarınca süreler yarıya iner. Küçük salonda yaklaşık 0,40 s, büyükte 0,81 s geçer. Yuvarlamadan önce sürelerin oranı tam ikidir.",
      ],
    },
  );
  add(
    "gunisigi-carpani",
    "Bulutlu gökten masaya kalan ışık",
    "İki masanın yüzeyindeki aydınlığı aynı anda ölç. Pencereye yakın ve uzak masaların üzerindeki ışıkölçerler aynı ölçekte. Üstlerindeki yüzdeler, dışarıdaki aydınlığın her masaya ulaşan payı.",
    [
      [
        "Üç sensörü bul",
        "Biri engel görmeyen dış yatay düzlemde, biri pencere yanında, diğeri odanın içindedir.",
      ],
      [
        "Göğü aydınlat",
        "Bu örnekte pencere yanı dış aydınlığın yüzde 4’ünü, iç masa yüzde 1,5’ini alır. Gölgeli hava için sabit oranlar kullanılır.",
      ],
      [
        "Eşzamanlı okumayı yap",
        "Dışarıda 10.000 lüks olduğunda iki masada 400 ve 150 lüks okunur. Oranı anlamlı yapan ölçümlerin aynı anda alınmasıdır.",
      ],
    ],
    (g, t) => {
      const light = 2000 + (g.choice ? 3000 : 8000) * ease(t);
      cloud(g, 140, 94, 1.4);
      box(g, 283, 77, 416, 188, ink, muted);
      g.rect(277, 105, 16, 92, blue);
      shape(
        g,
        [
          [291, 111],
          [676, 223],
          [676, 251],
          [291, 192],
        ],
        "rgba(179,202,163," + (0.025 + (0.225 * light) / 10000) + ")",
        null,
      );
      for (let j = 0; j < 3; j++) {
        const x = [150, 376, 612][j],
          y = j ? 218 : 245;
        box(g, x - 33, y, 66, 8, stone, muted);
        g.line(x - 22, y + 7, x - 22, y + 39, edge, 2);
        g.line(x + 21, y + 7, x + 21, y + 39, edge, 2);
        ell(g, x, y - 5, 11, 4, teal);
        if (j) {
          const factor = j === 1 ? 0.04 : 0.015;
          const height = 84 * light * factor / 400;
          box(g, x - 9, y - 107, 18, 88, ink);
          g.rect(x - 7, y - 21 - height, 14, height, teal);
          label(g, x + 52, y - 53, "%" + fmt(100 * factor), paper, 18);
        }
        label(g, x, 316, ["Dış sensör", "Pencere yanı", "İç masa"][j], muted, 18);
        label(g, x, 356, fmt(light * [1, 0.04, 0.015][j]) + " lx", j ? teal : gold, 23);
      }
    },
    {
      label: "Açık alandaki son aydınlık",
      options: ["10.000 lx", "5.000 lx"],
      results: [
        "Dışarıda 10.000 lx varken pencere yanı 400, iç masa 150 lx alır.",
        "Dış aydınlık 5.000 lx iken pencere yanı 200, iç masa 75 lx alır. İki noktanın günışığı çarpanları yine %4 ve %1,5’tir.",
      ],
      captions: [
        [],
        [
          null,
          "Dış sensör 5.000 lx’e çıkınca içteki ışık demeti de güçlenir.",
          "Penceredeki 200 lx ve iç masadaki 75 lx, aynı dış aydınlığa bölündüğünde sabit çarpanlarını verir.",
        ],
      ],
    },
  );
  add(
    "birlesimlerde-isil-kopru",
    "Isı duvarın neresinden kaçıyor?",
    "İki cephede de düz yüzeylerin ısı kaybı 120 W. Duvarla döşemenin birleştiği çizgiyi metre metre tara. İçerisi dışarıdan 20 °C daha sıcak.",
    [
      ["Yüzeyi ayır", "Tabandaki açık renkli şeritler aynı uzunlukta. İkisi de 120 W. Şimdi duvarla döşemenin buluştuğu yerdeki turuncu çizgiyi izle."],
      ["Bir metre ekle", "Bir metre daha saydığında soldaki birleşim 4 W, sağdaki 1 W ekliyor. Okların uzunluğunu karşılaştır. Fark, yüzeyde mi yoksa kenarda mı başlıyor?"],
      ["Toplamı oku", "On metrelik birleşimlerin ek kayıpları 40 ve 10 W. Bu dört kat fark neden cephenin toplamında görülmüyor?"],
    ],
    (g, t) => {
      const length = (g.choice ? 5 : 10) * t;
      label(g, 400, 32, "Taranan birleşim   " + fmt(length) + " m", paper, 24);
      for (let j = 0; j < 2; j++) {
        const x = 107 + 398 * j, cx = 201 + 398 * j;
        const perMeter = j ? 1 : 4, extra = length * perMeter, color = j ? teal : gold;
        // Dış yalıtım, duvar ve döşeme aynı izdüşümde üç katman.
        iso(g, x, 258, 12, 180, 120, "#acd3e5", "#608098", "#406078");
        iso(g, x + 12, 258, 30, 180, 120, "#a69786", "#766455", "#735c4c");
        iso(g, x + 42, 203, 99, 180, 16, "#746d63", "#5f5448", "#50463e");
        for (let k = 0; k < 10; k++) {
          const xx = x + 42 + k * 11.88, yy = 187 - k * 7.2;
          g.line(xx, yy, xx, yy - 6, paper, 1.4);
          if (k >= length) continue;
          const alpha = clamp(length - k);
          g.ctx.save();
          g.ctx.globalAlpha = alpha;
          const y = yy - 22;
          const halo = g.ctx.createRadialGradient(xx - 23, y, 0, xx - 23, y, 29);
          halo.addColorStop(0, j ? "#8de5df61" : "#ff8d4eb3");
          halo.addColorStop(1, "#ff8d4e00");
          dot(g, xx - 23, y, 29, halo);
          arrow(g, xx - 43, y, xx - 43 - perMeter * 18, y, color, 6);
          g.ctx.restore();
        }
        const end = [x + 42 + 11.88 * length, 187 - 7.2 * length];
        g.line(x + 42, 187, ...end, rose, 6);
        dot(g, ...end, 6, paper, rose);
        label(g, cx, 53, (j ? "0,05" : "0,20") + " W/(m·K)", color, 20);
        const start = cx - 154;
        g.rect(start, 279, 228, 17, muted);
        g.rect(start + 228, 279, extra * 1.9, 17, color);
        g.line(start + 228, 274, start + 228, 300, ink, 3);
        label(g, cx, 330, "120 W  +  " + fmt(extra) + " W", color, 23);
        label(g, cx, 372, "Toplam  " + fmt(120 + extra) + " W", paper, 25);
      }
    },
    {
      label: "Döşeme birleşiminin uzunluğu",
      options: ["10 m", "5 m"],
      results: [
        "10 m birleşim solda 40 W, sağda 10 W ekledi. Cephelerin toplam kayıpları 160 ve 130 W.",
        "5 m birleşim solda 20 W, sağda 5 W ekledi. Cephelerin toplam kayıpları 140 ve 125 W.",
      ],
      captions: [[], [
        null, null,
        "Beş metrede iki birleşimin ek kayıpları 20 ve 5 W. Her ikisine de aynı 120 W eklenince aradaki fark ne oluyor?",
      ]],
    },
  );
  add(
    "catida-gunes-sogurmasi",
    "Çatıya çarpan ışığı paylaştır",
    "Geçirimsiz iki çatı yüzeyine eşit ışınım gönder. Işın paketlerini geri dönen ve çatı tarafından soğurulan paylara ayır.",
    [
      [
        "Eş enerji paketlerini gönder",
        "İki çatının alanı bir metrekaredir. Işık geçirmedikleri için gelen enerji yansıyan ve soğurulan paylara ayrılır.",
      ],
      [
        "Yansımayı izle",
        "Yansıtıcılığı 0,25 olan yüzey sekiz paketin ikisini, yansıtıcılığı 0,75 olan altısını geri yollar.",
      ],
      [
        "Soğurulanı hesapla",
        "800 W/m² ışınımda birinci yüzey 600, ikinci yüzey 200 W soğurur. Yüzey sıcaklığı için ayrıca ısı alışverişini bilmek gerekir.",
      ],
    ],
    (g, t) => {
      for (let j = 0; j < 2; j++) {
        const x = 85 + j * 376;
        shape(
          g,
          [
            [x, 206],
            [x + 215, 206],
            [x + 263, 178],
            [x + 50, 178],
          ],
          j ? "#b4b7a4" : "#555c58",
          muted,
        );
        for (let i = 0; i < (g.choice ? 4 : 8); i++) {
          const xx = x + 29 + (g.choice ? 50 : 25) * i,
            hit = t >= 0.48,
            reflect = i < (j ? 3 : 1) * (g.choice ? 1 : 2);
          const xx2 = hit ? xx + 23 * part(t, 0.48, 1) : xx - 35 * (1 - part(t, 0, 0.48)),
            yy = hit
              ? reflect
                ? 188 - 92 * part(t, 0.48, 1)
                : 193 + 14 * part(t, 0.48, 1)
              : 85 + 103 * part(t, 0, 0.48);
          dot(g, xx2, yy, 5, hit && !reflect ? rose : gold);
          if (hit && reflect) g.line(xx, 189, xx2, yy, gold, 1.5);
        }
        label(g, x + 119, 277, "Yansıtıcılık " + (j ? "0,75" : "0,25"), muted, 18);
        label(g, x + 119, 331, (j ? 200 : 600) * (g.choice ? 0.5 : 1) + " W soğurma", j ? teal : rose, 22);
      }
    },
    {
      label: "Çatıya ulaşan güç",
      options: ["800 W", "400 W"],
      results: [
        "800 W ışınımın koyu çatıda 600, açık çatıda 200 W’ı soğurulur.",
        "400 W ışınımda koyu çatı 300, açık çatı 100 W soğurur. Gelen dört enerji paketinin her biri 100 W’ı gösterir.",
      ],
      captions: [
        [],
        [
          "İki çatıya eşit olarak 400 W güç gelir. Her sarı nokta 100 W’ı temsil eder.",
          "Koyu çatıda bir, açık çatıda üç paket yansır.",
          "Kalan güç koyu çatıda 300 W, açık çatıda 100 W olarak soğurulur.",
        ],
      ],
    },
  );
  add(
    "levha-kesiminde-fire",
    "Bir levhada iki kesim planı",
    "Aynı levhadan eş parçaları iki yönde çıkar. Yönü değiştirdiğinde kenarlarda hangi şeritlerin artacağını gör.",
    [
      [
        "Levhanın sınırını kur",
        "Bu örnekte levha 72 × 60 cm, her parça 24 × 18 cm’dir. Kesim kalınlığı sıfır kabul edilir.",
      ],
      [
        "Parçaları satıra koy",
        "Uzun kenarı yatay düzenle üç sütun, üç sıra sığar. Döndürülen parçalar dört sütun, iki sıra oluşturur.",
      ],
      [
        "Artan bandı oku",
        "İlk düzen dokuz parça ve yüzde 10 fire, ikinci düzen sekiz parça ve yüzde 20 fire verir. Kesikler dışındaki sarı bant kullanılamayan bölgedir.",
      ],
    ],
    (g, t) => {
      for (let j = 0; j < 2; j++) {
        const x = 63 + 378 * j,
          y = 102,
          s = 3.1,
          w = (j ? 18 : 24) * s,
          h = (j ? 24 : 18) * s,
          n = j ? 8 : g.choice ? 6 : 9,
          cols = j ? 4 : 3;
        box(g, x, y, 72 * s, (g.choice ? 48 : 60) * s, "#796246", gold);
        for (let i = 0; i < n; i++) {
          const u = part(t, i / (n + 2), (i + 2) / (n + 2));
          if (!u) continue;
          const xx = x + (i % cols) * w,
            yy = y + Math.floor(i / cols) * h;
          box(g, xx + 2, yy + 2, w - 4, (h - 4) * u, j ? "#39605f" : "#446875", j ? teal : blue);
        }
        label(g, x + 112, 336, (j ? "Düşey" : "Yatay") + " · " + n + " parça", paper, 20);
        label(g, x + 112, 368, "Fire %" + (g.choice ? (j ? 0 : 25) : j ? 20 : 10), gold, 19);
      }
    },
    {
      label: "Levhanın ölçüsü",
      options: ["72 × 60 cm", "72 × 48 cm"],
      results: [
        "Yatay dizilimde dokuz parça ve %10 fire, düşey dizilimde sekiz parça ve %20 fire kalır.",
        "Daha kısa levhada yatay altı parça ve %25 fire çıkar. Düşey sekiz parça levhayı tam kaplar.",
      ],
      captions: [
        [],
        [
          "72 × 48 cm levhaya 24 × 18 cm parçaları yerleştir. Kesim kalınlığı sıfırdır.",
          "Yatay dizilim 3 × 2, düşey dizilim 4 × 2 parça alır.",
          "Düşey parçaların iki sırası levhayı eksiksiz kaplar. Yatay düzende 12 cm genişlikte bir şerit kalır.",
        ],
      ],
    },
  );
  add(
    "iadeli-kaplarda-donus-orani",
    "Her turda biraz eksilen raf",
    "İki rafta da yüz kap var. Her kullanımın sonunda yalnızca geri gelenleri rafa koy. İki raf arasındaki fark turdan tura nasıl değişir?",
    [
      [
        "İki rafı doldur",
        "Başlangıçta her rafta 100 kap vardır. Kırık ya da eksik kapların yerine yenisi alınmaz.",
      ],
      [
        "İade oranını uygula",
        "Solda her kabın dönme olasılığı %90, sağda %70. İlk turdan sonra ikinci tura da yüz kapla başlayabilir misin? Solan işaretler beklenen kaybı gösteriyor.",
      ],
      [
        "Son turu oku",
        "Beklenen sayılar 100 × 0,9³ = 72,9 ve 100 × 0,7³ = 34,3 olur. Tek bir gerçek tur dizisi tam sayılı ve farklı bir sonuç verebilir.",
      ],
    ],
    (g, t) => {
      const stage = (g.choice ? 5 : 3) * part(t, 0.04, 0.92);
      const n = Math.floor(stage);
      const progress = stage % 1;
      for (let j = 0; j < 2; j++) {
        const x = 89 + 380 * j,
          rate = j ? 0.7 : 0.9,
          v = 100 * Math.pow(rate, n),
          visible = mix(v, v * rate, ease(progress));
        label(g, x + 107, 42, j ? "%70 iade" : "%90 iade", j ? gold : teal, 21);
        for (let i = 0; i < 100; i++) {
          const xx = x + (i % 10) * 24,
            yy = 73 + Math.floor(i / 10) * 19;
          const f = clamp(visible - i);
          g.ctx.save();
          g.ctx.globalAlpha = f ? Math.max(0.14, f) : 0.13;
          shape(
            g,
            [
              [xx - 5, yy],
              [xx + 5, yy],
              [xx + 3, yy + 11],
              [xx - 3, yy + 11],
            ],
            j ? gold : teal,
            j ? gold : teal,
            1,
          );
          g.ctx.restore();
        }
        label(g, x + 107, 301, progress ? (n + 1) + ". turda beklenen" : n ? n + ". tur sonu" : "Başlangıç", muted, 18);
        label(g, x + 107, 345, progress ? fmt(v) + " × " + fmt(rate) : fmt(v) + " kap", j ? gold : teal, 22);
      }
    },
    {
      label: "İade turu sayısı",
      options: ["3 tur", "5 tur"],
      results: [
        "100 kabın üç tur sonraki beklenen sayısı %90 dönüşte 72,9, %70 dönüşte 34,3’tür.",
        "Beş tur sonunda beklenen sayılar yaklaşık 59 ve 17 olur. Bir turdaki kayıp sonraki tura katılan kap sayısını da azaltır.",
      ],
      captions: [
        [],
        [
          null,
          "Beş tur boyunca her turun dönüş oranını bir önceki turda kalan kaplara uygula.",
          "100 × 0,9⁵ yaklaşık 59, 100 × 0,7⁵ yaklaşık 17 kap verir. Bunlar çok sayıda denemenin beklenen değerleridir.",
        ],
      ],
    },
  );
  add(
    "geri-kazanimda-iki-verim",
    "İki kapılı geri kazanım hattı",
    "Ambalaj önce toplanır, sonra ayrılır. İki verimi arka arkaya uygulayıp başlangıçtaki kütlenin hangi çıkışta kaldığını izle.",
    [
      [
        "Bir tonla başla",
        "Yirmi eş balyanın her biri 50 kg ambalajı temsil eder. İlk aşamada örnek toplama payı yüzde 50’dir.",
      ],
      [
        "Toplananı ayırmaya gönder",
        "On balya, yani 500 kg ayırma hattına ulaşır. Toplanmamış olanlar bu aşamaya giremez.",
      ],
      [
        "Verimler çarpılır",
        "Ayırmanın yüzde 90 veriminde dokuz balya, yüzde 60 veriminde altı balya çıkar. Başlangıçtan geri kazanılan pay yüzde 45 veya yüzde 30’dur.",
      ],
    ],
    (g, t) => {
      const r = g.choice === 1 ? 6 : 9;
      for (let i = 0; i < 20; i++) {
        const initial = [76 + (i % 5) * 30, 105 + Math.floor(i / 5) * 30],
          mid = [340 + (i % 5) * 29, 123 + Math.floor(i / 5) * 29],
          last = [601 + (i % 3) * 32, 110 + Math.floor(i / 3) * 32];
        const u = i < 10 ? ease(part(t, 0.07, 0.49)) : 0,
          v = i < r ? ease(part(t, 0.5, 0.96)) : 0,
          x = mix(mix(initial[0], mid[0], u), last[0], v),
          y = mix(mix(initial[1], mid[1], u), last[1], v);
        box(g, x, y, 22, 20, i >= 10 ? stone : i < r ? leaf : earth, i >= 10 ? edge : i < r ? teal : gold);
        g.line(x + 8, y + 2, x + 8, y + 18, muted, 1);
      }
      arrow(g, 235, 226, 307, 226, muted);
      arrow(g, 485, 226, 557, 226, muted);
      label(g, 145, 295, "Kaynak", muted);
      label(g, 403, 295, "Ayırma", muted);
      label(g, 645, 295, "Geri kazanım", teal);
      label(g, 400, 361, "Son çıkış " + r * 50 + " kg / 1.000 kg", paper, 22);
    },
    {
      label: "Ayırma verimi",
      options: ["%90", "%60"],
      results: [
        "Ayırmaya gelen on balyadan dokuzu son çıkışa ulaşır. Başlangıçtaki 1.000 kg ambalajın 450 kg’ı geri kazanılır.",
        "Ayırmaya yine on balya girer, altısı geri kazanılır. Son çıkışta 300 kg, yani başlangıç kütlesinin %30’u vardır.",
      ],
    },
  );
  add(
    "karbon-geri-odeme-suresi",
    "Başlangıçtaki fazlayı yıllarla dengele",
    "Aynı hizmeti veren iki binanın salım hesabını bloklarla kur. İyileştirme seçeneğinin başlangıç yükü ile yıllık kazancını zaman içinde karşılaştır.",
    [
      [
        "Başlangıç yükünü yerleştir",
        "Mevcut düzende başlangıç ek yükü sıfır, iyileştirmede 120 kg CO₂e’dir.",
      ],
      [
        "Yıllık katmanları ekle",
        "Mevcut düzene yılda 100, iyileştirmeye 70 kg CO₂e katılır. Her yıl iki hesabın arasındaki fark 30 kg CO₂e azalır.",
      ],
      [
        "Eşitlikten geç",
        "Dördüncü yılda iki toplam da 400 kg CO₂e’dir. Beşinci yılda iyileştirme 470, mevcut düzen 500 kg CO₂e’ye ulaşır.",
      ],
    ],
    (g, t) => {
      const years = 5 * t,
        S = 0.4;
      for (let j = 0; j < 2; j++) {
        const x = 192 + 284 * j,
          base = j ? (g.choice ? 60 : 120) : 0,
          inc = j ? 70 : 100;
        let y = 283;
        if (base) {
          box(g, x, y - base * S, 124, base * S, earth, gold);
          y -= base * S;
        }
        for (let i = 0; i < 5; i++) {
          const h = S * inc * clamp(years - i);
          if (!h) continue;
          box(g, x, y - h, 124, h, j ? leaf : stone, j ? teal : muted);
          y -= h;
        }
        label(g, x + 62, 328, j ? "İyileştirme" : "Mevcut düzen", muted, 18);
        label(g, x + 62, 360, fmt(base + inc * years) + " kg CO₂e", j ? teal : paper, 23);
      }
      label(g, 400, 47, fmt(years) + " yıl", gold, 23);
    },
    {
      label: "İyileştirmenin başlangıç salımı",
      options: ["120 kg CO₂e", "60 kg CO₂e"],
      results: [
        "Yılda 30 kg CO₂e tasarrufla 120 kg başlangıç salımı dört yılda karşılanır.",
        "60 kg başlangıç salımı iki yılda karşılanır. Beşinci yılın sonunda iyileştirme 410 kg, mevcut düzen 500 kg CO₂e’ye ulaşır.",
      ],
      captions: [
        [],
        [
          "İyileştirmenin başlangıcında 60 kg CO₂e eklenir. Mevcut düzende bu katman yoktur.",
          null,
          "İki sütun ikinci yılda 200 kg CO₂e’de buluşur. Sonrasında yıllık tasarruf birikir.",
        ],
      ],
    },
  );
  add(
    "isaretlemede-hedef-genisligi",
    "Düğme genişlerse hedefe ulaşmak kolaylaşır mı?",
    "İmlecin yerini ve düğme merkezlerini sabit tut. Düğmelerin tıklanabilen bölgesini büyütürken her yolun kaç düğme genişliği kadar olduğunu izle.",
    [
      [
        "İki merkezi belirle",
        "İlk hedefin merkezi başlangıçtan 96, ikinci hedefinki 192 piksel uzaktadır. Hareket yataydır.",
      ],
      [
        "Hedefleri genişlet",
        "Her iki düğme de 12 pikselden 48 piksele genişliyor. İmleçle merkez arasındaki her renkli çizgi parçası, en çok bir düğme genişliği kadar.",
      ],
      [
        "Güçlük indisini karşılaştır",
        "Shannon biçiminde indis log₂(1 + D/W) olur. W = 48 px iken indisler yaklaşık 1,58 ve 2,32 bittir. Bunlar tahmini süreye çevrilmemiş indislerdir.",
      ],
    ],
    (g, t) => {
      const w = 12 + (g.choice ? 12 : 36) * ease(t);
      for (let j = 0; j < 2; j++) {
        const x = 140,
          y = 125 + j * 126,
          d = j ? 192 : 96,
          cx = x + d * 2.5,
          ww = w * 2.5;
        g.line(x, y, cx, y, edge, 2);
        const col = j ? gold : teal;
        for (let start = x; start < cx; start += ww) {
          const end = Math.min(cx, start + ww);
          if (end > start + 10) g.line(start + 5, y - 32, end - 5, y - 32, col, 4);
        }
        label(g, 649, y + 57, "D / W = " + fmt(d / w), col, 18);
        shape(
          g,
          [
            [x - 6, y - 13],
            [x + 10, y - 4],
            [x + 2, y],
            [x - 2, y + 10],
          ],
          paper,
          paper,
          1,
        );
        box(g, cx - ww / 2, y - 22, ww, 44, j ? "#69563e" : leaf, j ? gold : teal);
        dot(g, cx, y, 3, paper);
        label(g, 400, y + 57, d + " px uzaklık   ·   " + fmt(Math.log2(1 + d / w)) + " bit", muted, 18);
      }
      label(g, 400, 45, "Hedef genişliği " + fmt(w) + " px", paper, 23);
    },
    {
      label: "Son hedef genişliği",
      options: ["48 px", "24 px"],
      results: [
        "48 px genişlikte 96 ve 192 px uzaktaki hedeflerin güçlük indisleri yaklaşık 1,58 ve 2,32 bittir.",
        "24 px genişlikte indisler yaklaşık 2,32 ve 3,17 bittir. Yakın hedefin indisi, 48 px genişliğindeki uzak hedefin indisine eşittir.",
      ],
      captions: [
        [],
        [
          null,
          "Her iki hedefi 12 pikselden 24 piksele genişlet. Uzaklıkları sabit tut.",
          "Yakın hedefin indisi log₂(5), uzak hedefinki log₂(9) bittir.",
        ],
      ],
    },
  );
  window.AcelyaScenes.register(scenes);
})();
