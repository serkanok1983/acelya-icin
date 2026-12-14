// Sayma ve ayrık geometrinin dokuz küçük ispatı.
(() => {
  const { C, U, part, L, F, ink, dash, arrow, tile, node, token, pathFn, note, axis, define } =
    window.AcelyaSayisal;
  const book = {},
    pi = Math.PI;
  define(
    book,
    "farey-komsulari",
    "Aradaki ilk kesir nerede belirir?",
    "Komşu iki kesrin arasını büyüt. Küçük paydalı kesirlerin hangileri bu dar aralığa girebiliyor?",
    [
      ["Aralığı aç", "Üstteki iki değeri izle. Dikey çizgiler iki ucu gösterir. Her sırada bu kez sadece solda yazan paydanın çentiklerini çiz."],
      [
        "Paydayı büyüt",
        "Bir çentik dikey çizginin tam üstündeyse aynı uç değeri başka bir kesirle yazmış olursun. Soluk çentikleri bu yüzden sayma.",
      ],
      [
        "İlk komşuyu yakala",
        "Payda 5 olduğunda aralığa 3/5 girer. Payları ve paydaları ayrı ayrı toplamak bu iki Farey komşusunun ara kesrini verir.",
      ],
    ],
    (g, t) => {
      const X = (v) => 80 + 1220 * (v - 0.22),
        a = X(g.choice ? 1 / 3 : 0.5),
        b = X(g.choice ? 0.5 : 2 / 3);
      g.rect(a, 55, b - a, 260, "#75ded024");
      ink(g, a, 37, g.choice ? "1/3" : "1/2", 22, C.ice);
      ink(g, b, 37, g.choice ? "1/2" : "2/3", 22, C.ice);
      for (let d = 2; d <= 5; d++) {
        const y = 83 + (d - 2) * 65,
          k = part(t, (d - 2) / 4, (d - 1) / 4),
          cursor = L(82, 714, k);
        g.line(82, y, 714, y, C.grid, 2);
        if (k > 0 && k < 1) {
          g.line(82, y, cursor, y, C.dim, 2);
          token(g, cursor, y, C.white, 6);
        }
        ink(g, 58, y + 7, d, 19, C.dim);
        for (let n = 1; n < d; n++) {
          const x = X(n / d);
          if (x < 83 || x > cursor) continue;
          const inside = x > a + 0.1 && x < b - 0.1;
          g.line(x, y - 9, x, y + 9, inside ? C.sun : C.ice, 4);
          if (inside) token(g, x, y, C.sun, 9 * part(cursor - x, 0, 55));
          ink(g, x, y + 30, n + "/" + d, inside ? 22 : 17, inside ? C.sun : C.dim);
        }
      }
      dash(g, a, 45, a, 315, C.ice);
      dash(g, b, 45, b, 315, C.ice);
      note(
        g,
        g.choice ? "Komşuluk · 3 × 1 − 2 × 1 = 1" : "Komşuluk · 2 × 2 − 1 × 3 = 1",
        t < 0.95 ? "İlk ara kesir hangisi?" : g.choice ? "(1 + 1)/(3 + 2) = 2/5" : "(1 + 2)/(2 + 3) = 3/5",
      );
    },
    {
      label: "Komşu kesirler",
      options: ["1/2 ve 2/3", "1/3 ve 1/2"],
      results: [
        "İki uç arasına ilk giren çentik 3/5 olur.",
        "Payda 5 olduğunda bu kez aralığa 2/5 girer. İki aralıkta da uçların paydaları toplamı 5’tir.",
      ],
      captions: [
        null,
        [
          null,
          null,
          "Sol uç 1/3, sağ uç 1/2. Uçların paylarını ve paydalarını ayrı ayrı toplayınca 2/5 elde edilir.",
        ],
      ],
    },
  );
  define(
    book,
    "surekli-kesir-yakinsaklari",
    "Karekök ikiyi iki yandan sıkıştırmak",
    "Bir karenin köşegenini birim kenarla ölç. Her ölçüde kesrin köşegenin hangi tarafına düştüğünü izle.",
    [
      ["Bir kareyi kes", "Birim karenin köşegeni √2 birimdir. Ölçü çubuğunu döndürüp yatay cetvele aç."],
      [
        "İki yandan yaklaş",
        "İlk kesir 1/1 kısa, ikinci kesir 3/2 uzun, üçüncü kesir 7/5 kısa gelir. Her yeni uç karşı tarafa geçer.",
      ],
      [
        "Farkı büyüt",
        "17/12’nin yaklaşımını gör. Sağdaki mercek, işaretli ucun √2’den farkını kendi ölçeğinde büyütür.",
      ],
    ],
    (g, t) => {
      const ratios = g.choice
          ? [
              [1, 1],
              [14, 10],
              [141, 100],
              [1414, 1000],
            ]
          : [
              [1, 1],
              [3, 2],
              [7, 5],
              [17, 12],
            ],
        i = Math.min(3, Math.floor(t * 4)),
        [p, q] = ratios[i],
        err = p / q - Math.SQRT2;
      g.rect(54, 104, 142, 142, null, C.dim, 2);
      const a = L(-pi / 4, 0, part(t, 0, 0.24));
      arrow(g, 54, 246, 54 + 142 * Math.SQRT2 * Math.cos(a), 246 + 142 * Math.SQRT2 * Math.sin(a), C.sun, 4);
      ink(g, 137, 278, "Kenar · 1", 19);
      const x = 494;
      g.line(315, 181, 714, 181, C.dim, 2);
      g.line(x, 123, x, 245, C.sun, 3);
      ink(g, x, 101, "√2", 25, C.sun);
      // Her yeni mercekte büyütmeyi kademeli artır. Aynı kesri yeni ölçekte izle.
      const scale = [370, 1640, 9200, 47000][i] * L(0.24, 1, part(t * 4 - i, 0, 0.94)),
        end = x + err * scale;
      arrow(g, x, 191, end, 191, C.ice, 4);
      token(g, end, 181, C.ice, 8);
      ink(g, end, 273, p + "/" + q, 23, C.ice);
      note(g, "Merceğin ölçeği her adımda büyür", "Fark · " + F(err, 6));
    },
    {
      label: "Yaklaşım yöntemi",
      options: ["Sürekli kesir", "Ondalık basamakları kes"],
      results: [
        "17/12 hedefi yaklaşık 0,002453 aşar. Önceki iki yakınsak köşegenin ayrı taraflarındadır.",
        "1414/1000 hedefin yaklaşık 0,000214 altında kalır. Kesilmiş ondalıklar hep aşağıdan yaklaşır.",
      ],
      captions: [
        null,
        [
          null,
          "1, 1,4 ve 1,41 uzunluklarının her biri köşegenden kısadır. Her basamak kesilmiş ölçüyü biraz daha uzatır.",
          "1,414 ile √2 arasındaki farkı büyüt. Bu ölçünün paydası 1000, sürekli kesirdeki son ölçünün paydası 12.",
        ],
      ],
    },
  );
  define(
    book,
    "pick-teoremi",
    "Köşeler neden bir eksiltir?",
    "Dikdörtgenin alanını önce karelerle ölç. Sonra iç ve sınır noktalarını say. İki hesabı eşitlemek için neden bir çıkarman gerektiğini köşelerde ara.",
    [
      [
        "İç noktaları say",
        "Her küçük karenin alanını dört köşesine eşit dağıt. Bir iç noktada dört çeyrek buluşur. Bu yüzden her iç noktanın payı bir tam karedir.",
      ],
      [
        "Sınırı dolaş",
        "Kenar üzerindeki bir noktada iki çeyrek buluşur. Altın izi köşelere kadar izle. Dikdörtgenin köşelerinde de iki kare buluşuyor mu?",
      ],
      [
        "Fazlayı çıkar",
        "Dört köşeye de yarımşar pay verirsen her biri için çeyrek fazla sayarsın. Toplamda bir çıkar. Bu açıklama dikdörtgen için geçerli. Pick bağıntısı basit kafes çokgenlerine de uygulanır.",
      ],
    ],
    (g, t) => {
      const w = g.choice ? 6 : 4, s = 67, x = 400 - w * s / 2, y = 89;
      const point = (i, j) => [x + s * i, y + s * j];
      const border = [];
      for (let i = 0; i < w; i++) border.push(point(i, 0));
      border.push(point(w, 0), point(w, 1));
      for (let i = w; i > 0; i--) border.push(point(i, 2));
      border.push(point(0, 2), point(0, 1));
      const fill = part(t, 0, 0.3) * (w - 1), trace = part(t, 0.3, 0.77) * border.length;
      for (let i = 0; i < w; i++) {
        for (let j = 0; j < 2; j++) {
          g.rect(...point(i, j), s, s, C.tile, C.dim, 1.2);
          for (const a of [i, i + 1]) {
            for (const b of [j, j + 1]) {
              const [u, v] = point(a, b);
              const edge = border.findIndex(([X, Y]) => X === u && Y === v);
              const k = edge < 0 ? part(fill, a - 1, a) : part(trace, edge, edge + 1);
              const size = 31 * k;
              g.rect(u + (a === i ? 1 : -1 - size), v + (b === j ? 1 : -1 - size),
                size, size, edge < 0 ? "#34877f" : "#936930");
            }
          }
        }
      }
      for (let i = 1; i < w; i++) token(g, ...point(i, 1), i <= fill ? C.ice : C.dim, 8);
      border.forEach(([u, v], i) => {
        const [X, Y] = border[(i + 1) % border.length];
        const k = part(trace, i, i + 1);
        if (k) g.line(u, v, L(u, X, k), L(v, Y, k), C.sun, 4);
        token(g, u, v, k === 1 ? C.sun : C.dim, 7);
      });
      const correction = part(t, 0.77, 0.98) * 4;
      for (let i = 0; i < 4; i++) {
        const [u, v] = point(i % 2 ? w : 0, i < 2 ? 0 : 2);
        const k = part(correction, i, i + 1);
        if (k) {
          g.circle(u, v, 15 * k, null, C.red, 3);
          ink(g, u + (i % 2 ? 54 : -54), v + 7, "¼", 25, C.red);
        }
      }
      ink(g, 400, 47, w + " × 2 birimlik dikdörtgen", 24);
      ink(g, 247, 283, "İç  " + Math.floor(fill), 23, C.ice);
      ink(g, 546, 283, "Sınır  " + Math.floor(trace), 23, C.sun);
      ink(g, 400, 355, correction === 4 ? (w - 1) + " + " + border.length + "/2 − 1 = " + (2 * w) + " birimkare"
        : t < 0.3 ? "Dört çeyrek bir tam eder." : "Köşeye kaç çeyrek düşer?", 24);
    },
    {
      label: "Dikdörtgenin eni",
      options: ["4 birim", "6 birim"],
      results: [
        "Dikdörtgende 3 iç nokta ve 12 sınır noktası var. Pick bağıntısı 3 + 12/2 − 1 = 8 birimkare verir.",
        "Dikdörtgende 5 iç nokta ve 16 sınır noktası var. Alan 5 + 16/2 − 1 = 12 birimkare olur.",
      ],
    },
  );
  define(
    book,
    "cokyuzlu-euler-bagintisi",
    "Prizmanın kemiklerini say",
    "Camdan bir prizmayı döndür. Önce iki ayrı tabanda köşeleri bul, sonra tabanları birleştiren ayrıtları ve yan yüzleri izle.",
    [
      [
        "İki halka kur",
        "Alt ve üst tabanda aynı sayıda köşe var. Karşılıklı köşeler aynı düşey doğrultuda yer alıyor.",
      ],
      [
        "Halkaları bağla",
        "İki tabanın kenarlarına yan ayrıtları ekle. Her taban kenarına bir yan yüz karşılık gelir.",
      ],
      [
        "Değişmezi oku",
        "Üçgen tabandan beşgen tabana geçişte sayılar değişir. Köşe eksi ayrıt artı yüz yine iki çıkar.",
      ],
    ],
    (g, t) => {
      const n = g.choice ? 5 : 3,
        front = [],
        back = [],
        k = part(t, 0.1, 0.7);
      for (let i = 0; i < n; i++) {
        const a = (U * i) / n + t * 0.85;
        front.push([402 + 141 * Math.cos(a), 150 + 56 * Math.sin(a)]);
        back.push([402 + 141 * Math.cos(a), 168 + 83 * k + 56 * Math.sin(a)]);
      }
      g.path(back, C.sky, 3, "#91bdff25", true);
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        g.path(
          [front[i], front[j], back[j], back[i]],
          C.grid,
          1,
          i === Math.floor(t * n) % n ? "#ffc46d54" : "#75ded012",
          true,
        );
      }
      g.path(front, C.ice, 3, "#75ded02e", true);
      for (let i = 0; i < n; i++) {
        g.line(...front[i], ...back[i], C.dim, 2);
        token(g, ...front[i], C.sun, 6);
        token(g, ...back[i], C.sky, 5);
      }
      note(
        g,
        2 * n + " köşe · " + 3 * n + " ayrıt · " + (n + 2) + " yüz",
        2 * n + " − " + 3 * n + " + " + (n + 2) + " = 2",
      );
    },
    {
      label: "Taban",
      options: ["Üçgen", "Beşgen"],
      results: [
        "Üçgen prizmanın 6 köşesi, 9 ayrıtı ve 5 yüzü var. Sayım 6 − 9 + 5 = 2 verir.",
        "Beşgen prizmada 10 köşe, 15 ayrıt ve 7 yüz sayılır. Üç sayı da değişir ama 10 − 15 + 7 yine 2 eder.",
      ],
    },
  );
  define(
    book,
    "sehir-uzaklik-metrikleri",
    "Bir kentte aynı hedefe üç yol",
    "Izgarada aynı hedefe giden üç yolcu var. Birinin sokakları, birinin düz yolu, birinin de çapraz adımları kullanmasına izin ver.",
    [
      [
        "Sokakları say",
        "Turkuaz yolcu yalnızca yatay ve düşey ilerler. Manhattan uzaklığı iki koordinat farkının toplamıdır.",
      ],
      [
        "Kestirmeyi çiz",
        "Altın yolcu iki nokta arasındaki doğruyu izler. Uzunluğunu Pisagor bağıntısı verir.",
      ],
      [
        "Çapraz adımı ekle",
        "Mavi yolcuya birim maliyetli çapraz adım ver. Gerekli adım sayısını büyük koordinat farkı belirler.",
      ],
    ],
    (g, t) => {
      const dx = g.choice ? 5 : 3,
        X = (a) => 169 + 76 * a,
        Y = (a) => 289 - 76 * a;
      for (let i = 0; i <= 6; i++) g.line(X(i), Y(3.5), X(i), Y(0), C.grid, 1);
      for (let j = 0; j <= 3; j++) g.line(X(0), Y(j), X(6), Y(j), C.grid, 1);
      const paths = [
        (u) => [Math.min(dx, u * (dx + 3)), Math.max(0, u * (dx + 3) - dx)],
        (u) => [dx * u, 3 * u],
        (u) => [dx * u, Math.min(dx * u, 3)],
      ];
      paths.forEach((fn, i) => {
        const project = (u) => {
          const [x, y] = fn(u);
          return [X(x), Y(y) + (i - 1) * 5];
        };
        pathFn(g, project, 0, t, [C.ice, C.sun, C.sky][i], 3);
        token(g, ...project(t), [C.ice, C.sun, C.sky][i], 7);
      });
      note(g, "Sokak · " + (dx + 3) + "    Düz · " + F(Math.hypot(dx, 3)), "Çapraz adım · " + dx);
    },
    {
      label: "Hedef",
      options: ["(3, 3)", "(5, 3)"],
      results: [
        "Izgarada üç sağa, üç yukarı adım toplam 6 birimdir. Düz uzaklık √18, yaklaşık 4,24 birimdir. Çapraz geçişe izin verilince üç adım yeter.",
        "Sokaklardan hedefe 8 birimde ulaşırsın. Düz uzaklık √34, yaklaşık 5,83 birimdir. Üç çapraz ve iki yatay adım ise toplam beş adım sürer.",
      ],
    },
  );
  define(
    book,
    "de-bruijn-dongusu",
    "Üç boncukla yerini bul",
    "Yukarıdan başlayıp saat yönünde ilerle. Altın halka başlangıcı, yay okuyacağın üç boncuğu işaretliyor. Sağda her okumanın kaç kez görüldüğünü say.",
    [
      [
        "İki işareti koru",
        "000 ile başla. İlk sıfır pencereden çıktığında iki sıfır hâlâ içeride. Bir sonraki kutuyu işaretlemek için hangi boncuğu öğrenmen yeter?",
      ],
      [
        "Altıncıyı oku",
        "Son boncuk ilk kez altıncı okumada devreye girer. 111’i bulduğunda sağdaki iki boş kutuya bak. İki yeni başlangıç kaldı.",
      ],
      [
        "İlk boncuğa dön",
        "Sondaki iki 1’i baştaki 0 ile birleştir. Ardından son 1’e iki sıfır ekle. Şimdi bütün sayaçlar aynı sayıyı mı gösteriyor?",
      ],
    ],
    (g, t) => {
      const w = g.choice ? "00010110" : "00010111";
      const k = Math.min(7, Math.floor(8 * t)), phase = 8 * t - k;
      const word = i => (w + w).slice(i, i + 3), current = word(k);
      const words = Array.from({ length: k + 1 }, (_, j) => word(j));
      const angle = i => (i - 2) * U / 8;
      const pt = (i, r) => [210 + r * Math.cos(angle(i)), 186 + r * Math.sin(angle(i))];
      g.circle(210, 186, 114, null, C.grid, 5);
      pathFn(g, i => pt(i, 147), k - 0.12, k + 2.12, C.sun, 5);
      for (let i = 0; i < 8; i++) {
        const selected = (i - k + 8) % 8 < 3;
        node(g, ...pt(i, 114), 23, w[i], selected ? C.sun : C.dim);
      }
      g.circle(...pt(k, 114), 28, null, C.sun, 3);
      ink(g, 210, 177, current, 34, C.sun);
      ink(g, 210, 208, (k + 1) + ". okuma", 19, C.dim);
      const cell = parseInt(current, 2);
      for (let i = 0; i < 8; i++) {
        const s = i.toString(2).padStart(3, "0"), n = words.filter(x => x === s).length;
        const x = 420 + (i % 2) * 172, y = 57 + Math.floor(i / 2) * 70;
        const col = n > 1 ? C.red : n ? C.ice : C.dim;
        g.rect(x, y, 152, 54, C.night, i === cell ? C.sun : C.grid, i === cell ? 3 : 1);
        ink(g, x + 47, y + 35, s, 24, col);
        ink(g, x + 116, y + 35, "×" + n, 21, col);
      }
      const px = 496 + (cell % 2) * 172, py = 84 + Math.floor(cell / 2) * 70;
      const f = Math.min(1, phase * 1.08);
      token(g, L(210, px, f), L(222, py + 27, f) - 48 * Math.sin(f * pi), C.sun, 6);
      note(g, "Halka  " + w, new Set(words).size + " / 8 farklı üçlü");
    },
    {
      label: "Halkanın son boncuğu",
      options: ["1 ile kapat", "0 ile kapat"],
      results: [
        "110 ve 100, başa sarınca tamamlandı. Her kutu bir kez işaretlendi. Her üçlü dizideki tek bir başlangıca karşılık geliyor.",
        "Son üç pencere 110, 100 ve 000 oldu. 000 iki kez görüldü, 111 hiç görünmedi. Sekiz okumada yedi farklı üçlü var.",
      ],
      captions: [
        null,
        [
          "Son boncuğu 0 yaptın. İlk beş pencere bu boncuğa henüz dokunmuyor. İlk ayrılığı hangi konumda görmeyi bekliyorsun?",
          "Altıncı pencere 110 oldu. Yedinci ve sekizinci okumalardan hangisi daha önce işaretlediğin bir kutuya geri dönecek?",
          "İlk ve son başlangıç 000 veriyor. Sayaçlardan biri iki kez ilerledi. Hangi üçlü hiç görünmedi?",
        ],
      ],
    },
  );
  define(
    book,
    "donen-kolyelerde-sayma",
    "Döndüğünde aynı kalan kolyeler",
    "Dört boncuktan oluşan iki renkli kolyeyi bir başvuru halkasının üzerinde çevir. Boncukların kaç grupta birlikte hareket ettiğini izle.",
    [
      [
        "Boncukları eşleştir",
        "Açık halkalar başlangıç konumlarını tutar. Renkli boncuklar seçilen dönüş boyunca yer değiştirir.",
      ],
      [
        "Döngüyü gör",
        "Bir adımlık dönüş bütün konumları tek döngüye bağlar. İki adımda karşılıklı konumlar iki bağımsız döngü oluşturur.",
      ],
      [
        "Sabit kalanları say",
        "Her döngü tek bir renk seçebilir. Sıfır, bir, iki ve üç adımlık dönüşlerin sabit bıraktığı sayılar 16, 2, 4 ve 2’dir. Ortalamaları altıdır.",
      ],
    ],
    (g, t) => {
      const step = g.choice ? 2 : 1,
        center = [283, 192],
        r = 107;
      g.circle(...center, r, null, C.grid, 2);
      for (let i = 0; i < 4; i++) {
        const a = -pi / 2 + (i * pi) / 2,
          base = [center[0] + r * Math.cos(a), center[1] + r * Math.sin(a)];
        g.circle(...base, 24, null, C.dim, 2);
        const ang = a + (t * step * pi) / 2;
        const pos = [center[0] + r * Math.cos(ang), center[1] + r * Math.sin(ang)];
        token(g, ...pos, i % 2 ? C.sun : C.ice, 16);
        ink(g, base[0] + 32, base[1] + 8, i + 1, 16, C.dim);
      }
      ink(g, 566, 136, step === 1 ? "1 → 2 → 3 → 4" : "1 ↔ 3", 22, C.ice);
      ink(g, 566, 188, step === 1 ? "→ 1" : "2 ↔ 4", 22, C.sun);
      ink(g, 566, 254, step === 1 ? "2 renk seçimi" : "2 × 2 renk seçimi", 20);
      note(g, "Yansımalar ayrı tutuluyor", "(16 + 2 + 4 + 2) / 4 = 6");
    },
    {
      label: "Dönüş",
      options: ["Bir adım", "İki adım"],
      results: [
        "Çeyrek dönüş dört konumu tek döngüye bağlar. Renklerin yerinde kalması için dördünün de aynı renk olması gerekir. İki boyama bunu sağlar.",
        "Yarım dönüş karşılıklı konumları ikişer ikişer değiştirir. Her çift bağımsız renk seçebildiği için dört boyama yerinde kalır.",
      ],
    },
  );
  define(
    book,
    "gray-kodu",
    "Bir adım, kaç değişiklik?",
    "İkili sayaçla Gray kodu aynı düğmenin konumunu gösteriyor. İki tabloda da önce üstteki etiketi oku. Sütunların alttaki yeni etiketle nasıl eşleştiğini izle.",
    [
      [
        "İlk etiketi oku",
        "7 için ikili etiket 0111, Gray etiketi 0100. Bir adım sonra sağ uçtaki üç tane 1’e ne olacak?",
      ],
      [
        "İzleri eşleştir",
        "Sütunlar sağdan sola inceleniyor. Eski ve yeni rakam farklıysa aralarında bir ok beliriyor. Bu sıra, karşılaştırmayı kolaylaştırmak için seçildi.",
      ],
      [
        "Okları say",
        "İki tabloda da değişen sütunları say. İkili satırdaki sağ üç bit sıfırlanırken en soldaki bit ne oldu? Gray kodunun aynı sütununa bak.",
      ],
    ],
    (g, t) => {
      const n = g.choice ? 3 : 7;
      const bits = x => x.toString(2).padStart(4, "0");
      const gray = x => x ^ (x >> 1);
      const clock = 4 * part(t, 0.04, 0.94);
      g.line(400, 24, 400, 323, C.grid, 1);
      [false, true].forEach((coded, j) => {
        const x = 400 * j, color = coded ? C.ice : C.sky;
        const before = bits(coded ? gray(n) : n), after = bits(coded ? gray(n + 1) : n + 1);
        ink(g, x + 200, 41, coded ? "Gray kodu" : "İkili gösterim", 24, color);
        ink(g, x + 50, 108, n, 25);
        ink(g, x + 50, 257, n + 1, 25);
        arrow(g, x + 50, 133, x + 50, 217, C.dim, 2);
        let changes = 0;
        for (let i = 0; i < 4; i++) {
          const cx = x + 116 + i * 76, u = part(clock, 3 - i, 4 - i);
          const changed = before[i] !== after[i];
          const lamp = (cy, bit) => {
            g.circle(cx, cy, 24, bit === "1" ? color : C.night, color, 2);
            ink(g, cx, cy + 8, bit, 24, bit === "1" ? C.night : C.white);
          };
          lamp(100, before[i]);
          const end = L(135, 215, u);
          if (u > 0) {
            if (changed) arrow(g, cx, 135, cx, end, C.sun, 4);
            else g.line(cx, 135, cx, end, C.grid, 2);
            if (u < 1) token(g, cx, end, changed ? C.sun : C.dim, 7);
          }
          if (u < 1) g.circle(cx, 249, 24, C.tile, C.grid, 2);
          else {
            lamp(249, after[i]);
            if (changed) {
              changes++;
              g.circle(cx, 249, 31, null, C.sun, 3);
            }
          }
        }
        ink(g, x + 200, 320, clock < 1 ? "Değişen bit  ?" : changes + " bit değişti", 23, changes ? C.sun : C.dim);
      });
      ink(g, 400, 373, clock === 4 ? "Halkalı bitleri önceki konumla karşılaştır" :
        "Sağdan sola karşılaştırılan sütun  " + Math.floor(clock) + " / 4", 21);
    },
    {
      label: "İki konum",
      options: ["7 ve 8", "3 ve 4"],
      results: [
        "7’den 8’e geçerken 0111 → 1000 biçiminde dört bit değişir. Gray kodunda 0100 → 1100 geçişi yalnız en soldaki biti değiştirir.",
        "3’ten 4’e geçerken 0011 → 0100 biçiminde üç bit değişir. Gray kodunda 0010 → 0110 geçişi yalnız soldan ikinci biti değiştirir.",
      ],
      captions: [
        null,
        [
          "3 için ikili etiket 0011, Gray etiketi 0010. Bir adım sonra en soldaki sıfırın değişmesini bekler misin?",
          null,
          "İki tabloda da ilk sütun aynı kalıyor. Soldan ikinci sütundaki değişikliğin yanında ikili gösterimde kaç ok daha görüyorsun?",
        ],
      ],
    },
  );
  define(
    book,
    "ramsey-ucgenleri",
    "Beş bağdan bir üçgene",
    "Altı arkadaşın her ikilisi ya birlikte şarkı söyledi ya da söylemedi. Birinci durumu altın, ikincisini mavi bir çizgiyle göster. Birbirine aynı renkle bağlı üç kişi bulabilir misin?",
    [
      [
        "A’dan başla",
        "A’dan beş bağ çıkıyor. İki rengin her birinden en fazla iki bağ olsaydı toplam dört ederdi. Demek ki en az üç bağ aynı renkte. Burada B, C ve D’ye gidenler altın.",
      ],
      [
        "Üç komşuyu incele",
        "B, C ve D arasındaki bağlara bak. B ile D ve C ile D maviyle bağlanıyor. Geriye B ile C arasındaki bağ kaldı. Bu bağın iki ucundan A’ya giden çizgileri hatırla.",
      ],
      [
        "İki yolu da dene",
        "Üç komşu arasında bir altın bağ varsa uçları A ile altın bir üçgen kurar. Hiç yoksa üç komşu kendi aralarında mavi bir üçgen oluşturur. Renklerin adlarını değiştirsen de akıl yürütme geçerlidir.",
      ],
    ],
    (g, t) => {
      const p = Array.from({ length: 6 }, (_, i) => [
        282 + 203 * Math.cos(-pi / 2 + i * U / 6),
        181 + 135 * Math.sin(-pi / 2 + i * U / 6),
      ]);
      const tri = g.choice ? [0, 1, 2] : [1, 2, 3], color = g.choice ? C.sun : C.sky;
      const pairs = [[0, 5], [0, 4], [0, 3], [0, 2], [0, 1], [1, 3], [2, 3], [1, 2]];
      for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++)
        g.line(...p[i], ...p[j], C.grid, 1.5);
      const connect = (i, j, k, col, width) => {
        if (!k) return;
        const [x, y] = p[i], [X, Y] = p[j];
        const u = L(x, X, k), v = L(y, Y, k);
        g.line(x, y, u, v, col, width);
        if (k < 1) token(g, u, v, col, 7);
      };
      pairs.forEach(([i, j], n) => {
        const start = n < 5 ? n * 0.062 : 0.35 + (n - 5) * 0.11;
        const k = part(t, start, start + 0.14);
        const col = (i === 0 && j <= 3) || (n === 7 && g.choice) ? C.sun : C.sky;
        connect(i, j, k, col, 3);
        if (n >= 5) {
          const y = 134 + (n - 5) * 43;
          ink(g, 572, y, "ABCD"[i] + "–" + "ABCD"[j], 22);
          g.line(620, y - 7, 715, y - 7, C.grid, 3);
          if (k) g.line(620, y - 7, 620 + 95 * k, y - 7, col, 6);
        }
      });
      const u = part(t, 0.71, 0.97);
      if (u === 1) g.path(tri.map(i => p[i]), null, 0, g.choice ? "#ffc46d30" : "#91bdff32", true);
      tri.forEach((a, n) => connect(a, tri[(n + 1) % 3], part(3 * u, n, n + 1), color, 7));
      p.forEach(([x, y], i) => node(g, x, y, 19, "ABCDEF"[i],
        u === 1 && tri.includes(i) ? color : i === 0 ? C.sun : C.white));
      ink(g, 627, 78, "Komşuların bağları", 21, C.dim);
      ink(g, 630, 290, u < 1 ? "Hangi üçlü?" : g.choice ? "Altın ABC" : "Mavi BCD", 26, u < 1 ? C.white : color);
      note(g, "Gri bağlar henüz incelenmedi.", t < 0.35 ? "" : "A’nın altın komşuları  B, C, D");
    },
    {
      label: "B ile C arasındaki bağ",
      options: ["Mavi", "Altın"],
      results: [
        "B ile C arasındaki mavi bağ, B–D ve C–D bağlarıyla birleşir. Kalın çizgiler mavi BCD üçgenini gösterir.",
        "B ile C arasındaki altın bağ, A’nın bu iki noktaya giden altın bağlarını tamamlar. Bu kez ABC üçgeni vurgulanır.",
      ],
    },
  );
  window.AcelyaScenes.register(book);
})();
