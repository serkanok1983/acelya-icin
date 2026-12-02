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
      p.trace((u) => [mix(159, 595, u), mix(216, 83, u)], 0, t, sea, 2.5, 45);
      const x = mix(159, 595, t),
        y = mix(216, 83, t),
        r = 30 + 12 * t;
      p.ellipse(x, y, r, r * (0.77 + 0.15 * t), deep, t > 0.5 ? sky : red, 3);
      for (const i of seq(8)) {
        const a = (tau * i) / 8 + t;
        p.dot(x + r * 0.68 * Math.cos(a), y + r * 0.49 * Math.sin(a), 3, t > 0.5 ? sky : red);
      }
      p.text(
        400,
        350,
        "Yükselme " + fmt(t, 1) + " km     ·     Paket sıcaklığı " + fmt(20 - 9.8 * t, 1) + " °C",
        20,
      );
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
        d = 420,
        clock = 21 * t;
      p.box(53, 97, 695, 181, deep, dim);
      p.line(70, 120, 728, 120, stone, 3);
      p.dot(x, y, 9, red);
      p.c.save();
      p.c.beginPath();
      p.c.rect(53, 97, 695, 181);
      p.c.clip();
      for (const [v, col] of [
        [d / 10, sun],
        [d / 20, sky],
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
      p.text(x + d, 71, "İstasyon • 60 km", 20);
      p.text(
        400,
        340,
        "t = " +
          fmt(clock) +
          " s     ·     " +
          (clock >= 20 ? "P ve S ulaştı" : clock >= 10 ? "P ulaştı" : "Cepheler yolda"),
        22,
      );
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
      p.text(400, 353, "Ana izotop  " + n + "     ·     Ürün  " + (64 - n), 23);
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
      for (const [a, b, c, start, end] of tracks) {
        const k = phase(t, start, end);
        if (!k) continue;
        p.arrow(...a, mix(a[0], b[0], k), mix(a[1], b[1], k), c, 4);
      }
      p.text(400, 347, "Sarı • kısa dalga      Mercan ve mor • uzun dalga", 20);
    },
  );
  add(
    "karbon-dongusu-ve-rezervuarlar",
    "Tek bir karbonu izle",
    "Bir karbon işaretini havadan yaprağa, sonra toprağa ve yeniden havaya taşı.",
    [
      ["Atmosferden yaprağa", "Bitki fotosentez yoluyla atmosferdeki karbonu organik maddede tutar."],
      [
        "Toprak rezervuarına geç",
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
      const pts = [
          [151, 94],
          [404, 170],
          [525, 272],
          [654, 99],
        ],
        i = Math.min(2, Math.floor(3 * t)),
        k = 3 * t - i;
      for (const j of seq(3)) p.dash(...pts[j], ...pts[j + 1], dim);
      const x = mix(pts[i][0], pts[i + 1][0], k),
        y = mix(pts[i][1], pts[i + 1][1], k) - 20 * Math.sin(Math.PI * k);
      p.glow(x, y, 12, sun);
      p.text(x, y - 23, "C", 20, sun);
      p.text(400, 346, ["Fotosentez", "Yaprak dökümü", "Ayrışma ve solunum"][i], 24);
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
    { label: "Yaya bağlantısı", options: ["Mevcut köprü", "Yakın köprü açık"] },
  );
  add(
    "levha-tektonigi",
    "Sırtın iki yanındaki şeritler",
    "Okyanus ortası sırtında oluşan kabuğun karşılıklı izlerini zamana göre aç.",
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
          const x1 = 400 + s * (width - a),
            x2 = 400 + s * (width - b);
          p.box(Math.min(x1, x2), 152, Math.abs(x2 - x1), 100, j % 2 ? water : "#79858b", null, 0);
        }
      }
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
      p.arrow(345, 111, 265, 111, sea);
      p.arrow(455, 111, 535, 111, sea);
      p.text(400, 340, "Sol ve sağ kayıt • eş zamanlı oluşum", 22);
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
      p.dot(674, 183, 30, stone, faint);
      const vals = [55, 83, 123];
      [258, 360, 461].forEach((x, i) => {
        p.dot(x, 183, 5, white);
        p.arrow(x, 183, x + vals[i] - 83 * t, 183, i === 1 ? white : sun, 4);
      });
      p.text(675, 241, "Ay", 19);
      p.text(400, 343, t > 0.97 ? "Merkeze göre fark ivmesi" : "Merkezin ortak ivmesi çıkarılıyor", 22);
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
      const a = tau * t,
        r = 103,
        X = 400,
        Y = 177;
      p.dot(X, Y, r, stone, dim, 2);
      for (let y = -r + 0.5; y < r; y += 1) {
        const w = Math.sqrt(r * r - y * y),
          c = Math.cos(a),
          left = t <= 0.5 ? c * w : -w,
          right = t <= 0.5 ? w : -c * w;
        if (right > left) p.line(X + left, Y + y, X + right, Y + y, "#efe2bb", 1.1);
      }
      p.text(400, 342, "Görünen aydınlık yüzey  %" + fmt(50 * (1 - Math.cos(a)), 0), 23, sun);
    },
  );
  add(
    "gunes-sistemi",
    "Aynı cetvelde dört iç gezegen",
    "Güneş'ten uzaklaşan bir ölçüm çizgisi ilerlet. Yörünge uzaklıklarını aynı doğrusal ölçekte gör.",
    [
      [
        "Güneş'i sıfıra al",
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
      });
      const q = 1.56 * t;
      p.arrow(88, 117, X(q), 117, sea, 3);
      p.text(400, 345, "Taranan uzaklık  " + fmt(q, 2) + " AB", 23);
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
      const a = 1 + 0.5 * t,
        L = 380 * a,
        x = 400 - L / 2;
      for (const i of seq(9)) p.dash(x + (i * L) / 8, 109, x + (i * L) / 8, 260, dim);
      p.trace((u) => [x + L * u, 185 + 30 * wave(4 * u)], 0, 1, t > 0.5 ? red : sun, 4, 150);
      [x, x + L].forEach((X) => p.ellipse(X, 185, 22, 9, sky, null, 0, -0.4));
      p.text(400, 340, "Ölçek çarpanı " + fmt(a, 2) + "     ·     z = " + fmt(a - 1, 2), 22);
    },
  );
  add(
    "otegezegenler-ve-yasanabilir-bolge",
    "Silüetin ışık bütçesi",
    "Bir gezegeni yıldız diskinin önünden geçir. Tam geçişte kaybolan ışıkla örtülen alanı karşılaştır.",
    [
      [
        "Geçiş öncesini gör",
        "Gezegen yıldız diskinin dışında iken ışık tam gelir. Bu model yıldız yüzey parlaklığını her yerde eşit sayar.",
      ],
      [
        "Silüeti merkeze getir",
        "Gezegen tam disk içine girdiğinde kayıp alan, iki yarıçapın oranının karesiyle belirlenir. Gezegen kendi ışığını eklemiyor.",
      ],
      [
        "Boyutu karşılaştır",
        "Yarıçap oranı 0,1 yerine 0,2 olduğunda tam geçiş derinliği yüzde birden yüzde dörde çıkar.",
      ],
    ],
    (p, t) => {
      stars(p);
      const r = p.choice ? 19.2 : 9.6,
        R = 96,
        x = 227 + 346 * t;
      p.glow(400, 174, 96, sun);
      p.dot(400, 174, R, sun);
      p.dot(x, 174, r, deep, sky, 1.5);
      const d = Math.abs(x - 400);
      let area = 0;
      if (d <= R - r) area = Math.PI * r * r;
      else if (d < R + r) {
        const u = (d * d + r * r - R * R) / (2 * d * r),
          v = (d * d + R * R - r * r) / (2 * d * R);
        area =
          r * r * Math.acos(u) +
          R * R * Math.acos(v) -
          0.5 * Math.sqrt((-d + r + R) * (d + r - R) * (d - r + R) * (d + r + R));
      }
      p.text(400, 342, "Yıldız ışığındaki kayıp  %" + fmt((100 * area) / (Math.PI * R * R), 2), 22);
    },
    { label: "Gezegen / yıldız yarıçapı", options: ["0,1", "0,2"] },
  );
  add(
    "takimyildiz-haritasi",
    "Bir deseni yandan görmek",
    "Aynı doğrultulara izdüşen dört yıldızın derinliklerini görünür kılmak için bakışı döndür.",
    [
      [
        "Gökyüzüne izdüşür",
        "Soldan sağa dört nokta, uzaktan bakıldığında tek bir kırık çizgiye benzer. Bağlantılar bakış kolaylığı için çizilmiştir.",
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
        project = ([x, y, z]) => [400 + x * Math.cos(a) + z * Math.sin(a), 174 + y + z * Math.sin(a) * 0.26];
      const points = coords.map(project);
      p.path(points, dim, 2);
      points.forEach((q, i) => {
        p.glow(...q, [9, 7, 10, 8][i], i % 2 ? sky : sun);
        p.text(q[0], q[1] + 27, String.fromCharCode(65 + i), 17);
      });
      p.text(400, 344, "Bakış yönü dönüşü  " + fmt((a * 180) / Math.PI, 0) + "°", 22);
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
        temp = 1 - 0.25 * t,
        rad = 28 * r,
        col = t > 0.52 ? red : sun;
      p.glow(400, 179, rad, col);
      p.dot(400, 179, rad, col);
      p.arrow(400, 179, 400 + rad, 179, deep, 3);
      p.text(400, 309, "R / R₀ = " + fmt(r, 2) + "     T / T₀ = " + fmt(temp, 2), 20);
      p.text(400, 347, "L / L₀ = " + fmt(r * r * temp ** 4, 2), 24, sun);
    },
  );
  publish();
})();
