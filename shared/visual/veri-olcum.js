// Veri, ölçüm ve harita dersleri için elde çizilmiş deney sahneleri.
(() => {
  "use strict";
  const scenes = {};
  const a = "#69e5ce",
    b = "#ffca76",
    c = "#ff8c81",
    p = "#f6f4df",
    blue = "#82baff",
    muted = "#a4b9c8";
  const dark = "#142632",
    grid = "#39515e",
    pale = "#274b52";
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const part = (t, lo, hi) => clamp((t - lo) / (hi - lo));
  const ease = (v) => v * v * (3 - 2 * v);
  const mix = (v, w, u) => v + (w - v) * u;
  const format = (n) => Number(n.toFixed(2)).toLocaleString("tr-TR");
  function add(id, title, lead, steps, draw) {
    scenes[id] = { title, lead, steps: steps.map(([title, text]) => ({ title, text })), draw };
  }
  function ellipse(g, x, y, rx, ry, fill, stroke, angle = 0) {
    const k = g.ctx;
    k.beginPath();
    k.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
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
  function arrow(g, x, y, ex, ey, color = a, size = 9) {
    g.line(x, y, ex, ey, color, 2.5);
    const angle = Math.atan2(ey - y, ex - x);
    g.path(
      [
        [ex, ey],
        [ex - size * Math.cos(angle - 0.48), ey - size * Math.sin(angle - 0.48)],
        [ex - size * Math.cos(angle + 0.48), ey - size * Math.sin(angle + 0.48)],
      ],
      color,
      1,
      color,
      true,
    );
  }
  function caption(g, x, y, str, col = p, size = 22) {
    g.text(x, y, str, size, col, "center");
  }
  function box(g, x, y, w, h, fill, stroke = grid) {
    g.rect(x, y, w, h, fill, stroke, 2);
  }
  function circle(g, x, y, r, fill, stroke) {
    g.circle(x, y, r, fill, stroke, 2);
  }
  function token(g, x, y, v, color = a, r = 19) {
    const tokenFace = g.ctx.createRadialGradient(x - r * 0.32, y - r * 0.4, 0, x, y, r);
    tokenFace.addColorStop(0, "#edf3d2");
    tokenFace.addColorStop(0.65, color);
    tokenFace.addColorStop(1, color);
    circle(g, x, y, r, tokenFace, color);
    caption(g, x, y + 6, String(v), dark, 18);
  }
  function ruler(g, x, y, w, n, left, right) {
    g.line(x, y, x + w, y, muted, 2);
    for (let i = 0; i <= n; i++) {
      const px = x + (w * i) / n;
      g.line(px, y, px, y + (i % 5 ? 7 : 15), muted, 1.5);
    }
    caption(g, x, y + 41, left, muted, 18);
    caption(g, x + w, y + 41, right, muted, 18);
  }
  function bus(g, x, y, color, w = 47) {
    const h = w * 0.41;
    box(g, x - w / 2, y - h, w, h, color, color);
    for (let k = 0; k < 3; k++)
      box(g, x - w * 0.4 + k * w * 0.25, y - h * 0.8, w * 0.19, h * 0.45, dark, dark);
    circle(g, x - w * 0.29, y + 1, w * 0.08, dark, p);
    circle(g, x + w * 0.29, y + 1, w * 0.08, dark, p);
  }
  function dial(g, x, y, r, fraction, label, unit = "") {
    const bezel = g.ctx.createLinearGradient(x - r, y - r, x + r, y + r);
    bezel.addColorStop(0, "#b4c7c2");
    bezel.addColorStop(0.29, "#48616c");
    bezel.addColorStop(0.57, "#20333e");
    bezel.addColorStop(1, "#789093");
    circle(g, x, y, r, bezel, grid);
    const face = g.ctx.createRadialGradient(x - r * 0.28, y - r * 0.4, 0, x, y, r);
    face.addColorStop(0, "#344953");
    face.addColorStop(1, "#101e29");
    circle(g, x, y, r - 7, face, muted);
    for (let i = 0; i <= 20; i++) {
      const an = Math.PI * (0.8 + (i / 20) * 1.4);
      g.line(
        x + Math.cos(an) * (r - 11),
        y + Math.sin(an) * (r - 11),
        x + Math.cos(an) * (r - (i % 5 ? 15 : 20)),
        y + Math.sin(an) * (r - (i % 5 ? 15 : 20)),
        i % 5 ? muted : p,
        2,
      );
    }
    const an = Math.PI * (0.8 + fraction * 1.4);
    g.line(x, y, x + Math.cos(an) * (r - 25), y + Math.sin(an) * (r - 25), c, 4);
    circle(g, x, y, 5, b);
    caption(g, x, y + r * 0.62, label, p, 22);
    if (unit) caption(g, x, y + r + 31, unit, muted, 18);
  }
  function sampleGrid(g, x, y, n, cols, gap, paint, r = 6) {
    for (let i = 0; i < n; i++) circle(g, x + (i % cols) * gap, y + Math.floor(i / cols) * gap, r, paint(i));
  }
  function tile(g, x, y, w, h, v, col) {
    box(g, x, y, w, h, col, grid);
    caption(g, x + w / 2, y + h / 2 + 7, v, p, 20);
  }
  function arc(g, x, y, r, start, end, color, width = 3) {
    const k = g.ctx;
    k.strokeStyle = color;
    k.lineWidth = width;
    k.beginPath();
    k.arc(x, y, r, start, end);
    k.stroke();
  }
  add(
    "ayni-ortalama-farkli-yayilim",
    "Beş otobüs, tek ortalama",
    "Beş hattın yolculuk sürelerini aynı durak saatine göre hizala. Ortalama yerinde kalırken en erken ve en geç varış birbirinden uzaklaşır.",
    [
      [
        "Beş hattı hizala",
        "Hareketin başında beş yolculuk da on iki dakika sürer. Ortadaki kesikli hat ortak ortalamayı gösterir.",
      ],
      [
        "Süreleri çiftler hâlinde aç",
        "İlk hattan çıkan iki dakika son hatta eklenir. İçteki iki hattın birer dakikalık değişimi de birbirini dengeler.",
      ],
      [
        "Uzaklıkları karşılaştır",
        "Son süreler 8, 10, 12, 14 ve 16 dakikadır. Toplam yine 60 dakikadır, en erken ve en geç yolcu arasında sekiz dakika vardır.",
      ],
    ],
    (g, t) => {
      const u = ease(part(t, 0.12, 0.92));
      const X = (v) => 85 + (v - 7) * 63;
      caption(g, 400, 37, "Hatlardaki yolculuk süreleri", p, 24);
      for (let i = 0; i < 5; i++) {
        const y = 90 + i * 48,
          x = X(12 + (i - 2) * 2 * u);
        g.line(80, y + 4, 714, y + 4, grid, 2);
        g.line(X(12), y + 4, x, y + 4, i < 2 ? blue : b, 4);
        bus(g, x, y, i === 2 ? a : i < 2 ? blue : b);
        g.text(34, y + 7, String.fromCharCode(65 + i), 19, muted);
      }
      g.ctx.setLineDash([4, 7]);
      g.line(X(12), 52, X(12), 316, a, 2);
      g.ctx.setLineDash([]);
      ruler(g, X(8), 316, X(16) - X(8), 8, "8 dk", "16 dk");
      caption(g, X(12), 359, "12 dk", a, 20);
    },
  );
  add(
    "birikimli-gorgul-dagilim",
    "Eşiği geçen kayıtlar",
    "Altı ölçümün üzerinde bir kapı gezdir. Kapının solunda kalan her kayıt paya katılır, eşit değerler birlikte geçer.",
    [
      ["Kayıtları sırala", "Ölçümler 2, 4, 4, 7, 9 ve 10. Aynı değerdeki iki boncuk üst üste durur."],
      [
        "Kapıyı dörde getir",
        "Dört ölçüm birimi dahil edildiği anda iki boncuk birlikte katılır. Eşik altında veya eşikte üç kayıt olur.",
      ],
      [
        "Payı tamamla",
        "Son boncuk da geçildiğinde altı kaydın altısı sayılmıştır. İki kayıt arasındaki boşlukta pay değişmez.",
      ],
    ],
    (g, t) => {
      const values = [2, 4, 4, 7, 9, 10],
        x = (v) => 83 + v * 59,
        cut = 11 * t;
      g.line(80, 192, 730, 192, grid, 3);
      ruler(g, x(0), 237, 590, 10, "0", "10");
      values.forEach((v, i) => {
        const hit = v <= cut;
        token(g, x(v), i === 2 ? 145 : 189, v, hit ? a : muted, 19);
        circle(g, 225 + i * 53, 321, 12, hit ? a : dark, hit ? a : grid);
      });
      const door = x(cut);
      g.line(door, 78, door, 232, b, 4);
      caption(g, Math.min(680, Math.max(130, door)), 61, "Eşik " + format(cut), b, 20);
      caption(g, 400, 370, values.filter((v) => v <= cut).length + " / 6 kayıt", p, 24);
    },
  );
  add(
    "histogram-sinif-baslangici",
    "Örnekleri yeniden paketle",
    "Boncukların konumları sabit. Bölme duvarlarını kaydırıp hangi boncuğun komşu bölmeye geçtiğini izle.",
    [
      ["Ölçümleri yerleştir", "Her boncuk tek kaydı taşır. İki adet 11 ve iki adet 15 ayrı ayrı gösterilir."],
      ["Bölmeleri kaydır", "Sınıf genişliği beş birimdir. Yalnız başlangıcı sekizden ona doğru ilerlet."],
      [
        "Sınırdaki kayıtları izle",
        "Sol sınır sınıfa dahildir. Başlangıç 10 olduğunda ilk sınıfa 10, 11, 11, 12 ve 14 girer.",
      ],
    ],
    (g, t) => {
      const data = [10, 11, 11, 12, 14, 15, 15, 17, 18, 19],
        start = 8 + 2 * ease(t),
        X = (v) => 55 + (v - 8) * 40,
        cols = [a, b, blue];
      for (let i = 0; i < 3; i++) {
        const lo = start + 5 * i,
          x = X(lo),
          w = 200;
        box(g, x, 98, w, 160, i % 2 ? "#293b43" : "#1b343e", cols[i]);
        caption(g, x + w / 2, 287, format(lo) + "–<" + format(lo + 5), cols[i], 18);
        caption(g, x + w / 2, 337, data.filter((v) => v >= lo && v < lo + 5).length + " kayıt", p, 22);
      }
      data.forEach((v, i) => {
        const y = v === data[i - 1] ? 160 : 207;
        token(g, X(v), y, v, cols[Math.floor((v - start) / 5)], 16);
      });
    },
  );
  add(
    "ceyreklikler-ve-tukey-citleri",
    "Çitin dışına çıkan uç değer",
    "Ortadaki yarının uzunluğunu bir ölçü şeridi gibi katla. Bu şerit, en büyük değerin bulunduğu yere kadar uzanabilecek mi?",
    [
      [
        "Orta yarıyı işaretle",
        "Alt çeyreklik 5,5, üst çeyreklik 12,5. Ortadaki yarının genişliği yedi birim.",
      ],
      [
        "Bir buçuk şerit ekle",
        "Üst çeyreklikten sağa doğru önce yedi, sonra üç buçuk birim ilerle. Üst çit 23 olur.",
      ],
      [
        "En büyük kaydı sürükle",
        "Son nokta 25’e ulaştığında çitin dışındadır. Bu işaret, ölçümün nedenini araştırmaya çağırır.",
      ],
    ],
    (g, t) => {
      const X = (v) => 60 + v * 26;
      const u = part(t, 0.24, 0.69),
        far = 16 + 9 * ease(part(t, 0.5, 0.94));
      ruler(g, X(0), 244, 650, 25, "0", "25");
      box(g, X(5.5), 154, 7 * 26, 57, pale, a);
      g.line(X(9), 142, X(9), 222, p, 4);
      caption(g, X(9), 133, "Ortanca 9", p);
      g.line(X(12.5), 104, X(12.5 + 10.5 * u), 104, b, 7);
      g.line(X(23), 85, X(23), 241, b, 2);
      caption(g, X(23), 68, "Çit 23", b);
      token(g, X(far), 222, format(far), far > 23 ? c : blue, 21);
      caption(g, X(9), 326, "Çeyrekler açıklığı 7", a, 21);
    },
  );
  add(
    "ortanca-mutlak-sapma",
    "Uzaklıkları yeniden sırala",
    "Beş parçayı dokuz milimetrelik referansla karşılaştır. Bir parçayı uzattığında ortadaki uzaklığın nasıl davrandığını izle.",
    [
      ["Referansı sabitle", "7, 8, 9, 10 ve 12 milimetrelik beş parçada ortanca 9 mm’dir."],
      ["Son parçayı uzat", "Sağdaki parçanın uzaklığı 3 mm’den 9 mm’ye büyür. Diğer dört parça aynı kalır."],
      [
        "Uzaklığın ortancasını bul",
        "Sıralanmış uzaklıklar 0, 1, 1, 2 ve 9 mm olur. Ortadaki üçüncü kayıt yine 1 mm’dir.",
      ],
    ],
    (g, t) => {
      const far = 12 + 6 * ease(part(t, 0.12, 0.74)),
        vals = [7, 8, 9, 10, far],
        X = (v) => 75 + v * 27;
      vals.forEach((v, i) => {
        const y = 68 + i * 45;
        box(g, 75, y, X(v) - 75, 19, i === 4 ? c : pale, i === 4 ? c : a);
        g.text(X(v) + 10, y + 17, format(v) + " mm", 16, p);
      });
      g.line(X(9), 45, X(9), 280, b, 3);
      const dev = [0, 1, 1, 2, far - 9];
      dev.forEach((v, i) => token(g, 226 + i * 86, 326, format(v), i === 2 ? b : i === 4 ? c : muted, 23));
      caption(g, 400, 380, "Ortanca uzaklık 1 mm", b);
    },
  );
  add(
    "kirpilmis-ortalama",
    "Uç kayıtları masadan al",
    "Bir uç kaydın değişimi bütün parçaların denge noktasını kaydırır. İki uç dışarı alınınca kalan sekizin merkezi nerede durur?",
    [
      [
        "On parçayı masaya koy",
        "4’ten 12’ye dokuz ardışık değere, onuncu bir kayıt ekle. İçteki sekiz taş 5 ile 12 arasındadır.",
      ],
      [
        "Son taşı uzaklaştır",
        "En büyük değer büyüdükçe on kaydın ortalaması sağa gider. Taşların ağırlıkları eşittir.",
      ],
      [
        "Her uçtan bir taşı ayır",
        "Dıştaki iki kayıt ayrılınca sekiz değerin toplamı 68 kalır. Kırpılmış ortalama 8,5 olur.",
      ],
    ],
    (g, t) => {
      const high = 14 + 10 * ease(part(t, 0.1, 0.64)),
        drop = ease(part(t, 0.63, 0.94)),
        X = (v) => 62 + (v - 3) * 30,
        vals = [4, 5, 6, 7, 8, 9, 10, 11, 12, high];
      g.line(68, 214, 710, 214, muted, 4);
      vals.forEach((v, i) => {
        let y = 190 - (i === 0 || i === 9 ? 78 * drop : 0);
        circle(g, X(v), y, 13, i === 0 || i === 9 ? c : a);
      });
      const all = (72 + high) / 10;
      arrow(g, X(all), 296, X(all), 222, b);
      arrow(g, X(8.5), 94, X(8.5), 166, a);
      caption(g, 430, 75, "İçteki sekiz taşın merkezi 8,5", a);
      caption(g, 395, 344, "On kaydın ortalaması " + format(all), b);
    },
  );
  add(
    "esit-mesafede-harmonik-ortalama",
    "Dönüş yolunun saati",
    "İki yönde de on iki kilometre giden aracın yollarını birleştir. Ortalama hız için iki saati aynı kronometrede topla.",
    [
      [
        "Gidişi zamanla",
        "12 kilometreyi saatte 12 kilometreyle alan araç, yolun bu yarısında 60 dakika geçirir.",
      ],
      ["Daha hızlı geri dön", "Dönüşte hız 24 km/sa olur. Aynı mesafe ikinci yönde yalnız 30 dakika sürer."],
      [
        "İki yönü birden ölç",
        "24 kilometrelik toplam yol 1,5 saate bölünür. Bütün yolculuğun ortalama hızı 16 km/sa olur.",
      ],
    ],
    (g, t) => {
      const minute = t * 90,
        x = minute < 60 ? 110 + (minute / 60) * 550 : 660 - ((minute - 60) / 30) * 550;
      for (const y of [150, 231]) {
        g.line(105, y, 664, y, grid, 10);
        g.ctx.setLineDash([14, 12]);
        g.line(105, y, 664, y, muted, 2);
        g.ctx.setLineDash([]);
      }
      g.text(107, 107, "Gidiş · 12 km/sa", 21, a);
      g.text(460, 283, "Dönüş · 24 km/sa", 21, b);
      bus(g, x, minute < 60 ? 145 : 226, minute < 60 ? a : b, 76);
      caption(g, 398, 347, "Geçen süre " + Math.round(minute) + " dakika", p, 25);
    },
  );
  add(
    "bilesik-buyume-ve-geometrik-ortalama",
    "Yüz parçalık mozaik",
    "Aynı yüzdeyi farklı büyüklükteki tabanlara uygula. İkinci dönemin sonuçları ilk dönemin üstüne kurulur.",
    [
      ["Yüz taşı diz", "Her kare başlangıç miktarının bir birimidir. On sıranın her birinde on taş vardır."],
      [
        "Dörtte birini ekle",
        "Yüz taşın yüzde 25’i olan 25 taşı yanına getir. İkinci dönemin tabanı 125 taşa çıkar.",
      ],
      [
        "Beşte birini al",
        "125 taşın yüzde 20’si 25 taştır. Yüz taşa dönüşte iki dönemlik eşdeğer sabit değişim yüzde sıfırdır.",
      ],
    ],
    (g, t) => {
      const n = 100 + Math.round(25 * part(t, 0.05, 0.48)) - Math.round(25 * part(t, 0.55, 0.95));
      for (let i = 0; i < 125; i++) {
        const col = i % 25,
          row = Math.floor(i / 25),
          x = 60 + col * 27,
          y = 90 + row * 32;
        box(g, x, y, 22, 25, i < n ? (i >= 100 ? b : pale) : dark, i < n ? (i >= 100 ? b : a) : grid);
      }
      caption(g, 400, 310, n + " birim", p, 32);
      caption(g, 400, 355, t < 0.5 ? "100 × 1,25" : "125 × 0,80", t < 0.5 ? a : b, 21);
    },
  );
  add(
    "standart-puan-ve-referans-grubu",
    "Aynı puana iki cetvel",
    "70 puanlık bir sınav kâğıdını iki referans cetvelinin yanına koy. Sıfırın yeri ve bir basamağın boyu gruptan gruba değişir.",
    [
      ["Kâğıdı sabitle", "Aynı 70 puanlık sonuç iki grupta da aynı yatay konuma yerleştirilir."],
      [
        "Birinci cetveli kur",
        "Birinci grubun ortalaması 60 ve standart sapması 10 puandır. Sonuç ortalamanın bir standart sapma üzerindedir.",
      ],
      [
        "İkinci cetveli yanaştır",
        "İkinci grubun ortalaması 70 ve standart sapması 5 puandır. Aynı kâğıdın bu gruptaki standart puanı sıfırdır.",
      ],
    ],
    (g, t) => {
      const X = (v) => 84 + (v - 45) * 13,
        marker = X(70);
      g.line(marker, 72, marker, 305, b, 3);
      caption(g, marker, 55, "70 puan", b, 24);
      [
        [60, 10, 140, a, "Grup A"],
        [70, 5, 255, blue, "Grup B"],
      ].forEach(([m, s, y, col, name], i) => {
        const offset = i === 1 ? 95 * (1 - ease(part(t, 0.36, 0.85))) : 0;
        g.line(X(46), y + offset, X(90), y + offset, grid, 4);
        for (let k = -2; k <= 2; k++) {
          const v = m + s * k;
          if (v < 45) continue;
          const x = X(v);
          g.line(x, y + offset - 10, x, y + offset + 10, col, 3);
          caption(g, x, y + offset + 34, (k > 0 ? "+" : "") + k, col, 17);
        }
        g.text(41, y + offset - 24, name, 19, p);
      });
    },
  );
  add(
    "simpson-paradoksu-ve-grup-bilesimi",
    "İki ekibin iş sepetleri",
    "A ekibi hem kolay hem zor işte daha sık başarıyor. İki ekibin iş sepetleri farklılaştığında toplam başarı sırası tersine dönebilir.",
    [
      [
        "İki işi ayrı karşılaştır",
        "Kolay işlerde A’nın başarı oranı %90, B’nin %80. Zor işlerde oranlar sırasıyla %40 ve %30.",
      ],
      [
        "İş karışımını değiştir",
        "B’nin yüz işinin sekseni kolay kalırken, A’nın kolay iş sayısı seksenden yirmiye iner. Renkler iş türünü gösterir.",
      ],
      [
        "Sepetleri birleştir",
        "A’nın beklenen başarısı 18 + 32 = 50, B’ninki 64 + 6 = 70 olur. Tür içindeki oranlar değişmemiştir.",
      ],
    ],
    (g, t) => {
      const easyA = Math.round(80 - 60 * ease(part(t, 0.17, 0.86)));
      [
        [easyA, 180, "A ekibi", 0.9, 0.4],
        [80, 518, "B ekibi", 0.8, 0.3],
      ].forEach(([n, x, label, r, q]) => {
        caption(g, x + 58, 54, label, p, 24);
        sampleGrid(g, x - 30, 88, 100, 10, 18, (i) => (i < n ? a : b), 6.6);
        caption(g, x + 54, 289, n + " kolay · " + (100 - n) + " zor", muted, 19);
        caption(g, x + 54, 335, "%" + format(n * r + (100 - n) * q) + " başarı", p, 24);
      });
    },
  );
  add(
    "sonlu-evren-duzeltmesi",
    "Son kapalı çekmece",
    "Yüz çekmeceli bir arşivde her çekmece yalnız bir kez açılabiliyor. Hangi noktada arşivin ortalaması artık örnekten kestirilmiyor?",
    [
      [
        "Arşivi kur",
        "Her hücre evrendeki tek bir çekmeceyi temsil eder. Açılmayan dosyaların değeri henüz bilinmez.",
      ],
      [
        "Geri koymadan seç",
        "Açılan çekmeceye ikinci kez sıra gelmez. Örnek büyüdükçe geride kalan bilinmeyen bölüm daralır.",
      ],
      [
        "Son dosyayı aç",
        "Yüzüncü çekmece de açıldığında örnek evrenin tamamıdır. Örnekleme hatası sıfıra iner. Çekmecelerdeki kayıtların ölçüm hatası yine bulunabilir.",
      ],
    ],
    (g, t) => {
      const n = 1 + Math.floor(t * 99),
        s = (10 / Math.sqrt(n)) * Math.sqrt((100 - n) / 99);
      for (let i = 0; i < 100; i++) {
        const x = 68 + (i % 10) * 26,
          y = 46 + Math.floor(i / 10) * 28,
          opened = (i * 37) % 100 < n;
        box(g, x, y, 22, 21, opened ? pale : dark, opened ? a : grid);
        g.line(x + 6, y + 10, x + 16, y + 10, opened ? a : muted, 2);
      }
      dial(g, 552, 174, 103, 1 - s / 10, format(s), "Düzeltilmiş standart hata");
      caption(g, 198, 367, n + " / 100 çekmece", p);
    },
  );
  add(
    "kume-ici-benzerlik-ve-etkin-buyukluk",
    "Aynı hanedeki yankı",
    "Yirmi hanenin her birinde beş gözlem var. Bir hanedeki beş ses birbirine benzedikçe yüz kaydın taşıdığı bağımsız bilgi nasıl değişir?",
    [
      [
        "Haneleri aç",
        "Her evde beş işaret vardır. Başlangıçta yanıtlar arasındaki küme içi ilişki sıfır kabul edilir.",
      ],
      [
        "Ev içi benzerliği artır",
        "İşaretlerin yönleri aynı hanede birbirine yaklaşır. Okların uyumu, hesapta artırdığımız korelasyonun görsel benzetimidir.",
      ],
      [
        "Eşdeğer büyüklüğü oku",
        "Küme içi korelasyon bire ulaştığında beş kayıt aynı bilgiyi tekrarlar. Tasarım etkisi 5 ve etkin örnek büyüklüğü 20 olur.",
      ],
    ],
    (g, t) => {
      const u = ease(t);
      for (let i = 0; i < 20; i++) {
        const x = 73 + (i % 5) * 108,
          y = 68 + Math.floor(i / 5) * 70;
        g.path(
          [
            [x - 4, y + 2],
            [x + 35, y - 20],
            [x + 74, y + 2],
          ],
          muted,
          2,
        );
        box(g, x, y + 2, 70, 40, dark, grid);
        for (let j = 0; j < 5; j++) {
          const a0 = Math.sin(i * 6.3 + j * 4.7) * 1.4,
            dir = mix(a0, Math.sin(i * 2.1) * 0.8, u),
            px = x + 9 + j * 13;
          g.line(px, y + 32, px + 8 * Math.sin(dir), y + 32 - 13 * Math.cos(dir), a, 2.5);
        }
      }
      caption(g, 665, 137, "100 kayıt", p);
      caption(g, 665, 204, format(100 / (1 + 4 * u)), b, 30);
      caption(g, 664, 245, "etkin gözlem", muted, 19);
    },
  );
  add(
    "yanitlamama-ve-grup-agirliklari",
    "Eksik dönen zarflar",
    "İki eşit mahalle aynı sayıda zarf alır. Geri dönen zarfları üst üste yığmak ile mahallelere eşit ağırlık vermek farklı sonuçlar doğurur.",
    [
      [
        "İki mahalleyi eşle",
        "Birinci mahallenin ortalama süresi 10, ikincinin 20 dakikadır. Evren iki mahalleye eşit dağılmıştır.",
      ],
      [
        "Yanıtları say",
        "İlk mahalleden 40 yanıt gelir. İkinciden gelen sayı 40’tan 10’a indiğinde kısa süreli grubun ham ortalamadaki payı büyür.",
      ],
      [
        "Ağırlığı düzelt",
        "Kırk ve on yanıtın ham ortalaması 12 dakikadır. Eşit nüfus paylarıyla hesaplanan iki mahalle ortalaması 15 dakikadır.",
      ],
    ],
    (g, t) => {
      const n = 40 - Math.round(30 * ease(t));
      [
        [140, 40, "10 dk", a],
        [465, n, "20 dk", b],
      ].forEach(([x, count, v, col]) => {
        caption(g, x + 83, 67, "Mahalle ortalaması " + v, col, 19);
        for (let i = 0; i < 40; i++) {
          const xx = x + (i % 8) * 23,
            yy = 105 + Math.floor(i / 8) * 27;
          box(g, xx, yy, 19, 14, i < count ? col : dark, i < count ? col : grid);
          if (i < count)
            g.path(
              [
                [xx, yy],
                [xx + 9, yy + 8],
                [xx + 19, yy],
              ],
              dark,
              1.3,
            );
        }
        caption(g, x + 86, 278, count + " dönen zarf", p, 20);
      });
      caption(
        g,
        400,
        350,
        "Ham " + format((400 + 20 * n) / (40 + n)) + " dk     •     Eşit paylarla 15 dk",
        p,
        22,
      );
    },
  );
  add(
    "dahil-olma-olasiligi-ve-toplam",
    "Bir kaydın temsil ettiği pay",
    "Seçilme olasılığı küçük bir kart çekildiğinde daha geniş bir payı temsil eder. Örnek içindeki üç kaydı, ters olasılık ağırlıklarıyla büyüt.",
    [
      ["Üç kartı oku", "Seçilen kayıtlardaki değerler 4, 6 ve 8. İlk iki kaydın seçilme olasılığı yarım."],
      [
        "Seçim paylarını uygula",
        "İlk iki kartın katkıları 4 / 0,5 = 8 ve 6 / 0,5 = 12 olur. Üçüncü kartın olasılığını dörtte bire indir.",
      ],
      [
        "Katkıları bir araya getir",
        "Üçüncü kart 8 / 0,25 = 32 katkı yapar. Bu örneğin toplam tahmini 52’dir. Başka bir örnekte sonuç değişebilir.",
      ],
    ],
    (g, t) => {
      const u = ease(t),
        prob = 0.5 - 0.25 * u;
      [
        [140, 4, 0.5, a],
        [385, 6, 0.5, blue],
        [630, 8, prob, b],
      ].forEach(([x, val, pr, col]) => {
        const count = 1 / pr;
        for (let j = Math.ceil(count) - 1; j >= 0; j--) {
          const alpha = clamp(count - j);
          g.ctx.save();
          g.ctx.globalAlpha = alpha;
          box(g, x - 51 + j * 13, 122 - j * 14, 100, 107, dark, col);
          g.ctx.restore();
        }
        caption(g, x, 181, String(val), col, 38);
        caption(g, x, 271, "p = " + format(pr), muted, 20);
        caption(g, x, 322, "Katkı " + format(val / pr), p, 22);
      });
    },
  );
  add(
    "eslestirilmis-farklar-ve-kimlik",
    "Kayıt ipleri karışınca",
    "Ölçümden önceki ve sonraki kayıtları kimlik ipleri bağlıyor. İkinci diziyi bir sıra kaydırınca ortalama ile bireysel değişimin neden ayrıldığını izle.",
    [
      [
        "Kimlikleri bağla",
        "10, 15, 20 ve 25 değerleri aynı kişilerin 12, 17, 22 ve 27 değerlerine bağlanır. Her fark +2’dir.",
      ],
      [
        "İkinci sırayı kaydır",
        "Sağdaki etiketleri döndür. Birinci kayıt ikincinin sonucuna, son kayıt birincinin sonucuna bağlanır.",
      ],
      [
        "İpleri denetle",
        "Yeni farklar +7, +7, +7 ve −13. Dört farkın ortalaması yine +2’dir fakat bu farklar artık bireylerin değişimini anlatmaz.",
      ],
    ],
    (g, t) => {
      const u = ease(part(t, 0.22, 0.84)),
        cols = [a, b, blue, c],
        ys = [83, 153, 223, 293];
      [10, 15, 20, 25].forEach((v, i) => {
        const y = ys[i],
          ey = mix(y, ys[(i + 1) % 4], u);
        g.line(212, y, 574, ey, cols[i], 3);
        token(g, 182, y, v, cols[i], 22);
        token(g, 605, y, v + 2, cols[i], 22);
      });
      caption(g, 180, 38, "Önce", p);
      caption(g, 605, 38, "Sonra", p);
      caption(g, 400, 362, "Sütun ortalamalarının farkı +2", muted, 21);
    },
  );
  add(
    "bootstrap-ortalamalarinin-tam-dagilimi",
    "Üç çekiliş, yirmi yedi yol",
    "0, 3 ve 6 yazılı üç taşın her birini çekip yerine koy. Farklı çekiliş dizilerinin aynı ortalamaya nasıl ulaştığını bir yol ağında izle.",
    [
      [
        "İlk ayrımı yap",
        "İlk çekilişte üç seçenek bulunur. Taş geri konduğu için sonraki çekilişte yine aynı üç değer seçilebilir.",
      ],
      [
        "Ağacı büyüt",
        "İkinci basamakta dokuz, üçüncüde yirmi yedi sıralı yol oluşur. Burada her yol eşit olasılıktadır.",
      ],
      [
        "Ortak varışları birleştir",
        "Ortalamalar sıfırdan altıya uzanır. Ortalaması 3 olan yedi yol aynı hedefe gittiği için bu sonucun olasılığı 7/27 olur.",
      ],
    ],
    (g, t) => {
      const xs = [57, 199, 361, 530, 692];
      const y = (i, n) => 48 + ((i + 0.5) * 292) / n;
      for (let level = 0; level < 3; level++) {
        const n = 3 ** level,
          u = ease(part(t, 0.03 + 0.18 * level, 0.32 + 0.18 * level));
        for (let j = 0; j < n; j++)
          for (let k = 0; k < 3; k++) {
            const y0 = y(j, n),
              y1 = y(3 * j + k, n * 3);
            g.line(
              xs[level],
              y0,
              mix(xs[level], xs[level + 1], u),
              mix(y0, y1, u),
              [a, blue, b][k],
              level === 2 ? 1.2 : 2,
            );
          }
      }
      const u = ease(part(t, 0.63, 0.96));
      for (let i = 0; i < 27; i++) {
        const sum = Math.floor(i / 9) + (Math.floor(i / 3) % 3) + (i % 3);
        g.line(
          xs[3],
          y(i, 27),
          mix(xs[3], xs[4], u),
          mix(y(i, 27), y(sum, 7), u),
          sum === 3 ? b : grid,
          sum === 3 ? 2 : 1,
        );
      }
      for (let j = 0; j < 7; j++) {
        token(g, xs[4], y(j, 7), j, j === 3 ? b : muted, 14);
      }
      caption(g, 683, 382, "Ortalama", p, 19);
    },
  );
  add(
    "permutasyonla-tam-etiket-sinamasi",
    "İki kırmızı etiketi dağıt",
    "1, 2, 3 ve 4 değerleri sabit. Hangi ikisinin A grubuna ait olduğunu değiştirerek mümkün altı ayrımı birer birer incele.",
    [
      [
        "Gözlenen ayrımı tut",
        "1 ve 2 ilk grupta, 3 ve 4 ikinci grupta olduğunda ilk ortalama diğerinden iki birim aşağıdadır.",
      ],
      [
        "Altı seçimi sırala",
        "Dört yerden ikisini seçmenin altı yolu vardır. Her değer yerinde kalırken rengi hangi gruba girdiğini gösterir.",
      ],
      [
        "İki ucu da say",
        "Farkın mutlak değeri en az iki olan iki ayrım vardır. Etiketler değiştirilebildiğinde iki yönlü tam sınamanın payı 2/6’dır.",
      ],
    ],
    (g, t) => {
      const pairs = [
          [0, 1],
          [0, 2],
          [0, 3],
          [1, 2],
          [1, 3],
          [2, 3],
        ],
        cut = t * 6;
      pairs.forEach((pair, i) => {
        const x = 90 + (i % 3) * 242,
          y = 85 + Math.floor(i / 3) * 127,
          active = i === Math.min(5, Math.floor(cut));
        box(g, x - 15, y - 29, 202, 96, active ? pale : dark, active ? b : grid);
        [1, 2, 3, 4].forEach((n, j) => token(g, x + 12 + j * 45, y + 3, n, pair.includes(j) ? c : blue, 15));
        const diff = pair[0] + pair[1] - 3;
        caption(
          g,
          x + 85,
          y + 52,
          "Fark " + (diff > 0 ? "+" : "") + diff,
          Math.abs(diff) === 2 ? b : muted,
          19,
        );
      });
      caption(g, 400, 350, "Olası etiket düzenleri  ·  6", p);
    },
  );
  add(
    "birini-disarida-birakma-jackknife",
    "Boş kalan iskemle",
    "Dört kayıttan birini sırayla masadan kaldır. Geriye kalan üç kaydın ortalamasını her seferinde yeniden bul.",
    [
      ["Dört kişiyi yerleştir", "4, 6, 8 ve 12 değerleri için bütün grubun ortalaması 7,5’tir."],
      [
        "Bir iskemleyi boşalt",
        "Her turda dışarı alınan kayıt geri konur, sonra sıradaki kaldırılır. Üç kaydın ortalaması o seçime özeldir.",
      ],
      [
        "En etkili kaydı bul",
        "12 dışarı alındığında ortalama 6’ya iner. Dışarıda bırakma sonuçlarındaki saçılma jackknife hesabının girdisidir.",
      ],
    ],
    (g, t) => {
      const vals = [4, 6, 8, 12],
        index = Math.min(3, Math.floor(4 * t)),
        ratio = part(t, index / 4, (index + 1) / 4),
        rise = Math.min(1, ratio * 6);
      ellipse(g, 398, 210, 215, 92, pale, a);
      vals.forEach((v, i) => {
        const ang = (i * Math.PI) / 2 + 0.22,
          px = 398 + 214 * Math.cos(ang),
          py = 208 + 104 * Math.sin(ang);
        circle(g, px, py, 25, dark, grid);
        token(
          g,
          px + (i === index ? 49 * rise * Math.cos(ang) : 0),
          py + (i === index ? 39 * rise * Math.sin(ang) : 0),
          v,
          i === index ? c : b,
          22,
        );
      });
      caption(g, 398, 205, "Kalan üç kayıt", p);
      caption(g, 398, 246, format((30 - vals[index]) / 3), b, 35);
      caption(g, 400, 373, "Bu turda ayrılan kayıt " + vals[index], muted, 20);
    },
  );
  add(
    "eksik-yanitta-kismi-tanimlama",
    "Kapalı oyların iki sınırı",
    "Yüz zarfın 36’sında evet okunmuş. Kapalı zarfların hepsini sırayla hayır veya evet kabul ederek olası aralığın iki ucunu gör.",
    [
      [
        "Bilinen yanıtları ayır",
        "Örnekte 36 evet, 44 hayır ve 20 eksik yanıt vardır. Hücreler aynı ağırlıktadır.",
      ],
      ["Alt sınırı kur", "Eksiklerin tamamı hayır olsa bile bilinen 36 evet kalır. En düşük oran %36’dır."],
      [
        "Üst sınırı kur",
        "Yirmi kapalı zarfın her biri evet ise toplam 56’ya çıkar. Ek varsayım olmadan iki sınırın arasından tek bir değer seçilemez.",
      ],
    ],
    (g, t) => {
      const extras = Math.floor(part(t, 0.38, 0.92) * 20);
      for (let i = 0; i < 100; i++) {
        const x = 75 + (i % 10) * 25,
          y = 56 + Math.floor(i / 10) * 27;
        const fill = i < 36 ? a : i < 80 ? grid : i - 80 < extras ? b : dark;
        box(g, x, y, 19, 19, fill, i >= 80 ? b : grid);
        if (i >= 80 && i - 80 >= extras) g.line(x + 3, y + 16, x + 16, y + 3, muted, 1);
      }
      const X = (v) => 425 + v * 4;
      g.line(X(0), 229, X(60), 229, grid, 3);
      g.line(X(36), 229, X(56), 229, b, 6);
      token(g, X(36 + extras), 190, 36 + extras, b, 23);
      caption(g, 565, 277, "%36 ≤ evet payı ≤ %56", p, 22);
      caption(g, 195, 364, "100 zarf", muted);
    },
  );
  add(
    "iki-yontem-arasinda-uyum",
    "Aynı nesneye iki cetvel",
    "İki yöntemle ölçülen beş nesnenin karşılıklı işaretlerini izle. Ortalama fark sıfır olsa bile her nesnede iki okuma aynı noktaya düşmeyebilir.",
    [
      ["İlk cetveli oku", "Her satır bir nesnedir. Turkuaz işaret birinci yöntemin ölçümünü gösterir."],
      [
        "İkinci cetveli yanaştır",
        "İkinci yöntem için işaretler ilk işaretten −2, −1, 0, +1 ve +2 birim ayrılır. Karşılık gelen nesneleri satır satır izle.",
      ],
      [
        "Artıları eksilerle dengele",
        "İşaretli farkların toplamı sıfırdır. En büyük tekil farkın büyüklüğü iki birim kalır.",
      ],
    ],
    (g, t) => {
      const u = ease(part(t, 0.05, 0.88));
      for (let i = 0; i < 5; i++) {
        const x = 300 + i * 45,
          y = 75 + i * 52,
          xx = x + 45 * (i - 2) * u;
        g.line(105, y, 680, y, grid, 2);
        circle(g, x, y, 10, a);
        g.line(x, y, xx, y, b, 3);
        g.path(
          [
            [xx, y - 12],
            [xx + 10, y],
            [xx, y + 12],
            [xx - 10, y],
          ],
          b,
          2,
          null,
          true,
        );
        g.text(53, y + 7, String.fromCharCode(65 + i), 18, p);
        g.text(707, y + 6, format((i - 2) * u), 18, b);
      }
      caption(g, 400, 359, "Ortalama yöntem farkı  0", p, 25);
    },
  );
  add(
    "sayisal-gostergenin-kuantalama-araligi",
    "Bir rakamın kapladığı aralık",
    "Analog konum sürer, sayı belirli eşiklerde sıçrar. Göstergedeki son basamağın çevresindeki görünmez aralığı ortaya çıkar.",
    [
      [
        "Sürekli konumu izle",
        "Okunan gerçek büyüklük 10,1 ile 10,9 arasında artar. İnce imleç bu sürekli değeri taşır.",
      ],
      [
        "Yuvarlama kapılarını yerleştir",
        "Yarım birimlik adımlı bir göstergede 10,25 ve 10,75 eşik olur. Tam eşikte burada üst düzeye yuvarlanır.",
      ],
      [
        "Tek rakamın aralığını oku",
        "10,5 okuması 10,25’ten başlayıp 10,75’in hemen altına kadar uzanan bir aralığı kapsar.",
      ],
    ],
    (g, t) => {
      const X = (v) => 85 + (v - 10) * 620,
        raw = 10.1 + 0.8 * t,
        read = Math.round(raw * 2) / 2;
      box(g, X(10.25), 198, 310, 48, pale, a);
      ruler(g, 85, 246, 620, 20, "10", "11");
      arrow(g, X(raw), 132, X(raw), 222, b, 12);
      box(g, 265, 38, 270, 75, dark, grid);
      caption(g, 400, 88, format(read), a, 40);
      caption(g, 400, 344, "İmleç " + format(raw) + "  ·  Gösterge adımı 0,5", p, 23);
    },
  );
  add(
    "kalibrasyon-dogrusundan-geri-okuma",
    "Göstergeden sıcaklığa geri dön",
    "Ölçüm zincirini ters yönde izle. İbre önce sıfır kaymasını, sonra ölçek çarpanını geri alır.",
    [
      [
        "Ham okumayı bul",
        "Bu sensörün okuması 2 + 1,04 × sıcaklıktır. Gösterge 54 değerine geldiğinde gerçek sıcaklık aranır.",
      ],
      [
        "Sıfır kaymasını çıkar",
        "Önce ham okumadan 2 çıkar. Sıfır noktası düzeltilen 52 değeri hâlâ sensörün büyütülmüş ölçeğindedir.",
      ],
      ["Duyarlılığa böl", "52’yi 1,04’e bölünce 50 °C bulunur. Bu iki düzeltmenin sırası önemlidir."],
    ],
    (g, t) => {
      const value = 54 - 2 * ease(part(t, 0.24, 0.49)) - 2 * ease(part(t, 0.55, 0.89));
      dial(
        g,
        218,
        190,
        108,
        value / 70,
        format(value),
        t < 0.25 ? "Ham gösterge" : t < 0.54 ? "Ofset çıkarılıyor" : "Ölçek geri alınıyor",
      );
      [
        [450, 90, "54", "Ham"],
        [525, 175, "52", "−2"],
        [604, 258, "50 °C", "÷1,04"],
      ].forEach(([x, y, v, s], i) => {
        const active = t >= i * 0.29;
        box(g, x, y, 110, 51, active ? pale : dark, active ? a : grid);
        caption(g, x + 55, y + 34, v, p);
        g.text(x - 51, y + 30, s, 17, muted);
        if (i < 2) arrow(g, x + 96, y + 55, x + 112, y + 77, muted);
      });
    },
  );
  add(
    "iki-referans-arasinda-suruklenme",
    "Yüzen sıfır çizgisi",
    "Başlangıç ve bitiş denetimleri arasında kayan bir referans düzeyi çiz. Ortadaki ölçüm, hangi zamana denk geldiğine göre düzeltilir.",
    [
      [
        "İki çapayı koy",
        "Sıfırıncı dakikada hata +1, yüzüncü dakikada +3 birim ölçülür. Bunlar iki gerçek denetim anıdır.",
      ],
      [
        "Araya doğrusal bir bağ kur",
        "Bu sahne iki çapa arasında doğrusal sürüklenme varsayar. Elli dakikada ara hata +2 olur.",
      ],
      [
        "Ölçümü düzelt",
        "Ham okuma 50 ise ellinci dakikanın düzeltmesi 48’dir. Ara hata doğrudan ölçülmemiştir.",
      ],
    ],
    (g, t) => {
      const u = ease(part(t, 0.04, 0.85)),
        x = 128 + 525 * u,
        y = 244 - 127 * u;
      g.line(128, 244, 653, 117, muted, 4);
      [
        [128, 244, "+1"],
        [653, 117, "+3"],
      ].forEach(([xx, yy, v]) => {
        circle(g, xx, yy, 11, b);
        caption(g, xx, yy - 28, v, b);
      });
      g.line(x, 280, x, y, a, 3);
      token(g, x, y, format(1 + 2 * u), a, 25);
      ruler(g, 128, 280, 525, 10, "0 dk", "100 dk");
      caption(g, 401, 364, "50 − " + format(1 + 2 * u) + " = " + format(49 - 2 * u), p, 24);
    },
  );
  add(
    "ibre-ve-cetvelde-paralaks",
    "İbrenin arkasındaki işaret",
    "Bir gözü ölçeğin üzerinde gezdir. Bakış doğrusu ibreden geçerken cetveli hangi çentikte keser?",
    [
      [
        "İki düzlemi ayır",
        "Cetvel ve ibre arasında beş milimetre vardır. Yandan görünüşte bu açıklığı büyüterek çizdik.",
      ],
      [
        "Bakışı eğ",
        "Göz yana gidince bakış doğrusu ibreden geçip cetvelin başka bir yerine uzanır. Gerçek ibre konumu sabittir.",
      ],
      [
        "Dik bakışı dene",
        "Göz tam üste geldiğinde izdüşüm kayması sıfır olur. Eğik bakıştaki kaymanın yönü gözün bulunduğu yana bağlıdır.",
      ],
    ],
    (g, t) => {
      const sign = g.choice === 1 ? -1 : 1,
        shift = sign * Math.sin(Math.PI * t) * 140,
        ex = 400 + shift,
        eyeY = 64;
      ruler(g, 112, 260, 576, 40, "", "");
      g.line(400, 165, 400, 260, muted, 1);
      ellipse(g, ex, eyeY, 27, 13, p, blue);
      circle(g, ex, eyeY, 8, dark);
      const end = 400 - (shift * 95) / (165 - eyeY);
      g.path(
        [
          [ex, eyeY + 5],
          [400, 165],
          [end, 260],
        ],
        b,
        3,
      );
      g.path(
        [
          [381, 151],
          [419, 151],
          [400, 170],
        ],
        a,
        2,
        a,
        true,
      );
      g.line(400, 265, end, 265, c, 6);
      caption(g, 401, 334, "İbre–cetvel açıklığı 5 mm", p, 22);
    },
  );
  scenes["ibre-ve-cetvelde-paralaks"].choices = {
    label: "Bakış yönü",
    options: ["Sağdan bak", "Soldan bak"],
  };
  add(
    "ortak-hatanin-farka-etkisi",
    "Kaydırılan iki sıfır",
    "İki parçanın işaretini aynı cetvel kaymasıyla ötele. Aralarındaki açıklık ile işaretlerin toplamı farklı tepki verir.",
    [
      [
        "İki okumayı yerleştir",
        "Cetvelde örnek bir çift 4 ve 7 birim gösteriyor. İki işaret arasında üç birim var.",
      ],
      [
        "Bir ortak kayma ver",
        "Sıfır hatası her iki okumaya artı iki ekler. İki işaret birlikte, birbirine paralel kayar.",
      ],
      [
        "Farkı yeniden ölç",
        "Okumalar 6 ve 9 olduğunda fark hâlâ 3 iken toplam 11’den 15’e yükselir. Tam ortak hata farktan çıkar.",
      ],
    ],
    (g, t) => {
      const u = ease(t),
        X = (n) => 74 + n * 60,
        l = X(4 + 2 * u),
        r = X(7 + 2 * u);
      ruler(g, 74, 221, 660, 22, "0", "11");
      g.line(l, 112, r, 112, b, 3);
      g.line(l, 100, l, 127, b, 3);
      g.line(r, 100, r, 127, b, 3);
      caption(g, (l + r) / 2, 91, "3 birim", b);
      arrow(g, l, 141, l, 214, a, 12);
      arrow(g, r, 141, r, 214, blue, 12);
      caption(g, l, 293, format(4 + 2 * u), a);
      caption(g, r, 293, format(7 + 2 * u), blue);
      caption(g, 400, 352, "Toplam " + format(11 + 4 * u), p);
    },
  );
  add(
    "yuku-artirip-azaltirken-histerezis",
    "Aynı yüke iki yol",
    "Bir göstergenin artan ve azalan yük yolculuklarını iki iz olarak aç. Aynı yük çizgisinde iki ibre arasındaki boşluğu oku.",
    [
      ["Yükü yükselt", "Yük 0’dan 100’e çıkarken turkuaz ibre artan yük kolunu izler."],
      ["Geri dön", "Yük azalırken sarı ibre farklı kolu izler. Bu örnek model uçlarda aynı okumaya döner."],
      [
        "Ortada karşılaştır",
        "Yük 50 olduğunda artan kol 48,75, azalan kol 51,25 gösterir. Aradaki 2,5 birimlik fark izlenen yola bağlıdır.",
      ],
    ],
    (g, t) => {
      const load = t < 0.5 ? 200 * t : 150 - 100 * t,
        gap = (load * (100 - load)) / 1000,
        v1 = load - gap / 2,
        v2 = load + gap / 2;
      dial(g, 198, 185, 113, v1 / 100, format(v1), "Artan yük kolu");
      dial(g, 603, 185, 113, v2 / 100, format(v2), "Azalan yük kolu");
      const y = 315;
      g.line(217, y, 583, y, grid, 7);
      circle(g, 217 + (load / 100) * 366, y, 10, b);
      caption(g, 400, 369, "Aynı yük " + format(load) + "  ·  fark " + format(gap), p);
    },
  );
  add(
    "cok-cevrimde-sure-olcumu",
    "On salınımda tek başlatma",
    "Zamanlayıcının başındaki ve sonundaki belirsizlik bir ölçüm aralığına aittir. Aynı aralığı kaç tam salınıma böldüğünü izle.",
    [
      [
        "Başlatma izini koy",
        "Kronometre bir kez başlatılır ve bir kez durdurulur. Bu örnekte toplam süre hatasının sınırı 0,2 saniyedir.",
      ],
      [
        "Salınımları say",
        "Geçilen her tam çevrim alttaki şeride bir işaret ekler. Bir dönemi yarım salınımda bitirme.",
      ],
      [
        "Çevrim başına böl",
        "On tam çevrime bölünen 0,2 saniyelik toplam sınır çevrim başına 0,02 saniyeye iner.",
      ],
    ],
    (g, t) => {
      const cycles = t * 10,
        n = Math.floor(cycles + 0.00001),
        angle = 0.54 * Math.cos(cycles * Math.PI * 2),
        x = 245 + 135 * Math.sin(angle),
        y = 65 + 135 * Math.cos(angle);
      g.line(175, 61, 315, 61, grid, 6);
      g.line(245, 65, x, y, a, 3);
      circle(g, x, y, 20, b);
      circle(g, 245, 65, 5, p);
      dial(g, 550, 149, 80, t, String(n), "Tam çevrim");
      for (let i = 0; i < 10; i++) box(g, 152 + i * 50, 287, 38, 24, i < n ? a : dark, i < n ? a : grid);
      caption(g, 400, 361, n ? "0,2 / " + n + " = " + format(0.2 / n) + " s" : "Zamanlayıcı hazır", p, 23);
    },
  );
  add(
    "terazi-kollarini-degistirme",
    "Kütleyi karşı kefeye taşı",
    "Aynı nesneyi eşit olmayan iki kolun iki yanında tart. Dengeleyen kütlelerin hangi yönde değiştiğini gör.",
    [
      ["İlk dengeyi kur", "Kolların oranı 1,2 ise 100 gramlık nesneyi bir yanda 120 gram dengeler."],
      [
        "Nesneyi aktar",
        "Nesne karşı kefeye götürülür. Uzaklıkların oranı ters döndüğü için bu kez yaklaşık 83,33 gram gerekir.",
      ],
      [
        "İki dengeyi birleştir",
        "120 ile 100/1,2’nin çarpımı 10.000’dir. Karekökü alındığında nesne için 100 gram bulunur.",
      ],
    ],
    (g, t) => {
      const u = ease(part(t, 0.27, 0.7)),
        lx = 174,
        rx = 587,
        base = 397,
        yy = 126;
      g.path(
        [
          [base - 45, 303],
          [base, 134],
          [base + 45, 303],
        ],
        muted,
        2,
        pale,
        true,
      );
      g.line(lx, yy, rx, yy, b, 6);
      [lx, rx].forEach((x) => {
        g.path(
          [
            [x, yy],
            [x - 49, 223],
            [x + 49, 223],
            [x, yy],
          ],
          muted,
          2,
        );
        g.line(x - 49, 225, x + 49, 225, b, 6);
      });
      const obj = mix(lx, rx, u);
      box(g, obj - 19, 181 - 86 * Math.sin(Math.PI * u), 38, 40, a, a);
      if (u < 0.18 || u > 0.82) {
        const w = u < 0.18 ? rx : lx;
        box(g, w - 26, 197, 52, 24, blue, blue);
        caption(g, w, 271, u < 0.18 ? "120 g" : "83,33… g", blue);
      }
      caption(g, base, 361, "Nesne 100 g   ·   kol oranı 1,2", p, 23);
    },
  );
  add(
    "frekans-sayacinda-zaman-penceresi",
    "Darbeleri kesen pencere",
    "Sabit aralıkla gelen darbelerin üzerine açılır bir ölçüm penceresi yerleştir. Pencere genişledikçe tek darbenin Hertz karşılığı küçülür.",
    [
      [
        "Darbelere bak",
        "Kaynak saniyede 12,4 çevrim üretir. Sayacın görebildiği olay ise her seferinde tek bir darbedir.",
      ],
      ["Pencereyi uzat", "Bir saniyelik aralıkta başlangıç evresine göre 12 veya 13 darbe sayılabilir."],
      [
        "Beş saniyeyi topla",
        "Beş saniyede tam 62 çevrim vardır. Bir sayaç adımının karşılığı 1/5 = 0,2 Hz olur.",
      ],
    ],
    (g, t) => {
      const sec = 1 + 4 * ease(t),
        X = (n) => 73 + n * 128,
        w = 128 * sec;
      box(g, 73, 115, w, 138, pale, a);
      for (let i = 1; i <= 62; i++) {
        const xx = X((i - 0.3) / 12.4);
        g.line(xx, 217, xx, 153, i - 0.3 <= sec * 12.4 ? b : grid, 2);
      }
      g.line(73, 217, 725, 217, muted, 2);
      g.line(X(sec), 86, X(sec), 264, a, 4);
      caption(g, 395, 72, "Açık süre " + format(sec) + " s", p);
      caption(g, 403, 329, "Bir darbenin karşılığı " + format(1 / sec) + " Hz", b, 24);
    },
  );
  add(
    "toplama-oncesi-yuvarlama",
    "Beş küçük artığın yolculuğu",
    "Her 1,24 birimlik levhanın sağındaki ince şeridi izle. Şeritler kesimden önce mi, beş levha birleştirildikten sonra mı atılıyor?",
    [
      [
        "Beş ölçümü diz",
        "Her ölçüm 1,24 birim. İnce sarı şerit, onda bire yuvarlanınca tek levhadan kaybolacak 0,04 birimi büyüterek işaretler.",
      ],
      ["Önce yuvarla", "Beş ayrı 1,2’yi topladığında 6,0 gelir. Beş sarı artık ayrı ayrı elden çıkar."],
      [
        "Önce topla",
        "Tam ölçüleri bir araya getirince 6,20 olur. Sonda onda bire yuvarlama 6,2 verir. İki yol arasındaki fark 0,2’dir.",
      ],
    ],
    (g, t) => {
      const u = ease(part(t, 0.18, 0.84));
      for (let i = 0; i < 5; i++) {
        const x = 75 + i * 132;
        box(g, x, 100, 112, 64, pale, a);
        box(g, x + 112, 100 - 48 * u, 7, 64, b, b);
        box(g, mix(x, 75 + 119 * i, u), 227, 112, 64, pale, a);
        box(g, mix(x, 75 + 119 * i, u) + 112, 227, 7, 64, b, b);
      }
      g.text(75, 65, "Her ölçüm ayrı", 20, p);
      g.text(75, 210, "Ölçümler birlikte", 20, p);
      caption(g, 395, 353, "5 × 0,04 = 0,20 birim", b);
    },
  );
  add(
    "es-yukselti-cizgilerinden-arazi-kesiti",
    "Yürüyüş çizgisinden bir tepe kaldır",
    "Haritayı batıdan doğuya kes. Yürüdüğün yol ile bastığın eş yükseltiyi iki farklı düzlemde izle.",
    [
      [
        "Tepeden bak",
        "İç içe halkalar yükseltiyi gösterir. En dıştaki çizgi 100 metre, ortadaki zirve noktası 140 metredir.",
      ],
      [
        "Kesitten geç",
        "Yatay iz önce 100, sonra 120 metre çizgisini keser. Alt düzlemde aynı konuma birer kot taşı düşer.",
      ],
      [
        "Profili oku",
        "Zirveden sonra aynı kotlar ters sırada gelir. Beş örnek noktasını birleştiren çizgi yürüyüşün yaklaşık profilidir.",
      ],
    ],
    (g, t) => {
      const x = 100 + 600 * t,
        ys = [311, 280, 249, 280, 311];
      for (let i = 0; i < 3; i++)
        ellipse(
          g,
          400,
          119,
          300 - i * 150 + 0.1,
          79 - i * 34,
          i === 0 ? "#24494c" : i === 1 ? "#37615b" : a,
          i === 2 ? a : grid,
        );
      g.line(71, 119, 730, 119, muted, 1);
      g.line(100, 119, x, 119, b, 4);
      const path = ys.map((y, i) => [100 + 150 * i, y]);
      for (let i = 0; i < 5; i++) {
        const px = 100 + i * 150,
          show = px <= x + 0.01;
        circle(g, px, 119, 6, show ? b : muted);
        g.line(px, ys[i], px, 322, grid, 2);
        if (show) {
          g.line(px, 130, px, ys[i], grid, 1);
          circle(g, px, ys[i], 7, a);
          caption(g, px, ys[i] - 15, String([100, 120, 140, 120, 100][i]), p, 18);
        }
      }
      const n = Math.min(3, Math.floor(t * 4)),
        u = t * 4 - n;
      g.path([...path.slice(0, n + 1), [x, mix(ys[n], ys[n + 1], u)]], a, 4);
      circle(g, x, 119, 8, b);
      caption(g, 400, 367, "Batıdan doğuya 400 m", muted, 20);
    },
  );
  add(
    "yuzde-egim-ve-egim-acisi",
    "Bir rampanın iki ölçüsü",
    "Bir rampayı menteşesinden kaldır. Yükselişin yatay ilerlemeye oranı ile açıölçerdeki yayın nasıl değiştiğini karşılaştır.",
    [
      [
        "Yatay mesafeyi sabitle",
        "Tabanın iki ucu arasında 100 metre vardır. Yükseklik sıfırken rampa tabanla çakışır.",
      ],
      [
        "Yükselişi büyüt",
        "Elli metre yükselince eğim yüzde 50 olur. Yarım dik açıya varmak için daha fazla yükselmek gerekir.",
      ],
      [
        "İkizkenar üçgeni gör",
        "Yükseliş de 100 metreye ulaştığında dik kenarlar eşittir. Yüzde 100 eğimin açısı 45 derecedir.",
      ],
    ],
    (g, t) => {
      const u = ease(t),
        origin = [176, 292],
        x = 421,
        y = 292 - 245 * u;
      g.path([origin, [x, 292], [x, y]], grid, 2, pale, true);
      for (let i = 0; i < 6; i++) {
        const px = 176 + 49 * i;
        g.line(px, 290, px, 300, muted, 2);
      }
      g.line(176, 292, x, y, a, 6);
      circle(g, 176, 292, 9, b);
      g.line(x, 292, x, y, b, 4);
      arc(g, 176, 292, 65, -Math.atan(u), 0, b);
      caption(g, 295, 337, "100 m yatay", muted, 20);
      caption(g, 593, 147, "%" + format(100 * u), b, 38);
      caption(g, 593, 189, "eğim", muted, 18);
      caption(g, 594, 251, format((180 / Math.PI) * Math.atan(u)) + "°", a, 34);
      caption(g, 594, 291, "yatayla açı", muted, 18);
    },
  );
  add(
    "baski-boyutunda-cizgi-olcek",
    "Harita kâğıdıyla birlikte büyüyen ölçü",
    "Bir baskıyı büyütürken yolu ve ölçek çubuğunu birlikte taşı. Kâğıt üzerindeki santimetreler değişse de sahadaki mesafe sabit kalır.",
    [
      [
        "Kâğıdın iki izini bul",
        "Alt çubuk iki kilometreyi gösterir. Üstteki güzergâhın her parçası aynı baskının içindedir.",
      ],
      ["Kopyayı büyüt", "Yol ve çubuk aynı katsayıyla uzar. Çubuğu yol boyunca zihninde yerleştir."],
      [
        "Oranı koru",
        "Başlangıçtaki 7 cm yol, 4 cm çubuğun 1,75 katıdır. Her büyütmede yol 3,5 kilometredir.",
      ],
    ],
    (g, t) => {
      const scale = 0.72 + 0.46 * ease(t),
        X = (n) => 395 + n * scale,
        Y = (n) => 191 + n * scale;
      box(g, X(-249), Y(-125), 498 * scale, 249 * scale, "#25444a", muted);
      for (let i = -2; i <= 2; i++) {
        g.path(
          [
            [X(-237), Y(25 * i - 25)],
            [X(-149), Y(25 * i + 9)],
            [X(-36), Y(25 * i - 16)],
            [X(64), Y(25 * i - 3)],
            [X(226), Y(25 * i + 35)],
          ],
          grid,
          1.6,
        );
      }
      const pts = [
        [-175, 5],
        [-55, 5],
        [-55, -45],
        [125, -45],
      ].map(([xx, yy]) => [X(xx), Y(yy)]);
      g.path(pts, b, 5);
      pts.forEach(([x, y]) => circle(g, x, y, 4, b));
      g.line(X(-175), Y(77), X(25), Y(77), p, 5);
      for (let i = 0; i <= 4; i++) g.line(X(-175 + 50 * i), Y(68), X(-175 + 50 * i), Y(85), p, 2);
      caption(g, X(-75), Y(109), "2 km", p, 19);
      caption(g, 400, 367, "Güzergâh 3,5 km", b, 25);
    },
  );
  add(
    "koordinat-farkindan-semt-acisi",
    "Pusulanın sağı ve solu",
    "Kuzeyi sabit tutup hedefi doğuya veya batıya kaydır. Kuzeyden saat yönünde dönen yayın neden farklı bir sayı verdiğini izle.",
    [
      [
        "Kuzeye yönel",
        "Hedef başlangıcın 100 metre kuzeyindedir. İbre kuzeyle çakışırken semt açısı sıfırdır.",
      ],
      [
        "Yanal farkı ekle",
        "Seçtiğin yönde 100 metre ekle. Düşey ve yatay farklar bir dik üçgenin kenarlarını oluşturur.",
      ],
      [
        "Yayı kuzeyden say",
        "Doğu seçilirse sağ üstte 45°, batı seçilirse sol üstte 315° okunur. İki hedefin de kuzey bileşeni aynıdır.",
      ],
    ],
    (g, t) => {
      const sign = g.choice === 1 ? -1 : 1,
        e = sign * ease(t),
        cx = 399,
        cy = 208,
        dx = 108 * e,
        dy = -108,
        ang = Math.atan2(e, 1),
        sweep = ang < 0 ? 2 * Math.PI + ang : ang;
      circle(g, cx, cy, 145, dark, grid);
      for (let i = 0; i < 32; i++) {
        const h = (i * Math.PI) / 16;
        g.line(
          cx + Math.cos(h) * 137,
          cy + Math.sin(h) * 137,
          cx + Math.cos(h) * 145,
          cy + Math.sin(h) * 145,
          muted,
          i % 4 ? 1 : 3,
        );
      }
      caption(g, cx, 47, "K", p, 22);
      caption(g, 581, 215, "D", muted, 20);
      caption(g, 217, 215, "B", muted, 20);
      g.line(cx, cy, cx, cy + dy, muted, 2);
      g.line(cx, cy + dy, cx + dx, cy + dy, b, 3);
      arc(g, cx, cy, 55, -Math.PI / 2, -Math.PI / 2 + sweep, b, 5);
      arrow(g, cx, cy, cx + dx, cy + dy, a, 12);
      circle(g, cx, cy, 6, p);
      caption(g, 400, 383, "Semt açısı " + format((sweep * 180) / Math.PI) + "°", a, 21);
    },
  );
  scenes["koordinat-farkindan-semt-acisi"].choices = {
    label: "Hedefin yönü",
    options: ["Doğuya taşı", "Batıya taşı"],
  };
  add(
    "iki-kot-arasinda-es-yukselti-yeri",
    "Yamaçtan geçen su çizgisi",
    "Bir yamacın ucuna yükselen suyu getir. Su yüzeyinin yamaca değdiği yer, aradığın kotun yatay konumunu verir.",
    [
      [
        "İki ucu sabitle",
        "Batı kazığı 80, doğu kazığı 120 metrededir. Aralarındaki yatay açıklık 200 metredir.",
      ],
      [
        "Yüzeyi yükselt",
        "Eğim bu örnekte sabittir. Suyun her 10 metre yükselişi kıyıyı yatayda 50 metre doğuya taşır.",
      ],
      [
        "Orta kotu bul",
        "Çizgi 100 metreye ulaştığında kesişme batıdan 100 metre uzaktadır. Bu çıkarım iki ölçüm arasındaki doğrusal değişime dayanır.",
      ],
    ],
    (g, t) => {
      const u = 0.5 * ease(t),
        x = 132 + 520 * u,
        y = 284 - 190 * u;
      g.path(
        [
          [132, 284],
          [652, 94],
          [652, 319],
          [132, 319],
        ],
        grid,
        2,
        "#594c3d",
        true,
      );
      for (let i = 0; i < 9; i++) {
        const xx = 141 + i * 58;
        g.line(xx, 304, xx + 17, 299, muted, 1);
      }
      g.path(
        [
          [76, y],
          [x, y],
          [132, 284],
          [76, 284],
        ],
        blue,
        2,
        "#22516d",
        true,
      );
      g.line(132, 284, 652, 94, b, 4);
      g.line(x, y, x, 321, a, 2);
      circle(g, x, y, 8, a);
      caption(g, 132, 360, "80 m", muted);
      caption(g, 650, 73, "120 m", muted);
      caption(g, 399, 45, "Su kotu " + format(80 + 40 * u) + " m", blue, 24);
      caption(g, 500, 357, "Batıdan " + format(200 * u) + " m", a, 22);
    },
  );
  add(
    "raster-hucrelerinde-kiyi-siniri",
    "Su çizgisi karelere dönüşürken",
    "Kıyı sessizce ilerlerken haritanın neden bir hücreyi bir anda suya çevirdiğini iki şerit üzerinde karşılaştır.",
    [
      ["Dört hücreyi tanı", "Karelerin her kenarı 10 metredir. Üst sıradaki kıyı her ara konumu alabilir."],
      [
        "Yarı çizgisini geç",
        "Alt sıradaki bir kare, gerçek su alanı kendi alanının en az yarısına ulaştığında su sınıfına geçer.",
      ],
      [
        "Basamakları say",
        "Dört kare de dolunca temsil edilen alan 400 metrekaredir. Aradaki konumlarda sınıflandırma gerçek kıyının ayrıntısını kaybeder.",
      ],
    ],
    (g, t) => {
      const left = 186,
        w = 103,
        wet = 4 * ease(t);
      caption(g, 400, 44, "Sürekli kıyı", p);
      caption(g, 400, 231, "Hücre çoğunluğu", p);
      for (let i = 0; i < 4; i++) {
        const f = clamp(wet - i),
          x = left + i * w;
        box(g, x, 66, w, 98, "#504b40", muted);
        if (f > 0) g.rect(x, 66, f * w, 98, "#3c7997");
        g.line(x + w / 2, 71, x + w / 2, 158, grid, 1);
        box(g, x, 252, w, 78, f >= 0.5 ? "#3c7997" : "#504b40", muted);
        caption(g, x + w / 2, 298, f >= 0.5 ? "su" : "kara", p, 18);
      }
      g.line(left + w * wet, 54, left + w * wet, 179, a, 4);
      caption(g, 400, 373, Math.min(4, Math.floor(wet + 0.5)) * 100 + " m² su sınıfında", a, 24);
    },
  );
  add(
    "raster-satir-sutundan-harita-konumu",
    "Eğik ızgaranın doğu bileşeni",
    "Satırları ötele, sonra sütun boyunca ilerle. Eğik bir rasterde aynı doğu koordinatına iki farklı yönden katkı gelir.",
    [
      [
        "Başlangıcı işaretle",
        "Örnekte başlangıç doğu koordinatı 500 metredir. Turkuaz ok sütun adımını, altın ok satır kaymasını gösterir.",
      ],
      [
        "Yirminci satıra çık",
        "Bir satırın doğuya katkısı 0,5 metredir. Yirmi satırda başlangıç düşeyinin 10 metre doğusuna gelirsin.",
      ],
      [
        "On sütun ilerle",
        "Sütun adımı doğuya iki metredir. Seçilen noktanın doğu koordinatı 500 + 10 + 20 = 530 metre olur.",
      ],
    ],
    (g, t) => {
      const x0 = 197,
        y0 = 275,
        rows = ease(part(t, 0, 0.46)),
        cols = ease(part(t, 0.48, 0.95));
      for (let j = 0; j <= 5; j++) g.line(x0 + 20 * j, y0 - 31 * j, x0 + 200 + 20 * j, y0 - 31 * j, grid, 2);
      for (let i = 0; i <= 5; i++) g.line(x0 + 40 * i, y0, x0 + 40 * i + 100, y0 - 155, grid, 2);
      g.line(x0, 71, x0, 312, muted, 1);
      arrow(g, x0, y0, x0 + 100 * rows, y0 - 155 * rows, b);
      if (cols > 0) arrow(g, x0 + 100, y0 - 155, x0 + 100 + 200 * cols, y0 - 155, a);
      const xx = x0 + 100 * rows + 200 * cols,
        yy = y0 - 155 * rows;
      circle(g, xx, yy, 8, p);
      g.line(xx, yy + 10, xx, 306, muted, 1);
      caption(g, 400, 354, "Doğu koordinatı " + format(500 + 10 * rows + 20 * cols) + " m", p, 25);
    },
  );
  add(
    "mercator-izdusumunde-yerel-alan",
    "Küçük bir mührün haritadaki büyümesi",
    "Küre üzerindeki küçük, dairesel bir arazi parçasını kuzeye taşı. Aynı yerel alanın Mercator haritasındaki izi iki yönde birden büyür.",
    [
      [
        "Ekvatorda mühürle",
        "Küçük daireyi başlangıç birimi kabul et. Soldaki kürede çember enlemi, sağdaki mühür haritadaki yerel büyütmeyi gösterir.",
      ],
      [
        "Enlemi yükselt",
        "Merkez 60 derece kuzeye ilerlerken yerel uzunluk çarpanı 1 / cos φ olur. Küçük mührün iki doğrultusu aynı oranda büyür.",
      ],
      [
        "Alanı karşılaştır",
        "60 derecede uzunluk iki, alan dört katına çıkar. Mührün dairesel kalışı yerel açıların korunmasını görünür kılar.",
      ],
    ],
    (g, t) => {
      const u = ease(t),
        phi = (Math.PI / 3) * u,
        cx = 212,
        cy = 184,
        r = 111,
        k = 1 / Math.cos(phi);
      const globe = g.ctx.createRadialGradient(cx - r * 0.38, cy - r * 0.43, 0, cx, cy, r);
      globe.addColorStop(0, "#3a6771");
      globe.addColorStop(0.72, "#254956");
      globe.addColorStop(1, "#152c3c");
      circle(g, cx, cy, r, globe, muted);
      for (const q of [0.28, 0.64]) ellipse(g, cx, cy, r * q, r, null, grid);
      for (let i = -2; i <= 2; i++) {
        const ph = (i * Math.PI) / 6,
          yy = cy - r * Math.sin(ph);
        g.line(cx - r * Math.cos(ph), yy, cx + r * Math.cos(ph), yy, grid, 2);
      }
      const yy = cy - r * Math.sin(phi);
      g.line(cx - r * Math.cos(phi), yy, cx + r * Math.cos(phi), yy, b, 2);
      circle(g, cx, yy, 7, b);
      caption(g, cx, 345, format(u * 60) + "° kuzey", b, 22);
      arrow(g, 361, 184, 435, 184, muted);
      circle(g, 573, 184, 51 * k, "#24484d", a);
      circle(g, 573, 184, 51, null, muted);
      g.line(573, 184, 573 + 51 * k, 184, b, 3);
      circle(g, 573, 184, 4, p);
      caption(g, 573, 345, format(k * k) + " kat alan", a, 24);
    },
  );
  add(
    "kapali-guzergahta-kapanmazlik",
    "Son kazık başlangıca dönüyor mu?",
    "Kapalı bir güzergâhı yürüyüp son ölçülen konumu başlangıçla karşılaştır. Küçük açıklığı büyüteçte iki bileşene ayır.",
    [
      [
        "İlk kazıktan çık",
        "Patika üzerinde ilerleyen işaret ölçülen güzergâhı gösterir. Başlangıçtaki altın halka yerinde kalır.",
      ],
      [
        "Son noktayı büyüt",
        "Ölçülen dönüş ilk kazığın biraz doğusunda ve kuzeyindedir. Sağdaki görüntü bu küçük bölgeyi büyütür.",
      ],
      ["Köşegeni ölç", "Doğuda 3, kuzeyde 4 metre fark vardır. Doğrudan uzaklık √(3² + 4²) = 5 metredir."],
    ],
    (g, t) => {
      const pts = [
        [151, 241],
        [111, 120],
        [260, 72],
        [345, 176],
        [253, 279],
        [157, 233],
      ];
      g.path(pts, grid, 3);
      const f = 5 * part(t, 0, 0.74),
        i = Math.min(4, Math.floor(f)),
        v = f - i,
        end = [mix(pts[i][0], pts[i + 1][0], v), mix(pts[i][1], pts[i + 1][1], v)];
      g.path([...pts.slice(0, i + 1), end], a, 4);
      circle(g, 151, 241, 13, null, b);
      circle(g, ...end, 5, a);
      caption(g, 232, 348, "Ölçülen yürüyüş", muted, 19);
      circle(g, 569, 193, 119, dark, muted);
      const z = ease(part(t, 0.55, 1)),
        x = 530 + 60 * z,
        y = 242 - 80 * z;
      g.line(530, 242, x, 242, b, 3);
      g.line(x, 242, x, y, blue, 3);
      g.line(530, 242, x, y, a, 4);
      circle(g, 530, 242, 6, b);
      circle(g, x, y, 6, a);
      if (z > 0.65) {
        caption(g, 557, 268, "3 m", b, 17);
        caption(g, 623, 212, "4 m", blue, 17);
      }
      caption(g, 574, 348, "Açıklık " + format(5 * z) + " m", a, 22);
    },
  );
  add(
    "arazi-profilinde-dusey-abarti",
    "Bir vadiyi kâğıt üzerinde dikleştir",
    "Aynı yürüyüşün yatay uzaklıklarını kilitle. Yalnız düşey ölçeği açınca yamaçların görünüşü değişir.",
    [
      [
        "Gerçek oranı kur",
        "İşaretli ilk dilim yatayda 100 birime karşı 10 birim yükselir. İki eksenin ölçeği eşittir.",
      ],
      ["Düşey ekseni aç", "Her örneğin yatay yeri sabit kalır. Düşeydeki farklar aynı katsayıyla büyütülür."],
      [
        "Göze görünen açıyı ölç",
        "Dört kat abartıda çizilen eğim yüzde 40, açısı yaklaşık 21,8 derecedir. Arazinin gerçek eğimi yüzde 10 olarak kalır.",
      ],
    ],
    (g, t) => {
      const k = 1 + 3 * ease(t),
        x = [91, 241, 350, 475, 588, 698],
        h = [0, 15, 10, 25, 20, 39],
        base = 279,
        pts = x.map((v, i) => [v, base - k * h[i]]);
      g.line(74, base, 730, base, grid, 2);
      g.path([...pts, [698, 308], [91, 308]], muted, 2, pale, true);
      g.path(
        x.map((v, i) => [v, base - h[i]]),
        blue,
        2,
      );
      x.forEach((v, i) => {
        g.line(v, base - h[i], v, base - k * h[i], grid, 1);
        circle(g, v, base - k * h[i], 4, p);
      });
      g.line(...pts[0], ...pts[1], b, 5);
      caption(g, 400, 62, "Düşey ölçek × " + format(k), b, 24);
      caption(
        g,
        400,
        355,
        "İlk yamacın çizimdeki açısı " + format((Math.atan(0.1 * k) * 180) / Math.PI) + "°",
        a,
        22,
      );
    },
  );
  window.AcelyaScenes.register(scenes);
})();
