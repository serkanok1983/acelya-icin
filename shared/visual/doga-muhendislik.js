/* Yapılar, makineler, taşınım ve malzeme modelleri. */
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
    stone,
  } = window.DogaCizim;
  const { add, publish } = book();
  add(
    "celik-yapilar",
    "I profilinde eğilme izleri",
    "Sabit moment altında I profilinin boyuna liflerinde uzama ve kısalmanın yerini takip et.",
    [
      [
        "Tarafsız ekseni bul",
        "Kesitin ortasındaki kesikli çizgi, bu simetrik kirişte tarafsız ekseni gösterir. Boyuna şekil değiştirme burada sıfırdır.",
      ],
      [
        "Lifleri bük",
        "Saf eğilme modelinde içte kalan lifler kısalır, dıştaki lifler uzar. Dik kesit çizgileri birbirine göre döner.",
      ],
      [
        "Başlıkları karşılaştır",
        "I profilinin başlıkları tarafsız eksenden uzaktadır. Kesit alanını burada toplamak eğilme rijitliğine büyük katkı yapar.",
      ],
    ],
    (p, t) => {
      const k = (p.choice ? -0.85 : 0.85) * t,
        pts = (u, h) => {
          const a = (u - 0.5) * k,
            x = 400 + (Math.abs(k) > 1e-5 ? (Math.sin(a) * 493) / k : 493 * (u - 0.5)),
            y = 204 + (Math.abs(k) > 1e-5 ? (493 * (1 - Math.cos(a))) / k : 0);
          return [x - h * Math.sin(a), y + h * Math.cos(a)];
        };
      for (const h of [-41, -32, 0, 32, 41])
        p.trace((u) => pts(u, h), 0, 1, h === 0 ? faint : h > 0 !== Boolean(p.choice) ? sky : red, h ? 5 : 1);
      for (const i of seq(13)) p.line(...pts(i / 12, -41), ...pts(i / 12, 41), dim, 2);
      p.text(400, 111, p.choice ? "İç lif • kısalma" : "Dış lif • uzama", 20, p.choice ? sky : red);
      p.text(400, 287, p.choice ? "Dış lif • uzama" : "İç lif • kısalma", 20, p.choice ? red : sky);
      p.text(400, 347, "Tarafsız eksene uzaklık arttıkça |ε| artar", 20);
    },
    {
      label: "Eğilmenin yönü",
      options: ["Bir yönde eğ", "Ters yönde eğ"],
      results: [
        "Üstteki dış lifler uzar, alttaki iç lifler kısalır. Ortadaki tarafsız eksen kendi uzunluğunu korur.",
        "Eğrilik tersine dönünce üst lifler kısalır, alt lifler uzar. Simetrik kesitte ortadaki lif yine uzunluğunu korur.",
      ],
      captions: [
        null,
        [
          "Kirişin orta çizgisine göre üstteki ve alttaki lifleri ayır.",
          "Eğrilik tersine dönerken üst lif içte, alt lif dışta kalır.",
          "Eğrilik tersine dönünce üst lifler kısalır, alt lifler uzar. Simetrik kesitte ortadaki lif yine uzunluğunu korur.",
        ],
      ],
    },
  );
  add(
    "gemi-makineleri-isletme-muhendisligi",
    "Yatınca kaldırma merkezi nereye kayar?",
    "Yüzen dikdörtgen bir gövdeyi küçük bir açıyla yatır. Su altında kalan kesitin merkezini alan hesabıyla bul.",
    [
      [
        "Dik duran gövdeyi oku",
        "Sarı nokta gövdeye bağlı ağırlık merkezidir. Mavi nokta su altında kalan kesitin merkezini gösterir. Tekne dikken iki ok aynı doğru üzerindedir.",
      ],
      [
        "Su kesitini değiştir",
        "Gövde hafifçe yatınca bir borda daha çok batar. Mavi nokta, su altındaki çokgenin gerçek alan merkezine taşınır.",
      ],
      [
        "Kuvvet çiftini gör",
        "Kesikli çizgiler arasındaki yatay uzaklık, kuvvet çiftinin moment koludur. Kaldırma kuvveti daha çok batan tarafı yukarı iter. Bu örnekte tekne doğrulma eğilimi gösterir.",
      ],
    ],
    (p, t) => {
      const a = (p.choice ? -0.27 : 0.27) * t,
        c = Math.cos(a),
        s = Math.sin(a),
        cx = 398,
        cy = 195,
        proj = (x, y) => [cx + x * c - y * s, cy + x * s + y * c];
      const hull = [
        [-127, -57],
        [127, -57],
        [127, 57],
        [-127, 57],
      ].map((q) => proj(...q));
      let poly = [];
      for (let i = 0; i < 4; i++) {
        const A = hull[i],
          B = hull[(i + 1) % 4];
        if (A[1] >= cy) poly.push(A);
        if (A[1] > cy !== B[1] > cy) {
          const f = (cy - A[1]) / (B[1] - A[1]);
          poly.push([mix(A[0], B[0], f), cy]);
        }
      }
      let sum = 0,
        X = 0,
        Y = 0;
      for (let i = 0; i < poly.length; i++) {
        const A = poly[i],
          B = poly[(i + 1) % poly.length],
          v = A[0] * B[1] - B[0] * A[1];
        sum += v;
        X += (A[0] + B[0]) * v;
        Y += (A[1] + B[1]) * v;
      }
      X /= 3 * sum;
      Y /= 3 * sum;
      p.box(61, cy, 678, 97, water);
      p.path([...hull, hull[0]], faint, 3);
      p.path(poly, sky, 2, "#327380");
      p.line(60, cy, 740, cy, sea, 2);
      const [gx, gy] = proj(0, -11);
      p.text(210, 52, "Ağırlık ↓", 21, sun);
      p.text(583, 52, "Kaldırma ↑", 21, sky);
      p.dash(gx, gy, gx, 316, sun);
      p.dash(X, Y, X, 316, sky);
      p.line(gx, 310, X, 310, white, 4);
      p.arrow(gx, gy, gx, gy + 93, sun, 4);
      p.arrow(X, Y, X, Y - 93, sky, 4);
      p.dot(gx, gy, 7, sun);
      p.dot(X, Y, 7, sky);
      p.text(229, 353, "Yatış  " + fmt(Math.abs(a) * 180 / Math.PI) + "°", 21);
      p.text(534, 353, "Moment kolu  " + fmt(Math.abs(X - gx)) + " birim", 21);
      p.text(400, 85, "Gövde kesiti", 18, faint);
    },
    {
      label: "Gövdenin yatış yönü",
      options: ["Sancağa", "İskeleye"],
      results: [
        "Sağ borda batarken mavi kaldırma doğrultusu sağa kayar. Bu örnekte doğrultular dik konuma döndürücü bir moment oluşturur.",
        "Sol borda batarken mavi ok sarı okun soluna geçer. Kaldırma kuvveti sol bordayı yukarı iter ve tekneyi saat yönünde döndürmeye çalışır.",
      ],
      captions: [
        null,
        [
          "Simetrik gövde dik durumdayken kuvvet doğrultuları çakışır.",
          "Bu kez su altında genişleyen kesit soldadır. Mavi kuvvetin doğrultusu da sola kayar.",
          "Sol borda batarken su altı kesitinin merkezi sola kayar. Döndürücü moment ilk seçenektekinin ters yönündedir.",
        ],
      ],
    },
  );
  add(
    "hidrolik-sistemler",
    "Aynı hacim iki pistonu ne kadar iter?",
    "Birbirine bağlı iki pistonun süpürdüğü hacimleri karşılaştır.",
    [
      [
        "Alanları seç",
        "Sağ silindirin kesit alanı solunkinin iki katıdır. Çizim, kesit genişlikleriyle bu oranı simgeler.",
      ],
      [
        "Hacmi aktar",
        "Küçük pistonu aşağı ittiğinde kapalı sıvı sağ pistonu yukarı taşır. Kaçak ve sıkışabilirlik ihmal edilir.",
      ],
      [
        "İki mesafeyi ölç",
        "Sağdaki alan iki kat olduğundan sağ piston soldakinin yarısı kadar yol alır. Her iki tarafta da A × Δx aynı hacimdir.",
      ],
    ],
    (p, t) => {
      const L = 133 + 84 * t,
        R = 213 - (p.choice ? 84 : 42) * t;
      p.tank(164, 82, 110, 201, (283 - L) / 201);
      p.tank(p.choice ? 531 : 477, 82, p.choice ? 110 : 217, 201, (283 - R) / 201);
      p.path(
        [
          [220, 279],
          [220, 298],
          [585, 298],
          [585, 279],
        ],
        sky,
        10,
      );
      p.box(166, L - 9, 106, 11, stone, faint);
      p.box(p.choice ? 533 : 479, R - 9, p.choice ? 106 : 213, 11, stone, faint);
      p.box(212, 66, 13, L - 68, faint);
      p.box(580, 69, 13, R - 70, faint);
      p.dash(117, 133, 281, 133, sun);
      p.dash(470, 213, 717, 213, sun);
      p.text(400, 350, "Sol  " + fmt(8 * t) + " cm       Sağ  " + fmt((p.choice ? 8 : 4) * t) + " cm", 22);
    },
    {
      label: "Sağ pistonun kesit alanı",
      options: ["Sol alanın iki katı", "Sol alanla eşit"],
      results: [
        "Sol piston 8 cm aşağı inerken sağ piston 4 cm yükselir. İki kesitte taşınan sıvı hacmi eşittir.",
        "Eşit kesitlerde sol pistonun 8 cm aşağı hareketi, sağda aynı büyüklükte 8 cm yükselme oluşturur.",
      ],
      captions: [
        null,
        [
          "İki dik silindirin kesit alanları eşit seçilmiştir.",
          "Sol piston kapalı sıvıyı iterken sağdaki yüzey aynı hızla yükselir.",
          "Eşit kesitlerde sol pistonun 8 cm aşağı hareketi, sağda aynı büyüklükte 8 cm yükselme oluşturur.",
        ],
      ],
    },
  );
  add(
    "isi-transferi",
    "Duvarın içinde sıcaklık nerede düşer?",
    "Aynı kalınlıkta iki katmanda eşit ısı akışını koru. Sıcaklık düşüşlerini katman dirençlerine göre yerleştir.",
    [
      [
        "Yüzeyleri sabitle",
        "İç yüz 30 °C, dış yüz 10 °C. Tek boyutlu kararlı iletimde her katmandan aynı ısı akısı geçer.",
      ],
      [
        "İlk katmanı geç",
        "İlk katmanın ısıl direnci ikincinin üç katıdır. Toplam 20 °C düşüşün 15 °C kadarı ilk katmandadır.",
      ],
      [
        "Ara yüzü kontrol et",
        "Temas direncinin ihmal edildiği ara yüzde sıcaklık 15 °C'dir. Son beş derecelik düşüş ikinci katmanda gerçekleşir.",
      ],
    ],
    (p, t) => {
      const middle = p.choice ? 180 : 219;
      const a = 145,
        b = 400,
        c = 655,
        left = t <= 0.5,
        y = t <= 0.5 ? mix(101, middle, t * 2) : mix(middle, 259, 2 * t - 1),
        x = mix(a, c, t);
      p.box(a, 73, b - a, 205, "#60473d", null, 0);
      p.box(b, 73, c - b, 205, water, null, 0);
      for (const i of seq(16)) p.line(a + i * 16, 81, a + i * 16 + 9, 100, stone, 2);
      p.path(
        [
          [a, 101],
          [b, middle],
          [c, 259],
        ],
        white,
        3,
      );
      p.dot(x, y, 11, sun);
      p.text(273, 300, p.choice ? "Direnç R" : "Direnç 3R", 19, red);
      p.text(529, 300, "Direnç R", 19, sky);
      p.text(
        400,
        350,
        "İzlenen konumda  " + fmt(p.choice ? 30 - 20 * t : left ? 30 - 30 * t : 15 - 10 * (t - 0.5)) + " °C",
        22,
      );
    },
    {
      label: "İlk katmanın ısıl direnci",
      options: ["3R", "R"],
      results: [
        "Toplam 20 °C düşüş ilk katmanda 15, ikincide 5 °C olarak paylaşılır. Ara yüz 15 °C’dir.",
        "İki katmanın direnci eşit olunca her biri 10 °C düşüş taşır. Ara yüz sıcaklığı 20 °C’ye yükselir.",
      ],
      captions: [
        null,
        [
          "Yüzeyler 30 °C ve 10 °C’de kalır. Artık her iki katmanın ısıl direnci R’dir.",
          "Her katmanda 10 °C düşen sıcaklık çizgisi ara yüzde aynı eğimle sürer.",
          "İki katmanın direnci eşit olunca her biri 10 °C düşüş taşır. Ara yüz sıcaklığı 20 °C’ye yükselir.",
        ],
      ],
    },
  );
  add(
    "kimya-muhendisligi",
    "Tam karışan tankta bir renk izi",
    "Karıştırılmış boya çözeltisinin yerine aynı debide renksiz su girsin. İçeride kalan ilk boyayı takip et.",
    [
      [
        "Dolu tankla başla",
        "Tankın hacmi V, ilk debi Q. Bu örnekte karışım her yerde aynı derişimde. Giren ve çıkan su miktarları eşit olduğu için seviye değişmiyor.",
      ],
      [
        "İzi yıka",
        "Temiz su girerken çıkıştaki boya derişimi o andaki tank derişimine eşittir. İlk anda daha çok, ileride daha az boya çıkar.",
      ],
      [
        "Bir kalış süresini oku",
        "İlk debiyle bir tank hacmi suyun geçme süresi V/Q. O zaman bile tankta ilk boyanın yaklaşık %37’si kalır. Çıkıştan yalnız boya değil, eklediğin su da gidiyor.",
      ],
    ],
    (p, t) => {
      p.tank(228, 87, 344, 185, 0.81);
      p.arrow(90, 125, 223, 125, sky, p.choice ? 10 : 6);
      p.arrow(573, 233, 710, 233, sea, p.choice ? 10 : 6);
      const u = (p.choice ? 4 : 2) * t,
        count = Math.round(90 * Math.exp(-u));
      seq(count).forEach((i) => {
        const x = 251 + ((i * 67 + 18 * Math.sin(t * tau + i)) % 291),
          y = 145 + ((i * 41 + 9 * Math.cos(t * tau + i)) % 112);
        p.dot(x, y, 3.6, sun);
      });
      p.line(400, 65, 400, 194, faint, 4);
      p.line(400 - 34 * Math.cos(9 * t), 194, 400 + 34 * Math.cos(9 * t), 194, white, 6);
      for (const j of seq(4)) {
        p.box(197 + j * 103, 290, 95, 13, dim);
        const fraction = phase(u, j, j+1);
        if (fraction) p.box(197 + j * 103, 290, 95 * fraction, 13, sky);
      }
      p.text(400, 38, "Geçen süre  " + fmt(2*t, 2) + " × V/Q", 21);
      p.text(400, 348, "Geçen su  " + fmt(u,2) + " tank hacmi    ·    Kalan boya ≈ %" + fmt(100 * Math.exp(-u),0),21);
    },
    {
      label: "Sabit hacimde giriş ve çıkış debisi",
      options: ["Q", "2Q"],
      results: [
        "Gösterilen sürede iki tank hacmi temiz su geçer. Başlangıç boyasının yaklaşık %14’ü tankta kalır.",
        "Süre aynıyken iki kat debiyle dört tank hacmi su geçer. Başlangıç boyasının yaklaşık %2’si kalır.",
      ],
      captions: [
        null,
        [
          "Tank hacmi ve ilk boya miktarı değişmiyor. Giriş ve çıkış debileri birlikte iki katına çıkar.",
          "V/Q süresinde iki tank hacmi su geçiyor. Tek bir tank hacmini doldurmak artık V/(2Q) kadar sürüyor.",
          "Süre aynıyken iki kat debiyle dört tank hacmi su geçer. Başlangıç boyasının yaklaşık %2’si kalır.",
        ],
      ],
    },
  );
  add(
    "maden-muhendisligi",
    "Kayanın ortalamasını kimin görme şansı var?",
    "Bu kesitte her kutu aynı büyüklükte bir kaya parçasını temsil ediyor. Hattın uğradığı kutulardan hangileri aşağıdaki örnek sırasına sarı bir iz bırakıyor?",
    [
      [
        "Kesiti tanı",
        "Sarı nokta, o hücrede aranan mineralin bulunduğunu gösterir. Sağ üstte yoğunlaşan noktaların haritanın geri kalanında ne kadar seyrek olduğuna bak.",
      ],
      [
        "Örnek hattını tara",
        "Hareketli çerçeve her sütunda bir hücreden örnek alıyor. Alttaki sırada sarı nokta gördüğünde örneğin haritadaki yerini bul.",
      ],
      [
        "Örnekleme etkisini gör",
        "Bütün kesitte 105 hücrenin 26’sında mineral var. Topladığın 15 örnekte bu payı yüksek mi, düşük mü tahmin ettin? Hücreleri saymak mineralin kütlesini ölçmeye yetmez.",
      ],
    ],
    (p, t) => {
      const rowAt = i => p.choice ? Math.round(6*i/14) : 0;
      const hasOre = (i,j) => {
        const row = i===3 && (j===0 || j===2) ? 2-j : j;
        return (i*7 + row*13) % 19 < (row<2 && i>6 ? 14 : 3);
      };
      const X = i => 86 + 45*i, Y = j => 61 + 30*j;
      const pos = 15*t, n = Math.floor(pos);
      let total = 0, chosen = 0;
      for (const i of seq(15)) {
        for (const j of seq(7)) {
          const ore = hasOre(i,j);
          total += Number(ore);
          const pick = j === rowAt(i) && i < n;
          if (pick && ore) chosen++;
          p.box(X(i)-18, Y(j)-12, 36, 24, pick ? water : stone, pick ? white : null, 3);
          if (ore) p.dot(X(i),Y(j),6,sun);
        }
        p.box(X(i)-18,291,36,24,deep,dim,3);
        if (i<n) {
          p.box(X(i)-18,291,36,24,water,white,3);
          if (hasOre(i,rowAt(i))) p.dot(X(i),303,6,sun);
        }
      }
      if (n<15) {
        const k = smooth(phase(pos-n, 0, 0.68));
        const x = X(n), y = Y(rowAt(n));
        const next = Math.min(14,n+1);
        const motion = phase(pos-n,0.68,1);
        p.box(mix(x,X(next),motion)-20,mix(y,Y(rowAt(next)),motion)-14,40,28,null,sun);
        const h = mix(y,303,k);
        p.box(x-17,h-11,34,22,water,sky);
        if (hasOre(n,rowAt(n))) p.dot(x,h,6,sun);
      }
      p.text(219, 361, n ? "Örnekler  " + chosen + " / " + n : "İlk örneği al", 22, sun);
      p.text(579, 361, "Tüm kesit  " + total + " / 105", 22);
    },
    {
      label: "Örnekleme hattı",
      options: ["Üst sıra", "Çapraz hat"],
      results: [
        "Üst hattan alınan 15 hücrenin 7’si mineral içerir. Bu oran, kesitin tamamındaki 26/105 payından yüksektir.",
        "Çapraz hat 15 hücrenin 3’ünde minerale rastlar. Bu örnekte 3/15, bütün kesitin 26/105 payının altında kalır.",
      ],
    },
  );
  add(
    "makine-muhendisligi",
    "Yay titreşimi ne kadar geçirir?",
    "Sağdaki iki kalem, makine ile kızağın düşey hareketlerini aynı ölçekte çiziyor. Her izin kendi orta çizgisinden ne kadar uzaklaştığını karşılaştır.",
    [
      [
        "Tabanı işaretle",
        "Mavi kızağın hareketini alttaki izde görüyorsun. Makine kızağa bir yayla ve titreşimin enerjisini azaltan bir sönümleyiciyle bağlı.",
      ],
      [
        "İki izi karşılaştır",
        "Makine ve kızak neredeyse aynı anda yön değiştiriyor. Üstteki izin kesikli çizgiden ne kadar uzaklaştığını alttakiyle karşılaştır.",
      ],
      [
        "Genlik oranını oku",
        "Kızak doğal frekansın 0,45 katında titreşiyor. Makine kızağa göre yaklaşık yüzde 24 daha fazla sapıyor. Burada hareketin düzenli biçimde tekrarlandığı evreyi izledin.",
      ],
    ],
    (p, t) => {
      const r = p.choice ? 3 : 0.45,
        z = 0.18,
        A = 32,
        angle = (s) => tau * s * (p.choice ? 3 : 1),
        theta = angle(t),
        h = Math.sqrt((1 + (2 * z * r) ** 2) / ((1 - r * r) ** 2 + (2 * z * r) ** 2)),
        lag = Math.atan2(2 * z * r, 1 - r * r) - Math.atan(2 * z * r),
        base = 267 + A * Math.sin(theta),
        mass = 150 + A * h * Math.sin(theta - lag);
      p.c.save();
      p.c.translate(-202, 0);
      p.box(234, base, 336, 14, water, sky);
      p.box(316, mass - 28, 172, 46, stone, sea);
      p.spring(349, mass + 18, 349, base, 8, 12, sea);
      p.line(449, mass + 18, 449, base - 26, sun, 4);
      p.box(438, base - 35, 22, 28, deep, sun);
      p.line(449, base - 7, 449, base, sun, 4);
      p.c.restore();
      for (const [Y, color, d, amp, title] of [[150, sea, lag, h, "Makine"], [267, sky, 0, 1, "Kızak"]]) {
        const point = (s) => [416 + 332 * s, Y + A * amp * Math.sin(angle(s) - d)];
        p.text(416, Y - 63, title, 22, color, "left");
        p.dash(416, Y, 748, Y, faint);
        p.trace(point, 0, t, color, 4, 120);
        p.glow(...point(t), 10, color);
        p.dash(Y === 150 ? 286 : 368, point(t)[1], 410, point(t)[1], color);
      }
      p.text(400, 355, t < 0.85 ? "Sönüm oranı  0,18" : "Genlik oranı  " + fmt(h, 2), 25);
    },
    {
      label: "Uyarım frekansı",
      options: ["Doğal frekansın 0,45 katı", "Doğal frekansın 3 katı"],
      results: [
        "Kütle kızağın salınımını izler. Kütlenin hareket genliği tabanınkinin yaklaşık 1,24 katıdır.",
        "Kızak hızlı salınırken kütlenin hareketi küçülür. Genliği taban genliğinin yaklaşık 0,18 katında kalır.",
      ],
      captions: [
        null,
        [
          "Mavi kızak bu kez makinenin doğal frekansının üç katında titreşiyor. Yay ve sönümleyici aynı.",
          "Kızak en yüksek konumuna geldiğinde makine nerede? Yukarıdaki izin tepeleri ile alttaki izin tepeleri farklı anlara denk geliyor.",
          "Makinenin en büyük sapması kızağınkinin yaklaşık yüzde 18’i. Bu düzende hızlı titreşimin büyük bölümü makineye ulaşmıyor.",
        ],
      ],
    },
  );
  add(
    "metalurji-ve-malzeme-muhendisligi",
    "Bir tane sınırı nasıl görülür?",
    "Seçtiğin çekirdeklerin çevresinde büyüyen kristal bölgelerini kesitte izle. Birbirlerine değdikleri yerde sınır oluşsun.",
    [
      [
        "Çekirdekleri ayırt et",
        "Dört farklı konumda kristalleşme başlar. İç taramanın yönü her tanenin kristal yönelimini simgeler.",
      ],
      [
        "Cepheleri büyüt",
        "Şemada bütün çekirdekler aynı anda ve her yönde eş hızla büyür. Bir nokta önce kendisine en yakın çekirdeğe katılır.",
      ],
      [
        "Sınırları oku",
        "Cepheler buluştuklarında birleşme çizgileri tane sınırlarını oluşturur. Eş büyüme varsayımında sınırlar komşu çekirdeklere eşit uzaklıktadır.",
      ],
    ],
    (p, t) => {
      const seeds = [
          [212, 148, sky],
          [364, 212, sea],
          [515, 128, sun],
          [618, 227, red],
        ],
        r = 12 + 174 * t;
      if (p.choice) {
        seeds.splice(1, 1);
        seeds.pop();
      }
      for (const j of seq(21))
        for (const i of seq(52)) {
          const x = 94 + i * 12,
            y = 74 + j * 10;
          let best = 0,
            d = Infinity;
          seeds.forEach(([X, Y], k) => {
            const dist = Math.hypot(x - X, y - Y);
            if (dist < d) {
              d = dist;
              best = k;
            }
          });
          if (d < r) {
            const a = best * 0.71;
            p.line(
              x - 4 * Math.cos(a),
              y - 4 * Math.sin(a),
              x + 4 * Math.cos(a),
              y + 4 * Math.sin(a),
              seeds[best][2],
              2,
            );
          }
        }
      seeds.forEach(([x, y, c]) => p.dot(x, y, 5, c));
      p.text(400, 345, "Aynı tarama yönüne sahip bölge • bir tane", 21);
    },
    {
      label: "Başlangıçtaki çekirdek sayısı",
      options: ["Dört çekirdek", "İki çekirdek"],
      results: [
        "Dört çekirdeğin eş hızlı cepheleri karşılaşınca farklı yönelimlere sahip dört tane seçilir.",
        "İki çekirdekten büyüyen bölgeler iki tane oluşturur. Temas çizgisi iki merkeze eşit uzaklıktaki noktaları izler.",
      ],
      captions: [
        null,
        [
          "Aynı yüzeyde bu kez yalnız iki renkli konum kristalleşme merkezidir.",
          "İki cephe eş hızla genişlerken karşılaştıkları yerde ortak bir sınır belirir.",
          "İki çekirdekten büyüyen bölgeler iki tane oluşturur. Temas çizgisi iki merkeze eşit uzaklıktaki noktaları izler.",
        ],
      ],
    },
  );
  add(
    "mukavemet",
    "Aynı çubuğu çeyrek tur döndür",
    "Dikdörtgen kesitli bir cetveli iki yönde eğ. Kesit alanı değişmeden rijitliğin nasıl değiştiğini gör.",
    [
      ["Kesiti ölç", "Kesitin kenarları 1 ve 2 birim. Aynı malzeme, açıklık ve uç yükü kullanılıyor."],
      [
        "Uç yükünü artır",
        "Küçük sehimli ankastre kirişte uç yer değiştirmesi 1/I ile orantılıdır. Çizimde yük yavaşça büyür.",
      ],
      [
        "Kesiti çevir",
        "Eğilme yüksekliği yarıya indiğinde atalet momenti bu kesitte dörtte bire iner. Sonuçta yatık cetvel dört kat fazla sehim yapar.",
      ],
    ],
    (p, t) => {
      const d = (p.choice ? 85 : 21.25) * t;
      p.box(119, 96, 23, 163, stone, faint);
      p.dash(142, 163, 638, 163, dim);
      p.trace((u) => [142 + 492 * u, 163 + (d * u * u * (3 - u)) / 2], 0, 1, sea, p.choice ? 8 : 14);
      p.arrow(634, 91 + d, 634, 154 + d, red, 4);
      p.box(666, 172, p.choice ? 62 : 31, p.choice ? 31 : 62, water, sky, 1);
      p.text(400, 343, "Bağıl uç sehimi  " + fmt((p.choice ? 4 : 1) * t, 2), 22);
    },
    {
      label: "Kesit yönü",
      options: ["Dik", "Yatık"],
      results: [
        "Kesitin uzun kenarı düşey durduğunda cetvelin ucu daha az aşağı iner. Son yükte bağıl sehim 1’dir.",
        "Cetvel yatık kullanıldığında aynı yük altında uç daha aşağı iner. Eğilme yüksekliğinin yarıya inmesi bağıl sehimi 4’e çıkarır.",
      ],
    },
  );
  add(
    "otomotiv-muhendisligi",
    "Krank açısı ile piston konumu",
    "Dönen krankı, uzunluğu sabit biyeli ve düz bir eksende giden pistonu aynı anda izle.",
    [
      [
        "Merkezleri belirt",
        "Sarı nokta krank milinin merkezi, mercan nokta krank pimidir. Piston yatay kılavuzda ilerler.",
      ],
      [
        "Çubuğu takip et",
        "Biyel denen çubuğun iki ucu arasındaki uzaklık sabittir. Uç konumlarda çubuk yatay olduğunda piston merkezinin yerini cetvele taşı.",
      ],
      [
        "Ölü noktaları karşılaştır",
        "Pim sol ve sağ uçlardayken biyel aynı uzunluğu ekler. İki konumun farkını aldığında geriye krank çemberinin çapı kalır. Pistonun bu tek yönlü yoluna strok denir.",
      ],
    ],
    (p, t) => {
      const a = tau * t,
        r = p.choice ? 36 : 59,
        L = 222,
        cx = 290,
        cy = 185,
        x = cx + r * Math.cos(a),
        y = cy + r * Math.sin(a),
        X = x + Math.sqrt(L * L - (r * Math.sin(a)) ** 2);
      p.wheel(cx, cy, r, a, sky, 4);
      p.dot(cx, cy, 6, sun);
      p.line(cx, cy, x, y, sun, 8);
      p.line(x, y, X, cy, sea, 10);
      p.dot(x, y, 8, red);
      p.box(X - 19, cy - 31, 39, 62, stone, faint);
      p.line(420, cy - 39, 650, cy - 39, faint, 3);
      p.line(420, cy + 39, 650, cy + 39, faint, 3);
      const left = cx + L - r, right = cx + L + r;
      for (const end of [left, right]) {
        p.dash(end, 113, end, 285, faint);
        p.line(end, 261, end, 279, sun, 3);
      }
      p.line(left, 270, right, 270, dim, 4);
      p.line(X, 270, right, 270, sea, 5);
      p.dot(X, 270, 6, white);
      p.dot(X, cy, 5, white);
      p.text(cx, 79, "Yarıçap  " + r, 20, sun);
      p.text(512, 79, "Uçlar arası  " + 2 * r, 20, sea);
      p.text(400, 345, fmt(360 * t, 0) + "°   ·   Sağ uçtan uzaklık  " + fmt(right - X) + " birim", 21);
    },
    {
      label: "Krank yarıçapı",
      options: ["59 çizim birimi", "36 çizim birimi"],
      results: [
        "Pistonun iki uç konumu arasındaki strok, krank yarıçapının iki katı olan 118 çizim birimidir.",
        "Krank küçülünce pim daha dar bir çember çizer. Biyel uzunluğu aynı kalsa da piston stroku 72 çizim birimine iner.",
      ],
      captions: [
        null,
        [
          "Daha küçük çember üzerindeki mercan pim aynı uzunluktaki biyeli sürer.",
          "Pimin ve pistonun iki uç konumu birbirine yaklaşır.",
          "Krank küçülünce pim daha dar bir çember çizer. Biyel uzunluğu aynı kalsa da piston stroku 72 çizim birimine iner.",
        ],
      ],
    },
  );
  add(
    "statik",
    "Yürüyen yük köprüyü nasıl paylaşır?",
    "Bir yükü basit kiriş boyunca taşı. Mesnet kuvvetlerini eşzamanlı oklarla ölç.",
    [
      [
        "Yükü sol uca getir",
        "Model kirişin kendi ağırlığını ihmal eder. Tek düşey yük iki uçtaki mesnetlerce dengelenir.",
      ],
      [
        "Yükü ortayla karşılaştır",
        "Yük açıklığın yarısında iken iki tepki eşittir. Sağ tepkinin payı yükün soldan göreli uzaklığıdır.",
      ],
      [
        "Son konumu oku",
        "Sağ tepki büyürken sol tepki küçülür. Toplamları bütün konumlarda aynı düşey yüke eşittir.",
      ],
    ],
    (p, t) => {
      const fraction = p.choice ? t / 2 : t,
        x = 150 + 500 * fraction;
      p.line(150, 199, 650, 199, sky, 12);
      [150, 650].forEach((X) =>
        p.path(
          [
            [X, 208],
            [X - 17, 229],
            [X + 17, 229],
          ],
          faint,
          2,
          stone,
        ),
      );
      p.arrow(x, 78, x, 182, red, 6);
      p.arrow(150, 243 + 64 * (1 - fraction), 150, 243, sea, 4);
      p.arrow(650, 243 + 64 * fraction, 650, 243, sea, 4);
      p.text(
        400,
        350,
        "Sol %" + fmt(100 * (1 - fraction), 0) + "         Sağ %" + fmt(100 * fraction, 0),
        23,
      );
    },
    {
      label: "Yükün izlediği yol",
      options: ["Sol uçtan sağ uca", "Sol uçtan ortaya"],
      results: [
        "Yük sağ mesnete vardığında sağ tepki yükün tamamını taşır. Sol tepki sıfıra düşer.",
        "Yük yalnızca ortaya kadar gelir. Son durumda iki mesnet tepkiyi yarı yarıya paylaşır.",
      ],
      captions: [
        null,
        [
          "Tek yük sol uçta başlar ve kirişin ortasına doğru ilerler.",
          "Yük ortaya yaklaşırken sol tepkinin payı azalırken sağ tepkinin payı aynı miktarda artar.",
          "Yük yalnızca ortaya kadar gelir. Son durumda iki mesnet tepkiyi yarı yarıya paylaşır.",
        ],
      ],
    },
  );
  add(
    "ucak-muhendisligi-ve-aerodinamik",
    "Kanat gerisindeki akımın yönü",
    "Basitleştirilmiş bir kanat kesiti çevresinde hava izlerinin geliş ve çıkış doğrultularını karşılaştır.",
    [
      [
        "Giriş doğrultusunu işaretle",
        "Uzak soldaki akım çizgileri yataya yakındır. Kanat kesiti sabit referans görevi görür.",
      ],
      [
        "İzi kanadın yanında tut",
        "Hava izleri kanat çevresinde yön değiştirir. Üstten ve alttan geçen iki iz için eşit geçiş süresi varsayılmaz.",
      ],
      [
        "Çıkışın düşey bileşenini gör",
        "Gerideki net aşağı yönlü momentum değişimine, kanat üzerinde yukarı yönlü bir kuvvet eşlik eder. Çizim akışın nitel bir kesitidir.",
      ],
    ],
    (p, t) => {
      const profile = (u) => Math.max(0, (u - 0.56) / 0.44) ** 1.35;
      for (const i of seq(7)) {
        const y = 99 + i * 26,
          dist = Math.abs(3 - i),
          bend = i < 3 ? -1 : 1;
        const path = (u) => [
          69 + 662 * u,
          y +
            (p.choice ? 16 : 43) * profile(u) +
            bend * (26 / (1 + dist * 0.5)) * Math.exp(-((u - 0.49) ** 2) / 0.023),
        ];
        p.trace(path, 0, 1, dim, 2);
        p.dot(...path((t + i * 0.067) % 1), 4.8, sea);
      }
      p.path(
        [
          [277, 184],
          [315, 163],
          [368, 158],
          [421, 167],
          [507, 187],
          [394, 181],
          [326, 190],
        ],
        sky,
        2,
        stone,
      );
      p.arrow(393, 146, 393, p.choice ? 121 : 78, sun, 4);
      p.text(400, 352, "Havanın düşey momentumu ↓       Kanattaki kuvvet ↑", 19);
    },
    {
      label: "Akımın kanat gerisindeki sapması",
      options: ["Belirgin aşağı sapma", "Daha küçük aşağı sapma"],
      results: [
        "Çıkıştaki aşağı yönlü hız bileşeni belirgindir. Havanın aşağı momentum değişimine kanatta yukarı yönlü kuvvet eşlik eder.",
        "Aynı kütlesel debi ve giriş koşulunda daha küçük aşağı momentum değişimine daha kısa bir yukarı kuvvet oku karşılık gelir.",
      ],
      captions: [
        null,
        [
          "Yatay akıştaki işaretleri aynı kanat çevresinde izle.",
          "Bu örneğin çıkış çizgileri yataya daha yakın kalır. Kaldırma oku da daha kısa çizilir.",
          "Aynı kütlesel debi ve giriş koşulunda daha küçük aşağı momentum değişimine daha kısa bir yukarı kuvvet oku karşılık gelir.",
        ],
      ],
    },
  );
  add(
    "yapi-fizigi",
    "Küçük açıklığın büyük ses payı",
    "Bir bölmede duvar ile açıklığı iki paralel ses geçiş yolu olarak izle.",
    [
      [
        "Kapalı duvarı gör",
        "Örnek duvar gelen ses enerjisinin binde birini geçirir. İnce çizgiler gelen enerji dilimlerini temsil eder.",
      ],
      [
        "Bir açıklık ekle",
        "Tam geçirgen sayılan yarık toplam alanın yüzde birine ulaşır. Enerjinin bu payı engele uğramadan geçer.",
      ],
      [
        "İki yolu topla",
        "Son durumda toplam iletim 0,99 × 0,001 + 0,01 × 1 ≈ 0,011 olur. Küçük alanın etkisi alan ağırlıklı enerji bütçesinde görünür.",
      ],
    ],
    (p, t) => {
      const percent = (p.choice ? 0.25 : 1) * t,
        gap = 26 * percent;
      p.box(388, 71, 31, 113 - gap / 2, stone, faint, 0);
      p.box(388, 184 + gap / 2, 31, 110 - gap / 2, stone, faint, 0);
      for (const i of seq(6)) p.arc(127, 183, 26 + 38 * i + 9 * t, -0.65, 0.65, sky, 2);
      if (gap > 0.5)
        for (const i of seq(6)) p.arc(418, 184, 16 + 30 * i + 8 * t, -0.59, 0.59, sea, 0.8 + 2 * percent);
      p.text(
        400,
        322,
        "Açıklık %" +
          fmt(percent, 2) +
          "     ·     Geçen enerji %" +
          fmt(100 * ((1 - percent * 0.01) * 0.001 + percent * 0.01), 2),
        20,
      );
      p.text(400, 353, "Yarık görünürlük için büyütülmüştür.", 16, faint);
    },
    {
      label: "Açılan yarığın son alan payı",
      options: ["%1", "%0,25"],
      results: [
        "Tam geçirgen yarık duvar alanının %1’ini kaplayınca toplam enerji iletimi yaklaşık %1,10 olur.",
        "Yarık alanı %0,25 ile sınırlanınca toplam enerji iletimi yaklaşık %0,35 olur. Kapalı duvarın da küçük bir iletimi vardır.",
      ],
      captions: [
        null,
        [
          "Gelen ses enerjisi ve kapalı duvarın binde birlik iletimi değişmez.",
          "Bu kez tam geçirgen açıklık duvar alanının en çok %0,25’ine ulaşır.",
          "Yarık alanı %0,25 ile sınırlanınca toplam enerji iletimi yaklaşık %0,35 olur. Kapalı duvarın da küçük bir iletimi vardır.",
        ],
      ],
    },
  );
  add(
    "zemin-mekanigi",
    "Drenaj yolu hangi mesafeyi kısaltır?",
    "Doygun kil tabakasının ortasındaki suyun açık bir drenaj yüzüne ulaşabileceği yolu karşılaştır.",
    [
      [
        "Sınırları belirle",
        "Kilin altı geçirimsiz ise su yalnız üst yüzeye doğru drene olabilir. En uzun drenaj yolu tabaka kalınlığıdır.",
      ],
      [
        "İkinci yüzü aç",
        "Alt yüz de drenaja açıldığında en uzak noktalar tabakanın ortasında kalır. En uzun yol yarıya iner.",
      ],
      [
        "Zaman ölçeğini oku",
        "Bir boyutlu konsolidasyon modelinde aynı konsolidasyon derecesine ulaşma süresi drenaj yolu karesiyle orantılıdır. İki yüzlü durumda süre dörtte bire iner.",
      ],
    ],
    (p, t) => {
      p.box(148, 102, 505, 151, "#624f4d", faint);
      p.box(147, 90, 507, 12, sky);
      p.box(147, 253, 507, 13, p.choice ? sky : stone);
      for (const i of seq(20)) {
        const x = 170 + (i % 10) * 50,
          y = 133 + Math.floor(i / 10) * 75,
          dest = p.choice && y > 177 ? 255 : 96,
          Y = mix(y, dest, t);
        p.line(x, y, x, Y, water, 3);
        p.dot(x, Y, 5, sky);
      }
      p.text(400, 329, p.choice ? "İki açık yüz • en uzun yol H/2" : "Bir açık yüz • en uzun yol H", 23);
    },
    {
      label: "Drenaj sınırı",
      options: ["Yalnız üst yüz", "İki yüz"],
      results: [
        "En aşağıdaki suyun çıkış yüzüne kadar kat edeceği yol bütün tabaka kalınlığıdır. En uzun drenaj yolu H olur.",
        "Su iki yüzden de çıkabilir. En uzun yol ortadan en yakın yüze H/2, aynı konsolidasyon derecesine ulaşma süresi tek yüzlü modelin dörtte biridir.",
      ],
    },
  );
  publish();
})();
