/* Kayacın katmanından yıldız ışığına, mekânsal ve zamansal kesitler. */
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
  function stars(p) {
    seq(63).forEach((i) =>
      p.dot(37 + ((i * 163) % 730), 41 + ((i * i * 71) % 245), i % 6 === 0 ? 1.9 : 1, i % 4 ? faint : white),
    );
  }
  add(
    "atmosfer-ve-hava",
    "Yükselen hava paketinin sınırı",
    "Yamaç boyunca bir hava paketini yükselt. Çevre basıncı azalırken paket hacmi ve iç sıcaklığı nasıl değişir?",
    [
      [
        "Kıyıda başla",
        "İzlediğimiz paket çevreyle ısı alışverişi yapmayan kuru bir hava kütlesini temsil eder.",
      ],
      ["Yükselirken genişlet", "Dış basınç düştükçe paket genişler. Çevreye iş yapmak iç enerjiyi azaltır."],
      [
        "Sıcaklık değişimini ölç",
        "Kuru adyabatik yaklaşımda düşüş kilometre başına yaklaşık 9,8 °C olur. Yoğuşma başlarsa bu yaklaşım değişir.",
      ],
    ],
    (p, t) => {
      const temperature = (p.choice ? 15 : 20) - 9.8 * t;

      p.path(
        [
          [50, 284],
          [239, 263],
          [393, 180],
          [522, 132],
          [674, 74],
          [756, 111],
          [756, 307],
          [50, 307],
        ],
        dim,
        2,
        stone,
      );
      const levels = [
        [216, "0 km"],
        [149.5, "0,5 km"],
        [83, "1 km"],
      ];
      levels.forEach(([h, mark]) => {
        p.dash(90, h, 142, h, dim);
        p.text(86, h, mark, 15, faint, "right");
      });
      p.path(
        [
          [239, 263],
          [347, 228],
          [398, 203],
          [457, 200],
          [507, 184],
        ],
        dim,
        2,
      );
      p.path(
        [
          [417, 230],
          [508, 182],
          [575, 176],
          [644, 146],
        ],
        dim,
        2,
      );
      p.path(
        [
          [537, 243],
          [601, 219],
          [655, 214],
          [736, 178],
        ],
        dim,
        2,
      );
      p.path(
        [
          [564, 115],
          [640, 88],
          [674, 74],
          [708, 91],
          [719, 99],
          [681, 89],
          [660, 99],
          [658, 92],
          [615, 108],
        ],
        null,
        0,
        "#8397a3",
      );
      p.line(695, 167, 695, 261, faint, 3);
      p.dot(695, 261 - (temperature - 5) * 6, 7, sun);
      p.text(695, 283, "°C", 16, white);
      p.trace((u) => [mix(159, 595, u), mix(216, 83, u)], 0, t, sea, 2.5, 45);
      const x = mix(159, 595, t),
        y = mix(216, 83, t),
        r = 30 + 12 * t;
      p.ellipse(x, y, r, r * (0.77 + 0.15 * t), deep, temperature < 15 ? sky : red, 3);
      for (const i of seq(8)) {
        const a = (tau * i) / 8 + t;
        p.dot(x + r * 0.68 * Math.cos(a), y + r * 0.49 * Math.sin(a), 3, temperature < 15 ? sky : red);
      }
      p.text(
        400,
        350,
        "Yükselme " + fmt(t, 1) + " km     ·     Paket sıcaklığı " + fmt(temperature, 1) + " °C",
        20,
      );
    },
    {
      label: "Kuru paketin başlangıç sıcaklığı",
      options: ["20 °C", "15 °C"],
      results: [
        "Bir kilometrelik kuru yükselişte model 20 °C’den 10,2 °C’ye iner.",
        "15 °C’den başlayan aynı kuru paket bir kilometrede 5,2 °C’ye iner. Basınç yolu aynı olduğundan sıcaklık düşüşü yine 9,8 °C’dir.",
      ],
      captions: [
        null,
        [
          "Dağ kesitinin başlangıcında kuru paketin sıcaklığı 15 °C’dir.",
          "Yükselen paket genişler. Sıcaklık işaretini sabit yükseklik cetveliyle birlikte izle.",
          "15 °C’den başlayan aynı kuru paket bir kilometrede 5,2 °C’ye iner. Basınç yolu aynı olduğundan sıcaklık düşüşü yine 9,8 °C’dir.",
        ],
      ],
    },
  );
  add(
    "depremler-ve-sismik-dalgalar",
    "İki dalganın istasyona varışı",
    "Aynı anda yola çıkan P ve S cephesinin aynı istasyona ne zaman ulaştığını işaretle.",
    [
      [
        "Ortak başlangıcı seç",
        "Şemada yeraltı ortamı homojen kabul edilir. Nokta kaynaktan iki dalga aynı anda çıkar.",
      ],
      [
        "İlk varışı işaretle",
        "Altın renkli P cephesi daha hızlıdır. Bu örnekte 60 km uzaklıktaki istasyona 10 saniyede ulaşır.",
      ],
      [
        "Farkı oku",
        "Mavi S cephesi 20 saniyede varır. Aynı kaynak ve yol için iki varış arasındaki fark 10 saniyedir.",
      ],
    ],
    (p, t) => {
      const x = 151,
        y = 188,
        d = p.choice ? 210 : 420,
        clock = 21 * t;
      p.box(53, 97, 695, 181, deep, dim);
      p.line(70, 120, 728, 120, stone, 3);
      p.dot(x, y, 9, red);
      p.c.save();
      p.c.beginPath();
      p.c.rect(53, 97, 695, 181);
      p.c.clip();
      for (const [v, col] of [
        [42, sun],
        [21, sky],
      ])
        p.arc(x, y, v * clock, -Math.PI / 2, Math.PI / 2, col, 4);
      p.c.restore();
      p.path(
        [
          [x + d - 11, y + 20],
          [x + d, y - 4],
          [x + d + 11, y + 20],
        ],
        faint,
        2,
        white,
      );
      p.text(x + d, 71, p.choice ? "İstasyon • 30 km" : "İstasyon • 60 km", 20);
      p.text(
        400,
        340,
        "t = " +
          fmt(clock) +
          " s     ·     " +
          (clock >= d / 21 ? "P ve S ulaştı" : clock >= d / 42 ? "P ulaştı" : "Cepheler yolda"),
        22,
      );
    },
    {
      label: "Kaynak ile istasyon arası",
      options: ["60 km", "30 km"],
      results: [
        "Örnek hızlarla P dalgası 10, S dalgası 20 saniyede varır. Aralarındaki süre 10 saniyedir.",
        "İstasyon yarı uzaklıkta olduğunda varışlar 5 ve 10 saniyedir. P ve S arasındaki fark 5 saniyeye iner.",
      ],
      captions: [
        null,
        [
          "Aynı kaynağa bu kez 30 km uzaktan bak. Dalga hızları değişmiyor.",
          "Önce hızlı P cephesi, ardından S cephesi istasyonu keser.",
          "İstasyon yarı uzaklıkta olduğunda varışlar 5 ve 10 saniyedir. P ve S arasındaki fark 5 saniyeye iner.",
        ],
      ],
    },
  );
  add(
    "derin-zaman-ve-radyometrik-tarihleme",
    "Kapalı kristalde iki renk",
    "Aynı kristalde kalan ana izotopla biriken ürün izotopunu birlikte say.",
    [
      [
        "Kristali kapat",
        "Şemada başlangıçta yalnız ana izotop var. Sonradan dışarıdan atom girip çıkmadığı varsayılır.",
      ],
      [
        "İki rengi karşılaştır",
        "Her yarı ömür sonunda kalan ana izotopun beklenen miktarı yarıya iner. Renk sırası örnek bir topluluğu canlandırır.",
      ],
      [
        "Toplamı denetle",
        "İki yarı ömür sonra beklenen oran bir bölü dörttür. Her bozunmada bir sayılabilir ürün oluşan bu modelde iki sayının toplamı sabit kalır.",
      ],
    ],
    (p, t) => {
      const n = Math.round(64 * 2 ** (-2 * t));
      p.path(
        [
          [194, 115],
          [282, 57],
          [528, 64],
          [608, 148],
          [570, 270],
          [437, 304],
          [251, 276],
        ],
        sky,
        3,
        deep,
      );
      for (const i of seq(64)) {
        const c = (i * 29) % 64 < n ? sky : sun;
        p.dot(265 + (i % 8) * 38 + (Math.floor(i / 8) % 2) * 11, 96 + Math.floor(i / 8) * 24, 6.5, c);
      }
      if (p.choice) for (let i = 0; i < 8; i++) p.dot(265 + i * 38, 284, 6.5, sun, white, 1.5);
      p.text(400, 353, "Ana izotop  " + n + "     ·     Ürün  " + (64 - n + (p.choice ? 8 : 0)), 23);
    },
    {
      label: "Kapalı kristalde başlangıç ürünü",
      options: ["Ürün başlangıçta yok", "Başlangıçtan kalan 8 ürün"],
      results: [
        "64 ana izotoptan iki yarı ömür sonunda 16 ana ve 48 yeni ürün kalır.",
        "Başlangıçtaki sekiz ürün de sayılırsa son ürün toplamı 56’dır. Yaş hesabında sonradan oluşan ürün için başlangıçtaki sekizi ayırmak gerekir.",
      ],
      captions: [
        null,
        [
          "Kristal kapanırken 64 ana izotopun yanında sekiz ürün işareti zaten bulunuyor.",
          "Beyaz çerçeveli ürünler başlangıçta da var. Ana izotopların ürüne dönüşmesini ayrıca say.",
          "Başlangıçtaki sekiz ürün de sayılırsa son ürün toplamı 56’dır. Yaş hesabında sonradan oluşan ürün için başlangıçtaki sekizi ayırmak gerekir.",
        ],
      ],
    },
  );
  add(
    "iklim-ve-sera-etkisi",
    "Yüzeyden çıkan enerji hangi yola gider?",
    "Kısa dalga ile uzun dalga ışınımın temsili yollarını ayrı renklerle izle.",
    [
      [
        "Güneş ışığını takip et",
        "Sarı iz yüzeye ulaşan kısa dalgalı ışınımı gösterir. Yüzey bu enerjinin bir bölümünü soğurur.",
      ],
      [
        "Yüzeyden çıkışı gör",
        "Isınmış yüzey uzun dalgalı kızılötesi ışınım yayar. Bir bölümü doğrudan uzaya çıkarken bir bölümü atmosferde soğurulur.",
      ],
      [
        "İki yönü ayır",
        "Atmosfer de kızılötesi ışınımı hem yukarı hem aşağı yayar. Denge, uzaya çıkan uzun dalga ile soğurulan güneş enerjisinin eşitliğiyle kurulur.",
      ],
    ],
    (p, t) => {
      p.path(
        [
          [55, 278],
          [170, 265],
          [340, 281],
          [521, 258],
          [740, 272],
          [740, 300],
          [55, 300],
        ],
        dim,
        2,
        stone,
      );
      p.box(61, 121, 679, 44, "#234353", null, 15);
      p.glow(90, 61, 17, sun);
      const tracks = [
        [[103, 68], [264, 268], sun, 0, 0.32],
        [[267, 267], [438, 146], red, 0.29, 0.57],
        [[438, 146], [534, 267], red, 0.58, 0.96],
        [[438, 146], [520, 53], red, 0.58, 0.96],
        [[550, 258], [693, 52], pink, 0.35, 0.92],
      ];
      if (p.choice) tracks.splice(1, 3, [[267, 267], [569, 53], red, 0.29, 0.96]);
      for (const [a, b, c, start, end] of tracks) {
        const k = phase(t, start, end);
        if (!k) continue;
        p.arrow(...a, mix(a[0], b[0], k), mix(a[1], b[1], k), c, 4);
      }
      p.text(400, 347, "Sarı • kısa dalga      Mercan ve mor • uzun dalga", 20);
    },
    {
      label: "Seçilen uzun dalga için katmanın davranışı",
      options: ["Soğurup yeniden yayıyor", "Geçiriyor"],
      results: [
        "Soğurulan uzun dalga enerjisinin yeniden yayımı uzaya ve yüzeye yönelen yollar açar.",
        "Seçilen dalga boyunda geçirgen katmanda yüzeyden çıkan enerji doğrudan üst sınıra gider. Bu ışın için geri yayım dalı oluşmaz.",
      ],
      captions: [
        null,
        [
          "Yüzeye ulaşan kısa dalga ışığı iki deneyde de aynı yolu izler.",
          "Kırmızı uzun dalga oku bu koşulda katmanı geçer. Şema bir yol gösterir, enerji akılarını ölçeklemez.",
          "Seçilen dalga boyunda geçirgen katmanda yüzeyden çıkan enerji doğrudan üst sınıra gider. Bu ışın için geri yayım dalı oluşmaz.",
        ],
      ],
    },
  );
  add(
    "karbon-dongusu-ve-rezervuarlar",
    "Tek bir karbonu izle",
    "Bir karbon işaretini havadan yaprağa taşı. Yaprak dökümü ve bitki solunumu yollarını karşılaştır.",
    [
      ["Atmosferden yaprağa", "Bitki fotosentez yoluyla atmosferdeki karbonu organik maddede tutar."],
      [
        "Yapraktan çıkan yolu izle",
        "Dökülen bitki dokusu karbonun bir bölümünü toprağa taşır. Çizimdeki tur tüm karbon atomları için ortak bir süre belirtmez.",
      ],
      [
        "Havaya dönüşü izle",
        "Ayrışma sırasında karbonun bir bölümü yeniden atmosferdeki karbondioksite katılır. Stok bir konumdaki miktar, akı ise zaman başına geçiştir.",
      ],
    ],
    (p, t) => {
      p.box(55, 250, 690, 57, stone);
      p.line(395, 251, 395, 168, sea, 6);
      p.ellipse(369, 192, 33, 12, sea, null, 0, 0.4);
      p.ellipse(417, 170, 35, 12, sea, null, 0, -0.52);
      const pts = [[151, 94], [404, 170], p.choice ? [509, 99] : [525, 272], [654, 99]],
        i = Math.min(2, Math.floor(3 * t)),
        k = 3 * t - i;
      for (const j of seq(3)) p.dash(...pts[j], ...pts[j + 1], dim);
      const x = mix(pts[i][0], pts[i + 1][0], k),
        y = mix(pts[i][1], pts[i + 1][1], k) - 20 * Math.sin(Math.PI * k);
      p.glow(x, y, 12, sun);
      p.text(x, y - 23, "C", 20, sun);
      p.text(
        400,
        346,
        (p.choice
          ? ["Fotosentez", "Bitki solunumu", "Atmosferde taşınma"]
          : ["Fotosentez", "Yaprak dökümü", "Ayrışma ve solunum"])[i],
        24,
      );
    },
    {
      label: "Yapraktan sonraki karbon yolu",
      options: ["Toprağa, ardından havaya", "Doğrudan solunuma"],
      results: [
        "Yaprak dökümü karbonu toprağa taşır. Ayrışma ve solunumla atmosfere dönebilir.",
        "Bitkinin solunumunda karbon toprak rezervuarına uğramadan atmosfere dönebilir. Son durak iki yolda da aynı olabilir.",
      ],
      captions: [
        null,
        [
          "Karbon işareti fotosentezle yaprağa girer.",
          "Bitkinin solunumu karbonu yapraktan atmosfere geri verir.",
          "Bitkinin solunumunda karbon toprak rezervuarına uğramadan atmosfere dönebilir. Son durak iki yolda da aynı olabilir.",
        ],
      ],
    },
  );
  add(
    "kent-planlama",
    "Köprü gerçekten kimin yolunu kısaltır?",
    "Aynı başlangıçtan okula iki yaya rotasını adımla. Geçiş açılınca ağdaki hangi dolambaç ortadan kalkıyor?",
    [
      [
        "Karşı kıyıyı bul",
        "Öğrencinin evi ile okul arasında nehir var. Yürünebilir sokaklar ince çizgilerle gösterilir.",
      ],
      [
        "Mevcut geçidi kullan",
        "Uzak köprü kullanıldığında önce kuzeye çıkmak, karşı kıyıda yeniden aşağı inmek gerekir.",
      ],
      [
        "Yeni geçidi ölç",
        "Yakın köprü seçildiğinde dolambaç ortadan kalkar. Kazanç kuş uçuşu uzaklıktan değil ağ üzerindeki yürüyüşten doğar.",
      ],
    ],
    (p, t) => {
      p.box(355, 48, 90, 247, water);
      for (const y of [88, 167, 256])
        for (const [a, b] of [
          [75, 315],
          [485, 724],
        ])
          p.line(a, y, b, y, dim, 4);
      for (const x of [135, 315, 485, 659]) p.line(x, 88, x, 256, dim, 4);
      p.line(314, 88, 486, 88, stone, 12);
      if (p.choice) p.line(314, 256, 486, 256, sea, 10);
      const pts = p.choice
        ? [
            [135, 256],
            [659, 256],
          ]
        : [
            [135, 256],
            [315, 256],
            [315, 88],
            [485, 88],
            [485, 256],
            [659, 256],
          ];
      p.path(pts, sun, 3);
      const lengths = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
      let left = t * lengths.reduce((a, b) => a + b);
      let j = 0;
      while (j < lengths.length - 1 && left > lengths[j]) left -= lengths[j++];
      const k = left / lengths[j];
      p.dot(mix(pts[j][0], pts[j + 1][0], k), mix(pts[j][1], pts[j + 1][1], k), 10, red, white);
      p.text(136, 294, "Ev", 18);
      p.text(660, 294, "Okul", 18);
      p.text(400, 351, p.choice ? "Yakın geçit • 524 adım birimi" : "Kuzey geçidi • 860 adım birimi", 22);
    },
    {
      label: "Yaya bağlantısı",
      options: ["Mevcut köprü", "Yakın köprü açık"],
      results: [
        "Yaya kuzey geçidine çıkıp karşı kıyıda güneye iner. Okula kadar toplam 860 adım birimi yürür.",
        "Yakın köprü açılınca yaya okula doğrudan ulaşır. Rota 524 adım birimine iner ve 336 birim kısalır.",
      ],
    },
  );
  add(
    "levha-tektonigi",
    "Sırtın iki yanındaki şeritler",
    "Sırtın iki yanında aynı anda oluşan kabuk parçalarını sarı noktalarla izle. İşaretli parçalar yaşlandıkça sırtla aralarındaki uzaklık nasıl değişiyor?",
    [
      [
        "Sırttan başla",
        "Ortadaki sırt yeni okyanus kabuğunun oluştuğu yerdir. İki yanındaki kabuk ters yönlere uzaklaşır.",
      ],
      [
        "Kayıt yönünü değiştir",
        "Açık ve koyu şeritler oluşum anındaki karşıt manyetik kutuplulukları simgeler. Her renk aralığı aynı uzunlukta olmak zorunda değildir.",
      ],
      [
        "Eş şeritleri bul",
        "Sabit ve iki yana eşit yayılma varsayımında yaşı eşit kayıtlar sırta eşit uzaklıktadır. Sırtın en yakınındaki kayıt en gençtir.",
      ],
    ],
    (p, t) => {
      const bounds = [0, 30, 67, 96, 149, 169, 215, 272, 318],
        width = 20 + 298 * t;
      for (const j of seq(8)) {
        const a = bounds[j],
          b = Math.min(width, bounds[j + 1]);
        if (a >= b) break;
        for (const s of [-1, 1]) {
          const spread = p.choice ? 0.5 : 1,
            x1 = 400 + s * spread * (width - a),
            x2 = 400 + s * spread * (width - b);
          p.box(Math.min(x1, x2), 152, Math.abs(x2 - x1), 100, j % 2 ? water : "#79858b", null, 0);
        }
      }
      const scale = p.choice ? 0.5 : 1;
      for (const side of [-1, 1]) {
        const x = 400 + side * scale * (width - 10);
        p.dot(x, 175, 5, sun, deep, 1);
        p.dash(x, 251, x, 293, sun);
        p.line(400, 286, x, 286, sun, 3);
        p.dot(x, 286, 4, sun);
      }
      p.line(400, 275, 400, 297, faint, 2);
      p.text(400, 51, "Aynı yaşta iki kayıt", 22, sun);
      p.path(
        [
          [370, 251],
          [400, 208],
          [430, 251],
        ],
        red,
        3,
        stone,
      );
      p.arrow(345, 111, p.choice ? 305 : 265, 111, sea);
      p.arrow(455, 111, p.choice ? 495 : 535, 111, sea);
      p.text(400, 340, "İki yanda da sırta eşit uzaklık", 22);
    },
    {
      label: "İki yana açılma hızı",
      options: ["Başvuru hızı", "Yarı hız"],
      results: [
        "Eş süreli manyetik kayıtlar başvuru hızında daha geniş şeritlere yayılır.",
        "Aynı terslenme zamanlarında daha yavaş açılan tabanda şeritler yarı genişliktedir. İki yandaki dizilim yine simetriktir.",
      ],
    },
  );
  add(
    "okyanus-ve-gelgitler",
    "Çekimden ortak hareketi çıkar",
    "Dünya merkezinin Ay'a doğru ivmesini çıkarınca iki kıyıda kalan farkı gör.",
    [
      [
        "Üç konumu seç",
        "Ay sağdadır. Yakın kıyı, merkez ve uzak kıyıda Ay kaynaklı çekim aynı yöne, farklı büyüklüklerde etkir.",
      ],
      [
        "Merkez ivmesini çıkar",
        "Merkezle birlikte hareket eden bakışa geçerken her oktan aynı vektör çıkarılır. Ortadaki fark sıfıra iner.",
      ],
      [
        "İki kıyıyı karşılaştır",
        "Yakın kıyıda kalan ok Ay'a, uzak kıyıda kalan ok Ay'dan uzağa yönelir. Gerçek gelgitler kıta ve havza geometrisinden de etkilenir.",
      ],
    ],
    (p, t) => {
      p.dot(360, 183, 103, water, sky, 3);
      const moonX = p.choice ? 730 : 674;
      p.dot(moonX, 183, 26, stone, faint);
      const vals = [258, 360, 461].map((x) => 5600000 / (moonX - x) ** 2);
      [258, 360, 461].forEach((x, i) => {
        p.dot(x, 183, 5, white);
        p.arrow(x, 183, x + vals[i] - vals[1] * t, 183, i === 1 ? white : sun, 4);
      });
      p.text(p.choice ? 730 : 675, 241, "Ay", 19);
      p.text(400, 343, t > 0.97 ? "Merkeze göre fark ivmesi" : "Merkezin ortak ivmesi çıkarılıyor", 22);
    },
    {
      label: "Ay’ın Dünya’ya uzaklığı",
      options: ["Ay daha yakın", "Ay daha uzak"],
      results: [
        "Dünya’nın yakın ve uzak yanları arasındaki çekim farkı daha büyüktür.",
        "Uzaklığı artırınca ortak ivme çıkarıldıktan sonra kalan iki fark oku da kısalır. Şekil okları karşılaştırmak için ölçekler.",
      ],
    },
  );
  add(
    "ay-evreleri",
    "Karanlık sınırı yüzeyde yürüt",
    "Dünya'dan görünen Ay diskinin aydınlık payını bir tam dolanım boyunca izle.",
    [
      [
        "Yeniayla başla",
        "Ay, Güneş doğrultusunda olduğunda bize bakan yüz çoğunlukla karanlıktır. Güneş ışığının yönü ve bakış yönü farklı kavramlardır.",
      ],
      [
        "İlk dördünü yakala",
        "Dolanımın dörtte birinde görünen diskin yarısı aydınlıktır. Aydınlık alan Ay gecesinin sınırında biter.",
      ],
      [
        "Dolunayı geç",
        "Yarım dolanımda görünen yüzün aydınlık payı en büyüktür. Sonraki yarıda aydınlık bölüm ters taraftan küçülür.",
      ],
    ],
    (p, t) => {
      stars(p);
      const orbit = (t + (p.choice ? 0.5 : 0)) % 1,
        a = tau * orbit,
        r = 103,
        X = 400,
        Y = 177;
      p.dot(X, Y, r, stone, dim, 2);
      for (let y = -r + 0.5; y < r; y += 1) {
        const w = Math.sqrt(r * r - y * y),
          c = Math.cos(a),
          left = orbit <= 0.5 ? c * w : -w,
          right = orbit <= 0.5 ? w : -c * w;
        if (right > left) p.line(X + left, Y + y, X + right, Y + y, "#efe2bb", 1.1);
      }
      p.text(400, 342, "Görünen aydınlık yüzey  %" + fmt(50 * (1 - Math.cos(a)), 0), 23, sun);
    },
    {
      label: "Aynı çevrimin başlangıç evresi",
      options: ["Yeniay", "Dolunay"],
      results: [
        "Yeniaydan başlayan çevrim ortada dolunaya, sonunda yeniaya ulaşır.",
        "Dolunaydan başlayan çevrim ortada yeniaya, sonunda yeniden dolunaya gelir. Aydınlık payının zaman içindeki sırası yarım çevrim kayar.",
      ],
      captions: [
        null,
        [
          "Bu kez Ay’ın görünen diski bütünüyle aydınlıkken saati başlat.",
          "Işık sınırını izle. Çevrimin yarısında başlangıçtaki dolunayın karşı evresine gelinir.",
          "Dolunaydan başlayan çevrim ortada yeniaya, sonunda yeniden dolunaya gelir. Aydınlık payının zaman içindeki sırası yarım çevrim kayar.",
        ],
      ],
    },
  );
  add(
    "gunes-sistemi",
    "Aynı cetvelde dört iç gezegen",
    "Gezegenler yerinde dursun. Cetvelin sıfırını değiştirince dört yörüngenin altında yazan değerlerin nasıl değiştiğini izle.",
    [
      [
        "Sıfırı yerleştir",
        "Çizgi, ortalama yörünge ölçeğini astronomik birimle tarar. Bir astronomik birim yaklaşık Dünya–Güneş uzaklığıdır.",
      ],
      [
        "İç yörüngeleri geç",
        "Merkür yaklaşık 0,39, Venüs yaklaşık 0,72 astronomik birimdedir. Simgelerin çapları okunabilmek için büyütülmüştür.",
      ],
      [
        "Mars'a var",
        "Dünya 1,00, Mars yaklaşık 1,52 astronomik birimdedir. Bu ortak ölçek, gezegenlerin belirli bir andaki dizilişini vermez.",
      ],
    ],
    (p, t) => {
      if (p.choice) {
        p.dash(490, 90, 490, 297, sun);
        p.text(490, 78, "Referans · Dünya yörüngesi", 17, sun);
      }
      stars(p);
      const ticks = [
          ["Merkür", 0.387, 7, faint],
          ["Venüs", 0.723, 12, sun],
          ["Dünya", 1, 13, sky],
          ["Mars", 1.524, 10, red],
        ],
        X = (u) => 90 + 400 * u;
      p.glow(91, 190, 21, sun);
      p.line(92, 190, 723, 190, dim, 2);
      ticks.forEach(([n, d, r, c], i) => {
        p.dot(X(d), 190, r, c);
        p.line(X(d), 208, X(d), i % 2 ? 248 : 229, dim);
        p.text(X(d), i % 2 ? 262 : 244, n, 18, c);
        const offset = d - p.choice;
        if (1.524 * t >= d) p.text(X(d), 298, (offset > 0 && p.choice ? "+" : "") + fmt(offset, 2), 19, c);
      });
      const q = 1.524 * t;
      p.arrow(X(p.choice), 117, X(q), 117, sea, 3);
      p.dash(X(q), 121, X(q), 190, sea);
      p.dot(X(q), 117, 5, sea);
      p.line(X(p.choice), 107, X(p.choice), 127, sun, 3);
      p.text(
        400,
        345,
        (p.choice ? "Dünya yörüngesine göre fark " : "Taranan uzaklık ") +
          fmt(q - (p.choice ? 1 : 0), 2) +
          " AB",
        23,
      );
    },
    {
      label: "Uzaklık cetvelinin sıfır noktası",
      options: ["Güneş", "Dünya’nın yörünge uzaklığı"],
      results: [
        "Güneş’ten Mars’ın ortalama yörünge uzaklığı yaklaşık 1,52 AB’dir.",
        "Dünya’nın ortalama yörünge yarıçapını sıfır alırsan Mars’ın yarıçap farkı yaklaşık +0,52 AB çıkar. Bu işaretler gezegenlerin o andaki uzay mesafesi değildir.",
      ],
      captions: [
        null,
        [
          "Gezegenler aynı yerlerinde kalır. Cetvelin başlangıcı Dünya yörüngesi işaretine taşınır.",
          "İşaret bu referansın içindeyken fark eksi, dışına geçince artı olur.",
          "Dünya’nın ortalama yörünge yarıçapını sıfır alırsan Mars’ın yarıçap farkı yaklaşık +0,52 AB çıkar. Bu işaretler gezegenlerin o andaki uzay mesafesi değildir.",
        ],
      ],
    },
  );
  add(
    "kozmoloji-ve-evrenin-genislemesi",
    "Gökadalar arasına bir dalga sığdır",
    "Birlikte genişleyen ızgarada iki uzaklığı ve aralarındaki ışık dalgasının boyunu izle.",
    [
      [
        "İlk aralığı ölç",
        "İki gökada arasında ışığın dalga tepeleri işaretli. Model bir boyutlu bir uzay kesitini kullanır.",
      ],
      [
        "Ölçeği büyüt",
        "Izgara genişlerken eş hareketli gökadalar arasındaki mesafe ve ışığın dalga boyu aynı ölçek çarpanıyla büyür.",
      ],
      [
        "Oranı oku",
        "Ölçek yüzde elli büyüdüğünde dalga boyu da yüzde elli artar. Kozmolojik kırmızıya kayma bu örnekte z = 0,5 olur.",
      ],
    ],
    (p, t) => {
      stars(p);
      const a = 1 + (p.choice ? 0.25 : 0.5) * t,
        L = 380 * a,
        x = 400 - L / 2;
      for (const i of seq(9)) p.dash(x + (i * L) / 8, 109, x + (i * L) / 8, 260, dim);
      p.trace((u) => [x + L * u, 185 + 30 * wave(4 * u)], 0, 1, t > 0.5 ? red : sun, 4, 150);
      [x, x + L].forEach((X) => p.ellipse(X, 185, 22, 9, sky, null, 0, -0.4));
      p.text(400, 340, "Ölçek çarpanı " + fmt(a, 2) + "     ·     z = " + fmt(a - 1, 2), 22);
    },
    {
      label: "Son ölçek çarpanı",
      options: ["1,50", "1,25"],
      captions: [
        null,
        [
          "İki gökada ile aradaki ışığın dalga tepeleri çizimde ortak ölçek kullanır.",
          "Bu koşulda ilk uzaklık ve dalga boyu başlangıç değerinin 1,25 katına ulaşır.",
          "Son ölçek çarpanı 1,25 ise aynı dalga boyu %25 uzar ve z = 0,25 olur.",
        ],
      ],
      results: [
        "Dalga boyu %50 uzadığında z = 0,50 olur.",
        "Son ölçek çarpanı 1,25 ise aynı dalga boyu %25 uzar ve z = 0,25 olur.",
      ],
    },
  );
  add(
    "otegezegenler-ve-yasanabilir-bolge",
    "Gölgenin ışık eğrisindeki izi",
    "Soldaki gezegenin yıldızın kenarını geçtiği anı sağdaki eğride bul. Yıldızın bütün yüzeyini eşit parlaklıkta kabul ediyoruz.",
    [
      ["İlk temas", "Gezegenin önü yıldızın kenarına değince ışık azalmaya başlar. Hangi noktada azalma duruyor?"],
      ["Tam geçiş", "Gezegen hâlâ ilerliyor. Kapatılan alanın sabit kaldığını eğrinin hangi bölümünden anlayabilirsin?"],
      ["Son temas", "Yıldız yeniden tam parlaklığına kavuştuğunda grafiğin en alt noktasına dön. İki gezegenin bıraktığı çukurların derinliğini karşılaştır."],
    ],
    (p, t) => {
      stars(p);
      const R = 99, r = R * (p.choice ? 0.2 : 0.1);
      const pos = u => 210 + 308 * (u - 0.5);
      const angle = u => Math.acos(Math.max(-1, Math.min(1, u)));
      // Giriş ve çıkışta iki dairenin kesişim alanını iki daire parçasından hesapla.
      const loss = u => {
        const d = Math.abs(pos(u) - 210);
        if (d >= R + r) return 0;
        if (d <= R - r) return 100 * (r / R) ** 2;
        const a = angle((d*d + r*r - R*R) / (2*d*r));
        const b = angle((d*d + R*R - r*r) / (2*d*R));
        const segment = v => v - Math.sin(2*v) / 2;
        return 100 * (r*r * segment(a) + R*R * segment(b)) / (Math.PI * R*R);
      };
      p.glow(210, 188, 99, sun);
      p.dot(210, 188, R, sun);
      p.dot(pos(t), 188, r, deep, sky, 1.5);
      p.text(210, 49, p.choice ? "Yarıçap oranı 0,2" : "Yarıçap oranı 0,1", 23);
      p.text(610, 49, "Kalan ışık", 23, sea);
      for (const n of [0, 1, 2, 3, 4]) {
        const y = 104 + n * 43;
        p.text(452, y, "%" + (100 - n), 20, faint, "right");
        p.dash(468, y, 754, y);
      }
      const xy = u => [468 + 286 * u, 104 + 43 * loss(u)];
      p.trace(xy, 0, t, sea, 4, 140);
      p.dot(...xy(t), 6, white);
      p.text(210, 338, "Kayıp  %" + fmt(loss(t), 2), 24, sun);
      p.text(610, 338, "Parlaklık  %" + fmt(100 - loss(t), 2), 24, sea);
    },
    {
      label: "Gezegen / yıldız yarıçapı",
      options: ["0,1", "0,2"],
      results: [
        "Yarıçap oranı 0,1 iken ışığın %1’i kesildi. Eğrinin düz tabanında parlaklık %99’du.",
        "Yarıçap oranı 0,2 olunca ışığın %4’ü kesildi. Parlaklık %96’ya indi. Yarıçap iki katına, çukurun derinliği dört katına çıktı.",
      ],
    },
  );
  add(
    "takimyildiz-haritasi",
    "Bir deseni yandan görmek",
    "İlk bakışta dört yıldız gökyüzünde bir desen oluşturuyor. Soluk çizgi başlangıçtaki deseni gösteriyor. Yandan bakarken hangi yıldızların birbirinin önüne geçtiğini bu çizgiden izle.",
    [
      [
        "Gökyüzüne izdüşür",
        "Soldan sağa dört nokta, uzaktan bakıldığında tek bir kırık çizgiye benzer. Bağlantılar yalnızca deseni izlemeni kolaylaştırır.",
      ],
      [
        "Bakışını döndür",
        "Şematik dizilime yandan yaklaştıkça görüş çizgisi boyunca saklı uzaklıklar yatay konuma karışır.",
      ],
      [
        "Kırık çizgiyi yeniden oku",
        "Aynı takımyıldız doğrultusundaki yıldızlar çok farklı uzaklıklarda bulunabilir. Takımyıldız haritası öncelikle yön bildirir.",
      ],
    ],
    (p, t) => {
      stars(p);
      const a = 1.19 * t,
        coords = [
          [-190, 28, 84],
          [-70, -41, -130],
          [70, 19, 114],
          [185, -48, -60],
        ],
        project = ([x, y, z]) => [
          400 + x * Math.cos(a) + (p.choice ? 0 : z) * Math.sin(a),
          174 + y + (p.choice ? 0 : z) * Math.sin(a) * 0.26,
        ];
      const points = coords.map(project);
      const start = coords.map(([x, y]) => [400 + x, 174 + y]);
      p.path(start, "#8dbeff55", 2);
      start.forEach(([x, y], i) => {
        p.dot(x, y, 4, deep, faint, 1);
        p.dash(x, y, points[i][0], points[i][1], "#8dbeff77");
      });
      p.text(400, 48, "İlk desen ve dönen görünüm", 20, faint);
      p.path(points, dim, 2);
      points.forEach((q, i) => {
        p.glow(...q, [9, 7, 10, 8][i], i % 2 ? sky : sun);
        p.text(q[0], q[1] + 27, String.fromCharCode(65 + i), 17);
      });
      p.text(400, 344, "Dönüş açısı · " + fmt((a * 180) / Math.PI, 0) + "°", 22);
    },
    {
      label: "Yıldızların görüş doğrultusundaki yerleri",
      options: ["Farklı derinlikler", "Aynı derinlik"],
      captions: [
        null,
        [
          "Dört nokta görüş doğrultusunda aynı uzaklıktadır. İlk görünümde aralarına çizilen çizgiye bak.",
          "Yandan bakınca tek düzlem eğilir. Derinlik farkından kaynaklanan göreli yer değişimi görülmez.",
          "Bütün noktalar bir düzlemdeyse yandan bakış deseni yatay doğrultuda birlikte daraltır. Derinlik farkından gelen göreli kayma kaybolur.",
        ],
      ],
      results: [
        "Bakış değiştiğinde farklı derinliklerdeki yıldızlar birbirlerine göre kayar.",
        "Bütün noktalar bir düzlemdeyse yandan bakış deseni yatay doğrultuda birlikte daraltır. Derinlik farkından gelen göreli kayma kaybolur.",
      ],
    },
  );
  add(
    "yildiz-yasam-dongusu",
    "Genişleyen yıldız neden daha parlak olabilir?",
    "Model yıldızın yüzeyi soğurken yarıçapını büyüt. Yüzey alanıyla birim alan başına ışımanın çarpımını gör.",
    [
      [
        "Başlangıç yıldızını seç",
        "İlk karede yarıçap ve yüzey sıcaklığı birer referans birimidir. Çizimin rengi sıcaklığı nitel olarak simgeler.",
      ],
      [
        "Kabuğu genişlet",
        "Örnek yıldızın yarıçapı üç katına yaklaşırken yüzey sıcaklığı başlangıcın dörtte üçüne düşer.",
      ],
      [
        "Alan ile akıyı çarp",
        "Son durumda bağıl ışıtma 3² × 0,75⁴ ≈ 2,85 olur. Bu iki durum Stefan–Boltzmann bağıntısını gösterir.",
      ],
    ],
    (p, t) => {
      stars(p);
      const r = 1 + 2 * t,
        temp = 1 - (p.choice ? 0 : 0.25) * t,
        rad = 28 * r,
        col = !p.choice && t > 0.52 ? red : sun;
      p.glow(400, 179, rad, col);
      p.dot(400, 179, rad, col);
      p.arrow(400, 179, 400 + rad, 179, deep, 3);
      p.text(400, 309, "R / R₀ = " + fmt(r, 2) + "     T / T₀ = " + fmt(temp, 2), 20);
      p.text(400, 347, "L / L₀ = " + fmt(r * r * temp ** 4, 2), 24, sun);
    },
    {
      label: "Genişleme boyunca yüzey sıcaklığı",
      options: ["Dörtte bir azalıyor", "Sabit kalıyor"],
      results: [
        "Yarıçap üç katına ve sıcaklık başlangıcın dörtte üçüne geldiğinde ışınım gücü yaklaşık 2,85 kattır.",
        "Sıcaklık sabitken yarıçap üç katına çıkarsa yayılan güç dokuz katına ulaşır. Fark yalnız yeni yüzey alanından gelir.",
      ],
      captions: [
        null,
        [
          "Yıldızın yarıçapı önceki koşuldakiyle aynı biçimde büyür.",
          "Sabit yüzey sıcaklığı seçildiğinde renk sabit kalır. Güç değişimini yalnız alan oranıyla karşılaştır.",
          "Sıcaklık sabitken yarıçap üç katına çıkarsa yayılan güç dokuz katına ulaşır. Fark yalnız yeni yüzey alanından gelir.",
        ],
      ],
    },
  );
  publish();
})();
