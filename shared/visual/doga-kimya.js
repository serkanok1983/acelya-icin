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
      const acid = p.choice ? 5 : 8;
      const dose = 10 * t;
      p.tank(85, 90, 610, 212, 0.8);
      for (const i of seq(10)) {
        const x = 135 + i * 56,
          a = phase(dose, i, i + 1);
        if (i < acid) {
          if (a < 1) bead(p, x, 232, 17, red, "+");
          else p.molecule(x, 233, -Math.PI / 2, 0.78);
        }
        if ((a > 0 && a < 1) || (i >= acid && a >= 1)) bead(p, x, mix(75, 226, a), 15, sky, "−");
      }
      p.text(391, 48, "Asit havuzu + damlatılan baz", 24);
      p.text(390, 342, "Eklenen baz   " + fmt(dose) + " eşdeğer", 22, sun);
    },
    {
      label: "Başlangıçtaki asit miktarı",
      options: ["8 eşdeğer", "5 eşdeğer"],
      results: [
        "Sekiz damla asidin tamamını nötrler. Onuncu damladan sonra iki baz eşdeğeri kalır.",
        "Beşinci damlada eşdeğerliğe ulaşılır. Son beş baz eşdeğeri kapta mavi simgelerle kalır.",
      ],
      captions: [
        null,
        [
          "Beş asit eşdeğerinin her birini bir mercan halka gösterir.",
          "Damlayan baz ilk beş halkayı sırayla nötrler.",
          "Beşinci damlada eşdeğerliğe ulaşılır. Son beş baz eşdeğeri kapta mavi simgelerle kalır.",
        ],
      ],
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
    {
      label: "Orbital",
      options: ["1s", "2p"],
      results: [
        "Noktalar çekirdeğin çevresinde bütün yönlere yayılan bir bulut oluşturur. Kesitte tercih edilen bir doğrultu görülmez.",
        "Noktalar iki ayrı lobda yoğunlaşır. Loblar arasında düğüm düzleminin boş kalan kesiti belirir.",
      ],
    },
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
            if (p.choice) p.dot(x + 22 + spread * 0.39, y + 15 + spread * 0.28, 10, red);
          }
        }
        p.text(
          X + 152,
          335,
          j ? (p.choice ? "1:2 tuz • 12 iyon" : "1:1 tuz • 8 iyon") : "Moleküler • 4 tanecik",
          20,
          j ? red : sun,
        );
      });
    },
    {
      label: "Tuzun iyon oranı",
      options: ["1:1 tuz", "1:2 tuz"],
      results: [
        "İdeal ve tam ayrışmada dört formül birimi sekiz iyon verir. Moleküler çözeltide dört tanecik kalır.",
        "Dört formül birimi sekiz anyon ve dört katyon verir. Aynı çözücü miktarında on iki iyonun koligatif etkisi daha büyüktür.",
      ],
      captions: [
        null,
        [
          "Her kapta dört çözünmüş molekül veya dört tuz formül birimiyle başla.",
          "Sağdaki her birimden bir sarı ve iki mercan iyon ayrılır.",
          "Dört formül birimi sekiz anyon ve dört katyon verir. Aynı çözücü miktarında on iki iyonun koligatif etkisi daha büyüktür.",
        ],
      ],
    },
  );
  add(
    "denklem-denklestirme",
    "Atomların yerini değiştir",
    "Hidrojen ve oksijen atomlarının izini sür. Ürün oluşurken hangi sayımın aynı kaldığını gör.",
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
      if (p.choice) {
        const x = mix(244, 481, k);
        p.line(x, 269, x + 35, 269, dim, 7);
        bead(p, x, 269, 14, white, "H");
        bead(p, x + 35, 269, 14, white, "H");
      }
      p.text(410, 65, p.choice ? "3 H₂ + O₂ → 2 H₂O + H₂" : "2 H₂ + O₂ → 2 H₂O", 29, sun);
      p.text(400, 339, p.choice ? "H × 6     O × 2" : "H × 4     O × 2", 21);
    },
    {
      label: "Başlangıçtaki hidrojen",
      options: ["2 H₂", "3 H₂"],
      results: [
        "İki hidrojen molekülü ile bir oksijen molekülünden iki su molekülü oluşur.",
        "Üçüncü hidrojen molekülü için oksijen kalmaz. İki suyun yanında bir H₂ molekülü artar.",
      ],
      captions: [
        null,
        [
          "Altı hidrojen atomunu üç çift, iki oksijen atomunu bir çift olarak say.",
          "Her oksijen atomu bir su molekülüne katılırken bir hidrojen çifti eşleşmeden kalır.",
          "Üçüncü hidrojen molekülü için oksijen kalmaz. İki suyun yanında bir H₂ molekülü artar.",
        ],
      ],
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
      for (const i of seq(8)) {
        const side = i % 2,
          x = 93 + side * 416 + Math.floor(i / 2) * 49,
          y = 255 + 12 * Math.sin(i * 2 + tau * t);
        p.dot(x + 4 * Math.cos(i * 3 + tau * t), y, 4, side ? red : sky);
      }
      if (p.choice) {
        p.box(367, 48, 67, 27, deep);
        p.line(368, 66, 416, 44, sun, 4);
        p.dot(368, 66, 5, sun);
        p.dot(432, 66, 5, sun);
      } else
        for (const i of seq(5)) {
          p.dot(158 + 485 * ((t + i / 5) % 1), 66, 6, sun);
        }
      if (!p.choice) p.arrow(394, 140, 321, 140, red);
      if (!p.choice) p.arrow(405, 140, 478, 140, sea);
      p.text(345, 110, "−", 24, red);
      p.text(465, 110, "+", 24, sea);
      p.labelPair(190, 335, "Çinko", p.choice ? "açık devre" : "yükseltgenme", sky);
      p.labelPair(609, 335, "Bakır", p.choice ? "açık devre" : "indirgenme", red);
    },
    {
      label: "Dış devredeki anahtar",
      options: ["Kapalı", "Açık"],
      results: [
        "Kapalı tel elektronlara yol sağlar. Tuz köprüsünde iyon taşınması hücredeki yük dengesini korur.",
        "Açık anahtar elektronların geçişini keser. Kararlı devre akımı ve buna eşlik eden net iyon akışı durur.",
      ],
      captions: [
        null,
        [
          "Telin tepesindeki anahtar açıktır. Elektrotların arasında bir iletken boşluğu görürsün.",
          "Tuz köprüsü yerinde dursa bile dış devrede elektron geçişi sürdürülemez.",
          "Açık anahtar elektronların geçişini keser. Kararlı devre akımı ve buna eşlik eden net iyon akışı durur.",
        ],
      ],
    },
  );
  add(
    "faz-diyagramlari-ve-hal-degisimleri",
    "Katı ile sıvının sınırında",
    "Isı aktarımının yönünü seç. Aynı basınçta katı ile sıvının sınırı hangi yöne ilerler?",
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
          const advance = phase(front, x - 29, x + 25);
          const a = p.choice ? 1 - advance : advance;
          x += (3 + 13 * a) * Math.sin(t * 12 + i * 2.24 + j * 1.7);
          y += (3 + 14 * a) * Math.cos(t * 10 + i * 3.16 + j * 1.1);
          p.dot(x, y, 9, a > 0.5 ? sky : sea);
        }
      p.dash(front, 72, front, 274, sun);
      p.text(
        400,
        337,
        p.choice ? "Sabit basınç · donma sıcaklığı" : "Sabit basınç · erime sıcaklığı",
        23,
        sun,
      );
    },
    {
      label: "Isı aktarımının yönü",
      options: ["Sisteme ısı ver", "Sistemden ısı çek"],
      results: [
        "Faz sınırı ilerledikçe düzenli katının yerini daha hareketli sıvı alır.",
        "Sınırın gerisinde hareket daralır ve tanecikler örgü noktalarına toplanır. Donarken çevreye ısı verilir.",
      ],
      captions: [
        null,
        [
          "Başlangıçta hareketli sıvı tanecikleri kabı doldurur.",
          "Isı çekildiğinde sarı sınırın arkasındaki tanecikler düzenli konumlar çevresinde titreşir.",
          "Sınırın gerisinde hareket daralır ve tanecikler örgü noktalarına toplanır. Donarken çevreye ısı verilir.",
        ],
      ],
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
        "Karşılıklı geçişleri takip et",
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
      if (p.choice) {
        p.dot(x, 124 - 40 * Math.sin(k * Math.PI), 13, sea, white);
        p.dot(800 - x, 260 + 30 * Math.sin(k * Math.PI), 13, red, white);
      }
      p.dot(x, 158 - 63 * Math.sin(k * Math.PI), 16, sea, white);
      p.dot(800 - x, 237 + 42 * Math.sin(k * Math.PI), 16, red, white);
      p.text(201, 338, "A ⇌ B", 26, sea);
      p.text(597, 338, "İki yönde eşit ortalama akı", 19, red);
    },
    {
      label: "Bir zaman aralığındaki karşılıklı geçişler",
      options: ["Birer geçiş", "İkişer geçiş"],
      results: [
        "Her yönde bir tanecik geçer. A ve B kaplarındaki toplam sayılar başlangıç değerine döner.",
        "Aynı aralıkta her yönde iki tanecik geçer. İki akı birlikte arttığı için son sayılar yine başlangıçtaki gibidir.",
      ],
      captions: [
        null,
        [
          "İki yöndeki geçişleri ayrı renklerden izle. Her kabın içinde duranlar geçişe katılmayanları gösterir.",
          "İki turkuaz işaret sağa giderken iki mercan işaret sola gider.",
          "Aynı aralıkta her yönde iki tanecik geçer. İki akı birlikte arttığı için son sayılar yine başlangıçtaki gibidir.",
        ],
      ],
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
        p.dot(...point(p.choice ? 1 - t : t, h), 11, i ? sea : sky, white);
      });
      p.dash(90, p.choice ? 283 : 239, 710, p.choice ? 283 : 239);
      p.text(210, 71, "Katalizsiz", 20, sky);
      p.text(560, 128, "Katalizli", 20, sea);
      p.text(402, 344, p.choice ? "← Geri tepkime" : "Tepkime koordinatı →", 20);
    },
    {
      label: "Tepkimenin yönü",
      options: ["İleri", "Geri"],
      results: [
        "Ürünler daha düşük enerjidedir. Katalizli yol aynı uçlara daha düşük bir tepe üzerinden ulaşır.",
        "Geri yönde parçacık düşük enerjili ürünlerden başlar. Aynı tepeye tırmanmak için gereken enerji daha büyüktür.",
      ],
      captions: [
        null,
        [
          "Sağdaki iki işaret daha düşük enerjili uçta birlikte başlar.",
          "Sola ilerlerken iki yolun tepelerini aynı başlangıç düzeyiyle karşılaştır.",
          "Geri yönde parçacık düşük enerjili ürünlerden başlar. Aynı tepeye tırmanmak için gereken enerji daha büyüktür.",
        ],
      ],
    },
  );
  add(
    "kristal-yapilar",
    "Bir atomun hücredeki payı",
    "Örgüyü uzayda döndür. Seçili konumun birim hücreye ne kadar katkı yaptığını say.",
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
      if (p.choice) {
        for (const i of [0, 1])
          for (const j of [0, 1]) {
            p.line(...project(0, i, j), ...project(1, i, j), sun, 2);
            p.line(...project(i, 0, j), ...project(i, 1, j), sun, 2);
            p.line(...project(i, j, 0), ...project(i, j, 1), sun, 2);
          }
        p.glow(...project(0.5, 0.5, 0.5), 17, sun);
      } else p.glow(400, 181, 17, sun);
      p.text(400, 348, p.choice ? "1 merkez + 8 × ⅛ = 2" : "8 köşe × ⅛ pay = 1", 24);
    },
    {
      label: "Vurgulanan örgü konumu",
      options: ["Sekiz hücrenin ortak köşesi", "Hücrenin gövde merkezi"],
      results: [
        "Sekiz komşu hücre aynı köşeyi paylaşır. Bir hücrenin sekiz köşe payı toplam bir örgü noktası eder.",
        "Sarı çerçevenin gövde merkezindeki atom bütünüyle o hücreye aittir. Köşe paylarıyla birlikte hacim merkezli küpte toplam iki atom bulunur.",
      ],
      captions: [
        null,
        [
          "Sarı kenarlar tek bir birim hücreyi seçer. Ortadaki atomu çevresindeki sekiz köşeden ayır.",
          "Hücre dönerken sarı atom daima seçili küpün içinde kalır.",
          "Sarı çerçevenin gövde merkezindeki atom bütünüyle o hücreye aittir. Köşe paylarıyla birlikte hacim merkezli küpte toplam iki atom bulunur.",
        ],
      ],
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
        [p.choice ? 0.4 : 0.23, pink],
        [p.choice ? 0.47 : 0.48, red],
        [p.choice ? 0.82 : 0.75, "#b78715"],
      ].forEach(([f, c]) => {
        p.ellipse(395, 286 - h * f, 24 + 8 * t, 7 + 2 * t, c);
      });
      p.text(598, 286 - h, "cephe", 16, sky, "left");
      p.text(400, 350, "Rf = lekenin yolu / cephenin yolu", 22);
    },
    {
      label: "Hareketli fazın bileşimi",
      options: ["Çözücü A", "Çözücü B"],
      results: [
        "Bu örnek çözücüde üç lekenin Rf değerleri 0,23, 0,48 ve 0,75 olur.",
        "Örnek ikinci çözücüde lekeler 0,40, 0,47 ve 0,82 oranlarında ilerler. İlk iki lekeyi ayırmak güçleşir.",
      ],
      captions: [
        null,
        [
          "Örnek aynı başlangıç çizgisinde durur. Bu kez çözücünün bileşimi değişmiştir.",
          "Pembe ve mercan lekelerin cepheye göre hareketleri birbirine yaklaşır.",
          "Örnek ikinci çözücüde lekeler 0,40, 0,47 ve 0,82 oranlarında ilerler. İlk iki lekeyi ayırmak güçleşir.",
        ],
      ],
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
      if (!p.choice) p.dot(339, 214, 15, sun);
      p.text(400, 57, "2 A + B → A₂B", 29);
      p.text(400, 341, p.choice ? "8 A · 4 B → 4 A₂B" : "8 A · 5 B → 4 A₂B + 1 B", 22, sun);
    },
    {
      label: "Başlangıçtaki B miktarı",
      options: ["5 B", "4 B"],
      results: [
        "Sekiz A taneciği dört B taneciğini bağlar. Dört ürün oluşurken bir B artar.",
        "Dört B ile sekiz A tam oranında birleşir. Yine dört ürün oluşur ve iki reaktiften de artan olmaz.",
      ],
      captions: [
        null,
        [
          "Sekiz turkuaz A ve dört sarı B taneciğini say.",
          "Her sarı taneciğe iki turkuaz tanecik eşlik eder.",
          "Dört B ile sekiz A tam oranında birleşir. Yine dört ürün oluşur ve iki reaktiften de artan olmaz.",
        ],
      ],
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
    {
      label: "Molekül",
      options: ["Karbondioksit", "Su"],
      results: [
        "İki oksijen merkezdeki karbonun karşılıklı iki yanında durur. Yay yarım tur tarar ve bağ açısı 180° olur.",
        "Hidrojenlere uzanan iki bağ bükük bir şekil oluşturur. Oksijendeki iç açıyı gösteren yay yaklaşık 104,5°’de durur.",
      ],
    },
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
      const q = 0.72 + (p.choice ? 0.075 : 0.23) * Math.cos(tau * t),
        pot = (x) => 288 - 54 * (1 - Math.exp(-3.2 * (x - 0.72))) ** 2,
        xx = (x) => 150 + 350 * x;
      p.trace((x) => [xx(x), pot(x)], 0.39, 1.55, sky, 4);
      p.dot(xx(q), pot(q), 9, sun);
      p.line(400 - 90 * q, 99, 400 + 90 * q, 99, faint, 8);
      p.dot(400 - 90 * q, 99, 23, sea);
      p.dot(400 + 90 * q, 99, 23, red);
      p.text(400, 348, "Çekirdekler arası uzaklık →", 20);
    },
    {
      label: "Modeldeki bağ titreşimi",
      options: ["Geniş salınım", "Dar salınım"],
      results: [
        "Çekirdekler denge uzaklığının iki yanında geniş bir aralığı tarar. Özellikle kısa uzaklıkta potansiyel hızla yükselir.",
        "Aynı potansiyel çukurundaki küçük genlik, çekirdek uzaklıklarını denge değerinin yakınında tutar.",
      ],
      captions: [
        null,
        [
          "Sarı işaret potansiyel çukurunun dibine yakın bir konumdan başlar.",
          "Çekirdek aralığı küçük miktarda değişirken işaret çukurun yalnızca dar bir bölümünü tarar.",
          "Aynı potansiyel çukurundaki küçük genlik, çekirdek uzaklıklarını denge değerinin yakınında tutar.",
        ],
      ],
    },
  );
  add(
    "organik-kimya-ve-izomeri",
    "Dört karbon, hangi iskelet?",
    "Dört karbon atomunun çizimi değişirken hangi durumda başka bir bağlantı ağı oluşur?",
    [
      [
        "Zinciri izle",
        "Bütanın karbon iskeleti dört düğümlü bir zincirdir. Hidrojenler her karbonun dört bağını tamamlar.",
      ],
      [
        "Son bağı takip et",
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
          [p.choice ? 625 : 401, p.choice ? 125 : 67],
        ],
        v = a.map((q, i) => q.map((n, j) => mix(n, b[i][j], k)));
      [
        [0, 1],
        [1, 2],
        [!p.choice && k > 0.5 ? 1 : 2, 3],
      ].forEach(([i, j]) => p.line(...v[i], ...v[j], faint, 7));
      v.forEach((q) => bead(p, ...q, 23, sea, "C"));
      p.text(400, 343, !p.choice && k > 0.5 ? "Dallanmış iskelet • C₄H₁₀" : "Düz zincir • C₄H₁₀", 24);
    },
    {
      label: "Son çizimdeki komşuluk",
      options: ["Bir bağı yeniden bağla", "Zinciri yalnızca bük"],
      results: [
        "Dördüncü karbon ortadaki karbona bağlanır. Molekül formülü korunurken bağ komşuluğu değişir.",
        "Dört karbonun konumları değişse de her biri eski komşusuna bağlı kalır. Bükülmüş çizim aynı düz zincirli izomeri gösterir.",
      ],
      captions: [
        null,
        [
          "Karbonları zincir boyunca birden dörde kadar izle.",
          "Bağ çizgileri esnerken dördüncü karbon üçüncünün komşusu olarak kalır.",
          "Dört karbonun konumları değişse de her biri eski komşusuna bağlı kalır. Bükülmüş çizim aynı düz zincirli izomeri gösterir.",
        ],
      ],
    },
  );
  add(
    "periyodik-tablo",
    "Aynı sırada bir elektron daha",
    "Seçtiğin periyottaki üç komşu elementi yan yana kur. Değişen katmanı gözle ayırt et.",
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
        (p.choice ? [2, n] : [2, 8, n]).forEach((cnt, l) => {
          const outer = l === (p.choice ? 1 : 2);
          const r = outer ? (p.choice ? 49 : 77) + 10 * t : [26, 48][l];
          p.ellipse(x, y, r, r, null, dim);
          seq(cnt).forEach((i) => {
            const a = (tau * i) / cnt + t * 0.75 + l * 0.4;
            p.dot(x + r * Math.cos(a), y + r * Math.sin(a), outer ? 7 : 4, outer ? sun : sky);
          });
        });
        p.dot(x, y, 12, red);
        p.labelPair(
          x,
          318,
          (p.choice ? ["Li", "Be", "B"] : ["Na", "Mg", "Al"])[j],
          (p.choice ? "2 · " : "2 · 8 · ") + n,
          sun,
        );
      });
    },
    {
      label: "İzlenen dönem",
      options: ["Üçüncü dönem", "İkinci dönem"],
      results: [
        "Sodyum, magnezyum ve alüminyumun üçüncü katmanında sırasıyla bir, iki ve üç değerlik elektronu yer alır.",
        "Lityum, berilyum ve borun ikinci katmanındaki elektron sayısı yine birden üçe çıkar. Aynı gruptaki ana grup elementlerinin değerlik düzeni benzer.",
      ],
      captions: [
        null,
        [
          "Lityum, berilyum ve bor modellerinde ikişer elektron katmanı bulunur.",
          "En dış katmandaki sarı işaretlerin sayısı komşu elementlerde birer artar.",
          "Lityum, berilyum ve borun ikinci katmanındaki elektron sayısı yine birden üçe çıkar. Aynı gruptaki ana grup elementlerinin değerlik düzeni benzer.",
        ],
      ],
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
      const acidity = 5 + 4 * t,
        delta = acidity - (p.choice ? 8 : 7),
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
      p.text(
        400,
        340,
        "pH " + fmt(acidity) + " · pH − pKa = " + fmt(delta) + "     ·     Baz biçimi ≈ %" + fmt(100 * f, 0),
        22,
      );
    },
    {
      label: "Göstergenin pKa değeri",
      options: ["pKa = 7", "pKa = 8"],
      results: [
        "pH 7’de iki biçimin oranı birdir. pH 9’da baz biçimi yaklaşık %99’a çıkar.",
        "Aynı pH taramasında eşit karışım pH 8’de görülür. pH 9’da baz biçiminin payı yaklaşık %91’dir.",
      ],
      captions: [
        null,
        [
          "pH 5’te başla. İkinci göstergenin pKa değeri 8 olduğu için asit biçimi baskındır.",
          "pH yükseldikçe baz biçimi çoğalır. Sarma çubuğunun dörtte üçünde iki biçim eşitlenir.",
          "Aynı pH taramasında eşit karışım pH 8’de görülür. pH 9’da baz biçiminin payı yaklaşık %91’dir.",
        ],
      ],
    },
  );
  add(
    "spektroskopi-beer-lambert",
    "Işık tabakalardan geçerken",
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
      (p.choice ? [254, 408] : [254, 408, 562]).forEach((x) => p.box(x, 69, 43, 236, "#275767", sky));
      for (const i of seq(8)) {
        const end = i % 2 ? 275 : i % 4 ? 429 : !p.choice && i % 8 ? 583 : 736;
        const x = Math.min(end, 70 + 666 * t),
          y = 94 + i * 27;
        p.line(66, y, x, y, i === 0 ? sun : sea, 3);
        p.dot(x, y, 5, i === 0 ? sun : sea);
      }
      p.text(399, 347, p.choice ? "8 → 4 → 2" : "8 → 4 → 2 → 1", 26, sun);
    },
    {
      label: "Işık yolundaki özdeş tabaka sayısı",
      options: ["Üç tabaka", "İki tabaka"],
      results: [
        "Her tabaka ışığın yarısını geçirir. Sekiz eşdeğer ışından üçüncü tabakayı geçen bir ışın kalır.",
        "Aynı maddeden iki tabaka sekiz ışını ikiye düşürür. Çıkan ışık bu modelde üç tabakalı örneğin iki katıdır.",
      ],
      captions: [
        null,
        [
          "Sekiz eşdeğer ışın iki özdeş soğurucu tabakaya yönelir.",
          "İlkinden dört ışın geçer, ikincisi bunlardan ikisini tutar.",
          "Aynı maddeden iki tabaka sekiz ışını ikiye düşürür. Çıkan ışık bu modelde üç tabakalı örneğin iki katıdır.",
        ],
      ],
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
      const via = p.choice ? 230.4 : 115;
      const h = (u) => (u < 0.5 ? mix(192, via, 2 * u) : mix(via, 320, 2 * u - 1)),
        x = (u) => 100 + 600 * u;
      p.path(
        [
          [100, 192],
          [400, via],
          [700, 320],
        ],
        sky,
        4,
      );
      p.line(100, 192, 700, 320, sun, 4);
      p.dot(x(t), h(t), 10, sky, white);
      p.dot(x(t), mix(192, 320, t), 10, sun, white);
      p.text(272, p.choice ? 192 : 115, p.choice ? "−15" : "+30", 22, sky);
      p.text(595, p.choice ? 251 : 175, p.choice ? "−35" : "−80", 22, sky);
      p.text(302, 267, "−50", 22, sun);
      p.text(400, 365, "ΔH  ·  kJ/mol", 20);
    },
    {
      label: "Ara durumun entalpisi",
      options: ["Başlangıcın 30 kJ/mol üstü", "Başlangıcın 15 kJ/mol altı"],
      results: [
        "Dolaylı yolun +30 ve −80 kJ/mol basamakları toplam −50 kJ/mol verir.",
        "Ara duruma giderken 15, oradan ürüne giderken 35 kJ/mol açığa çıkar. Toplam değişim yine −50 kJ/mol olur.",
      ],
      captions: [
        null,
        [
          "Başlangıç ve ürün düzeyleri sabit kalırken mavi yolun ara durağını aşağıya al.",
          "İlk basamak 15, ikinci basamak 35 kJ/mol düşer.",
          "Ara duruma giderken 15, oradan ürüne giderken 35 kJ/mol açığa çıkar. Toplam değişim yine −50 kJ/mol olur.",
        ],
      ],
    },
  );
  publish();
})();
