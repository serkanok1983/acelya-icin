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
    "Yağmur ne zaman köklerin altına sızar?",
    "İki parselin de sınırı 60 mm. Yağmur başlamadan önce sağdaki bitkinin köklerinde ne kadar yer kaldığını bul. Sonra aynı yağmuru iki parsele de yağdır.",
    [
      ["Boşluğu ölç", "Sağdaki ölçeklerde mavi bölüm eski suyu gösteriyor. Her çentik 15 mm. Soldaki depoda üç, sağdakinde bir çentiklik boşluk var."],
      ["Sınırı izle", "Turkuaz bölüm bu yağmurdan kalan su. Sağdaki ölçekte üst çizgiye geldiğinde yağmurun sürüp sürmediğine bak."],
      ["Suyu izle", "Köklerin altında biriken miktarı yeni tutulan suya ekle. Bu iki sayının toplamı her parselde neye eşit?"],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const rain = Math.round((g.choice ? 15 : 30) * part(t, 0.1, 0.9) * 100) / 100;
      label(g, 400, 32, "Yağış   " + fmt(rain) + " mm", paper, 23);
      g.line(400, 55, 400, 373, edge, 1);
      for (let k = 0; k < 2; k++) {
        const x = 38 + 388 * k;
        const initial = k ? 45 : 15;
        const gain = Math.min(rain, 60 - initial);
        const extra = rain - gain;
        const col = x + 258;
        label(g, x + (k ? 187 : 143), 32, initial + " mm ile başla", blue, 19);
        const soil = g.ctx.createLinearGradient(0, 132, 0, 274);
        soil.addColorStop(0, "#624735");
        soil.addColorStop(1, "#392f32");
        box(g, x, 132, 226, 142, soil, "#836444");
        for (let n = 0; n < 47; n++) {
          const dx = x + 6 + ((n * 67) % 214), dy = 139 + ((n * 41) % 128);
          ell(g, dx, dy, 3 + n % 3, 2, n % 4 ? "#8b735e" : "#c59b6e");
        }
        const stain = g.ctx.createLinearGradient(0, 132, 0, 274);
        stain.addColorStop(0, "#479eaba1");
        stain.addColorStop(1, "#1d779655");
        g.rect(x, 132, 226, 142 * (initial + gain) / 60, stain);
        for (let j = 0; j < 3; j++) {
          const stem = x + 40 + j * 74;
          const sway = Math.sin(12 * t + j) * 2;
          g.line(stem, 132, stem + sway, 89, teal, 3);
          shape(g, [[stem, 115], [stem - 24, 108], [stem - 30, 94], [stem - 12, 98]], leaf, teal, 1);
          shape(g, [[stem + sway, 105], [stem + 12, 89], [stem + 26, 87], [stem + 20, 98]], teal, leaf, 1);
          for (let n = -1; n <= 1; n++) {
            const end = stem + 24 * n;
            g.path([[stem,132], [stem + n * 15,162], [end,185], [end - 5,214], [end + n * 4,250 - 20 * Math.abs(n)]], "#f6dfaa", 2);
            for (let h = 0; h < 3; h++) {
              g.line(end - h, 186 + 12 * h, end + (h % 2 ? -12 : 10), 197 + h * 12, "#ddb178", 1.3);
            }
          }
        }
        g.line(x, 132, x + 226, 132, leaf, 6);
        for (let n = 0; n < 16; n++) {
          const dx = x + 10 + (71 * n) % 205;
          const p = (t * 4 + n * 0.19) % 1;
          if (t < 0.9 && t > 0.02 && (!g.choice || n % 2))
            g.line(dx, 51 + p * 65, dx - 4, 62 + p * 65, blue, 2);
          if (extra > 0 && n % 3 === 0 && t < 0.95)
            droplet(g, dx, 265 + 35 * p, teal, 4);
        }
        g.rect(x, 302 - extra * 1.25, 226, extra * 1.25, "#417e92");
        g.line(x, 303, x + 226, 303, muted);
        box(g, col, 99, 48, 174, ink, muted);
        const mark = amount => 272 - 172 * amount / 60;
        g.rect(col + 1, mark(initial), 46, 272 - mark(initial), "#4478a4");
        g.rect(col + 1, mark(initial + gain), 46, mark(initial) - mark(initial + gain), teal);
        for (let n = 0; n <= 60; n += 15) {
          g.line(col + 40, mark(n), col + 53, mark(n), paper, 2);
          label(g, col + 71, mark(n) + 7, String(n), muted, 18);
        }
        label(g, col + 24, 79, "mm", muted, 18);
        label(g, x + 162, 340, "Köklerde   " + fmt(initial + gain) + " mm", paper, 23);
        label(g, x + 162, 374, "Derinde   " + fmt(extra) + " mm", extra ? teal : muted, 21);
      }
    },
    {
      label: "Yağış yüksekliği",
      options: ["30 mm", "15 mm"],
      results: [
        "Solda 15 mm’ye 30 mm eklendi ve 45 mm oldu. Sağdaki depo ilk 15 mm ile doldu. Yağmurun kalan 15 mm’si köklerin altına geçti.",
        "Solda 30 mm, sağda 60 mm su var. İki parsel de yağmurun 15 mm’sini tuttu. Sağdaki depo tam doldu ve iki parselde de derine geçen su sıfır kaldı.",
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
    "Sarnıç doldu. Taşma kabında kaç litre var?",
    "Birbirinin aynı iki çatıdan gelen suyu izle. Soldaki sarnıç boş, sağdakinde dünden kalan 1.200 litre var. Hangisinde taşma kabına su iner?",
    [
      ["Oluğu izle", "100 m² çatıya her milimetrede 100 litre düşer. Onda sekizi oluğa ulaştığı için iki denemede de sarnıca milimetre başına 80 litre gelir."],
      ["İki rengi ayır", "Sarnıcın mavi bölümünde dünden kalan su, turkuaz bölümünde bu yağmurdan tutulan su var. Depo dolduğunda yeni suyun yolunu takip et."],
      ["Hesabı kapat", "Yeni tutulan suya taşan miktarı ekle. İki günde de bu toplam oluğun getirdiği suya eşit olmalı. Sarnıçta baştan bulunan suyu bu toplama ekler misin?"],
    ],
    (g, t) => {
      const rain = Math.round((g.choice ? 10 : 20) * part(t, 0.08, 0.92) * 100) / 100;
      const inflow = 80 * rain;
      label(g, 400, 31, fmt(rain) + " mm yağış    ·    Oluktan gelen   " + fmt(inflow) + " L", paper, 22);
      for (let k = 0; k < 2; k++) {
        const x = 38 + 386 * k;
        const old = k ? 1200 : 0;
        const held = Math.min(2000 - old, inflow);
        const spill = inflow - held;
        label(g, x + 163, 69, k ? "Başlangıçta 1.200 L" : "Başlangıçta boş", blue, 20);
        const end = x + 177;
        for (let n = 0; n < (g.choice ? 7 : 14); n++) {
          const dx = 13 + n * (g.choice ? 20 : 10);
          const r = (t * 5 + 0.37 * n) % 1;
          if (t < 0.92 && t > 0.01)
            g.line(x + dx, 82 + (19 + dx * 0.11) * r, x + dx - 3, 90 + (19 + dx * 0.11) * r, blue, 2.3);
        }
        shape(g, [[x + 16, 116], [x + 120, 130], [x + 120, 275], [x + 16, 275]], "#393d49");
        for (let j = 0; j < 3; j++)
          for (let n = 0; n < 2; n++) {
            const xx = x + 32 + n * 41, yy = 158 + j * 39;
            box(g, xx, yy, 25, 19, n === j ? gold : "#456077", ink);
            g.line(xx + 12, yy, xx + 12, yy + 19, "#343b40");
          }
        shape(g, [[x,110], [x + 147,127], [x + 147,136], [x,119]], "#c47762", "#f6b784");
        g.path([[x + 142,132], [x + 162,132], [end + 18,132], [end + 18,151]], muted, 6);
        g.path([[x + 142,132], [x + 162,132], [end + 18,132], [end + 18,151]], ink, 3);
        if (t > 0.045 && t < 0.92) {
          const s = (5 * t) % 1;
          dot(g, x + 147 * s, 107 + 17 * s, 4, blue);
          g.line(end + 18, 152, end + 18, 274 - 0.06 * (old + held), teal, 2);
        }
        const top = 274 - 0.06 * old;
        g.rect(end + 2, top, 87, 274 - top, "#4779a4");
        g.rect(end + 2, top - 0.06 * held, 87, 0.06 * held, teal);
        g.path([[end,154], [end,275], [end + 90,275], [end + 90,154], [end + 117,154], [end + 117,173]], paper, 3);
        for (let j = 1; j <= 5; j++) {
          const y = 274 - j * 24;
          g.line(end + 79, y, end + 89, y, ink, 4);
          g.line(end + 79, y, end + 89, y, paper, 2);
        }
        label(g, end + 57, 106, "2.000 L", muted, 18);
        if (spill > 0 && t < 0.92) {
          g.line(end + 90, 154, end + 117, 154, gold, 3);
          droplet(g, end + 117, 177 + 36 * ((6 * t) % 1), gold, 5);
        }
        const side = end + 109;
        g.rect(side, 274 - 0.06 * spill, 42, 0.06 * spill, gold);
        g.path([[side,219], [side,275], [side + 42,275], [side + 42,219]], muted, 3);
        g.line(x + 2, 279, x + 336, 279, edge, 2);
        label(g, x + 165, 307, "Sarnıçta   " + fmt(old + held) + " L", paper, 20);
        label(g, x + 165, 342, "Yeni tutulan   " + fmt(held) + " L", teal, 21);
        label(g, x + 165, 376, "Taşan   " + fmt(spill) + " L", gold, 21);
      }
    },
    {
      label: "Çatıya düşen yağış",
      options: ["20 mm", "10 mm"],
      results: [
        "İki denemede de oluktan 1.600 L geldi. Boş sarnıç suyun tümünü tuttu. Sağda yalnız 800 L yer vardı. Kalan 800 L taşma kabına gitti.",
        "Her sarnıç 800 L yeni su tuttu. Sarnıçlarda son durumda 800 L ve 2.000 L var. İki taşma kabı da boş.",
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
    "İki kar örtüsü eriyince",
    "Dağda yan yana iki örnek aldın. Cetvel aynı kalınlığı gösteriyor. Taneciklerin arasına bak. Hangisinden daha çok su çıkacağını nasıl anlarsın?",
    [
      ["Aynı cetvel", "İki kesit aynı alanı kaplıyor. Sol örnekte karın ortalama yoğunluğu 100, sağda 300 kg/m³. Başlangıçtaki yüzeyi kesik çizgiyle işaretledik."],
      ["Erimiş suyu ölç", "İki örneği de aynı oranda eritiyoruz. Açık renkli kar azalırken altta biriken suyu izle. Bu çizim erimenin ne kadar süreceğini söylemiyor."],
      ["Oranı bul", "Sıvı suyun yoğunluğunu 1.000 kg/m³ aldık. Karın yoğunluğunu bu sayıya böl. Başlangıç kalınlığının hangi kesri kadar su kaldı?"],
    ],
    (g, t) => {
      const depth = g.choice ? 100 : 200;
      const melt = ease(part(t, 0.10, 0.90));
      const bottom = 304, mark = bottom - depth;
      const sky = g.ctx.createLinearGradient(0, 47, 0, bottom);
      sky.addColorStop(0, "#172940");
      sky.addColorStop(1, "#51808e");
      g.rect(32, 46, 736, bottom - 46, sky);
      const ridges = [[32,186],[103,140],[184,190],[264,130],[315,152],[396,73],[480,161],[562,129],[641,176],[721,135],[768,182]];
      shape(g, [...ridges, [768,bottom], [32,bottom]], "#42637b", "#728ca6");
      shape(g, [[349,119],[396,73],[438,117],[409,106],[402,123],[386,103]], "#bfdfed", "#95b4cd");
      shape(g, [[32,226],[162,198],[301,255],[456,198],[602,216],[768,184],[768,bottom],[32,bottom]], "#1e4054");
      for (let i = 0; i < 2; i++) {
        const x = 80 + 404 * i;
        const density = i ? 300 : 100;
        const waterDepth = depth * density / 1000 * melt;
        const waterTop = bottom - waterDepth;
        const snowTop = waterTop - depth * (1 - melt);
        label(g, x + 118, 31, (i ? "Sıkı" : "Seyrek") + " kar   ·   " + density + " kg/m³", paper, 21);
        box(g, x, 62, 236, 242, "#142d41", "#6c9daf");
        if (melt < 1) {
          g.rect(x + 2, snowTop, 232, waterTop - snowTop, "#abc4da");
          for (let j = 0; j < (i ? 150 : 50) * (depth / 100); j++) {
            const py = bottom - (j * 37 + 4) % depth;
            if (py > snowTop + 4 && py < waterTop - 3)
              dot(g, x + 7 + (71 * j + j % 7) % 222, py, 3, "#f8ffff");
          }
          g.line(x + 2, snowTop, x + 234, snowTop, "#ecfbff", 3);
        }
        g.rect(x + 2, waterTop, 232, waterDepth, "#3289b1");
        g.line(x + 2, waterTop, x + 234, waterTop, teal, 3);
        for (let j = 0; j < 12; j++) g.line(x + j * 20, mark, x + j * 20 + 10, mark, gold, 3);
        for (let j = 0; j <= 20; j++) g.line(x - 3, bottom - 10 * j, x - (j % 5 ? 10 : 21), bottom - 10 * j, muted, 1.5);
        const a = x + 255;
        g.path([[a + 6,mark],[a,mark],[a,bottom],[a + 6,bottom]], gold, 2);
        label(g, x + 118, 343, "Kar   " + fmt(depth * (1 - melt) / 10) + " cm", muted, 21);
        label(g, x + 118, 377, "Su   " + fmt(waterDepth) + " mm", teal, 24);
      }
      label(g, 400, 340, "Eriyen pay", muted, 18);
      label(g, 400, 375, "%" + Math.round(melt * 100), gold, 23);
    },
    {
      label: "Karın ilk kalınlığı",
      options: ["20 cm", "10 cm"],
      results: [
        "Başlangıçta 20 cm, yani 200 mm kar vardı. Solda bunun onda biri kadar su kaldı. Sağda aynı kalınlıktan üç kat su çıktı. Su yükseklikleri 20 ve 60 mm.",
        "10 cm kardan solda 10, sağda 30 mm su kaldı. İki miktar da 20 cm karla bulduğunun yarısı. Sağda hâlâ üç kat su var.",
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
    "Su tablası inerken ne kadar su ayrılır?",
    "İki yeraltı kesitinin yatay alanı 1.000’er metrekare. Su seviyeleri birlikte düşüyor. Eşit hacimde zeminden eşit miktarda su ayrılır mı?",
    [
      ["Sınırı bul", "Üstteki kesik çizgi ilk su seviyesini gösteriyor. Onunla hareketli turkuaz çizgi arasında kalan katmana dikkat et."],
      ["Tanelere yaklaş", "Arada kalan hacmin bir bölümünü katı taneler kaplıyor. Gözeneklerde de su tutuluyor. Yalnız yerçekimiyle ayrılan kısmı sayıyoruz."],
      ["Yirmi payı say", "Alttaki yirmi kutu, seviye değişiminin etkilediği zemin hacmini eşit paylara ayırıyor. Renklenen paylar hangi örnekte daha çok?"],
    ],
    (g, t) => {
      const fall = Math.round((g.choice ? 0.5 : 1) * 100 * part(t, 0.06, 0.94)) / 100;
      const top = 119;
      const below = top + 110 * fall;
      label(g, 400, 34, "Düşüş   " + fmt(fall) + " m    ·    Etkilenen hacim   " + fmt(1000 * fall) + " m³", paper, 22);
      for (let i = 0; i < 2; i++) {
        const x = 51 + 389 * i, count = i ? 5 : 2;
        const c = i ? gold : teal;
        label(g, x + 155, 77, "Özgül verim   " + (i ? "0,25" : "0,10"), c, 22);
        box(g, x, 97, 310, 165, "#513f38");
        g.rect(x, top, 310, below - top, "#78604d");
        const fill = g.ctx.createLinearGradient(0, below, 0, 262);
        fill.addColorStop(0, "#3d9daa");
        fill.addColorStop(1, "#2a5575");
        g.rect(x, below, 310, 262 - below, fill);
        for (let r = 0; r < 6; r++) {
          for (let j = 0; j < 9; j++) {
            const offset = (r * 7 + 3 * j) % 5;
            const cx = x + 15 + j * 34 + 2 * (r % 2) + offset;
            const cy = 110 + 27 * r + offset;
            const size = 10 + offset;
            if (cy + 10 < below && cy > top) {
              ell(g, cx, cy, size + 2, 11 + (i ? 0 : 2), "#48879e");
              if (cy + 37 > below && (j + 2 * r) % 5 < count && t < 0.87)
                droplet(g, cx, mix(cy + 9, below, (below - cy - 10) / 27), teal, 3);
            }
            ell(g, cx, cy, size, 8 + offset * 0.6, "#403d3c", "#a98c70");
            ell(g, cx - 4, cy - 3, 4, 2, "#8c7962");
          }
        }
        for (let j = 0; j < 16; j++) g.line(x + j * 19, top, x + 9 + j * 19, top, paper, 2);
        g.line(x, below, x + 310, below, teal, 3);
        g.path([[x + 315, top], [x + 325, top], [x + 325, below], [x + 315, below]], paper, 2);
        for (let j = 0; j < 20; j++) {
          const left = x + j * 15.6;
          g.rect(left, 282, 12, 26, stone);
          if (j < count) g.rect(left, 282, 12, 26 * ease(part(t, 0.14 + j * 0.055, 0.31 + j * 0.055)), c);
        }
        label(g, x + 155, 343, "20 paydan " + (i ? "5’i" : "2’si"), muted, 20);
        label(g, x + 155, 377, "Ayrılan su   " + fmt(fall * 1000 * count / 20) + " m³", c, 23);
      }
    },
    {
      label: "Su tablasındaki düşüş",
      options: ["1 m", "0,5 m"],
      results: [
        "Her kesitte 1.000 m³ zemin etkilendi. Solda yirmi payın ikisi, sağda beşi kadar su ayrıldı. Hacimler 100 ve 250 m³. Sağdaki su soldakinin 2,5 katı.",
        "Yarım metrelik düşüş her örnekte 500 m³ zemini etkiledi. Bunun solda 50, sağda 125 m³’ü kadar su ayrıldı. Hacimlerin oranı yine 2,5.",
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
    "İki dakika yürü, kaç dakika bekle?",
    "İlk otobüsten saat 08.03’te iniyorsun. Diğer perona yürümek iki dakika. İki tarifede de otobüsler on iki dakikada bir kalkıyor. Seçtiğin tarifede ilk hangi araca yetişirsin?",
    [
      ["İlk otobüsten in", "Saat 08.03’te başlıyorsun. Sarı iz iki peron arasındaki yürüyüşünü gösteriyor. Hangi dakika işaretinde perona varacağını bul."],
      ["İlk kalkışı bul", "Perona 08.05’te vardın. Sahnenin altındaki çizgide ilk yetişebileceğin kalkışın yerini bul. Bekleme süren burada başlıyor."],
      ["Beklemeyi ölç", "Yürüdüğün sarı parçayı dışarıda bırak. Turkuaz şeridin kaç dakika sürdüğünü say. Öteki tarifeye geçtiğinde hangi parça değişiyor?"],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const depart = g.choice ? 6 : 12;
      const minute = 3 + Math.round(11 * t * 60) / 60;
      const walk = part(minute, 3, 5);
      const wait = Math.max(0, Math.min(depart, minute) - 5);
      const ticks = Math.round(minute * 60);
      const elapsed = d => Math.floor(Math.round(60 * d) / 60) + " dk " + Math.round(60 * d) % 60 + " sn";
      const clock = "08." + String(Math.floor(ticks / 60)).padStart(2,"0") + "." + String(ticks % 60).padStart(2,"0");
      const road = g.ctx.createLinearGradient(0, 72, 0, 200);
      road.addColorStop(0, "#24435a");
      road.addColorStop(1, "#537480");
      g.rect(28, 66, 744, 138, road);
      for (let j = 0; j < 19; j++) {
        const x = 29 + j * 39;
        const h = 30 + ((j * 37) % 80);
        g.rect(x, 202 - h, 35, h, "#213844");
        for (let k = 0; k < 3; k++)
          for (let n = 0; n < (h - 10) / 16; n++)
            g.rect(x + k * 9 + 5, 210 - h + n * 16, 5, 7, (n + j + k) % 7 ? "#385565" : "#b39163");
      }
      label(g, 127, 43, "İniş   08.03", gold, 21);
      label(g, 400, 43, clock, paper, 25);
      label(g, 647, 43, g.choice ? "Kalkış   08.06" : "Kalkış   08.12", teal, 21);
      const line = 205;
      g.rect(28, 202, 744, 11, edge);
      for (let j = 0; j < 34; j++) g.rect(33 + j * 22, 206, 13, 3, muted);
      const leftBus = 65 - 200 * ease(part(minute, 3.12, 4.5));
      const rightBus = 550 + 256 * ease(part(minute, depart, depart + 1.7));
      g.ctx.save();
      g.ctx.beginPath();
      g.ctx.rect(28, 70, 744, 144);
      g.ctx.clip();
      bus(g, leftBus, 194, 128, blue);
      bus(g, rightBus, 194, 135, teal);
      for (const xx of [216, 510]) {
        g.line(xx - 13, 200, xx - 13, 128, paper, 3);
        g.rect(xx - 28, 118, 30, 15, gold);
      }
      const px = mix(216, 510, walk);
      g.line(216, line, px, line, gold, 5);
      if (minute < depart) {
        const stride = walk < 1 ? Math.cos(walk * 14 * Math.PI) : 0.6;
        const height = 180 - Math.abs(stride) * 3;
        dot(g, px, height - 17, 7, gold);
        g.line(px, height - 7, px + 1, height + 9, gold, 9);
        g.line(px, height, px + stride * 8, height + 6, gold, 5);
        for (const sign of [-1,1]) g.line(px, height + 9, px + sign * stride * 8, 199, paper, 4);
      } else dot(g, rightBus + 105, 161, 5, gold);
      g.ctx.restore();
      const x = m => 62 + 48 * m;
      g.line(x(0), 279, x(14), 279, edge, 6);
      for (let k = 0; k <= 14; k++) {
        g.line(x(k), 267, x(k), 292, muted, 1.5);
        label(g, x(k), 321, k, muted, 19);
      }
      if (!g.choice) dot(g, x(0), 279, 7, edge, teal);
      dot(g, x(depart), 279, 10, ink, teal);
      g.line(x(3), 279, x(3 + 2 * walk), 279, gold, 7);
      if (wait > 0) g.line(x(5), 279, x(5 + wait), 279, teal, 7);
      g.line(x(minute), 248, x(minute), 296, paper, 2);
      dot(g, x(minute), 279, 5, paper);
      label(g, 400, 246, "08.00’den sonra geçen dakika", paper, 18);
      label(g, 201, 370, "Yürüyüş   " + elapsed(2 * walk), gold, 22);
      label(g, 579, 370, "Bekleme   " + elapsed(wait), teal, 22);
    },
    {
      label: "İkinci hattın tarifesi",
      options: ["0, 12, 24…", "6, 18, 30…"],
      results: [
        "08.00 aracı çoktan gitmişti. 08.05’te perona varıp 08.12’ye kadar 7 dakika bekledin. İki dakika yürüyüşle birlikte aktarma 9 dakika sürdü.",
        "08.05’te perona varıp 08.06 aracına yetiştin. Yalnız 1 dakika bekledin. Yürüyüşle birlikte aktarma 3 dakika sürdü.",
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
    "Geçit on metre kayarsa yol ne kadar uzar?",
    "İki kapı tam karşılıklı. Geçidin yerini değiştirip yolu yukarıdan izle. Geçide varınca yürüdüğün kaldırım mesafesini aklında tut. İkinci kaldırımda sana ne kadar yol kalacak?",
    [
      ["Kapıdan çık", "Geçit iki kapının hizasından ayrılıyor. Alt kaldırımda geçide kadar gittiğin yolu sarı çizgiden oku."],
      ["Karşıya geç", "Geçidin yeri değişse de iki kaldırım arasındaki uzaklık sabit. Mavi çizginin cetvelde kaç metreye karşılık geldiğini bul."],
      ["Geri dön", "Üst kaldırımda hedef kapıya yönel. Alttaki şeritte aynı uzunlukta iki sarı bölüm var. Hangi ikisini toplarsan yalnız dolambacı bulursun?"],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const shift = (g.choice ? 10 : 30) * ease(part(t, 0, 0.15));
      const left = 207, cross = left + 9 * shift;
      const path = shift * 2 + 20;
      const travel = path * part(t, 0.15, 0.97);
      const out = Math.min(shift, travel);
      const across = Math.min(20, Math.max(0, travel - shift));
      const back = Math.max(0, travel - shift - 20);
      g.rect(30, 23, 740, 288, "#36515a");
      g.rect(30, 77, 740, 180, "#212f3b");
      for (const y of [77, 257]) g.line(31, y, 769, y, muted, 3);
      for (let i = 0; i < 22; i++) {
        const x = 42 + i * 34;
        g.line(x, 167, x + 16, 167, "#859ca7", 2);
      }
      for (const y of [24, 280]) {
        for (let i = 0; i < 7; i++) {
          const x = 72 + i * 90;
          if (Math.abs(x + 32 - left) < 92) continue;
          box(g, x, y + 1, 62, 27, i % 2 ? "#774d45" : "#4e6358", ink);
          g.line(x + 1, y + 13, x + 61, y + 13, muted, 1);
        }
        for (const x of [62, 716, 742]) {
          const cy = y === 24 ? 61 : 274;
          dot(g, x + 4, cy + 3, 12, "#243942");
          dot(g, x, cy, 12, leaf, ink);
          dot(g, x - 3, cy - 3, 7, "#4d9d77");
        }
      }
      for (let y = 84; y < 250; y += 16) g.rect(cross - 20, y, 40, 8, "#b6c5cc");
      g.line(left, 53, left, 74, paper, 3);
      g.line(left, 259, left, 280, paper, 3);
      g.rect(left - 23, 47, 46, 6, teal);
      g.rect(left - 23, 280, 46, 6, gold);
      label(g, left, 40, "Hedef", teal, 18);
      label(g, left, 305, "Başlangıç", gold, 18);
      for (let j = 0; j < 14; j++) g.line(left, 81 + 13 * j, left, 86 + 13 * j, muted, 2);
      const x = left + 9 * (out - back), y = 257 - 9 * across;
      g.path([[left,257],[cross,257],[cross,77],[left,77]], "#102633", 9);
      g.line(left, 257, left + out * 9, 257, gold, 5);
      if (across) g.line(cross, 257, cross, y, blue, 5);
      if (back) g.line(cross, 77, x, 77, gold, 5);
      dot(g, x, y, 11, ink, paper);
      dot(g, x, y, 5, gold);
      const cx = 645;
      box(g, cx - 86, 106, 172, 122, ink, edge);
      label(g, cx, 136, "Yürüdün", muted, 19);
      label(g, cx, 171, fmt(travel) + " m", paper, 25);
      label(g, cx, 210, "Geçit   20 m", blue, 18);
      const a = 400 - path * 4.5;
      const b = a + shift * 9;
      g.line(a, 337, a + path * 9, 337, edge, 7);
      g.line(a, 337, a + out * 9, 337, gold, 7);
      if (across) g.line(b, 337, b + across * 9, 337, blue, 7);
      if (back) g.line(b + 180, 337, b + 180 + 9 * back, 337, gold, 7);
      if (t >= 0.15) {
        label(g, a + shift * 4.5, 377, shift + " m", gold);
        label(g, 400, 377, "20 m", blue);
        label(g, b + 180 + shift * 4.5, 377, shift + " m", gold);
      }
    },
    {
      label: "Geçidin hedef hizasına uzaklığı",
      options: ["30 m", "10 m"],
      results: [
        "Geçide kadar 30 m, karşıya 20 m, kapıya dönmek için 30 m yürüdün. İki kaldırımda 60 m, yolun tamamında 80 m katettin.",
        "Geçide kadar 10 m ve karşı kaldırımda 10 m yürüdün. Kaldırımlardaki toplam 20 m, karşıya geçişle birlikte bütün yol 40 m oldu.",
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
    "Bir günün saatlerini karıştırırsan sayaç değişir mi?",
    "Her sütun bir saat, her küçük tuğla 2 kWh. Yukarıda saatler gece yarısından başlıyor. Aşağıya önce en yüksek sütunları taşı.",
    [
      ["Altı saati bul", "Sarı sütunlar hangi saatlerde karşına çıktı? Yüksekliklerini değiştirmeden yan yana getir. Altısının enerjisini tuğlaları sayarak bul."],
      ["Ortayı doldur", "Her yeşil sütun üç tuğla taşıyor. Sekizini alta aldığında alt sıradaki sayaç kaç kilovatsaate varacak?"],
      ["İki sırayı oku", "Üstte öğle vaktiyle ilgili bir soruyu yanıtlayabilirsin. Altta ise yükün en az 6 kW olduğu saatleri bir bakışta sayabilirsin. İki sıranın toplam enerjisini karşılaştır."],
    ],
    (g, t) => {
      const peak = g.choice ? 10 : 12;
      const hourly = [2, 2, 2, 2, 2, 6, 6, peak, peak, 6, 6, 2, 2, 6, peak, peak, 6, peak, 6, peak, 6, 2, 2, 2];
      const order = hourly.map((power, i) => ({ power, i })).sort((a, b) => b.power - a.power || a.i - b.i);
      const x = i => 64 + 28 * i;
      const color = power => power === peak ? gold : power === 6 ? teal : blue;
      const bricks = (xx, base, power, c) => {
        for (let j = 0; j < power / 2; j++) {
          const y = base - (j + 1) * 14;
          g.rect(xx + 2, y, 24, 12, c);
          g.rect(xx + 2, y, 24, 2, "#ffffff33");
        }
      };
      g.text(64, 32, "Günün akışı", 22, paper);
      g.text(736, 32, "24 saatte " + (6 * peak + 68) + " kWh", 22, paper, "right");
      for (let i = 0; i <= 24; i += 6) {
        g.line(x(i), 48, x(i), 135, edge, 1);
        label(g, x(i), 159, String(i).padStart(2, "0") + ".00", muted, 18);
      }
      hourly.forEach((power, i) => bricks(x(i), 132, power, color(power)));
      let total = 0, count = 0;
      for (const [rank, { power, i }] of order.entries()) {
        const progress = part(t, 0.008 + rank * 0.037, 0.115 + rank * 0.037);
        if (!progress) continue;
        if (progress === 1) {
          total += power;
          count++;
          bricks(x(rank), 302, power, color(power));
        } else {
          const up = x(i) + 14, down = x(rank) + 14;
          const u = ease(progress);
          const y = mix(172, 302 - 7 * power, u);
          const xx = mix(up, down, u);
          const c = color(power);
          g.line(up, 172, down, 302 - 7 * power, "#516470", 1.5);
          dot(g, xx, y, 7, c, ink);
          box(g, up - 13, 131 - 7 * power, 26, 7 * power + 2, null, paper);
        }
      }
      for (const [start, n, power] of [[0, 6, peak], [6, 8, 6], [14, 10, 2]]) {
        g.line(x(start) + 4, 309, x(start + n) - 4, 309, color(power), 3);
        label(g, x(start + n / 2), 338, n + " sa × " + power + " kW", color(power), 20);
      }
      label(g, 400, 380, "Sıralanan " + count + " saat   ·   " + total + " kWh", paper, 24);
    },
    {
      label: "En yüksek saatlik yük",
      options: ["12 kW", "10 kW"],
      results: [
        "Sarı sütunlar 6 × 12 = 72 kWh, diğerleri 48 ve 20 kWh ekliyor. Saatleri yeniden dizince 140 kWh korunuyor. Öğle vaktini alttaki sıradan okuyamıyorsun.",
        "Sarı sütunlar birer tuğla kısaldı. Altı saatin katkısı 60 kWh, günün toplamı 128 kWh oldu. 12 kWh’lik değişim bu altı saatte gücün azalmasından geliyor.",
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
    "Paneli güneşin gözünden gör",
    "Işık yukarıdan geliyor. Paneli çevirirken altındaki sarı izin genişliğine bak. Panelin hangi uçları bu izi belirliyor?",
    [
      ["Karşıdan bak", "Başlangıçta beyaz kesikli çizgi panelden yukarıya, doğrudan ışık kaynağına uzanıyor. Bu çizgi yüzeyin normali."],
      ["İzi ölç", "Panelin iki ucundan aşağı inen çizgiler arasındaki ışınları izle. Sarı iz daralırken kenardaki ışınlar nereye gidiyor?"],
      ["Çemberde bul", "Sağdaki birim yarıçap panelle aynı açı kadar döndü. Yatay bileşeni oku. 800 W/m² ile bu oranı çarpınca paneldeki doğrudan ışınımı bulursun."],
    ],
    (g, t) => {
      const deg = (g.choice ? 30 : 60) * ease(t);
      const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      const x = 221, y = 189, r = 147, w = r * c, h = r * s;
      const glow = g.ctx.createLinearGradient(0, 35, 0, 325);
      glow.addColorStop(0, "#ffd68c42");
      glow.addColorStop(1, "#ff954500");
      shape(g, [[x-w, 32], [x+w, 32], [x+w, y+h], [x-w, y-h]], glow, null);
      g.ctx.lineCap = "butt";
      for (let j = -12; j <= 12; j++) {
        const u = j * 14.5;
        const hit = Math.abs(u) <= w;
        const end = hit ? y + u * s / c : 332;
        g.line(x + u, 32, x + u, end, hit ? "#e5a75173" : "#385260", 1.5);
        const travel = (t * 660 + (j + 12) * 41) % 95;
        for (let dy = travel + 32; dy < end; dy += 95)
          g.line(x + u, dy, x + u, Math.min(end, dy + 18), hit ? gold : muted, 3);
      }
      g.ctx.setLineDash([6, 5]);
      for (const k of [-1, 1]) g.line(x + k*w, y + k*h, x + k*w, 344, gold, 2);
      g.line(x, y, x + 130*s, y - 130*c, paper, 4);
      g.ctx.setLineDash([]);
      g.ctx.save();
      g.ctx.translate(x, y);
      g.ctx.rotate(a);
      box(g, -r, -7, 2*r, 14, "#214e78", teal);
      for (let j = -7; j <= 7; j++) g.line(j*19, -6, j*19, 6, blue, 2);
      dot(g, 0, 0, 8, ink, paper);
      g.ctx.restore();
      g.line(x-r, 345, x+r, 345, edge, 6);
      g.line(x-w, 345, x+w, 345, gold, 7);
      label(g, x, 380, "İzdüşüm   %" + fmt(100*c), gold, 23);

      const ox = 526, oy = 228, radius = 155;
      label(g, 609, 39, "Açı   " + fmt(deg) + "°", paper, 25);
      const curve = Array.from({length: 61}, (_, j) => [ox + radius*Math.cos(j*Math.PI/120), oy - radius*Math.sin(j*Math.PI/120)]);
      g.path(curve, edge, 3);
      const X = ox + radius*c, Y = oy - radius*s;
      shape(g, [[ox,oy], [X,oy], [X,Y]], "#31444a", null);
      g.line(ox, oy-165, ox, oy+10, muted, 2);
      g.line(ox, oy, ox+171, oy, muted, 2);
      g.line(X, oy, X, Y, blue, 3);
      g.line(ox, oy, X, Y, teal, 5);
      g.line(ox, oy, X, oy, gold, 6);
      dot(g, X, Y, 8, teal, ink);
      label(g, 610, 282, "cos θ = " + (Math.round(1000*c)/1000).toLocaleString("tr-TR"), gold, 21);
      label(g, 610, 343, fmt(800*c) + " W/m²", paper, 29);
      label(g, 610, 379, "Doğrudan ışınım", muted, 20);
    },
    {
      label: "Normal ile ışın arasındaki son açı",
      options: ["60°", "30°"],
      results: [
        "60°’de sarı iz ilk genişliğinin yarısına indi. Çemberdeki yatay bileşen 0,5. Panelin her metrekaresine 800 × 0,5 = 400 W doğrudan ışık düşüyor.",
        "30°’de iz ilk genişliğinin yaklaşık %86,6’sı kadar. Yatay bileşen √3/2. Her metrekareye yaklaşık 693 W doğrudan ışık düşüyor.",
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
    "Aynı sürede hangi sayaç kaç tur atar?",
    "İki aygıt da günde 20 saat bekliyor. Bir tam tur 1 kWh. Sayaçların ibrelerini ve arkalarında bıraktıkları dolu kutuları birlikte izle.",
    [
      ["Bir günü hesapla", "Her gün 4 W çeken aygıta 80 Wh, 0,5 W çeken aygıta 10 Wh ekleniyor. Bir kilovatsaati hangisi önce tamamlar?"],
      ["Turları say", "İbre tepeye her dönüşünde alttaki kutulardan biri doluyor. Tam turlara ibrenin o an gösterdiği kesri de ekle."],
      ["Farkı bul", "Geçen gün sayısını değiştir. Sayaçların farkı ile birbirlerine oranı aynı biçimde mi değişiyor?"],
    ],
    (g, t) => {
      const limit = g.choice ? 180 : 365;
      const days = Math.round(t * limit);
      label(g, 400, 32, days + " gün   ·   " + fmt(days * 20) + " saat bekleme", paper, 22);
      for (const j of [0, 1]) {
        const x = j ? 592 : 208, y = 152, c = j ? teal : gold;
        const wh = (j ? 10 : 80) * days;
        const full = Math.floor(wh / 1000);
        const phase = (wh % 1000) / 1000;
        const at = (u, r) => [x + r * Math.sin(u * 2 * Math.PI), y - r * Math.cos(u * 2 * Math.PI)];
        dot(g, x, y, 94, "#192e39", edge);
        dot(g, x, y, 80, null, stone);
        g.ctx.lineCap = "butt";
        for (let k = 0; k < 40; k++) {
          g.line(...at(k / 40, k % 5 ? 75 : 69), ...at(k / 40, 79), k % 5 ? muted : paper, k % 5 ? 1.5 : 3);
        }
        const a = -Math.PI / 2;
        g.ctx.beginPath();
        g.ctx.arc(x, y, 86, a, a + phase * Math.PI * 2);
        g.ctx.strokeStyle = c;
        g.ctx.lineWidth = 7;
        g.ctx.stroke();
        dot(g, x, y - 86, 4, paper);
        dot(g, ...at(phase, 86), 7, c, ink);
        g.line(...at(phase, 51), ...at(phase, 76), c, 3);
        label(g, x, 143, j ? "0,5 W" : "4 W", c, 22);
        label(g, x, 177, fmt(wh / 1000) + " kWh", paper, 21);
        for (let i = 0; i < 30; i++) {
          const left = x - 155 + (i % 15) * 21, top = 265 + 23 * Math.floor(i / 15);
          g.rect(left, top, 17, 17, i < full ? c : "#344755");
          if (i === full) g.rect(left, top + 17 * (1 - phase), 17, 17 * phase, c);
        }
        label(g, x, 333, full + " tam tur", c, 20);
      }
      label(g, 400, 382, "Fark   " + fmt((70 * days) / 1000) + " kWh", paper, 24);
    },
    {
      label: "Beklemenin sürdüğü gün sayısı",
      options: ["365 gün", "180 gün"],
      results: [
        "365 günde soldaki sayaç 29,2 kWh, sağdaki 3,65 kWh gösteriyor. Fark 25,55 kWh. Tam tur sayılarının yanına son turun kesrini de ekledin.",
        "180 günde sayaçlar 14,4 ve 1,8 kWh gösteriyor. Aradaki fark 12,6 kWh. Bekleme süresi kısalınca iki toplam da küçüldü ama soldaki hâlâ sağdakinin sekiz katı.",
      ],
    },
  );
  add(
    "sacak-geometrisi-ve-golge",
    "Güneş yükselince gölge nereye gider?",
    "Saçağın ucundan geçip duvara ulaşan ışını izle. Pencereyi tam karşıdan gördüğünde aynı sınırı bulabilir misin?",
    [
      ["İki görünüş", "Solda cepheyi yandan, sağda pencereyi karşıdan görüyorsun. Başlangıçta güneş ufkun 15° üzerinde. Sarı ışının duvara değdiği yeri bul."],
      ["Üçgeni kur", "Saçakla duvar dik açı yapıyor. Güneş yükseldikçe üçgenin yatay kenarı sabit kalıyor. Düşey kenar pencerenin ne kadarını kaplıyor?"],
      ["45°’de ölç", "Son üçgenin iki dik kenarı eşit. Saçağın derinliğini iki metrelik pencerenin yüksekliğine böl. Sağda kaç bölme gölgede kaldı?"],
    ],
    (g, t) => {
      const depth = g.choice ? 1 : 0.5, deg = 15 + 30*t;
      const angle = deg * Math.PI / 180;
      const x = 344, y = 130, tip = x - 90*depth, h = 90*depth*Math.tan(angle);
      const sky = g.ctx.createLinearGradient(0, 57, 0, 314);
      sky.addColorStop(0, "#1c3f59");
      sky.addColorStop(1, "#bf7951");
      g.rect(29, 56, 349, 269, sky);
      const reach = 86 * Math.cos(angle);
      const sx = tip - reach, sy = y - reach*Math.tan(angle);
      sun(g, sx, sy, 14);
      for (let j = 0; j < 9; j++) {
        const left = 29 + 32*j, top = 293 - (j*53) % 96;
        g.rect(left, top, 36, 325-top, j%2 ? "#243c4b" : "#335261");
        for (let k = 0; k < 3; k++) g.rect(left+7+k*8, top+13, 4, 7, muted);
      }
      shape(g, [[tip, y],[x, y],[x,y+h]], "#111f30a6", null);
      box(g,x,73,32,252,"#bc865d");
      g.line(x, y, x, 310, gold, 10);
      g.line(x, y, x, y+h, blue, 10);
      g.line(tip, y-5, x+29, y-5, paper, 10);
      g.line(sx, sy, x, y+h, gold, 3);
      dot(g,x,y+h,6,paper);
      g.ctx.setLineDash([6, 6]);
      g.line(x+7,y+h,485,y+h,paper,2);
      g.ctx.setLineDash([]);

      box(g,462,76,263,249,"#ac7552");
      for (let k=0; k<10; k++) g.line(466,85+24*k,720,85+24*k,"#875d45",1);
      box(g,489,y,210,180,"#eeb977",paper);
      g.rect(489,y,210,h,"#305577");
      for (let k=0; k<=4; k++) g.line(489,y+45*k,699,y+45*k,paper,3);
      g.line(594,y,594,310,paper,4);
      g.line(489,y+h,699,y+h,blue,4);
      g.rect(473,y-13,244,13,paper);
      g.rect(480,310,228,9,paper);
      for (let k=0;k<5;k++) g.line(724,y+45*k,738,y+45*k,muted,2);
      label(g, 201, 36, "Güneş   " + fmt(deg) + "°", gold, 23);
      label(g, 594, 36, "Saçak   " + fmt(depth) + " m", paper, 23);
      label(g, 204, 371, "Gölge   " + fmt(h/90) + " m", blue, 24);
      label(g, 594, 371, "Gölgede   %" + fmt(h/1.8), blue, 24);
    },
    {
      label: "Saçak derinliği",
      options: ["0,5 metre", "1 metre"],
      results: [
        "45°’de yarım metrelik saçak camın üstteki yarım metresini gölgeliyor. Dört eşit bölmenin biri, yani pencerenin %25’i gölgede.",
        "45°’de bir metrelik saçak bir metre gölge yapıyor. İki metrelik pencerenin üst iki bölmesi, yani %50’si gölgede.",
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
    "Çatı ışığın ne kadarını geri yollar?",
    "Yan yana iki çatıdan birer metrekare seçtik. Her sarı işaret 100 W gelen gücü temsil ediyor. Yukarı dönenleri ve çatıda kalanları ayrı ayrı say.",
    [
      ["İlk ışık", "İki çatı da aynı miktarda ışık alıyor. Koyu çatının yansıtıcılığı %25, açık çatınınki %75. Dört işaretin kaçı geri döner?"],
      ["İki yön", "Mavi okları yukarı, turuncu noktaları çatı üzerinde izle. Her dört işaretlik grupta aynı paylaşım tekrarlanıyor."],
      ["Hesabı kapat", "Her çatı için yansıyan ve soğurulan güçleri topla. İki sonuç da başta seçtiğin gücü veriyor mu? Yüzey sıcaklıklarını bulmak için başka ne bilmen gerekir?"],
    ],
    (g, t) => {
      const n = g.choice ? 4 : 8;
      label(g, 400, 32, "Her çatıya " + n * 100 + " W   ·   Her işaret 100 W", paper, 22);
      for (const j of [0, 1]) {
        const x = j ? 591 : 209;
        const start = x - 130;
        box(g, start, 215, 260, 91, j ? "#34515c" : "#2d434c");
        for (let k = 0; k < 4; k++) {
          const xx = start + 18 + 60 * k;
          box(g, xx, 253, 43, 36, ink, muted);
          g.line(xx + 21, 254, xx + 21, 288, edge, 2);
          g.line(xx + 1, 270, xx + 42, 270, edge, 2);
        }
        shape(g, [[start - 17, 215], [x + 147, 215], [x + 167, 186], [start + 3, 186]], j ? "#ded5b4" : "#3c4659", muted);
        box(g, start - 17, 215, 294, 12, j ? "#a69d86" : "#293342");
        let reflected = 0, absorbed = 0;
        for (let i = 0; i < n; i++) {
          const xx = x + (i + 0.5 - n / 2) * (n === 8 ? 34 : 56);
          const bounce = j ? i % 4 !== 1 : i % 4 === 1;
          const u = part(t, 0.02 + 0.48 * i / (n - 1), 0.22 + 0.48 * i / (n - 1));
          const v = part(t, 0.22 + 0.48 * i / (n - 1), 0.5 + 0.48 * i / (n - 1));
          if (u < 1) {
            const y = 81 + u * 119;
            g.line(xx - 16, y - 24, xx, y, gold, 3);
            dot(g, xx, y, 7, gold);
          } else if (bounce) {
            reflected++;
            const y = 200 - 120 * v;
            const reach = x + (xx - x) * 0.8 + 17;
            const end = mix(xx, reach, v);
            if (v > 0.06) arrow(g, xx, 200, end, y, blue, 10);
            dot(g, end, y, 6, blue);
          } else {
            absorbed++;
            dot(g, xx, 200, 9 + 5 * Math.sin(Math.PI * v), "#9c4230", rose);
            g.line(xx - 4, 200, xx + 4, 200, paper, 2);
          }
        }
        label(g, x, 333, (j ? "Açık" : "Koyu") + " çatı   ·   %" + (j ? 75 : 25) + " yansıtma", paper, 20);
        label(g, x - 94, 374, "Yansıyan " + reflected * 100 + " W", blue, 19);
        label(g, x + 88, 374, "Soğurulan " + absorbed * 100 + " W", rose, 19);
      }
    },
    {
      label: "Çatıya ulaşan güç",
      options: ["800 W", "400 W"],
      results: [
        "Sekiz işaretten koyu çatıda ikisi, açık çatıda altısı yansıdı. Koyu çatı 600 W, açık çatı 200 W soğurdu. Aralarındaki fark 400 W.",
        "Dört işaretten koyu çatıda biri, açık çatıda üçü yansıdı. Koyu çatı 300 W, açık çatı 100 W soğurdu. Gelen güç yarıya inince iki çatının soğurduğu güçler arasındaki fark da yarıya indi.",
      ],
    },
  );
  add(
    "levha-kesiminde-fire",
    "Bir sıra daha sığar mı?",
    "Her parça 24 × 18 cm. Solda uzun kenarı yatay, sağda düşey tutuyoruz. İki yöndeki sıra sayılarını ve altta kalan tahta şeritleri karşılaştır.",
    [
      ["Bir parçayı çevir", "İki levha da 72 cm eninde. Solda bir sıraya üç, sağda dört parça giriyor. Şimdi her sıranın ne kadar yükseklik kapladığına bak."],
      ["Sırayı tamamla", "Yeni parça için hem en hem de yükseklik yeterli olmalı. Başka bir sıra eklemek için hangi tarafta kaç santimetreye ihtiyacın var?"],
      ["Kalanı ölç", "Artan bir şerit varsa yüksekliğini levhanın yüksekliğine böl. Şerit levhanın tüm eni boyunca uzandığından bu kesir fire oranını verir."],
    ],
    (g, t) => {
      const height = g.choice ? 48 : 60, scale = 3.6;
      label(g, 400, 34, "Levha   72 × " + height + " cm     ·     Parça   24 × 18 cm", paper, 23);
      for (const j of [0, 1]) {
        const x = 79 + j * 384, y = 86;
        const w = j ? 18 : 24, h = j ? 24 : 18;
        const cols = 72 / w, rows = Math.floor(height / h);
        const remaining = height - h * rows;
        const c = j ? teal : blue;
        label(g, x + scale * 36, 71, (j ? "Düşey" : "Yatay") + "   ·   " + cols + " sütun", c, 20);
        box(g, x, y, 72 * scale, height * scale, "#654b37", gold);
        for (let k = 1; k < 72; k += 4)
          g.line(x + k * scale, y, x + k * scale, y + height * scale, "#76593f", 2);
        const count = rows * cols;
        let filled = 0;
        for (let i = 0; i < count; i++) {
          const u = ease(part(t, 0.7 * i / count, 0.7 * i / count + 0.16));
          if (u <= 0) continue;
          if (u === 1) filled++;
          const left = x + (i % cols) * w * scale;
          const top = y + Math.floor(i / cols) * h * scale;
          const cx = left + w * scale / 2, cy = top + h * scale / 2;
          g.ctx.save();
          g.ctx.translate(cx, cy);
          g.ctx.rotate((j ? u : 0) * Math.PI / 2);
          g.ctx.scale(u, u);
          box(g, -12 * scale, -9 * scale, 24 * scale, 18 * scale, j ? "#195350" : "#234763", c);
          for (let line = -1; line <= 1; line++) {
            const dy = line * 14;
            g.path([[-36, dy], [-15, dy - 2], [7, dy + 2], [35, dy]], j ? "#327270" : "#3b6281", 2);
          }
          dot(g, -26, -18, 3.4, c);
          g.ctx.restore();
        }
        const u = ease(part(t, 0.77, 1));
        if (u) {
          const bottom = y + height * scale, strip = remaining * scale;
          g.rect(x, bottom - strip, u * 72 * scale, strip, "#ecb65e");
          g.ctx.lineCap = "butt";
          for (let k = 0; k < 72 * scale * u - strip; k += 12)
            g.line(x + k, bottom, x + k + strip, bottom - strip, "#83562f", 3);
          g.line(x + 72 * scale + 9, bottom - strip, x + 72 * scale + 9, bottom, gold, 4);
        }
        label(g, x + 36 * scale, 340, filled + " tam parça", paper, 23);
        const report = u > 0.9 ? (remaining ? remaining + " cm şerit   ·   %" + fmt(100 * remaining / height) + " fire" : "Artan şerit yok") : "Sıra yüksekliği " + h + " cm";
        label(g, x + 36 * scale, 376, report, gold, 21);
      }
    },
    {
      label: "Levhanın ölçüsü",
      options: ["72 × 60 cm", "72 × 48 cm"],
      results: [
        "Solda üç sıra dokuz parça verdi. Kalan 6 cm, yüksekliğin %10’u. Sağda sekiz parça çıktı, 12 cm şerit kaldı. İlk iki sırayı yatay tutup sonuncuyu çevirsen ne olur?",
        "Yatay düzende iki sırada altı parça var. Alttaki 12 cm, levhanın dörtte biri. Düşey düzende iki sıra tam 48 cm ediyor. Sekiz parça levhayı eksiksiz kapladı.",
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
    "Yirmi balyanın hangileri çıkışa ulaştı?",
    "Her balya 50 kg. Mahalledeki yirmi balyanın yarısını topluyoruz. Bant çalışınca hem geride kalanları hem çıkışa gidenleri say.",
    [
      ["Banda yükle", "Yirmi balyadan yalnız üst iki sıra toplama bandına geçiyor. Altta kalan on balya ayırma tesisine hiç girmeyecek."],
      ["Paydayı değiştir", "Ayırma verimini hesaplarken ortadaki on balyayı başlangıç al. Bunların kaçını sağdaki alana geçirmeyi bekliyorsun?"],
      ["Tümünü bul", "Üç bölgedeki kütleleri topla. Sonra sağdaki kütleyi önce tesise gelen, sonra mahalledeki toplam kütleye böl. İki oran neden farklı?"],
    ],
    (g, t) => {
      const output = g.choice ? 6 : 9;
      const centers = [139, 400, 661];
      const phase = ease(part(t, 0.04, 0.39));
      const base = 116;
      label(g, 400, 34, "20 balya × 50 kg = 1.000 kg", paper, 24);
      for (const [j, x] of centers.entries()) {
        const c = [muted, gold, teal][j];
        label(g, x, 79, ["Mahalle", "Ayırma", "Hedef çıkış"][j], c, 21);
        box(g, x - 106, 89, 212, 208, "#182e39", edge);
        g.line(x - 96, 204, x + 96, 204, edge, 2);
      }
      for (const k of [0, 1]) {
        const x = centers[k];
        const progress = k ? part(t, 0.46, 0.94) : phase;
        const color = k ? teal : blue;
        g.line(x - 88, 185, x + 349, 185, edge, 11);
        for (let i = 0; i < 19; i++) {
          const a = x - 85 + i * 23 + ((progress * 261) % 23);
          dot(g, a, 185, 3.6, ink);
        }
        arrow(g, x + 110, 134, x + 149, 134, color, 10);
      }
      const counts = [0, 0, 0];
      for (let j = 0; j < 20; j++) {
        const local = j % 10;
        const row = Math.floor(local / 5);
        const col = 4 - local % 5;
        const start = 0.46 + 0.016 * local;
        const moved = j < 10 ? phase : 0;
        const accepted = j < output;
        const sorted = j < 10 ? ease(part(t, start, start + 0.32)) : 0;
        const x = 139 + 261 * moved + (accepted ? 261 * sorted : 0) + (col - 2) * 36;
        const y = base + row * 35 + (j >= 10 ? 117 : accepted ? 0 : 117 * sorted);
        const c = j >= 10 ? muted : !sorted ? blue : accepted ? teal : gold;
        const fill = j >= 10 ? stone : !sorted ? water : accepted ? leaf : earth;
        box(g, x - 14, y - 10, 28, 23, fill, c);
        shape(g, [[x - 14, y - 10], [x - 9, y - 15], [x + 19, y - 15], [x + 14, y - 10]], c, c, 1);
        for (const dx of [-7, 7]) g.line(x + dx, y - 10, x + dx, y + 13, c, 2);
        if (moved === 0) counts[0]++;
        else if (moved === 1 && (!accepted || !sorted)) counts[1]++;
        else if (accepted && sorted === 1) counts[2]++;
      }
      for (const [k, x] of centers.entries())
        label(g, x, 331, fmt(counts[k] * 50) + " kg", [muted, gold, teal][k], 23);
      const transit = 20 - counts[0] - counts[1] - counts[2];
      const message = transit ? "Bantta " + transit * 50 + " kg" :
        t < 0.39 ? "Toplama oranı %50" :
        t < 0.94 ? "Ayırma verimi %" + output * 10 :
        "Çıkıştaki pay   " + output + " / 20 = %" + output * 5;
      label(g, 400, 380, message, paper, 23);
    },
    {
      label: "Ayırma verimi",
      options: ["%90", "%60"],
      results: [
        "500 kg mahallede, 50 kg tesiste kaldı. Sağdaki dokuz balya 450 kg ediyor. Bu miktar tesise gelenin %90’ı ve başlangıçtaki kütlenin %45’i.",
        "Mahallede 500 kg, tesiste 200 kg kaldı. Çıkan altı balya 300 kg ediyor. Tesise gelen kütlenin %60’ına, başlangıçtaki kütlenin %30’una ulaştın.",
      ],
    },
  );
  add(
    "karbon-geri-odeme-suresi",
    "İki bina ne zaman aynı toplamı verir?",
    "Aynı evi iki ayrı gelecekte izle. Birinde ev olduğu gibi kalıyor. Diğerinde bugün yalıtım yapıyorsun. Yalıtımın ilk günkü salımı ne zaman dengelenir?",
    [
      ["İlk günü ekle", "Yalıtım için malzeme gerekiyor. Yıllık hesabı başlatmadan önce sağdaki altın katmanı oku. Ortak geçmişi her iki hesaptan da çıkardık."],
      ["Yılları biriktir", "Her yıl iki ev için de 70 kg CO₂e ekle. Yalıtımsız evin fazladan 30 kg CO₂e salımını soldaki pembe şeritler gösteriyor. Kaçı sağdaki altın katmanı karşılar?"],
      ["Farkı izle", "İki işaretin aynı düzeye geldiği anı bul. Bir yıl daha ilerle. İki toplamın da yükseldiğini göreceksin. Artık hangisi daha düşük?"],
    ],
    (g, t) => {
      const base = g.choice ? 60 : 120, years = Math.round(500 * t) / 100, scale = 0.41;
      const bottom = 285;
      const gap = base - 30 * years;
      const Y = value => bottom - scale * value;
      const c = Math.abs(gap) < 0.001 ? gold : gap > 0 ? rose : teal;
      const banner = years === 0 ? "Başlangıç" : fmt(years) + " yıl";
      label(g, 400, 34, banner + "   ·   Birikimli salım (kg CO₂e)", paper, 23);
      for (const j of [0, 1]) {
        const x = j ? 548 : 252, wall = j ? 674 : 126;
        box(g, wall - 54, 187, 108, 98, "#334852", j ? teal : muted);
        shape(g, [[wall - 70, 188], [wall, 138], [wall + 70, 188]], "#715345", j ? teal : muted, 3);
        if (j) {
          for (const edge of [-48, 48]) g.line(wall + edge, 194, wall + edge, 281, teal, 7);
          g.path([[wall - 54, 182], [wall, 145], [wall + 54, 182]], teal, 5);
        }
        for (const side of [-1, 1]) {
          const xx = wall + side * 22;
          box(g, xx - 13, 205, 26, 26, gold, ink);
          g.line(xx, 205, xx, 231, ink);
        }
        box(g, wall - 15, 245, 30, 40, ink);
        dot(g, wall + 8, 268, 2.5, gold);
        const initial = j ? base : 0, rate = j ? 70 : 100;
        if (j) box(g, x - 48, Y(base), 96, base * scale, "#92713c", gold);
        for (let k = 0; k < 5; k++) {
          const u = clamp(years - k);
          if (!u) continue;
          const from = initial + rate * k;
          const common = u * 70;
          g.rect(x - 48, Y(from + common), 96, common * scale, leaf, teal, 1);
          if (!j) g.rect(x - 48, Y(from + rate * u), 96, 30 * u * scale, "#944f4b", rose, 1);
        }
        const sum = initial + rate * years;
        const y = Y(sum);
        g.line(x - 52, y, x + 52, y, paper, 3);
        g.line(x + (j ? -52 : 52), y, 400, y, c, 2);
        label(g, x, y - 12, fmt(sum), paper, 21);
        label(g, j ? 612 : 188, 326, j ? "Yalıtımlı   ·   70 kg/yıl" : "Mevcut   ·   100 kg/yıl", j ? teal : muted, 21);
      }
      g.line(400, Y(100 * years), 400, Y(base + 70 * years), c, 5);
      for (const y of [Y(100 * years), Y(base + 70 * years)]) dot(g, 400, y, 6, c);
      const summary = Math.abs(gap) < 0.001 ? "İki toplam eşitlendi" :
        "Yalıtımlı ev   " + fmt(Math.abs(gap)) + " kg CO₂e " + (gap > 0 ? "fazla" : "daha az");
      label(g, 400, 376, summary, c, 23);
    },
    {
      label: "İyileştirmenin başlangıç salımı",
      options: ["120 kg CO₂e", "60 kg CO₂e"],
      results: [
        "Dört pembe şeridin toplamı 120 kg CO₂e eder. Dördüncü yılda iki hesap da 400 kg CO₂e’ye ulaşır. Beşinci yılın sonunda yalıtımlı ev 470, öteki 500 kg CO₂e’dedir.",
        "İki pembe şerit 60 kg CO₂e eder. İkinci yılın sonunda toplamlar 200 kg CO₂e’de eşitlenir. Beşinci yıl sonunda yalıtımlı evin toplamı 410 kg CO₂e, fark 90 kg CO₂e’dir.",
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
