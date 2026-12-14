(() => {
  "use strict";
  const {
    book,
    tau,
    mix,
    phase,
    clip,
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
  const sinc = (x) => (Math.abs(x) < 1e-5 ? 1 : Math.sin(x) / x);
  function grating(p, x, holes) {
    p.line(x, 57, x, 333, faint, 8);
    for (const y of holes) {
      p.line(x, y - 3, x, y + 3, deep, 10);
      p.dot(x, y, 3, sun);
    }
  }
  function fronts(p, x, y, t, spacing = 46, rmax = 330) {
    p.c.save();
    p.c.beginPath();
    p.c.rect(x, 50, 740 - x, 280);
    p.c.clip();
    for (let r = (t * spacing) % spacing; r < rmax; r += spacing)
      p.arc(x, y, r, -Math.PI / 2, Math.PI / 2, sky, 1.8);
    p.c.restore();
  }
  add(
    "dalga-superpozisyonu",
    "İp düzleştiğinde hareket biter mi?",
    "Yukarıyı artı say. Üstte iki atmayı ayrı ayrı, altta aynı ipe birlikte bindiklerinde oluşan şekli görüyorsun. Ortadaki mavi noktayı ve iki yanındaki hız oklarını izle.",
    [
      ["Yönleri ayır", "A sağa, B sola gidiyor. İki tepe de 3 cm yüksekliğinde. İpin bir noktası, yanından geçen atmayla birlikte sağa ya da sola gitmez."],
      ["Ortada topla", "Mavi noktanın yüksekliğini bulmak için aynı anda onun üstündeki A ve B değerlerini topla. İki tepe çakışınca hız oklarının ne yaptığına bak."],
      ["İzi karşılaştır", "Sol tarafta artık B, sağda A var. Alttaki kesikli iz tam çakışma anını saklıyor. O anda ip en yüksek tepesini oluşturmuş, noktaları bir anlığına durmuştu."],
    ],
    (p, t) => {
      // Yarım kosinüs biçimli, sonlu genişlikli iki atma. Türevleri enine hızı verir.
      const sign = p.choice ? -1 : 1, centre = 346, r = 85;
      const u = t < .48 ? t / .96 : t > .52 ? 1 - (1 - t) / .96 : .5;
      const a = 131 + 430 * u, b = 561 - 430 * u;
      const pulse = d => Math.abs(d) < r ? (1 + Math.cos(Math.PI * d / r)) / 2 : 0;
      const speed = d => Math.abs(d) < r ? Math.sin(Math.PI * d / r) : 0;
      const A = x => pulse(x - a), B = x => sign * pulse(x - b);
      const Y = x => 285 - 36 * (A(x) + B(x));
      p.dash(centre, 19, centre, 333, faint);
      for (const [base, name, col, f, dir, at] of [[60, "A", sea, A, 1, a], [151, "B", sun, B, -1, b]]) {
        p.line(52, base, 641, base, dim);
        p.text(24, base, name, 24, col);
        p.path(seq(81).map(i => {
          const x = at + (i / 40 - 1) * r;
          return [x, base - 36 * f(x)];
        }), col, 4, col + "28");
        p.arrow(at - dir * 27, base + (f(at) > 0 ? 18 : -18), at + dir * 27, base + (f(at) > 0 ? 18 : -18), col, 3);
        p.dot(centre, base - 36 * f(centre), 6, col, deep);
        p.text(723, base, fmt(Math.round(30 * f(centre)) / 10 || 0, 1) + " cm", 24, col);
      }
      p.box(656, 245, 131, 82, deep, dim, 13);
      p.text(721, 266, "A + B", 19, faint);
      p.text(721, 302, fmt(3 * (A(centre) + B(centre))) + " cm", 26);
      p.line(47, 285, 645, 285, dim);
      if (t > .52) {
        p.c.setLineDash([5, 7]);
        p.trace(x => [x, 285 - 36 * (1 + sign) * pulse(x - centre)], centre - r, centre + r, sky, 3);
        p.c.setLineDash([]);
      }
      p.trace(x => [x, Y(x)], 46, 646, white, 4, 300);
      for (let i = -14; i <= 14; i++) {
        const x = centre + i * 20;
        const v = speed(x - a) - sign * speed(x - b);
        p.arrow(x, Y(x), x, Y(x) - v * 21, red, 2.6, 7);
        p.dot(x, Y(x), i ? 3.8 : 8, i ? white : sky, i ? null : white);
      }
      p.text(400, 376, t > .52 ? "Kesikli iz   ·   Tam örtüşme anı" : "Düşey oklar   ·   İpin o noktadaki hızı", 22, t > .52 ? sky : red);
    },
    {
      label: "İkinci atma",
      options: ["Tepe", "Çukur"],
      results: [
        "İki tepe çakıştığında ip ortada 6 cm yükseldi. O an hız okları kayboldu. Ayrılan tepelerin her biri yine 3 cm.",
        "Tam örtüşmede ip düzleşti ama merkezin iki yanında hız okları kaldı. Ardından çukur solda, tepe sağda belirdi.",
      ],
      captions: [null, [
        "Tepe sağa, çukur sola gidiyor. Çukurun derinliği 3 cm. Aşağı yöndeki yer değiştirmeyi toplama hangi işaretle katarsın?",
        "Aynı noktada birinin yükselttiği kadar öteki alçaltıyor. Ortadaki nokta ile hemen sağında ve solunda duran noktaların hızlarını karşılaştır.",
        "Çukur solda, tepe sağda. Kesikli iz tam örtüşme anındaki düz ipi gösteriyor. O sırada merkezin iki yanındaki noktalar ters yönlerde hareket ediyordu.",
      ]],
    },
  );
  add(
    "doppler-etkisi",
    "Ses halkalarının arası kapanır",
    "Sabit aralıklarla ses çıkaran hareketli bir kaynak çiz. Yayılmış bir halkanın merkezi, o sesin çıktığı yerde kalır.",
    [
      [
        "Bir iz bırak",
        "Her salım anında yeni bir cephe çizilir. Bütün cepheler ortama göre aynı hızla genişler.",
      ],
      [
        "Kaynağı yürüt",
        "Kaynak sağa ilerleyince sonraki halkanın merkezi biraz sağa kayar. Öndeki cepheler sıklaşır.",
      ],
      [
        "Gözlemciyi yerleştir",
        "Öndeki dinleyiciye daha sık, arkadakine daha seyrek cephe ulaşır. Kaynağın kendi ritmi değişmez.",
      ],
    ],
    (p, t) => {
      const time = 3 + 6 * t,
        speed = p.choice ? 0 : 25,
        cx = (n) => 214 + speed * n;
      p.c.save();
      p.c.beginPath();
      p.c.rect(48, 57, 704, 268);
      p.c.clip();
      for (let j = 0; j <= Math.floor(time); j++) {
        p.dot(cx(j), 195, (time - j) * 38, null, sky, 2);
        p.dot(cx(j), 195, 2, faint);
      }
      p.c.restore();
      p.glow(cx(time), 195, 12, sun);
      p.text(124, 343, "Arka", 21, sky);
      p.text(680, 343, "Ön", 21, sea);
    },
    {
      label: "Kaynağın hareketi",
      options: ["Sağa doğru", "Durgun"],
      results: [
        "Halkaların merkezleri sağa kayar. Kaynağın önündeki dalga cepheleri sıklaşır, arkasındakiler seyrekleşir.",
        "Halkalar aynı merkezden genişler. Ardışık cephelerin aralığı sağda ve solda aynıdır.",
      ],
    },
  );
  add(
    "duran-dalgalar",
    "Kıpırdamayan düğümler",
    "Aynı genlikte ve ters yönlerde ilerleyen iki dalga sabit uçlu telde bir titreşim deseni kurar.",
    [
      [
        "Uçları sabitle",
        "İpin uçlarında yer değiştirme sıfır olmak zorundadır. İçeride kaç yarım dalga sığdığını izle.",
      ],
      [
        "Karnı büyüt",
        "Karın noktalarında genlik en büyüktür. Komşu karınlar birbirine ters yönde hareket eder.",
      ],
      [
        "Düğümü takip et",
        "Tel bütünüyle düz görünürken de düğümlerin konumları aynıdır. Bir üst moda geçildiğinde iç düğüm sayısı artar.",
      ],
    ],
    (p, t) => {
      const n = p.choice ? 3 : 2,
        L = 584,
        x0 = 108;
      for (const sign of [-1, 1])
        p.trace((u) => [x0 + L * u, 188 + sign * 73 * Math.sin(n * Math.PI * u)], 0, 1, dim, 2);
      p.trace(
        (u) => [x0 + L * u, 188 + 73 * Math.sin(n * Math.PI * u) * Math.cos(tau * t * 1.4)],
        0,
        1,
        sea,
        5,
        140,
      );
      for (let i = 0; i <= n; i++) {
        const x = x0 + (L * i) / n;
        p.dot(x, 188, 6, sun);
        p.dash(x, 202, x, 250);
      }
      p.text(400, 310, n + " yarım dalga  ·  " + (n - 1) + " iç düğüm", 24, sun);
    },
    {
      label: "Telin modu",
      options: ["İkinci", "Üçüncü"],
      results: [
        "Tele iki yarım dalga sığar. Ortada bir iç düğüm vardır ve iki karın zıt yönlerde salınır.",
        "Üç yarım dalga oluşur. Sabit uçlar arasında iki iç düğüm ve üç karın görülür.",
      ],
    },
  );
  add(
    "elektromanyetik-dalgalar-ve-polarizasyon",
    "Bir ışık süzgecinde izdüşüm",
    "İlk süzgeçten yatay kutuplanmış ışık geliyor. Çevirdiğin ikinci süzgece çözümleyici denir. Sarı okun boyunu ve sağdaki ışık şiddetini aynı anda izle.",
    [
      [
        "Alan yönünü sabitle",
        "Girişte elektrik alan tek bir doğrultuda salınır. Uzun turkuaz ok tepe genliğini gösterir.",
      ],
      [
        "Ekseni çevir",
        "Sarı ok, elektrik alanın geçiş ekseni üzerindeki izdüşümüdür. Açı büyüdükçe okun boyu ile şiddetin aynı oranda azalıp azalmadığına bak.",
      ],
      [
        "Işığı karşılaştır",
        "Geçen şiddetin giriş şiddetine oranı, ok uzunlukları oranının karesidir. 45°’de yarı şiddet kalır. Eksenler dik olunca izdüşüm de şiddet de sıfıra iner.",
      ],
    ],
    (p, t) => {
      const a = (t * Math.PI) / (p.choice ? 4 : 2),
        cx = 278,
        cy = 205,
        L = 112,
        X = cx + L * Math.cos(a) ** 2,
        Y = cy - L * Math.cos(a) * Math.sin(a);
      p.dot(cx, cy, 132, deep, dim);
      p.line(
        cx - 132 * Math.cos(a),
        cy + 132 * Math.sin(a),
        cx + 132 * Math.cos(a),
        cy - 132 * Math.sin(a),
        faint,
        3,
      );
      p.arrow(cx, cy, cx + L, cy, sea, 4);
      p.dash(cx + L, cy, X, Y);
      p.arrow(cx, cy, X, Y, sun, 6);
      p.dot(576, 190, 49, deep, dim);
      p.glow(576, 190, 41 * Math.abs(Math.cos(a)), sun);
      p.arc(cx, cy, 48, -a, 0, sun, 2);
      p.text(278, 42, "Açı · " + fmt(180 * a / Math.PI, 0) + "°", 21);
      const amp = Math.cos(a);
      p.text(576, 67, "Genlik · %" + fmt(100 * amp, 1), 20, sea);
      p.box(488, 91, 176, 10, dim);
      p.box(488, 91, 176 * amp, 10, sea);
      p.box(488, 342, 176, 10, dim);
      p.box(488, 342, 176 * amp ** 2, 10, sun);
      p.labelPair(575, 286, "%" + fmt(100 * Math.cos(a) ** 2, 0), "Geçen şiddet", sun);
    },
    {
      label: "Çözümleyicinin son açısı",
      options: ["90°", "45°"],
      results: [
        "Dik eksene gelindiğinde ideal çözümleyiciden geçen şiddet sıfıra iner.",
        "Çözümleyici 45° konumunda durunca alan izdüşümü başlangıcın 1/√2’si, şiddet yarısıdır.",
      ],
      captions: [
        null,
        [
          "Gelen elektrik alan yatay doğrultudadır.",
          "Çözümleyiciyi başlangıçtan 45°’ye kadar döndür. Sarı ok alanın izdüşümünü gösterir.",
          "Çözümleyici 45° konumunda durunca alan izdüşümü başlangıcın 1/√2’si, şiddet yarısıdır.",
        ],
      ],
    },
  );
  add(
    "fourier-ses",
    "Üç ok, bir dalga",
    "Bir temel dönemi soldan sağa çiz. Her okun düşey katkısı altta kendi rengiyle görünüyor. Yükseklik birimi ilk okun boyu.",
    [
      ["Uç uca ekle", "Dönen okun ucu yukarı çıktığında çizgi yükseliyor. Okun boyu aynı kalırken düşey payı nasıl değişiyor?"],
      ["Çeyrek tur", "Sarı çizgi bir çeyrek dönemi işaretliyor. Bu çizgiye geri dön. Hangi oklar yukarı, hangileri aşağı bakıyor?"],
      ["İzi oku", "Dalgayı yalnız temel sesle karşılaştır. Yüksek bölgede kaç küçük tepe sayabiliyorsun?"],
    ],
    (p, t) => {
      const ns = p.choice ? [1] : [1, 3, 5];
      const contribution = (n, u) => wave(n * u) / n;
      const color = [sea, sun, red], cy = 182, X = u => 340 + 398 * u;
      const value = u => ns.reduce((s, n) => s + contribution(n, u), 0);
      const label = v => fmt(Math.abs(v) < 0.005 ? 0 : v, 2);
      let x = 175, y = cy;
      for (const [i,n] of ns.entries()) {
        const r = 83 / n, dy = contribution(n, t);
        const end = x + r * Math.cos(n * tau * t), top = y - 83 * dy;
        p.dot(x, y, r, null, dim);
        p.arrow(x, y, end, top, color[i], 3, 7);
        p.text(119 + 160 * i, 343, n + ". ok   " + label(dy), 22, color[i]);
        x = end;
        y = top;
      }
      p.line(X(0),cy,X(1),cy,dim);
      p.dash(X(0.25),78,X(0.25),285,sun);
      p.text(X(0.25),53,"¼ tur",21,sun);
      p.trace(u => [X(u), cy - 83 * value(u)], 0, t, sky, 4, 150);
      p.dash(x,y,X(t),y,faint);
      p.dot(x,y,5,white);
      p.dot(X(t),y,6,white);
      p.text(649,343,"Toplam  " + label(value(t)),23,white);
    },
    {
      label: "Harmonikler",
      options: ["1 + 3 + 5", "Yalnız temel ses"],
      results: [
        "Üçüncü ok çeyrek turda yüksekliği azalttı. Tek bir yuvarlak tepenin yerinde üç çıkıntı belirdi. Toplam, kare dalganın üst kenarına benziyor.",
        "Bir çeyrek turda tek okun yüksekliği 1 oldu. Düzgün sinüs eğrisi bir dönemde tek bir tepe ve tek bir çukur çizdi.",
      ],
    },
  );
  add(
    "ses-sentezleyici",
    "Sesin ilk 80 milisaniyesi",
    "Sarı çizgi iki denemede de 80 ms’yi gösteriyor. Dalgayı izleyebilmen için bir saniyede 16 çevrim gösteriyoruz.",
    [
      ["Başlangıç", "Sarı çizgide zarfın yüksekliğini karşılaştır. Aynı anda taşıyıcı kaç kez sıfırdan geçti?"],
      ["Tuş basılı", "İki zarf da tepeye ulaştıktan sonra 160 ms boyunca azalıyor. Yükseliş uzayınca düz kalan bölüm ne kadar kısalıyor?"],
      ["Bırakma", "Tuş 700 ms’de bırakılıyor. Zarf sıfıra inerken dalganın yüksekliğini ve sıfır geçişlerinin aralığını ayrı ayrı izle."],
    ],
    (p, t) => {
      const attack = p.choice ? 320 : 80, ms = 1000 * t;
      const env = u => u < attack ? u / attack :
        u < attack + 160 ? 1 - 0.4 * (u - attack) / 160 :
        u < 700 ? 0.6 : 0.6 * (1000 - u) / 300;
      const x = u => 75 + 0.65 * u;
      p.text(205,49,"Tepe  " + attack + " ms",22,sea);
      p.text(572,49,"Kazanç  " + fmt(env(ms), 2),22,white);
      p.line(x(0),196,x(1000),196,dim);
      for (const u of [80,700]) {
        p.dash(x(u),85,x(u),304,u === 80 ? sun : faint);
        p.text(x(u),332,u === 80 ? "80 ms" : "Bırakma  ·  700 ms",21,u === 80 ? sun : faint);
      }
      for (const sign of [-1,1]) {
        const point = u => [x(u), 196 + sign * 99 * env(u)];
        p.path([0, attack, attack + 160, 700, 1000].map(point),faint,2);
        p.dot(...point(80),5,sun);
        p.dot(...point(ms),5,sea);
      }
      p.trace(u => [x(u), 196 - 99 * env(u) * wave(16 * u / 1000)], 0, ms, sea, 3, 440);
      p.line(x(ms),90,x(ms),302,white,2);
      p.text(324,369,fmt(ms,0) + " ms",21);
    },
    {
      label: "Başlangıç",
      options: ["Keskin", "Yumuşak"],
      results: [
        "80 ms’de kazanç 1 oldu. Dalga hızla büyüdü ve tuş bırakılmadan önce 460 ms boyunca zarfın düz bölümünde kaldı.",
        "80 ms’de kazanç 0,25’ti. Tepeye 320 ms’de ulaşıldı. Zarf 220 ms düz kaldı. Taşıyıcının sıfır geçişleri aynı yerlerde.",
      ],
    },
  );
  add(
    "klasik-girisim",
    "İki kaynaktan bir ışık izi",
    "Beyaz noktayı ekranın ortasından ilk karanlık saçağa kadar izle. İki renkli yolun uzunlukları arasındaki farkı dalga boyu cinsinden oku.",
    [
      [
        "Ortadaki nokta",
        "Eş fazlı iki kaynağın ekran ortasına yolları eşittir. İki dalga orada birlikte güçlenir.",
      ],
      [
        "Ekranı tara",
        "Merkezden uzaklaşırken yollardan biri kısalır, öteki uzar. Fark yarım dalga boyuna ulaştığında bir dalganın tepesi ötekinin çukuruyla buluşur. İlk karanlık saçak buradadır.",
      ],
      [
        "Saçakları oku",
        "Diğer koşulu seç. Kaynaklar daha yakınsa aynı yol farkına ulaşmak için ekranda ne kadar ilerlemek gerekiyor? İki beyaz çizginin yerini karşılaştır.",
      ],
    ],
    (p, t) => {
      const x = 169,
        ys = p.choice ? [171, 213] : [151, 232],
        X = 662,
        center = (ys[0] + ys[1]) / 2,
        Y = center - 116 * Math.sin(Math.PI * t * 1.5),
        lambda = 17;
      const pathDiff = y => Math.abs(Math.hypot(X - x, y - ys[0]) - Math.hypot(X - x, y - ys[1]));
      const I = y => Math.cos(Math.PI * pathDiff(y) / lambda) ** 2;
      const half = lambda / 2;
      const dark = half / 2 * Math.sqrt(1 + 4 * (X - x) ** 2 / ((ys[1] - ys[0]) ** 2 - half ** 2));
      grating(p, x, ys);
      for (const y of ys) {
        fronts(p, x, y, 2 * t, lambda, 210);
        p.line(x, y, X, Y, y === ys[0] ? sea : sun, 2);
      }
      for (let y = 54; y < 332; y += 2) {
        const k = I(y);
        p.box(
          X + 8,
          y,
          26,
          2,
          `rgb(${35 + Math.round(208 * k)} ${51 + Math.round(157 * k)} ${58 + Math.round(43 * k)})`,
          null,
          0,
        );
      }
      p.dot(X, Y, 7, white);
      for (const sign of [-1, 1]) {
        const y = center + sign * dark;
        p.line(X + 36, y, X + 57, y, white, 3);
      }
      p.text(400, 33, "İlk karanlık saçaklar · yol farkı ½ λ", 20, white);
      p.text(228, 358, "Yol farkı · " + fmt(pathDiff(Y) / lambda, 2) + " λ", 22, sea);
      p.text(558, 358, "Bağıl şiddet · " + fmt(I(Y), 2), 22, sun);
    },
    {
      label: "Kaynakların birbirine uzaklığı",
      options: ["81 çizim birimi", "Daha yakın, 42 birim"],
      results: [
        "Daha ayrık kaynakların aydınlık saçakları ekranda daha sık tekrarlanır.",
        "Kaynaklar yaklaşınca aynı ekran uzaklığında ardışık aydınlık saçakların arası büyür.",
      ],
    },
  );
  add(
    "kirinim-izgarasi",
    "Çok sayıda yarık bir yön seçer",
    "Ardışık yarıklardan bir gözlem yönüne giden ışığın fazlarını, uç uca eklenen küçük oklarla izle.",
    [
      [
        "Diziyi tanı",
        "Yarıklar eşit aralıklıdır. Uzak alanda komşu yarıklardan gelen ışınların yol farkı aynıdır.",
      ],
      [
        "Fazları ekle",
        "Sağdaki zincirde her ok bir yarığın katkısıdır. Eğik yönde komşu oklar arasında sabit bir açı oluşur.",
      ],
      [
        "Ana maksimumu bul",
        "Oklar yeniden aynı yönde olduğunda toplam uzundur. Kapalı bir çokgen yaptıklarında katkılar birbirini söndürür.",
      ],
    ],
    (p, t) => {
      const N = p.choice ? 3 : 6,
        delta = tau * t;
      grating(
        p,
        174,
        seq(N).map((i) => 104 + (183 * i) / (N - 1)),
      );
      for (let i = 0; i < N; i++) {
        const y = 104 + (183 * i) / (N - 1);
        p.arrow(180, y, 330, y - 65 * t, sky, 2, 7);
      }
      let x = 452,
        y = 212;
      const X = x,
        Y = y;
      for (let i = 0; i < N; i++) {
        const a = i * delta,
          x2 = x + 34 * Math.cos(a),
          y2 = y - 34 * Math.sin(a);
        p.arrow(x, y, x2, y2, i % 2 ? sea : sun, 3, 7);
        x = x2;
        y = y2;
      }
      p.dash(X, Y + 9, x, y + 9, white);
      p.text(523, 303, "Faz farkı " + fmt(360 * t, 0) + "°", 21, white);
    },
    {
      label: "Yarık sayısı",
      options: ["Altı", "Üç"],
      results: [
        "Faz farkı ilk kez 60° olduğunda altı eş ok kapalı bir altıgen oluşturur. Bir tam devirde yan yana dizilip altı ok boyu uzanırlar.",
        "Üç ok ilk kez 120° faz farkında kapalı bir üçgen oluşturur. 360°’de aynı yöne dönüp üç ok boyu uzanırlar.",
      ],
    },
  );
  add(
    "kirinim-ve-cozunurluk",
    "İki yıldızın izleri ne zaman ayrılır?",
    "Her denemede iki kaynağın aralığı sabit kalıyor. Açıklık büyürken sağdaki şeritte görülen ışığı, hemen altındaki turkuaz şiddet eğrisiyle karşılaştır.",
    [
      [
        "İki kaynağı ayır",
        "Soldaki iki nokta gökteki kaynakları temsil eder. Sağda her birinin görüntüsü sonlu genişliktedir.",
      ],
      ["Açıklığı büyüt", "Gösterimde açıklık büyüdükçe kırınım lekeleri daralır. İki merkez sabit kalır."],
      [
        "Ortadaki çukuru gör",
        "İki tepe arasında çukur oluşup oluşmadığını ortadaki beyaz noktadan izle. Bu örnek, iki nokta kaynağın tek boyutlu kırınım kesitlerini toplar.",
      ],
    ],
    (p, t) => {
      const gap = 30 + 82 * t, w = 44 / (gap / 30);
      const center = 522, distance = p.choice ? 30 : 69;
      const left = center - distance / 2, right = center + distance / 2;
      const light = (x, position) => sinc((x - position) / w) ** 2;
      const total = x => light(x, left) + light(x, right);
      p.glow(99, 196 - distance / 2, 8, sun);
      p.glow(99, 196 + distance / 2, 8, sky);
      p.line(205, 74, 205, 196 - gap / 2, faint, 7);
      p.line(205, 196 + gap / 2, 205, 318, faint, 7);
      p.arrow(235, 197, 307, 197, faint);
      p.text(155, 44, "Açıklık × " + fmt(gap / 30, 1), 19);
      p.text(center, 44, "Işık şeridi", 20);
      for (let x = 340; x <= 705; x += 2) {
        const k = Math.min(1, total(x) / 2);
        p.box(x, 77, 2, 57, "rgb(" + Math.round(19 + 236 * k) + " " + Math.round(40 + 214 * k) + " " + Math.round(54 + 200 * k) + ")", null, 0);
      }
      for (const [position, color] of [[left, sun], [right, sky]]) {
        p.line(position, 63, position, 75, color, 3);
        p.trace(x => [x, 309 - 65 * light(x, position)], 340, 705, color, 1.5, 180);
      }
      p.trace(x => [x, 309 - 65 * total(x)], 340, 705, sea, 3, 180);
      p.dash(center, 137, center, 309 - 65 * total(center), faint);
      p.dot(center, 309 - 65 * total(center), 5, white);
      p.text(527, 343, "Birleşik şiddet kesiti", 19, faint);
    },
    {
      label: "İki kaynağın açısal ayrımı",
      options: ["Daha geniş", "Daha yakın"],
      captions: [
        null,
        [
          "İki yıldızın açısal aralığı bu kez daha küçük. Bu deneme boyunca o da sabit kalır.",
          "Aynı açıklığı büyütürken sağdaki toplam parlaklıkta bir çukurun ortaya çıkıp çıkmadığını izle.",
          "Yaklaştırılmış iki kaynakta aynı açıklık daha fazla örtüşme verir. İki tepenin ayrılması daha büyük açıklık gerektirir.",
        ],
      ],
      results: [
        "Açıklık büyüdükçe geniş aralıklı kaynakların iki görüntüsü daha erken ayrışır.",
        "Yaklaştırılmış iki kaynakta aynı açıklık daha fazla örtüşme verir. İki tepenin ayrılması daha büyük açıklık gerektirir.",
      ],
    },
  );
  add(
    "mercek-isinlari",
    "Işınların yeniden buluştuğu yer",
    "İnce yakınsak merceğin önündeki cismi odak dışından yaklaştır. İki özel ışının kesiştiği yer görüntüyü verir.",
    [
      [
        "Paralel ışını kur",
        "Cismin ucundan ana eksene paralel giden ışın, mercekten sonra sağ odağa yönelir.",
      ],
      [
        "Merkez ışınını ekle",
        "Optik merkezden geçen ışın ince mercek yaklaşımında yoluna doğrultu değiştirmeden devam eder.",
      ],
      [
        "Görüntüyü taşı",
        "Cisim odak ile iki odak uzaklığı arasına geldiğinde sağdaki gerçek görüntü ters ve büyüktür.",
      ],
    ],
    (p, t) => {
      const cx = 373,
        cy = 192,
        f = p.choice ? 65 : 91,
        u = 237 - 91 * t,
        v = (f * u) / (u - f),
        x = cx - u,
        X = cx + v,
        h = 53,
        H = (h * v) / u;
      p.line(53, cy, 747, cy, dim);
      p.ellipse(cx, cy, 13, 107, "#28536b", sky);
      for (const d of [-f, f]) {
        p.dot(cx + d, cy, 4, sun);
        p.text(cx + d, cy + 25, "F", 17, sun);
      }
      p.arrow(x, cy, x, cy - h, sea, 5);
      p.line(x, cy - h, cx, cy - h, sea, 2);
      p.line(cx, cy - h, X, cy + H, sea, 2);
      p.line(x, cy - h, X, cy + H, sun, 2);
      p.arrow(X, cy, X, cy + H, red, 5);
      p.text(x, 321, "Cisim", 21, sea);
      p.text(X, 321, "Görüntü", 21, red);
    },
    {
      label: "Toplayıcı merceğin odağı",
      options: ["91 çizim birimi", "65 çizim birimi"],
      results: [
        "Daha uzun odaklı bu mercekte görüntü aynı cisim konumunda daha uzakta ve daha büyük oluşur.",
        "Kısa odaklı mercekte ışınlar daha erken buluşur. Aynı cisim konumunda ters görüntünün boyu küçülür.",
      ],
    },
  );
  add(
    "optik-yansima-kirilma",
    "Saydam ortama geçen ışığın yönü",
    "Havadan saydam bir ortama gelen ışınla birlikte ilerle. Hem geliş hem kırılma açısını yüzeyin normalinden ölç.",
    [
      ["Bir normal çiz", "Kesikli doğru yüzeye diktir. Geliş açısı ışın ile bu doğru arasındadır."],
      ["Sınırda yollar ayrılır", "Bir bölüm yansır. İndisi daha yüksek ortama geçen ışın normale yaklaşır."],
      [
        "Açıları karşılaştır",
        "Geliş açısını artırdığında kırılma açısı da büyür. Alt ortamın kırılma indisi daha büyük olduğu sürece kırılma açısı daha küçüktür.",
      ],
    ],
    (p, t) => {
      const cx = 395,
        cy = 192,
        a = 0.19 + 0.89 * t,
        b = Math.asin(Math.sin(a) / (p.choice ? 1.5 : 1.33)),
        r = 145;
      p.box(57, cy, 686, 138, p.choice ? stone : water, null, 0);
      p.line(57, cy, 743, cy, sea, 3);
      p.dash(cx, 48, cx, 331, white);
      p.arrow(cx - r * Math.sin(a), cy - r * Math.cos(a), cx, cy, sun, 4);
      p.arrow(cx, cy, cx + r * Math.sin(a), cy - r * Math.cos(a), faint, 2);
      p.arrow(cx, cy, cx + r * Math.sin(b), cy + r * Math.cos(b), sky, 4);
      p.text(131, 110, "Hava", 23, sun);
      p.text(130, 270, p.choice ? "Cam" : "Su", 23, sky);
      p.text(590, 285, fmt((b * 360) / tau, 0) + "°", 22, white);
    },
    {
      label: "Alt saydam ortamın kırılma indisi",
      options: ["Su, 1,33", "Cam modeli, 1,50"],
      results: [
        "Havadan suya giren ışın normale yaklaşır.",
        "İndisi 1,50 olan cam modelinde aynı geliş açısında kırılma açısı sudakinden daha küçüktür.",
      ],
    },
  );
  add(
    "renk-teorisi",
    "Işıklar üst üste düşerken",
    "Işık lekeleri merkeze doğru ilerlerken ortak bölgeleri büyür. Sağdaki küçük örnek, küçük halkayla işaretlenen noktaya ulaşan ışığı gösterir.",
    [
      ["Ayrı demetler", "Koyu ekrandaki her kaynak yalnız bir renk kanalı taşır."],
      [
        "İkişerli kesişim",
        "Kırmızı ve yeşil kanallar birlikte sarı, yeşil ve mavi birlikte camgöbeği, kırmızı ve mavi birlikte macenta oluşturur.",
      ],
      [
        "Merkezin rengini bul",
        "Üç kanal eşit ve tam etkin olduğunda ortak bölge beyaza yaklaşır. Bu sahne ışığın toplamsal renk modelidir.",
      ],
    ],
    (p, t) => {
      const d = 108 - 72 * t;
      p.box(108, 4, 414, 336, "#000000", null, 14);
      p.c.save();
      p.c.globalCompositeOperation = "lighter";
      for (const [i, col] of ["#ff0000", "#00ff00", "#0000ff"].entries()) {
        const a = (tau * i) / 3 - Math.PI / 2;
        if (p.choice && i === 2) continue;
        p.dot(315 + d * Math.cos(a), 198 + d * Math.sin(a), 83, col);
      }
      p.c.restore();
      const sample = d <= 83 ? (p.choice ? "#ffff00" : "#ffffff") : "#000000";
      p.dot(315, 198, 6, null, faint, 1);
      p.text(635, 129, "Merkez", 20);
      p.box(585, 154, 100, 100, sample, faint, 12);
      p.text(635, 284, d > 83 ? "Işık yok" : p.choice ? "Sarı" : "Beyaz", 20);
      p.text(400, 357, p.choice ? "Kırmızı + yeşil" : "RGB ışık karışımı", 21, faint);
    },
    {
      label: "Etkin ışıklar",
      options: ["Kırmızı, yeşil, mavi", "Kırmızı ve yeşil"],
      results: [
        "Üç ışığın ortak aydınlattığı bölge beyaza yaklaşır.",
        "Mavi kaynak kapalıyken kırmızı ve yeşilin çakıştığı yerde sarı oluşur.",
      ],
      captions: [
        null,
        [
          "İki etkin kaynağın başlangıç lekelerini bul. Üçüncü kaynak kapalıdır.",
          "Işık lekeleri yaklaşırken kırmızıyla yeşilin kesişim alanını izle.",
          "Mavi kaynak kapalıyken kırmızı ve yeşilin çakıştığı yerde sarı oluşur.",
        ],
      ],
    },
  );
  add(
    "sicim-teorisi",
    "Bir boyut uzaktan kaybolur",
    "Silindirin çevresinde dolanan izi uzaktan ve yakından karşılaştır. Bu geometrik benzetme ek boyut fikrini örnekler.",
    [
      [
        "Silindiri izle",
        "Bir nokta tüp boyunca ilerlerken çevresinde de dolaşabilir. Bu iki hareket farklı yönlerdedir.",
      ],
      ["Ölçeği küçült", "Tüpün çevresi görüntü ölçeğine göre küçülür. Dolanan yol eksene yakın görünür."],
      [
        "Modelin sınırı",
        "İnce tüp büyük ölçekte çizgi gibi algılanır. Bu çizim doğada ek boyut bulunduğuna ilişkin bir gözlem değildir.",
      ],
    ],
    (p, t) => {
      const r = 76 - 69 * t;
      for (const s of [-1, 1]) p.line(132, 196 + s * r, 662, 196 + s * r, dim, 3);
      p.ellipse(132, 196, r * 0.35, r, deep, sky);
      p.ellipse(662, 196, r * 0.35, r, null, sky);
      p.trace(
        (u) => [
          132 + 530 * u + Math.cos(tau * (p.choice ? 1 : 5) * u) * r * 0.35,
          196 + r * Math.sin(tau * (p.choice ? 1 : 5) * u),
        ],
        0,
        1,
        sea,
        3,
        240,
      );
      p.dot(
        132 + 530 * t + Math.cos(tau * (p.choice ? 1 : 5) * t) * r * 0.35,
        196 + r * Math.sin(tau * (p.choice ? 1 : 5) * t),
        7,
        sun,
      );
      p.text(401, 318, "Tüp boyunca yol  ·  Çevresinde dolanma", 21, faint);
    },
    {
      label: "Tüp çevresindeki dolanım",
      options: ["Beş tam tur", "Bir tam tur"],
      results: [
        "Aynı uçlar arasındaki yol tüp çevresine beş kez dolanır.",
        "Bir tur seçildiğinde yol aynı iki ucu bağlar ama çevreyi yalnız bir kez dolaşır. Tüp daraldıkça bu ayrım uzaktan güç görülür.",
      ],
    },
  );
  publish();
})();
