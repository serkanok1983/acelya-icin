// Her eğri kendi yineleme kuralından çizilir. Sabit yörüngeler bir kez hesaplanır.
(() => {
  const { C, U, part, clamp, L, F, ink, dash, arrow, tile, node, token, pathFn, note, axis, define } =
    window.AcelyaSayisal;
  const book = {},
    pi = Math.PI;
  function curve(g, p, color, width = 2) {
    if (p.length > 1) g.path(p, color, width);
  }
  // Bir piksel bir deneyi başlatır. İki düzlem için de eksenler eş ölçekli.
  const backgrounds = new Map();
  function field(julia) {
    if (backgrounds.has(julia)) return backgrounds.get(julia);
    const can = document.createElement("canvas");
    can.width = 728;
    can.height = 544;
    const ctx = can.getContext("2d"), im = ctx.createImageData(can.width, can.height);
    const scale = julia ? 89 : 103, origin = julia ? 182 : 234;
    for (let j = 0; j < can.height; j++) {
      const Y = (136 - (j + 0.5) / 2) / scale;
      for (let i = 0; i < can.width; i++) {
        const X = ((i + 0.5) / 2 - origin) / scale;
        const cr = julia ? -1 : X, ci = julia ? 0 : Y;
        let x = julia ? X : 0, y = julia ? Y : 0, n = 0;
        while (n < 96 && x*x + y*y <= 4) {
          const nx = x*x - y*y + cr;
          y = 2*x*y + ci;
          x = nx;
          n++;
        }
        const offset = 4 * (j * can.width + i);
        if (x*x + y*y > 4) {
          // Katmanlar aynı adımda kaçan noktaları, parlak uçlar ince sınırları gösterir.
          const depth = Math.log1p(n) / Math.log(97);
          const glow = Math.min(1, 1.9 * depth) ** 1.65;
          const band = 0.86 + 0.14 * Math.cos(n * 2.4);
          im.data[offset] = 16 + 230 * glow ** 2;
          im.data[offset+1] = 38 + 183 * glow * band;
          im.data[offset+2] = 64 + 121 * Math.sin(pi * depth) * band;
        } else {
          im.data[offset] = 7;
          im.data[offset+1] = 16;
          im.data[offset+2] = 26;
        }
        im.data[offset+3] = 255;
      }
    }
    ctx.putImageData(im, 0, 0);
    const result = {can, scale, origin};
    backgrounds.set(julia, result);
    return result;
  }
  function beacon(g, x, y, color, progress) {
    g.ctx.save();
    g.ctx.globalAlpha = 1 - progress;
    g.circle(x, y, 9 + progress * 13, null, color, 2);
    g.ctx.restore();
    g.circle(x, y, 7, color, "#0a1522", 2);
    g.circle(x, y, 2.4, C.white);
  }
  function quadratic(g, t, julia) {
    const c = julia || !g.choice ? -1 : 0.5;
    const start = julia && g.choice ? 1.8 : 0;
    const total = julia ? 2 : 5, u = t * (total + 1);
    const n = Math.min(total, Math.floor(u)), p = u - n;
    const values = [start];
    for (let i = 0; i < total; i++) values.push(values[i] ** 2 + c);
    const {can, scale, origin} = field(julia);
    g.rect(0, 0, 800, 400, "#0d1c29");
    const x0 = 21 + origin, mark = x0 + (julia ? start : c) * scale;
    ink(g, 203, 38, julia ? "İlk nokta   z₀ = " + F(start) : "Seçilen kural   c = " + F(c), 24, C.sun);
    g.ctx.drawImage(can, 21, 57, 364, 272);
    g.line(23, 193, 383, 193, "#c8e0eb66", 1.5);
    for (let x = -1; x <= 1; x++) {
      const tx = x0 + scale * x;
      g.line(tx, 186, tx, 201, C.dim, 2);
      ink(g, tx, 357, F(x), 21);
    }
    beacon(g, mark, 193, C.sun, p);
    ink(g, 203, 387, "Koyu alan   ·   96 adımda kaçış yok", 19, C.dim);
    const v = values[n], escaped = Math.abs(v) > 2;
    const color = escaped ? C.red : C.ice;
    ink(g, 592, 38, julia ? "Kural sabit   ·   z² − 1" : "Başlangıç sabit   ·   z₀ = 0", 23);
    // Bağ çizgisi ilerler, hesaplanan değer ancak yeni adımda değiştirilir.
    const X = i => 443 + i * (302 / total), Y = value => 208 - value * (julia ? 31 : 39);
    dash(g, 414, Y(2), 774, Y(2), C.red);
    ink(g, 419, Y(2)-10, "2", 20, C.red);
    g.line(416, Y(0), 772, Y(0), C.grid, 1.5);
    for (let i = 0; i <= total; i++) {
      const xx = X(i);
      ink(g, xx, 284, i, 22, i === n ? C.sun : i < n ? C.white : "#8ca7b9");
      g.line(xx, 258, xx, 252, C.grid, 2);
      if (i > n) continue;
      const yy = Y(values[i]);
      if (i > 0) g.line(X(i-1), Y(values[i-1]), xx, yy, C.ice, 3);
      if (i < n) g.circle(xx, yy, 5, C.ice);
    }
    if (n < total) {
      const f = part(p, 0.18, 1);
      dash(g, X(n), Y(v), L(X(n), X(n+1), f), L(Y(v), Y(values[n+1]), f), C.sun);
    }
    beacon(g, X(n), Y(v), color, p);
    const prefix = n ? F(values[n-1], 4) : "";
    const formula = n ? "(" + prefix + ")² " + (c < 0 ? "− 1" : "+ 0,5") + (n >= 4 ? " ≈ " : " = ") + F(v, 4) : "z₀ = " + F(start);
    ink(g, 593, 323, formula, 23, color);
    const status = n === 0 ? "Başlangıç" : escaped ? (julia && n === 2 ? "Kaçış ilk adımda kesindi" : "2 aşıldı   ·   kaçış kesin") :
      v === start ? "Başlangıca dönüş" : !g.choice && n > 2 ? "İki adımlı çevrim" : n + ". adım";
    ink(g, 593, 367, status, 22);
  }
  define(
    book, "mandelbrot-fraktali",
    "Sıfırın beş adımı",
    "Haritadaki sarı nokta c’yi seçiyor. Sağdaki sayılar adım numarası. Sıfırdan çıkan iz ilk kez hangi adımda bir değere geri dönecek ya da 2’yi aşacak?",
    [
      ["İlk adım", "Haritadaki işaret sabit. Sıfırın karesini alıp c’yi ekle. Sağda ilk noktadan sonra elde ettiğin sayı neden tam da c oldu?"],
      ["İkinci adım", "Hesaba son bulduğun sayıyla devam et. Aynı değere yeniden gelirsen ondan sonraki tüm adımları önceden söyleyebilir misin?"],
      ["Karar anı", "Kesikli yatay çizgi 2’yi gösteriyor. Bu örnekte bir adımın sonunda çizgiyi aşmak ile çizginin altında birkaç adım geçirmek sana ne kadar bilgi verir?"],
    ],
    (g,t) => quadratic(g,t,false),
    {
      label: "Parametre", options: ["−1", "0,5"],
      results: [
        "0’dan −1’e gittin, iki adımda 0’a döndün. Aynı giriş aynı sonucu ürettiği için bu iki değer sonsuza dek sırayla gelecek.",
        "Dördüncü değer yaklaşık 1,629. Beşinci değer 3,153’ü geçerek 2 eşiğini aşıyor. İlk dört adımda karar vermek erkendi.",
      ],
    },
  );
  define(
    book, "julia-fraktali",
    "Noktayı taşı, kuralı koru",
    "Sarı noktayı 0’dan 1,8’e taşı. Bu kez haritada değişen şey ilk sayı. İki hesapta da sayının karesinden bir çıkarıyorsun.",
    [
      ["Pikseli oku", "İlk noktanın gerçek eksendeki yerini bul. Her iki seçimde de sağ üstteki çarpma ve çıkarma işlemleri aynı."],
      ["İlk görüntü", "İlk hesabın sonucu hangi tarafta? Bu kuralda 2’yi aşan bir sayı bir sonraki adımda daha da büyür."],
      ["Bir adım daha", "İkinci sayı başlangıca mı döndü, daha mı uzağa gitti? Altın nokta hâlâ ilk sayıyı gösteriyor. Kaçışın ne zaman kesinleştiğini ayrıca işaretle."],
    ],
    (g,t) => quadratic(g,t,true),
    {
      label: "İlk nokta", options: ["0", "1,8"],
      results: [
        "0 → −1 → 0. Kuralı tekrar uygulamak aynı çifti üretir. Bu başlangıç dolu Julia kümesindedir. Sınırda olduğunu söylemek için ayrıca komşularına bakmak gerekir.",
        "1,8² − 1 = 2,24. İlk sonuç 2’yi aştığı için kaçış kesinleşti. İkinci adımda 4,0176’yı bulmak, büyümenin nasıl sürdüğünü gösterir.",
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
  // Atölyede kullanılan tohum, 100 hazırlık adımı ve dört dönüşüm.
  // Her koşulun yüzeyini ayrı tutmak, iki denemeyi yan yana sarmayı ucuzlatır.
  const ferns = new Map();
  function fern(choice) {
    if (ferns.has(choice)) return ferns.get(choice);
    let seed = 2026, x = 0, y = 0;
    const data = [], counts = [0,0,0,0], weights = choice ? [1,69,15,15] : [1,85,7,7];
    const colors = [C.sun, C.ice, C.sky, C.red];
    for (let i = -100; i < 10000; i++) {
      seed = (seed + 0x6D2B79F5) >>> 0;
      let a = Math.imul(seed ^ (seed >>> 15), seed | 1);
      a ^= a + Math.imul(a ^ (a >>> 7), a | 61);
      const u = ((a ^ (a >>> 14)) >>> 0) / 4294967296;
      const k = u < .01 ? 0 : u < (choice ? .70 : .86) ? 1 : u < (choice ? .85 : .93) ? 2 : 3;
      if (k === 0) [x,y] = [0,.16*y];
      if (k === 1) [x,y] = [.85*x+.04*y,-.04*x+.85*y+1.6];
      if (k === 2) [x,y] = [.2*x-.26*y,.23*x+.22*y+1.6];
      if (k === 3) [x,y] = [-.15*x+.28*y,.26*x+.24*y+.44];
      if (i >= 0) {
        counts[k]++;
        data.push({x: 153+33*x, y: 348-33*y, k, counts: counts.slice()});
      }
    }
    const canvas = document.createElement("canvas");
    canvas.width = 616;
    canvas.height = 714;
    const ctx = canvas.getContext("2d");
    let seen = 0;
    const sample = n => {
      if (seen > n) {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        seen = 0;
      }
      for (; seen < n; seen++) {
        const point = data[seen];
        ctx.fillStyle = colors[point.k];
        ctx.fillRect(2*point.x-1.5,2*point.y-1.5,3,3);
      }
      return {canvas, colors, data, weights};
    };
    ferns.set(choice, sample);
    return sample;
  }
  define(
    book, "barnsley-egreltiotu",
    "Bir yaprağın iki türlü sayımı",
    "Aynı dört kuralı binlerce kez uygula. Yüzde sütunu seçim olasılığını, sağındaki sayaç kaç kez o kuralın çıktığını gösteriyor. İkisi ne zaman birbirine yaklaşır?",
    [
      ["İlk yüz nokta", "İlk yüz kaydı say. En alttaki iki satır yan kopyaları veriyor. Toplamları beklediğin sayıya ne kadar yakın?"],
      ["İzi büyüt", "Halka sol alt dalın bir bölümünü büyütüyor. Yan kopyaları daha sık seçersen aynı yerdeki mavi izler nasıl değişir?"],
      ["On bin kaydı karşılaştır", "Dört kuralın da seçilme şansı var. Yan dallara daha çok nokta düştüğünde ana kopyanın sayacını kontrol et."],
    ],
    (g,t) => {
      const n = t < 1/3 ? 1 + Math.floor(t * 297) : Math.round(100 * 10 ** (3*t-1));
      const {canvas, data, weights, colors} = fern(g.choice)(n);
      const {x,y,k,counts} = data[n-1];
      g.rect(0,0,800,400,"#0c1e29");
      g.ctx.drawImage(canvas,0,0,308,357);
      g.circle(110,258,22,null,C.sky,1.5);
      dash(g,124,275,260,312,C.sky);
      g.circle(297,272,62,"#0b1821",C.sky);
      g.ctx.save();
      g.ctx.beginPath();
      g.ctx.arc(297,272,60,0,U);
      g.ctx.clip();
      g.ctx.drawImage(canvas,176,472,88,88,237,212,120,120);
      g.ctx.restore();
      beacon(g,x,y,colors[k],(3*t)%1);
      ink(g,589,39,"Son seçim   ·   " + ["Sap","Ana kopya","Sol dal","Sağ dal"][k],23,colors[k]);
      for (let j=0; j<4; j++) {
        const yy = 88 + j * 55, color = colors[j], width = 325;
        ink(g,421,yy,["Sap","Ana kopya","Sol dal","Sağ dal"][j],22,color,"left");
        ink(g,611,yy,"%"+weights[j],22,C.white);
        ink(g,748,yy,F(counts[j],0),22,C.white,"right");
        g.rect(422,yy+9,width,7,C.tile);
        g.rect(422,yy+9,width*counts[j]/n,7,color);
        const tx = 422 + width*weights[j]/100;
        g.line(tx,yy+5,tx,yy+20,C.white,2);
      }
      ink(g,586,326,"Yan dallar   " + F(counts[2]+counts[3],0) + " / " + F(n,0),23,C.sun);
      note(g,"Tohum 2026   ·   100 hazırlık adımı","Beklenen pay   %" + (g.choice ? 30 : 14));
    },
    {
      label:"Yan kopyaların seçilme sıklığı", options:["Her biri %7", "Her biri %15"],
      results:[
        "Yan dallarda 690 + 743 = 1.433 iz var. 10.000 seçimde beklenen sayı 1.400’dü. Bu tek örneğin payı %14,33.",
        "Sol dalda 1.553, sağda 1.540 nokta var. İkisinin payı %30,93 oldu. Ana kopyanın sıklığı düştü, dalı oluşturan dönüşümler aynı kaldı.",
      ],
    },
  );

  // Üç sahnenin saati laboratuvardaki RK4 adımlarına bağlıdır.
  const streams = new Map(), dt = .005;
  function stream(section) {
    if (streams.has(section)) return streams.get(section);
    const xyz = [section ? [1,1,1] : [.2,.4,.6]], hits = [];
    const rate = ([x,y,z]) => [10*(y-x), x*(28-z)-y, x*y-(8/3)*z];
    const shift = (v,k,h) => v.map((x,i)=>x+h*k[i]);
    for (let n = 1; n <= 4000; n++) {
      const v = xyz[n-1], a = rate(v), b = rate(shift(v,a,dt/2)), c = rate(shift(v,b,dt/2)), d = rate(shift(v,c,dt));
      const w = v.map((x,i)=>x+dt*(a[i]+2*b[i]+2*c[i]+d[i])/6);
      xyz.push(w);
      if (section && ((v[2] < 27 && w[2] >= 27) || (v[2] > 27 && w[2] <= 27))) {
        const fraction = (27-v[2])/(w[2]-v[2]), down = v[2] > 27;
        const point = [L(v[0],w[0],fraction),L(v[1],w[1],fraction),27];
        if ((down ? -1 : 1)*rate(point)[2] > 0) hits.push({index:n-1+fraction, point, down});
      }
    }
    const s = {xyz, hits};
    streams.set(section,s);
    return s;
  }
  function trail(g, xyz, project, n, color, end=4000) {
    // Sabit ince iz yolun tamamını gösterir. Kalınlaşan parça yakın geçmişi taşır.
    const track = [];
    for (let i=0; i<=end; i+=4) track.push(project(xyz[i]));
    curve(g,track,"#2c495b",1.25);
    for (let j=4; j>=0; j--) {
      const hi = n - j*32;
      if (hi < 1) continue;
      g.ctx.save();
      g.ctx.globalAlpha = 1 - j*.18;
      curve(g,xyz.slice(Math.max(0,hi-32),hi+1).map(project),color,3.5-j*.45);
      g.ctx.restore();
    }
  }
  define(
    book, "lorenz-cekici",
    "Bir kanattan ötekine yarım tur",
    "Turkuaz nokta seçtiğin başlangıçtan geliyor. Mercan renkli nokta öteki deneme. Yandan ve yukarıdan bakınca aynı hareketi nasıl tarif edersin?",
    [
      ["İki deneme", "İlk anda x ve y’nin işaretlerini birlikte değiştir. Sol çizimde turkuaz noktanın karşısında bir eş var. İkisini birleştiren çizginin eğimine bak."],
      ["Yukarıdan bak", "Sağdaki xy düzleminde iki noktayı birleştir. Bu doğru noktalardan biri dönerken de merkezden geçiyor mu?"],
      ["Denklemle denetle", "İki işareti ters çevirince x ile y’nin çarpımı değişmez. z’nin değişim hızı bu çarpıma ve z’ye bağlı. Aynı yükseklik tesadüf olabilir mi?"],
    ],
    (g,t) => {
      const {xyz} = stream(false), n = Math.round(t*4000), sign = g.choice ? -1 : 1;
      const xz = s => ([x,,z]) => [238+s*x*10,327-5.35*z];
      const xy = s => ([x,y]) => [623+s*x*5,191-s*y*4.6];
      const [x,y,z] = xyz[n];
      g.rect(0,0,800,400,"#0c1927");
      ink(g,235,35,"Yan görünüş   ·   x ve z",22);
      ink(g,623,35,"Üst görünüş   ·   x ve y",22);
      const left = xz(sign)(xyz[n]);
      for (const [project,cx,base] of [[xz,238,327],[xy,623,191]]) {
        const mirror = project(-sign), active = project(sign);
        g.line(cx,49,cx,331,C.grid,1.5);
        if (project === xy) g.line(485,base,761,base,C.grid,1.5);
        trail(g,xyz,mirror,n,C.red);
        trail(g,xyz,active,n,C.ice);
        const p=active(xyz[n]), q=mirror(xyz[n]);
        dash(g,...p,...q,C.white);
        g.circle(...q,7,C.red,C.night);
        beacon(g,...p,C.ice,(t*12)%1);
      }
      g.circle(623,191,4,C.sun);
      g.line(238,left[1]-5,238,left[1]+5,C.sun,3);
      const nums = [sign*x,sign*y,z].map(v=>F(v,2)).join("   ·   ");
      ink(g,30,374,"t = "+F(n*dt,2),23,C.dim,"left");
      ink(g,480,374,"(x, y, z)     "+nums,22,C.ice);
    },
    {
      label:"Başlangıç koordinatları", options:["(0,2; 0,4; 0,6)","(−0,2; −0,4; 0,6)"],
      results:[
        "t = 20’de turkuaz noktanın x ve y değerleri yaklaşık 8,35 ve 2,91. Öteki nokta aynı yükseklikte. Yukarıdan bakınca aralarındaki doğrunun ortası eksenin üzerinde.",
        "Turkuaz noktanın son x ve y değerleri yaklaşık −8,35 ve −2,91. z yine 32,74 civarında. Üç boyutta bu dönüşüm z ekseni çevresinde yarım turdur.",
      ],
    },
  );
  define(
    book, "lorenz-cekici2",
    "Bir düzlem, iki ayrı geçiş defteri",
    "Yörünge z = 27 düzlemini iki yönde de keser. Yalnızca seçtiğin yönde geçtiğinde sağda bir nokta kalacak. Küçük okların hangi yöne baktığını izle.",
    [
      ["Düzlemi bul", "Soldaki kesikli çizgi z = 27 düzlemine yandan bakışı gösterir. Nokta her geçişte çizgiyi keser. Sayaç her seferinde artıyor mu?"],
      ["Yönü ayır", "Alttaki küçük oklar bütün kesişimleri zaman sırasıyla gösteriyor. Renkli okları say ve son kayıtla sağdaki noktayı eşleştir."],
      ["Kesiti oku", "Solda x ve z’yi izledin. Sağda z hep 27 olduğu için iki ekseni x ve y’ye ayırdık. Yönü değiştirince hangi desen ortaya çıkıyor?"],
    ],
    (g,t) => {
      const {xyz,hits} = stream(true), n = Math.round(t*4000), down = !!g.choice;
      const xz = ([x,,z])=>[200+7.65*x,298-4.65*z], xy = ([x,y])=>[602+7*x,176-3.9*y];
      const color = down ? C.red : C.ice;
      const kept = hits.filter(h=>h.index<=n && h.down===down);
      g.rect(0,0,800,400,"#0c1927");
      ink(g,200,34,"Yörünge   ·   x ve z",22);
      ink(g,604,34,"Kesit   ·   x ve y",22);
      g.rect(428,50,345,251,"#102434",C.grid);
      g.line(602,50,602,301,C.grid);
      g.line(428,176,773,176,C.grid);
      const level = xz([0,0,27])[1];
      g.rect(32,level-5,344,10,"#ffc46d21");
      dash(g,32,level,376,level,C.sun);
      ink(g,53,level-13,"27",21,C.sun);
      trail(g,xyz,xz,n,C.sky);
      token(g,...xz(xyz[n]),C.sun,7);
      for (const hit of kept) {
        const p = xy(hit.point), age = n-hit.index;
        if (age < 64) {
          const q = xz(hit.point);
          dash(g,...q,...p,color);
          g.circle(...q,7,null,color);
        }
        g.circle(...p,4.5,color,C.night,1);
      }
      const last = kept.at(-1);
      if (last) g.circle(...xy(last.point),10,null,C.sun,2);
      for (const hit of hits) {
        if (hit.index>n) break;
        const x = 35+730*hit.index/4000, v = hit.down ? 8 : -8;
        arrow(g,x,328-v,x,328+v,hit.down===down?color:"#617585",2);
      }
      g.line(35,346,35+730*t,346,C.sky,2);
      note(g,"t = "+F(n*dt,2)+"   ·   z = 27",kept.length + (down?" aşağı geçiş":" yukarı geçiş"));
    },
    {
      label:"Kesitte kaydedilen yön",options:["Yukarı geçiş","Aşağı geçiş"],
      results:[
        "İlk 20 zaman biriminde 30 yukarı geçiş kaydedildi. Sonuncusu yaklaşık 19,936’da. Son sarı halka düzlemde bu geçişi işaretliyor.",
        "Aynı yörüngede 29 aşağı geçiş var. Sonuncusu yaklaşık 19,500’de. Yörünge düzlemin altından başladı ve 20. birimde üstte kaldı.",
      ],
    },
  );
  define(
    book, "mandelbrot+lorenz",
    "Bir sonraki sayı, bir sonraki an",
    "Solda sekiz işlem, sağda sekiz zaman birimi var. İki ardışık işaretin tam ortasında durduğunda hangi panelde yeni bir durum okuyabilirsin?",
    [
      ["Adım say", "Soldaki nokta bir sonraki tam sayıda güncelleniyor. Aşağıdaki kutulara sadece hesaplanan sayılar yazılıyor. İlk iki kutudan sonra hangisi dolar?"],
      ["Arayı tara", "3 ile 4 arasını yavaşça geç. Solda üçüncü adımın değeri dururken sağdaki nokta hareket ediyor. Akışın tam sayı olmayan anlarda da bir durumu var."],
      ["İki zamanı ayır", "Sağ altta z’nin zamanla değişimini izle. Altın işaretleri düz çizgilerle birleştirseydin aradaki hangi tepeleri kaçırırdın?"],
    ],
    (g,t) => {
      const {xyz} = stream(true), n = Math.round(1600*t), k = Math.floor(8*t);
      const value = i=>!g.choice && i%2 ? -1 : 0;
      const X = v=>300+188*v;
      const proj=([x,,z])=>[596+7.6*x,228-3.46*z];
      g.rect(0,0,800,400,"#0c1927");
      ink(g,205,40,g.choice?"Adım   ·   z²":"Adım   ·   z² − 1",24);
      ink(g,596,40,"Akış   ·   Lorenz",24);
      g.line(400,55,400,301,C.grid);
      for (const j of [0,1]) {
        const x = X(-j);
        node(g,x,171,32,j?"−1":"0",g.choice&&j?C.grid:C.ice);
      }
      if (!g.choice) {
        for (const j of [1,-1]) {
          const pts=Array.from({length:41},(_,i)=>[206-94*j*Math.cos(pi*i/40),171-74*j*Math.sin(pi*i/40)]);
          curve(g,pts.slice(5,35),C.ice,2);
          arrow(g,...pts[34],...pts[35]);
        }
      } else {
        const pts=Array.from({length:42},(_,i)=>[300+53*Math.sin(i*.123+.6),105+53*Math.cos(i*.123+.6)]);
        curve(g,pts.slice(0,-1),C.ice);
        arrow(g,...pts[40],...pts[41]);
      }
      g.circle(X(value(k)),171,42,null,C.sun,4);
      for (let i=0; i<=8; i++) {
        const x=26+i*40;
        g.rect(x,275,36,38,i===k?C.sun:i<k?C.tile:C.night,C.grid,1);
        if (i<=k) ink(g,x+18,301,value(i)?"−1":"0",21,i===k?C.night:C.white);
      }
      trail(g,xyz,proj,n,C.ice,1600);
      for(let i=0;i<=k;i++) g.circle(...proj(xyz[200*i]),5,C.sun,C.night,1);
      beacon(g,...proj(xyz[n]),C.white,(t*8)%1);
      // İlk büyük dönüşten sonra yörüngede üst üste düşen izleri z(t) üzerinde aç.
      const timePoint = i => [456 + i*.193, 311-1.26*xyz[i][2]];
      ink(g,432,285,"z",22,C.sky);
      g.line(456,311,765,311,C.grid);
      curve(g,Array.from({length:Math.floor(n/4)+1},(_,j)=>timePoint(j*4)),C.sky,2);
      for (let i=0;i<=k;i++) g.circle(...timePoint(200*i),4,C.sun);
      token(g,...timePoint(n),C.white,5);
      for(let i=0;i<=8;i++) g.line(36+91*i,330,36+91*i,345,C.grid,2);
      g.line(36,338,36+728*t,338,C.sky,3);
      token(g,36+728*t,338,C.sun,6);
      note(g,"Son işlem   ·   n = "+k,"Akış zamanı   ·   t = "+F(n*dt,3));
    },
    {
      label:"Sol paneldeki ayrık kural", options:["z² − 1","z²"],
      results:[
        "Üçüncü adımda −1, dördüncüde 0 var. Bu dizide 3,5’inci adım tanımlanmadı. Sağdaki Lorenz çözümünün t = 3,5 anında da bir konumu var.",
        "Sekiz işlem yaptın. Başlangıçtan itibaren dokuz kutuda da 0 yazıyor. Sabit bir noktayı yeniden hesapladın. Sağda aynı akış sürüyor.",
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
    book, "lissajous",
    "İki dönen kol, tek kalem",
    "İki çemberde de turu say. Sarı kolun ucunun yatay konumu ile mavi kolun ucunun düşey konumu, çizimdeki kalemi birlikte yönetiyor.",
    [
      ["Bir tur nedir?", "Kolların ilk yönleri ince birer çizgiyle işaretli. Bir kol ilk yönüne her döndüğünde altındaki sayaç bir artar. İkisi de aynı hızda mı?"],
      ["İki gölgeyi birleştir", "Yarı yolda dur. Sarı çizgiyi aşağı, mavi çizgiyi sağa uzatırsan hangi noktada buluşurlar? Kolların ilk yönleriyle şimdiki yönlerini karşılaştır."],
      ["Kapanmayı sına", "Kalem başlangıçtan geçse bile iki kolun birden başlangıç yönüne dönmesi gerekir. Son karede iki sayacı oku. Bu tur sayılarıyla aynı düğümü yeniden çizebilir misin?"],
    ],
    (g,t) => {
      const a=g.choice?3:2, b=a+1, phase=pi/9;
      const point = v=>[316+185*Math.sin(U*a*v+phase),212-117*Math.sin(U*b*v)];
      g.rect(0,0,800,400,"#0c1927");
      const p=point(t);
      g.rect(131,95,370,234,"#0d2234",C.grid,1);
      g.line(316,95,316,329,C.grid,1);
      g.line(131,212,501,212,C.grid,1);
      for (let j=0;j<2;j++) {
        const count = j ? b : a, cx=656, cy=92+j*181;
        const color = j ? C.sky : C.sun;
        const angle = i=>U*count*i+(j?0:phase);
        const arm = v=>[cx+60*(j?Math.cos(angle(v)):Math.sin(angle(v))),cy-60*(j?Math.sin(angle(v)):Math.cos(angle(v)))];
        const hand=arm(t), full=Math.floor(t*count+1e-9);
        g.circle(cx,cy,60,"#102839",C.grid,2);
        for(let i=0;i<12;i++) g.circle(cx+60*Math.cos(U*i/12),cy+60*Math.sin(U*i/12),2,C.dim);
        const from=arm(0);
        g.line(cx,cy,...from,C.dim,2);
        g.circle(...from,5,null,C.white);
        pathFn(g,arm,full/count,t,color,3,80);
        g.line(cx,cy,...hand,color,4);
        g.circle(cx,cy,5,color);
        token(g,...hand,color,7);
        ink(g,cx,cy+87,(j?"Düşey":"Yatay")+"   "+full+" / "+count,22,color);
      }
      g.line(131,62,501,62,C.grid,3);
      g.line(93,95,93,329,C.grid,3);
      g.line(316,62,p[0],62,C.sun,4);
      g.line(93,212,93,p[1],C.sky,4);
      dash(g,p[0],62,...p,C.sun);
      dash(g,93,p[1],...p,C.sky);
      token(g,p[0],62,C.sun);
      token(g,93,p[1],C.sky);
      pathFn(g,point,0,t,C.ice,3,420);
      pathFn(g,point,Math.max(0,t-.032),t,C.white,4,40);
      g.circle(...point(0),9,null,C.sun,2);
      beacon(g,...p,C.ice,(t*8)%1);
      ink(g,317,32,"Yatay faz   ·   20°",21,C.dim);
      ink(g,298,378,"Geçen süre   ·   %"+F(t*100,1),22);
    },
    {
      label:"Frekanslar",options:["2 ve 3","3 ve 4"],
      results:[
        "Yatay kol iki, düşey kol üç tur tamamladı. Yarı sürede yatay kol başlangıca dönmüş, düşey kol ters yöne bakıyordu. İki yön ancak sonda birlikte yenilendi.",
        "Yatay kol üç, düşey kol dört tur attı. Yarı sürede düşey kol başa dönmüştü. Yatay kolun yarım kalan turunu sayacın yanında görebilirsin.",
      ],
    },
  );
  window.AcelyaScenes.register(book);
})();
