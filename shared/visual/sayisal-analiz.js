// Türev, integral ve yaklaşımı birbirinden farklı geometrik deneylerle oku.
(() => {
  const { C, U, part, ease, clamp, L, F, ink, dash, arrow, tile, node, token, pathFn, note, axis, define } =
    window.AcelyaSayisal;
  const b = {},
    pi = Math.PI;
  define(
    b,
    "cok-degiskenli-kalkulus",
    "Bir tepenin en dik çıkışını pusulayla ara",
    "Eşyükselti haritasında bir gözlemci duruyor. Dönen okun ucundaki küçük adım en çok hangi yönde yükseklik kazandıracak?",
    [
      [
        "Halkaları oku",
        "Her elips aynı yükseklikteki noktaları birleştirir. Gözlemci tepenin merkezinin sağında, yatay eksen üzerinde duruyor.",
      ],
      [
        "Yönü tara",
        "Gözlemcinin yerini koruyup birim yön okunu döndür. Sağdaki gösterge seçilen yöndeki anlık yükseklik artışını verir.",
      ],
      [
        "En diki bul",
        "En hızlı yükseliş yerel eşyükselti çizgisine diktir. Bu örnekte sola bakar. Çizgiye teğet yönde ilk andaki yükseklik değişimi sıfırdır.",
      ],
    ],
    (g, t) => {
      const cx = 294,
        cy = 187,
        px = g.choice ? cx : cx + 87,
        py = g.choice ? cy - 57 : cy,
        a = U * t;
      for (let i = 1; i <= 6; i++) {
        g.ctx.beginPath();
        g.ctx.ellipse(cx, cy, 29 * i, 19 * i, 0, 0, U);
        g.ctx.strokeStyle = i === 3 ? C.ice : C.grid;
        g.ctx.lineWidth = i === 3 ? 2.5 : 1.5;
        g.ctx.stroke();
      }
      token(g, cx, cy, C.sun, 5);
      token(g, px, py, C.white, 6);
      arrow(g, px, py, px + 62 * Math.cos(a), py - 62 * Math.sin(a), C.sun, 4);
      g.line(509, 192, 725, 192, C.grid, 2);
      const v = g.choice ? -Math.sin(a) : -Math.cos(a);
      arrow(g, 616, 192, 616 + 89 * v, 192, v < 0 ? C.red : C.ice, 5);
      ink(g, 616, 244, "Eğim / en dik eğim", 16, C.dim);
      ink(g, 616, 158, F(v, 2), 26);
      note(g, "Yön açısı · " + F(t * 360, 0) + "°", "Eşyükseltiye dik yönü ara");
    },
    {
      label: "Gözlemcinin konumu",
      options: ["Doğu yamacı", "Kuzey yamacı"],
      results: ["En dik çıkış batıya, 180° yönüne bakar.", "En dik çıkış güneye, 270° yönüne bakar."],
      captions: [
        null,
        [
          "Gözlemci bu kez aynı eşyükselti halkasının kuzey ucunda. Halkanın bu noktadaki teğetini gözünle izle.",
          null,
          "Çıkış oku merkez yönünde güneye bakar. Doğu ve batı doğrultusunda anlık yükseklik değişimi sıfırdır.",
        ],
      ],
    },
  );
  define(
    b,
    "diferansiyel-denklemler",
    "Eğimi ne zaman yenilersin?",
    "Kalemi (0, 1) noktasından başlat. Yüksekliğin aynı zamanda eğimin. Yatay adımın sonuna kadar bu eğimi korursan altın eğriyi izleyebilir misin?",
    [
      [
        "Üçgeni kur",
        "İlk eğim 1. Yatay kenar 1/4 ise düşey kenarın da 1/4 olur. İkinci üçgenin düşey kenarı neden daha uzun?",
      ],
      [
        "Yarı yolda dur",
        "İki adım attın. İlkinde 0,25 yükseldin, ikincisinde 0,3125. Sağdaki değerleri kullanarak altın eğriyle arandaki farkı bul.",
      ],
      [
        "Aralığı tamamla",
        "Sağa aynı uzaklığı giderken yükseklik artıyor. Dört adımdan sekiz adıma geçtiğinde hangi eğimleri daha erken ölçebilirsin?",
      ],
    ],
    (g, t) => {
      const n = g.choice ? 8 : 4, h = 1 / n;
      const X = x => 60 + x * 414, Y = y => 315 - (y - 0.8) * 125;
      const i = Math.min(n - 1, Math.max(0, Math.ceil(n * t) - 1));
      const local = n * t - i, y = (1 + h) ** i;
      const x = (i + local) * h, current = y * (1 + local * h);
      // Yön alanı sabit bir katman. Her işareti aynı çizgi uçlarıyla tek seferde çiz.
      const ctx = g.ctx;
      ctx.save();
      ctx.beginPath();
      ctx.lineCap = "butt";
      ctx.strokeStyle = C.grid;
      ctx.lineWidth = 1.6;
      for (let a = 0; a <= 8; a++)
        for (let b = 0.8; b < 2.9; b += 0.35) {
          const dx = 13 / Math.hypot(1, b * 125 / 414), dy = dx * b * 125 / 414;
          ctx.moveTo(X(a / 8) - dx, Y(b) + dy);
          ctx.lineTo(X(a / 8) + dx, Y(b) - dy);
        }
      ctx.stroke();
      ctx.restore();
      pathFn(g, u => [X(u), Y(Math.exp(u))], 0, 1, C.sun, 4);
      const trail = Array.from({ length: i + 1 }, (_, j) => [X(j * h), Y((1 + h) ** j)]);
      const a = X(i * h), b = Y(y), cx = X(x), cy = Y(current);
      g.path([[a, b], [cx, b], [cx, cy]], C.dim, 2, "#91bdff44", true);
      g.path([...trail, [cx, cy]], C.ice, 4);
      for (const p of trail) token(g, ...p, C.ice, 5);
      g.line(cx, cy, cx, Y(Math.exp(x)), C.red, 4);
      token(g, cx, Y(Math.exp(x)), C.sun, 5);
      token(g, cx, cy, C.ice, 7);
      ink(g, 48, 53, "y′ = y", 25, C.white, "left");
      ink(g, 48, 91, "Adım " + (i + 1) + " / " + n, 21, C.dim, "left");
      ink(g, 48, 127, "Eğim  " + F(y, 3), 21, C.ice, "left");
      g.rect(513, 45, 252, 271, C.night, C.grid);
      ink(g, 639, 87, "x = " + F(x, 3), 24);
      for (const [j, label, value, color] of [
        [0, "Tam çözüm", Math.exp(x), C.sun],
        [1, "Euler", current, C.ice],
        [2, "Fark", Math.exp(x) - current, C.red],
      ]) {
        ink(g, 639, 124 + j * 72, label, 19, C.dim);
        ink(g, 639, 155 + j * 72, F(value, 3), 26, color);
      }
      note(g, "Yatay adım  1/" + n, "Yükseliş  " + F(y * h * local, 4));
    },
    {
      label: "[0, 1] aralığı",
      options: ["4 adım", "8 adım"],
      results: [
        "Dört adımın sonunda 1,25⁴ ≈ 2,441 buldun. Gerçek çözüm yaklaşık 2,718 olduğundan aşağıda kalan fark yaklaşık 0,277.",
        "Sekiz adımın sonunda 1,125⁸ ≈ 2,566 buldun. Yaklaşık 0,152’lik fark kaldı. Eğimi daha sık yenilemek bu örnekte kaybı azalttı.",
      ],
      captions: [
        null,
        [
          "İlk adım 1/8 birim. İlk yükselişten sonra eğim 1,125. İkinci üçgenin yüksekliğini hangi iki sayıyı çarparak bulursun?",
          "Dört kısa adımla x = 0,5’e vardın. İki uzun adımla geldiğin noktaya göre altın eğriye ne kadar yaklaştın?",
          "Her yeni ölçümde eğimi güncelledin. Yine de iki ölçüm arasında gerçek eğri dikleşmeyi sürdürüyor. Son fark neden sıfırlanmadı?",
        ],
      ],
    },
  );
  define(
    b,
    "fonksiyon-grafigi",
    "Aynı tepede hangi girdi duruyor?",
    "Bir parabolün üzerine işaretli bir etiket yapıştır. f(x−a) yazıldığında etiketin neden sağa taşındığını girdileri okuyarak gör.",
    [
      [
        "Bir girdiyi seç",
        "f(x) = x² üzerinde 1 girdisi, 1 yüksekliğine çıkar. Başlangıç eğrisi ince iz halinde kalacak.",
      ],
      [
        "Girdiyi geri al",
        "Yeni makine içine x − a değerini gönderir. Aynı çıktıyı bulmak için dışarıdaki girişin 1 + a olması gerekir.",
      ],
      [
        "Şekli birlikte taşı",
        "Tepe, işaretli nokta ve diğer bütün noktalar aynı yatay uzaklığı gider. Yükseklikleri korunur.",
      ],
    ],
    (g, t) => {
      const a = (g.choice ? -2 : 2) * t,
        X = (v) => 390 + 76 * v,
        Y = (v) => 279 - 33 * v,
        point = (v) => [X(v + a), Y(v * v)];
      axis(g, 73, 279, 661, 221);
      pathFn(g, (v) => [X(v), Y(v * v)], -2.55, 2.55, C.grid, 2);
      pathFn(g, point, -2.55, 2.55, C.ice, 3);
      arrow(g, X(1), Y(1), X(1 + a), Y(1), C.sun, 3);
      token(g, ...point(1), C.sun, 8);
      dash(g, ...point(1), X(1 + a), 279);
      ink(g, X(1 + a), 309, F(1 + a), 18);
      note(g, "Seçilen noktanın yüksekliği · 1", "Kayma · " + F(a));
    },
    {
      label: "Son kayma",
      options: ["Sağa 2", "Sola 2"],
      results: [
        "İşaretli nokta (1, 1)’den (3, 1)’e gider. Parabolün tepesi de iki birim sağa kayar.",
        "İşaretli nokta (1, 1)’den (−1, 1)’e gider. Parabolün tepesi iki birim sola kayarken noktanın yüksekliği korunur.",
      ],
    },
  );
  define(
    b,
    "integral",
    "Yol şeridini hızdan örmek",
    "Bir araç ilk iki saniyede düzenli hızlanıyor. Üstte her anda aldığı yol, altta hız eğrisinin taranan alanıyla aynı hızda büyür.",
    [
      ["Başlangıcı yerleştir", "Araç dururken hız sıfırdır. Bu örnekte t saniyedeki hız 2t metre/saniye."],
      [
        "Dilimleri biriktir",
        "Zaman ilerledikçe hız grafiğinin altında yeni bir ince dilim açılır. Bir dilimin alanı yaklaşık hız çarpı kısa zaman aralığıdır.",
      ],
      [
        "Yolu ölç",
        "İki saniyelik alan, tabanı 2 ve yüksekliği 4 olan bir üçgendir. Dört metrelik yolun nereden geldiğini cetvel üzerinde bul.",
      ],
    ],
    (g, t) => {
      const time = t * 2,
        acceleration = g.choice ? 1 : 2,
        d = (acceleration * time ** 2) / 2;
      g.line(105, 102, 683, 102, C.grid, 3);
      for (let i = 0; i < 5; i++) {
        const x = 105 + 142 * i;
        g.line(x, 94, x, 110, C.dim, 2);
        ink(g, x, 134, i + " m", 16, C.dim);
      }
      const x = 105 + 142 * d;
      g.rect(x - 15, 72, 30, 17, C.sun);
      g.circle(x - 9, 91, 4, C.white);
      g.circle(x + 9, 91, 4, C.white);
      const x0 = 139,
        y0 = 300,
        X = x0 + time * 238,
        Y = y0 - time * 27.5 * acceleration;
      axis(g, x0, y0, 506, 126);
      g.line(x0, y0, x0 + 476, y0 - 55 * acceleration, C.dim, 2);
      g.path(
        [
          [x0, y0],
          [X, Y],
          [X, y0],
        ],
        C.ice,
        2,
        "#74dccc55",
        true,
      );
      ink(g, 652, 285, "t", 19);
      ink(g, 116, 181, "v", 19);
      note(g, "Zaman · " + F(time, 2) + " s", "Yol · " + F(d, 2) + " m");
    },
    {
      label: "Sabit ivme",
      options: ["2 m/s²", "1 m/s²"],
      results: [
        "İki saniyede hız 4 m/s olur. Hız grafiğindeki üçgenin alanı ve aracın aldığı yol 4 metredir.",
        "İki saniyede hız 2 m/s olur. Aynı tabanda yükseklik yarıya indiği için yol 2 metredir.",
      ],
      captions: [
        null,
        [
          "Araç duruştan başlar. Hızı her saniyede 1 m/s artar.",
          null,
          "İki saniyede üçgenin tabanı 2 saniye, yüksekliği 2 m/s olur. Alanı 2 metreye karşılık gelir.",
        ],
      ],
    },
  );
  define(
    b,
    "limit-ve-sureklilik",
    "Bir aralığı daraltınca delik kaybolur mu?",
    "Fonksiyon 2’nin çevresinde x + 1 kuralını izliyor. Tam 2’deki değerini sen seç. İki yandan gelenler nerede buluşacak?",
    [
      [
        "Deliği gör",
        "x değeri 2’den farklıyken kural x + 1. Altın nokta ise tam 2’de seçtiğin değeri gösteriyor. İki yandaki işareti bu noktadan ayrı izle.",
      ],
      [
        "Girdi bandını seç",
        "Turkuaz şeridi daralttıkça iki işaretin yüksekliklerini oku. İkisi aynı sayıya mı yaklaşıyor? Merkezde seçtiğin değerle karşılaştır.",
      ],
      [
        "Merkezi dışarıda tut",
        "İşaretler 3’e yaklaşıyor. x ≠ 2 iken |f(x) − 3| = |x − 2| olduğu için girdi ile çıktıdaki uzaklıklar eşit. Süreklilik için f(2) de bu limite eşit olmalı.",
      ],
    ],
    (g, t) => {
      const X = (v) => 105 + 131 * v,
        Y = (v) => 318 - 53 * v,
        center = g.choice ? 3 : 1,
        d = L(1.2, 0.12, t);
      g.rect(X(2 - d), 62, 262 * d, 253, "#75ded02b");
      g.rect(89, Y(3 + d), 561, 106 * d, "#ffc46d28");
      axis(g, 105, 318, 553, 259);
      g.line(X(0), Y(1), X(4), Y(5), C.ice, 3);
      g.circle(X(2), Y(3), 8, C.night, C.ice, 3);
      for (const sign of [-1, 1]) {
        const v = 2 + sign * d, y = Y(v + 1), x = X(v);
        const color = sign < 0 ? C.sky : C.ice;
        dash(g, x, y, x, Y(0), color);
        token(g, x, y, color, 6);
        ink(g, sign < 0 ? 174 : 559, 47, (sign < 0 ? "Soldan  " : "Sağdan  ") + F(v + 1), 21, color);
      }
      ink(g, X(2), 341, "2", 18);
      token(g, X(2), Y(center), C.sun, 7);
      ink(g, 692, Y(center) + 6, "f(2) = " + center, 18, C.sun);
      dash(g, X(2) + 10, Y(center), 638, Y(center), C.sun);
      note(g, "Merkez dışındaki yakın değerler", "ε = δ = " + F(d, 2));
    },
    {
      label: "Merkezdeki fonksiyon değeri",
      options: ["f(2) = 1", "f(2) = 3"],
      results: [
        "Limit 3 iken f(2) = 1. Altın nokta doğrunun altında kalır ve fonksiyon burada süreksizdir.",
        "Limit ve f(2) birlikte 3 olur. İşaretli nokta deliği doldurur ve fonksiyon burada süreklidir.",
      ],
      captions: [
        null,
        ["Altın nokta (2, 3) üzerinde duruyor. Merkezdeki değeri çevresindeki doğru tamamlar.", null, null],
      ],
    },
  );
  define(
    b,
    "optimizasyon-ve-gradyan-inisi",
    "Bir vadide adım fazla uzun olursa",
    "Bir boncuğu f(x) = x² çanağına bırak. Her yeni durak o andaki eğime göre belirlenir. Aynı başlangıçtan iki adım büyüklüğünü sınayabilirsin.",
    [
      ["Eğimi oku", "Başlangıç x = 2’de sağ yamacın eğimi pozitiftir. İniş yönü sola gider."],
      [
        "Yeni durağa geç",
        "x değerinden adım büyüklüğü ile 2x’in çarpımını çıkar. Büyük adım vadi tabanını aşabilir.",
      ],
      [
        "Uçları karşılaştır",
        "0,2 seçilince her durak merkeze yaklaşır. 0,9’da da yaklaşma vardır ama işaret değişir ve boncuk iki yamaç arasında salınır.",
      ],
    ],
    (g, t) => {
      const alpha = g.choice ? 0.9 : 0.2,
        P = (x) => [392 + 113 * x, 292 - 47 * x * x];
      pathFn(g, P, -2.2, 2.2, C.grid, 3);
      const vals = Array.from({ length: 9 }, (_, i) => 2 * (1 - 2 * alpha) ** i),
        u = t * 8,
        j = Math.min(7, Math.floor(u));
      for (let i = 0; i <= j; i++) {
        const f = clamp(u - i),
          a = P(vals[i]),
          b = P(vals[i + 1]);
        g.line(...a, L(a[0], b[0], f), L(a[1], b[1], f), C.ice, 2);
        token(g, ...a, C.sky, 4);
      }
      token(g, ...P(L(vals[j], vals[j + 1], u - j)), C.sun, 8);
      ink(g, 392, 323, "x = 0", 18, C.dim);
      note(g, "xₙ₊₁ = (1 − 2α)xₙ", "Adım · " + F(alpha));
    },
    {
      label: "Adım büyüklüğü α",
      options: ["0,2", "0,9"],
      results: [
        "Nokta ilk adımda 2’den 1,2’ye gelir. Sonraki her adımda sıfıra olan uzaklığının %60’ı kalır ve nokta sağ yamaçta kalır.",
        "İlk adım 2’den −1,6’ya geçer. Nokta her adımda karşı yamaca çıkar. Sıfıra uzaklığı önceki uzaklığın %80’ine iner.",
      ],
    },
  );
  define(
    b,
    "pi-yaklasimi",
    "Bir çemberi iki çokgen arasında sıkıştır",
    "Bir kasnak etrafına iki düzgün çokgen yerleştir. Birinin kenarları içeride kalır, ötekinin kenarları çembere dışarıdan dokunur.",
    [
      [
        "İki sınırı kur",
        "İki komşu köşeyi birleştiren doğru parçası, yani kiriş, beyaz yaydan kısadır. İki teğet boyunca gidersen yaydan daha uzun bir yol alırsın.",
      ],
      [
        "Kenarları ikiye böl",
        "Sağda bir kenarın büyütülmüş kesitini izle. Kirişin ortası yaya yükselirken dıştaki sivri köşeyi yeni bir teğet kesiyor. Her turda kenar sayısı iki katına çıkıyor.",
      ],
      [
        "Aralığı oku",
        "Yarıçapı bir olan çemberde yarım çevre π’dir. İç ve dış çokgenlerin yarım çevreleri ekrandaki sayısal aralığı verir.",
      ],
    ],
    (g, t) => {
      // Yeni iç köşeyi kirişten yaya taşı. Dış köşeyi iki teğet boyunca kes.
      const phase = Math.min(3, Math.floor(t * 4));
      const n = (g.choice ? 3 : 6) * 2 ** phase;
      const k = part(t * 4 - phase, 0.04, 0.98);
      const a = pi / n, c = Math.cos(a), s = Math.sin(a);
      const inner = L(c, 1, k), outer = L(1 / c, 1, k);
      const tangent = (1 - c * outer) / s;
      const point = (i, r, d = 0) => {
        const angle = (2 * i + 1) * a - pi / 2;
        return [202 + 83 * (r * Math.cos(angle) - d * Math.sin(angle)),
          180 + 83 * (r * Math.sin(angle) + d * Math.cos(angle))];
      };
      const inside = [], outside = [];
      for (let i = 0; i < n; i++) {
        inside.push(point(i, c, -s), point(i, inner));
        outside.push(point(i, outer, -tangent), point(i, outer, tangent));
      }
      g.path(outside, C.sun, 3, "#ffc46d20", true);
      g.circle(202, 180, 83, C.night, C.white, 2);
      g.path(inside, C.ice, 3, "#75ded022", true);
      // Tek dilimi büyüt. İlk kiriş ile eski dış köşe her turda aynı yüksekliğe ölçeklenir.
      ink(g, 567, 44, "Bir kenara yakından bak", 21);
      const y = v => L(211, 76, (v - c) / (1 / c - c));
      const edge = (v, d) => [567 + 162 * d / s, y(v)];
      dash(g, 405, 211, 729, 211);
      pathFn(g, d => edge(Math.sqrt(1 - d * d), d), -s, s, C.white, 2);
      g.path([edge(c,-s), edge(inner,0), edge(c,s)], C.ice, 4);
      g.path([edge(c,-s), edge(outer,-tangent), edge(outer,tangent), edge(c,s)], C.sun, 4);
      token(g, ...edge(inner,0), C.ice);
      token(g, ...edge(outer,tangent), C.sun);
      token(g, ...edge(outer,-tangent), C.sun);
      const low = n * Math.hypot(s, inner - c);
      const high = n * (Math.hypot(s - tangent, outer - c) + tangent);
      ink(g, 463, 274, F(low, 6), 21, C.ice);
      ink(g, 567, 274, "< π <", 20);
      ink(g, 672, 274, F(high, 6), 21, C.sun);
      note(g, k === 1 ? 2 * n + " kenar" : n + " → " + 2 * n + " kenar", "Fark ≈ " + F(high - low, 6));
    },
    {
      label: "Başlangıç çokgeni",
      options: ["Altıgen", "Üçgen"],
      results: [
        "Dört kez ikiye katlayınca 96 kenara ulaşırsın. Alt ve üst sınır arasındaki fark yaklaşık 0,00168 olur.",
        "Dört kez ikiye katlayınca 48 kenara ulaşırsın. Sınırların arasındaki fark yaklaşık 0,00674 olur.",
      ],
    },
  );
  define(
    b,
    "riemann-toplamlari",
    "Eğriyle basamaklar arasındaki alan",
    "x² eğrisinin altında kalan alanı basamaklarla ölç. Altın noktalar her yüksekliği nereden aldığını, mercan rengi bölgeler ölçümün nerede yanıldığını gösteriyor.",
    [
      [
        "Bir yükseklik seç",
        "0 ile 1 arasını önce üçe böl. Her dilimde eğri boyunca yükseldikçe seçebileceğin yükseklik değişir. Sol uçla sağ uçtan hangisi daha yüksek?",
      ],
      [
        "Araya yeni bir sınır koy",
        "Dilimleri ikiye bölerken yeni uçlar eğri üzerinde ilerliyor. Sol uçtan ölçersen boşluklar küçülür. Sağ uçtan ölçersen taşan bölgeler daralır.",
      ],
      [
        "Farkın işaretini oku",
        "Her bölme bittiğinde eşit genişlikte 6, 12 ve sonunda 24 dilim elde edersin. Toplamdan gerçek alanı çıkardığında fark hangi yönden sıfıra yaklaşıyor?",
      ],
    ],
    (g, t) => {
      const stage = Math.min(2, Math.floor(t * 3)),
        n = 3 * 2 ** stage, k = ease(t * 3 - stage),
        X = v => 90 + 484 * v, Y = v => 294 - 233 * v;
      let sum = 0;
      const points = [];
      function strip(a, b) {
        if (b <= a) return;
        const u = g.choice ? b : a, val = u * u;
        sum += val * (b - a);
        g.rect(X(a), Y(val), X(b) - X(a), Y(0) - Y(val), "#68c6b64d", C.ice, 1.2);
        const gap = [[X(a), Y(val)], [X(b), Y(val)]];
        for (let j = 8; j >= 0; j--) {
          const x = L(a, b, j / 8);
          gap.push([X(x), Y(x * x)]);
        }
        g.path(gap, null, 0, "#ff9076b0", true);
        points.push([X(u), Y(val)]);
      }
      for (let i = 0; i < n; i++) {
        const a = i / n, b = (i + 1) / n;
        // Yeni sınır örneklenen uçtan ortaya doğru ilerler.
        const split = L(g.choice ? b : a, (a + b) / 2, k);
        strip(a, split);
        strip(split, b);
      }
      axis(g, 90, 294, 510, 253);
      pathFn(g, u => [X(u), Y(u * u)], 0, 1, C.sun, 3);
      for (const p of points) token(g, ...p, C.sun, 4);
      ink(g, 91, 322, "0", 18);
      ink(g, 574, 322, "1", 18);
      ink(g, 184, 77, "y = x²", 25, C.sun);
      ink(g, 208, 120, g.choice ? "Sağ uç" : "Sol uç", 22);
      ink(g, 684, 128, "Toplam", 20, C.dim);
      ink(g, 684, 163, F(sum, 4), 27, C.ice);
      ink(g, 684, 221, "Fark", 20, C.dim);
      ink(g, 684, 254, (g.choice ? "+" : "−") + F(Math.abs(sum - 1 / 3), 4), 23, C.red);
      note(g, (k === 1 ? 2 * n : n + " → " + 2 * n) + " dilim", "Gerçek alan  1/3");
    },
    {
      label: "Örnekleme noktası",
      options: ["Sol uç", "Sağ uç"],
      results: [
        "Sol uçtan alınan yükseklikler artan eğrinin altında kalır. Son karede 24 dikdörtgenin alanı yaklaşık 0,3128’dir.",
        "Sağ uçtan alınan yükseklikler eğriyi aşar. Son karede toplam yaklaşık 0,3545’tir ve gerçek alan olan 1/3’ün üzerindedir.",
      ],
    },
  );
  define(
    b,
    "sayisal-analiz",
    "Kökü hangi yarıda aramalısın?",
    "Bir ile iki arasında bir sayı tut. Karesinin 2’ye ya da 3’e eşit olması gerekiyor. Her adımda yalnızca bir karşılaştırma yaparak aradığın aralığı daraltabilirsin.",
    [
      [
        "Ortayı dene",
        "İlk orta nokta 1,5. Karesi 2,25 eder. Aradığın sayı pozitif olduğundan karesi de kendisiyle birlikte büyür. Hangi yarıyı eleyebilirsin?",
      ],
      [
        "Yarısını sakla",
        "Orta noktanın karesi hedeften küçükse sol ucu, büyükse sağ ucu ortaya taşı. Üstte daralan aralık, altta her adımda yeniden büyütülüyor.",
      ],
      [
        "Hatayı sınırla",
        "Yedi kesimden sonra aralık 1/128 genişliğinde. Son iki ucun tam ortasını tahmin olarak seçersen kökten en fazla 1/256 uzakta olabilirsin.",
      ],
    ],
    (g, t) => {
      const target = g.choice ? 3 : 2,
        n = Math.min(7, Math.floor(7 * t)),
        X = v => 103 + 594 * (v - 1);
      let a = 1, b = 2;
      for (let i = 0; i <= n; i++) {
        const mid = (a + b) / 2, left = mid * mid > target, y = 74 + 17 * i;
        g.line(X(a), y, X(b), y, C.grid, 4);
        if (i === n) break;
        g.line(X(left ? a : mid), y, X(left ? mid : b), y, C.ice, 5);
        token(g, X(mid), y, C.sun, 4);
        if (left) b = mid;
        else a = mid;
      }
      const mid = (a + b) / 2, left = mid * mid > target;
      ink(g, 103, 51, "1", 21);
      ink(g, 697, 51, "2", 21);
      ink(g, 400, 48, "x² = " + target + "    ·    " + n + " kesim", 24, C.ice);
      dash(g, X(a), 74 + 17 * n, 103, 263);
      dash(g, X(b), 74 + 17 * n, 697, 263);
      g.line(103, 270, 697, 270, C.grid, 7);
      if (n < 7) {
        const k = ease(t * 7 - n);
        const x = left ? L(697, 400, k) : L(103, 400, k);
        g.line(left ? 103 : x, 270, left ? x : 697, 270, C.ice, 7);
        token(g, 400, 270, C.sun, 8);
        arrow(g, left ? 697 : 103, 252, x, 252, C.red, 3);
        ink(g, 400, 312, F(mid, 7) + "² " + (left ? "> " : "< ") + target, 21, C.sun);
      } else {
        g.line(103, 270, 697, 270, C.ice, 7);
        token(g, 400, 270, C.sun, 8);
        ink(g, 400, 312, "En büyük hata  1/256", 21, C.sun);
      }
      note(g, F(a, 7) + " < √" + target + " < " + F(b, 7), "Genişlik  " + (n ? "1/" + 2 ** n : "1"));
    },
    {
      label: "Kökü aranan denklem",
      options: ["x² = 2", "x² = 3"],
      results: [
        "Yedi kesim √2’yi 1,4140625 ile 1,421875 arasında bırakır.",
        "Yedi kesim √3’ü 1,7265625 ile 1,734375 arasında bırakır. İki aralığın genişliği eşittir.",
      ],
    },
  );
  define(
    b,
    "taylor-serisi",
    "Sinüsü iki düzeltmeyle yakala",
    "Açılar radyan cinsinden. Altın eğri sinüsü, turkuaz çizgi yaklaşımı gösteriyor. Sağdaki hesapta farkın işareti ne zaman değişiyor?",
    [
      [
        "Teğetten başla",
        "x = 2’de teğet 2 verir. Sinüsün değeri en fazla 1 olabileceğine göre bu tahmin hangi yönde düzeltilmeli?",
      ],
      [
        "Küpü çıkar",
        "8/6’yı çıkardığında 2/3 kalır. Sağdaki farkın önündeki eksi işareti iki eğrinin hangi sırada olduğunu anlatıyor?",
      ],
      [
        "Beşinci kuvveti ekle",
        "32/120 ekle. Bu düzeltme aradaki boşluğu biraz aşar. Farkın işareti değişirken büyüklüğü nasıl değişti?",
      ],
    ],
    (g, t) => {
      const x = g.choice ? 1 : 2;
      const a = ease(part(t, 0.04, 0.47)), b = ease(part(t, 0.53, 0.96));
      const p = u => u - a * u ** 3 / 6 + b * u ** 5 / 120;
      const X = u => 255 + 83 * u, Y = v => 182 - 67 * v;
      const target = Math.sin(x), value = p(x), error = value - target;
      const signed = v => (v < 0 ? "−" : "+") + F(Math.abs(v), 5);
      g.ctx.save();
      g.ctx.beginPath();
      g.ctx.rect(33, 32, 448, 300);
      g.ctx.clip();
      g.line(31, Y(0), 481, Y(0), C.grid, 2);
      g.line(X(0), 31, X(0), 335, C.grid, 2);
      for (const s of [-1, 1]) {
        dash(g, 34, Y(s), 480, Y(s));
        pathFn(g, u => [X(u), Y(s === -1 ? u : u - u ** 3 / 6)], -2.8, 2.8, C.grid, 1.5);
      }
      pathFn(g, u => [X(u), Y(Math.sin(u))], -2.8, 2.8, C.sun, 4);
      pathFn(g, u => [X(u), Y(p(u))], -2.8, 2.8, C.ice, 3);
      dash(g, X(x), Y(0), X(x), Y(Math.max(target, value)), C.dim);
      arrow(g, X(x), Y(target), X(x), Y(value), C.red, 5);
      token(g, X(x), Y(target), C.sun, 7);
      g.circle(X(x), Y(value), 10, null, C.ice, 3);
      g.ctx.restore();
      ink(g, X(x), Y(0) + 29, "x = " + x, 20, C.white);
      g.rect(500, 32, 266, 302, C.night, C.grid);
      for (const [j, label, amount, color] of [
        [0, "x", x, C.white],
        [1, "Küp terimi", -a * x ** 3 / 6, C.red],
        [2, "5. kuvvet", b * x ** 5 / 120, C.ice],
        [3, "Toplam", value, C.ice],
        [4, "Sinüs", target, C.sun],
      ]) {
        const line = 73 + j * 43;
        ink(g, 515, line, label, 19, color, "left");
        ink(g, 748, line, F(amount, 5), 21, color, "right");
      }
      g.line(516, 173, 749, 173, C.dim, 1);
      ink(g, 633, 306, "Fark  " + signed(error), 25, C.white);
      note(g, "Altın · sinüs     Turkuaz · toplam", t < 0.04 ? "Teğet" : t < 0.53 ? "Kübik düzeltme" : "Beşinci derece");
    },
    {
      label: "Hatayı ölçtüğün nokta",
      options: ["x = 2", "x = 1"],
      results: [
        "x = 2’de kübik yaklaşım 0,66667 ile aşağıda kaldı. Beşinci derecede 0,93333’e çıktın. Gerçek değeri yaklaşık 0,02404 aştın.",
        "x = 1’de kübik yaklaşım 0,83333 ile aşağıda kaldı. Beşinci derecede 0,84167’ye çıktın. Gerçek değeri yaklaşık 0,00020 aştın.",
      ],
      captions: [
        null,
        [
          "x = 1’de teğet 1, sinüs yaklaşık 0,84147. Başlangıçtaki farkı daha uzak noktadakiyle karşılaştır.",
          "1/6 çıkarınca 5/6 elde edersin. Eğriler bu ölçekte birbirine çok yakın. Gerçek değere hangi yönden yaklaştığını farkın işaretinden oku.",
          "1/120 ekledikten sonra çizgiler üst üste görünebilir. Sağdaki küçük pozitif fark hangi değerin daha büyük olduğunu söylüyor?",
        ],
      ],
    },
  );
  define(
    b,
    "turev",
    "İki iz arasındaki eğim tek anda neye yaklaşır?",
    "Bir hareketlinin konumu t² metre. İki fotoğrafın zamanlarını birbirine yaklaştırarak ilk fotoğraftaki hızı bul.",
    [
      [
        "Aralığı işaretle",
        "Birinci fotoğraf 1. saniyede, ikincisi h saniye sonra. Altın üçgenin tabanı geçen zamanı gösteriyor.",
      ],
      [
        "Keseni döndür",
        "Sağdaki fotoğraf sola geldikçe iki noktayı birleştiren doğrunun eğimi değişir. Konum farkı bölü zaman farkı ortalama hızdır.",
      ],
      [
        "Teğeti oku",
        "Ortalama hız (2h + h²)/h = 2 + h. Aralık sıfıra yaklaşınca eğim 2’ye gider. Bölme işlemi her karede pozitif bir aralıkla yapılır.",
      ],
    ],
    (g, t) => {
      const start = g.choice ? 0.5 : 1,
        h = L(0.98, 0.015, t),
        X = (u) => 134 + 224 * u,
        Y = (v) => 306 - 55 * v,
        A = [X(start), Y(start ** 2)],
        B = [X(start + h), Y((start + h) ** 2)];
      axis(g, 134, 306, 540, 256);
      pathFn(g, (u) => [X(u), Y(u * u)], 0, 2.09, C.ice, 3);
      dash(g, ...A, B[0], A[1], C.sun);
      dash(g, B[0], A[1], ...B, C.sun);
      pathFn(
        g,
        (u) => [X(u), Y(start ** 2 + (2 * start + h) * (u - start))],
        start - 0.38,
        start + 0.99,
        C.sun,
        2,
      );
      token(g, ...A, C.ice, 7);
      token(g, ...B, C.red, 6);
      note(g, "Zaman aralığı h = " + F(h, 3) + " s", "Ortalama hız · " + F(2 * start + h, 3) + " m/s");
    },
    {
      label: "İlk fotoğrafın zamanı",
      options: ["1 saniye", "0,5 saniye"],
      results: [
        "1. saniyede kesenin eğimi 2 + h olur. Ortalama hız, anlık hız olan 2 m/s’ye yaklaşır.",
        "Yarım saniyede kesenin eğimi 1 + h olur. Ortalama hız, anlık hız olan 1 m/s’ye yaklaşır.",
      ],
      captions: [
        null,
        [
          "İlk fotoğraf yarım saniyede çekilir. Boncuk o anda başlangıçtan çeyrek metre uzaktadır.",
          null,
          "Konum farkı h + h² olur. h’ye bölünce ortalama hız 1 + h çıkar. Yakın iki fotoğraf anlık hızı 1 m/s’ye yaklaştırır.",
        ],
      ],
    },
  );
  define(
    b,
    "us-ve-logaritma",
    "Katmanları sayarak katlamaları bul",
    "Bütün yaprakları birlikte ortadan katla. Solda kesiti, sağda her katlamanın ardından ulaştığın sayıyı izle. Kesit her adımda yeniden büyütülüyor.",
    [
      [
        "İlk katlama",
        "Başlangıçta tek yaprak var. Sarı kenarın nasıl döndüğünü izle. Kâğıdın iki yarısı üst üste gelince aynı yapraktan kaç katman görüyorsun?",
      ],
      [
        "Bir önceki sayıyı kullan",
        "Üçüncü katlamanın sonunda 8 katman var. Bir sonraki katlamada sekizinin de sağ yarısı üstüne kapanır. Bu kez kaç katman eklenir?",
      ],
      [
        "Başa doğru say",
        "Beşinci katlamanın sonunda 32 katmana ulaşacaksın. Her adımda ikiye bölerek ilk satıra dön. 32’den 1’e kaç adımda indin?",
      ],
    ],
    (g, t) => {
      const sheets = g.choice + 1;
      const time = Math.min(5, t * 5.25);
      const k = Math.min(4, Math.floor(time)), u = time - k;
      const n = sheets * 2 ** k, count = k + Number(u >= 0.83);
      const angle = pi * ease(part(u, 0, 0.83));
      const half = 137 * (1 + ease(part(u, 0.83, 1)));
      const pivot = 48 + half, base = 329, gap = 3.2;
      const hinge = base - gap * (n - 0.5);
      ink(g, 190, 37, sheets === 1 ? "1 yaprak" : "2 yaprak", 25, C.white);
      g.line(36, 340, 362, 340, C.grid, 2);
      if (u < 0.83) {
        // Uç noktanın bundan sonra izleyeceği yayı kesikli çiz.
        g.ctx.save();
        g.ctx.setLineDash([5, 6]);
        pathFn(g, a => [
          pivot + half * Math.cos(a) + (base - hinge) * Math.sin(a),
          hinge + (base - hinge) * Math.cos(a) - half * Math.sin(a),
        ], angle, pi, C.dim, 1.8, 48);
        g.ctx.restore();
      }
      // Kesitte her katman, üst kenardaki ortak menteşenin çevresinde yarım tur döner.
      for (let j = 0; j < n; j++) {
        const dy = base - j * gap - hinge;
        const x = pivot + dy * Math.sin(angle), y = hinge + dy * Math.cos(angle);
        g.line(48, hinge + dy, pivot, hinge + dy, C.ice, 2.1);
        g.line(x, y, x + half * Math.cos(angle), y - half * Math.sin(angle), C.sun, 2.1);
        if (dy > 0) {
          const arc = Array.from({ length: 20 }, (_, m) => {
            const a = angle * m / 19;
            return [pivot + dy * Math.sin(a), hinge + dy * Math.cos(a)];
          });
          g.path(arc, C.dim, 1.4);
        }
      }
      if (u < 0.83) {
        token(g, pivot, hinge, C.ice, 5);
        token(g, pivot + half * Math.cos(angle) + (base - hinge) * Math.sin(angle),
          hinge + (base - hinge) * Math.cos(angle) - half * Math.sin(angle), C.sun, 7);
      }
      ink(g, 193, 373, "Kesit  ·  " + (sheets * 2 ** count) + " katman", 23, C.ice);
      ink(g, 480, 37, "Katlama", 21, C.dim);
      ink(g, 663, 37, "Katman", 21, C.dim);
      for (let j = 0; j <= 5; j++) {
        const y = 73 + j * 44;
        if (j === count) g.rect(417, y - 25, 345, 36, C.tile);
        const col = j === count ? C.sun : j > count ? C.dim : C.white;
        ink(g, 480, y, j, 22, col);
        if (j <= count) ink(g, 663, y, sheets + " × 2" + "⁰¹²³⁴⁵"[j] + " = " + sheets * 2 ** j, 22, col);
        else dash(g, 612, y - 6, 713, y - 6);
      }
      ink(g, 590, 368, "log₂(" + sheets * 2 ** count + " / " + sheets + ") = " + count, 25, C.sun);
    },
    {
      label: "Başlangıçtaki kâğıt sayısı",
      options: ["Bir yaprak", "İki yaprak üst üste"],
      results: [
        "Bir yaprak beş katlamada 32 katman verir. 32 / 1 = 2⁵ olduğu için katlama sayısı log₂(32) = 5’tir.",
        "İki yaprak beş katlamada 64 katman verir. 64 / 2 = 2⁵ olduğundan yine beş kez katladın. Dördüncü katlamada tam 32 katman vardı.",
      ],
      captions: [
        null,
        [
          "Başlangıçta üst üste iki yaprak var. İkisinin de sağ yarısı birlikte dönüyor. Sarı kenar kapanınca kesitte kaç katman görüyorsun?",
          "Üçüncü katlamanın sonunda 16 katman var. Tek yaprakla başlayan denemede bu sayıya kaçıncı katlamada ulaşırsın?",
          "64 katmandan başlayarak ikiye böl. İlk satırda iki yaprak olduğu için 2’ye geldiğinde dur. Tek yaprakla başlayan denemeye göre adım sayısı değişti mi?",
        ],
      ],
    },
  );
  window.AcelyaScenes.register(b);
})();
