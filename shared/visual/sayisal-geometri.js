// Cebir ve geometride değişmezleri izleyen çizimler.
(() => {
  const { C, U, part, clamp, L, F, ink, dash, arrow, tile, node, token, pathFn, note, axis, define } =
    window.AcelyaSayisal;
  const b = {},
    pi = Math.PI;
  define(
    b,
    "altin-oran",
    "Kareyi çıkarınca aynı dikdörtgen kalır mı?",
    "Bir doğramacı bir dikdörtgenden kenarı kısa kenara eşit bir kare kesiyor. Geri kalan parçanın biçimini başlangıçla karşılaştır.",
    [
      [
        "Kısa kenarı taşı",
        "Kısa kenar ölçüsünü uzun kenarın üzerine yatır. Bu işaret kareyi dikdörtgenden ayıran yer olacak.",
      ],
      [
        "Kareyi ayır",
        "Kesimin ardından sağdaki küçük dikdörtgeni çeyrek tur çevir. Uzun ve kısa kenarların rolleri değişti.",
      ],
      [
        "Oranı karşılaştır",
        "Altın dikdörtgende başlangıç oranı φ, kalanın oranı da 1/(φ−1) = φ. Uzun kenarı 1,8 seçince eşleşmenin bozulduğunu gör.",
      ],
    ],
    (g, t) => {
      const r = g.choice ? 1.8 : (1 + Math.sqrt(5)) / 2,
        s = 150,
        x = 95,
        y = 111;
      g.rect(x, y, s * r, s, "#285856", C.ice, 2);
      g.rect(x, y, s, s, "#315966", C.sky, 2);
      const p = part(t, 0.17, 0.83);
      g.ctx.save();
      g.ctx.translate(L(x + s + (s * (r - 1)) / 2, 555, p), y + s / 2);
      g.ctx.rotate((p * pi) / 2);
      g.rect((-s * (r - 1)) / 2, -s / 2, s * (r - 1), s, "#987444", C.sun, 3);
      g.ctx.restore();
      ink(g, x + s / 2, y + s / 2 + 5, "1 × 1", 23);
      ink(g, 220, 310, "Başlangıç · " + F(r, 3), 19);
      ink(g, 550, 310, "Kalan · " + F(1 / (r - 1), 3), 19, C.sun);
      note(g, "Her iki oran da uzun kenar / kısa kenar", g.choice ? "Oranlar ayrıldı" : "Oranlar eşleşti");
    },
    ["Başlangıç oranı", "Altın oran", "1,8"],
  );
  define(
    b,
    "aritmetik-ve-sayilar",
    "Aynı karo iki şeridi de döşer mi?",
    "Uzunlukları 18 ve 12 birim olan iki şeridi kesmeden döşemek istiyorsun. Kalan parça en büyük ortak ölçüyü ele verir.",
    [
      [
        "Uzunlukları hizala",
        "On sekiz birimlik şeridin altına on iki birimlik şeridi koy. Sağda altı birimlik bir uç açıkta kalır.",
      ],
      [
        "Kalanı taşı",
        "Bu ucu alt şeride ölçü olarak götür. On iki birimlik parça tam iki kez, üst şerit tam üç kez bu birimle döşenir.",
      ],
      [
        "Ortak böleni bul",
        "18 ile 12’yi birlikte bölen her ölçü farklarını da böler. Altı her iki şeridi kapladığı için en büyük ortak ölçüdür.",
      ],
    ],
    (g, t) => {
      const x = 104,
        s = 31;
      [18, 12].forEach((n, j) => {
        const y = 90 + j * 113;
        g.rect(x, y, s * n, 54, j ? "#38676b" : "#314e63", C.white, 2);
        for (let i = 1; i < n; i++)
          g.line(x + i * s, y, x + i * s, y + (i % 6 ? 9 : 54), i % 6 ? C.dim : C.sun, 1.5);
        ink(g, x + s * n + 15, y + 34, n, 19, C.white, "left");
      });
      const p = part(t, 0.14, 0.8);
      g.rect(L(x + 12 * s, x, p), L(90, 203, p) - 40 * Math.sin(pi * p), s * 6, 54, "#e6b461b0", C.sun, 2);
      note(g, "18 − 12 = 6", "18 = 3 × 6    12 = 2 × 6");
    },
  );
  define(
    b,
    "asal-rsa",
    "Bileşik sayılar elekte nasıl iz bırakır?",
    "İkiye, üçe ve beşe uzanan iplikleri bir sayı tezgâhından geçir. Aynı sayı birden fazla ipliğe yakalanabilir.",
    [
      [
        "İkinin yolunu aç",
        "2 asal olarak kalır. Kendisi dışındaki katlarını, 4’ten başlayarak, aynı renkle işaretle.",
      ],
      [
        "Üç ve beşle sürdür",
        "Üçün katlarında 9’dan, beşin katlarında 25’ten başlamak yeter. Daha küçük bileşik katların zaten bir işareti var.",
      ],
      [
        "Kalanları oku",
        "30’a kadar bileşik her sayının √30’dan küçük veya ona eşit bir asal böleni vardır. İşaretsiz kalan 2 ve üzerindeki sayılar asaldır.",
      ],
    ],
    (g, t) => {
      const primes = [2, 3, 5],
        colors = [C.ice, C.sun, C.sky],
        threshold = t * 3;
      for (let n = 2; n <= 30; n++) {
        const x = 70 + ((n - 2) % 10) * 68,
          y = 90 + Math.floor((n - 2) / 10) * 77;
        let hit = false;
        primes.forEach((p, j) => {
          if (n >= p * p && n % p === 0 && threshold >= j + ((n - p * p) / Math.max(1, 30 - p * p)) * 0.88) {
            g.line(x - 20, y + 14 + j * 5, x + 20, y + 14 + j * 5, colors[j], 3);
            hit = true;
          }
        });
        ink(g, x, y, n, 24, hit ? C.dim : C.white);
        if (primes.includes(n) && threshold >= primes.indexOf(n))
          g.circle(x, y - 7, 23, null, colors[primes.indexOf(n)], 2);
      }
      note(g, "Alt çizgi · bir asalın katı", "Kalan 10 asal");
    },
  );
  define(
    b,
    "birim-cember",
    "Bir dönmenin iki gölgesi",
    "Bir çemberin kenarındaki lambayı döndür. Lambanın iki dik cetvele düşen gölgeleri aynı açının kosinüsünü ve sinüsünü verir.",
    [
      [
        "Yarıçapı döndür",
        "Açı sağa bakan yatay eksenden başlayıp saat yönünün tersine büyür. Yarıçapın uzunluğu birdir.",
      ],
      [
        "İzdüşümü indir",
        "Düşey ve yatay çizgiler, noktanın iki eksendeki gölgelerine düşer. Eksenin eksi tarafında kalan gölge işaret değiştirir.",
      ],
      [
        "Bir turu kapat",
        "İki gölge başlangıç değerlerine birlikte geri döner. Bir çeyrek turdaki değerleri ikinci çeyrek turla karşılaştır.",
      ],
    ],
    (g, t) => {
      const x = 295,
        y = 185,
        r = 116,
        a = t * U,
        p = [x + r * Math.cos(a), y - r * Math.sin(a)];
      g.circle(x, y, r, null, C.grid, 3);
      g.line(x - r - 16, y, x + r + 16, y, C.dim, 1);
      g.line(x, y - r - 16, x, y + r + 16, C.dim, 1);
      dash(g, ...p, p[0], y, C.ice);
      dash(g, ...p, x, p[1], C.sun);
      arrow(g, x, y, ...p, C.white, 3);
      token(g, p[0], y, C.ice, 7);
      token(g, x, p[1], C.sun, 7);
      token(g, ...p, C.white, 6);
      ink(g, 593, 149, "cos θ = " + F(Math.cos(a)), 24, C.ice);
      ink(g, 593, 215, "sin θ = " + F(Math.sin(a)), 24, C.sun);
      note(g, "Birim yarıçap", "θ = " + F(t * 360, 0) + "°");
    },
  );
  define(
    b,
    "cebirin-temelleri",
    "Bir terimi teraziden güvenle kaldır",
    "Bir kapalı kese her iki kefede de aynı ağırlıkta. Dengeyi bozmadan kesenin içindeki birim sayısını bul.",
    [
      [
        "Dengeyi gör",
        "Sol kefede iki kese ve üç pul, sağ kefede bir kese ve sekiz pul var. Aynı yükseklik eşit ağırlığı gösterir.",
      ],
      [
        "Eşini kaldır",
        "İki kefeden birer kese aynı anda kalkar. Ardından iki taraftan üçer pul ayrılır. Denge iki kez de korunur.",
      ],
      [
        "Kalanı say",
        "Solda bir kese ve sağda beş pul kalır. Eşitliğin iki tarafından aynı miktarı çıkarmak bilinmeyeni görünür kıldı.",
      ],
    ],
    (g, t) => {
      const bag = (x, y) => {
        g.path(
          [
            [x - 22, y],
            [x - 27, y - 18],
            [x - 16, y - 46],
            [x - 18, y - 55],
            [x + 18, y - 55],
            [x + 15, y - 46],
            [x + 27, y - 18],
            [x + 22, y],
          ],
          C.sun,
          2,
          "#8b6944",
          true,
        );
        ink(g, x, y - 15, "x", 22);
      };
      g.path(
        [
          [400, 248],
          [369, 295],
          [431, 295],
        ],
        null,
        0,
        C.grid,
        true,
      );
      g.line(115, 244, 689, 244, C.dim, 5);
      const lift = part(t, 0.13, 0.48),
        lift2 = part(t, 0.51, 0.88);
      [212, 587].forEach((x) => g.line(x - 122, 220, x + 122, 220, C.sky, 5));
      bag(157, 214);
      g.ctx.save();
      g.ctx.globalAlpha = 1 - lift;
      bag(223, 214 - 76 * lift);
      bag(519, 214 - 76 * lift);
      g.ctx.restore();
      for (let i = 0; i < 8; i++) {
        const x = 564 + (i % 4) * 23,
          y = 206 - 23 * Math.floor(i / 4);
        g.ctx.save();
        if (i < 3) g.ctx.globalAlpha = 1 - lift2;
        token(g, x, y - (i < 3 ? 65 * lift2 : 0), C.ice, 9);
        if (i < 3) token(g, 269 + i * 16, 206 - 65 * lift2, C.ice, 7);
        g.ctx.restore();
      }
      note(g, "2x + 3 = x + 8", t > 0.8 ? "x = 5" : "İki kefe dengede");
    },
  );
  define(
    b,
    "geometrinin-temelleri",
    "Paralelkenarın eğik ucunu taşı",
    "Bir makas ve tek bir kesimle yana yatık bir şekli dikdörtgen yap. Birim kareleri yeniden saymadan alanı bul.",
    [
      [
        "Yüksekliği indir",
        "Tepe köşesinden tabana bir dik çiz. Sol kenarla bu dik arasında taşınabilecek bir üçgen kalıyor.",
      ],
      [
        "Parçayı kaydır",
        "Kesilen üçgeni döndürmeden karşı uca götür. Uyumlu eğik kenarlar birbirini tam karşılar.",
      ],
      [
        "Dikdörtgeni ölç",
        "Ortaya çıkan dikdörtgen aynı taban ve yüksekliğe sahiptir. Parçalar atılmadığı ve üst üste binmediği için alan korunur.",
      ],
    ],
    (g, t) => {
      const x = 164,
        y = 259,
        w = 362,
        h = 160,
        d = 82,
        k = part(t, 0.15, 0.88);
      g.path(
        [
          [x + d, y - h],
          [x + w + d, y - h],
          [x + w, y],
          [x + d, y],
        ],
        C.ice,
        2,
        "#32716c",
        true,
      );
      g.path(
        [
          [x + w * k, y],
          [x + d + w * k, y - h],
          [x + d + w * k, y],
        ],
        C.sun,
        3,
        "#9b754b",
        true,
      );
      dash(g, x + d, y - h, x + d, y, C.white);
      ink(g, x + w / 2 + 50, 294, "taban", 19);
      note(g, "Taşınan parça · dik üçgen", "Alan = taban × yükseklik");
    },
  );
  define(
    b,
    "grup-teorisi",
    "Aynı iki hareketin sırası önemli mi?",
    "Köşelerine dört ayrı renk takılmış iki kareyi yan yana koy. İkisine de bir çeyrek dönüş ve bir ayna yansıması uygula.",
    [
      ["Köşeleri işaretle", "Kareler ilk anda aynı. Bir rengin yerini aklında tutarak iki işlemi takip et."],
      [
        "İşlem sırasını değiştir",
        "Solda önce saat yönünde çeyrek dönüş, sonra düşey eksende yansıma var. Sağda önce yansıma uygulanıyor.",
      ],
      [
        "Köşeleri eşleştir",
        "İki sonuç aynı kare biçimini korudu. Buna karşın seçtiğin renkler farklı köşelerde bitiyor. Kare simetrilerinde işlem sırası önemlidir.",
      ],
    ],
    (g, t) => {
      const v = part(t, 0, 0.48),
        u = part(t, 0.52, 1),
        colors = [C.ice, C.red, C.sun, C.sky];
      [0, 1].forEach((i) => {
        const x = i ? 570 : 231,
          y = 182;
        const pts = [
          [-65, -65],
          [65, -65],
          [65, 65],
          [-65, 65],
        ].map(([a, b]) => {
          const angle = (pi / 2) * (i ? u : v),
            m = Math.cos(pi * (i ? v : u));
          if (i) a *= m;
          let X = a * Math.cos(angle) - b * Math.sin(angle),
            Y = a * Math.sin(angle) + b * Math.cos(angle);
          if (!i) X *= m;
          return [x + X, y + Y];
        });
        g.path(pts, C.dim, 3, "#78a1ba20", true);
        pts.forEach((p, j) => {
          token(g, ...p, colors[j], 10);
          ink(g, p[0], p[1] - 15, j + 1, 15);
        });
        ink(g, x, 305, i ? "Yansıt → döndür" : "Döndür → yansıt", 20);
      });
      note(g, "Düşey ayna · saat yönünde çeyrek tur", "Köşe 1’i izle");
    },
  );
  define(
    b,
    "karmasik-sayilar",
    "Bir ok i ile çarpılırsa",
    "Karmaşık sayıyı düzlemde ucundan tut. Her i çarpımında yönün nasıl değiştiğini, çemberin yarıçapının nasıl korunduğunu izle.",
    [
      [
        "Oku yerleştir",
        "Başlangıç noktası 2 + i. Yatay uzunluk gerçek kısmı, düşey uzunluk sanal kısmı gösterir.",
      ],
      [
        "Çeyrek tur çevir",
        "i ile çarpınca (x, y) çifti (−y, x) olur. Ok ilk çeyrek dönüşte −1 + 2i’ye gider.",
      ],
      [
        "Dördüncü kez çarp",
        "Dört çeyrek dönüş başlangıca döner. İkinci dönüşte işaretler tersine çevrilir, çünkü i² = −1.",
      ],
    ],
    (g, t) => {
      const x = 333,
        y = 187,
        r = 52,
        a = U * t;
      g.line(120, y, 552, y, C.grid, 2);
      g.line(x, 45, x, 320, C.grid, 2);
      g.circle(x, y, r * Math.sqrt(5), null, C.grid, 1.5);
      const X = 2 * Math.cos(a) - Math.sin(a),
        Y = 2 * Math.sin(a) + Math.cos(a);
      g.line(x, y, x + 2 * r, y - r, C.dim, 2);
      arrow(g, x, y, x + X * r, y - Y * r, C.ice, 4);
      token(g, x + X * r, y - Y * r, C.sun, 7);
      ["2 + i", "−1 + 2i", "−2 − i", "1 − 2i", "2 + i"].forEach((s, j) => {
        if (j === Math.min(4, Math.floor(t * 4))) ink(g, 636, 187, s, 25, C.sun);
      });
      note(g, "Aynı çember üzerinde dört çarpım", "|z| = √5");
    },
  );
  define(
    b,
    "konik-kesitler",
    "İki çivi, bir ip, tek bir elips",
    "İki çiviye tutturulmuş ipin içine bir kalem yerleştir. İpi gergin tutup yürütürsen kalemin izinin hangi uzunluğu koruduğunu görürsün.",
    [
      [
        "Odakları çak",
        "İki altın çivi elipsin odaklarıdır. İpin bir ucu ilk çiviye, öbür ucu ikinciye bağlıdır.",
      ],
      [
        "Kalemi yürüt",
        "Kalem bir çiviye yaklaşırken diğerinden uzaklaşır. İpin iki parçasının uzunluklarını renkleriyle takip et.",
      ],
      [
        "Toplamı denetle",
        "İki uzaklığın toplamı her konumda sabittir. Çivileri yaklaştırıp aynı ip uzunluğuyla daha yuvarlak bir iz elde et.",
      ],
    ],
    (g, t) => {
      const A = 180,
        c = g.choice ? 52 : 125,
        B = Math.sqrt(A * A - c * c),
        x = 360,
        y = 165,
        sc = 0.72;
      const draw = (u) => [x + sc * A * Math.cos(U * u), y + sc * B * Math.sin(U * u)],
        point = draw(t);
      const f1 = [x - sc * c, y],
        f2 = [x + sc * c, y];
      const d1 = Math.hypot(point[0] - f1[0], point[1] - f1[1]) / sc,
        d2 = 2 * A - d1;
      g.ctx.save();
      g.ctx.translate(x, y);
      g.ctx.scale(sc * A, sc * B);
      g.circle(0, 0, 1, "#68daca18");
      g.ctx.restore();
      pathFn(g, draw, 0, 1, C.grid, 1);
      pathFn(g, draw, 0, t, C.ice, 3);
      for (const [f, col] of [
        [f1, C.sun],
        [f2, C.red],
      ]) {
        g.line(...f, ...point, "#0a1922", 6);
        g.line(...f, ...point, col, 3);
      }
      for (const [x, y] of [f1, f2]) {
        g.circle(x + 1, y + 2, 8, "#07141e");
        g.circle(x, y, 6, "#a1b2b4", C.white, 1);
        g.line(x - 2, y + 2, x + 2, y - 2, C.night, 2);
      }
      const [px, py] = point;
      g.path(
        [
          [px, py],
          [px + 2, py - 12],
          [px + 21, py - 39],
          [px + 27, py - 34],
          [px + 8, py - 7],
        ],
        C.night,
        1,
        C.sun,
        true,
      );
      g.path(
        [
          [px, py],
          [px + 2, py - 12],
          [px + 8, py - 7],
        ],
        null,
        0,
        C.white,
        true,
      );
      g.circle(px, py, 2.4, C.night);
      ink(g, 578, 122, "İpin sol kolu", 18, C.dim);
      ink(g, 578, 157, F(d1, 1) + " mm", 26, C.sun);
      ink(g, 578, 205, "İpin sağ kolu", 18, C.dim);
      ink(g, 578, 240, F(d2, 1) + " mm", 26, C.red);
      const q = d1 / (2 * A);
      g.rect(154, 310, 484 * q, 13, C.sun);
      g.rect(154 + 484 * q, 310, 484 * (1 - q), 13, C.red);
      note(g, "Kalem hareket ederken ip gergin kalır", "Toplam · 360 mm");
    },
    ["Merkezden çiviye", "125 mm", "52 mm"],
  );
  define(
    b,
    "kumeler-bagintilar-ve-fonksiyonlar",
    "İki farklı girdi aynı yere varabilir mi?",
    "Bir kütüphanede üç kitap iki rafa yerleşecek. Her kitabın bir raf adresi olmalı. Okları tek tek çizerek kuralı denetle.",
    [
      [
        "Girdileri say",
        "Soldaki üç harf kitapları, sağdaki sayılar rafları temsil ediyor. Her kitap yalnız bir konumda bulunacak.",
      ],
      ["Okları bağla", "A ve B aynı rafa gidebilir. Böyle bir çakışma tek başına fonksiyon olmayı bozmaz."],
      [
        "Kuralı sına",
        "C’ye ikinci bir çıkış eklersen tek değer koşulu bozulur. İki örneği son karede ayrı ayrı incele.",
      ],
    ],
    (g, t) => {
      const left = [
          [236, 91],
          [236, 188],
          [236, 281],
        ],
        right = [
          [554, 123],
          [554, 251],
        ],
        edges = [[0, 0], [1, 0], [2, 1], ...(g.choice ? [[2, 0]] : [])];
      edges.forEach(([i, j], n) => {
        const k = part(t, n * 0.16, n * 0.16 + 0.36),
          [x, y] = left[i],
          [X, Y] = right[j];
        arrow(g, x + 24, y, L(x + 24, X - 25, k), L(y, Y, k), n === 3 ? C.red : C.ice, 3);
      });
      left.forEach(([x, y], i) => node(g, x, y, 21, "ABC"[i]));
      right.forEach(([x, y], i) => node(g, x, y, 23, i + 1, C.sun));
      note(
        g,
        "Her girdinin çıkış sayısına bak",
        g.choice ? "C’nin iki adresi var" : "Üç kitabın da tek adresi var",
      );
    },
    ["Kitap C", "Tek raf", "İki ayrı raf"],
  );
  define(
    b,
    "lineer-cebir-ve-ozdegerler",
    "Gerilmiş bir yüzeyde dönmeyen oklar",
    "Esnek bir yüzeyi yatay yönde iki katına kadar çek. Üç okun hangileri ilk doğrultusunda kalıyor?",
    [
      [
        "Okları sabitle",
        "Üç farklı yöndeki ok aynı merkezden çıkıyor. Başlangıç doğrultuları kesikli iz olarak korunuyor.",
      ],
      [
        "Yüzeyi ger",
        "Düşey koordinat aynı kalırken yatay koordinat ikiyle çarpılıyor. Çapraz ok eksenlere göre yön değiştiriyor.",
      ],
      [
        "Özvektörü tanı",
        "Yatay doğrultunun ölçek çarpanı 2, düşeyinkinin 1. Bu iki yön matrisin özdoğrultularıdır.",
      ],
    ],
    (g, t) => {
      const x = 315,
        y = 205,
        s = 51,
        k = 1 + t;
      for (let i = -2; i <= 2; i++) {
        g.line(x + i * s * k, y - 121, x + i * s * k, y + 121, C.grid, 1);
        g.line(x - 2 * s * k, y + i * s, x + 2 * s * k, y + i * s, C.grid, 1);
      }
      [
        [1.8, 0, C.ice],
        [0, 1.9, C.sun],
        [1.2, 1.25, C.red],
      ].forEach(([a, b, c]) => {
        dash(g, x, y, x + s * a, y - s * b, C.dim);
        arrow(g, x, y, x + s * a * k, y - s * b, c, 4);
      });
      ink(g, 634, 155, "x ↦ " + F(k, 1) + "x", 22, C.ice);
      ink(g, 634, 207, "y ↦ y", 22, C.sun);
      note(g, "Çapraz yön nasıl değişiyor?", "A = köşegen(2, 1)");
    },
  );
  define(
    b,
    "matris-donusumleri",
    "Eğilen birim karenin alanı neden değişmiyor?",
    "Bir deste kartı üst kenarından yana it. Her yatay katman başka bir mesafe kayar. Birim karenin yeni sınırını izle.",
    [
      ["Kareyi işaretle", "İki temel ok birim kareyi gerer. Başlangıç tabanı ve yüksekliği birer birimdir."],
      [
        "Satırları kaydır",
        "Her noktanın x değeri y ile orantılı artar. Yatay çizgiler uzunluklarını ve yüksekliklerini korur.",
      ],
      [
        "Alanı oku",
        "Kare bir paralelkenara dönüştü. Taban ve yükseklik hâlâ bir olduğundan determinant 1’dir. Kaymanın miktarı alanı değiştirmez.",
      ],
    ],
    (g, t) => {
      const k = (g.choice ? -1 : 1) * t,
        x = 371,
        y = 237,
        s = 72,
        P = (a, b) => [x + s * (a + k * b), y - s * b];
      for (let i = -2; i <= 2; i++) {
        g.line(...P(i, -1), ...P(i, 2), C.grid, 1);
        g.line(...P(-2, i), ...P(2, i), C.grid, 1);
      }
      g.path([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], C.ice, 2, "#75ded040", true);
      arrow(g, ...P(0, 0), ...P(1, 0), C.sun, 4);
      arrow(g, ...P(0, 0), ...P(0, 1), C.ice, 4);
      note(g, "(x, y) → (x + ky, y)", "k = " + F(k) + "    det = 1");
    },
    ["Kayma", "Sağa", "Sola"],
  );
  define(
    b,
    "pisagor",
    "Dört üçgenin ortasında kalan kare",
    "Dört eş dik üçgeni büyük karenin köşelerine koy. Ortada hangi kenarların bir kare oluşturduğunu adım adım gör.",
    [
      [
        "Köşeleri doldur",
        "Her üçgenin dik kenarları üç ve dört birimdir. Dış çerçevenin her kenarı yedi birim olacak.",
      ],
      [
        "Hipotenüsleri birleştir",
        "Dört üçgenin hipotenüsü içte kapanan bir dörtgen oluşturur. Komşu dar açılar birbirini 90 dereceye tamamlar.",
      ],
      [
        "Boş alanı hesapla",
        "Dıştaki 49 birimkareden dört kez 6 çıkar. Kalan 25 birimkare hipotenüsü kenar alan karenin alanıdır.",
      ],
    ],
    (g, t) => {
      const x = 255,
        y = 58,
        s = 35,
        P = (a, b) => [x + a * s, y + b * s],
        corners = [
          [0, 0],
          [7, 0],
          [7, 7],
          [0, 7],
        ],
        knots = [
          [3, 0],
          [7, 3],
          [4, 7],
          [0, 4],
        ];
      g.rect(x, y, 7 * s, 7 * s, null, C.dim, 2);
      g.path(
        knots.map((v) => P(...v)),
        C.sun,
        2,
        "#ffc46d22",
        true,
      );
      corners.forEach(([a, b], i) => {
        const k = 1 - part(t, 0.03 * i, 0.7 + i * 0.05),
          dx = (a === 0 ? -1 : 1) * 82 * k,
          dy = (b === 0 ? -1 : 1) * 24 * k;
        g.path(
          [[a, b], knots[i], knots[(i + 3) % 4]].map((v) => {
            const p = P(...v);
            return [p[0] + dx, p[1] + dy];
          }),
          C.ice,
          2,
          "#35736c",
          true,
        );
      });
      ink(g, 378, 194, "c²", 31, C.sun);
      note(g, "Dört üçgenin her biri · 3 × 4 / 2", "49 − 24 = 25");
    },
  );
  define(
    b,
    "vektorler",
    "Nehirden geçerken iki hareketi topla",
    "Bir sal kıyıya dik ilerlerken akıntı onu yana taşır. Gerçek yolunu görmek için iki hareket okunu uç uca bağla.",
    [
      [
        "İlk hareketi çiz",
        "Turkuaz ok salın suya göre karşı kıyıya giden yer değiştirmesi. Süre uzadıkça bu ok büyüyor.",
      ],
      [
        "Akıntıyı ekle",
        "Altın ok akıntıyla gelen yatay yer değiştirmeyi, ilk okun ucundan itibaren gösteriyor.",
      ],
      [
        "Varış noktasını bul",
        "Kırmızı ok iki hareketin toplamıdır. Akıntının yönünü tersine çevirip varış yerini karşılaştır.",
      ],
    ],
    (g, t) => {
      const x = 389,
        y = 282,
        k = t,
        dx = (g.choice ? -1 : 1) * 159 * k,
        dy = -182 * k;
      g.rect(71, 92, 658, 202, "#1e4655");
      g.line(71, 92, 729, 92, C.sun, 2);
      g.line(71, 294, 729, 294, C.sun, 2);
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 6; i++) {
          const xx = 89 + i * 102 + ((t * 51) % 51);
          g.line(xx, 117 + j * 43, xx + 20, 117 + j * 43, "#487380", 2);
        }
      arrow(g, x, y, x, y + dy, C.ice, 4);
      arrow(g, x, y + dy, x + dx, y + dy, C.sun, 4);
      arrow(g, x, y, x + dx, y + dy, C.red, 3);
      token(g, x + dx, y + dy, C.white, 7);
      note(g, "Suya göre hareket + akıntının hareketi", "Kıyıya göre yer değiştirme");
    },
    ["Akıntı yönü", "Sağa", "Sola"],
  );
  window.AcelyaScenes.register(b);
})();
