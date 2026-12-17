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
      ["Sıraları ayırt et", "Sarı noktaların yeri değişirse şerit de değişir. Sol başında mavi kare olan şeritlerin ilk atışı tura. İlk grupta hangi şeritlerde iki sarı nokta var?"],
      ["İlk atışı değiştir", "Kesikli çizgi iki grubu ayırıyor. Tura ile başlayan bir şeridin yalnız ilk işaretini yazıya çevir. Yeni şerit hangi sütuna gider?"],
      ["Payı ve paydayı say", "İki yazı sütunundaki şerit sayısını toplam şerit sayısına böl. Üç atışa geçtiğinde pay ve payda nasıl değişiyor?"],
    ],
    (p, t) => {
      const n = p.choice ? 3 : 4, total = 2 ** n;
      const filled = Array(n + 1).fill(0), landed = filled.slice();
      const X = i => 400 + (i - n / 2) * 135;
      p.text(38, 30, "● Yazı", 22, sun, "left");
      p.text(150, 30, "■ Tura", 22, sky, "left");
      p.text(764, 30, total + " olası sıra", 22, white, "right");
      p.box(X(2) - 61, 138, 122, 197, "#ffd77a10", "#ffd77a61", 12);
      // Her sıranın ilk atışı değiştiğinde tam bir sütun sağa geçer.
      const leadingTails = n === 4 ? 3 : 1;
      const gate = 279 - (leadingTails - .5)*25;
      p.dash(X(2) - 57, gate, X(2) + 57, gate, sun);
      p.text(410, 28, t < .5 ? "İlk atış tura" : t < 1 ? "İlk atış yazı" : "İki grup birleşti", 22);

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
        bits.forEach((b, j) => {
          const bx = x + gap * (j - (n - 1) / 2);
          if (b) p.dot(bx, y, 6.5, sun);
          else p.box(bx - 6, y - 6, 12, 12, sky, null, 1);
        });
      }
      if ((t >= .47 && t <= .53) || t > .95) {
        const added = landed[2] - leadingTails;
        p.text(400, 109, t <= .53 ? "İki yazı    " + leadingTails + " + ? sıra" :
          "İki yazı    " + leadingTails + " + " + added + " = " + landed[2] + " sıra", 23, sun);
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
        "Mavi kareyle başlayan dört şeridi izle. Hangi şeridin son iki işareti de sarı?",
        "Sarı noktayla başlayan dört şerit şimdi yola çıkıyor. İki yazı sütununa gitmeleri için son iki atışta kaç yazı gelmiş olmalı?",
        "Bir ve iki yazı sütunlarının yüksekliklerini karşılaştır. Her şeritte sarıyla maviyi değiştirirsen bu iki sütun nasıl eşleşir?",
      ]],
    },
  );
  add(
    "bayes-olasilik",
    "Uyarı kutusunda hangi düğmeler var?",
    "Uyarı alanları ayırırken önce kırmızıları, sonra mavileri izle.",
    [
      ["İki şekli ayırt et", "Kırmızı baklavalar kusurlu, mavi daireler sağlam düğmeler. Partideki yüz düğmenin hangileri uyarı kutusuna gidecek?"],
      ["Önce kusurluları ayır", "Denetleyici her on kusurlu düğmeden sekizine uyarı veriyor. Kutuda henüz yalnızca bu düğmeler var. Sırada sağlamlar var."],
      ["Son grubu say", "Her on sağlam düğmeden biri de uyarı alıyor. Kutuda kırmızılarla mavilerden hangisi daha çok? Bu kez saydığın grubun sınırını sarı çizgi gösteriyor."],
    ],
    (p, t) => {
      const bad = p.choice ? 30 : 10, hit = bad * .8, falseAlarm = (100 - bad) / 10;
      const first = smooth(phase(t, .08, .54)), second = smooth(phase(t, .66, .96));
      const count = hit + falseAlarm;
      p.box(445, 70, 323, 230, deep, sun, 12);
      p.text(607, 40, "Uyarı kutusu", 23, sun);
      p.text(215, 40, second === 1 ? "Uyarı almayanlar" : "Denetim sırası", 23);
      p.dash(465, 206, 749, 206, faint);
      p.text(603, 183, "Kusurlu    " + (first === 1 ? hit : "…"), 22, red);
      p.text(603, 273, "Sağlam    " + (second === 1 ? falseAlarm : "…"), 22, sky);
      for (const i of seq(100)) {
        const badButton = i < bad, j = badButton ? i : i - bad;
        const move = badButton ? first : second;
        const flagged = j < (badButton ? hit : falseAlarm);
        const x0 = 59 + (i % 10) * 34, y0 = 80 + Math.floor(i/10) * 23;
        const k = flagged ? move : 0;
        const x = mix(x0, 480 + (j % 9) * 32, k);
        const y = mix(y0, badButton ? 95 + Math.floor(j/9) * 28 : 233, k);
        if (flagged && move > 0 && move < 1) p.dot(x, y, 12, null, sun);
        if (badButton) p.path([[x,y-9],[x+9,y],[x,y+9],[x-9,y]], null, 0, red);
        else p.dot(x,y,7,sky);
        p.dot(x-2.5,y,1.5,deep);
        p.dot(x+2.5,y,1.5,deep);
      }
      const summary = first < 1 ? bad + " kusurlu   ·   " + (100 - bad) + " sağlam"
        : second < 1 ? hit + " / " + bad + " kusurlu uyarı aldı   ·   %80"
        : "Uyarı alanlarda kusur   " + hit + " / " + count + "  ≈  %" + fmt(100*hit/count, 1);
      p.text(400, 349, summary, 24);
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
      p.dash(x(0), 49, x(0), 303, sun);
      p.text(712, 57, "Hedef", 20, sun);
      p.arrow(662, 57, x(0)+7, 57, sun, 2);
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
        if (i === 4) {
          p.dot(L, y, 8, deep, col, 3);
          if (k === 1) {
            p.line(Math.min(L,x(0)), y, Math.max(L,x(0)), y, sun, 4);
            p.dot(L, y, 4, col);
            p.text(199, y, p.choice ? "Hedef içeride" : "Hedef dışarıda", 22, col);
          }
        }
        if (k === 1) {
          p.box(171 + 46*i, 309, 38, 10, col);
          if (Math.abs(v) > critical) p.line(188 + 46*i, 306, 188 + 46*i, 322, deep, 4);
        }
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
        "Noktalar normal dağılımı temsil eden 121 örnek değerdir. Kesikli çizgiler ortalama ile onun iki yanındaki birer standart sapmalık uzaklığı gösterir.",
      ],
      [
        "Önce merkezi çıkar",
        "Mercan renkli okun gösterdiği 55 mm değerinden ortalamayı çıkar. Ölçümün merkezden uzaklığı 5 mm. Sağdaki sarı çizgiye ulaştı mı?",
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
      const sd = p.choice ? 8 : 5;
      const bins = new Map();
      const xAt = z => mean + unit * z;
      const inside = normalQuantiles.filter(z => Math.abs(z) <= 1).length;
      p.text(400, 30, inside + " / 121 boncuk iki çizgi arasında", 23, sea);
      p.box(xAt(-1), 87, 2 * unit, 186, sea + "16", null, 4);
      p.trace(v => {
        const z = (v - .5) * 5.8;
        return [xAt(z), 266 - 105 * Math.exp(-z*z/2)];
      }, 0, 1, sea + "88", 2);
      for (const z of normalQuantiles) {
        const bin = Math.round(z * 5.5), level = bins.get(bin) || 0;
        bins.set(bin, level + 1);
        p.dot(xAt(bin/5.5), 259 - level * 10, 4.4, Math.abs(z) <= 1 ? sea : sky);
      }
      p.line(xAt(-2.8), 271, xAt(2.8), 271, faint, 2);
      for (const z of [-1, 0, 1]) {
        const x = xAt(z), color = z ? sun : white;
        p.dash(x, 102, x, 271, z ? sun : faint);
        p.text(x, 72, 50 + sd * z + " mm", 18, color);
        p.text(x, 297, z === 1 ? "+1" : String(z), 22, color);
        p.line(x, 89, x, 99, color, 2);
      }
      // İzlenen değer aynı kalsın. İki modelde farklı konumlara düşer.
      const z = 5 / sd, point = xAt(z);
      p.arrow(point, 122, point, 145, red, 3);
      p.line(point, 122, 626, 122, red, 2);
      p.text(633, 122, "55 mm", 22, red, "left");
      p.box(155, 326, 490, 52, deep, dim, 12);
      p.text(400, 352, "z = (55 − 50) / " + sd + " = " + fmt(z, 3), 25, red);
    },
    {
      label: "Ölçümlerin standart sapması",
      options: ["5 mm", "8 mm"],
      results: [
        "55 mm sağ sınırda, z = +1. 45 ile 55 mm arasındaki turkuaz noktalar standart puan cetvelinde −1 ile +1 arasında.",
        "55 mm bu kez içeride, z = +0,625. 42 ile 58 mm arasındaki turkuaz noktalar standart puan cetvelinde yine −1 ile +1 arasında.",
      ],
      captions: [
        null,
        [
          "Merkez 50 mm’dir. Bir standart sapmalık uzaklık bu kez 8 mm’dir.",
          "Bu kez 55 mm işareti 50 ile 58 arasına düşüyor. Merkeze uzaklığı, bir standart sapmanın kaçta kaçı?",
          "55 mm bu kez içeride, z = +0,625. 42 ile 58 mm arasındaki turkuaz noktalar standart puan cetvelinde yine −1 ile +1 arasında.",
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
      ["Dönüşleri say", "Pembe izler ilk üç adımda sıfıra uğramadan bir adım uzağa gelen iki yolu gösterir. İkisi de dördüncü adımda sıfıra bağlanır. Diğer dört dönüşün geçmişini bul."],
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
      // Üç adımlık ön eklerden yalnızca ikisi ikinci adımda sıfıra dönmedi.
      if (done >= 2) {
        const returned = done === 2 ? 2 : 2 ** (done-1);
        p.text(33, 104, "En az bir kez", 19, faint, "left");
        p.text(33, 130, "dönen", 19, faint, "left");
        p.text(33, 162, (returned + (done === 4 ? 2 : 0)) + " / " + 2 ** done, 25, sea, "left");
        p.text(767, 104, "İlk kez bu", 19, faint, "right");
        p.text(767, 130, "adımda dönen", 19, faint, "right");
        p.text(767, 162, (done % 2 ? 0 : 2) + " / " + 2 ** done, 25, pink, "right");
      }
      if (u > 2) {
        for (const side of [-1, 1]) {
          const route = [0, side, 2 * side, side, 0];
          for (let i=0; i<n; i++) {
            const progress = phase(u, i, i+1);
            if (!progress) continue;
            const lo = .25, hi = .75;
            const x = f => mix(X(route[i]), X(route[i+1]), f);
            const y = f => mix(Y(i), Y(i+1), f);
            if (progress > lo) p.line(x(lo), y(lo), x(Math.min(progress,hi)), y(Math.min(progress,hi)), pink, 5);
          }
        }
      }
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
        "Pembe izler ikinci adımda uzaklaşıp üçüncüde merkeze yaklaşan iki yolu gösteriyor. En yakın konumlar bile bir birim uzakta. Sıfırda bitmek için aynı sayıda sağ ve sol adım gerekir.",
      ]],
    },
  );
  add(
    "regresyon-ve-korelasyon",
    "Bir kare büyürken toplam küçülür mü?",
    "Sarı doğruyu altı noktanın ağırlık merkezi çevresinde döndür. Düşey farkları karelerin kenarı olarak kullanıyoruz. Beyaz çizgiler sayaçların ilk değerini işaretliyor. Hangisi en küçük kareler yönteminin kararını belirler?",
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
      p.dash(X(0), Y(mean), X(5), Y(mean), faint);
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
      p.dot(X(5), Y(fit(5)), 5, deep, sun, 2);
      if (sq[5] < .001) p.dot(X(5), Y(ys[5]), 19, null, white, 2);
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
        const initial = i ? ys.reduce((a,v) => a+(v-mean)**2, 0) : (ys[5]-mean)**2;
        const startX = 573 + 186*initial/8;
        p.line(startX, top + 88, startX, top + 110, white, 2);
      }
      const base = ys.reduce((s,y) => s + (y-mean)**2, 0);
      p.text(230, 364, "İlk toplam   " + fmt(base,2), 22, faint);
      p.text(576, 364, "Azalma   " + fmt(base - sq.reduce((s,v) => s+v, 0),2), 22, sea);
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
    "Termometreyi nereye indirdin?",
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
        "Her iki yolda da on ölçüm var. Dört sırayı gezen örneklem gölün ortalamasına daha yakın. Yalnız kıyıdaki on ölçümü tekrarlarsan diğer sıraların sıcaklığını öğrenebilir misin?",
      ],
    ],
    (p, t) => {
      const row = i => p.choice ? i%4 : 0;
      const X = i => 84 + i*70, Y = j => 69 + j*49;
      const temp = (i,j) => 22 - 1.9*j + ((i+2*j)%3)*0.3;
      const u = 9*t, stop = Math.floor(u), next = Math.min(9,stop+1);
      let pop = 0, sum = 0;
      p.text(54, 23, "Sığ kıyı", 21, white, "left");
      p.text(742, 23, (stop + 1) + " / 10 ölçüm", 21, sun, "right");
      for (let i = 0; i < 10; i++) p.dot(275 + i*27, 23, 7, i <= stop ? sun : dim);

      for (const i of seq(10)) {
        if (i<=stop) sum += temp(i,row(i));
        for (const j of seq(4)) {
          const v = temp(i,j), picked = i<=stop && row(i)===j;
          pop += v;
          const fill = ["#86513f","#446969","#35566c","#284364"][j];
          p.box(X(i)-30,Y(j)-20,60,40,fill,picked ? sun : null,7);
          if (!picked) {
            for (const d of [-5, 5])
              p.trace(f => [X(i)-16+32*f,Y(j)+d+2*wave(f+1.8*t+i*.3)], 0, 1, white+"38", 1.5, 12);
          }
        }
      }
      const x = mix(X(stop),X(next),u-stop);
      const y = mix(Y(row(stop)),Y(row(next)),smooth(u-stop));
      const path = seq(stop + 1).map(i => [X(i), Y(row(i))]);
      path.push([x, y]);
      p.path(path, deep, 7);
      p.path(path, sun, 3);
      for (let i = 0; i <= stop; i++) {
        const y0 = Y(row(i));
        p.box(X(i)-27,y0-17,54,34,deep,null,6);
        p.text(X(i), y0, fmt(temp(i,row(i))), 20, white);
      }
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
      p.text(210,358,"Örneklem  " + fmt(sum/(stop+1)) + " °C",22,sun);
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
      p.dash(grid(0)-18, row(0)-18, grid(n-1)+18, row(n-1)+18, faint);
      let count = 0, active = [], pair = null;
      const totals = Array(n).fill(0);
      for (const i of seq(n)) for (let j = i + 1; j < n; j++) {
        const k = phase(u, count, count + 1), c = cols[i];
        count++;
        if (!k) continue;
        const [x, y] = nodes[i], [X, Y] = nodes[j];
        pair = [i,j];
        if (k === 1) {
          totals[i]++;
          totals[j]++;
        }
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
      if (pair) {
        const [i,j] = pair;
        p.line(grid(j), row(i), grid(i), row(j), white + "88", 2);
        for (const [a,b] of [[i,j],[j,i]]) p.dot(grid(a), row(b), 15, null, white, 2);
        p.text(406, 191, name(i) + "–" + name(j), 23, white);
      }
      totals.forEach((value,i) => {
        p.text(749, row(i), value, 21, value === n-1 ? sea : faint);
      });
      nodes.forEach(([x, y], i) => {
        p.dot(x, y, 18, deep, active.includes(i) ? sun : faint, 2.5);
        p.text(x, y, name(i), 21);
      });
      p.text(400, 366, "Dolu nokta   " + Math.floor(u) + "      Halka   " + Math.floor(u) +
        "      B satırı   " + totals[1] + " / " + (n-1), 22, sun);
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
