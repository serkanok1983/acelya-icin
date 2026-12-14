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
    "Yamaçta bir litre hava",
    "Kıyıda bir litre kuru havayı izlemeye başla. Sarı kesik çizgi ilk sıcaklığı gösteriyor. Dağa tırmandıkça aşağıdaki iki ölçüden hangisi büyüyor?",
    [
      ["Havayı işaretle", "Kesikli çemberi esnek bir sınır gibi düşün. İçindeki havayı yol boyunca izliyoruz. Bu hava çevresiyle karışmıyor ve ısı alışverişi yapmıyor."],
      ["Yarım kilometre", "Dış basınç azaldıkça hava genişliyor. Çevresini iterken yaptığı iş için gereken enerjiyi nereden buluyor? Termometredeki düşüşü oku."],
      ["Aynı yolu tekrarla", "Başlangıç sıcaklığını değiştir. Son sıcaklıklar farklı olsa da termometrenin ilk işaretten ne kadar uzaklaştığını karşılaştır."],
    ],
    (p, t) => {
      const start = p.choice ? 15 : 20, temperature = start - 9.8 * t;
      // Kuru ideal gazda T V^(γ−1) sabit. γ ≈ 1,4. Sıcaklık oranı kelvin cinsinden.
      const volume = ((start + 273.15) / (temperature + 273.15)) ** 2.5;
      const y = 266 - 188 * t, x = 139 + 322 * t, r = 36 * Math.cbrt(volume);
      const air = p.c.createLinearGradient(0, 22, 0, 304);
      air.addColorStop(0, "#153552");
      air.addColorStop(1, "#3d777a");
      p.box(24, 24, 530, 290, air, null, 16);
      p.path([[25, 277],[117, 230],[186, 266],[298, 160],[374, 188],[470, 102],[554, 131],[554, 301],[25, 301]], null, 0, "#335466");
      p.path([[25, 296],[161, 293],[237, 261],[310, 224],[445, 176],[513, 121],[554, 146],[554, 314],[25, 314]], null, 0, "#183e48");
      p.path([[460, 164],[513, 121],[554, 146],[554, 157],[517, 143],[499, 156],[498, 146]], null, 0, "#bdd6d4");
      for (const [h, title] of [[78, "1 km"], [172, "0,5 km"], [266, "0 km"]]) {
        p.dash(104, h, 541, h, "#b6e0e144");
        p.text(93, h, title, 19, white, "right");
      }
      p.line(139, 266, x, y, sea, 4);
      p.dash(139, 266, 461, 78, white);
      p.dot(x, y, r, deep);
      p.c.save();
      p.c.setLineDash([6, 5]);
      p.dot(x, y, r, null, white, 3);
      p.c.restore();
      for (const i of seq(12)) {
        const a = tau * (i / 12 + (i % 2 ? t : -t));
        const b = r * (0.5 + 0.26 * wave(i / 6 + 2 * t));
        p.dot(x + b * Math.cos(a), y + b * Math.sin(a), 3.6, temperature > 15 ? sun : sky);
      }
      const mark = n => 305 - n * 12;
      p.box(611, 40, 18, 248, deep, dim, 9);
      p.box(616, mark(temperature), 8, 292 - mark(temperature), sea);
      p.dot(620, 294, 15, sea, deep, 3);
      for (let n = 5; n <= 20; n++) {
        p.line(634, mark(n), n % 5 ? 643 : 655, mark(n), faint);
        if (!(n % 5)) p.text(668, mark(n), n + " °C", 20, white, "left");
      }
      p.dash(567, mark(start), 659, mark(start), sun);
      p.dot(620, mark(temperature), 8, sea, white, 2);
      p.text(138, 356, Math.round(1000 * t) + " m", 25);
      p.text(406, 356, "Hacim  " + Math.round(volume * 1000) + " mL", 23, sun);
      p.text(671, 356, fmt(temperature, 1) + " °C", 26, sea);
    },
    {
      label: "Kuru paketin başlangıç sıcaklığı",
      options: ["20 °C", "15 °C"],
      results: [
        "Bir kilometrede sıcaklık 20 °C’den 10,2 °C’ye indi. Başlangıçtaki 1.000 mL hava artık yaklaşık 1.089 mL yer kaplıyor.",
        "Sıcaklık 15 °C’den 5,2 °C’ye indi. Başlangıçtaki 1.000 mL hava artık yaklaşık 1.090 mL yer kaplıyor. Sıcaklıktaki düşüş yine 9,8 °C.",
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
    "Bir yaprakta iki dönüş yolu",
    "Sarı nokta bir karbon atomu. Yol boyunca noktanın yanında ne zaman iki oksijen atomu, ne zaman bir yaprak gördüğüne dikkat et.",
    [
      ["Havadan yaprağa", "Bitki fotosentez sırasında havadan karbondioksit alıyor. İzlediğin karbon atomu yaprağın ürettiği şekerin yapısına katılıyor."],
      ["Yol ayrımı", "Sarı izin toprak çizgisini geçip geçmediğini kontrol et. Yaprakla taşınan karbon ile bitkinin solunumla verdiği karbon farklı yollar izliyor."],
      ["Son durağı bul", "Karbon yeniden bir karbondioksit molekülünde. Aynı son kareyi görmen iki yolun aynı sürede tamamlandığını gösterir mi?"],
    ],
    (p, t) => {
      const direct = p.choice === 1, a = smooth(phase(t, 0, 0.32));
      const fall = smooth(phase(t, 0.36, 0.64)), rise = smooth(phase(t, 0.71, 1));
      const leaf = u => [324 + 170 * u + 24 * wave(u), 148 + 125 * u];
      const position = u => {
        if (u < 0.34) {
          const k = smooth(phase(u, 0, 0.32));
          return [91 + 233 * k, 105 + 43 * k - 36 * Math.sin(Math.PI * k)];
        }
        const k = smooth(phase(u, 0.36, 0.64));
        if (!direct && u <= 0.71) return leaf(k);
        const f = smooth(phase(u, 0.71, 1));
        if (direct) return [324 + 195 * k + 187 * f, 148 - 69 * k + 16 * f - 24 * Math.sin(Math.PI * k)];
        return [494 + 212 * f, 273 - 178 * f - 42 * Math.sin(Math.PI * f)];
      };
      p.box(25, 247, 750, 66, "#66483e", null, 9);
      for (const i of seq(55)) p.dot(32 + (i * 61) % 735, 257 + (i * i * 47) % 52, 2 + i % 3, "#9e6e4d");
      p.line(26, 247, 774, 247, sea, 2);
      const drawLeaf = (x, y, angle, color) => {
        p.c.save();
        p.c.translate(x, y);
        p.c.rotate(angle);
        p.c.beginPath();
        p.c.moveTo(-52, 0);
        p.c.bezierCurveTo(-30, -32, 16, -27, 52, 0);
        p.c.bezierCurveTo(16, 27, -30, 32, -52, 0);
        p.c.fillStyle = color;
        p.c.fill();
        p.c.lineCap = "butt";
        p.line(-51, 0, 48, 0, deep, 2);
        for (const j of [-1, 1]) for (const k of [-27, -7, 13]) p.line(k, 0, k + 16, j * (k === 13 ? 11 : 16), deep, 2);
        p.c.restore();
      };
      p.path([[272, 247],[263, 196],[283, 170]], sea, 7);
      for (const side of [-1, 1]) p.path([[272,247],[272 + side * 23,283],[272 + side * 56,295]], "#c49770", 3);
      drawLeaf(220, 177, 0.41, "#59ab90");
      drawLeaf(309, 208, -0.23, "#4c997b");
      drawLeaf(...leaf(direct ? 0 : fall), -0.48 + (direct ? 0 : fall * 3.7), !direct && fall > 0.25 ? "#d4885c" : sea);
      p.trace(position, 0, t, sun, 3, 90);
      const [x, y] = position(t);
      const gas = t < 0.32 ? 1 - phase(a, 0.65, 1) : direct ? phase(fall, 0, 0.35) : phase(rise, 0, 0.3);
      if (gas > 0) for (const s of [-1, 1]) {
        p.line(x, y, x + s * 30 * gas, y, white, 3);
        p.dot(x + s * 30 * gas, y, 12 * gas, red, white, 1);
      }
      p.glow(x, y, 15, sun);
      p.dot(x, y, 12, sun, deep, 2);
      p.text(x, y, "C", 17, deep);
      p.text(82, 40, "Hava", 22, sky);
      p.text(105, 281, "Toprak", 22);
      p.text(400, 355, t < 0.32 ? "Fotosentez" : t < 0.36 ? "Yaprakta" : direct
        ? (t < 0.64 ? "Bitkinin solunumu" : "Havadaki CO₂")
        : t < 0.64 ? "Yaprak dökümü" : t <= 0.71 ? "Topraktaki yaprak" : t < 1 ? "Ayrıştırıcıların solunumu" : "Havadaki CO₂", 24, sun);
    },
    {
      label: "Yapraktan sonraki karbon yolu",
      options: ["Toprağa, ardından havaya", "Doğrudan solunuma"],
      results: [
        "İşaretli atom yaprakla toprağa indi. Yaprağı parçalayan canlıların solunumuyla karbondioksit içinde havaya döndü.",
        "Bitki solunum yaparken işaretli karbon atomu karbondioksitle havaya döndü. Sarı iz hep toprak çizgisinin üstünde kaldı.",
      ],
    },
  );
  add(
    "kent-planlama",
    "Köprünün iki ucunda",
    "Okul ve ev aynı hizada. Öğrenci karşı kıyıya geçmek için yolunu nerede uzatıyor? Yürüdükçe haritada renklenen yolu alttaki cetvelde birleştir.",
    [
      ["İki sabit nokta", "Evin ve okulun arasını cetvelle ölçersen 524 birim bulursun. Bu çizginin hangi bölümü yürünebilir bir sokak?"],
      ["Nehrin ortası", "Köprüye gelene kadar doğuya ve kuzeye kaç birim yürüdün? Karşı kıyıya geçtiğinde okulla aynı hizaya dönmek için hangi yönde yürümen gerekecek?"],
      ["Yolu aç", "Alt şeritte sarı parçalar doğuya, mavi parçalar kuzeye veya güneye yürüdüğün mesafeler. Kuzeye ve güneye attığın adımların toplama etkisi nedir?"],
    ],
    (p, t) => {
      const bridge = p.choice ? 241 : 73;
      const points = [[138, 241], [315, 241], [315, bridge], [485, bridge], [485, 241], [662, 241]];
      const total = 524 + 2 * (241 - bridge);
      const steps = t * total;
      p.box(47, 36, 706, 238, "#162f39");
      p.box(348, 35, 104, 240, water);
      for (const i of seq(16)) {
        const yy = 41 + (i * 37 + 85 * t) % 226, xx = 356 + (i * 37) % 69;
        p.line(xx, yy, xx + 15, yy, "#5793a7", 2);
      }
      for (const l of [49, 485]) {
        for (const y of [73, 157, 241]) p.line(l, y, l + 266, y, "#496273", 6);
        for (const x of [l, l + 89, l + 177, l + 266]) p.line(x, 36, x, 272, "#496273", 6);
        for (const i of seq(3)) for (const j of seq(2)) {
          const x = l + 11 + 89 * i, y = 85 + 84 * j;
          p.box(x, y, 65, 59, (i + j) % 2 ? "#265155" : "#314653", null, 6);
          if ((i + j) % 2) {
            for (const k of seq(3)) p.dot(x + 14 + 17 * k, y + (k === 1 ? 18 : 39), 9, "#437d70");
          } else {
            p.box(x + 10, y + 11, 16, 37, "#4b6271");
            p.box(x + 33, y + 11, 23, 18, "#526e78");
          }
        }
      }
      for (const y of p.choice ? [73, 241] : [73]) {
        p.box(311, y - 11, 178, 22, stone, faint);
        p.dash(319, y, 481, y, white);
      }
      p.dash(138, 241, 662, 241, faint);
      p.arrow(25, 103, 25, 61, white, 2);
      p.text(25, 41, "K", 17);
      for (const [x, name] of [[138, "Ev"], [662, "Okul"]]) {
        p.box(x - 16, 212, 32, 25, white);
        p.path([[x - 23, 212], [x, 194], [x + 23, 212]], null, 0, x === 138 ? red : sea);
        p.box(x - 5, 222, 10, 15, deep);
        p.box(x - 32, 165, 64, 28, deep, null, 8);
        p.text(x, 179, name, 20);
      }
      const ruler = n => 56 + n * 0.8;
      p.box(56, 294, 688, 13, deep, dim, 6);
      p.path(points, "#887e62", 4);
      let ran = 0, east = 0;
      let dot = points[0];
      for (const [[x, y], [X, Y]] of points.slice(1).map((q, i) => [points[i], q])) {
        const length = Math.abs(X - x) + Math.abs(Y - y);
        if (!length || steps <= ran) continue;
        const d = Math.min(length, steps - ran);
        const color = x === X ? sky : sun;
        if (x !== X) east += d;
        dot = [mix(x, X, d / length), mix(y, Y, d / length)];
        p.line(x, y, ...dot, color, 6);
        p.box(ruler(ran), 294, d * 0.8, 13, color, null, 1);
        ran += d;
      }
      p.line(ruler(steps), 287, ruler(steps), 316, white, 2);
      p.dot(...dot, 11, red, white, 3);
      p.text(136, 352, "Doğu  " + Math.round(east), 22, sun);
      p.text(396, 352, "Kuzey + güney  " + (Math.round(steps) - Math.round(east)), 22, sky);
      p.text(663, 352, "Toplam  " + Math.round(steps), 23);
    },
    {
      label: "Yaya bağlantısı",
      options: ["Mevcut köprü", "Yakın köprü açık"],
      results: [
        "Doğuya 524 birim, kuzeye 168 ve güneye 168 birim. Öğrenci toplam 860 birim yürüdü. İki dikey yol parçası öğrenciyi başlangıç hizasına geri getirdi.",
        "Öğrenci doğuya doğru 524 birim yürüdü. Yeni köprü, 168 birimlik iki yol parçasını da ortadan kaldırdığı için yol 336 birim kısaldı.",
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
    "Ay her noktayı kendine çekiyor",
    "Üç oku aynı çizgiden başlat. Her birinden Dünya’nın merkezindeki ivmeyi çıkarırsan geriye hangi yöne bakan oklar kalır?",
    [
      ["Üç çekim", "Ay sağda. Uzak kıyıda da Ay’a doğru bir ivme var. İlk üç okun ucunu merkez satırındaki okun ucuyla karşılaştır."],
      ["Ortak pay", "Kesikli çizgi merkezdeki okun ucunda başlıyor. Bu çizgi ile her okun ucu arasındaki farkı izle. Çizgi sıfıra taşındığında orta sırada ne kalıyor?"],
      ["Farkı büyüt", "Küçük farkları görmek için üç satıra aynı büyütmeyi uyguluyoruz. Sağa artı, sola eksi işareti verdik. Kıyılar arasındaki fark Ay uzaklaştığında nasıl değişti?"],
    ],
    (p, t) => {
      const d = p.choice ? 405500 : 363300;
      // SI birimlerinden µm/s² değerine geç. Konum şeması ölçekli değil.
      const a = delta => 4.903e18 / ((d - delta * 6371) * 1000) ** 2;
      const center = a(0), zero = 346;
      const remove = smooth(phase(t, 0.18, 0.62));
      const scale = mix(6, 112, smooth(phase(t, 0.64, 0.93)));
      const boundary = zero + center * (1 - remove) * scale;
      p.dot(140, 68, 39, water, sky, 2);
      p.ellipse(140, 68, 16, 39, null, dim);
      p.line(100, 68, 180, 68, faint, 1);
      for (const [x, color] of [[101, sky], [140, sea], [179, sun]]) p.dot(x, 68, 6, color, deep, 1);
      const moon = p.choice ? 718 : 650;
      p.dot(moon, 68, 24, "#ccd7e1");
      for (const [x, y, r] of [[-7,-9,5],[4,6,8],[13,-8,3]]) p.dot(moon + x, 68 + y, r, "#94a7bc");
      p.dash(197, 69, moon - 36, 69);
      p.text(401, 43, "Ay’a uzaklık  " + fmt(d, 0) + " km", 22);
      p.text(401, 96, "Şema ölçekli değildir", 17, faint);
      p.line(zero, 125, zero, 300, faint, 2);
      if (remove < 1) p.dash(boundary, 125, boundary, 300, sea);
      [-1, 0, 1].forEach((delta, i) => {
        const y = 152 + 60 * i;
        const acceleration = a(delta) - remove * center;
        const color = delta < 0 ? sky : delta > 0 ? sun : sea;
        const end = zero + acceleration * scale;
        p.text(36, y, ["Uzak kıyı", "Merkez", "Yakın kıyı"][i], 21, color, "left");
        p.line(173, y, 618, y, dim, 1);
        p.arrow(zero, y, end, y, color, 5, 13);
        p.dot(zero, y, 5, white);
        if (remove < 1 && delta) p.line(boundary, y + 15, end, y + 15, color, 4);
        p.text(754, y, (acceleration > 0.005 ? "+" : "") + fmt(Math.abs(acceleration) < 0.005 ? 0 : acceleration, 2), 23, color, "right");
      });
      p.text(400, 348, (remove === 0 ? "Ay’ın çekimi" : remove < 1 ? "Ortak ivme çıkarılıyor" : "Merkeze göre fark") + "  ·  µm/s²", 23);
    },
    {
      label: "Ay’ın Dünya’ya uzaklığı",
      options: ["Ay daha yakın", "Ay daha uzak"],
      results: [
        "363.300 km’de uzak kıyının farkı −1,27 µm/s², yakın kıyınınki +1,34 µm/s² oldu. Her iki ok da merkezden dışarı bakıyor.",
        "405.500 km’de iki ok yine dışarı bakıyor. Uzak kıyıda −0,92 µm/s², yakın kıyıda +0,96 µm/s² kaldı. İki farkın da büyüklüğü azaldı.",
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
    "İki tepe arasına bir cetvel koy",
    "Aynı ışığın dalga boyunu yola çıktığı anda ve daha sonra ölç. Karşılaştırmak için iki görüntüde de ortadaki tepeyi sabit tuttuk.",
    [
      ["İlk görüntü", "İki sarmal, gökadaları temsil ediyor. Aralarındaki işaretli bölgeye başlangıçta kaç tam dalga sığıyor? Tepeler arasındaki boşlukları say."],
      ["Tepeyi işaretle", "Üstteki dalga ilk ölçüm. Alttaki dalgada ortadaki tepeyle sağındaki tepe arasını ölç. İşaretli aralık uzarken ekrana yeni bir tepe eklendi mi?"],
      ["Kaymayı oku", "Cetveldeki son dalga boyundan 400 nm’yi çıkar. Farkı yine 400 nm’ye bölersen kırmızıya kaymayı, yani z değerini bulursun."],
    ],
    (p, t) => {
      const ratio = 1 + t * (p.choice ? 0.25 : 0.5);
      const step = 105 * ratio, lambda = 400 * ratio;
      const color = "hsl(" + (258 - 228 * phase(lambda, 400, 600)) + ", 82%, 74%)";
      const galaxy = x => {
        p.c.save();
        p.c.translate(x, 215);
        p.c.rotate(-0.48);
        p.c.scale(1, 0.67);
        for (const sign of [-1, 1]) {
          for (const i of seq(42)) {
            const r = 3 + i * 0.81, a = i / 8;
            p.dot(sign * r * Math.cos(a), sign * r * Math.sin(a), (i % 3 + 2) / 2, i % 4 ? sky : white);
          }
        }
        p.glow(0, 0, 10, sun);
        p.c.restore();
      };
      for (const i of [-2, -1, 0, 1, 2]) {
        p.line(400 + i * 105, 73, 400 + i * step, 179, dim, 2);
        p.dash(400 + i * step, 179, 400 + i * step, 254);
        p.dot(400 + i * 105, 73, 4, faint);
        p.dot(400 + i * step, 179, 5, color);
      }
      for (const [y, dx, col] of [[100, 105, "#c4acf8"], [206, step, color]]) {
        p.line(400 - 2 * dx, y, 400 + 2 * dx, y, dim, 1);
        p.trace(u => [400 + dx * u, y - 27 * Math.cos(tau * u)], -2, 2, col, 4, 140);
        p.line(400, y - 42, 400 + dx, y - 42, white, 2);
        for (const x of [400, 400 + dx]) p.line(x, y - 47, x, y - 37, white, 2);
      }
      p.text(137, 50, "İlk ölçüm", 22, faint);
      p.text(452, 32, "400 nm", 21);
      p.text(400 + step / 2, 143, fmt(lambda, 0) + " nm", 21);
      galaxy(365 - 2 * step);
      galaxy(435 + 2 * step);
      const spectrum = p.c.createLinearGradient(100, 0, 700, 0);
      ["#8565e3", "#536cea", "#1db9db", "#4fd9a8", "#d0e45e", "#ffc34a", "#ed7560"].forEach((col, i) => spectrum.addColorStop(i / 6, col));
      p.box(100, 282, 600, 18, spectrum, null, 4);
      const mark = 100 + 2 * (lambda - 400);
      p.line(mark, 278, mark, 306, white, 4);
      p.path([[mark - 7, 263], [mark, 273], [mark + 7, 263]], null, 0, white);
      for (const n of [400, 500, 600, 700]) p.text(100 + 2 * (n - 400), 320, n + " nm", 18, faint);
      p.text(400, 364, "Uzama  %" + fmt((ratio - 1) * 100, 1) + "     ·     z = " + fmt(ratio - 1, 3), 24);
    },
    {
      label: "Son ölçek çarpanı",
      options: ["1,50", "1,25"],
      results: [
        "İşaretli aralık 400 nm’den 600 nm’ye çıktı. Dalga boyu %50 uzadı ve z = 0,50 oldu. Gökadaların arasına hâlâ dört dalga sığıyor.",
        "Dalga boyu 400 nm’den 500 nm’ye çıktı. Aradaki 100 nm ilk değerin %25’i. Dört dalganın her biri uzadı ve z = 0,25 oldu.",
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
    "Büyüyen yıldızın yüzeyini say",
    "Sağdaki her karenin alanı ilk yıldızın yüzeyini temsil ediyor. Her karenin aydınlık kısmı, o kadar alandan çıkan gücün başlangıca göre payını gösteriyor.",
    [
      ["Bir kare", "Yıldızın ilk yarıçapını ve kelvin cinsinden yüzey sıcaklığını birer birim al. Başlangıçta bir kare dolu. Bu, yıldızın ilk ışıtması."],
      ["Dört kare", "Yarıçap iki katına çıkınca dört kareye ulaştın. Her kare ne kadar dolu? Yıldızın gücünü bulmak için aydınlık bölümleri topla."],
      ["Dokuz kare", "Dokuz karedeki aydınlık bölümlerin hepsini birleştir. Aynı büyüklükte iki yıldız, yüzey sıcaklıkları farklıyken ne kadar güç yayar?"],
    ],
    (p, t) => {
      stars(p);
      const r = 1 + 2 * t, temp = p.choice ? 1 : 1 - 0.25 * t;
      const rad = 37 * r, flux = temp ** 4;
      const warmth = p.choice ? 0 : t;
      // Renk şematik. Sağdaki alan ve aydınlık payı R² ve T⁴ ile ölçeklenir.
      const col = "#" + [255, 221 - warmth * 95, 126 - warmth * 38]
        .map(ch => Math.round(ch).toString(16).padStart(2, "0")).join("");
      p.glow(199, 184, rad, col);
      const glow = p.c.createRadialGradient(174, 161, 0, 199, 184, rad);
      glow.addColorStop(0, "#fff7d9");
      glow.addColorStop(0.77, col);
      glow.addColorStop(1, "#e5794d");
      p.dot(199, 184, rad, glow);
      for (const i of seq(48)) {
        const angle = i * 2.4;
        const dist = rad * Math.sqrt(i / 51);
        p.dot(199 + dist * Math.cos(angle), 184 + dist * Math.sin(angle), 1 + 0.018 * rad, "#a73d212b");
      }
      p.c.save();
      p.c.setLineDash([4, 6]);
      p.dot(199, 184, 37, null, "#9c5120", 2);
      p.c.restore();
      p.arrow(199, 184, 199 + rad, 184, deep, 4);
      p.dot(199, 184, 4, deep);
      p.text(200, 38, "Yarıçap  × " + fmt(r, 2), 23);
      p.text(200, 346, "Sıcaklık  × " + fmt(temp, 3), 23);
      const x = 477, base = 288, unit = 71;
      p.text(585, 38, "Alan  × " + fmt(r * r, 2), 23);
      for (const i of seq(3)) for (const j of seq(3)) {
        const left = x + i * unit, bottom = base - j * unit;
        p.box(left, bottom - unit, unit, unit, deep, dim, 0);
        const w = unit * phase(r, i, i + 1), h = unit * phase(r, j, j + 1);
        if (w > 0 && h > 0) {
          p.box(left, bottom - h, w, h, "#473e40", null, 0);
          p.box(left, bottom - h * flux, w, h * flux, col, null, 0);
          p.box(left, bottom - h, w, h, null, deep, 0);
        }
      }
      p.text(585, 319, "Birim alan başına  × " + fmt(flux, 3), 21, faint);
      p.text(585, 360, "Toplam güç  × " + fmt(r * r * flux, 2), 24, sun);
    },
    {
      label: "Genişleme boyunca yüzey sıcaklığı",
      options: ["Dörtte bir azalıyor", "Sabit kalıyor"],
      results: [
        "Dokuz karenin her biri yaklaşık %31,6 dolu. Toplam güç, başlangıçtaki gücün 9 × 0,75⁴ ≈ 2,85 katına ulaştı.",
        "Dokuz karenin hepsi dolu. Her birim alan aynı gücü yaymayı sürdürdü. Yıldızın toplam gücü yüzey alanıyla birlikte dokuz katına çıktı.",
      ],
    },
  );
  publish();
})();
