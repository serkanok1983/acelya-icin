// Davranışın gözlenen sırası, uyaran ve ölçüm: her vaka bir öğretim örneği.
(() => {
  "use strict";
  const scenes = {},
    light = "#f2dcbc",
    blue = "#82b6ed",
    teal = "#69bcaf",
    red = "#df8c73",
    gold = "#f0b866",
    dark = "#20333e";
  function add(slug, title, lead, steps, paint, options, results) {
    scenes[slug] = {
      title,
      lead,
      steps: steps.map(([title, text]) => ({ title, text })),
      draw(g, t) {
        paint(g, t);
      },
    };
    if (options) scenes[slug].choices = { label: "Deneme", options, results };
  }
  function cap(g, s) {
    g.text(400, 370, s, 20, light, "center");
  }
  function label(g, x, y, s, size = 19, c = light) {
    g.text(x, y, s, size, c, "center");
  }
  function person(g, x, y, c = teal, s = 1) {
    g.circle(x, y - 43 * s, 12 * s, "#e5b898");
    g.path(
      [
        [x - 18 * s, y],
        [x - 16 * s, y - 24 * s],
        [x, y - 30 * s],
        [x + 15 * s, y - 24 * s],
        [x + 18 * s, y],
      ],
      null,
      0,
      c,
      true,
    );
  }
  // İkili sahnelerde yüzün yönü ve giysi rengi konuşmacıyı izlemeye yardım eder.
  function portrait(g, x, y, color, size, facing, hair = false) {
    const ctx = g.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(facing * size, size);
    const skin = color === red ? "#e7aa83" : "#f2c9a4";
    const ink = "#20263d";
    if (hair) g.path([[-13,-46],[-17,-21],[-21,-15],[4,-14],[11,-46]],null,0,ink,true);
    g.rect(-5,-39,10,15,skin);
    g.path([[-20,0],[-17,-17],[-12,-23],[-6,-26],[2,-21],[7,-26],[15,-22],[19,0]],null,0,color,true);
    g.line(-6,-25,2,-19,light,1.6);
    g.line(2,-19,7,-25,light,1.6);
    g.circle(0,-43,12,skin);
    g.path([[10,-46],[15,-40],[10,-40]],null,0,skin,true);
    g.circle(7,-44,1.15,ink);
    g.path([[-13,-40],[-14,-50],[-10,-56],[-2,-58],[8,-57],[14,-50],[4,-50],[-4,-47],[-7,-40],[-10,-34]],null,0,ink,true);
    g.path([[-12,-46],[-11,-52],[-6,-56],[2,-57],[8,-55]],"#866a62",1.4);
    g.circle(-7,-41,2.6,skin);
    ctx.restore();
  }
  function floor(g) {
    g.rect(65, 243, 670, 60, "#35474e");
    for (let k = 0; k < 9; k++) g.line(74 + k * 77, 249, 54 + k * 86, 302, "#4c6064", 1);
  }
  function clock(g, x, y, r, ang) {
    g.circle(x, y, r, light, gold, 3);
    for (let j = 0; j < 12; j++) {
      let a = (j * Math.PI) / 6;
      g.line(
        x + (r - 5) * Math.sin(a),
        y - (r - 5) * Math.cos(a),
        x + (r - 2) * Math.sin(a),
        y - (r - 2) * Math.cos(a),
        dark,
        1.4,
      );
    }
    g.line(x, y, x + (r - 8) * Math.sin(ang), y - (r - 8) * Math.cos(ang), dark, 3);
  }
  function folded(g, x, y, s = 1) {
    g.rect(x - 23 * s, y - 13 * s, 46 * s, 26 * s, light, gold, 1);
    g.path(
      [
        [x - 23 * s, y - 13 * s],
        [x, y + 4 * s],
        [x + 23 * s, y - 13 * s],
      ],
      "#997955",
      2,
    );
  }
  function block(g, x, y, size, c) {
    g.rect(x, y, size, size, c);
    g.path(
      [
        [x, y],
        [x + size * 0.22, y - size * 0.18],
        [x + size * 1.22, y - size * 0.18],
        [x + size, y],
      ],
      null,
      0,
      light,
      true,
    );
    g.path(
      [
        [x + size, y],
        [x + size * 1.22, y - size * 0.18],
        [x + size * 1.22, y + size * 0.82],
        [x + size, y + size],
      ],
      null,
      0,
      "#87978e",
      true,
    );
  }
  function rail(g, x, y, w, count) {
    g.line(x, y, x + w, y, light, 2);
    for (let i = 0; i <= count; i++) g.line(x + (w * i) / count, y - 5, x + (w * i) / count, y + 5, light, 1);
  }
  function staircase(g) {
    for (let i = 0; i < 7; i++) {
      g.rect(136 + i * 75, 265 - i * 23, 75, 9, "#728887");
    }
  }
  function grid(g, x, y, n, picked, progress, mark = teal) {
    for (let i = 0; i < n; i++) {
      let xx = x + (i % 10) * 20,
        yy = y - Math.floor(i / 10) * 22;
      g.circle(xx, yy, 6, i < picked && i < picked * progress ? mark : "#455c66");
    }
  }
  function eye(g, x, y, s, color = teal) {
    const c = g.ctx;
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.beginPath();
    c.moveTo(-40, 0);
    c.quadraticCurveTo(0, -35, 40, 0);
    c.quadraticCurveTo(0, 35, -40, 0);
    c.fillStyle = light;
    c.fill();
    g.circle(0, 0, 13, color);
    g.circle(0, 0, 6, dark);
    c.restore();
  }
  function sprig(g, x, y, lift, c) {
    g.line(x - 9, y + 6, x - 12, y + 17, gold, 1.7);
    g.line(x + 2, y + 7, x + 1, y + 17, gold, 1.7);
    g.path(
      [
        [x - 30, y - 10],
        [x - 10, y - 15],
        [x + 10, y - 8],
        [x + 12, y + 1],
        [x - 5, y + 7],
        [x - 17, y + 3],
      ],
      null,
      0,
      c,
      true,
    );
    g.line(x + 8, y - 3, x + 18, y + 4 - 23 * lift, c, 6);
    g.circle(x + 19, y + 4 - 23 * lift, 6, c);
    g.path(
      [
        [x + 22, y + 1 - 23 * lift],
        [x + 36, y + 7 - 23 * lift],
        [x + 22, y + 7 - 23 * lift],
      ],
      null,
      0,
      gold,
      true,
    );
  }
  add(
    "algi-psikolojisi",
    "İlk bakışta hangi çizgi daha uzun?",
    "Üstteki mi, alttaki mi, yoksa ikisi de aynı mı? Cetvel gelmeden birini seç. Kanatların uçlarını ölçüye katma.",
    [
      ["Göz kararı", "İki yatay gövdeye sırayla bak. Çizgilerin iki yanındaki boşluklar farklı. Hangi noktaları başlangıç ve bitiş olarak aldın?"],
      ["Uçları hizala", "İki çizgi yatayda kayıyor. Sol uçlar üst üste gelince sağdaki işaretlerin nereye düştüğünü izle."],
      ["Cetveli oku", "Sıfırdan başlayıp son çizgiye kadar say. İlk izleniminle ölçümün uyuşması da ayrışması da mümkün. Öteki görünümde ne görüyorsun?"],
    ],
    (g, t) => {
      const slide = g.phase(t, 0.32, 0.59);
      const shift = 66 * (1 - slide ** 2 * (3 - 2 * slide));
      const measure = g.phase(t, 0.6, 0.94);
      const end = 220 + 360 * measure;
      const c = g.ctx;
      label(g, 400, 42, t < 0.32 ? "Hangi gövde uzun?" : t < 0.6 ? "Uçları izle" : "Gövdenin uzunluğu", 25);
      for (const i of [0, 1]) {
        const y = 113 + 120 * i, left = 220 + (i ? shift : -shift), color = i ? red : teal;
        g.line(left, y, left + 360, y, light, 6);
        for (const side of [0, 1]) {
          const x = left + 360 * side;
          const outer = x + (i === side ? -49 : 49);
          if (!g.choice) g.path([[outer, y - 35], [x, y], [outer, y + 35]], color, 6);
          if (t >= 0.32) {
            g.circle(x, y, 7, color, dark);
            g.circle(x, y, 7 + 9 * (1 - slide), null, color);
          }
        }
      }
      if (t < 0.32) {
        const x = 140 + 520 * t / 0.32;
        g.line(140, 320, 660, 320, dark, 4);
        g.line(140, 320, x, 320, gold, 4);
        g.circle(x, 320, 7, gold);
        cap(g, g.choice ? "Karşılaştırma   ·   iki düz uç çifti" : "Karşılaştırma   ·   ters yönlü kanatlar");
        return;
      }
      c.save();
      c.globalAlpha = slide;
      c.setLineDash([6, 7]);
      for (const x of [220, 580]) g.line(x, 72, x, 300, blue, 2);
      c.restore();
      if (t < 0.6) {
        // Hareket sürerken iki bitiş noktasının yatay uzaklığını izle.
        const left = 580 - shift, right = 580 + shift;
        g.line(left, 293, right, 293, gold, 3);
        for (const x of [left, right]) g.line(x, 284, x, 302, gold, 4);
        cap(g, slide === 1 ? "İki sağ uç da aynı kılavuzda" : "Sağ uçlar arasındaki aralık");
        return;
      }
      g.rect(203, 290, 394, 67, "#263b47");
      for (let j = 0; j <= 24; j++) {
        const x = 220 + 15 * j;
        g.line(x, 290, x, j % 6 ? 301 : 310, x <= end ? gold : "#738b99", 2);
        if (j % 6 === 0) label(g, x, 340, j * 10, 22, light);
      }
      g.line(220, 290, end, 290, gold, 4);
      for (const y of [113, 233]) g.line(220, y, end, y, gold, 4);
      g.line(end, 91, end, 289, gold, 2);
      for (const y of [113, 233]) g.circle(end, y, 6, gold);
      label(g, 400, 389, measure === 1 ? "İki gövde de 240 birim" : Math.round(measure * 240) + " birim", 22, gold);
    },
    ["Ters yönlü kanatlar", "Kanatsız uçlar"],
    [
      "Üstte kanatlar dışa, altta içe açılıyor. İki gövde de cetvelin 0 ve 240 çizgilerine oturuyor. İlk yargını bu ölçüyle karşılaştır.",
      "Kanatları kaldırınca gövdeler yine 0 ile 240 arasına sığıyor. Kanatlar varken verdiğin yanıt değişti mi?",
    ],
  );
  scenes["algi-psikolojisi"].choices.label = "Çizgi uçları";
  add(
    "bellek-ve-ogrenme",
    "İlk harf ne zaman yardım etti?",
    "Heceyi oku. Kart kapandığında kendi kendine söylemeyi dene. Gerekirse ilk harfi bekle. Cetveldeki her aralık bir adım. Oynatma hızını değiştirsen de adım sayısı aynı kalır.",
    [
      [
        "Kartı oku",
        "Kart kapanırken heceyi aklında tut. Cetveldeki sıfır, kartın kapandığı anı gösteriyor.",
      ],
      [
        "İpucunu bekle",
        "İlk harfi görmeden heceyi söylemeyi dene. Hatırlarsan o anı cetvelde bul. Kartta önce tek harf, bir adım sonra da tam hece görünecek.",
      ],
      [
        "Yanıtı ayır",
        "Kart kapandıktan üç adım sonra ilk harfi, dört adım sonra hecenin tamamını gördün. Heceyi kendiliğinden söylemekle görünce tanımayı ayır. Bu deneme bellek puanı vermiyor.",
      ],
    ],
    (g, t) => {
      const cue = g.choice ? 6 : 3;
      const now = 10 * t - 2;
      const a = Math.max(0, now);
      const x = n => 96 + n * 76;
      const state = now < 0 ? 0 : now < cue ? 1 : now < cue + 1 ? 2 : 3;
      const cardX = 262;
      label(g, cardX, 44, ["İlk gösterim", "İpucusuz", "İlk harf", "Yeniden gösterim"][state], 24);
      const progress = g.phase(t, 0.15, 0.25);
      const width = state < 2 ? 240 * Math.max(0.018, Math.abs(Math.cos(Math.PI * progress))) : 240;
      const left = cardX - width / 2;
      g.rect(left + 6, 81, width, 139, "#0e1b25");
      g.rect(left, 75, width, 139, state === 1 ? "#365466" : light, gold, 3);
      if (state === 1) {
        for (let i = 0; i < 5; i++) {
          const cx = left + (i + 0.5) * width / 5, dx = width * 0.077;
          g.path([[cx, 94], [cx + dx, 145], [cx, 196], [cx - dx, 145]], teal, 2, null, true);
        }
      } else if (width > 58) {
        g.ctx.save();
        g.ctx.translate(cardX, 0);
        g.ctx.scale(width / 240, 1);
        for (let k = 0; k < 3; k++) {
          const cx = -65 + k * 65;
          if (state === 2 && k > 0) g.line(cx - 18, 167, cx + 18, 167, "#786141", 4);
          else label(g, cx, 166, "ZEK"[k], 56, dark);
        }
        g.ctx.restore();
      }
      const cx = 567, cy = 131;
      g.circle(cx, cy, 78, "#172e3a", "#47636e", 3);
      const point = n => [cx + 78 * Math.sin(n * Math.PI / 4), cy - 78 * Math.cos(n * Math.PI / 4)];
      for (let n = 0; n < 8; n++) g.circle(...point(n), 4, n < cue ? light : gold);
      const elapsed = Math.min(a, cue);
      if (elapsed > 0) {
        g.path(Array.from({length: 61}, (_, i) => point(i * elapsed / 60)), teal, 8);
        g.circle(...point(elapsed), 7, light);
      }
      label(g, cx, 131, Math.floor(elapsed) + " adım", 27);
      label(g, cx, 157, "ipucusuz", 19, teal);
      const shades = [teal, gold, blue];
      for (let k = 0; k < 8; k++) {
        const color = shades[k < cue ? 0 : k === cue ? 1 : 2];
        g.line(x(k) + 6, 274, x(k + 1) - 6, 274, "#445b69", 9);
        const amount = g.phase(a, k, k + 1);
        if (amount > 0) g.line(x(k) + 6, 274, x(k) + 6 + amount * 64, 274, color, 9);
      }
      for (let k = 0; k <= 8; k++) label(g, x(k), 313, String(k), 20, k === cue ? gold : light);
      if (now >= 0) g.circle(x(a), 274, 9, "#fff4d7", dark, 2);
      if (state >= 2) {
        label(g, x(cue), 247, "İlk harf", 20, gold);
        g.line(x(cue), 255, x(cue), 286, gold, 3);
      }
      cap(g, ["Kart kapanınca saymaya başla.", "Kart kapalı. Heceyi söyleyebilir misin?",
        "Şimdi yalnız ilk harfi görüyorsun.", "İlk harf " + cue + ". adımda, tam hece " + (cue + 1) + ". adımda."][state]);
    },
    ["Kısa ara", "Uzun ara"],
    [
      "İlk harf 3. adımda, tam hece 4. adımda göründü. İpucunun yardımıyla bulduysan bunu kendiliğinden hatırlamadan ayrı kaydet.",
      "İlk harf 6. adımda, tam hece 7. adımda göründü. İpucusuz aralık iki katına çıktı. Aynı heceyi önceden görmüş olman da yanıtını etkileyebilir.",
    ],
  );
  scenes["bellek-ve-ogrenme"].choices.captions = [
    null,
    [
      "Bu denemede de kart kapandığı anda sayaç başlıyor. Aynı heceyi daha önce gördüysen bunu gözlemine ekle.",
      "İlk harf henüz görünmedi. Kartın kapalı kaldığı süreyi cetvelde izle. Heceyi söyleyebiliyorsan kaçıncı adımda olduğunu not et.",
      "İlk harf bu kez altıncı adımda geliyor. Bir adım sonra hecenin tamamı görünüyor. İki denemede hem bekleyişi hem de heceyle daha önce karşılaşmış olmanın etkisini düşün.",
    ],
  ];
  add(
    "bilinc-kuramlari",
    "Önce ok, ardından maske",
    "Okun görünmesi, kaybolması ve yanıt anı arasındaki süreleri alttaki şeritten izle. Bu canlandırmada zaman yavaş akıyor.",
    [
      ["Uyaran", "Ok görünürken yönünü aklında tut. Alt şeritte ilk bölüm bittiğinde okun yerinde ne göreceksin?"],
      [
        "Maske",
        "Sonraki çizgi deseni okun yerini kaplar. İki başlangıç arasındaki süre ile okun ekranda kalış süresi farklıdır.",
      ],
      ["Rapor", "“Sağa mı sola mı?” sorusu ile “açıkça gördün mü?” sorusu iki farklı yanıt ölçüsüdür."],
    ],
    (g, t) => {
      label(g, 400, 48, t < 0.33 ? "1   ·   Okun yönünü tut" : t < 0.71 ?
        "2   ·   Ok kayboldu" : "3   ·   İki ayrı yanıt ver", 24, light);
      g.rect(208, 78, 384, 216, "#e4d9bd", gold, 2);
      if (t < 0.33) {
        g.path(
          [
            [310, 185],
            [462, 185],
            [424, 148],
            [462, 185],
            [424, 222],
          ],
          dark,
          12,
        );
      } else if (t < 0.71) {
        if (!g.choice)
          for (let i = 0; i < 21; i++) {
            const x = 218 + ((i * 53) % 351),
              y = 88 + ((i * 39) % 173);
            g.path(
              [
                [x, y],
                [x + 13, y + 22],
                [x - 4, y + 26],
              ],
              i % 2 ? dark : "#967d68",
              4,
            );
          }
      } else {
        eye(g, 400, 132, 1.1);
        label(g, 400, 196, "Sağa mı, sola mı?", 25, dark);
        g.line(250, 215, 550, 215, "#a89c80", 2);
        label(g, 400, 258, "Ne kadar net gördün?", 24, dark);
      }
      // Uyaranı sabit tut. Üç ayrı zaman aralığını ekranın dışında göster.
      for (const [a, b, color] of [[0, 0.33, teal], [0.33, 0.71, g.choice ? light : gold], [0.71, 1, blue]]) {
        const x = 112 + 576 * a;
        const span = (b - a) * 576 - 5;
        g.rect(x, 314, span, 14, "#375059");
        g.rect(x, 314, span * g.phase(t, a, b), 14, color);
      }
      g.line(112 + t * 576, 307, 112 + t * 576, 336, light, 4);
      for (const [i, name] of ["Ok", g.choice ? "Boş ekran" : "Maske", "Yanıt"].entries()) {
        label(g, [204, 408, 603][i], 370, name, 22, i === (t < 0.33 ? 0 : t < 0.71 ? 1 : 2) ? gold : "#adc4ce");
      }
    },
  );
  scenes["bilinc-kuramlari"].choices = {
    label: "Oktan sonra",
    options: ["Çizgi maskesi", "Boş ekran"],
    results: [
      "Desenli maskede okun arkasından yeni çizgiler gelir.",
      "Bildirim sorusu iki denemede aynıdır. Maske kaldırıldığında yönü nasıl algıladığını karşılaştır.",
    ],
    captions: [
      null,
      [
        "Sağa dönük ok aynı süreyle gösterilir.",
        "Bu denemede okun ardından desen yerine aynı zemin rengi kalır.",
        "Bildirim sorusu iki denemede aynıdır. Maske kaldırıldığında yönü nasıl algıladığını karşılaştır.",
      ],
    ],
  };
  add(
    "bilissel-psikoloji-ve-terapi",
    "Yazıyı mı okuyorsun, rengini mi?",
    "Harfler belirince mürekkebin rengini sesli söyle. Sonra ekrandaki iki izi karşılaştır. Biri sözcüğün anlamını, öteki rengini taşıyor.",
    [
      [
        "Rengi söyle",
        "Harfler görünür görünmez mürekkebin rengini söyle. İlk aklına gelen yanıtı hatırla.",
      ],
      [
        "İpuçlarını ayır",
        "Solda yazı tek renge dönüyor. Sağda harflerden geriye yalnızca mürekkebin rengi kalıyor. Her iki ipucunu da adlandır.",
      ],
      [
        "Yanıtları karşılaştır",
        "İki yol aynı yanıta mı ulaştı? Öteki koşulu da dene. Bu animasyon yanıt süreni ölçmüyor.",
      ],
    ],
    (g, t) => {
      const color = g.choice ? "#ffad64" : "#8bbcff";
      const reveal = g.phase(t,0.04,0.23), split = g.phase(t,0.27,0.65);
      const x = 400 - 180*split, y = 179 - 60*split;
      const inkX = 400 + 180*split;
      const line = g.phase(t,0.64,0.9);
      if (t < 0.27) label(g,400,67,"Mürekkep hangi renk?",24);
      g.ctx.save();
      g.ctx.beginPath();
      g.ctx.rect(x-123, y-74,246*reveal,100);
      g.ctx.clip();
      label(g,x,y,"MAVİ",76-22*split,split>0.35?light:color);
      g.ctx.restore();
      if (split > 0) {
        g.rect(inkX-85*split,y-42,170*split,42,color);
        if (split > 0.6) {
          label(g,x,52,"Sözcük",21);
          label(g,inkX,52,"Mürekkep",21);
        }
      }
      if (line > 0) {
        for (const [u, col] of [[x,light],[inkX,color]]) {
          const end = u + (400-u)*0.4*line;
          g.line(u,143,end,143+85*line,col,4);
          g.circle(end,143+85*line,8,col);
        }
      }
      if (line === 1) {
        label(g,291,279,"mavi",28,light);
        label(g,510,279,g.choice ? "turuncu" : "mavi",28,color);
        label(g,400,278,g.choice?"≠":"=",32,gold);
      }
      cap(g,t<0.27?"İlk yanıtını aklında tut":t<0.9?"Okuduğun sözcük ile gördüğün rengi ayır":g.choice?"İki farklı yanıt":"İki ipucu, aynı yanıt");
    },
    ["Uyumlu", "Uyumsuz"],
    [
      "“MAVİ” mavi mürekkeple yazılıyor. Sözcüğü okumak ve mürekkebin rengini söylemek aynı yanıtı veriyor.",
      "“MAVİ” turuncu mürekkeple yazılıyor. Renk sorusunun yanıtı turuncu, okunan sözcük ise mavi.",
    ],
  );
  add(
    "davraniscilik-ve-ogrenme-kuramlari",
    "Işık yandığında ödül beklentisi",
    "Işıktan sonra ödülün verildiği ve verilmediği denemeleri aynı cetvelde karşılaştır.",
    [
      ["İpucu", "Beklenti 0,60’tan başlıyor. Ödül gelirse sonuç 1, gelmezse 0. Mavi çizgi ilk beklentinin yerini gösteriyor."],
      ["Sonuç", "Bu turda ödül yoktur. Gerçek sonuç ile beklenti arasındaki fark 0 − 0,60’tır."],
      ["Güncelle", "Öğrenme katsayısı 0,25 ise yeni beklenti 0,60 + 0,25 × (−0,60) = 0,45 olur."],
    ],
    (g, t) => {
      const outcome = g.choice ? 1 : 0;
      const u = g.phase(t, 0.5, 0.88);
      const error = outcome - 0.6;
      const delta = 0.25 * error;
      const value = 0.6 + delta * u;
      const number = v => v.toFixed(2).replace(".", ",");
      const signed = v => (v < 0 ? "−" : "+") + number(Math.abs(v));
      const cx = 116 + 568 * value, origin = 116 + 568 * 0.6;
      const color = g.choice ? teal : red;
      label(g, 219, 51, "Işık", 24);
      label(g, 565, 51, t < 0.4 ? "Kapı" : g.choice ? "Ödül var" : "Ödül yok", 24);
      for (let i = 3; i > 0 && t < .66; i--)
        g.circle(219, 126, 37 + i * (6 + 2 * Math.sin(10*t)), "#f0b86616");
      g.circle(219, 126, 35, t < .66 ? gold : "#435661", light, 2);
      g.rect(508, 78, 114, 98, "#6b5647", gold, 3);
      g.circle(606, 134, 4, gold);
      if (g.choice) {
        const k = g.phase(t, 0.4, 0.53);
        g.rect(511, 81, 108 * k, 92, dark);
        g.circle(565, 133, 18 * k, gold);
      }
      if (t < .4) label(g, 400, 225, "Başlangıç beklentisi   0,60", 24);
      else label(g, 400, 225, "Tahmin hatası    " + outcome + " − 0,60 = " + signed(error), 24, color);
      for (let i = 0; i <= 10; i++) {
        const x = 116 + 56.8 * i;
        g.line(x, 282, x, 298, "#607884", 2);
      }
      g.line(116, 290, 684, 290, "#607884", 4);
      g.line(origin, 271, origin, 310, blue, 3);
      g.line(origin, 290, cx, 290, color, 7);
      g.circle(cx, 290, 10, u ? color : gold);
      label(g, 91, 298, "0");
      label(g, 709, 298, "1");
      label(g, cx, 266, number(value), 24);
      cap(g, t < .5 ? "Beklenti   ·   0 ile 1 arasında" :
        u < 1 ? "Beklenti, hatanın dörtte biri kadar değişiyor" :
        "Yeni beklenti    0,60 " + signed(delta) + " = " + number(value));
    },
  );
  scenes["davraniscilik-ve-ogrenme-kuramlari"].choices = {
    label: "Bu denemenin sonucu",
    options: ["Ödül yok", "Ödül var"],
    results: [
      "Ödülsüz denemede beklenti 0,60’tan 0,45’e iner.",
      "0,25 öğrenme katsayısıyla beklenti 0,60 + 0,25 × 0,40 = 0,70 olur.",
    ],
    captions: [
      null,
      [
        "Başlangıç beklentisi yine 0,60.",
        "Bu kez kapı açılır ve sonuç 1 olur. Tahmin hatası 1 − 0,60 = 0,40’tır.",
        "0,25 öğrenme katsayısıyla beklenti 0,60 + 0,25 × 0,40 = 0,70 olur.",
      ],
    ],
  };
  add(
    "ego-psikolojisi-ve-nesne-iliskileri",
    "Yaklaştıktan sonra nerede kaldı?",
    "Bir çocuk ile bakım verenin hareket sırasını gözlemci gibi kaydet.",
    [
      ["Dönüş", "Saat, bakım veren odaya döndüğü anda başlıyor. Çocuk blokların yanında."],
      ["Yaklaşma", "Beşinci saniyede çocuk bakım verenin yanına varıyor. Şimdi saatin geri kalanını izle."],
      [
        "Son gözlem",
        "Yirminci saniyede çocuk yeniden blokların yanında. Konumun değiştiğini görebilirsin. Çocuğun içinden geçenleri bu kayıttan tek başına öğrenemezsin.",
      ],
    ],
    (g, t) => {
      floor(g);
      g.rect(511, 139, 102, 104, "#45393a", "#ab7766", 3);
      g.circle(599, 195, 4, gold);
      portrait(g, 562, 245, red, 1.6, -1, true);
      const time = Math.min(1, t / 0.98);
      const q = time < 0.25 ? time * 4 : g.choice ? 1 : 1 - g.phase(time, 0.48, 0.98);
      g.path([[143,244],[317,244],[336,285],[124,285]],"#8ba7a1",2,"#295859",true);
      g.line(267, 263, 491, 263, "#6c828a", 3);
      g.line(267, 263, 267 + 224 * Math.min(1, time * 4), 263, teal, 4);
      if (time > 0.48 && !g.choice) g.line(491, 271, 267 + 224 * q, 271, gold, 4);
      g.circle(267 + 224 * q, 267, 7, light, dark);
      label(g, 226, 331, "Bloklar", 20, teal);
      label(g, 548, 331, "Bakım veren", 20, red);
      g.line(172, 80, 628, 80, "#50616b", 3);
      g.line(172, 80, 172 + 456*time, 80, teal, 4);
      for (const seconds of [0, 5, 10, 15, 20]) {
        const tick = 172 + seconds * 22.8;
        label(g, tick, 57, seconds + " sn", 20);
        g.line(tick, 73, tick, 87, light, 2);
      }
      g.circle(172 + 456*time, 80, 8, gold);
      label(g,400,124,"Geçen süre  " + Math.floor(20 * time) + " sn",22,gold);
      portrait(g, 267 + 224 * q, 243, teal, 0.91, time < 0.48 || g.choice ? 1 : -1);
      block(g, 185, 230, 25, gold);
      block(g, 215, 226, 29, blue);
      if (time < 0.25) cap(g, "Çocuk yaklaşıyor");
      else if (g.choice) cap(g, "Çocuk bakım verenin yanında");
      else cap(g, time < 0.48 ? "Çocuk bakım verenin yanında" : time < 0.98 ? "Bloklara doğru ilerliyor" : "Blokların yanında");
    },
  );
  scenes["ego-psikolojisi-ve-nesne-iliskileri"].choices = {
    label: "Gözlemcinin kayda verdiği başlık",
    options: ["Oyuna geri döndü", "Yanında kaldı"],
    results: [
      "Çocuk blokların yanına döndü. Gözlemci buna “oyuna dönüş” dedi. Bloklara dokunduğu bir an gördün mü?",
      "Gözlenen iki dizide yaklaşmayı izleyen davranış değişmiştir. Bu kayıtlar yalnız başına çocuğun gerekçesini açıklamaz.",
    ],
    captions: [
      null,
      [
        "Bakım veren odaya girdiğinde çocuk yine yaklaşır.",
        "Beşinci saniyede çocuk yine bakım verenin yanına varıyor. Bundan sonra konumunun değişip değişmediğini izle.",
        "Gözlenen iki dizide yaklaşmayı izleyen davranış değişmiştir. Bu kayıtlar yalnız başına çocuğun gerekçesini açıklamaz.",
      ],
    ],
  };
  add(
    "evrimsel-psikoloji-ve-karsilastirmali-yontem",
    "Sürü hangi anda başını kaldırıyor?",
    "Sesin ve diğer kuşların ilk hareketinin sırasını bul. Gölge varsa ne zaman geçtiğini de izle.",
    [
      ["Önce", "İlk kuş kısa bir ses çıkarır. Öteki kuşların başları bunun öncesinde aşağıdadır."],
      [
        "Sonra",
        "Öteki kuşların baş hareketinin başlangıcını sesin ilk duyulduğu anla karşılaştır. Sesin önce gelmesi hangi açıklamayla uyumlu?",
      ],
      [
        "Alternatif",
        "Hem sesi hem hareketi bir dış uyaran başlatmış olabilir. İki olayın zaman sırası tek başına nedensellik kurmaz.",
      ],
    ],
    (g, t) => {
      if (g.choice)
        g.path(
          [
            [73 + 510 * t, 95],
            [132 + 510 * t, 116],
            [164 + 510 * t, 95],
            [137 + 510 * t, 133],
          ],
          null,
          0,
          "#8c9ba2",
          true,
        );
      for (let i = 0; i < 6; i++) {
        let x = 130 + i * 105;
        g.line(x - 45, 245, x + 44, 245, "#697d75", 2);
        sprig(
          g,
          x,
          226,
          g.choice
            ? g.phase(t, 0.1 + i * 0.012, 0.34 + i * 0.012)
            : i
              ? g.phase(t, 0.33 + i * 0.03, 0.66 + i * 0.02)
              : g.phase(t, 0.05, 0.34),
          i ? teal : red,
        );
      }
      const call = g.choice ? 0.55 : 0.16, head = g.choice ? 0.112 : 0.36;
      const q = g.phase(t, call, call + 0.3);
      for (let i = 0; i < 3; i++)
        if (q > 0 && q < 1)
          g.circle(165, 187, 8 + i * 6 + q * 14, null, gold, 1.4);
      g.line(126, 307, 676, 307, "#56707a", 3);
      g.line(126, 307, 126 + 550*t, 307, light, 3);
      for (const [instant, title, color] of [[call,"İlk ses",gold],[head,"İlk tepki",teal]]) {
        if (t < instant) continue;
        const mark = 126 + 550 * instant;
        g.circle(mark, 307, 7, color);
        label(g, mark, 289, title, 17, color);
      }
      cap(g, "Ses ve diğer kuşların ilk baş hareketi");
    },
  );
  scenes["evrimsel-psikoloji-ve-karsilastirmali-yontem"].choices = {
    label: "Kayıttaki hareket sırası",
    options: ["Önce kuş sesi", "Önce ortak gölge"],
    results: [
      "Başların sesten sonra kalkması sesin olası bir ipucu olduğunu düşündürür.",
      "Bu sıra, duyulan sesin bütün baş hareketlerini başlattığı yorumuyla uyuşmaz.",
    ],
    captions: [
      null,
      [
        "Yeni kayıtta sürünün üzerinden bir gölge geçiyor.",
        "Kuşların başları ilk kuşun sesinden önce yükselmeye başlıyor.",
        "Bu sıra, duyulan sesin bütün baş hareketlerini başlattığı yorumuyla uyuşmaz.",
      ],
    ],
  };
  add(
    "freud-ve-klasik-psikanaliz",
    "Aynı varış, farklı gecikme",
    "Bir oyuncu üç provada da saat 18.10’da kapıdan giriyor. Üçüncü gün geç kalıp kalmadığını anlamak için başka hangi saati bilmen gerekir?",
    [
      ["İlk prova", "Düşey çizgi prova başlangıcını, hareketli nokta oyuncunun ilerleyişini gösteriyor. Nokta durduğunda iki saat arasındaki farkı oku."],
      ["İkinci prova", "Birinci ve ikinci satırda aynı zaman farkını gördün. Bu tekrar, oyuncunun eleştiriden kaçındığını söylemek için yeterli mi?"],
      ["Üçüncü prova", "Varış noktasının başlangıç çizgisinin hangi yanında kaldığına bak. Üçüncü gün değişen sayıyı bul. Oyuncunun niyeti hakkında hangi bilgi hâlâ eksik?"],
    ],
    (g, t) => {
      const at = minute => 205 + 16 * (minute + 5);
      for (let m = 0; m <= 15; m += 5) {
        label(g, at(m), 66, "18." + String(m).padStart(2, "0"), 21);
        g.line(at(m), 80, at(m), 310, "#374e59", 2);
      }
      for (let i = 0; i < 3; i++) {
        const y = 118 + 86 * i;
        const progress = g.phase(3 * t, i, i + 0.9);
        const start = i === 2 && !g.choice ? 15 : 0;
        const x = at(-5 + 15 * progress);
        const diff = 10 - start;
        const color = diff > 0 ? red : teal;
        label(g, 109, y + 6, (i + 1) + ". prova", 21);
        g.line(at(-5), y, at(17), y, "#586c74", 4);
        for (let k = -5; k <= 17; k++) g.line(at(k), y - 3, at(k), y + 3, "#789197", 2);
        if (i < 2 || progress > 0) g.line(at(start), y - 19, at(start), y + 18, gold, 4);
        else label(g, 664, y + 7, "Başlangıç?", 21, gold);
        if (progress > 0) {
          g.line(at(-5), y, x, y, blue, 4);
          g.circle(x, y, 9, light, dark, 2);
        }
        if (progress === 1) {
          g.rect(Math.min(at(start), x), y + 14, Math.abs(at(start) - x), 12, color + "48");
          for (const a of [at(start), x]) g.line(a, y + 13, a, y + 29, color, 3);
          g.line(at(start), y + 26, x, y + 26, color, 3);
          label(g, 664, y + 7, diff > 0 ? "10 dk geç" : "5 dk erken", 22, color);
        }
      }
      cap(g, t < 2 / 3 ? "Sarı çizgi başlangıcı, nokta varışı gösterir." :
        "Üç gün de aynı kapıdan saat 18.10’da girdi.");
    },
  );
  scenes["freud-ve-klasik-psikanaliz"].choices = {
    label: "Üçüncü prova",
    options: ["Geç başlıyor", "Eski saatte başlıyor"],
    results: [
      "Oyuncu 18.10’da gelip 18.15’teki provaya beş dakika erken yetişti. İlk iki günle farkı açıklamak için başlangıç saatindeki değişim yeterli. Oyuncunun güdüsünü buradan okuyamayız.",
      "Varış saati 18.10, başlangıç 18.00 olarak kaldı. Üç provada da on dakikalık gecikme var. Bunun nedenini tartışmak için saatlerden fazlasına ihtiyacımız var.",
    ],
    captions: [
      null,
      [
        "İlk çizgide başlangıcı ve varışı ayrı ayrı oku. Birini ötekinden çıkarırken hangi sırayı izledin?",
        "İkinci provada da ilk günkü farkı gördün. Ulaşım saatleri ile ilgili başka bir açıklama düşünebilir misin?",
        "Üçüncü provada başlama saati sabit. Geç kalma süresi de aynıysa hangi iki açıklamayı bu çizelgeden ayıramazsın?",
      ],
    ],
  };
  add(
    "gelisim-psikolojisi",
    "Yaş farkını kuşak farkından ayır",
    "Tek tarihte karşılaştırılan iki kuşağın aynı kişileri yıllar sonra izlemekten farkını gör.",
    [
      ["Kesit", "İlk tarihte genç kuşağın puanı 92, kırk yaş grubunun puanı 72’dir. Arada 20 puan vardır."],
      [
        "Aynı kuşak",
        "Bu modelde puanın her yıl 0,4 azaldığını varsay. A kuşağı 40 yaşına geldiğinde puanını B’nin ilk puanıyla karşılaştır.",
      ],
      [
        "Ayrıştır",
        "İki kuşağı da 40 yaşındayken okursan A’da 84, B’de 72 puan görürsün. Dönem etkisini sıfır sayan model, aradaki 12 puanı kuşağa bağlar.",
      ],
    ],
    (g, t) => {
      // Her iki satırda aynı yatay konum aynı yaşı gösterir.
      const change = g.choice ? 4 : 8;
      const elapsed = g.phase(t, 0.14, 0.78);
      const end = g.phase(t, 0.78, 0.90);
      const gap = 20 - change;
      const pointX = age => 150 + (age - 20) * 12.5;
      const middle = pointX(40);
      for (const age of [20, 30, 40, 50, 60]) {
        const x = pointX(age);
        if (age === 40) g.rect(x - 35, 62, 70, 248, "#243946");
        g.line(x, 62, x, 310, age === 40 ? gold : "#344a55", age === 40 ? 2 : 1);
        label(g, x, 45, age + " yaş", age === 40 ? 23 : 19, age === 40 ? gold : light);
      }
      [92, 72].forEach((score, row) => {
        const y = row ? 237 : 126;
        const from = pointX(row ? 40 : 20);
        const now = from + elapsed * 250;
        const color = row ? red : teal;
        label(g, 70, y + 7, row ? "B" : "A", 27, color);
        g.line(137, y, 666, y, "#415665", 3);
        g.line(from, y, now, y, color, 7);
        g.circle(from, y, 9, dark, color, 4);
        if (elapsed > 0.28) label(g, from, y + 43, score + " puan", 20, color);
        g.circle(now, y, 13, color, dark, 3);
        label(g, now, y - 22, Math.round(score - change * elapsed) + " puan", 23);
      });
      if (end) {
        g.line(421, 126, 441, 126, gold, 3);
        g.line(441, 126, 441, 126 + 111 * end, gold, 3);
        if (end === 1) {
          g.line(421, 237, 441, 237, gold, 3);
          label(g, 554, 176, "40 yaşta fark", 18, gold);
          label(g, 554, 200, gap + " puan", 22, gold);
        }
      }
      if (t < 0.14) cap(g, "Aynı yıl ölçülen iki kuşak   ·   92 − 72 = 20 puan");
      else if (end < 1) cap(g, "Geçen süre   " + Math.round(elapsed * 20) + " yıl   ·   Her iki kuşağı da izle");
      else cap(g, "Modelde 20 puan   =   yaş " + change + "   +   kuşak " + gap);
    },
  );
  scenes["gelisim-psikolojisi"].choices = {
    label: "Modeldeki yıllık yaş etkisi",
    options: ["−0,4 puan", "−0,2 puan"],
    results: [
      "Yirmi yıldaki −8 puan yaş etkisi varsayılırsa 20 puanlık kesit farkının 12 puanı kuşak terimine kalır.",
      "40 yaşında A’nın puanı 88, B’nin puanı 72. Dönem etkisini sıfır sayan bu model, başlangıçtaki 20 puanın 4’ünü yaşa, 16’sını kuşağa bağlar.",
    ],
    captions: [
      null,
      [
        "İki kuşağın başlangıç puanları yine 92 ve 72.",
        "Her yıl 0,2 puan kaybedildiğini varsay. A kuşağı 40 yaşına geldiğinde puanını B’nin o yaştaki puanıyla karşılaştır.",
        "40 yaşında A’nın puanı 88, B’nin puanı 72. Dönem etkisini sıfır sayan bu model, başlangıçtaki 20 puanın 4’ünü yaşa, 16’sını kuşağa bağlar.",
      ],
    ],
  };
  add(
    "gestalt-psikolojisi-ve-algi",
    "Altı ışık, kaç grup?",
    "Önce sayılara bakmadan karar ver. Işıklar yer değiştirirken gözün nerede bir ara veriyor?",
    [
      ["İlk bakış", "Üstteki altı ışığı soldan sağa oku. Alttaki küçük işaretler her birinin başlangıç yerini gösteriyor. İki uç sabit."],
      ["Gözün nerede durdu?", "Birbirine en yakın ışıkları aklında eşleştir. Bir sınır çizecek olsan hangi boşluğu seçerdin?"],
      ["Boşlukları ölç", "Sayılar komşu merkezlerin uzaklığını veriyor. Büyük aralıkların yerini ilk gördüğün sınırlarla karşılaştır. Aynı diziyi başka türlü de okuyabilir misin?"],
    ],
    (g, t) => {
      const gaps = g.choice ? [1, 1, 7, 1, 1] : [1, 4, 1, 4, 1];
      const move = (1 - Math.cos(Math.PI * g.phase(t, 0.1, 0.64))) / 2;
      const show = g.phase(t, 0.65, 0.94);
      const unit = 58;
      label(g, 400, 42, t < 0.65 ? "Nerede bir boşluk görüyorsun?" : "Bir uçtan ötekine 11 birim", 24);
      const points = [81];
      for (const gap of gaps) points.push(points.at(-1) + unit * (2.2 + move * (gap - 2.2)));
      g.line(81, 301, 719, 301, "#405a65", 2);
      points.forEach((x, i) => {
        const start = 81 + i * 127.6;
        g.circle(start, 301, 8, dark, blue);
        if (i > 0 && i < 5) {
          const ctx = g.ctx;
          ctx.beginPath();
          ctx.moveTo(start, 286);
          ctx.bezierCurveTo(start, 245, x, 254, x, 210);
          ctx.strokeStyle = "#375361";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        const halo = g.ctx.createRadialGradient(x, 139, 12, x, 139, 44);
        halo.addColorStop(0, "#ffbd623d");
        halo.addColorStop(1, "#ffbd6200");
        g.circle(x, 139, 44, halo);
        g.circle(x, 139, 16, light, gold, 2);
        if (i && show) {
          const left = points[i - 1], mid = (left + x) / 2;
          const color = gaps[i - 1] > 1 ? gold : teal;
          for (const edge of [left, x]) {
            const tip = mid + (edge - mid) * show;
            g.line(tip, 191, mid + (tip - mid) * 0.44, 191, color, 2);
            g.line(tip, 186, tip, 196, color, 2);
          }
          label(g, mid, 199, gaps[i - 1], 22, color);
        }
      });
      label(g, 400, 354, "Başlangıçta beş eşit aralık", 22, blue);
    },
    ["Üç çift", "İki üçlü"],
    [
      "Boşluklar sırayla 1, 4, 1, 4 ve 1 birim. İkinci ve dördüncü boşluk genişledi. Bu iki sınır altı ışığı üç çift hâlinde görmeyi kolaylaştırabilir.",
      "Boşluklar 1, 1, 7, 1 ve 1 birim. Ortada yedi birimlik tek bir açıklık var. Yakınlık iki yanda üçer ışığı birlikte görmeyi kolaylaştırabilir.",
    ],
  );
  scenes["gestalt-psikolojisi-ve-algi"].choices.label = "Işıkların son düzeni";
  add(
    "humanistik-ve-varoluscu-psikoloji",
    "Elif’in eve dönüşü",
    "Elif sonuna kadar kalırsa atölyeden 18.00’de çıkacak. Durağa yürümek beş dakika sürüyor. Aynı akşamı iki sefer saatiyle izle.",
    [
      ["Elif’in sözü", "“Birine ilk akorunu öğretmeyi seviyorum.” Saat 18.00’e kadar derste kalırsa Elif’in önünde hangi yol açık?"],
      ["Yolun süresi", "Elif atölyeden çıkıp durağa yürürken alttaki saati izle. Durağa varmasıyla otobüsün kalkışı arasında kaç dakika var?"],
      ["Kararı açık bırak", "Sefer saatini değiştir. Çizelgeye bakıp Elif’in yetişip yetişemeyeceğini söyleyebilirsin. Kalmak isteyip istemediğini öğrenmek için ona ne sorarsın?"],
    ],
    (g, t) => {
      const m = t * 30, dep = g.choice ? 25 : 5, walk = g.phase(m, 10, 15);
      const time = min => (min < 10 ? "17." : "18.") + String(Math.floor(min + 50) % 60).padStart(2, "0");
      const sky = g.ctx.createLinearGradient(0, 0, 0, 260);
      sky.addColorStop(0, "#102235");
      sky.addColorStop(1, "#915c54");
      g.rect(0, 0, 800, 260, sky);
      g.circle(640, 102 + 80 * t, 36, "#f7c288");
      for (let i = 0; i < 19; i++) {
        const x = i * 44, y = 182 - i * 29 % 73;
        g.rect(x, y, 42, 260 - y, "#263446");
        for (let j = 0; j < 4; j++) if ((i * 7 + j) % 3) g.rect(x + 9 + 16 * (j%2), y + 9 + 17 * (j>>1), 7, 10, "#bd9070");
      }
      g.text(36, 47, "Son sefer   " + time(dep), 25, gold);
      label(g, 666, 47, time(m), 32);
      g.rect(33, 99, 184, 155, "#365468");
      g.rect(24, 88, 202, 14, teal);
      label(g, 125, 136, "Atölye", 24);
      g.rect(50, 154, 62, 61, gold);
      g.rect(77, 153, 6, 64, dark);
      g.rect(135, 154, 58, 100, "#162938");
      g.line(477, 113, 477, 253, light, 6);
      g.rect(419, 82, 116, 45, teal);
      label(g, 477, 113, "Durak", 22, dark);
      g.rect(0, 254, 800, 21, "#52636b");
      g.line(0, 253, 800, 253, "#b7bdba", 3);
      const move = g.phase(m, dep, dep + 4);
      const x = 508 + 320 * move ** 1.5;
      g.rect(x, 165, 190, 76, gold);
      g.rect(x + 12, 176, 28, 65, dark);
      for (let i = 0; i < 4; i++) g.rect(x + 51 + i * 34, 176, 29, 32, dark);
      for (const d of [48, 151]) {
        g.circle(x+d, 241, 13, "#0e1720");
        g.circle(x+d, 241, 6, light);
      }
      const foot = 164 + 274 * walk;
      if (walk) g.line(164, 258, foot, 258, teal, 5);
      const step = 10 * Math.sin(walk * 16 * Math.PI);
      for (const d of [-1,1]) g.line(foot, 228, foot + d * (6 + step), 250, light, 6);
      person(g, foot, 231 - Math.abs(step) / 4, teal, 1.08);
      const tick = min => 70 + min * 22;
      g.line(70, 303, 730, 303, "#6d8390", 4);
      g.line(tick(10), 303, tick(15), 303, teal, 8);
      g.line(tick(dep), 284, tick(dep), 315, gold, 4);
      for (const mark of [dep, 10, 15]) label(g, tick(mark), 339, time(mark), 21, mark === dep ? gold : teal);
      g.circle(tick(m), 303, 8, light, dark);
      cap(g, m < 10 ? "“Birine ilk akorunu öğretmeyi seviyorum.”" : m < 15 ? "Durağa yürüyüş   ·   5 dakika" :
        g.choice ? "Varıştan 10 dakika sonra sefer var." : "Otobüs varıştan 10 dakika önce kalktı.");
    },
    ["Erken son sefer", "Geç son sefer"],
    [
      "Elif 18.05’te durağa varırsa 17.55 otobüsünü on dakika farkla kaçırır. Bu saatler öğretmeye verdiği değeri ölçmez.",
      "Elif 18.05’te durakta olabilir. 18.15 otobüsüne on dakika kalır. Ulaşım mümkün hâle geldi. Elif’in kararı hâlâ açık.",
    ],
  );
  add(
    "iliskisel-psikanaliz-ve-zihinsellestirme",
    "İki kişinin beklediği yanıt",
    "Derya’nın kısa sözünün ardından nelerin duyulduğunu ve nelerin çıkarım olarak kaldığını izle.",
    [
      ["Söz", "Derya “Sonra konuşuruz” der. Bu, gözlemcinin kaydedebildiği ifadedir."],
      ["Aralık", "Arda yanıt vermez. Sessizliğin süresi gözlenebilir, gerekçesi henüz bilinmez."],
      [
        "Beklenti",
        "İki kişinin de ötekinin dönüşünü beklediği bilgisi onların bildirimlerini gerektirir. Davranış ve içsel yorum ayrı kaydedilir.",
      ],
    ],
    (g, t) => {
      for (const [x, name, color] of [[152, "Derya", teal], [648, "Arda", red]]) {
        g.circle(x, 184, 62, color + "17", color, 2);
        portrait(g, x, 224, color, 1.55, x < 400 ? 1 : -1, x < 400);
        label(g, x, 285, name, 24, color);
      }
      label(g, 400, 78, "“Sonra konuşuruz.”", 28);
      const d = g.phase(t, 0.05, 0.5);
      const arc = u => 172 - 49 * Math.sin(Math.PI * u);
      const route = Array.from({length: 41}, (_, i) => [236 + 328 * i / 40, arc(i / 40)]);
      g.path(route, "#415868", 3);
      g.path(route.slice(0, 1 + Math.floor(d * 40)), teal, 4);
      folded(g, 236 + 328 * d, arc(d), 1.1);
      if (g.choice && t > 0.5) {
        const k = g.phase(t, 0.5, 0.95);
        g.path(route.slice(0, 1 + Math.floor(k * 40)).map(([x,y]) => [800-x, 388-y]), red, 4);
        folded(g, 564 - 328 * k, 388 - arc(k), 1.1);
        label(g, 400, 318, "“Saat üçte?”", 25, red);
      } else if (t > 0.5) {
        for (let j = 0; j < 3; j++) {
          const r = Math.sin(Math.PI * g.phase(t, 0.51 + j * 0.12, 0.73 + j * 0.12));
          g.circle(372 + j * 28, 248, 6 + 5 * r, r > 0.1 ? gold : "#8fa5b6");
        }
        label(g, 400, 318, "Henüz yanıt yok", 23);
      }
      cap(g, t <= 0.5 ? "Derya → Arda" : g.choice ? "Arda → Derya" : "Sessizliğin nedenini biliyor muyuz?");
    },
  );
  scenes["iliskisel-psikanaliz-ve-zihinsellestirme"].choices = {
    label: "Arda’nın karşılığı",
    options: ["Sessiz kalıyor", "Saat öneriyor"],
    results: [
      "Arda’nın ne kadar sustuğunu ölçebiliriz. Neden sustuğunu yalnız bu süreye bakarak anlayamayız.",
      "Saat önerisi, geri dönme niyetine ilişkin ek bir davranışsal kanıt sunar.",
    ],
    captions: [
      null,
      [
        "Derya yine daha sonra konuşmayı önerir.",
        "İkinci kişi bu kez bir saat yazar ve karşılık gönderir.",
        "Saat önerisi, geri dönme niyetine ilişkin ek bir davranışsal kanıt sunar.",
      ],
    ],
  };
  add(
    "karar-ve-bilissel-yanliliklar",
    "Daha çok dolu dilim mi, daha büyük ödül mü?",
    "Tek bir çark seçeceksin. Yirmi eşit dilimden her biri aynı olasılıkla gelir. Renkli dilim ödülü, boş dilim sıfırı getirir.",
    [
      ["Birini seç", "Her iki çarkı da incele. Tek çevirmede hangisini seçerdin? Kendine bir gerekçe söyle, sonra hesabı izle."],
      ["Dilimleri aç", "Aynı dilimleri düz bir sıraya açıyoruz. Her beş dilim olasılığın dörtte biri. Ödülün kesin olduğu bir sıra var mı?"],
      ["Ortalamayı oku", "Renkli payla ödülü çarp. Karşındaki sayı çok sayıda çevirmede beklediğin ortalama. Tek çevirmede hangi puanları gerçekten alabilirsin?"],
    ],
    (g, t) => {
      const f = (1 - Math.cos(Math.PI * g.phase(t, 0.29, 0.68))) / 2;
      const reveal = g.phase(t, 0.69, 1);
      for (const k of [0, 1]) {
        const x = k ? 592 : 208, c = k ? teal : gold, reward = k ? 3000 : 4000;
        const count = (k ? 20 : 16) / (g.choice ? 4 : 1);
        label(g, x, 39, (k ? "3.000" : "4.000") + " puan", 25, c);
        for (let j = 0; j < 20; j++) {
          const sector = (u, outer) => {
            // Çemberi alt noktadan aç. Eğrilik azalırken dilimler sıralarını korur.
            const bend = 1 - f;
            const arc = (j + u - 10) * Math.PI / 10;
            const spread = f * (Math.floor(j / 5) - 1.5) * 4;
            const a = arc * bend;
            const radius = 81 * bend + 160 / Math.PI * f;
            const height = (outer ? 1 : -1) * (23 + 3 * f);
            const half = Math.sin(a / 2);
            return [
              x + spread + radius * (bend ? Math.sin(a) / bend : arc) + height * Math.sin(a),
              96 + 64 * f - 50 * Math.sin(Math.PI * f) + (bend ? 2 * radius * half * half / bend : 0) - height * Math.cos(a),
            ];
          };
          const arc = [0.06, 0.3, 0.5, 0.7, 0.94];
          const cell = [...arc.map(u => sector(u, true)), ...arc.reverse().map(u => sector(u, false))];
          const hit = j < count;
          g.path(cell, hit ? c : "#76909b", 1, hit ? c : dark, true);
          if (hit && t < 0.29 && j === Math.floor(t * 20 / 0.29)) {
            g.line(...sector(0.5, false), ...sector(0.5, true), light, 4);
          }
        }
        if (f === 0) label(g, x, 186, "%" + 5 * count, 27, light);
        if (f === 1) {
          label(g, x, 100, count + " / 20    ·    %" + 5 * count, 23);
          // Eşit aralıklı işaretlerin her biri bin puan. Kısa çubukları da aynı eksende oku.
          g.line(x - 166, 234, x + 166, 234, "#405a65", 7);
          for (let step = 0; step <= 4; step++) {
            const tick = x - 166 + step * 83;
            g.line(tick, 224, tick, 244, "#c0d2dc", 2);
            if (!(step % 2)) label(g, tick, 270, step ? step + ".000" : "0", 18);
          }
          const end = x - 166 + 332 * (count / 20) * (reward / 4000) * reveal;
          g.line(x - 166, 234, end, 234, c, 7);
          if (reveal) g.circle(end, 234, 7, c, dark);
        }
        label(g, x, 322, reveal ? "Ortalama   " + (reward * count / 20).toLocaleString("tr-TR") : (20 - count) + " boş dilim", 23, c);
      }
      cap(g, reveal ? "Ödül × kazanma olasılığı" : "İki çarktan birini seç");
    },
    ["İlk olasılıklar", "Dörtte bir olasılık"],
    [
      "Solda 16, sağda 20 dilim ödül veriyor. Sağ çark 3.000 puanı garanti ediyor. Soldaki çarkın ortalaması 3.200 puan ama dört dilimi boş.",
      "Solda 4, sağda 5 dilim ödül veriyor. İki çarkta da boş dilim var. Ortalamalar 800 ve 750 puana indi. Soldaki ortalama hâlâ daha yüksek.",
    ],
  );
  scenes["karar-ve-bilissel-yanliliklar"].choices.label = "Kazanma şansı";
  add(
    "kisilik-kuramlari",
    "Aynı kişi, iki sunum ortamı",
    "Aynı öğrenciyi tanıdığı ve yeni katıldığı bir grupta gözle.",
    [
      ["Sözü aldı", "Öğrenci bir sunuma katılıyor. Sunumu dört eşit zaman aralığına böldük. Öğrenci konuşurken şeritte bir işaret beliriyor."],
      ["Süreyi izle", "İşaretler konuşulan süreyi gösteriyor. İki grupta da aynı uzunlukta bir zaman dilimini izliyoruz."],
      ["Yorumla", "Öğrencinin ne kadar konuştuğunu ölçebilirsin. Kişiliği hakkında yorum yapmadan önce başka ortamlardaki davranışlarını da görmen gerekmez mi?"],
    ],
    (g, t) => {
      floor(g);
      const duration = g.choice ? 1 : 4;
      const speaking = t * 4 < duration;
      person(g, 197, 245, teal, 1.6);
      for (let i = 0; i < 4; i++) {
        person(g, 405 + i * 69, 249, i % 2 ? red : blue, 0.92);
        const x = 176 + 119 * i;
        const active = i < duration;
        const progress = g.phase(4 * t, i, i + 1);
        g.rect(x, 82, 111, 46, "#354c57");
        g.rect(x, 82, 111 * progress, 46, active ? teal : "#5b707c");
        if (active && progress > 0.5)
          for (let j = 0; j < 7; j++) {
            const h = [4, 9, 5, 15, 8, 10, 4][j];
            g.line(x + 34 + j * 7, 105 - h, x + 34 + j * 7, 105 + h, dark, 4);
          }
      }
      if (speaking) {
        const r = 2 * Math.PI * t;
        for (let i = 0; i < 3; i++)
          g.circle(257 + i * 28, 183, 7 + 5 * Math.sin(6 * r + i), teal);
      }
      g.line(176 + 468 * t, 73, 176 + 468 * t, 137, gold, 4);
      cap(g, g.choice ? "Yeni grup  •  4 eşit aralık" : "Tanıdık sınıf  •  4 eşit aralık");
    },
    ["Tanıdık sınıf", "Yeni grup"],
    [
      "Tanıdık sınıfta öğrencinin yanında dört konuşma işareti beliriyor. Öykü bu ortamda daha uzun söz aldığını gösteriyor.",
      "Yeni grupta aynı öğrencinin yanında tek konuşma işareti var. Söz alma süresi bağlamla birlikte değişiyor.",
    ],
  );
  add(
    "kulturel-ve-elestirel-psikoloji",
    "Aynı işaretle yeni bir yol",
    "Öğrencinin hangi yoldan gideceğini, elindeki ipucunu dikkate alarak tahmin et.",
    [
      ["Yalnız deneme", "Sol kenardaki beyaz noktadan başlayıp ilerleyen izi takip et. Engel ile hedefin konumlarını aklında tut."],
      ["İpucu", "İlk denemede işaret yok. İkinci denemede arkadaşı üst köşeyi gösteriyor. Öğrencinin nerede yön değiştirdiğine bak."],
      ["Rotayı değerlendir", "Hangi yol hedefe varıyor? Sonucun değişmesini yorumlarken öğrenciye sunulan ipucunu da hesaba kat."],
    ],
    (g, t) => {
      for (let i = 0; i < 6; i++) g.line(200 + i * 80, 80, 200 + i * 80, 284, "#3d5864", 2);
      for (let j = 0; j < 4; j++) g.line(200, 87 + j * 65, 600, 87 + j * 65, "#3d5864", 2);
      g.rect(363, 143, 55, 77, "#987864");
      let pts = g.choice
        ? [
            [200, 217],
            [280, 217],
            [280, 87],
            [520, 87],
            [520, 217],
            [600, 217],
          ]
        : [
            [200, 217],
            [280, 217],
            [362, 217],
          ];
      let u = t === 1 ? pts.length - 1.00001 : t * (pts.length - 1),
        i = Math.floor(u),
        f = u - i,
        a = pts[i],
        b = pts[i + 1];
      const tip = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      g.path([...pts.slice(0, i + 1), tip], g.choice ? teal : red, 7);
      g.circle(200, 217, 6, light);
      g.circle(...tip, 9, light, dark, 2);
      label(g, 149, 223, "Başla", 19);
      label(g, 659, 223, "Hedef", 19);
      if (!g.choice && t > 0.85) {
        g.line(350, 205, 374, 229, gold, 4);
        g.line(350, 229, 374, 205, gold, 4);
      }
      g.circle(600, 217, 11, null, gold, 3);
      if (g.choice) {
        g.circle(280, 87, 8, gold);
        label(g, 280, 54, "İpucu", 18, gold);
      }
      cap(g, "Aynı ızgara  •  aynı hedef");
    },
    ["İlk deneme", "Arkadaşın işareti"],
    [
      "Öğrencinin ilk izi ızgaranın ortasındaki engelde son buluyor. Bu yol hedefe varmıyor.",
      "Üstteki işaret eklenince iz engelin çevresinden dolaşıp hedefe ulaşıyor. Izgara ve varış noktası aynı.",
    ],
  );
  add(
    "lacan-fromm-ve-horney",
    "Karttaki unvan ve kulübün kuralı",
    "Mina’nın ilk kez öneri vermesini üyelik kartının iki ayrı işleviyle oku.",
    [
      [
        "Ad",
        "Mina’nın kartında “Üye” yazıyor. Kulüp bu unvanı taşıyanların öneri vermesine izin veriyor.",
      ],
      ["Yetki", "Fişi teslim noktasına kadar izle. Mina’nın fişi kutuya hangi kartla ulaşabiliyor?"],
      [
        "Soru",
        "Fişin kutuya ulaşıp ulaşmadığını gözlemleyebilirsin. Mina’nın benimsendiğini hissedip hissetmediğini öğrenmek için kendi anlatımına da ihtiyaç var.",
      ],
    ],
    (g, t) => {
      portrait(g, 200, 258, teal, 1.5, 1, true);
      g.path(
        [
          [192, 198],
          [204, 217],
          [212, 198],
        ],
        gold,
        2,
      );
      g.rect(139, 216, 122, 38, light);
      label(g, 200, 242, g.choice ? "Ziyaretçi" : "Üye", 21, dark);
      label(g, 201, 122, "Mina", 22, teal);
      label(g, 536, 91, "Kural · Yalnız üyeler", 23, light);
      g.rect(459, 187, 139, 76, "#99725a", gold, 3);
      g.line(480, 196, 576, 196, dark, 5);
      label(g, 528, 238, "Öneriler", 20);
      const d = g.phase(t, 0.15, 0.88);
      const distance = Math.min(g.choice ? 112 : 272, 272 * d);
      folded(g, 253 + distance, 173 + distance * 22/272 - 30 * Math.sin(distance * Math.PI/272), 0.83);
      const gate = g.choice ? 0 : g.phase(t,0.32,0.48);
      g.line(397, 215, 397 + 66 * Math.sin(gate * Math.PI/2), 215 - 110 * Math.cos(gate * Math.PI/2), gate ? teal : red, 5);
      g.circle(397, 215, 8, light, dark);
      g.line(260, 300, 531, 300, "#485f70", 4);
      g.line(260, 300, 260 + distance, 300, gate || t < 0.42 ? teal : red, 5);
      g.circle(260 + distance, 300, 7, gold);
      if (t < 0.42) cap(g, "Karttaki unvanı kuralla karşılaştır");
      else if (g.choice) cap(g, "Ziyaretçi kartı · fiş kutunun dışında");
      else cap(g, "Üyelik kartı  •  öneri kutusu");
    },
  );
  scenes["lacan-fromm-ve-horney"].choices = {
    label: "Kulüp kartı",
    options: ["Üye", "Ziyaretçi"],
    results: [
      "Üye kartıyla öneri kutusuna fiş bırakılabilir.",
      "Unvan değiştiğinde aynı öneri, kurumun kuralı yüzünden kutuya ulaşamıyor.",
    ],
    captions: [
      null,
      [
        "Kartta bu kez “Ziyaretçi” yazıyor.",
        "Kulübün yalnızca üyelere açık kutusu fişi kabul etmiyor.",
        "Unvan değiştiğinde aynı öneri, kurumun kuralı yüzünden kutuya ulaşamıyor.",
      ],
    ],
  };
  add(
    "motivasyon-ve-duygu-kuramlari",
    "Göreve devam edenler",
    "Her grupta yirmi kişi var. İlk görevden sonra kaç kişinin çalışmaya devam ettiğini say.",
    [
      ["Başlangıç", "Her grupta yirmi katılımcı var. Bir grubun görev seçmesine izin veriliyor."],
      ["Devam", "Sırayla beliren işaretlere bak. Turkuaz çizgi, o kişinin görevi sürdürdüğünü gösteriyor. Hangi grupta sayım daha erken durdu?"],
      [
        "Fark",
        "%60 ile %35 arasındaki fark 25 yüzde puanıdır. Bu tek örnek kişinin neden devam ettiğini açıklamaz.",
      ],
    ],
    (g, t) => {
      const counts = [12, g.choice ? 12 : 7];
      const finished = t >= 0.80;
      g.line(400, 64, 400, 298, "#39515b", 2);
      counts.forEach((n, group) => {
        const x = 215 + 370 * group;
        label(g, x, 52, group ? "Görev atandı" : "Seçme hakkı", 24);
        let kept = 0;
        for (let j = 0; j < 20; j++) {
          const q = g.phase(t, 0.14 + j * 0.028, 0.26 + j * 0.028);
          const stayed = j < n;
          const cx = x + (j % 5 - 2) * 57;
          const y = 111 + Math.floor(j / 5) * 47;
          const shift = (stayed ? -6 : 6) * q;
          g.ctx.save();
          g.ctx.globalAlpha = stayed ? 1 : 1 - 0.68 * q;
          person(g, cx, y + shift, q < 0.5 ? "#8395a1" : stayed ? teal : "#53636c", .6);
          g.ctx.restore();
          if (q >= .5 && stayed) {
            kept++;
            g.line(cx - 10, y + 1, cx + 10, y + 1, teal, 3);
          }
        }
        label(g, x, 318, t < .14 ? "20 kişi" : kept + " / 20" + (finished ? "   ·   %" + (5 * n) : ""), 25, finished ? teal : light);
      });
      if (!finished) cap(g, t < .14 ? "İki grupta da 20 kişi var" : "Altı çizilen kişiler çalışmaya devam etti");
      else cap(g, "Devam oranları arasındaki fark   " + 5 * (counts[0] - counts[1]) + " yüzde puan");
    },
  );
  scenes["motivasyon-ve-duygu-kuramlari"].choices = {
    label: "İkinci grubun gözlenen kaydı",
    options: ["7 kişi sürdürdü", "12 kişi sürdürdü"],
    results: [
      "Seçme hakkı verilen grubun devam oranı bu örnekte 25 yüzde puan daha yüksektir.",
      "İki grupta da 12/20 = %60 devam var. Bu örnekte oran farkı sıfırdır.",
    ],
    captions: [
      null,
      [
        "İki grubun da yirmi üyesi var.",
        "Her kişinin altına bak. Çalışmayı sürdürenlerin altında turkuaz bir çizgi beliriyor. İki gruptaki çizgileri say.",
        "İki grupta da 12/20 = %60 devam var. Bu örnekte oran farkı sıfırdır.",
      ],
    ],
  };
  add(
    "psikanalizden-ayrilanlar",
    "Tek rol mü, ortak sahne mi?",
    "Deniz’in provalardaki konumunu sahne yerleşimiyle birlikte oku.",
    [
      ["Duyuru", "Deniz turkuaz renkte. Işığın içindeki ilk konumunu ve diğer oyuncularla arasındaki uzaklığı aklında tut."],
      ["Öneri", "Grup ortak bir sahne öneriyor. Sadece Deniz’in adımına bakarsan diğer iki oyuncunun verdiği karşılığı kaçırabilirsin."],
      [
        "Soru",
        "Üç oyuncu arasındaki mesafeyi gözle. Bu, birlikte hareket ettiklerine kanıt olabilir. Deniz’in gruba ait hissettiğini söylemek için kendisine ne sorardın?",
      ],
    ],
    (g, t) => {
      g.rect(85, 230, 630, 49, "#79594c");
      for (let k = 0; k < 6; k++) g.line(89 + k * 114, 234, 99 + k * 114, 278, "#95745e", 2);
      const deniz = 195 + (g.choice ? 202 : 129) * t;
      const partner = 455 + (g.choice ? 73 : -24) * t;
      g.path([[346, 48], [410, 48], [deniz + 68, 229], [deniz - 68, 229]], null, 0, "#f4d78c22", true);
      label(g, deniz, 118, "Deniz", 22, teal);
      const third = 574 + (g.choice ? 76 : -65) * t;
      for (const [start, x, col] of [[195,deniz,teal],[455,partner,red],[574,third,blue]]) {
        g.line(start, 266, x, 266, col, 4);
        g.circle(start, 266, 6, dark, col);
        g.circle(x, 266, 6, col);
        if (Math.abs(x - start) > 14) {
          const back = x - Math.sign(x - start) * 11;
          g.path([[back, 258], [x,266], [back,274]], col, 3);
        }
      }
      // Sahne genişliğini sabit tutup ilk yerleşim ile son yerleşimi iki cetvelde göster.
      for (const [y, left, right, color, text] of [[303,195,574,"#8096a1","Başta"],[329,deniz,third,gold,"Şimdi"]]) {
        label(g, 124, y + 5, text, 19, light);
        g.line(left,y,right,y,color,4);
        for (const x of [left,right]) g.line(x,y-6,x,y+6,color,3);
      }
      portrait(g, deniz, 229, teal, 1.32, 1);
      portrait(g, partner, 229, red, 1.25, g.choice ? 1 : -1, true);
      portrait(g, third, 229, blue, 1.25, g.choice ? 1 : -1);
      g.path(
        [
          [80, 48],
          [207, 48],
          [164, 107],
          [127, 118],
          [101, 183],
          [80, 165],
        ],
        null,
        0,
        "#915c53",
        true,
      );
      g.path(
        [
          [720, 48],
          [593, 48],
          [636, 107],
          [674, 118],
          [699, 183],
          [720, 165],
        ],
        null,
        0,
        "#915c53",
        true,
      );
      if (g.choice) cap(g, "Liste okundu → tek kişilik prova");
      else cap(g, "Liste okundu  →  ortak prova önerildi");
    },
  );
  scenes["psikanalizden-ayrilanlar"].choices = {
    label: "Grubun önerisi",
    options: ["Ortak prova", "Tek kişilik prova"],
    results: [
      "Ortak sahne önerisinde oyuncular birbirlerine yaklaşır.",
      "Deniz ortaya, diğer iki oyuncu kenara ilerliyor. Rolü kimin seçtiği bu kayıtta görünmüyor.",
    ],
    captions: [
      null,
      [
        "Işığın altındaki turkuaz oyuncu Deniz. Diğer iki oyuncunun başlangıç yerlerini de aklında tut.",
        "İkinci örnekte oyuncu tek kişilik bir sahneyi deniyor, öteki oyuncular kenarda izliyor.",
        "Deniz ortaya ilerlerken arkadaşlarının izleri sağ kenara yöneliyor. Tek başına oynadığını görebilirsin. Rolü kimin seçtiğini bu hareketten çıkarabilir misin?",
      ],
    ],
  };
  add(
    "psikiyatri-tarihi-ve-tani-sistemleri",
    "İki değerlendirici aynı kaydı nasıl kodluyor?",
    "Dört kurgusal fişi yan yana koy. Her fişe iki ayrı değerlendirme geliyor. Önce kodların aynı olup olmadığını kontrol et.",
    [
      [
        "İki ayrı kayıt",
        "A ve B aynı fiş için birbirinden bağımsız olarak “var” ya da “yok” kodunu seçiyor. Aynı satırdaki işaretleri fişler arasında izleyebilirsin.",
      ],
      [
        "Eşleşmeyi say",
        "Her iki değerlendiricinin de “yok” dediği fiş de bir uyuşmadır. Her fişteki iki kodu karşılaştır.",
      ],
      [
        "Ne ölçtük?",
        "Dört fişin ikisinde kodlar aynı. Bu fişlerde hangi kodun gerçeğe uyduğunu belirleyecek bağımsız bir bilgi var mı?",
      ],
    ],
    (g, t) => {
      const first = [1,1,0,0], second = g.choice ? first : [1,0,0,1];
      let same=0, read=0;
      label(g,400,50,"A ve B aynı kodu mu yazdı?",24);
      first.forEach((v,i) => {
        const x=102 + 162*i;
        const start=0.205*i;
        g.rect(x+5,86,120,167,"#594837");
        g.rect(x,81,120,167,"#f2dfbf",gold,1.5);
        g.line(x+12,126,x+108,126,"#bb9169",1.5);
        label(g,x+60,113,"Fiş "+(i+1),21,dark);
        [v,second[i]].forEach((bit,k)=>{
          const u=g.phase(t,start+0.09*k,start+0.144+0.09*k);
          if(!u) return;
          const y=150+54*k;
          const X=x+60+(k?1:-1)*78*(1-u);
          g.ctx.save();
          g.ctx.globalAlpha=u;
          g.rect(X-49,y-14,98,37,bit?"#844438":"#245558");
          label(g,X,y+12,(k?"B  ":"A  ")+(bit?"var":"yok"),19,light);
          g.ctx.restore();
        });
        const match = v===second[i], q=g.phase(t,start+0.24,start+0.36);
        if(q>0) {
          g.line(x+60,248,x+60,248+29*q,match?teal:red,3);
          const cy = 248 + 29 * q;
          g.circle(x+60,cy,14,match?teal:red, dark);
          if (match) g.path([[x+53, cy],[x+58, cy+5],[x+67, cy-6]], dark, 3);
          else for (const side of [-1,1]) g.line(x+54,cy+6*side,x+66,cy-6*side,dark,3);
        }
        if (q===1) {
          read++;
          if(match) same++;
          label(g,x+60,318,match?"Aynı":"Farklı",22,match?teal:red);
        }
      });
      cap(g,read === 4 ? "Uyum   " + same + " / 4   ·   %" + (25 * same) + "      Asıl fişleri gördün mü?" :
        read ? "Karşılaştırılan fiş  "+read+"     ·     Uyuşma  "+same+"     ·     Ayrışma  "+(read-same) : "Bir fiş için iki kodu da bekle");
    },
  );
  scenes["psikiyatri-tarihi-ve-tani-sistemleri"].choices = {
    label: "İkinci kodlama dizisi",
    options: ["İki uyuşma", "Dört uyuşma"],
    results: [
      "Dört temsili kaydın ikisi aynı biçimde kodlanmıştır.",
      "Dört fişin dördünde de kodlar aynı. Ortak bir hatayı görebilmek için fişlerin dışında hangi bilgiye ihtiyaç var?",
    ],
    captions: [
      null,
      [
        "A’nın dört fişe verdiği kodlar ilk koşuldakiyle aynı.",
        "B’nin kodlarını her fişte A’nınkiyle karşılaştır. İki “yok” kodu da bir eşleşme oluşturuyor.",
        "Dört fişte dört uyuşma vardır. Tam uyum, kodların doğru bir dış ölçütü yakaladığını tek başına göstermez.",
      ],
    ],
  };
  add(
    "psikoloji-ekolleri-dizini",
    "İki kişinin konuşmasına üçüncü kişi katılınca",
    "Üç kişinin konuşma sırasını izle. Her hareketli baloncuk birinin kime seslendiğini, geride kalan çizgiler de konuşan çiftleri gösteriyor.",
    [
      [
        "İlk bağlantı",
        "A, B’ye bir soru soruyor. B karşılık verdiğinde konuşma yönü değişir ama aynı iki kişi konuşur. Bu yüzden yeni bağlantı eklenmez.",
      ],
      [
        "Yeni konuşmacı",
        "C önce A’ya sesleniyor. C’nin bir sonraki sözünü kime yönelttiğini izle.",
      ],
      [
        "Üçgeni yorumla",
        "Üç kenar da tamamlanıyor. Bu şekil kimlerin konuştuğunu gösteriyor. İlişkileri anlamak için kayıtta başka ne arardın?",
      ],
    ],
    (g, t) => {
      const pts=[[198,262],[602,262],[400,100]];
      const turns=[[0,1],[1,0],[2,0],[2,g.choice?0:1]];
      const edges=new Set();
      let message="";
      turns.forEach(([from,to],i)=>{
        const q=g.phase(t,i/4,(i+1)/4);
        if(!q) return;
        const [x,y]=pts[from],[X,Y]=pts[to];
        const color=from===2?red:teal;
        const u=x+(X-x)*q,v=y+(Y-y)*q;
        g.line(x,y,u,v,color,4);
        message="ABC"[from]+" → "+"ABC"[to];
        if(q===1) edges.add([from,to].sort().join(""));
        else {
          const h=v-65*Math.sin(q*Math.PI);
          g.path([[u-8,h+13],[u-7,h+25],[u+5,h+13]],null,0,light,true);
          g.rect(u-25,h-13,50,27,light);
          for(let j=-1;j<=1;j++)g.circle(u+12*j,h,3.5,dark);
        }
      });
      pts.forEach(([x,y],i)=>{
        if(i===2 && t<0.44)return;
        const scale=i===2 ? g.phase(t,0.44,0.5) : 1;
        person(g,x,y,i===2?red:teal,1.13*scale);
        if(scale===1) label(g,i===2?x+54:x,i===2?y-26:y+34,"ABC"[i],24);
      });
      cap(g,(message||"İlk söz A’da")+"      ·      Kurulan bağlantı  "+edges.size);
    },
  );
  scenes["psikoloji-ekolleri-dizini"].choices = {
    label: "Üçüncü kişinin bağlantısı",
    options: ["İkisiyle de konuşuyor", "Yalnız biriyle konuşuyor"],
    results: [
      "Üç kişi arasında üç ayrı konuşma bağlantısı görünür.",
      "C yalnızca A’ya sesleniyor. Konuşan üç kişi var. Kayıttaki farklı konuşma bağlantılarının sayısı ise iki.",
    ],
    captions: [
      null,
      [
        "A ile B’nin konuşması ilk koşuldaki gibi başlıyor.",
        "C iki kez söz alıyor. İkinci baloncuğun yönünü ilk baloncuğunkiyle karşılaştır.",
        "Üç kişi yine oradadır ama gözlem kaydında iki ayrı bağlantı vardır.",
      ],
    ],
  };
  add(
    "psikoloji-ekolleri-ve-tarihi",
    "Üç sesin arasında ne var?",
    "Do, mi, sol. Üç notayı da değiştirince mi, yalnızca ortadakini değiştirince mi ilk ezginin izini daha kolay bulursun?",
    [
      ["Basamakları say", "Her yatay çizgi bir yarım seslik adımı gösterir. İlk iki nokta arasında kaç adım, son ikisi arasında kaç adım var?"],
      ["İlk izi sakla", "Kesikli çizgi başlangıçtaki ezgiyi gösteriyor. Yeni dizide hangi noktalar ondan uzaklaşıyor? İki çizginin eğimlerini karşılaştır."],
      ["Tanımayı sına", "Yeni aralıkları alttaki ilk çiftle karşılaştır. Dinleyici bu iki diziyi aynı ezgi sayar mı? Bunu anlamak için hangi yanıtı kaydetmelisin?"],
    ],
    (g, t) => {
      const a = [0, 4, 7], b = g.choice ? [0, 5, 7] : [2, 6, 9];
      const p = g.phase(t, 0.33, 0.66), u = p * p * (3 - 2 * p);
      const notes = a.map((v, i) => v + u * (b[i] - v));
      const x = i => 146 + i * 254, y = n => 277 - 21 * n;
      const names = ["Do", "", "Re", "", "Mi", "Fa", "Fa♯", "Sol", "", "La"];
      const target = t >= 0.66;
      label(g, 400, 40, g.choice ? "Orta ses bir basamak yukarı" : "Üç ses de iki basamak yukarı", 25);
      for (let j = 0; j <= 9; j++) g.line(75, y(j), 725, y(j), "#394f60", 1.5);
      if (p > 0) {
        g.ctx.save();
        g.ctx.setLineDash([7, 7]);
        g.path(a.map((v,i) => [x(i), y(v)]), "#8b9cab", 3);
        g.ctx.restore();
        a.forEach((v, i) => g.circle(x(i), y(v), 10, dark, "#8b9cab"));
      }
      const k = target ? g.phase(t, 0.66, 1) : g.phase(t, 0, 0.33);
      g.path(notes.map((v, i) => [x(i), y(v)]), teal, 4);
      for (let i = 0; i < 2; i++) {
        const from = notes[i], to = notes[i+1];
        const xx = x(i) + 165, f = Math.min(1, Math.max(0, 2*k-i));
        g.line(xx, y(from), xx, y(to), "#577788", 3);
        g.line(xx, y(from), xx, y(from + (to-from) * f), gold, 5);
        if (p === 0 || target) {
          for (let j = 0; j <= Math.round(to-from); j++) {
            g.line(xx-6, y(from+j), xx+6, y(from+j), j <= f*(to-from) ? gold : light, 2);
          }
          label(g, xx+29, y((from+to)/2)+8, "+" + Math.round(to-from), 23, gold);
        }
      }
      notes.forEach((v, i) => {
        g.circle(x(i), y(v), 11, teal, dark);
        if (p === 0 || target || a[i] === b[i]) label(g, x(i), y(v)-20, names[Math.round(v)], 23);
      });
      const seg = Math.min(1, Math.floor(k*2)), q = k*2-seg;
      g.circle(x(seg+q), y(notes[seg]+q*(notes[seg+1]-notes[seg])), 7, gold);
      label(g, 400, 333, "İlk aralıklar    4 + 3 yarım ses", 22, light);
      label(g, 400, 375, target ? "Yeni aralıklar    " + (g.choice ? "5 + 2" : "4 + 3") + " yarım ses" : "Yeni aralıklar    ? + ?", 23, gold);
    },
    ["Ezginin tamamı", "Yalnız orta nota"],
    [
      "Re, fa diyez ve la, ilk üç notanın her birinden iki yarım ses yukarıda. Önce dört, sonra üç adım çıkıyorsun. Aralıklar korundu.",
      "Do ile sol yerinde kaldı. Mi yerine fa gelince ilk aralık beş adıma çıktı, ikincisi ikiye indi. Dıştaki sesler hâlâ yedi adım uzakta.",
    ],
  );
  add(
    "psikometri-ve-olcme",
    "Bir puanın iki cetveli",
    "Ham puan cetveli ile standart puan cetvelini ortak bir işarette hizala.",
    [
      ["Norm", "Üst cetvelde grubun ortalaması 30,07. Her çentik 5,93 ham puan, yani bir standart sapma uzakta. Alt cetvelde aynı uzaklığın karşılığı 10 T puanı."],
      ["Uzaklık", "39 puan ortalamadan 8,93 puan yukarıdadır. Bu yaklaşık 1,51 standart sapmadır."],
      [
        "Dönüşüm",
        "T = 50 + 10z ile T puanı yaklaşık 65,1 olur. Ölçümün kendisi aynı, kullandığın ölçek farklıdır.",
      ],
    ],
    (g, t) => {
      const x0 = 400,
        w = 135;
      g.rect(x0-w, 108, 2*w, 152, "#84c0f019");
      g.line(x0, 108, x0, 260, "#7898a8", 2);
      for (let i = 0; i < 2; i++) {
        const y = 128 + i * 115;
        rail(g, 130, y, 540, 4);
        for (let j = -2; j <= 2; j++)
          label(
            g,
            x0 + w * j,
            y + 34,
            i ? String(50 + j * 10) : (30.07 + j * 5.93).toFixed(2).replace(".", ","),
            19,
          );
      }
      const z = ((g.choice ? 24.14 : 39) - 30.07) / 5.93;
      const x = x0 + w * z * t;
      g.line(x0, 128, x, 128, teal, 6);
      g.line(x0, 243, x, 243, teal, 6);
      g.line(x, 94, x, 139, gold, 3);
      for (const y of [128, 243]) g.circle(x, y, 7, gold, dark);
      g.line(x, 174, x, 228, gold, 3);
      g.path([[x-6, 221], [x, 229], [x+6, 221]], gold, 3);
      g.line(x, 285, x, 295, gold, 3);
      const tr = (v, d) => v.toFixed(d).replace(".", ",");
      label(g, x, 79, "Ham  " + tr(30.07 + 5.93 * z * t, 2), 21, gold);
      label(g, x, 320, "T  " + tr(50 + 10 * z * t, 1), 21, gold);
      label(g, g.choice ? 515 : 282, 207, "z = " + tr(z * t, 2), 23);
      cap(g, "Bir aralık   ·   5,93 ham puan   ↔   10 T puanı");
    },
  );
  scenes["psikometri-ve-olcme"].choices = {
    label: "Aynı gruptaki ham puan",
    options: ["39 puan", "24,14 puan"],
    results: [
      "39, ortalamanın yaklaşık 1,51 standart sapma üstündedir. T puanı yaklaşık 65,1’dir.",
      "Bir standart sapma aşağıdaki ham puan z = −1 ve T = 40 anlamına gelir.",
    ],
    captions: [
      null,
      [
        "Ortalama 30,07, standart sapma 5,93 olarak kalır.",
        "24,14 ile ortalama arasındaki fark −5,93’tür. İşaret bu kez sola ilerler.",
        "Bir standart sapma aşağıdaki ham puan z = −1 ve T = 40 anlamına gelir.",
      ],
    ],
  };
  add(
    "psikopatoloji-ve-psikoterapi-ekolleri",
    "İki grubun ilerlemesini aynı birimle ölç",
    "Kurgusal araştırmada başlangıca göre ortalama değişimi gruplar arasında karşılaştır.",
    [
      ["Birinci grup", "Birinci grubun ortalama ilerlemesi 9 puandır."],
      ["Karşılaştırma", "İkinci grubun ilerlemesi 6 puandır. İki grup arasındaki fark 3 puandır."],
      [
        "Ölçek",
        "Ortak standart sapma 5 puan olduğunda standartlaştırılmış fark 3 / 5 = 0,60’tır. Bu bir grup istatistiğidir.",
      ],
    ],
    (g, t) => {
      const b = g.choice ? 8 : 6, gap = 9 - b;
      const x = score => 175 + 46 * score;
      label(g, 400, 50, "Başlangıca göre ortalama değişim", 24);
      for (let v = 0; v <= 10; v++) {
        label(g, x(v), 95, v, 19);
        g.line(x(v), 107, x(v), 245, "#3d5365", 1);
      }
      for (const [i, score] of [9, b].entries()) {
        const y = 134 + i * 90, color = i ? red : teal;
        const progress = g.phase(t, i * 0.32, i * 0.32 + 0.3);
        rail(g, x(0), y, 460, 10);
        g.line(x(0), y, x(score * progress), y, color, 7);
        g.circle(x(score * progress), y, 11, color, dark);
        label(g, 98, y + 7, i ? "Grup B" : "Grup A", 22);
        if (progress === 1) label(g, 686, y + 7, "+" + score, 23, color);
      }
      if (t < 0.62) {
        cap(g, t < 0.32 ? "Önce A grubunu izle" : "B grubu aynı ölçeği kullanıyor");
        return;
      }
      g.rect(x(b), 158, gap * 46, 42, "#ffd68c2b");
      g.line(x(b), 179, x(b + gap * g.phase(t, 0.62, 0.76)), 179, gold, 5);
      label(g, 302, 188, "9 − " + b + " = " + gap + " puan", 22, gold);
      for (let j = 0; j < 5; j++)
        g.rect(141 + 46 * j, 277, 42, 25, j < gap && t > 0.76 ? gold : "#425d6f");
      label(g, 535, 299, "1 standart sapma = 5 puan", 21);
      cap(g, t < 0.76 ? "Aradaki farkı beş puanla karşılaştır" :
        "Standartlaştırılmış fark    " + gap + " / 5 = " + (gap / 5).toFixed(2).replace(".", ","));
    },
  );
  scenes["psikopatoloji-ve-psikoterapi-ekolleri"].choices = {
    label: "B grubunun ortalama ilerlemesi",
    options: ["6 puan", "8 puan"],
    results: [
      "A ve B arasındaki 3 puanlık fark, ortak standart sapmanın 0,60 katıdır.",
      "Ortak standart sapma 5 puanken standartlaştırılmış fark 1/5 = 0,20 olur.",
    ],
    captions: [
      null,
      [
        "A grubu dokuz puan ilerler.",
        "B grubunun gözlenen ortalamasını sekiz puana getir. İki işaret arasında bir puan kalır.",
        "Ortak standart sapma 5 puanken standartlaştırılmış fark 1/5 = 0,20 olur.",
      ],
    ],
  };
  add(
    "sistemik-psikoloji-ve-aile-yaklasimlari",
    "İki zarfı kim gönderdi?",
    "Toplantı 18.00’de. İki zarfın da saatini görebiliyorsun. Mesajların yönünü gizleseydik hangi iki yazışmayı birbirinden ayıramazdın?",
    [
      ["İlk zarf", "Deniz’in Ece’ye gönderdiği hatırlatma saat kaçta yola çıktı? Toplantıya kaç dakika kaldığını hesapla."],
      ["Bekleyiş", "İlk zarf Ece’ye ulaştı. Saat ilerlerken yeni bir mesaj görünmüyor. Kayıttaki bu boşluk Ece’nin ne düşündüğünü söyler mi?"],
      ["İkinci zarf", "İkinci iletinin çıkış noktasını bul. İki hatırlatma arasındaki süreyle toplantıya kalan süreyi birbirinden ayır. İkinci bir hatırlatmanın nedenini araştırmak için başka hangi güne bakardın?"],
    ],
    (g, t) => {
      const minute = 40 + 20 * t;
      clock(g, 200, 91, 45, 2 * Math.PI * minute / 60);
      const hour = (17 + minute / 60) * Math.PI / 6;
      g.line(200, 91, 200 + 22 * Math.sin(hour), 91 - 22 * Math.cos(hour), dark, 5);
      label(g, 396, 86, minute >= 60 ? "18.00" : "17." + Math.floor(minute), 28);
      label(g, 396, 119, "Toplantıya " + Math.ceil(60 - minute) + " dk", 20);
      g.rect(567, 52, 139, 75, light);
      g.rect(567, 52, 139, 14, red);
      label(g, 636, 105, "18.00", 24, dark);
      portrait(g, 109, 263, teal, 1.45, 1);
      portrait(g, 691, 263, red, 1.45, -1, true);
      label(g, 109, 300, "Deniz", 22);
      label(g, 691, 300, "Ece", 22);
      for (let i = 0; i < 2; i++) {
        const delay = i ? 0.6 : 0.1;
        if (t < delay) continue;
        const returning = i && g.choice;
        const from = returning ? 621 : 179;
        const to = 800 - from;
        const y = 202 + i * 88;
        const a = g.phase(t, delay, delay + 0.28);
        const x = from + (to - from) * a;
        const color = returning ? red : teal;
        g.line(from, y, to, y, "#425e6a", 3);
        g.line(from, y, x, y, color, 5);
        const direction = returning ? -1 : 1;
        for (const d of [-1, 1]) g.line(x - direction * 30, y, x - direction * 43, y + d * 10, color, 4);
        folded(g, x, y, 0.92);
        label(g, 400, y - 25, i ? (returning ? "17.52   •   Aldım" : "17.52   •   Hatırlatma") :
          "17.42   •   Hatırlatma", 21);
      }
      g.line(180, 331, 620, 331, "#52737c", 3);
      g.line(224, 331, 224 + 220 * g.phase(t, 0.1, 0.6), 331, blue, 6);
      if (t > 0.6) g.line(444, 331, 444 + 176 * g.phase(t, 0.6, 1), 331, gold, 6);
      for (const k of [0.1, 0.6]) if (t >= k) g.circle(180 + k * 440, 331, 6, light);
      g.circle(180 + 440 * t, 331, 8, gold);
      cap(g, t < 0.6 ? "Hatırlatmadan sonra kaç dakika geçti?" :
        t < 0.88 ? (g.choice ? "Deniz → Ece     ardından     Ece → Deniz" : "Deniz → Ece     ardından     Deniz → Ece") :
          "İki mesaj arası 10 dk    ·    İkinci mesajdan toplantıya 8 dk");
    },
  );
  scenes["sistemik-psikoloji-ve-aile-yaklasimlari"].choices = {
    label: "İlk mesaja yanıt",
    options: ["Yanıt yok", "Alındı bildirimi"],
    results: [
      "Deniz 17.42 ve 17.52’de Ece’ye iki hatırlatma gönderdi. Arada yanıt görünmüyor. Toplantının yaklaşması da ikinci hatırlatmayı açıklayabilir.",
      "17.52’deki zarf Ece’den Deniz’e gitti. İki mesaj arasında yine on dakika geçti. Bu kez kayıtta bir hatırlatma ve ona gelen bir yanıt var.",
    ],
    captions: [
      null,
      [
        "İlk zarfı izle. Saat 17.42’de hatırlatmayı kim gönderdi? Toplantının saatini de yanına yaz.",
        "İki denemede de bir süre yeni ileti gelmiyor. Bu aralığa bakarak ikinci zarfın kimden geleceğini kestirebilir misin?",
        "Saat 17.52’de zarfın hangi yönde ilerlediğine bak. Aradaki on dakika bu kayıtta neyin süresini ölçüyor?",
      ],
    ],
  };
  add(
    "sosyal-psikoloji",
    "Kim daha sık yardım ediyor?",
    "İki grupta da yüz kez yardım istendi. Grupların kaç kez kolay, kaç kez zor bir görevle karşılaştığına bak.",
    [
      ["Dağılım", "Her nokta bir yardım isteği. A grubunda 80 istek kolay, 20 istek zor. B grubunda bu sayılar yer değiştiriyor."],
      ["Kolay görevler", "Dolu noktalar yardım edilen durumları gösteriyor. Kolay görevlerde A grubu 80 isteğin 72’sine, B grubu 20 isteğin 19’una karşılık verdi. Hangisinin oranı daha yüksek?"],
      ["Zor görevler", "Zor görevlerde A grubu 20 isteğin 4’ünde, B grubu 80 isteğin 24’ünde yardım etti. İki görev türünde de önde olan grup toplamda da önde kalır mı?"],
    ],
    (g, t) => {
      const merge = g.choice ? g.phase(t, 0.65, 0.91) : 0;
      const ease = merge * merge * (3 - 2 * merge);
      const gap = 86 * (1 - ease);
      const left = 415 - (19 * 26 + gap) / 2;
      const results = [[80, 72, 4], [20, 19, 24]];
      g.circle(170, 35, 8, teal);
      label(g, 222, 42, "Kolay", 21);
      g.circle(326, 35, 8, gold);
      label(g, 366, 42, "Zor", 21);
      g.circle(464, 35, 8, light);
      g.circle(487, 35, 8, null, light, 2);
      label(g, 612, 42, "Dolu nokta = yardım", 20);
      results.forEach(([easyN, easyK, hardK], row) => {
        const y = row ? 215 : 73;
        label(g, 66, y + 50, row ? "B" : "A", 32);
        for (let j = 0; j < 100; j++) {
          const easy = j < easyN;
          const x = left + Math.floor(j / 5) * 26 + (easy ? 0 : gap);
          const fade = g.phase(t, (j % 5) * 0.022 + Math.floor(j / 5) * 0.007, 0.32);
          const reveal = g.phase(t, 0.31 + 0.0025 * j, 0.43 + 0.0025 * j);
          const yy = y + (j % 5) * 18 + (1 - fade) * 16;
          const color = easy ? teal : gold;
          const success = easy ? j < easyK : j - easyN < hardK;
          g.circle(x, yy, 6.8, null, color, 1.6);
          if (success && reveal) g.circle(x, yy, 6.8 * reveal, color);
        }
        const total = easyK + hardK;
        const score = (k, n) => t < 0.64 ? n + " görev" : k + "/" + n + "   %" + Math.round(100 * k / n);
        if (merge === 0) {
          label(g, left + (easyN / 5 - 1) * 13, y + 107, score(easyK, easyN), 20, teal);
          label(g, left + (easyN / 5 + 19) * 13 + gap, y + 107, score(hardK, 100 - easyN), 20, gold);
        } else {
          label(g, 415, y + 107, total + "/100   %" + total, 23);
        }
      });
      cap(g, merge > 0 ? "İki görev türü birlikte" : "Her gruptan 100 kez yardım istendi");
    },
    ["Görevleri ayır", "Toplamı birleştir"],
    [
      "B grubunun yardım oranı kolay görevlerde %95, A’nınki %90. Zor görevlerde de B grubu %30 ile A’nın %20’lik oranını geçiyor.",
      "Yüz isteğin A grubunda 76’sı, B grubunda 43’ü karşılık buldu. A’ya daha çok kolay görev düşmesi toplamda sıralamayı tersine çeviriyor.",
    ],
  );
  scenes["sosyal-psikoloji"].choices.captions = [
    null,
    [
      "Üstteki yüz yardım isteği A grubuna, alttaki yüz istek B grubuna yöneltildi. Turkuazla gösterilen kolay görevleri say.",
      "A grubu kolay görevlerin 72’sinde, zor görevlerin 4’ünde yardım etti. B grubu için bu sayılar 19 ve 24. Toplamda hangi grup daha sık yardım etti?",
      "Görevleri birleştirince A grubunda 76, B grubunda 43 yardım kaydı görüyorsun. Turkuaz noktalar, A grubuna ne kadar çok kolay görev düştüğünü gösteriyor.",
    ],
  ];
  window.AcelyaScenes.register(scenes);
})();
