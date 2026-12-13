/* Canlı sistemlerde tek bir izden popülasyon ve doku ölçeğine. */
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
  function leaf(p, x, y, s, col = sea) {
    p.c.save();
    p.c.translate(x, y);
    p.c.rotate(-0.35);
    const edge = (u, side) => [
      (2 * u - 1) * s,
      side * 0.45 * s * Math.sin(Math.PI * u) ** 0.9 * (0.85 + 0.15 * u),
    ];
    p.path(
      [...seq(25).map((i) => edge(i / 24, 1)), ...seq(25).map((i) => edge(1 - i / 24, -1))],
      col,
      1,
      col,
    );
    p.line(-s, 0, s, 0, deep, Math.max(1, s * 0.016));
    for (const i of [1, 2, 3, 4, 5])
      for (const side of [-1, 1]) {
        const u = i / 7,
          tip = edge(u + 0.12, side);
        p.line((2 * u - 1) * s, 0, tip[0], tip[1] * 0.87, deep, Math.max(0.7, s * 0.01));
      }
    p.c.restore();
  }
  function fish(p, x, y, size, col) {
    p.path(
      [
        [x - size * 0.7, y],
        [x - size * 1.32, y - size * 0.42],
        [x - size * 1.32, y + size * 0.42],
      ],
      null,
      0,
      col,
    );
    p.ellipse(x, y, size, size * 0.5, col);
    p.dot(x + size * 0.53, y - size * 0.1, size * 0.095, deep);
  }
  add(
    "av-avci-lotka-volterra",
    "Bir tepe ötekini ne zaman izler?",
    "Av ve avcı bolluğunu aynı gölette say. Denge başlangıcındaki sayımları dalgalanan örnekle karşılaştır.",
    [
      [
        "İlk sayımı al",
        "Turun başında avcı sayısı azdır. Av popülasyonu büyüdükçe avcı popülasyonunun besin kaynağı artar.",
      ],
      [
        "Sayımları izle",
        "Küçük balıkların sayısı önce tepe yapar. Avcı sayısının tepeye ulaşması için geçen süreyi izle.",
      ],
      [
        "Geri dönüşü oku",
        "Av azaldıktan sonra avcılar da azalır. İki simge grubu, ölçeği küçültülmüş bir Lotka–Volterra çözümünden örneklenir.",
      ],
    ],
    (p, t) => {
      let a = 1,
        b = p.choice ? 1 : 0.45;
      const n = Math.floor(t * 680);
      for (let i = 0; i < n; i++) {
        const da = a * (1 - b),
          db = b * (a - 1);
        const A = a + 0.005 * da,
          B = b + 0.005 * db;
        a += 0.01 * A * (1 - B);
        b += 0.01 * B * (A - 1);
      }
      const prey = Math.round(17 * a),
        hunter = Math.round(5 * b);
      p.box(36, 59, 727, 251, water, dim, 32);
      seq(prey).forEach((i) =>
        fish(
          p,
          72 + (i % 11) * 61 + 8 * wave(t + i * 0.18),
          91 + Math.floor(i / 11) * 40 + 5 * wave(t + i * 0.27),
          11,
          sea,
        ),
      );
      seq(hunter).forEach((i) =>
        fish(p, 99 + (i % 8) * 83 + 10 * wave(i * 0.2 + t), 266 - 30 * Math.floor(i / 8), 17, sun),
      );
      p.text(400, 347, "Av  " + prey + "     ·     Avcı  " + hunter, 23);
    },
    {
      label: "Başlangıçtaki avcı yoğunluğu",
      options: ["Düşük", "Denge değerinde"],
      results: [
        "Az avcıyla başlandığında av grubu önce artar, avcıların artışı bunu izler.",
        "Modelde iki grubun başlangıç yoğunluğu da denge değerindeyse sayılar sabit kalır. Tek tek bireyler hareket etmeyi sürdürür.",
      ],
      captions: [
        null,
        [
          "İki grup da boyutsuz denge değerinden başlar.",
          "Noktaların yeri değişse de sayıları denetle. Bu koşulda net büyüme iki tür için de sıfırdır.",
          "Modelde iki grubun başlangıç yoğunluğu da denge değerindeyse sayılar sabit kalır. Tek tek bireyler hareket etmeyi sürdürür.",
        ],
      ],
    },
  );
  add(
    "besin-agi",
    "Baykuşa ulaşan enerji",
    "Bir otlakta başlangıç enerjisinin hangi bölümünün üç aktarımı tamamladığını renkli izlerden oku.",
    [
      [
        "Üreticiden başla",
        "Örnekte bitkilerde depolanan 1.000 birim enerjiyle başlıyoruz. Sarı akış bir sonraki düzeye aktarılan paydır.",
      ],
      [
        "Her geçişin payını al",
        "Bu öğretim örneğinde her aktarımda enerjinin beşte biri sonraki halkaya gider. Kalanı büyüme, solunum ve diğer yollar arasında paylaşılır.",
      ],
      [
        "Üç halkayı birleştir",
        "Çekirgeye 200, kurbağaya 40, baykuşa 8 birim ulaşır. Gerçek besin ağlarında aktarım oranları değişir.",
      ],
    ],
    (p, t) => {
      const nodes = [
          [101, 221],
          [294, 175],
          [493, 207],
          [685, 126],
        ],
        names = ["Ot", "Çekirge", "Kurbağa", "Baykuş"],
        vals = p.choice ? [1000, 100, 10, 1] : [1000, 200, 40, 8];
      for (const i of seq(3)) {
        const [x, y] = nodes[i],
          [X, Y] = nodes[i + 1];
        p.line(x, y, X, Y, dim, (p.choice ? [16, 5, 2] : [16, 9, 4])[i]);
        const k = phase(t, i / 3, (i + 1) / 3);
        p.line(x, y, mix(x, X, k), mix(y, Y, k), sun, (p.choice ? [16, 5, 2] : [16, 9, 4])[i]);
      }
      nodes.forEach(([x, y], i) => {
        if (i === 0) {
          for (const d of [-0.63, 0, 0.63]) leaf(p, x + 25 * d, y - 17 * Math.abs(d), 24, sea);
        } else if (i === 3) {
          p.ellipse(x, y, 25, 32, stone, sun);
          for (const s of [-1, 1]) {
            p.dot(x + 10 * s, y - 8, 8, white);
            p.dot(x + 10 * s, y - 8, 4, deep);
          }
        } else if (i === 1) {
          p.ellipse(x, y, 23, 9, sea);
          p.path(
            [
              [x + 5, y],
              [x - 7, y - 19],
              [x - 22, y + 7],
            ],
            sea,
            4,
          );
        } else {
          p.ellipse(x, y, 25, 14, sea);
          p.dot(x + 14, y - 12, 9, sea);
          p.dot(x + 16, y - 14, 3, deep);
        }
        p.labelPair(x, y + 65, names[i], vals[i] + " birim", i === 3 ? sun : sea);
      });
    },
    {
      label: "Her halkadaki örnek aktarım payı",
      options: ["Beşte bir", "Onda bir"],
      results: [
        "1.000 birimden üç aktarım sonunda 8 birim baykuşa ulaşır.",
        "Her halkada onda bir aktarılırsa 1.000 birimden sırasıyla 100, 10 ve 1 birim kalır.",
      ],
      captions: [
        null,
        [
          "İki koşulda da otun başlangıç hesabı 1.000 enerji birimidir.",
          "Tüketiciye her aktarımda önceki miktarın onda biri geçer.",
          "Her halkada onda bir aktarılırsa 1.000 birimden sırasıyla 100, 10 ve 1 birim kalır.",
        ],
      ],
    },
  );
  add(
    "biyoinformatik-ve-dizi-hizalama",
    "Boşluk yanlış eşleri nasıl düzeltir?",
    "İki boncuk dizisini üst üste kaydır. Bir eklemenin sonraki bütün karşılaştırmaları nasıl etkilediğini gör.",
    [
      [
        "İki izi yan yana koy",
        "Üstte ve altta aynı sırayla dizilmiş renkler var. Alt dizinin ortasına yeni bir pembe taş eklenmiş.",
      ],
      [
        "Kaymayı bul",
        "Boşluk açılmadan konum konum karşılaştırınca eklemenin sağındaki renklerin hepsi yanlış eşleşmiş görünür.",
      ],
      [
        "Boşluğun bedelini düşün",
        "Üst sıraya tek boşluk eklenince sağdaki renkler yeniden çakışır. Bir hizalama, eşleşme puanıyla boşluk cezasını birlikte değerlendirir.",
      ],
    ],
    (p, t) => {
      const a = [sea, red, sun, sky, sea, sun],
        b = [sea, red, pink, sun, sky, sea, sun],
        x = (i) => 122 + 90 * i,
        k = smooth(t);
      p.line(90, 150, 713, 150, dim, 4);
      p.line(90, 238, 713, 238, dim, 4);
      b.forEach((c, i) => p.dot(x(i), 238, 18, c));
      a.forEach((c, i) => {
        const X = x(i) + (i >= (p.choice ? 3 : 2) ? 90 * k : 0);
        p.line(X, 171, X, 213, i >= (p.choice ? 3 : 2) && k < 0.85 ? dim : c, 2);
        p.dot(X, 150, 18, c);
      });
      p.text(
        400,
        328,
        k > 0.8
          ? p.choice
            ? "Bir boşluk • beş renk eşleşmesi"
            : "Bir boşluk • altı renk eşleşmesi"
          : "Eklemenin sağındaki eşleri takip et",
        23,
      );
    },
    {
      label: "Renk dizisinde boşluğun konumu",
      options: ["Fazladan pembe taşın karşısı", "Bir konum daha sağda"],
      captions: [
        null,
        [
          "Boncuk sıralarını ilk farklı renge kadar eşleştir. Alt sırada fazladan bir pembe taş vardır.",
          "Üst sıradaki boşluğu eklemenin bir konum sağına koyduğunda her karşılıklı çift aynı renkte olmaz.",
          "Boşluk bir konum sağa kayarsa sarı taş pembeye karşılık gelir. Eşleşen renk sayısı altıdan beşe düşer.",
        ],
      ],
      results: [
        "Pembe taş boşluğa karşı gelince altı renk çifti eşleşir.",
        "Boşluk bir konum sağa kayarsa sarı taş pembeye karşılık gelir. Eşleşen renk sayısı altıdan beşe düşer.",
      ],
    },
  );
  add(
    "dna-replikasyon",
    "Eski zincir nereye gider?",
    "Başlangıçta işaretlediğin zincirlerin ayrılmasını izle. Yeni çiftlerin her birinde başlangıçtaki hangi iz bulunuyor?",
    [
      [
        "İki eski zinciri seç",
        "Mercan ve mavi iplikler başlangıçtaki iki zincirdir. Çizim, sarmalı açılmış bir merdiven gibi gösterir.",
      ],
      [
        "Ayrılan halkayı izle",
        "Açılma sınırı ilerlerken eski zincirler birbirinden uzaklaşır. Her eski zincirin karşısında yeni bir eş belirir.",
      ],
      [
        "Yavruları karşılaştır",
        "İki yeni çiftin her birinde bir eski ve bir yeni zincir bulunur. Yarı korunumlu kopyalamanın izlenebilir sonucu budur.",
      ],
    ],
    (p, t) => {
      const front = 80 + 650 * t;
      for (const [s, c] of [
        [-1, red],
        [1, p.choice ? faint : sky],
      ]) {
        const yp = (x) => 194 + s * (15 + 57 * phase(front, x - 22, x + 65));
        p.trace((x) => [x, yp(x)], 74, 728, c, 5);
        for (const i of seq(26)) {
          const x = 82 + i * 25,
            k = phase(front, x - 17, x + 34),
            y = yp(x);
          p.line(x, y, x, y - s * 12, c, 3);
          if (k > 0.15) {
            p.line(x, y - s * 13, x, y - s * (13 + 12 * k), sea, 3);
            p.line(x - 9, y - s * (15 + 12 * k), x + 9, y - s * (15 + 12 * k), sea, 3);
          }
        }
      }
      p.line(188, 333, 212, 333, red, 4);
      p.line(188, 340, 212, 340, p.choice ? faint : sky, 4);
      p.text(226, 335, p.choice ? "Üst zincirde iz" : "Başlangıçtaki zincirler", 19, white, "left");
      p.line(456, 335, 481, 335, sea, 4);
      p.text(492, 335, "Yeni eşler", 19, white, "left");
    },
    {
      label: "Eski zincirlerdeki izleyici",
      options: ["İkisi de renkli", "Yalnız üst zincir izli"],
      captions: [
        null,
        [
          "Yalnızca üstteki eski zincir renkli bir iz taşır. Alt zincir de başlangıçta vardır.",
          "Açılma boyunca iki eski zincirin karşısında birer yeni eş belirir.",
          "Tek eski zincir işaretlenirse iki yeni çiftten yalnız biri izi taşır. Her iki çift yine bir eski ve bir yeni zincir içerir.",
        ],
      ],
      results: [
        "Her yeni çiftte başlangıçtan gelen renkli bir zincir görülür.",
        "Tek eski zincir işaretlenirse iki yeni çiftten yalnız biri izi taşır. Her iki çift yine bir eski ve bir yeni zincir içerir.",
      ],
    },
  );
  add(
    "dogal-secilim",
    "Bireyin rengi mi, kuşağın oranı mı?",
    "İki kalıtsal renk biçiminin başlangıçtan sonraki kuşağa hangi sayılarla taşındığını izle.",
    [
      [
        "Başlangıcı say",
        "Açık ve koyu renkli sekizer birey var. Her bireyin rengi bu örnek boyunca sabit kalır.",
      ],
      [
        "Yavru sayılarını ayır",
        "Örnek çevrede açık renkli bireyler birer, koyu renkli bireyler ikişer yavru bırakıyor. Renk aile içinde aktarılıyor.",
      ],
      [
        "Yeni kuşağı say",
        "Koyu biçimin payı yarıdan üçte ikiye çıkar. Popülasyondaki değişim, ailelerin yeni kuşağa farklı katkısından doğar.",
      ],
    ],
    (p, t) => {
      [0, 1].forEach((j) => {
        const col = j ? sky : sun,
          y = 130 + j * 115;
        for (const i of seq(8)) {
          const x = 71 + i * 86;
          p.dot(x, y, 13, col);
          for (const n of seq(p.choice ? 1 : j + 1)) {
            const X = x + 18 + 26 * n,
              Y = y - 41;
            p.line(x, y, mix(x, X, t), mix(y, Y, t), dim, 2);
            p.dot(mix(x, X, t), mix(y, Y, t), 4 + 5 * t, col);
          }
        }
      });
      p.text(
        400,
        335,
        p.choice ? "Açık biçim 8 yavru · Koyu biçim 8 yavru" : "Açık biçim 8 yavru · Koyu biçim 16 yavru",
        21,
      );
    },
    {
      label: "Soy başına gerçekleşen yavru sayısı",
      options: ["Koyu biçimde iki kat", "İki biçimde eşit"],
      results: [
        "Sekizer ebeveynden 8 açık ve 16 koyu yavru çıkar. Koyu biçim yavru kuşağında üçte ikiye yükselir.",
        "Her ebeveyn bir yavru bıraktığında iki biçimin yavru kuşağındaki payı yine yarı yarıyadır.",
      ],
      captions: [
        null,
        [
          "Başlangıçta her iki biçimden sekizer birey var.",
          "Bu koşulda her açık ve koyu birey için bir yavru işareti belirir.",
          "Her ebeveyn bir yavru bıraktığında iki biçimin yavru kuşağındaki payı yine yarı yarıyadır.",
        ],
      ],
    },
  );
  add(
    "enzim-kinetigi",
    "Dolu koltukların hız sınırı",
    "Dört enzimin bağlanma ceplerini izlerken ortamdaki substrat bolluğunu değiştir.",
    [
      [
        "Boş cepleri gör",
        "Dört enzim aynı anda çalışabilecek dört yer sunuyor. Sarı daire substratı, turkuaz parça ürünü gösterir.",
      ],
      [
        "Bağlanmayı izle",
        "Substrat cebe girer ve ürün ayrılır. Yeni bir çevrimin başlaması için o cebin boşalması gerekir.",
      ],
      [
        "Doygunluğu karşılaştır",
        "Bol substratta ceplerin bekleme süresi kısalır. Çalışma hızını sınırlayan etken enzimin bir çevrimi tamamlama süresidir.",
      ],
    ],
    (p, t) => {
      const amount = p.choice ? 1 : 0.48;
      seq(4).forEach((i) => {
        const x = 135 + i * 177,
          y = 217,
          u = (t * 1.5 + i * 0.21) % 1;
        p.arc(x, y, 34, -0.91, Math.PI + 0.91, sea, 13);
        const k = phase(u, 1 - amount, 1);
        if (u >= 1 - amount) {
          const X = x + mix(-45, 40, k),
            Y = y - 22 - 75 * Math.abs(2 * k - 1);
          p.dot(X, Y, 10, k > 0.58 ? sea : sun);
        } else p.dash(x, y - 62, x, y - 35);
      });
      p.text(
        400,
        326,
        p.choice ? "Ceplerin boş bekleme aralığı kısalır." : "Bazı cepler substrat bekliyor.",
        22,
      );
    },
    {
      label: "Substrat bolluğu",
      options: ["Az", "Bol"],
      results: [
        "Dört bağlanma cebinden bazıları iki çevrim arasında boş kalır. Sarı parçacık gelene kadar o cepten ürün çıkmaz.",
        "Sarı parçacıklar ceplere daha sık ulaşır ve boş bekleme kısalır. Dört cebin her biri yeni parçacığı ancak önceki çevrim tamamlanınca alır.",
      ],
    },
  );
  add(
    "fotosentez-solunum",
    "Yaprağın net oksijen hesabı",
    "Aynı yapraktaki üretim ve tüketim akışlarını say. Ölçüm kabında bunların farkı görünür.",
    [
      [
        "Karanlıkta izle",
        "Solunum sürerken oksijen tüketilir. Çizimde içeri doğru mavi akış bu tüketimi temsil eder.",
      ],
      [
        "Işığı artır",
        "Işık arttıkça oksijen üretimini gösteren sarı akış büyür. İki akış eşit olduğu anda net değişim sıfırdır.",
      ],
      [
        "Net akışı bul",
        "Aydınlıkta üretim tüketimi aşabilir. Ölçtüğün net akış, aynı anda süren iki sürecin farkıdır.",
      ],
    ],
    (p, t) => {
      leaf(p, 405, 199, 113);
      const out = (p.choice ? 1 : 6) * t,
        into = 2;
      for (const i of seq(2)) p.arrow(148, 156 + i * 64, 275 + 12 * wave(t + i * 0.25), 156 + i * 64, sky, 5);
      for (const i of seq(6)) {
        const k = phase(out, i, i + 1);
        if (k) p.arrow(510, 115 + i * 33, 510 + 146 * k, 115 + i * 33, sun, 4);
      }
      p.text(400, 330, "Örnek net O₂ akışı   " + fmt(out - into) + " birim", 23);
    },
    {
      label: "Yaprağa ulaşan ışık",
      options: ["Artan aydınlık", "Düşük aydınlık"],
      results: [
        "Son karedeki örnek net akış dışarı doğru dört birimdir.",
        "Düşük ışık örneğinde bir birimlik üretim iki birimlik tüketimi karşılamaz. Net akış bir birim içeri yönelir.",
      ],
      captions: [
        null,
        [
          "Solunumun kullandığı iki oksijen birimi iki koşulda da aynı kabul edilir.",
          "Düşük ışıkta turuncu üretim oku tektir. Mavi tüketim oklarıyla karşılaştır.",
          "Düşük ışık örneğinde bir birimlik üretim iki birimlik tüketimi karşılamaz. Net akış bir birim içeri yönelir.",
        ],
      ],
    },
  );
  add(
    "gen-ifadesi-ve-molekuler-biyoloji",
    "Aynı gen, farklı protein sayısı",
    "Bir hücrede kısa süre yaşayan iletiler ve daha yavaş kaybolan ürünleri ayrı işaretlerle takip et.",
    [
      [
        "İleti belirir",
        "Çekirdek çevresinden çıkan kısa, dalgalı izler etkin bir genin ürettiği RNA iletilerini temsil eder.",
      ],
      [
        "Ürünler birikir",
        "Bir ileti ömrü içinde birden fazla ürünle ilişkilidir. Sarı katlanmış şekiller hücredeki proteinleri gösterir.",
      ],
      [
        "İzleri ayır",
        "İletiler kaybolduktan sonra bazı proteinler hâlâ görünür. Aynı andaki RNA sayısı, önceki üretimin tüm geçmişini vermez.",
      ],
    ],
    (p, t) => {
      p.ellipse(400, 187, 327, 136, deep, sea, 3);
      p.ellipse(197, 185, 63, 73, stone, sky, 3);
      p.trace((u) => [157 + 79 * u, 184 + 12 * wave(u * 2)], 0, 1, sky, 3);
      for (const i of seq(6)) {
        const u = (t - i * 0.073) / 0.45;
        if (u < 0 || u >= 1) continue;
        const x = 220 + 237 * u,
          y = 123 + i * 25;
        p.trace((f) => [x + 38 * f, y + 4 * wave(2 * f)], 0, 1, red, 3, 22);
      }
      for (const i of seq(14)) {
        const k = phase(t, 0.22 + i * 0.039, 0.31 + i * 0.039);
        if (!k || (p.choice && t > 0.49 + i * 0.039)) continue;
        const x = 435 + (i % 5) * 47,
          y = 122 + Math.floor(i / 5) * 47;
        p.trace((f) => [x + 28 * f, y + 8 * wave(f * 1.4 + i)], 0, k, sun, 4, 22);
      }
      p.text(400, 354, "Mavi • kalıp     Mercan • ileti     Sarı • ürün", 19);
    },
    {
      label: "Gözlenen ürünün ömrü",
      options: ["Ürünler birikiyor", "Eski ürünler ayrışıyor"],
      results: [
        "Üretilen sarı işaretlerin tümü son karede birikir.",
        "Aynı ileti akışı altında eski ürünlerin ayrışması, aynı anda görülen ürün sayısını azaltır.",
      ],
      captions: [
        null,
        [
          "Kalıp ve beliren ileti işaretleri iki koşulda da aynı sırayı izler.",
          "Sarı bir ürün bir süre görünür kaldıktan sonra çözünür. Yeni ürünler oluşmaya devam eder.",
          "Aynı ileti akışı altında eski ürünlerin ayrışması, aynı anda görülen ürün sayısını azaltır.",
        ],
      ],
    },
  );
  add(
    "gen-muhendisligi",
    "İlk gördüğün yaprak grubunu temsil eder mi?",
    "İki grubun yapraklarını saplarından hizala. Uçlarının ulaştığı yüksekliği karşılaştır. Aradaki fark ilk yapraklara baktığında düşündüğün kadar belirgin mi?",
    [
      [
        "İlk çifti gözle",
        "A grubunun ilk yaprağını B grubunun ilk yaprağıyla karşılaştır. Başlangıç çizgisi ve çizim ölçeği iki grup için de aynı.",
      ],
      [
        "Yeni yaprakları hizala",
        "Her gruptan bir yaprak daha geliyor. Her yaprağın ucu kendi renginde bir iz bırakıyor. İki grubun izleri hangi yüksekliklerde birbirine yaklaşıyor?",
      ],
      [
        "Kanıtın sınırını çiz",
        "Her grupta dört yaprak var. İki grubun en kısa ve en uzun yaprakları arasındaki aralıklar örtüşüyor. İlk örnekteki boy farkını bütün yapraklara genellemek için elinde yeterli kanıt var mı?",
      ],
    ],
    (p, t) => {
      const count = p.choice ? 2 : 4,
        progress = count * t,
        n = Math.min(count, 1 + Math.floor(progress));
      for (const height of [93, 135, 177, 219]) p.dash(94, height, 705, height);
      [0, 1].forEach((j) => {
        const X = 221 + j * 356;
        p.line(X - 99, 257, X + 105, 257, faint, 2);
        for (const i of seq(n)) {
          const s = [46, 40, 55, 32][i] + (j ? 8 : 0),
            u = smooth(phase(progress, i, i + 1)),
            col = j ? sun : sea,
            top = 255 - 2.76 * s,
            labelX = X + (j ? -102 : 102);
          p.line(X, top, mix(X, labelX, u), top, col + "88", 2);
          p.dot(labelX, top, 6 * u, col);
          p.c.save();
          p.c.globalAlpha = 0.65 + 0.35 * (1 - u);
          p.c.translate(X + (j ? 1 : -1) * (1 - u) * 91, 255 - 26 * (1 - u));
          p.c.rotate((j ? 1 : -1) * (1 - u) * 0.25);
          const edge = (u, side) => [
            side * 0.6 * s * Math.sin(Math.PI * u) ** 0.92 * (1 - 0.27 * u),
            -2.76 * s * u,
          ];
          const rim = [...seq(20).map((k) => edge(k / 19, 1)), ...seq(20).map((k) => edge(1 - k / 19, -1))];
          p.path(rim, col, i === n - 1 ? 3.5 : 2.4, col + "1f");
          if (i === n - 1) {
            p.line(0, 0, 0, -2.76 * s, j ? sun : sea, 1.5);
            for (const u of [0.16, 0.33, 0.51, 0.68])
              for (const side of [-1, 1]) {
                const tip = edge(u + 0.14, side);
                p.line(0, -2.76 * s * u, tip[0] * 0.91, tip[1], j ? sun : sea, 1.2);
              }
          }
          p.c.restore();
        }
        p.labelPair(X, 309, j ? "B grubu" : "A grubu", n + " yaprak", j ? sun : sea);
        if (n > 1) {
          const heights = [46, 40, 55, 32].slice(0, n).map(s => 255 - (s + (j ? 8 : 0)) * 2.76);
          const col = j ? sun : sea,
            side = X + (j ? -102 : 102);
          p.line(side, Math.min(...heights), side, Math.max(...heights), col, 3);
        }
      });
    },
    {
      label: "Örnekleme penceresi",
      options: ["Birlikte sekiz yaprak", "Her gruptan ilk iki yaprak"],
      results: [
        "Sekiz yaprağın üst üste binen sınırları iki grubun içindeki çeşitliliği gösterir.",
        "İki yaprak incelendiğinde gözlenen biçim aralığı daralır. Bu küçük örnek iki grubun bütün çeşitliliğini temsil etmeyebilir.",
      ],
      captions: [
        null,
        [
          "İki gruptan ilk yaprakları aynı tabana yerleştir.",
          "İkinci yaprak her grupta yeni bir iz bırakıyor. İlk iki yaprağın oluşturduğu aralığı incele.",
          "İki yaprak incelendiğinde gözlenen biçim aralığı daralır. Bu küçük örnek iki grubun bütün çeşitliliğini temsil etmeyebilir.",
        ],
      ],
    },
  );
  add(
    "genetik-caprazlama",
    "Dört kutu, kaç farklı sonuç?",
    "İlk ebeveynin verebileceği aleller sütunlarda, ikincisininkiler satırlarda. Aynı iki harfin kaç farklı yoldan buluştuğunu izle.",
    [
      [
        "Başlıkları oku",
        "İki ebeveyn de Aa. Her biri A veya a alelini eşit olasılıkla aktarabilir. A harfine sarı üçgen, a harfine mavi nokta eşlik ediyor.",
      ],
      [
        "İki yolu izle",
        "Üst sağdaki kutuya sütundan a, satırdan A geliyor. Alt soldaki kutuda geliş sırası tersine dönüyor. İkisinde de bir büyük, bir küçük harf var.",
      ],
      [
        "Aynı sonucu verenleri say",
        "Dört eş olasılıklı kutunun ikisi Aa. Harflerin hangi ebeveynden geldiği farklı olsa da bu iki kutu aynı genotipi temsil ediyor. Bir yavrunun Aa olma olasılığı ikide bir.",
      ],
    ],
    (p, t) => {
      const allele = (x, y, lower) => {
        const color = lower ? sky : sun;
        p.text(x, y, lower ? "a" : "A", 32, color);
        if (lower) p.dot(x, y + 24, 6, color);
        else p.path([[x, y + 16], [x + 7, y + 29], [x - 7, y + 29]], null, 0, color);
      };
      for (const j of [0, 1]) {
        allele(347 + 189 * j, 37, j);
        allele(194, 133 + 111 * j, p.choice || j);
      }
      for (const i of seq(4)) {
        const a = i % 2,
          b = Math.floor(i / 2),
          x = 347 + a * 189,
          y = 133 + b * 111,
          second = p.choice || b,
          k = smooth(phase(t, i * 0.225, i * 0.225 + 0.22)),
          mixed = Boolean(a) !== Boolean(second),
          active = k > 0 && k < 1;
        p.box(x - 79, y - 39, 158, 94, mixed && k === 1 ? water : deep, active ? white : mixed && k === 1 ? sea : dim, 12);
        if (active) {
          p.arrow(x - 30, 75, x - 30, mix(75, y - 24, k), a ? sky : sun, 3);
          p.arrow(220, y - 18, mix(220, x + 12, k), y - 18, second ? sky : sun, 3);
        }
        if (k > 0.53) {
          p.c.save();
          p.c.globalAlpha = phase(k, 0.53, 1);
          allele(x - 30, y, a);
          allele(x + 30, y, second);
          p.c.restore();
        }
      }
      p.text(400, 352, p.choice ? "Aa × aa" : "Aa × Aa", 27);
    },
    {
      label: "İkinci ebeveynin genotipi",
      options: ["Aa", "aa"],
      results: [
        "Aa × Aa için dört eş olasılıklı kutunun biri AA, ikisi Aa, biri aa olur.",
        "Aa × aa eşleşmesinde iki kutuda Aa, iki kutuda aa vardır. AA kutusu oluşmaz.",
      ],
      captions: [
        null,
        [
          "Birinci ebeveyn A veya a ile katkı yapabilir. İkinci ebeveyn yalnız a taşır.",
          "Sol sütunda A ile a bir araya geliyor. Sağ sütundaki kutularda hangi harfler yan yana duruyor?",
          "Aa × aa eşleşmesinde iki kutuda Aa, iki kutuda aa vardır. AA kutusu oluşmaz.",
        ],
      ],
    },
  );
  add(
    "homeostaz-ve-geri-besleme",
    "Sapmaya ters yönde cevap",
    "Basitleştirilmiş bir ısı dengesi modelinde kısa bir bozucu etki uygula. Ölçümün dengeye nasıl yaklaştığını gör.",
    [
      [
        "Hedefi işaretle",
        "Sarı çizgi hedef düzeyi gösterir. Mercan sıvının yüksekliği modelin anlık sıcaklığını temsil eder.",
      ],
      [
        "Bozucuyu uygula",
        "Kısa bir dış ısı girişi düzeyi artırır. Hedefin üzerindeki sapma soğutucu tepkiyi büyütür.",
      ],
      [
        "Düzeltmeyi izle",
        "Düzey geri yaklaştıkça düzeltme zayıflar. Geri besleme işareti sapmayı küçültecek yöndedir.",
      ],
    ],
    (p, t) => {
      const u = t < 0.3 ? t / 0.3 : Math.exp(-(p.choice ? 1.3 : 4) * (t - 0.3)),
        y = 221 - 97 * u;
      p.box(263, 73, 51, 221, deep, faint, 24);
      p.box(277, y, 23, 284 - y, red, null, 10);
      p.dot(289, 286, 27, red);
      p.dash(224, 221, 559, 221, sun);
      p.text(567, 220, "hedef", 19, sun, "left");
      for (const i of seq(4))
        p.arrow(354 + i * 49, 158, 354 + i * 49, 158 + (p.choice ? 24 : 61) * u, sky, 3);
      p.text(401, 347, "Soğutucu tepki ∝ sıcaklık sapması", 22);
    },
    {
      label: "Sıcaklık modelindeki geri dönüş",
      options: ["Güçlü düzeltme", "Zayıf düzeltme"],
      results: [
        "Daha güçlü negatif geri beslemede aynı sapma gözlem sonunda hedefe daha çok yaklaşır.",
        "Düzeltme katsayısı küçükken başlangıç sapması aynı büyüklüğe ulaşır, sonra daha yavaş azalır.",
      ],
    },
  );
  add(
    "hucre-biyolojisi",
    "Aynı hacmi bölünce alan nasıl değişir?",
    "Toplam hacmi korurken dış ortamla temas eden yüzeyi artırmanın geometrisini izle.",
    [
      ["Küpü ölç", "Bir kenarı iki birim olan bir küpün hacmi sekiz, yüzey alanı yirmi dört birimkaredir."],
      [
        "Parçaları ayır",
        "Kenarları bir birim olan sekiz küp aralandıkça önceden içeride kalan yüzeyler dışarı açılır.",
      ],
      [
        "Alanı yeniden say",
        "Parçaların toplam hacmi yine sekizdir. Tam ayrıldıklarında toplam yüzey alanı kırk sekize çıkar. Bu geometri madde alışverişine katkı yapar.",
      ],
    ],
    (p, t) => {
      const k = smooth(t),
        unit = 48,
        dx = 26,
        dy = -15;
      for (const z of [1, 0])
        for (const y of [0, 1])
          for (const x of [0, 1]) {
            const X = 285 + (unit + 64 * k) * x + (dx + (p.choice ? 0 : 41) * k) * z,
              Y = 137 + (unit + (p.choice ? 0 : 32) * k) * y + (dy - (p.choice ? 0 : 27) * k) * z;
            p.path(
              [
                [X, Y],
                [X + dx, Y + dy],
                [X + dx + unit, Y + dy],
                [X + unit, Y],
              ],
              dim,
              1,
              "#498d94",
            );
            p.path(
              [
                [X + unit, Y],
                [X + dx + unit, Y + dy],
                [X + dx + unit, Y + dy + unit],
                [X + unit, Y + unit],
              ],
              dim,
              1,
              water,
            );
            p.box(X, Y, unit, unit, "#3a737b", dim, 0);
          }
      p.text(181, 103, "Başlangıç", 18, faint);
      p.text(181, 132, "6 × 2² = 24", 19, sun);
      p.text(631, 212, "Ayrıldığında", 18, faint);
      p.text(631, 241, p.choice ? "2 × 16 = 32" : "8 × 6 × 1² = 48", 19, sea);
      p.text(
        400,
        335,
        p.choice ? "Toplam hacim 2 × (1 × 2 × 2) = 8 birim³" : "Toplam hacim 2³ = 8 × 1³ = 8 birim³",
        21,
      );
      p.text(400, 363, p.choice ? "Alan / hacim 3 → 4 birim⁻¹" : "Alan / hacim 3 → 6 birim⁻¹", 18, faint);
    },
    {
      label: "Parçaların ayrılma biçimi",
      options: ["Sekiz küp", "İki dikdörtgen prizma"],
      results: [
        "Sekiz ayrı birim küpün toplam dış yüzeyi 48 birimkare, toplam hacmi 8 birimküptür.",
        "Yalnız bir yönde iki parçaya ayrılan küpün dış yüzeyi 32 birimkaredir. Tek kesim 4 birimkarelik iki yeni yüz açar.",
      ],
      captions: [
        null,
        [
          "Kenarları iki birim olan küpün içindeki birim hücreleri izle. Dış alanı 24 birimkaredir.",
          "Yalnız iki karşılıklı katman birbirinden uzaklaşır. Yan yana kalan hücrelerin ortak yüzleri içte kalır.",
          "Yalnız bir yönde iki parçaya ayrılan küpün dış yüzeyi 32 birimkaredir. Tek kesim 4 birimkarelik iki yeni yüz açar.",
        ],
      ],
    },
  );
  add(
    "kalp-dolasim",
    "Esnek damar atımlar arasında ne yapar?",
    "Bir atım sırasında aort modelinin genişlemesini ve kalp gevşerken kanı ileri itmesini izle.",
    [
      [
        "Akış içeri girer",
        "Kalbin kasılmasıyla kan, esnek büyük damara girer. Duvar bir miktar genişleyerek hacim depolar.",
      ],
      [
        "Basınç enerjisini depola",
        "Damar en geniş hâline geldiğinde sarı kesik çizgiler beliriyor. Duvarın sonraki konumlarını bu iki işarete göre izle.",
      ],
      [
        "Geri toplanmayı izle",
        "Giriş azalınca duvar eski çapına yaklaşır. Geri toplanma iki atım arasında ileri akışın sürmesine katkı sağlar.",
      ],
    ],
    (p, t) => {
      const u = t < 0.35 ? Math.sin(((t / 0.35) * Math.PI) / 2) : Math.exp(-3 * (t - 0.35)),
        bound = (x, s) =>
          192 + s * (31 + (p.choice ? 9 : 30) * u * Math.sin((Math.PI * (x - 100)) / 600) ** 2);
      for (const s of [-1, 1]) {
        p.dash(100, 192 + s * 31, 700, 192 + s * 31);
        if (t >= 0.35) {
          const peak = 192 + s * (31 + (p.choice ? 9 : 30));
          p.dash(322, peak, 478, peak, sun);
        }
        p.trace((x) => [x, bound(x, s)], 100, 700, red, 7);
      }
      if (t >= 0.35) p.text(398, 86, "En geniş konum", 21, sun);
      for (const i of seq(14)) {
        const x = 103 + 590 * ((t + i / 14) % 1);
        p.ellipse(x, 191 + 15 * wave(i * 0.31), 10, 5, red);
      }
      p.arrow(565, 102, 654, 102, sun);
      p.text(400, 330, "Duvarın hareketi ile ileri akışı birlikte izle", 21);
    },
    {
      label: "Model damarın esnekliği",
      options: ["Daha esnek", "Daha az esnek"],
      results: [
        "Aynı basınç atımı daha esnek duvarı daha fazla genişletir.",
        "Aynı basınç değişiminde daha az esnek duvar daha az genişler ve daha az hacim depolar.",
      ],
    },
  );
  add(
    "mitoz-mayoz",
    "İlk ayrılıkta ne ayrılır?",
    "İki homolog kromozomun renklerini koru ve hücrenin iki kutbuna hangi parçaların ulaştığını karşılaştır.",
    [
      [
        "Kopyaları tanı",
        "Her renk bir homologu gösterir. Aynı renkte yan yana duran iki çubuk kardeş kromatitleri temsil eder.",
      ],
      [
        "Kutuplara bak",
        "Mitozda kardeşler ayrılır. Mayoz I seçildiğinde aynı rengin iki kardeşi birlikte bir kutba gider.",
      ],
      [
        "Renkleri yeniden say",
        "Mitoz sonunda iki kutupta da iki renk vardır. Mayoz I sonunda kutup başına bir renk ve hâlâ bir arada duran iki kardeş düşer.",
      ],
    ],
    (p, t) => {
      p.ellipse(400, 179, 323, 116, deep, faint);
      const k = smooth(t);
      [0, 1].forEach((h) =>
        [0, 1].forEach((s) => {
          const init = 360 + h * 70 + s * 14,
            side = p.choice ? h : s,
            X = mix(init, side ? 556 + (p.choice ? s : h) * 17 : 226 + (p.choice ? s : h) * 17, k);
          p.line(X - 7, 150, X + 3, 177, h ? sky : red, 9);
          p.line(X + 3, 177, X - 6, 207, h ? sky : red, 9);
          p.dash(side ? 690 : 109, 178, X, 178, dim);
        }),
      );
      p.text(400, 332, p.choice ? "Mayoz I • homologlar ayrılır" : "Mitoz • kardeş kromatitler ayrılır", 22);
    },
    {
      label: "Bölünme",
      options: ["Mitoz", "Mayoz I"],
      results: [
        "Her renkten kardeş kromatitler ayrı kutuplara çekilir. İki kutbun her birine iki renkten de birer kromatit gider.",
        "Homologlar ayrı kutuplara çekilir. Her kutupta tek renk görülür ve aynı renkteki iki kardeş kromatit birlikte kalır.",
      ],
    },
  );
  add(
    "nufus-ekolojisi",
    "Kıyı doldukça büyüme",
    "Bir kıyı şeridindeki uygun yaşam alanlarını doldur. Nüfus arttıkça boş alanın ve artış hızının birlikte nasıl değiştiğini gör.",
    [
      [
        "Az sayıda bireyle başla",
        "Modelde başlangıçta beş birey ve toplam elli birimlik taşıma kapasitesi var. Boş halkalar kullanılabilir alanı gösterir.",
      ],
      [
        "Kıyıyı doldur",
        "Kaynak bolken birey sayısı hızla artar. Sayım sürekli lojistik modelin en yakın tam sayıya yuvarlanmış değeridir.",
      ],
      [
        "Boş alanı karşılaştır",
        "Nüfus taşıma kapasitesine yaklaştığında artış yavaşlar. Bu modelde taşıma kapasitesi sabittir.",
      ],
    ],
    (p, t) => {
      const capacity = p.choice ? 25 : 50,
        n = Math.round(capacity / (1 + (capacity / 5 - 1) * Math.exp(-6 * t)));
      for (const i of seq(capacity)) {
        const x = 78 + (i % 10) * 71,
          y = 96 + Math.floor(i / 10) * 43 + 5 * wave(i * 0.2);
        p.ellipse(x, y, 13, 8, i < n ? sea : null, i < n ? null : dim, 2, -0.35);
      }
      p.text(400, 345, n + " birey      ·      " + (capacity - n) + " boş yer", 24, sun);
    },
    {
      label: "Kıyıdaki kullanılabilir yer",
      options: ["50 yer", "25 yer"],
      results: [
        "Beş başlangıç bireyi için modelde üst sınır 50’dir.",
        "Aynı beş bireyle başlansa da kullanılabilir yer yarıya indiğinde yoğunluk sınırı 25’e iner.",
      ],
      captions: [
        null,
        [
          "Deney aynı beş bireyle başlıyor. Bu kez kıyıda 25 yer ayrılmış.",
          "Sayım yükseldikçe boşalan alan payı azalır ve büyüme yavaşlar.",
          "Aynı beş bireyle başlansa da kullanılabilir yer yarıya indiğinde yoğunluk sınırı 25’e iner.",
        ],
      ],
    },
  );
  add(
    "paleontoloji-ve-fosil-kaydi",
    "Fosil kaydındaki eksik sayfa",
    "Bir tortul kesitte fosilleri ve katman sınırlarını izle. Aşınmanın bıraktığı izi kesintisiz birikimle karşılaştır.",
    [
      [
        "Alt katmanı oku",
        "En alttaki tortu önce birikir. Kabuğu andıran iz, yaşamakta olan her bireyin fosilleşmediğini hatırlatan bir örnektir.",
      ],
      [
        "Katman sınırını incele",
        "Dalgalı sınır birikmiş malzemenin bir bölümünün aşındığı yüzeydir. Kaydın bu parçasında bir zaman aralığı eksiktir.",
      ],
      [
        "Üst katmanı yerleştir",
        "Yeni çökel aşınma yüzeyini örter. Alt ve üst sınırlar göreli yaş sırası verir; aradaki boşluğun süresi tek başına okunamaz.",
      ],
    ],
    (p, t) => {
      p.line(90, 307, 711, 307, faint, 3);
      const layers = ["#745749", "#98765a", "#ad9870", "#687e7f"];
      for (const j of seq(4)) {
        const k = phase(t, j * 0.22, j * 0.22 + 0.32),
          Y = 307 - j * 47;
        if (!k) continue;
        const upper = seq(70).map((i) => [
          90 + i * 9,
          Y - k * (j === 2 && !p.choice ? 36 + 10 * wave(i / 19) : 45),
        ]);
        p.path([[90, Y], ...upper, [711, Y]], dim, 1, layers[j]);
        if (j < 2 && k > 0.6) {
          const X = 268 + 135 * j;
          p.trace(
            (u) => [X + (2 + 12 * u) * Math.cos(tau * 2 * u), Y - 20 + (2 + 12 * u) * Math.sin(tau * 2 * u)],
            0,
            1,
            white,
            2,
          );
        }
      }
      p.text(
        400,
        353,
        p.choice ? "Düz sınır · kesintisiz örnek birikim" : "Dalgalı sınır · aşınma yüzeyi",
        22,
      );
    },
    {
      label: "Katmanların temas biçimi",
      options: ["Aşınma yüzeyi", "Kesintisiz birikim örneği"],
      results: [
        "Dalgalı kesinti, kaydın bir bölümünün aşınmış olabileceğini gösterir.",
        "Bu öğretim kesitindeki yatay yüzeyler kesintisiz birikimi temsil eder. İki kesitte fosil bulduğun katmanlar aynı olsa da kaydın sürekliliği farklıdır.",
      ],
      captions: [
        null,
        [
          "Alt katmanlardaki iki fosili her iki örnekte de bul.",
          "Üçüncü katman düz yüzeye yerleşir. Burada modele bir aşınma evresi eklenmemiştir.",
          "Bu öğretim kesitindeki yatay yüzeyler kesintisiz birikimi temsil eder. İki kesitte fosil bulduğun katmanlar aynı olsa da kaydın sürekliliği farklıdır.",
        ],
      ],
    },
  );
  add(
    "populasyon-genetigi",
    "Alel torbasından genotip alanına",
    "Alel sıklığını bir karenin iki kenarında işaretle. Rastgele eşleşmede üç genotipin payını alan olarak gör.",
    [
      [
        "Alel payını seç",
        "Kenar uzunlukları p ve q olmak üzere p + q = 1. Her eksen, eşleşmeye katılan bir aleli temsil eder.",
      ],
      [
        "Kareyi böl",
        "Dikey ve yatay bölmeler birlikte dört dikdörtgen oluşturur. İki köşedeki karelerin alanı p² ve q² olur.",
      ],
      [
        "İki yolu ekle",
        "Karışık iki bölme de pq alanlıdır. Hardy–Weinberg varsayımlarında heterozigotların beklenen payı 2pq olur.",
      ],
    ],
    (p, t) => {
      const f = 0.2 + (p.choice ? 0.3 : 0.6) * t,
        x = 278,
        y = 60,
        s = 238,
        k = f * s;
      p.box(x, y, k, k, sky, null, 0);
      p.box(x + k, y, s - k, k, pink, null, 0);
      p.box(x, y + k, k, s - k, pink, null, 0);
      p.box(x + k, y + k, s - k, s - k, sun, null, 0);
      for (const [X, Y, str] of [
        [x + k / 2, y + k / 2, "p²"],
        [x + (s + k) / 2, y + k / 2, "pq"],
        [x + k / 2, y + (s + k) / 2, "pq"],
        [x + (s + k) / 2, y + (s + k) / 2, "q²"],
      ])
        p.text(X, Y, str, 19, deep);
      p.text(400, 345, "p = " + fmt(f, 2) + "     ·     2pq = " + fmt(2 * f * (1 - f), 2), 22);
    },
    {
      label: "Alel payının izlediği aralık",
      options: ["0,2’den 0,8’e", "0,2’den 0,5’e"],
      results: [
        "p = 0,8 olduğunda iki karışık alanın toplamı 2pq = 0,32 olur.",
        "p = q = 0,5’te karışık alanların toplamı 0,5 ile en büyük değerine ulaşır.",
      ],
    },
  );
  add(
    "salgin-modelleri-sir",
    "Aynı kişiyi iki kez sayma",
    "Kapalı bir grupta durumları birbirinden ayır. Her değişimde toplam kişi sayısının korunduğunu tek tek işaretlerden oku.",
    [
      [
        "Grubu sabitle",
        "On iki kişilik kurgusal bir izlemde tek bir kişi başlangıçta enfeksiyon geçiriyor. Her işaret baştan sona aynı kişiyi temsil eder.",
      ],
      [
        "Durumları izle",
        "Kayda göre bazı kişiler duyarlı durumdan enfeksiyon geçiren duruma, bazıları da buradan iyileşmiş duruma geçer.",
      ],
      [
        "Anlık sayımları ayır",
        "Üç durumun toplamı her anda on ikidir. İşaretler önceden belirlenmiş bir kayıt örneğidir ve salgın tahmini vermez.",
      ],
    ],
    (p, t) => {
      const events = [
          [-1, 0.36],
          [0.18, 0.64],
          [0.26, 0.74],
          [0.35, 0.85],
          [0.39, 0.88],
          [0.51, 0.93],
          [0.55, 0.97],
        ],
        counts = [0, 0, 0, 0];
      for (const i of seq(12)) {
        const e = events[i],
          s = p.choice && i === 6 && t >= 0.75 ? 3 : !e || t < e[0] ? 0 : t < e[1] ? 1 : 2;
        counts[s]++;
        const x = 99 + (i % 6) * 120,
          y = 116 + Math.floor(i / 6) * 90,
          col = [sky, red, sea, faint][s];
        if (s === 3) {
          p.dash(x - 21, y + 26, x + 21, y - 26, sun, 3);
          p.text(x, y + 42, "?", 18, sun);
        }
        p.dot(x, y - 14, 12, col);
        p.arc(x, y + 16, 18, Math.PI, 2 * Math.PI, col, 10);
      }
      p.text(
        400,
        327,
        "Duyarlı " +
          counts[0] +
          "   Etkin " +
          counts[1] +
          "   İyileşmiş " +
          counts[2] +
          (p.choice ? "   Belirsiz " + counts[3] : ""),
        22,
      );
    },
    {
      label: "Son gözlemin okunabilirliği",
      options: ["12 kayıt okunaklı", "Bir durum kaydı eksik"],
      results: [
        "Son anda beş kişi duyarlı, yedi kişi iyileşmiş olarak kayıtlıdır. On iki kişinin de durumu bilinir.",
        "Son gözlemde beş kişi duyarlı, altı kişi iyileşmiş olarak okunur. Yedinci kişinin son durumu belirsizdir. On iki kişilik grupta iyileşenlerin sayısı altı ya da yedi olabilir.",
      ],
      captions: [
        null,
        [
          "On iki kişiyi ekrandaki sabit yerlerinden izle. Başlangıç kayıtları her iki koşulda da okunaklıdır.",
          "Son gözleme gelindiğinde bir işaret griye döner. Kişi hâlâ kayıttadır, hangi durumda olduğu okunamaz.",
          "Son gözlemde beş kişi duyarlı, altı kişi iyileşmiş olarak okunur. Yedinci kişinin son durumu belirsizdir. On iki kişilik grupta iyileşenlerin sayısı altı ya da yedi olabilir.",
        ],
      ],
    },
  );
  add(
    "sinir-hucresi-ve-aksiyon-potansiyeli",
    "Uyarı ilerlerken zar yerinde kalır",
    "Akson boyunca beş sabit zar parçasına bak. Potansiyel değişimi bunlara aynı anda mı ulaşır?",
    [
      [
        "Bir bölgeyi seç",
        "Yalın akson kesitindeki beş istasyon birbirinden eşit uzaklıkta. Her küçük gösterge kendi yerindeki zar durumunu izler.",
      ],
      [
        "Cepheyi takip et",
        "Uyarılan bölge kısa süreliğine mercan rengine döner. Komşu bölümün yanıtı biraz sonra başlar.",
      ],
      [
        "Eski yerine bak",
        "Cephe ilerledikten sonra önceki bölge dinlenme durumuna döner. İlerleyen, zar parçasının kendisi değil yerel değişimlerin dizisidir.",
      ],
    ],
    (p, t) => {
      const x = 40 + (p.choice ? 360 : 720) * t;
      p.box(62, 151, 677, 69, deep, sky, 33);
      for (const i of seq(80)) {
        const X = 75 + 8.2 * i,
          z = Math.exp(-((X - x) ** 2) / 2600);
        p.line(X, 156, X, 166 + 14 * z, z > 0.2 ? red : sky, 4);
        p.line(X, 206 - 14 * z, X, 217, z > 0.2 ? red : sky, 4);
      }
      for (const i of seq(5)) {
        const X = 112 + i * 145,
          z = Math.exp(-((X - x) ** 2) / 2600);
        p.line(X, 220, X, 259, dim, 2);
        p.arc(X, 266, 20, Math.PI, tau, faint, 2);
        p.line(
          X,
          266,
          X + 17 * Math.cos(Math.PI * (1 - z)),
          266 - 17 * Math.sin(Math.PI * z),
          z > 0.2 ? red : sea,
          3,
        );
      }
      p.text(400, 342, "Yerel zar değişimi  →", 22);
    },
    {
      label: "İletinin modeldeki hızı",
      options: ["Tam yolu aynı sürede", "Aynı sürede yarım yol"],
      results: [
        "Sinyal gözlem süresinde zar şeridinin öteki ucuna ulaşır.",
        "İletim hızı yarıya düşünce aynı sürede sinyal yarı mesafeye ulaşır. Soldaki algılayıcılar önce sapar.",
      ],
    },
  );
  publish();
})();
