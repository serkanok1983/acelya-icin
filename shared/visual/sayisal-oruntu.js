// Her eğri kendi yineleme kuralından çizilir. Sabit yörüngeler bir kez hesaplanır.
(() => {
  const { C, U, part, clamp, L, F, ink, dash, arrow, tile, node, token, pathFn, note, axis, define } =
    window.AcelyaSayisal;
  const book = {},
    pi = Math.PI;
  function curve(g, p, color, width = 2) {
    if (p.length > 1) g.path(p, color, width);
  }
  function trace(g, p, t, col = C.ice, base = C.grid) {
    curve(g, p, base, 1);
    const n = Math.max(1, Math.min(p.length, Math.floor(1 + t * (p.length - 1))));
    curve(g, p.slice(0, n), col, 2);
    token(g, ...p[n - 1], C.sun, 5);
  }
  function iterate(z, c) {
    return [z[0] * z[0] - z[1] * z[1] + c[0], 2 * z[0] * z[1] + c[1]];
  }
  function orbit(z, c, n) {
    const pts = [z];
    for (let i = 0; i < n; i++) {
      z = iterate(z, c);
      pts.push(z);
      if (Math.hypot(...z) > 3.5) break;
    }
    return pts;
  }
  const fractalLayers = new Map();
  function fractal(kind, c) {
    const key = kind + c.join();
    if (fractalLayers.has(key)) return fractalLayers.get(key);
    const can = document.createElement("canvas");
    can.width = 332;
    can.height = 240;
    const ctx = can.getContext("2d"),
      im = ctx.createImageData(can.width, can.height);
    for (let j = 0; j < can.height; j++)
      for (let i = 0; i < can.width; i++) {
        const X = kind === "m" ? -2.2 + i / 100 : -1.66 + i / 100,
          Y = 1.2 - j / 100,
          cr = kind === "m" ? X : c[0],
          ci = kind === "m" ? Y : c[1];
        let x = kind === "m" ? 0 : X,
          y = kind === "m" ? 0 : Y,
          k = 0;
        for (; k < 70 && x * x + y * y <= 4; k++) {
          const nx = x * x - y * y + cr;
          y = 2 * x * y + ci;
          x = nx;
        }
        const v = k === 70 ? 0 : Math.min(1, Math.log(1 + k) / 3.8),
          o = 4 * (j * can.width + i);
        im.data[o] = k === 70 ? 12 : 21 + 187 * v * v;
        im.data[o + 1] = k === 70 ? 28 : 56 + 158 * v;
        im.data[o + 2] = k === 70 ? 40 : 78 + 96 * v;
        im.data[o + 3] = 255;
      }
    ctx.putImageData(im, 0, 0);
    fractalLayers.set(key, can);
    return can;
  }
  define(
    book,
    "mandelbrot-fraktali",
    "Bir harita, iki farklı sıfır yörüngesi",
    "Soldaki her nokta farklı bir c değeridir. Sağda seçilen c için sıfırın z² + c kuralıyla izlediği yolu tek tek kur.",
    [
      [
        "Sıfırdan başla",
        "Haritadaki işaret bir parametre seçer. Sağdaki başlangıç noktası her iki deneyde de sıfırdır.",
      ],
      [
        "Karesini al, c ekle",
        "c = −1 seçilince sıfır ve −1 birbirine gider gelir. c = 0,5 seçilince ilk küçük adımlardan sonra noktalar dışarı kaçar.",
      ],
      [
        "Kaçış tanığını ara",
        "|z| değeri 2’yi geçerse bu parametre için kaçış kesindir. Haritanın sonlu sayıda adımda karanlık kalan noktaları bu testte kaçmamıştır.",
      ],
    ],
    (g, t) => {
      const c = g.choice ? 0.5 : -1;
      g.ctx.drawImage(fractal("m", [0, 0]), 45, 65, 332, 240);
      g.circle(45 + (c + 2.2) * 100, 185, 7, null, C.sun, 3);
      const pts = orbit([0, 0], [c, 0], 10),
        k = Math.min(pts.length - 1, t * (pts.length - 1)),
        i = Math.floor(k),
        scale = 55,
        X = (v) => 510 + v * scale;
      g.line(409, 187, 742, 187, C.dim, 2);
      for (let v = -1; v <= 4; v++) {
        g.line(X(v), 181, X(v), 193, C.dim, 2);
        ink(g, X(v), 222, v, 16);
      }
      pts.slice(0, i + 1).forEach(([x]) => g.circle(X(x), 187, 4, C.ice));
      const val = L(pts[i][0], pts[Math.min(i + 1, pts.length - 1)][0], k - i);
      token(g, Math.min(752, X(val)), 187, C.sun, 8);
      ink(g, 574, 279, "z ≈ " + F(val, 3), 21);
      note(g, "Sol · c düzlemi      Sağ · yörünge", "c = " + F(c));
    },
    {
      label: "Parametre",
      options: ["−1", "0,5"],
      results: [
        "Sıfırın karesine −1 eklenince −1, sonraki adımda yeniden 0 elde edilir. İşaret iki nokta arasında döner ve yörünge sınırlı kalır.",
        "Sıfırdan başlayan işaret beşinci adımda yaklaşık 3,153’e gelir. Kaçış eşiği olan 2’yi aşması bu parametrenin Mandelbrot kümesinin dışında kaldığını gösterir.",
      ],
    },
  );
  define(
    book,
    "julia-fraktali",
    "Aynı makinede iki başlangıç",
    "Bir Julia resminde kural her piksel için aynıdır. Pikselin kendisi başlangıç değeridir. İki noktayı aynı makineye bırak.",
    [
      [
        "Kuralı sabitle",
        "Bu resimde c = −1. Noktaların hepsi z² − 1 kuralına göre izlenir. Altın halka başlangıç konumunu seçer.",
      ],
      ["İzi çıkar", "Sıfır ve −1 arasında kapanan yolu, 1,8’den başlayan ve büyüyen yolla karşılaştır."],
      [
        "Sınırı tanı",
        "Koyu bölge sınırlı kalan başlangıçların sonlu yinelemeyle çizilmiş görünümüdür. Julia kümesi dolu kümenin sınırında yer alır.",
      ],
    ],
    (g, t) => {
      const z = g.choice ? 1.8 : 0,
        pts = orbit([z, 0], [-1, 0], 7),
        u = t * (pts.length - 1),
        i = Math.floor(u),
        val = L(pts[i][0], pts[Math.min(i + 1, pts.length - 1)][0], u - i);
      g.ctx.drawImage(fractal("j", [-1, 0]), 46, 65, 353, 240);
      const markerX = 46 + ((Math.min(z, 1.63) + 1.66) * 353) / 3.32;
      g.circle(markerX, 185, 7, null, C.sun, 2);
      if (z > 1.65) arrow(g, markerX - 2, 185, markerX + 13, 185, C.sun);
      ink(g, 566, 98, "z ↦ z² − 1", 30, C.white);
      let scale = 50;
      axis(g, 436, 240, 306, 108);
      dash(g, 436 + 2 * scale + 55, 150, 436 + 2 * scale + 55, 247, C.red);
      token(g, Math.min(740, 491 + scale * val), 237, C.ice, 9);
      ink(g, 574, 285, "z ≈ " + F(val, 2), 22);
      note(g, "Parametre c = −1", "Başlangıç · " + F(z));
    },
    {
      label: "İlk nokta",
      options: ["0", "1,8"],
      results: [
        "Sıfırdan başlayan işaret −1’e geçer ve sonraki adımda sıfıra döner. İki noktalı yörünge sınırlıdır.",
        "1,8’den başlayan işaret ilk adımda 2,24’e, ikincide yaklaşık 4,018’e ulaşır. Başlangıç noktası dolu Julia kümesinin dışındadır.",
      ],
    },
  );
  function koch(p) {
    let out = [];
    for (let i = 1; i < p.length; i++) {
      const [x, y] = p[i - 1],
        [X, Y] = p[i],
        dx = (X - x) / 3,
        dy = (Y - y) / 3,
        a = [x + dx, y + dy],
        b = [x + 2 * dx, y + 2 * dy];
      out.push(
        [x, y],
        a,
        [a[0] + dx * 0.5 + (dy * Math.sqrt(3)) / 2, a[1] + dy * 0.5 - (dx * Math.sqrt(3)) / 2],
        b,
      );
    }
    out.push(p.at(-1));
    return out;
  }
  define(
    book,
    "koch-kar-tanesi",
    "Tek kenardan büyüyen kar tanesi",
    "Her kenarın ortadaki üçte birlik parçasını çıkar. Açılan yere dışa doğru bir eşkenar üçgenin iki kenarını yerleştir. Her küçük kenar aynı dönüşümü geçirdiğinde yeni sınırın uzunluğunu eski sınırın üzerinde okuyabilirsin.",
    [
      [
        "Kenar seç",
        "Üçgenin her kenarını üç eşit parçaya böl. Bir kenarın ortası yeni çıkıntının oturacağı tabandır.",
      ],
      [
        "Ortayı dışarı kaldır",
        "Orta üçte birin yerine aynı boyda iki kenar geliyor. Üç birimlik yol artık dört birim.",
      ],
      [
        "Kuralı tekrarla",
        "Her adımda dört kat daha çok kenar oluşur ve her kenar üçte bir uzunluktadır. Çevre her turda 4/3 katına çıkar.",
      ],
    ],
    (g, t) => {
      let p = g.choice
          ? [
              [183, 255],
              [610, 255],
            ]
          : [
              [401, 67],
              [526, 283],
              [276, 283],
              [401, 67],
            ],
        step = Math.min(3, Math.floor(t * 3.999)),
        u = t === 1 ? 1 : t * 4 - step;
      for (let i = 0; i < step; i++) p = koch(p);
      curve(g, p, C.grid, 1);
      let next = koch(p);
      for (let i = 0; i < p.length - 1; i++) {
        const j = i * 4;
        next[j + 2] = [
          L((p[i][0] + p[i + 1][0]) / 2, next[j + 2][0], u),
          L((p[i][1] + p[i + 1][1]) / 2, next[j + 2][1], u),
        ];
      }
      curve(g, next, C.ice, step < 2 ? 3 : 1.8);
      note(g, "Yeni üçgenler bir önceki sınıra eklenir", "Tam katman · " + (step + (u >= 1 ? 1 : 0)));
    },
    {
      label: "Başlangıç sınırı",
      options: ["Kapalı üçgen", "Açık doğru parçası"],
      results: [
        "Üç kenarın her biri dört kez dörde ayrılınca kapalı sınırda 768 küçük kenar oluşur.",
        "Tek doğru parçasından aynı kural 256 küçük kenar üretir. İki uç açık kalır.",
      ],
      captions: [
        null,
        [
          "Tek bir doğru parçasını üçe böl. Bu kez iki uç birbirine bağlı değildir.",
          null,
          "Her turda uzunluk yine 4/3 katına çıkar. Dördüncü turda 256 kenar uçları açık bir yol oluşturur.",
        ],
      ],
    },
  );
  function hilbert(n, d) {
    let x = 0,
      y = 0;
    for (let s = 1, z = d; s < n; s *= 2, z = Math.floor(z / 4)) {
      const rx = 1 & (z >> 1),
        ry = 1 & (z ^ rx);
      if (ry === 0) {
        if (rx === 1) {
          x = s - 1 - x;
          y = s - 1 - y;
        }
        [x, y] = [y, x];
      }
      x += s * rx;
      y += s * ry;
    }
    return [x, y];
  }
  define(
    book,
    "hilbert-egrisi",
    "Bir yol dört odadan nasıl çıkar?",
    "Dört mahalleyi dört renkle göster. Her birinde aynı küçük yolu izle. Komşu mahallelerin kapıları birleşecek şekilde bazı kopyalar döner.",
    [
      [
        "Dört odayı gör",
        "Büyük kare dört eş parçaya ayrılır. Seçilen düzeye göre her mahallede dört veya on altı kat daha küçük bloklar vardır.",
      ],
      [
        "Kapıları birleştir",
        "İz mahalle sınırını geçtiğinde iki uç aynı kenar boyunca komşudur. Yol hiçbir hücreyi ikinci kez ziyaret etmez.",
      ],
      [
        "Son odaya ulaş",
        "Sonlu resim bütün hücre merkezlerini ziyaret eder. Düzey arttıkça bu merkezler karede sıklaşır.",
      ],
    ],
    (g, t) => {
      const n = g.choice ? 32 : 8,
        s = 261 / n,
        p = [],
        pal = [C.ice, C.sun, C.red, C.sky];
      for (let i = 0; i < n * n; i++) {
        const [x, y] = hilbert(n, i);
        p.push([238 + (x + 0.5) * s, 53 + (y + 0.5) * s]);
      }
      for (let i = 0; i < 4; i++) {
        const pts = p.slice((i * n * n) / 4, ((i + 1) * n * n) / 4);
        curve(g, pts, C.grid, 1);
        const nShow = Math.round(t * (p.length - 1)) - (i * n * n) / 4;
        curve(g, pts.slice(0, Math.max(0, nShow + 1)), pal[i], n > 8 ? 2 : 4);
        if (i && nShow >= 0) g.line(...p[(i * n * n) / 4 - 1], ...pts[0], C.white, 2);
      }
      token(g, ...p[Math.floor(t * (p.length - 1))], C.white, 5);
      ink(g, 625, 181, n + " × " + n, 26, C.sun);
      note(g, "Bir yürüyüş, dört bağlı kopya", p.length + " hücre");
    },
    {
      label: "Izgara",
      options: ["8 × 8", "32 × 32"],
      results: [
        "İz dört bölgeyi birbirine bağlar. Son karede 8 × 8 ızgaranın 64 hücre merkezinden birer kez geçmiştir.",
        "Aynı karede 32 × 32 ızgaranın 1.024 hücre merkezi ziyaret edilir. Sıklaşan yol, bölgelerin arasında yine komşu hücrelerden geçer.",
      ],
    },
  );
  const fernSets = new Map();
  let drawnFern,
    fernCanvas,
    fernCount = 0;
  function drawFern(g, points, count, colors) {
    if (!fernCanvas) {
      fernCanvas = document.createElement("canvas");
      fernCanvas.width = 580;
      fernCanvas.height = 570;
    }
    const context = fernCanvas.getContext("2d");
    if (points !== drawnFern || count < fernCount) {
      drawnFern = points;
      context.clearRect(0, 0, fernCanvas.width, fernCanvas.height);
      fernCount = 0;
    }
    for (let i = fernCount; i < count; i++) {
      const [x, y, rule] = points[i];
      context.fillStyle = colors[rule];
      context.fillRect(262 + 88 * x, 552 - 54 * y, 3.4, 3.4);
    }
    fernCount = count;
    g.ctx.drawImage(fernCanvas, 217, 43, 290, 285);
  }
  function leaves(alternate) {
    if (fernSets.has(alternate)) return fernSets.get(alternate);
    let x = 0,
      y = 0,
      seed = 43882;
    const fern = [];
    for (let k = 0; k < 13500; k++) {
      seed = (1664525 * seed + 1013904223) >>> 0;
      const r = seed / 4294967296;
      let X, Y, id;
      if (r < 0.01) {
        X = 0;
        Y = 0.16 * y;
        id = 0;
      } else if (r < (alternate ? 0.7 : 0.86)) {
        X = 0.85 * x + 0.04 * y;
        Y = -0.04 * x + 0.85 * y + 1.6;
        id = 1;
      } else if (r < (alternate ? 0.85 : 0.93)) {
        X = 0.2 * x - 0.26 * y;
        Y = 0.23 * x + 0.22 * y + 1.6;
        id = 2;
      } else {
        X = -0.15 * x + 0.28 * y;
        Y = 0.26 * x + 0.24 * y + 0.44;
        id = 3;
      }
      x = X;
      y = Y;
      if (k > 20) fern.push([x, y, id]);
    }
    fernSets.set(alternate, fern);
    return fern;
  }
  define(
    book,
    "barnsley-egreltiotu",
    "Dört kuraldan bir yaprağın izleri",
    "Her adımda bir dönüşüm seçiliyor. Son noktanın rengi hangi dönüşümün onu yaprağın o parçasına götürdüğünü gösteriyor.",
    [
      [
        "Sapı ayırt et",
        "İlk dönüşüm noktaları ince bir gövdeye sıkıştırır. En sık seçilen dönüşüm eğreltiotunun üst tarafını tekrar tekrar kopyalar.",
      ],
      [
        "Yan yaprakları bul",
        "İki seyrek dönüşüm küçük kopyaları gövdenin iki yanına yerleştirir. Renkleri izleyerek rollerini ayır.",
      ],
      [
        "İzi yoğunlaştır",
        "Tek tek sıçrayan bir yörünge yeterince izlendiğinde yaprağın ayrıntıları belirir. Noktaların yoğunluğu seçilme sıklığına bağlıdır.",
      ],
    ],
    (g, t) => {
      const pts = leaves(g.choice),
        N = Math.floor(160 + t * (pts.length - 160)),
        col = [C.sun, C.ice, C.sky, C.red];
      drawFern(g, pts, N, col);
      [
        "Sap · %1",
        g.choice ? "Üst kopya · %69" : "Üst kopya · %85",
        g.choice ? "Sol kopya · %15" : "Sol kopya · %7",
        g.choice ? "Sağ kopya · %15" : "Sağ kopya · %7",
      ].forEach((s, i) => {
        g.circle(548, 92 + i * 56, 6, col[i]);
        ink(g, 566, 98 + i * 56, s, 18, C.white, "left");
      });
      note(g, "Aynı başlangıç ve seçim dizisiyle yeniden oynar", F(N, 0) + " iz");
    },
    {
      label: "Yan kopyaların seçilme sıklığı",
      options: ["Her biri %7", "Her biri %15"],
      results: [
        "Yan kopyalar toplam %14 olasılıkla seçilir. Noktalar daha çok üst kopyalarda birikir.",
        "Yan kopyaların toplam olasılığı %30 olur. Aynı dönüşümlerle yan dallarda daha sık iz görürsün.",
      ],
      captions: [
        null,
        [
          "Sapın olasılığı %1. Üst kopya bu kez sıçramaların %69’unu alır.",
          "Sol ve sağ kopyalar ayrı ayrı %15 olasılıkla seçilir. Mavi ve kırmızı izlerin sıklığını karşılaştır.",
          null,
        ],
      ],
    },
  );
  function lorenz() {
    let x = 0.2,
      y = 0.4,
      z = 0.6;
    const pts = [];
    const f = (a, b, c) => [10 * (b - a), a * (28 - c) - b, a * b - (8 * c) / 3],
      dt = 0.006;
    for (let i = 0; i < 3700; i++) {
      const k = f(x, y, z),
        m = f(x + (dt * k[0]) / 2, y + (dt * k[1]) / 2, z + (dt * k[2]) / 2);
      x += dt * m[0];
      y += dt * m[1];
      z += dt * m[2];
      if (i > 260) pts.push([x, y, z]);
    }
    return pts;
  }
  let flow;
  const trajectory = () => flow || (flow = lorenz());
  define(
    book,
    "lorenz-cekici",
    "Aynı yörünge iki kanada nasıl geçiyor?",
    "Bir noktayı Lorenz sisteminin hız alanına bırak. Kuyruğundaki turkuaz iz, daha önce hangi kanatta döndüğünü gösteriyor.",
    [
      [
        "Hızla ilerle",
        "İlk daire boyunca noktanın yönü yumuşakça değişiyor. Çizginin her parçası bir önceki durumdan hesaplanır.",
      ],
      [
        "Kanadı değiştir",
        "Orta bölgeye gelen iz bazen öbür kanada geçer. İki kıvrım arasında atlamış görünen nokta kesintisiz bir yörünge izler.",
      ],
      [
        "Kuyruğu izle",
        "Aynı resimde üst üste gelen yollar uzayda farklı yüksekliklerde olabilir. Bu izdüşüm x ve z koordinatlarını gösterir.",
      ],
    ],
    (g, t) => {
      const p = trajectory(),
        n = Math.floor(t * (p.length - 1)),
        proj = ([x, y, z]) => [400 + (g.choice ? -1 : 1) * 11.5 * x, 321 - 5.4 * z];
      curve(g, p.filter((_, i) => i % 4 === 0).map(proj), C.grid, 1);
      curve(g, p.slice(Math.max(0, n - 350), n + 1).map(proj), C.ice, 3);
      token(g, ...proj(p[n]), C.sun, 8);
      note(g, "Lorenz akışı · x ve z izdüşümü", "z ≈ " + F(p[n][2], 1));
    },
    {
      label: "Başlangıç koordinatları",
      options: ["(0,2; 0,4; 0,6)", "(−0,2; −0,4; 0,6)"],
      results: [
        "Pozitif x ve y ile başlayan iz, xz izdüşümünde bir kanada kıvrılır. Zamanı durdurup işaretin yüksekliğine bak.",
        "x ve y’nin işaretlerini birlikte değiştirince aynı andaki iz aynalanır. z ve işaretin yüksekliği korunur.",
      ],
    },
  );
  define(
    book,
    "lorenz-cekici2",
    "Kesit levhasına düşen geçiş izleri",
    "Bir levhayı z = 27 düzlemine yerleştir. Yörünge bu düzlemi seçtiğin yönde geçtiğinde levhada bir nokta bırak.",
    [
      [
        "Levhayı yerleştir",
        "Soldaki çizimde kesit bir yatay doğru gibi görünür. Yörünge bu yüksekliğe farklı yönlerden gelebilir.",
      ],
      [
        "Tek yönü seç",
        "Yalnızca z değeri büyürken gerçekleşen geçişleri say. Sağdaki levhada her işaret geçişin x ve y koordinatlarıdır.",
      ],
      [
        "İzi ve kesiti karşılaştır",
        "Sürekli akıştan ayrık bir dizi elde ettin. Çizgi üzerindeki her örnek kesitte bir işaret bırakmaz.",
      ],
    ],
    (g, t) => {
      const p = trajectory(),
        n = Math.floor(t * (p.length - 1)),
        proj = ([x, y, z]) => [218 + 7 * x, 314 - 4.9 * z],
        draw = p
          .slice(0, n + 1)
          .filter((_, i) => i % 3 === 0)
          .map(proj);
      dash(g, 48, 314 - 4.9 * 27, 394, 314 - 4.9 * 27, C.sun);
      curve(g, draw, C.ice, 1.5);
      token(g, ...proj(p[n]), C.sun, 5);
      g.rect(449, 62, 279, 238, null, C.grid, 2);
      let count = 0;
      for (let i = 1; i <= n; i++) {
        const a = p[i - 1],
          b = p[i];
        if (g.choice ? a[2] > 27 && b[2] <= 27 : a[2] < 27 && b[2] >= 27) {
          const u = (27 - a[2]) / (b[2] - a[2]);
          token(g, 588 + 5.8 * L(a[0], b[0], u), 182 - 3.6 * L(a[1], b[1], u), C.sky, 3.5);
          count++;
        }
      }
      note(g, "Sol · xz      Sağ · kesitte xy", count + (g.choice ? " aşağı geçiş" : " yukarı geçiş"));
    },
    {
      label: "Kesitte kaydedilen yön",
      options: ["Yukarı geçiş", "Aşağı geçiş"],
      results: [
        "Levha yalnızca z büyürken kesişen noktaları kaydeder.",
        "Levha bu kez z azalırken kesişen noktaları toplar. Sağdaki işaretlerin yerleri değişirken soldaki yörünge aynıdır.",
      ],
      captions: [
        null,
        [
          null,
          "Yalnız z değeri küçülürken geçilen noktaları kaydet. Sağ panel her geçişin x ve y konumunu gösterir.",
          null,
        ],
      ],
    },
  );
  define(
    book,
    "mandelbrot+lorenz",
    "Adım atan nokta ve akan nokta",
    "Bir panelde kural bir sonraki değeri doğrudan veriyor. Ötekinde hız alanını izleyen yörünge aradaki konumlardan geçiyor.",
    [
      [
        "Ayrık kuralı seç",
        "Solda z ↦ z² − 1 kuralı sıfırı −1’e, −1’i sıfıra gönderir. Aradaki ince bağ yalnızca ardışıklığı gösterir.",
      ],
      [
        "Sürekli akışı izle",
        "Sağda Lorenz çözümünün izdüşümü küçük zaman adımlarıyla hesaplanır. İz boyunca ara durumlar vardır.",
      ],
      [
        "Zamanı ayır",
        "Soldaki sayacın bir adım ilerlemesi yeni bir değer üretir. Sağdaki işaret sürekli bir zaman aralığının çözümünü örnekler.",
      ],
    ],
    (g, t) => {
      const k = Math.floor(t * 8),
        x = !g.choice && k % 2 ? 118 : 309;
      if (!g.choice) dash(g, 118, 186, 309, 186);
      [118, 309].forEach((a, i) => {
        if (!g.choice || i) node(g, a, 186, 22, i ? "0" : "−1");
      });
      g.circle(x, 186, 33, null, C.sun, 3);
      const p = trajectory(),
        pts = p
          .slice(0, 1250)
          .filter((_, i) => i % 3 === 0)
          .map(([x, y, z]) => [586 + x * 6.2, 293 - z * 4.5]);
      trace(g, pts, t);
      note(g, "Sol · yineleme " + k, "Sağ · sürekli akış");
    },
    {
      label: "Sol paneldeki ayrık kural",
      options: ["z² − 1", "z²"],
      results: [
        "Sıfırdan başlayan işaret −1 ile 0 arasında iki adımda bir geri döner.",
        "Sıfırın karesi sıfırdır. Sayaç ilerlerken işaret aynı noktada kalır. Sağdaki akış iki deneyde de aynıdır.",
      ],
      captions: [
        null,
        [
          "Solda z ↦ z² seçildi. Sıfır kendisine gönderildiği için her adımda aynı nokta işaretlenir.",
          null,
          "Sol panelde her adımda tekrar hesap yapılır. Sabit noktada sonucun değişmemesini sağdaki sürekli hareketle karşılaştır.",
        ],
      ],
    },
  );
  define(
    book,
    "sierpinski-fraktali-peano-egrisi-altin-oran",
    "Bir üçgenin dörtte biri nereye gider?",
    "Kenarların orta noktalarını birleştir. Ortada kalan ters üçgeni çıkar. İşlemi bütün dolu üçgenlerde tekrarlayarak kaç parça kaldığını gör.",
    [
      ["Ortayı aç", "Büyük eşkenar üçgenin kenar orta noktaları, alanı eşit dört küçük üçgen oluşturur."],
      [
        "Üç köşeyi koru",
        "Her dolu üçgende ortadaki kısım açılır. Silinen bölgenin rengi kâğıdın zeminine döner.",
      ],
      [
        "Alanı izle",
        "Kalan üçgen sayısı her adımda üç katına çıkar, toplam alan önceki alanın dörtte üçü olur.",
      ],
    ],
    (g, t) => {
      const generations = g.choice ? 3 : 6,
        depth = Math.min(generations - 1, Math.floor(t * generations)),
        u = t === 1 ? 1 : t * generations - depth;
      function shape(x, y, s, n) {
        const h = (s * Math.sqrt(3)) / 2;
        if (n === 0) {
          g.path(
            [
              [x, y],
              [x + s, y],
              [x + s / 2, y - h],
            ],
            null,
            0,
            C.ice,
            true,
          );
          const a = [x + s / 2, y - h / 3],
            ends = [
              [x + s / 4, y - h / 2],
              [x + (3 * s) / 4, y - h / 2],
              [x + s / 2, y],
            ];
          g.path(
            ends.map(([X, Y]) => [L(a[0], X, u), L(a[1], Y, u)]),
            null,
            0,
            C.night,
            true,
          );
          return;
        }
        shape(x, y, s / 2, n - 1);
        shape(x + s / 2, y, s / 2, n - 1);
        shape(x + s / 4, y - h / 2, s / 2, n - 1);
      }
      shape(230, 316, 311, depth);
      note(g, "Her turda üç kopya, her biri yarı boyda", "Tam tur · " + (depth + (u >= 1 ? 1 : 0)));
    },
    {
      label: "Tamamlanan tur sayısı",
      options: ["Altı tur", "Üç tur"],
      results: [
        "Altıncı turda 729 üçgen kalır. Birlikte başlangıç alanının 729/4096’sını kaplarlar.",
        "Üçüncü turda 27 üçgen başlangıç alanının 27/64’ünü kaplar.",
      ],
    },
  );
  function subdivide(tris) {
    const phi = (1 + Math.sqrt(5)) / 2,
      A = (p, q) => [L(p[0], q[0], 1 / phi), L(p[1], q[1], 1 / phi)],
      out = [];
    for (const [type, a, b, c] of tris) {
      if (!type) {
        const p = A(a, b);
        out.push([0, c, p, b], [1, p, c, a]);
      } else {
        const q = A(b, a),
          r = A(b, c);
        out.push([1, r, c, a], [1, q, r, b], [0, r, q, a]);
      }
    }
    return out;
  }
  define(
    book,
    "penrose-dosemesi",
    "Bir dilimden bütün çarka",
    "İnce Robinson üçgenlerini altın, geniş olanları turkuaz renkte izle. Tek bir dilimi bölerek bütün çarkın parçalarını nasıl sayabilirsin?",
    [
      [
        "İlk bölmeyi izle",
        "Çarkın on dilimi aynı ince üçgenden oluşur. Bir kenarı altın orana göre bölen noktayı karşı köşeye birleştir. Bir ince ve bir geniş üçgen elde edersin.",
      ],
      [
        "Geniş üçgeni böl",
        "Geniş üçgende iki yeni sınır çiziliyor. Bir ince, iki geniş üçgen çıkıyor. Her iki tür de birer ince üçgen verdiğine göre sonraki ince üçgen sayısını nasıl bulursun?",
      ],
      [
        "Oranı karşılaştır",
        "Aynı bölmeyi beş kez uygula. Tek dilimin sayılarıyla çarktaki sayıları karşılaştır. Geniş üçgenlerin sayısını ince üçgenlerin sayısına böldüğünde on kat fark neden kayboluyor?",
      ],
    ],
    (g, t) => {
      let tris = [];
      const cx = g.choice ? 81 : 260, cy = 181, radius = g.choice ? 390 : 146;
      for (let i = 0; i < (g.choice ? 1 : 10); i++) {
        const pt = v => [cx + radius * Math.cos(v * pi / 5), cy + radius * Math.sin(v * pi / 5)];
        let a = pt(i - 0.5), b = pt(i + 0.5);
        if (i % 2 === 0) [a, b] = [b, a];
        tris.push([0, [cx, cy], a, b]);
      }
      const depth = Math.floor(5 * t), u = 5 * t - depth;
      for (let i = 0; i < depth; i++) tris = subdivide(tris);
      const paint = ([type, a, b, c]) =>
        g.path([a, b, c], C.night, 1.3, type ? "#298e88" : "#dca95b", true);
      tris.forEach(paint);
      const thin = tris.filter(([type]) => !type).length, wide = tris.length - thin;
      if (u > 0) {
        // Bölme doğrularını yeni üçgenlerin ortak kenarlarından al.
        const next = subdivide(tris);
        let index = 0;
        const cut = (a, b, k) => {
          if (!k) return;
          const x = L(a[0], b[0], k), y = L(a[1], b[1], k);
          g.line(...a, x, y, C.white, 2.8 - 0.36 * depth);
          if (depth < 3) token(g, x, y, C.white, 4);
        };
        for (const [type] of tris) {
          const [, a, b, c] = next[index];
          if (type) {
            cut(c, a, part(u, 0, 0.42));
            cut(a, next[index + 1][1], part(u, 0.42, 0.84));
          } else cut(a, b, part(u, 0, 0.84));
          index += type ? 3 : 2;
        }
        g.ctx.save();
        g.ctx.globalAlpha = part(u, 0.66, 1);
        next.forEach(paint);
        g.ctx.restore();
      }
      ink(g, 625, 65, "Tamamlanan kuşak  " + depth, 20);
      const row = (label, n, y, col) => {
        ink(g, 508, y, label, 22, col, "left");
        ink(g, 736, y, n, 25, col, "right");
        g.rect(508, y + 15, 228, 11, C.tile);
        g.rect(508, y + 15, 228 * n / tris.length, 11, col);
      };
      row("İnce", thin, 121, C.sun);
      row("Geniş", wide, 202, C.ice);
      ink(g, 621, 281, "Geniş / ince", 21, C.dim);
      ink(g, 621, 314, F(wide / thin, 4), 27);
      note(g, "İnce → 1 ince + 1 geniş", "Geniş → 1 ince + 2 geniş");
    },
    {
      label: "İlk döşeme",
      options: ["On dilimli çark", "Tek ince üçgen"],
      results: [
        "Beş bölünmeden sonra çarkta 340 ince, 550 geniş üçgen vardır.",
        "Tek ince üçgenden aynı beş bölünmeyle 34 ince, 55 geniş üçgen çıkar.",
      ],
      captions: [
        null,
        ["Çarkın tek dilimine yakından bak. Kenarı altın orana göre bölen noktayı karşı köşeye birleştirince bir ince, bir geniş üçgen çıkar.", null, null],
      ],
    },
  );
  define(
    book,
    "lissajous",
    "İki gölgenin birlikte çizdiği düğüm",
    "Bir noktanın yatay ve düşey koordinatını iki bağımsız salınımdan al. Frekans oranı tam sayı oranı olunca iz kendi başına döner.",
    [
      [
        "İki salınım seç",
        "Üst cetvel yatay, sol cetvel düşey konumu ölçer. İki işaret aynı zaman saatine bağlıdır.",
      ],
      ["Kesişimi izle", "Cetvellerden gelen kesikli doğruların buluştuğu yer hareketli kalemin konumudur."],
      [
        "Döngüyü kapat",
        "Bir tam ortak periyodun sonunda her iki salınım aynı başlangıç durumuna ulaşır. Frekans oranını değiştirerek düğümleri karşılaştır.",
      ],
    ],
    (g, t) => {
      const a = g.choice ? 3 : 2,
        b = g.choice ? 4 : 3,
        pt = (v) => [412 + 180 * Math.sin(U * a * v + 0.32), 199 + 105 * Math.sin(U * b * v)],
        p = pt(t);
      pathFn(g, pt, 0, t, C.ice, 3, 320);
      g.line(212, 58, 612, 58, C.grid, 2);
      g.line(164, 82, 164, 308, C.grid, 2);
      dash(g, p[0], 58, ...p);
      dash(g, 164, p[1], ...p);
      token(g, p[0], 58, C.sun);
      token(g, 164, p[1], C.sky);
      token(g, ...p, C.white, 6);
      note(g, "Yatay ve düşey konumun kesişimi", "Frekans oranı · " + a + " / " + b);
    },
    {
      label: "Frekanslar",
      options: ["2 ve 3", "3 ve 4"],
      results: [
        "Yatay işaret iki, düşey işaret üç tam salınım yapar. İkisi birlikte başlangıca döndüğünde çizgi kapanır.",
        "Yatay işaret üç, düşey işaret dört tam salınım yapar. Ortak sürenin sonunda daha çok kıvrım taşıyan kapalı bir iz oluşur.",
      ],
    },
  );
  window.AcelyaScenes.register(book);
})();
