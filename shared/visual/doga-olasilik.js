/* Sonlu örnek uzayları, örneklem değişkenliği ve çizge kanıtları. */
(() => {
  "use strict";
  const {
    book,
    tau,
    mix,
    phase,
    smooth,
    wave,
    seq,
    fmt,
    sea,
    sun,
    red,
    sky,
    pink,
    white,
    faint,
    dim,
    deep,
    water,
    stone,
  } = window.DogaCizim;
  const { add, publish } = book();
  add(
    "ayrik-olasilik-dagilimlari",
    "İki yazının kaç farklı sırası var?",
    "Her şerit adil bir parayla yapılan bağımsız atışların olası bir sırasını gösteriyor. Yazı gelen yerleri sarı noktalarla işaretledik. Sence en yüksek yığın hangisi olacak?",
    [
      ["Sıraları ayırt et", "Sarı noktaların yeri değişirse şerit de değişir. İlk atışın tura geldiği şeritleri sol baştaki mavi noktadan tanıyabilirsin."],
      ["İlk atışı değiştir", "İlk yarı yerini buldu. Şimdi her şeridin ilk atışını yazıya çevir. Elde ettiğin yeni şerit hangi sütuna gider?"],
      ["Payı ve paydayı say", "İki yazı sütunundaki şerit sayısını toplam şerit sayısına böl. Üç atışa geçtiğinde pay ve payda nasıl değişiyor?"],
    ],
    (p, t) => {
      const n = p.choice ? 3 : 4, total = 2 ** n;
      const filled = Array(n + 1).fill(0), landed = filled.slice();
      const X = i => 400 + (i - n / 2) * 135;
      p.text(38, 30, "● Yazı", 22, sun, "left");
      p.text(150, 30, "● Tura", 22, sky, "left");
      p.text(764, 30, total + " olası sıra", 22, white, "right");
      p.box(X(2) - 61, 138, 122, 197, "#ffd77a10", "#ffd77a61", 12);
      for (let i = 0; i < total; i++) {
        const bits = seq(n).map(j => (i >> (n - j - 1)) & 1);
        const k = bits.reduce((a, b) => a + b, 0), rank = filled[k]++;
        const row = Math.floor(i / (total / 2));
        const q = smooth(phase(t * 2 - row, (i % (total / 2)) / total, (i % (total / 2)) / total + 0.56));
        if (q === 1) landed[k]++;
        const x0 = 400 + (i % (total / 2) - (total / 2 - 1) / 2) * (p.choice ? 135 : 94);
        const x = mix(x0, X(k), q), y = mix(106 - 35 * row, 279 - rank * 25, q);
        const gap = mix(19, 23, q);
        p.box(x - gap * n / 2 - 4, y - 11, gap * n + 8, 22, deep, k === 2 && q ? sun : dim, 6);
        bits.forEach((b, j) => p.dot(x + gap * (j - (n - 1) / 2), y, 6.5, b ? sun : sky));
      }
      for (const k of seq(n + 1)) {
        p.text(X(k), 314, k + " yazı", 20, k === 2 ? sun : white);
        p.text(X(k), 363, landed[k] + " / " + total, 23, k === 2 ? sun : faint);
      }
    },
    {
      label: "Adil para atışlarının sayısı",
      options: ["Dört atış", "Üç atış"],
      results: [
        "İki yazı sütununa 16 şeridin altısı düştü. İlk atışı tura olan üç şeride ilk atışı yazı olan üç şerit katıldı. Olasılık 6/16, yani %37,5.",
        "İki yazı sütununa sekiz şeridin üçü düştü. İlk atışı tura olan tek şeride ilk atışı yazı olan iki şerit katıldı. Olasılık 3/8, yine %37,5.",
      ],
      captions: [null, [
        "İlk noktası mavi olan dört şeridi izle. Hangi şeridin ikinci ve üçüncü noktaları sarı?",
        "İlk noktası sarı olan dört şerit şimdi yola çıkıyor. İki yazı sütununa gitmeleri için son iki atışta kaç yazı gelmiş olmalı?",
        "Bir ve iki yazı sütunlarının yüksekliklerini karşılaştır. Her şeritte sarıyla maviyi değiştirirsen bu iki sütun nasıl eşleşir?",
      ]],
    },
  );
  add(
    "bayes-olasilik",
    "Uyarı alan düğmeleri tek sıraya al",
    "Bir atölyedeki yüz düğmeden bazıları kusurlu. Denetim uyarısı geldikten sonra ilgilendiğin grubun sınırını yeniden çiz.",
    [
      [
        "Partinin tamamını say",
        "Daireler sağlam, elmaslar kusurlu düğmeleri gösterir. Başlangıç kusurlu oranını seçerek aynı denetleyiciyi iki partide sınayabilirsin.",
      ],
      [
        "Uyarıları ayır",
        "Denetleyici kusurluların yüzde 80'ine ve sağlamların yüzde 10'una uyarı verir. Sarı çerçeveli grubun içinde iki tür de vardır.",
      ],
      [
        "Paydayı değiştir",
        "Uyarı sonrası kusur payı için payda bütün parti değil, çerçevedeki düğmelerdir. İlk partide 8/17, diğerinde 24/31 çıkar.",
      ],
    ],
    (p, t) => {
      const bad = p.choice ? 30 : 10,
        tp = 0.8 * bad,
        fp = (100 - bad) * 0.1,
        n = tp + fp,
        k = smooth(t);
      p.box(492, 78, 226, 211, deep, sun, 12);
      p.text(606, 55, "Uyarı alanlar", 18, sun);
      let yCount = 0,
        other = 0;
      for (const i of seq(100)) {
        const defect = i < bad,
          flag = defect ? i < tp : i - bad < fp,
          idx = flag ? yCount++ : other++,
          startI = (i * 37) % 100;
        const x = mix(91 + (startI % 10) * 27, flag ? 517 + (idx % 6) * 34 : 67 + (idx % 12) * 31, k),
          y = mix(
            90 + Math.floor(startI / 10) * 20,
            flag ? 109 + Math.floor(idx / 6) * 30 : 99 + Math.floor(idx / 12) * 24,
            k,
          );
        if (defect)
          p.path(
            [
              [x, y - 5.5],
              [x + 5.5, y],
              [x, y + 5.5],
              [x - 5.5, y],
            ],
            null,
            0,
            red,
          );
        else p.dot(x, y, 4.3, sky);
      }
      p.text(194, 55, t < 0.9 ? "Parti" : "Uyarı almayanlar", 20, faint);
      if (t < 0.9) p.text(400, 344, "Kusurlu " + bad + "   ·   Sağlam " + (100 - bad), 22);
      else p.text(400, 344, "Uyarı alanlarda kusur   " + tp + " / " + n + "  ≈  %" + fmt((100 * tp) / n, 1), 21);
    },
    {
      label: "Başlangıçtaki kusurlu oranı",
      options: ["%10", "%30"],
      results: [
        "100 düğmenin 17’si uyarı alır. Çerçeve içindeki 8 kusurlu düğme, uyarı alanların yaklaşık %47,1’ini oluşturur.",
        "Bu partide 31 düğme uyarı alır. Bunların 24’ü kusurludur ve uyarı alanlardaki kusur payı yaklaşık %77,4’e çıkar.",
      ],
    },
  );
  add(
    "hipotez-testi-ve-guven-araligi",
    "Hedef sabit, aralık hareketli",
    "Tek bir evren ortalamasından gelen yeni örneklemler için alt ve üst sınırları sırayla aç.",
    [
      [
        "Gerçek ortalamayı sabitle",
        "Sarı düşey çizgi örneklemi üreten modelin ortalamasıdır. Standart hatayı bildiğimiz normal ölçüm modelini kullanıyoruz.",
      ],
      [
        "Yeniden örnekle",
        "Her beyaz nokta yeni bir örneklemin ortalaması. İki yana 1,96 standart hata kadar uzan. Aralık tamamlandığında çizgiye değiyorsa onu kapsayanlar arasında say.",
      ],
      [
        "Kapsamayı yorumla",
        "Aynı yöntemle çok sayıda örneklem alsaydık aralıkların yaklaşık %95’i gerçek ortalamayı kapsardı. Karşılık gelen iki yönlü testin anlamlılık düzeyi %5’tir. Bu on örneğin oranı farklı çıkabilir.",
      ],
    ],
    (p, t) => {
      const critical = p.choice ? 2.576 : 1.96;
      const z = [0.45, -1.05, 1.39, -0.4, 2.16, 0.72, -1.55, -0.21, 0.22, 1.06],
        x = (u) => 390 + 70 * u;
      p.dash(x(0), 49, x(0), 301, sun);
      p.text(400, 25, p.choice ? "%99 güven  ·  α = %1" : "%95 güven  ·  α = %5", 20);
      p.text(53, 162, "5.", 20, sun);
      p.box(81, 151, 635, 22, "#ffd77a13");
      let cover = 0,
        n = 0;
      z.forEach((v, i) => {
        const k = phase(t, i * 0.084, i * 0.084 + 0.19);
        if (!k) return;
        if (k === 1) {
          n++;
          if (Math.abs(v) <= critical) cover++;
        }
        const y = 66 + i * 24,
          col = k < 1 ? faint : Math.abs(v) <= critical ? sea : red,
          L = x(v - critical * k),
          R = x(v + critical * k);
        p.line(L, y, R, y, col, 3);
        p.line(L, y - 5, L, y + 5, col, 2);
        p.line(R, y - 5, R, y + 5, col, 2);
        p.dot(x(v), y, 4.5, white);
      });
      p.text(
        400,
        349,
        n
          ? "Tamamlananlarda ortalamayı kapsayan   " + cover + " / " + n
          : "Sarı çizgi • modelin gerçek ortalaması",
        21,
      );
    },
    {
      label: "Aralığın güven düzeyi",
      options: ["%95", "%99"],
      results: [
        "Gösterilen on örnekten dokuzunda ±1,96 standart hatalık tamamlanmış aralık gerçek ortalamayı kapsar.",
        "Aynı merkezler çevresinde ±2,576 standart hatalık daha geniş aralıklar kurulur. Bu on örneğin tamamı gerçek ortalamayı kapsar.",
      ],
      captions: [
        null,
        [
          "Her noktanın yatay konumu aynı örnek ortalamasını gösterir.",
          "Aralıklar her iki yönde 2,576 standart hata uzanıyor. Bu modelde iki yönlü testin anlamlılık düzeyi %1. Beşinci aralığın sol ucunu izle.",
          "Aynı merkezler çevresinde ±2,576 standart hatalık daha geniş aralıklar kurulur. Bu on örneğin tamamı gerçek ortalamayı kapsar.",
        ],
      ],
    },
  );
  const normalQuantiles = seq(121).map((i) => {
    const u = (i + 0.5) / 121;
    let a = -4,
      b = 4;
    for (let j = 0; j < 16; j++) {
      const z = (a + b) / 2;
      const v = Math.abs(z),
        h = 1 / (1 + 0.2316419 * v),
        tail =
          (Math.exp((-v * v) / 2) / Math.sqrt(tau)) *
          h *
          (0.31938153 + h * (-0.356563782 + h * (1.781477937 + h * (-1.821255978 + h * 1.330274429))));
      const cdf = z > 0 ? 1 - tail : tail;
      if (cdf < u) a = z;
      else b = z;
    }
    return (a + b) / 2;
  });
  add(
    "normal-dagilim",
    "Dağılımı iki cetvel arasında taşı",
    "Aynı ölçümleri önce milimetre, sonra standart sapma birimleriyle göster. Bir ölçümün sırası değişiyor mu?",
    [
      [
        "Ölçü cetvelini yerleştir",
        "Her boncuk tek bir ölçümü temsil ediyor. Orta çizgide 50 mm, iki yanda ortalamadan 5 mm uzaklıktaki değerler var.",
      ],
      [
        "Önce merkezi çıkar",
        "Aralık içindeki turkuaz boncukları gözden ayırma. Üstte milimetre değerleri, altta ortalamaya uzaklığın kaç standart sapma ettiği yazıyor.",
      ],
      [
        "Standart sapmaya böl",
        "45, 50 ve 55 mm sırasıyla −1, 0 ve +1 standart puana karşılık gelir. Ölçek değişir, iki çizgi arasındaki gözlemler aynı kalır.",
      ],
    ],
    (p, t) => {
      const k = smooth(t),
        mean = mix(375, 420, k),
        unit = mix(p.choice ? 130 : 88, 65, k);
      const bins = new Map();
      for (const i of seq(121)) {
        const z = normalQuantiles[i],
          bin = Math.round(z * 5.5),
          count = bins.get(bin) || 0;
        bins.set(bin, count + 1);
        const x = mean + (unit * bin) / 5.5,
          y = 259 - count * 10;
        p.dot(x, y, 4.4, Math.abs(z) <= 1 ? sea : sky);
      }
      for (const z of [-1, 0, 1]) {
        const x = mean + unit * z;
        p.dash(x, 107, x, 273, z ? sun : faint);
        p.text(x, 76, 50 + (p.choice ? 8 : 5) * z + " mm", 17, z ? sun : white);
        p.text(x, 292, z === 1 ? "+1" : String(z), 20, z ? sun : white);
        p.line(x, 87, x, 101, z ? sun : faint, 2);
      }
      p.text(
        400,
        351,
        p.choice ? "Standart puan z = (x − 50) / 8"
            : "Standart puan z = (x − 50) / 5",
        22,
      );
    },
    {
      label: "Ölçümlerin standart sapması",
      options: ["5 mm", "8 mm"],
      results: [
        "45 ile 55 mm arasındaki turkuaz noktalar standartlaştırıldığında −1 ile +1 arasına düşer.",
        "Fiziksel dağılım genişler ve turkuaz aralık 42–58 mm olur. Kendi standart sapmasıyla bölünce yine −1 ile +1 arasına yerleşir.",
      ],
      captions: [
        null,
        [
          "Merkez 50 mm’dir. Bir standart sapmalık uzaklık bu kez 8 mm’dir.",
          "42 ile 58 mm arasındaki noktaların standartlaştırma boyunca rengini izle.",
          "Fiziksel dağılım genişler ve turkuaz aralık 42–58 mm olur. Kendi standart sapmasıyla bölünce yine −1 ile +1 arasına yerleşir.",
        ],
      ],
    },
  );
  add(
    "rastgele-yuruyus",
    "Aynı yere çıkan yolları tek tek say",
    "Her adımda bağımsız bir yazı tura at. Yazı gelirse bir sağa, tura gelirse bir sola git. Aşağı doğru her sıra bir adımı, her daire o konuma çıkan yol sayısını gösteriyor.",
    [
      ["İkiye ayrıl", "İlk adımda ortadaki sütun boş kalır. İkinci adımda aynı sütuna iki farklı yönden ulaşabilirsin."],
      ["Komşuları topla", "Bir konuma gelen iki kolu geriye doğru izle. Her komşuya giden yolların hepsi buraya birer adım uzatılabilir."],
      ["Dönüşleri say", "Son sırada ortada biten altı yolun kaçı daha önce de sıfıra uğramıştı? İkinci sıranın ortasından başlayan kolları izle."],
    ],
    (p, t) => {
      const n = p.choice ? 3 : 4;
      const X = k => 400 + 80 * k, Y = i => 60 + 57 * i;
      const u = t * n, done = Math.floor(u);
      p.box(376, 36, 48, 291, "#ffd77a10", null, 14);
      p.dash(400, 45, 400, 323, sun);
      p.text(31, 30, "Adım  " + done + " / " + n, 22, white, "left");
      p.text(768, 30, "Yol sayısı  " + 2 ** done, 22, sea, "right");
      const rows = [[1]];
      for (const i of seq(n)) {
        const k = phase(u, i, i + 1);
        const next = Array(i + 2).fill(0);
        rows[i].forEach((count, j) => {
          const pos = 2 * j - i;
          for (const d of [-1, 1]) {
            next[j + (d + 1) / 2] += count;
            const x = X(pos), y = Y(i);
            p.line(x, y, X(pos + d), Y(i + 1), dim, 1.6);
            if (!k) continue;
            const a = mix(x, X(pos + d), k), b = mix(y, Y(i + 1), k);
            const color = d === 1 ? sea : sky;
            p.line(x, y, a, b, color, 2 + count * 1.3);
            if (k < 1) {
              p.glow(a, b, 8, color);
              for (const q of seq(count)) p.dot(a + 7 * (q - (count - 1) / 2), b, 3.5, white);
            }
          }
        });
        rows.push(next);
      }
      rows.slice(0, done + 1).forEach((row, i) => row.forEach((v, j) => {
        const pos = 2 * j - i, x = X(pos), y = Y(i);
        const c = pos ? (i === done ? white : faint) : sun;
        p.dot(x, y, 16 + v / 2, deep, c, 2.5);
        p.text(x, y, v, 21, c);
      }));
      for (const k of seq(2 * n + 1).map(j => j - n))
        p.text(X(k), 319, k > 0 ? "+" + k : k, 19, k === 0 ? sun : faint);
      p.text(400, 366, done ? "Sıfırda biten yollar   " + (rows[done][done / 2] || 0) + " / " + 2 ** done : "Başlangıç konumu   0", 24, sun);
    },
    {
      label: "Gözlem ufku",
      options: ["Dört adım", "Üç adım"],
      results: [
        "Dört adımda sıfırda biten 6 yol var. Bunların 4’ü ikinci adımda da sıfıra uğradı. Yalnızca 2 yol ilk kez dördüncü adımda geri döndü.",
        "Üç adımın sonunda 8 yolun hiçbiri sıfırda bitmedi. İkinci adımda sıfıra uğrayan yollar bile üçüncü adımda oradan ayrıldı.",
      ],
      captions: [null, [
        "İlk adımda bir birim sağa ya da sola git. İkinci adımda sıfıra dönmek için hangi yönü seçmen gerekir?",
        "İkinci adımda sıfırda buluşan iki yolu izle. Üçüncü adımda her biri iki kola ayrılıyor.",
        "Son satırda numarası çift olan bir konum bulabildin mi? Sıfırda bitmek için aynı sayıda sağ ve sol adım gerekir.",
      ]],
    },
  );
  add(
    "regresyon-ve-korelasyon",
    "Bir kare büyürken toplam küçülür mü?",
    "Sarı doğruyu altı noktanın ağırlık merkezi çevresinde döndür. Düşey farkları karelerin kenarı olarak kullanıyoruz. Sağdaki iki sayaçtan hangisi en küçük kareler yönteminin kararını belirler?",
    [
      ["Ortalamadan başla", "Yatay çizginin yüksekliği altı ölçümün ortalaması. Düşey kenarı kısa bir karenin alana katkısı ne kadar?"],
      ["Tek noktayı izle", "Sağ uçtaki halkalı noktaya bak. Sarı doğru noktaya yaklaşıp onu geçtiğinde karesine ne oluyor?"],
      ["Alanları topla", "Bu konumda toplam alan en küçük. Sarı doğru son noktayı geçerken onun karesinin önce kaybolup sonra yeniden belirdiğini görebildin mi?"],
    ],
    (p, t) => {
      const ys = [1, 1.1, 2.6, 2.2, 3.8, p.choice ? 0.6 : 3.6];
      const mean = ys.reduce((s, y) => s + y, 0) / 6;
      const slope = ys.reduce((s, y, i) => s + (i - 2.5) * y, 0) * t / 17.5;
      const X = x => 38 + 87 * x, Y = y => 301 - 45 * y;
      const fit = x => mean + slope * (x - 2.5);
      for (const j of seq(6)) {
        p.line(36, Y(j), 536, Y(j), dim, 1);
        p.text(19, Y(j), j, 17, faint);
      }
      const sq = ys.map((y, i) => (y - fit(i)) ** 2);
      ys.forEach((y, i) => {
        const h = Math.sqrt(sq[i]) * 45, top = Y(Math.max(y, fit(i)));
        const c = i === 5 ? sun : y > fit(i) ? sea : sky;
        p.box(X(i), top, h, h, c + "38", c, 0);
        p.box(X(i) - 2, top, 4, h, c, null, 0);
        p.dot(X(i), Y(y), 6, white);
        p.text(X(i), 323, i, 19, faint);
      });
      p.line(X(-0.18), Y(fit(-0.18)), X(5.55), Y(fit(5.55)), sun, 3);
      p.dot(X(2.5), Y(mean), 7, deep, sun, 3);
      p.dot(X(5), Y(ys[5]), 12, null, sun, 2.5);
      p.text(37, 36, "Son ölçüm   " + fmt(ys[5]), 22, white, "left");
      p.text(505, 36, "Eğim   " + fmt(slope, 3), 22, sea, "right");
      for (const i of [0, 1]) {
        const top = 58 + 142 * i, c = i ? white : sun;
        p.box(555, top, 222, 124, deep, dim, 16);
        p.text(666, top + 26, i ? "Toplam alan" : "Son kare", 21, c);
        p.text(666, top + 65, fmt(i ? sq.reduce((a, b) => a + b) : sq[5], 2), 29, c);
        let x = 573;
        p.box(x, top + 93, 186, 12, stone);
        for (const j of i ? seq(6) : [5]) {
          const w = 186 * sq[j] / 8;
          p.box(x, top + 93, w, 12, j === 5 ? sun : ys[j] > fit(j) ? sea : sky, null, 0);
          x += w;
        }
      }
      p.text(400, 366, "Başlangıçtaki toplam   " + fmt(ys.reduce((s, y) => s + (y - mean) ** 2, 0), 2), 22, faint);
    },
    {
      label: "Son gözlemin yüksekliği",
      options: ["Gözlenen değer 3,6", "Gözlenen değer 0,6"],
      results: [
        "Eğim 0,591’e çıktı. Sağdaki kare önce sıfıra kadar küçüldü, sonra 0,07’ye büyüdü. O sırada toplam alan azalmayı sürdürerek 1,01’e indi.",
        "Eğim 0,163’e çıktı. Son kare 1,65’ten 2,86’ya büyüdü. Öteki beş karedeki toplam azalma daha büyük olduğu için tüm alan 7,33’ten 6,86’ya indi.",
      ],
      captions: [null, [
        "Son noktayı 0,6’ya indirdik. Yatay başlangıç doğrusu da aşağı kaydı. Bunun ortalamayla nasıl bir ilişkisi var?",
        "Doğru yukarı dönerken son karenin alanını ve bütün karelerin toplamını aynı anda izle.",
        "En iyi doğrunun son noktaya göre yanılgısı başlangıçtakinden büyük. Öbür noktaların kareleri bu artışı nasıl karşılamış olabilir?",
      ]],
    },
  );
  add(
    "veri-ve-ornekleme",
    "Gölün neresine kepçe indirdin?",
    "Kırk ölçüm noktasından onuna uğrayacaksın. Her yeni sıcaklık okumasının, o ana kadarki ortalamayı göl ortalamasına yaklaştırıp yaklaştırmadığını izle.",
    [
      [
        "Evreni tanı",
        "Göl yüzeyini eşit alanlı kırk parçaya ayır. Üst sıradaki sığ kıyı daha sıcak. Gölün tamamını temsil eden ortalamada her parçanın ağırlığı eşit.",
      ],
      [
        "Ölçüm yolunu seç",
        "Altın çemberin işaretlediği sıcaklıkları topla ve ölçüm sayısına böl. Alttaki işaretin yeri bu ortalamayı gösterir.",
      ],
      [
        "Ortalama farkını oku",
        "Her iki yolda da on ölçüm var. Dört sırayı gezen örneklem gölün ortalamasına daha yakın. Sığ kıyıdaki on ölçümün yanına aynı kıyıdan on tane daha eklesen fark kapanır mı?",
      ],
    ],
    (p, t) => {
      const row = i => p.choice ? i%4 : 0;
      const X = i => 84 + i*70, Y = j => 65 + j*49;
      const temp = (i,j) => 22 - 1.9*j + ((i+2*j)%3)*0.3;
      const u = 9*t, stop = Math.floor(u), next = Math.min(9,stop+1);
      let pop = 0, sum = 0;
      for (const i of seq(10)) {
        if (i<=stop) sum += temp(i,row(i));
        for (const j of seq(4)) {
          const v = temp(i,j), picked = i<=stop && row(i)===j;
          pop += v;
          p.box(X(i)-30,Y(j)-20,60,40,["#946654","#546F72","#426679","#345171"][j],picked ? sun : null,7);
          if (picked) p.text(X(i),Y(j),fmt(v),18,white);
        }
      }
      const x = mix(X(stop),X(next),u-stop);
      const y = mix(Y(row(stop)),Y(row(next)),smooth(u-stop));
      p.dot(x,y,26,null,sun,3);
      const gauge = v => 80 + 90*(v-16);
      p.line(80,284,710,284,dim,3);
      for (let k=16; k<=23; k++) {
        p.line(gauge(k),278,gauge(k),290,faint,2);
        p.text(gauge(k),310,k+"°",17,faint);
      }
      const ref = gauge(pop/40), avg = gauge(sum/(stop+1));
      p.line(ref,263,ref,294,white,3);
      p.line(ref,284,avg,284,sun,4);
      p.dot(avg,284,7,sun);
      p.text(210,358,"Örnek  " + fmt(sum/(stop+1)) + " °C",22,sun);
      p.text(579,358,"Göl  " + fmt(pop/40) + " °C",22,white);
    },
    {
      label: "Ölçüm yolu",
      options: ["Sığ kıyı", "Göl boyunca"],
      results: [
        "On kıyı ölçümünün ortalaması 22,3 °C’dir. Ölçümler sıcak sırada toplandığı için örnek, göl ortalaması olan 19,4 °C’nin üzerinde kalır.",
        "On ölçüm dört sıraya yayılınca ortalama 19,8 °C olur. Bu örnek gölün 19,4 °C’lik ortalamasına daha yakındır.",
      ],
    },
  );
  add(
    "kombinatorik-ve-sayma",
    "Bir selam, iki kayıt",
    "Altı ya da beş kişinin her biri ötekilerle bir kez tokalaşıyor. Solda her tokalaşmaya bir çizgi çek. Sağda iki kişinin de defterine birer işaret koy.",
    [
      ["İki kutuyu bul", "A ile B arasındaki çizgi tamamlanınca hem A satırına hem B satırına birer nokta konuyor. Bu iki kayıt arasında nasıl bir simetri var?"],
      ["Yarısını ayır", "Sıra B’ye geldiğinde A ile çoktan tokalaştı. B satırında önceden dolmuş kutuyu izle. B kaç yeni bağ kuracak?"],
      ["Çiftleri say", "Tablodaki köşegen boş kalır. Üstündeki ve altındaki noktaları eşleştir. Her çifti tek kez saymak için hangi yarıyı seçerdin?"],
    ],
    (p, t) => {
      const n = p.choice ? 5 : 6;
      const total = n * (n - 1) / 2, u = t * total;
      const name = i => "ABCDEF"[i], cols = [sea, sky, sun, red, pink];
      const nodes = seq(n).map(i => [206 + 137 * Math.sin(tau * i / n), 190 - 121 * Math.cos(tau * i / n)]);
      const grid = i => 590 + (i - (n - 1) / 2) * 42;
      const row = i => grid(i) - 390;
      p.text(203, 25, "Tokalaşma   " + Math.floor(u), 23, sea);
      p.text(590, 25, "Kayıt   " + 2 * Math.floor(u), 23, white);
      for (const i of seq(n)) {
        p.text(grid(i), row(0) - 34, name(i), 19, faint);
        p.text(grid(0) - 34, row(i), name(i), 19, faint);
        for (const j of seq(n)) {
          const x = grid(j), y = row(i);
          p.box(x - 18, y - 18, 36, 36, i === j ? dim : deep, null, 6);
          if (i === j) p.line(x - 7, y - 7, x + 7, y + 7, faint, 2);
        }
      }
      let count = 0, active = [];
      for (const i of seq(n)) for (let j = i + 1; j < n; j++) {
        const k = phase(u, count, count + 1), c = cols[i];
        count++;
        if (!k) continue;
        const [x, y] = nodes[i], [X, Y] = nodes[j];
        const a = mix(x, X, k), b = mix(y, Y, k);
        p.line(x, y, a, b, c, k < 1 ? 5 : 3);
        if (k < 1) {
          active = [i, j];
          p.glow(a, b, 8, c);
          for (const [s, r] of [[i, j], [j, i]]) p.box(grid(s) - 18, row(r) - 18, 36, 36, null, c, 6);
        } else {
          p.dot(grid(j), row(i), 10, c);
          p.dot(grid(i), row(j), 9, null, c, 3);
        }
      }
      nodes.forEach(([x, y], i) => {
        p.dot(x, y, 18, deep, active.includes(i) ? sun : faint, 2.5);
        p.text(x, y, name(i), 21);
      });
      p.text(400, 365, "Dolu nokta   " + Math.floor(u) + "      Halka   " + Math.floor(u), 22, sun);
    },
    {
      label: "Kümedeki kişi sayısı",
      options: ["Altı kişi", "Beş kişi"],
      results: [
        "Her satırda beş kayıt var. Altı satırdaki 30 kayıt birbirinin aynası olan 15 çifte ayrılıyor. Böylece 15 tokalaşma sayıyoruz.",
        "Beş kişi dörder kayıt tuttu. 20 kayıt, 10 farklı tokalaşmaya ait. Altıncı kişiyi çıkarınca onun beş bağı da silindi.",
      ],
      captions: [null, [
        "A diğer dört kişiyle tokalaşırken her karşılaşma için biri dolu, biri halka biçiminde iki işaret beliriyor.",
        "B ikinci sırada. A ile tokalaştığına göre kaç yeni işaret ekleyebilir? İlk iki satırın üst üçgendeki dolu noktalarını say.",
        "Bir satır seçip işaretlerini say. Beş satırdaki işaretlerin yarısı neden üst üçgende kalıyor?",
      ]],
    },
  );
  add(
    "pascal-ucgeni",
    "Bir hücreye kaç yol var?",
    "Tepeden başla ve dört adımda sarı hedefe in. Son adımdan hemen önce hangi düğümde bulunduğuna bak. Sağdaki iki gruptan hangisine bir yol daha eklenecek?",
    [
      [
        "Zirveden başla",
        "Tepeyi sıfırıncı sıra say. Dördüncü sıranın ortasına ulaşmak için iki kez sağa, iki kez sola gitmen gerekiyor.",
      ],
      [
        "Son adımı ayır",
        "Mavi yollar hedefe sol üstten, turkuaz yollar sağ üstten giriyor. Rengi belirlemek için yalnızca son adıma bak.",
      ],
      [
        "Katsayıyı gör",
        "Soldan üç, sağdan üç yol geliyor. Altı yolun her birini yalnız bir kez saydın. Pascal üçgeninde 3 + 3 = 6 toplamının geometrik anlamı bu.",
      ],
    ],
    (p, t) => {
      const rights = p.choice ? 1 : 2;
      const xy = (step, r) => [295 + 53*(2*r-step), 63 + 62*step];
      const masks = seq(16).filter(n => seq(4).reduce((s,i) => s+((n >> i)&1),0) === rights);
      for (const j of seq(5)) {
        for (const i of seq(j+1)) {
          const a = xy(j,i);
          if (j<4) {
            p.line(...a,...xy(j+1,i),dim,2);
            p.line(...a,...xy(j+1,i+1),dim,2);
          }
          p.dot(...a,5,faint);
        }
      }
      p.dot(...xy(4,rights),14,null,sun,3);
      const count = [0,0];
      const clock = masks.length * t;
      masks.forEach((mask,j) => {
        const u = phase(clock,j,j+1);
        if (!u) return;
        const side = mask & 8 ? 0 : 1, color = side ? sea : sky;
        let r=0;
        for (const step of seq(4)) {
          const f = phase(u*4,step,step+1);
          const a = xy(step,r);
          r += (mask >> step)&1;
          const b = xy(step+1,r);
          if (f) {
            const x = mix(a[0],b[0],f), y = mix(a[1],b[1],f);
            p.line(...a,x,y,color,u<1 ? 5 : 2);
            if (u < 1 && 4 * u <= step + 1) p.dot(x, y, 10, sun, white, 2);
          }
        }
        if (u===1) count[side]++;
      });
      // Her rota ayrı bir iz bırakır. Ortak kenarlar üst üste gelse de sayım görünür kalır.
      count.forEach((n,side) => {
        const y = 115 + 126*side, color = side ? sea : sky;
        p.text(646,y-34,(side ? "Sağ üstten  " : "Sol üstten  ") + n,21,color);
        for (let j=0;j<n;j++) p.dot(585+61*j,y+13,12,color,white);
      });
      p.text(400,365,t===1 ? count[0]+" + "+count[1]+" = "+masks.length+" yol" :
        "Tamamlanan yol  " + Math.floor(clock),23,white);
    },
    {
      label: "Dört kararda sağa dönüş",
      options: ["İki kez", "Bir kez"],
      results: [
        "İki sağ dönüşün sırası altı farklı biçimde seçilir. Altı yol dördüncü sıranın orta düğümüne ulaşır.",
        "Hedefe sol üstten bir, sağ üstten üç yol girer. Tek sağ adımın yerini dört farklı biçimde seçebilirsin.",
      ],
      captions: [
        null,
        [
          "Sarı hedef dördüncü sırada, tam bir sağ dönüş uzaklıktadır.",
          "Tek sağ adımı sona bırakırsan hedefe sol üstten girersin. Daha önce sağa gidersen son adımın sol alta olur.",
          "Hedefe sol üstten bir, sağ üstten üç yol girer. Tek sağ adımın yerini dört farklı biçimde seçebilirsin.",
        ],
      ],
    },
  );
  add(
    "cizge-teorisi",
    "Kalemi kaldırmadan köprüleri geç",
    "Dört adayı bağlayan açık köprülerin her birini bir kez kullanan yolu izle.",
    [
      [
        "Adaların derecesini say",
        "A ve C adalarında üçer köprü ucu, B ve D adalarında ikişer uç var. Bağlı çizgede tam iki düğüm tek derecelidir.",
      ],
      [
        "Girişle çıkışı eşle",
        "Bir adaya girip oradan çıkınca o adadaki iki köprü ucunu kullanırsın. Kenardaki sayıların her geçişte nasıl azaldığını izle. Son köprüye gelmeden hangi iki adada birer uç kalıyor?",
      ],
      [
        "Uçları kontrol et",
        "A’dan başlayıp C’de biten tur beş köprüyü birer kez geçer. Açık Euler yolunun iki ucu tek dereceli düğümlerdir.",
      ],
    ],
    (p, t) => {
      const pts = [
          [216, 179],
          [398, 68],
          [581, 181],
          [398, 271],
        ],
        edges = [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 0],
          [0, 2],
        ],
        k = t * (p.choice ? 4 : 5);
      if (p.choice) edges.pop();
      p.box(66, 49, 669, 253, water, null, 22);
      edges.forEach(([i, j], r) => {
        const a = pts[i],
          b = pts[j],
          f = phase(k, r, r + 1);
        p.line(...a, ...b, stone, 12);
        if (f) p.line(...a, mix(a[0], b[0], f), mix(a[1], b[1], f), sun, 5);
      });
      pts.forEach(([x, y], i) => {
        p.ellipse(x, y, 29, 18, deep, sea, 2);
        p.text(x, y, ["A", "B", "C", "D"][i], 17);
      });
      const remaining = pts.map((_, i) => edges.slice(Math.floor(k)).filter(e => e.includes(i)).length);
      p.text(400, 24, "Kullanılmamış köprü uçları", 19);
      pts.forEach(([x,y],i) => {
        const X = x + [ -64, 63, 64, 63 ][i];
        p.dot(X, y, 17, deep, remaining[i] % 2 ? sun : faint);
        p.text(X, y, remaining[i], 19, remaining[i] % 2 ? sun : white);
      });
      const idx = Math.min(edges.length - 1, Math.floor(k)),
        a = pts[edges[idx][0]],
        b = pts[edges[idx][1]],
        f = k - idx;
      p.dot(mix(a[0], b[0], f), mix(a[1], b[1], f) - 16, 6, red);
      p.text(400, 348, "Geçilen köprü  " + Math.floor(k) + " / " + edges.length + "     ·     " + ["A", ...edges.slice(0, Math.floor(k)).map(e => "ABCD"[e[1]])].join(" → "), 22);
    },
    {
      label: "A ile C arasındaki köprü",
      options: ["Köprü açık", "Köprü kapalı"],
      results: [
        "Beş köprü birer kez geçilir. İki tek dereceli düğüm olduğu için yol A’da başlayıp C’de biter.",
        "Köşegen çıkarılınca her düğümün derecesi ikidir. Dört köprüyü birer kez geçen tur A’da kapanır.",
      ],
      captions: [
        null,
        [
          "A ve C arasında doğrudan geçiş bulunmadığı için dört kıyı bir halka oluşturur.",
          "A’dan dış kenarları sırayla geçerek ilerle.",
          "Köşegen çıkarılınca her düğümün derecesi ikidir. Dört köprüyü birer kez geçen tur A’da kapanır.",
        ],
      ],
    },
  );
  publish();
})();
