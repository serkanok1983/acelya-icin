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
    "Kafesin içini ve kenarını ayrı say",
    "Birim kareli bir kâğıda çizilmiş dikdörtgenin alanını önce karelerle, sonra yalnızca kafes noktalarıyla ölç.",
    [
      [
        "Kareleri döşe",
        "Her küçük kare bir birimkare alan kaplıyor. Çerçevenin eni değişse de yüksekliği iki.",
      ],
      [
        "Noktaları ayır",
        "İç noktalar turkuaz, sınır noktaları altın renkte. Köşeleri sınırda birer kez say.",
      ],
      [
        "İki hesabı eşleştir",
        "İç noktaya bir, sınır noktasına yarım ağırlık ver ve bir çıkar. Çıkan sayı döşenen karelerin sayısıdır.",
      ],
    ],
    (g, t) => {
      const w = g.choice ? 6 : 4,
        s = 64,
        x = 400 - (w * s) / 2,
        y = 108;
      for (let i = 0; i < w; i++)
        for (let j = 0; j < 2; j++)
          g.rect(x + i * s, y + j * s, s, s, (i + 2 * j) / (w + 2) < t ? "#39736d" : "#233c47", C.grid, 2);
      for (let i = 0; i <= w; i++)
        for (let j = 0; j <= 2; j++) {
          const edge = i === 0 || i === w || j === 0 || j === 2;
          token(g, x + i * s, y + j * s, edge ? C.sun : C.ice, 4 + 4 * part(t, 0.2, 0.64));
        }
      ink(g, 400, 289, w + " × 2 = " + 2 * w + " birimkare", 24);
      note(
        g,
        w - 1 + " iç nokta · " + (2 * w + 4) + " sınır noktası",
        w - 1 + " + " + (w + 2) + " − 1 = " + 2 * w,
      );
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
    "Sekiz boncuktan sekiz farklı üçlü",
    "Üç boncuğu içine alan bir pencereyi kapalı halka boyunca gezdir. Son iki konumda pencere başa saracak.",
    [
      [
        "Halkayı oku",
        "00010111 dizisini saat yönünde bir çembere diz. Altın çerçeve pencerenin ilk boncuğunu işaretler.",
      ],
      [
        "Pencereyi kaydır",
        "Bir adımda yalnızca en eski boncuk çıkar, yeni boncuk girer. Sağda okunan her üçlü kendi yerine düşer.",
      ],
      [
        "Uçları birleştir",
        "Sonda başa sarınca 110 ve 100 de görünür. Sekiz ikili üçlünün her biri halkada tam bir kez başlar.",
      ],
    ],
    (g, t) => {
      const w = g.choice ? "00010110" : "00010111",
        ext = w + w,
        idx = Math.min(7, Math.floor(t * 8)),
        x = 253,
        y = 187,
        r = 116;
      for (let i = 0; i < 8; i++) {
        const a = -pi / 2 + (i * U) / 8,
          p = [x + r * Math.cos(a), y + r * Math.sin(a)];
        node(g, ...p, 21, w[i], (i - idx + 8) % 8 < 3 ? C.sun : C.dim);
      }
      const a = -pi / 2 + (t * U * 7) / 8;
      arrow(g, x, y, x + 0.7 * r * Math.cos(a), y + 0.7 * r * Math.sin(a), C.ice);
      for (let i = 0; i < 8; i++) {
        const s = i.toString(2).padStart(3, "0"),
          seen = Array.from({ length: idx + 1 }, (_, j) => ext.slice(j, j + 3)).includes(s);
        tile(
          g,
          461 + (i % 2) * 111,
          65 + Math.floor(i / 2) * 64,
          94,
          45,
          s,
          seen ? C.ice : C.tile,
          seen ? C.night : C.dim,
        );
      }
      note(
        g,
        "Halkadaki pencere · " + ext.slice(idx, idx + 3),
        new Set(Array.from({ length: idx + 1 }, (_, j) => ext.slice(j, j + 3))).size + " / 8 farklı üçlü",
      );
    },
    {
      label: "Halkanın son boncuğu",
      options: ["1 ile kapat", "0 ile kapat"],
      results: [
        "Sekiz başlangıç sekiz ayrı üçlü verir.",
        "000 üçlüsü iki kez görülür, 111 hiç görülmez. Sekiz başlangıçtan yedi farklı üçlü çıkar.",
      ],
      captions: [
        null,
        [
          "00010110 dizisini çembere yerleştir. Son boncuğu değiştirince başa sarılan pencereleri de izle.",
          null,
          "Pencere son boncuktan başa sardığında 000 yeniden görülür. 111 kutusu boş kalır.",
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
    "Sayaç bir artarken kaç lamba değişir?",
    "Döner bir okuyucu art arda iki konumdan geçiyor. Üst sırada normal ikili sayaç, altta aynı konumların Gray kodu var.",
    [
      ["İlk konumu oku", "Her lamba bir biti gösterir. Dolu daire 1, boş daire 0 anlamına gelir."],
      [
        "Komşuya geç",
        "Altın halkalar değişmesi gereken lambaları işaretliyor. İkili sayacın taşıması birden çok basamağı etkileyebilir.",
      ],
      [
        "Değişenleri say",
        "7’den 8’e ikili gösterimin dört biti değişir. Gray gösteriminde komşu konumlar tek bir bit bakımından ayrılır.",
      ],
    ],
    (g, t) => {
      const a = g.choice ? 3 : 7,
        gray = (x) => x ^ (x >> 1),
        bits = (x) => x.toString(2).padStart(4, "0");
      [(x) => x, gray].forEach((f, row) => {
        const A = bits(f(a)),
          B = bits(f(a + 1)),
          y = 118 + row * 123;
        ink(g, 125, y + 8, row ? "Gray" : "İkili", 23, C.white, "right");
        for (let i = 0; i < 4; i++) {
          const x = 238 + i * 118,
            k = part(t, 0.2, 0.8),
            diff = A[i] !== B[i];
          if (diff) g.circle(x, y, 36, null, C.sun, 2);
          g.circle(x, y, 26, (t < 0.5 ? A : B)[i] === "1" ? C.ice : C.night, C.ice, 2);
          if (diff && k > 0 && k < 1) g.circle(x, y, 27 + 7 * Math.sin(pi * k), null, C.red, 2);
          ink(g, x, y + 7, (t < 0.5 ? A : B)[i], 20, (t < 0.5 ? A : B)[i] === "1" ? C.night : C.white);
        }
      });
      note(g, "Konum · " + a + " → " + (a + 1), "Altın halka · değişen bit");
    },
    {
      label: "İki konum",
      options: ["7 ve 8", "3 ve 4"],
      results: [
        "İkili sayaçta 0111’den 1000’e geçerken dört bit birden değişir. Gray satırında 0100’den 1100’e geçişte yalnızca ilk bit değişir.",
        "İkili sayaçta 0011’den 0100’e geçerken üç bit değişir. Gray satırında 0010’dan 0110’a geçişte yalnızca ikinci bit değişir.",
      ],
    },
  );
  define(
    book,
    "ramsey-ucgenleri",
    "Altı kişi arasında kaçışsız üçgen",
    "Her iki kişi arasına altın veya mavi bir bağ koy. Bir kişiden çıkan beş bağın en az üçü aynı renkte olmak zorunda.",
    [
      [
        "Bir kişiyi seç",
        "Seçilen kişinin üç altın komşusunu bul. Bu üç komşu arasında yalnızca üç bağ incelenir.",
      ],
      [
        "Komşulara bak",
        "Aralarında altın bir bağ varsa seçilen kişiyle altın üçgen oluşur. Böyle bir bağ yoksa kendi aralarındaki üç bağ mavidir.",
      ],
      [
        "Üçgeni çıkar",
        "Koşulu değiştirerek iki olasılığı da gör. Altı kişilik tam ağ hangi iki renkle boyanırsa boyansın bu akıl yürütme çalışır.",
      ],
    ],
    (g, t) => {
      const p = Array.from({ length: 6 }, (_, i) => [
          346 + 156 * Math.cos(-pi / 2 + (i * U) / 6),
          187 + 132 * Math.sin(-pi / 2 + (i * U) / 6),
        ]),
        tri = g.choice ? [0, 1, 2] : [1, 2, 3];
      for (let i = 0; i < 6; i++)
        for (let j = i + 1; j < 6; j++) {
          const gold =
              (i === 0 && j <= 3) ||
              (g.choice && i === 1 && j === 2) ||
              (i >= 1 && j >= 4 && (i + j) % 2 === 0),
            selected = tri.includes(i) && tri.includes(j);
          g.line(...p[i], ...p[j], gold ? C.sun : C.sky, selected ? 1 + 5 * part(t, 0.43, 0.91) : 1.5);
        }
      for (let i = 0; i < 6; i++) node(g, ...p[i], 17, "ABCDEF"[i], i === 0 ? C.sun : C.white);
      ink(g, 627, 143, g.choice ? "B–C altın" : "B–C mavi", 19);
      ink(g, 627, 193, g.choice ? "A, B, C" : "B, C, D", 25, g.choice ? C.sun : C.sky);
      note(g, "A’nın üç altın komşusu · B, C, D", "Üç bağı izle");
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
