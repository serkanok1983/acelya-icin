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
    "Kondansatörde yük birikir",
    "Sabit gerilim kaynağına bir direnç üzerinden bağlanan iki levhada karşılıklı yüklerin büyümesini izle.",
    [
      [
        "Anahtarı kapat",
        "Başlangıçta yüksüz levhaların potansiyel farkı sıfırdır. Akım en büyük değerindedir.",
      ],
      ["Levhaları doldur", "Yük birikince kondansatörün gerilimi artar ve direnç üzerindeki gerilim düşer."],
      [
        "Sınıra yaklaş",
        "Dört zaman sabiti sonunda kondansatör gerilimi son değerinin yaklaşık yüzde 98’ine ulaşır.",
      ],
    ],
    (p, t) => {
      const q = 1 - Math.exp(-(p.choice ? 2 : 4) * t);
      p.path(
        [
          [193, 196],
          [193, 113],
          [327, 113],
        ],
        faint,
        3,
      );
      resistor(p, 327, 113, 470);
      p.text(397, 72, p.choice ? "2R" : "R", 20, sky);
      p.path(
        [
          [470, 113],
          [572, 113],
          [572, 174],
        ],
        faint,
        3,
      );
      p.path(
        [
          [572, 228],
          [572, 284],
          [193, 284],
          [193, 218],
        ],
        faint,
        3,
      );
      p.line(165, 196, 221, 196, red, 5);
      p.line(178, 216, 208, 216, sky, 5);
      p.line(518, 177, 626, 177, red, 5);
      p.line(518, 225, 626, 225, sky, 5);
      for (let i = 0; i < Math.round(7 * q); i++) {
        charge(p, 523 + i * 16, 161, 6, 1);
        charge(p, 523 + i * 16, 241, 6, -1);
      }
      p.arrow(211, 91, 214 + (p.choice ? 44.5 : 89) * (1 - q), 91, sun, 3);
      p.text(369, 331, "Levha gerilimi  %" + fmt(100 * q, 0), 23, sea);
    },
    {
      label: "Kondansatörü besleyen direnç",
      options: ["R", "2R"],
      captions: [
        null,
        [
          "Aynı kaynağa bağlanan yüksüz kondansatör bu kez iki kat direnç üzerinden yüklenir.",
          "Anlık yük miktarını ilk koşulla aynı süre içinde karşılaştır.",
          "Direnç iki katına çıkınca zaman sabiti de iki katına çıkar. Aynı süre sonunda gerilim yaklaşık %86’ya ulaşır.",
        ],
      ],
      results: [
        "Bu sürede levhalar son gerilimin yaklaşık %98’ine ulaşır.",
        "Direnç iki katına çıkınca zaman sabiti de iki katına çıkar. Aynı süre sonunda gerilim yaklaşık %86’ya ulaşır.",
      ],
    },
  );
  add(
    "elektrostatik",
    "İki yük arasında pusula yerine deneme yükü",
    "Bir pozitif deneme yükünü iki sabit yükün çevresinde gezdir. İki katkının vektörel toplamını gör.",
    [
      ["Kaynakları yerleştir", "Pozitif kaynak alanı dışarı, negatif kaynak alanı kendine doğru yöneltir."],
      [
        "Noktayı taşı",
        "Deneme noktası çember üzerinde dolaşır. Her kaynağın katkısının yönü ve büyüklüğü ayrı hesaplanır.",
      ],
      [
        "Alanı topla",
        "Beyaz ok iki katkının vektörel toplamıdır. Eş işaretli durumda orta noktada alanlar birbirini götürür.",
      ],
    ],
    (p, t) => {
      const a = tau * t,
        x = 393 + 205 * Math.cos(a),
        y = 193 + 107 * Math.sin(a),
        vec = (X, s) => {
          const dx = x - X,
            dy = y - 193,
            r = Math.hypot(dx, dy);
          return [(s * 320000 * dx) / r ** 3, (s * 320000 * dy) / r ** 3];
        };
      charge(p, 285, 193, 21, 1);
      charge(p, 507, 193, 21, p.choice ? 1 : -1);
      p.ellipse(393, 193, 205, 107, null, dim);
      const A = vec(285, 1),
        B = vec(507, p.choice ? 1 : -1);
      for (const [k, col] of [
        [A, red],
        [B, sky],
        [[A[0] + B[0], A[1] + B[1]], white],
      ])
        p.arrow(x, y, x + k[0], y + k[1], col, col === white ? 4 : 2);
      p.dot(x, y, 6, sun);
      p.text(400, 345, "Deneme noktasındaki toplam alan", 21, white);
    },
    {
      label: "Kaynak yükleri",
      options: ["Zıt işaretli", "Aynı işaretli"],
      results: [
        "Deneme noktası sağ uçtayken beyaz toplam alan oku sola, yakındaki negatif yüke doğru bakar.",
        "Sağ uçta iki pozitif yükün alanları da sağa yönelir. Beyaz toplam alan oku yüklerden uzaklaşır.",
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
