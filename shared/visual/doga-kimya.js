/* Tanecik düzeninden ölçülebilir sonuca giden kimya sahneleri. */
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
  function bead(p, x, y, r, col, label) {
    p.dot(x, y, r, col);
    if (label) p.text(x, y, label, r, col === stone ? white : deep);
  }
  add(
    "asit-baz-titrasyonu",
    "Son damlanın hesabı",
    "Bir güçlü asidin karşısına eşdeğer baz birimleri koy. Renkli simgeler, karışımın içindeki fazlayı gösterir.",
    [
      [
        "Başlangıçtaki fazlayı say",
        "Kapta sekiz asit eşdeğeri var. Çözeltinin tamamını temsil eden her mercan halka, nötrleşebilecek bir eşdeğeri gösterir.",
      ],
      [
        "Eşleri izle",
        "Baz eklendikçe eşleşen simgeler su damlasına dönüşür. Yedinci eşten sonra hâlâ bir asit eşdeğeri vardır.",
      ],
      [
        "Eşdeğerliği geç",
        "Sekizinci eşte iki reaktif de tükenir. Dokuzuncu eşdeğerden itibaren kapta baz fazlası görülür.",
      ],
    ],
    (p, t) => {
      const dose = 10 * t;
      p.tank(85, 90, 610, 212, 0.8);
      for (const i of seq(10)) {
        const x = 135 + i * 56,
          a = phase(dose, i, i + 1);
        if (i < 8) {
          if (a < 1) bead(p, x, 232, 17, red, "+");
          else p.molecule(x, 233, -Math.PI / 2, 0.78);
        }
        if ((a > 0 && a < 1) || (i >= 8 && a >= 1)) bead(p, x, mix(75, 226, a), 15, sky, "−");
      }
      p.text(391, 48, "Asit havuzu + damlatılan baz", 24);
      p.text(390, 342, "Eklenen baz   " + fmt(dose) + " eşdeğer", 22, sun);
    },
  );
  // Ekvator kesitinde alan elemanı r dr dθ: 1s için r·exp(−2r/a), 2pₓ için r³·exp(−r/a)·cos²θ.
  // Koordinatları bir kez üretmek sarma sırasında aynı bağımsız örnek sırasını korur.
  const orbitalSamples = [0, 1].map((isP) => {
    const samples = [];
    const random = (i) => {
      const v = Math.sin(i * 78.233 + 5.21) * 43758.545;
      return v - Math.floor(v);
    };
    for (let i = 0; samples.length < 1400; i++) {
      const a = tau * random(6 * i + 1);
      if (isP && random(6 * i + 2) > Math.cos(a) ** 2) continue;
      let logSum = 0;
      for (let j = 0; j < (isP ? 4 : 2); j++) logSum -= Math.log(Math.max(1e-12, random(6 * i + 3 + j)));
      const r = logSum * (isP ? 23 : 11.5),
        x = r * Math.cos(a),
        y = r * Math.sin(a);
      if (Math.abs(x) <= 285 && Math.abs(y) <= 132) samples.push([x, y]);
    }
    return samples;
  });
  add(
    "atom-orbitalleri",
    "Tek noktadan olasılık bulutuna",
    "Aynı orbitalde hazırlanan elektronların konum ölçümlerini üst üste biriktir. Ortadaki kesitte düğümü ara.",
    [
      [
        "Bir ölçüm, bir iz",
        "Her nokta bağımsız bir konum ölçümünü temsil eder. Tek başına bir nokta orbitalin biçimini göstermez.",
      ],
      [
        "Örüntüyü biriktir",
        "Sayı arttıkça s orbitalinde küresel simetri, p orbitalinde iki ayrı lob belirir. Görüntü bir kesitin şematik örneklemidir.",
      ],
      [
        "Düğümü bul",
        "p orbitalinde lobları ayıran düzlemde olasılık yoğunluğu sıfırdır. Düğüm noktacıklar arasındaki rastgele boşluktan farklıdır.",
      ],
    ],
    (p, t) => {
      const dots = orbitalSamples[p.choice];
      const count = 55 + Math.floor(1345 * t);
      for (let i = 0; i < count; i++) {
        const [x, y] = dots[i];
        p.dot(400 + x, 192 + y, 1.8, p.choice ? (x < 0 ? sky : sea) : sky);
      }
      p.dot(400, 192, 4, sun);
      if (p.choice) p.dash(400, 42, 400, 342, faint);
      p.text(400, 357, p.choice ? "2p • düğüm düzleminin kesiti" : "1s • açısal simetri", 22);
    },
    { label: "Orbital", options: ["1s", "2p"] },
  );
  add(
    "cozeltiler-ve-koligatif-ozellikler",
    "Bir çözünen kaç tanecik eder?",
    "Eşit sayıda formül birimi suya girsin. Tam ayrışma varsayımının tanecik hesabını nasıl değiştirdiğini izle.",
    [
      [
        "Eşit miktarla başla",
        "İki kaba da aynı kütlede su ve dörder formül birimi konuyor. Sarı ve mercan renkler çözüneni ayırt eder.",
      ],
      [
        "Tanecikleri ayır",
        "Moleküler çözünen bir arada kalır. İdeal 1:1 tuz modelinde her formül birimi birbirinden ayrılan iki iyon verir.",
      ],
      [
        "Donma farkını oku",
        "Seyreltik ideal modelde donma noktasındaki düşüş tanecik molalitesiyle orantılıdır. Sağ kabın düşüşü bu nedenle iki kattır.",
      ],
    ],
    (p, t) => {
      const spread = 44 * smooth(t);
      [0, 1].forEach((j) => {
        const X = 55 + j * 385;
        p.tank(X, 78, 305, 211, 0.79);
        for (const i of seq(4)) {
          const x = X + 55 + (i % 2) * 122,
            y = 167 + Math.floor(i / 2) * 60;
          if (!j) {
            p.line(x, y, x + 18, y, sun, 6);
            p.dot(x, y, 13, sun);
            p.dot(x + 18, y, 10, red);
          } else {
            p.dot(x + 12 - spread * 0.6, y + spread * 0.25, 12, sun);
            p.dot(x + 25 + spread * 0.55, y - spread * 0.4, 12, red);
          }
        }
        p.text(X + 152, 335, j ? "1:1 tuz • 8 iyon" : "Moleküler • 4 tanecik", 20, j ? red : sun);
      });
    },
  );
  add(
    "denklem-denklestirme",
    "Atomların yerini değiştir",
    "Dört hidrojenle iki oksijenin izini sür. Ürün oluşurken hangi sayımın aynı kaldığını gör.",
    [
      ["Girenleri say", "İki H₂ ve bir O₂ molekülü, toplam dört H ve iki O atomu getirir."],
      [
        "Aynı atomu takip et",
        "Beyaz hidrojen ve mercan oksijen noktalarının her biri yeni bir komşuya doğru ilerler. Hareket, atom sayımını anlatan bir yer değiştirme şemasıdır.",
      ],
      [
        "Katsayıları oku",
        "Son durumda iki H₂O vardır. Alt indisler molekülün kimliğini, baştaki katsayılar ise molekül sayısını gösterir.",
      ],
    ],
    (p, t) => {
      const before = [
          [131, 147],
          [172, 147],
          [131, 239],
          [172, 239],
          [278, 176],
          [278, 215],
        ],
        after = [
          [493, 169],
          [547, 169],
          [605, 237],
          [659, 237],
          [520, 190],
          [632, 258],
        ],
        k = smooth(t);
      const pts = before.map((q, i) => q.map((v, j) => mix(v, after[i][j], k)));
      const bonds =
        k < 0.5
          ? [
              [0, 1],
              [2, 3],
              [4, 5],
            ]
          : [
              [0, 4],
              [1, 4],
              [2, 5],
              [3, 5],
            ];
      for (const [a, b] of bonds) p.line(...pts[a], ...pts[b], dim, 7);
      pts.forEach((q, i) => bead(p, ...q, i < 4 ? 14 : 21, i < 4 ? white : red, i < 4 ? "H" : "O"));
      p.text(410, 65, "2 H₂ + O₂  →  2 H₂O", 29, sun);
      p.text(400, 339, "H  × 4                      O  × 2", 21);
    },
  );
  add(
    "elektrokimya",
    "Pil devresinin iki ayrı yolu",
    "Dış teldeki yükü ve sıvıdaki yük dengesini aynı anda takip et.",
    [
      [
        "İki yarı hücreyi kur",
        "Çinko ve bakır elektrotları ayrı çözeltilerde durur. Tuz köprüsü kaplar arasında iyon geçişi sağlar.",
      ],
      [
        "Elektronu izle",
        "Çinko yükseltgenirken elektronlar dış devrede bakır tarafına gider. Bakır iyonlarının indirgenmesi gelen elektronları tüketir.",
      ],
      [
        "İç yolu tamamla",
        "Anyonlar çinko tarafına, katyonlar bakır tarafına ilerler. Karşılıklı iyon akışı yük birikmesini sınırlar.",
      ],
    ],
    (p, t) => {
      p.tank(60, 159, 260, 144, 0.8);
      p.tank(478, 159, 260, 144, 0.8);
      p.box(145, 104, 24, 171, stone, faint);
      p.box(632, 104, 24, 171, red);
      p.path(
        [
          [157, 102],
          [157, 66],
          [644, 66],
          [644, 104],
        ],
        sun,
        4,
      );
      p.path(
        [
          [259, 235],
          [259, 140],
          [532, 140],
          [532, 235],
        ],
        sky,
        13,
      );
      p.path(
        [
          [259, 235],
          [259, 140],
          [532, 140],
          [532, 235],
        ],
        deep,
        8,
      );
      for (const i of seq(5)) {
        p.dot(158 + 485 * ((t + i / 5) % 1), 66, 6, sun);
      }
      p.arrow(394, 140, 321, 140, red);
      p.arrow(405, 140, 478, 140, sea);
      p.text(345, 110, "−", 24, red);
      p.text(465, 110, "+", 24, sea);
      p.labelPair(190, 335, "Çinko", "yükseltgenme", sky);
      p.labelPair(609, 335, "Bakır", "indirgenme", red);
    },
  );
  add(
    "faz-diyagramlari-ve-hal-degisimleri",
    "Eriyen kristalin içinde",
    "Erime süresince katı bölgenin sınırı çekilirken verilen enerji nereye gider?",
    [
      [
        "Kafesi tanı",
        "Düzenli sıralardaki noktalar denge yerlerinin çevresinde titreşir. Aynı basınçta saf maddenin erime noktasına ulaşıldı.",
      ],
      [
        "Sınırı ilerlet",
        "Sarı sınırın gerisinde tanecikler düzenli konumlarını kaybeder. Katı ve sıvı birlikte bulunur.",
      ],
      [
        "Platoyu açıkla",
        "Erime sürerken eklenen enerji faz değişimine gider. İdeal dengede sıcaklık sabit kalabilir.",
      ],
    ],
    (p, t) => {
      p.tank(77, 65, 645, 214, 0);
      const front = 94 + 606 * t;
      for (const j of seq(4))
        for (const i of seq(13)) {
          let x = 113 + i * 46,
            y = 114 + j * 42;
          const a = phase(front, x - 29, x + 25);
          x += (3 + 13 * a) * Math.sin(t * 12 + i * 2.24 + j * 1.7);
          y += (3 + 14 * a) * Math.cos(t * 10 + i * 3.16 + j * 1.1);
          p.dot(x, y, 9, a > 0.5 ? sky : sea);
        }
      p.dash(front, 72, front, 274, sun);
      p.text(400, 337, "Sabit basınç  ·  erime sıcaklığı", 23, sun);
    },
  );
  add(
    "kimyasal-denge-ve-gibbs-enerjisi",
    "Dengedeki iki yön",
    "Bir toplu sayım aynı görünürken tek tek taneciklerde neler değişebilir?",
    [
      [
        "Başlangıç karışımını gör",
        "Modelde sekiz A ve sekiz B vardır. Sol ve sağ odalar iki kimyasal durumu temsil eder.",
      ],
      [
        "İki geçişi takip et",
        "Bir A sağa geçerken bir B sola ilerler. Bu eşlenmiş olaylar, uzun sürede eşit ortalama akıları görünür kılar.",
      ],
      [
        "Dengeyi yeniden say",
        "Tur sonunda A ve B sayıları başlangıçtaki gibidir. Tanecik kimlikleri değişmiştir. Gerçek dengede anlık sayımlar dalgalanabilir.",
      ],
    ],
    (p, t) => {
      const k = smooth(t);
      [0, 1].forEach((j) => {
        const X = 75 + j * 395;
        p.box(X, 79, 257, 215, deep, j ? red : sea, 32);
        for (const i of seq(7)) p.dot(X + 47 + (i % 3) * 76, 130 + Math.floor(i / 3) * 55, 11, j ? red : sea);
      });
      const x = mix(260, 540, k);
      p.dot(x, 158 - 63 * Math.sin(k * Math.PI), 16, sea, white);
      p.dot(800 - x, 237 + 42 * Math.sin(k * Math.PI), 16, red, white);
      p.text(201, 338, "A ⇌ B", 26, sea);
      p.text(597, 338, "İki yönde eşit ortalama akı", 19, red);
    },
  );
  add(
    "kimyasal-kinetik",
    "Aynı başlangıç, farklı eşik",
    "Bir katalizörün açtığı ikinci yolun enerji profilini izle. Başlangıç ve bitiş yüksekliklerini karşılaştır.",
    [
      [
        "Enerjiyi yükseklik olarak oku",
        "İki yol aynı başlangıç ve ürün durumlarını bağlar. Yatay eksen tepkime ilerleyişini temsil eder.",
      ],
      [
        "Tepeyi aş",
        "Katalizli yolun en yüksek noktası daha aşağıdadır. Bu basit profilde etkinleşme engeli küçülür.",
      ],
      [
        "İki sonu çakıştır",
        "Başlangıç ile bitiş arasındaki enerji farkı değişmez. Katalizör ileri ve geri geçişleri hızlandırabilir.",
      ],
    ],
    (p, t) => {
      const point = (u, h) => [91 + 620 * u, 239 + 44 * u - h * Math.sin(Math.PI * u) ** 2];
      [135, 68].forEach((h, i) => {
        p.trace((u) => point(u, h), 0, 1, i ? sea : sky, 4);
        p.dot(...point(t, h), 11, i ? sea : sky, white);
      });
      p.dash(90, 239, 710, 239);
      p.text(210, 71, "Katalizsiz", 20, sky);
      p.text(560, 128, "Katalizli", 20, sea);
      p.text(402, 344, "Tepkime koordinatı →", 20);
    },
  );
  add(
    "kristal-yapilar",
    "Bir köşedeki atom kime ait?",
    "Sekiz komşu küpün kesiştiği köşeyi uzayda döndür. Hücre başına düşen payı say.",
    [
      [
        "Bir örgü noktası seç",
        "Sarı küre basit kübik bir örgünün düğümünde. Çizgiler bu düğümün çevresindeki birim hücreleri gösterir.",
      ],
      [
        "Komşuları döndür",
        "Bakış yönü değişince düğümün önünde, arkasında, üstünde ve altında sekiz hücre bulunduğu seçilir.",
      ],
      [
        "Hücre başına say",
        "Bir köşe sekiz hücre arasında paylaşılır. Bir küpte sekiz köşe olduğu için basit kübik yapıda hücre başına bir örgü noktası düşer.",
      ],
    ],
    (p, t) => {
      const a = 0.25 + 1.2 * t,
        project = (x, y, z) => [
          400 + 100 * (x * Math.cos(a) - z * Math.sin(a)),
          181 + 67 * y + 36 * (x * Math.sin(a) + z * Math.cos(a)),
        ];
      for (const i of [-1, 0, 1])
        for (const j of [-1, 0, 1]) {
          p.line(...project(-1, i, j), ...project(1, i, j), sky, 2);
          p.line(...project(i, -1, j), ...project(i, 1, j), dim, 2);
          p.line(...project(i, j, -1), ...project(i, j, 1), sea, 2);
        }
      p.glow(400, 181, 17, sun);
      p.text(400, 348, "8 köşe × ⅛ pay = 1", 24);
    },
  );
  add(
    "kromatografi-ve-ayirma-yontemleri",
    "Bir leke, üç yolculuk",
    "Aynı başlangıç çizgisindeki boyaların çözücü cephesine göre aldıkları yolu karşılaştır.",
    [
      [
        "Başlangıç çizgisini işaretle",
        "Üç renk aynı küçük lekeye bırakılır. Uzaklıklar kâğıdın altından değil, bu çizgiden ölçülür.",
      ],
      [
        "Cepheyi izle",
        "Çözücü kâğıtta yükselirken pigmentler farklı hızlarda ilerler. Sabit faza daha çok tutunan pigment geride kalır.",
      ],
      [
        "Göç oranını ölç",
        "Sarı iz cephenin aldığı yolun dörtte üçünü gider. Bu koşullardaki Rf değeri 0,75 olur.",
      ],
    ],
    (p, t) => {
      const h = 32 + 194 * t;
      p.box(209, 45, 380, 268, "#e4dcc1", null, 2);
      p.dash(221, 286, 575, 286, stone);
      p.line(221, 286 - h, 575, 286 - h, water, 3);
      [
        [0.23, pink],
        [0.48, red],
        [0.75, "#b78715"],
      ].forEach(([f, c]) => {
        p.ellipse(395, 286 - h * f, 24 + 8 * t, 7 + 2 * t, c);
      });
      p.text(598, 286 - h, "cephe", 16, sky, "left");
      p.text(400, 350, "Rf = lekenin yolu / cephenin yolu", 22);
    },
  );
  add(
    "mol-ve-stokiyometri",
    "Kaç ürün paketi çıkar?",
    "A ve B taneciklerini A₂B ürününde birleştir. Elinde kalanları ayrı say.",
    [
      ["Stoku say", "Başlangıçta sekiz A ve beş B var. Her ürün iki A ve bir B gerektirir."],
      [
        "Ürünleri oluştur",
        "Aynı renkteki iki küçük noktayı bir büyük noktayla eşleştir. Paket başına tüketim hep aynı kalır.",
      ],
      [
        "Sınırı bul",
        "Dört paket sonunda A tükenir ve bir B artar. Mol ölçeğinde de katsayı oranıyla aynı hesap yapılır.",
      ],
    ],
    (p, t) => {
      for (const i of seq(4)) {
        const k = smooth(phase(4 * t, i, i + 1)),
          X = 154 + i * 158;
        for (const j of [0, 1, 2]) {
          const start = [99 + i * 46 + (j === 1 ? 19 : 0), j === 2 ? 214 : 127],
            end = [X + (j === 0 ? -15 : j === 1 ? 15 : 0), j === 2 ? 252 : 235];
          p.dot(mix(start[0], end[0], k), mix(start[1], end[1], k), j === 2 ? 15 : 10, j === 2 ? sun : sea);
        }
      }
      p.dot(339, 214, 15, sun);
      p.text(400, 57, "2 A + B → A₂B", 29);
      p.text(400, 341, "8 A   ·   5 B   →   4 A₂B + 1 B", 22, sun);
    },
  );
  add(
    "molekul-sekli",
    "Bağ doğrultuları arasında kaç derece var?",
    "Merkez atom etrafındaki bağ doğrultularını tek bakışta karşılaştır.",
    [
      [
        "Merkezi bul",
        "Karbondioksitte iki oksijen karbonun iki yanındadır. Su modelinde ortada oksijen ve çevresinde iki hidrojen bulunur.",
      ],
      ["Açıyı tara", "Yay iki bağ arasını tarar. CO₂ için iki bağ doğrultusu karşıt yönlere uzanır."],
      [
        "Bükülmeyi oku",
        "Su modelinin bağ açısı yaklaşık 104,5° olur. Merkezdeki bağ yapmayan elektron çiftleri molekül geometrisini etkiler.",
      ],
    ],
    (p, t) => {
      const a = ((p.choice ? 104.5 : 180) * Math.PI) / 180,
        init = -Math.PI / 2 - a / 2;
      for (const d of [init, init + a]) {
        const x = 400 + 137 * Math.cos(d),
          y = 227 + 137 * Math.sin(d);
        p.line(400, 227, x, y, faint, 9);
        bead(p, x, y, 25, p.choice ? white : red, p.choice ? "H" : "O");
      }
      bead(p, 400, 227, 31, p.choice ? red : stone, p.choice ? "O" : "C");
      p.arc(400, 227, 64, init, init + a, dim, 2);
      p.arc(400, 227, 64, init, init + a * t, sun, 5);
      const sweep = init + a * t;
      p.line(400, 227, 400 + 72 * Math.cos(sweep), 227 + 72 * Math.sin(sweep), sun, 2);
      p.text(400, 304, "Bağ açısı  " + (p.choice ? "104,5°" : "180°"), 25, white);
      p.text(400, 342, "Sarı yayın taradığı açı  " + fmt((a * t * 180) / Math.PI) + "°", 19, sun);
    },
    { label: "Molekül", options: ["Karbondioksit", "Su"] },
  );
  add(
    "molekul",
    "Bağın iki ucunda titreşim",
    "İki çekirdeğin denge uzaklığının çevresinde nasıl salındığını, enerji kuyusunda eşzamanlı olarak izle.",
    [
      [
        "Dengeyi bul",
        "Enerji kuyusunun en alçak noktası iki çekirdek arasındaki denge uzaklığıdır. Yatay eksen bağ uzunluğudur.",
      ],
      [
        "Sıkıştır ve ger",
        "Kısa tarafta enerji hızla yükselir. Çekirdekler uzaklaştığında kuyunun diğer yamacı daha yumuşak yükselir.",
      ],
      [
        "Dönüşü izle",
        "Üstteki iki atomun ayrılığı ile alttaki işaretin yatay konumu aynı anda değişir. Gösterim potansiyel biçimini örnekler.",
      ],
    ],
    (p, t) => {
      const q = 0.72 + 0.23 * Math.cos(tau * t),
        pot = (x) => 288 - 54 * (1 - Math.exp(-3.2 * (x - 0.72))) ** 2,
        xx = (x) => 150 + 350 * x;
      p.trace((x) => [xx(x), pot(x)], 0.39, 1.55, sky, 4);
      p.dot(xx(q), pot(q), 9, sun);
      p.line(400 - 90 * q, 99, 400 + 90 * q, 99, faint, 8);
      p.dot(400 - 90 * q, 99, 23, sea);
      p.dot(400 + 90 * q, 99, 23, red);
      p.text(400, 348, "Çekirdekler arası uzaklık →", 20);
    },
  );
  add(
    "organik-kimya-ve-izomeri",
    "Dört karbonu yeniden bağla",
    "Dört karbon atomundan hangi iki farklı bağlantı ağını kurabilirsin?",
    [
      [
        "Zinciri izle",
        "Bütanın karbon iskeleti dört düğümlü bir zincirdir. Hidrojenler her karbonun dört bağını tamamlar.",
      ],
      [
        "Bağı değiştir",
        "Uçtaki karbon başka bir karbona bağlanınca dallanmış bir iskelet elde edilir. Geçiş iki çizimi karşılaştırır.",
      ],
      [
        "Komşuları say",
        "İzobütanın ortasında üç karbon komşusu bulunur. İki modelin kapalı formülü C₄H₁₀ olmasına rağmen bağlantıları farklıdır.",
      ],
    ],
    (p, t) => {
      const k = smooth(t),
        a = [
          [165, 228],
          [316, 151],
          [469, 230],
          [624, 152],
        ],
        b = [
          [237, 255],
          [401, 182],
          [564, 254],
          [401, 67],
        ],
        v = a.map((q, i) => q.map((n, j) => mix(n, b[i][j], k)));
      [
        [0, 1],
        [1, 2],
        [k > 0.5 ? 1 : 2, 3],
      ].forEach(([i, j]) => p.line(...v[i], ...v[j], faint, 7));
      v.forEach((q) => bead(p, ...q, 23, sea, "C"));
      p.text(400, 343, k > 0.5 ? "Dallanmış iskelet • C₄H₁₀" : "Düz zincir • C₄H₁₀", 24);
    },
  );
  add(
    "periyodik-tablo",
    "Aynı sırada bir elektron daha",
    "Üçüncü periyottaki üç komşu elementi yan yana kur. Değişen katmanı gözle ayırt et.",
    [
      ["İçteki sayıyı tut", "Sodyum, magnezyum ve alüminyumda ilk iki katmanda toplam on elektron bulunur."],
      [
        "Dış katmanı aç",
        "Animasyon dış katmanı belirginleştirir. Üç elementte sırasıyla bir, iki ve üç değerlik elektronu vardır.",
      ],
      [
        "Tabloya geri dön",
        "Periyot boyunca proton sayısı da birer artar. Halkalar, elektron sayımı için çizilmiş enerji katmanlarıdır.",
      ],
    ],
    (p, t) => {
      [1, 2, 3].forEach((n, j) => {
        const x = 145 + 255 * j,
          y = 182;
        [2, 8, n].forEach((cnt, l) => {
          const r = [26, 48, 77 + 10 * t][l];
          p.ellipse(x, y, r, r, null, dim);
          seq(cnt).forEach((i) => {
            const a = (tau * i) / cnt + t * 0.75 + l * 0.4;
            p.dot(x + r * Math.cos(a), y + r * Math.sin(a), l === 2 ? 7 : 4, l === 2 ? sun : sky);
          });
        });
        p.dot(x, y, 12, red);
        p.labelPair(x, 318, ["Na", "Mg", "Al"][j], "2 · 8 · " + n, sun);
      });
    },
  );
  add(
    "ph-indikator",
    "Bir rengin içinde iki tür",
    "İndikatör dengesinde iki renkli formun payını değiştir ve aradaki karışım rengini oku.",
    [
      [
        "Asit biçimini gör",
        "Göstergenin protonlu biçimi bu şemada mercan rengindedir. Noktalar eşit sayıda gösterge molekülünü temsil eder.",
      ],
      [
        "Orta noktayı yakala",
        "pH, pKa değerine eşitken iki formun derişimleri aynıdır. Gösterge rengi ikisinin katkısını içerir.",
      ],
      [
        "Oranı değiştir",
        "pH bir birim daha artınca baz biçiminin asit biçimine oranı on olur. Renk geçişi bir aralığa yayılır.",
      ],
    ],
    (p, t) => {
      const delta = 4 * t - 2,
        ratio = 10 ** delta,
        f = ratio / (1 + ratio),
        n = Math.round(60 * f);
      p.tank(151, 70, 493, 223, 0.84);
      seq(60).forEach((i) => {
        const order = (i * 17) % 60;
        p.dot(
          180 + (i % 12) * 39 + 3 * wave(t + i * 0.13),
          144 + Math.floor(i / 12) * 28,
          8,
          order < n ? sky : red,
        );
      });
      p.text(400, 340, "pH − pKa = " + fmt(delta) + "     ·     Baz biçimi ≈ %" + fmt(100 * f, 0), 22);
    },
  );
  add(
    "spektroskopi-beer-lambert",
    "Işığın yarısını iki kez almak",
    "Eş kalınlıktaki her tabaka, kendisine ulaşan ışığın aynı kesrini geçirirse çıkışta kaç demet kalır?",
    [
      [
        "Sekiz demet gönder",
        "Sekiz iz aynı şiddetteki ışık dilimlerini canlandırır. İlk tabakaya sekizi birlikte ulaşır.",
      ],
      [
        "Her tabakada yarıla",
        "İlk tabakayı dört, ikinciyi iki demet geçer. Aynı malzeme her seferinde gelen ışığın yarısını tutar.",
      ],
      [
        "Çıkışı say",
        "Üç tabaka sonunda sekiz demetten biri geçer. Bu örnek ideal üstel zayıflamanın ½ × ½ × ½ biçimidir.",
      ],
    ],
    (p, t) => {
      [254, 408, 562].forEach((x) => p.box(x, 69, 43, 236, "#275767", sky));
      for (const i of seq(8)) {
        const end = i % 2 ? 275 : i % 4 ? 429 : i % 8 ? 583 : 736;
        const x = Math.min(end, 70 + 666 * t),
          y = 94 + i * 27;
        p.line(66, y, x, y, i === 0 ? sun : sea, 3);
        p.dot(x, y, 5, i === 0 ? sun : sea);
      }
      p.text(399, 347, "8     →     4     →     2     →     1", 26, sun);
    },
  );
  add(
    "termokimya-ve-hess-yasasi",
    "İki yolun entalpi defteri",
    "Başlangıç ve son durumları ortak iki yolu adımla. Her basamağın katkısı toplama nasıl girer?",
    [
      [
        "Aynı düzeyden başla",
        "İki işaret aynı başlangıç durumunda. Örnekte enerji değişimleri bir mol için çizilmiştir.",
      ],
      [
        "Ara basamağa uğra",
        "Mavi yol önce 30 kJ/mol yükselir, sonra 80 kJ/mol düşer. Sarı yol doğrudan son duruma gider.",
      ],
      [
        "Toplamı karşılaştır",
        "Her iki yolun toplam entalpi değişimi −50 kJ/mol eder. Ara basamaklar, aynı son duruma giden toplamı değiştirmez.",
      ],
    ],
    (p, t) => {
      const h = (u) => (u < 0.5 ? mix(192, 115, 2 * u) : mix(115, 320, 2 * u - 1)),
        x = (u) => 100 + 600 * u;
      p.path(
        [
          [100, 192],
          [400, 115],
          [700, 320],
        ],
        sky,
        4,
      );
      p.line(100, 192, 700, 320, sun, 4);
      p.dot(x(t), h(t), 10, sky, white);
      p.dot(x(t), mix(192, 320, t), 10, sun, white);
      p.text(272, 115, "+30", 22, sky);
      p.text(595, 175, "−80", 22, sky);
      p.text(302, 267, "−50", 22, sun);
      p.text(400, 365, "ΔH  ·  kJ/mol", 20);
    },
  );
  publish();
})();
