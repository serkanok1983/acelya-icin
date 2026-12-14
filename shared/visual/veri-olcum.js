// Veri, ölçüm ve harita dersleri için elde çizilmiş deney sahneleri.
(() => {
  "use strict";
  const scenes = {};
  const a = "#69e5ce",
    b = "#ffca76",
    c = "#ff8c81",
    p = "#f6f4df",
    blue = "#82baff",
    muted = "#a4b9c8";
  const dark = "#142632",
    grid = "#39515e",
    pale = "#274b52";
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const part = (t, lo, hi) => clamp((t - lo) / (hi - lo));
  const ease = (v) => v * v * (3 - 2 * v);
  const mix = (v, w, u) => v + (w - v) * u;
  const format = (n) => Number(n.toFixed(2)).toLocaleString("tr-TR");
  function add(id, title, lead, steps, draw, choices) {
    scenes[id] = {
      title,
      lead,
      steps: steps.map(([title, text]) => ({ title, text })),
      draw,
      ...(choices ? { choices } : {}),
    };
  }
  function ellipse(g, x, y, rx, ry, fill, stroke, angle = 0) {
    const k = g.ctx;
    k.beginPath();
    k.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    if (fill) {
      k.fillStyle = fill;
      k.fill();
    }
    if (stroke) {
      k.strokeStyle = stroke;
      k.lineWidth = 2;
      k.stroke();
    }
  }
  function arrow(g, x, y, ex, ey, color = a, size = 9) {
    g.line(x, y, ex, ey, color, 2.5);
    const angle = Math.atan2(ey - y, ex - x);
    g.path(
      [
        [ex, ey],
        [ex - size * Math.cos(angle - 0.48), ey - size * Math.sin(angle - 0.48)],
        [ex - size * Math.cos(angle + 0.48), ey - size * Math.sin(angle + 0.48)],
      ],
      color,
      1,
      color,
      true,
    );
  }
  function caption(g, x, y, str, col = p, size = 22) {
    g.text(x, y, str, size, col, "center");
  }
  function box(g, x, y, w, h, fill, stroke = grid) {
    g.rect(x, y, w, h, fill, stroke, 2);
  }
  function circle(g, x, y, r, fill, stroke) {
    g.circle(x, y, r, fill, stroke, 2);
  }
  function token(g, x, y, v, color = a, r = 19) {
    const tokenFace = g.ctx.createRadialGradient(x - r * 0.32, y - r * 0.4, 0, x, y, r);
    tokenFace.addColorStop(0, "#edf3d2");
    tokenFace.addColorStop(0.65, color);
    tokenFace.addColorStop(1, color);
    circle(g, x, y, r, tokenFace, color);
    caption(g, x, y + 6, String(v), dark, 18);
  }
  function ruler(g, x, y, w, n, left, right) {
    g.line(x, y, x + w, y, muted, 2);
    for (let i = 0; i <= n; i++) {
      const px = x + (w * i) / n;
      g.line(px, y, px, y + (i % 5 ? 7 : 15), muted, 1.5);
    }
    caption(g, x, y + 41, left, muted, 18);
    caption(g, x + w, y + 41, right, muted, 18);
  }
  function bus(g, x, y, color, w = 47) {
    const h = w * 0.41;
    box(g, x - w / 2, y - h, w, h, color, color);
    for (let k = 0; k < 3; k++)
      box(g, x - w * 0.4 + k * w * 0.25, y - h * 0.8, w * 0.19, h * 0.45, dark, dark);
    circle(g, x - w * 0.29, y + 1, w * 0.08, dark, p);
    circle(g, x + w * 0.29, y + 1, w * 0.08, dark, p);
  }
  function dial(g, x, y, r, fraction, label, unit = "") {
    const bezel = g.ctx.createLinearGradient(x - r, y - r, x + r, y + r);
    bezel.addColorStop(0, "#b4c7c2");
    bezel.addColorStop(0.29, "#48616c");
    bezel.addColorStop(0.57, "#20333e");
    bezel.addColorStop(1, "#789093");
    circle(g, x, y, r, bezel, grid);
    const face = g.ctx.createRadialGradient(x - r * 0.28, y - r * 0.4, 0, x, y, r);
    face.addColorStop(0, "#344953");
    face.addColorStop(1, "#101e29");
    circle(g, x, y, r - 7, face, muted);
    for (let i = 0; i <= 20; i++) {
      const an = Math.PI * (0.8 + (i / 20) * 1.4);
      g.line(
        x + Math.cos(an) * (r - 11),
        y + Math.sin(an) * (r - 11),
        x + Math.cos(an) * (r - (i % 5 ? 15 : 20)),
        y + Math.sin(an) * (r - (i % 5 ? 15 : 20)),
        i % 5 ? muted : p,
        2,
      );
    }
    const an = Math.PI * (0.8 + fraction * 1.4);
    g.line(x, y, x + Math.cos(an) * (r - 25), y + Math.sin(an) * (r - 25), c, 4);
    circle(g, x, y, 5, b);
    caption(g, x, y + r * 0.62, label, p, 22);
    if (unit) caption(g, x, y + r + 31, unit, muted, 18);
  }
  function sampleGrid(g, x, y, n, cols, gap, paint, r = 6) {
    for (let i = 0; i < n; i++) circle(g, x + (i % cols) * gap, y + Math.floor(i / cols) * gap, r, paint(i));
  }
  function tile(g, x, y, w, h, v, col) {
    box(g, x, y, w, h, col, grid);
    caption(g, x + w / 2, y + h / 2 + 7, v, p, 20);
  }
  function arc(g, x, y, r, start, end, color, width = 3) {
    const k = g.ctx;
    k.strokeStyle = color;
    k.lineWidth = width;
    k.beginPath();
    k.arc(x, y, r, start, end);
    k.stroke();
  }
  add(
    "ayni-ortalama-farkli-yayilim",
    "Beş otobüs, tek ortalama",
    "Beş hattın yolculuk sürelerini aynı durak saatine göre hizala. Ortalama yerinde kalırken en erken ve en geç varış birbirinden uzaklaşır.",
    [
      [
        "Beş hattı hizala",
        "Hareketin başında beş yolculuk da on iki dakika sürer. Ortadaki kesikli hat ortak ortalamayı gösterir.",
      ],
      [
        "Süreleri çiftler hâlinde aç",
        "İlk hattan çıkan iki dakika son hatta eklenir. İçteki iki hattın birer dakikalık değişimi de birbirini dengeler.",
      ],
      [
        "Uzaklıkları karşılaştır",
        "Son süreler 8, 10, 12, 14 ve 16 dakikadır. Toplam yine 60 dakikadır, en erken ve en geç yolcu arasında sekiz dakika vardır.",
      ],
    ],
    (g, t) => {
      const u = ease(part(t, 0.12, 0.92));
      const X = (v) => 85 + (v - 7) * 63;
      caption(g, 400, 37, "Hatlardaki yolculuk süreleri", p, 24);
      for (let i = 0; i < 5; i++) {
        const y = 90 + i * 48,
          x = X(12 + (i - 2) * (g.choice ? 1 : 2) * u);
        g.line(80, y + 4, 714, y + 4, grid, 2);
        g.line(X(12), y + 4, x, y + 4, i < 2 ? blue : b, 4);
        bus(g, x, y, i === 2 ? a : i < 2 ? blue : b);
        g.text(34, y + 7, String.fromCharCode(65 + i), 19, muted);
      }
      g.ctx.setLineDash([4, 7]);
      g.line(X(12), 52, X(12), 316, a, 2);
      g.ctx.setLineDash([]);
      ruler(g, X(8), 316, X(16) - X(8), 8, "8 dk", "16 dk");
      caption(g, X(12), 359, "12 dk", a, 20);
    },
    {
      label: "Komşu hatlar arasındaki son fark",
      options: ["2 dakika", "1 dakika"],
      results: [
        "Süreler 8–16 dakikaya yayılır. En erken ve en geç hat arasındaki fark 8 dakikadır.",
        "Süreler 10–14 dakikaya yayılır. Açıklık 4 dakikaya iner, ortalama yine 12 dakikadır.",
      ],
      captions: [
        [],
        [
          null,
          "Dıştaki iki hat ikişer, içtekiler birer dakika yer değiştirir.",
          "Son süreler 10, 11, 12, 13 ve 14 dakikadır. Beşinin toplamı yine 60 dakikadır.",
        ],
      ],
    },
  );
  add(
    "birikimli-gorgul-dagilim",
    "Eşiği geçen kayıtlar",
    "Altı ölçümün üzerinde bir kapı gezdir. Kapının solunda ve tam üzerinde kalan ölçümleri say. Aynı değerdeki ölçümler kapıdan birlikte geçer.",
    [
      ["Kayıtları sırala", "Ölçümler 2, 4, 4, 7, 9 ve 10. Aynı değerdeki iki boncuk üst üste durur."],
      [
        "Kapıyı dörde getir",
        "Dört ölçüm birimi dahil edildiği anda iki boncuk birlikte katılır. Eşik altında veya eşikte üç kayıt olur.",
      ],
      [
        "Payı tamamla",
        "Son boncuk da geçildiğinde altı kaydın altısı sayılmıştır. İki kayıt arasındaki boşlukta pay değişmez.",
      ],
    ],
    (g, t) => {
      const values = [2, 4, 4, 7, 9, 10],
        x = (v) => 83 + v * 59,
        cut = (g.choice ? 4 : 10) * t;
      g.line(80, 192, 730, 192, grid, 3);
      ruler(g, x(0), 237, 590, 10, "0", "10");
      values.forEach((v, i) => {
        const hit = v <= cut;
        token(g, x(v), i === 2 ? 145 : 189, v, hit ? a : muted, 19);
        circle(g, 225 + i * 53, 321, 12, hit ? a : dark, hit ? a : grid);
      });
      const door = x(cut);
      g.line(door, 78, door, 232, b, 4);
      caption(g, Math.min(680, Math.max(130, door)), 61, "Eşik " + format(cut), b, 20);
      caption(g, 400, 370, values.filter((v) => v <= cut).length + " / 6 kayıt", p, 24);
    },
    {
      label: "Kapının duracağı eşik",
      options: ["10 birim", "4 birim"],
      results: [
        "10 veya altında altı ölçüm vardır. Birikimli pay 1 olur.",
        "4 veya altında üç ölçüm vardır. İki eşit kayıt birlikte girer ve birikimli pay 1/2 olur.",
      ],
      captions: [
        [],
        [null, null, "Kapı 4’te durdu. İki tane 4 ve bir tane 2 dahil olunca altı ölçümün üçü sayıldı."],
      ],
    },
  );
  add(
    "histogram-sinif-baslangici",
    "Örnekleri yeniden paketle",
    "Boncukların konumları sabit. Bölme duvarlarını kaydırıp hangi boncuğun komşu bölmeye geçtiğini izle.",
    [
      ["Ölçümleri yerleştir", "Her boncuk tek kaydı taşır. İki adet 11 ve iki adet 15 ayrı ayrı gösterilir."],
      ["Bölmeleri kaydır", "Sınıf genişliği beş birimdir. Yalnız başlangıcı sekizden ona doğru ilerlet."],
      [
        "Sınırdaki kayıtları izle",
        "Sol sınır sınıfa dahildir. Başlangıç 10 olduğunda ilk sınıfa 10, 11, 11, 12 ve 14 girer.",
      ],
    ],
    (g, t) => {
      const data = [10, 11, 11, 12, 14, 15, 15, 17, 18, 19],
        start = 8 + (g.choice ? 1 : 2) * ease(t),
        X = (v) => 55 + (v - 8) * 40,
        cols = [a, b, blue];
      for (let i = 0; i < 3; i++) {
        const lo = start + 5 * i,
          x = X(lo),
          w = 200;
        box(g, x, 98, w, 160, i % 2 ? "#293b43" : "#1b343e", cols[i]);
        caption(g, x + w / 2, 287, format(lo) + "–<" + format(lo + 5), cols[i], 18);
        caption(g, x + w / 2, 337, data.filter((v) => v >= lo && v < lo + 5).length + " kayıt", p, 22);
      }
      data.forEach((v, i) => {
        const y = v === data[i - 1] ? 160 : 207;
        token(g, X(v), y, v, cols[Math.floor((v - start) / 5)], 16);
      });
    },
    {
      label: "İlk bölmenin son konumu",
      options: ["10’da başla", "9’da başla"],
      results: [
        "[10, 15) aralığı 5 kayıt, [15, 20) aralığı 5 kayıt taşır.",
        "[9, 14) aralığına 4, [14, 19) aralığına 5, [19, 24) aralığına 1 kayıt düşer.",
      ],
      captions: [
        [],
        [
          null,
          "Sınıf genişliğini beşte tutarak duvarları 8’den 9’a kaydır.",
          "14 ikinci bölmenin, 19 üçüncü bölmenin sol sınırına düşer.",
        ],
      ],
    },
  );
  add(
    "ceyreklikler-ve-tukey-citleri",
    "Çitin dışına çıkan uç değer",
    "Ortadaki yarının uzunluğunu bir ölçü şeridi gibi katla. Bu şerit, en büyük değerin bulunduğu yere kadar uzanabilecek mi?",
    [
      [
        "Orta yarıyı işaretle",
        "Alt çeyreklik 5,5, üst çeyreklik 12,5. Ortadaki yarının genişliği yedi birim.",
      ],
      [
        "Bir buçuk şerit ekle",
        "Üst çeyreklikten sağa doğru önce yedi, sonra üç buçuk birim ilerle. Üst çit 23 olur.",
      ],
      [
        "En büyük kaydı sürükle",
        "Son nokta 25’e ulaştığında çitin dışındadır. Bu işaret, ölçümün nedenini araştırmaya çağırır.",
      ],
    ],
    (g, t) => {
      const X = (v) => 60 + v * 26;
      const u = part(t, 0.24, 0.69),
        far = 16 + (g.choice ? 6 : 9) * ease(part(t, 0.5, 0.94));
      ruler(g, X(0), 244, 650, 25, "0", "25");
      box(g, X(5.5), 154, 7 * 26, 57, pale, a);
      g.line(X(9), 142, X(9), 222, p, 4);
      caption(g, X(9), 133, "Ortanca 9", p);
      g.line(X(12.5), 104, X(12.5 + 10.5 * u), 104, b, 7);
      g.line(X(23), 85, X(23), 241, b, 2);
      caption(g, X(23), 68, "Çit 23", b);
      token(g, X(far), 222, format(far), far > 23 ? c : blue, 21);
      caption(g, X(9), 326, "Çeyrekler açıklığı 7", a, 21);
    },
    {
      label: "En büyük kaydın gideceği yer",
      options: ["25 birim", "22 birim"],
      results: [
        "25, üst çit 23’ü geçer ve incelemeye değer bir kayıt olarak işaretlenir.",
        "22 üst çitin içinde kalır. Çeyrekler ve 23 birimlik çit aynı yerde durur.",
      ],
      captions: [
        [],
        [null, null, "En büyük değer 22’de durur. Çitin bu yanında kalınca uyarı rengi yanmaz."],
      ],
    },
  );
  add(
    "ortanca-mutlak-sapma",
    "Ortadaki parça mı, ortadaki uzaklık mı?",
    "Önce beş parçanın ortanca boyunu bul. Sonra boyları bir kenara bırakıp yalnızca altın çizgiye olan uzaklıkları sırala. Üçüncü sıraya bu kez ne geliyor?",
    [
      ["Boyları oku", "Parçalar kısadan uzuna dizili. Ortadaki parça 9 mm. Son parça uzarken bu sıralamayı bozuyor mu?"],
      ["Farkı katla", "8 ve 10 mm’lik parçaların uçları çizginin ayrı taraflarında. Her iki uçtan çizgiye kadar birer milimetre sayarsın. İki ayrı ölçüm aynı uzaklığı verir."],
      ["Tekrar sırala", "Uzaklıkları soldan sağa küçükten büyüğe diz. Ortancayı bulmak için üçüncü işarete bak. En uçtaki değer değişse de ilk dört işaretin sırası korunuyor."],
    ],
    (g, t) => {
      const far = 12 + (g.choice ? 2 : 6)*ease(part(t,0,0.52));
      const X = v => 48 + 24*v, middle = X(9);
      const vals = [7,8,9,10,far], ranks = [3,1,0,2,4];
      caption(g,210,35,"Boy (mm)",p,23);
      caption(g,640,35,"Uzaklık (mm)",b,23);
      g.line(middle,51,middle,262,b,2);
      vals.forEach((v,i)=>{
        const y = 73 + i*43, col = i===4?c:i===2?b:a;
        box(g,X(0),y-10,X(v)-X(0),20,pale,grid);
        for(let k=1;k<v;k++)g.line(X(k),y-9,X(k),y-3,muted,1);
        g.line(middle,y,X(v),y,col,5);
        circle(g,X(v),y,5,col,p);
        g.text(Math.max(X(v),middle)+16,y+7,format(v),21,col);
        const rank = ranks[i], tx = 144+128*rank;
        const k = part(t,0.52+0.083*rank,0.665+0.083*rank);
        // Ayrı yollarla taşınan değerler, eşit iki sapmanın da kaydını korur.
        const exit = ease(part(k,0,.26)), down = ease(part(k,.23,.61));
        const xx = mix(639+111*exit,tx,ease(part(k,.6,1))), yy = mix(y,316,down);
        if (k===0) {
          g.line(562,y,607,y,grid,2);

        }
        circle(g,xx,yy,21,dark,rank===2&&k>0.85?b:col);
        caption(g,xx,yy+7,format(Math.abs(v-9)),p,i===4?17:22);
      });
      if(t>.86) {
        circle(g,400,316,25+2*Math.sin(22*t),null,b);
        caption(g,400,380,"Ortanca uzaklık  1 mm",b,24);
      } else caption(g,400,380,t<.52?"Ortanca boy  9 mm":"Uzaklıkları sırala",b,24);
    },
    {
      label: "Son parçanın boyu",
      options: ["18 mm", "14 mm"],
      results: [
        "18 mm’lik parça ortancadan 9 mm uzakta. Uzaklıklar sıralanınca 0, 1, 1, 2 ve 9 elde edilir. Üçüncü uzaklık 1 mm.",
        "14 mm’lik parça için uzaklık 14 − 9 = 5 mm. Sıralı uzaklıklar 0, 1, 1, 2 ve 5. Üçüncü uzaklık yine 1 mm.",
      ],
    },
  );
  add(
    "kirpilmis-ortalama",
    "Uç kayıtları masadan al",
    "Bir uç kaydın değişimi bütün parçaların denge noktasını kaydırır. İki uç dışarı alınınca kalan sekizin merkezi nerede durur?",
    [
      [
        "On parçayı masaya koy",
        "4’ten 12’ye dokuz ardışık değere, onuncu bir kayıt ekle. İçteki sekiz taş 5 ile 12 arasındadır.",
      ],
      [
        "Son taşı uzaklaştır",
        "En büyük değer büyüdükçe on kaydın ortalaması sağa gider. Taşların ağırlıkları eşittir.",
      ],
      [
        "Her uçtan bir taşı ayır",
        "Dıştaki iki kayıt ayrılınca sekiz değerin toplamı 68 kalır. Kırpılmış ortalama 8,5 olur.",
      ],
    ],
    (g, t) => {
      const high = 14 + (g.choice ? 2 : 10) * ease(part(t, 0.1, 0.64)),
        drop = ease(part(t, 0.63, 0.94)),
        X = (v) => 62 + (v - 3) * 30,
        vals = [4, 5, 6, 7, 8, 9, 10, 11, 12, high];
      g.line(68, 214, 710, 214, muted, 4);
      vals.forEach((v, i) => {
        let y = 190 - (i === 0 || i === 9 ? 78 * drop : 0);
        circle(g, X(v), y, 13, i === 0 || i === 9 ? c : a);
      });
      const all = (72 + high) / 10;
      arrow(g, X(all), 296, X(all), 222, b);
      arrow(g, X(8.5), 94, X(8.5), 166, a);
      caption(g, 430, 75, "İçteki sekiz taşın merkezi 8,5", a);
      caption(g, 395, 344, "On kaydın ortalaması " + format(all), b);
    },
    {
      label: "Son taşın değeri",
      options: ["24 birim", "16 birim"],
      results: [
        "On taşın ortalaması 9,6, uçlar kaldırılınca 8,5 olur.",
        "Son taş 16 olunca bütün taşların ortalaması 8,8 olur. Aynı iki uç kaldırılınca içteki sekizin ortalaması 8,5 kalır.",
      ],
      captions: [
        [],
        [
          null,
          "Son taş 16’ya ilerler. Bütün taşların merkezi önceki koşuldakinden daha az kayar.",
          "4 ve 16 ayrılır. Kalan sekiz taşın toplamı 68’dir.",
        ],
      ],
    },
  );
  add(
    "esit-mesafede-harmonik-ortalama",
    "Dönüş yolunun saati",
    "İki yönde de on iki kilometre giden aracın yollarını birleştir. Ortalama hız için iki saati aynı kronometrede topla.",
    [
      [
        "Gidişi zamanla",
        "12 kilometreyi saatte 12 kilometreyle alan araç, yolun bu yarısında 60 dakika geçirir.",
      ],
      ["Daha hızlı geri dön", "Dönüşte hız 24 km/sa olur. Aynı mesafe ikinci yönde yalnız 30 dakika sürer."],
      [
        "İki yönü birden ölç",
        "24 kilometrelik toplam yol 1,5 saate bölünür. Bütün yolculuğun ortalama hızı 16 km/sa olur.",
      ],
    ],
    (g, t) => {
      const back = g.choice ? 20 : 30,
        minute = t * (60 + back),
        x = minute < 60 ? 110 + (minute / 60) * 550 : 660 - ((minute - 60) / back) * 550;
      for (const y of [150, 231]) {
        g.line(105, y, 664, y, grid, 10);
        g.ctx.setLineDash([14, 12]);
        g.line(105, y, 664, y, muted, 2);
        g.ctx.setLineDash([]);
      }
      g.text(107, 107, "Gidiş · 12 km/sa", 21, a);
      g.text(460, 283, "Dönüş · " + (g.choice ? 36 : 24) + " km/sa", 21, b);
      bus(g, x, minute < 60 ? 145 : 226, minute < 60 ? a : b, 76);
      caption(g, 398, 347, "Geçen süre " + Math.round(minute) + " dakika", p, 25);
    },
    {
      label: "12 kilometrelik dönüşün hızı",
      options: ["24 km/sa", "36 km/sa"],
      results: [
        "Dönüş 30 dakika sürer. 24 km / 1,5 saat = 16 km/sa.",
        "Dönüş 20 dakika sürer. Bütün yol 80 dakikada tamamlandığından ortalama 18 km/sa olur.",
      ],
      captions: [
        [],
        [
          null,
          "Gidiş hâlâ 60 dakika sürer. Dönüşte 12 km, saatte 36 km hızla 20 dakikada alınır.",
          "Toplam 24 km’yi toplam 80 dakikaya böl. Ortalama hız 18 km/sa olur.",
        ],
      ],
    },
  );
  add(
    "bilesik-buyume-ve-geometrik-ortalama",
    "Yüz parçalık mozaik",
    "Her dönemin yüzdesini o dönemin başlangıç değerine uygula. İkinci dönemin sonuçları ilk dönemin üstüne kurulur.",
    [
      ["Yüz taşı diz", "Her kare başlangıç miktarının bir birimidir. On sıranın her birinde on taş vardır."],
      [
        "Dörtte birini ekle",
        "Yüz taşın yüzde 25’i olan 25 taşı yanına getir. İkinci dönemin tabanı 125 taşa çıkar.",
      ],
      [
        "İkinci dönemin azalışını uygula",
        "125 taşın yüzde 20’si 25 taştır. Yüz taşa dönüşte iki dönemlik eşdeğer sabit değişim yüzde sıfırdır.",
      ],
    ],
    (g, t) => {
      const n =
        100 + Math.round(25 * part(t, 0.05, 0.48)) - Math.round((g.choice ? 50 : 25) * part(t, 0.55, 0.95));
      for (let i = 0; i < 125; i++) {
        const col = i % 25,
          row = Math.floor(i / 25),
          x = 60 + col * 27,
          y = 90 + row * 32;
        box(g, x, y, 22, 25, i < n ? (i >= 100 ? b : pale) : dark, i < n ? (i >= 100 ? b : a) : grid);
      }
      caption(g, 400, 310, n + " birim", p, 32);
      caption(
        g,
        400,
        355,
        t < 0.5 ? "100 × 1,25" : g.choice ? "125 × 0,60" : "125 × 0,80",
        t < 0.5 ? a : b,
        21,
      );
    },
    {
      label: "İkinci dönemin küçülme oranı",
      options: ["%20", "%40"],
      results: [
        "100 birim 125’e çıkar, ardından 100’e döner. Dönemlik geometrik ortalama değişim %0’dır.",
        "125’ten 50 birim eksilir ve 75 kalır. Dönemlik eşdeğer çarpan √0,75 ≈ 0,866’dır.",
      ],
      captions: [
        [],
        [
          null,
          null,
          "İkinci dönemde 125 birimin %40’ı çıkar. 75 kalan birimi 100 başlangıç birimiyle karşılaştır.",
        ],
      ],
    },
  );
  add(
    "standart-puan-ve-referans-grubu",
    "Aynı puana iki cetvel",
    "Seçtiğin sınav puanını iki grubun cetvelinde işaretle. Sıfırın yeri ve bir basamağın boyu gruptan gruba değişir.",
    [
      ["Kâğıdı sabitle", "Kâğıttaki puan sabit. İki grupta da aynı dikey çizgiyi izle."],
      [
        "Birinci cetveli kur",
        "Birinci grubun ortalaması 60 ve standart sapması 10 puandır. Sonuç ortalamanın bir standart sapma üzerindedir.",
      ],
      [
        "İkinci cetveli yanaştır",
        "İkinci grubun ortalaması 70 ve standart sapması 5 puandır. Aynı kâğıdın bu gruptaki standart puanı sıfırdır.",
      ],
    ],
    (g, t) => {
      const X = (v) => 84 + (v - 45) * 13,
        score = g.choice ? 80 : 70,
        marker = X(score);
      g.line(marker, 72, marker, 305, b, 3);
      caption(g, marker, 55, score + " puan", b, 24);
      [
        [60, 10, 140, a, "Grup A"],
        [70, 5, 255, blue, "Grup B"],
      ].forEach(([m, s, y, col, name], i) => {
        const offset = i === 1 ? 95 * (1 - ease(part(t, 0.36, 0.85))) : 0;
        g.line(X(46), y + offset, X(90), y + offset, grid, 4);
        for (let k = -2; k <= 2; k++) {
          const v = m + s * k;
          if (v < 45) continue;
          const x = X(v);
          g.line(x, y + offset - 10, x, y + offset + 10, col, 3);
          caption(g, x, y + offset + 34, (k > 0 ? "+" : "") + k, col, 17);
        }
        g.text(41, y + offset - 24, name, 19, p);
      });
    },
    {
      label: "İki cetvele tutulan puan",
      options: ["70 puan", "80 puan"],
      results: [
        "70 puan A’da ortalamanın bir standart sapma üstünde, B’de ortalamadadır.",
        "80 puan A’da iki, B’de iki standart sapma yukarıdadır. İki cetvel bu ham puanda buluşur.",
      ],
      captions: [
        [],
        [
          "Her cetvelin sıfırı o grubun ortalamasıdır. 80 puanı seçtin.",
          "A’nın 10 puanlık adımlarını say. 60’tan 80’e iki adım var.",
          "B’de 70’ten 80’e çıkmak için iki tane 5 puanlık adım gerekir.",
        ],
      ],
    },
  );
  add(
    "simpson-paradoksu-ve-grup-bilesimi",
    "Hangi ekip daha başarılı?",
    "Her ekibe yüz iş geliyor. Turkuaz dilim kolay işleri, altın rengi dilim zor işleri gösteriyor. Başarılı işlerin beklenen sayısını iki dilim için ayrı hesapla.",
    [
      [
        "Başarı oranlarını ayır",
        "A kolay işlerin %90’ını, zor işlerin %40’ını başarıyla bitiriyor. B’nin oranları sırasıyla %80 ve %30. Önce işlerin dağılımı iki ekipte de aynı.",
      ],
      [
        "A’nın işlerini değiştir",
        "A’nın kolay iş sayısı 80’den 20’ye inerken hangi anda iki toplam eşitleniyor? İşaretler aynı hizaya geldiğinde duraklat.",
      ],
      [
        "Sıralamayı kontrol et",
        "A’nın kolay işlerden 18, zor işlerden 32 başarı beklemesi toplamda %50 eder. B, 64 ile 6’yı toplayıp %70’e ulaşıyor.",
      ],
    ],
    (g, t) => {
      const progress = ease(part(t,0.10,0.93));
      const easy = 80 - (g.choice ? 20 : 60)*progress;
      const X = v => 166+5.7*v;
      const success = n => 40 + n/2;
      const shared = success(easy);
      g.line(X(70),67,X(70),312,"#879ba7",1.7);
      caption(g,X(70),48,"B’nin toplamı  %70",muted,20);
      [[easy,0.9,0.4],[80,0.8,0.3]].forEach(([n,r,q],i)=>{
        const y=119+136*i;
        const k=Math.round(n);
        const sum=k*r+(100-k)*q;
        caption(g,87,y,i?"B ekibi":"A ekibi",p,23);
        caption(g,87,y+38,"%"+format(sum),i?blue:p,26);
        g.rect(X(0),y-16,570,21,grid);
        g.rect(X(0),y-16,5.7*n,21,a);
        g.rect(X(n),y-16,5.7*(100-n),21,b);
        g.text(X(0),y-26,k+" kolay  ×  %"+Math.round(r*100),19,a,"left");
        g.text(X(100),y-26,(100-k)+" zor  ×  %"+Math.round(q*100),19,b,"right");
        g.rect(X(0),y+14,570,24,grid);
        g.rect(X(0),y+14,5.7*n*r,24,a);
        g.rect(X(n*r),y+14,5.7*(100-n)*q,24,b);
        for(let j=0;j<=100;j+=10)g.line(X(j),y-16,X(j),y+5,"#0b2d363d",2);
        const tip=X(i?70:shared);
        g.line(tip,y+10,tip,y+44,p,3);
        circle(g,tip,y+26,6,p);
        g.text(X(0),y+67,format(k*r)+" + "+format((100-k)*q)+" = "+format(sum),20,p,"left");
      });
      caption(g,400,370,Math.round(easy)===60?"İki toplam eşit":shared>70?"A önde":"B önde",b,23);
    },
    {
      label: "A ekibinin son iş bileşimi",
      options: ["20 kolay iş", "60 kolay iş"],
      results: [
        "A iki iş türünde de B’den başarılıdır. Fakat A’nın toplam başarısı %50, B’ninki %70’tir.",
        "A’nın 60 kolay ve 40 zor işteki beklenen başarısı %70 olur. B’nin farklı iş bileşimi de aynı toplamı verir.",
      ],
      captions: [
        [],
        [
          null,
          "A’nın kolay iş sayısı 80’den 60’a insin. B’ye yine 80 kolay iş geliyor. İşaretler aynı hizaya geldiğinde iki dilimin uzunluğuna bak.",
          "A için 54 + 16, B için 64 + 6. İki ekip aynı toplam başarı oranına farklı yollardan ulaşıyor.",
        ],
      ],
    },
  );
  add(
    "sonlu-evren-duzeltmesi",
    "Son çekmece açıldığında",
    "Her çekmecede bir dosya var. Puanların evren standart sapması 10. Bir kez açılan çekmeceyi yeniden seçmeden ilerle. Sağda aynı sayıda seçim için iki yöntemin standart hatasını izle.",
    [
      [
        "Bir dosya seç",
        "Her kare ayrı bir dosya. Yeşil işaret, o dosyanın artık örnekte olduğunu gösteriyor. İlk çekilişte iki yöntem aynı belirsizlikle başlar.",
      ],
      [
        "İki yöntemi izle",
        "Mavi çizgi aynı kaydın yeniden seçilebildiği yöntemi, turkuaz çizgi ise her çekilişte yeni bir kayıt açmayı gösteriyor. Aradaki farkı son çekilişlere doğru izle.",
      ],
      [
        "Standart hataları karşılaştır",
        "Yüz farklı dosya açıldığında örnekleme hatası sıfıra iner. Dosyayı geri koyarak yüz seçim yaparsan standart hata hâlâ 1 birimdir. Kayıt hataları ayrı bir konudur.",
      ],
    ],
    (g, t) => {
      const limit=g.choice?25:100;
      const cursor=1+(limit-1)*t, n=Math.floor(cursor);
      const error=(k,replace)=>10/Math.sqrt(k)*(replace?1:Math.sqrt((100-k)/99));
      for(let i=0;i<100;i++) {
        const x=53+(i%10)*27, y=47+Math.floor(i/10)*28;
        const order=(i*37)%100, u=clamp(cursor-order);
        box(g,x,y,22,20,u?pale:dark,u?a:grid);
        if(u>0) g.rect(x+2,y+2,18,16*u,a);
        g.line(x+6,y+10,x+16,y+10,u?dark:muted,2);
      }
      const X=k=>402+3.4*(k-1), Y=v=>251-19*v;
      g.line(402,53,402,251,muted,2);
      g.line(402,251,X(100),251,muted,2);
      caption(g,570,37,"Standart hata",p,22);
      for(const k of [1,25,50,75,100]){
        g.line(X(k),251,X(k),258,muted,2);
        caption(g,X(k),279,String(k),muted,17);
      }
      for(const v of [0,5,10]) {
        g.line(402,Y(v),X(100),Y(v),grid,1);
        caption(g,379,Y(v)+6,String(v),muted,16);
      }
      [true,false].forEach((replace,i)=>{
        const color=replace?blue:a;
        const points=Array.from({length:n},(_,j)=>[X(j+1),Y(error(j+1,replace))]);
        g.path(points,color,3);
        circle(g,X(n),Y(error(n,replace)),i?4:7,color);
        const y=322+i*36;
        g.text(384,y,replace?"Geri koyarak":"Geri koymadan",20,color,"left");
        g.text(741,y,format(error(n,replace)),22,color,"right");
      });
      caption(g,187,363,n+" / 100 çekmece",p,22);
    },
    {
      label: "Açılacak çekmece sayısı",
      options: ["100 çekmece", "25 çekmece"],
      results: [
        "Evrenin tamamı açıldığında örneklemeden kaynaklanan standart hata sıfır olur.",
        "25 çekmecede düzeltilmiş standart hata 10/√25 × √(75/99) ≈ 1,74 birimdir.",
      ],
      captions: [
        [],
        [
          null,
          "25. çekmeceye doğru ilerlerken mavi ve turkuaz işaretleri izle. İki işaret arasındaki uzaklık nasıl değişiyor?",
          "Geri koyarak seçimde standart hata 2 birimdir. Yerine koymadan seçimde 2 × √(75/99) ≈ 1,74 olur.",
        ],
      ],
    },
  );
  add(
    "kume-ici-benzerlik-ve-etkin-buyukluk",
    "Bir sınıfta beş yanıt",
    "Yirmi sınıftan beşer öğrenci seçtik. Solda bir öğrencinin dört sınıf arkadaşıyla bağlantısını, sağda yüz yanıtın ortalama için taşıdığı bilgiyi izle.",
    [
      ["Beş kişiyi say", "Ortadaki öğrenciyle aynı sınıfta dört kişi daha var. Başka sınıflardaki öğrencilerin yanıtlarını bu sınıftan bağımsız kabul ediyoruz."],
      ["Dört bağı izle", "Her çizginin dolan kısmı aynı sınıftaki iki yanıtın korelasyonunu gösterir. Bir öğrencinin kendi payı 1. Dört arkadaşı için bu değere dört kez ρ eklenir."],
      ["Bilgiyi karşılaştır", "Noktaların sayısı değişmedi. Yüzü tasarım etkisine bölünce ortalamanın varyansı bakımından kaç bağımsız gözlemin aynı işi göreceğini buluyorsun."],
    ],
    (g,t)=>{
      const rho = (g.choice?0.5:1)*t, effect = 1+4*rho, n = 100/effect;
      caption(g,192,36,"Bir sınıf",p,24);
      caption(g,581,36,"20 sınıf · 100 öğrenci",p,22);
      const person = (x,y,col)=>{
        circle(g,x,y,25,dark,col);
        circle(g,x,y-7,7,col);
        g.path([[-13,11],[-10,5],[0,2],[10,5],[13,11]].map(([dx,dy])=>[x+dx,y+dy]),col,3,col,true);
      };
      for(const dx of [-104,104])for(const dy of [-82,82]){
        const x=192+dx,y=176+dy;
        g.line(192,176,x,y,grid,9);
        g.line(192,176,192+dx*rho,176+dy*rho,b,8);
        person(x,y,a);
      }
      person(192,176,b);
      caption(g,192,328,"ρ = "+format(rho),b,23);
      caption(g,192,372,"1 + 4ρ = "+format(effect),p,24);
      for(let i=0;i<100;i++) {
        const col=i%10,row=Math.floor(i/10),x=466+col*24+(col>=5?14:0),y=70+row*18;
        circle(g,x,y,6,a);
      }
      box(g,427,261,310,20,dark,grid);
      g.rect(427,261,310*n/100,20,b);
      for(let k=1;k<10;k++)g.line(427+k*31,261,427+k*31,281,dark,1.4);
      caption(g,581,328,"Etkin büyüklük",muted,21);
      caption(g,581,372,"100 / "+format(effect)+" ≈ "+format(n),b,24);
    },
    {
      label: "Sınıf içindeki benzerlik",
      options: ["Tam benzerlik", "Orta benzerlik"],
      results: [
        "ρ = 1 olunca dört bağlantının her biri tam katkı yapar. Varyans 5 katına çıkar. 100 yanıtın ortalaması 20 bağımsız yanıtınki kadar belirsizlik taşır.",
        "ρ = 0,5 olunca dört yarım katkı toplam 2 eder. Tasarım etkisi 1 + 2 = 3. Etkin büyüklük 100 / 3 ≈ 33,33 olur.",
      ],
    },
  );
  add(
    "yanitlamama-ve-grup-agirliklari",
    "Kursa kimler, ankete kimler katıldı?",
    "Hazırlık süresi sabah grubundan gelen yanıtlarda ortalama 10, akşam grubunda 20 dakika. Her iki kursun katılımcı sayısı aynı.",
    [
      [
        "Yanıtları yan yana koy",
        "İki gruptan da 40’ar zarf gelirse ham ortalama tam ortadadır. Akşamdan gelen zarf sayısı azalırken her grubun kendi ortalamasını sabit tut.",
      ],
      [
        "Yanıt payına bak",
        "Sabah grubunda 40 yanıt var. Akşam grubunun yanıt sayısı 10’a doğru inerken ham ortalama hangi grubun ortalamasına yaklaşıyor?",
      ],
      [
        "Grup payına dön",
        "Ham ortalama (40 × 10 + 10 × 20) / 50 = 12 dakikadır. İki gruba eşit pay verince (10 + 20) / 2 = 15 dakika bulursun.",
      ],
    ],
    (g, t) => {
      const remaining=40-(g.choice?15:30)*ease(part(t,0.06,0.78));
      const n=Math.round(remaining), mean=k=>(400+20*k)/(40+k);
      [40,remaining].forEach((count,j)=>{
        const x=121+j*351,col=j?b:a;
        caption(g,x+103,46,j?"Akşam  ·  20 dk":"Sabah  ·  10 dk",col,22);
        for(let i=0;i<40;i++){
          const X=x+(i%8)*29,Y=65+Math.floor(i/8)*23;
          const u=clamp(count-i);
          box(g,X,Y,23,15,dark,grid);
          if(!u) continue;
          g.ctx.save();
          g.ctx.globalAlpha=u;
          const h=Y-14*(1-u);
          box(g,X,h,23,15,col,col);
          g.path([[X,h],[X+11,h+9],[X+23,h]],dark,1.7);
          g.ctx.restore();
        }
        caption(g,x+103,211,Math.round(count)+" yanıt",p,21);
      });
      const X=m=>131+54*(m-10);
      const pos=X(mean(remaining));
      g.line(131,286,671,286,grid,5);
      for(let j=0;j<=10;j++) g.line(131+j*54,278,131+j*54,294,muted,2);
      caption(g,91,294,"10",a,22);
      caption(g,712,294,"20",b,22);
      g.line(pos,264,pos,286,blue,4);
      circle(g,pos,286,8,blue);
      caption(g,pos,251,"Ham  "+format(mean(n))+" dk",blue,21);
      const equal=ease(part(t,0.78,1));
      if(equal>0){
        g.line(pos,313,pos+(X(15)-pos)*equal,313,a,4);
        circle(g,pos+(X(15)-pos)*equal,313,7,a);
        if(equal===1)g.line(X(15),313,X(15),286,a,2);
      }
      caption(g,400,365,equal===1?"Eşit grup payıyla  15 dk":"Her yanıta aynı ağırlığı ver",p,21);
    },
    {
      label: "Akşam grubundan dönen zarf",
      options: ["10 zarf", "25 zarf"],
      results: [
        "Sabah 40, akşam 10 yanıt olduğunda ham ortalama 12 dakikadır. Eşit grup ağırlıklarıyla 15 dakika bulunur.",
        "Sabah 40, akşam 25 yanıt olduğunda ham ortalama yaklaşık 13,85 dakikadır. Eşit grup ağırlıklarıyla yine 15 dakika bulunur.",
      ],
      captions: [
        [],
        [
          null,
          "Akşam grubunun yanıt sayısı bu kez 25’e doğru iniyor. Ham ortalama 10 dakikaya önceki kadar yaklaşacak mı?",
          "(40 × 10 + 25 × 20) / 65 yaklaşık 13,85 dakikadır. İki gruba eşit pay verince sonuç yine 15 dakikadır.",
        ],
      ],
    },
  );
  add(
    "dahil-olma-olasiligi-ve-toplam",
    "Bir kaydın temsil ettiği pay",
    "Örnekleme giren her rafı bir kartla göster. Seçilme şansı azalan rafın toplam tahminindeki payının nasıl değiştiğini incele.",
    [
      ["Üç kartı oku", "Her kart bir rafı gösteriyor. Altındaki p, rafın örnekleme girme olasılığı. Karttaki kitap sayısını p’ye bölerek rafın toplam tahminine katkısını bul."],
      [
        "Seçim paylarını uygula",
        "İlk iki rafın seçilme olasılığı 1/2. Bu yüzden 4 ve 6 kitap hesaba 8 ve 12 olarak giriyor. Son rafın arkasında kaç katman var?",
      ],
      [
        "Katkıları bir araya getir",
        "Son rafın katkısı 8 / 0,25 = 32 olur. Üç renkli dilim birlikte 52 kitabı temsil eder. Başka raflar seçilseydi tahmin de değişebilirdi.",
      ],
    ],
    (g, t) => {
      const prob = g.choice ? 0.5 : 0.25;
      const totals = [];
      let start = 56;
      g.rect(start, 342, 676, 14, grid);
      [
        [140, 4, 0.5, a],
        [385, 6, 0.5, blue],
        [630, 8, prob, b],
      ].forEach(([x, val, pr, col], i) => {
        const count = 1 / pr;
        const k = ease(part(t, i * 0.29, i * 0.29 + 0.35));
        const amount = val * count;
        g.rect(start, 342, 13 * amount * k, 14, col);
        start += amount * 13;
        if (k === 1) totals.push(amount);
        for (let j = Math.ceil(count) - 1; j >= 0; j--) {
          const alpha = clamp(count - j);
          g.ctx.save();
          g.ctx.globalAlpha = alpha;
          box(
            g,
            x - 51 + j * 13 * k,
            122 - j * 14 * k,
            100,
            107,
            dark,
            col,
          );
          g.ctx.restore();
        }
        caption(g, x, 181, String(val), col, 38);
        caption(g, x, 271, "p = " + format(pr), muted, 20);
        if (k === 1) caption(g, x, 316, val + " × " + count + " = " + amount, col, 23);
      });
      const sum = totals.reduce((acc, n) => acc + n, 0);
      caption(g, 400, 52, totals.length === 3 ? "Toplam tahmini" : "Raflar ne kadar katkı yapıyor?", p, 25);
      if (totals.length) caption(g, 400, 387, (totals.length === 1 ? "İlk katkı  " : totals.join(" + ") + " = ") + sum, p, 22);
    },
    {
      label: "8 birimlik kaydın son seçilme olasılığı",
      options: ["1/4", "1/2"],
      results: [
        "Üç kayıt 8 + 12 + 32 = 52 birimlik toplam tahmini verir.",
        "Üçüncü kayıt da yarı olasılıkla seçildiğinde katkısı 16 olur. Toplam tahmini 36 birime iner.",
      ],
      captions: [
        [],
        [
          null,
          "Her rafın seçilme olasılığı 1/2. Kartları ikişer katman hâlinde aç ve her raftaki kitap sayısını ikiyle çarp.",
          "8, 12 ve 16 birimlik katkıları toplayınca tahmin 36 birim olur.",
        ],
      ],
    },
  );
  add(
    "eslestirilmis-farklar-ve-kimlik",
    "D’nin 13 puanı nereye gitti?",
    "Her harf bir öğrenciyi gösteriyor. İkinci sınavın listesi bir satır yukarı kayarken A’nın 12 puanını izle. D’nin karşısına gelirse bu puan kime aittir?",
    [
      [
        "A’yı izle",
        "İlk sınavda A’nın puanı 10, D’ninki 25. İkinci listede A’nın kartı en üstten en alta gidiyor. Harfi ve puanı birlikte takip et.",
      ],
      [
        "Satırları oku",
        "İki sütunu aynı satırdan okumayı dene. İlk satırda A ile B yan yana geliyor. En alttaki 12 puanı D’nin 25 puanıyla karşılaştırmak doğru mu?",
      ],
      [
        "Ortalamayı denetle",
        "Üç satırda +7, son satırda −13 buldun. Toplam 8, yani satır başına +2. Sınıf ortalaması doğru çıktığı hâlde tek bir öğrencinin bile puanlarını doğru eşleştirmedin.",
      ],
    ],
    (g, t) => {
      const ids = "ABCD", colors = [a, b, blue, c];
      const row = i => 81 + 69 * i;
      const shifted = ease(part(t, .02, .35)) - (g.choice ? ease(part(t, .38, .68)) : 0);
      // A önce sütundan çıkar. Diğer üç kart yer değiştirirken sağdaki boşluktan geçer.
      const slide = part(shifted, .22, .78);
      const transfer = part(shifted, 0, .22) - part(shifted, .78, 1);
      const tokenAt = (i, x, y, value) => {
        const col = colors[i];
        box(g, x - 60, y - 23, 120, 46, dark, col);
        g.circle(x - 32, y, 18, col);
        caption(g, x - 32, y + 8, ids[i], dark, 22);
        caption(g, x + 21, y + 9, value, p, 25);
      };
      caption(g, 105, 33, "İlk sınav", p);
      caption(g, 391, 33, "Son sınav", p);
      caption(g, 662, 33, "Son − ilk", p);
      const points = Array.from(ids, (_, i) => [
        391 + (i === 0 ? 150 * transfer : 0),
        mix(row(i), row((i + 3) % 4), slide)
      ]);
      for (const [i, [x, y]] of points.entries()) {
        const col = colors[i], start = row(i);
        g.ctx.globalAlpha = t < .7 ? .9 : .38;
        g.ctx.beginPath();
        g.ctx.moveTo(165, start);
        g.ctx.bezierCurveTo(235, start, 250, y, x - 61, y);
        g.ctx.lineWidth = 3;
        g.ctx.strokeStyle = col;
        g.ctx.stroke();
        g.ctx.globalAlpha = 1;
      }
      for (let i = 0; i < 4; i++) {
        const y = row(i), v = 10 + 5 * i;
        tokenAt(i, 105, y, v);
        tokenAt(i, ...points[i], v + 2);
        const u = part(t, (g.choice ? .68 : .39) + i * (g.choice ? .07 : .135), (g.choice ? .77 : .53) + i * (g.choice ? .07 : .135));
        if (!u) continue;
        const j = g.choice ? i : (i + 1) % 4, last = 12 + 5 * j;
        const diff = last - v, col = g.choice ? a : c;
        g.line(455, y, 455 + 91 * u, y, col, 3);
        g.circle(455 + 91 * u, y, 5, col);
        if (u < .65) continue;
        caption(g, 660, y + 8, last + " − " + v + " = " + (diff < 0 ? "−" + -diff : "+" + diff), col, 23);
      }
      g.line(45, 328, 755, 328, grid, 2);
      caption(g, 400, 371, t < .35 ? "A’nın kartını izle" : t < .98 ?
        (g.choice ? "Aynı harfleri yan yana getir" : "Aynı satırda iki farklı öğrenci var") :
        (g.choice ? "(2 + 2 + 2 + 2) / 4 = +2 puan" : "(7 + 7 + 7 − 13) / 4 = +2 puan"), b, 24);
    },
    {
      label: "İkinci sınavın listesi",
      options: ["Bir satır kaydır", "Kimliğe göre eşleştir"],
      results: [
        "D’nin 25 puanından A’nın 12 puanına geçmek −13 verir. Bu iki ayrı kişinin puanlarıdır. Dört satırın ortalama farkı yine +2’dir.",
        "A’nın iki puanı 10 ve 12, D’ninkiler 25 ve 27. Harfleri eşleştirince dört öğrencinin de iki puan kazandığını görüyoruz.",
      ],
      captions: [
        [],
        [
          null,
          "Bu kez ikinci listedeki harfleri ilk listedeki eşlerine geri götür. D’nin 25 puanını hangi kart tamamlıyor?",
          "Her öğrenci iki puan kazandı. İki listede de aynı dört harf birer kez kullanıldığı için ortalama yine +2. Bu kez dört farkı da birer öğrenciye bağlayabiliyorsun.",
        ],
      ],
    },
  );
  add(
    "bootstrap-ortalamalarinin-tam-dagilimi",
    "Üç çekiliş, yirmi yedi yol",
    "Üç taş arasından birini çek, değerini kaydet ve yerine koy. Farklı çekiliş dizilerinin aynı ortalamaya nasıl ulaştığını bir yol ağında izle.",
    [
      [
        "İlk ayrımı yap",
        "İlk çekilişte üç seçenek bulunur. Taş geri konduğu için sonraki çekilişte yine aynı üç değer seçilebilir.",
      ],
      [
        "Ağacı büyüt",
        "İkinci basamakta dokuz, üçüncüde yirmi yedi sıralı yol oluşur. Burada her yol eşit olasılıktadır.",
      ],
      [
        "Ortak varışları birleştir",
        "Ortalamalar sıfırdan altıya uzanır. Ortalaması 3 olan yedi yol aynı hedefe gittiği için bu sonucun olasılığı 7/27 olur.",
      ],
    ],
    (g, t) => {
      const xs = [57, 199, 361, 530, 692];
      const y = (i, n) => 48 + ((i + 0.5) * 292) / n;
      for (let level = 0; level < 3; level++) {
        const n = 3 ** level,
          u = ease(part(t, 0.03 + 0.18 * level, 0.32 + 0.18 * level));
        for (let j = 0; j < n; j++)
          for (let k = 0; k < 3; k++) {
            const y0 = y(j, n),
              y1 = y(3 * j + k, n * 3);
            g.line(
              xs[level],
              y0,
              mix(xs[level], xs[level + 1], u),
              mix(y0, y1, u),
              [a, blue, b][k],
              level === 2 ? 1.2 : 2,
            );
          }
      }
      const u = ease(part(t, 0.63, 0.96));
      for (let i = 0; i < 27; i++) {
        const sum = Math.floor(i / 9) + (Math.floor(i / 3) % 3) + (i % 3);
        g.line(
          xs[3],
          y(i, 27),
          mix(xs[3], xs[4] + (g.choice ? (22 * (sum - 3)) / 3 : 0), u),
          mix(y(i, 27), y(sum, 7), u),
          sum === 3 ? b : grid,
          sum === 3 ? 2 : 1,
        );
      }
      for (let j = 0; j < 7; j++) {
        token(
          g,
          xs[4] + (g.choice ? (22 * (j - 3)) / 3 : 0),
          y(j, 7),
          j * (g.choice ? 2 : 1),
          j === 3 ? b : muted,
          14,
        );
      }
      caption(g, 683, 382, "Ortalama", p, 19);
    },
    {
      label: "Üç taşın üzerindeki sayılar",
      options: ["0, 3, 6", "0, 6, 12"],
      results: [
        "Üç çekilişin 27 yolu 0’dan 6’ya kadar yedi ayrı ortalama üretir.",
        "Taş değerleri iki katına çıkınca aynı 27 yolun ortalamaları 0, 2, 4, 6, 8, 10 ve 12 olur.",
      ],
      captions: [
        [],
        [
          "Üç taş artık 0, 6 ve 12 değerlerini taşıyor.",
          "Yerine koyarak üç kez çekmek yine 27 sıralı yol verir.",
          "Yol sayıları aynı, fakat mümkün ortalamaların her biri ikiye katlandı.",
        ],
      ],
    },
  );
  add(
    "permutasyonla-tam-etiket-sinamasi",
    "İki kırmızı etiketi dağıt",
    "Kırmızı kartlar A, mavi kartlar B grubunda. Her dağıtım için A’nın ortalamasından B’ninkini çıkar. Eksi ve artı uçları birlikte izle.",
    [
      [
        "Gözlenen ayrım",
        "A’da 1 ile 2, B’de 3 ile 4 var. Ortalamalar 1,5 ile 3,5. İlk fark −2 birim. Bu uzaklığı iki yönde de işaretle.",
      ],
      [
        "Altı dağıtımı izle",
        "Sayılar aynı kalırken A grubuna seçilen iki kart değişiyor. Her satırdaki işaretin sıfırdan ne kadar uzaklaştığına bak.",
      ],
      [
        "İki ucu say",
        "İlk fark −2, son fark +2. Büyüklükleri eşit. Etiketlerin altı dağıtımı da eşit olasılıklıysa iki yönlü sınamada p = 2/6 = 1/3.",
      ],
    ],
    (g, t) => {
      const vals=[1,2,3,g.choice?6:4], pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
      const total=vals.reduce((sum,v)=>sum+v,0);
      const diffs=pairs.map(([l,r])=>vals[l]+vals[r]-total/2);
      const limit=Math.abs(diffs[0]), center=522;
      caption(g,152,44,"A ve B kartları",p,22);
      caption(g,518,44,"Ortalamaların farkı",p,22);
      for(let j=-1;j<=1;j++){
        const x=center+j*limit*51;
        g.line(x,73,x,321,j?b:muted,1.4);
        caption(g,x,66,j===0?"0":(j>0?"+":"−")+limit,j?b:muted,17);
      }
      let count=0, extreme=0;
      pairs.forEach((pair,i)=>{
        const k=clamp(t*6-i), y=93+i*43;
        if(k>0&&k<1)g.rect(36,y-20,721,40,pale);
        vals.forEach((n,j)=>{
          const col=pair.includes(j)?c:blue;
          const x=69+j*56;
          circle(g,x,y,16,k>0?col:dark,grid);
          caption(g,x,y+6,n,k>0?dark:muted,18);
        });
        g.line(center-153,y,center+153,y,grid,1.5);
        if(k===0)return;
        const d=diffs[i], goal=center+51*d;
        const flight=ease(part(k,0,0.54));
        for(let j=0;j<4;j++){
          const x=mix(69+j*56,center,flight);
          if(flight<1)circle(g,x,y+Math.sin(flight*Math.PI)*(pair.includes(j)?-9:9),5,pair.includes(j)?c:blue);
        }
        if(flight===1) {
          const x=mix(center,goal,ease(part(k,0.54,0.94)));
          g.line(center,y,x,y,Math.abs(d)===limit?b:a,5);
          circle(g,x,y,6,p);
        }
        if(k>=0.94){
          count++;
          if(Math.abs(d)===limit)extreme++;
          caption(g,724,y+6,(d>0?"+":"")+d,Math.abs(d)===limit?b:p,21);
        }
      });
      caption(g,400,367,count===6?"İki uçtaki dağıtımlar  "+extreme+" / 6":"İncelenen dağıtım  "+count+" / 6",b,23);
    },
    {
      label: "Dördüncü ölçüm",
      options: ["4 birim", "6 birim"],
      results: [
        "1, 2, 3 ve 4 için en büyük mutlak fark 2 birim. Altı dağıtımdan ikisi bu kadar uçta.",
        "Son ölçüm 6 olunca en büyük mutlak fark 3 birim. Altı dağıtımdan ikisi bu kadar uçta.",
      ],
      captions: [
        [],
        [
          "A grubunda 1 ile 2, B grubunda 3 ile 6 var. İlk fark 1,5 − 4,5 = −3.",
          "Kartların sayısı aynı. Altı dağıtımın her birinde iki grubun ortalamasını yeniden karşılaştır.",
          "En uç farklar −3 ve +3. Farkın büyüklüğü değişti. İki yönlü sınamada uçlardaki dağıtımların payı yine 2/6.",
        ],
      ],
    },
  );
  add(
    "birini-disarida-birakma-jackknife",
    "Boş kalan iskemle",
    "Masada dört tartım var. Kırmızı işaretli tartımı ayır ve diğer üçünün ortalamasını bul. Her turda cetvele bir iz daha düşüyor.",
    [
      [
        "Dört tartım",
        "4, 6, 8 ve 12 gramın ortalaması 7,5 gram. Cetveldeki dikey çizgi dört tartımın birlikte verdiği ortalamayı gösteriyor.",
      ],
      [
        "Bir kaydı ayır",
        "4’ü çıkarınca 26 / 3 ≈ 8,67 gram kalır. Sonraki turda 4’ü yerine koy, 6’yı çıkar. Her yeni işaretin dikey çizgiye uzaklığını karşılaştır.",
      ],
      [
        "Etkiyi ölç",
        "12’yi çıkarınca ortalama 6 grama düşer. Çizgiden en uzağa bu işaret düşüyor. Bir kaydın etkili olması yanlış ölçüldüğünü gösterir mi?",
      ],
    ],
    (g, t) => {
      const vals=[4,6,8,g.choice?18:12],total=vals.reduce((sum,v)=>sum+v,0);
      const X=n=>462+(n-6)*48;
      const turn=Math.min(3,Math.floor(t*4));
      const average=total/4;
      ellipse(g,211,184,131,105,pale,a);
      caption(g,207,43,"Tartımlar  ·  g",p,22);
      caption(g,579,43,"Kalan üçün ortalaması  ·  g",p,21);
      g.line(X(average),78,X(average),303,b,2);
      for(let n=6;n<=11;n++){
        g.line(X(n),296,X(n),305,muted,2);
        caption(g,X(n),329,String(n),muted,17);
      }
      vals.forEach((v,i)=>{
        const angle=(i+0.5)*Math.PI/2;
        const x=211+135*Math.cos(angle),y=184+106*Math.sin(angle);
        const u=clamp(4*t-i);
        const lift=ease(part(u,0,0.38))*(i===3?1:1-ease(part(u,0.74,1)));
        circle(g,x,y,23,dark,muted);
        token(g,x+lift*50*Math.cos(angle),y+lift*44*Math.sin(angle),v,i===turn?c:b,21);
        const h=101+i*56;
        g.line(462,h,702,h,grid,2);
        caption(g,412,h+6,v+" yok",i===turn?c:muted,17);
        if(u>0){
          const mean=(total-v)/3;
          const pos=mix(X(average),X(mean),ease(part(u,0.17,0.77)));
          g.line(X(average),h,pos,h,a,5);
          circle(g,pos,h,7,i===turn?b:a);
          if(u>=0.77)caption(g,745,h+6,format(mean),p,19);
        }
      });
      caption(g,211,177,"Kalan üçü",p,19);
      caption(g,211,213,format((total-vals[turn])/3),a,28);
      caption(g,400,373,"Dört tartımın ortalaması  "+format(average)+" g",b,21);
    },
    {
      label: "Dördüncü iskemledeki kayıt",
      options: ["12 birim", "18 birim"],
      results: [
        "12 dışarıdayken kalanların ortalaması 6’dır. Dört dışlama ortalaması 6 ile 8,67 arasında değişir.",
        "18 dışarıdayken kalanların ortalaması yine 6’dır. 4 dışarıdayken ortalama 10,67’ye çıkar ve dışlama ortalamaları daha geniş bir aralığa yayılır.",
      ],
      captions: [
        [],
        [
          "4, 6, 8 ve 18 gramın ortalaması 9 gram. Dikey çizgi bu kez 9’u gösteriyor.",
          "Her turda tek bir tartım ayrılıyor. 4’ü dışarıda bıraktığında ortalama 32 / 3 ≈ 10,67 gram oluyor.",
          "18’i ayırdığında ortalama yine 6 grama iner. İki uç işaretin arası ilk koşula göre daha geniş.",
        ],
      ],
    },
  );
  add(
    "eksik-yanitta-kismi-tanimlama",
    "Açılmamış zarflar",
    "Yüz davetlinin yanıtlarını bir araya getir. Çizgili kareler açılmamış zarflar. Sarı işaretler, o zarflardan evet çıkması durumunda nelerin mümkün olacağını gösteriyor.",
    [
      [
        "Kesin sayıları bul",
        "36 kişi evet, 44 kişi hayır demiş. Yirmi zarf kapalı. Zarflar açılmadan bildiğin sayıları cetvelde işaretle.",
      ],
      [
        "Alt sınırdan başla",
        "Kapalı zarfların hepsinden hayır çıkarsa en az 36 kişi gelecek. Şimdi her yeni olası evet için işareti bir adım sağa taşı.",
      ],
      [
        "Üst sınıra ulaş",
        "Yirmi zarfın tamamından evet çıkarsa 56 kişiye yer gerekir. 36 ile 56 arasındaki her tam sayı mümkün. Bu sayılardan hangisinin daha olası olduğunu henüz bilmiyoruz.",
      ],
    ],
    (g, t) => {
      const unknown=g.choice?10:20, known=100-unknown;
      const level=g.phase(t,0,0.3)*known;
      const potential=g.phase(t,0.34,0.96)*unknown;
      const X=n=>418+(n-30)*11;
      const current=36+Math.floor(potential);
      for(let i=0;i<100;i++){
        const x=54+(i%10)*28,y=46+Math.floor(i/10)*28;
        const u=clamp(i<known?level-i:potential-(i-known));
        box(g,x,y,21,20,dark,i>=known?b:grid);
        if(u>0)g.rect(x,y,21*u,20,i<36?a:i<known?muted:b);
        if(i>=known)g.path([[x+1,y+2],[x+10,y+11],[x+20,y+2]],u>0.5?dark:b,2);
      }
      caption(g,192,364,"100 davetli",p,22);
      caption(g,571,69,"Kesin evet  "+Math.min(36,Math.floor(level)),a,24);
      caption(g,571,110,"Kesin hayır  "+Math.max(0,Math.floor(level)-36),muted,21);
      caption(g,571,150,"Kapalı zarf  "+unknown,b,21);
      g.line(X(30),267,X(60),267,grid,3);
      for (let n=30;n<=60;n+=5){
        g.line(X(n),262,X(n),276,muted,2);
        caption(g,X(n),301,String(n),muted,16);
      }
      if(t>=0.3){
        g.line(X(36),250,X(36),277,a,4);
        g.line(X(36),267,X(36+potential),267,b,6);
        for(let n=36;n<=current;n++)circle(g,X(n),267,3,p);
        g.line(X(current),246,X(current),264,b,3);
        token(g,X(current),222,current,b,22);
      }
      caption(g,573,364,t<0.3?"Kesin yanıtları say":t<0.96?"Olası evetleri ekle":"Evet oranı  %36 – %"+current,p,22);
    },
    {
      label: "Sonuçsuz kalan zarf sayısı",
      options: ["20 zarf", "10 zarf"],
      results: [
        "36 kesin evet ve 20 bilinmeyenle evet payı %36–56 aralığındadır.",
        "36 kesin evet ve 10 bilinmeyenle aralık %36–46’ya iner. On ek hayır yanıtı üst sınırı düşürdü.",
      ],
      captions: [
        [],
        [
          "36 evet, 54 hayır var. On zarfın içeriği henüz bilinmiyor.",
          "Kapalı zarfların hepsinden hayır çıkması alt sınırı yine 36’da tutar. Her olası evet bir kişilik yer daha gerektirir.",
          "On ek yanıtın hayır olduğunu öğrendik. Alt sınır 36’da kaldı, üst sınır 56’dan 46’ya indi.",
        ],
      ],
    },
  );
  add(
    "iki-yontem-arasinda-uyum",
    "Aynı nesneye iki cetvel",
    "İki yöntemle ölçülen beş nesnenin karşılıklı işaretlerini izle. Ortalama fark sıfır olsa bile her nesnede iki okuma aynı noktaya düşmeyebilir.",
    [
      ["İlk cetveli oku", "Her satır bir nesnedir. Turkuaz işaret birinci yöntemin ölçümünü gösterir."],
      [
        "İkinci cetveli yanaştır",
        "İkinci yöntem için işaretler ilk işaretten −2, −1, 0, +1 ve +2 birim ayrılır. Karşılık gelen nesneleri satır satır izle.",
      ],
      [
        "Artıları eksilerle dengele",
        "İşaretli farkların toplamı sıfırdır. En büyük tekil farkın büyüklüğü iki birim kalır.",
      ],
    ],
    (g, t) => {
      const u = ease(part(t, 0.05, 0.88));
      for (let i = 0; i < 5; i++) {
        const x = 300 + i * 45,
          y = 75 + i * 52,
          xx = x + 45 * (i - 2 + g.choice) * u;
        g.line(105, y, 680, y, grid, 2);
        circle(g, x, y, 10, a);
        g.line(x, y, xx, y, b, 3);
        g.path(
          [
            [xx, y - 12],
            [xx + 10, y],
            [xx, y + 12],
            [xx - 10, y],
          ],
          b,
          2,
          null,
          true,
        );
        g.text(53, y + 7, String.fromCharCode(65 + i), 18, p);
        g.text(707, y + 6, format((i - 2 + g.choice) * u), 18, b);
      }
      caption(g, 400, 359, "Ortalama yöntem farkı  " + format(g.choice * u), p, 25);
    },
    {
      label: "İkinci cetvelin sıfırı",
      options: ["Hizalı", "Bir birim ötelenmiş"],
      results: [
        "Farklar −2 ile +2 arasındadır. Ortalama fark sıfırdır.",
        "İkinci cetvelin bütün işaretleri bir birim sağa gider. Farklar −1 ile +3 arasında, ortalama fark +1’dir.",
      ],
      captions: [
        [],
        [
          null,
          "Satırlarda ikinci işaretin birinciye göre uzaklığını oku. Her farka aynı ofset eklenir.",
          "−1, 0, 1, 2 ve 3 değerlerinin ortalaması +1’dir.",
        ],
      ],
    },
  );
  add(
    "sayisal-gostergenin-kuantalama-araligi",
    "Ekrandaki sayı ne zaman değişir?",
    "Kalınlık 10,1 mm’den 10,9 mm’ye çıkarken imleci izle. Ekran bir süre aynı sayıyı gösteriyor. Bu sayı hangi sınırda yerini bir sonrakine bırakıyor?",
    [
      ["İmleci izle", "Altın işaret gerçek kalınlığı, üstteki sayı yuvarlanmış değeri gösteriyor. Kalınlık artarken aynı sayının ne kadar süre kaldığını izle."],
      ["Aralığı bul", "Turkuaz şerit aynı değere yuvarlanan kalınlıkları gösterir. Bir eşiğe tam denk gelirsen bu örnekte üst değere geçersin. Sol uç dolu, sağ uç bu yüzden boş."],
      ["Eşiği geç", "İmleç şeritten çıktığında ekran değişir. İki sınır arasındaki uzaklığı ölç. Gösterge adımı ile en büyük yuvarlama hatası arasında nasıl bir ilişki var?"],
    ],
    (g,t)=>{
      // On binde birler cinsinden tam sayılar, yarım adımları üst değere gönderir.
      const step=g.choice?2000:5000, raw=101000+Math.round(t*8000);
      const target=g.choice?106000:105000, low=target-step/2,high=target+step/2;
      const read=Math.floor((raw+step/2)/step)*step;
      const X = v => 65+(v-100000)*.067;
      const exact = v => (v/10000).toLocaleString("tr-TR",{maximumFractionDigits:4});
      caption(g,196,53,"Gerçek kalınlık",muted,21);
      caption(g,196,100,exact(raw)+" mm",b,30);
      box(g,465,22,281,96,dark,read===target?a:grid);
      caption(g,605,56,"Gösterge",muted,21);
      caption(g,605,99,exact(read)+" mm",a,32);
      const left=X(low),right=X(high);
      g.rect(left,198,right-left,52,pale);
      for (let k=0;k<=20;k++) {
        const x=X(100000+k*500);
        g.line(x,247,x,247-(k%5?10:21),muted,1.8);
      }
      g.line(65,248,735,248,muted,2);
      g.line(left,198,right,198,a,4);
      circle(g,left,198,7,a,a);
      circle(g,right,198,7,dark,a);
      for(const n of [low,high]){
        g.line(X(n),210,X(n),261,a,2);
        caption(g,X(n),291,exact(n),a,23);
      }
      for (const n of [100000,110000]) caption(g,X(n),291,exact(n),muted,22);
      arrow(g,X(raw),138,X(raw),187,b,13);
      circle(g,X(raw),247,6,b,p);
      caption(g,400,355,"Şerit  "+exact(target)+" mm için   ·   Genişlik  "+exact(step)+" mm",p,24);
    },
    {
      label: "Gösterge çözünürlüğü",
      options: ["0,5 birim", "0,2 birim"],
      results: [
        "10,5 mm okuması 10,25 mm’de başlar ve 10,75 mm’ye varmadan biter. Aralık 0,5 mm genişliğinde. Son eşikte ekran 11 mm’ye geçer.",
        "10,6 mm okuması 10,5 mm’de başlar. 10,7 mm’de ekran 10,8 mm’ye geçer. Aralığın genişliği 0,2 mm’dir.",
      ],
    },
  );
  add(
    "kalibrasyon-dogrusundan-geri-okuma",
    "Göstergeden sıcaklığa geri dön",
    "Ölçüm zincirini ters yönde izle. İbre önce sıfır kaymasını, sonra ölçek çarpanını geri alır.",
    [
      [
        "Ham okumayı bul",
        "Bu sensörün okuması 2 + 1,04 × sıcaklıktır. Gösterge 54’ü gösterdiğinde bu model hangi sıcaklığı verir?",
      ],
      [
        "Sıfır kaymasını çıkar",
        "Önce ham okumadan 2 çıkar. Sıfır noktası düzeltilen 52 değeri hâlâ sensörün büyütülmüş ölçeğindedir.",
      ],
      ["Duyarlılığa böl", "52’yi 1,04’e bölünce 50 °C bulunur. Bu iki düzeltmenin sırası önemlidir."],
    ],
    (g, t) => {
      const corrected = g.choice ? 40 : 50;
      const value = 54 - 2 * ease(part(t, 0.24, 0.49)) - (52 - corrected) * ease(part(t, 0.55, 0.89));
      dial(
        g,
        218,
        190,
        108,
        value / 70,
        format(value),
        t < 0.25 ? "Ham gösterge" : t < 0.54 ? "Ofset çıkarılıyor" : "Ölçek geri alınıyor",
      );
      [
        [450, 90, "54", "Ham"],
        [525, 175, "52", "−2"],
        [604, 258, corrected + " °C", g.choice ? "÷1,30" : "÷1,04"],
      ].forEach(([x, y, v, s], i) => {
        const active = t >= i * 0.29;
        box(g, x, y, 110, 51, active ? pale : dark, active ? a : grid);
        caption(g, x + 55, y + 34, v, p);
        g.text(x - 51, y + 30, s, 17, muted);
        if (i < 2) arrow(g, x + 96, y + 55, x + 112, y + 77, muted);
      });
    },
    {
      label: "Kalibrasyon doğrusunun eğimi",
      options: ["1,04", "1,30"],
      results: [
        "54’ten 2 çıkarıp 1,04’e bölünce bu modele göre sıcaklık 50 °C çıkar.",
        "Aynı 54 birimlik gösterge için (54 − 2)/1,30 = 40 °C bulunur.",
      ],
      captions: [
        [],
        [
          null,
          "Önce sabit ofseti gider. Ara okuma her iki durumda da 52’dir.",
          "Eğimin 1,30 olması aynı gösterge değişiminin daha küçük bir sıcaklık artışına karşılık geldiğini gösterir.",
        ],
      ],
    },
  );
  add(
    "iki-referans-arasinda-suruklenme",
    "Yüzen sıfır çizgisi",
    "Başlangıç ve bitiş denetimleri arasında kayan bir referans düzeyi çiz. Ortadaki ölçüm, hangi zamana denk geldiğine göre düzeltilir.",
    [
      [
        "İki çapayı koy",
        "Sıfırıncı dakikada hata +1, yüzüncü dakikada +3 birim ölçülür. Bunlar iki gerçek denetim anıdır.",
      ],
      [
        "Araya doğrusal bir bağ kur",
        "Bu sahne iki çapa arasında doğrusal sürüklenme varsayar. Elli dakikada ara hata +2 olur.",
      ],
      [
        "Ölçümü düzelt",
        "Ham okuma 50 ise ellinci dakikanın düzeltmesi 48’dir. Ara hata doğrudan ölçülmemiştir.",
      ],
    ],
    (g, t) => {
      const endY = g.choice ? 292 : 117,
        sign = g.choice ? -1 : 1;
      const u = ease(part(t, 0.04, 0.85)),
        x = 128 + 525 * u,
        y = mix(244, endY, u);
      g.line(128, 244, 653, endY, muted, 4);
      [
        [128, 244, "+1"],
        [653, endY, g.choice ? "−1" : "+3"],
      ].forEach(([xx, yy, v]) => {
        circle(g, xx, yy, 11, b);
        caption(g, xx, yy - 28, v, b);
      });
      g.line(x, 280, x, y, a, 3);
      token(g, x, y, format(1 + sign * 2 * u), a, 25);
      ruler(g, 128, 280, 525, 10, "0 dk", "100 dk");
      caption(g, 401, 364, "50 − " + format(1 + sign * 2 * u) + " = " + format(49 - sign * 2 * u), p, 24);
    },
    {
      label: "Son referansta eklenen hata",
      options: ["+3 birim", "−1 birim"],
      results: [
        "Hata +1’den +3’e çıkar. Son ham 50 okuması 47’ye düzeltilir.",
        "Hata +1’den −1’e iner ve işareti değişir. Son ham 50 okuması 51’e düzeltilir.",
      ],
      captions: [
        [],
        [
          "İlk noktada hata +1, 100. dakikadaki referansta −1.",
          "Doğrusal sürüklenme varsayımıyla 50. dakikada hata sıfırdan geçer.",
          "Son anda negatif hatayı çıkarmak ham okumayı bir birim artırır.",
        ],
      ],
    },
  );
  add(
    "ibre-ve-cetvelde-paralaks",
    "Göz sağa giderken okuma nereye gider?",
    "İbre cetvelin 5 mm üzerinde ve sıfır çizgisinin tam hizasında. Gözü bir yana kaydır. Gözden çıkan çizgiyi ibrenin ucundan geçirip cetvele kadar izle.",
    [
      [
        "İbreyi sabit tut",
        "Ortadaki kesikli doğru cetvele dik. İbrenin ucuyla cetvel arasındaki 5 mm’lik açıklığı bul. Göz hareket ederken bu mesafe değişiyor mu?",
      ],
      [
        "Çizgiyi uzat",
        "Gözden ibrenin ucuna inen çizgi, aynı eğimle cetvele kadar uzanıyor. Yatay kaymanın 5 mm olduğu anı bul. O anda bakış dik doğrultuyla kaç derece yapıyor?",
      ],
      [
        "İki izi karşılaştır",
        "Göz tam ortaya döndüğünde okuma sıfır. İki yandaki 45° bakışların izleri ise sıfırın iki tarafında kalıyor. Aralarındaki uzaklık, ibre ile cetvel arasındaki açıklığın iki katı.",
      ],
    ],
    (g, t) => {
      const sign = g.choice ? -1 : 1;
      const angle = sign * ease(part(t, 0, .48)) * (1 - ease(part(t, .6, .97))) * Math.PI / 4;
      const x = 400, y = 177, h = 110;
      const shift = Math.tan(angle) * h, hit = x - shift;
      const other = part(t, .67, .99);
      const dash = (x1, y1, x2, y2, color) => {
        g.ctx.setLineDash([6, 8]);
        g.line(x1, y1, x2, y2, color, 2);
        g.ctx.setLineDash([]);
      };
      const sx = sign * h;
      const eye = (ex, ey, color) => {
        const k = g.ctx;
        k.save();
        k.translate(ex, ey);
        k.rotate(Math.atan((ex - x) / (y - ey)));
        ellipse(g, 0, 0, 28, 14, p, color);
        g.circle(0, 0, 11, color);
        g.circle(0, 0, 6, dark);
        g.circle(-3, -3, 2, p);
        k.restore();
      };
      box(g, 136, y + h, 528, 54, "#243e4e", muted);
      for (let j = -12; j <= 12; j++) {
        const pos = x + j * 22;
        g.line(pos, y + h, pos, y + h + (j % 5 ? 9 : 18), j % 5 ? muted : p, 2);
        if (!(j % 5)) caption(g, pos, y + h + 43, (j < 0 ? "−" : j > 0 ? "+" : "") + Math.abs(j), p, 21);
      }
      caption(g, 706, 321, "mm", muted, 20);
      dash(x, 43, x, y + h, muted);
      g.line(175, y, 175, y + h, muted, 2);
      for (const dy of [0, h]) g.line(164, y + dy, 186, y + dy, muted, 2);
      caption(g, 123, 239, "5 mm", p, 23);
      g.line(180, y, x - 20, y, a, 5);
      g.path([[x - 24,y - 10],[x,y],[x - 24,y + 10]], a, 2, a, true);
      caption(g, 208, 155, "İbre", a, 23);
      if (t >= .48) {
        g.line(x + sx, y - h, x - sx, y + h, b, 2.5);
        g.circle(x - sx, y + h, 7, b);
        eye(x + sx, y - h, b);
      }
      if (other > 0) {
        dash(x - sx, y - h, x - sx + 2 * sx * other, y - h + 2 * h * other, blue);
        eye(x - sx, y - h, blue);
        g.circle(x - sx + 2 * sx * other, y - h + 2 * h * other, 6, blue);
      }
      g.line(x + shift, y - h, hit, y + h, t <= .6 ? b : a, 3.5);
      g.circle(x, y, 6, p);
      g.circle(hit, y + h, 7, t <= .6 ? b : a);
      eye(x + shift, y - h, t <= .6 ? b : a);
      caption(g, 127, 48, g.choice ? "Soldan bakış" : "Sağdan bakış", b, 23);
      caption(g, 674, 48, "Açı   " + Math.round(Math.abs(angle) * 180 / Math.PI) + "°", p, 23);
      if (t < .97) {
        const mm = -shift / 22;
        caption(g, 400, 378, "Okuma   " + (mm > .005 ? "+" : mm < -.005 ? "−" : "") + format(Math.abs(mm)) + " mm", p, 24);
      } else {
        caption(g, 400, 378, "İki okuma arasındaki fark   10 mm", p, 24);
      }
    },
  );
  scenes["ibre-ve-cetvelde-paralaks"].choices = {
    label: "Bakış yönü",
    options: ["Sağdan bak", "Soldan bak"],
    results: [
      "Sağdan 45° ile bakınca okuma −5 mm olur. Soldan bakış +5 mm verir. İbre yerinden oynamadan iki okuma arasında 10 mm fark oluşur.",
      "Soldan 45° ile bakınca okuma +5 mm olur. Sağdan bakış −5 mm verir. İki iz arasındaki mesafe 10 mm, dik bakıştaki kayma sıfırdır.",
    ],
  };
  add(
    "ortak-hatanin-farka-etkisi",
    "Kaydırılan iki sıfır",
    "Bir cetvel kaymasını iki parçaya birden veya yalnız birine uygula. Aralarındaki açıklık ile işaretlerin toplamı farklı tepki verir.",
    [
      [
        "İki okumayı yerleştir",
        "Cetvelde örnek bir çift 4 ve 7 birim gösteriyor. İki işaret arasında üç birim var.",
      ],
      [
        "Kaymayı uygula",
        "Sıfır hatası her iki okumaya artı iki ekler. İki işaret birlikte, birbirine paralel kayar.",
      ],
      [
        "Farkı yeniden ölç",
        "Okumalar 6 ve 9 olduğunda fark hâlâ 3 iken toplam 11’den 15’e yükselir. Tam ortak hata farktan çıkar.",
      ],
    ],
    (g, t) => {
      const u = ease(t),
        X = (n) => 74 + n * 60,
        leftValue = 4 + (g.choice ? 0 : 2 * u),
        rightValue = 7 + 2 * u,
        l = X(leftValue),
        r = X(7 + 2 * u);
      ruler(g, 74, 221, 660, 22, "0", "11");
      g.line(l, 112, r, 112, b, 3);
      g.line(l, 100, l, 127, b, 3);
      g.line(r, 100, r, 127, b, 3);
      caption(g, (l + r) / 2, 91, format(rightValue - leftValue) + " birim", b);
      arrow(g, l, 141, l, 214, a, 12);
      arrow(g, r, 141, r, 214, blue, 12);
      caption(g, l, 293, format(leftValue), a);
      caption(g, r, 293, format(7 + 2 * u), blue);
      caption(g, 400, 352, "Toplam " + format(leftValue + rightValue), p);
    },
    {
      label: "Sıfır kaymasının uygulandığı cetvel",
      options: ["Her ikisi", "Yalnız ikinci"],
      results: [
        "İki uç +2 kayınca ölçülen fark 3 kalır, toplam 15 olur.",
        "Birinci uç 4’te kalıp ikinci uç 9’a gidince ölçülen fark 5, toplam 13 olur.",
      ],
      captions: [
        [],
        [
          "İlk cetvel 4 birimi göstermeyi sürdürüyor.",
          "Yalnız ikinci cetvelin sıfırı kayınca iki işaret arasındaki açıklık da büyür.",
          "Son durumda 9 − 4 = 5 ve 9 + 4 = 13 olur.",
        ],
      ],
    },
  );
  add(
    "yuku-artirip-azaltirken-histerezis",
    "Aynı yüke iki yol",
    "Yükü önce artır, sonra azalt. İbre aynı yükte iki kez aynı değeri mi gösteriyor? İki izin arasındaki düşey açıklığı ölç.",
    [
      ["Yükü yükselt", "Yük 0’dan 100’e çıkarken turkuaz ibre artan yük kolunu izler."],
      ["Geri dön", "Yük azalırken sarı ibre farklı kolu izler. Bu örnek model uçlarda aynı okumaya döner."],
      [
        "Ortada karşılaştır",
        "Yük 50 olduğunda artan kol 48,75, azalan kol 51,25 gösterir. Aradaki 2,5 birimlik fark izlenen yola bağlıdır.",
      ],
    ],
    (g, t) => {
      const load = t < 0.5 ? 200 * t : 150 - 100 * t,
        gap = (load * (100 - load)) / (g.choice ? 500 : 1000),
        v1 = load - gap / 2,
        v2 = load + gap / 2;
      dial(g, 198, 185, 113, v1 / 100, format(v1), "Artan yük kolu");
      dial(g, 603, 185, 113, v2 / 100, format(v2), "Azalan yük kolu");
      const y = 315;
      g.line(217, y, 583, y, grid, 7);
      circle(g, 217 + (load / 100) * 366, y, 10, b);
      caption(g, 400, 369, "Aynı yük " + format(load) + "  ·  fark " + format(gap), p);
    },
    {
      label: "Örnek aygıtın histerezis aralığı",
      options: ["Dar", "İki kat geniş"],
      results: [
        "50 birimlik aynı yükte iki kolun okumaları arasında 2,5 birim vardır.",
        "Aynı 50 birimlik yükte kol farkı 5 birime çıkar. Ölçümün hangi yönden geldiği daha belirginleşir.",
      ],
      captions: [
        [],
        [
          null,
          "İki ibre de aynı fiziksel yükü görüyor. Gidiş ve dönüş farkını bu kez iki katına çıkar.",
          "50 birimde artan yük kolu 47,5, azalan yük kolu 52,5 gösterir.",
        ],
      ],
    },
  );
  add(
    "cok-cevrimde-sure-olcumu",
    "Sarkaç ne zaman bir turu tamamlar?",
    "Kronometre sağ uçta başlıyor. Bir tam çevrim için sarkaç yine sağ uca gelmeli. Aynı 0,2 saniyelik hata payını kaç tam çevrim arasında bölüştüreceksin?",
    [
      ["Sağ uçtan başla", "En solda yön değiştiğinde yarım çevrim biter. Sarkacın sağdaki başlangıç izine dönmesiyle ilk kutu dolar."],
      ["Dönüşü say", "Sağdaki eğri ipin açısını gösteriyor. Tepe noktaları sağ uca dönüşü işaretler. Bir tepe ile bir çukur arasına kaç tam çevrim sığar?"],
      ["Hata payını böl", "Kronometreyi arada durdurmadın. Toplam sürenin hata sınırını dolu kutu sayısına böl. Bu hesap tur sayısını doğru tuttuğunu varsayıyor."],
    ],
    (g,t)=>{
      const limit=g.choice?5:10, count=t*limit, n=Math.floor(count+1e-9);
      const theta = x => 0.33*Math.cos(2*Math.PI*x);
      const bob = v=>[178+186*Math.sin(v),48+186*Math.cos(v)];
      const [x,y]=bob(theta(count));
      g.line(117,43,239,43,grid,8);
      g.path(Array.from({length:49},(_,i)=>bob(-.33+i*.66/48)),grid,3);
      for(const dir of [-1,1]) {
        const [sx,sy]=bob(dir*.33);
        g.line(178,48,sx,sy,grid,1.5);
        circle(g,sx,sy,18,null,dir>0?a:muted);
      }
      for(let k=9;k>0;k--) {
        const [px,py]=bob(theta(Math.max(0,count-k*.018)));
        circle(g,px,py,10-k,"#fbc67470");
      }
      g.line(178,48,x,y,p,3);
      circle(g,178,48,6,a);
      const glass=g.ctx.createRadialGradient(x-6,y-6,1,x,y,17);
      glass.addColorStop(0,p);glass.addColorStop(.5,b);glass.addColorStop(1,"#b56a43");
      circle(g,x,y,16,glass,b);
      caption(g,550,47,n+" / "+limit+" tam çevrim",p,25);
      const X = u=>355+390*u/limit, Y=u=>159-62*Math.cos(2*Math.PI*u);
      g.line(355,159,745,159,grid,2);
      for(let k=0;k<=limit;k++)g.line(X(k),84,X(k),237,grid,1.5);
      g.path(Array.from({length:321},(_,i)=>[X(count*i/320),Y(count*i/320)]),a,3);
      for(let k=0;k<=n;k++)circle(g,X(k),Y(k),4,p);
      circle(g,X(count),Y(count),6,b);
      for(let k=0;k<limit;k++) {
        const w=610/limit, xx=95+k*w;
        box(g,xx,282,w-7,24,dark,grid);
        g.rect(xx,282,(w-7)*clamp(count-k),24,k<n?a:b);
      }
      const error = n ? (0.2/n).toLocaleString("tr-TR",{maximumFractionDigits:4}) : "";
      caption(g,400,368,n ? "0,2 s / "+n+(2000%n===0?" = ":" ≈ ")+error+" s" : "İlk dönüşü bekle",b,26);
    },
    {
      label: "Bir ölçümde sayılan çevrim",
      options: ["10 çevrim", "5 çevrim"],
      results: [
        "Başlangıçla birlikte on bir tepe gördün. Aralarında on tam çevrim var. Çevrim başına hata sınırı 0,2 / 10 = 0,02 saniye.",
        "Başlangıçtan sonra beş kez sağ uca dönüldü. Aynı 0,2 saniyelik toplam sınır bu kez beşe bölünüyor. Çevrim başına 0,04 saniye düşüyor.",
      ],
    },
  );
  add(
    "terazi-kollarini-degistirme",
    "Bir taş, iki tartım",
    "Turkuaz taşı gözden kaçırma. Soldaki ve sağdaki mesafeleri desteğin ortasından ölç. Altın renkli ağırlıklar, her tartımda taşı dengelemek için gereken kütleyi gösteriyor.",
    [
      [
        "İlk denge",
        "Taş desteğe 12 cm, ağırlıklar 10 cm uzakta. Denge için 100 × 12 ile karşı kefedeki kütlenin 10 katı eşit olmalı. Hangi kefede daha fazla kütle var?",
      ],
      [
        "Taşı aktar",
        "Taşın kütlesi sabit. Sağ kefeye geçtiğinde destekle arasındaki uzaklık 10 cm’ye iniyor. Karşı ağırlığı bu kez 12 cm’lik kola koyacaksın.",
      ],
      [
        "İki tartımı birleştir",
        "İkinci denge için 100 × 10 / 12 gram gerekir. İlk tartımda 12 / 10 ile çarpmıştın. İki tartımın çarpımında oranlar birbirini götürür. Karekökü 100 gramdır.",
      ],
    ],
    (g, t) => {
      const left = 148, right = 652, arm = g.choice ? 10 : 12;
      const pivot = left + (right - left) * arm / (arm + 10);
      const first = 100 * arm / 10, last = 1000 / arm;
      const move = ease(part(t, .32, .69)), rise = Math.sin(move * Math.PI);
      const objectX = mix(left, right, move), floor = 256;
      const faded = ease(part(t, .21, .34)), enter = ease(part(t, .69, .9));
      const off = Math.max(faded - enter, 0);
      const brass = (x, mass, v) => {
        const w = Math.sqrt(mass / 100) * 85;
        const y = floor - 39;
        box(g, x - w / 2, y, w, 37, "#b88039", b);
        g.rect(x - w / 2 + 7, y + 2, 5, 33, b);
        g.circle(x, y - 11, 10, null, b, 6);
        caption(g, x, 302, v, b, 24);
      };
      const pan = x => {
        g.path([[x - 77, floor], [x, 149], [x + 77, floor]], muted, 2);
        g.path([[x - 79, floor],[x + 79, floor],[x + 53, floor+12],[x - 53, floor+12]], muted, 2, "#597580", true);
        g.circle(x, 149, 8, muted, dark);
      };
      g.path([[pivot - 39, 294],[pivot, 149],[pivot + 39, 294]], muted, 2, pale, true);
      g.line(pivot - 61, 298, pivot + 61, 298, muted, 7);
      g.line(left,149,right,149,blue,8);
      g.circle(pivot, 149, 11, dark, blue, 3);
      pan(left);
      pan(right);
      for (const [x1,x2,n] of [[left,pivot,arm],[pivot,right,10]]) {
        for (let j = 0; j <= n; j++) {
          const x = mix(x1,x2,j/n);
          g.line(x,130,x,j===0 || j===n ? 144 : 136, muted,2);
        }
        if (!rise || move === 1) caption(g, (x1+x2)/2, 114, n + " cm", p, 22);
      }
      // Aktarım sırasında kiriş kilitli, iki tartımda da yatay.
      if (move > 0 && move < 1) {
        g.ctx.setLineDash([4, 9]);
        g.path(Array.from({length:51},(_,i)=>[mix(left,right,i/50),floor-23-180*Math.sin(i*Math.PI/50)]),a,2);
        g.ctx.setLineDash([]);
      }
      const mass = t < .5 ? first : last;
      const counterX = t < .5 ? right + 86 * faded : left - 86 * (1-enter);
      const text = g.choice ? "100 g" : t < .5 ? "120 g" : "83⅓ g";
      if (off < 1) {
        g.ctx.globalAlpha = 1 - off;
        brass(counterX, mass, text);
        g.ctx.globalAlpha = 1;
      }
      const rockY = floor - 23 - 180 * rise;
      g.path([[-38,20],[-43,-6],[-19,-31],[19,-26],[43,-4],[34,20]].map(([dx,dy])=>[objectX+dx,rockY+dy]),a,2,"#218a81",true);
      g.path([[objectX-43,rockY-6],[objectX-19,rockY-31],[objectX+19,rockY-26],[objectX+5,rockY-9]],a,1,a,true);
      g.path([[objectX+5,rockY-9],[objectX+43,rockY-4],[objectX+34,rockY+20]],null,0,"#10535a",true);
      if (move===0 || move===1) caption(g, objectX,302,"100 g",a,24);
      caption(g, rise > 0 && move < 1 ? 132 : 400, 37, t < .32 ? "1. tartım" : t < .69 ? "Kiriş sabit" : "2. tartım", p, 22);
      g.line(60,323,740,323,grid,2);
      const trace = t < .33 ? part(t,0,.25) : part(t,.69,.98);
      if (t < .33 || t >= .69) {
        const start = t < .33 ? left : right;
        g.line(start, 149, mix(start,pivot,trace), 149, a, 6);
      }
      const label = g.choice ? "100 × 10 = 100 × 10" : t < .33 ? "100 × 12 = 120 × 10" : "83⅓ × 12 = 100 × 10";
      caption(g,400,370, t >= .33 && t < .69 ? "Taş aynı. Desteğe uzaklığı " + (g.choice ? "aynı kalıyor." : "kısalıyor.") :
        t < .92 ? label : g.choice ? "√(100 × 100) = 100 g" : "√(120 × 83⅓) = 100 g",p,25);
    },
    {
      label: "Sol kolun sağ kola oranı",
      options: ["1,2", "1"],
      results: [
        "Taş soldayken 120 g, sağdayken 83⅓ g ile dengelenir. İki değerin geometrik ortalaması 100 g’dır.",
        "Kollar 10’ar santimetre. Taşın bulunduğu taraf değişse de öteki kefede 100 g gerekir.",
      ],
      captions: [
        [],
        [
          "Destek tam ortada. İki kefenin de desteğe uzaklığı 10 cm. Soldaki 100 gramı sağda kaç gramla dengelersin?",
          "Turkuaz taş sağ kefeye geçtiğinde desteğe uzaklığı yine 10 cm. Karşı kefedeki kütleyi değiştirmen gerekecek mi?",
          "İki tartım da 100 gram veriyor. Aynı kural burada da çalışır. 100 × 100 çarpımının pozitif karekökü 100’dür.",
        ],
      ],
    },
  );
  add(
    "frekans-sayacinda-zaman-penceresi",
    "Darbeleri kesen pencere",
    "Sabit aralıkla gelen darbelerin üzerine açılır bir ölçüm penceresi yerleştir. Pencere genişledikçe tek darbenin hertz karşılığı küçülür.",
    [
      [
        "Darbelere bak",
        "Kaynak saniyede 12,4 çevrim üretir. Sayacın görebildiği olay ise her seferinde tek bir darbedir.",
      ],
      ["Pencereyi uzat", "Bir saniyelik aralıkta başlangıç evresine göre 12 veya 13 darbe sayılabilir."],
      [
        "Son pencereyi oku",
        "Beş saniyede tam 62 çevrim vardır. Bir sayaç adımının karşılığı 1/5 = 0,2 Hz olur.",
      ],
    ],
    (g, t) => {
      const sec = 1 + (g.choice ? 1 : 4) * ease(t),
        X = (n) => 73 + n * 128,
        w = 128 * sec;
      box(g, 73, 115, w, 138, pale, a);
      for (let i = 1; i <= 62; i++) {
        const xx = X((i - 0.3) / 12.4);
        g.line(xx, 217, xx, 153, i - 0.3 <= sec * 12.4 ? b : grid, 2);
      }
      g.line(73, 217, 725, 217, muted, 2);
      g.line(X(sec), 86, X(sec), 264, a, 4);
      caption(g, 395, 72, "Açık süre " + format(sec) + " s", p);
      caption(g, 403, 329, "Bir darbenin karşılığı " + format(1 / sec) + " Hz", b, 24);
    },
    {
      label: "Pencerenin azami açık kalma süresi",
      options: ["5 saniye", "2 saniye"],
      results: [
        "5 saniyelik pencerede bir ek darbe 0,2 Hz’ye karşılık gelir.",
        "2 saniyede bir darbenin karşılığı 0,5 Hz olur. Kısa sayım daha kaba bir frekans adımı üretir.",
      ],
      captions: [
        [],
        [
          null,
          "Pencerenin sağ kenarını 2. saniyeye kadar aç.",
          "Son süreye göre frekans adımı 1/2 = 0,5 Hz’dir.",
        ],
      ],
    },
  );
  add(
    "toplama-oncesi-yuvarlama",
    "Beş küçük artığın yolculuğu",
    "Eş uzunluktaki levhaların sağındaki ince şeritleri izle. Şeritler kesimden önce mi, beş levha birleştirildikten sonra mı atılıyor?",
    [
      [
        "Beş ölçümü diz",
        "Her ölçüm 1,24 birim. İnce sarı şerit, onda bire yuvarlanınca tek levhadan kaybolacak 0,04 birimi büyüterek işaretler.",
      ],
      ["Önce yuvarla", "Beş ayrı 1,2’yi topladığında 6,0 gelir. Beş sarı artık ayrı ayrı elden çıkar."],
      [
        "Önce topla",
        "Tam ölçüleri bir araya getirince 6,20 olur. Sonda onda bire yuvarlama 6,2 verir. İki yol arasındaki fark 0,2’dir.",
      ],
    ],
    (g, t) => {
      const u = ease(part(t, 0.18, 0.84)),
        tail = g.choice ? 3.5 : 7;
      for (let i = 0; i < 5; i++) {
        const x = 75 + i * 132;
        box(g, x, 100, 112, 64, pale, a);
        box(g, x + 112, 100 - 48 * u, tail, 64, b, b);
        box(g, mix(x, 75 + (112 + tail) * i, u), 227, 112, 64, pale, a);
        box(g, mix(x, 75 + (112 + tail) * i, u) + 112, 227, tail, 64, b, b);
      }
      g.text(75, 65, "Her ölçüm ayrı", 20, p);
      g.text(75, 210, "Ölçümler birlikte", 20, p);
      caption(g, 395, 353, g.choice ? "5 × 0,02 = 0,10 birim" : "5 × 0,04 = 0,20 birim", b);
    },
    {
      label: "Bir levhanın ölçülen uzunluğu",
      options: ["1,24 birim", "1,22 birim"],
      results: [
        "Beş ayrı yuvarlama 6,0 verir. Tam toplamın sonda yuvarlanması 6,2 verir.",
        "Beş ayrı yuvarlama yine 6,0 verir. Tam toplam 6,10 olduğu için sonda yuvarlama 6,1 verir.",
      ],
      captions: [
        [],
        [
          "Her 1,22 birimlik levhanın 0,02 birimlik sarı artığını bul.",
          "Tek tek onda bire yuvarlayınca beş levhanın da görünen boyu 1,2 olur.",
          "Tam uzunluklar birleştirilince küçük artıklar 0,1 birim eder.",
        ],
      ],
    },
  );
  add(
    "es-yukselti-cizgilerinden-arazi-kesiti",
    "Yürüyüş çizgisinden bir tepe kaldır",
    "Haritada batıdan doğuya doğru yürü. Bir eş yükselti çizgisini her geçişinde, alttaki kesitte kaç metreye ulaştığına bak.",
    [
      [
        "Tepeden bak",
        "İç içe halkalar yükseltiyi gösterir. En dıştaki çizgi 100 metre, ortadaki zirve noktası 140 metredir.",
      ],
      [
        "Kesitten geç",
        "Yatay iz önce 100, sonra 120 metre çizgisini keser. Alt düzlemde aynı konuma birer kot taşı düşer.",
      ],
      [
        "Profili oku",
        "Zirveden sonra aynı kotlar ters sırada gelir. Beş örnek noktasını birleştiren çizgi yürüyüşün yaklaşık profilidir.",
      ],
    ],
    (g, t) => {
      const x = 100 + 600 * t,
        heights = [0, 1, 2, 1, 0].map((i) => 100 + i * (g.choice ? 10 : 20)),
        ys = heights.map((h) => 311 - (h - 100) * 1.55);
      for (let i = 0; i < 3; i++)
        ellipse(
          g,
          400,
          119,
          300 - i * 150 + 0.1,
          79 - i * 34,
          i === 0 ? "#24494c" : i === 1 ? "#37615b" : a,
          i === 2 ? a : grid,
        );
      g.line(71, 119, 730, 119, muted, 1);
      g.line(100, 119, x, 119, b, 4);
      const path = ys.map((y, i) => [100 + 150 * i, y]);
      for (let i = 0; i < 5; i++) {
        const px = 100 + i * 150,
          show = px <= x + 0.01;
        circle(g, px, 119, 6, show ? b : muted);
        g.line(px, ys[i], px, 322, grid, 2);
        if (show) {
          g.line(px, 130, px, ys[i], grid, 1);
          circle(g, px, ys[i], 7, a);
          caption(g, px, ys[i] - 15, String(heights[i]), p, 18);
        }
      }
      const n = Math.min(3, Math.floor(t * 4)),
        u = t * 4 - n;
      g.path([...path.slice(0, n + 1), [x, mix(ys[n], ys[n + 1], u)]], a, 4);
      circle(g, x, 119, 8, b);
      caption(g, 400, 367, "Batıdan doğuya 400 m", muted, 20);
    },
    {
      label: "Ardışık eğriler arasındaki yükselti",
      options: ["20 metre", "10 metre"],
      results: [
        "100 metrelik başlangıçtan 140 metrelik tepeye 40 metre çıkılır.",
        "Aynı konumlardaki eğri aralığı 10 metre ise tepe 120 metre olur. Başlangıca göre yükseliş 20 metredir.",
      ],
      captions: [
        [],
        [
          null,
          "400 metrelik hat aynı kontur çizgilerini bu kez onar metre yükselerek keser.",
          "Profilin ölçülen değerleri 100, 110, 120, 110 ve 100 metredir.",
        ],
      ],
    },
  );
  add(
    "yuzde-egim-ve-egim-acisi",
    "Bir rampanın iki ölçüsü",
    "Bir rampayı menteşesinden kaldır. Yükselişin yatay ilerlemeye oranı ile açıölçerdeki yayın nasıl değiştiğini karşılaştır.",
    [
      [
        "Yatay mesafeyi sabitle",
        "Tabanın iki ucu arasında 100 metre vardır. Yükseklik sıfırken rampa tabanla çakışır.",
      ],
      [
        "Yükselişi büyüt",
        "Elli metre yükselince eğim yüzde 50 olur. Yarım dik açıya varmak için daha fazla yükselmek gerekir.",
      ],
      [
        "Yükselişten açıyı bul",
        "Yükseliş de 100 metreye ulaştığında dik kenarlar eşittir. Yüzde 100 eğimin açısı 45 derecedir.",
      ],
    ],
    (g, t) => {
      const u = ease(t) * (g.choice ? 0.5 : 1),
        origin = [176, 292],
        x = 421,
        y = 292 - 245 * u;
      g.path([origin, [x, 292], [x, y]], grid, 2, pale, true);
      for (let i = 0; i < 6; i++) {
        const px = 176 + 49 * i;
        g.line(px, 290, px, 300, muted, 2);
      }
      g.line(176, 292, x, y, a, 6);
      circle(g, 176, 292, 9, b);
      g.line(x, 292, x, y, b, 4);
      arc(g, 176, 292, 65, -Math.atan(u), 0, b);
      caption(g, 295, 337, "100 m yatay", muted, 20);
      caption(g, 593, 147, "%" + format(100 * u), b, 38);
      caption(g, 593, 189, "eğim", muted, 18);
      caption(g, 594, 251, format((180 / Math.PI) * Math.atan(u)) + "°", a, 34);
      caption(g, 594, 291, "yatayla açı", muted, 18);
    },
    {
      label: "100 m yatayda son yükselme",
      options: ["100 metre", "50 metre"],
      results: [
        "100 m yükselme ve 100 m yatay için eğim %100, açı 45° olur.",
        "50 m yükselme ve 100 m yatay için eğim %50, açı yaklaşık 26,57° olur.",
      ],
      captions: [
        [],
        [
          null,
          "Rampanın ucunu 100 m yatayda 50 m yükselt.",
          "Açıyı bulmak için 0,5 oranının arktanjantını al.",
        ],
      ],
    },
  );
  add(
    "baski-boyutunda-cizgi-olcek",
    "Harita kâğıdıyla birlikte büyüyen ölçü",
    "Bir baskıyı büyütürken ölçek çubuğunu haritayla birlikte veya ayrı boyutlandır. Kâğıt üzerindeki santimetreler değişse de sahadaki mesafe sabit kalır.",
    [
      [
        "Kâğıdın iki izini bul",
        "Alt çubuk iki kilometreyi gösterir. Üstteki güzergâhın her parçası aynı baskının içindedir.",
      ],
      ["Kopyayı büyüt", "Yol ve çubuk aynı katsayıyla uzar. Çubuğu yol boyunca zihninde yerleştir."],
      [
        "Ölçeği denetle",
        "Başlangıçtaki 7 cm yol, 4 cm çubuğun 1,75 katıdır. Her büyütmede yol 3,5 kilometredir.",
      ],
    ],
    (g, t) => {
      const scale = 1 + 0.18 * ease(t),
        X = (n) => 395 + n * scale,
        Y = (n) => 191 + n * scale;
      box(g, X(-249), Y(-125), 498 * scale, 249 * scale, "#25444a", muted);
      for (let i = -2; i <= 2; i++) {
        g.path(
          [
            [X(-237), Y(25 * i - 25)],
            [X(-149), Y(25 * i + 9)],
            [X(-36), Y(25 * i - 16)],
            [X(64), Y(25 * i - 3)],
            [X(226), Y(25 * i + 35)],
          ],
          grid,
          1.6,
        );
      }
      const pts = [
        [-175, 5],
        [-55, 5],
        [-55, -45],
        [125, -45],
      ].map(([xx, yy]) => [X(xx), Y(yy)]);
      g.path(pts, b, 5);
      pts.forEach(([x, y]) => circle(g, x, y, 4, b));
      const scaleX = g.choice ? (n) => 395 + n : X;
      g.line(scaleX(-175), Y(77), scaleX(25), Y(77), p, 5);
      for (let i = 0; i <= 4; i++) g.line(scaleX(-175 + 50 * i), Y(68), scaleX(-175 + 50 * i), Y(85), p, 2);
      caption(g, scaleX(-75), Y(109), "2 km", p, 19);
      caption(g, 400, 367, "Ölçekten okunan " + format(3.5 * (g.choice ? scale : 1)) + " km", b, 25);
    },
    {
      label: "Çizgi ölçeği baskıda nasıl basılsın?",
      options: ["Haritayla birlikte", "Ayrı, eski boyda"],
      results: [
        "Harita ve çizgi ölçek birlikte değişir. Güzergâh her baskıda 3,5 km okunur.",
        "Ölçek eski boyda kalırken harita %18 büyüseydi okunan uzunluk 4,13 km olurdu. Gerçek güzergâh hâlâ 3,5 km’dir.",
      ],
      captions: [
        [],
        [
          null,
          "Harita büyürken iki kilometrelik işareti eski fiziksel boyunda tut.",
          "Artık aynı uzunluk için yanlış bir ölçek kullanılıyor. Okunan değerin neden arttığını izle.",
        ],
      ],
    },
  );
  add(
    "koordinat-farkindan-semt-acisi",
    "Pusulanın sağı ve solu",
    "Kuzeyi sabit tutup hedefi doğuya veya batıya kaydır. Kuzeyden saat yönünde dönen yayın neden farklı bir sayı verdiğini izle.",
    [
      [
        "Kuzeye yönel",
        "Hedef başlangıcın 100 metre kuzeyindedir. İbre kuzeyle çakışırken semt açısı sıfırdır.",
      ],
      [
        "Yanal farkı ekle",
        "Seçtiğin yönde 100 metre ekle. Düşey ve yatay farklar bir dik üçgenin kenarlarını oluşturur.",
      ],
      [
        "Yayı kuzeyden say",
        "Doğu seçilirse sağ üstte 45°, batı seçilirse sol üstte 315° okunur. İki hedefin de kuzey bileşeni aynıdır.",
      ],
    ],
    (g, t) => {
      const sign = g.choice === 1 ? -1 : 1,
        e = sign * ease(t),
        cx = 399,
        cy = 208,
        dx = 108 * e,
        dy = -108,
        ang = Math.atan2(e, 1),
        sweep = ang < 0 ? 2 * Math.PI + ang : ang;
      circle(g, cx, cy, 145, dark, grid);
      for (let i = 0; i < 32; i++) {
        const h = (i * Math.PI) / 16;
        g.line(
          cx + Math.cos(h) * 137,
          cy + Math.sin(h) * 137,
          cx + Math.cos(h) * 145,
          cy + Math.sin(h) * 145,
          muted,
          i % 4 ? 1 : 3,
        );
      }
      caption(g, cx, 47, "K", p, 22);
      caption(g, 581, 215, "D", muted, 20);
      caption(g, 217, 215, "B", muted, 20);
      g.line(cx, cy, cx, cy + dy, muted, 2);
      g.line(cx, cy + dy, cx + dx, cy + dy, b, 3);
      arc(g, cx, cy, 55, -Math.PI / 2, -Math.PI / 2 + sweep, b, 5);
      arrow(g, cx, cy, cx + dx, cy + dy, a, 12);
      circle(g, cx, cy, 6, p);
      caption(g, 400, 383, "Semt açısı " + format((sweep * 180) / Math.PI) + "°", a, 21);
    },
  );
  scenes["koordinat-farkindan-semt-acisi"].choices = {
    label: "Hedefin yönü",
    options: ["Doğuya taşı", "Batıya taşı"],
    results: [
      "100 metre kuzeye ve 100 metre doğuya uzanan hedef kuzeydoğudadır. Kuzeyden saat yönünde ölçülen açı 45° olur.",
      "Kuzey bileşeni aynı kalırken 100 metre batıya kayan hedef kuzeybatıdadır. Saat yönünde çizilen uzun yay 315°’yi gösterir.",
    ],
  };
  add(
    "iki-kot-arasinda-es-yukselti-yeri",
    "Yamaçtan geçen su çizgisi",
    "Bir gölün suyu yükseldikçe kıyı yamaç boyunca ilerliyor. Göl seçtiğin yüksekliğe ulaştığında yeni kıyı nerede olacak?",
    [
      [
        "İki ucu sabitle",
        "Batı kazığı 80, doğu kazığı 120 metrededir. Aralarındaki yatay açıklık 200 metredir.",
      ],
      [
        "Yüzeyi yükselt",
        "Eğim bu örnekte sabittir. Suyun her 10 metre yükselişi kıyıyı yatayda 50 metre doğuya taşır.",
      ],
      [
        "Seçtiğin kotu bul",
        "Çizgi 100 metreye ulaştığında kesişme batıdan 100 metre uzaktadır. Bu çıkarım iki ölçüm arasındaki doğrusal değişime dayanır.",
      ],
    ],
    (g, t) => {
      const u = (g.choice ? 0.75 : 0.5) * ease(t),
        x = 132 + 520 * u,
        y = 284 - 190 * u;
      g.path(
        [
          [132, 284],
          [652, 94],
          [652, 319],
          [132, 319],
        ],
        grid,
        2,
        "#594c3d",
        true,
      );
      for (let i = 0; i < 9; i++) {
        const xx = 141 + i * 58;
        g.line(xx, 304, xx + 17, 299, muted, 1);
      }
      g.path(
        [
          [76, y],
          [x, y],
          [132, 284],
          [76, 284],
        ],
        blue,
        2,
        "#22516d",
        true,
      );
      g.line(132, 284, 652, 94, b, 4);
      g.line(x, y, x, 321, a, 2);
      circle(g, x, y, 8, a);
      caption(g, 132, 360, "80 m", muted);
      caption(g, 650, 73, "120 m", muted);
      caption(g, 399, 45, "Su kotu " + format(80 + 40 * u) + " m", blue, 24);
      caption(g, 500, 357, "Batıdan " + format(200 * u) + " m", a, 22);
    },
    {
      label: "Su yüzeyinin son kotu",
      options: ["100 m", "110 m"],
      results: [
        "100 m kotu, 80 ile 120 m arasındaki doğrusal yamacın tam ortasında, batıdan 100 m ötede bulunur.",
        "110 m kotu, toplam 40 m yükselmenin dörtte üçünü kapsar. Suyun yamaçla buluştuğu nokta batıdan 150 m uzaktadır.",
      ],
      captions: [
        [],
        [
          null,
          "Su çizgisini 80’den 110 metreye yükselt.",
          "Yükseklik farkının 30/40’ı, doğrusal modelde yatay yolun da dörtte üçüdür.",
        ],
      ],
    },
  );
  add(
    "raster-hucrelerinde-kiyi-siniri",
    "Su çizgisi karelere dönüşürken",
    "Kıyı sessizce ilerlerken haritanın neden bir hücreyi bir anda suya çevirdiğini iki şerit üzerinde karşılaştır.",
    [
      ["Dört hücreyi tanı", "Karelerin her kenarı 10 metredir. Üst sıradaki kıyı her ara konumu alabilir."],
      [
        "Seçilen eşiği geç",
        "Alt sıradaki bir kare, gerçek su alanı kendi alanının en az yarısına ulaştığında su sınıfına geçer.",
      ],
      [
        "Basamakları say",
        "Dört kare de dolunca temsil edilen alan 400 metrekaredir. Aradaki konumlarda sınıflandırma gerçek kıyının ayrıntısını kaybeder.",
      ],
    ],
    (g, t) => {
      const left = 186,
        w = 103,
        threshold = g.choice ? 0.75 : 0.5,
        wet = 4 * ease(t);
      caption(g, 400, 44, "Sürekli kıyı", p);
      caption(g, 400, 231, g.choice ? "En az %75 su" : "En az %50 su", p);
      for (let i = 0; i < 4; i++) {
        const f = clamp(wet - i),
          x = left + i * w;
        box(g, x, 66, w, 98, "#504b40", muted);
        if (f > 0) g.rect(x, 66, f * w, 98, "#3c7997");
        g.line(x + w * threshold, 71, x + w * threshold, 158, grid, 1);
        box(g, x, 252, w, 78, f >= threshold ? "#3c7997" : "#504b40", muted);
        caption(g, x + w / 2, 298, f >= threshold ? "su" : "kara", p, 18);
      }
      g.line(left + w * wet, 54, left + w * wet, 179, a, 4);
      caption(g, 400, 373, Math.min(4, Math.floor(wet + 1 - threshold)) * 100 + " m² su sınıfında", a, 24);
    },
    {
      label: "Bir hücrenin su sayılma payı",
      options: ["En az yarısı", "En az dörtte üçü"],
      results: [
        "Su çizgisi bir hücrenin yarısına gelince alttaki sınıf hemen suya geçer.",
        "Dörtte üç eşiği geçişi geciktirir. Yarıdan fazla su içeren bir hücre bu kuralla hâlâ kara sayılabilir.",
      ],
      captions: [
        [],
        [
          null,
          "Su çizgisini bir hücrenin yarısından öteye geçir. Sınıfı değiştirmek için bu kez %75 gerekir.",
          "Hareketin sonunda bütün hücreler bütünüyle su doludur. Ara karelerdeki sınıf geçişlerini karşılaştır.",
        ],
      ],
    },
  );
  add(
    "raster-satir-sutundan-harita-konumu",
    "Eğik ızgaranın doğu bileşeni",
    "Haritadaki ızgarada önce 20 satır aşağı, sonra 10 sütun sağa git. Izgara eğikse aşağı indiğinde de doğuya kayabilirsin.",
    [
      [
        "Başlangıcı işaretle",
        "Örnekte başlangıç doğu koordinatı 500 metredir. Turkuaz ok sütun adımını, altın ok satır kaymasını gösterir.",
      ],
      [
        "Yirminci satıra çık",
        "Bir satırın doğuya katkısı 0,5 metredir. Yirmi satırda başlangıç düşeyinin 10 metre doğusuna gelirsin.",
      ],
      [
        "On sütun ilerle",
        "Sütun adımı doğuya iki metredir. Seçilen noktanın doğu koordinatı 500 + 10 + 20 = 530 metre olur.",
      ],
    ],
    (g, t) => {
      const skew = g.choice ? 0 : 20,
        x0 = 197,
        y0 = 275,
        rows = ease(part(t, 0, 0.46)),
        cols = ease(part(t, 0.48, 0.95));
      for (let j = 0; j <= 20; j++) {
        const rowX = x0 + (skew * j) / 4,
          rowY = y0 - (155 * j) / 20;
        g.line(rowX, rowY, rowX + 200, rowY, grid, 1.5);
      }
      for (let i = 0; i <= 10; i++) g.line(x0 + 20 * i, y0, x0 + 20 * i + skew * 5, y0 - 155, grid, 1.5);
      g.line(x0, 71, x0, 312, muted, 1);
      arrow(g, x0, y0, x0 + skew * 5 * rows, y0 - 155 * rows, b);
      if (cols > 0) arrow(g, x0 + skew * 5, y0 - 155, x0 + skew * 5 + 200 * cols, y0 - 155, a);
      const xx = x0 + skew * 5 * rows + 200 * cols,
        yy = y0 - 155 * rows;
      circle(g, xx, yy, 8, p);
      g.line(xx, yy + 10, xx, 306, muted, 1);
      caption(g, 400, 354, "Doğu koordinatı " + format(500 + (skew / 2) * rows + 20 * cols) + " m", p, 25);
    },
    {
      label: "Satır yönündeki doğu bileşeni",
      options: ["Satır başına +0,5 m", "Satır başına 0 m"],
      results: [
        "Yirmi satır 10 m, on sütun 20 m doğu farkı verir. Son koordinat 530 m’dir.",
        "Satırlar tam kuzeye giderse yirmi satır doğu konumunu değiştirmez. On sütunla son koordinat 520 m olur.",
      ],
      captions: [
        [],
        [
          "Satır oku tam kuzeye çevrildi. Gözlem başlangıçta doğu koordinatı 500 m olan düğümde.",
          "Satırlarda ilerlerken doğu konumu sabit kalır.",
          "On sütunda 20 m doğuya gidilir ve son koordinat 520 m olur.",
        ],
      ],
    },
  );
  add(
    "mercator-izdusumunde-yerel-alan",
    "Küçük bir mührün haritadaki büyümesi",
    "Küre üzerindeki küçük, dairesel bir arazi parçasını kuzeye taşı. Aynı yerel alanın Mercator haritasındaki izi iki yönde birden büyür.",
    [
      [
        "Ekvatorda mühürle",
        "Küçük daireyi başlangıç birimi kabul et. Soldaki kürede çember enlemi, sağdaki mühür haritadaki yerel büyütmeyi gösterir.",
      ],
      [
        "Enlemi yükselt",
        "Merkez 60 derece kuzeye ilerlerken yerel uzunluk çarpanı 1 / cos φ olur. Küçük mührün iki doğrultusu aynı oranda büyür.",
      ],
      [
        "Alanı karşılaştır",
        "60 derecede uzunluk iki, alan dört katına çıkar. Mührün dairesel kalışı yerel açıların korunmasını görünür kılar.",
      ],
    ],
    (g, t) => {
      const u = ease(t),
        latitude = g.choice ? 45 : 60,
        phi = ((Math.PI * latitude) / 180) * u,
        cx = 212,
        cy = 184,
        r = 111,
        k = 1 / Math.cos(phi);
      const globe = g.ctx.createRadialGradient(cx - r * 0.38, cy - r * 0.43, 0, cx, cy, r);
      globe.addColorStop(0, "#3a6771");
      globe.addColorStop(0.72, "#254956");
      globe.addColorStop(1, "#152c3c");
      circle(g, cx, cy, r, globe, muted);
      for (const q of [0.28, 0.64]) ellipse(g, cx, cy, r * q, r, null, grid);
      for (let i = -2; i <= 2; i++) {
        const ph = (i * Math.PI) / 6,
          yy = cy - r * Math.sin(ph);
        g.line(cx - r * Math.cos(ph), yy, cx + r * Math.cos(ph), yy, grid, 2);
      }
      const yy = cy - r * Math.sin(phi);
      g.line(cx - r * Math.cos(phi), yy, cx + r * Math.cos(phi), yy, b, 2);
      circle(g, cx, yy, 7, b);
      caption(g, cx, 345, format(u * latitude) + "° kuzey", b, 22);
      arrow(g, 361, 184, 435, 184, muted);
      circle(g, 573, 184, 51 * k, "#24484d", a);
      circle(g, 573, 184, 51, null, muted);
      g.line(573, 184, 573 + 51 * k, 184, b, 3);
      circle(g, 573, 184, 4, p);
      caption(g, 573, 345, format(k * k) + " kat alan", a, 24);
    },
    {
      label: "Mührün ulaşacağı enlem",
      options: ["60° kuzey", "45° kuzey"],
      results: [
        "60° kuzeyde yerel uzunluk ölçeği 2, küçük dairenin haritadaki alan katsayısı 4’tür.",
        "45° kuzeyde uzunluk ölçeği √2 olduğundan alan iki kat görünür.",
      ],
      captions: [
        [],
        [
          null,
          "Mührü 45. kuzey paraleline taşı.",
          "Bu enlemde 1/cos²45° = 2 olur. Küçük bir yüzey parçasının gerçek alanı değişmez.",
        ],
      ],
    },
  );
  add(
    "kapali-guzergahta-kapanmazlik",
    "Son kazık başlangıca dönüyor mu?",
    "Kapalı bir güzergâhı yürüyüp son ölçülen konumu başlangıçla karşılaştır. Küçük açıklığı büyüteçte iki bileşene ayır.",
    [
      [
        "İlk kazıktan çık",
        "Patika üzerinde ilerleyen işaret ölçülen güzergâhı gösterir. Başlangıçtaki altın halka yerinde kalır.",
      ],
      [
        "Son noktayı büyüt",
        "Ölçülen dönüş ilk kazığın biraz doğusunda ve kuzeyindedir. Sağdaki görüntü bu küçük bölgeyi büyütür.",
      ],
      ["Köşegeni ölç", "Doğuda 3, kuzeyde 4 metre fark vardır. Doğrudan uzaklık √(3² + 4²) = 5 metredir."],
    ],
    (g, t) => {
      const pts = [
        [151, 241],
        [111, 120],
        [260, 72],
        [345, 176],
        [253, 279],
        [157, g.choice ? 241 : 233],
      ];
      g.path(pts, grid, 3);
      const f = 5 * part(t, 0, 0.74),
        i = Math.min(4, Math.floor(f)),
        v = f - i,
        end = [mix(pts[i][0], pts[i + 1][0], v), mix(pts[i][1], pts[i + 1][1], v)];
      g.path([...pts.slice(0, i + 1), end], a, 4);
      circle(g, 151, 241, 13, null, b);
      circle(g, ...end, 5, a);
      caption(g, 232, 348, "Ölçülen yürüyüş", muted, 19);
      circle(g, 569, 193, 119, dark, muted);
      const z = ease(part(t, 0.55, 1)),
        x = 530 + 60 * z,
        y = 242 - (g.choice ? 0 : 80) * z;
      g.line(530, 242, x, 242, b, 3);
      g.line(x, 242, x, y, blue, 3);
      g.line(530, 242, x, y, a, 4);
      circle(g, 530, 242, 6, b);
      circle(g, x, y, 6, a);
      if (z > 0.65) {
        caption(g, 557, 268, "3 m", b, 17);
        caption(g, 623, 212, g.choice ? "0 m" : "4 m", blue, 17);
      }
      caption(g, 574, 348, "Açıklık " + format((g.choice ? 3 : 5) * z) + " m", a, 22);
    },
    {
      label: "Son noktada ölçülen kuzey farkı",
      options: ["4 metre", "0 metre"],
      results: [
        "3 m doğu ve 4 m kuzey farkı birlikte 5 m açıklık verir.",
        "Kuzey farkı sıfıra düşünce yalnız 3 m doğu açıklığı kalır.",
      ],
      captions: [
        [],
        [
          null,
          "Son kazığın başlangıçla kuzey koordinatı aynıdır. Büyüteçteki mavi düşey çizgi kapanır.",
          "Kalan açıklığı yalnız doğu bileşeni belirler.",
        ],
      ],
    },
  );
  add(
    "arazi-profilinde-dusey-abarti",
    "Bir vadiyi kâğıt üzerinde dikleştir",
    "Aynı yürüyüşün yatay uzaklıklarını kilitle. Yalnız düşey ölçeği açınca yamaçların görünüşü değişir.",
    [
      [
        "Gerçek oranı kur",
        "İşaretli ilk dilim yatayda 100 birime karşı 10 birim yükselir. İki eksenin ölçeği eşittir.",
      ],
      ["Düşey ekseni aç", "Her örneğin yatay yeri sabit kalır. Düşeydeki farklar aynı katsayıyla büyütülür."],
      [
        "Göze görünen açıyı ölç",
        "Dört kat abartıda çizilen eğim yüzde 40, açısı yaklaşık 21,8 derecedir. Arazinin gerçek eğimi yüzde 10 olarak kalır.",
      ],
    ],
    (g, t) => {
      const k = 1 + (g.choice ? 1 : 3) * ease(t),
        x = [91, 241, 350, 475, 588, 698],
        h = [0, 15, 10, 25, 20, 39],
        base = 279,
        pts = x.map((v, i) => [v, base - k * h[i]]);
      g.line(74, base, 730, base, grid, 2);
      g.path([...pts, [698, 308], [91, 308]], muted, 2, pale, true);
      g.path(
        x.map((v, i) => [v, base - h[i]]),
        blue,
        2,
      );
      x.forEach((v, i) => {
        g.line(v, base - h[i], v, base - k * h[i], grid, 1);
        circle(g, v, base - k * h[i], 4, p);
      });
      g.line(...pts[0], ...pts[1], b, 5);
      caption(g, 400, 62, "Düşey ölçek × " + format(k), b, 24);
      caption(
        g,
        400,
        355,
        "İlk yamacın çizimdeki açısı " + format((Math.atan(0.1 * k) * 180) / Math.PI) + "°",
        a,
        22,
      );
    },
    {
      label: "Çizimin son düşey büyütmesi",
      options: ["4 kat", "2 kat"],
      results: [
        "%10’luk ilk yamaç dört kat düşey abartıyla yaklaşık 21,8° görünür.",
        "İki kat düşey abartıda açı yaklaşık 11,31° görünür. Arazideki gerçek eğim yine %10’dur.",
      ],
      captions: [
        [],
        [
          null,
          "Yatay mesafeyi sabit bırakıp kot farklarını iki katına çıkar.",
          "Çizimde ilk yamacın eğim oranı 0,2’dir. Bu, arazideki eğimin iki katıdır.",
        ],
      ],
    },
  );
  window.AcelyaScenes.register(scenes);
})();
