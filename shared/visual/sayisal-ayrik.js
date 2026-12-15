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
    "Kurye, kuş ve oyun taşı",
    "Kırmızı işaret üçünün de hedefi. Kurye köşeyi dönerken, kuş uçarken ve taş çapraz giderken neyi bir birim sayıyorsun?",
    [
      ["Köşeyi dön", "Kurye doğuya yürüyüp son kavşakta kuzeye dönüyor. Sağa ve yukarı gittiği sokak aralıklarını ayrı ayrı say."],
      ["Düz yolu ölç", "Kuş başlangıçtan hedefe düz uçuyor. Bu çizgi, kuryenin iki yol parçasıyla nasıl bir üçgen oluşturuyor?"],
      ["Hamleleri say", "Taşın çapraz hamlesi doğu ve kuzey farkını aynı anda birer azaltır. Üçüncü çaprazdan sonra hedefe varmak için ne kalıyor?"],
    ],
    (g, t) => {
      const dx = g.choice ? 5 : 3, x = i => 58 + i * 72, y = i => 289 - i * 72;
      const walk = part(t, 0, 1 / 3) * (dx + 3);
      const fly = part(t, 1 / 3, 2 / 3), move = part(t, 2 / 3, 1) * dx;
      const colors = [C.ice, C.sun, C.sky], road = "#172f3e";
      g.rect(22, 40, 432, 284, road);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
        const a = x(i) + 9, b = y(j + 1) + 9;
        if ((i + 2 * j) % 4 === 1) {
          g.rect(a, b, 54, 54, "#254b47");
          for (const [u, v, r] of [[16, 16, 9], [18, 36, 11], [35, 23, 12]]) {
            g.circle(a + u + 3, b + v + 4, r, "#183a36");
            g.circle(a + u, b + v, r, "#407367");
            g.circle(a + u - 2, b + v - 3, r * 0.58, "#58897a");
          }
        } else {
          g.rect(a, b, 54, 54, "#2b4656");
          for (const [u, v, w, h] of [[5, 5, 20, 22], [30, 5, 18, 22], [5, 32, 43, 15]]) {
            g.rect(a + u + 3, b + v + 3, w, h, "#152b38");
            g.rect(a + u, b + v, w, h, "#466272");
            g.line(a + u, b + v, a + u + w, b + v, "#7195a2", 1.5);
          }
        }
      }
      for (let i = 0; i <= 5; i++) for (let j = 0; j <= 3; j++) g.circle(x(i), y(j), 3, "#7c9099");
      const track = (points, progress, color) => {
        const steps = Math.floor(progress);
        for (let i = 0; i < progress; i++) {
          const [a,b] = points(i), [c,d] = points(i + 1);
          const to = [L(a,c,Math.min(1,progress-i)), L(b,d,Math.min(1,progress-i))];
          g.line(a, b, ...to, C.night, 9);
          g.line(a, b, ...to, color, 5);
        }
        for (let i = 1; i <= steps; i++) g.circle(...points(i), 5, color, C.night, 2);
      };
      const corner = u => [x(Math.min(dx, u)), y(Math.max(0, u - dx))];
      const hop = u => [x(u), y(Math.min(3, u))];
      track(corner, walk, C.ice);
      if (fly) {
        // Hedef (3, 3) iken uçuşla çaprazlar çakışır. Kalın çizginin iki yanı görünür kalır.
        g.line(x(0), y(0), x(dx * fly), y(3 * fly), C.sun, dx === 3 ? 12 : 5);
      }
      if (move) track(hop, move, C.sky);
      g.circle(x(dx), y(3), 13, C.night, C.red, 4);
      g.circle(x(dx), y(3), 5, C.red);
      g.circle(x(0), y(0), 8, C.night, C.white, 3);
      ink(g, 58, 367, "Başlangıç", 21, C.dim, "left");
      ink(g, x(dx), 30, "(" + dx + ", 3)", 21, C.red);
      if (t < 1 / 3) {
        token(g, ...corner(walk), C.ice, 11);
      } else if (t < 2 / 3) {
        const a = x(dx * fly), b = y(3 * fly), flap = Math.sin(12 * pi * fly);
        g.path([[a - 14, b - 14 * flap], [a, b + 2], [a + 14, b - 14 * flap]], C.sun, 5);
        token(g, a, b, C.sun, 7);
      } else {
        const [a,b] = hop(move);
        const h = 16 * Math.sin((move % 1) * pi);
        g.circle(a, b + 1, 7, C.night);
        token(g, a, b - h, C.sky, 10);
      }
      const labels = ["Sokak", "Kuş uçuşu", "Oyun taşı"];
      const totals = [dx + 3, Math.hypot(dx,3), dx];
      const readings = [Math.floor(walk), fly * totals[1], Math.floor(move)];
      const captions = [
        Math.min(dx, readings[0]) + " doğu + " + Math.max(0, readings[0] - dx) + " kuzey",
        fly === 1 ? "√(" + dx + "² + 3²)" : "Düz uçuş",
        Math.min(3, readings[2]) + " çapraz + " + Math.max(0, readings[2] - 3) + " sağa",
      ];
      labels.forEach((s, i) => {
        const top = 52 + i * 105, a = 486, c = colors[i], begun = t >= i / 3;
        ink(g, a, top, s, 23, c, "left");
        ink(g, 763, top, begun ? F(readings[i]) : "…", 25, c, "right");
        g.line(a, top + 20, 763, top + 20, C.grid, 4);
        const p = part(t, i / 3, (i + 1) / 3);
        if (p) g.line(a, top + 20, a + 277 * p, top + 20, c, 5);
        if (i !== 1) for (let j = 0; j <= totals[i]; j++)
          g.circle(a + 277 * j / totals[i], top + 20, 5, j <= readings[i] && begun ? c : C.grid, C.night);
        ink(g, a, top + 57, begun ? captions[i] : "Sırada", 21, C.dim, "left");
      });
      ink(g, 765, 367, t < 2/3 ? "Sokak aralığı = 1 birim" : "Çapraz geçiş = 1 hamle", 22, C.white, "right");
    },
    {
      label: "Hedef",
      options: ["(3, 3)", "(5, 3)"],
      results: [
        "Kurye 6 birim yürüdü, kuş √18 ≈ 4,24 birim uçtu. Taş, kuşla aynı doğruyu izledi. Her çaprazı tek hamle sayınca 3 hamle yetti.",
        "Kurye 8 birim yürüdü, kuş √34 ≈ 5,83 birim uçtu. Taş 3 çaprazdan sonra hedefin iki sokak batısında kaldı. İki yatay hamleyle birlikte toplam 5 hamle yaptı.",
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
    "Boncuk yer değiştirirken desen kalır mı?",
    "Küçük beyaz noktayla işaretli boncuğu izle. Büyük halkada iki renk sırayla dizilmiş. Sağda dört yerin bütün olası boyamaları var.",
    [
      ["Kolyeyi döndür", "Dış çemberler ilk renkleri hatırlatıyor. Dönüş bittiğinde her boncuğun rengi geldiği yerdeki çemberle uyuşacak mı?"],
      ["Eşleri bul", "Bir numaralı yuvadan başla. Aynı dönüşü üst üste yapınca kaç yuvaya uğruyorsun? Desen korunacaksa bu yuvalara aynı rengi takmalısın."],
      ["On altı deneme", "Sağdaki dizilişleri tek tek sına. Dönüşten sonra dört yuvada da ilk renkler kalırsa çerçeve yanıyor. Tek renkli iki örneğin dışında hangileri kalıyor?"],
    ],
    (g, t) => {
      const step = g.choice + 1, turn = part(t, 0, 1/3);
      const moving = turn * turn * (3 - 2 * turn) * step;
      const hue = bit => bit ? C.sun : C.ice;
      const point = (x, y, r, n) => [x + r * Math.sin(n * pi / 2), y - r * Math.cos(n * pi / 2)];
      const seat = i => point(194, 192, 99, i);
      const bit = (n, i) => (n >> (i % 4)) & 1;
      const atRest = n => [0,1,2,3].every(i => bit(n, i) === bit(n, i + step));
      ink(g, 194, 32, g.choice ? "2 adım   ·   180°" : "1 adım   ·   90°", 23);
      ink(g, 596, 32, "16 renk dizilişi", 23);
      g.circle(194, 192, 99, null, C.grid, 4);
      for (let i = 0; i < 4; i++) {
        g.circle(...seat(i), 25, C.night, hue(i % 2), 4);
        const [a, b] = point(194, 192, 143, i);
        ink(g, a, b + 7, i+1, 20, C.dim);
      }
      const cycle = part(t, 1/3, 2/3) * 4;
      for (let j = 0; j < cycle; j++) {
        const i = g.choice ? [0, 2, 1, 3][j] : j;
        const a = point(194, 192, 67, i), b = point(194, 192, 67, i + step);
        const p = Math.min(1, cycle - j);
        const color = g.choice && i % 2 ? C.sun : C.white;
        const line = u => {
          const bend = 18 * Math.sin(pi * u);
          return [L(a[0], b[0], u) - (b[1]-a[1]) * bend / 134,
            L(a[1], b[1], u) + (b[0]-a[0]) * bend / 134];
        };
        pathFn(g, line, 0, p, color, 2, 24);
        arrow(g, ...line(Math.max(0, p - 0.12)), ...line(p), color, 2);
        if (p < 1) g.circle(...line(p), 7, color);
      }
      if (turn < 1 && turn > 0) pathFn(g, s => point(194, 192, 99, s), 0, moving, C.white, 3);
      for (let i = 0; i < 4; i++) {
        const [a, b] = seat(i + moving);
        g.circle(a, b, 16, hue(i % 2), C.night, 2);
        if (i === 0) g.circle(a, b, 6, C.white, C.night, 2);
      }
      const passed = part(t, 2/3, 1) * 16;
      let matches = 0;
      for (let n = 0; n < 16; n++) {
        const x = 457 + (n % 4) * 90, y = 83 + Math.floor(n/4) * 72;
        const seen = n + 1 <= passed, fixed = seen && atRest(n), testing = passed > n && !seen;
        if (fixed) matches++;
        if (testing || fixed) {
          g.rect(x-36,y-32,72,64,fixed ? "#244e50" : C.tile, fixed ? C.ice : C.white, 2);
        }
        g.circle(x,y,20,null,C.grid,2);
        for (let k = 0; k < 4; k++) {
          const c = hue(bit(n, k));
          g.circle(...point(x, y, 20, k), 8, seen && !fixed ? C.grid : c);
        }
        if (fixed) g.path([[x-7,y], [x-2,y+5], [x+7,y-5]], C.white, 3);
        if (testing) {
          const angle = (passed - n) * step;
          for (let k = 0; k < 4; k++) g.circle(...point(x,y,20,k + angle), 5, hue(bit(n,k)), C.night, 2);
        }
      }
      ink(g, 194, 372, turn < 1 ? "Beyaz noktayı izle" : g.choice ? "İki çift   ·   1 ↔ 3 ve 2 ↔ 4" : "Tek döngü   ·   1 → 2 → 3 → 4 → 1", 20, C.dim);
      ink(g, 596, 372, t < 2 / 3 ? "Kaçı aynı kalır?" : Math.floor(passed) + " deneme   ·   " + matches + " sabit", 22, C.sun);
    },
    {
      label: "Dönüş",
      options: ["Bir adım", "İki adım"],
      results: [
        "Bir adımlık dönüşte beyaz nokta 2’ye gelir. Dört yuva tek döngüde olduğu için sadece tek renkli iki diziliş sabit kalır.",
        "İki adımlık dönüşte beyaz nokta 3’e gelir. Karşılıklı yuvalar eş renkteyse desen korunur. İki tek renkli ve iki dönüşümlü dizilişle toplam dört olasılık var.",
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
