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
    "Son aktarmayı kim kaçırdı?",
    "Beş otobüs aynı anda yola çıkıyor. Aktarma için 14 dakikan var. Tam 14. dakikada gelen yolcu da yetişiyor.",
    [
      ["İlk varışı yakala", "Şeritler farklı hatları gösteriyor. Otobüs durağa ulaşınca sağda beliren süreyi oku. İlk varış ile ortalama arasında kaç dakika var?"],
      ["Ortadaki hattı izle", "Sarı zaman çizgisi 12. dakikaya gelince C hattı durağa varıyor. Bu anda kaç otobüs yolda kalmış?"],
      ["Sınırı geç", "14. dakikadan sonra aktarma olanağı kalmıyor. En erken ve en geç varış arasındaki farkı bul. İkinci tarifede aynı hesabı tekrarla."],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const k = g.choice ? 1 : 2, minute = 16 * t;
      const clock = Math.round(60 * minute);
      const times = [-2, -1, 0, 1, 2].map(i => 12 + i * k);
      const caught = times.filter(d => d <= minute && d <= 14).length;
      caption(g, 152, 39, "Ortalama   12 dk", a, 23);
      caption(g, 403, 39, Math.floor(clock / 60) + " dk  " + String(clock % 60).padStart(2, "0") + " sn", b, 25);
      caption(g, 666, 39, "Yetişen   " + caught + " / 5", p, 23);
      const sky = g.ctx.createLinearGradient(0, 56, 0, 307);
      sky.addColorStop(0, "#224151");
      sky.addColorStop(1, "#172c3a");
      g.rect(53, 55, 560, 250, sky);
      times.forEach((d, i) => {
        const y = 91 + 48 * i, x = 90 + 480 * Math.min(minute / d, 1);
        const done = minute >= d;
        const color = !done ? blue : d <= 14 ? a : c;
        caption(g, 32, y - 2, "ABCDE"[i], p, 20);
        g.line(57, y + 5, 610, y + 5, grid, 8);
        for (let j = 0; j < 20; j++) g.line(62 + 27*j, y + 5, 77 + 27*j, y + 5, muted, 1);
        g.line(57, y + 5, x, y + 5, color, 4);
        bus(g, x, y, color, 58);
        circle(g, 626, y - 8, 8, done ? color : grid, muted);
        caption(g, 705, y, done ? d + " dk" : "Yolda", color, 22);
      });
      g.line(604, 59, 604, 301, minute > 14 ? c : a, 4);
      const X = m => 55 + m * 43;
      g.line(X(0), 331, X(16), 331, grid, 7);
      g.line(X(14), 331, X(16), 331, c, 7);
      g.line(X(0), 331, X(minute), 331, b, 5);
      for (let j = 0; j <= 16; j++) {
        g.line(X(j), 321, X(j), 342, j === 14 ? c : p, j === 14 ? 4 : 2);
        if (j % 2 === 0) caption(g, X(j), 373, j, j === 14 ? c : muted, 19);
      }
      circle(g, X(minute), 331, 9, b, dark);
    },
    {
      label: "Komşu hatlar arasındaki son fark",
      options: ["2 dakika", "1 dakika"],
      results: [
        "A hattı 8, E hattı 16 dakikada vardı. Açıklık 8 dakika. D hattı tam sınırda yetişti. E hattındaki yolcu iki dakika geç kaldı.",
        "İlk otobüs 10, son otobüs 14 dakikada vardı. Açıklık 4 dakikaya düştü. Beşi de yetişti. Ortalama yine 12 dakika.",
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
    "Boncuklar aynı, sütunlar farklı",
    "Her boncuk bir uzunluk ölçümü. Cetvelin üzerine dizilmiş on kaydın altındaki bölmeleri kaydır. Sınırda duran boncuk sağındaki bölmeye düşecek.",
    [
      ["İki 15’i bul", "Tekrarlanan ölçümleri üst üste yerleştirdik. Bölmelerin genişliği hep beş birim. Oklardan her biri bir sınıfın başladığı noktayı gösteriyor."],
      ["Boncukları topla", "Sol kenardaki değeri bölmeye al, sağ kenardakini bir sonraki bölmeye bırak. 14 ve 19 yazılı boncuklar hangi renkleri aldı?"],
      ["Yükseklikleri karşılaştır", "Her boncuğun kapladığı yer aynı. Üç sütundaki boncukları ayrı ayrı say. Başlangıçtaki on ölçümün hepsini bulabildin mi?"],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const data = [10, 11, 11, 12, 14, 15, 15, 17, 18, 19];
      const origin = 8 + (g.choice ? 1 : 2) * ease(part(t, 0, 0.36));
      const X = x => 57 + 40 * (x - 8);
      const bins = [0, 0, 0], colors = [a, b, blue];
      const counts = [0, 0, 0];
      for (let i = 8; i <= 25; i++) {
        caption(g, X(i), 33, i, muted, 18);
        g.line(X(i), 43, X(i), 131, grid, 1);
      }
      for (let j = 0; j < 3; j++) {
        const x = X(origin + j*5), col = colors[j];
        g.rect(x, 42, 200, 94, col + "1e");
        g.rect(x + 1, 140, 198, 202, col + "16");
        g.line(x + 1, 342, x + 199, 342, col, 3);
        g.line(x, 138, x, 342, grid, 3);
        g.path([[x,119],[x+10,126],[x,133]], col, 2, col, true);
      }
      g.line(X(origin+15), 138, X(origin+15), 342, grid, 3);
      data.forEach((v, i) => {
        const j = Math.floor((v - origin) / 5);
        const row = bins[j]++, u = ease(part(t, 0.38 + i*0.05, 0.54 + i*0.05));
        const y0 = data[i-1] === v ? 63 : 103;
        const x = X(origin + 5*j + 2.5), y = 321 - 39*row;
        if (u === 1) {
          counts[j]++;
          g.rect(x - 92, y - 18, 184, 36, colors[j] + "5a");
        }
        const tx = mix(X(v), x, u), ty = mix(y0, y, u);
        if (u === 0 || u === 1) token(g, tx, ty, v, colors[j], 17);
        else circle(g, tx, ty, 14, colors[j], p);
      });
      counts.forEach((n, j) => caption(g, X(origin + j*5 + 2.5), 377, n + " kayıt", colors[j], 22));
    },
    {
      label: "İlk bölmenin son konumu",
      options: ["10’da başla", "9’da başla"],
      results: [
        "10’dan başlayınca 14 ilk bölmede, iki 15 ikinci bölmede. İlk iki sütunda beşer boncuk var. Üçüncü bölme boş kaldı.",
        "9’dan başlayınca 14 ikinci, 19 üçüncü bölmenin sol ucunda. Sütunlarda sırasıyla 4, 5 ve 1 kayıt var. Toplam yine on.",
      ],
    },
  );
  add(
    "ceyreklikler-ve-tukey-citleri",
    "Bir teslimat ne zaman ayrıca işaretlenir?",
    "Üstte sekiz teslimatın süresi, altta aynı sürelerin kutu grafiği var. Son teslimat uzarken kutunun, bıyığın ve çitin uçlarını birbirinden ayır.",
    [
      ["Sekiz süreyi böl", "İlk dört kartın ortasındaki iki değerin ortalamasını al. Son dört kartta aynı işlemi yap. Bulduğun sayılar alttaki kutunun kenarları."],
      ["Kutuyu ölç", "Kutunun genişliği 7 dakika. Üst kenardan sağa doğru bir buçuk kutu ilerle. Kesikli çizginin sonundaki çitin yerini bul."],
      ["Bıyığı izle", "Sağ bıyık çiti aşmayan son kayıtta biter. Son teslimatın süresi uzarken bıyık her zaman peşinden geliyor mu?"],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const end = 14 + (g.choice ? 8 : 11)*t, beyond = end > 23;
      const records = [3, 5, 6, 8, 10, 12, 13, end];
      const X = v => 44 + 27*v;
      records.forEach((d, i) => {
        const x = 70 + 93*i, col = i < 4 ? blue : i === 7 ? (beyond ? c : b) : a;
        box(g, x - 43, 19, 86, 48, col + "25", col);
        caption(g, x, 50, format(d), col, 21);
      });
      for (let j = 0; j < 3; j++) {
        const x = 163 + j*186, col = [blue, p, a][j];
        g.path([[x,69],[x,79],[x+93,79],[x+93,69]],col,2);
        g.line(x+46.5,79,x+46.5,91,col,2);
        caption(g,x+46.5,116,["Q₁ = 5,5", "Ortanca  9", "Q₃ = 12,5"][j],col,20);
      }
      g.line(X(12.5), 162, X(23), 162, b, 3);
      for (const n of [12.5,19.5,23]) g.line(X(n),150,X(n),171,b,3);
      caption(g, X(16), 151, "7 dk", b, 19);
      caption(g, X(21.25), 151, "3,5", b, 19);
      caption(g, 214, 178, "Kutu   7 dk", a, 22);
      g.ctx.setLineDash([6,6]);
      g.line(X(23),168,X(23),314,b,3);
      g.ctx.setLineDash([]);
      const right = beyond ? 13 : end;
      g.line(X(3), 226, X(right), 226, p, 4);
      for (const n of [3,right]) g.line(X(n),206,X(n),246,p,4);
      box(g, X(5.5), 194, 7*27, 64, pale, a);
      g.line(X(9), 194, X(9), 258, p, 4);
      if (beyond) circle(g,X(end),226,10,c,p);
      records.forEach((d,i)=>circle(g,X(d),286, i===7?10:7, i===7?(beyond?c:b):blue,dark));
      ruler(g,X(0),316,27*26,26,"0","26 dk");
      caption(g, X(9), 360, "Bıyığın ucu   " + format(right) + " dk", p, 21);
      caption(g, X(21), 360, "Çit   23", b, 21);
    },
    {
      label: "En büyük kaydın gideceği yer",
      options: ["25 birim", "22 birim"],
      results: [
        "25 dakika çitin 2 dakika ötesinde. Bıyık 13’e döndü ve 25 ayrı bir nokta oldu. Teslimatın neden uzadığını araştırabilirsin.",
        "22 dakika, çitin bir dakika içinde. Bıyık bu kayda kadar uzandı. Kutunun genişliği de çitin konumu da değişmedi.",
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
    "Terazinin dayanağı nereye kayar?",
    "Bütün taşların kütlesi aynı. Sayılar taşın cetveldeki yerini gösteriyor. Önce son taşı uzaklaştır, ardından iki uçtaki taşı birlikte kaldır.",
    [
      ["On taşı dengele", "Son taş 13’ten sağa doğru ilerlerken sıranın altındaki üçgenin de hareket ettiğine bak. Bu dayanak on konumun ortalamasında."],
      ["Uçları seç", "En soldaki 4 ile en sağdaki taşı gözünle ayır. Bu iki taşın ortası, içeride kalacak sekiz taşın ortasından ne kadar uzakta?"],
      ["İki noktayı karşılaştır", "Alttaki cetvelde aynı ölçeği büyüttük. Sarı ok on taşın, turkuaz ok sekiz taşın merkezini gösteriyor. Son taşı geri koyarsan hangi ortalama değişir?"],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const end = 13 + (g.choice ? 3 : 11)*ease(part(t,0,0.5));
      const full = (72 + end)/10, inner = 8.5;
      const lift = ease(part(t,0.55,0.95)), removed = lift > 0;
      const X = v => 52 + 34*(v-4);
      const zoom = v => 126 + (v-8)*258;
      const support = X(removed ? inner : full), col = removed ? a : b;
      caption(g, 163, 38, removed ? "8 taş dengede" : "10 taş dengede", col, 23);
      caption(g, 579, 38, "Son konum   " + format(end), b, 23);
      for (let j = 0; j < 10; j++) {
        const outer = j === 0 || j === 9;
        const value = j === 9 ? end : j+4;
        const x = X(value), y = 135 - (outer ? 59*lift : 0);
        if (outer && removed) {
          g.ctx.setLineDash([4,4]);
          g.line(x,y+16,x,150,muted,2);
          g.ctx.setLineDash([]);
        }
        if (j === 9 && end % 1 !== 0) circle(g,x,y,15,b,p);
        else token(g,x,y,value,outer?b:a,15);
      }
      box(g, 29, 151, 733, 10, "#946c48", "#ce9d70");
      for (let i = 4; i <= 24; i++) g.line(X(i),151,X(i),157,dark,2);
      g.path([[support,162],[support-18,193],[support+18,193]],col,2,col,true);
      caption(g, 550, 197, "Dayanak   " + format(removed ? inner : full), col, 21);
      box(g, 48, 221, 704, 158, "#132834", grid);
      g.line(zoom(8), 301, zoom(10), 301, muted, 2);
      for (let j = 0; j <= 20; j++) {
        const x = zoom(8+j/10);
        g.line(x,301,x,301 + (j%5===0?14:7),p,2);
        if (j%5 === 0) caption(g, x, 338, format(8+j/10), p, 18);
      }
      if (removed) {
        g.line(zoom(inner),301,zoom(full),301,p,6);
        arrow(g,zoom(inner),270,zoom(inner),295,a,10);
        caption(g, 255, 370, "İçteki sekiz   8,5", a, 21);
        caption(g, 572, 370, "Fark   " + format(full-inner), p, 21);
      }
      arrow(g, zoom(full), 270, zoom(full), 295, b, 10);
      caption(g, 400, 255, "On taşın merkezi   " + format(full), b, 23);
    },
    {
      label: "Son taşın değeri",
      options: ["24 birim", "16 birim"],
      results: [
        "Son taş 24’teyken on taşın merkezi 9,6. İki ucu çıkarınca 8,5’e döner. Dayanak sola 1,1 birim kaydı.",
        "Son taş 16’dayken on taşın merkezi 8,8. İçteki sekiz taşın merkezi yine 8,5. Bu kez kayma yalnız 0,3 birim.",
      ],
    },
  );
  add(
    "esit-mesafede-harmonik-ortalama",
    "İki hız, tek kronometre",
    "İskeleyle deniz feneri arası 12 km. Bisikletle fenere saatte 12 kilometre hızla gidiyorsun. Durmadan geri dön. Hangi yönde daha çok zaman geçirdin?",
    [
      ["Gidişi ölç", "Kıyıdaki iki dikme arasını bir kilometre say. Fenerin yanına varmak kaç dakika sürecek? İki koşulda da gidiş aynı."],
      ["Saati durdurma", "Fenerde yön değişti. Gidişte her beş dakikada bir kilometre aldın. Dönüşte aynı sürede kaç kilometre ilerliyorsun?"],
      ["İskelede buluş", "Bisiklet iskeleye vardığında kronometre duruyor. Şeritteki iki süreyi topla. Toplam 24 kilometreyi saat cinsinden süreye böl."],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const speed = g.choice ? 36 : 24;
      const finish = 60 + 720/speed, minute = Math.min(90*t,finish);
      const back = minute > 60;
      const km = back ? 12 - speed*(minute-60)/60 : minute/5;
      const x = 98 + 50*km;
      caption(g, 124, 36, "İskele", p, 22);
      caption(g, 393, 36, "Süre   " + format(minute) + " dk", minute === finish ? a : p, 25);
      caption(g, 685, 36, "Fener", p, 22);
      const sky = g.ctx.createLinearGradient(0,54,0,224);
      sky.addColorStop(0,"#245372");
      sky.addColorStop(1,"#f4b275");
      g.rect(22,54,756,168,sky);
      circle(g,438,107,29,"#ffd896");
      g.path([[22,167],[22,135],[92,107],[210,138],[292,122],[348,145],[511,148],[612,109],[778,137],[778,171]],null,0,"#33606b",true);
      g.rect(22,154,756,67,"#21677c");
      for (let j = 0; j < 33; j++) {
        const xx = 25 + (j*139)%663;
        g.line(xx,161+j%11*5,xx+15+j%5*5,161+j%11*5,a+"78",1.4);
      }
      for (let j = 0; j < 4; j++) g.rect(41+j*21,152,5,32,"#522e26");
      g.rect(35,147,82,7,"#dbad7c");
      g.rect(67,124,29,23,"#f0bc7c");
      g.path([[58,125],[82,107],[104,125]],null,0,"#743f37",true);
      g.path([[697,157],[704,91],[721,91],[729,157]],p,1,p,true);
      g.rect(703,106,19,11,c);
      g.rect(700,131,25,12,c);
      g.rect(699,75,27,18,dark);
      g.rect(704,79,17,10,b);
      g.path([[692,76],[712,60],[732,76]],null,0,c,true);
      g.rect(22,220,756,17,grid);
      for (let j = 0; j <= 12; j++) g.line(98+50*j,221,98+50*j,236,p,2);
      const wheelPhase = x/17;
      const pt = dx => x + dx*(back ? -1 : 1);
      for (const v of [-32,32]) {
        circle(g,pt(v),202,17,dark,p);
        for (let j = 0; j < 6; j++) {
          const angle = wheelPhase + j*Math.PI/3;
          g.line(pt(v),202,pt(v)+15*Math.cos(angle),202+15*Math.sin(angle),muted,1.5);
        }
      }
      g.path([[pt(-32),202],[pt(-12),175],[pt(22),175],[pt(-32),202]],a,4);
      g.line(pt(32),202,pt(18),164,b,4);
      g.line(pt(-12),175,pt(-4),202,b,4);
      g.line(pt(-12),175,pt(1),145,dark,12);
      g.line(pt(1),145,pt(20),166,dark,6);
      circle(g,pt(6),134,10,b,dark);
      const pedal = minute*2;
      for (const s of [-1,1]) {
        const px = pt(-4+8*Math.cos(pedal)*s), py = 202+8*Math.sin(pedal)*s;
        g.path([[pt(-12),175],[pt(3+s*4),py-12],[px,py]],s>0?b:dark,5);
      }
      caption(g,195,271,"İskeleye   "+format(km)+" km",p,22);
      caption(g,589,271,minute === finish ? "Tur tamamlandı" : (back ? "Dönüş   "+speed : "Gidiş   12")+" km/sa",back?b:a,22);
      g.rect(58,292,684,24,grid);
      g.rect(58,292,7.6*Math.min(60,minute),24,a);
      g.rect(514,292,7.6*Math.max(0,minute-60),24,b);
      for(let j=0;j<=9;j++) g.line(58+76*j,287,58+76*j,321,p,2);
      caption(g,279,360,"Gidiş   "+format(Math.min(60,minute))+" dk",a,23);
      caption(g,610,360,"Dönüş   "+format(Math.max(0,minute-60))+" dk",b,23);
    },
    {
      label: "12 kilometrelik dönüşün hızı",
      options: ["24 km/sa", "36 km/sa"],
      results: [
        "60 dakika gidiş, 30 dakika dönüş. Toplam 24 km’yi 1,5 saatte aldın. Turun ortalama sürati 16 km/sa.",
        "60 dakika gidiş, 20 dakika dönüş. Toplam 80 dakika, yani 4/3 saat. 24 kilometreyi bu süreye bölersen 18 km/sa bulursun.",
      ],
    },
  );
  add(
    "bilesik-buyume-ve-geometrik-ortalama",
    "Yüzdeyi hangi bütünden alacaksın?",
    "Her sütunda 25 karo var. Solda önce %25 büyütüp sonra seçtiğin oranda küçült. Sağda iki dönem boyunca aynı çarpanı uygula. İki yol nerede buluşuyor?",
    [
      ["Yeni bütünü kur", "Başlangıçta dört sütun var. Beşinci sütun tamamlanınca ilk dönemin sonuna geldin. Yeni bütün kaç karodan oluşuyor?"],
      ["Beşte birleri say", "Her tam sütun artık bütünün beşte biri. Pembe çerçeve içindeki karolar ikinci dönemde ayrılacak. Sağdaki ara değeri de not et."],
      ["Aynı sonuca ulaş", "Sağda iki adımda da aynı oran uygulandı. En sonda iki yüzeyin alanını karşılaştır. İlk dönemin sonunda da eşit miydiler?"],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const loss = g.choice ? 0.4 : 0.2;
      const end = 125*(1-loss), equal = Math.sqrt(end/100);
      const up = ease(part(t,0,0.43)), down = ease(part(t,0.57,1));
      const left = 100 + 25*up - 125*loss*down;
      const right = 100*mix(1,equal,up)*mix(1,equal,down);
      caption(g, 200, 38, "%25 artış, %" + loss*100 + " azalış", b, 22);
      caption(g, 592, 38, (equal===1 ? "Çarpan  " : "Çarpan  ≈ ") + Number(equal.toFixed(4)).toLocaleString("tr-TR"), blue, 22);
      function mosaic(x,total,col) {
        const w = 64, y = 66;
        for (let j = 0; j < 5; j++) {
          const X = x + j*w;
          const fraction = clamp((total-25*j)/25);
          g.rect(X,y,62,222,grid+"83");
          for (let k = 0; k < 25; k++) {
            const h = 8*clamp(fraction*25-k);
            if (h>0) g.rect(X,y+222-9*k-h,62,h,j===4?b:col);
          }
          if (up === 1 && down === 0 && col===a && j>=end/25) {
            g.rect(X-1,y-2,64,226,null,c,3);
            for (let r=0;r<5;r++)g.line(X+5,y+32+r*43,X+55,y+5+r*43,c,2);
          }
        }
        caption(g,x+159,329,format(total)+" birim",col,26);
      }
      mosaic(39,left,a);
      mosaic(433,right,blue);
      g.line(396,51,396,335,grid,2);
      caption(g,396,378,t===1?"İki yol da " + end + " birimde bitti":up<1?"İlk dönem":down===0?"İlk dönemin sonu":"İkinci dönem",p,22);
    },
    {
      label: "İkinci dönemin küçülme oranı",
      options: ["%20", "%40"],
      results: [
        "Beş sütundan biri ayrıldı. 125’in %20’si 25 olduğu için yeniden 100’e döndün. Sağda her dönem aynı kalmak da aynı sonucu verdi.",
        "İki sütun, yani 50 birim ayrıldı. 75 kaldı. Sağda her dönemde yaklaşık %13,4 küçülmek de iki dönemin sonunda 75’e götürdü.",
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
    "Yirmi yedi kartın kaç ayrı ortalaması var?",
    "Her renk bir taşı gösteriyor. Bir taş çek, sayısını yazıp taşı yerine koy. Üç kez çektiğinde soldaki kartlardan biri oluşuyor. Kartı ortalamasına göre sağdaki yığınlardan birine taşı.",
    [
      ["Kartı oku", "Soldaki ilk sırada her kartın ilk rengi aynı. İkinci ve üçüncü renkler kaç farklı biçimde yan yana geliyor?"],
      ["Aynı ortalamaya ulaş", "Üç sarı taşın ortalamasını bul. Her renkten birer taş seçtiğinde de bu değeri elde edebilir misin? Ortadaki yığında hangi kartlar var?"],
      ["Yığınları say", "Uçlardaki birer kartla ortadaki yığını karşılaştır. Renklerin taşıdığı sayıları iki katına çıkarınca hangi kartın yeri değişti?"],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const step = g.choice ? 2 : 1;
      const colors = [blue, b, a];
      const draws = n => [Math.floor(n / 9), Math.floor(n / 3) % 3, n % 3];
      const slot = n => draws(n).reduce((x, y) => x + y, 0);
      const x = k => 440 + k * 51;
      const index = Math.min(26, Math.floor(t * 27));
      const u = ease(part(t * 27 - index, 0.08, 0.9));
      const ticket = (cx, cy, n, active = false) => {
        box(g, cx - 20, cy - 12, 40, 24, dark, active ? p : grid);
        draws(n).forEach((k, j) => g.circle(cx - 12 + j * 12, cy, 5, colors[k]));
      };
      caption(g, 200, 40, (index + 1) + ". kart", p, 24);
      draws(index).forEach((k, j) => token(g, 90 + j * 110, 96, k * step * 3, colors[k], 31));
      const values = draws(index).map(k => k * step * 3);
      caption(g, 200, 167, "(" + values.join(" + ") + ") / 3 = " + step * slot(index), p, 25);
      caption(g, 200, 225, "Çekiliş sıraları", muted, 20);
      caption(g, 593, 40, "Kart sayısı", p, 24);
      caption(g, 593, 381, "Ortalama", muted, 21);
      for (let k = 0; k < 7; k++) {
        g.rect(x(k) - 22, 75, 44, 233, k === 3 ? "#624d2f" : "#203b49");
        caption(g, x(k), 340, step * k, k === 3 ? b : p, 22);
      }
      const counts = Array(7).fill(0);
      for (let n = 0; n < 27; n++) {
        const sx = 28 + n % 9 * 43, sy = 263 + Math.floor(n / 9) * 41;
        if (n > index) ticket(sx, sy, n);
        else {
          const k = slot(n), level = counts[k];
          g.rect(sx - 18, sy - 11, 36, 22, "#1c3644");
          if (n !== index || u === 1) counts[k]++;
          if (n !== index) ticket(x(k), 292 - 30 * level, n);
        }
      }
      counts.forEach((count, k) => {
        if (count) caption(g, x(k), 69, count, k === 3 ? b : a, 22);
      });
      const end = slot(index), level = counts[end] - (u === 1 ? 1 : 0);
      const sx = 28 + index % 9 * 43, sy = 263 + Math.floor(index / 9) * 41;
      ticket(mix(sx, x(end), u), mix(sy, 292 - 30 * level, u) - 22 * Math.sin(Math.PI * u), index, true);
    },
    {
      label: "Üç taşın üzerindeki sayılar",
      options: ["0, 3, 6", "0, 6, 12"],
      results: [
        "0’dan 6’ya kadar yedi farklı ortalama çıktı. 3’ü veren yedi kart var. Altısında üç farklı renk, birinde üç sarı taş görüyorsun. 0 ve 6 içinse birer kart var.",
        "Ortalamalar 0, 2, 4, 6, 8, 10 ve 12 oldu. Ortadaki yedi kart bu kez 6’yı veriyor. Taşların sayıları iki katına çıktı ama hangi kartların birlikte durduğu değişmedi.",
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
    "İki cetvel aynı parçayı nasıl ölçüyor?",
    "Her parçada önce A cetvelini, sonra B cetvelini oku. Sağdaki yeşil bantta kalan farkları kabul edelim. İki cetvelin aynı sonucu vermesi için yalnız ortalama farka bakmak yeterli mi?",
    [
      ["Uçları hizala", "İki çubuğun sol ucu aynı yerde başlıyor. Sarı çubuk mavi çubuktan kısaysa B − A farkı hangi işareti alır?"],
      ["Farkı büyüt", "Sağda her farkı daha geniş bir ölçekte görüyorsun. İki beyaz sınır arasında ve sınırlarda kalan noktaları say. Kabul aralığı −1 ile +1 mm."],
      ["Kaymayı ayır", "En altta beş farkın ortalamasını bul. İkinci cetvelin bütün okumalarına birer milimetre ekleyince ortalamanın ve en uç iki noktanın arasındaki uzaklığın nasıl değiştiğini karşılaştır."],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const offset = g.choice ? 1 : 0;
      const readings = [18, 28, 21, 25, 16];
      const x = v => 580 + v * 51;
      const signed = v => v > 0 ? "+" + v : String(v).replace("-", "−");
      const n = Math.floor(5 * t + 1e-8);
      let sum = 0, accepted = 0;
      caption(g, 137, 34, "A (mm)", blue, 22);
      caption(g, 276, 34, "B (mm)", b, 22);
      caption(g, 604, 34, "B − A (mm)", p, 23);
      g.rect(x(-1), 72, 102, 235, "#214c46");
      for (let k = -2; k <= 3; k++) {
        caption(g, x(k), 61, signed(k), Math.abs(k) <= 1 ? a : muted, 19);
        g.line(x(k), 72, x(k), 307, Math.abs(k) === 1 ? p : grid, 2);
      }
      readings.forEach((u, j) => {
        const diff = j - 2 + offset, v = u + diff;
        const y = 99 + 46 * j;
        const z = part(t * 5, j, j + 1);
        const current = z > 0 && z < 1;
        if (current) g.rect(12, y - 22, 762, 44, "#b3f4eb17");
        const ex = mix(x(0), x(diff), ease(part(z, 0.66, 1)));
        caption(g, 25, y + 6, j + 1, p, 20);
        for (const [value, dy, col] of [[u, -10, blue], [v, 10, b]]) {
          const size = dy < 0 ? ease(part(z, 0, 0.45)) : ease(part(z, 0.2, 0.7));
          const w = 9 * value;
          g.rect(56, y + dy - 7, w, 14, pale);
          g.rect(56, y + dy - 7, w * size, 14, col);
          for (let k = 1; k < value; k++) {
            const length = k % 5 ? 4 : 9;
            g.line(56 + 9 * k, y + dy + 7, 56 + 9 * k, y + dy + 7 - length, dark, 1);
          }
          if (size > 0 && size < 1) g.line(56 + size * w, y + dy - 9, 56 + size * w, y + dy + 9, p, 4);
          if (size === 1) caption(g, 56 + w + 20, y + dy + 6, value, col, 18);
        }
        g.line(56, y - 19, 56, y + 19, p, 3);
        g.line(447, y, 752, y, grid, 2);
        if (z > 0.66) {
          const col = Math.abs(diff) <= 1 ? a : c;
          if (current) {
            g.ctx.setLineDash([5, 6]);
            g.line(371, y, ex, y, muted, 2);
            g.ctx.setLineDash([]);
          }
          g.line(x(0), y, ex, y, col, 5);
          circle(g, ex, y, 9, col, p);
        }
        if (j < n) {
          sum += diff;
          if (Math.abs(diff) <= 1) accepted++;
        }
      });
      caption(g, 187, 354, n ? "Aralıkta   " + accepted + " / " + n : "Sınır   ±1 mm", a, 23);
      caption(g, 583, 354, n ? "Ortalama   " + format(sum / n) + " mm" : "Ölçüm bekleniyor", p, 23);
    },
    {
      label: "İkinci cetvelin sıfırı",
      options: ["Hizalı", "Bir birim ötelenmiş"],
      results: [
        "Beş farkın ortalaması 0 mm. Yine de birinci ve beşinci parçada iki cetvel arasında 2 mm var. Yalnız üç parça ±1 mm aralığında kaldı.",
        "B okumaları 1 mm artınca ortalama fark da +1 mm oldu. Yine üç parça kabul aralığında ama şimdi dışarıda kalanlar dördüncü ve beşinci parçalar. En uç iki fark hâlâ 4 mm aralıklı.",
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
    "Aynı 50 mm okuması nasıl değişir?",
    "Ölçüm aletini 100 dakika arayla iki kez denetliyorsun. Solda bu iki andaki hatayı birleştir. İbrenin gösterdiği ara değeri sağdaki cetvelde ham okumadan çıkar.",
    [
      ["İki denetim yap", "Başlangıçta alet 1 mm fazla gösteriyor. Son denetimin değerini seç. İki dolu nokta ölçtüklerimiz, aradaki kesikli doğru ise varsayımımız."],
      ["Okuma anını değiştir", "Dairenin içindeki ibre dakika ilerledikçe tahmin edilen hatayı gösteriyor. Tam ortada ibrenin değeri iki denetimin ortalamasına eşit mi?"],
      ["İşareti denetle", "Sağdaki sarı çizgi ham okumayı, turkuaz çizgi düzeltilmiş değeri gösteriyor. Negatif bir hatayı çıkardığında hangi çizginin daha sağda kaldığına bak."],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const final = g.choice ? -1 : 3;
      const minute = Math.round(t * 1000) / 10;
      const error = Math.round(100 * (1 + minute / 100 * (final - 1))) / 100;
      const corrected = 50 - error;
      const signed = v => (v > 0 ? "+" : "") + format(v);
      const X = v => 68 + 2.76 * v, Y = v => 228 - 48 * v;
      caption(g, 206, 38, "Gösterge hatası (mm)", p, 22);
      for (let k = -1; k <= 3; k++) {
        g.line(58, Y(k), 360, Y(k), k ? grid : muted, k ? 1.5 : 2.5);
        caption(g, 32, Y(k) + 7, signed(k), muted, 19);
      }
      g.ctx.setLineDash([8, 7]);
      g.line(X(0), Y(1), X(100), Y(final), a, 4);
      g.ctx.setLineDash([]);
      for (const k of [0, 50, 100]) {
        g.line(X(k), 292, X(k), 300, muted, 2);
        caption(g, X(k), 324, k, muted, 20);
      }
      circle(g, X(0), Y(1), 8, a, dark);
      circle(g, X(100), Y(final), 8, a, dark);
      g.line(X(minute), 62, X(minute), 292, b, 2);
      circle(g, X(minute), Y(error), 12, null, b);
      caption(g, 200, 373, format(minute) + " dakika", b, 24);

      const cx = 588, cy = 147, theta = (v) => Math.PI * (1.5 + 0.29 * (v - 1));
      const pt = (v, r) => [cx + Math.cos(theta(v)) * r, cy + Math.sin(theta(v)) * r];
      const face = g.ctx.createLinearGradient(cx, 18, cx, 200);
      face.addColorStop(0, "#375864");
      face.addColorStop(1, "#122531");
      circle(g, cx, cy, 132, face, muted);
      for (let k = -5; k <= 15; k++) {
        g.line(...pt(k / 5, 123), ...pt(k / 5, k % 5 ? 117 : 106), k % 5 ? muted : p, 2);
        if (k % 5 === 0) {
          const [x, y] = pt(k / 5, 86);
          caption(g, x, y + 7, signed(k / 5), p, 19);
        }
      }
      g.line(cx, cy, ...pt(error, 65), b, 4);
      g.line(...pt(error, 104), ...pt(error, 120), b, 5);
      circle(g, cx, cy, 7, b, dark);
      caption(g, cx, 221, signed(error) + " mm", b, 24);
      const at = v => 424 + 64 * (v - 46);
      g.line(424, 295, 744, 295, grid, 4);
      for (let j = 0; j <= 25; j++) {
        const x = at(46 + j / 5);
        g.line(x, 295, x, j % 5 ? 301 : 308, muted, 2);
        if (j % 5 === 0) caption(g, x, 330, 46 + j / 5, j === 20 ? b : muted, 19);
      }
      g.line(at(50), 295, at(corrected), 295, a, 5);
      g.line(at(50), 276, at(50), 306, b, 4);
      circle(g, at(corrected), 295, 8, a, dark);
      caption(g, cx, 373, "50 − (" + signed(error) + ") = " + format(corrected) + " mm", a, 23);
    },
    {
      label: "Son referansta eklenen hata",
      options: ["+3 birim", "−1 birim"],
      results: [
        "Başlangıçta 50 − 1 = 49 mm buldun. Sonunda alet 3 mm fazla gösterdi. Aynı ham okumayı bu kez 50 − 3 = 47 mm olarak düzelttin.",
        "50. dakikada tahmin edilen hata sıfırlandı. Sonda alet 1 mm eksik gösterdiği için 50 − (−1) = 51 mm buldun. Turkuaz işaret sarı çizginin sağına geçti.",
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
    "Cetvel kayınca parçanın boyu değişir mi?",
    "İki sabit işaretin konumunu ayrı cetvellerle oku. Sıfır noktası sola gidince yazdığın sayı artıyor. Solda işaretlere, sağda iki okuma arasındaki açıklığa bak.",
    [
      ["İki ucu belirle", "Mavi işaret 4, sarı işaret 7 çizgisinde. Ölçmek istediğin aralık, sağdaki iki çizginin arasındaki turkuaz bölüm."],
      ["Sıfırı kaydır", "Cetvellerin sayılarına bak. Hangi okuma artıyor? İki okuma aynı miktarda değişirse çıkarma ve toplama işlemleri bunu nasıl yansıtır?"],
      ["Farkı yeniden ölç", "Solda iki işaretin yeri baştan beri aynı. Sağda hesapladığın açıklığı başlangıçtaki 3 birimle karşılaştır. Hangi koşulda doğru boyu korudun?"],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const shift = 2 * ease(t);
      const first = 4 + (g.choice ? 0 : shift), second = 7 + shift;
      const X = v => 100 + 32 * v;
      caption(g, 239, 40, "Sabit uçlar", p, 23);
      caption(g, 625, 40, "Okunan aralık", p, 23);
      for (const [y, base, current, col] of [[103, 4, first, blue], [243, 7, second, b]]) {
        const offset = current - base;
        const x = X(base);
        box(g, X(-offset) - 10, y, 340, 49, "#ceb98b", "#ffe2a6");
        for (let k = 0; k <= 50; k++) {
          const u = X(k / 5 - offset);
          g.line(u, y, u, y + (k % 5 ? 7 : 15), dark, 2);
          if (k % 5 === 0) caption(g, u, y + 39, k / 5, dark, 18);
        }
        g.path([[x - 12, y - 21], [x + 12, y - 21], [x, y - 1]], null, 0, col, true);
        g.line(x, y - 44, x, y - 17, col, 5);
        caption(g, 51, y + 80, base === 4 ? "A" : "B", col, 20);
        caption(g, 244, y + 80, "Okuma   " + format(current), col, 22);
      }
      const pos = v => 97 + (9 - v) * 35;
      for (let j = 3; j <= 9; j++) {
        g.line(533, pos(j), 727, pos(j), grid, 1.5);
        caption(g, 509, pos(j) + 7, j, muted, 18);
      }
      g.rect(581, pos(second), 75, pos(first) - pos(second), "#32655f");
      g.line(550, pos(second), 687, pos(second), b, 6);
      g.line(550, pos(first), 687, pos(first), blue, 6);
      g.line(711, pos(second), 711, pos(first), a, 3);
      for (const val of [first, second]) g.line(699, pos(val), 723, pos(val), a, 3);
      caption(g, 618, pos((first + second) / 2) + 8, format(second - first), p, 23);
      caption(g, 233, 374, "Toplam   " + format(first + second), p, 23);
      caption(g, 625, 374, "Fark   " + format(second - first), a, 23);
    },
    {
      label: "Sıfır kaymasının uygulandığı cetvel",
      options: ["Her ikisi", "Yalnız ikinci"],
      results: [
        "İlk okuma 6, ikincisi 9 oldu. Hem 7 − 4 hem 9 − 6 aynı uzunluğu, 3 birimi veriyor. Ortak kayma toplamı ise 11’den 15’e çıkardı.",
        "İkinci okuma 9’a çıkarken birincisi 4’te kaldı. Fark 5, toplam 13 oldu. İşaretler hiç kıpırdamadığı hâlde parçayı iki birim uzun ölçtün.",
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
    "Bir darbe kaç hertz eder?",
    "Çarktaki on iki işaretten biri üstteki okuyucunun önünden geçince bir darbe sayılıyor. Çarkın hızını koru. Aynı kaynağı iki farklı süre boyunca izleyen sayaçların çözünürlüğünü karşılaştır.",
    [
      ["İşareti takip et", "İlk iki işaretin tam ortasında saymaya başlıyoruz. Çark bir tur döndüğünde alttaki şeritte on iki çizgi belirmeli."],
      ["Zamanı ölç", "Kesikli beyaz çizgi seçtiğin pencerenin sonu. Sarı çizginin gerisindeki darbeleri say. Her on ikinci çizgi sarı. N sayısını o ana dek geçen süreye bölersen hangi frekansı bulursun?"],
      ["Bir sayı daha ekle", "Ölçüm bittiğinde N yerine N + 1 yazdığını düşün. İki sonucun farkını bul. Diğer pencereye geçtiğinde çarkın hızı değişiyor mu?"],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const stop = g.choice ? 2 : 5, elapsed = t * stop;
      const pulses = elapsed * 12.4, total = Math.floor(pulses + 0.5);
      const ox = 162, oy = 141, turn = Math.PI / 6;
      const pt = (angle, r) => [ox + r * Math.sin(angle), oy - r * Math.cos(angle)];
      circle(g, ox, oy, 106, "#28465a", muted);
      circle(g, ox, oy, 73, dark, grid);
      for (let j = 0; j < 12; j++) {
        const angle = turn * (pulses + j + 0.5);
        g.line(...pt(angle, 21), ...pt(angle, 76), grid, 7);
        circle(g, ...pt(angle, 89), 10, j ? a : b, dark);
      }
      circle(g, ox, oy, 20, blue, muted);
      circle(g, ox, oy, 9, dark, grid);
      box(g, ox - 22, 9, 44, 22, b, dark);
      g.path([[ox - 7, 31], [ox + 7, 31], [ox, 47]], null, 0, b, true);
      caption(g, 533, 40, "Kaynak   12,4 Hz", a, 23);
      box(g, 312, 58, 450, 116, "#132631");
      caption(g, 422, 92, "Geçen süre", muted, 22);
      caption(g, 422, 145, format(elapsed) + " s", b, 30);
      g.line(532, 70, 532, 162, grid, 2);
      caption(g, 645, 92, "Darbe sayısı", muted, 22);
      caption(g, 645, 145, total, p, 32);
      caption(g, 533, 216, "Pencere   " + stop + " s", p, 24);
      const X = sec => 48 + 140 * sec;
      g.rect(48, 270, 700, 50, dark);
      g.rect(48, 270, stop * 140, 50, "#234055");
      g.rect(48, 270, elapsed * 140, 50, "#27605f");
      for (let i = 0; i < total; i++) {
        const x = X((i + 0.5) / 12.4);
        g.line(x, 279, x, 317, (i + 1) % 12 ? a : b, 3);
      }
      for (let j = 0; j <= 5; j++) {
        g.line(X(j), 320, X(j), 328, p, 2);
        caption(g, X(j), 352, j + " s", j <= stop ? p : muted, 19);
      }
      g.ctx.setLineDash([5, 4]);
      g.line(X(stop), 256, X(stop), 323, p, 4);
      g.ctx.setLineDash([]);
      g.line(X(elapsed), 258, X(elapsed), 322, b, 3);
      const value = total / stop;
      caption(g, 400, 387, t === 1
        ? format(value) + " Hz   →   " + format(value + 1 / stop) + " Hz   ·   Fark " + format(1 / stop) + " Hz"
        : "Bir darbe daha sayılsaydı ne değişirdi?", b, 22);
    },
    {
      label: "Pencerenin azami açık kalma süresi",
      options: ["5 saniye", "2 saniye"],
      results: [
        "5 saniyede 62 darbe saydın. 62/5 = 12,4 Hz. Bir darbe daha saysaydın gösterge 12,6 Hz olurdu. Bir sayımın karşılığı 0,2 Hz.",
        "2 saniyede 25 darbe saydın. 25/2 = 12,5 Hz. Bir darbe daha saysaydın gösterge 13 Hz olurdu. Bir sayımın karşılığı 0,5 Hz.",
      ],
    },
  );
  add(
    "toplama-oncesi-yuvarlama",
    "Yuvarlayınca kaybolan uçlar nereye gider?",
    "Beş levhayı ölçtün. Her ölçümü onda bir birime yuvarlarsan defterde hepsi 1,2 görünür. Levhaların uçlarında hesaba katmadığın sarı payları büyütüp bir araya getir.",
    [
      ["Kesikli çizgiyi bul", "Her levhanın 1,2 birimlik bölümü çizginin solunda. Sağda kalan ince sarı pay kaç yüzde birlik dilime denk geliyor?"],
      ["Uçları birleştir", "Sağdaki cetvel yalnız sarı uçları topluyor. Küçük kutuların her biri 0,01 birim. On kutu bir araya gelince 0,1 birim ediyor."],
      ["İki toplamı oku", "Soldaki toplamı tek tek yuvarlanan değerlerden bul. Sağda sarı dilimleri de hesaba kat. Sonuçlar onda bir basamağında uyuştu mu?"],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const sliver = g.choice ? 2 : 4;
      const u = t * 5, n = Math.floor(u);
      const number = (v, k = 2) => v.toFixed(k).replace(".", ",");
      const X = 307, cell = 15, target = 437;
      caption(g, 193, 39, number(1.2 + sliver / 100) + " → 1,2", b, 24);
      caption(g, 586, 39, "Sarı uçlar büyütüldü", p, 22);
      caption(g, 586, 75, "Bir kutu   0,01", muted, 19);
      g.ctx.setLineDash([5, 6]);
      g.line(X, 56, X, 300, p, 2);
      g.ctx.setLineDash([]);
      for (let j = 0; j < 20; j++) box(g, target + j * cell, 168, 14, 42, pale);
      for (let j = 0; j <= 20; j++) {
        const x = target + cell * j;
        g.line(x, 218, x, j % 5 ? 225 : 233, muted, 2);
        if (j % 5 === 0) caption(g, x, 258, number(j / 100), p, 19);
      }
      for (let j = 0; j < 5; j++) {
        const y = 76 + 50 * j;
        const w = ease(part(u, j, j + 1));
        const col = j < n ? a : muted;
        caption(g, 30, y + 7, j + 1, col, 20);
        box(g, X - 240, y - 15, 240, 30, j < n ? "#236260" : "#2e4f60", col);
        for (let k = 1; k < 12; k++) {
          const x = X - 20 * k;
          g.line(x, y - 15, x, y - (k % 5 ? 8 : 2), col, 1.5);
        }
        g.rect(X, y - 15, 2 * sliver, 30, b);
        if (j > n) continue;
        const start = mix(X, target + cell * sliver * j, w);
        const mid = mix(y, 189, w) - Math.sin(Math.PI * w) * (j < 3 ? 25 : -14);
        for (let k = 0; k < sliver; k++) {
          const dx = mix(2, cell, w), h = mix(30, 42, w);
          g.rect(start + dx * k, mid - h / 2, dx - w, h, b);
        }
      }
      caption(g, 586, 299, "Birikmiş pay   " + number(n * sliver / 100), b, 22);
      caption(g, 192, 338, "Önce yuvarla", muted, 21);
      caption(g, 586, 338, "Önce topla", muted, 21);
      caption(g, 192, 378, n + " × 1,2 = " + number(n * 1.2, 1), a, 25);
      caption(g, 586, 378, number(n * (120 + sliver) / 100) + " → " + number(Math.round(n * (120 + sliver) / 10) / 10, 1), p, 25);
    },
    {
      label: "Bir levhanın ölçülen uzunluğu",
      options: ["1,24 birim", "1,22 birim"],
      results: [
        "Beş levhanın her birinde 0,04 birimi dışarıda bırakırsan toplam 6,0 çıkar. Yirmi küçük dilim 0,20 birim eder. Son aşamaya kadar bütün basamakları korursan sonuç 6,2 olur.",
        "Her levhadaki 0,02 birimlik paydan toplam on dilim çıktı. Bu 0,10 birimlik farkı koruyunca beş levhanın toplamını 6,0 yerine 6,1 olarak yazarsın.",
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
    "Rampanın ucunu yükselt",
    "İki kule arasındaki yatay uzaklık 100 m. Sağdaki platform yükselirken turkuaz yolun boyu ile açıölçerin ibresini birlikte izle.",
    [
      ["Tabanı ölç", "İki kuleyi birleştiren kesikli çizgi yatay uzaklık. Rampanın ucunu yukarı taşıdığında bu çizginin boyu değişiyor mu?"],
      ["İki cetveli eşleştir", "Her çizgi aralığı 10 metre. Düşeydeki aralıkları sayıp yataydaki on aralığa böl. İbre aynı sayıyı mı gösteriyor?"],
      ["Açıyı oku", "Yükselme ile yatay uzunluk eşit olunca üçgenin iki dar açısı da 45° olur. Yükselmeyi yarıya indirince açı da yarıya iniyor mu?"],
    ],
    (g, t) => {
      g.ctx.lineCap = "butt";
      const rise = (g.choice ? 50 : 100) * ease(t);
      const angle = Math.atan(rise / 100), y = 311 - 2.4 * rise;
      const sky = g.ctx.createLinearGradient(0, 60, 0, 315);
      sky.addColorStop(0, "#183046");
      sky.addColorStop(1, "#67534d");
      g.rect(33, 55, 382, 267, sky);
      for (let i = 0; i < 15; i++) {
        const h = 33 + (i * 41) % 70;
        g.rect(33 + i * 25, 319 - h, 25, h, i % 2 ? "#283d4d" : "#304957");
        for (let j = 0; j < 4; j++) g.rect(40 + i * 25, 326 - h + 10 * j, 6, 4, "#d5c29c66");
      }
      g.path([[64,311],[304,y],[304,311]], null, 0, "#1a6f72b0", true);
      g.line(64, 314, 304, 314, p, 2);
      g.line(304, 311, 304, 71, grid, 10);
      g.line(304, 311, 304, y, b, 8);
      for (let i = 0; i <= 10; i++) {
        g.line(64 + i*24, 308, 64 + i*24, 323, p, 2);
        g.line(298, 311-i*24, 314, 311-i*24, p, 2);
      }
      for (let i = 1; i <= 5; i++) g.line(64+40*i, 311-.4*i*rise, 64+40*i, 311, "#7bcac3", 3);
      g.line(64,311,304,y,dark,14);
      g.line(64,311,304,y,a,7);
      g.rect(291,y-5,26,10,b);
      circle(g,64,311,7,p);
      caption(g,364,y+7,format(rise)+" m",b,19);
      caption(g,219,36,"Rampa   "+format(Math.hypot(100,rise))+" m",a,23);
      caption(g,185,363,"Yatay   100 m",p,23);
      const ox = 502, oy = 270;
      arc(g,ox,oy,164,-Math.PI/2,0,grid,12);
      for (let i=0; i<=18; i++) {
        const v = i*Math.PI/36, d = i%3 ? 153 : 144;
        g.line(ox+d*Math.cos(v),oy-d*Math.sin(v),ox+169*Math.cos(v),oy-169*Math.sin(v),p,2);
        if (!(i%3)) caption(g,ox+205*Math.cos(v),oy-205*Math.sin(v)+6,i*5+"°",muted,19);
      }
      arc(g,ox,oy,128,-angle,0,b,6);
      g.line(ox,oy,ox+150,oy,muted,3);
      arrow(g,ox,oy,ox+148*Math.cos(angle),oy-148*Math.sin(angle),a,15);
      circle(g,ox,oy,8,p);
      caption(g,592,323,"Eğim   %"+format(rise),b,25);
      caption(g,592,368,"Açı   "+format(angle*180/Math.PI)+"°",a,27);
    },
    {
      label: "100 m yatayda son yükselme",
      options: ["100 metre", "50 metre"],
      results: [
        "Taban ve yükselme 100’er metre. Oran 1, yani eğim %100. İbre 45°’yi, eğik yolun uzunluğu yaklaşık 141,42 metreyi gösteriyor.",
        "Yatayda 100 metreye karşılık 50 metre yükselme var. Eğim %50, açı yaklaşık 26,57°. Rampanın boyu yaklaşık 111,8 metre.",
      ],
    },
  );
  add(
    "baski-boyutunda-cizgi-olcek",
    "Ölçek haritaya yetişiyor mu?",
    "Turkuaz güzergâh iki durak arasında köşe dönüyor. Baskı büyüdükçe sağda yolu düz bir şerit gibi ser ve altındaki iki kilometrelik ölçekle kıyasla.",
    [
      ["İki parçayı topla", "Yatay ve düşey yol parçaları ilk baskıda 4 cm ve 3 cm. Sağda bunları uç uca ekledik. Ölçek çubuğunun bir bölmesi bir kilometre."],
      ["Kopyayı büyüt", "Haritayı iki yönde birlikte büyütüyoruz. Şerit üzerindeki beyaz işaret köşenin yerini gösteriyor. İşaret hâlâ iki kilometreye denk geliyor mu?"],
      ["Yolun ucunu oku", "İki kilometrelik çubuğu sağa doğru tekrarladık. Yolun sonu hangi iki çizgi arasında? Okuduğun değeri ilk baskıyla karşılaştır."],
    ],
    (g,t) => {
      g.ctx.lineCap = "butt";
      const s = 1 + 0.18*t, k = g.choice ? 1 : s;
      const cm = 38*s, km = 76*k;
      const x = 194-2*cm, y = 197+1.5*cm;
      g.ctx.save();
      g.ctx.translate(x,y);
      g.ctx.scale(cm/38,cm/38);
      g.rect(-60,-164,272,214,"#dcd2b2");
      for(let i=0;i<6;i++) for(let j=0;j<5;j++) {
        const col = (i+j)%4===0 ? "#89ad87" : "#c1b99f";
        g.rect(-54+i*44, -158+j*40,38,34,col);
      }
      g.path([[-58,-131],[-14,-111],[10,-67],[76,-33],[99,48]],"#6c99ad",16);
      g.line(0,0,152,0,dark,14);
      g.line(152,1,152,-114,dark,14);
      g.line(0,0,152,0,a,7);
      g.line(152,0,152,-114,blue,7);
      for(const [u,v,col] of [[0,0,a],[152,0,p],[152,-114,blue]]) circle(g,u,v,8,col,dark);
      g.ctx.restore();
      caption(g,193,38,"Baskı   %"+format(s*100),p,23);
      caption(g,194,365,"Yol   "+format(7*s)+" cm",a,23);
      const left = 385;
      caption(g,574,70,"Düzleştirilmiş yol",p,23);
      g.rect(left,107,4*cm,29,a);
      g.rect(left+4*cm,107,3*cm,29,blue);
      g.line(left+4*cm,99,left+4*cm,143,p,4);
      g.line(left+7*cm,101,left+7*cm,208,c,4);
      for (let i=0;i<4;i++) {
        const x0=left+i*km;
        g.rect(x0,181,km,26,i%2?dark:b,i<2?b:muted,2);
        g.line(x0,149,x0,181,muted,2);
      }
      for(let i=0;i<=4;i++) caption(g,left+i*km,237,i,p,20);
      g.line(left,247,left+2*km,247,b,4);
      g.line(left+4*km,181,left+4*km,207,muted,2);
      caption(g,570,286,"2 km   ↔   "+format(4*k)+" cm",b,23);
      caption(g,572,356,"Okunan   "+format(3.5*s/k)+" km",g.choice?c:a,26);
    },
    {
      label: "Çizgi ölçeği baskıda nasıl basılsın?",
      options: ["Haritayla birlikte", "Ayrı, eski boyda"],
      results: [
        "Yol 8,26 cm, ölçek çubuğu 4,72 cm oldu. Bölüm yine 1,75. Her çubuk 2 km’yi gösterdiği için yol 3,5 km okunuyor.",
        "Yol 8,26 cm oldu ama çubuk 4 cm kaldı. Hesap 4,13 km veriyor. Yerinde duran aynı yolun uzunluğunu 630 metre fazla okudun.",
      ],
    },
  );
  add(
    "koordinat-farkindan-semt-acisi",
    "Kuzeyi geçince sayı neden sıçrar?",
    "Hedefin işaretini sağdaki kareli haritada bul. Pusulada kuzeyden başlayıp saat yönünde dön. İbre hedefin doğrultusuna ne zaman gelecek?",
    [
      ["Kuzeyi bul", "Hedef her iki haritada da başlangıcın 100 metre kuzeyinde. Doğuya olan uzaklık hangi renkteki okla gösteriliyor?"],
      ["Yayı say", "Pusulanın her uzun çizgisi 45° aralığı işaretliyor. Sarı yay uzarken sağdaki ince beyaz ışının hareketini izle."],
      ["Aynadaki hedef", "Doğu bileşeninin işaretini değiştir. Hedeflerin kuzey çizgisine uzaklıkları eşit. Kuzeyden saat yönünde ölçülen iki açının toplamını bul."],
    ],
    (g,t) => {
      g.ctx.lineCap = "butt";
      const sign = g.choice ? -1 : 1;
      const deg = t * (g.choice ? 315 : 45), rad = deg*Math.PI/180;
      const xy = (u,v,d,angle) => [u+d*Math.sin(angle),v-d*Math.cos(angle)];
      circle(g,187,192,136,dark,muted);
      for(let j=0;j<72;j++){
        const v=j*Math.PI/36;
        g.line(...xy(187,192,j%9 ? 124:112,v),...xy(187,192,134,v),j%9 ? grid : p,3);
      }
      for(let j=0;j<8;j++){
        const v=j*Math.PI/4;
        g.path([[187,192],xy(187,192,16,v-.38),xy(187,192,j%2?72:102,v),xy(187,192,16,v+.38)],null,0,j%2 ? grid : pale,true);
      }
      ["K","D","G","B"].forEach((s,j)=>{
        const [x,y]=xy(187,192,157,j*Math.PI/2);
        caption(g,x,y+6,s,j?muted:a,21);
      });
      arc(g,187,192,110,-Math.PI/2,rad-Math.PI/2,b,6);
      arrow(g,187,192,...xy(187,192,115,rad),b,14);
      circle(g,187,192,8,p);
      circle(g,...xy(187,192,134,sign*Math.PI/4),7,a);
      caption(g,187,388,"Dönüş   "+format(deg)+"°",b,25);
      const ox=574,oy=203;
      box(g,419,48,310,310,"#172d38");
      for(let i=-3;i<=3;i++){
        g.line(ox+i*50,53,ox+i*50,353,grid);
        g.line(424,oy+i*50,724,oy+i*50,grid);
      }
      caption(g,ox,32,"Kuzey   +100 m",a,22);
      arrow(g,ox,oy,ox,oy-100,a,12);
      arrow(g,ox,oy-100,ox+100*sign,oy-100,blue,12);
      g.line(ox,oy,ox+100*sign,oy-100,"#639690",3);
      g.line(ox,oy,...xy(ox,oy,144,rad),p,4);
      circle(g,ox,oy,6,p);
      circle(g,ox+100*sign,oy-100,11,dark,a);
      circle(g,ox+100*sign,oy-100,5,a);
      caption(g,ox,387,"Doğu   "+(g.choice ? "−" : "+")+"100 m",blue,22);
    },
    {
      label: "Hedefin yönü",
      options: ["Doğuya taşı", "Batıya taşı"],
      results: [
        "İki kare kuzey, iki kare doğu. İbre 45° dönünce ilk uzun çizgide hedefi buldu. Doğrultu kuzeydoğu.",
        "İki kare kuzey, iki kare batı. Hedef kuzeybatıda. Saat yönünde yedi tane 45°’lik aralık geçtin. Semt açısı 315°.",
      ],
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
    "Su ilerliyor, harita neden bekliyor?",
    "Kıyıya dik, 10 metre genişliğinde bir şeride yukarıdan bak. Üst sırada su ilerliyor. Alt sırada haritacı her kareyi tek renge boyuyor.",
    [
      ["Kıyıyı bul", "Karelerin bir kenarı 10 metre. Su soldan sağa ilerliyor. Sarı kesikler bir hücrenin su sayılması için kıyının ulaşması gereken çizgileri gösteriyor."],
      ["Eşiği izle", "İkinci karenin altındaki renge bak. Sınır tam sarı çizgiye gelince kare ne renk oluyor? Bu anda üst sıra hâlâ iki renkli."],
      ["İki alanı ayır", "Son karede kıyı üçüncü hücrenin 6 metre içine girdi. Su sayılan tam hücreleri sayıp 100 ile çarp. Gerçekte kaç metrekare su var?"],
    ],
    (g,t) => {
      g.ctx.lineCap = "butt";
      g.ctx.lineJoin = "bevel";
      const x = 6 + 20*t, ratio = g.choice ? 0.75 : 0.5;
      const count = Math.floor(x/10+1-ratio+1e-10);
      const ox = 46, edge = ox + x*12.8;
      const water = g.ctx.createLinearGradient(0,48,0,188);
      water.addColorStop(0,"#286891");
      water.addColorStop(1,"#389caa");
      g.rect(ox,48,512,128,"#987747");
      for (let j=0;j<34;j++) {
        const X=55+(j*153)%490, Y=62+(j*53)%101;
        circle(g,X,Y,4+j%6,j%2 ? "#637341":"#576439");
        circle(g,X-2,Y-2,3,"#abc26d");
      }
      g.rect(ox,48,x*12.8,128,water);
      for (let j=0;j<25;j++){
        const X=ox+8+(j*67+t*55)%500,Y=56+(j*77)%115;
        if (X+21 < edge) g.path([[X,Y],[X+9,Y-2],[X+19,Y]],"#8cdce3",2);
      }
      g.line(edge,48,edge,176,p,5);
      for(let j=0;j<4;j++){
        const X=ox+128*j;
        g.rect(X,48,128,128,null,dark,3);
        g.ctx.setLineDash([9,6]);
        g.line(X+128*ratio,48,X+128*ratio,176,b,4);
        g.ctx.setLineDash([]);
        for(let k=1;k<10;k++) g.line(X+12.8*k,164,X+12.8*k,175,p,2);
        const fraction = clamp(x/10-j);
        caption(g,X+64,206,"%"+format(100*fraction),p,22);
        box(g,X,221,128,128,j<count?"#246a8c":"#785630",dark);
        caption(g,X+64,293,j<count?"Su":"Kara",p,24);
      }
      caption(g,185,31,"Kıyı   "+format(x)+" m",a,21);
      caption(g,492,31,"Eşik   %"+100*ratio,b,21);
      caption(g,672,101,"Gerçek",muted,21);
      caption(g,672,143,format(x*10)+" m²",a,25);
      caption(g,672,273,"Harita",muted,21);
      caption(g,672,315,100*count+" m²",b,25);
      caption(g,302,382,"Her hücre   10 m × 10 m",muted,22);
    },
    {
      label: "Bir hücrenin su sayılma payı",
      options: ["En az yarısı", "En az dörtte üçü"],
      results: [
        "Üçüncü hücrenin %60’ı su. Yarı eşiğini geçtiği için üç tam hücre, yani 300 m² su görüyorsun. Gerçek alan 260 m². Harita 40 m² fazla gösteriyor.",
        "Üçüncü hücrenin %60’ı su. %75’e ulaşmadığı için haritada yalnız iki tam hücre, yani 200 m² su var. Gerçek alanı 60 m² eksik okudun.",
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
    "Kuzeye taşınan mührün izi",
    "Küresel Dünya modelinde küçük bir mührü ekvatordan kuzeye taşı. Sağda Mercator haritasındaki izin büyütülmüş ayrıntısı var. Çapı ile alanını ayrı ayrı ölç.",
    [
      ["Başlangıç izini sakla", "Ekvator üzerindeki iki komşu meridyen arasını ölç. Sağdaki kesikli daire başlangıç izini gösteriyor."],
      ["Paraleli kısalt", "Küre üzerinde aynı iki meridyen arasındaki uzaklık kuzeye gittikçe azalıyor. Haritada meridyen aralıkları sabit tutulursa bu uzaklık ne kadar büyütülmeli?"],
      ["İki boyutu say", "Sağdaki damganın yatay ve düşey çaplarını kesikli daireninkilerle karşılaştır. İki büyütme oranını çarpınca hangi sayıyı buluyorsun?"],
    ],
    (g,t) => {
      const lat = (g.choice?45:60)*t, rad=lat*Math.PI/180;
      const scale = 1/Math.cos(rad), ox=192,oy=190,r=137;
      const shade = g.ctx.createRadialGradient(144,127,10,ox,oy,143);
      shade.addColorStop(0,"#327484");
      shade.addColorStop(1,"#17334d");
      circle(g,ox,oy,r,shade,blue);
      for(let j=1;j<6;j++) ellipse(g,ox,oy,r*Math.sin(j*Math.PI/12),r,null,"#6ca5ba");
      g.line(ox,oy-r,ox,oy+r,blue,2);
      for(let j=-5;j<=5;j++){
        const v=j*Math.PI/12, dx=r*Math.cos(v), h=oy-r*Math.sin(v);
        g.line(ox-dx,h,ox+dx,h,j?"#6ca5ba":p,1.5);
      }
      const yy = oy-r*Math.sin(rad), xx = r*Math.cos(rad);
      g.line(ox-xx,yy,ox+xx,yy,b,3);
      for (const sign of [-1,1]) circle(g,ox+sign*xx*.5,yy,5,p,dark);
      circle(g,ox,yy,8,c,dark);
      g.ctx.setLineDash([5,6]);
      g.line(ox+xx,yy,405,yy,muted,2);
      g.line(405,yy,464,oy,muted,2);
      g.ctx.setLineDash([]);
      const cx=596, radius=54*scale;
      circle(g,cx,oy,radius,"#205b5f",a);
      g.line(cx-radius,oy,cx+radius,oy,b,3);
      g.line(cx,oy-radius,cx,oy+radius,b,3);
      g.ctx.setLineDash([5,5]);
      circle(g,cx,oy,54,null,p);
      g.ctx.setLineDash([]);
      circle(g,cx,oy,5,p);
      for(const sign of [-1,1]) {
        g.line(cx+sign*radius,oy-8,cx+sign*radius,oy+8,b,3);
        g.line(cx-8,oy+sign*radius,cx+8,oy+sign*radius,b,3);
      }
      caption(g,ox,34,"Enlem   "+format(lat)+"°",p,23);
      caption(g,cx,34,"Haritada küçük bir alan",p,22);
      caption(g,ox,374,"Haritada çap   × "+format(scale),b,24);
      caption(g,cx,374,"Haritada alan   × "+format(scale*scale),a,26);
    },
    {
      label: "Mührün ulaşacağı enlem",
      options: ["60° kuzey", "45° kuzey"],
      results: [
        "60°’de aynı iki meridyen arasındaki paralel yayı ekvatordakinin yarısı kadar. Haritadaki yerel çap iki katına, dairenin alanı dört katına çıktı.",
        "45°’de yerel uzunluklar ekvatora göre √2 katına çıktı. İki çap da aynı oranda büyüdüğü için alan iki katına çıktı.",
      ],
    },
  );
  add(
    "kapali-guzergahta-kapanmazlik",
    "Başlangıç kazığı yerinde mi?",
    "Dört kenarlı bir bahçenin çevresini ölç. Sol tarafta hesaplanan yol çiziliyor. Büyüteçte, son ölçüme göre varacağın yer ile ilk kazık arasındaki açıklığı gör.",
    [
      ["Bir köşeden başla", "Sarı kazık başlangıç noktası. Doğuya 103, ardından kuzeye 100 metre ölçtün. Köşedeki yön değişimini izle."],
      ["Geri dön", "Batıya 100 metre ölçtüğünde doğu yönünde hangi fark kaldı? Son kenarı güneye doğru izlerken bu farkı kapatabilir misin?"],
      ["Açıklığı büyüt", "Son nokta ile başlangıç neredeyse üst üste. Büyüteçte yatay ve düşey farkları oku. En kısa bağlantı hangi çizgi?"],
    ],
    (g,t) => {
      g.ctx.lineCap = "butt";
      const north = g.choice ? 0 : 4;
      const points = [[0,0],[103,0],[103,100],[3,100],[3,north]];
      const project = ([x,y]) => [64+2.36*x,316-2.36*y];
      const now = Math.max(0, Math.ceil(4*t)-1), phase = 4*t-now;
      g.rect(35,57,307,287,"#273f3c");
      for(let k=0;k<11;k++){
        g.line(51+k*26,67,51+k*26,331,"#44615a",2);
        for(let j=0;j<8;j++) circle(g,65+k*26,81+33*j,7+(k+j)%3,"#38594c");
      }
      for(let j=0;j<4;j++){
        const [x,y] = project(points[j]), [X,Y] = project(points[j+1]);
        const u = clamp(4*t-j);
        g.line(x,y,X,Y,"#72988f",3);
        if (u) g.line(x,y,mix(x,X,u),mix(y,Y,u),a,5);
        circle(g,x,y,6,j?p:b,dark);
      }
      const [x,y] = project(points[now]), [X,Y] = project(points[now+1]);
      circle(g,mix(x,X,phase),mix(y,Y,phase),8,c,dark);
      circle(g,68,310,28,null,b);
      g.ctx.setLineDash([7,6]);
      g.line(96,310,472,272,b,2);
      g.ctx.setLineDash([]);
      circle(g,573,192,126,dark,b);
      const ox=529,oy=238, ex=619,ey=oy-north*30;
      for(let i=0;i<=3;i++) g.line(ox+30*i,95,ox+30*i,263,grid,2);
      for(let i=0;i<=4;i++) g.line(501,oy-30*i,648,oy-30*i,grid,2);
      g.line(ox,oy,ex,oy,blue,6);
      if (north) g.line(ex,oy,ex,ey,a,6);
      g.ctx.setLineDash([6,4]);
      g.line(ox,oy,ex,ey,p,3);
      g.ctx.setLineDash([]);
      circle(g,ox,oy,8,b);
      circle(g,ex,ey,8,c);
      caption(g,574,272,"3 m",blue,20);
      caption(g,652,180,north+" m",a,20);
      caption(g,189,35,"Ölçülen güzergâh",p,23);
      caption(g,576,35,"Son nokta yakından",p,23);
      const distances = [103,100,100,100-north];
      caption(g,188,381,["Doğu","Kuzey","Batı","Güney"][now]+"   "+format(phase*distances[now])+" m",a,23);
      caption(g,575,376,t<1?"Son kenar   "+(100-north)+" m":"Açıklık   "+Math.hypot(3,north)+" m",b,24);
    },
    {
      label: "Son noktada ölçülen kuzey farkı",
      options: ["4 metre", "0 metre"],
      results: [
        "Doğuda 3, kuzeyde 4 metre fark kaldı. Büyüteçteki kesikli köşegenin boyu √(3² + 4²) = 5 metre. Hangi ölçümde hata olduğunu bu sonuç tek başına söylemez.",
        "Son kenarı 100 metre ölçtün. Kuzey ve güney bileşenleri birbirini götürdü. Hesaplanan konum kazığın 3 metre doğusunda kaldı.",
      ],
    },
  );
  add(
    "arazi-profilinde-dusey-abarti",
    "Yamaç kâğıtta nasıl dikleşir?",
    "Bir tepenin kesitini yatayda sabitle. Düşey ölçeği açarken çizgi ilk hâlinden uzaklaşıyor. Evin altındaki ilk yamacın açısını izle.",
    [
      ["İlk yamacı seç", "Sarı uçlar arasında yatay uzaklık 100 metre, yükseklik farkı 10 metre. Kesikli beyaz çizgi ilk profili saklıyor."],
      ["Ekseni uzat", "Sarı üçgenin tabanını cetvelde ölç. Taban aynı kalırken yüksekliğin kaç katına çıktığını sağdaki çubuklarda say."],
      ["Gerçek eğime dön", "Çizimdeki yükselme oranını düşey büyütme çarpanına böl. Bulduğun oran, araziyi ilk kez çizdiğindeki değerle uyuşuyor mu?"],
    ],
    (g,t) => {
      const k=1+(g.choice?1:3)*ease(t);
      const ground = [[0,0],[100,10],[128,17],[152,13],[184,20],[220,6],[256,9]];
      const coords = factor=>ground.map(([x,y])=>[39+2*x,266-2*factor*y]);
      const pts = coords(k), [peakX,peakY]=pts[1];
      const sky=g.ctx.createLinearGradient(0,56,0,298);
      sky.addColorStop(0,"#20405c");
      sky.addColorStop(1,"#88685c");
      g.rect(31,56,533,242,sky);
      circle(g,499,103,21,b);
      g.path([[39,298],...pts,[551,298]],null,0,"#376555",true);
      for(const j of [2,3,4,5,6]){
        const [x,y]=pts[j];
        g.line(x,y,x,y-16,p,3);
        g.path([[x-10,y-9],[x,y-35],[x+10,y-9]],null,0,"#7ab894",true);
      }
      g.rect(peakX-13,peakY-25,26,25,p);
      g.rect(peakX-4,peakY-16,8,16,dark);
      g.path([[peakX-19,peakY-25],[peakX,peakY-42],[peakX+19,peakY-25]],null,0,c,true);
      g.path(pts,a,4);
      g.path([[39,266],[peakX,peakY],[239,266]],b,3,"#b7944947",true);
      g.ctx.setLineDash([7,5]);
      g.path(coords(1),p,2);
      g.ctx.setLineDash([]);
      circle(g,39,266,6,b);
      circle(g,peakX,peakY,6,b);
      for(let j=0;j<=10;j++)g.line(39+20*j,270,39+20*j,j%5===0?294:281,p,2);
      caption(g,139,326,"100 m",p,21);
      for (const [x,v,col] of [[633,1,p],[727,k,b]]) {
        g.rect(x-19,266-38*v,38,38*v,col);
        for(let j=1;j<v;j++) g.line(x-20,266-j*38,x+20,266-j*38,dark,2);
        caption(g,x,299,"×"+format(v),col,21);
      }
      caption(g,298,35,"Düşey büyütme   ×"+format(k),p,23);
      caption(g,679,92,"Yükseklik",muted,20);
      caption(g,171,373,"Arazide   %10",p,22);
      caption(g,552,373,"Çizimde   %"+format(10*k)+"   ·   "+format(Math.atan(k/10)*180/Math.PI)+"°",b,25);
    },
    {
      label: "Çizimin son düşey büyütmesi",
      options: ["4 kat","2 kat"],
      results: [
        "İlk yamacın gerçek eğimi %10. Düşey uzunlukları dört katına çıkarınca görünen eğim %40, görünen açı yaklaşık 21,80° oldu.",
        "Gerçek eğim yine %10. Çizimde yükseklik iki katına çıkınca görünen eğim %20 oldu. Bu oran yaklaşık 11,31°’ye karşılık gelir.",
      ],
    },
  );
  window.AcelyaScenes.register(scenes);
})();
