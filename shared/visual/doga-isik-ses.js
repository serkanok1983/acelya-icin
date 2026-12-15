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
    "Aynı siren, iki ayrı kayıt",
    "Yolun iki ucuna birer mikrofon koyduk. Kaynak saniyede dört tepe yayıyor. Altı tepe aralığı boyunca iki kaydı da açık tut. Her mikrofonun altında kaç çizgi birikecek?",
    [
      ["Saatleri başlat", "İlk anda iki mikrofona da bir tepe ulaşıyor. Saymaya hemen ardından başla. Sarı nokta sağa, ses hızının yarısıyla gidiyor. Küçük noktalar, önceki tepelerin çıktığı yerleri gösteriyor."],
      ["Yarıda dur", "Süre 0,75 saniyeye geldiğinde iki kayıttaki çizgileri say. Sağdaki iki çizgi arasına bir boşluk birimi dersen soldaki boşluk kaç birim?"],
      ["Sesin izini oku", "Kaynak 1,5 saniyede altı dönem geçirdi. Sağda on iki, solda dört tepe kaydettin. Bir tepenin merkezi, kaynak ilerledikten sonra bile yayıldığı yerde kaldı."],
    ],
    (p, t) => {
      // Zaman birimi kaynağın dönemi. Başlangıçta iki yanda da tam bir tepe var.
      // Kayıt (0, 6T] aralığını kapsar. Kaynak, sayaçlar açılmadan önce de çalışır.
      const elapsed = 6 * t, mach = p.choice ? 0 : .5;
      const centre = n => 400 + 52 * mach * n, y = 147;
      p.text(400, 26, fmt(elapsed / 4, 3) + " s", 25);
      p.c.save();
      p.c.beginPath();
      p.c.rect(19, 49, 762, 195);
      p.c.clip();
      p.line(19, y, 781, y, dim);
      for (let j = -12; j <= elapsed; j++) {
        const r = 52 * (elapsed - j);
        p.dot(centre(j), y, r, null, j % 4 === 0 ? white : sky + "a0", j % 4 === 0 ? 3 : 2);
        if (centre(j) >= 88) p.dot(centre(j), y, 3, faint);
      }
      p.c.restore();
      const sx = centre(elapsed);
      p.glow(sx, y, 18, sun);
      if (mach) p.arrow(sx - 26, y - 34, sx + 26, y - 34, sun, 4);
      for (const sign of [-1, 1]) {
        const step = 1 - sign * mach, count = Math.floor(elapsed / step + 1e-9);
        const x = 400 + 312 * sign, col = sign < 0 ? sea : red;
        const age = Math.max(0, elapsed - count * step);
        p.text(x, 26, sign < 0 ? "Sol" : "Sağ", 23, col);
        p.box(x - 11, y - 23, 22, 39, deep, col, 11);
        for (let dy = -13; dy <= 3; dy += 8) p.line(x - 6, y + dy, x + 6, y + dy, col);
        p.arc(x, y + 7, 18, 0, Math.PI, col, 4);
        p.line(x, y + 25, x, y + 43, col, 4);
        p.line(x - 13, y + 43, x + 13, y + 43, col, 4);
        if (age < .2) p.glow(x, y, 21 * (1 - age / .2), col);
        const start = sign < 0 ? 35 : 425, X = u => start + 55 * u;
        p.line(start, 298, X(6), 298, dim, 3);
        for (const u of [0, 3, 6]) p.dash(X(u), 257, X(u), 333, faint);
        p.line(start, 298, X(elapsed), 298, col, 3);
        for (let j = 1; j <= count; j++) {
          const at = X(j * step);
          p.path([[at - 8, 298], [at - 3, 298], [at, 268], [at + 3, 315], [at + 8, 298]], col, 3);
        }
        p.dot(X(elapsed), 298, 5, white);
        p.text(X(3), 365, count + " tepe", 26, col);
      }
    },
    {
      label: "Kaynağın hareketi",
      options: ["Sağa doğru", "Durgun"],
      results: [
        "Sağda 12 tepe, solda 4 tepe saydın. İki sayıyı da 1,5 saniyeye böldüğünde sağda 8 Hz, solda yaklaşık 2,67 Hz bulursun. Kaynak hâlâ 4 Hz ile titreşiyor.",
        "İki mikrofona da 1,5 saniyede altışar tepe ulaştı. Ardışık tepeler arasındaki 0,25 saniyelik boşluk iki kayıtta da aynı. İkisi de 4 Hz ölçüyor.",
      ],
      captions: [null, [
        "Kaynak ortada duruyor. Sayacı açmadan önce de çalışıyordu. İlk karedeki ortak tepenin ardından iki mikrofonun ne zaman yeniden ışıldadığına bak.",
        "Süre 0,75 saniyeye geldiğinde soldaki bir çizgiyi sağdakiyle eşleştir. İki kaydı üst üste koysaydın hangi çizgiler örtüşürdü?",
        "Çemberlerin merkezi sabit kaldı. İki mikrofon da aynı anda altıncı tepeyi kaydetti. Kaynakla aralarındaki uzaklık ilk tepeden son tepeye kadar hiç değişmedi.",
      ]],
    },
  );
  add(
    "duran-dalgalar",
    "Tel dümdüzken hangi noktalar hareket ediyor?",
    "Aynı telin iki titreşim biçimini ağır çekimde izle. Telin ortasına kütlesini ihmal ettiğimiz turkuaz bir boncuk takılı. Altındaki çizim, boncuğun zamanla nasıl yükselip alçaldığını kaydediyor.",
    [
      ["Ortayı işaretle", "Telin iki ucu sabit. Uçlardan başka nerede iki soluk eğri kesişiyor? Boncuğun yerini bu kesişmeyle karşılaştır."],
      ["Tel düzleşince", "Pembe oklar, noktaların o andaki hızlarını gösteriyor. Tel düzleşirken ortadaki boncuğun iki yanına bak. Komşu bölümler hangi yönlere gidiyor?"],
      ["Kaydı çöz", "Telin iki karnı iki tam salınım yaptı. Orta noktadaki boncuğun kaydıysa baştan sona dümdüz. Tek bir ölçümle telin sessiz olduğuna karar verir miydin?"],
    ],
    (p, t) => {
      // İki kipte de aynı telin temel periyodu T₁ boyunca ölçüm yap.
      const n = p.choice ? 3 : 2, a = tau * n * t, x = u => 56 + 688 * u;
      const shape = u => Math.sin(Math.PI * n * u);
      const y = u => 137 - 76 * shape(u) * Math.cos(a);
      p.text(55, 25, "Telin biçimi", 22, white, "left");
      p.text(745, 25, "Süre  " + fmt(40 * t) + " ms", 22, white, "right");
      p.line(x(0), 137, x(1), 137, dim);
      for (const s of [-1, 1])
        p.trace(u => [x(u), 137 + s * 76 * shape(u)], 0, 1, dim, 2, 144);
      for (const u of [0, 1]) {
        p.box(x(u) - 8, 93, 16, 88, stone, faint, 5);
        for (const k of [-1, 0, 1]) p.line(x(u) - 7, 145 + 23 * k, x(u) + 7, 131 + 23 * k, faint);
      }
      for (let i = 0; i < n; i++) {
        const c = i % 2 ? sky : sun;
        p.trace(u => [x(u), y(u)], i / n, (i + 1) / n, c, 5, 60);
        const u = (i + .5) / n;
        p.line(x(u), 224, x(u), 235, c, 4);
        for (const pos of [.25, .5, .75]) {
          const q = (i + pos) / n;
          p.arrow(x(q), y(q), x(q), y(q) + 49 * shape(q) * Math.sin(a), red, 3, 10);
          p.dot(x(q), y(q), 4, white);
        }
      }
      for (let i = 0; i <= n; i++) p.dot(x(i / n), 137, 8, deep, white, 3);
      p.dot(x(.5), y(.5), 10, sea, deep, 2);
      p.line(28, 248, 772, 248, dim);
      p.text(42, 288, "Orta nokta", 22, sea, "left");
      p.text(42, 325, "Zaman →", 21, faint, "left");
      const X = u => 207 + u * 537, Y = u => 307 - 41 * shape(.5) * Math.cos(tau * n * u);
      for (const k of [0, .25, .5, .75, 1]) {
        p.dash(X(k), 262, X(k), 352);
        p.text(X(k), 375, fmt(40 * k) + " ms", 20, faint);
      }
      p.line(X(0), 307, X(1), 307, dim);
      p.trace(u => [X(u), Y(u)], 0, t, sea, 4, 150);
      p.dot(X(t), Y(t), 7, sea, white);
    },
    {
      label: "Telin modu",
      options: ["İkinci", "Üçüncü"],
      results: [
        "İki karın arasında tek iç düğüm var. Ortadaki boncuk o düğümde olduğu için 40 ms boyunca yerinden kıpırdamadı. İki yanındaki noktalar ise zıt yönlerde salındı.",
        "Üç karın ve iki iç düğüm saydın. Ortadaki boncuk bir karında. 40 ms içinde üç salınım yaptı. Hareket kaydında üç tam çevrim görebilirsin.",
      ],
      captions: [null, [
        "Beyaz halkalardan ikisi uçların arasında. Turkuaz boncuk tam ortada. Tel ilk kez düzleşirken hangi işaretler hız kazanıyor?",
        "Alttaki kayıtta boncuğun en yukarıda olduğu anları bul. Tam o anda iki yanındaki karınların konumunu kontrol et.",
        "Boncuk üç kez aşağıdan yukarı çıkıp geri döndü. İlk ve son kare aynı görünüyor. Arada kaç kez düz bir tel gördüğünü alttaki kayıttan sayabilirsin.",
      ]],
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
    "Işık hangi yönde söner?",
    "Her yarıktan bir dalga geliyor. Dalgaları birer okla gösterip uç uca ekledik. Ortadaki zincirin sonu başına değdiği an, sağdaki ışık izinde ne görüyorsun?",
    [
      ["İki açıyı ayır", "Soldaki ışınların doğrultusu gözlem yönünü gösteriyor. Ortadaki iki komşu okun arasındaki açıysa dalgaların faz farkı. İkisi aynı hızla mı artıyor?"],
      ["Zinciri izle", "Halka ilk okun dibini, ışıklı nokta son okun ucunu gösteriyor. Nokta halkaya her döndüğünde sağdaki eğri üzerinde bir sıfır bul."],
      ["Karanlıkları say", "İki parlak tepe arasında beş karanlık yön sayabilirsin. İlk buluşmada altıgen çizdin. Son buluşmadan sonra oklar yeniden aynı yöne döndü."],
    ],
    (p, t) => {
      // İdeal dar yarıklar, d = 2λ. İlk iki kapanışı yavaş göster.
      const n = p.choice ? 3 : 6, u = t < .5 ? t * 2 / 3 : (4 * t - 1) / 3;
      const delta = tau * u, theta = Math.asin(u / 2);
      const I = v => (sinc(Math.PI * n * v) / sinc(Math.PI * v)) ** 2;
      const light = v => clip(I(Math.min(v, 1 - v)));
      const color = i => [sun, sky, sea, red, pink, white][i];
      p.text(114, 32, "Yön  " + fmt(theta * 360 / tau) + "°", 22);
      p.text(366, 32, "Faz farkı  " + fmt(360 * u) + "°", 22, sun);
      p.text(651, 32, "Şiddet  %" + fmt(100 * light(u)), 22, sea);
      const holes = seq(n).map(i => 190 + (i - (n - 1) / 2) * 27);
      grating(p, 51, holes);
      for (const [i, y] of holes.entries()) {
        p.dot(51, y, 4, color(i));
        p.arrow(57, y, 204, y - 147 * Math.tan(theta), color(i), 2.7);
        p.line(18, y, 47, y, faint);
      }
      // Ortak bir fazı çıkararak bileşkeyi yatay tut. Uzunluk ve şiddet değişmez.
      const points = [[0, 0]];
      for (let i = 0; i < n; i++) {
        const a = (i - (n - 1) / 2) * delta;
        const [x, y] = points[i];
        points.push([x + 40 * Math.cos(a), y - 40 * Math.sin(a)]);
      }
      const xs = points.map(v => v[0]), ys = points.map(v => v[1]);
      const X = 365 - (Math.max(...xs) + Math.min(...xs)) / 2;
      const Y = 193 - (Math.max(...ys) + Math.min(...ys)) / 2;
      for (let i = 0; i < n; i++) {
        const [x, y] = points[i], [xx, yy] = points[i + 1];
        p.arrow(X + x, Y + y, X + xx, Y + yy, color(i), 3.5, 10);
      }
      if (Math.abs(xs[n]) < 39 * n) p.dash(X, Y, X + xs[n], Y, white);
      p.dot(X, Y, 11, null, white, 2.5);
      p.glow(X + xs[n], Y, 9, sun);
      p.text(365, 298, "Uçlar arası", 20, faint);
      p.text(365, 332, fmt(Math.abs(xs[n]) / 40, 2) + " ok boyu", 22);
      const at = v => 529 + 238 * v;
      for (let i = 0; i <= 118; i++) {
        const k = light(i / 118);
        p.box(529 + 2 * i, 77, 2, 36, "rgb(" + [14 + 198 * k, 26 + 226 * k, 37 + 191 * k].map(Math.round).join(",") + ")", null, 0);
      }
      p.line(at(0), 282, at(1), 282, dim);
      const point = v => [at(v), 282 - 133 * light(v)];
      p.trace(point, 0, 1, sea, 3, 240);
      for (let i = 1; i < n; i++) p.dot(at(i / n), 282, 4, white);
      p.line(at(u), 65, at(u), 296, sun, 2);
      p.dot(...point(u), 7, sun, deep);
      for (let k = 0; k < 3; k++) p.text(at(k / 2), 320, (k * 180) + "°", 20, faint);
      p.text(648, 364, "Faz farkı →", 21, sun);
    },
    {
      label: "Yarık sayısı",
      options: ["Altı", "Üç"],
      results: [
        "İlk karanlıkta komşu okların faz farkı 60° oldu. Altı eş ok bir altıgen çizdi. 360°’ye kadar toplam beş kez karanlık gördün. Son karede altı okun tümü aynı yöne bakıyor.",
        "Üç eş ok ilk kez 120°’de üçgeni kapattı. İkinci karanlık 240°’de oluştu. 360°’de üç ok tekrar aynı hizaya geldi ve şiddet yeniden zirveye çıktı.",
      ],
      captions: [null, [
        "Yarık sayısını üçe indirdin. Faz farkı 60° olduğunda son okun ucuna bak. Altı yarıktaki gibi burada da karanlık görüyor musun?",
        "Üç ok bir üçgen çizdiğinde şeritteki sarı işaretin yerine bak. Gözlem yönünü ve oklar arasındaki faz farkını ayrı ayrı oku.",
        "İki karanlık çizginin arasında küçük bir tepe kaldı. Bu defa ışığı söndürmek için neden altı yarıktaki faz farkının iki katı gerekti?",
      ]],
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
        "Beyaz nokta iki tepenin arasında kaldı mı? Bu çizimde tek yarıktan gelen iki bağımsız kaynağın şiddetlerini topluyoruz. Dairesel ayna için ayrı bir ölçüt kullanacağız.",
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
      p.dash(50, 196 - distance / 2, 84, 196 - distance / 2, sun);
      p.dash(50, 196 + distance / 2, 84, 196 + distance / 2, sky);
      p.line(52, 196 - distance / 2, 52, 196 + distance / 2, white);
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
      const valley = total(center) < total(center + 1);
      p.text(160, 349, p.choice ? "Yakın çift" : "Geniş aralıklı çift", 22, faint);
      p.text(center, 349, valley ? "İki tepe arasında çukur" : "Merkezde tek tepe", 23, sea);
    },
    {
      label: "İki kaynağın açısal ayrımı",
      options: ["Daha geniş", "Daha yakın"],
      captions: [
        null,
        [
          "İki yıldızın açısal aralığı bu kez daha küçük. Bu deneme boyunca o da sabit kalır.",
          "Aynı açıklığı büyütürken sağdaki toplam parlaklıkta bir çukurun ortaya çıkıp çıkmadığını izle.",
          "İki ince eğrinin tepeleri ayrı. Turkuaz toplam eğrisi ortada hâlâ tek tepe yapıyor. Bu açıklıkta yakın çifti ayırmak zor.",
        ],
      ],
      results: [
        "Açıklık büyüdükçe geniş aralıklı kaynakların iki görüntüsü daha erken ayrışır.",
        "Son karede bile ortada çukur oluşmadı. Aynı açıklık geniş aralıklı çifti ayırırken yakın çiftin toplam ışığı tek bir merkezî tepe verdi.",
      ],
    },
  );
  add(
    "mercek-isinlari",
    "Feneri yaklaştır, perdeyi nereye taşırsın?",
    "Merceğin solunda ışıklı bir fener, sağında hareketli bir perde var. Fenerin tepesinden çıkan üç ışının kesişimini izle. Net görüntü hangi anda fener kadar büyük oluyor?",
    [
      ["Işınları ayırt et", "Turkuaz ışın merceğe yatay geliyor, mercekten çıkınca sağ odaktan geçiyor. Sarı ışın merkezden geçiyor. Üçüncü ışının merceğe gelmeden önce kestiği noktayı bul."],
      ["İki uzaklığı ölç", "Fenerin uzaklığı odak uzaklığının iki katına indiğinde dur. Fener ve görüntüsünün merceğe uzaklıklarını karşılaştır. Peki fenerin ışığı perdede yukarıda mı, aşağıda mı?"],
      ["Büyümeyi açıkla", "Fenerin uzaklığı 130 birime indi. Net görüntüyü tutmak için perdeyi 303,3 birime kadar uzaklaştırdın. Bu iki uzaklığın oranını fenerlerin boy oranıyla karşılaştır."],
    ],
    (p, t) => {
      const f = p.choice ? 65 : 91, u = 234 - 104 * t, v = f * u / (u - f);
      const m = v / u, cx = 356, y = 186, x = cx - u, X = cx + v, h = 39, H = h * m;
      p.text(187, 30, "Cisim  " + fmt(u), 23, sea);
      p.text(578, 30, "Perde  " + fmt(v), 23, red);
      p.line(x, 67, X, 67, dim);
      p.line(x, 67, cx, 67, sea, 3);
      p.line(cx, 67, X, 67, red, 3);
      for (const xx of [x, cx, X]) p.line(xx, 61, xx, 73, white, 3);
      p.line(43, y, 758, y, faint);
      for (let k = -22; k <= 28; k++) {
        const xx = cx + k * 13, height = k % 5 === 0 ? 9 : 4;
        p.line(xx, y - height, xx, y + height, dim, 2);
      }
      for (const s of [-1, 1]) {
        p.dot(cx + s * f, y, 5, sun);
        p.dash(cx + s * f, y + 11, cx + s * f, 288, dim);
        p.text(cx + s * f, 307, s < 0 ? "F" : "F′", 21, sun);
      }
      p.ellipse(cx, y, p.choice ? 22 : 15, 112, water, sky);
      p.line(cx, y - 108, cx, y + 108, sky);
      p.box(X - 4, 87, 8, 219, stone, faint);
      p.path([[x, y - h], [cx, y - h], [X, y + H], [cx, y + H]], null, 0, sea + "13");
      for (const [dy, col] of [[-h, sea], [0, sun], [H, sky]]) {
        const Y = y + dy;
        p.path([[x, y - h], [cx, Y], [X, y + H]], col, 2.5);
        p.dot(cx, Y, 3.5, white);
        // Ok başları yalnızca ilerleme yönünü gösterir.
        p.arrow(mix(cx, X, .48), mix(Y, y + H, .48), mix(cx, X, .6), mix(Y, y + H, .6), col, 3, 9);
      }
      function beacon(at, height, col) {
        const top = y - height, k = height / h, width = Math.abs(k);
        p.path([[at - 11 * width, y], [at - 5 * width, top + 10 * k], [at + 5 * width, top + 10 * k], [at + 11 * width, y]], col, 2, deep);
        p.box(at - 6 * width, y - height * .5 - 3 * width, 12 * width, 6 * width, col, null, 0);
        p.box(at - 7 * width, Math.min(top, top + k * 11), 14 * width, 11 * width, col);
        p.glow(at, top, 8 * width, sun);
      }
      beacon(x, h, sea);
      beacon(X, -H, red);
      p.text(187, 350, "Odak  " + f, 24);
      p.text(574, 350, "Boy oranı  " + fmt(m, 2), 24, red);
    },
    {
      label: "Toplayıcı merceğin odağı",
      options: ["91 çizim birimi", "65 çizim birimi"],
      results: [
        "Fener 182 birimdeyken görüntü aynı boyda ve tersti. 130 birime geldiğinde perde yaklaşık 303,3 birime gitti. Görüntü, fenerin yaklaşık 2,33 katı boya ulaştı.",
        "Feneri 130 birime kadar getirdiğinde perde de mercekten 130 birim uzaktaydı. Ters görüntü ancak son anda fenerin boyuna ulaştı.",
      ],
      captions: [null, [
        "Kısa odaklı mercek ışınları daha erken buluşturuyor. Fener henüz 234 birim uzaktayken perdenin merceğe uzaklığını oku.",
        "Fener 182 birime geldiğinde boy oranına bak. Bu mercekte 182 birim, odak uzaklığının iki katından ne kadar fazla?",
        "Fener 130 birime ulaştı. Merceğin tam ortada olduğunu üstteki iki renkli çizgiden kontrol et.",
      ]],
    },
  );
  // Cetvel sabit. Çentikleri her karede yeniden hesaplamadan aynı koordinatlarda çiz.
  const scaleRadius = 161;
  const tickMarks = seq(72).map(j => {
    const angle = j * tau / 72;
    const point = r => [Math.round(r * Math.sin(angle) * 100) / 100,
      Math.round(r * Math.cos(angle) * 100) / 100];
    return [...point(scaleRadius), ...point(scaleRadius + (j % 6 === 0 ? 11 : 5))];
  });
  add(
    "optik-yansima-kirilma",
    "Sınırda iki ışın, tek cetvel",
    "Işığı havadan aşağı gönder. Açıları yüzeye dik kesikli çizgiden oku. Sağdaki iki renkli çubuk, çember üzerindeki noktaların bu çizgiye yatay uzaklığını gösteriyor.",
    [
      ["Dik başla", "Işın dik gelirken iki çubuğun da boyu sıfır. Kaynağı sola yatırınca yukarıdaki soluk yansıma hangi yöne ayrılıyor?"],
      ["Yarıçapı bir al", "Geliş açısı 30° olduğunda üst çubuk yarım yarıçap uzunluğunda. Alt çubuğu bulmak için 0,5’i suyun kırılma indisine böl. Ekranda kaç okuyorsun?"],
      ["Başka bir açı dene", "Geliş açısı 60° oldu. Sarı çubuğun boyunu mavi çubuğunkine böl. Açılar değiştiği hâlde bulduğun oran, 30°’de bulduğunla aynı mı?"],
    ],
    (p, t) => {
      // WebKit’te önceki karenin izi kalmasın diye zemini de her karede boya.
      p.c.fillStyle = "#10202b";
      p.c.fillRect(0, 0, 800, 400);
      const n = p.choice ? 1.5 : 1.33, a = Math.PI / 3 * t, b = Math.asin(Math.sin(a) / n);
      const x = 231, y = 200, r = scaleRadius, up = Math.sin(a), down = Math.sin(b);
      const A = x - r * up, B = y - r * Math.cos(a), C = x + r * down, D = y + r * Math.cos(b);
      p.box(21, y, 422, 183, p.choice ? stone : water, null, 8);
      p.dot(x, y, r, null, faint);
      p.line(21, y, 443, y, sea, 3);
      p.dash(x, 16, x, 382, white);
      for (const [u,v,U,V] of tickMarks) p.line(x + u, y + v, x + U, y + V, faint, 1.6);
      p.line(A, B, x, B, sun, 5);
      p.line(x, D, C, D, sky, 5);
      p.arc(x, y, 59, -Math.PI / 2 - a, -Math.PI / 2, sun, 3);
      p.arc(x, y, 59, Math.PI / 2 - b, Math.PI / 2, sky, 3);
      // Her çentik bir dalga tepesi. Giriş ve çıkışta aynı faz sınırdan geçer.
      function beam(angle, dir, col, index) {
        const dx = Math.sin(angle), dy = Math.cos(angle);
        const target = [x + dir * r * dx, y + dir * r * dy];
        const end = [x, y];
        p.line(...end, ...target, col, 3);
        for (let i = -5; i <= 8; i++) {
          const d = 33 * (i + (t * 5) % 1) / index;
          if (d * dir < 3 || d * dir > r - 3) continue;
          const X = x + dx * d, Y = y + dy * d, w = Math.min(10, Math.abs(d) * .35);
          p.line(X - w * dy, Y + w * dx, X + w * dy, Y - w * dx, col);
        }
        p.arrow(x + dx * (dir * 106 - 20), y + dy * (dir * 106 - 20), x + dir * dx * 106, y + dir * dy * 106, col, 3, 10);
        p.dot(...target, 6, white, col);
      }
      p.arrow(x, y, 2 * x - A, B, faint, 2);
      beam(a, -1, sun, 1);
      beam(b, 1, sky, n);
      p.dot(x, y, 6, white);
      for (const [base, angle, value, col, name] of [[35, a, up, sun, "Hava"], [223, b, down, sky, p.choice ? "Cam" : "Su"]]) {
        p.text(482, base, name, 24, col, "left");
        p.text(761, base, fmt(angle * 360 / tau) + "°", 25, col, "right");
        p.box(482, base + 33, 279, 13, dim);
        p.box(482, base + 33, 279 * value, 13, col);
        p.line(621.5, base + 25, 621.5, base + 54, white, 2);
        p.text(621, base + 83, fmt(value, 3) + " yarıçap", 22, col);
      }
      p.text(621, 362, "Alt ortam  n = " + fmt(n, 2), 21);
    },
    {
      label: "Alt saydam ortamın kırılma indisi",
      options: ["Su, 1,33", "Cam modeli, 1,50"],
      results: [
        "60° ile gelen ışın suda normalle 40,6° yaptı. Çubukların boyları yaklaşık 0,866 ve 0,651 yarıçap. Üstteki, alttakinin 1,33 katı.",
        "60° ile gelen ışın camda normalle 35,3° yaptı. Üstteki çubuk yine 0,866 yarıçap, alttaki bu kez yaklaşık 0,577 yarıçap. Oran 1,50.",
      ],
      captions: [null, [
        "Dik gelen ışın camda da yoluna düz devam eder. Işının üzerindeki küçük çizgiler dalga tepelerini gösteriyor. Araları iki ortamda aynı mı?",
        "30°’de sarı çubuğun boyu 0,5 yarıçap. Camda bunun üçte ikisi kadar yatay uzaklık bekliyorsan mavi çubuk hangi değeri göstermeli?",
        "Geliş açısı 60° oldu. Camda mavi çubuk sudakinden daha kısa. Bu kısalma alt ışını normale mi, yüzeye mi yaklaştırdı?",
      ]],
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
    "İki nokta arasında kaç tur saklı?",
    "Sarı nokta tüpün yüzeyinde yol alıyor. Solda tüpün yarıçapını küçültürken sağda kesiti büyüterek hep aynı boyda tutuyoruz. Nokta üstteki işarete her döndüğünde bir tur say.",
    [
      ["İki yönden bak", "Solda noktanın tüp boyunca ne kadar ilerlediğini görüyorsun. Sağdan, tüpün ucundan bakınca bu ilerleyiş görünmüyor. Orada hangi hareketi seçebiliyorsun?"],
      ["Yarı yolda dur", "Nokta kesitin en altında. Daha önce üst işaretten kaç kez geçti? Altta bıraktığı izden say. Başlangıç noktasını geçiş sayma."],
      ["İzi geri oku", "Yandan bakınca sarmal neredeyse düzleşti. Alttaki kayıtta beş tam tur var. Bir modelde enine ayrıntıların seçilememesi, o modelin doğayı doğru anlattığını gösterir mi?"],
    ],
    (p, t) => {
      const n = p.choice ? 1 : 5, turns = n * t, zoom = 2 ** (6 * t), r = 80 / zoom;
      const x = u => 74 + 415 * u, y = 162, angle = u => tau * n * u;
      p.text(274, 28, "Yandan", 23);
      p.text(658, 28, "Uçtan  ×" + fmt(zoom), 23, sea);
      // Eğik paralel izdüşümde arkadaki yarım turlar daha soluk görünür.
      const helix = u => [x(u) + .34 * r * Math.sin(angle(u)), y - r * Math.cos(angle(u))];
      p.box(x(0), y - r, 415, 2 * r, deep, null, 0);
      p.ellipse(x(0), y, .34 * r, r, deep, dim);
      p.ellipse(x(1), y, .34 * r, r, null, sky);
      for (let k = 0; k <= 10; k++) {
        const h = k * Math.PI / 10;
        p.line(x(0) + .34 * r * Math.sin(h), y - r * Math.cos(h), x(1) + .34 * r * Math.sin(h), y - r * Math.cos(h), k % 10 ? sky + "21" : sky, 1.7);
      }
      for (let i = 0; i < n * 2; i++) {
        const start = i / (2 * n), end = (i + 1) / (2 * n);
        p.trace(helix, start, end, i % 2 ? dim : faint, 2, 44);
        if (t > start) p.trace(helix, start, Math.min(t, end), i % 2 ? sky : sea, i % 2 ? 2.5 : 4.5, 44);
      }
      p.glow(...helix(t), 11, sun);
      const X = 658, Y = 162;
      p.dot(X, Y, 80, deep, faint);
      for (let i = 0; i < 12; i++) {
        const a = i * tau / 12;
        p.line(X + 85 * Math.sin(a), Y - 85 * Math.cos(a), X + 95 * Math.sin(a), Y - 95 * Math.cos(a), i ? dim : white, i ? 2 : 5);
      }
      const start = -Math.PI / 2, a = angle(t);
      p.arc(X, Y, 80, start, start + (turns % 1) * tau, sea, 5);
      p.line(X, Y, X + 80 * Math.sin(a), Y - 80 * Math.cos(a), sun, 3);
      p.glow(X + 80 * Math.sin(a), Y - 80 * Math.cos(a), 11, sun);
      p.dot(X, Y, 5, white);
      p.dash(helix(t)[0], helix(t)[1] + 13, x(t), 280, faint);
      // Her üst geçişte bir iz bırak. Alt cetvel, yarıçapın değişiminden bağımsız.
      p.line(x(0), 302, x(1), 302, dim, 4);
      p.line(x(0), 302, x(t), 302, sea, 4);
      for (let i = 1; i <= Math.floor(turns + 1e-9); i++) {
        const xx = x(i / n);
        p.line(xx, 285, xx, 318, white, 4);
      }
      p.dot(x(t), 302, 6, sun);
      p.text(280, 357, "Üst işarete dönüşler", 22, faint);
      p.text(X, 302, fmt(turns, 2) + " tur", 25, sun);
      p.text(X, 357, "İlerleme  %" + fmt(t * 100), 21);
    },
    {
      label: "Tüp çevresindeki dolanım",
      options: ["Beş tam tur", "Bir tam tur"],
      results: [
        "Yolun ortasında 2,5 tur tamamlamıştın. Bitişte beşinci çizgi belirdi. Kesiti 64 kat büyütünce sarı noktayı hâlâ seçebiliyorsun.",
        "Yolun ortasında yarım tur attın. Üst işarete ilk kez bitişte döndün. Beş turluk denemeyle başlangıç ve bitiş noktaların aynı.",
      ],
      captions: [null, [
        "Bu kez bütün yol boyunca bir kez dolanacaksın. Üst işaretten başlayıp tüpün dörtte birini geçtiğinde sağdaki nokta nerede?",
        "Kesitin en altına ulaştın. Öteki denemenin yarısında da nokta tam buradaydı. İki hareketi ayırt etmek için hangi kayda ihtiyacın var?",
        "Tüpün sonunda bir çizgi belirdi. Yalnızca son kesiti gören biri, kaç tam tur attığını bilebilir mi?",
      ]],
    },
  );
  publish();
})();
