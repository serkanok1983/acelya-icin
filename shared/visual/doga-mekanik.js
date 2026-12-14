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
    white,
    faint,
    dim,
    deep,
    water,
  } = window.DogaCizim;
  const { add, publish } = book();
  add(
    "akiskanlar-mekanigi",
    "Dar boğazdan aynı su geçer",
    "Boruya eşit zaman aralıklarıyla boya bırakılıyor. Girişte ve boğazda iki boya işareti arasındaki sarı ve turkuaz ölçüleri karşılaştır.",
    [
      ["Geniş giriş", "Aynı akım tüpü boyunca suyu temsil eden işaretler girişte birbirine yakındır."],
      ["Boğaz", "Kesit alanı yarıya indiğinde sıkıştırılamayan suyun ortalama hızı iki katına çıkar."],
      [
        "Yeniden genişleme",
        "Su yavaşlar. Yatay ve kayıpsız modelde boğazda düşen statik basınç yeniden yükselir.",
      ],
    ],
    (p, t) => {
      // Düz boğazın iki ucunda kesit doğrusal değişiyor. Hacim koordinatını
      // kesitin integraliyle kur, işaretleri bu koordinatta eşit aralıklarla taşı.
      const ratio = p.choice ? 0.75 : 0.5;
      const half = x => 58 * mix(ratio, 1, phase(Math.abs(x - 400), 100, 210));
      const volume = [0];
      for (let x = 55; x < 745; x++) volume.push(volume.at(-1) + half(x + 0.5) / 58);
      const totalVolume = volume.at(-1);
      const edge = seq(139).map(i => [55 + 5 * i, 198 - half(55 + 5 * i)]);
      p.path(
        [
          ...edge,
          ...edge
            .slice()
            .reverse()
            .map(([x, y]) => [x, 396 - y]),
        ],
        sky,
        3,
        water,
      );
      for (const y of [-0.68, -0.26, 0.26, 0.68]) {
        p.trace((x) => [x, 198 + y * half(x)], 55, 745, dim, 1);
        for (let i = 0; i < 13; i++) {
          // Aynı hacim koordinatını kesitin azaldığı bölgede daha uzun bir yola dönüştür.
          const aim = ((i / 13) * totalVolume + t * 357) % totalVolume;
          let a = 0, b = volume.length - 1;
          while (b - a > 1) {
            const k = Math.floor((a + b) / 2);
            if (aim < volume[k]) b = k;
            else a = k;
          }
          const x = 55 + a + (aim - volume[a]) / (volume[b] - volume[a]);
          p.dot(x, 198 + y * half(x), 4, x >= 300 && x <= 500 ? sun : sea);
        }
      }
      for (const [cx, gap, color, text] of [[128, totalVolume / 13, sea, "Giriş"], [400, totalVolume / (13 * ratio), sun, "Boğaz"]]) {
        p.text(cx, 53, text, 20, color);
        p.line(cx - gap / 2, 91, cx + gap / 2, 91, color, 3);
        for (const side of [-1, 1]) p.line(cx + side * gap / 2, 83, cx + side * gap / 2, 99, color, 3);
      }
      p.text(644, 73, "Debi sabit", 22);
      p.text(
        400,
        312,
        p.choice ? "Kesit alanı ¾ · Ortalama hız 4/3 kat" : "Kesit alanı ½ · Ortalama hız 2 kat",
        23,
        sun,
      );
    },
    {
      label: "Boğazdaki kesit alanı",
      options: ["Girişin yarısı", "Girişin dörtte üçü"],
      results: [
        "Alan yarıya inince ortalama hız iki katına çıkar. Boya damlaları eşit zaman aralıklarıyla bırakıldığı için düz boğazda iki işaret arasındaki uzaklık da iki katına çıkar.",
        "Alan girişin dörtte üçü olunca ortalama hız giriş hızının 4/3’ü olur. Düz boğazdaki iki işaretin arası da girişteki uzaklığın 4/3’üdür.",
      ],
      captions: [
        null,
        [
          "Birim derinlikli boruda aynı hacimsel debi giriş ve çıkıştan geçer.",
          "Boğaz bu kez giriş alanının dörtte üçünü açık bırakır. Noktaların hızlanması daha azdır.",
          "Sabit debide alan girişin dörtte üçü kalırsa ortalama hız 4/3 kat olur. Akış çizgileri daha az sıkışır.",
        ],
      ],
    },
  );
  add(
    "atislar",
    "Yürüyen iki gölgenin kesişimi",
    "Topun izlerini eşit zaman aralıklarıyla kaydet. Hava direncini dışarıda bırakınca yalnızca yerçekiminin iki hareket bileşenine etkisini görürsün.",
    [
      [
        "Yatay iz",
        "Mavi işaretler yatay konumu, kırmızılar yüksekliği gösterir. Yatay yönde kuvvet olmadığından yatay hız sabit kalır.",
      ],
      ["Yükselişin sonu", "Düşey hız tepede anlık olarak sıfır olur. Yatay hareket sürer."],
      [
        "Yere dönüş",
        "Düşey aralıklar yeniden açılır. Başlangıç yüksekliğine dönüşte düşey hızın yönü tersine dönmüştür.",
      ],
    ],
    (p, t) => {
      const samples = p.choice ? 6 : 12;
      const f = (u) => [98 + 606 * u, 314 - 808 * u * (1 - u)];
      p.line(76, 315, 730, 315, dim, 3);
      p.line(79, 76, 79, 315, dim, 3);
      p.trace(f, 0, 1, dim, 2);
      p.trace(f, 0, t, sea, 4);
      for (let i = 0; i <= Math.floor(t * samples); i++) {
        const [x, y] = f(i / samples);
        p.dot(x, y, 4, sun);
        p.dot(x, 316, 4, sky);
        p.dot(79, y, 4, red);
        if (i > 0) {
          const [prevX, prevY] = f((i - 1) / samples);
          p.line(prevX + 3, 332, x - 3, 332, sky, 3);
          if (i <= samples / 2) p.line(62, y + 2, 62, prevY - 2, red, 3);
        }
      }
      const [x, y] = f(t);
      p.dash(x, y, x, 315);
      p.dash(80, y, x, y);
      p.arrow(x, y, x + 57, y, sky, 3);
      p.arrow(x, y, x, y + 76 * (2 * t - 1), red, 3);
      p.glow(x, y, 11, sea);
      p.text(399, 48, "Düşey hız " + (t < 0.5 ? "↑" : t === 0.5 ? "0" : "↓") + "  ·  Yatay hız →", 21);
      p.dot(79, y, 6, red);
      p.dot(x, 315, 6, sky);
      p.text(399, 359, "Yatayda eşit adımlar", 20, sky);
    },
    {
      label: "Konum kayıtlarının sıklığı",
      options: ["12 eşit zaman aralığı", "6 eşit zaman aralığı"],
      results: [
        "On iki aralıkta yatay adımlar eşittir. Yukarı çıkarken düşey adımlar küçülür. Tepeden sonra düşey hızın yönü değişir ve düşey adımlar yeniden büyür.",
        "Altı aralıkta iki örnek arasındaki yatay uzaklık iki katına çıkar. Gölge işaretleri seyrekleşirken hareketin kendisi aynı kalır.",
      ],
    },
  );
  add(
    "basinc",
    "Aynı derinlikte iki pencere",
    "Biri düz, diğeri yukarı doğru genişleyen iki kaptaki sıvıların aynı derinlikteki etkisini karşılaştır.",
    [
      ["Yüzeyi bul", "Gösterge basıncını su yüzeyinden itibaren ölçüyoruz. Kapların üstü atmosfere açık."],
      ["Sensörleri indir", "İki sensör aynı derinliğe iner. Basınç okları her iki kapta aynı miktarda uzar."],
      [
        "Kabın biçimini ayır",
        "Aynı sıvı ve aynı derinlik için basınç aynıdır. Kapların içerdiği su miktarı farklı olabilir.",
      ],
    ],
    (p, t) => {
      const y = 100 + 190 * t;
      p.tank(104, 77, 172, 230, 0.9);
      p.path(
        [
          [430, 100],
          [681, 100],
          [600, 307],
          [511, 307],
        ],
        null,
        0,
        p.choice ? "#31586b" : water,
      );
      p.path(
        [
          [420, 77],
          [510, 307],
          [600, 307],
          [689, 77],
        ],
        faint,
        4,
      );
      p.line(431, 100, 681, 100, sea);
      for (const x of [191, 555]) {
        p.dash(x, 100, x, y);
        p.dot(x, y, 10, white);
        p.arrow(x + 14, y, x + 15 + 57 * t * (p.choice && x === 555 ? 2 : 1), y, sun);
        p.arrow(x - 14, y, x - 15 - 57 * t * (p.choice && x === 555 ? 2 : 1), y, sun);
      }
      p.text(
        395,
        349,
        p.choice ? "Aynı derinlikte sağ basınç iki kat" : "Aynı su yüksekliği → aynı gösterge basıncı",
        22,
        sun,
      );
    },
    {
      label: "Sağ kaptaki sıvının yoğunluğu",
      options: ["Aynı yoğunluk", "İki kat yoğunluk"],
      results: [
        "Aynı derinlikte iki kabın biçimi farklı olsa da gösterge basıncı aynı olur.",
        "Aynı derinlikte sağdaki sıvının yoğunluğu iki katına çıkınca gösterge basıncı iki kat olur.",
      ],
      captions: [
        null,
        [
          "İki sensör aynı derinlikte, sağdaki sıvı daha yoğundur.",
          "Sensörlerle birlikte alçaldıkça sağ kaptaki basınç oklarının boyunu soldakilerle karşılaştır.",
          "Aynı derinlikte sağdaki sıvının yoğunluğu iki katına çıkınca gösterge basıncı iki kat olur.",
        ],
      ],
    },
  );
  add(
    "basit-makineler",
    "Bir makara, iki taşıyıcı ip",
    "Hareketli makarayı yükseltirken iki ip parçasında kaybolan uzunluğu serbest uçta topla.",
    [
      ["İpi izle", "İpin bir ucu tavana bağlıdır. İp, yükün altındaki hareketli makaradan geçer."],
      ["İki kol kısalır", "Yük bir birim yükseldiğinde iki taşıyıcı kol da birer birim kısalır."],
      [
        "Yolu değiş tokuş et",
        "Serbest uç iki birim yol alır. Sürtünmesiz, sabit hızlı durumda çekme kuvveti yükün ağırlığının yarısıdır.",
      ],
    ],
    (p, t) => {
      const pull = p.choice ? 75 : 150,
        y = 249 - (pull * t) / 2,
        end = 126 + pull * t;
      p.line(155, 60, 630, 60, faint, 7);
      p.wheel(390, y, 25, (p.choice ? 2 : 4) * t);
      p.wheel(445, 88, 30, (p.choice ? -2.5 : -5) * t);
      p.path(
        [
          [365, 60],
          [365, y],
        ],
        sun,
        4,
      );
      p.arc(390, y, 25, 0, Math.PI, sun, 4);
      p.line(415, y, 415, 88, sun, 4);
      p.arc(445, 88, 30, Math.PI, tau, sun, 4);
      p.line(475, 88, 475, end, sun, 4);
      p.dot(365, 60, 6, sun);
      p.line(390, y, 390, y + 39, faint, 4);
      p.box(356, y + 37, 68, 44, water, sea);
      p.arrow(527, end - 30, 527, end + 18, sun);
      p.arrow(307, y + 15, 307, y - 25, sea);
      p.text(397, 353, "Çekilen ip 2h   ·   Yükün yükselişi h", 23, white);
    },
    {
      label: "Serbest uçtan çekilen ip",
      options: ["150 çizim birimi", "75 çizim birimi"],
      results: [
        "İdeal iki kollu düzende 150 birim ip çekmek yükü 75 birim kaldırır.",
        "75 birim ip çekilince yük 37,5 birim yükselir. İki taşıyıcı kol aynı miktarda kısalır.",
      ],
    },
  );
  add(
    "bilimsel-yontem-olcme-ve-belirsizlik",
    "Tek ölçümden dağılıma",
    "Aynı kenarın on iki ölçümünü izle. Sarı kesikli çizgi referansı, beyaz nokta o ana kadarki ortalamayı gösteriyor. Alttaki turkuaz çizgi en küçük ve en büyük okumanın arasını kaplıyor.",
    [
      [
        "İlk temas",
        "Cetveldeki bir okuma tek bir çizgi üretir. Bu çizgi tekrarların ne kadar dağılacağını söylemez.",
      ],
      [
        "Ölçümleri biriktir",
        "Aynı koşuldaki okumaları alt alta işaretle. Yakın sonuçlar bir küme oluşturur.",
      ],
      [
        "Referansı karşılaştır",
        "Referans çizgisinin kümenin dışında kalması sistematik farkı düşündürür. Tek başına saçılma bu farkı gidermez.",
      ],
    ],
    (p, t) => {
      p.box(90, 93, 620, 50, white);
      for (let i = 0; i <= 60; i++)
        p.line(100 + i * 10, 93, 100 + i * 10, 93 + (i % 10 === 0 ? 31 : i % 5 === 0 ? 22 : 12), deep, 2);
      const ref = 382;
      p.dash(ref, 147, ref, 334, sun);
      p.text(382, 364, "Referans", 18, sun);
      const positions = [416, 438, 408, 424, 436, 415, 429, 433, 421, 419, 442, 411].map(
        (x) => x - (p.choice ? 42 : 0),
      );
      const n = Math.min(12, 1 + Math.floor(t * 12));
      const readings = positions.slice(0, n);
      const average = readings.reduce((sum, x) => sum + x, 0) / n;
      const lo = Math.min(...readings), hi = Math.max(...readings);
      p.line(lo, 329, hi, 329, sea, 4);
      p.line(lo, 323, lo, 335, sea);
      p.line(hi, 323, hi, 335, sea);
      p.dot(average, 329, 5, white);
      readings.forEach((x, i) => {
        if (p.choice) {
          p.line(x, 156 + i * 14, x + 42, 156 + i * 14, dim, 1);
          p.dot(x + 42, 156 + i * 14, 2.5, faint);
        }
        p.line(x, 151 + i * 14, x, 161 + i * 14, sea, 4);
      });
      // Okuma çizgisi yerine ulaştığında yukarıdaki hesaba katılır.
      const next = Math.min(n, positions.length - 1);
      const x = positions[next];
      p.arrow(x, 48, x, 87, sky);
      if (n < positions.length) {
        const y = 119 + (37 + 14 * n) * (t * 12 - Math.floor(t * 12));
        p.line(x, 119, x, y, sky, 2);
        p.dot(x, y, 6, sky);
      }
      p.text(565, 282, "Açıklık · " + fmt((hi - lo) / 10) + " bölme", 18);
      p.text(565, 314, "Ort. − referans · " + fmt((average - ref) / 10, 2), 18, faint);
      p.text(565, 243, n + " ayrı okuma", 25, sea);
    },
    {
      label: "Cetvelin sıfır düzeltmesi",
      options: ["Düzeltme yok", "Ölçülerden sabit ofseti çıkar"],
      results: [
        "Okumalar birbirine yakın olsa da kümenin merkezi referansın sağında kalır.",
        "Her okumadan aynı ofset çıkarılınca küme referansa yaklaşır. Okumalar arası saçılma genişliği değişmez.",
      ],
      captions: [
        null,
        [
          "Her kayıttan sabit sıfır kayması çıkarılıyor. Soluk noktalar ilk okumaları gösteriyor.",
          "Sarı referans çizgisiyle beyaz ortalama noktasını karşılaştır. İki uçtaki turkuaz işaretlerin arasına kaç cetvel bölmesi sığıyor?",
          "Her okumadan aynı ofset çıkarılınca küme referansa yaklaşır. Okumalar arası saçılma genişliği değişmez.",
        ],
      ],
    },
  );
  add(
    "cift-sarkac",
    "Bir çift sarkacın iki sesi",
    "İki küçük salınım biçimini yan yana izle. Eşit kütle ve eşit uzunluk için yavaş ve hızlı hareket farklı yön desenleri üretir.",
    [
      ["Aynı yön", "Solda iki çubuk aynı tarafa eğilir. Uçtaki çubuğun açısı, üst çubuğunkinden büyüktür."],
      ["Karşı yön", "Sağdaki biçimde üst ve alt çubuklar ters yönlere eğilir."],
      [
        "Ritimleri karşılaştır",
        "Ters yönlü biçim daha hızlıdır. Bu düzenli örnek küçük açı yaklaşımındaki iki normal modu gösterir.",
      ],
    ],
    (p, t) => {
      for (const [x, s, mode] of [
        [220, 1, "Yavaş mod"],
        [580, -1, "Hızlı mod"],
      ]) {
        const a = (p.choice ? 0.095 : 0.19) * Math.cos(tau * t * (s === 1 ? 1.5 : 1.5 * (1 + Math.SQRT2))),
          b = s * Math.SQRT2 * a,
          x1 = x + 91 * Math.sin(a),
          y1 = 75 + 91 * Math.cos(a),
          x2 = x1 + 91 * Math.sin(b),
          y2 = y1 + 91 * Math.cos(b);
        p.dash(x, 65, x, 276);
        p.line(x - 45, 73, x + 45, 73, faint, 4);
        p.line(x, 75, x1, y1, sea, 5);
        p.line(x1, y1, x2, y2, sun, 5);
        p.dot(x1, y1, 12, sea);
        p.dot(x2, y2, 13, sun);
        p.text(x, 322, mode, 24, white);
      }
    },
    {
      label: "İki modun başlangıç sapması",
      options: ["Başvuru sapması", "Yarı sapma"],
      results: [
        "Eş uzunluk ve kütledeki iki küçük salınım modu farklı frekanslara sahiptir.",
        "Küçük açı modelinde ilk sapmayı yarıya indirmek iki ipin yayını küçültür. Modların frekans oranı aynı kalır.",
      ],
    },
  );
  add(
    "dairesel-hareket",
    "Hızı döndüren ok",
    "Çember üzerinde eşit aralıklarla hareket eden noktanın hızını teğette, ivmesini merkeze doğru gör.",
    [
      ["Bir konum seç", "Hız oku yola teğettir. Merkeze uzanan kesikli yarıçap ile dik açı yapar."],
      ["Teğeti taşı", "Cisim eşit zamanlarda eşit yaylar geçerken hız okunun uzunluğu sabit kalır."],
      ["Yönün değişimini bul", "Merkeze yönelen ivme hızın yönünü değiştirir. Bu örnekte sürat sabittir."],
    ],
    (p, t) => {
      const speed = p.choice ? 0.5 : 1,
        a = tau * speed * t - 0.9,
        x = 324 + 113 * Math.cos(a),
        y = 201 + 113 * Math.sin(a);
      p.dot(324, 201, 113, null, dim, 3);
      p.dot(324, 201, 5, white);
      p.dash(324, 201, x, y);
      p.dot(x, y, 12, sea);
      p.arrow(x, y, x - 82 * speed * Math.sin(a), y + 82 * speed * Math.cos(a), sun, 4);
      p.arrow(x, y, x - 62 * speed ** 2 * Math.cos(a), y - 62 * speed ** 2 * Math.sin(a), red, 4);
      p.labelPair(601, 167, "Teğet hız", "Sarı ok", sun);
      p.labelPair(601, 244, "İçe ivme", "Mercan ok", red);
    },
    {
      label: "Aynı çemberde hızın büyüklüğü",
      options: ["Başvuru hızı", "Yarı hız"],
      results: [
        "Bir tam tur boyunca hız teğet, ivme merkeze doğrudur.",
        "Aynı yarıçapta hız yarıya düşünce merkezcil ivme dörtte bire iner. Aynı sürede yalnız yarım tur tamamlanır.",
      ],
    },
  );
  add(
    "donme-dinamigi-ve-acisal-momentum",
    "Kütlelerin izinden dönüş hızına",
    "İki eş kütle merkeze çekilirken geride eşit zaman aralıklarıyla iz bırakıyor. Sağdaki şeritlerde yarıçapı ve açısal hızı başlangıç değerleriyle karşılaştır.",
    [
      ["Kütleyi uzağa koy", "İki kütleyi merkeze bağlayan çubuklar aynı uzunlukta. Başlangıçta birim zamandaki dönüş açısını ölçü al. Şeritlerdeki kesikli çizgiler ilk değerleri gösteriyor."],
      ["İçeri çek", "Merkezden art arda iki iz noktasına doğru birer çizgi çektiğini düşün. Aralarındaki açı büyüdükçe aynı sürede daha fazla dönüyorsun. Platforma dışarıdan tork uygulanmıyor."],
      [
        "Son turu izle",
        "Kütlelerin eksene uzaklığı yarıya inince eylemsizlik momenti dörtte bire düşer. Açısal momentum korunduğu için açısal hız dört katına çıkar. Bu hesapta platformun kendi eylemsizliğini ihmal ettik.",
      ],
    ],
    (p, t) => {
      const reduction = p.choice ? 0.25 : 0.5,
        u = 1 - reduction * t,
        r = 117 * u,
        a = (tau * 0.8 * (1 / u - 1)) / reduction,
        x = 211,
        y = 199;
      p.dot(x, y, 138, deep, dim, 2);
      for (let i = 0; i < 24; i++) {
        const b = (tau * i) / 24;
        p.line(
          x + 128 * Math.cos(b),
          y + 128 * Math.sin(b),
          x + 134 * Math.cos(b),
          y + 134 * Math.sin(b),
          faint,
        );
      }
      const position = (s, side) => {
        const v = 1 - reduction * s,
          angle = tau * 0.8 * s / v;
        return [x + side * 117 * v * Math.cos(angle), y + side * 117 * v * Math.sin(angle)];
      };
      for (const side of [-1, 1]) {
        const color = side > 0 ? sun : sea;
        p.trace((s) => position(s, side), 0, t, color + "80", 2, 100);
        for (let i = 0; i <= 26 * t; i++) p.dot(...position(i / 26, side), 4, color);
        const X = x + side * r * Math.cos(a),
          Y = y + side * r * Math.sin(a);
        p.line(x, y, X, Y, sky, 4);
        p.dot(X, Y, 15, color);
        p.dot(X - 4, Y - 4, 3, white);
      }
      p.dot(x, y, 7, sea);
      for (const [j, title, ratio, color] of [[0, "Yarıçap", u, sky], [1, "Açısal hız", 1 / u ** 2, sun]]) {
        const Y = 117 + j * 119;
        p.text(410, Y, title, 23, white, "left");
        p.text(720, Y, "× " + fmt(ratio, 2), 26, color, "right");
        p.box(410, Y + 24, 308, 22, deep, dim);
        p.box(410, Y + 24, 77 * ratio, 22, color);
        p.dash(487, Y + 13, 487, Y + 61, white);
      }
    },
    {
      label: "Kütlelerin son yarıçapı",
      options: ["Başlangıcın yarısı", "Başlangıcın dörtte üçü"],
      results: [
        "Noktasal kütlelerde dış tork yokken yarıçap yarıya indiğinde açısal hız dört kat olur.",
        "Yarıçap dörtte üçe inerse açısal hız 16/9 kata, yaklaşık 1,78 kata çıkar.",
      ],
      captions: [
        null,
        [
          "Mavi bağlantıların başlangıç uzunluğu ilk koşulla aynıdır.",
          "Kütleler merkeze doğru daha az yaklaşır. Tur hızını uzunluk oranıyla birlikte izle.",
          "Yarıçap dörtte üçe inerse açısal hız 16/9 kata, yaklaşık 1,78 kata çıkar.",
        ],
      ],
    },
  );
  add(
    "hareket-ve-grafikler",
    "Yolun zamana düşen izi",
    "Ray üzerindeki vagonun hareketiyle konum kaleminin bıraktığı izi karşılaştır.",
    [
      [
        "Bir zaman şeridi aç",
        "Alttaki yatay eksen zamanı gösterir. Kalemin yüksekliği vagonun başlangıçtan uzaklığıdır.",
      ],
      ["Aynı darbeleri say", "Eşit zaman darbelerinde vagonun yol üzerindeki işaretleri giderek açılır."],
      [
        "Eğimi oku",
        "Sabit ivmeyle hareket eden vagonun konum izi parabol olur. Eğimin büyümesi artan hızı gösterir.",
      ],
    ],
    (p, t) => {
      const position = (u) => (p.choice ? u : u * u);
      p.line(92, 113, 712, 113, faint, 4);
      p.cart(104 + 586 * position(t), 102, 62, sea, position(t) * 21);
      for (let i = 0; i <= Math.floor(t * 10); i++) p.dot(104 + 586 * position(i / 10), 126, 3, sun);
      const pt = (u) => [112 + 572 * u, 314 - 144 * position(u)];
      p.line(102, 317, 707, 317, faint);
      p.line(110, 318, 110, 153, faint);
      p.trace(pt, 0, t, sky, 4);
      p.dot(...pt(t), 6, sun);
      p.text(655, 344, "Zaman", 19, faint);
      p.text(136, 153, "Konum", 18, faint, "left");
    },
    {
      label: "Arabanın hareketi",
      options: ["Sabit ivme", "Sabit hız"],
      results: [
        "Eşit zaman aralıklarında konum işaretleri giderek açılır. Konum-zaman eğrisinin eğimi büyür.",
        "Sabit hızla aynı toplam yol eşit zamanlarda eşit parçalara ayrılır. Konum-zaman izi düz doğru olur.",
      ],
      captions: [
        null,
        [
          "Sabit hız seçildiğinde araba ilk andan başlayarak eşit sürede eşit yol alır.",
          "Her ölçüm anının izini düşür. Noktalar arasındaki yatay mesafe değişmiyor.",
          "Sabit hızla aynı toplam yol eşit zamanlarda eşit parçalara ayrılır. Konum-zaman izi düz doğru olur.",
        ],
      ],
    },
  );
  add(
    "is-enerji",
    "Yükseklik hız olur",
    "Sarı boncuğu pürüzsüz rayda serbest bırak. Mavi şerit yükseklikten gelen enerjiyi, turkuaz şerit hareket enerjisini gösteriyor. İki denemede de cetvelin tamamı üst çizgiden bırakılan boncuğun ilk enerjisini temsil ediyor.",
    [
      ["Tepede bırak", "Başlangıçta boncuk hareketsizdir. Yerçekimi potansiyel enerjisi en büyüktür."],
      [
        "Tabanı geç",
        "Kütle alçalırken sürat artar. Tabanı referans alırsan burada enerji bütünüyle kinetiktir.",
      ],
      [
        "Karşı yana tırman",
        "Enerji kaybı olmayan modelde boncuk aynı yüksekliğe ulaşır. Renkli şerit toplam enerjiyi sabit tutar.",
      ],
    ],
    (p, t) => {
      const x = (mb) => 390 + 276 * mb,
        y = (mb) => 290 - 162 * mb * mb;
      // Yatay izdüşüm yerine rayın yay uzunluğuyla zamanı hesapla.
      const energy = p.choice ? 0.5 : 1;
      const times = [0], count = 120;
      for (let i = 0; i < count; i++) {
        const q = Math.sqrt(energy) * Math.cos(Math.PI * (i + 0.5) / count);
        times.push(times[i] + Math.hypot(276, 324 * q));
      }
      const at = times[count] * t;
      let j = 0;
      while (j < count - 1 && times[j + 1] < at) j++;
      const angle = Math.PI * (j + (at - times[j]) / (times[j + 1] - times[j])) / count;
      const a = -Math.sqrt(energy) * Math.cos(angle);
      const v = 75 * Math.sqrt(energy) * Math.sin(angle);
      const direction = Math.atan2(-324 * a, 276);
      p.text(400, 53, "Üst çizgiye göre toplam enerji · %" + 100 * energy, 21, white);
      p.trace((q) => [x(q), y(q)], -1, 1, faint, 5);
      p.dash(104, 290 - 162 * energy, 676, 290 - 162 * energy, dim);
      p.arrow(x(a), y(a) - 12, x(a) + v * Math.cos(direction), y(a) - 12 + v * Math.sin(direction), sea);
      p.glow(x(a), y(a) - 12, 12, sun);
      p.box(167, 344, 466, 12, deep);
      p.box(167, 344, 466 * a * a, 12, sky);
      p.box(167 + 466 * a * a, 344, 466 * (energy - a * a), 12, sea);
      const potential = Math.round(100 * a * a);
      p.line(400, 340, 400, 360, white, 2);
      p.text(255, 320, "Potansiyel %" + potential, 18, sky);
      p.text(546, 320, "Kinetik %" + (100 * energy - potential), 18, sea);
    },
    {
      label: "Bırakma yüksekliği",
      options: ["Üst çizgiden", "Yarı yükseklikten"],
      results: [
        "Üst çizgiden bırakılan cisim çukurun dibinde başlangıçtaki potansiyel enerjisinin tamamını hareket enerjisine çevirir.",
        "Yarı yükseklikten bırakılan cisim için toplam mekanik enerji ve dipteki hareket enerjisi yarıya iner. Çubuklar ortak ölçeği kullanır.",
      ],
      captions: [
        null,
        [
          "Sarı boncuk yarı yükseklikten hareketsiz bırakılıyor. Enerjisi başlangıçta cetvelin yarısını kaplıyor.",
          "Boş bırakılan çubuk bölümü başvuru koşulunun enerji ölçeğini korur.",
          "Yarı yükseklikten bırakılan cisim için toplam mekanik enerji ve dipteki hareket enerjisi yarıya iner. Çubuklar ortak ölçeği kullanır.",
        ],
      ],
    },
  );
  add(
    "kaldirma-kuvveti",
    "Taşan suyun yerini tart",
    "Bir bloğu suya batır. Yerinden edilen suyun hacmi, bloğun su altında kalan kısmıyla birlikte artar.",
    [
      ["İlk temas", "Bloğun alt yüzü suya değer. Taşma ağzı yüzeyi aynı yükseklikte tutar."],
      [
        "Daha çok yer değiştir",
        "Blok indikçe yerinden edilen su yandaki toplama kabında birikir. Kaldırma kuvveti bunun ağırlığı kadardır.",
      ],
      [
        "Tam batış",
        "Blok tümüyle suya girdikten sonra daha derine inmesi, sabit yoğunluklu suda yer değiştirdiği hacmi artırmaz.",
      ],
    ],
    (p, t) => {
      const y = 66 + 100 * t;
      p.tank(120, 111, 322, 190, 0.78);
      const factor = p.choice ? 0.5 : 1,
        w = 67 * factor,
        left = 263 - w / 2;
      p.box(left, y, w, 77, sky, white);
      const surface = 153,
        sub = Math.min(77, Math.max(0, y + 77 - surface));
      if (sub) p.box(left, y + 77 - sub, w, sub, sea);
      p.line(263, 51, 263, y, white, 3);
      p.path(
        [
          [440, surface],
          [472, surface],
          [478, surface + 9],
        ],
        sea,
        4,
      );
      p.tank(515, 200, 115, 103, (sub / 77) * 0.59 * factor);
      if (t > 0.1 && t < 0.88) p.trace((u) => [479 + 44 * u, 163 + 106 * u * u], 0, 1, sea, 3);
      p.arrow(315, y + 75, 315, y + 76 - sub * 0.85 * factor, sun, 3);
      p.text(563, 334, "Toplanan su", 20, sea);
    },
    {
      label: "Daldırılan bloğun genişliği",
      options: ["Geniş blok", "Yarı genişlikte blok"],
      results: [
        "Aynı yüksekliğe kadar batırılan geniş blok daha fazla su taşırır.",
        "Derinlik ve çizimin dışına doğru kalınlık aynıyken yarı geniş blok yarı hacim yer değiştirir. Toplanan su ve kaldırma kuvveti yarıya iner.",
      ],
    },
  );
  add(
    "momentum-itme-ve-carpismalar",
    "Bir vagon ötekine yetişince",
    "Bir doğru üzerinde hareket eden eşit kütleli vagonları izle. Sağdaki başlangıçta duruyor. Üstteki iki şerit, toplam momentum ve kinetik enerjinin ilk değerlerine göre ne kadarının kaldığını gösteriyor.",
    [
      ["Yaklaşma", "Soldaki vagon sabit hızla gelir. Sağdaki, aynı kütlede ve başlangıçta durmaktadır."],
      ["Temas", "Kısa süreli temas kuvvetleri iki vagona eşit büyüklükte ve ters yönlerde itme verir."],
      [
        "Son hızları oku",
        "İdeal esnek çarpışmada ilk vagon durur, öteki ilk hızı devralır. Toplam momentum ve kinetik enerji korunur.",
      ],
    ],
    (p, t) => {
      const after = phase(t, 0.5, 1),
        a = 118 + 240 * Math.min(1, t / 0.5) + (p.choice ? 120 * after : 0),
        b = 434 + (p.choice ? 120 : 240) * after;
      p.line(68, 239, 740, 239, faint, 4);
      p.cart(a, 228, 76, sea, (a - 118) / 10);
      p.cart(b, 228, 76, sun, (b - 434) / 10);
      const v1 = t < 0.5 ? 1 : p.choice ? 0.5 : 0;
      const v2 = t < 0.5 ? 0 : p.choice ? 0.5 : 1;
      for (const [x, v, c] of [[a, v1, sea], [b, v2, sun]]) {
        p.arrow(x, 166, x + 69 * v, 166, c, 3);
        p.text(x, 137, v === 1 ? "v" : v === 0 ? "0" : "v/2", 19, c);
      }
      for (const [name, y, v, w] of [["Momentum", 52, v1, v2], ["Kinetik enerji", 87, v1 ** 2, v2 ** 2]]) {
        p.text(208, y, name, 19, white, "right");
        p.box(230, y - 7, 342, 14, dim);
        if (v) p.box(230, y - 7, 342 * v, 14, sea, null, 0);
        if (w) p.box(230 + 342 * v, y - 7, 342 * w, 14, sun, null, 0);
        p.text(628, y, "%" + Math.round(100 * (v + w)), 20);
      }
      p.text(a, 266, "m", 20, sea);
      p.text(b, 266, "m", 20, sun);
      if (Math.abs(t - 0.5) < 0.09) {
        p.arrow(386, 195, 341, 195, red, 4);
        p.arrow(405, 195, 450, 195, red, 4);
      }
    },
    {
      label: "Eş kütleli vagonların teması",
      options: ["Esnek çarpışma", "Birbirine tutunma"],
      results: [
        "Esnek çarpışmada ilk vagon durur ve ikincisi onun hızını alır.",
        "Vagonlar ilk hızın yarısıyla birlikte ilerler. Her biri ilk kinetik enerjinin dörtte birini taşır. Toplam kinetik enerji yarıya inerken toplam momentum korunur.",
      ],
      captions: [
        null,
        [
          "İlk vagon hareketli, eş kütleli ikinci vagon durgundur.",
          "Temasın ardından vagonlar ayrılmadan aynı hızda ilerler. Her birinin ivmelenmesi temas sırasında gerçekleşir.",
          "Birbirine tutunan eş kütleli vagonlar başlangıç hızının yarısıyla birlikte ilerler. Toplam momentum korunur.",
        ],
      ],
    },
  );
  add(
    "newton-hareket-yasalari",
    "Aynı çekişle iki kızak",
    "Sürtünmesiz zeminde eşit kuvvetler iki farklı kütleyi çeker. Aynı anda bırakılan kızakların izlerini karşılaştır.",
    [
      [
        "Eşit kuvvet uygula",
        "İki kızak da durgun başlar. Sarı oklar iki düzeneğe uygulanan eşit yatay kuvvetlerdir.",
      ],
      [
        "İzleri biriktir",
        "Zaman damgaları aynı aralıktadır. Kütlesi küçük olan kızakta izler daha hızlı açılır.",
      ],
      [
        "Yolu tart",
        "Aynı sürede iki kat kütleli kızak yarı yol gider. Sabit kuvvette ivme kütleye ters orantılıdır.",
      ],
    ],
    (p, t) => {
      for (const [y, m, col] of [
        [145, 1, sea],
        [278, 2, sky],
      ]) {
        const x = 130 + ((p.choice ? 237.5 : 475) * t * t) / m;
        p.line(78, y + 17, 725, y + 17, dim, 3);
        for (let i = 0; i <= Math.floor(t * 9); i++)
          p.dot(130 + ((p.choice ? 237.5 : 475) * (i / 9) ** 2) / m, y + 24, 3, col);
        p.box(x - 29, y - 35 * m, 58, 35 * m, col);
        p.text(x, y - 17 * m, m + "m", 18, deep);
        p.arrow(x + 34, y - 20, x + (p.choice ? 66.5 : 99), y - 20, sun, 4);
      }
    },
    {
      label: "İki kızağa uygulanan ortak kuvvet",
      options: ["F", "F/2"],
      results: [
        "Aynı F altında iki kat kütleli kızak yarı ivme kazanır.",
        "Kuvvet her ikisi için yarıya inince eşit sürede ulaşılan mesafeler de yarıya iner. İki kızağın ivme oranı korunur.",
      ],
    },
  );
  add(
    "sarkac",
    "Aynı sürede kaç salınım?",
    "Eş açıyla bırakılan iki sarkaçtan birinin ip uzunluğunu seç. Düğümlerin aynı anda nerede olduğunu izle.",
    [
      ["Birlikte bırak", "Her iki sarkaç düşeyle aynı küçük açıda başlar. Yerçekimi ivmesi ortaktır."],
      ["Yarı yolda say", "Uzun sarkaç karşı uca ulaştığında kısa sarkaç bir tam salınım yapmıştır."],
      [
        "Başlangıca dön",
        "Uzun sarkaç bir turunu bitirdiğinde kısa olan iki tur yapar. Küçük açılarda periyot ipin kareköküyle orantılıdır.",
      ],
    ],
    (p, t) => {
      for (const [x, L, n, col] of [
        [248, 184, 1, sea],
        [555, p.choice ? 184 : 46, p.choice ? 1 : 2, sun],
      ]) {
        const a = 0.22 * Math.cos(tau * t * n);
        p.line(x - 62, 72, x + 62, 72, faint, 4);
        p.dash(x, 72, x, 72 + L + 12);
        p.trace((q) => [x + L * Math.sin(q), 72 + L * Math.cos(q)], -0.22, 0.22, dim, 4);
        p.line(x, 72, x + L * Math.sin(a), 72 + L * Math.cos(a), col, 3);
        p.dot(x + L * Math.sin(a), 72 + L * Math.cos(a), 11, col);
        p.text(x, 326, n === 1 ? "İp uzunluğu · L" : "Kısa ip · L/4", 21, col);
      }
    },
    {
      label: "Sağdaki ipin uzunluğu",
      options: ["L/4", "L"],
      results: [
        "Sol sarkaç bir salınım yaparken çeyrek uzunluktaki sağ sarkaç iki salınım yapar.",
        "İp uzunlukları ve ilk açı eşitse iki sarkaç küçük açı modelinde birlikte salınır.",
      ],
      captions: [
        null,
        [
          "İkinci ipin uzunluğunu birincininkiyle eşitle. İkisi de aynı açıdan bırakılır.",
          "İki kütlenin denge noktasından geçişlerini ve dönüş anlarını karşılaştır.",
          "İp uzunlukları ve ilk açı eşitse iki sarkaç küçük açı modelinde birlikte salınır.",
        ],
      ],
    },
  );
  add(
    "serbest-dusme",
    "Eşit süreler, tek sayılı yollar",
    "Bir bilyenin düşüşünü eşit zaman aralıklarında dondur. Ardışık aralıkların uzunluğu tek sayılarla büyür.",
    [
      [
        "İlk aralık",
        "Hava direncinin ihmal edildiği modelde bilye durgun bırakılır. İlk aralıkta aldığı yolu bir birim say.",
      ],
      [
        "Dört anı işaretle",
        "Konum geçen sürenin karesiyle değişir. İkinci aralıkta üç, üçüncü aralıkta beş birim daha yol eklenir.",
      ],
      [
        "Bütünü topla",
        "Dördüncü aralık yedi birimdir. 1 + 3 + 5 + 7 toplamı, dört zaman birimi sonundaki 16 yol birimini verir.",
      ],
    ],
    (p, t) => {
      const y = (q) => 73 + (p.choice ? 121 : 242) * q * q;
      p.dash(318, 72, 318, 326);
      p.line(254, 318, 624, 318, dim, 3);
      for (let i = 0; i < 4; i++) {
        let a = i / 4,
          b = (i + 1) / 4;
        if (t < a) break;
        const yy = y(Math.min(t, b));
        p.line(369, y(a), 369, yy, i % 2 ? sky : sea, 8);
        if (t >= b) {
          p.text(410, (y(a) + y(b)) / 2, [1, 3, 5, 7][i] + "", 18, white);
          p.dot(318, y(b), 5, faint);
        }
      }
      p.glow(318, y(t), 12, sun);
      p.text(560, 181, "y ∝ t²", 32, sun);
    },
    {
      label: "Aynı süre için yerçekimi ivmesi",
      options: ["Başvuru ivmesi", "Yarı ivme"],
      results: [
        "Başvuru ivmesinde eşit dört süredeki yol parçaları 1, 3, 5, 7 oranındadır.",
        "İvme yarıya inince her süre diliminde alınan yol yarıya iner. Tek sayılı uzaklık oranları aynı kalır.",
      ],
    },
  );
  add(
    "tork-denge",
    "Desteğin iki yanında",
    "Sol yük destekten uzaklaşıyor. Her deneme boyunca iki ağırlık da sabit. Sağdaki yükün dengeyi korumak için hangi yönde ve ne kadar hareket ettiğini izle.",
    [
      [
        "Kolları ölç",
        "Dönme ekseni ortadaki üçgendir. Kuvvetin etkisini, eksene olan dik uzaklığıyla birlikte düşün.",
      ],
      [
        "Yükü dışa kaydır",
        "Sol yük sola, sağ yük sağa gidiyor. İkisi de destekten uzaklaşıyor. Sağ kolun uzunluğu kadar olan parçaları solda say.",
      ],
      [
        "Çarpımları eşleştir",
        "Büyük kuvvet yarı uzaklıkta durduğunda iki tork eşit ve zıt yönlüdür. Çubuk yatay kalır.",
      ],
    ],
    (p, t) => {
      const r = 104 + 116 * t;
      p.path(
        [
          [370, 285],
          [398, 230],
          [427, 285],
        ],
        sky,
        2,
        water,
      );
      p.line(110, 225, 697, 225, white, 5);
      p.dot(398, 225, 7, sun);
      for (const [x, m, c] of [
        [398 - r, 1, sea],
        [398 + r / (p.choice ? 3 : 2), p.choice ? 3 : 2, red],
      ]) {
        p.box(x - 23, 221 - 28 * m, 46, 28 * m, c);
        p.arrow(x, 245, x, 249 + 19 * m, c, 3);
        p.text(x, 315, m + " F", 22, c);
      }
      const parts = p.choice ? 3 : 2, unit = r / parts;
      for (let j = -parts; j <= 0; j++) {
        const start = 398 + j * unit;
        p.line(start + 3, 124, start + unit - 3, 124, j < 0 ? sea : red, 5);
      }
      p.dash(398, 128, 398, 218, faint);
      p.text(403, 61, p.choice ? "F × r = 3F × r/3" : "F × r = 2F × r/2", 25, sun);
      p.text(400, 368, "Sol kol · " + parts + " parça      Sağ kol · 1 parça", 19, white);
    },
    {
      label: "Sağdaki yük",
      options: ["2F", "3F"],
      results: [
        "2F büyüklüğündeki yük denge için sol kolun yarı uzaklığına yerleşir.",
        "3F büyüklüğündeki yükün denge uzaklığı sol kolun üçte biridir. Aynı sol kol uzunluğunda 3F yükü, 2F yüküne göre desteğe daha yakın durur.",
      ],
      captions: [
        null,
        [
          "Sol taraftaki F kuvvetinin moment kolu yine r’dir.",
          "Sol kol uzadıkça sağ kol da uzuyor. Sağ kolun uzunluğu kadar olan üç parça soldaki uzaklığı dolduruyor mu?",
          "3F büyüklüğündeki yükün denge uzaklığı sol kolun üçte biridir. Sağ yük büyürken sağ moment kolu kısalır.",
        ],
      ],
    },
  );
  add(
    "yay-kutle",
    "Dönüşleri sırayla işaretle",
    "Bloğu sağdan durgun hâlde bırak. Grafikte her aralık bir yarım periyot. İki koşulu aynı dönüş sayısında karşılaştır.",
    [
      ["Bırak", "Kesikli çizgi dengeyi gösteriyor. Başlangıç uzaklığını %100 kabul et. Saymaya blok sola gidip yön değiştirdiğinde başla."],
      ["Dönüşleri say", "Alt çizgideki her nokta bir uç konum. Aynı taraftaki iki tepe arasında kaç yarım periyot geçiyor?"],
      ["Üçüncü izi bul", "Üçüncü işareti kontrol et. İlk ve üçüncü dönüş aynı yanda. O iki anda hız sıfırken yayda depolanan enerjiyi nasıl karşılaştırırsın?"],
    ],
    (p, t) => {
      // u yarım periyot sayısı. Sinüs terimi, bırakma anında hızın tam sıfır olmasını sağlar.
      const beta = p.choice ? 0 : 0.4, n = 5 * t;
      const radius = u => Math.exp(-beta * u);
      const at = u => radius(u) * (Math.cos(Math.PI * u) + beta / Math.PI * Math.sin(Math.PI * u));
      const x = 400 + 170 * at(n), X = u => 102 + 119 * u;
      p.text(400, 44, "Dengeye uzaklık   ·   %" + fmt(100 * Math.abs(at(n)), 1), 23, sea);
      p.line(85, 78, 85, 165, faint, 5);
      p.line(85, 153, 701, 153, dim, 3);
      p.dash(400, 75, 400, 177, faint);
      p.spring(88, 126, x - 25, 126, 13, 13);
      p.box(x - 25, 101, 50, 50, sea);
      p.line(400, 81, x, 81, sea, 3);
      p.dot(x, 81, 5, sea);
      p.dash(X(0), 240, X(5), 240);
      for (const i of seq(6)) {
        const active = i <= n;
        p.dash(X(i), 184, X(i), 302);
        p.text(X(i), 323, i ? i : "Başla", 21, active ? sun : faint);
        if (active) p.dot(X(i), 240 - 48 * at(i), i === 3 ? 9 : 6, deep, i === 3 ? white : sun, 3);
      }
      p.trace(u => [X(u), 240 - 48 * at(u)], 0, n, sun, 3, 155);
      p.dot(X(n), 240 - 48 * at(n), 5, white);
      p.text(400, 367, n < 3 ? "Üçüncü dönüşü bekle" : "3. dönüş   ·   sol   ·   %" + fmt(100 * radius(3), 1), 22);
    },
    {
      label: "Salınım ortamı",
      options: ["Sönümlü", "İdeal sönümsüz"],
      results: [
        "Üçüncü dönüş solda. İlk uzaklığın yaklaşık %30,1’i kaldı. Aynı yandaki ilk ve üçüncü işaretin arası bir tam periyottur.",
        "Üçüncü dönüş yine solda. Enerji kaybı olmadığı için ilk uzaklığın %100’ü korundu. Birinci ve üçüncü işaret aynı yükseklikte.",
      ],
    },
  );
  publish();
})();
