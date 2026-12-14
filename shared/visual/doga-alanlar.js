(() => {
  "use strict";
  const { book, tau, mix, phase, seq, fmt, sea, sun, red, sky, pink, white, faint, dim, deep, water } =
    window.DogaCizim;
  const { add, publish } = book();
  function charge(p, x, y, r, s) {
    p.dot(x, y, r, s > 0 ? red : sky);
    p.line(x - r * 0.5, y, x + r * 0.5, y, deep, 3);
    if (s > 0) p.line(x, y - r * 0.5, x, y + r * 0.5, deep, 3);
  }
  function resistor(p, x, y, X) {
    p.path(
      [
        [x, y],
        ...seq(13).map((i) => [
          x + 13 + ((X - x - 26) * i) / 12,
          y + (i === 0 || i === 12 ? 0 : i % 2 ? -10 : 10),
        ]),
        [X, y],
      ],
      sun,
      3,
    );
  }
  add(
    "alternatif-akim",
    "Dönen kolun düşey gölgesi",
    "Sabit hızla dönen bir okun düşey izdüşümü sinüs dalgası çizer. Direnç ve ideal bobin için akımın fazını karşılaştır.",
    [
      [
        "Gerilimi döndür",
        "Sarı okun düşey izdüşümünü sağdaki iz üzerinde takip et. Bir tur bir elektriksel periyottur.",
      ],
      [
        "Akımı karşılaştır",
        "Saf dirençte akım gerilimle aynı fazdadır. İdeal bobinde akım gerilimden çeyrek periyot geride kalır.",
      ],
      [
        "Tepe ile sıfırı eşleştir",
        "Bobin seçiliyken gerilim tepeye geldiğinde akım sıfırdan geçer. İzler genlikleri ayrı ayrı bire ölçeklenerek çizilmiştir.",
      ],
    ],
    (p, t) => {
      const a = tau * t,
        delay = p.choice ? 0 : Math.PI / 2;
      p.dot(193, 189, 81, null, dim, 3);
      p.dash(94, 189, 303, 189);
      for (const [d, r, col] of [
        [0, 81, sun],
        [delay, 61, sea],
      ]) {
        p.arrow(193, 189, 193 + r * Math.cos(a - d), 189 - r * Math.sin(a - d), col, 4);
        p.trace((u) => [353 + 345 * u, 190 - 66 * Math.sin(tau * u - d)], 0, t, col, 3);
        p.dot(353 + 345 * t, 190 - 66 * Math.sin(a - d), 5, col);
      }
      p.text(405, 319, p.choice ? "Direnç · Faz farkı 0°" : "Bobin · Akım 90° geride", 23, white);
    },
    {
      label: "Devre elemanı",
      options: ["İdeal bobin", "Direnç"],
      results: [
        "Gerilim tepedeyken akım sıfırdan geçer. Akımın tepesi geriliminkinden çeyrek periyot sonra gelir.",
        "Sıfır geçişleri ve tepeler aynı anlara düşer. Bire ölçeklenmiş iki iz üst üste gelir.",
      ],
    },
  );
  add(
    "elektrik-devresi-simulasyonu",
    "Bir düğümde yük say",
    "Aynı iki düğüm arasındaki kollara bak. Her altın çizgi bir sayım kapısı. Eşit miktarda yükü temsil eden noktalar bu çizgiyi geçtikçe sayaç bir artar.",
    [
      [
        "Düğümü bul",
        "Sol düğüme gelen toplam akım iki kola ayrılır. Noktalar eşit yük paketlerini simgeler.",
      ],
      [
        "İki kolu izle",
        "Kolların uçları arasında aynı gerilim vardır. R dirençli koldan 2R dirençli kola göre iki kat yük geçer.",
      ],
      [
        "Çıkışta birleştir",
        "Düğümde kalıcı yük birikmediği için sağdan ayrılan akım iki koldaki akımların toplamına eşittir.",
      ],
    ],
    (p, t) => {
      for (const [y, n, label, col] of [
        [132, 8, "R", sea],
        [261, p.choice ? 8 : 4, p.choice ? "R" : "2R", sky],
      ]) {
        p.path(
          [
            [188, 195],
            [188, y],
            [286, y],
          ],
          faint,
          3,
        );
        resistor(p, 286, y, 478);
        p.path(
          [
            [478, y],
            [616, y],
            [616, 195],
          ],
          faint,
          3,
        );
        p.text(389, y - 29, label, 22, col);
        const gate = 548, passed = Math.floor(n * t);
        p.line(gate, y - 19, gate, y + 19, sun, 3);
        p.text(548, y - 38, passed + " geçiş", 20, col);
        for (let j = 0; j < n; j++) {
          const u = (j / n + t + (gate - 190) / 424) % 1;
          p.dot(190 + 424 * u, y, 4, col);
        }
      }
      p.line(73, 195, 187, 195, white, 3);
      p.line(616, 195, 733, 195, white, 3);
      p.dot(188, 195, 7, sun);
      p.dot(616, 195, 7, sun);
      const up = Math.floor(t * 8), down = Math.floor(t * (p.choice ? 8 : 4));
      p.text(400, 52, "Eşit sürede geçen yük paketleri", 22);
      p.text(400, 339, "İki koldaki toplam · " + up + " + " + down + " = " + (up + down), 22, sun);
    },
    {
      label: "Alt kolun direnci",
      options: ["2R", "R"],
      results: [
        "Aynı sürede üst koldan sekiz, alt koldan dört yük paketi geçti. Üst koldaki akım alt koldakinin iki katıdır.",
        "Her koldan sekiz yük paketi geçti. Dirençler ve uçlar arasındaki gerilim eşit olduğu için akımlar da eşittir.",
      ],
      captions: [
        null,
        [
          "Paralel kollar aynı iki düğüme bağlıdır.",
          "Alt koldaki direnç R olduğunda aynı sürede geçen yük işaretlerini say.",
          "Dirençler eşitlenince iki kol eşit akım taşır. Her koldaki yük işaretlerinin sayısını karşılaştır.",
        ],
      ],
    },
  );
  add(
    "elektromanyetik-induksiyon",
    "Halka değişimi fark eder",
    "Bir mıknatısı sabit halkaya yaklaştır, beklet ve uzaklaştır. İndüklenen akımın yönünü karşılaştır.",
    [
      ["Yaklaştır", "Halkadan geçen manyetik akı artarken galvanometre bir yöne sapar."],
      [
        "Beklet",
        "Mıknatıs yakın ve alan güçlü olsa bile göreli hareket durunca akı sabit kalır, ibre sıfıra döner.",
      ],
      [
        "Geri çek",
        "Akı azaldığında sapma tersine döner. İşaret, dışarıdan bakılan aynı halka yönüne göre verilmiştir.",
      ],
    ],
    (p, t) => {
      const a = Math.PI * phase(t, 0, 0.35),
        b = Math.PI * phase(t, 0.65, 1),
        progress = (1 - Math.cos(a)) / 2 - (1 - Math.cos(b)) / 2;
      const x = 114 + 177 * progress,
        emf = (p.choice ? -1 : 1) * (Math.sin(a) - Math.sin(b));
      p.box(x, 163, 104, 54, p.choice ? red : sky);
      p.box(x + 52, 163, 52, 54, p.choice ? sky : red);
      p.text(x + 25, 189, p.choice ? "N" : "S", 24, deep);
      p.text(x + 78, 189, p.choice ? "S" : "N", 24, deep);
      for (let i = 0; i < 5; i++) {
        p.ellipse(439 + i * 5, 191, 17, 62, null, i % 2 ? sun : sea, 3);
      }
      p.path(
        [
          [450, 251],
          [450, 289],
          [619, 289],
          [619, 232],
        ],
        faint,
        2,
      );
      p.arc(620, 204, 59, Math.PI, tau, faint, 3);
      p.line(620, 204, 620 + 44 * Math.sin(emf * 0.9), 204 - 44 * Math.cos(emf * 0.9), sun, 4);
      p.text(622, 239, "0", 17, faint);
      p.text(395, 343, t < 0.35 ? "Yaklaşıyor" : t < 0.65 ? "Duruyor" : "Uzaklaşıyor", 24, white);
    },
    {
      label: "Halkaya yaklaştırılan kutup",
      options: ["Kuzey", "Güney"],
      results: [
        "Kuzey ucu yaklaşırken gösterge bir yana, uzaklaşırken öte yana sapar.",
        "Mıknatısı ters çevirmek aynı harekette akı değişiminin işaretini tersine çevirir. Bekleme sırasında gösterge yine sıfırdadır.",
      ],
    },
  );
  add(
    "elektronik-devre",
    "Dört saniye, kaç zaman sabiti?",
    "R = 10 kΩ ve C = 100 µF olsun. Direnci R ya da 2R seç. Dört saniyeye kaç zaman sabiti sığıyor?",
    [
      ["İlk akım", "Kaynağın 10 V gerilimi başlangıçta bütünüyle dirence düşer. Sarı ok akımın yönünü ve göreli büyüklüğünü gösterir."],
      ["Bir aralık", "Alt ölçekte bir çizgiden diğerine git. Her aralıkta kalan gerilim farkının yaklaşık üçte ikisi kapanıyor."],
      ["Kalan fark", "Dördüncü saniyede levhaların gerilimini 10 V’tan çıkar. Direnci değiştirince aynı saatte ne kadar fark kalıyor?"],
    ],
    (p, t) => {
      const duration = p.choice ? 2 : 1, elapsed = 4 * t;
      const fill = s => 1 - Math.exp(-s / duration);
      const q = fill(elapsed), x = s => 420 + 80 * s, y = s => 260 - 160 * fill(s);
      p.text(197, 55, p.choice ? "2R  ·  20 kΩ" : "R  ·  10 kΩ", 23, sun);
      p.path([[92,170],[92,110],[152,110]], faint, 3);
      resistor(p, 152, 110, 270);
      p.path([[270,110],[330,110],[330,160]], faint, 3);
      p.path([[330,204],[330,268],[92,268],[92,192]], faint, 3);
      p.line(68,170,116,170,red,5);
      p.line(79,192,105,192,sky,5);
      p.text(153,181,"10 V",22);
      p.arrow(96,88,96 + (90 / duration) * (1 - q),88,sun,4);
      p.line(276,160,384,160,red,5);
      p.line(276,204,384,204,sky,5);
      for (let i = 0; i < Math.round(7 * q); i++) {
        charge(p, 282 + 16 * i, 146, 6, 1);
        charge(p, 282 + 16 * i, 218, 6, -1);
      }
      p.text(580, 55, "Kalan fark  " + fmt(10 * (1 - q), 2) + " V", 23, red);
      p.dash(420,100,740,100,red);
      p.line(420,260,740,260);
      for (let s = 0; s <= 4; s++) {
        if (!(s % duration)) p.dash(x(s),100,x(s),260);
        p.text(x(s),285,s + " s",19,s % duration ? faint : white);
        if (s && !(s % duration) && s <= elapsed) p.dot(x(s),y(s),6,deep,sea);
      }
      p.trace(u => [x(u), y(u)], 0, elapsed, sea, 4);
      p.line(x(elapsed),100,x(elapsed),y(elapsed),red,4);
      p.dot(x(elapsed), y(elapsed), 6, white);
      p.text(199,323,fmt(10 * q,2) + " V   ·   %" + fmt(100 * q,1),25,sea);
      p.text(580,333,fmt(elapsed,2) + " s  =  " + fmt(elapsed / duration,2) + " τ",25,sun);
    },
    {
      label: "Kondansatörü besleyen direnç",
      options: ["R", "2R"],
      results: [
        "10 kΩ ile dört saniyede dört zaman sabiti geçti. Levhalar arasındaki gerilim 9,82 V’a, son değerin yaklaşık %98,2’sine ulaştı.",
        "20 kΩ ile dört saniyede iki zaman sabiti geçti. Gerilim 8,65 V’a, son değerin yaklaşık %86,5’ine ulaştı.",
      ],
    },
  );
  add(
    "elektrostatik",
    "Ölçüm noktasını taşı",
    "Sarı nokta alanı ölçtüğün yeri gösteriyor. Kaynaklar sabit. Sağdaki üç ok, iki katkıyı ve toplamı aynı ölçekte gösteriyor.",
    [
      ["İki kaynağa bak", "Nokta çemberin en altından hareket ediyor. Nokta bu konumda iki kaynağa eşit uzaklıkta. Hangi bileşenler birbirini götürüyor?"],
      ["Sol uç", "Sarı nokta soldaki artı yüke yaklaştı. Bu konumda hangi katkı daha büyük? Kaynakların işaretlerini değiştirince toplam okun yönünü ve uzunluğunu karşılaştır."],
      ["Sağ uç", "Gözünü yakın kaynağın işaretine çevir. Beyaz okun yönünü orta noktadaki alanla karşılaştır."],
    ],
    (p, t) => {
      const a = tau * (0.25 + 0.75 * t), dx = 3 * Math.cos(a), dy = 3 * Math.sin(a);
      const x = 220 + 41 * dx, y = 200 + 41 * dy;
      const field = (source, sign) => {
        const d = dx - source, k = 4 * sign / Math.hypot(d, dy) ** 3;
        return [k * d, k * dy];
      };
      const A = field(-1, 1), B = field(1, p.choice ? 1 : -1);
      const sum = [A[0] + B[0], A[1] + B[1]];
      p.dot(220, 200, 123, null, dim);
      p.trace(u => [220 + 123 * Math.cos(u), 200 + 123 * Math.sin(u)], tau / 4, a, sea, 3);
      p.dash(97, 200, 343, 200);
      p.line(179, 200, x, y, red, 1.5);
      p.line(261, 200, x, y, sky, 1.5);
      charge(p, 179, 200, 16, 1);
      charge(p, 261, 200, 16, p.choice ? 1 : -1);
      p.dot(220, 200, 4, faint);
      p.arrow(x, y, x + 47 * sum[0], y + 47 * sum[1], white, 4);
      p.dot(x, y, 7, sun);
      p.dot(46, 370, 6, sun);
      p.text(64, 370, "Ölçüm noktası", 19, sun, "left");
      for (const [i, v, color, label] of [
        [0, A, red, "Sol kaynak"], [1, B, sky, "Sağ kaynak"], [2, sum, white, "Toplam"],
      ]) {
        const cy = 89 + 104 * i;
        p.text(425, cy, label, 21, color, "left");
        p.dash(572, cy, 748, cy);
        p.dot(660, cy, 4, color);
        p.arrow(660, cy, 660 + 65 * v[0], cy + 65 * v[1], color, 4);
      }
    },
    {
      label: "Kaynak yükleri",
      options: ["Zıt işaretli", "Aynı işaretli"],
      results: [
        "Sağ uçta negatif kaynak dört birim sola, uzaktaki pozitif kaynak bir birim sağa katkı yaptı. Toplam üç birim sola bakıyor.",
        "Sağ uçta iki pozitif kaynağın da alanı sağa bakıyor. Yakındaki dört birimle uzaktaki bir birim birleşince toplam beş birim oldu.",
      ],
    },
  );
  add(
    "manyetik-alan",
    "Bir telin çevresinde pusula gezdir",
    "Kesitten görülen akım taşıyan düz telin etrafına bir pusula yerleştir. İbre alan çizgisine teğet döner.",
    [
      ["Akım yönünü seç", "Ortada nokta sayfadan dışarı, çarpı sayfanın içine doğru akımı belirtir."],
      ["Pusulayı gezdir", "Düz telin etrafındaki dairesel alan çizgisinde ibre yarıçapa dik durur."],
      ["Yönü ters çevir", "Akımı ters çevirdiğinde her konumdaki pusula ibresi tersine yönelir."],
    ],
    (p, t) => {
      const cx = 400,
        cy = 193,
        a = tau * t,
        s = p.choice ? 1 : -1;
      for (const r of [44, 81, 118]) p.dot(cx, cy, r, null, dim, 2);
      p.dot(cx, cy, 20, water, sky, 3);
      if (p.choice) {
        p.line(cx - 7, cy - 7, cx + 7, cy + 7, white, 2);
        p.line(cx - 7, cy + 7, cx + 7, cy - 7, white, 2);
      } else p.dot(cx, cy, 5, white);
      const x = cx + 118 * Math.cos(a),
        y = cy + 118 * Math.sin(a),
        dx = -s * Math.sin(a),
        dy = s * Math.cos(a);
      p.dot(x, y, 29, deep, faint);
      p.path(
        [
          [x + 24 * dx, y + 24 * dy],
          [x - 6 * dy, y + 6 * dx],
          [x + 6 * dy, y - 6 * dx],
        ],
        null,
        0,
        red,
      );
      p.path(
        [
          [x - 24 * dx, y - 24 * dy],
          [x - 6 * dy, y + 6 * dx],
          [x + 6 * dy, y - 6 * dx],
        ],
        null,
        0,
        white,
      );
      p.text(400, 351, "Sağ el kuralı", 22, sky);
    },
    {
      label: "Akım",
      options: ["Sayfadan dışarı", "Sayfanın içine"],
      results: [
        "Telin sağındayken pusulanın kırmızı ucu yukarı bakar. Çember boyunca alan saat yönünün tersine dolanır.",
        "Telin sağında kırmızı uç aşağı bakar. Alanın yönü çember boyunca saat yönündedir.",
      ],
    },
  );
  add(
    "lorentz-kuvveti",
    "Dönen hız, değişmeyen sürat",
    "Yüklü bir parçacık, düzgün bir manyetik alana dik doğrultuda giriyor. Yolu kıvrılırken hız ile kuvvet okları arasındaki açıyı izle.",
    [
      [
        "Alanı oku",
        "Çarpılar sayfa içine yönelen düzgün manyetik alanı gösterir. Hız başlangıçta sağa doğrudur.",
      ],
      [
        "Yörüngeyi bük",
        "Manyetik kuvvet hıza dik olduğundan parçacığın süratini değiştirmez, yörüngeyi büker.",
      ],
      [
        "Yükü değiştir",
        "Aynı kütle, yük büyüklüğü ve süratte işaret değişince çemberin dönme yönü tersine döner.",
      ],
    ],
    (p, t) => {
      for (let i = 0; i < 10; i++)
        for (let j = 0; j < 5; j++) {
          const x = 124 + i * 61,
            y = 68 + j * 62;
          p.line(x - 3, y - 3, x + 3, y + 3, dim);
          p.line(x - 3, y + 3, x + 3, y - 3, dim);
        }
      const s = p.choice ? 1 : -1,
        cy = 196,
        r = 91,
        pt = (u) => [394 + r * Math.sin(tau * u), cy - s * r * Math.cos(tau * u)];
      p.trace(pt, 0, t, sea, 4);
      const [x, y] = pt(t),
        a = tau * t;
      p.arrow(x, y, x + 57 * Math.cos(a), y + s * 57 * Math.sin(a), sun, 3);
      p.arrow(x, y, x - 43 * Math.sin(a), y + s * 43 * Math.cos(a), red, 3);
      charge(p, x, y, 9, p.choice ? -1 : 1);
      p.text(404, 349, "Sarı hız  ·  mercan manyetik kuvvet", 20, faint);
    },
    {
      label: "Yük işareti",
      options: ["Pozitif", "Negatif"],
      results: [
        "Başlangıçtaki hız sağa, kuvvet yukarı yönelir. Pozitif yükün izi yukarı kıvrılıp bir çember çizer.",
        "Aynı sağa dönük hızda kuvvet aşağı yönelir. Negatif yük, yarıçapı aynı olan çemberi ters yönde dolaşır.",
      ],
    },
  );
  add(
    "maxwell-denklemleri-ve-alanlar",
    "Levhalar arasında süreklilik",
    "Bir kondansatör yüklenirken teldeki iletim akımıyla levhalar arasındaki değişen elektrik alanı birlikte izle.",
    [
      [
        "Yük taşınır",
        "Soldaki tel üzerinden levhaya eşit yük paketleri gelir. Sağ levhada eşit büyüklükte karşı işaretli yük birikir.",
      ],
      [
        "Alan büyür",
        "İletim akımı telden geçer. Levhalar arasındaki boşluktan yük geçmez. Levhalardaki zıt yükler arttıkça elektrik alanı gösteren oklar uzar.",
      ],
      [
        "Artışı ölç",
        "Alan göstergesi %16’dan başlıyor. Son değerden bu başlangıcı çıkar. Levhalar arasındaki elektrik akısının değişim hızı, Maxwell’in yer değiştirme akımını belirler.",
      ],
    ],
    (p, t) => {
      const rate = p.choice ? 0.5 : 1,
        q = 0.16 + 0.84 * rate * t;
      const left = 185, span = 430;
      p.box(left, 61, span, 10, dim);
      p.box(left, 61, span * 0.16, 10, faint);
      p.box(left + span * 0.16, 61, span * (q - 0.16), 10, sea);
      p.line(left + span * 0.16, 55, left + span * 0.16, 77, white, 2);
      p.text(400, 32, "Alan · %16 + %" + fmt((q - 0.16) * 100, 0) + " = %" + fmt(q * 100, 0), 20, sea);
      p.line(71, 193, 307, 193, faint, 5);
      p.line(497, 193, 732, 193, faint, 5);
      p.box(305, 91, 9, 208, red);
      p.box(488, 91, 9, 208, sky);
      for (let i = 0; i < 6; i++) {
        charge(p, 301, 115 + 31 * i, 6 + 4 * q, 1);
        charge(p, 501, 115 + 31 * i, 6 + 4 * q, -1);
        p.dot(90 + ((i / 6 + rate * t) % 1) * 210, 193, 5, sun);
        p.arrow(324, 115 + 31 * i, 325 + 145 * q, 115 + 31 * i, sea, 2.5);
      }
      p.ellipse(238, 193, 19, 63, null, sun, 3);
      p.ellipse(405, 193, 19, 82, null, sky, 2);
      p.text(231, 337, "Telde akım", 20, sun);
      p.text(535, 337, "Aralıkta değişen alan", 20, sky);
    },
    {
      label: "Levhaların yüklenme hızı",
      options: ["Tam akım", "Yarı akım"],
      results: [
        "Başlangıçta tam ölçeğin %16’sı kadar olan alan 84 yüzde puan artarak %100’e ulaştı.",
        "Alan göstergesi %16’dan %58’e çıktı. Artış 42 yüzde puan oldu. Başlangıç değeri sıfır olmadığı için son değer tam ölçeğin yarısından büyük.",
      ],
    },
  );
  add(
    "yari-iletkenler-ve-bant-yapisi",
    "Bir elektronun boşalttığı yer",
    "Yedi elektron alt bandı dolduruyor. Kristale tek bir ışık paketi gönder. Turkuaz noktaları sayarak paketin soğurulup soğurulmadığını anlayabilir misin?",
    [
      [
        "Enerji ölçeğini oku",
        "Yukarı çıktıkça enerji artıyor. Alt sıradaki her turkuaz nokta bir elektronu gösteriyor. İki bant arasındaki aralıkta izinli enerji düzeyi yok.",
      ],
      [
        "Paketi izle",
        "Bu paketin enerjisi iki bant arasındaki farka eşit. Paket soğurulduğunda bir elektron iletim bandına geçiyor. Alt sırada sarı halkayla gösterilen boş bir yer kalıyor.",
      ],
      ["Boşluğu izle", "Komşu elektron sağa geçince kendi yerini boşaltıyor. Bu yüzden sarı halkayla izlediğin boşluk sola doğru ilerliyor. İki sırada toplam kaç elektron var?"],
    ],
    (p, t) => {
      const excited = !p.choice && t >= 0.43;
      const shift = excited ? phase(t, 0.6, 0.9) : 0;
      const vacancy = 398 - 69 * shift;
      p.arrow(87, 297, 87, 65, faint);
      p.text(87, 40, "Enerji", 19, faint);
      for (const y of [103, 264]) {
        p.box(139, y - 26, 520, 52, water, dim);
        for (let i = 0; i < 7; i++) p.dot(191 + 69 * i, y, 16, deep, dim);
      }
      p.line(682, 103, 682, 264, sky, 2);
      for (const y of [103, 264]) p.line(671, y, 693, y, sky, 3);
      p.text(728, 132, "Aralık", 18, sky);
      // Geçişi iki izinli durum arasında göster. Yasak aralıkta elektron çizme.
      if (excited) {
        p.dash(398, 130, 398, 237, sky);
        p.arrow(398, 185, 398, 133, sea);
        p.glow(398, 103, 16, sea);
        p.dot(vacancy, 264, 15, null, sun, 3);
        p.arrow(315, 221, 377, 221, sea, 2);
        p.arrow(410, 326, 342, 326, sun, 2);
      }
      for (let i = 0; i < 7; i++) {
        if (i === 3 && excited) continue;
        const x = 191 + 69 * i + (i === 2 ? 69 * shift : 0);
        const y = 264 - (i === 2 ? 14 * Math.sin(Math.PI * shift) : 0);
        p.dot(x, y, 11, sea);
      }
      if (!excited) {
        const x = t <= 0.43 ? mix(189, 398, t / 0.43) : mix(398, 664, phase(t, 0.43, 1));
        const waves = p.choice ? 2 : 4;
        p.trace((u) => [
          x + (u - 0.5) * 111,
          185 + 22 * Math.sin(Math.PI * u) * Math.sin(tau * (waves * u - 2 * t)),
        ], 0, 1, sun, 4);
        p.arrow(x + 59, 185, x + 82, 185, sun);
      }
      p.text(400, 44, "İletim bandı  ·  " + (excited ? 1 : 0), 22, sky);
      p.text(400, 368, "Değerlik bandı  ·  " + (excited ? 6 : 7), 22, white);
    },
    {
      label: "Gelen ışık paketinin enerjisi",
      options: ["Bant aralığına yeterli", "Aralığın altında"],
      results: [
        "İdeal modelde yeterli enerjiyle bir elektron iletim bandına çıkar, alt bantta boşluk kalır.",
        "Bant aralığının altındaki paket bu geçişi başlatmaz. Alt sıra dolu, üst sıra boş kalır.",
      ],
      captions: [
        null,
        [
          "Yukarı çıktıkça enerji artıyor. Alt sırada yedi elektron var. Üst sıraya geçiş için gereken enerjiyi sağdaki aralık gösteriyor.",
          "Bu paketin enerjisi aralıktan küçük. İki bant arasında elektronun geçebileceği bir ara düzey de yok.",
          "Bu modelde ışığın soğurulabileceği başka bir yol yok. Paket yoluna devam ederken yedi elektronun da alt sırada kaldığını görüyorsun.",
        ],
      ],
    },
  );
  publish();
})();
