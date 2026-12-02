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
    "Birer kilometrekarelik iki araziye aynı etkin yağış düşer. Renkli su paketlerini çıkışa kadar izleyerek tepenin zamana nasıl yayıldığını gör.",
    [
      [
        "Eşit hacim bırak",
        "10 mm etkin yağış her havzaya 10.000 m³ su verir. Her sıradaki damlalar bu eşit toplamın parçalarıdır.",
      ],
      [
        "Akış yollarını izle",
        "Hızlı havzada su kısa sürede birleşir. Diğer havzada farklı geçiş süreleri varışları gün içine yayar.",
      ],
      [
        "Çıkışları karşılaştır",
        "İlk havzanın tepe debisi daha yüksek ve erkendir. İki olay tamamlandığında çıkıştan geçen toplam hacimler eşittir.",
      ],
    ],
    (g, t) => {
      for (let k = 0; k < 2; k++) {
        const x = 45 + 392 * k;
        label(g, x + 145, 47, k ? "Yavaş havza" : "Hızlı havza", k ? blue : teal);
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
          const u = part(t, (i % 5) * 0.025, k ? 0.58 + 0.041 * i : 0.35 + 0.025 * i);
          if (u < 1) droplet(g, ...polylinePoint(pts, u), k ? blue : teal, 4.5);
          else dot(g, x + 89 + (i % 5) * 24, 333 + Math.floor(i / 5) * 16, 5, k ? blue : teal);
        }
      }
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
        "30 mm yağmur ekle",
        "Yağış boyunca her iki depoya aynı miktar gelir. Nemli parsel 15 mm eklendiğinde kapasitesine ulaşır.",
      ],
      [
        "Depodan taşanı bul",
        "Kuru toprakta 45 mm tutulur. Nemli toprakta 60 mm kalır ve 15 mm kök bölgesinin altına iner.",
      ],
    ],
    (g, t) => {
      const rain = 30 * ease(t);
      for (let i = 0; i < 2; i++) {
        const x = 89 + i * 370,
          old = i ? 45 : 15,
          fill = Math.min(60, old + rain);
        cloud(g, x + 90, 64);
        for (let j = 0; j < 6; j++)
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
  );
  add(
    "gecirimsiz-yuzey-ve-akis",
    "Meydanı kaplayınca yağmur nereye gider?",
    "Bir meydanın döşenmiş kısmı büyürken yağışı sabit tut. Suyun kolektöre ulaşan bölümünü açık zeminin yapısıyla birlikte izle.",
    [
      [
        "Bir yağış tabakası ser",
        "1.000 m² meydana düşen 20 mm yağışın hacmi 20 m³. Kareler eş alanlı zemin parçalarını temsil eder.",
      ],
      [
        "Zemini kapla",
        "Kaplama oranı arttıkça suyun daha büyük bölümü 0,9 akış katsayısı taşıyan yüzeye düşer.",
      ],
      [
        "İki açık zemini dene",
        "Meydanın yarısı kaplıysa sıkışmış açık zeminle 13 m³, bitkili açık zeminle 11 m³ çıkışa ulaşır.",
      ],
    ],
    (g, t) => {
      const s = g.choice === 1 ? 0.2 : 0.4,
        cover = 0.5 * ease(t),
        x = 100,
        w = 380;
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
      const flow = 20 * (cover * 0.9 + (1 - cover) * s);
      arrow(g, 514, 244, 566, 244, teal);
      tank(g, 587, 125, 105, 154, flow / 20);
      label(g, 640, 321, fmt(flow) + " m³", teal, 26);
      label(g, 277, 332, "Kaplama %" + fmt(cover * 100), paper, 22);
    },
    { label: "Açık zemin", options: ["Sıkışmış toprak", "Bitkili zemin"] },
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
      const rain = 20 * ease(t);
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
        for (let j = 0; j < 6; j++)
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
  );
  add(
    "golde-suyun-kalis-suresi",
    "Gölün ilk suyunun izi",
    "İyi karışan iki gölde su düzeyi hep aynı kalır. Renkli suyun temiz suyla yer değiştirmesini etiketinin yoğunluğundan oku.",
    [
      [
        "Başlangıcı renklendir",
        "İki göldeki ilk suyun tamamını turkuaz bir izleyiciyle etiketle. Sonradan gelen su bu etiketi taşımaz.",
      ],
      [
        "Karışmayı izle",
        "Her çıkışta etiketli ve etiketsiz su birlikte ayrılır. Kısa kalış süreli gölde etiket daha hızlı seyrelir.",
      ],
      [
        "Onuncu günü karşılaştır",
        "Tam karışımda kalan pay e üzeri eksi zaman / kalış süresidir. On günde sırasıyla yaklaşık yüzde 13,5 ve 36,8 kalır.",
      ],
    ],
    (g, t) => {
      for (let j = 0; j < 2; j++) {
        const x = 215 + 370 * j,
          tau = j ? 10 : 5,
          rem = Math.exp((-10 * t) / tau);
        label(g, x, 54, "Kalış süresi " + tau + " gün", paper);
        ell(g, x, 201, 123, 78, "#233e55", blue);
        for (let i = 0; i < 104; i++) {
          const ang = i * 2.39996 + t * 0.45,
            r = Math.sqrt((i + 0.5) / 104);
          dot(
            g,
            x + 114 * r * Math.cos(ang),
            201 + 68 * r * Math.sin(ang),
            3,
            (i + 0.5) / 104 < rem ? teal : "#587184",
          );
        }
        arrow(g, x - 158, 181, x - 124, 190, blue);
        arrow(g, x + 118, 217, x + 154, 229, teal);
        label(g, x, 336, "%" + fmt(rem * 100) + " ilk su", teal, 22);
      }
    },
  );
  add(
    "karin-su-esdegeri",
    "Eşit yükseklikte iki kar sütununu erit",
    "Aynı kar kalınlığı farklı miktarda su barındırabilir. Kristaller arasındaki boşlukla altta toplanan suyun yüksekliğini eşleştir.",
    [
      ["Yirmi santimetre kar ölç", "İki alan da 1 m². Seyrek karın yoğunluğu 100, sıkı karınki 300 kg/m³."],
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
      const u = ease(t);
      for (let j = 0; j < 2; j++) {
        const x = 127 + j * 355,
          h = 150 * (1 - u),
          wh = (j ? 45 : 15) * u;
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
        label(g, x + 90, 346, fmt((j ? 60 : 20) * u) + " mm su", teal, 24);
      }
    },
  );
  add(
    "havza-su-butcesi",
    "Bir ayın suyunu hesap masasına yatır",
    "Bir havzanın su hesabını giriş, çıkış ve depodaki fark olarak gözle. Buharlaşma varsayımı değiştiğinde aynı yağmur başka bir bakiye verir.",
    [
      [
        "Aylık girdiyi topla",
        "Bu örnekte 70 mm yağış gelir. Birim, hacmin bütün havza alanına yayılmış yüksekliğidir.",
      ],
      [
        "Çıkışları izle",
        "Akarsu 25 mm götürür. Buharlaşma ve terleme için seçilen 35 veya 55 mm de havzadan ayrılır.",
      ],
      [
        "Depo değişimini hesapla",
        "70 − 25 − 35 = +10 mm birikme verir. İkinci varsayımda 70 − 25 − 55 = −10 mm olur ve eksik su depodan gelir.",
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
      arrow(g, 390, 211, 432, 110, gold);
      arrow(g, 278, 244, 555, 268, teal);
      tank(g, 593, 111, 93, 166, (20 + inflow - out - vap) / 100);
      label(g, 166, 350, "Yağış " + fmt(inflow), blue, 18);
      label(g, 353, 350, "ET " + fmt(vap), gold, 18);
      label(g, 518, 350, "Akış " + fmt(out), teal, 18);
      label(g, 643, 316, "Δ " + fmt(inflow - out - vap) + " mm", paper, 20);
    },
    { label: "Aylık buharlaşma ve terleme", options: ["35 mm", "55 mm"] },
  );
  add(
    "darcy-yuku-ve-egim",
    "İki gözlem borusu arasında",
    "Eşit mesafeyle yerleştirilmiş gözlem borularında su düzeylerini ayır. Gözenekli katmandaki akışın yönü ve taşıdığı hacim böyle değişir.",
    [
      [
        "Eşit yükleri kur",
        "Başta borularda su aynı seviyededir. Yüz metre boyunca hidrolik yük farkı yoktur.",
      ],
      [
        "Soldaki yükü artır",
        "Sol su seviyesi sağdakinden yukarı çıkınca su yüksek yükten düşük yüke doğru akar. Şemadaki tanecikler yönü gösterir.",
      ],
      [
        "Zemini değiştir",
        "10 m yük farkı ve 10 m² kesit için K = 1 m/gün seçimi 1 m³/gün verir. Dört kat iletken zeminde 4 m³/gün geçer.",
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
      for (let i = 0; i < 12; i++) {
        const x = 228 + ((i * 39 + t * 95 * K * u) % 355);
        arrow(g, x, 218 + (i % 3) * 17, x + 12 * u, 218 + (i % 3) * 17, blue, 4);
      }
      label(
        g,
        400,
        332,
        "Yük farkı " + fmt(10 * u) + " m     ·     Debi " + fmt(K * u) + " m³/gün",
        paper,
        22,
      );
    },
    { label: "Katmanın iletkenliği", options: ["1 m/gün", "4 m/gün"] },
  );
  add(
    "bitki-katsayisi-ve-su-talebi",
    "Aynı gökyüzü altında iki parsel",
    "Topraktaki iki bitki örtüsü aynı hava koşullarına bakar. Referans su tüketimi arttığında parsellerin su talebini karşılaştır.",
    [
      [
        "Aynı havayı paylaş",
        "İyi sulanan örnek parsellerde bitki katsayıları seyrek örtü için 0,5, sık örtü için 1,1 alınır.",
      ],
      [
        "Referansı yükselt",
        "Hava koşullarının referans talebi 5 mm/güne yükselir. Her parselin talebi referans ile kendi katsayısının çarpımıdır.",
      ],
      [
        "Yapraktan talebi oku",
        "Son durumda seyrek örtü 2,5 mm/gün, sık örtü 5,5 mm/gün ister. Oklar hesaplanan akının yönünü gösterir.",
      ],
    ],
    (g, t) => {
      const u = ease(t);
      sun(g, 400, 68, 18);
      for (let j = 0; j < 2; j++) {
        const x = 68 + j * 380;
        iso(g, x, 273, 234, 68, 25, "#42654d", earth, stone);
        for (let i = 0; i < (j ? 12 : 4); i++) {
          const xx = x + 24 + (i % 6) * 33 + (i > 5 ? 14 : 0),
            yy = 247 - (i > 5 ? 17 : 0);
          tree(g, xx, yy, j ? 0.88 : 0.59);
        }
        for (let i = 0; i < (j ? 6 : 3); i++) {
          const xx = x + 29 + i * (j ? 34 : 70);
          arrow(g, xx, 174, xx + 8, 174 - u * (j ? 68 : 32), j ? teal : gold, 6);
        }
        label(g, x + 126, 332, j ? "Sık örtü" : "Başlangıç evresi", paper);
        label(g, x + 126, 367, fmt((j ? 5.5 : 2.5) * u) + " mm/gün", j ? teal : gold);
      }
    },
  );
  add(
    "akiferde-ozgul-verim",
    "Aynı düşüşte farklı hacim boşalır",
    "Serbest su tablasının bir metre alçalmasını kesitte izle. Seviye aynı miktarda inse de yerçekimiyle ayrılan su zemine bağlıdır.",
    [
      [
        "Aynı alanı karşılaştır",
        "Her iki akifer 1.000 m² alan kaplar. İşaretli başlangıç çizgileri aynı kottadır.",
      ],
      [
        "Tablayı bir metre düşür",
        "Taralı hacim, su tablasının geçtiği bölgedir. Bu hacmin yalnız bir bölümü yerçekimiyle boşalan suya dönüşür.",
      ],
      [
        "Çıkışı iki kapta topla",
        "Özgül verimler 0,10 ve 0,25 ise aynı 1.000 m³ zemin hacminden sırasıyla 100 ve 250 m³ su ayrılır.",
      ],
    ],
    (g, t) => {
      const u = ease(t);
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
  );
  add(
    "sefer-araligi-ve-bekleme",
    "Yolcunun saatinden otobüs aralığı",
    "Saatte aynı sayıda araç iki farklı ritimle geçer. Rastgele gelen yolcunun uzun boşluklara düşmek için daha çok zamanı vardır.",
    [
      ["Yirmi dakikalık bir pencere aç", "Düzenli hatta araçlar 0, 10 ve 20. dakikalarda durağa uğrar."],
      [
        "Aynı sayıda seferi kaydır",
        "Diğer hatta ortadaki araç 5. dakikadadır. Saat şeridinde uzun boşluk üç kısa boşluk kadar yer kaplar.",
      ],
      [
        "Beklenen süreyi tart",
        "Rastgele gelişte her aralığın ortalama beklemesi kendi uzunluğunun yarısıdır. Süreyle ağırlıklandırılmış ortalama düzenlide 5, düzensizde 6,25 dakikadır.",
      ],
    ],
    (g, t) => {
      const x = (m) => 113 + 29 * m;
      for (let j = 0; j < 2; j++) {
        const y = 112 + 150 * j,
          middle = j ? 5 : 10,
          stops = [0, middle, 20],
          minute = 20 * t;
        label(
          g,
          400,
          y - 52,
          j ? "5 ve 15 dakikalık aralıklar" : "10 ve 10 dakikalık aralıklar",
          j ? gold : teal,
          20,
        );
        g.line(x(0), y + 12, x(20), y + 12, edge, 4);
        stops.forEach((s) => bus(g, x(s) - 18, y, 36, j ? gold : teal));
        const next = stops.find((s) => s >= minute) ?? 20;
        g.line(x(minute), y + 34, x(next), y + 34, j ? gold : teal, 4);
        person(g, x(minute), y + 29, paper, 0.72);
        label(g, 400, y + 72, "Bu anda gelen yolcu " + fmt(next - minute) + " dk bekler", muted, 17);
      }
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
    { label: "İkinci hattın tarifesi", options: ["0, 12, 24…", "6, 18, 30…"] },
  );
  add(
    "durak-araligi-ve-erisim-suresi",
    "Bir durağı kaldırınca kimin yolu uzar?",
    "Aynı koridorda durakları aç. Evlerle duraklar arasındaki bağlantıları ve otobüsün duruş sayısını birlikte izle.",
    [
      ["Evleri koridora diz", "Evler yol boyunca eşit dağılmıştır. Her ev kendine en yakın durağa bağlanır."],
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
      const s = 300 + 300 * ease(t),
        px = 650 / 1800,
        stops = [];
      for (let z = 0; z <= 2400; z += s) stops.push(z);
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
      label(g, 400, 352, "Ortalama yürüyüş " + fmt(s / 300) + " dk", teal, 22);
    },
  );
  add(
    "kapida-binis-ve-durus",
    "Yirmi dört kişi, kaç kapı?",
    "Aynı yolcu grubunu otobüsün kapılarına dağıt. Son kişinin eşikten geçişi duruşun ne zaman bitmesini belirler.",
    [
      [
        "Kuyruğu kur",
        "24 yolcunun her biri bir kapıyı iki saniye meşgul eder. Birbirinden bağımsız iki kapı aynı anda çalışabilir.",
      ],
      [
        "Kapılardan geç",
        "Tek kapıyla yolcular sırayla ilerler. İki kapıda her biri on iki kişilik iki sıra oluşur.",
      ],
      [
        "Son yolcuyu bekle",
        "Biniş tek kapıda 48, iki kapıda 24 saniyedir. Dört saniyelik ortak açma-kapama süresiyle toplam 52 veya 28 saniye olur.",
      ],
    ],
    (g, t) => {
      const n = g.choice === 1 ? 2 : 1,
        total = 48 / n + 4,
        sec = t * total,
        passed = Math.min(24, n * Math.floor(Math.max(0, sec - 2) / 2));
      bus(g, 145, 177, 504, teal);
      for (let d = 0; d < n; d++) {
        const x = n === 1 ? 397 : 276 + 238 * d;
        box(g, x - 11, 111, 22, 63, ink, muted);
        for (let i = d; i < 24; i += n) {
          if (i < passed) continue;
          const index = Math.floor((i - passed) / n);
          const row = Math.floor(index / 6),
            col = index % 6;
          person(g, x - 58 + 24 * col, 226 + 23 * row, gold, 0.76);
        }
      }
      label(g, 400, 345, passed + " / 24 yolcu bindi", paper, 24);
      label(g, 400, 377, fmt(sec) + " sn", muted, 18);
    },
    { label: "Binişe açık kapı", options: ["Bir kapı", "İki kapı"] },
  );
  add(
    "bisiklet-erisim-izi",
    "Bir nehir erişim çemberini daraltır",
    "Sürüş saati aynı hızla ilerlerken iki ağdaki kuş uçuşu erişimi karşılaştır. Haritadaki halkalar modelin eşdeğer yarıçapını gösterir.",
    [
      [
        "Süre bütçesini başlat",
        "Bisikletli dakikada 200 metre gider. On dakikada ağ üzerinde 2.000 metre yol alabilir.",
      ],
      [
        "Ağın dolambacını ekle",
        "Ağ yolu kuş uçuşunun 1,2 veya 1,6 katıdır. Aynı yol bütçesini bu katsayılara böl.",
      ],
      [
        "Erişim izlerini karşılaştır",
        "On dakikada eşdeğer yarıçaplar yaklaşık 1.667 m ve 1.250 m olur. Çemberler ideal, yöne göre değişmeyen katsayı varsayımını taşır.",
      ],
    ],
    (g, t) => {
      for (let j = 0; j < 2; j++) {
        const cx = 211 + 377 * j,
          cy = 183,
          rr = 125 * (j ? 0.75 : 1) * t;
        box(g, cx - 151, 51, 302, 260, ink, edge);
        for (let i = -3; i <= 3; i++) {
          g.line(cx - 145, cy + i * 32, cx + 145, cy + i * 32, edge, 1);
          g.line(cx + i * 38, 58, cx + i * 38, 303, edge, 1);
        }
        if (j) {
          g.path(
            [
              [cx + 68, 54],
              [cx + 34, 129],
              [cx + 71, 201],
              [cx + 20, 306],
            ],
            water,
            17,
          );
          g.line(cx + 25, 171, cx + 70, 171, gold, 4);
        }
        if (rr > 0) ell(g, cx, cy, rr, rr, "rgba(105,223,207,.13)", j ? gold : teal);
        dot(g, cx, cy, 5, paper);
        arrow(g, cx, cy, cx + rr, cy, j ? gold : teal);
        label(g, cx, 346, "Katsayı " + (j ? "1,6" : "1,2"), muted, 18);
        label(g, cx, 375, fmt((2000 * t) / (j ? 1.6 : 1.2)) + " m", paper, 22);
      }
    },
  );
  add(
    "kaldirimda-kesintisiz-genislik",
    "İki engel aynı kesitte mi?",
    "Kaldırıma yukarıdan bak. Saksı ve pano birbirinin karşısından ayrılırken geçilebilen en dar kesiti takip et.",
    [
      [
        "Dört metreyi bölüş",
        "Saksı kenardan 0,8 m, örnek pano öbür kenardan 1,2 m yer kaplar. Karşılıklı olduklarında arada 2 m kalır.",
      ],
      [
        "Panoyu ileri kaydır",
        "İki donatının boyuna izleri üst üste geldiği sürece dar boğaz aynı yerde oluşur.",
      ],
      [
        "En dar geçişi bul",
        "İzler ayrılınca saksı yanında 3,2 m, pano yanında 2,8 m boşluk vardır. Sürekli yolun en dar genişliği 2,8 metredir.",
      ],
    ],
    (g, t) => {
      const x = 287 + 243 * ease(t);
      box(g, 80, 77, 650, 217, "#344953", muted);
      for (let i = 1; i < 13; i++) g.line(80 + 50 * i, 80, 80 + 50 * i, 292, edge, 1);
      box(g, 287, 78, 79, 43, earth, gold);
      tree(g, 326, 115, 0.62);
      box(g, x, 229, 79, 65, "#78564c", rose);
      const overlap = x < 366,
        mx = overlap ? Math.min(364, (366 + x) / 2) : x + 39,
        top = overlap ? 122 : 80;
      arrow(g, mx, 229, mx, top, teal);
      arrow(g, mx, top, mx, 229, teal);
      label(g, 400, 353, "En dar geçiş " + (overlap ? "2" : "2,8") + " m", teal, 25);
    },
  );
  add(
    "meydanda-golgeli-oturma",
    "Gölge boş sıraya mı düşüyor?",
    "On kişilik bir oturma sırasına iki saat boyunca gölge düşer. Okuma saatini ilerletip dolu yerlerin ne zaman gölgede kaldığını gör.",
    [
      [
        "Oturma zamanını seç",
        "Bir meydanda yerler 10–12, diğerinde 13–15 arasında kullanılıyor. Her iki kullanımda da on yer doludur.",
      ],
      [
        "Gölgenin saatini izle",
        "Bu örnekte örtü 11–13 arasında on yeri gölgeler. Saat şeritlerinde renklerin üst üste geldiği bölgeyi bul.",
      ],
      [
        "Yer-saatleri say",
        "Sabah kullanımında 11–12 arasında 10 gölgeli yer-saat oluşur. Öğleden sonra kullanımı gölgeyle süre bakımından çakışmaz.",
      ],
    ],
    (g, t) => {
      const hour = 10 + 5 * t,
        am = g.choice !== 1,
        occupied = am ? hour >= 10 && hour < 12 : hour >= 13 && hour < 15,
        shade = hour >= 11 && hour < 13;
      for (let i = 0; i < 10; i++) {
        const x = 115 + 63 * i;
        box(g, x - 16, 162, 33, 14, earth, gold);
        g.line(x - 10, 178, x - 10, 194, edge, 3);
        g.line(x + 11, 178, x + 11, 194, edge, 3);
        if (occupied) person(g, x, 155, gold, 1);
      }
      if (shade)
        shape(
          g,
          [
            [70, 101],
            [707, 101],
            [738, 193],
            [100, 193],
          ],
          "rgba(91,154,175,.48)",
          teal,
        );
      const X = (h) => 112 + (h - 10) * 115;
      for (const [s, e, y, col] of [
        [am ? 10 : 13, am ? 12 : 15, 247, gold],
        [11, 13, 281, teal],
      ]) {
        g.line(X(10), y, X(15), y, edge, 2);
        g.line(X(s), y, X(e), y, col, 7);
      }
      g.line(X(hour), 224, X(hour), 298, paper, 2);
      label(g, 400, 349, "Kullanım ve gölge · saat " + fmt(hour), paper, 21);
    },
    { label: "Meydan kullanımı", options: ["Sabah 10–12", "Öğleden sonra 13–15"] },
  );
  add(
    "emsal-ve-taban-oturumu",
    "Aynı kat alanını yukarı katla",
    "Bir parseldeki toplam alanı özdeş katlara böl. Kat sayısı büyüdükçe binanın zeminde bıraktığı izi oku.",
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
        "Altı katın izini ölç",
        "Son durumda tabanlar 200 ve 300 m² kaplar. Kat alanlarının toplamı her binada başlangıçtaki değerini korur.",
      ],
    ],
    (g, t) => {
      const n = 2 + Math.min(4, Math.floor(5 * t));
      for (let j = 0; j < 2; j++) {
        const x = 77 + j * 385,
          area = (j ? 1800 : 1200) / n,
          w = Math.sqrt(area / 1000) * 160;
        iso(g, x, 273, 165, 150, 6, "#36534e", stone, ink);
        const bx = x + 92 - w * 0.6;
        for (let k = 0; k < n; k++) {
          iso(g, bx, 253 - k * 20, w, w, 18, j ? "#bb9b6c" : "#75b5ac", j ? "#8b6d50" : "#447e77", stone);
          if (w > 35) g.line(bx + 6, 247 - k * 20, bx + w - 5, 247 - k * 20, muted, 1);
        }
        label(g, x + 116, 326, n + " kat · " + fmt(area) + " m² taban", j ? gold : teal, 20);
        label(g, x + 116, 358, "Toplam " + (j ? "1.800" : "1.200") + " m²", muted, 18);
      }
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
      const x = 236 + 234 * ease(t),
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
      label(g, 400, 365, "Yürünen yol " + fmt(20 + 60 * ease(t)) + " m", teal, 24);
    },
  );
  add(
    "yolcu-kilometre-ve-yolculuk",
    "Kaç kişi, yolun ne kadarında?",
    "Yolcuların her biri yürütülen hesaba gittiği mesafe kadar katılır. İkinci durağı geçen yolcuların izlerini takip et.",
    [
      [
        "Otuz kişiyi bindir",
        "İlk iki kilometrede 30 yolcunun tamamı araçtadır. İlk kesit tek başına 60 yolcu-km üretir.",
      ],
      [
        "İnenleri ayır",
        "Bu örnekte ilk durakta 20 kişi iner, 10 kişi araçta kalır. Aynı yolculuk sayısına rağmen kesit doluluğu değişir.",
      ],
      [
        "İkinci izi ekle",
        "On yolcunun dört kilometresi 40 yolcu-km daha verir. Toplam 100 yolcu-km olur. Herkesin üç kilometre gittiği hatta toplam 90 olur.",
      ],
    ],
    (g, t) => {
      const d = 6 * t,
        X = (v) => 96 + v * 101;
      g.line(X(0), 182, X(6), 182, edge, 8);
      for (const s of [0, 2, 6]) {
        dot(g, X(s), 182, 7, gold);
        label(g, X(s), 226, s + " km", muted, 18);
      }
      bus(g, X(d) - 39, 171, 77, teal);
      for (let j = 0; j < 30; j++) {
        const x =
            j < 10
              ? X(d) - 35 + (j % 5) * 15
              : d < 2
                ? X(d) - 35 + (j % 5) * 15
                : X(2) - 46 + ((j - 10) % 10) * 10,
          y =
            j < 10
              ? 104 - Math.floor(j / 5) * 13
              : d < 2
                ? 92 - Math.floor(j / 5) * 12
                : 262 + Math.floor((j - 10) / 10) * 13;
        dot(g, x, y, 3.4, j < 10 ? teal : gold);
      }
      label(g, 400, 347, fmt(30 * Math.min(2, d) + 10 * Math.max(0, d - 2)) + " yolcu-km", paper, 27);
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
      const vals = [12, 6, 2, 2, 6, 12, 2, 6, 2, 12, 6, 2, 2, 6, 12, 2, 6, 2, 12, 6, 2, 12, 6, 2],
        order = vals.map((v, i) => ({ v, i })).sort((q, r) => r.v - q.v || q.i - r.i),
        u = ease(part(t, 0.12, 0.83));
      vals.forEach((v, i) => {
        const pos = order.findIndex((q) => q.i === i),
          x = 66 + mix(i, pos, u) * 28,
          y = 276 - v * 13 - Math.sin(Math.PI * u) * (i % 4) * 7;
        box(g, x, y, 24, v * 13, v === 12 ? gold : v === 6 ? teal : blue);
        for (let j = 2; j < v; j += 2) g.line(x + 2, y + j * 13, x + 22, y + j * 13, edge, 1);
      });
      label(g, 400, 60, "24 saatlik atölye günü", paper, 24);
      label(g, 400, 341, "6 saat × 12 kW    +    8 saat × 6 kW    +    10 saat × 2 kW", muted, 20);
    },
  );
  add(
    "kapasite-faktoru-ve-tam-yuk-saati",
    "Bir günü tam güçlü saatlere katla",
    "Aynı kurulu gücü taşıyan iki üniteyi sekiz saat açık tut. Üretilen enerjinin kaç tam güçlü saate eşdeğer olduğunu hücrelerden oku.",
    [
      [
        "İki megavatlık saati kur",
        "Her büyük çerçeve bir saatte en çok 2 MWh enerji alır. Gün 24 çerçevedir.",
      ],
      [
        "Sekiz saati doldur",
        "Üst ünite çalışırken 2, alttaki 1 MW verir. Yarım güçlü ünitenin her çerçevesi yarı doludur.",
      ],
      [
        "Eşdeğer süreyi oku",
        "İlki 16 MWh ile sekiz tam yük saati, ikincisi 8 MWh ile dört tam yük saati üretir. Kapasite faktörleri 8/24 ve 4/24 olur.",
      ],
    ],
    (g, t) => {
      const h = 8 * ease(t);
      for (let j = 0; j < 2; j++) {
        const y = 86 + j * 135;
        label(g, 400, y - 20, j ? "1 MW ile çalışan" : "2 MW ile çalışan", j ? gold : teal);
        for (let i = 0; i < 24; i++) {
          const x = 64 + i * 28,
            f = clamp(h - i) * (j ? 0.5 : 1);
          box(g, x, y, 24, 44, ink, edge);
          if (f) g.rect(x + 2, y + 42 - 40 * f, 20, 40 * f, j ? gold : teal);
        }
        label(
          g,
          400,
          y + 79,
          fmt(h * (j ? 1 : 2)) + " MWh   ·   " + fmt(h * (j ? 0.5 : 1)) + " tam yük saati",
          muted,
          19,
        );
      }
    },
  );
  add(
    "yerinde-elektrik-kullanimi",
    "Güneş varken çamaşır makinesini çalıştır",
    "Üretim ve tüketim günlük olarak eşit olsa bile saatleri uyuşmayabilir. Bir cihazı geceden güne taşıdığında şebekeyle alışverişi izle.",
    [
      [
        "Gündüz üretimini yerleştir",
        "Pil olmayan binanın güneş panelleri gündüz 12 kWh üretir. Başta bütün tüketim gecededir.",
      ],
      [
        "Tüketimi gündüze al",
        "Cihazları güneşli saatlere kaydırdıkça üretimin daha büyük bölümü binanın içinde kullanılır.",
      ],
      [
        "İki sayacı izle",
        "Tüketimin 8 kWh’si gündüze taşınırsa yerinde 8 kWh kullanılır. Gündüz 4 kWh dışarı verilir ve gece 4 kWh alınır.",
      ],
    ],
    (g, t) => {
      const used = 8 * ease(t);
      sun(g, 153, 83, 19);
      shape(
        g,
        [
          [151, 169],
          [253, 98],
          [354, 169],
        ],
        "#466578",
        blue,
      );
      box(g, 172, 170, 158, 109, stone, muted);
      for (let k = 0; k < 5; k++) g.line(194 + k * 21, 143 - k * 8, 233 + k * 21, 159 - k * 8, blue, 2);
      box(g, 232, 210, 40, 68, ink, edge);
      for (let j = 0; j < 12; j++) {
        const xx = 389 + (j % 4) * 32,
          yy = 144 + Math.floor(j / 4) * 32;
        dot(g, xx, yy, 8, j < Math.round(used) ? teal : gold);
      }
      const sx = 627;
      g.path(
        [
          [sx - 24, 272],
          [sx, 109],
          [sx + 24, 272],
        ],
        muted,
        4,
      );
      g.line(sx - 46, 155, sx + 46, 155, muted, 3);
      g.line(sx - 33, 189, sx + 33, 189, muted, 3);
      arrow(g, 349, 245, 582, 245, gold);
      label(g, 256, 337, "Evde " + fmt(used) + " kWh", teal);
      label(g, 569, 337, "Dışarı " + fmt(12 - used) + " kWh", gold);
    },
  );
  add(
    "fotovoltaikte-sicaklik-katsayisi",
    "Aynı ışıkta ısınan iki panel",
    "Hücreler ısınırken ışınımı sabit tut. İki modülün güç etiketindeki sıcaklık katsayısını aynı sıcaklık değişimiyle dene.",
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
      const u = ease(t);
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
        label(g, x + 110, 275, fmt(25 + 25 * u) + " °C", rose, 18);
        label(g, x + 110, 330, fmt(400 - (j ? 30 : 40) * u) + " W", j ? gold : teal, 27);
        label(g, x + 110, 363, j ? "−%0,3 / °C" : "−%0,4 / °C", muted, 18);
      }
    },
  );
  add(
    "ruzgar-hizinin-dagilimi",
    "Ortalama rüzgârın sakladığı güç",
    "İki eş süreli rüzgârı aynı alandan geçir. Hızlar ortalama altıyı korurken hava akımının taşıdığı güç yoğunluğu nasıl değişir?",
    [
      [
        "Eş süreleri ayır",
        "Soldaki ve sağdaki hava akımları günün birer yarısını temsil eder. Başlangıçta ikisi de 6 m/s hızındadır.",
      ],
      [
        "Birini yavaşlat, ötekini hızlandır",
        "Son hızlar 4 ve 8 m/s olur. Yoğunluk sabitken birim alandan geçen kinetik güç hızın küpüyle ölçeklenir.",
      ],
      [
        "Günün ortalamasını al",
        "Yoğunluk 1,2 kg/m³ ise güçler 38,4 ve 307,2 W/m², ortalamaları 172,8 W/m² olur. Sabit 6 m/s için değer 129,6 W/m²’dir.",
      ],
    ],
    (g, t) => {
      const u = ease(t);
      for (let j = 0; j < 2; j++) {
        const x = 60 + j * 381,
          v = 6 + (j ? 2 : -2) * u,
          cx = x + 189,
          cy = 176;
        for (let i = 0; i < 22; i++) {
          const xx = x + ((i * 37 + t * 160 * (j ? 1.3 : 0.75)) % 285),
            yy = 99 + ((i * 19) % 137);
          g.line(xx, yy, xx + v * 1.6, yy, edge, 2);
        }
        g.line(cx, cy, cx, 279, muted, 5);
        for (let i = 0; i < 3; i++) {
          const ph = (i * 2 * Math.PI) / 3 + t * (j ? 6 : 4);
          shape(
            g,
            [
              [cx, cy],
              [cx + 54 * Math.cos(ph), cy + 54 * Math.sin(ph)],
              [cx + 23 * Math.cos(ph + 0.27), cy + 23 * Math.sin(ph + 0.27)],
            ],
            j ? gold : teal,
            j ? gold : teal,
          );
        }
        dot(g, cx, cy, 6, paper);
        label(g, cx, 321, fmt(v) + " m/s", paper, 23);
        label(g, cx, 355, fmt(0.6 * v ** 3) + " W/m²", j ? gold : teal);
      }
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
        "Her metri 18 W veya 10 W kaybeden iki hattı 100 metreye kadar uzat. Kıvrımlı izler çevreye verilen ısıyı gösterir.",
      ],
      [
        "Bir günü hesapla",
        "100 metrede anlık kayıplar 1.800 ve 1.000 W’tır. 24 saatlik enerji kaybı sırasıyla 43,2 ve 24 kWh olur.",
      ],
    ],
    (g, t) => {
      const u = ease(t),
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
  );
  add(
    "isi-pompasinda-mevsimsel-performans",
    "Aynı ısıyı iki mevsime paylaştır",
    "Binanın istediği ısı sabit. Isının hangi kısmı daha soğuk günlere denk gelirse gereken elektrik o oranda değişir.",
    [
      [
        "1.200 kWh ısıyı ayır",
        "Ilık bölümde her elektrik birimi dört, soğuk bölümde iki ısı birimi sağlar. Kutular teslim edilen ısıyı temsil eder.",
      ],
      [
        "Isıyı soğuk döneme taşı",
        "Soğuk döneme geçen her ısı dilimi daha çok elektrik ister. Alttaki işaretler gereken elektrik payını gösterir.",
      ],
      [
        "Yarı yarıya böl",
        "600 kWh ılık ve 600 kWh soğuk ısı için toplam elektrik 150 + 300 = 450 kWh. Mevsimlik oran 1.200 / 450, yaklaşık 2,67’dir.",
      ],
    ],
    (g, t) => {
      const share = 0.5 * ease(t),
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
        label(g, x + 107, 288, fmt(L) + " kWh ısı", col, 20);
        label(g, x + 107, 321, fmt(L / (j ? 2 : 4)) + " kWh elektrik", muted, 17);
      }
      label(g, 400, 376, "Mevsimlik oran " + fmt(1200 / (mild / 4 + cold / 2)), paper, 24);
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
        "60 derecede oku",
        "Kosinüs 0,5 olduğundan doğrudan bileşen 400 W/m² kalır. Örnekteki 100 W/m² sabit yayılı katkı eklenirse toplam 500 W/m² olur.",
      ],
    ],
    (g, t) => {
      const angle = (Math.PI / 3) * ease(t),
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
  );
  add(
    "pompajli-depolamada-enerji",
    "İki hazne arasında bir düşü",
    "Üst haznenin kotunu artır ve alt hazneyi sabit tut. Aynı kütlede su düşü yüksekliğiyle orantılı enerji taşır.",
    [
      [
        "Hacmi sabitle",
        "Üst haznede 1.000 m³ su, yaklaşık bir milyon kilogram vardır. Bu şemada düşü hazneler arasındaki ortalama kot farkıdır.",
      ],
      [
        "Düşüyü artır",
        "Düşü 100 metreye çıktığında yerçekimsel enerji mgh ile büyür. 1 kWh = 3,6 milyon joule dönüşümünü kullan.",
      ],
      [
        "Türbin çıkışını gör",
        "g = 9,81 m/s² ile teorik enerji 272,5 kWh olur. Toplam verimin yüzde 80 alınması 218 kWh elektrik verir.",
      ],
    ],
    (g, t) => {
      const u = ease(t),
        y = 236 - 142 * u;
      shape(
        g,
        [
          [62, y + 38],
          [240, y + 38],
          [405, 266],
          [729, 266],
          [729, 298],
          [62, 298],
        ],
        earth,
        edge,
      );
      tank(g, 85, y, 151, 40, 0.77);
      tank(g, 559, 235, 149, 39, 0.77);
      g.path(
        [
          [236, y + 23],
          [272, y + 23],
          [414, 250],
          [556, 250],
        ],
        muted,
        8,
      );
      const pts = [
        [236, y + 23],
        [272, y + 23],
        [414, 250],
        [556, 250],
      ];
      for (let i = 0; i < 7; i++) dot(g, ...polylinePoint(pts, (t * 1.6 + i / 7) % 1), 3, blue);
      dot(g, 452, 250, 15, ink, teal);
      for (let i = 0; i < 5; i++) {
        const ang = t * 7 + (i * 2 * Math.PI) / 5;
        g.line(452, 250, 452 + 11 * Math.cos(ang), 250 + 11 * Math.sin(ang), teal, 2);
      }
      label(g, 406, 60, "Düşü " + fmt(100 * u) + " m", paper, 24);
      label(g, 400, 350, fmt(272.5 * u) + " kWh depoda   ·   " + fmt(218 * u) + " kWh elektrik", teal, 21);
    },
  );
  add(
    "bekleme-gucu-ve-yillik-tuketim",
    "Küçük bekleme ışığının bir yıllık izi",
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
        "Yılı kapat",
        "365 gün sonunda bir aygıt 29,2 kWh, diğeri 3,65 kWh kullanır. Birincinin bekleme enerjisi sekiz kat büyüktür.",
      ],
    ],
    (g, t) => {
      const days = Math.round(365 * t);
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
    { label: "Saçak derinliği", options: ["0,5 metre", "1 metre"] },
  );
  add(
    "hacimde-yankilanma-suresi",
    "Bir alkış salonu nasıl terk eder?",
    "Sesi bir paket demeti gibi sal. Duvarlardan dönen izlerin sönüşünü hacim ve eşdeğer soğurma alanıyla ilişkilendir.",
    [
      [
        "Bir alkış bırak",
        "İki salonun hacimleri 150 ve 300 m³. Başlangıçta ikisinin de toplam eşdeğer soğurma alanı 30 m².",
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
        label(g, x + w / 2, 289, j ? "300 m³ salon" : "150 m³ salon", muted, 18);
        label(g, x + w / 2, 334, "T₆₀ ≈ " + fmt(rt) + " s", teal, 24);
      }
    },
    { label: "Eşdeğer soğurma alanı", options: ["30 m²", "60 m²"] },
  );
  add(
    "gunisigi-carpani",
    "Bulutlu gökten masaya kalan ışık",
    "Bir odanın iki masasını aynı anda ölç. Dış aydınlık değişirken masalardaki değerlerin belirli paylarla değiştiğini izle.",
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
      const light = 2000 + 8000 * ease(t);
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
        "rgba(179,202,163," + (0.06 + 0.19 * t) + ")",
        null,
      );
      for (let j = 0; j < 3; j++) {
        const x = [150, 376, 612][j],
          y = j ? 218 : 245;
        box(g, x - 33, y, 66, 8, stone, muted);
        g.line(x - 22, y + 7, x - 22, y + 39, edge, 2);
        g.line(x + 21, y + 7, x + 21, y + 39, edge, 2);
        ell(g, x, y - 5, 11, 4, teal);
        label(g, x, 316, ["Dış sensör", "Pencere yanı", "İç masa"][j], muted, 18);
        label(g, x, 356, fmt(light * [1, 0.04, 0.015][j]) + " lx", j ? teal : gold, 23);
      }
    },
  );
  add(
    "birlesimlerde-isil-kopru",
    "Birleşim çizgisi uzadıkça kaçan ısı",
    "Duvarın yalıtım katmanını ve döşeme birleşimini kesitte aç. Çizgi boyunca ilave ısı kaybı, birleşimin uzunluğuyla büyür.",
    [
      [
        "Yüzey hesabını ayır",
        "İki detayın temel yüzey kaybı 120 W ve sıcaklık farkı 20 K. Turuncu çizgi ilave kaybın oluştuğu birleşimi gösterir.",
      ],
      [
        "Birleşim boyunca ilerle",
        "Yüzey alanı hesabına eklenen terim çizgisel katsayı × uzunluk × sıcaklık farkıdır.",
      ],
      [
        "On metreyi karşılaştır",
        "10 m uzunlukta katsayısı 0,20 olan detay 40 W, katsayısı 0,05 olan detay 10 W ekler. Toplamlar 160 ve 130 W olur.",
      ],
    ],
    (g, t) => {
      const u = ease(t);
      for (let j = 0; j < 2; j++) {
        const x = 96 + 371 * j;
        iso(g, x, 250, 46, 171, 142, "#7a8580", stone, edge);
        iso(g, x + 46, 200, 79, 168, 16, "#a98f75", earth, stone);
        g.line(x + 48, 183, x + 48 + 110 * u, 183 - 67 * u, rose, 5);
        for (let i = 0; i < 7; i++) {
          if ((i + 0.3) / 7 > u) continue;
          const xx = x + 48 + i * 15,
            yy = 183 - i * 9;
          arrow(g, xx + 14, yy - 9, xx - (j ? 10 : 30), yy - 9, j ? gold : rose, 6);
        }
        label(g, x + 110, 309, "Ek kayıp " + fmt((j ? 10 : 40) * u) + " W", j ? teal : gold, 20);
        label(g, x + 110, 351, "Toplam " + fmt(120 + (j ? 10 : 40) * u) + " W", paper, 23);
      }
    },
  );
  add(
    "catida-gunes-sogurmasi",
    "Çatıya çarpan ışığı paylaştır",
    "Geçirimsiz iki çatı yüzeyine eşit ışınım gönder. Işın paketlerini geri dönen ve çatı tarafından soğurulan paylara ayır.",
    [
      [
        "Sekiz eş paketi gönder",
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
        for (let i = 0; i < 8; i++) {
          const xx = x + 29 + 25 * i,
            hit = t >= 0.48,
            reflect = i < (j ? 6 : 2);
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
        label(g, x + 119, 331, (j ? 200 : 600) + " W soğurma", j ? teal : rose, 22);
      }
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
          n = j ? 8 : 9,
          cols = j ? 4 : 3;
        box(g, x, y, 72 * s, 60 * s, "#796246", gold);
        for (let i = 0; i < n; i++) {
          const u = part(t, i / (n + 2), (i + 2) / (n + 2));
          if (!u) continue;
          const xx = x + (i % cols) * w,
            yy = y + Math.floor(i / cols) * h;
          box(g, xx + 2, yy + 2, w - 4, (h - 4) * u, j ? "#39605f" : "#446875", j ? teal : blue);
        }
        label(g, x + 112, 336, (j ? "Düşey" : "Yatay") + " · " + n + " parça", paper, 20);
        label(g, x + 112, 368, "Fire %" + (j ? 20 : 10), gold, 19);
      }
    },
  );
  add(
    "iadeli-kaplarda-donus-orani",
    "Her turda biraz eksilen raf",
    "Yüz kaplı bir iade sistemini birkaç tur döndür. Sonraki turda yalnızca bir önceki turdan dönen kaplar kullanılabilir.",
    [
      [
        "İki rafı doldur",
        "Başlangıçta her rafta 100 kap vardır. Kırık ya da eksik kapların yerine yenisi alınmaz.",
      ],
      [
        "İade oranını uygula",
        "Her turda mevcut kap sayısına yüzde 90 veya yüzde 70 iade olasılığı uygulanır. Izgara beklenen miktarın görsel karşılığıdır.",
      ],
      [
        "Üçüncü turu oku",
        "Beklenen sayılar 100 × 0,9³ = 72,9 ve 100 × 0,7³ = 34,3 olur. Tek bir gerçek tur dizisi tam sayılı ve farklı bir sonuç verebilir.",
      ],
    ],
    (g, t) => {
      const n = Math.min(3, Math.floor(3.99 * t));
      for (let j = 0; j < 2; j++) {
        const x = 89 + 380 * j,
          v = 100 * Math.pow(j ? 0.7 : 0.9, n);
        for (let i = 0; i < 100; i++) {
          const xx = x + (i % 10) * 24,
            yy = 73 + Math.floor(i / 10) * 19;
          const f = clamp(v - i);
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
        label(g, x + 107, 301, n + ". tur sonu", muted, 18);
        label(g, x + 107, 345, "Beklenen " + fmt(v) + " kap", j ? gold : teal, 22);
      }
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
    { label: "Ayırma verimi", options: ["%90", "%60"] },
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
          base = j ? 120 : 0,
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
  );
  add(
    "isaretlemede-hedef-genisligi",
    "İmlecin varabileceği pencere",
    "İmlecin başlangıç noktasını sabitle. Hedefin merkezini koruyup tıklanabilir genişliğini büyüttüğünde kabul edilen son konumları gör.",
    [
      [
        "İki merkezi belirle",
        "İlk hedefin merkezi başlangıçtan 96, ikinci hedefinki 192 piksel uzaktadır. Hareket yataydır.",
      ],
      [
        "Hedefleri genişlet",
        "Merkez uzaklıkları değişmezken hedeflerin kabul aralığı 12 pikselden 48 piksele çıkar.",
      ],
      [
        "Güçlük indisini karşılaştır",
        "Shannon biçiminde indis log₂(1 + D/W) olur. W = 48 px iken indisler yaklaşık 1,58 ve 2,32 bittir. Bunlar tahmini süreye çevrilmemiş indislerdir.",
      ],
    ],
    (g, t) => {
      const w = 12 + 36 * ease(t);
      for (let j = 0; j < 2; j++) {
        const x = 140,
          y = 125 + j * 126,
          d = j ? 192 : 96,
          cx = x + d * 2.5,
          ww = w * 2.5;
        g.line(x, y, cx, y, edge, 2);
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
  );
  window.AcelyaScenes.register(scenes);
})();
