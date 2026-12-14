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
        "Küçük balıkların sayısı önce tepe yapar. Üstteki iki izin tepe noktalarına bak. Avcı sayısı en yüksekken küçük balıkların sayısı hâlâ artıyor mu?",
      ],
      [
        "Geri dönüşü oku",
        "Turkuaz ve sarı izler modeldeki iki grubun ilk denge düzeylerine göre değişimini gösterir. Balık simgeleri yuvarlanmış sayıları temsil eder. Bir balığın yüzmesi tek başına bu sayıyı değiştirmez.",
      ],
    ],
    (p, t) => {
      let a = 1,
        b = p.choice ? 1 : 0.45;
      const n = Math.floor(t * 680);
      const trailA = [[59, 45 - a * 14]], trailB = [[59, 45 - b * 14]];
      for (let i = 0; i < n; i++) {
        const da = a * (1 - b),
          db = b * (a - 1);
        const A = a + 0.005 * da,
          B = b + 0.005 * db;
        a += 0.01 * A * (1 - B);
        b += 0.01 * B * (A - 1);
        if (i % 5 === 4 || i === n - 1) {
          const x = 59 + 682 * (i + 1) / 680;
          trailA.push([x, 45 - 14 * a]);
          trailB.push([x, 45 - 14 * b]);
        }
      }
      const prey = Math.round(17 * a),
        hunter = Math.round(5 * b);
      p.box(36, 59, 727, 251, water, dim, 32);
      p.dash(59, 31, 741, 31, dim);
      p.path(trailA, sea, 5);
      p.path(trailB, sun, 2);
      p.dot(...trailA.at(-1), 6, sea);
      p.dot(...trailB.at(-1), 3, sun);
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
      p.text(307, 347, "Av  " + prey, 23, sea);
      p.text(490, 347, "Avcı  " + hunter, 23, sun);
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
    "Her durakta alınan enerjinin yalnızca bir bölümü bu yolun sonraki canlısına geçiyor. Alttaki büyütülmüş şerit her seferinde o anki canlının enerjisinin tamamını gösteriyor.",
    [
      [
        "Üreticiden başla",
        "Otun depoladığı enerji 1.000 birim. Şeritteki sarı dilim, bunun çekirgeye aktarılacak payını gösteriyor.",
      ],
      [
        "Her geçişin payını al",
        "Her adımda o anki enerjinin beşte biri aktarılır. Kalanın bir kısmı solunumla ısıya dönüşür, bir kısmı başka canlılara gidebilir.",
      ],
      [
        "Üç halkayı birleştir",
        "1.000 birim önce 200’e, sonra 40’a, sonunda 8’e iner. Buradaki sabit oran hesap yapmayı kolaylaştırır. Gerçek bir ağın her bağlantısında oran değişebilir.",
      ],
    ],
    (p, t) => {
      const den = p.choice ? 10 : 5;
      const names = ["Ot","Çekirge","Kurbağa","Baykuş"];
      const energy = i => 1000 / den**i;
      const X = i => 98 + 201*i;
      const step = Math.min(2,Math.floor(t*3));
      const k = t*3 - step;
      for (const i of seq(3)) {
        const x = X(i)+39, y = 113, end = X(i+1)-39;
        const progress = phase(t*3,i,i+1);
        p.line(x,y,end,y,dim,4);
        if (progress) p.arrow(x,y,mix(x,end,progress),y,sun,4);
        if (progress>0 && progress<1) p.dot(mix(x,end,progress),y,8,sun,white);
        p.text((x+end)/2,80,"× 1/"+den,18,progress ? sun : faint);
      }
      for (const i of seq(4)) {
        const x = X(i), y = 113;
        if (i===0) {
          p.line(x,y+25,x,y-26,sea,4);
          for (const dir of [-1,1]) leaf(p,x+dir*17,y-6,22,sea);
        } else if (i===1) {
          p.ellipse(x,y,23,9,sea);
          p.path([[x+5,y],[x-7,y-19],[x-22,y+7]],sea,4);
          p.line(x+16,y-6,x+28,y-19,sea);
          p.dot(x+14,y-3,3,deep);
        } else if (i===2) {
          p.ellipse(x,y,25,14,sea);
          p.dot(x+14,y-12,9,sea);
          p.dot(x+16,y-14,3,deep);
          p.path([[x-12,y],[x-24,y+13],[x+5,y+17]],water,4);
        } else {
          p.ellipse(x,y,25,32,stone,sun);
          for (const side of [-1,1]) {
            p.dot(x+10*side,y-8,8,white);
            p.dot(x+10*side,y-8,4,deep);
          }
          p.path([[x-4,y+2],[x+4,y+2],[x,y+10]],sun,2,sun);
        }
        p.labelPair(x,181,names[i],i<=t*3 ? fmt(energy(i),0)+" birim" : "?",i===3 ? sun : sea);
      }
      p.text(400,265,names[step]+"   →   "+names[step+1],20,white);
      const width = 640 / den;
      for (const j of seq(den)) p.box(80+width*j,289,width-4,24,water,dim,3);
      p.box(80,289,(width-4)*k,24,sun);
      p.text(400,356,fmt(energy(step),0)+" ÷ "+den+(k>0.94 ? " = "+energy(step+1) : " = ?"),24,sun);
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
          "Şeridin her on diliminden yalnızca biri sıradaki canlıya aktarılır. Bir sonraki adımda bu dilim yeni şeridin tamamıdır.",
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
    "Güvelerin rengi aynı, oranları değişebilir mi?",
    "Her sütunda bir açık, bir koyu ebeveyn var. Bu modelde yavru, ebeveyninin rengini alıyor. Açık renkli her ebeveynden bir yavru yeni kuşağa katılıyor. Koyu renkli aileler için bir koşul seç.",
    [
      [
        "Önce tahmin et",
        "Üst sırada sekiz açık, alt sırada sekiz koyu güve var. Koyu güveler başlangıçta topluluğun yarısını oluşturuyor. Seçtiğin koşulda yavrular arasında bu payın ne olacağını tahmin et.",
      ],
      [
        "Aileleri izle",
        "Bir sütun seç. Açık renkli güveden tek çizgi, koyu renkli güveden iki çizgi çıkıyor. Her çizginin sonunda küçük bir güve belirecek.",
      ],
      [
        "Yavruları say",
        "Son aileyi de bekle. Payı bulmak için küçük koyu güvelerin sayısını tüm küçük güvelerin sayısına böl. Alttaki şeridin ortasındaki çizgi başlangıçtaki payı gösteriyor.",
      ],
    ],
    (p, t) => {
      const pair = !p.choice;
      // Her sütun iki aileyi karşılaştırır. Büyük güveler ebeveyn kuşağında kalır.
      function moth(x, y, scale, dark, flap) {
        const ctx = p.c, edge = dark ? "#95d9ee" : "#f8dc9e";
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        for (const k of [-1, 1]) {
          ctx.save();
          ctx.scale(k * flap, 1);
          p.ellipse(12, 7, 12, 8, dark ? "#185174" : "#e2ad6c", edge, 2, 0.55);
          p.path([[1, -6], [15, -16], [27, -15], [23, -2], [16, 5], [2, 7]],
            edge, 2, dark ? "#193348" : "#ffe0aa");
          p.line(3, 0, 22, -12, dark ? "#45718b" : "#c99152", 1.4);
          p.dot(16, -5, 3, dark ? "#91bfcd" : "#936244");
          p.line(0, -7, 7, -17, edge, 1.5);
          ctx.restore();
        }
        p.ellipse(0, 2, 3.5, 12, deep, edge, 1);
        p.dot(0, -8, 4, edge);
        ctx.restore();
      }
      const finish = 0.82;
      const count = Math.min(8, 1 + Math.floor(phase(t, 0, 0.25) * 8));
      p.text(400, 28, t < 0.28 ? "İki sırada da sekiz ebeveyn" :
        t < finish ? "Çizgileri izle, küçük güveleri say" : "Yeni kuşakta koyu renklilerin payı", 23);
      for (const i of seq(8)) {
        const x = 85 + 90 * i;
        const a = smooth(phase(t, 0.28 + 0.06 * i, 0.40 + 0.06 * i));
        const active = t < 0.28 ? i === count - 1 : a > 0 && a < 1;
        if (active) p.box(x - 39, 56, 78, 232, "#234050");
        for (const dark of [false, true]) {
          const y = dark ? 198 : 84;
          const children = dark && pair ? [-19, 19] : [0];
          if (a > 0) {
            for (const offset of children) {
              const X = x + offset * a, Y = y + 64 * a;
              p.line(x, y + 8, X, Y, dark ? sky : sun, 2);
              moth(X, Y, 0.62 * a, dark, 1 - 0.45 * Math.sin(Math.PI * a));
            }
          }
          const flap = 1 - 0.28 * Math.max(0, 1 - Math.abs(t * 32 - i - 0.5));
          moth(x, y, 1, dark, flap);
        }
      }
      const k = smooth(phase(t, finish, 1));
      const edge = 400 - (pair ? 110 : 0) * k;
      p.box(70, 305, edge - 70, 25, "#ffe0aa", null, 2);
      p.box(edge, 305, 730 - edge, 25, "#367fa4", null, 2);
      p.line(400, 298, 400, 337, white, 3);
      if (t < finish) {
        p.text(235, 362, "8 açık ebeveyn", 22, sun);
        p.text(565, 362, "8 koyu ebeveyn", 22, sky);
      } else {
        p.text(400, 362, pair ? "8 açık, 16 koyu yavru     ·     16 / 24 = 2 / 3" :
          "8 açık, 8 koyu yavru     ·     8 / 16 = 1 / 2", 23);
      }
    },
    {
      label: "Ebeveyn başına yavru sayısı",
      options: ["Koyu biçimde iki kat", "İki biçimde eşit"],
      results: [
        "Sekiz koyu ebeveynden 16, sekiz açık ebeveynden 8 yavru geldi. Koyu renklilerin payı 8/16’dan 16/24’e, yani yarıdan üçte ikiye çıktı.",
        "Her ebeveyn bir yavru bıraktı. 16 yavrunun 8’i koyu renkli. Yeni kuşakta da iki biçimin payı eşit.",
      ],
      captions: [
        null,
        [
          "Başlangıçta sekiz açık ve sekiz koyu güve var. İki biçim de aynı sayıda yavru bırakırsa küçük güveler arasında nasıl bir dağılım beklersin?",
          "İki sırada da her ebeveynden tek çizgi çıkıyor. Bir sütunu baştan sona izleyerek yeni kuşağa hangi renklerden kaç güve katıldığını say.",
          "Son küçük güve de belirdiğinde koyu renkli yavruların payını hesapla. Bu kez şeridin sınırı ortadaki çizgiden ayrılıyor mu?",
        ],
      ],
    },
  );
  add(
    "enzim-kinetigi",
    "Bir cebin iki ürün arasındaki süresi",
    "Solda dört enzimin bağlanma cepleri, sağda her cebin zaman çizgisi var. Sarı parçanın gelmesini beklerken çizgi ince, cep doluyken kalın. Beyaz çentik bir ürünün ayrıldığı anı gösteriyor.",
    [
      ["Bir cep seç", "Üst sırayı izle. Sarı substrat cebe girmeden önce ne kadar süre geçiyor? Hareketli çizginin geçtiği boşluğa bak."],
      ["İki ürün arasını ölç", "Saat birimiyle boş bekleme 1,5, bağlı kalma da 1,5 sürüyor. Komşu iki çentiğin arasındaki süreyi bu iki parçaya ayır."],
      ["Dört sırayı topla", "Her sırada biriken ürünleri say. Substrat bollaştığında hangi parçanın kısalabileceğini düşün."],
    ],
    (p, t) => {
      // Bir zaman şeması. Moleküler rastlantıyı veya tek tek reaksiyon hızlarını temsil etmez.
      const wait = p.choice ? 0.5 : 1.5, bound = 1.5, cycle = wait + bound;
      const time = 13 * t, x = u => 288 + 31 * u;
      p.text(131, 33, "Bağlanma cebi", 21, sea);
      p.text(482, 33, "Süre   " + fmt(time, 2) + " birim", 22);
      p.text(743, 33, "Ürün", 21, pink);
      let total = 0;
      for (const i of seq(4)) {
        const y = 90 + 68 * i, start = i / 4;
        const u = Math.max(0, time - start), count = Math.floor(u / cycle);
        const f = u - cycle * count, busy = f >= wait;
        total += count;
        const c = p.c;
        c.beginPath();
        c.moveTo(111, y - 12);
        c.bezierCurveTo(84, y - 18, 112, y - 38, 136, y - 23);
        c.bezierCurveTo(170, y - 31, 181, y - 8, 168, y + 5);
        c.bezierCurveTo(163, y + 36, 115, y + 34, 103, y + 12);
        c.bezierCurveTo(130, y + 17, 130, y - 9, 111, y - 12);
        c.fillStyle = busy ? "#28756f" : water;
        c.fill();
        c.strokeStyle = busy ? sea : sky;
        c.lineWidth = 2;
        c.stroke();
        p.dot(148, y - 10, 7, busy ? sea : dim);
        p.dot(155, y + 3, 4, busy ? sea : dim);
        if (time >= start) {
          const r = phase(f, 0, wait);
          p.dot(mix(26, 110, r), y - 5 * Math.sin(Math.PI * r), 10, sun);
          if (busy) p.arc(110, y, 14, -tau / 4, tau * ((f - wait) / bound - 0.25), white, 3);
        }
        if (count && f < 0.46) {
          const r = f / 0.46, X = 110 - 89 * r, Y = y + 21 * Math.sin(Math.PI * r);
          p.path([[X - 10, Y], [X, Y - 10], [X + 10, Y], [X, Y + 10]], null, 0, pink);
        }
        p.line(288, y, x(13), y, dim, 2);
        if (time > start) p.line(x(start), y, x(time), y, sky, 3);
        for (let a = start + wait; a < time; a += cycle) {
          p.box(x(a), y - 9, x(Math.min(time, a + bound)) - x(a), 18, sea, null, 3);
          if (a + bound <= time) p.box(x(a + bound) - 2, y - 15, 4, 30, white);
        }
        p.text(743, y, count, 24, pink);
      }
      p.line(x(time), 60, x(time), 325, sun, 2);
      p.text(134, 363, "Boş   " + fmt(wait), 23, sky);
      p.text(389, 363, "Bağlı   1,5", 23, sea);
      p.text(661, 363, "Toplam   " + total + " ürün", 23, pink);
    },
    {
      label: "Substrat bolluğu",
      options: ["Az", "Bol"],
      results: [
        "Her cep 1,5 birim boş kaldı, 1,5 birim dolu kaldı. Her sırada dört çentik var. Dört cepte toplam 16 ürün oluştu.",
        "Boş bekleme 0,5 birime indi. Bağlı süre 1,5 birimde kaldı. Her sırada altı çentik, toplam 24 ürün var.",
      ],
      captions: [null, [
        "Sarı parçalar daha sık geliyor. İlk çizginin ince bölümü kısalırken kalın bölümün uzunluğunu izle.",
        "Bir ürünün ayrılmasıyla sonrakinin ayrılması arasında 0,5 birim boşluk ve 1,5 birim doluluk var. İkisinin toplamını iki çentik arasında bul.",
        "Ürün sayısını dört satırdan topla. Boş aralıklar bütünüyle kaybolsa bile iki çentiğin arasında ne kalır?",
      ]],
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
        "İki mavi okun temsil ettiği tüketimi sarı okların gösterdiği üretimden çıkar. Pozitif fark dışarı, negatif fark içeri doğru net oksijen akışını gösterir.",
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
      const net = out - into;
      p.text(194, 70, "Tüketim  " + into, 20, sky);
      p.text(605, 70, "Üretim  " + fmt(out), 20, sun);
      p.line(176, 320, 624, 320, dim, 3);
      p.line(400, 309, 400, 331, faint, 2);
      p.arrow(400, 320, 400 + net * 52, 320, net < 0 ? sky : sun, 5);
      p.text(400, 361, "Net O₂  " + fmt(Math.abs(net)) + " birim" +
        (Math.abs(net) < 0.05 ? "" : net < 0 ? " içeri" : " dışarı"), 22);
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
          "Düşük ışıkta tek bir sarı üretim oku belirir. Mavi tüketim oklarıyla karşılaştır.",
          "Düşük ışık örneğinde bir birimlik üretim iki birimlik tüketimi karşılamaz. Net akış bir birim içeri yönelir.",
        ],
      ],
    },
  );
  add(
    "gen-ifadesi-ve-molekuler-biyoloji",
    "Aynı gen, farklı protein sayısı",
    "Mercan çizgiler iletileri, sarı işaretler ürünleri temsil ediyor. İki sayıyı birlikte izle.",
    [
      [
        "İleti belirir",
        "Çekirdek çevresinden çıkan kısa, dalgalı izler etkin bir genin ürettiği RNA iletilerini temsil eder.",
      ],
      [
        "Ürünler birikir",
        "Mercan izlerle sarı ürünleri ayrı ayrı say. Tek bir anın görüntüsünden, daha önce kaç ürünün oluşup kaybolduğunu çıkarabilir misin?",
      ],
      [
        "İzleri ayır",
        "İletiler kaybolduktan sonra bazı proteinler hâlâ görünür. Aynı andaki RNA sayısı, önceki üretimin tüm geçmişini vermez.",
      ],
    ],
    (p, t) => {
      let messages = 0, products = 0;
      p.ellipse(400, 187, 327, 136, deep, sea, 3);
      p.ellipse(197, 185, 63, 73, stone, sky, 3);
      p.trace((u) => [157 + 79 * u, 184 + 12 * wave(u * 2)], 0, 1, sky, 3);
      for (const i of seq(6)) {
        const u = (t - i * 0.073) / 0.45;
        if (u < 0 || u >= 1) continue;
        messages++;
        const x = 220 + 237 * u,
          y = 123 + i * 25;
        p.trace((f) => [x + 38 * f, y + 4 * wave(2 * f)], 0, 1, red, 3, 22);
      }
      for (const i of seq(14)) {
        const k = phase(t, 0.22 + i * 0.039, 0.31 + i * 0.039);
        if (!k || (p.choice && t > 0.49 + i * 0.039)) continue;
        products++;
        const x = 435 + (i % 5) * 47,
          y = 122 + Math.floor(i / 5) * 47;
        p.trace((f) => [x + 28 * f, y + 8 * wave(f * 1.4 + i)], 0, k, sun, 4, 22);
      }
      p.text(295, 354, "İleti  " + messages, 22, red);
      p.text(504, 354, "Görünen ürün  " + products, 22, sun);
      if (!messages) p.text(400, 28, "Son ileti kayboldu", 18, white);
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
        "Mercan renkli sütun yükseldikçe sarı çizgiden uzaklaşır. Mavi okların boyu o andaki soğutma tepkisini gösterir. Aynı sapmada daha uzun ok, daha güçlü tepki demektir.",
      ],
      [
        "Düzeltmeyi izle",
        "Kesikli çizgiyle ölçüm arasındaki uzaklık azaldıkça düzeltme küçülür. Sağdaki izde, en büyük sapmanın ne kadarının kaldığını oku.",
      ],
    ],
    (p, t) => {
      const u = t < 0.3 ? t / 0.3 : Math.exp(-(p.choice ? 1.3 : 4) * (t - 0.3)),
        y = 221 - 97 * u;
      p.box(263, 73, 51, 221, deep, faint, 24);
      p.box(277, y, 23, 284 - y, red, null, 10);
      p.dot(289, 286, 27, red);
      p.dash(190, 221, 730, 221, sun);
      const curve = v => v < 0.3 ? v / 0.3 : Math.exp(-(p.choice ? 1.3 : 4) * (v - 0.3));
      p.dash(497, 124, 730, 124, dim);
      p.trace(v => [497 + 233 * v, 221 - 97 * curve(v)], 0, t, red, 3);
      p.dot(497 + 233 * t, y, 6, red);
      p.text(607, 81, "Göreli sapma  %" + fmt(u * 100, 0), 18, white);
      p.text(180, 221, "Hedef", 20, sun, "right");
      for (const i of seq(4))
        p.arrow(350 + i * 35, y, 350 + i * 35, y + (p.choice ? 1.3 : 4) * 20 * u, sky, 3);
      p.text(401, 347, "Mavi oklar · düzeltme    /    Mercan iz · ölçüm", 22);
    },
    {
      label: "Sıcaklık modelindeki geri dönüş",
      options: ["Güçlü düzeltme", "Zayıf düzeltme"],
      results: [
        "Isı girişi kesilince güçlü düzeltme sapmayı hızla azaltır. Son karede en büyük sapmanın yaklaşık %6’sı kalır.",
        "İlk sapma yine aynı büyüklüktedir. Düzeltme zayıf olduğunda gözlem sonunda bu sapmanın yaklaşık %40’ı kalır.",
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
        "Alttaki sütunlar eşit zaman aralıklarında nüfusa eklenen bireyleri gösterir. Her sütunda, o anki yuvarlanmış toplamdan önceki sayımı çıkar.",
      ],
      [
        "Boş alanı karşılaştır",
        "Boş yerler azken büyüme yavaşlar. En yüksek sütunun bulunduğu dönemi bul. O dönemin sonunda kaç yer boştu?",
      ],
    ],
    (p, t) => {
      const capacity = p.choice ? 25 : 50,
        population = time => Math.round(capacity / (1 + (capacity / 5 - 1) * Math.exp(-6 * time))),
        n = population(t);
      for (const i of seq(capacity)) {
        const x = 78 + (i % 10) * 71,
          y = 62 + Math.floor(i / 10) * 34 + 4 * wave(i * 0.2);
        p.ellipse(x, y, 13, 8, i < n ? sea : null, i < n ? null : dim, 2, -0.35);
      }
      p.line(60, 311, 724, 311, dim, 2);
      p.line(65, 322, 725, 322, dim, 2);
      for (let i = 0; i <= 6; i++) p.line(65 + 110 * i, 317, 65 + 110 * i, 327, faint, 2);
      p.line(65, 322, 65 + 660 * t, 322, sun, 3);
      p.dot(65 + 660 * t, 322, 6, sun);
      for (const j of seq(6)) {
        if (t <= j / 6) continue;
        const delta = population(Math.min(t, (j + 1) / 6)) - population(j / 6);
        const x = 84 + 110 * j, h = delta * 5;
        if (h > 0) p.box(x, 311 - h, 72, h, t < (j + 1) / 6 ? sun : sea);
        p.text(x + 36, 294 - h, "+" + delta, 17, white);
      }
      p.text(400, 356, n + " birey      ·      " + (capacity - n) + " boş yer", 23, sun);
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
          "Kıyıda boş yer azaldıkça sütunların boyu nasıl değişiyor? Her sütun bir zaman aralığındaki artışı gösteriyor.",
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
        "Açık kahverengi katmanın önceki üst sınırı kesikli çizgide kalır. Aşınma başladığında çizgiyle yeni yüzey arasından ne kadar malzeme kalktığını izle.",
      ],
      [
        "Üst katmanı yerleştir",
        "Yeni tortu önce çukurları doldurup eski yüzeyi örter. Katmanların sırasını görebilirsin. Eksik kaydın kaç yıl sürdüğünü bu kesit tek başına söylemez.",
      ],
    ],
    (p, t) => {
      p.line(90, 307, 711, 307, faint, 3);
      const layers = ["#745749", "#98765a", "#ad9870", "#687e7f"];
      const cut = p.choice ? 0 : smooth(phase(t, 0.48, 0.68));
      const surface = i => 166 + cut * (13 + 10 * wave(i / 19));
      for (const j of seq(4)) {
        const k = j === 3 ? phase(t, 0.68, 1) : phase(t, j * 0.16, (j + 1) * 0.16);
        const Y = 307 - j * 47;
        if (!k) continue;
        const base = seq(70).map(i => [90 + i * 9, j === 3 ? surface(i) : Y]);
        const upper = base.map(([x, y], i) => [
          x, j === 3 ? Math.min(y, mix(189, 119, k)) : mix(Y, j === 2 ? surface(i) : Y - 47, k)
        ]);
        p.path([...upper, ...base.reverse()], dim, 1, layers[j]);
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
      if (t >= 0.48) {
        p.dash(90, 166, 711, 166, white);
        p.path(seq(70).map(i => [90 + i * 9, surface(i)]), sun, 3);
      }
      p.text(400, 67, t < 0.48 ? "Tortular alttan üste birikiyor" :
        p.choice ? "Yüzey korunuyor" : "Kesikli çizgi · aşınma öncesi yüzey", 21);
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
    "Aynı harf çifti kaç yoldan gelir?",
    "Karenin üst ve sol kenarı iki bağımsız seçimi gösteriyor. Her kenarın turkuaz kısmı A’nın payı. Sarı dikdörtgenlerde harflerin yerini değiştirince genotip değişiyor mu?",
    [
      ["İki sırayı bul", "Üstten A, soldan a seç. Sonra üstten a, soldan A seç. İki seçimin de Aa genotipine ulaştığı sarı alanları bul."],
      ["Denge noktasını yakala", "A ve a eşit paya ulaştığında kare dört eşit parçaya ayrılıyor. Sarı parçalar birlikte karenin ne kadarını kaplıyor?"],
      ["Başlangıca dön", "A’nın payı 0,8’e ulaşınca turkuaz kare büyüdü. Çubuklardaki beyaz başlangıç işaretleriyle karşılaştır. Hangi toplam eski değerine döndü?"],
    ],
    (p, t) => {
      const a = 0.2 + (p.choice ? 0.3 : 0.6) * t, b = 1 - a;
      const x = 54, y = 54, len = 298, l = len * a, r = len - l;
      const tiles = [
        [x, y, l, l, sea, "AA"], [x + l, y, r, l, sun, "aA"],
        [x, y + l, l, r, sun, "Aa"], [x + l, y + l, r, r, sky, "aa"],
      ];
      for (const [X, Y, w, h, color, name] of tiles) {
        p.box(X + 2, Y + 2, w - 4, h - 4, color, null, 5);
        p.text(X + w / 2, Y + h / 2, name, 23, deep);
      }
      for (const [off, w, color, letter] of [[0, l, sea, "A"], [l, r, sky, "a"]]) {
        p.box(x + off + 2, 18, w - 4, 28, color);
        p.box(18, y + off + 2, 28, w - 4, color);
        p.text(x + off + w / 2, 32, letter, 21, deep);
        p.text(32, y + off + w / 2, letter, 21, deep);
      }
      p.text(569, 37, "p = " + fmt(a, 3) + "    q = " + fmt(b, 3), 23);
      const bars = [["AA", a * a, 0.04, sea], ["Aa", 2 * a * b, 0.32, sun], ["aa", b * b, 0.64, sky]];
      bars.forEach(([name, value, initial, color], i) => {
        const Y = 106 + i * 88;
        p.text(435, Y, name, 23, color);
        p.box(469, Y - 13, 214, 26, dim);
        p.box(469, Y - 13, value * 214, 26, color);
        if (i === 1) p.line(469 + value * 107, Y - 13, 469 + value * 107, Y + 13, deep, 3);
        p.line(469 + initial * 214, Y - 19, 469 + initial * 214, Y + 19, white, 2);
        p.text(780, Y, "%" + fmt(100 * value, 1), 22, color, "right");
      });
      p.text(207, 378, "İki bağımsız seçim", 20, faint);
      p.text(590, 359, "Beyaz çizgi ilk payı gösterir", 20);
    },
    {
      label: "Alel payının izlediği aralık",
      options: ["0,2’den 0,8’e", "0,2’den 0,5’e"],
      results: [
        "A’nın payı %20 iken de %80 iken de iki sarı bölge %16’şar yer kaplıyor. Aa’nın beklenen payı iki uçta da %32. AA ile aa’nın payları yer değiştirdi.",
        "A ve a eşit sıklıkta. Sarı bölgelerin her biri karenin dörtte biri. Aa’nın toplam payı %50 ile en yüksek değerine ulaştı.",
      ],
      captions: [null, [
        "Üst ve sol kenardaki turkuaz parçalar birlikte uzuyor. Her sarı dikdörtgenin bir kenarı uzarken öteki kenarı ne yapıyor?",
        "A’nın payı 0,35 olduğunda her sarı alan 0,35 × 0,65 olur. Ortadaki çubuğun niçin iki parçalı olduğunu açıkla.",
        "Kare dört eşit parçaya ayrıldı. Aynı genotipe giden iki farklı seçimi birleştirirsen ortadaki çubuk hangi değere ulaşıyor?",
      ]],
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
        "Bir rengi sayarken aynı kişiyi iki kez sayma. Her simgenin altındaki kısa şeritte o kişinin daha önce hangi renklerle gösterildiğini görebilirsin.",
      ],
      [
        "Anlık sayımları ayır",
        "Her kişi aynı anda tek bir gruptadır. Gri bölüm varsa onu ayrıca say. Bu kurgusal kayıt, hangi bilgiyi kesin olarak okuyabildiğimizi gösteriyor.",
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
          y = 100 + Math.floor(i / 6) * 108,
          col = [sky, red, sea, faint][s];
        if (s === 3) {
          p.dash(x - 21, y + 26, x + 21, y - 26, sun, 3);
          p.text(x + 32, y, "?", 21, sun);
        }
        p.dot(x, y - 14, 12, col);
        p.arc(x, y + 16, 18, Math.PI, 2 * Math.PI, col, 10);
        p.line(x - 40, y + 37, x + 40, y + 37, dim, 5);
        const stops = [0, ...(e || []), ...(p.choice && i === 6 ? [0.75] : []), t]
          .filter(v => v >= 0 && v <= t).sort((a,b) => a - b);
        for (let j = 1; j < stops.length; j++) {
          const from = stops[j - 1], to = stops[j];
          if (from === to) continue;
          const state = p.choice && i === 6 && from >= 0.75 ? 3 : !e || from < e[0] ? 0 : from < e[1] ? 1 : 2;
          p.line(x - 40 + 80 * from, y + 37, x - 40 + 80 * to, y + 37, [sky, red, sea, faint][state], 5);
        }
      }
      p.text(
        400,
        302,
        "Duyarlı " +
          counts[0] +
          "   Enfeksiyon geçiren " +
          counts[1] +
          "   İyileşmiş " +
          counts[2] +
          (p.choice ? "   Belirsiz " + counts[3] : ""),
        19,
      );
      p.text(400, 351, "Okunan kayıt  " + (12 - counts[3]) + " / 12", 21, sun);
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
