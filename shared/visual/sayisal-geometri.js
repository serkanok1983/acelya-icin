// Cebir ve geometride değişmezleri izleyen çizimler.
(() => {
  const { C, U, part, ease, clamp, L, F, ink, dash, arrow, tile, node, token, pathFn, note, axis, define } =
    window.AcelyaSayisal;
  const b = {},
    pi = Math.PI;
  define(
    b,
    "altin-oran",
    "Kareyi çıkarınca aynı dikdörtgen kalır mı?",
    "Bir doğramacı dikdörtgen bir levhadan kesebileceği en büyük kareyi çıkarıyor. Geri kalan parçanın biçimini başlangıçla karşılaştır.",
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
    {
      label: "Başlangıç oranı",
      options: ["Altın oran", "1,8"],
      results: [
        "Kare çıkarılıp kalan dikdörtgen döndürüldüğünde uzun kenarın kısa kenara oranı yine yaklaşık 1,618’dir. İki dikdörtgen benzerdir.",
        "Kare çıkarıldığında geriye kenarları 1 ve 0,8 olan dikdörtgen kalır. Döndürülmüş parçanın oranı 1,25’tir. Başlangıçtaki 1,8 oranı korunmaz.",
      ],
    },
  );
  define(
    b,
    "aritmetik-ve-sayilar",
    "Aynı karo iki şeridi de döşer mi?",
    "Biri 18 birim uzunluğunda olan iki şeridi kesmeden döşemek istiyorsun. Kalan parça en büyük ortak ölçüyü ele verir.",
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
        s = 31,
        shorter = g.choice ? 15 : 12,
        unit = 18 - shorter;
      [18, shorter].forEach((n, j) => {
        const y = 90 + j * 113;
        g.rect(x, y, s * n, 54, j ? "#38676b" : "#314e63", C.white, 2);
        for (let i = 1; i < n; i++)
          g.line(x + i * s, y, x + i * s, y + (i % unit ? 9 : 54), i % unit ? C.dim : C.sun, 1.5);
        ink(g, x + s * n + 15, y + 34, n, 19, C.white, "left");
      });
      const p = part(t, 0.14, 0.8);
      g.rect(
        L(x + shorter * s, x, p),
        L(90, 203, p) - 40 * Math.sin(pi * p),
        s * unit,
        54,
        "#e6b461b0",
        C.sun,
        2,
      );
      note(
        g,
        "18 − " + shorter + " = " + unit,
        g.choice ? "18 = 6 × 3    15 = 5 × 3" : "18 = 3 × 6    12 = 2 × 6",
      );
    },
    {
      label: "Alt şeridin uzunluğu",
      options: ["12 birim", "15 birim"],
      results: [
        "18 ve 12 birimlik şeritleri aynı büyüklükteki en uzun altılık parçalar döşer.",
        "18 ve 15 birimlik şeritlerde kalan uç 3 birimdir. Üst şeride altı, alt şeride beş kez sığar.",
      ],
      captions: [
        null,
        [
          "Uzun şeridin altına 15 birimi hizala. Açıkta kaç çentik kaldı?",
          "Üç birimlik ucu alt şeride taşı. Beş parça onu tam kaplar.",
          "Her ortak bölen üç birimlik farkı da böler. Üç iki şeridi de döşediği için en büyük ortak bölen 3’tür.",
        ],
      ],
    },
  );
  define(
    b,
    "asal-rsa",
    "Bileşik sayılar elekte nasıl iz bırakır?",
    "Bir asalın diğer katlarını eledikçe altlarına o asalın renginde bir çizgi çek. 25’in etrafındaki halkayı gözden kaçırma.",
    [
      [
        "İkinin yolunu aç",
        "2’yi halkaya al. 4’ten başlayarak diğer çift sayıların altını çiz. Çizgi, sayının kendisinden küçük bir asal bölenini bulduğunu gösterir.",
      ],
      [
        "Üç ve beşle sürdür",
        "3’ün katlarına 9’dan, 5’in katlarına 25’ten başla. Örneğin 5 × 4’ü yeniden işaretlemen gerekmez. Onu hangi renk elemişti?",
      ],
      [
        "Kalanları oku",
        "Bileşik bir sayının en küçük asal böleni karekökünü aşamaz. √30, 5 ile 6 arasında kalır. Bu yüzden 2, 3 ve 5 ile taramak yeterlidir.",
      ],
    ],
    (g, t) => {
      const primes = g.choice ? [2, 3] : [2, 3, 5],
        colors = [C.ice, C.sun, C.sky],
        threshold = t * primes.length;
      for (let n = 2; n <= 30; n++) {
        const x = 70 + ((n - 2) % 10) * 68,
          y = 90 + Math.floor((n - 2) / 10) * 77;
        if (n === 25) {
          const u = ease(part(t, 0.4, 0.68));
          g.circle(x, y - 7, 25 + 7 * (1 - u), null, threshold >= 2 && !g.choice ? C.sky : C.red, 2);
          if (u > 0) {
            const start = x + 36;
            g.line(start, 83, start, 83 + 154 * u, C.sky, 2);
            token(g, start, 83 + 154 * u, C.sky, 6);
          }
        }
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
      ink(g, 400, 317, t < 0.7 ? "Hangi asal 25’i eler?" :
        g.choice ? "25 = 5 × 5   ·   5 ile taranmadı" : "25 = 5 × 5   ·   elendi", 23, g.choice ? C.red : C.sky);
      note(g, "Alt çizgi · bir asalın katı", g.choice ? "Son tarama · 3" : "Son tarama · 5");
    },
    {
      label: "Eleğin son adımı",
      options: ["5’in katlarına kadar", "3’ün katlarında dur"],
      results: [
        "2’den 30’a kadar 10 sayının altı çizilmez. Hepsi asaldır.",
        "11 sayının altı çizilmez. Aralarında 5 × 5 = 25 de vardır.",
      ],
      captions: [
        null,
        [
          null,
          "9’dan itibaren üçün katlarını işle. Beşin katlarına geçmeden eleği durdur.",
          "25 hiçbir çizgi almadı. Bir sayının kısaltılmış elekten geçmesi, asallığını kanıtlamaya yetmez.",
        ],
      ],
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
        a = (g.choice ? -1 : 1) * t * U,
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
      note(g, "Birim yarıçap", "θ = " + F((a * 180) / pi, 0) + "°");
    },
    {
      label: "Dönme yönü",
      options: ["Saat yönünün tersi", "Saat yönü"],
      results: [
        "İlk çeyrek turda düşey izdüşüm +1’e çıkar.",
        "İlk çeyrek turda düşey izdüşüm −1’e iner. İki yönde de yatay izdüşüm aynıdır.",
      ],
      captions: [
        null,
        ["Saat yönünde dönünce açılar negatif ölçülür. Çemberin yarıçapı yine birdir.", null, null],
      ],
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
      const coins = g.choice ? 6 : 8,
        lift = part(t, 0.13, 0.48),
        lift2 = part(t, 0.51, 0.88);
      [212, 587].forEach((x) => g.line(x - 122, 220, x + 122, 220, C.sky, 5));
      bag(157, 214);
      g.ctx.save();
      g.ctx.globalAlpha = 1 - lift;
      bag(223, 214 - 76 * lift);
      bag(519, 214 - 76 * lift);
      g.ctx.restore();
      for (let i = 0; i < coins; i++) {
        const x = 564 + (i % 4) * 23,
          y = 206 - 23 * Math.floor(i / 4);
        g.ctx.save();
        if (i < 3) g.ctx.globalAlpha = 1 - lift2;
        token(g, x, y - (i < 3 ? 65 * lift2 : 0), C.ice, 9);
        if (i < 3) token(g, 269 + i * 16, 206 - 65 * lift2, C.ice, 7);
        g.ctx.restore();
      }
      note(g, "2x + 3 = x + " + coins, t > 0.8 ? "x = " + (coins - 3) : "İki kefe dengede");
    },
    {
      label: "Sağ kefedeki pul sayısı",
      options: ["8 pul", "6 pul"],
      results: [
        "İki kefeden birer kese ve üçer pul alındığında sağda beş pul kalır. Bir kese beş pul ağırlığındadır.",
        "Aynı işlemlerden sonra sağda üç pul kalır. Bir kese üç pul ağırlığındadır.",
      ],
      captions: [
        null,
        [
          "Sol kefede iki kese ve üç pul, sağ kefede bir kese ve altı pul var.",
          null,
          "Sol kefede bir kese, sağ kefede üç pul kalır. Eşitlik x = 3 biçiminde okunur.",
        ],
      ],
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
        w = 360,
        h = g.choice ? 120 : 180,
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
      ink(g, x + w / 2 + 50, 294, "taban · 6", 19);
      note(g, "Taşınan parça · dik üçgen", g.choice ? "6 × 2 = 12 birimkare" : "6 × 3 = 18 birimkare");
    },
    {
      label: "Tabana dik yükseklik",
      options: ["3 birim", "2 birim"],
      results: [
        "Taban 6 ve yükseklik 3 birimken parçalar 18 birimkarelik dikdörtgeni doldurur.",
        "Aynı 6 birimlik tabanda yükseklik 2 olunca taşınan parçalar 12 birimkareyi doldurur.",
      ],
    },
  );
  define(
    b,
    "grup-teorisi",
    "Aynı iki hareketin sırası önemli mi?",
    "Köşelerine dört ayrı renk takılmış iki kareyi yan yana koy. İkisine de bir dönüş ve bir ayna yansıması uygula.",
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
        const mirror = Math.cos(pi * (i ? v : u));
        const folded = ease(part(0.55 - Math.abs(mirror), 0, 0.35));
        const pts = [
          [-65, -65],
          [65, -65],
          [65, 65],
          [-65, 65],
        ].map(([a, b]) => {
          const angle = (g.choice ? pi : pi / 2) * (i ? u : v);
          if (i) a *= mirror;
          let X = a * Math.cos(angle) - b * Math.sin(angle),
            Y = a * Math.sin(angle) + b * Math.cos(angle);
          if (!i) X *= mirror;
          return [x + X, y + Y];
        });
        g.path(pts, C.dim, 3, "#78a1ba20", true);
        pts.forEach((p, j) => {
          // Yansıma yarıdayken eşleşen köşeler aynı noktaya izdüşer.
          // Her komşu çiftin bir etiketini yükselt, renkler örtüşse de numaralar okunsun.
          const lift = j % 2 ? 25 * folded : 0;
          token(g, ...p, colors[j], 10);
          ink(g, p[0], p[1] - 17 - lift, j + 1, 17, colors[j]);
        });
        ink(g, x, 305, i ? "Yansıt → döndür" : "Döndür → yansıt", 20);
      });
      note(g, g.choice ? "Düşey ayna · yarım tur" : "Düşey ayna · çeyrek tur", "Köşe 1’i izle");
    },
    {
      label: "Aynaya eşlik eden dönüş",
      options: ["Çeyrek tur", "Yarım tur"],
      results: [
        "Çeyrek dönüş ve yansıma farklı sırada uygulanınca birinci köşe iki farklı yerde biter.",
        "Yarım dönüş ve yansıma her iki sırada da aynı köşeleri çakıştırır.",
      ],
      captions: [
        null,
        [
          null,
          "Solda önce yarım dönüş, sonra yansıma uygulanıyor. Sağda bu iki işlemin sırası değişiyor.",
          "İşaretli dört köşeyi ikişer ikişer eşleştir. Yarım dönüş, bu yansımayla sırayı değiştirince aynı sonucu verir.",
        ],
      ],
    },
  );
  define(
    b,
    "karmasik-sayilar",
    "Aynı çemberde iki yön",
    "Okun ucu 2 + i noktasında. Her çarpımda bir çeyrek tur atacak. Birinci adımın nereye düştüğünü aklında tut, sonra çarpanı değiştir.",
    [
      [
        "İlk izi bul",
        "Başlangıçta iki birim sağa, bir birim yukarı gitmiştin. i ile çarpınca bir birim sola, iki birim yukarı gidersin. Ulaştığın noktayı ilk numaralı halkada bul.",
      ],
      [
        "Karşı noktaya geç",
        "İkinci çarpımda hem yatay hem düşey bileşen ilk değerinin ters işaretlisidir. −2 − i noktasını başlangıca bağlayan doğru neden merkezden geçiyor?",
      ],
      [
        "Dönüşü oku",
        "Dördüncü çarpım oku başa getiriyor. Yaylardaki ok uçlarını sırayla izle. Saat yönünün tersine gittiğini hangi iki işaretten çıkarabilirsin?",
      ],
    ],
    (g, t) => {
      const sign = g.choice ? -1 : 1, cx = 216, cy = 191, r = 126;
      const step = 4 * part(t, 0.02, 0.96), home = Math.atan2(1, 2);
      const point = (j, radius = r) => {
        const a = home + sign * pi / 2 * j;
        return [cx + radius * Math.cos(a), cy - radius * Math.sin(a)];
      };
      const places = g.choice
        ? ["2 + i", "1 − 2i", "−2 − i", "−1 + 2i", "2 + i"]
        : ["2 + i", "−1 + 2i", "−2 − i", "1 − 2i", "2 + i"];
      const color = [C.ice, C.sun, C.sky, C.red];
      arrow(g, 38, cy, 397, cy, C.grid, 2);
      arrow(g, cx, 340, cx, 22, C.grid, 2);
      g.circle(cx, cy, r, null, C.grid, 2);
      dash(g, ...point(0), ...point(2));
      ink(g, 602, 39, g.choice ? "−i ile çarp" : "i ile çarp", 24);
      for (let j = 0; j < 4; j++) {
        const u = part(step, j, j + 1), col = color[j], y = 134 + j * 58;
        if (u > 0) {
          pathFn(g, v => point(v), j, j + u, col, 5, 56);
          if (u > 0.53) {
            const [x, Y] = point(j + 0.53);
            const a = home + sign * pi / 2 * (j + 0.53);
            g.ctx.save();
            g.ctx.translate(x, Y);
            g.ctx.rotate(-a - sign * pi / 2);
            g.path([[10, 0], [-9, 10], [-9, -10]], null, 0, col, true);
            g.ctx.restore();
          }
        }
        if (u === 1 || j === 3) {
          const [hx, hy] = point(j + 1, 159);
          node(g, hx, hy, 19, j === 3 && u < 1 ? 0 : j + 1, u === 1 ? col : C.dim);
        }
        node(g, 491, y - 7, 19, j + 1, u ? col : C.grid);
        if (u === 1) ink(g, 630, y, places[j + 1], 25, col);
        else {
          g.line(557, y - 8, 703, y - 8, C.grid, 2);
          if (u) g.line(557, y - 8, 557 + u * 146, y - 8, col, 5);
        }
      }
      ink(g, 602, 80, "Başlangıç   2 + i", 21, C.dim);
      arrow(g, cx, cy, ...point(step), C.white, 4);
      token(g, ...point(step), C.white, 6);
      token(g, cx, cy, C.white, 4);
      note(g, "Okun uzunluğu   √5", g.choice ? "Saat yönünde" : "Saat yönünün tersine");
    },
    {
      label: "Çarpan",
      options: ["i", "−i"],
      results: [
        "İlk durak −1 + 2i, ikinci durak −2 − i. i ile dört kez çarptığında saat yönünün tersine bir tur atarak 2 + i noktasına dönersin.",
        "İlk durak 1 − 2i, ikinci durak −2 − i. −i ile dört kez çarptığında saat yönünde bir tur atarak 2 + i noktasına dönersin.",
      ],
      captions: [
        null,
        [
          "−i ile çarptığında bir birim sağa, iki birim aşağı gidersin. İlk numaralı halka bu kez gerçel eksenin hangi tarafında?",
          "İkinci çarpımda −2 − i noktasındasın. Bu noktada iki yönü ayırt edebilir misin? Birinci ve üçüncü halkaların yerlerini karşılaştır.",
          "Dördüncü çarpımda 2 + i noktasına dönüyorsun. İlk ve son noktalar aynı olsa da yaylardaki oklar saat yönünü gösteriyor.",
        ],
      ],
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
    {
      label: "Merkezden çiviye",
      options: ["125 mm", "52 mm"],
      results: [
        "Kalem elipsin sağ ucuna döndüğünde sol çiviye uzaklığı 305 mm, sağ çiviye uzaklığı 55 mm’dir. İpin iki kolu birlikte 360 mm eder.",
        "Çiviler merkeze yaklaşınca elips yuvarlaklaşır. Kalemin sağ uçtaki uzaklıkları 232 ve 128 mm olur. Toplam yine 360 mm’dir.",
      ],
    },
  );
  define(
    b,
    "kumeler-bagintilar-ve-fonksiyonlar",
    "İki farklı girdi aynı yere varabilir mi?",
    "Bir kütüphanede üç kitap iki rafa yerleşecek. Her kitabın bir raf adresi olmalı. Okları tek tek çizerek kuralı denetle.",
    [
      [
        "Girdileri say",
        "Kataloğa A, B ya da C kodunu yazıyorsun. Soldaki her kitap kodundan sağdaki raf numaralarına kaç ok gittiğini say.",
      ],
      ["Okları bağla", "A ve B için arama yaptığında ikisi de 1. rafı gösteriyor. Yine de her kod için tek bir yanıt aldın."],
      [
        "Kuralı sına",
        "Şimdi C’nin sayacına bak. Her koddan tam bir ok çıkıyorsa kitap kodundan raf numarasına bir fonksiyon tanımlayabilirsin.",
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
      const counts = [0, 0, 0];
      edges.forEach(([i, j], n) => {
        const k = ease(part(t, n * 0.21, n * 0.21 + 0.29)),
          [x, y] = left[i],
          [X, Y] = right[j];
        const endX = L(x + 24, X - 25, k), endY = L(y, Y, k);
        const color = n === 3 ? C.red : C.ice;
        arrow(g, x + 24, y, endX, endY, color, n === 3 ? 5 : 3);
        if (k > 0 && k < 1) token(g, endX, endY, color, 8);
        if (k === 1) counts[i]++;
      });
      left.forEach(([x, y], i) => {
        const color = counts[i] > 1 ? C.red : counts[i] ? C.ice : C.dim;
        node(g, x, y, 21, "ABC"[i], color);
        ink(g, 114, y + 7, counts[i] + " adres", 22, color);
      });
      right.forEach(([x, y], i) => node(g, x, y, 23, i + 1, C.sun));
      note(
        g,
        "Her girdinin çıkış sayısına bak",
        t < 0.92 ? "" : g.choice ? "C’nin iki adresi var" : "Her kitabın tek adresi var",
      );
    },
    {
      label: "Kitap C",
      options: ["Tek raf", "İki ayrı raf"],
      results: [
        "A ve B birinci rafa, C ikinci rafa bağlanır. Her kitabın tek adresi olduğundan bu eşleme bir fonksiyondur.",
        "C’den hem birinci hem ikinci rafa ok gider. Aynı girdinin iki çıktısı olduğu için bu bağıntı bir fonksiyon değildir.",
      ],
    },
  );
  define(
    b,
    "lineer-cebir-ve-ozdegerler",
    "Gerilmiş bir yüzeyde dönmeyen oklar",
    "Esnek bir yüzeyi seçtiğin eksenlerde iki katına kadar çek. Üç okun hangileri ilk doğrultusunda kalıyor?",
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
        y = 177,
        s = 35,
        k = 1 + t,
        vertical = g.choice ? k : 1;
      for (let i = -2; i <= 2; i++) {
        g.line(x + i * s * k, y - 2 * s * vertical, x + i * s * k, y + 2 * s * vertical, C.grid, 1);
        g.line(x - 2 * s * k, y + i * s * vertical, x + 2 * s * k, y + i * s * vertical, C.grid, 1);
      }
      [
        [1.8, 0, C.ice],
        [0, 1.9, C.sun],
        [1.2, 1.25, C.red],
      ].forEach(([a, b, c]) => {
        dash(g, x, y, x + s * a, y - s * b, C.dim);
        arrow(g, x, y, x + s * a * k, y - s * b * vertical, c, 4);
      });
      ink(g, 634, 155, "x ↦ " + F(k, 1) + "x", 22, C.ice);
      ink(g, 634, 207, "y ↦ " + F(vertical, 1) + "y", 22, C.sun);
      note(g, "Çapraz yön nasıl değişiyor?", g.choice ? "A = köşegen(2, 2)" : "A = köşegen(2, 1)");
    },
    {
      label: "Gerilen eksenler",
      options: ["Yalnız yatay", "İki eksen birlikte"],
      results: [
        "Yatay ve düşey doğrultular korunur. Çapraz ok yataya yaklaşır.",
        "İki eksen de aynı oranda uzayınca her ok ilk doğrultusunu korur. Her sıfırdan farklı vektör özvektördür.",
      ],
      captions: [
        null,
        [
          null,
          "Yatay ve düşey bileşenler aynı çarpanla büyür. Çapraz oku başlangıç iziyle karşılaştır.",
          "Her doğrultu korunur. Son durumda her sıfırdan farklı vektörün özdeğeri 2’dir.",
        ],
      ],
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
    {
      label: "Kayma",
      options: ["Sağa", "Sola"],
      results: [
        "Birim karenin alt kenarı yerinde durur. Üst kenarı bir birim sağa kayınca alanı yine bir birimkare olan bir paralelkenar oluşur.",
        "Üst kenar bir birim sola kayar, alt kenar yerinde kalır. Eğimin yönü değişse de paralelkenarın alanı bir birimkaredir.",
      ],
    },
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
        shortLeg = g.choice ? 2 : 3,
        knots = [
          [shortLeg, 0],
          [7, shortLeg],
          [7 - shortLeg, 7],
          [0, 7 - shortLeg],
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
      note(
        g,
        g.choice ? "Her üçgen · 2 × 5 / 2" : "Her üçgen · 3 × 4 / 2",
        g.choice ? "49 − 20 = 29" : "49 − 24 = 25",
      );
    },
    {
      label: "Üçgenin dik kenarları",
      options: ["3 ve 4", "2 ve 5"],
      results: [
        "Dört üçgen toplam 24 birimkare kaplar. İç karenin alanı 49 − 24 = 25 olur.",
        "Dört üçgen toplam 20 birimkare kaplar. İç karenin alanı 49 − 20 = 29 olur.",
      ],
      captions: [
        null,
        [
          "Her üçgenin kenarları 2 ve 5 birim. Dış çerçevenin kenarı yine 7 birimdir.",
          null,
          "Her üçgen 5 birimkare kaplar. Dıştaki 49 birimkareden dört kez 5 çıkınca içeride 29 birimkare kalır.",
        ],
      ],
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
    {
      label: "Akıntı yönü",
      options: ["Sağa", "Sola"],
      results: [
        "Altın akıntı oku sağa uzanır. İki okun toplamını gösteren kırmızı ok, salın karşı kıyıya geçerken ne kadar sağa sürüklendiğini gösterir.",
        "Altın akıntı oku sola uzanır. Karşı kıyıya doğru ilerleyiş aynı kalırken sal bu kez başlangıç noktasının soluna sürüklenir.",
      ],
    },
  );
  window.AcelyaScenes.register(b);
})();
