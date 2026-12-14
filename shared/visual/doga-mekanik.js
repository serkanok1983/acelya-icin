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
    "İpin iki kolu birden kısalırsa",
    "İpin ucunu aşağı çek. Beyaz noktalar ipe vurulmuş boya işaretleri. Tavana bağlı koldaki işaretler yerinde dururken alttaki makara nasıl yükselebiliyor?",
    [
      ["İzi takip et", "Sol kolda bir işaret seç. Makara o işarete yaklaşıyor. Öteki koldaki işaretler ise makaradan daha hızlı yükseliyor."],
      ["İki boyu topla", "Yükün yükseldiği kadar her iki taşıyıcı kol da kısalıyor. Sağda turkuaz ve mavi parçaları uç uca ekleyip sarı şeritle karşılaştır."],
      ["İş hesabını kur", "Sabit hızda yükselen yükü iki kol birlikte taşır. Kayıpsız düzende her koldaki gerilme yükün ağırlığının yarısıdır. İki kat yol boyunca bu kuvveti uygulayınca ne kadar iş yaparsın?"],
    ],
    (p, t) => {
      const s = (p.choice ? 75 : 150) * t, h = s / 2;
      const y = 257 - h, end = 113 + s, r = 32;
      const rail = 38, fixed = 77;
      p.box(55, 26, 272, 12, dim);
      for (const i of seq(12)) p.line(63 + 22 * i, 26, 72 + 22 * i, 17, dim, 3);
      p.line(236, rail, 236, fixed, faint, 7);
      // Kayma yok. Soldaki ip duruyor. Hareketli makaranın sağ kenarı eksenden iki kat hızlı.
      p.wheel(172, y, r, -h / r, sky);
      p.wheel(236, fixed, r, s / r, faint);
      p.line(140, rail, 140, y, sea, 5);
      p.arc(172, y, r, 0, Math.PI, white, 5);
      p.line(204, y, 204, fixed, sky, 5);
      p.arc(236, fixed, r, Math.PI, tau, sun, 5);
      p.line(268, fixed, 268, end, sun, 5);
      p.dot(140, rail, 7, sea);
      // Boya noktalarının yerini ipin sabit ucundan itibaren yay uzunluğu belirler.
      const a = y - rail, b = a + Math.PI * r, c = b + y - fixed, d = c + Math.PI * r;
      for (let u = 18; u < d + end - fixed; u += 26) {
        const v = (u - a) / r, w = (u - c) / r;
        const point = u < a ? [140, rail + u]
          : u < b ? [172 - r * Math.cos(v), y + r * Math.sin(v)]
          : u < c ? [204, y + b - u]
          : u < d ? [236 - r * Math.cos(w), fixed - r * Math.sin(w)]
          : [268, fixed + u - d];
        p.dot(...point, 3.8, white, deep, 1);
      }
      p.line(172, y, 172, y + 45, white, 5);
      p.box(127, y + 43, 90, 45, water, sea, 6);
      p.text(172, y + 65, "Yük", 22);
      p.box(250, end, 36, 10, sun);
      p.arrow(310, end - 13, 310, end + 33, sun, 4);
      p.arrow(78, y + 75, 78, y + 29, sea, 4);
      p.dash(50, 346, 221, 346, faint);
      p.dash(72, y + 88, 125, y + 88, sea);
      p.text(173, 372, "Başlangıç yüksekliği", 20, faint);
      p.text(558, 51, "Çekilen ip", 24, sun);
      p.box(382, 84, 360, 25, deep, dim);
      p.box(382, 84, s * 2.4, 25, sun, null, 1);
      p.text(558, 140, fmt(s, 2) + " birim", 24, sun);
      p.text(558, 198, "İki koldaki kısalma", 23);
      p.box(382, 224, 360, 25, deep, dim);
      p.box(382, 224, h * 2.4, 25, sea, null, 1);
      p.box(382 + h * 2.4, 224, h * 2.4, 25, sky, null, 1);
      p.line(382 + s * 2.4, 79, 382 + s * 2.4, 114, white, 2);
      p.line(382 + s * 2.4, 219, 382 + s * 2.4, 254, white, 2);
      p.text(558, 284, fmt(h, 2) + " + " + fmt(h, 2), 24);
      p.text(558, 349, "Yük " + fmt(h, 2) + " birim yükseldi", 23, sea);
    },
    {
      label: "Serbest uçtan çekilen ip",
      options: ["150 çizim birimi", "75 çizim birimi"],
      results: [
        "Serbest uç 150 birim indi. İki koldan her biri 75 birim kısaldı ve yük 75 birim yükseldi. Üst makara yalnızca çekişin yönünü değiştirdi.",
        "Serbest uç 75 birim indi. Yük 37,5 birim yükseldi. İki kolun kısalmasını toplarsan 37,5 + 37,5 = 75 birim bulursun.",
      ],
      captions: [null, [
        "Çekiş mesafesini yarıya indirdin. İpin tavana bağlı ucu ile yükü taşıyan makaranın arasını izle.",
        "Sarı şerit daha kısa. Aynı anda uzayan turkuaz ve mavi şeritlerden hangisi yükün yükselişini tek başına veriyor?",
        "Kısa çekişte de yükü iki kol taşıyor. Çekme kuvveti aynı kalırken yapılan işin nasıl değiştiğini şeritlerden çıkar.",
      ]],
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
    "Hız okunun ucu da bir çember çizer",
    "Solda yarıçapı 4 m olan bir pist var. Sağda sarı hız okunun başlangıcını bir noktaya sabitledik. Pistte bir çeyrek tur döndüğünde sağdaki okun ucu ne kadar döner?",
    [
      ["Teğeti yakala", "Pistteki işaretin yönünü sarı hız oku gösteriyor. Oku sağa taşıdığımızda uzunluğunu ve yönünü koruyoruz."],
      ["Okun ucunu izle", "Sağdaki sarı okun ucu yeni bir çember çiziyor. Bu ucun hareket yönünü gösteren mercan okla soldaki merkeze dönük oku karşılaştır."],
      ["Dönüşü ölç", "Pistte bir tur bitti. Sağda da tam bir tur var. Sürat sabit kaldı, hızın yönü ise sürekli değişti. İvmenin yönünü sağdaki çemberin teğetinden de okuyabilirsin."],
    ],
    (p, t) => {
      const v = p.choice ? 2 : 4, accel = v * v / 4, a = v * tau * t / 4;
      const u = Math.cos(a), w = Math.sin(a), r = 112, speed = v * 23, arrow = accel * 24;
      const x = 198 + r * u, y = 197 + r * w, X = 601 - speed * w, Y = 197 + speed * u;
      p.text(198, 28, "Pist · " + fmt(360 * a / tau) + "°", 24);
      p.text(601, 28, "Hız uzayı", 24, sun);
      p.dot(198, 197, r, null, deep, 29);
      p.dot(198, 197, r + 15, null, dim, 2);
      p.dot(198, 197, r - 15, null, dim, 2);
      for (const i of seq(40)) {
        const b = i * tau / 40;
        p.arc(198, 197, r, b, b + 0.065, dim, 3);
      }
      p.arc(198, 197, r, 0, a, sea, 4);
      p.dot(601, 197, 92, null, dim, 2);
      if (p.choice) p.dot(601, 197, speed, null, dim, 2);
      p.arc(601, 197, speed, tau / 4, a + tau / 4, sun, 4);
      for (let i = 0; i <= 8 * t; i++) {
        const b = v * tau * i / 32;
        p.dot(198 + r * Math.cos(b), 197 + r * Math.sin(b), 4, white);
        p.dot(601 - speed * Math.sin(b), 197 + speed * Math.cos(b), 4, white);
      }
      p.dash(198, 197, x, y, faint);
      p.dot(198, 197, 5, sea);
      p.dot(601, 197, 5, sun);
      p.arrow(601, 197, X, Y, sun, 5, 14);
      p.arrow(x, y, x - speed * w, y + speed * u, sun, 5, 14);
      for (const [xx, yy] of [[x, y], [X, Y]]) p.arrow(xx, yy, xx - arrow * u, yy - arrow * w, red, 5, 12);
      p.path([[x - 15 * u, y - 15 * w], [x - 15 * (u + w), y + 15 * (u - w)], [x - 15 * w, y + 15 * u]], white, 2);
      p.dot(x, y, 9, sea, deep, 2);
      p.dot(X, Y, 4, white);
      p.text(198, 363, "Sürat " + v + " m/s", 24, sun);
      p.text(601, 363, "İvme büyüklüğü " + accel + " m/s²", 23, red);
    },
    {
      label: "Aynı çemberde hızın büyüklüğü",
      options: ["Başvuru hızı", "Yarı hız"],
      results: [
        "4 m/s süratle bir tur tamamlandı. Sarı hız oku her an mercan ivme okuna dikti. Merkezcil ivmenin büyüklüğü 4²/4 = 4 m/s².",
        "2 m/s süratle aynı sürede yarım tur tamamlandı. İki ok yine 90° açı yaptı. İvme 2²/4 = 1 m/s² oldu. Hız çemberinin yarıçapı da dönme hızı da yarıya indi.",
      ],
      captions: [null, [
        "Pistin yarıçapını değiştirmedik. Sürat yarıya indiğinde sağdaki hız oku soluk halkanın neresine kadar uzanıyor?",
        "Sarı okun ucu hem daha küçük bir çemberde ilerliyor hem de aynı sürede daha az açı tarıyor. Bu iki değişim mercan oku nasıl etkiliyor?",
        "Aynı sürede yarım tur attın. Küçük hız çemberinin teğetine ve pistin merkezine yönelen iki mercan oku karşılaştır.",
      ]],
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
    "Aynı ray, iki ayrı kayıt",
    "Vagon dört saniyede 16 metre gidiyor. Tekerleklerin altında her saniye bir işaret beliriyor. Bu işaretlerin aralıklarını aşağıdaki iki grafikte de bulabilir misin?",
    [
      ["İlk saniyeyi ölç", "Vagon durgun başlıyor. İlk iki beyaz noktanın arasını ölç. Soldaki grafikte aynı saniyede kalemin ne kadar yükseldiğine bak."],
      ["Alanı biriktir", "Sağda her renk bir saniyeye ait. Hız ile süreyi çarptığında metre elde edersin. Renkli alanın büyüklüğü hangi iz aralığıyla eşleşiyor?"],
      ["Kaydı geri oku", "Sağdaki üçgenin tabanı 4 s, yüksekliği 8 m/s. Alanını bulup soldaki son konumla karşılaştır. Son saniyede vagonun katettiği mesafeyi hangi renk gösteriyor?"],
    ],
    (p, t) => {
      const time = 4 * t, position = s => p.choice ? 4 * s : s * s, velocity = s => p.choice ? 4 : 2 * s;
      const d = position(time), v = velocity(time), x = s => 80 + 40 * position(s), tones = [sea, sky, sun, red];
      const X = s => 72 + 72 * s, Y = s => 322 - 8 * position(s), V = s => 322 - 16 * velocity(s);
      p.text(80, 27, fmt(time, 2) + " s", 23, white);
      p.text(400, 27, "Konum " + fmt(d, 2) + " m", 23, sea);
      p.text(703, 27, "Hız " + fmt(v, 2) + " m/s", 22, sun);
      for (const j of seq(35)) p.box(54 + 20 * j, 96, 8, 13, dim, null, 1);
      p.line(42, 97, 758, 97, faint, 3);
      p.cart(x(time), 86, 58, sea, d * 4);
      p.box(x(time) - 14, 45, 28, 15, water, sea, 3);
      p.dash(x(time), 87, x(time), 119, white);
      for (const j of [0, 1]) {
        const dx = 368 * j;
        for (const k of [1, 2, 3, 4]) {
          p.line(dx + X(k), 194, dx + X(k), 322, dim, 1);
          p.line(dx + X(0), 322 - 32 * k, dx + X(4), 322 - 32 * k, dim, 1);
        }
        p.line(dx + X(0), 322, dx + X(4) + 6, 322, faint);
        p.line(dx + X(0), 322, dx + X(0), 186, faint);
        p.text(dx + X(0) - 12, 194, j ? "8" : "16", 20, white, "right");
        p.text(dx + X(0) - 12, 258, j ? "4" : "8", 20, white, "right");
        p.text(dx + X(2), 162, j ? "Hız (m/s)" : "Konum (m)", 23, j ? sun : sea);
        for (const k of seq(5)) p.text(dx + X(k), 350, k + " s", 19, faint);
      }
      for (let k = 0; k < 4 && k < time; k++) {
        const b = Math.min(time, k + 1), tone = tones[k], x0 = 368 + X(k), x1 = 368 + X(b);
        p.box(x(k), 115, x(b) - x(k), 12, tone, null, 0);
        p.trace(s => [X(s), Y(s)], k, b, tone, 5, 20);
        p.path([[x0, 322], [x0, V(k)], [x1, V(b)], [x1, 322]], null, 0, tone + "96");
        p.line(x0, V(k), x1, V(b), tone, 4);
      }
      for (let k = 0; k <= time; k++) {
        p.dot(x(k), 121, 6, white, deep, 2);
        p.dot(X(k), Y(k), 5, white);
      }
      p.dash(X(time), 322, X(time), Y(time), faint);
      p.dot(X(time), Y(time), 7, sea, white, 2);
      p.dot(368 + X(time), V(time), 7, sun, white, 2);
      p.text(400, 383, "Renkli alanların toplamı   " + fmt(d, 2) + " m", 21);
    },
    {
      label: "Arabanın hareketi",
      options: ["Sabit ivme", "Sabit hız"],
      results: [
        "Birer saniyelik aralıklarda 1, 3, 5 ve 7 m gidildi. Son aralık ilkinin yedi katı. Konum eğrisinin eğimi artarken hız grafiğindeki üçgenin alanı 16 m oldu.",
        "Her saniye 4 m gidildi. İlk ve son aralık eşit. Konum grafiği sabit eğimli bir doğru, hız grafiğinin altında kalan alan 4 s × 4 m/s = 16 m.",
      ],
      captions: [null, [
        "Vagon başlangıç çizgisini 4 m/s hızla geçiyor. İlk iki beyaz işaret arasındaki uzaklığı okuyup bir sonraki aralığı tahmin et.",
        "Konum grafiğinde her saniyede aynı yüksekliği tırmanıyorsun. Sağdaki eşit dikdörtgenlerden her biri rayın hangi bölümüne karşılık geliyor?",
        "Dört dikdörtgen de aynı genişlikte ve aynı yükseklikte. Alanlarını topla. Sabit ivmeli vagonun aldığı yol ile arada fark kaldı mı?",
      ]],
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
    "Aynı kuvvetle çekilen iki kızak",
    "İki kızak da duruyor. Alt kızağın kütlesi üsttekinin iki katı. Sürtünmesiz pistte ikisini eşit kuvvetle dört saniye çek. Araları açılırken hangi sayaçlar birlikte ilerliyor?",
    [
      ["Çekişi başlat", "Her kızağa yatayda 2 N kuvvet etki ediyor. İki sarı okun boyu aynı. Kızakların altında birer saniye arayla noktalar beliriyor."],
      ["İzleri eşleştir", "Aynı anda oluşan izleri bul. İki kızak da hızlanıyor. Bir saniye içinde hızları aynı miktarda mı artıyor?"],
      ["Kütleyle çarp", "Her kızağın hızını kendi kütlesiyle çarp. İki sonuç da kuvvetin süreyle çarpımına eşit. Gidilen yollar farklıyken bu eşitlik nasıl sağlanıyor?"],
    ],
    (p, t) => {
      const force = p.choice ? 1 : 2, time = 4 * t;
      p.text(72, 30, fmt(time, 3) + " s", 24, white);
      p.text(416, 30, "Her kızağa " + force + " N", 24, sun);
      p.text(710, 30, "Hız ve yol", 22, faint);
      for (const [m, y, tone] of [[1, 137, sea], [2, 288, sky]]) {
        const a = force / m, speed = time * a, d = time * speed / 2;
        const X = u => 78 + 13.75 * a * u ** 2, x = X(time);
        p.box(29, y + 1, 590, 11, deep);
        p.line(29, y, 619, y, faint, 2);
        for (const i of seq(17)) p.line(78 + i * 27.5, y, 78 + i * 27.5, y + (i % 4 ? 5 : 12), faint, 1);
        p.line(78, y + 23, x, y + 23, tone, 4);
        for (let i = 0; i <= time; i++) p.dot(X(i), y + 23, 5, white, deep, 2);
        p.dash(x, y - 16, x, y + 23, faint);
        p.path([[x - 32, y - 4], [x + 25, y - 4], [x + 36, y - 16]], tone, 5);
        for (const i of seq(m)) {
          p.box(x - 27, y - 35 - 28 * i, 54, 26, tone, null, 3);
          p.text(x, y - 22 - 28 * i, "1 kg", 19, deep);
        }
        p.arrow(x + 30, y - 23, x + 30 + 34 * force, y - 23, sun, 4, 12);
        p.text(710, y - 34, fmt(speed, 2) + " m/s", 23, tone);
        p.text(710, y + 23, fmt(d, 2) + " m", 23);
      }
      p.box(30, 339, 740, 47, deep);
      const sign = force * Math.round(time * 1000) === Math.round(force * time * 1000) ? "=" : "≈";
      p.text(400, 362, "Her kızağa verilen itme    " + force + " N × " + fmt(time, 3) + " s " + sign + " " + fmt(force * time, 3) + " N·s", 22, sun);
    },
    {
      label: "İki kızağa uygulanan ortak kuvvet",
      options: ["F", "F/2"],
      results: [
        "Dört saniyede 1 kg’lık kızak 16 m, 2 kg’lık kızak 8 m gitti. Ağır kızağın ivmesi ve aldığı yol diğerinin yarısı. İkisinin de momentumu 8 kg·m/s.",
        "Her iki kızağa da 1 N uygulandığında yollar 8 m ile 4 m oldu. Ağır kızak yine yarı yol gitti. Her kızağın kazandığı momentum bu kez 4 kg·m/s.",
      ],
      captions: [null, [
        "Her bir kızağa uygulanan kuvveti 1 N’a indirdik. Aynı kütleleri aynı süre boyunca çekiyoruz. İlk izlerin nerede belirdiğine bak.",
        "İkinci saniyede iki kızağın hızını oku. Kütleyi iki katına çıkarmak ile kuvveti yarıya indirmenin ivmeye etkilerini karşılaştır.",
        "İki kızak da önceki denemede gittiği yolun ne kadarını aldı? Hızlar ve alttaki itme değeriyle hesabını sına.",
      ]],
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
    "Düşen bilyeden büyüyen kareye",
    "Bilyeyi havasız ortamda durgun hâlde bırak. Her yarım saniyede bir yolun rengi değişiyor. İlk yarım saniyede alınan yolu sağdaki bir kutuya sığdır. Sonraki renkler kaç kutu doldurur?",
    [
      ["Birimi kur", "Bu modelde ivmeyi 10 m/s² alıyoruz. İlk yarım saniye bitince düşülen mesafeyi oku. Her kutu bu kadar yolu temsil ediyor."],
      ["Köşeyi tamamla", "İkinci renk ilk kutunun yanına ve altına yayılıyor. İkiye iki bir kare kurmak için ilk kutuya kaç kutu daha ekledin?"],
      ["Son sırayı say", "Son rengin doldurduğu kutuları say. Dörde dört karede toplam kaç kutu var? Bunları ilk aralığın yoluyla çarparak bilyenin düşüş mesafesini kontrol et."],
    ],
    (p, t) => {
      const g = p.choice ? 5 : 10, n = 4 * t, units = n * n, scale = g / 8;
      const y = u => 76 + 12.8 * scale * u, Y = y(units), tone = [sea, sky, sun, red];
      p.text(116, 30, "g = " + g + " m/s²", 23, white);
      p.text(342, 30, fmt(2 * t, 2) + " s", 24);
      p.text(586, 30, "1 kutu = " + fmt(scale, 3) + " m", 23, sea);
      p.dash(192, 76, 192, 332, faint);
      for (let j = 0; j <= 20; j++) {
        const yy = 76 + 12.8 * j;
        p.line(105 - (j % 5 ? 0 : 10), yy, 118, yy, faint);
        if (j % 5 === 0) p.text(81, yy, j + " m", 20, faint, "right");
      }
      for (let i = 0; i < 4; i++) {
        const start = i * i, stop = (i + 1) ** 2;
        if (units >= start) {
          p.box(267, y(start), 26, y(Math.min(stop, units)) - y(start), tone[i], null, 0);
          p.dot(192, y(start), 4, white);
          p.dash(208, y(start), 266, y(start));
        }
        // Her yeni kenara bir sütun, ardından ortak köşe hariç bir satır eklenir.
        for (let k = 0; k < 2 * i + 1; k++) {
          const x0 = 461 + 64 * (k <= i ? i : 2 * i - k), y0 = 76 + 64 * Math.min(k, i);
          p.box(x0, y0, 58, 58, deep, dim, 5);
          const amount = phase(units, start + k, start + k + 1);
          if (amount > 0) p.box(x0, y0 + 58 * (1 - amount), 58, amount * 58, tone[i], null, 5);
          if (amount === 1) p.dot(x0 + 29, y0 + 29, 5, deep);
        }
      }
      p.line(117, Y, 266, Y, sun, 2);
      p.glow(192, Y, 14, sun);
      p.dot(192, Y, 11, sun, white, 2);
      p.dot(188, Y - 4, 3, white);
      p.text(191, 368, "Düşüş " + fmt(scale * units, 3) + " m", 24, sun);
      p.text(586, 368, seq(Math.floor(n)).map(i => 2 * i + 1).join(" + ") || "İlk kutu doluyor", 24, white);
    },
    {
      label: "Aynı süre için yerçekimi ivmesi",
      options: ["Başvuru ivmesi", "Yarı ivme"],
      results: [
        "Dört aralıkta sırasıyla 1, 3, 5 ve 7 kutu doldu. Son aralıkta 8,75 m, ilkinde 1,25 m gidildi. Oran 7. Bütün kare 16 × 1,25 = 20 metreyi gösteriyor.",
        "Bu kez bir kutu 0,625 m. İlk aralıkta 0,625 m, son aralıkta 4,375 m gidildi. Yollar yarıya indi ama oran yine 7. On altı kutu bu kez 10 metre ediyor.",
      ],
      captions: [null, [
        "İvmeyi 5 m/s² seçtik. Zaman aralığı yine yarım saniye. Bu kez bir kutunun kaç metreyi gösterdiğine dikkat et.",
        "İlk iki renk yine bir kareye tamamlanıyor. Soldaki cetvelde aynı sayıda kutunun bu kez hangi mesafeye denk geldiğini oku.",
        "Son renk yine aynı köşeyi kaplıyor. Kutunun temsil ettiği yol değiştiğinde ilk ve son aralıktaki yolların oranına ne oldu?",
      ]],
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
