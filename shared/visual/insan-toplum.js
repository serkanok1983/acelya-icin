// Öğretim vakalarında nesnelerin, belgelerin ve payların hareketini izle.
(() => {
  "use strict";
  const scenes = {},
    p = "#e9cea3",
    sand = "#c6986e",
    clay = "#c87761",
    sea = "#6fa59e",
    deep = "#1c3440",
    paper = "#f1e5ce",
    charcoal = "#32434b";
  function scene(slug, title, lead, chapters, paint, options, results) {
    scenes[slug] = {
      title,
      lead,
      steps: chapters.map(([title, text]) => ({ title, text })),
      draw(g, t) {
        paint(g, t);
      },
    };
    if (options) scenes[slug].choices = { label: "Karşılaştır", options, results };
  }
  function cap(g, s) {
    g.text(400, 373, s, 20, paper, "center");
  }
  function word(g, x, y, s, size = 18) {
    g.text(x, y, s, size, paper, "center");
  }
  function coin(g, x, y, r = 12) {
    g.circle(x, y, r, "#e7b667", "#9b744e", 2);
    g.circle(x, y, r * 0.65, null, "#a7804e", 1);
  }
  function person(g, x, y, c = sea, s = 1) {
    g.circle(x, y - 37 * s, 10 * s, p);
    g.path(
      [
        [x - 16 * s, y],
        [x - 13 * s, y - 20 * s],
        [x, y - 25 * s],
        [x + 12 * s, y - 20 * s],
        [x + 17 * s, y],
      ],
      null,
      0,
      c,
      true,
    );
  }
  function boat(g, x, y, s = 1) {
    let c = g.ctx;
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    g.path(
      [
        [-62, 0],
        [62, 0],
        [46, 18],
        [-43, 18],
      ],
      null,
      0,
      clay,
      true,
    );
    g.line(-2, 0, -2, -65, p, 3);
    g.path(
      [
        [-7, -62],
        [-47, -7],
        [-7, -7],
      ],
      null,
      0,
      paper,
      true,
    );
    g.path(
      [
        [3, -59],
        [34, -13],
        [3, -13],
      ],
      null,
      0,
      sand,
      true,
    );
    c.restore();
  }
  function waves(g, t, y = 228) {
    let pts = [];
    for (let j = 0; j < 60; j++) pts.push([42 + j * 12, y + 4 * Math.sin(j * 0.6 - t * 7)]);
    g.path(pts, sea, 3);
  }
  function sheet(g, x, y, w, h, title = "") {
    g.rect(x + 4, y + 4, w, h, "#815f4c");
    g.rect(x, y, w, h, paper, "#b88e62", 2);
    if (title) g.text(x + w / 2, y + 32, title, 18, charcoal, "center");
  }
  function slip(g, x, y, s = 1) {
    g.rect(x, y, 52 * s, 33 * s, p, sand, 1);
    g.path(
      [
        [x, y],
        [x + 26 * s, y + 20 * s],
        [x + 52 * s, y],
      ],
      "#886c50",
      2,
    );
  }
  function seat(g, x, y, filled = false) {
    g.rect(x - 13, y - 15, 26, 20, filled ? sea : "#41565f", p, 1);
    g.line(x - 10, y + 7, x - 10, y + 13, p, 2);
    g.line(x + 10, y + 7, x + 10, y + 13, p, 2);
  }
  function shelf(g, x, y, w) {
    g.rect(x, y, w, 8, "#997359");
    g.line(x + 8, y + 7, x + 8, y + 31, "#785c4d", 4);
    g.line(x + w - 8, y + 7, x + w - 8, y + 31, "#785c4d", 4);
  }
  function gate(g, x, y) {
    g.rect(x - 25, y - 60, 50, 61, "#506773", p, 2);
    g.rect(x - 14, y - 48, 28, 48, deep);
  }
  function disk(g, x, y, r, t, marks = 12) {
    g.circle(x, y, r, paper, sand, 4);
    for (let i = 0; i < marks; i++) {
      let a = (i * 2 * Math.PI) / marks;
      g.line(
        x + (r - 4) * Math.cos(a),
        y + (r - 4) * Math.sin(a),
        x + (r - 11) * Math.cos(a),
        y + (r - 11) * Math.sin(a),
        charcoal,
        2,
      );
    }
    let a = 2 * Math.PI * t - Math.PI / 2;
    g.line(x, y, x + (r - 16) * Math.cos(a), y + (r - 16) * Math.sin(a), clay, 4);
  }
  function trays(g, x, y, counts, t, cols = 8) {
    counts.forEach((n, i) => {
      let xx = x + i * 296;
      g.rect(xx - 22, y - 95, 196, 113, "#334b52", "#6a7c77", 2);
      for (let k = 0; k < n; k++) {
        let d = g.phase(t, k * 0.012, 0.34 + k * 0.012);
        if (d) g.circle(xx + (k % cols) * 20, y - Math.floor(k / cols) * 19, 7 * d, i ? clay : sea);
      }
    });
  }
  scene(
    "anayasa-hukuku-ve-temel-haklar",
    "Tekliften karara kaç eşik var?",
    "Kurgusal bir mecliste teklifin imza ve oylama kayıtlarını izle.",
    [
      [
        "Teklif",
        "Teklifte 210 imza var. Bu sayı teklifin sunulmasıyla ilgili. Oylamada kaç kişinin kabul diyeceğini henüz bilmiyorsun.",
      ],
      ["Oylama", "Kabul oyu 385. Bu sayı 360 ile 400 arasında. Dosyada halkoylamasına ilişkin hangi kaydı ararsın?"],
      [
        "İz",
        "Teklif, oylama ve izleyen işlemler için ayrı belge gerekir. Bir belgenin bulunması bütün sürecin tamamlandığını kanıtlamaz.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 3; i++) {
        const x = 80 + i * 235;
        const d = g.phase(3 * t, i, i + 1);
        const slide = 1 - g.phase(d, 0, 0.6);
        const y = 100 + 66 * slide * slide;
        if (i === 2 && !g.choice) {
          g.rect(x, y, 178, 166, deep, p, 2);
          word(g, x + 89, y + 36, "Sonraki işlem");
          const xx = x + 48 + 78 * d;
          g.circle(xx, y + 75, 20, null, p, 5);
          g.line(xx + 14, y + 89, xx + 30, y + 104, p, 6);
          if (d > 0.75) word(g, x + 89, y + 141, "Kayıt eksik");
          continue;
        }
        sheet(g, x, y, 178, 166, ["Teklif", "Oylama", "Sonraki işlem"][i]);
        for (let j = 0; j < 4; j++) {
          const w = g.phase(d, 0.15 + j * 0.11, 0.48 + j * 0.11);
          g.line(x + 21, y + 64 + j * 14, x + 21 + 122 * w, y + 64 + j * 14, "#b09c78", 2.5);
        }
        if (g.choice && i === 2 && d > 0.6) {
          g.circle(x + 88, 184, 18 * d, null, clay, 3);
          g.circle(x + 88, 184, 12 * d, null, clay, 1.5);
        }
        if (d > 0.82)
          g.text(
            x + 88,
            238,
            ["210 imza", "385 kabul", "Yayımlandı"][i],
            19,
            "#863f34",
            "center",
          );
      }
      const stage = Math.min(2, Math.floor(3*t));
      for (let i=0; i<3; i++) {
        const x = 169 + 235*i, ready = 3*t > i+.82 && (i<2 || g.choice);
        g.circle(x,54,19,ready ? "#236f6c" : deep,i===stage ? p : "#507782",2);
        word(g,x,61,ready ? "✓" : String(i+1),21);
        if (i < 2) {
          g.line(x+24,54,x+211,54,"#40596a",3);
          g.line(x+24,54,x+24+187*g.phase(t*3,i,i+1),54,p,3);
        }
      }
      cap(g, t < .61 ? "Teklif için imza  ·  Kabul için oy" : t < .94 ? "360  <  385  <  400" :
        g.choice ? "Yayım kaydı var  ·  Halkoylaması sonucu nerede?" : "Oy sayısı belli  ·  Sonraki işlem belirsiz");
    },
  );
  scenes["anayasa-hukuku-ve-temel-haklar"].choices = {
    label: "Dosyadaki son belge",
    options: ["Son kayıt eksik", "Yayımlanma kaydı var"],
    results: [
      "İmzalar ve oylar görülebiliyor. Dosya sonraki işlemi doğrulamıyor.",
      "Üçüncü kâğıtta yayımlanma kaydı bulunduğundan bu işlem de belgeyle izlenebiliyor.",
    ],
    captions: [
      null,
      [
        "Teklif kâğıdındaki 210 imzayı bul.",
        "Oylama tutanağında 385 kabul oyu var. Bu sayı aynı dosyanın ikinci işlemine ait.",
        "Üçüncü kâğıtta yayımlanma kaydı bulunduğundan bu işlem de belgeyle izlenebiliyor.",
      ],
    ],
  };
  scene(
    "antropoloji-kuramlari",
    "Avluda bir kabın izi",
    "İki komşu arasındaki çizgiyi geçen kaba bak. Yalnızca son fotoğrafı saklarsan defterinden hangi bilgi silinir?",
    [
      ["İlk geçiş", "Kap başlangıçta kimin elinde? B kabı aldığında defterde beliren oka bak. Okun yönü, kabın neden verildiğini de söylüyor mu?"],
      ["Süre", "Defteri ilk geçişin hemen ardından kapattığını düşün. Açık tutunca gözlemine ne eklendi?"],
      ["Son kayıt", "Son karede kap B’de. İki koşulun kayıtlarını karşılaştır. Kabın hediye olup olmadığını anlamak için A’ya ve B’ye hangi soruyu sorarsın?"],
    ],
    (g, t) => {
      for (const x of [54, 536]) {
        g.path([[x, 244], [x, 93], [x + 96, 50], [x + 210, 93], [x + 210, 244]], null, 0, "#3b565e", true);
        g.rect(x + 71, 127, 68, 117, deep);
        for (const dx of [16, 159]) {
          g.rect(x + dx, 121, 35, 40, sand, p);
          g.line(x + dx + 17, 121, x + dx + 17, 161, charcoal);
        }
      }
      g.line(48, 244, 752, 244, sand, 3);
      person(g, 265, 243, sea, 1.8);
      person(g, 535, 243, clay, 1.8);
      word(g, 265, 132, "A", 24);
      word(g, 535, 132, "B", 24);
      const turns = g.choice ? 1 : 3;
      const step = Math.min(turns, 3 * t);
      const n = Math.min(turns - 1, Math.floor(step));
      const u = g.phase(step - n, 0.07, 0.92);
      const s = u * u * (3 - 2 * u);
      const x = 308 + 184 * (n % 2 ? 1 - s : s), y = 192 - 26 * Math.sin(Math.PI * s);
      // Dolu satır, alan kişi kabı tuttuğunda tamamlanır.
      for (const [shoulder, hand, dir] of [[265, 308, 1], [535, 492, -1]]) {
        const stretch = Math.min(1, Math.abs(hand - x) / 93);
        const hx = hand + dir * 85 * stretch;
        g.line(shoulder, 205, hx, y + 17, shoulder === 265 ? sea : clay, 11);
        g.circle(hx, y + 17, 7, p);
      }
      g.path([[x - 27, y], [x + 27, y], [x + 14, y + 19], [x - 14, y + 19]], p, 2, sand, true);
      g.line(x - 20, y + 7, x + 20, y + 7, deep, 4);
      g.rect(65, 263, 670, 76, "#223a47");
      word(g, 147, 306, "Kayıt", 22);
      for (let j = 0; j < 3; j++) {
        const left = 236 + j * 169;
        const drawn = g.phase(step, j + 0.07, j + 0.92);
        g.line(left, 323, left + 135, 323, "#586f77", 3);
        if (drawn > 0) {
          g.line(left, 323, left + 135 * drawn, 323, p, 4);
          word(g, left + 67, 300, drawn === 1 ? (j === 1 ? "B → A" : "A → B") : "…", 24);
        }
      }
      const ended = t >= 0.98;
      cap(g, ended ? (turns === 1 ? "Bir geçiş kaydettin. Kap B’de." : "Üç geçiş kaydettin. Kap B’de.") :
        "Gözlem süresi   " + Math.round(100 * t) + " / 100");
    },
  );
  scenes["antropoloji-kuramlari"].choices = {
    label: "Gözlenen hareket",
    options: ["Kap gidip geliyor", "Kap karşıda kalıyor"],
    results: [
      "Kap A’dan B’ye geçti, A’ya döndü ve yeniden B’ye geçti. Tek bir son fotoğraf aradaki dönüşü saklardı. Devirlerin ne anlama geldiğini katılanlara sorabilirsin.",
      "Kap B’ye geçti. Gözlem sona erene kadar geri dönmedi. Hediye ve geçici kullanım bu kayda aynı ölçüde uyabilir. Bir sonraki buluşma ikisini ayırmaya yardım edebilir.",
    ],
    captions: [
      null,
      [
        "Kabın A’dan B’ye geçişini izle. İlk satıra, gördüğün hareketi niyet eklemeden nasıl yazarsın?",
        "Kap B’de dururken gözlem süresi ilerliyor. Süre uzadıkça el değiştirme sayısı da artıyor mu?",
        "Kayıt sona erdiğinde kap hâlâ B’de. Bir geri dönüş görmemek ile kabın bir daha dönmeyeceğini söylemek arasında ne fark var?",
      ],
    ],
  };
  scene(
    "arkeoloji-ve-tarihleme",
    "Aynı derinlik, aynı dönem mi?",
    "Kesitteki kömür parçasını bul. Aynı derinliğe iki farklı yoldan gelebilir. Önce en alttaki tabakanın nasıl oluştuğunu izle.",
    [
      [
        "Biriken tabakalar",
        "Alttaki dolgu önce birikiyor. Her yeni tabakanın dalgalı sınırını soldan sağa izle.",
      ],
      [
        "Kömürün yeri",
        "Kömür parçası çevresindeki kahverengi tabakayla birlikte örtülüyor. Üst sınırı sağa doğru izlediğinde kesiliyor mu?",
      ],
      [
        "Tarihin sınırı",
        "Kömürün yaşı, tabakanın oluşumunu anlamaya yardım eder. Yine de odunun daha önce başka bir yerde kalmış olabileceğini hesaba kat.",
      ],
    ],
    (g, t) => {
      const x = 307, y = 214;
      const edge = (u, j) => 93 + 53 * j + Math.sin(u / 37 + j) * 6;
      const coal = () => g.path([[x-15,y+2],[x-7,y-9],[x+9,y-6],[x+14,y+5],[x-5,y+9]], paper, 2, "#221f20", true);
      function section() {
        const colors = ["#826148","#cca174","#926c58","#675c53"];
        for (let j = 3; j >= 0; j--) {
          const start = (3 - j) * 0.125;
          const rise = g.phase(t, start, start + 0.13);
          if (!rise) continue;
          const bottom = u => j === 3 ? 316 : edge(u, j + 1);
          const pts = [];
          for (let u = 52; u <= 484; u += 6) pts.push([u, bottom(u) * (1 - rise) + rise * edge(u, j)]);
          for (let u = 484; u >= 52; u -= 6) pts.push([u, bottom(u)]);
          g.path(pts, "#eed8ab82", 1.2, colors[j], true);
          for (let k = 0; k < 36; k++) {
            const u = 60 + ((83 * k + j * 61) % 415);
            const v = bottom(u) - rise * (bottom(u) - edge(u,j)) * (0.1 + 0.8 * ((k * 23) % 37) / 37);
            g.line(u,v,u+4+k%7,v,"#472d2345",1.6);
          }
        }
        if (g.choice && t > 0.51) {
          const depth = g.phase(t, 0.51, 0.69);
          const refill = g.phase(t, 0.69, 0.87);
          const boundary = [[235,86],[245,169],[264,250],[286,272],[333,269],[352,235],[382,86]];
          const ctx = g.ctx;
          ctx.save();
          ctx.beginPath();
          ctx.rect(205, 82, 200, 200 * depth);
          ctx.clip();
          g.path(boundary,p,3,"#142632",false);
          ctx.beginPath();
          for (const [u,v] of boundary) ctx.lineTo(u,v);
          ctx.closePath();
          ctx.clip();
          g.rect(225, 275 - 182 * refill, 175, 182 * refill, "#65513e");
          for (let k = 0; k < 26; k++) {
            const u = 252 + (k*47)%114, v = 104 + k*6;
            if (v > 275 - 182 * refill) g.circle(u, v, 2+k%3, sand);
          }
          ctx.restore();
        }
        if (t >= (g.choice ? 0.76 : 0.24)) coal();
      }
      section();
      const focus = g.phase(t, 0.48, 0.92);
      g.circle(x,y,42,null,p,2);
      g.line(x+28,y-32,544,121,p,1.5);
      g.line(x+36,y+22,544,269,p,1.5);
      g.ctx.save();
      g.ctx.beginPath();
      g.ctx.arc(634,195,107,0,Math.PI*2);
      g.ctx.clip();
      g.rect(520,84,230,224,deep);
      g.ctx.translate(634,195);
      g.ctx.scale(1.15 + 0.48*focus, 1.15 + 0.48*focus);
      g.ctx.translate(-x,-y);
      section();
      g.ctx.restore();
      g.circle(634,195,107,null,p,4);
      word(g,263,57,t < 0.51 ? "Katmanların oluşumu" : g.choice ? "Sonradan açılan çukur" : "Kesintisiz tabakalar",22);
      word(g,634,57,"Yakın plan",22);
      cap(g,t < 0.76 ? "Kömürü çevreleyen sınırları izle" : g.choice ? "Kömür çukurun dolgusunda" : "Kömür kesintisiz tabakanın içinde");
    },
  );
  scenes["arkeoloji-ve-tarihleme"].choices = {
    label: "Örneğin bağlamı",
    options: ["Kesintisiz tabaka", "Sonradan açılmış çukur"],
    results: [
      "Kesintisiz tabaka, örnek ile çevresindeki dolgu arasında ilişki kurmaya dayanak sağlar.",
      "Kömür çukurun dolgusunda kalıyor. Aynı derinlikte yan yana duran iki buluntu farklı zamanlarda gömülmüş olabilir.",
    ],
    captions: [
      null,
      [
        "Önce dolgunun dört tabakasını izle. Çukur bunlardan sonra açılacak.",
        "Çukurun kenarı eski tabakaları kesiyor. Kömür, çukur yeniden dolarken kesitte başka bir tabakayla aynı yüksekliğe geliyor.",
        "Sonraki çukur eski katmanları kestiği için kömürün yaşı çevredeki tabakayı doğrudan tarihlemez.",
      ],
    ],
  };
  // Aynı terazinin iki ayrı durgun başlangıcı. Laboratuvarın varsayılan
  // değerleri ve sönüm yasasıyla sağ ucun teğetsel kaymasını mm olarak bul.
  const balancePeriod = 450;
  const balanceOffset = 6.67430e-11 * 158 * balancePeriod ** 2 * 1000 / (4 * Math.PI ** 2 * .225 ** 2);
  function balanceReading(t, sign) {
    const T = balancePeriod, equilibrium = sign * balanceOffset;
    const gamma = 1 / (6 * T), w = Math.sqrt((2 * Math.PI / T) ** 2 - gamma ** 2);
    return equilibrium * (1 - Math.exp(-gamma * t) * (Math.cos(w*t) + gamma / w * Math.sin(w*t)));
  }

  function brassSphere(g, x, y, radius, c) {
    const gradient = g.ctx.createRadialGradient(x-radius*.36, y-radius*.46, 0, x, y, radius);
    gradient.addColorStop(0, "#fff5cf");
    gradient.addColorStop(.36, c);
    gradient.addColorStop(1, "#27353f");
    g.circle(x, y, radius, gradient, c, 1.5);
  }

  scene(
    "bilim-tarihinden-deneyler",
    "Terazi dengeyi geçince",
    "Büyük küreler yerlerine geldi. Çubuğun sol ucunu izle. Sağ ucun hareketi yan tarafta bir iz bırakıyor. Sarı çizgi dengeyi gösteriyor.",
    [
      ["İki uç", "Başlangıç çizgisi yatay. Her küçük küre, yanındaki büyük küreye doğru kaymaya başlıyor. Çubuğun hangi ucu yukarı çıkıyor?"],
      ["Dönüş noktası", "Çubuk sarı çizgiyi geçtikten sonra yavaşlıyor. İlk dönüş noktasını bul. Tam orada bir fotoğraf çeksen teraziyi dengede sanır mıydın?"],
      ["İkinci salınım", "İki büyük sapmayı karşılaştır. Tel çubuğu geri çekerken salınım sönüyor. Dengenin yerini bulmak için tek bir kareye bakmak yeter mi?"],
    ],
    (g, t) => {
      const {teal, gold, muted} = g.colors;
      const sign = g.choice ? 1 : -1, elapsed = t * 900;
      const x = balanceReading(elapsed, sign);
      const mm = v => (v < 0 ? "−" : "") + Math.abs(v).toFixed(3).replace(".", ",");
      const y = v => 194 - v * 53;
      const equilibrium = sign * balanceOffset;
      g.rect(0, 0, 800, 400, "#0e1c28");
      g.text(209, 39, (g.choice ? "A" : "B") + " konumu   ·   Üstten", 23, paper, "center");
      g.text(605, 39, "Sağ ucun kayması", 23, paper, "center");
      g.circle(209, 194, 139, "#122b37", "#38525a", 2);
      for (let i=0; i<72; i++) {
        const a = Math.PI*i/36, b = i % 3 ? 134 : 129;
        g.line(209+b*Math.cos(a), 194+b*Math.sin(a), 209+139*Math.cos(a), 194+139*Math.sin(a), "#51717a", 1.6);
      }
      g.line(33, 194, 385, 194, "#94afb6", 1.5);
      g.line(209, 71, 209, 317, "#375260", 1.5);
      for (const side of [-1, 1]) {
        const xx = 209 + side*133, yy = 194 - side*sign*98;
        g.circle(xx, yy, 46, null, "#2c4651", 2);
        brassSphere(g, xx, yy, 38, "#69a9a8");
      }
      // 100 kat büyütülen açı yalnız mekanik çizimde kullanılıyor.
      const a = 100 * x / 914.4, dx = 133*Math.cos(a), dy = 133*Math.sin(a);
      g.line(209-dx, 194+dy, 209+dx, 194-dy, sand, 7);
      g.line(209-dx, 192+dy, 209+dx, 192-dy, paper, 1);
      brassSphere(g, 209-dx, 194+dy, 14, gold);
      brassSphere(g, 209+dx, 194-dy, 14, gold);
      g.circle(209, 194, 13, charcoal, p, 2);
      g.circle(209, 194, 4, p);
      g.circle(209+dx, 194-dy, 20, null, teal, 2);
      g.rect(445, 64, 320, 260, "#122b37", "#365463", 1);
      for (let i=0; i<=4; i++) g.line(445+80*i, 64, 445+80*i, 324, "#334856", 1);
      g.line(445, 194, 765, 194, muted, 1.5);
      g.text(432, 201, "0", 19, muted, "right");
      g.ctx.save();
      g.ctx.setLineDash([7,6]);
      g.line(445, y(equilibrium), 765, y(equilibrium), gold, 2);
      g.ctx.restore();
      const q = 445 + 320*t;
      g.line(q, 64, q, 324, "#7797a5", 1);
      const points = [];
      for (let j=0; j<320*t; j++) points.push([445+j, y(balanceReading(j*900/320, sign))]);
      points.push([q, y(x)]);
      g.path(points, teal, 3.6);
      g.circle(q, y(x), 7, teal, paper);
      g.text(606, 194+sign*68, mm(x) + " mm", 26, teal, "center");
      g.text(606, 194+sign*68+34, "Denge  " + mm(equilibrium) + " mm", 20, gold, "center");
      g.text(209, 373, "Açı 100 kat büyütüldü", 20, muted, "center");
      g.text(605, 373, Math.round(elapsed) + " saniye", 22, paper, "center");
    },
    ["Birinci konum", "Ters konum"],
    [
      "B konumunda sol uç yukarı, sağ uç aşağı gitti. Sağ uç ilk dönüşte −2,051 mm’ye ulaştı. Salınımın merkezi ise yaklaşık −1,068 mm.",
      "A konumunda sol uç aşağı, sağ uç yukarı gitti. İlk dönüşte sağ uç 2,051 mm’ye yaklaştı. Denge yaklaşık 1,068 mm’de. İki konumun denge noktaları yaklaşık 2,14 mm aralıklı.",
    ],
  );
  scene(
    "borclar-ve-sozlesme-hukuku",
    "Mektubun iki ayrı zamanı",
    "A’nın önerisi üst yoldan, B’nin cevabı alt yoldan ilerliyor. Zaman çizelgesinde hangi olayların kayıtlı olduğunu izle.",
    [
      ["Öneri", "İkinci gün saat 10.00’da A önerisini postaya veriyor. Bu ilk saat yalnızca gönderimi gösteriyor."],
      ["Ulaşma", "Mektup üçüncü gün saat 10.00’da B’ye ulaşır. Aynı zarfın iki ayrı zaman kaydı vardır."],
      [
        "Kabul",
        "Dördüncü gün saat 08.00’de cevap yola çıkıyor. Zarfı yolda görüyoruz. A’ya ulaşma saati bu kayıtta yok.",
      ],
    ],
    (g, t) => {
      let a = g.phase(t, 0, 0.5),
        b = g.phase(t, 0.68, 1);
      g.line(130, 75, 670, 75, "#445961", 3);
      g.line(130, 75, 130 + 270 * (a + g.phase(t, 0.5, 0.68)), 75, sea, 4);
      const events = ["Öneri yola çıktı", "Öneri ulaştı", g.choice ? "Cevap masada" : "Cevap yolda"];
      [0, 0.5, 0.68].forEach((at, i) => {
        const x = 130 + 270 * i;
        g.circle(x, 75, 8, t >= at ? p : deep, p, 2);
        word(g, x, 49, ["2. gün · 10.00", "3. gün · 10.00", g.choice ? "4. gün" : "4. gün · 08.00"][i], 18);
        if (t >= at) word(g, x, 105, events[i], 18);
      });
      person(g, 154, 250, sea, 1.6);
      person(g, 647, 250, clay, 1.6);
      g.path(
        [
          [190, 211],
          [402, 118],
          [606, 211],
        ],
        "#637f86",
        2,
      );
      g.path(
        [
          [609, 239],
          [400, 286],
          [190, 239],
        ],
        "#637f86",
        2,
      );
      const proposal = [180 + 402*a,197 - 78*Math.sin(a*Math.PI)];
      slip(g,...proposal);
      g.circle(proposal[0]+48,proposal[1]+3,12,"#20665e",paper,1);
      word(g,proposal[0]+48,proposal[1]+9,"1",16);
      if (t > 0.53) {
        const progress = g.choice ? 0 : b;
        const answer = [584-302*progress,233+34*Math.sin(progress*Math.PI)];
        slip(g,...answer);
        g.circle(answer[0]+4,answer[1]+29,12,"#8a402b",paper,1);
        word(g,answer[0]+4,answer[1]+35,"2",16);
        word(g,400,211,progress ? "A’ya ulaştı mı?" : "Gönderim bekleniyor",21);
      }
      word(g, 153, 292, "A");
      word(g, 647, 292, "B");
      cap(g, t < 0.5 ? "Önerinin yolculuğu" : g.choice || t < 0.68 ? "Cevap B’de bekliyor" : "Cevap yolda · ulaşma saati bilinmiyor");
    },
  );
  scenes["borclar-ve-sozlesme-hukuku"].choices = {
    label: "Dördüncü gün",
    options: ["Kabul gönderildi", "Kabul henüz gönderilmedi"],
    results: [
      "İkinci zarfın yalnızca gönderimi kayıtlı. B cevabını dördüncü gün 08.00’de postaya vermiş. A’nın ne zaman aldığı görülmüyor.",
      "Dosyada önerinin ulaşma kaydı var. Bekletilen cevap için gönderme zamanı gösterilemiyor.",
    ],
    captions: [
      null,
      [
        "A, ikinci gün saat 10.00’da önerisini postaya veriyor.",
        "Üçüncü gün saat 10.00’da öneri B’ye varıyor. B’nin cevap zarfı hâlâ masada.",
        "Dosyada önerinin ulaşma kaydı var. Bekletilen cevap için gönderme zamanı gösterilemiyor.",
      ],
    ],
  };
  scene(
    "ceza-hukukunun-genel-ilkeleri",
    "Göl kaydında olgu ve yorum",
    "Kameranın görüş alanı gölün dar bir bölümünü kapsıyor. Teknenin ön ucunu kesikli çizgiyle karşılaştır.",
    [
      ["Kural", "Bu kurgusal örnekte motorlu teknelerin giremediği bölge kesikli çizginin sağında başlıyor."],
      ["Görüntü", "Teknenin ön ucu çizginin hangi tarafında kalıyor? Aradaki mesafeyi gösteren işaretin yönünü izle."],
      [
        "Yorum",
        "Kişinin neyi öngördüğü veya istediği yalnız konumdan okunamaz. Zihinsel unsur için ek kanıt gerekir.",
      ],
    ],
    (g, t) => {
      g.rect(61, 101, 680, 195, "#345b67");
      waves(g, t, 226);
      for (let i=0; i<3; i++) {
        const y = 222 + i*26;
        g.line(411,y,411,y+16,paper,2);
        g.circle(411,y,6,"#ffb077",deep,1);
      }
      for (let i = 0; i < 9; i++) g.line(411, 107 + i * 20, 411, 116 + i * 20, p, 2);
      let x = 160 + (g.choice ? 169 * g.phase(t, 0, 0.67) : 453 * t);
      g.path(
        [
          [x - 38, 206],
          [x + 58, 206],
          [x + 36, 221],
          [x - 24, 221],
        ],
        null,
        0,
        sand,
        true,
      );
      g.rect(x - 11, 184, 31, 22, paper);
      g.rect(x - 43, 202, 9, 23, clay);
      const bow = x + 58;
      const side = bow > 411 ? "#ffac87" : "#84e3d7";
      g.line(218,267,bow,267,side,3);
      for (let k=218; k<=bow; k+=32) g.circle(k,267,3,paper);
      g.circle(bow,267,6,side);
      word(g,205,79,"Konum",23);
      word(g,605,79,"Niyet  ?",23);
      g.line(bow, 151, 411, 151, side, 4);
      g.line(bow, 151, bow, 205, side, 2);
      g.circle(bow, 151, 6, p);
      word(g, 411, 79, "Sınır");
      cap(g, bow > 411 ? "Teknenin burnu sınırı geçti" : bow < 411 ? "Teknenin burnu henüz sınırı geçmedi" : "Teknenin burnu sınırda");
    },
  );
  scenes["ceza-hukukunun-genel-ilkeleri"].choices = {
    label: "Teknenin rotası",
    options: ["Sınırı geçiyor", "Sınıra varmadan duruyor"],
    results: [
      "Kayıt, teknenin kurgusal sınırı geçtiğini gösterir. Kişinin niyeti için ayrı kanıt gerekir.",
      "Bu kayıtta sınırın geçildiği görülmüyor. Sınıra yaklaşma görüntüsü kişinin niyetini de açıklamıyor.",
    ],
    captions: [
      null,
      [
        "Kameranın gördüğü kesikli çizgi sınırı temsil ediyor.",
        "Teknenin pruvasıyla çizgi arasındaki su aralığını izle. Tekne çizgiye ulaşmadan duruyor.",
        "Bu kayıtta sınırın geçildiği görülmüyor. Sınıra yaklaşma görüntüsü kişinin niyetini de açıklamıyor.",
      ],
    ],
  };
  scene(
    "demografi-ve-nufus",
    "On bir bebekten kaçı aynı bölgede büyür?",
    "Bir doğum kuşağını otuz yıl izle. Bölge sınırını aşan bir iz, yaş çizgisinden de silinir mi?",
    [
      ["Aynı başlangıç","Aynı yıl doğan on bir bebeğin her biri için bir iz başlat. Bu örnekte ölen ya da bölgeye dışarıdan gelen yok."],
      ["Sınırı izle","Her iz ilk bölgenin içinde yükseliyor. On sekiz yaş çizgisinde kaç kişi sayıyorsun?"],
      ["İki ayrı sayım","Otuz yaşına gelenlerin hepsi bölgede. İlk kuşağın büyüklüğüyle bölgedeki sayının eşit olması hangi varsayıma bağlı?"],
    ],
    (g, t) => {
      const { teal, gold, muted } = g.colors;
      const age = Math.floor(30 * t), y = 323 - 7.5 * t * 30;
      const place = (i, u) => {
        let v = i < 9 || !g.choice ? 0 : g.phase(u, 0.27, 0.55);
        return 108 + 44 * i + 163 * v * v * (3 - 2 * v);
      };
      const outside = [9, 10].filter(i => place(i, t) > 596).length;
      g.rect(78, 58, 518, 278, "#183941");
      g.rect(596, 58, 170, 278, "#403633");
      g.text(93, 39, "Yaş   " + age, 24, paper);
      g.text(377, 39, "Bölgede   " + (11 - outside), 24, teal, "center");
      g.text(680, 39, "Dışarıda   " + outside, 24, gold, "center");
      for (let a = 0; a <= 30; a += 10) {
        let h = 323 - 7.5 * a;
        g.text(58, h + 6, String(a), 19, muted, "right");
        g.line(79, h, 763, h, "#567078", 1);
      }
      for (let h = 58; h < 334; h += 14) g.line(596, h, 596, h + 6, muted);
      g.line(75, y, 765, y, "#becdd287", 2);
      for (let i = 0; i < 11; i++) {
        const x = place(i, t);
        for (let k = 0; k < 60 * t; k++) {
          const u = k / 60, v = Math.min(t, (k + 1) / 60);
          const end = place(i, v);
          g.line(place(i, u), 323 - u * 225, end, 323 - v * 225, end > 596 ? sand : sea, 3);
        }
        g.circle(place(i, 0), 323, 4, p);
        person(g, x, y, x > 596 ? gold : teal, 0.43 + 0.53 * g.phase(t, 0, 0.65));
      }
      cap(g, "Aynı yıl doğanlar     " + (11 - outside) + "  +  " + outside + "  =  11 kişi");
    },
  );
  scenes["demografi-ve-nufus"].choices = {
    label: "İzlenen bölgeden göç",
    options: ["Göç yok","İki kişi göç ediyor"],
    results: [
      "Otuz yıl sonra on bir kişi de ilk bölgede yaşıyor. Bölge sayımı bu örnekte bütün doğum kuşağını kapsıyor.",
      "Dokuz kişi içeride, iki kişi dışarıda. Bölge sayımı iki kişi eksildiği hâlde aynı yıl doğan on bir kişi de otuz yaşına ulaştı.",
    ],
    captions: [null, [
      "Yine aynı on bir bebekle başla. Bu kez doğum ve ölüm koşullarını koruyup iki kişinin taşınmasına izin ver.",
      "Sağdaki iki iz sınırı aşıyor. İkisinin de yüksekliği diğer dokuzuyla aynı hızda artıyor.",
      "Otuz yaşında bölgeyi sayarsan dokuz, ilk kuşağı izlersen on bir kişi bulursun. İki sayımın kapsamını ayır.",
    ]],
  };
  scene(
    "finans-matematigi",
    "Aynı tarihe taşınan üç ödeme",
    "Bir yıl sonra 300, iki yıl sonra 400, üç yıl sonra 600 birim alacaksın. Ödemeleri bugüne taşıdığında en uzun şerit hangisi olacak?",
    [
      ["Gelecek", "Üç para işareti farklı tarihlerdeki ödemeleri gösteriyor. Her işaret bugüne doğru gelirken altındaki şeridi izle."],
      [
        "İskonto",
        "Yıllık iskonto yüzde 10 ise her yıl için tutarı 1,10’a bölersin. Üçüncü yılın 600 birimini bugüne getirmek için bu işlemi üç kez yap.",
      ],
      [
        "Bugün",
        "Son ödeme bugün yaklaşık 450,79 birim ediyor. Üç tutarı yuvarlamadan toplarsan bugünkü değerleri yaklaşık 1.054,09 birim eder.",
      ],
    ],
    (g, t) => {
      let a = [300, 400, 600];
      a.forEach((n, i) => {
        let x = 335 + i * 164,
          y = 125 + i * 58;
        g.line(146, y, x, y, "#56757d", 2);
        let q = g.phase(t, i * 0.11, 0.58 + i * 0.11);
        const value = n / (g.choice ? 1 : 1.1) ** ((i + 1) * q);
        g.rect(153, y + 12, value * 0.3, 6, i === 1 ? clay : sea);
        coin(g, x - (x - 153) * q, y, 16);
        word(g, x, 102 + i * 58, (i + 1) + ". yıl  ·  " + n);
        if (q === 1) word(g, 86, y + 5, value.toFixed(2).replace(".", ","), 20);
      });
      g.line(145, 74, 145, 295, sea, 3);
      word(g, 145, 322, "Bugün");
      cap(
        g,
        g.choice
          ? "300 / 1   •   400 / 1   •   600 / 1"
          : "300 / 1,10    •    400 / 1,10²    •    600 / 1,10³",
      );
    },
  );
  scenes["finans-matematigi"].choices = {
    label: "Yıllık iskonto oranı",
    options: ["%10", "%0"],
    results: [
      "Yüzde 10 iskonto ile üç ödemenin bugünkü değerleri toplamı yaklaşık 1.054,09 birimdir.",
      "İskonto sıfırsa bugünkü değer 300 + 400 + 600 = 1.300 birimdir.",
    ],
    captions: [
      null,
      [
        "Tutarları ve ödeme tarihlerini koru. Bu kez iskonto oranını sıfır seçtik.",
        "Her dönem için bölen 1 olur. Bugüne taşınan üç şeridin boyu korunur.",
        "İskonto sıfırsa bugünkü değer 300 + 400 + 600 = 1.300 birimdir.",
      ],
    ],
  };
  scene(
    "frankfurt-okulu-ve-habermas",
    "Davetin ulaşmadığı koltuklar",
    "Kurmaca mahallede iki sokak, salonda iki sıra var. Bir sokağın sakinleri iki sıraya da oturabiliyor. Önce zarfı izle, sonra her sırayı say.",
    [
      ["Davet", "Çınar’da altı, Kıyı’da sekiz komşu var. İki sokağa uzanan yolların hangisinde zarf görüyorsun?"],
      ["Yoklama", "Bu örnekte haberi alan herkes geliyor. İnce çizgi koltukları tararken tek sıraya bak. Çınar’dan gelen kaç kişi var?"],
      ["Söz hakkı", "Şimdi iki sırayı birlikte oku. İtiraz eden birine yanıt verildiğini bu resimden anlayabilir misin? Bir sonraki adımda toplantı tutanağını incele."],
    ],
    (g, t) => {
      const {teal, gold, muted} = g.colors;
      const sent = g.phase(t, 0, .24);
      g.rect(0, 0, 800, 400, "#101d2b");
      g.rect(36, 23, 298, 121, "#153439", "#39686b", 2);
      g.rect(466, 23, 298, 121, "#332e34", "#786057", 2);
      for (let side=0; side<2; side++) {
        const col = side ? gold : teal, x = side ? 615 : 185;
        const reached = !side || g.choice;
        const n = side ? 4 : 3;
        g.text(x, 52, side ? "Kıyı   ·   8 kişi" : "Çınar   ·   6 kişi", 23, col, "center");
        for (let i=0; i<n; i++) {
          const xx = x + (i-(n-1)/2)*49;
          const fill = reached && sent===1 ? col : "#567180";
          g.path([[xx-20,95],[xx,75],[xx+20,95]], fill, 3, null);
          g.rect(xx-15, 95, 30, 30, fill);
          g.rect(xx-5, 107, 10, 18, deep);
        }
        const end = side ? 487 : 313;
        g.line(400, 87, end, 87, "#587482", 2);
        if (reached) {
          g.line(400, 87, 400+(end-400)*sent, 87, col, 3);
          slip(g, 380+(end-400)*sent, 74, .77);
        } else {
          g.line(477, 77, 497, 97, clay, 4);
          g.line(477, 97, 497, 77, clay, 4);
        }
      }
      const row = g.choice ? 7 : 3;
      const sweep = g.phase(t,.24,1)*7;
      const filled = Math.min(row, Math.floor(sweep+.25));
      g.rect(42, 167, 716, 158, "#132633", "#365463", 2);
      g.line(399, 180, 399, 312, "#57727e", 2);
      const positions = [185,263,341,455,533,611,689];
      for (let r=0; r<2; r++) {
        const y = 217+r*67;
        g.text(94, y+5, (r+1)+". sıra", 20, muted, "center");
        positions.forEach((x, i) => {
          const col = i < 3 ? teal : gold;
          const progress = i < row ? Math.max(0, Math.min(1,sweep-i)) : 0;
          g.rect(x-24, y-19, 48, 36, "#28404d", i < filled ? col : "#59727d", 2);
          g.line(x-24, y+3, x+24, y+3, "#587381", 2);
          if (progress>0) {
            const arrival = Math.min(1, progress/.75);
            const yy = y+14 - 14*(1-arrival);
            person(g, x, yy, col, 1.07*arrival);
          }
          if (i < filled) g.line(x-22, y+17, x+22, y+17, col, 4);
        });
      }
      const scan = 146+78*sweep+36*g.phase(sweep,2.8,3.2);
      g.line(scan, 164, scan, 328, "#b7ddec", 2);
      g.circle(scan, 164, 4, paper);
      g.circle(scan, 328, 4, paper);
      g.text(151, 371, "Her sırada  " + filled + " / 7", 22, paper, "center");
      g.text(405, 371, "Salonda  " + (2*filled) + " / 14", 22, teal, "center");
      g.text(652, 371, "Destek  ?", 22, gold, "center");
    },
    ["Tek çevreye duyuru", "İki çevreye duyuru"],
    [
      "Her sırada Çınar’dan üç kişi var. Kıyı’ya davet gitmedi. Sekiz boş koltuğu, sekiz kişinin toplantıya ilgisiz kaldığının kanıtı sayabilir misin?",
      "İki sırada da üç Çınarlı ve dört Kıyılı var. On dört kişi geldi. Kimin söz aldığını ve hangi itirazlara yanıt verildiğini öğrenmek için tutanağa da bakmak gerekiyor.",
    ],
  );
  scene(
    "hukuka-giris",
    "Aynı sütunda üç tarih",
    "Bir dosyada tebliğ tarihiyle birlikte “iki hafta sonra” yazıyor. Takvimde hangi günü bulursun? Peki bu bilgi tek başına neyi gösterir?",
    [
      ["Başlangıç", "Takvimde 13 Temmuz Salı gününü bul. Bu örnekte geçen günleri saydığımız için başlangıçta sayaç sıfırda."],
      ["Bir hafta", "Bir sütun sağa geçmek bir gün, bir satır aşağı inmek yedi gün demek. Sayaç yediyi gösterdiğinde yine salı sütunundasın."],
      ["İki hafta", "13 Temmuz ile 27 Temmuz arasında on dört gün var. Bu sayımın dosyadaki işlem için ne ifade ettiğini anlamak üzere ilgili kuralı ve istisnalarını da incelemek gerekir."],
    ],
    (g, t) => {
      const start = g.choice ? 14 : 13;
      const elapsed = 14 * g.phase(t, 0.08, 0.91);
      const days = Math.floor(elapsed);
      const x = day => 100 + ((day + 2) % 7) * 57;
      const y = day => 127 + Math.floor((day + 2) / 7) * 42;
      g.rect(53, 28, 462, 303, charcoal);
      g.rect(48, 23, 462, 303, paper);
      g.rect(48, 23, 462, 49, "#934937");
      g.text(279, 56, "Temmuz 2027", 24, paper, "center");
      g.rect(x(start) - 23, 74, 46, 242, "#ecd5ac");
      ["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pa"].forEach((s, i) =>
        g.text(100 + i * 57, 99, s, 18, charcoal, "center"));
      for (let d = 1; d <= 31; d++) {
        const passed = d >= start && d <= start + days;
        const milestone = passed && (d - start) % 7 === 0;
        if (passed) g.circle(x(d), y(d), 19, milestone ? "#255f61" : "#bad4c8");
        if (d === start + days) g.circle(x(d), y(d), 21, null, "#934937", 3);
        g.text(x(d), y(d) + 7, d, 21, milestone ? paper : charcoal, "center");
      }
      word(g, 639, 65, "Geçen süre", 22);
      for (let k = 0; k < 14; k++) {
        const a = Math.PI * (k / 7 - 0.5);
        const xx = 639 + 90 * Math.cos(a), yy = 181 + 90 * Math.sin(a);
        g.circle(xx, yy, 8, k < days ? g.colors.teal : "#415660");
      }
      const angle = Math.PI * (elapsed / 7 - 0.5);
      g.circle(639 + 90 * Math.cos(angle), 181 + 90 * Math.sin(angle), 12, g.colors.gold);
      word(g, 639, 193, days + " gün", 35);
      word(g, 639, 316, (start + days) + " Temmuz", 23);
      const week = start + 7;
      cap(g, start+" Temmuz   →   "+(days>=7 ? week+" Temmuz" : "?")+"   →   "+
        (days>=14 ? (week+7)+" Temmuz" : "?")+"     ·     "+(g.choice ? "Çarşamba" : "Salı"));
    },
  );
  scenes["hukuka-giris"].choices = {
    label: "Tebliğ tarihi",
    options: ["13 Temmuz", "14 Temmuz"],
    results: [
      "13 Temmuz’dan başlayan birer haftalık aralıklar 20 ve 27 Temmuz’a denk gelir.",
      "Başlangıcı bir gün ötelemek üç işareti de bir gün kaydırır. Takvim sayımı tek başına hukuki süreyi belirlemez.",
    ],
    captions: [
      null,
      [
        "Tebliğ tarihini bir gün kaydırınca 14 Temmuz Çarşamba gününe geliyoruz. Geçen günleri bu tarihten başlayarak say.",
        "Yedi adım sonra yine aynı sütundayız. Takvim 21 Temmuz’u gösteriyor. Bir hafta daha ilerleyince hangi sayının üzerine geleceğiz?",
        "Başlangıç günü değişince iki haftanın sonu da 28 Temmuz’a kaydı. Takvim iki tarih arasındaki mesafeyi gösteriyor. Hukuki sonuç için dosyaya uygulanacak kuralı ayrıca incelemek gerekir.",
      ],
    ],
  };
  scene(
    "ibn-haldun-ve-tarih-felsefesi",
    "İskelede dört gemi, kasada kaç makbuz?",
    "Her yelkenin bir işareti var. Önce aynı işareti iskele sütununda bul, sonra parmağını gümrük sütununa kaydır. İki kayıt aynı anda mı düşülüyor?",
    [
      ["Yelkeni bul", "Gemi iskeleye yanaşırken yelkenin işaretine bak. O işaret defterde belirdiğinde artık geminin geldiğini biliyorsun."],
      ["Makbuzu bekle", "İlk iki gemi için de para alındı. Şimdi üçüncü gemiyi izle. İskele kaydından hemen sonra boş duran hücre sana henüz ne söyleyemez?"],
      ["İki sayım", "İskele sütunundaki işaretlerle kasaya giren ödemeleri ayrı say. Hangi satır bir geminin ödeme yapmadan da girebileceğini gösteriyor?"],
    ],
    (g, t) => {
      const {teal, gold, coral} = g.colors;
      const mark = (x,y,i,color) => {
        if (i===0) g.circle(x,y,7,color);
        if (i===1) g.path([[x,y-9],[x-9,y+7],[x+9,y+7]],null,0,color,true);
        if (i===2) g.path([[x,y-10],[x-9,y],[x,y+10],[x+9,y]],null,0,color,true);
        if (i===3) g.rect(x-7,y-7,14,14,color);
      };
      g.rect(0,0,800,400,"#0c2031");
      g.rect(29,66,317,254,"#143444");
      g.text(180,43,"Liman",23,paper,"center");
      g.text(570,43,"Günün kayıtları",23,paper,"center");
      g.rect(339,65,18,256,sand);
      sheet(g,397,66,366,254);
      g.line(565,66,565,319,"#ba946e",2);
      g.text(481,97,"İskele",23,charcoal,"center");
      g.text(666,97,"Gümrük",23,charcoal,"center");
      let arrivals=0, receipts=0, exemptions=0;
      for (let i=0; i<4; i++) {
        const v=t*4-i, y=113+i*61, inkY=137+i*51;
        const moored=v>=.6, stamped=v>=.87, exempt=g.choice && i>=2;
        const u = g.phase(v,0,.6);
        const x=84+201*u*(2-u);
        const color = i%2 ? gold : teal;
        for (let k=0; k<3; k++) {
          const wave = [];
          for (let j=0; j<=74; j++) wave.push([30+j*4.15,y+2+4*k+2*Math.sin(j*.48-t*22-k*.3)]);
          g.path(wave, k ? "#306073" : "#649394", 1.5);
        }
        const bob = (1-u)*Math.sin(i*2.3 + 22*t)*2.8;
        boat(g,x,y+bob,.68);
        g.circle(x-16,y-16+bob,12,color,deep,1);
        mark(x-16,y-16+bob,i,"#342c31");
        g.rect(333,y-7,30,12,moored ? color : charcoal);
        g.line(397,inkY-27,763,inkY-27,"#baa991",1);
        g.text(476,inkY+7,String(i+1),20,"#745549","center");
        if (moored) {
          arrivals++;
          if (!stamped) g.rect(568,inkY-24,193,47,"#f0cc83");
          else if (v<1.87) g.rect(398,inkY-24,365,47,exempt?"#f1d0bb":"#c6dfcf");
          const f=g.phase(v,.60,.70);
          g.line(363,y,363+84*f,y+(inkY-y)*f,"#668e93",2);
          g.circle(363+84*f,y+(inkY-y)*f,15,color,charcoal,1);
          mark(363+84*f,y+(inkY-y)*f,i,charcoal);
        }
        if (stamped) {
          if (exempt) exemptions++; else receipts++;
          const c=exempt?"#983e35":"#1e665a";
          const pulse=(1-g.phase(v,.87,1))*6;
          g.rect(581-pulse,inkY-18-pulse,164+2*pulse,35+2*pulse,null,c,2);
          if (exempt) {
            g.circle(604,inkY,10,null,c,2);
            g.line(597,inkY+7,611,inkY-7,c,2);
          } else coin(g,604,inkY,10);
          g.text(677,inkY+7,exempt?"Muafiyet":"Tahsilat",20,c,"center");
        } else if (v>.7) {
          const a=g.phase(v,.7,.87);
          g.line(500,inkY,500+148*a,inkY,charcoal,2);
          g.circle(500+148*a,inkY,5,charcoal);
        }
      }
      g.text(184,371,"Giriş   "+arrivals,24,teal,"center");
      g.text(480,371,"Tahsilat   "+receipts,22,gold,"center");
      g.text(666,371,"Muafiyet   "+exemptions,22,coral,"center");
    },
    ["Dört tahsilat", "İki tahsilat, iki muafiyet"],
    [
      "Dört iskele kaydının yanında dört tahsilat damgası var. Ödemelerin tutarı yazmadığı için toplam geliri henüz bilmiyorsun.",
      "Dört girişe karşılık iki tahsilat var. Son iki geminin muaf tutulduğunu damgalardan biliyorsun. Yalnız makbuzları saysaydın iki gemiyi gözden kaçırırdın.",
    ],
  );
  scenes["ibn-haldun-ve-tarih-felsefesi"].choices.label = "Gümrük defterindeki durum";
  scene(
    "isletme-bilimi-ve-yonetim",
    "Bir ürün, iki talep durumu",
    "Yüksek talepteki kazancı ve düşük talepteki kaybı aynı karar ağacına yerleştir.",
    [
      ["Karar", "Ürünü çıkarma kararı, talebin nasıl gerçekleşeceği bilinmeden verilir."],
      [
        "İki sonuç",
        "Yüksek talebin olasılığı %40, getirisi 300 birim. Düşük talebin olasılığı %60, kaybı 150 birim. Her dalın ağırlığıyla tutarını çarp.",
      ],
      [
        "Beklenen değer",
        "Ağırlıklı sonuç 0,40 × 300 − 0,60 × 150 = 30 birimdir. Tek bir satış döneminde iki sonuçtan yalnız biri gerçekleşir.",
      ],
    ],
    (g, t) => {
      g.rect(128, 161, 92, 72, "#b48c65", p, 2);
      g.path(
        [
          [128, 161],
          [172, 142],
          [220, 161],
        ],
        p,
        2,
        sand,
        true,
      );
      for (let i = 0; i < 2; i++) {
        let y = 139 + i * 110;
        g.path(
          [
            [230, 195],
            [333, 195],
            [465, y],
            [637, y],
          ],
          "#6c8c8d",
          12 * (i ? (g.choice ? 0.8 : 0.6) : g.choice ? 0.2 : 0.4),
        );
        word(g, 585, y - 19, i ? "−150" : " +300", 24);
        let d = g.phase(t, i * 0.14, 0.7 + i * 0.14);
        const x = 242 + 395 * d;
        g.circle(x, 195 + (y - 195) * g.phase(x, 333, 465), 9, i ? clay : sea);
        const share = i ? (g.choice ? 0.8 : 0.6) : g.choice ? 0.2 : 0.4;
        const effect = (i ? -150 : 300) * share;
        word(g, 705, y + 6, (effect > 0 ? "+" : "") + effect, 21);
        word(g, 705, y - 22, "%" + Math.round(share * 100));
      }
      const positive = g.choice ? 60 : 120;
      const end = 400 + 1.5 * positive;
      g.line(178, 62, 622, 62, "#365361", 3);
      g.line(400, 39, 400, 89, p, 2);
      const gain = g.phase(t, 0.22, 0.59), loss = g.phase(t, 0.59, 0.96);
      g.line(400, 53, 400 + 1.5 * positive * gain, 53, sea, 10);
      if (loss) {
        const final = end - 1.5 * (g.choice ? 120 : 90) * loss;
        g.line(end, 73, final, 73, clay, 10);
        g.circle(final, 73, 6, p);
        if (loss === 1) word(g, 125, 70, g.choice ? "Net −60" : "Net +30", 23);
      }
      cap(g, g.choice ? "Talep yüksek %20  •  talep düşük %80" : "Talep yüksek %40  •  talep düşük %60");
    },
  );
  scenes["isletme-bilimi-ve-yonetim"].choices = {
    label: "Yüksek talep olasılığı",
    options: ["%40", "%20"],
    results: [
      "Olasılıklarla ağırlıklandırılmış ortalama sonuç +30 birimdir.",
      "0,20 × 300 − 0,80 × 150 = −60 birim. Bir dönemin gerçekleşen sonucu yine +300 veya −150 olur.",
    ],
    captions: [
      null,
      [
        "Aynı ürün ve aynı iki sonuç için yalnız talep olasılıklarını değiştir.",
        "Kazanç kolu yüzde 20, kayıp kolu yüzde 80 ağırlık taşıyor. Çizgi kalınlıklarını karşılaştır.",
        "0,20 × 300 − 0,80 × 150 = −60 birim. Bir dönemin gerçekleşen sonucu yine +300 veya −150 olur.",
      ],
    ],
  };
  scene(
    "klasik-iktisat",
    "Kumaşın bedeli kaç çuval tahıl?",
    "İki üreticinin aynı süreyi farklı işlerde kullanmasını karşılaştır.",
    [
      [
        "A atölyesi",
        "A iki saatte kumaş, dört saatte tahıl üretir. Bir kumaşın fırsat maliyeti yarım tahıldır.",
      ],
      ["B atölyesi", "B her iki malı altışar saatte üretir. Bir kumaşın fırsat maliyeti bir tahıldır."],
      [
        "Değişim",
        "A kumaşı üretirken yarım çuvaldan vazgeçer, B kendi üretse bir çuvaldan vazgeçerdi. Üç çeyrek çuval bu iki sınırın arasına düşüyor.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 2; i++) {
        let x = 225 + i * 354;
        g.line(x - 69, 91, x - 69, 233, sand, 7);
        g.line(x + 69, 91, x + 69, 233, sand, 7);
        for (let j = 0; j < 11; j++) g.line(x - 56 + j * 11, 100, x - 56 + j * 11, 216, "#ab9980", 1.5);
        for (let j = 0; j < 15; j++) {
          if (j / 15 <= (t * 6) / (i ? (g.choice ? 4 : 6) : 2))
            g.line(x - 60, 217 - j * 6, x + 60, 217 - j * 6, j % 2 ? sea : clay, 5);
        }
        word(g, x, 278, i ? (g.choice ? "B • 4 saat" : "B • 6 saat") : "A • 2 saat", 21);
      }
      const low = 174, high = g.choice ? 324 : 624, offer = 399;
      g.line(106, 61, 696, 61, "#405563", 3);
      g.line(low, 61, low + (high - low) * g.phase(t, 0.26, 0.65), 61, sea, 9);
      for (const end of [low, high]) g.circle(end, 61, 6, deep, paper, 2);
      word(g, low, 39, "A · 1/2");
      word(g, high, 39, g.choice ? "B · 2/3" : "B · 1");
      const marker = 105 + (offer - 105) * g.phase(t, 0.64, 0.94);
      if (t > 0.64) {
        g.path([[marker, 57], [marker - 9, 43], [marker + 9, 43]], null, 0, p, true);
        if (t > 0.93) word(g, offer, 88, "Teklif · 3/4");
      }
      cap(g, "Bir top kumaş karşılığında tahıl miktarı (çuval)");
    },
  );
  scenes["klasik-iktisat"].choices = {
    label: "B’de bir kumaşın süresi",
    options: ["6 saat", "4 saat"],
    results: [
      "A bir top kumaş için yarım çuvaldan vazgeçip 3/4 çuval alır. B bir çuvaldan vazgeçmek yerine 3/4 çuval verir. İkisi de çeyrek çuval kazanır.",
      "B kumaşı kendi dokursa 2/3 çuvaldan vazgeçer. Önerilen 3/4 çuval bunun 1/12 çuval üzerindedir. B için bu değişim kârlı olmaz.",
    ],
    captions: [
      null,
      [
        "A hâlâ iki saatte bir kumaş, dört saatte bir tahıl üretiyor.",
        "B kumaşı dört saatte bitiriyor. Bir tahılın üretimi ise yine altı saat sürüyor.",
        "B kumaşı kendi dokursa 2/3 çuvaldan vazgeçer. Önerilen 3/4 çuval bunun 1/12 çuval üzerindedir. B için bu değişim kârlı olmaz.",
      ],
    ],
  };
  scene(
    "makro-ekonomi-ve-para-politikalari",
    "Tek banknotla kaç ödeme yapılır?",
    "Bir yıl boyunca 200 birimlik tek banknotu izle. El değiştirdikçe deftere yeni bir ödeme yaz. Yıl sonunda banknot kimin elinde kalacak?",
    [
      ["İlk ödeme","A, B’den bir hizmet satın alıyor. Banknot B’ye ulaşınca ilk makbuzu kaydet."],
      ["Yılın ortası","İlk altı ayda iki ödeme tamamlanıyor. İkinci makbuz yazıldığında ortada kaç banknot var?"],
      ["Yıl sonu","D’nin A’ya yaptığı son ödemeyle banknot ilk sahibine dönüyor. Dört makbuzun toplamını tek banknotla karşılaştır."],
    ],
    (g, t) => {
      const { teal, gold, muted, ink } = g.colors;
      const n = g.choice ? 2 : 4, count = Math.floor(n * t), u = n * t - count;
      const coords = [[106, 113], [341, 113], [341, 269], [106, 269]];
      g.text(223, 38, "Para stoku   200", 24, teal, "center");
      g.text(598, 38, "Ödemeler", 24, gold, "center");
      for (let j = 0; j < 4; j++) {
        let [x,y] = coords[j], [a,b] = coords[(j + 1) % 4];
        let k = Math.min(1, Math.max(0, n * t - j));
        g.line(x, y, a, b, charcoal, 5);
        if (k > 0) g.line(x, y, x + (a - x) * k, y + (b - y) * k, teal, 5);
      }
      for (let j = 0; j < 4; j++) {
        const [x,y] = coords[j], sx = j === 1 || j === 2 ? x + 54 : x - 54;
        person(g, sx, y + 15, j === count % 4 ? teal : sea);
        word(g, sx, y + 40, "ABCD"[j], 21);
        let h = 65 + 49 * j;
        if (j >= n) continue;
        g.rect(456, h, 283, 40, j < count ? paper : deep);
        g.text(470, h + 27, (j + 1) * (12 / n) + ". ay", 19, j < count ? charcoal : muted);
        if (j < count) {
          g.text(607, h + 27, "ABCD"[j] + " → " + "BCDA"[j], 19, charcoal, "center");
          g.text(725, h + 27, "+200", 20, ink, "right");
        } else g.line(458, h + 38, 458 + 279 * u, h + 38, j === count ? gold : deep, 3);
      }
      const [x,y] = coords[count % 4], [a,b] = coords[(count + 1) % 4];
      const h = x + (a - x) * u, v = y + (b - y) * u;
      g.rect(h - 34, v - 21, 68, 42, teal, ink, 2);
      g.rect(h - 30, v - 17, 60, 34, null, charcoal, 1);
      g.text(h, v + 8, "200", 22, ink, "center");
      g.text(596, 298, "Toplam   " + 200 * count, 25, gold, "center");
      g.line(50, 335, 749, 335, charcoal, 5);
      g.line(50, 335, 50 + 699 * t, 335, teal, 5);
      for (let j = 0; j <= 12; j++) g.circle(50 + 699 * j / 12, 335, 4, j <= 12 * t ? teal : muted);
      cap(g, "Geçen ay   " + Math.floor(12 * t) + " / 12      •      Tamamlanan ödeme   " + count);
    },
  );
  scenes["makro-ekonomi-ve-para-politikalari"].choices = {
    label: "Yıllık el değiştirme sayısı",
    options: ["Dört devir","İki devir"],
    results: [
      "Banknot A’ya döndü. Dört ayrı hizmet için 200’er birim ödendi. Yıllık harcama 800, para stoku 200 birim.",
      "Banknot C’ye ulaştı. Aynı 200 birim iki ödemeyi karşıladı. Yıllık harcama 400, para stoku 200 birim.",
    ],
    captions: [null, [
      "Aynı banknot bu kez altı ayda bir el değiştiriyor. İlk makbuz hangi ayın sonunda yazılır?",
      "İlk altı ayda tek ödeme yapılıyor. A’dan B’ye geçen banknotu bir sonraki alıcıya kadar izle.",
      "Yıl bittiğinde banknot C’de kalıyor. Makbuz sayısının yarıya inmesi para stokunu değiştirdi mi?",
    ]],
  };
  scene(
    "marx-ve-marksist-gelenek",
    "Sekiz sırayı iki türlü okumak",
    "Tezgâhta her sıra bir saati simgeliyor. Artı emeği bütün kumaşla ve yalnızca gerekli emeği temsil eden sıralarla karşılaştır.",
    [
      ["Çözgü","Marx’ın modelinde emek gücünün değerine denk düşen yeni değeri yaratmak dört saat sürsün."],
      ["Mekik","Dördüncü sıradan sonra mekik aynı hızla işliyor. Değişen renk, modeldeki iki süreyi ayırt etmeye yarıyor."],
      ["İki oran","Dört altın renkli sırayı önce sekiz sıraya, sonra dört turkuaz sıraya böl. Payı değiştirmeden iki ayrı soruyu yanıtladın."],
    ],
    (g, t) => {
      const { teal, gold, muted } = g.colors;
      const need = g.choice ? 6 : 4, done = Math.floor(8 * t), extra = Math.max(0, done - need);
      g.text(242, 38, "Dokunan sıra   " + done + " / 8", 23, paper, "center");
      g.rect(60, 58, 360, 274, "#162833");
      for (let i = 0; i < 20; i++) g.line(79 + i * 17, 63, 79 + i * 17, 327, "#849698", 3);
      for (const h of [60, 325]) {
        g.line(54, h, 427, h, sand, 16);
        g.line(54, h - 3, 427, h - 3, p, 3);
      }
      for (let j = 0; j < 8; j++) {
        const h = 297 - 30 * j, k = g.phase(t * 8, j, j + 1), from = j % 2 ? 412 : 69;
        const x = from + (481 - 2 * from) * k, color = j < need ? teal : gold;
        g.text(43, h + 7, String(j + 1), 18, j < done ? color : muted, "right");
        if (k > 0) {
          for (let dy = -10; dy <= 10; dy += 5) g.line(from, h + dy, x, h + dy, color, 4);
          for (let i = j % 2; i < 20; i += 2) {
            let xx = 79 + i * 17;
            if (Math.abs(xx - from) < Math.abs(x - from)) g.line(xx, h - 14, xx, h + 14, "#b4c8c9", 4);
          }
        }
        if (j === done) {
          g.path([[x-25,h],[x-9,h-12],[x+9,h-12],[x+25,h],[x+9,h+12],[x-9,h+12]], deep, 2, paper, true);
          g.line(x - 7, h, x + 7, h, clay, 6);
        }
      }
      g.text(475, 83, "Gerekli emek", 21, teal);
      g.text(752, 83, Math.min(need, done) + " sa.", 21, teal, "right");
      g.text(475, 130, "Artı emek", 21, gold);
      g.text(752, 130, extra + " sa.", 21, gold, "right");
      const share = (h, label, total, value) => {
        g.text(475, h, label, 19, paper);
        g.text(752, h, extra + " / " + total, 21, gold, "right");
        for (let j = 0; j < total; j++)
          g.rect(475 + j * 35, h + 14, 30, 24, j < extra ? gold : deep, muted, 1);
        if (done === 8) g.text(752, h + 64, value, 21, gold, "right");
      };
      share(179, "Artı / bütün gün", 8, g.choice ? "%25" : "%50");
      share(272, "Artı / gerekli", need, g.choice ? "≈ %33,3" : "%100");
      cap(g, "Her sıra bir saat   •   Gerekli emek süresi " + need + " saat");
    },
  );
  scenes["marx-ve-marksist-gelenek"].choices = {
    label: "Gerekli emek zamanı",
    options: ["4 saat","6 saat"],
    results: [
      "Dört saat artı emek günün yarısıdır. Gerekli emekle karşılaştırınca oran 4/4, yani %100 olur.",
      "İki saat artı emek günün %25’idir. Gerekli emekle karşılaştırınca oran 2/6, yani yaklaşık %33,3 olur.",
    ],
    captions: [null, [
      "Gün yine sekiz saat sürüyor. Bu kez emek gücünün değerini karşılayan bölüm altı saate uzuyor.",
      "Beşinci ve altıncı sıraları izle. Bu iki saat hangi renge geçti? Kalan sürenin uzunluğunu tahmin et.",
      "Artı emeği gösteren iki sırayı önce bütün güne, sonra altı saatlik gerekli emeğe oranla. Neden biri dörtte bir, öteki üçte bir?",
    ]],
  };
  scene(
    "mikro-ekonomi-ve-uretim-faktorleri",
    "Tezgâh önce hazırlanır",
    "Makinelerin sayısı sabit. Her yeni işçi geldiğinde hazırlık yapanlarla üretimde çalışanları ayrı say.",
    [
      ["Hazırlık", "Dört kişi tezgâhı hazırlıyor. Turkuaz renkteki işçileri sayarak doğrudan üretime kimlerin katıldığını bul."],
      ["Üretim", "L toplam işçi sayısı olsun. Dört kişi hazırlıktayken üretimde L − 4 kişi kalır. Bu örnekte 16 makineyle çıktı Q = 4√(L − 4) olur."],
      [
        "Ek işçi",
        "K = 16 için L, 5’ten 6’ya gelince üretim 4’ten yaklaşık 5,66’ya çıkar. Aynı ek işçinin katkısı sonraki adımlarda küçülür.",
      ],
    ],
    (g, t) => {
      let l = 4 + Math.min(5, Math.floor(t * 6));
      for (let i = 0; i < 9; i++)
        person(g, 113 + i * 71, 187, i < (g.choice ? 2 : 4) ? sand : i < l ? sea : "#455a64", 0.9);
      shelf(g, 118, 254, 553);
      const prep = g.choice ? 2 : 4;
      const q = 4 * Math.sqrt(l - prep);
      const prior = 4 * Math.sqrt(Math.max(4, l - 1) - prep);
      const shown = prior + (q - prior) * (t >= 1 ? 1 : Math.min(1, (t * 6 - Math.floor(t * 6)) * 1.8));
      word(g, 400, 71, l + " işçi − " + prep + " hazırlık = " + (l - prep) + " üretim", 23);
      g.line(90, 114, 90 + (prep - 1) * 71 + 45, 114, sand, 4);
      if (l > prep) g.line(90 + prep * 71, 114, 90 + (l - 1) * 71 + 45, 114, sea, 4);
      for (let j = 0; j < Math.ceil(shown); j++) {
        const w = Math.min(1, shown - j) * 36;
        g.rect(145 + j * 43, 225, w, 28, j >= prior ? sand : sea, p, 1);
      }
      cap(
        g,
        "Emek " +
          l +
          " kişi  •  üretim " +
          q.toLocaleString("tr-TR", { maximumFractionDigits: 2 }) +
          " birim",
      );
    },
  );
  scenes["mikro-ekonomi-ve-uretim-faktorleri"].choices = {
    label: "Hazırlık için gereken işçi",
    options: ["Dört kişi", "İki kişi"],
    results: [
      "Dokuz işçinin beşi doğrudan üretime katılır. Modelin çıktısı 4√5 ≈ 8,94 birimdir.",
      "Dokuz kişiyle üretime yedi kişi katılır. Çıktı 4√7 ≈ 10,58 birime yükselir.",
    ],
    captions: [
      null,
      [
        "İlk iki kişi tezgâhı hazırlar. Dört işçinin bulunduğu ilk karede üretime iki kişi kalır.",
        "Modelde kullanılan emek L − 2 olur. Sabit makine sayısı için üretim 4√(L − 2) ile hesaplanır.",
        "Dokuz kişiyle üretime yedi kişi katılır. Çıktı 4√7 ≈ 10,58 birime yükselir.",
      ],
    ],
  };
  scene(
    "modern-siyaset-kurami",
    "Toplam mı, en küçük pay mı?",
    "İki mahalle için üç ayrı planda kaç kişilik yer açıldığını karşılaştır. İki renk, aynı planın iki mahalleye ayırdığı yerleri gösteriyor.",
    [
      [
        "Planları oku",
        "Birinci plan iki mahalleye de sekizer kişilik yer ayırıyor. İkinci ve üçüncü planlarda bu sayılar nasıl ayrışıyor?",
      ],
      [
        "Her satırın küçüğünü bul",
        "Her planda daha az yer alan mahalleyi izle. İki pay eşitse hangi rengi seçtiğinin önemi yok.",
      ],
      [
        "Üç alt sınırı karşılaştır",
        "En küçük paylar 8, 10 ve 5. En az yer alan mahalleye en fazla yeri ikinci plan ayırıyor.",
      ],
    ],
    (g, t) => {
      const plans = [[8,8],[10,20],[5,30]];
      const scores = plans.map(([a,b]) => g.choice ? a + b : Math.min(a,b));
      const winner = scores.indexOf(Math.max(...scores));
      const join = g.phase(t,0.38,0.73), show = g.phase(t,0.75,0.95);
      word(g,400,48,g.choice ? "İki mahallenin toplamı" : "En az yer alan mahalle",25);
      plans.forEach(([a,b],i) => {
        const y = 105 + i * 90;
        const fill = g.phase(t,i * 0.08,0.22 + i * 0.08);
        if (i === winner && show) g.rect(48,y-36,show*700,72,"#ffce8012",p,2);
        word(g,108,y+6, "ABC"[i]+" planı",20);
        [a,b].forEach((n,k) => {
          const x = 187 + (k && g.choice ? a * 13 * join : 0);
          const Y = y + (k ? 14 : -14) * (1 - join);
          g.ctx.save();
          if (k && !g.choice) g.ctx.globalAlpha = 1 - join;
          for (let j=0; j<n; j++) {
            const w = Math.max(0,Math.min(1,n*fill-j));
            if (w) g.rect(x + j*13,Y-9,11*w,18,k ? clay : sea);
            if (k===0 && j===9 && w===1) g.rect(x+j*13-2,Y-12,15,24,null,paper,2);
          }
          g.ctx.restore();
        });
        if (fill >= 1) word(g,690,y+7,join < 0.5 ? a+" / "+b : String(scores[i]),22);
      });
      if (show) {
        const x = 187 + scores[winner]*13;
        g.line(x,70,x,70+show*259,p,2);
      }
      cap(g,t < 0.43 ? "Kıyı ve Yaka  ·  Çerçeve Kıyı’daki 10. yeri gösterir" : t < 0.9 ? "Hangi satır daha uzun?" :
        "ABC"[winner]+" planı  ·  "+scores[winner]+(g.choice?" kişilik toplam yer":" kişilik en küçük pay"));
    },
  );
  scenes["modern-siyaset-kurami"].choices = {
    label: "Düzenin seçim ölçütü",
    options: ["En düşük payı yükselt", "Toplam payı yükselt"],
    results: [
      "B planında Kıyı’ya 10, Yaka’ya 20 yer düşüyor. Diğer planlarda en küçük pay 8 ve 5. Kıyı’da onuncu sıradaki öğrenci yalnız B planında içeri girebiliyor.",
      "Üçüncü plan 35 kişiye yer sağlıyor. Bu planda mahallelerden birine yalnızca 5 kişilik yer düşüyor.",
    ],
    captions: [
      null,
      [
        "Her renk bir mahalleyi, her bölüm bir kişilik yeri temsil ediyor.",
        "Bu kez renkleri uç uca ekle. Toplamlar 16, 30 ve 35. Hangi satır en uzağa uzanıyor?",
        "Toplamı en yüksek olan (5, 30) seçilir. Bu düzende en düşük pay 5’e iner.",
      ],
    ],
  };
  scene(
    "neoklasik-iktisat-keynes-ve-karsitlari",
    "Bir harcamanın sonraki turu",
    "İlk harcama 20 birim. Her alıcı gelirin seçtiğin oranını harcıyor. Sonraki tutarlar küçülürken toplamı izle.",
    [
      ["İlk tur", "İlk harcama bir başkası için 20 birim gelir yaratır."],
      ["Yeniden harca", "Bir sonraki harcama 12, ardından 7,2 ve 4,32 birimdir."],
      [
        "Topla",
        "Çubukta ilk beş tur var. Aynı oran sürerse toplam 20 / (1 − 0,60) = 50’ye yaklaşır. Beşinci turun sonundaki boşluk, sonraki turlarda yapılacak harcamaların payıdır.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 5; i++) {
        let x = 130 + i * 135;
        const share = g.choice ? 0.4 : 0.6;
        const first = 20 * (1 - share ** i) / (1 - share);
        const part = g.phase(t, i * 0.18, i * 0.18 + 0.18);
        const amount = 20 * share ** i;
        g.rect(110 + first * 11, 89, amount * 11 * part, 28, i % 2 ? clay : sea);
        if (i === 4) {
          const stop = 110 + 220 / (1 - share);
          g.line(stop, 73, stop, 134, p, 3);
          word(g, stop, 56, g.choice ? "Sınır ≈ 33,33" : "Sınır = 50", 19);
          word(g, 195, 56, "İlk harcama · 20", 19);
        }
        person(g, x, 245, i % 2 ? clay : sea, 1.25);
        word(
          g,
          x,
          292,
          (20 * (g.choice ? 0.4 : 0.6) ** i).toLocaleString("tr-TR", { maximumFractionDigits: 2 }),
        );
        if (i < 4) {
          let d = g.phase(t, i * 0.18, 0.35 + i * 0.18);
          coin(
            g,
            x + 36 + 72 * d,
            183 - 23 * Math.sin(d * Math.PI),
            Math.max(3, 20 * Math.sqrt((g.choice ? 0.4 : 0.6) ** (i + 1))),
          );
        }
      }
      cap(g, g.choice ? "Her geçişte bir önceki turun %40’ı" : "Her geçişte bir önceki turun %60’ı");
    },
  );
  scenes["neoklasik-iktisat-keynes-ve-karsitlari"].choices = {
    label: "Sonraki tura aktarılan pay",
    options: ["%60", "%40"],
    results: [
      "Sonsuz harcama dizisinin toplamı 20 / (1 − 0,60) = 50 birimdir.",
      "Çubukta ilk beş tur var. Sonraki küçük harcamalar da eklenince toplam 20 / (1 − 0,40) ≈ 33,33 birime yaklaşır.",
    ],
    captions: [
      null,
      [
        "İlk harcama iki koşulda da 20 birimdir.",
        "Her alıcı gelirin yüzde 40’ını harcar. Sonraki üç tutar 8, 3,2 ve 1,28 birimdir.",
        "Çubukta ilk beş tur var. Sonraki küçük harcamalar da eklenince toplam 20 / (1 − 0,40) ≈ 33,33 birime yaklaşır.",
      ],
    ],
  };
  scene(
    "oyun-kurami",
    "Aynı şut, iki ayrı olasılık",
    "Kaleye karşıdan bak. Atıcı her seferinde sola vuruyor. Kalecinin atladığı yönü değiştirince tabloda hangi hücreye geçiyorsun?",
    [
      ["Satırı seç","Atıcı solu seçti. Üst satırdaki iki sayı da aynı şut yönüne ait. Yönleri izleyicinin açısından oku."],
      ["Sütunu oku","Kaleci de sola gittiğinde sol üst hücreyi oku. Her halka beş yüzde puanına karşılık geliyor."],
      ["Tek vuruş","On iki dolu halka %60 olasılık gösteriyor. Top havadayken duran bu sahne bir şutun nasıl sonuçlandığını söylemiyor."],
    ],
    (g, t) => {
      const { teal, gold, ink, muted } = g.colors;
      const right = !!g.choice, prob = right ? 19 : 12, dive = g.phase(t, 0.17, 0.9);
      const kick = g.phase(t, 0, 0.96), light = t >= 0.32;
      g.text(220, 40, "Atıcı sola vuruyor", 22, paper, "center");
      g.path([[62,227],[380,227],[435,332],[12,332]], null, 0, "#235951", true);
      g.line(78, 227, 29, 325, sea, 2);
      g.line(365, 227, 418, 325, sea, 2);
      for (let j = 0; j < 13; j++) g.line(46 + j * 29, 84, 46 + j * 29, 226, "#42616d", 1);
      for (let j = 0; j < 6; j++) g.line(46, 85 + j * 28, 395, 85 + j * 28, "#42616d", 1);
      g.path([[46,228],[46,84],[395,84],[395,228]], paper, 5);
      const c = g.ctx;
      c.save();
      c.translate(220 + (right ? 91 : -91) * dive, 178 - 26 * Math.sin(dive * Math.PI));
      c.rotate((right ? 1 : -1) * 1.21 * dive);
      for (const sign of [-1, 1]) {
        g.path([[sign*6,5],[sign*11,24],[sign*18,45]], muted, 9);
        const x = sign * (37 - 20 * dive), y = -12 - 43 * dive;
        g.path([[sign*7,-18],[sign*26,-14-25*dive],[x,y]], gold, 8);
        g.circle(x, y, 7, paper);
      }
      g.line(0, -19, 0, 5, gold, 24);
      g.circle(0, -40, 11, p);
      c.restore();
      for (let j = 0; j < 17 * kick; j++) {
        const u = j / 17;
        g.circle(220 - 137 * u, 305 - 102 * u - 13 * Math.sin(Math.PI * u), 2.8, teal);
      }
      const x = 220 - 137 * kick, y = 305 - 102 * kick - 13 * Math.sin(Math.PI * kick);
      g.circle(x, y, 15 - 5 * kick, paper, ink);
      g.circle(x, y, 5, charcoal);
      g.text(615, 40, "Gol olasılığı", 23, paper, "center");
      g.text(666, 78, "Kaleci", 19, muted, "center");
      g.text(500, 107, "Atıcı", 19, muted, "center");
      for (let i = 0; i < 2; i++) {
        const name = i ? "Sağ" : "Sol";
        g.text(500, 152 + 57 * i, name, 21, i ? muted : teal, "center");
        g.text(610 + 110 * i, 107, name, 21, light && i === g.choice ? gold : muted, "center");
        for (let k = 0; k < 2; k++) {
          const mark = !i && k === g.choice && light;
          g.rect(560 + k * 110, 120 + i * 57, 100, 50, mark ? gold : deep, i ? charcoal : teal, 2);
          g.text(610 + k * 110, 153 + i * 57, "%" + [[60,95],[90,70]][i][k], 23, mark ? ink : paper, "center");
        }
      }
      for (let i = 0; i < 20; i++) {
        const k = g.phase((t - 0.33) / 0.67 * prob, i, i + 1);
        const x = 476 + i % 10 * 31, y = 269 + Math.floor(i / 10) * 33;
        g.circle(x, y, 11, deep, muted, 2);
        if (k > 0) g.circle(x, y, 11 * k, gold);
      }
      cap(g, light ? "Her halka 5 yüzde puanı   •   Modelde gol olasılığı %" + prob * 5 : "Satır atıcının, sütun kalecinin yönü");
    },
  );
  scenes["oyun-kurami"].choices = {
    label: "Karşılaştır",
    options: ["Kaleci sola","Kaleci sağa"],
    results: [
      "Sol şut ve sola atlayış için model %60 gol olasılığı veriyor. Tek vuruşta hem gol hem kurtarış mümkün.",
      "Sol şut ve sağa atlayış için gol olasılığı %95. Yön ayrılınca olasılık 35 yüzde puanı yükseldi.",
    ],
    captions: [null, [
      "Üst satırı koru. Atıcı aynı köşeye vururken kaleci bu kez öteki yöne gidecek.",
      "Kalecinin sağa gitmesiyle üst satırın sağ hücresine geç. Yirmi halkanın kaçı dolacak?",
      "On dokuz dolu halka %95 olasılık gösteriyor. Boş kalan tek halka hangi olasılığı temsil ediyor?",
    ]],
  };
  scene(
    "roma-hukuku",
    "Ödeme yapıldı, peki at nerede?",
    "Alıcı solda, satıcı sağda. Atı ve bedeli ayrı ayrı takip et.",
    [
      ["Ödeme", "Alıcı 2.000 sestertius ödüyor. Altın renkli işaretler bedelin hangi tarafa geçtiğini gösteriyor."],
      ["Teslim", "Ödeme tamamlanınca bu kez ata bak. Alıcının yanına geçtiğini gösteren bir hareket var mı?"],
      [
        "Talep",
        "Satıcı bedeli aldı. Atın hâlâ satıcının yanında durması, alıcının talebini anlamak için neden önemli?",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 5; i++)
        coin(g, 130 + i * 24 + 432 * g.phase(t, (4 - i) * 0.03, 0.33 + (4 - i) * 0.03), 65, 9);
      word(g, 185, 301, "Alıcı", 22);
      word(g, 616, 301, "Satıcı", 22);
      g.line(400, 95, 400, 267, "#48606e", 2);
      shelf(g, 166, 245, 210);
      g.ctx.save();
      const walk = g.choice ? g.phase(t, 0.46, 0.96) : 0;
      g.ctx.translate(-335 * walk, -4*Math.abs(Math.sin(walk*6*Math.PI)));
      if (g.choice) {
        g.ctx.translate(1102,0);
        g.ctx.scale(-1,1);
      }
      g.path(
        [
          [487, 222],
          [490, 162],
          [538, 150],
          [569, 107],
          [596, 108],
          [614, 132],
          [601, 146],
          [574, 141],
          [565, 170],
          [582, 225],
          [570, 225],
          [549, 187],
          [517, 190],
          [505, 230],
        ],
        p,
        2,
        "#a68062",
        true,
      );
      g.line(492, 171, 469, 199, sand, 4);
      g.circle(593,120,3,deep);
      g.path([[569,108],[568,95],[580,108]],p,2,sand,true);
      g.ctx.restore();
      shelf(g, 420, 245, 211);
      g.text(185,333,t < .45 ? "Ödeme sürüyor" : "Ödedi",20,t < .45 ? paper : g.colors.teal,"center");
      g.text(616,333,walk === 1 ? "Teslim etti" : "Teslim bekleniyor",20,walk === 1 ? g.colors.teal : paper,"center");
      cap(
        g,
        t < 0.45 ? "Ödeme · 2.000 sestertius" : walk === 1 ? "Bedel satıcıda  ·  At alıcıda" : g.choice ? "Bedel satıcıda · atın hareketini izle" : "Bedel satıcıda  ·  At da satıcıda",
      );
    },
  );
  scenes["roma-hukuku"].choices = {
    label: "Atın teslimi",
    options: ["At satıcıda kaldı", "At alıcıya götürüldü"],
    results: [
      "Ödeme görülse de at satıcının yanında kalır.",
      "Ödeme ve teslim farklı hareketlerle gözlenir. İki edimin gerçekleştiğini söylemek için iki ayrı dayanak vardır.",
    ],
    captions: [
      null,
      [
        "Bedel yine 2.000 sestertiustur. Paranın nereye gittiğini izle.",
        "Bu defa ödeme sonrasında at karşı tarafa götürülür.",
        "Ödeme ve teslim farklı hareketlerle gözlenir. İki edimin gerçekleştiğini söylemek için iki ayrı dayanak vardır.",
      ],
    ],
  };
  scene(
    "sosyal-modeller-ve-aglar",
    "Bir tribün dalgası nerede kesilir?",
    "İlk koltuktaki kişi kalkınca soldakini gören her komşu bir adım sonra ayağa kalkıyor. Beşinciyle altıncı arasındaki görüşü kapatıp dalgayı yeniden başlat.",
    [
      ["Kural","On koltukta tek bir kişi kendiliğinden kalkıyor. Herkes yalnız solundaki komşusunu izliyor, kalkanlar ayakta kalıyor."],
      ["Beşten altıya","Kuralın işleyişini, iki koltuk arasındaki okla alt sıradaki zaman çizgisini birlikte izleyerek sına."],
      ["Son koltuk","Dalgayı onuncu koltuğa taşıyan dokuz bağlantıyı say. Bir kişiden ötekine geçmek kaç adım sürüyor?"],
    ],
    (g, t) => {
      const { teal, gold, muted, coral, ink } = g.colors;
      const u = 10 * t, step = Math.floor(u), limit = g.choice ? 5 : 10, active = Math.min(step, limit);
      g.text(46, 41, "Adım   " + step + " / 10", 23, paper);
      g.text(748, 41, "Ayakta   " + active, 23, teal, "right");
      for (let j = 0; j < 10; j++) {
        const x = 67 + j * 74, rise = j < limit ? g.phase(u, j, j + 1) : 0;
        const color = j === 0 ? gold : teal, body = rise > 0 ? color : muted;
        // Diz açıldıkça kalça öne ve yukarı gider, ayak yerinde kalır.
        const hip = x + 12 - 15 * rise, h = 189 - 27 * rise;
        const knee = x - 14 + 11 * rise, kh = 191 - 3 * rise;
        g.path([[x + 23,151],[x + 23,200],[x - 6,200]], sea, 8);
        g.line(x + 18, 200, x + 18, 217, sea, 5);
        g.path([[hip,h],[knee,kh],[x-5,216],[x-16,216]], body, 7);
        g.line(hip, h, hip - 1, h - 33, body, 16);
        g.circle(hip - 2, h - 55, 11, p, ink, 2);
        g.path([[hip-2,h-29],[hip-12,h-11-35*rise],[hip-26,h-7-61*rise]], body, 6);
        g.line(x - 31, 224, x + 31, 224, charcoal, 4);
        if (j < 9) {
          const k = g.phase(u, j + 1, j + 2);
          if (g.choice && j === 4) {
            g.line(x + 37, 78, x + 37, 217, "#a9514b", 4);
            g.circle(x + 37, 81, 15, coral);
            for (const sign of [-1, 1]) g.line(x + 30, 81 + 7 * sign, x + 44, 81 - 7 * sign, ink, 3);
          } else {
            const lineColor = j + 1 < active ? teal : muted;
            g.line(x + 7, 81, x + 61, 81, lineColor, 2);
            g.path([[x+53,74],[x+62,81],[x+53,88]], lineColor, 3);
            if (j < limit && k > 0 && k < 1) g.circle(x + 7 + 54 * k, 81, 6, gold);
          }
        }
        word(g, x, 256, String(j + 1), 20);
        g.rect(x - 35, 280, 69, 42, deep);
        const progress = g.phase(u, j, j + 1);
        if (progress > 0) {
          g.rect(x - 35, 280, progress * 69, 42, j < limit ? "#245153" : "#433642");
          if (progress === 1) g.text(x, 308, j < limit ? "+1" : "0", 20, j < limit ? teal : coral, "center");
        }
      }
      g.line(32 + 740 * t, 273, 32 + 740 * t, 331, gold, 3);
      cap(g, "Her adımda yeni katılanlar   •   Toplam " + active + " kişi");
    },
  );
  scenes["sosyal-modeller-ve-aglar"].choices = {
    label: "Beşinci ve altıncı koltuk",
    options: ["Bağ açık","Bağ kopuk"],
    results: [
      "İlk kişiyle birlikte on kişi de ayakta. Dokuz bağlantı sayesinde her adımda bir kişi daha katıldı.",
      "Dalga beşinci koltuktan öteye geçemedi. Son beş kişi de aynı kuralı izledi ama hiçbiri ayağa kalkma işaretini alamadı.",
    ],
    captions: [null, [
      "İlk koltuktaki kişi yine kalkıyor. Bu kez altıncı kişi soldaki komşusunu göremiyor. Başka hiçbir kuralı değiştirme.",
      "Beşinci kişi kalkıyor ama altıncıya giden ok kesik. Altıncı kişi komşusundan hangi işareti bekliyordu?",
      "Zaman ilerlerken son beş kişi oturuyor. Temas kuramayan birini davranışından yola çıkarak isteksiz sayabilir misin?",
    ]],
  };
  scene(
    "sosyolojinin-kuruculari",
    "Erken gelen üyelerin üç izi",
    "Aynı kulüp toplantısında gözlemci hangi kaydı tutarsa hangi soruya yaklaşır?",
    [
      [
        "Düzenlilik",
        "Üyelerin kapıya vardığı anlar alttaki sıraya yazılıyor. Birden çok toplantıda aynı saatler tekrarlanırsa bir düzenlilikten söz edebilirsin.",
      ],
      ["Anlam", "İki kişi aynı dakikada gelse bile bunu niçin yaptıklarını saatten anlayamazsın. Gerekçelerini öğrenmek istiyorsan her birine ayrıca sor."],
      [
        "İlişki",
        "Sarı çizgiler, gözlemcinin yan yana yürürken gördüğü çiftleri bağlıyor. Bu gözlem kimin kimi beklediğini gösteriyor mu?",
      ],
    ],
    (g, t) => {
      const minute = Math.min(g.choice ? 53 : 51, 50+(t-.5)/.12);
      const hour = 2*Math.PI*((9+minute/60)/12-.25);
      disk(g,128,179,77,minute/60);
      g.line(128,179,128+40*Math.cos(hour),179+40*Math.sin(hour),charcoal,6);
      g.circle(128,179,5,charcoal);
      word(g,128,303,"09."+Math.floor(minute+1e-7),28);
      word(g,128,63,"Kapı saati",23);
      const names = ["Ela","Can","Duru","Efe"];
      const slots = g.choice ? [0,1,2,3] : [0,0,1,1];
      const xs = [306,420,578,692];
      const links = [g.phase(t,.51,.69),g.phase(t,.71,.89)];
      const pairs = g.choice ? 0 : links.filter(v=>v===1).length;
      word(g,497,63,"Birlikte geldiği gözlenen çift sayısı  "+pairs,22);
      xs.forEach((x,i) => {
        const slot = slots[i], arrived = t >= .5+.12*slot;
        const step = g.phase(t,slot*.12,.5+slot*.12);
        const color = i < 2 ? "#8cd8cb" : "#ffc181";
        g.rect(x-50,97,100,226,arrived?"#1e3b48":"#142735",arrived?color:"#3d5664",2);
        word(g,x,132,names[i],22);
        person(g,x,250-step*35,arrived?color:"#627887",1.3);
        word(g,x,297,arrived ? "09.5"+slot : "…",23);
      });
      if (!g.choice) links.forEach((progress,i)=>{
        if (!progress) return;
        const x = xs[i*2]+12, end = x+90*progress;
        g.line(x,239,end,239,p,4);
        g.circle(x,239,5,p);
        g.circle(end,239,5,p);
      });
      cap(g, t<.5 ? "Saat 10.00’da toplantı başlıyor" : "Kimin neden erken geldiğini nasıl öğrenirsin?");
    },
  );
  scenes["sosyolojinin-kuruculari"].choices = {
    label: "Toplantıya geliş biçimi",
    options: ["İkili eşleşmeler", "Tek tek geliş"],
    results: [
      "Ela ile Can 09.50’de, Duru ile Efe 09.51’de geldi. Gözlemci iki çifti de yan yana yürürken gördü. Erken gelme gerekçelerini henüz bilmiyoruz.",
      "09.50’den 09.53’e kadar dört ayrı geliş kaydı var. Kapıda kimse yan yana görünmedi. Daha önce yolda karşılaşıp karşılaşmadıklarını buradan öğrenemeyiz.",
    ],
    captions: [
      null,
      [
        "Saat kaydı yine dört kişiyi gösteriyor.",
        "Üyeler bu kez ayrı zamanlarda tek tek geliyor. Aralarında birlikte geliş bağı çizilmiyor.",
        "Bireysel saat kayıtları korunur. Bu toplantıdan birlikte gelindiği veya bunun gerekçesi çıkarılamaz.",
      ],
    ],
  };
  scene(
    "takvimler-ve-zaman-olcumu",
    "Tek bir gün, üç ayrı tarih",
    "1925 tarihli bir belgenin hangi güne ait olduğunu çöz. Üç takvimin cetvellerini aynı çizgide buluştur, sonra bir gün ileri git.",
    [
      ["Belgeyi oku","698 sayılı Kanun’un kabul tarihi Rumî takvimde 26 Kânunuevvel 1341. Üst sırada bu günü bul."],
      ["Yılı çevir","Bu tarihte Rumî gün ve ay Gregoryen takvimle örtüşüyor. Kânunuevvel aralık ayı. 1341’e 584 eklediğinde hangi yılı buluyorsun?"],
      ["Günleri say","Jülyen satırındaki 13 Aralık ile Gregoryen satırındaki 26 Aralık aynı güne denk düşüyor. Bu fark her yüzyılda aynı kalmaz."],
    ],
    (g, t) => {
      const { gold, teal, ink, muted } = g.colors;
      const days = [26, 26, 13], names = ["Rumî", "Gregoryen", "Jülyen"];
      const dx = g.choice ? 1 : 0;
      // İlk üç cetvel aynı güne kilitlenir. Ertesi gün için üçü birlikte kayar.
      const next = dx * g.phase(t, 0.69, 0.83);
      const moved = next * next * (3 - 2 * next);
      word(g, 400, 36, moved > .5 ? "27 Aralık 1925 · Pazar" : "Kabul günü · 26 Aralık 1925 · Cumartesi", 23);
      for (let j = 0; j < 3; j++) {
        const y = 88 + j * 93, col = j === 2 ? gold : teal;
        g.text(39, y - 5, names[j], 22, col);
        g.text(39, y + 24, j ? "Aralık 1925" : "Kânunuevvel 1341", 19, paper);
        const u = g.phase(t, j * 0.16, j * 0.16 + 0.30);
        const target = days[j] + Math.round(moved);
        const pos = days[j] - 4 * (1 - u * u * (3 - 2 * u)) + moved;
        g.rect(267, y - 26, 497, 65, deep);
        for (let d = Math.max(1, Math.ceil(pos - 3.7)); d <= Math.min(31, pos + 3.7); d++) {
          const x = 515 + (d - pos) * 59, current = d === target;
          g.rect(x - 26, y - 23, 52, 59, current ? col : "#2d4956");
          g.line(x - 17, y - 12, x + 17, y - 12, current ? ink : muted, 2);
          g.text(x, y + 20, String(d), 23, current ? ink : paper, "center");
          if (j === 1 && u === 1 && d === 26) g.circle(x, y - 11, 5, current ? ink : gold);
        }
      }
      g.rect(484, 53, 62, 268, null, paper, 2);
      for (let i = 0; i <= 13; i++) {
        const x = 294 + i * 34, h = !i || i === 13 ? 10 : 5;
        g.line(x, 336 - h, x, 336 + h, muted, 2);
        const part = g.phase(13 * (t - 0.64) / 0.36, i - 1, i);
        if (i && part > 0) g.line(x - 30, 336, x - 30 + 26 * part, 336, gold, 4);
      }
      if (t < 0.46) cap(g, "Önce iki cetvelde de 26’yı çerçeveye getir");
      else if (t < 0.62) cap(g, "Ortadaki nokta kabul gününü gösterir");
      else if (t < 0.86) cap(g, dx ? "Üç cetvel birden bir gün ilerliyor" : "Üç tarih de aynı güne ait");
      else cap(g, "Geçen gün  " + dx + "     ·     Tarihlerdeki fark   " + (26 + dx) + " − " + (13 + dx) + " = 13");
    },
  );
  scenes["takvimler-ve-zaman-olcumu"].choices = {
    label: "Gösterilen gün",
    options: ["Belgenin tarihi","Ertesi gün"],
    results: [
      "26 Kânunuevvel 1341, Gregoryen 26 Aralık 1925 ve Jülyen 13 Aralık 1925 aynı günü adlandırıyor.",
      "Ertesi gün Rumî 27 Kânunuevvel 1341, Gregoryen 27 Aralık 1925, Jülyen 14 Aralık 1925. Günler birer arttı, on üç günlük fark korundu.",
    ],
    captions: [null, [
      "Önce kabul gününü bul. Ertesi gün hangi tarihler aynı çizgiye gelecek?",
      "Kabul günü çerçevede. Orta cetveldeki nokta 26 Aralık’ta kalacak. Cetveller kayınca ona ne kadar uzak olacaksın?",
      "27 ile 14 arasındaki aralık yine on üç gün. Üç takvime de aynı süreyi eklediğinde farkın neden korunduğunu açıkla.",
    ]],
  };
  scene(
    "tarihsel-veri-ve-haritalar",
    "Aynı sokakta iki su hattı",
    "John Snow’un su şirketlerini karşılaştırırken karşılaştığı soruyu dokuz evlik bir öğretim şemasında dene. Evlerin konumu iki turda da aynı.",
    [
      [
        "İki hat",
        "Üstteki turkuaz, alttaki kiremit renkli hat iki farklı şirketi gösteriyor. Her evin tabanı alt hatta daha yakın.",
      ],
      [
        "Kayıtları aç",
        "Çatıdaki işaret abonelik kaydını gösteriyor. Çizginin hangi boruya ulaştığını izle. Birbirine komşu iki ev aynı şirketten mi su alıyor?",
      ],
      [
        "Evleri say",
        "Üst hatta beş, alt hatta dört ev bağlı. Şirket başına bir oran hesaplamak isteseydin her şirket için hangi sayıyı paydada kullanırdın?",
      ],
    ],
    (g, t) => {
      const registry = [0,1,1,0,1,0,0,1,0], lines = ["#79daca","#ef9979"];
      const counts = [0,0];
      let mistakes = 0;
      lines.forEach((color,j) => {
        const y = 91 + j*172;
        g.line(53,y,746,y,"#243e4b",14);
        g.line(53,y,746,y,color,8);
        for (let i=0; i<12; i++) {
          const x = 54 + (i*58 + t*232) % 693;
          g.circle(x,y,2.5,deep);
        }
      });
      g.ctx.save();
      g.ctx.setLineDash([6,8]);
      g.line(54,177,747,177,"#abc2c6aa",1.5);
      g.ctx.restore();
      registry.forEach((record,i) => {
        const x = 102 + 74*i, y = 195 + 18*(i%2);
        const assigned = g.choice ? 1 : record;
        const k = g.phase(t,0.085*i,0.26+0.085*i);
        g.path([[x-21,y],[x-21,y-30],[x,y-48],[x+21,y-30],[x+21,y]],paper,2,deep,true);
        g.rect(x-5,y-17,10,17, p);
        word(g,x,y-21,i+1,17);
        if (k>0) {
          const start = assigned ? y : y-48;
          const Y = start + (91 + assigned*172 - start) * k;
          g.line(x,start,x,Y,lines[assigned],5);
          g.circle(x,Y,7,paper,lines[assigned],2);
          if (record) g.rect(x-33,y-56,16,16,lines[1],paper,1.5);
          else g.circle(x-25,y-48,8,lines[0],paper,1.5);
        }
        if (k === 1) {
          counts[assigned]++;
          if (record !== assigned) {
            mistakes++;
            g.line(x+19,y-56,x+33,y-42,p,4);
            g.line(x+33,y-56,x+19,y-42,p,4);
          }
        }
      });
      g.circle(278,48,9,lines[0],paper,1.5);
      g.rect(269,294,18,18,lines[1],paper,1.5);
      word(g,400,56,"Üst hatta atanan  "+counts[0],23);
      word(g,400,311,"Alt hatta atanan  "+counts[1],23);
      cap(g,g.choice ? "Kayıtla çelişen bağlantı  ×  "+mistakes : "Çatıdaki daire veya kare aboneliği gösterir");
    },
  );
  scenes["tarihsel-veri-ve-haritalar"].choices = {
    label: "Evi hatta bağlama yöntemi",
    options: ["Abonelik kaydı", "En yakın hatta ata"],
    results: [
      "Abonelik kaydında dört ev alt hatta, beş ev üst hatta bağlıdır.",
      "Yakınlığa göre dokuz ev de alt hatta gider. Abonelik kaydıyla karşılaştırınca beşinin yanlış gruba girdiğini görürsün.",
    ],
    captions: [
      null,
      [
        "İki hat arasındaki kesikli çizgi tam ortadan geçiyor. Evlerin tabanları bu çizginin hangi yanında?",
        "Bu kez bağlantıyı tabana en yakın hatta çiz. Çatıdaki işaret hâlâ gerçek aboneliği gösteriyor. Çelişen eşleşmeleri bul.",
        "Yakınlığa göre dokuz ev alt hatta sayılır. Abonelik kaydı üst hatta bağlı beş ev gösterdiğinden bu beş atama hatalıdır.",
      ],
    ],
  };
  scene(
    "toplum-sozlesmesi-ve-siyaset-felsefesi",
    "İtiraz hangi masaya gitti?",
    "Kasabada sulama günleri belirlendi. Kural, dağıtım listesi ve itiraz dilekçesi sırayla yola çıkacak. Her belgenin ulaştığı masanın harfini oku.",
    [
      ["Kuralı koy", "İlk belge bütün kasaba için sulama kuralını getiriyor. Dosyanın nereye bırakıldığını gösteren sarı yolu izle."],
      ["Listeyi yap", "İkinci belge hangi bahçeye ne zaman su verileceğini belirliyor. İki imza aynı masadan mı çıktı?"],
      ["İtirazı izle", "Bir komşu kendi sırasına itiraz etti. Dilekçe, listeyi yapan masaya mı gitti? Son teslim yeri, incelemenin nasıl yapıldığını da gösteriyor mu?"],
    ],
    (g, t) => {
      const {teal, gold, coral, muted} = g.colors;
      const positions=[146,400,654], colors=[gold,teal,coral];
      const roles=["Kural","Dağıtım","İtiraz"], desks=["A","B","C"];
      const desk = i => g.choice ? i : 1;
      g.rect(0,0,800,400,"#101d2b");
      for (let i=0;i<3;i++) {
        const x=positions[i], active=g.choice || i===1;
        g.text(x,39,roles[i],23,colors[i],"center");
        g.rect(x-108,217,216,111,active?"#183542":"#162532",active?"#8ba9ae":"#3b4d59",2);
        g.rect(x-108,317,216,11,active?sand:charcoal);
        if (active) {
          person(g,x-85,242,sea,.95);
          g.rect(x-104,246,208,71,"#4f413b");
        }
        g.text(x, active ? 301 : 284,"Masa "+desks[i],20,active?paper:muted,"center");
      }
      const record=[];
      for (let i=0;i<3;i++) {
        const x=positions[i], target=positions[desk(i)]+(g.choice?0:58*(i-1));
        const q=g.phase(t*3,i,i+1), u=q*q*(3-2*q);
        const point = k=>[x+(target-x)*k,78+185*k];
        const color=colors[i];
        if (u>0) {
          const a=point(0), b=point(u);
          g.line(...a,...b,color,2);
          g.circle(...a,5,color);
        }
        const [xx,yy]=point(u);
        if (q===1) record.push(desks[desk(i)]);
        g.rect(xx-22,yy-22,44,38,color,"#172433",1.5);
        if (i===0) {
          for (let j=-1;j<=1;j++) g.line(xx-13,yy-3+7*j,xx+13,yy-3+7*j,deep,2.5);
        } else if (i===1) {
          g.path([[xx,yy-18],[xx-9,yy-2],[xx+9,yy-2]],null,0,deep,true);
          g.circle(xx,yy-2,9,deep);
        } else {
          g.line(xx,yy-15,xx,yy-3,deep,4);
          g.circle(xx,yy+5,2.7,deep);
        }
      }
      for (let i=0; i<3; i++) {
        const left=positions[i]-108;
        g.rect(left,342,216,5,"#394553");
        g.rect(left,342,216*g.phase(t*3,i,i+1),5,colors[i]);
        g.text(positions[i],381,record[i] ? roles[i]+" → "+record[i] : t*3>i ? "Yolda" : "Bekliyor",20,paper,"center");
      }
    },
    ["Tek kurul", "Ayrı görevler"],
    [
      "Üç belge de B’ye ulaştı. Listeyi yapan kurul, listeye ilişkin itirazı da inceleyecek. Kararını nasıl gerekçelendirdiğini öğrenmek için bir tutanak iste.",
      "Kural A’da, liste B’de, itiraz C’de. C’nin ayrı bir masa olması ilk ipucu. Üyelerini kimin seçtiğini ve itirazı nasıl incelediğini de araştır.",
    ],
  );
  scene(
    "uluslararasi-iliskiler",
    "İki kıyı, ortak hedef",
    "İki ülke, limanlarında gemilerin ortalama bekleme süresini iki saate yaklaştırmaya çalışıyor. Birbirlerinin sürelerini de izlerlerse aradaki fark nasıl kapanır?",
    [
      ["Başlangıç", "Bu kurgusal modelde gemiler bir limanda beş saat, ötekinde yarım saat bekliyor. Kesikli çizgi iki limanın ortak hedefini gösteriyor."],
      ["Etkileşim", "Her liman hem kendi hedefine hem öteki limanın süresine yaklaşmaya çalışıyor. Başta büyük olan 4,5 saatlik farkı ortadaki sayaçtan izle."],
      [
        "Denge",
        "İki süre birbirine yaklaştığında hâlâ hedefin biraz üzerinde olabilir. Farkın kapanması ve iki saatte dengeye ulaşılması ayrı koşullar.",
      ],
    ],
    (g, t) => {
      const u = 4 * t,
        mean = 2 + 0.75 * Math.exp(-0.5 * u),
        half = 2.25 * Math.exp(-(g.choice ? 0.5 : 1.5) * u);
      [mean + half, mean - half].forEach((v, i) => {
        let x = 245 + i * 313;
        g.rect(x - 49, 85, 98, 192, null, p, 3);
        g.rect(x - 44, 272 - 35 * v, 88, 35 * v, i ? clay : sea);
        word(g, x, 59, i ? "B limanı" : "A limanı", 22);
        word(g, x, 313, v.toFixed(2).replace(".", ",") + " saat", 22);
        for (let j = 0; j < 7; j++) g.line(x - 53 + j * 16, 202, x - 46 + j * 16, 202, paper, 3);
      });
      if (!g.choice)
        g.path(
          [
            [295, 225],
            [384, 225],
            [414, 201],
            [507, 201],
          ],
          "#71878a",
          5,
        );
      word(g, 400, 97, "Fark", 21);
      word(g, 400, 138, (2 * half).toFixed(2).replace(".", ",") + " saat", 26);
      cap(g, g.choice ? "Bağımsız kararlar  •  Hedef 2 saat" : "Karşılıklı etkileşim  •  Hedef 2 saat");
    },
  );
  scenes["uluslararasi-iliskiler"].choices = {
    label: "İki düzeyin bağlantısı",
    options: ["Karşılıklı etkileşim", "Bağlantı kapalı"],
    results: [
      "Bağlı modelde başlangıç farkı zamanla 4,5 × e^(−1,5t) biçiminde azalır.",
      "Fark 4,5 × e^(−0,5t) ile daha yavaş kapanır. Hedef değeri paylaşmak karşılıklı etkileşim olduğu anlamına gelmez.",
    ],
    captions: [
      null,
      [
        "Gemilerin ortalama bekleme süreleri yine beş saat ve yarım saat. Her limanın hedefi iki saat.",
        "Her liman yalnızca iki saatlik hedefle kendi bekleme süresi arasındaki farkı izliyor. Ortadaki sayaç ne kadar hızlı değişiyor?",
        "İki liman da aynı hedefe yöneldiği için aralarındaki fark yine azalıyor. Sürelerinin yakınlaşması, iki yönetimin birbirini izlediğini kanıtlamaya yeter mi?",
      ],
    ],
  };
  scene(
    "yirminci-yuzyil-sosyal-kurami",
    "Konuşma sırası ile konuşma süresi",
    "Dört konuşmacıyı aynı zaman çizgisinde izle. Alttaki her aralık bir dakika sürüyor.",
    [
      [
        "Söz sırası",
        "Birinci konuşmacıdan dördüncüye kadar herkes birer kez söz alıyor. Söz kimdeyse o kişinin çevresindeki halka büyüyor.",
      ],
      [
        "Süreleri birleştir",
        "Halkadaki her çeyrek tur bir dakika. Alttaki çizgi konuşmacı değiştiğinde de ilerlemeyi sürdürüyor.",
      ],
      [
        "Aralığı ölç",
        "En kısa konuşma bir, en uzunu dört dakika. Üç dakikalık farkın başka toplantılarda da ortaya çıkıp çıkmadığını nasıl sınarsın?",
      ],
    ],
    (g, t) => {
      const times = g.choice ? [2,3,3,2] : [1,3,2,4];
      const colors = ["#8cd8cb","#efa586","#8dbfff","#f2ce85"];
      const elapsed = 10*t;
      let start = 0;
      g.rect(68,280,664,42,"#29404e");
      times.forEach((n,i) => {
        const x = 151 + 166*i, color = colors[i];
        const minutes = Math.max(0, Math.min(n, elapsed-start));
        word(g,x,56,"ABCD"[i],24);
        g.circle(x,149,61,deep,"#3a5664",6);
        const arc = u => [x+61*Math.sin(u*Math.PI/2),149-61*Math.cos(u*Math.PI/2)];
        for (let k=0;k<4;k++) g.circle(...arc(k),4,paper);
        if (minutes > 0) {
          g.path(Array.from({length:51},(_,j)=>arc(j*minutes/50)),color,7);
          g.circle(...arc(minutes),6,paper);
          g.rect(68+start*66.4,280,minutes*66.4,42,color);
          for(let k=0;k<4 && k+.7<=minutes;k++)
            g.text(68+(start+k+.5)*66.4,309,"ABCD"[i],23,"#132333","center");
        }
        person(g,x,179,minutes>0?color:"#536773",1.3);
        word(g,x,253,minutes===0?"—":minutes===n?n+" dk":"Konuşuyor",21);
        start+=n;
      });
      for(let j=0;j<=10;j++) g.line(68+j*66.4,280,68+j*66.4,322,deep,2);
      g.line(68+elapsed*66.4,274,68+elapsed*66.4,328,paper,4);
      cap(g,t<1 ? "Geçen süre  "+Math.floor(Math.round(60*elapsed)/60)+" dk "+Math.round(60*elapsed)%60+" sn" :
        "En uzun ve en kısa konuşma arasındaki fark  "+(Math.max(...times)-Math.min(...times))+" dk");
    },
  );
  scenes["yirminci-yuzyil-sosyal-kurami"].choices = {
    label: "Dört kişiye ayrılan süreler",
    options: ["1, 3, 2, 4 dakika", "2, 3, 3, 2 dakika"],
    results: [
      "Toplam on dakikada en uzun ve en kısa konuşmaların farkı üç dakikadır.",
      "On dakika yine doldu. En uzun konuşmayla en kısa konuşma arasındaki fark bu kez yalnız bir dakika.",
    ],
    captions: [
      null,
      [
        "Dört öğrenci yine birer kez konuşuyor. Toplam süreyi değiştirmeden konuşma sürelerini yeniden paylaştır.",
        "İki kişi üçer, iki kişi ikişer dakika konuşuyor. Halkaları ve on dakikalık ortak çizgiyi birlikte izle.",
        "Sıra sayısı ve toplam süre aynı kalır. En uzun ile en kısa konuşma arasındaki fark bir dakikaya düşer.",
      ],
    ],
  };
  window.AcelyaScenes.register(scenes);
})();
