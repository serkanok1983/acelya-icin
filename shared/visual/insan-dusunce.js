// Bir iddiayı sınayan düşünce deneyleri. Nesneler kurgusal örneklerdir.
(() => {
  "use strict";
  const scenes = {},
    ivory = "#edd9b9",
    clay = "#c08066",
    brass = "#dfad68",
    stone = "#79999b",
    black = "#20323b";
  function add(slug, title, lead, steps, paint, options, results) {
    scenes[slug] = {
      title,
      lead,
      steps: steps.map(([title, text]) => ({ title, text })),
      draw(g, t) {
        g.rect(40, 63, 720, 258, "#1c3039");
        g.line(52, 304, 748, 304, "#577273", 2);
        paint(g, t);
      },
    };
    if (options) scenes[slug].choices = { label: "Sınama", options, results };
  }
  function cap(g, s) {
    g.text(400, 365, s, 20, g.colors.paper, "center");
  }
  function label(g, x, y, s) {
    g.text(x, y, s, 18, ivory, "center");
  }
  function person(g, x, y, c, s = 1) {
    g.circle(x, y - 39 * s, 11 * s, ivory);
    g.path(
      [
        [x - 20 * s, y],
        [x - 15 * s, y - 21 * s],
        [x, y - 26 * s],
        [x + 15 * s, y - 21 * s],
        [x + 20 * s, y],
      ],
      null,
      0,
      c,
      true,
    );
  }
  function drawKey(g, x, y, k = 1, c = brass) {
    g.circle(x, y, 14 * k, null, c, 5 * k);
    g.line(x + 15 * k, y, x + 72 * k, y, c, 6 * k);
    g.line(x + 53 * k, y, x + 53 * k, y + 14 * k, c, 6 * k);
    g.line(x + 66 * k, y, x + 66 * k, y + 9 * k, c, 5 * k);
  }
  function leaf(g, x, y) {
    g.path(
      [
        [x - 32, y - 17],
        [x - 16, y - 35],
        [x + 2, y - 22],
        [x + 16, y - 7],
        [x + 34, y + 2],
        [x + 31, y + 10],
        [x - 34, y + 10],
      ],
      null,
      0,
      ivory,
      true,
    );
  }
  function bird(g, x, y) {
    g.path(
      [
        [x - 30, y],
        [x - 10, y - 18],
        [x + 5, y - 16],
        [x + 14, y - 30],
        [x + 22, y - 25],
        [x + 33, y - 23],
        [x + 20, y - 18],
        [x + 11, y + 1],
        [x - 9, y + 8],
      ],
      "#c7d6dc",
      2.5,
      "#10171d",
      true,
    );
    g.line(x - 1, y + 6, x - 3, y + 14, brass, 2);
  }
  function tags(g, x, y, n, color) {
    for (let k = 0; k < n; k++) g.circle(x + (k % 10) * 17, y - Math.floor(k / 10) * 17, 6, color);
  }
  function ring(g, x, y, r, frac, color) {
    const c = g.ctx;
    c.beginPath();
    c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * Math.max(0.00001, Math.min(1, frac)));
    c.strokeStyle = color;
    c.lineWidth = 9;
    c.stroke();
  }
  function beam(g, x, y) {
    g.line(x - 59, y, x + 59, y, brass, 5);
    g.path(
      [
        [x, y],
        [x - 23, y + 52],
        [x + 23, y + 52],
      ],
      null,
      0,
      stone,
      true,
    );
  }
  function book(g, x, y) {
    g.path(
      [
        [x - 45, y - 13],
        [x - 6, y - 9],
        [x, y - 4],
        [x + 8, y - 9],
        [x + 44, y - 15],
        [x + 44, y + 4],
        [x + 6, y + 11],
        [x, y + 15],
        [x - 7, y + 10],
        [x - 45, y + 6],
      ],
      brass,
      2,
      ivory,
      true,
    );
  }
  function chair(g, x, y) {
    g.line(x - 14, y - 37, x - 14, y - 3, stone, 4);
    g.line(x - 14, y - 3, x + 15, y - 3, stone, 5);
    g.line(x - 10, y - 2, x - 12, y + 16, stone, 3);
    g.line(x + 12, y - 2, x + 14, y + 16, stone, 3);
  }
  function door(g, x, y, w = 80) {
    g.rect(x - w / 2, y - 103, w, 103, "#5e5850", ivory, 2);
    g.circle(x + w * 0.28, y - 44, 3, brass);
  }
  function wave(g, t) {
    let pts = [];
    for (let k = 0; k <= 58; k++) pts.push([64 + k * 11.5, 253 + 4 * Math.sin(k * 0.65 - t * 5)]);
    g.path(pts, stone, 3);
  }
  function ship(g, x, y) {
    g.path(
      [
        [x - 51, y],
        [x + 51, y],
        [x + 35, y + 19],
        [x - 31, y + 19],
      ],
      null,
      0,
      clay,
      true,
    );
    g.line(x, y, x, y - 79, brass, 3);
    g.path(
      [
        [x - 4, y - 73],
        [x - 38, y - 8],
        [x - 4, y - 8],
      ],
      null,
      0,
      ivory,
      true,
    );
  }
  function hour(g, x, y, angle) {
    g.circle(x, y, 38, ivory, brass, 3);
    g.line(x, y, x + 25 * Math.sin(angle), y - 25 * Math.cos(angle), black, 4);
  }
  // Aynı kapının iki ayrı denemesi. İkinci anahtar ilk denemenin kapısını devralmaz.
  add(
    "analitik-felsefe",
    "Bir kilit, iki deneme",
    "Eldeki iki anahtarı aynı kapıda sırayla deniyoruz. “Bu kilidi açan tek anahtar paslıdır.” İlk açılışı görmek bu cümleye inanmak için yeter mi?",
    [
      ["Önce paslı anahtar", "İki resimde de aynı kilit var. Soldaki denemede kapı aralanınca hangi sözü doğrulayabilirsin?"],
      ["Sırada parlak anahtar", "Soldaki sonucu sakla. İkinci denemede kapıyı baştan kapattık. Sağda anahtar döndüğünde eşikte ışık belirecek mi?"],
      ["“Tek” sözü", "Açılan kapıları say. İki denemenin sonunda “Bir paslı anahtar açtı” ile “Kilidi açan tek anahtar paslıdır” aynı sonucu mu veriyor?"],
    ],
    (g, t) => {
      const { paper, teal, coral, gold, muted } = g.colors;
      g.rect(0, 0, 800, 400, "#0f202c");
      g.line(400, 34, 400, 312, "#3a525d", 2);
      let tried = 0, count = 0;
      for (let i = 0; i < 2; i++) {
        const x = 20 + 392 * i, p = g.phase(t * 2 - i, 0, 1);
        const success = !i || !g.choice;
        const key = i ? gold : coral;
        const decided = p >= .6;
        if (decided) {
          tried++;
          if (success) count++;
        }
        g.text(x + 184, 43, i ? "2   Parlak anahtar" : "1   Paslı anahtar", 24, key, "center");
        // Kapı kanadı sağ kenardaki menteşeden döner. İçerideki manzara hep aynı.
        const opening = success ? g.phase(p, .6, .89) : 0;
        const left = x + 168, right = left + 135;
        const edge = right - 135 * Math.cos(opening * 1.28);
        const rise = Math.sin(opening * 1.28) * 14;
        g.rect(left - 9, 64, 153, 199, "#334951", "#6e8186", 2);
        g.rect(left, 72, 135, 188, "#f8cf85");
        g.circle(left + 55, 123, 22, "#fff6ce");
        g.path([[left,175],[left+32,133],[left+64,178],[left+90,147],[right,178],[right,260],[left,260]], null, 0, "#50868c", true);
        g.path([[left,186],[left+38,203],[left+89,166],[right,206],[right,260],[left,260]], null, 0, "#27505b", true);
        g.path([[edge,72+rise],[right,72],[right,260],[edge,260-rise]], "#dfb277", 3, "#6c4739", true);
        for (const u of [.12, .38, .62, .88]) {
          const xx = edge + (right - edge) * u;
          g.line(xx, 82 + rise * (1-u), xx, 250 - rise * (1-u), "#94634d", 2);
        }
        for (const yy of [96, 229]) {
          g.line(right, yy, edge + (right - edge) * .15, yy + (yy < 164 ? rise : -rise) * .85, "#382e30", 7);
          g.circle(right - 6, yy, 4, brass);
        }
        const lock = edge + (right - edge) * .18;
        g.circle(lock, 170, 13, "#192731", brass, 3);
        g.line(lock, 164, lock, 176, gold, 3);
        if (opening > 0) g.path([[left,260],[edge,260-rise],[edge-10,273],[left-31,273]], null, 0, "#eab86a80", true);
        g.line(left - 19, 262, right + 18, 262, ivory, 4);
        const approach = g.phase(p, 0, .38) - g.phase(p, .60, .96);
        const dx = left + 24 - 104 - (1-approach) * 55;
        const shake = success ? 0 : 5 * Math.sin(6 * Math.PI * g.phase(p, .42, .61));
        g.ctx.save();
        g.ctx.translate(dx + shake, 170);
        g.ctx.scale(1, Math.cos(Math.PI * (g.phase(p, .38, .60) - g.phase(p, .66, .90))));
        drawKey(g, 0, 0, 1.43, key);
        if (!i) for (const q of [33,61,87]) g.circle(q, -1, 2.8, "#8b432c");
        g.ctx.restore();
        const color = decided ? success ? teal : coral : muted;
        g.text(x + 184, 305, decided ? success ? "Açıldı" : "Açılmadı" : p ? "Deneniyor" : "Sırada", 24, color, "center");
        g.line(x + 38, 322, x + 330, 322, "#3a505a", 4);
        g.line(x + 38, 322, x + 38 + 292*p, 322, color, 4);
      }
      g.text(400, 375, "Açan   " + count + "      ·      " + (tried < 2 ? "Sırada   " + (2-tried) : count === 1 ? "Tek anahtar" : "İki anahtar"), 25, paper, "center");
    },
    ["İki anahtar", "Yalnız paslı anahtar"],
    [
      "Paslı anahtar kilidi açtı. Parlak anahtar da açınca “tek” koşulu bozuldu. İlk gözlem doğru kaldı.",
      "Parlak anahtar kapıyı açamadı. İki adaydan yalnız biri kilidi açtı ve o da paslıydı. Listeye bir anahtar daha girse onu da denemek gerekirdi.",
    ],
  );
  scenes["analitik-felsefe"].choices.label = "Kilidi açan anahtarlar";
  add(
    "aristoteles-felsefesi",
    "Bir kemer için dört niçin",
    "Taşlar dizilirken maddeyi, biçimi, yapanı ve amacı ayrı ayrı ara.",
    [
      ["Taş", "Köprü hangi malzemeden yapılmıştır? Taşlar maddi neden sorusuna karşılık gelir."],
      [
        "Kemer",
        "Aynı taşlar kemer düzeninde bir açıklığı aşar. Düzen ile bunları yerleştiren ustanın işi farklı soruları yanıtlar.",
      ],
      ["Geçiş", "Bir yolcunun karşı kıyıya ulaşması köprünün ne için kurulduğunu görünür kılar."],
    ],
    (g, t) => {
      const { ctx, choice, colors } = g;
      const sky = ctx.createLinearGradient(0, 63, 0, 264);
      sky.addColorStop(0, "#315162");
      sky.addColorStop(1, "#cfa481");
      g.rect(40, 63, 720, 202, sky);
      g.circle(616, 111, 25, "#ffda99");
      g.path([[40, 180], [140, 126], [236, 211], [303, 142], [425, 222], [540, 152],
        [606, 191], [760, 125], [760, 268], [40, 268]], null, 0, "#5c7778", true);
      const water = ctx.createLinearGradient(0, 248, 0, 320);
      water.addColorStop(0, "#2a6876");
      water.addColorStop(1, "#163443");
      g.rect(40, 248, 720, 73, water);
      for (let i = 0; i < 32; i++) {
        const x = 65 + (i * 83 % 629) + Math.sin(i + 14 * t) * 13;
        g.line(x, 257 + i % 9 * 7, x + 25 + i % 14, 257 + i % 9 * 7, i % 3 ? "#478395" : "#bdac8a", 2);
      }
      // İki kıyı ve malzeme sabit. Taşlar iki yandan yükselir, son boşluğa kilit taşı girer.
      const walk = g.phase(t, 0.70, 0.98);
      for (const x of [40, 539]) {
        g.rect(x, 153, 221, 111, "#44555c");
        for (let r = 0; r < 5; r++) {
          g.line(x, 170 + r * 20, x + 221, 170 + r * 20, "#65787c");
          for (let j = 36 + r % 2 * 28; j < 220; j += 62) g.line(x+j, 154+r*20, x+j, 170+r*20, "#637579");
        }
        g.rect(x, 145, 221, 10, "#efd5ae");
      }
      if (!choice) {
        g.path(Array.from({length: 44}, (_, i) => {
          const a = Math.PI * (1 + i/43);
          return [400 + Math.cos(a) * 109, 259 + Math.sin(a) * 80];
        }), "#845740", 6);
      }
      for (let i = 0; i < 13; i++) {
        const rank = choice ? i : Math.min(i, 12 - i) * 2 + (i > 6 ? 1 : 0);
        const p = g.phase(t, 0.045 * rank, 0.15 + 0.045 * rank);
        if (!p) continue;
        const lift = (choice ? 34 : 76) * (1 - p * p);
        const shade = i === 6 ? colors.gold : ["#ceb699", "#f0d8b7", "#d6c5af"][i % 3];
        ctx.save();
        ctx.globalAlpha = Math.min(1, p * 3);
        if (choice) {
          g.rect(159 + i % 5 * 20, 125 - Math.floor(i / 5) * 19 - lift, 19, 18, shade, black);
        } else {
          const a = Math.PI * (1 + i / 13), b = a + Math.PI / 13;
          const point = (z, edge) => [400 + Math.cos(z) * (edge ? 147 : 110), 259 + Math.sin(z) * (edge ? 111 : 79) - lift];
          g.path([point(a, 0), point(a, 1), point(b, 1), point(b, 0)], black, 2, shade, true);
        }
        ctx.restore();
      }
      if (!choice && t >= .69) g.rect(260, 145, 280, 9, ivory);
      const x = 92 + walk * (choice ? 44 : 593);
      const stride = Math.sin(walk * Math.PI * (choice ? 4 : 24));
      for (const s of [-1, 1]) g.line(x, 129, x + s * 9 * stride, 143, black, 5);
      person(g, x, 132 - 1.8 * Math.abs(stride), "#903f32", .87);
      g.text(400, 42, "13 taş   ·   iki kıyı", 23, ivory, "center");
      cap(g, t < .69 ? "Taşların hangi sırayla yerleştiğini izle" :
        choice ? "Yolcu aynı kıyıda kaldı" : "Kemer iki kıyıyı birleştirdi");
    },
  );
  scenes["aristoteles-felsefesi"].choices = {
    label: "Taşların yerleşimi",
    options: ["Kemer örülüyor", "Kıyıda istifleniyor"],
    results: [
      "Kemer biçiminde birleşen taşlar geçişe elverişli bir yapı oluşturur.",
      "Malzemenin aynı kalması köprünün biçimini ve geçiş işlevini korumaya yetmiyor.",
    ],
    captions: [
      null,
      [
        "Her iki düzende de aynı on üç taş var.",
        "Taşları kıyıda üst üste koyunca suyun üzerinden geçen yay oluşmuyor.",
        "Malzemenin aynı kalması köprünün biçimini ve geçiş işlevini korumaya yetmiyor.",
      ],
    ],
  };
  add(
    "alman-idealizmi",
    "Karşılıklı söz hakkı",
    "Kulüpte sarı pulu elinde tutan kişi konuşabiliyor. Yeni üye, kurulun kararına karşı söz alabilecek mi?",
    [
      ["Karar", "Kurul kararını açıklıyor. Konuşma hakkını gösteren sarı pulun izini sür."],
      ["İtiraz", "Pul yeni üyeye kadar ulaşırsa üye karara itiraz edebilecek. Hangi işaretin rengi değişiyor?"],
      [
        "Karşılıklılık",
        "Kurulun yeni üyeyi dinlediğini hangi iz gösterebilir? Söz almak ile kararı etkileyebilmek arasındaki farkı düşün.",
      ],
    ],
    (g, t) => {
      const { choice, colors } = g;
      const handover = g.phase(t, .19, .46), back = g.phase(t, .62, .91);
      const distance = choice ? 290 : 52;
      const move = handover - back;
      const holding = choice && handover === 1 && !back;
      const stages = ["Karar", "İtiraz", "Yanıt"];
      for (let i = 0; i < 3; i++) {
        const x = 186 + i * 214;
        const visible = t >= [0, .46, .91][i];
        const heard = visible && (i === 0 || choice);
        const ink = heard ? colors.teal : visible ? colors.coral : "#95aeb6";
        if (i) g.line(x - 137, 100, x - 82, 100, "#52717b", 3);
        g.circle(x - 42, 100, 12, heard ? ink : black, ink, 2);
        if (visible && !heard) g.line(x - 48, 100, x - 36, 100, ink, 3);
        g.text(x - 20, 107, stages[i], 22, ink);
      }
      g.line(127, 248, 673, 248, "#b89370", 9);
      g.line(154, 260, 646, 260, "#916c55", 6);
      for (const [x, color, name] of [[183, clay, "Kurul"], [617, stone, "Yeni üye"]]) {
        const sign = x < 400 ? 1 : -1;
        person(g, x, 241, color, 1.75);
        g.line(x + sign * 23, 211, x + sign * 51, 228, color, 13);
        g.line(x + sign * 51, 228, x + sign * 72, 223, ivory, 9);
        if ((x > 400 ? holding : t < .19 || (back === 1 && choice))) {
          for (let k = 0; k < 5; k++) {
            const h = 4 + 8 * Math.abs(Math.sin(57 * t + k));
            const u = x + sign * (37 + 8 * k);
            g.line(u, 171 - h, u, 171 + h, colors.teal, 4);
          }
        }
        g.text(x, 295, name, 22, ivory, "center");
      }
      const x = 255 + move * distance;
      const y = 209 - 55 * Math.sin(Math.PI * move);
      for (let k = 268; k < 544; k += 18) g.circle(k, 227, 2, k < x ? brass : "#637a82");
      g.circle(x, y, 14, colors.gold, "#f8dfa7", 2);
      g.circle(x, y, 8, null, "#a77136", 2);
      cap(g, t < .19 ? "Kurul kararını duyuruyor" : t < .46 ? "Pulu izle. Kim söz alabilecek?" :
        !choice ? "Yeni üye itirazını dile getiremedi" : holding ? "Şimdi yeni üye konuşuyor" :
        back < 1 ? "Pul kurula dönüyor" : "Kurul itiraza yanıt veriyor");
    },
    ["Yalnız kurul", "İki yönlü söz"],
    [
      "Sarı pul kurulun yakınında kalıyor. Yeni üyenin yanına kadar ulaşmıyor.",
      "Sarı pul kuruldan yeni üyeye kadar gidiyor ve geri dönüyor. Çizimde iki taraf da söz alabiliyor.",
    ],
  );
  add(
    "bilim-felsefesi",
    "Tek ölçüm hakkın var",
    "Bir arabanın beş geçitte ulaşacağı hızı iki modelle tahmin ediyorsun. Hız ölçeri hangi geçide koyarsan modelleri birbirinden ayırabilirsin?",
    [
      ["Öngörüleri çiz", "Turkuaz çizgi her geçitte hızın saatte 10 km artacağını, sarı kesikli çizgi üçüncü geçitten sonra sabit kalacağını söylüyor."],
      ["Bir geçit seç", "Beşinci geçitte iki modelin öngörüleri arasında saatte 20 km fark var. Beyaz halkanın merkezi ölçümü gösteriyor."],
      ["Hata payını hesaba kat", "Gösterge 50 km/sa okuyor. Hata en fazla 2 km/sa ise hız 48 ile 52 arasında kalır. Bu koşullarda 30 öngörüsü ölçümle bağdaşmaz."],
    ],
    (g, t) => {
      const gate = g.choice ? 2 : 5, v = 10 * gate;
      const x = n => 105 + (n - 1) * 91, y = u => 278 - 3.4 * u;
      const a = g.colors.teal, b = g.colors.gold, white = g.colors.paper;
      g.text(76, 48, "Hız (km/sa)", 21, white);
      g.text(287, 332, "Geçit", 19, white, "center");
      for (let k = 1; k <= 5; k++) {
        g.line(99, y(k * 10), 477, y(k * 10), "#365159", 1);
        g.text(84, y(k * 10) + 6, k * 10, 18, ivory, "right");
        g.line(x(k), 86, x(k), y(0), "#365159", 1);
        g.text(x(k), 299, k, 20, k === gate ? white : stone, "center");
      }
      for (let j = 0; j < 2; j++) {
        const speed = n => Math.min(10 * n, j ? 30 : 50);
        g.ctx.save();
        if (j) g.ctx.setLineDash([9, 9]);
        for (let k = 1; k < 5; k++) {
          const p = g.phase(t, .10 * (k - 1), .10 * k);
          if (p > 0) g.line(x(k), y(speed(k)), x(k + p), y(speed(k + p)), j ? b : a, j ? 4 : 8);
        }
        g.line(518, 116 + 36 * j, 559, 116 + 36 * j, j ? b : a, 5);
        g.ctx.restore();
        g.text(572, 123 + 36 * j, j ? "Sabitlenir" : "Artar", 20, j ? b : a);
      }
      g.text(624, 88, gate + ". geçit", 22, white, "center");
      const p = g.phase(t, .39, .55), h = 3.4 * 2 * g.phase(t, .6, .75);
      const mx = x(gate), my = y(v);
      g.line(mx, 277, mx, 277 + (my - 277) * p, white, 2);
      g.circle(mx, 277 + (my - 277) * p, 12, null, white, 3);
      if (p === 1) {
        g.text(624, 205, v + " ± 2 km/sa", 25, white, "center");
        g.line(mx - 21, my - h, mx + 21, my - h, white, 2);
        g.line(mx - 21, my + h, mx + 21, my + h, white, 2);
        if (h > 6) g.text(624, 240, "Aralık  " + (v - 2) + " – " + (v + 2), 21, ivory, "center");
      }
      if (t > .75) {
        const w = 100 * g.phase(t, .75, .96);
        g.line(624 - w, 253, 624 + w, 253, stone, 2);
        if (t > .82) g.text(624, 288, g.choice ? "İkisi de uyar" : "Yalnız artış uyar", 21, a, "center");
      }
      cap(g, t < .55 ? "İki çizgi ilk kez hangi geçitte ayrılıyor?" : t < .8 ? "Halkanın merkezini iki öngörüyle karşılaştır." : "Modeli sınarken cihazın hata sınırını da kabul ettin.");
    },
  );
  scenes["bilim-felsefesi"].choices = {
    label: "Yeni ölçümün yeri",
    options: ["Ayrılan iz üzerinde", "Ortak iz üzerinde"],
    results: [
      "Beşinci geçitteki ölçüm 50 ± 2 km/sa. Yükselişi sürdüren model aralığa giriyor. Sabit hız öngören modelin 30 km/sa değeri dışarıda.",
      "İkinci geçitteki ölçüm 20 ± 2 km/sa. Her iki modelin de 20 km/sa öngörüsü aralığa giriyor. Ölçüm bu iki adayı ayıramıyor.",
    ],
    captions: [
      null,
      [
        "Aynı modelleri ikinci geçitte karşılaştır. O noktada sarı kesikli çizgi turkuaz çizginin tam üstünden geçiyor.",
        "Hız ölçer ikinci geçitte 20 km/sa okuyor. Bu kez iki öngörü birbirinden ne kadar uzakta?",
        "Olası hızlar 18 ile 22 km/sa arasında. İki model de bu sınamayı geçiyor. Sonraki geçitlerde aynı hızı öngörmek zorunda değiller.",
      ],
    ],
  };
  add(
    "dusunurler-dizini",
    "İki topun arasında ne gördün?",
    "Dizinde “nedensellik” sözcüğünden Hume’a gittin. Şimdi bir kaydı inceliyorsun. İkinci topun ilk hareketini açıklamak için hangi ana bakarsın?",
    [
      ["Başlangıç", "Turuncu topun altındaki kısa çizgi başlangıç yerini gösteriyor. Topun oradan ilk ayrıldığı anı bul."],
      ["Temas", "Açık renkli topun ön kenarı kesikli çizgiye ulaştığında dur. O anda iki top arasında boşluk var mı?"],
      ["Gerekçe", "Alttaki iki işaretin sırasını oku. Hume’un sorusuna dön. Bu olayın böyle gerçekleştiğini görmek, bir sonraki sefer de aynı şeyin olacağını göstermeye yeter mi?"],
    ],
    (g, t) => {
      const start = g.choice ? 0.26 : 0.5;
      const white = 136 + 456 * Math.min(t, g.choice ? 1 : 0.5);
      const orange = 412 + 383 * Math.max(0, t - start);
      g.text(77, 101, "Nedensellik   →   Hume   →   Çarpışma", 24, ivory);
      g.rect(68, 126, 664, 113, "#1c4d49", "#896e50", 5);
      g.circle(412, 182, 24, null, "#88a898", 2);
      g.line(412, 212, 412, 229, brass, 3);
      for (let y = 131; y < 236; y += 13) g.line(388, y, 388, y + 5, ivory, 2);
      for (const [x, color, angle] of [[white, ivory, (white - 136) / 24], [orange, "#ff9866", (orange - 412) / 24]]) {
        g.circle(x, 185, 24, "#163b38");
        g.circle(x, 182, 24, color);
        g.circle(x + 14 * Math.sin(angle), 182 - 14 * Math.cos(angle), 5, black);
        g.circle(x - 8, 174, 4, "#ffffffa0");
      }
      if (!g.choice && t >= 0.5 && t < 0.56) {
        const r = 8 + 200 * (t - 0.5);
        g.circle(388, 182, r, null, "#ffda88", 3);
      }
      const pos = v => 78 + v * 644;
      g.line(78, 271, 722, 271, stone, 3);
      g.line(78, 271, pos(t), 271, ivory, 4);
      g.circle(pos(t), 271, 7, ivory);
      if (t >= start) {
        g.circle(pos(start), 271, 10, "#ff9866", black);
        g.text(pos(start), 305, "İlk hareket", 21, "#ffae86", "center");
      }
      if (t >= 0.5) {
        g.line(400, 265, 400, 284, ivory, 3);
        g.text(400, 260, g.choice ? "Çizgiyi geçti" : "Temas", 19, ivory, "center");
      }
      cap(g, t < start ? "Turuncu top henüz yerinde." : g.choice
        ? "Turuncu top hareket ederken arada boşluk var."
        : "Temasın ardından turuncu top hareket ediyor.");
    },
  );
  scenes["dusunurler-dizini"].choices = {
    label: "İkinci topun hareketi",
    options: ["Temastan sonra", "Temastan önce"],
    results: [
      "Toplar birbirine değdi, ardından turuncu top hareket etti. Bu sıra çarpışma açıklamasına uyuyor. Aynı koşullarda her defasında böyle olacağı ayrıca gerekçelendirilmeli.",
      "Turuncu top, öteki daha kesikli çizgiye gelmeden hareket etti. Toplar hiç temas etmedi. Bu kayıtta ilk hareketi çarpışmayla açıklayamayız.",
    ],
    captions: [
      null,
      [
        "Turuncu topun altındaki işareti izle. Öteki top yaklaşırken turuncu topun başlangıç konumuyla arasındaki uzaklık değişiyor mu?",
        "Açık renkli topun ön kenarı kesikli çizgiye geldiğinde dur. Turuncu topun hareketi zaman çizgisinde nereye işaretlendi?",
        "Aradaki boşluğa bak. Çarpışma açıklamasından vazgeçtiğinde turuncu topun neden hareket ettiğini de öğrenmiş olur musun?",
      ],
    ],
  };
  add(
    "empirist-felsefe",
    "Çekmece üçüncü kez ne kadar açılır?",
    "Çekmeceyi yandan görüyorsun. Üç çekişin de başladığı çizgi aynı. Ön kenardaki sarı işareti alttaki üç ölçüyle eşleştir.",
    [
      ["İlk iz", "Sarı işaret kapalı konumdan kaç santimetre uzaklaştı? Çekmece geri girerken ilk izin ucuna bak."],
      ["İkinci iz", "İkinci çekiş de ilk çizginin sonuna kadar gitti mi? Üçüncü çizginin nereye kadar uzayacağını tahmin et."],
      ["Yeni çekiş", "Rayı kontrol et. İlk iki ölçüyü silmeden farklı bir sonuç alabilir misin? Bir beklentinin nasıl oluştuğunu ve ne zaman boşa çıkabileceğini ayır."],
    ],
    (g, t) => {
      const { gold, paper, teal, coral, muted } = g.colors;
      g.rect(0, 0, 800, 400, "#10212b");
      const turn = Math.min(2, Math.floor(3*t));
      const p = 3*t - turn;
      // İlk iki çekişte çekmece kapanır, çizgi ulaşılan en uzak noktayı tutar.
      const travel = 20 * g.phase(p,.06,.60);
      const stop = g.choice && turn === 2;
      const peak = Math.min(travel, stop ? 8 : 20);
      const opening = turn < 2 ? peak * (1-g.phase(p,.66,1)) : peak;
      const X = cm => 337 + cm * 13;
      const front = X(opening);
      g.text(37, 40, (turn+1) + ". çekiş", 24, paper);
      g.text(761, 40, stop ? "Engel   ·   8 cm" : "Ray açık", 23, stop ? coral : muted, "right");
      g.rect(38, 63, 299, 134, "#142d35", stone, 3);
      for (let y of [62,187]) {
        g.rect(33, y, 304, 12, "#a87553", ivory, 1);
        g.line(48, y+6, 302, y+6, "#6d4736", 2);
      }
      g.line(337, 183, 615, 183, "#4a6572", 8);
      const force = g.phase(p,.06,.60) - g.phase(p,.6,.97);
      if (force>0) {
        const tip = front + 60 + force * 24;
        g.line(front+42,126,tip,126,gold,3);
        g.path([[tip-8,119],[tip,126],[tip-8,133]], gold, 3);
      }
      g.rect(front-282, 91, 273, 79, "#81583e", "#c89468", 2);
      for (let i=0;i<5;i++) {
        const x = front - 269 + i*54;
        g.line(x,101,x+33,101,"#b48157",3);
        g.line(x+15,154,x+44,154,"#62442e",2);
        g.circle(x+10,176,7,black,stone,3);
      }
      g.rect(front-19, 81, 19, 101, "#bd8452", gold, 2);
      g.path([[front,109],[front+18,109],[front+18,143],[front,143]], gold, 6);
      g.circle(front+18,126,6,ivory);
      if (stop) {
        const lift=16*(1-g.phase(p,0,.13));
        g.path([[X(8),183+lift],[X(8),153+lift],[X(8)+30,183+lift]], coral, 2, "#ac5041", true);
      }
      g.line(X(0),210,X(20),210,stone,2);
      for (let i=0;i<=20;i++) {
        const x=X(i);
        g.line(x,210,x,i%4?216:221,stone,2);
        if (i%4===0) g.text(x,243,i,20,muted,"center");
      }
      g.text(673,237,"cm",20,muted);
      g.line(front,185,front,208,gold,3);
      g.path([[front-6,201],[front+6,201],[front,211]],null,0,gold,true);
      for (let i=0;i<3;i++) {
        const y=269+43*i, cm=i<turn?20:i===turn?peak:0;
        const c=i===2?stop?coral:gold:teal;
        g.text(37,y+7,i===2?"3   Yeni ölçü":(i+1)+"   Önceki ölçü",22,i<=turn?paper:muted);
        g.line(X(0),y,X(20),y,"#314956",9);
        if (cm>0) {
          g.line(X(0),y,X(cm),y,c,9);
          g.circle(X(cm),y,7,paper,c,3);
        }
        const amount=Number(cm.toFixed(1)).toLocaleString("tr-TR");
        g.text(761,y+7,i>turn?"—":amount+" cm",22,c,"right");
      }
      g.rect(37,383,726,3,"#284755");
      g.rect(37,383,t*726,3,teal);
    },
    ["Serbest ray", "Yeni engel"],
    [
      "Üç çizgi de 20 cm’de bitti. Bu deneme beklentini destekliyor. Dördüncü çekişin de 20 cm olacağını ileri sürmek için ray hakkında ne varsayıyorsun?",
      "İlk iki ölçü 20 cm olarak kaldı. Üçüncü çekişte ön kenar takozun bulunduğu 8 cm çizgisinde durdu. Eski kayıtlar doğruyken yeni beklenti boşa çıkabildi.",
    ],
  );
  add(
    "epistemoloji",
    "Kuzgun ile beyaz ayakkabı",
    "“Bütün kuzgunlar siyahtır” iddiası için iki gözlemin seçilme biçimini karşılaştır.",
    [
      ["Kuzgun", "Önce bir kuzgun seçip rengine baktığında, iddianın doğrudan bir örneğini sınarsın."],
      ["Ayakkabı", "Beyaz bir ayakkabı, siyah olmayan bir şeyin kuzgun olmadığını gösterir."],
      [
        "Seçim kuralı",
        "Her sırada dört nesne var. Seçtiğin sıradan rastgele bir nesne çekersen her birinin şansı 1/4. Yalnız ayakkabılardan seçim yapmak siyah olmayan bir kuzgun bulmaya fırsat verir mi?",
      ],
    ],
    (g, t) => {
      const y = g.choice ? 240 : 124;
      const progress = g.phase(t, 0.1, 0.8);
      const x = 294 + 3 * 120 * progress;
      label(g, 151, 130, "Kuzgunlar");
      label(g, 151, 246, "Ayakkabılar");
      for (let i = 0; i < 4; i++) {
        bird(g, 294 + i * 120, 135);
        leaf(g, 294 + i * 120, 252);
      }
      g.rect(64, (g.choice ? 124 : 240) - 52, 667, 104, "rgba(28,48,57," + 0.6 * g.phase(t, 0, 0.28) + ")");
      g.circle(x, y, 42, null, brass, 3);
      ring(g, x, y, 48, g.phase(t, 0.78, 1) / 4, stone);
      label(g, 400, 44, "Seçilen sırada her nesnenin şansı 1/4");
      cap(g, g.choice ? "Önce beyaz bir nesne seçildi." : "Önce bir kuzgun seçildi.");
    },
    ["Kuzgunu izle", "Ayakkabıyı izle"],
    [
      "İşaret kuzgunun üzerine geliyor. Seçilen kuşun siyah oluşu, “Bütün kuzgunlar siyahtır” iddiasıyla uyumlu bir örnek veriyor.",
      "Beyaz ayakkabı iddianın karşıt tersiyle uyumludur. Ama yalnız ayakkabılara bakmayı seçtiğimiz için bu sıradan iddiayı çürütecek bir kuzgun çıkamaz.",
    ],
  );
  add(
    "etik-ve-ahlak-felsefesi",
    "Terazinin iki kefesinde kimler var?",
    "Aynı karardan elli kişi kazançlı, otuz kişi zararlı çıkıyor. Kişi başına düşen kaybı değiştirince terazi nereye eğilecek?",
    [
      ["Kazanç", "Elli kişinin her biri beş birim kazanıyor. Kazancı ve kaybı aynı ölçekte tartabildiğimizi varsayalım. Bir pul on birime karşılık geliyorsa sol kefeye kaç pul düşer?"],
      ["Kayıp", "Otuz kişinin her biri dört birim kaybediyor. Sağ kefeye inen her pulun ağırlığını sol kefedeki bir pul karşılıyor. Hangi kefede daha fazla pul kaldı?"],
      ["Karar", "Fark on üç pul, yani 130 birim kazanç. Zarar gören otuz kişiden biri olsaydın belediyenin toplamı açıklaması seni ikna eder miydi?"],
    ],
    (g, t) => {
      const loss = g.choice ? 27 : 12;
      const gains = 25 * g.phase(t, 0, 0.36);
      const losses = loss * g.phase(t, 0.36, 0.83);
      const delta = Math.floor(gains) - Math.floor(losses);
      const tilt = 32 * Math.tanh((gains - losses) / 11);
      g.path([[400, 141], [370, 243], [430, 243]], null, 0, stone, true);
      g.line(342, 246, 458, 246, brass, 7);
      g.line(225, 141 + tilt, 575, 141 - tilt, brass, 6);
      g.circle(400, 141, 10, black, brass, 4);
      for (const [x, y, amount, color, sign] of [
        [225, 141 + tilt, gains, g.colors.teal, "+"],
        [575, 141 - tilt, losses, g.colors.coral, "−"],
      ]) {
        g.path([[x - 94, y + 77], [x, y], [x + 94, y + 77]], stone, 2);
        g.path([[x - 96, y + 77], [x - 74, y + 87], [x + 74, y + 87], [x + 96, y + 77]], null, 0, brass, true);
        const count = Math.floor(amount);
        tags(g, x - 76, y + 68, count, color);
        if (amount > count) {
          const u = amount - count, X = x - 76 + (count % 10) * 17;
          const Y = y + 68 - Math.floor(count / 10) * 17;
          g.line(X, 94, X, Y, "#edd9b933", 2);
          g.circle(X, 94 + (Y - 94) * u * u, 7, color);
        }
        g.text(x, 292, sign + 10 * count, 25, color, "center");
      }
      g.text(225, 81, "50 × 5", 22, g.colors.teal, "center");
      g.text(575, 81, g.choice ? "30 × 9" : "30 × 4", 22, g.colors.coral, "center");
      const focus = g.phase(t, 0.8, 0.99);
      if (focus) {
        const center = delta > 0 ? 225 : 575;
        g.line(center - 45 * focus, 301, center + 45 * focus, 301, brass, 4);
      }
      cap(g, t < 0.83 ? "Bir pul  •  10 birim" : "Toplam değişim   " + (delta > 0 ? "+" : "−") + Math.abs(delta * 10));
    },
  );
  scenes["etik-ve-ahlak-felsefesi"].choices = {
    label: "Kayıp yaşayan 30 kişinin kaybı",
    options: ["Kişi başı 4 birim", "Kişi başı 9 birim"],
    results: [
      "250 birim kazançtan 120 birim kayıp çıkarılınca toplam +130’dur.",
      "Yeni dağılımda 250 − 270 = −20 olur. Aynı sayıda kişi kazanıp kaybetse bile toplamın işareti değişebilir.",
    ],
    captions: [
      null,
      [
        "Elli kişi yine beşer birim kazanıyor. Sol kefeye 250 birimlik kazancı temsil eden yirmi beş pul yerleşiyor.",
        "Bu kez otuz kişinin her biri dokuz birim kaybediyor. Sağ kefeye toplam 270 birimlik kaybı temsil eden yirmi yedi pul geliyor.",
        "Kayıp kazancı iki pul, yani yirmi birim aşıyor. Kazananların sayısı değişmediği hâlde karar hakkındaki görüşün değişti mi?",
      ],
    ],
  };
  add(
    "felsefenin-dogasi",
    "Islak sokağın iki nedeni",
    "İki olayda da alttaki taşları izle. Perde indiğinde elinde hangi gözlem kalıyor?",
    [
      ["Koşul", "Yağmur yağarsa bu sokak ıslanır. Peki ıslak bir sokak gördüğünde yağmur yağdığını kesin olarak söyleyebilir misin?"],
      ["Gözlem", "Taşların rengini izle. Su önce nerede görünüyor?"],
      [
        "Karşı örnek",
        "Yağmur yağmadan sulama borusundan gelen su da taşı ıslatabilir. Islaklık tek başına yağmuru zorunlu kılmaz.",
      ],
    ],
    (g, t) => {
      const {ctx, colors, choice} = g;
      const sky = ctx.createLinearGradient(0, 63, 0, 251);
      sky.addColorStop(0, "#263d54");
      sky.addColorStop(1, "#648d96");
      g.rect(40, 63, 720, 192, sky);
      for (let i = 0; i < 9; i++) {
        const x = 45 + i * 80, y = 185 - i % 3 * 20;
        g.rect(x, y, 74, 245 - y, "#2f515d");
        for (const j of [15, 44]) g.rect(x + j, y + 14, 15, 19, i % 4 ? "#567585" : "#e8bf88");
      }
      if (choice) {
        g.path([[64, 102], [195, 102], [195, 136]], black, 20);
        g.path([[64, 102], [195, 102], [195, 136]], "#b6cbc8", 12);
        g.rect(180, 129, 30, 12, brass);
        for (let i = 0; i < 32; i++) {
          const q = (t * 2 + i / 32) % 1;
          g.circle(195 + 205 * q, 143 + 105 * q * q, 3 + q, "#b8e7ff");
        }
      } else {
        for (let i = 0; i < 75; i++) {
          const y = 72 + (i * 57 + 571 * t) % 162;
          const x = 90 + (i * 79) % 633;
          g.line(x, y, x - 5, y + 12, "#aedbf7", 2);
        }
      }
      for (let i = 0; i < 7; i++) {
        const x = 75 + i * 93;
        const start = choice ? .08 + Math.abs(3 - i) * .122 : .12;
        const wet = g.phase(t, start, start + .20);
        g.rect(x, 247, 89, 42, "#a48267");
        if (!wet) continue;
        const left = x + (i < 3 && choice ? 89 * (1 - wet) : 0);
        g.rect(left, 247, 89 * wet, 42, "#467b91");
        g.line(left, 249, left + 89 * wet, 249, "#b4e5fa", 3);
        g.line(left + 12 * wet, 263, left + 51 * wet, 263, colors.blue, 3);
        g.line(left + 51 * wet, 278, left + 73 * wet, 278, colors.blue, 2);
      }
      const curtain = g.phase(t, .68, .95);
      if (curtain) {
        const y = 63 + 184 * curtain;
        g.rect(40, 63, 720, y - 63, "#263841");
        for (let x = 50; x < 760; x += 24) g.rect(x, 63, 9, y - 63, "#2b404b");
        g.line(40, y, 760, y, brass, 5);
      }
      if (curtain === 1) {
        g.text(400, 141, "Taşlar ıslak.", 30, colors.paper, "center");
        g.text(400, 186, "Suyun kaynağı belli mi?", 23, colors.gold, "center");
      }
      cap(g, curtain ? "Yalnızca son kareyi gören biri ne söyleyebilir?" : choice ? "Su hangi taşa önce ulaştı?" : "Damlalar kaç taşın üstüne düşüyor?");
    },
    ["Yağmur", "Sulama borusu"],
    [
      "Yağmur tüm taşları ıslattı. Perde inince yağmurun izini başka bir kaynaktan gelen suyun izinden ayırabilecek misin?",
      "Taşlar yine ıslak. Bu kez su borudan geliyor. Taşların son görünümü tek başına yağmur yağdığını göstermiyor.",
    ],
  );
  add(
    "felsefi-dusunce-deneyleri",
    "Hangi sırada olacağını bilmiyorsun",
    "Beş kesimin paylarını görebilirsin ama kendi yerini öğrenemeyeceksin. En küçük payı yükseltmekle payları eşitlemek hep aynı seçime mi götürür?",
    [
      ["Kuralını önceden yaz", "Açılan her sütun bir kesimin payı. Hangi kesimde olacağını bilmeden karar verirken en az alanı mı, paylar arasındaki farkı mı izleyeceksin?"],
      ["Açılan payları karşılaştır", "Her tam pul 10 birim. İlk üç kesim dörder pul aldı. Öteki iki kesimin paylarını da görmeden bütün payların eşit olduğuna karar verebilir misin?"],
      ["İki ölçütü ayrı tut", "Beş pay da 40. En az alan 40 birim alıyor. En yüksek ve en düşük pay arasındaki fark sıfır. Bu iki sayıyı B için de bul."],
    ],
    (g, t) => {
      const shares = g.choice ? [45, 50, 60, 75, 100] : [40, 40, 40, 40, 40];
      const min = shares[0], max = shares[4];
      g.text(400, 46, "Tam pul 10  ·  Yarım pul 5  ·  Yerini bilmiyorsun", 22, ivory, "center");
      shares.forEach((value, i) => {
        const x = 104 + 98 * i;
        const p = g.phase(t, i * .16, i * .16 + .15);
        const c = i ? brass : g.colors.teal;
        g.rect(x - 42, 76, 84, 196, "#12252e");
        g.ctx.save();
        g.ctx.beginPath();
        g.ctx.rect(x - 42, 238 - p * 196, 84, p * 196);
        g.ctx.clip();
        for (let k = 0; k * 10 < value; k++) {
          const y = 231 - 15 * k, width = Math.min(1, (value - 10 * k) / 10) * 68;
          g.rect(x - 34, y - 12, width, 12, c);
          g.line(x - 31, y - 10, x - 37 + width, y - 10, "#fff4cc", 2);
          for (let a = 6; a < width - 1; a += 7) g.line(x - 34 + a, y - 6, x - 34 + a, y - 2, black, 1);
        }
        g.ctx.restore();
        if (p < 1) {
          const h = (1 - p) * 196;
          g.rect(x - 42, 76, 84, h, "#724848");
          for (let j = 0; j < 6; j++) g.rect(x - 42 + j * 14, 76, 6, h, "#92534d");
          g.line(x - 42, 76 + h, x + 42, 76 + h, brass, 4);
        }
        g.text(x, 277, p === 1 ? value : "?", 26, p === 1 ? c : stone, "center");
      });
      const count = shares.filter((s, i) => t >= i * .16 + .15).length;
      g.text(645, 113, "Açılan pay", 20, ivory, "center");
      g.text(645, 147, count + " / 5", 26, ivory, "center");
      if (count === 5) {
        const y = 234 - 1.5 * min;
        g.line(65, y, 65 + 477 * g.phase(t, .79, .95), y, g.colors.paper, 2);
        g.text(645, 206, "En az  " + min, 22, g.colors.teal, "center");
        if (t > .9) g.text(645, 250, "Fark  " + (max - min), 22, brass, "center");
      }
      cap(g, count < 5 ? "Bütün payları görmeden hangi yargıyı verebilirsin?" : "Beyaz çizgi en düşük payın hizasında.");
    },
  );
  scenes["felsefi-dusunce-deneyleri"].choices = {
    label: "Sınama",
    options: ["A düzeni", "B düzeni"],
    results: [
      "A’da beş kesim de 40 alıyor. En küçük pay 40, en büyük payla farkı sıfır. Toplam 200 birim dağıtılıyor.",
      "B’de paylar 45, 50, 60, 75 ve 100. En küçük pay 45, en büyük payla farkı 55. Toplam 330 birim dağıtılıyor.",
    ],
    captions: [
      null,
      [
        "Yine hangi kesime düşeceğini bilmiyorsun. Bu kez yarım pul 5 birim gösteriyor.",
        "İlk üç pay 45, 50 ve 60. Yalnız bu üçünü görmüşken 15 birimlik farkın son iki pay açılınca ne olacağını düşün.",
        "Beş pay 45, 50, 60, 75 ve 100. A’ya göre en düşük pay 5 birim arttı. En büyük ve en küçük pay arasındaki fark ise 55 birime çıktı.",
      ],
    ],
  };
  add(
    "fenomenoloji-ve-varolusculuk",
    "Açık kapıya varabilmek",
    "A gündüz, B gece çalışıyor. Yazılı izinleri aynı. Açılış saatindeki çizgiyi yukarıdan aşağıya oku.",
    [
      ["İzin", "Atölyenin kapısı ikisine de aynı saatlerde açıktır."],
      [
        "Gün",
        "Saat 14.00’te A işte. Gece çalışan B ise henüz işe gitmediği için atölyeye gelebiliyor.",
      ],
      ["Olanak", "İki üyenin de yazılı izni var. Gündüz açılan kapıya yalnız B ulaşabiliyor. A’nın bu imkândan yararlanması için ne değişmeli?"],
    ],
    (g, t) => {
      const { colors, choice } = g;
      const at = (choice ? 20 : 14);
      const hourNow = 12 + (at - 12) * g.phase(t, 0, .47);
      const timeX = hour => 188 + (hour - 12) * 54;
      g.text(400, 43, "Atölye " + (choice ? "20.00’de" : "14.00’te") + " açılıyor", 23, ivory, "center");
      for (let h = 12; h <= 22; h += 2) {
        g.text(timeX(h), 97, h + ".00", 18, h === at ? colors.gold : ivory, "center");
      }
      // İki satırda da aynı düşey çizgi aynı saate denk gelir.
      const band = (from, to, y, free) => {
        const x = timeX(from), w = timeX(to) - x;
        g.rect(x, y, w, 37, free ? "#7adacc" : "#805344");
        const center = from === 18 ? timeX(21) : x + w / 2;
        g.text(center, y + 25, free ? "Serbest" : "İşte", 20, free ? black : colors.paper, "center");
      };
      band(12, 18, 112, false);
      band(18, 22, 112, true);
      band(12, 20, 162, true);
      band(20, 22, 162, false);
      for (const [s,y] of [["A", 138], ["B", 188]]) g.text(131, y, s, 25, ivory);
      const tick = timeX(hourNow);
      g.line(tick, 109, tick, 204, "#122326", 8);
      g.line(tick, 109, tick, 204, colors.gold, 4);
      g.path([[tick - 10, 104], [tick + 10, 104], [tick, 116]], null, 0, colors.gold, true);
      const open = g.phase(t, .47, .60);
      const walk = g.phase(t, .59, .96);
      g.rect(361, 221, 78, 82, "#507284", ivory, 3);
      g.rect(361, 221, 78 * (1 - open * .85), 82, "#855946");
      for (const [who, from, dir, canWalk, color] of [["A", 153, 1, choice, clay], ["B", 647, -1, !choice, stone]]) {
        const x = from + (canWalk ? 247 * walk : 0) * dir;
        person(g, x, 299, color, 1.13);
        g.text(x, 292, who, 19, black, "center");
      }
      cap(g, t < .47 ? "Aynı izin, farklı çalışma saatleri" : choice ? "20.00   ·   A serbest, B işte" : "14.00   ·   A işte, B serbest");
    },
  );
  scenes["fenomenoloji-ve-varolusculuk"].choices = {
    label: "Atölyenin açık olduğu saat",
    options: ["Gündüz", "Akşam vardiyasından sonra"],
    results: [
      "Saat 14.00’te A çalışıyor. Yazılı izinleri aynı olsa da yalnız B atölyeye gelebiliyor.",
      "Saat 20.00’de A serbest, B ise gece vardiyasında. Yazılı izinleri değişmediği hâlde bu kez yalnız A atölyeye gelebiliyor.",
    ],
    captions: [
      null,
      [
        "İki üyenin vardiyaları farklı. Kapının akşam açıldığını varsay.",
        "A işten çıkıp kapıya yürürken B’nin gece vardiyası başlamış oluyor.",
        "Saat 20.00’de A serbest, B ise gece vardiyasında. Yazılı izinleri değişmediği hâlde bu kez yalnız A atölyeye gelebiliyor.",
      ],
    ],
  };
  add(
    "helenistik-felsefe",
    "Yelkeni gördün. Gemiyi tanıdın mı?",
    "Liman defterine göre beklediğin geminin gövdesinde yan yana iki halka var. Ufukta beliren yelkeni izle. Kayıttaki işareti seçersen hangi soruya bir yanıt bulmuş olursun?",
    [
      [
        "Görüneni tarif et",
        "Önce yalnızca görebildiğini söyle. “Bir yelken görünüyor” cümlesinden “Bizim gemimiz geliyor” sonucuna geçerken neyi varsaydın?",
      ],
      [
        "Kayda bak",
        "Sis gövdeyi örtüyor. Bir işaret seçememen, orada hiçbir işaret bulunmadığını gösterir mi?",
      ],
      [
        "İki iddiayı ayır",
        "Yelken hâlâ açıkta. Beklediğin geminin kimliği ve bugün yanaşıp yanaşmayacağı konusunda hangi ek bilgilere ihtiyacın var?",
      ],
    ],
    (g, t) => {
      const c = g.ctx, x = 99 + 203 * t;
      const y = 202 + 41 * t + 3 * Math.sin(5 * Math.PI * t);
      const scale = 0.48 + 1.22 * t;
      const clear = g.choice ? g.phase(t, 0.32, 0.63) : 0;
      const sun = "#ffce91", ink = "#443830";
      const rings = (cx, cy, r, line, hue) => {
        for (const sign of [-1, 1]) g.circle(cx + sign * 1.31 * r, cy, r, null, hue, line);
      };
      const sky = c.createLinearGradient(0, 63, 0, 239);
      sky.addColorStop(0, "#224459");
      sky.addColorStop(0.75, "#e5946a");
      sky.addColorStop(1, "#736451");
      g.rect(40, 63, 445, 258, sky);
      g.circle(362, 136, 30, sun);
      g.path([[41, 184], [92, 149], [165, 173], [211, 150], [311, 191], [41, 202]], null, 0, "#664d51", true);
      g.rect(40, 186, 445, 135, "#154455");
      for (let k = 0; k < 18; k++) {
        const w = 18 + k * 2.4 + 8 * Math.sin(13 * t + k * 2);
        const a = 363 + 15 * Math.cos(16 * t + 3 * k);
        g.line(a - w / 2, 190 + k * 7, a + w / 2, 190 + k * 7, "#ba946b", 2);
      }
      g.rect(421, 217, 64, 16, clay);
      for (const k of [428, 474]) g.line(k, 234, k, 285, "#9a7456", 7);
      g.line(442, 105, 442, 217, ivory, 4);
      g.path([[444, 105], [482, 117], [444, 130]], null, 0, "#b6533a", true);
      c.save();
      c.translate(x, y);
      c.scale(scale, scale);
      ship(g, 0, 0);
      g.path([[4, -60], [35, -6], [4, -6]], null, 0, "#f3c28f", true);
      g.line(-42, -2, 44, -2, ink, 3);
      if (g.choice) rings(0, 10, 5, 2.1, "#fdf1cb");
      c.restore();
      // Sis geminin gövdesini örter. Görülmeyen bir işaretin yokluğu varsayılmaz.
      if (clear < 1) {
        const mist = c.createLinearGradient(0, y - 32 * scale, 0, y + 31 * scale);
        mist.addColorStop(0, "#92a9ab00");
        mist.addColorStop(0.43, "#8aa5ac");
        mist.addColorStop(0.83, "#618391");
        mist.addColorStop(1, "#61839100");
        c.save();
        c.globalAlpha = 1 - clear;
        g.rect(40, y - 32 * scale, 378, 63 * scale, mist);
        c.restore();
      }
      for (let j = 0; j < 3; j++) {
        const line = Array.from({ length: 89 }, (_, n) =>
          [43 + 5 * n, 286 + 12 * j + 3 * Math.sin(n * 0.47 - t * 16 + j * 2)]);
        g.path(line, j ? "#548291" : "#7db1ba", 2);
      }
      g.rect(499, 63, 261, 258, ivory);
      g.text(629, 101, "Liman kaydı", 22, ink, "center");
      rings(629, 140, 17, 5, ink);
      g.line(520, 181, 739, 181, "#a68f72", 2);
      g.text(629, 217, "Görünen işaret", 22, ink, "center");
      if (clear > 0.94) {
        const a = g.phase(t, 0.62, 0.83);
        rings(x + a * (629 - x), y + 10 * scale + a * (269 - y - 10 * scale), 8 + 9 * a, 4, "#14565c");
      } else g.text(629, 280, "?", 36, ink, "center");
      cap(g, t < 0.32 ? "Bir yelken var. Kimin gemisi?" : clear < 0.94 ?
        "İşaret seçilemiyor. Gemiyi tanıyabilir misin?" :
        "İşaret uyuyor. Peki gemi bugün yanaşır mı?");
    },
  );
  scenes["helenistik-felsefe"].choices = {
    label: "Gemide görebildiğin ayrıntı",
    options: ["Yalnız yelken", "Kayıttaki çift halka"],
    results: [
      "Sis gövdeyi örttü. İşaretin yokluğuna da varlığına da karar veremiyorsun. Bir yelken görmek geminin kimliğini belirlemeye yetmedi.",
      "Gövde işareti kayıtla eşleşti. Bu, geminin kimliğini destekliyor. Aynı işaret başka bir gemide de olabilir. Bugün yanaşacağını ise buradan çıkaramazsın.",
    ],
    captions: [
      null,
      [
        "Liman kaydında çift halka çizili. Ufukta gördüğün yelken, bu işareti taşıyan gemiye mi ait?",
        "Sis dağılırken gövdeye bak. Bir önceki koşulda veremediğin hangi kararı şimdi yeniden düşünebilirsin?",
        "Gemideki çift halka ile kaydı karşılaştır. Hangi gemi olduğu konusunda yeni bir ipucun var. Bu ipucu rıhtımın bugün açık olup olmadığını söylüyor mu?",
      ],
    ],
  };
  add(
    "hukuk-felsefesi",
    "Eşit pul, farklı dönüşüm",
    "Her pul bir ödeme aracı, her yeşil fiş bir geçiş hakkı. İki kişinin fişlerini ayrı ayrı say.",
    [
      ["Dağıt", "İki kişi de dört kaynak pulu alıyor."],
      [
        "Dönüştür",
        "Birinci kişi her pul için bir geçiş, ikinci kişi iki pul için bir geçiş elde edebiliyor.",
      ],
      [
        "Değerlendir",
        "Kaynağı eşitlemek ile erişilebilir geçişleri eşitlemek iki farklı adalet ölçütüne karşılık gelir.",
      ],
    ],
    (g, t) => {
      g.line(400,78,400,290,"#476372",2);
      let total = 0;
      for (let i = 0; i < 2; i++) {
        let x = 230 + i * 340;
        g.text(x,42,i ? "Bora" : "Ada",24,ivory,"center");
        person(g, x, 159, i ? clay : stone, 1.3);
        const cost = i && !g.choice ? 2 : 1;
        const n = 4 / cost;
        label(g, x, 79, cost + " pul → 1 geçiş");
        let count = 0;
        for (let j = 0; j < n; j++) {
          const step = g.phase(t * n - j, 0.04, 0.94);
          const dst = x + (j - (n - 1) / 2) * 42;
          for (let k = 0; k < cost; k++) {
            const start = x + (j * cost + k - 1.5) * 37;
            g.circle(start + (dst - start) * step, 190 + 56 * step, 9, brass);
          }
          if (step >= 1) {
            g.rect(dst - 15, 231, 30, 30, "#7faea7", ivory, 1);
            g.text(dst,253,String(j+1),19,black,"center");
            count++;
          }
        }
        total += count;
        label(g, x, 291, count + " geçiş  ·  " + (4 - count * cost) + " pul kaldı");
      }
      cap(g,"Toplam "+total+" geçiş  ·  Başlangıçta kişi başına dört pul");
    },
  );
  scenes["hukuk-felsefesi"].choices = {
    label: "İkinci kişinin geçiş bedeli",
    options: ["İki pul", "Bir pul"],
    results: [
      "Dörder pul ilk kişiye dört, ikinciye iki geçiş sağlar.",
      "Bedeller eşitlenince aynı dört pul her iki kişi için dört geçiş sağlar.",
    ],
    captions: [
      null,
      [
        "Her ikisinin de dört pulu var.",
        "İkinci kişinin de bir pula geçebildiğini varsay. Geçiş fişlerini tek tek say.",
        "Bedeller eşitlenince aynı dört pul her iki kişi için dört geçiş sağlar.",
      ],
    ],
  };
  add(
    "kant-felsefesi",
    "Sözün dayandığı güven",
    "Kitap sağdaki komşunun. Soldaki kişi onu ödünç almak için bir söz veriyor. Söz komşuya ulaştığında kitabın hangi yönde ilerlediğini izle.",
    [
      ["Maksim", "Kişinin davranırken benimsediği kurala maksim denir. Kitabı isteyen kişi içinden şöyle geçiriyor. “Kitabı almak için geri vermeyecek olsam da iade sözü veririm.”"],
      ["Genelleştir", "Bu maksimin herkesçe bilinen bir uygulama olduğunu düşün."],
      [
        "Sına",
        "Bu koşulda iade sözü güven yaratma işlevini kaybederse, kişinin kullandığı aracın kendi dayanağı zayıflar.",
      ],
    ],
    (g, t) => {
      const {choice, colors} = g;
      const statement = g.phase(t, .05, .38);
      const reply = g.phase(t, .47, .94);
      const gap = choice ? 104 * g.phase(t, .42, .72) : 0;
      g.text(400, 43, choice ? "Herkes bu kuralı biliyor" : "Bir kişinin verdiği söz", 23, ivory, "center");
      g.text(400, 105, "“Kitabı geri vereceğim.”", 25, colors.paper, "center");
      for (const [x,c,name] of [[155, stone, "Ödünç isteyen"], [645, clay, "Kitabın sahibi"]]) {
        person(g, x, 246, c, 1.62);
        g.text(x, 286, name, 20, ivory, "center");
      }
      // Söz ve kitap zıt yönlerde ilerliyor. Sözün güven vermediği koşulda kitap yerinde kalıyor.
      const end = 223 + 354 * statement;
      g.line(223, 140, end, 140, brass, 4);
      g.path([[end - 12, 131], [end, 140], [end - 12, 149]], brass, 4);
      if (gap) {
        g.line(400 - gap, 140, 400 + gap, 140, "#1c3039", 8);
        g.line(391, 131, 409, 149, colors.coral, 4);
        g.line(409, 131, 391, 149, colors.coral, 4);
      }
      const x = 564 - (choice ? 0 : 328 * reply);
      if (reply && !choice) {
        g.line(564, 246, x, 246, colors.teal, 3);
        g.path([[x + 11, 239], [x, 246], [x + 11, 253]], colors.teal, 4);
      }
      book(g, x, 209 - (choice ? 0 : 17 * Math.sin(reply * Math.PI)));
      cap(g, t < .43 ? "Söz kime ulaşıyor?" : choice ? "Söz güven vermiyor. Kitap sahibinde." :
        reply < 1 ? "Söze güvenen komşu kitabı uzatıyor" : "Kitap el değiştirdi. Söz tutulacak mı?");
    },
    ["Tek söz", "Genelleştirilmiş kural"],
    [
      "İade sözüne güvenilen bu örnekte kitap karşı tarafa ulaşıyor. Verilen söz ödünç almayı mümkün kılıyor.",
      "Gerçeğe aykırı iade sözünün herkesçe bilindiği örnekte kitap ilk sahibinin yanında kalıyor. Söz, ödüncü sağlayacak güveni yaratmıyor.",
    ],
  );
  add(
    "mantik-ve-argumantasyon",
    "Lamba bize ne söyler?",
    "Alarmdan ışığa giden iki koşullu önermeyi geriye doğru oku.",
    [
      ["Koşullar", "İki koşulu doğru kabul et. Alarm çalarsa bekçi uyanır. Bekçi uyanırsa ışık yanar. Okların yönü bu iki öncülü gösteriyor."],
      ["Gözlem", "Işık sönük. Bekçi uyanmış olsaydı ışığın yanması gerekirdi. Demek ki bekçi uyanmadı."],
      ["Sonuç", "Bekçi uyanmadıysa alarm da çalmamıştır. Bu iki adımda her koşulun sonucunu yadsıyarak başlangıca döndün."],
    ],
    (g, t) => {
      const xs = [152, 400, 648];
      const status = g.choice ? ["?", "?", "Yanıyor"] : ["Çalmadı", "Uyanmadı", "Sönük"];
      const labels = ["Alarm", "Bekçi", "Işık"];
      xs.forEach((x, i) => {
        g.text(x, 98, labels[i], 21, ivory, "center");
        g.circle(x, 167, 45, "#132731", stone, 2);
        if (i === 0) {
          g.circle(x, 167, 25, null, brass, 3);
          g.line(x, 167, x + 12, 159, brass, 3);
          g.line(x, 167, x - 3, 150, brass, 3);
          for (const side of [-1, 1]) g.line(x + 14 * side, 139, x + 27 * side, 149, brass, 6);
        } else if (i === 1) person(g, x, 195, stone, 1.25);
        else {
          g.circle(x, 161, 22, g.choice ? brass : null, ivory, 3);
          g.rect(x - 11, 184, 22, 11, stone);
        }
        if (i < 2) {
          const u = g.phase(t, i * 0.15, (i + 1) * 0.15), X = x + 57 + 132 * u;
          g.line(x + 57, 167, X, 167, g.colors.teal, 3);
          if (u > 0) g.path([[X - 11, 158], [X, 167], [X - 11, 176]], g.colors.teal, 3);
        }
        if (t >= (2 - i) * 0.29 + 0.3) g.text(x, 241, status[i], 20, g.colors.gold, "center");
      });
      if (t >= 0.3) {
        if (!g.choice) {
          const x = 648 - 496 * g.phase(t, 0.3, 0.88);
          g.line(x, 274, 648, 274, g.colors.coral, 4);
          g.path([[x + 14, 266], [x, 274], [x + 14, 282]], g.colors.coral, 4);
        } else {
          // Aynı ışık durumunu iki farklı başlangıçla üreten iki olası dünya.
          const q = g.phase(t, 0.3, 0.93);
          for (const k of [-1, 1]) {
            const y = 276 + k * 17;
            g.line(648, 276, 648 - 290 * q, 276 + k * 17 * q, k === 1 ? g.colors.coral : g.colors.teal, 3);
            if (q > 0.85) g.text(320, y + 6, k === 1 ? "Alarm çalmadı" : "Alarm çaldı", 18, ivory, "right");
          }
        }
      }
      cap(g, t < 0.55 ? "Öncüller   •   Alarm  →  bekçi  →  ışık" :
        g.choice ? "Aynı gözlem iki olasılıkla da uyumlu" : "Gözlemden geriye doğru iki adım");
    },
  );
  scenes["mantik-ve-argumantasyon"].choices = {
    label: "Son gözlem",
    options: ["Işık sönük", "Işık yanıyor"],
    results: [
      "Sönük ışıktan iki koşullu öncül yoluyla alarmın çalmadığı çıkar.",
      "Alarm çalsa da çalmasa da ışık yanabilir. Yalnız bu gözlemle alarm hakkında kesin bir sonuca ulaşamazsın.",
    ],
    captions: [
      null,
      [
        "Alarm çalarsa bekçi uyanır. Bekçi uyanırsa ışık yanar. Bu iki öncülü doğru kabul et.",
        "Işık yanıyor. Bekçi alarm çalmadan da uyanıp ışığı yakmış olabilir mi?",
        "Alarm çalmadan uyanan bir bekçi iki öncülle de tutarlı bir karşı örnektir. Yanan ışık alarmın çaldığını kanıtlamaz.",
      ],
    ],
  };
  add(
    "on-dokuzuncu-yuzyil-felsefesi",
    "Tabloyu kaldırmak için hangi gerekçe yeterli?",
    "Sergiyi gezen birinin kapıya doğru yürüyüşünü izle. Bir tabloyu beğenmemek, onu sergiden kaldırmak için yeterli bir gerekçe mi?",
    [
      ["İtiraz", "İki ziyaretçi sergi sorumlusuna tabloyu beğenmediklerini söylüyor. Bir başkası da çıkışa doğru yürüyor."],
      ["Geçiş", "Ziyaretçi tablonun önünden geçip kapıya varıyor. Resmi sevmeyenlerin sözü, onun yolunun kesildiğini göstermiyor."],
      ["Zarar ilkesi", "Mill’in zarar ilkesini bu duruma uygula. Tabloyu kaldırmak isteyenler başkalarının hangi özgürlüğünün kısıtlandığını gösterebilir mi?"],
    ],
    (g, t) => {
      const blocked = g.choice === 1;
      const mount = g.phase(t, 0, 0.32);
      const walk = g.phase(t, 0.21, 0.91);
      const x = 106 + walk * (blocked ? 390 : 515);
      const frame = 285 + (blocked ? 328 : 0) * mount;
      const base = 216 + (blocked ? 83 : 0) * mount;
      g.rect(559, 117, 108, 185, "#8ac8c9", ivory, 5);
      g.circle(637, 154, 13, "#fff4bd");
      g.path([[560, 245], [580, 179], [628, 232], [665, 201], [665, 302], [560, 302]], null, 0, "#478b81", true);
      label(g, 613, 100, "Çıkış");
      for (const px of [98, 146]) person(g, px, 168, stone, 0.85);
      g.rect(frame - 82, base - 111, 164, 111, "#a36959", brass, 6);
      g.circle(frame + 41, base - 80, 15, ivory);
      g.path([[frame - 76, base - 6], [frame - 41, base - 83], [frame, base - 35],
        [frame + 21, base - 60], [frame + 76, base - 6]], null, 0, "#456b71", true);
      g.line(frame - 70, base - 5, frame + 70, base - 5, ivory, 2);
      const stride = Math.sin(walk * 12 * Math.PI);
      const y = 266 - Math.abs(stride) * 4;
      for (const sign of [-1, 1]) {
        const offset = sign * 16 * stride;
        g.line(x, y - 1, x + offset, 298, sign === 1 ? stone : "#54787f", 10);
        g.line(x + offset, 298, x + offset + 7, 298, ivory, 5);
      }
      g.line(x, y - 23, x, y, g.colors.teal, 24);
      g.circle(x, y - 51, 13, ivory);
      g.circle(x + 6, y - 52, 2, black);
      g.line(x, y - 26, x - 16 * stride, y - 3, "#439e99", 8);
      for (let k = 118; k < x - 20; k += 31) g.line(k, 291, k + 9, 291, brass, 3);
      cap(g, blocked ? "İtiraz  •  Çıkışa erişim" : "İtiraz  •  Eserin beğenilmemesi");
    },
  );
  scenes["on-dokuzuncu-yuzyil-felsefesi"].choices = {
    label: "Sergi hakkındaki itiraz",
    options: ["Eseri beğenmediler", "Çıkış kapandı"],
    results: [
      "Beğenmeyen üyelerin kaydı tek başına başkasına verilen bir zararı göstermez.",
      "Geçişin engellenmesi beğeni dışında gözlenebilir ayrı bir itiraz gerekçesidir.",
    ],
    captions: [
      null,
      [
        "Aynı tabloyu bu kez serginin çıkışına taşıyalım. Ziyaretçi yine kapıya doğru yürümeye başlıyor.",
        "Ziyaretçi çerçevenin önünde duruyor. Geçişi kapatan yerleşim, tabloyu seven birinin de çıkmasına engel olur.",
        "Mill’in zarar ilkesi açısından itirazın dayanağı değişti. Ziyaretçinin yolunu açmak için tabloyu kaldırmak mı gerekir, başka bir duvara taşımak yeter mi?",
      ],
    ],
  };
  add(
    "orta-cag-ve-islam-felsefesi",
    "Pamuk ve ateş örneği",
    "Bir gözlem dizisi ile o dizinin zorunlu olduğuna dair savı ayır.",
    [
      ["Önce", "Pamuk ateşe yaklaştırılır. Çizim geleneksel bir düşünce örneğini canlandırır."],
      ["Sonra", "İki renk kaydını karşılaştır. Pamukta gördüğün değişikliği hangi anda fark ettin?"],
      [
        "Zorunluluk",
        "Bir olayın her gözlemde aynı biçimde gerçekleştiğini söylemekle başka türlü olmasının imkânsız olduğunu söylemek arasında nasıl bir fark var?",
      ],
    ],
    (g, t) => {
      const { choice, ctx, colors } = g;
      const move = g.phase(t, .1, .61);
      const x = 158 + (choice ? 0 : 188) * move;
      const char = choice ? 0 : g.phase(t, .63, .87);
      const light = ctx.createRadialGradient(350, 197, 10, 350, 197, 142);
      light.addColorStop(0, "#ce623853");
      light.addColorStop(1, "#ce623800");
      g.rect(45, 63, 444, 254, light);
      g.rect(61, 274, 404, 13, "#735341", "#db955b");
      g.path([[297, 227], [405, 227], [385, 274], [315, 274]], brass, 3, "#8b5b45", true);
      for (let i = 0; i < 4; i++) {
        const cx = 313 + 24 * i;
        const h = 53 + 23 * Math.sin(t * 33 + i * 2);
        const drift = 10 * Math.cos(t * 21 + i);
        for (const [scale, color] of [[1, "#ed7640"], [.66, "#ffd061"], [.28, "#fff0bd"]]) {
          ctx.beginPath();
          ctx.moveTo(cx, 226);
          ctx.bezierCurveTo(cx - 40 * scale, 211, cx + drift, 228 - h * scale, cx + drift, 220 - h * scale);
          ctx.bezierCurveTo(cx + 16 * scale, 229 - h * .35 * scale, cx + 34 * scale, 213, cx, 226);
          ctx.fillStyle = color;
          ctx.fill();
        }
      }
      // Renk değişimi önce aleve bakan liflerde başlar.
      function cotton(cx, cy, amount, size) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(size, size);
        for (let i = 0; i < 12; i++) {
          const a = i * 2.4;
          const px = Math.cos(a) * (30 - i * 1.5);
          const py = Math.sin(a) * (21 - i);
          const u = Math.min(1, Math.max(0, (amount * 2 - .5 + py / 42) * 1.1));
          const rgb = [254 - u * 174, 242 - u * 178, 217 - u * 164].map(Math.round);
          g.circle(px, py, 18, "rgb(" + rgb + ")", "#92735140", 1);
        }
        ctx.restore();
      }
      const y = 128 + (choice ? 0 : 27) * move;
      g.line(69, y, x - 12, y, "#96acb0", 6);
      cotton(x, y, char, 1);
      g.text(268, 42, "Pamuk ve alev", 23, ivory, "center");
      g.rect(494, 63, 266, 258, "#172833", stone, 1);
      g.text(627, 103, "Renk kaydı", 23, ivory, "center");
      g.line(511, 125, 745, 125, "#506973");
      for (const [py, name, amount] of [[175, "Başlangıç", 0], [257, "Şimdi", char]]) {
        g.text(521, py + 7, name, 20, colors.paper);
        cotton(680, py, amount, .88);
      }
      cap(g, t < .63 ? "Alevle pamuk arasındaki boşluğu izle" : t < .87 ? "İki renk kaydını karşılaştır" :
        choice ? "Bu kayıtta pamuk açık renk kaldı" : "Bu kayıtta pamuk karardı");
    },
  );
  scenes["orta-cag-ve-islam-felsefesi"].choices = {
    label: "İki olay arasındaki uzaklık",
    options: ["Pamuk yaklaşıyor", "Arada mesafe kalıyor"],
    results: [
      "Pamuk aleve yaklaştığında yüzeyinin karardığını görüyoruz.",
      "İkinci kayıtta kararma gözlenmedi. Karşılaştırma, gözlenen olay sırası ile zorunluluk savının ayrı olduğunu gösterir.",
    ],
    captions: [
      null,
      [
        "Bu temsilde pamuk ilk yerinde kalıyor.",
        "Ateş görünürken pamuk onun yanına taşınmıyor. Son görünümde rengini kontrol et.",
        "İkinci kayıtta kararma gözlenmedi. Karşılaştırma, gözlenen olay sırası ile zorunluluk savının ayrı olduğunu gösterir.",
      ],
    ],
  };
  // İki yol da aynı kapıya çıkar. Hangi köprüden geçildiğini yürünmüş iz gösterir.
  add(
    "platon-felsefesi",
    "Rehber yolu biliyor mu?",
    "Kent kapısından çıkıp karşı kıyıdaki tapınağa gidiyorsun. Rehber iki köprüden birini seçecek. Yalnız varış noktasını görseydin seçimini anlayabilir miydin?",
    [
      ["Ortak sokak", "Kapıdan ilk kavşağa kadar iki yolculuğun izleri aynı. Hangi köprünün açık olduğunu nasıl anlayabilirsin?"],
      ["Yol ayrımı", "Ortadaki köprünün girişini kontrol et. Turkuaz iz hangi sokağa sapıyor? Rehberin seçiminin gerekçesi ne olabilir?"],
      ["Aynı hedef", "İki izi üst üste düşündüğünde tapınağa çıkan son iki yol nerede birleşiyor? Rehberin bu kenti ne kadar iyi bildiğini sınamak için yeni bir soru tasarla."],
    ],
    (g, t) => {
      const { paper, muted, coral, gold, teal } = g.colors;
      const closed = !!g.choice, bridge = closed ? 84 : 166;
      const path = [[96,282],[210,282],[210,bridge],[445,bridge],[445,166]].slice(0,closed?5:4);
      g.rect(0,0,800,400,"#0e202b");
      g.rect(26,26,490,294,"#1a363a",stone,1);
      g.rect(260,27,66,292,"#1d4c64");
      for (let i=0;i<10;i++) {
        const x = 269+29*(i%2), y = 35+i*27;
        const ripple = Math.sin(t*16+i)*3;
        g.path([[x,y],[x+8,y+ripple],[x+16,y],[x+23,y+ripple]],"#72abb8",2);
      }
      // Kentin avluları ve iki köprü.
      for (const [x,y] of [[70,86],[141,86],[70,178],[141,178],[374,125],[374,240],[460,253]]) {
        g.rect(x-19,y-21,44,49,"#112a30");
        g.rect(x-23,y-25,44,49,"#345051",stone,1);
        g.rect(x-16,y-18,31,34,"#223e40","#476364",2);
        g.line(x-19,y-22,x-19,y+18,ivory,1);
      }
      for (const [x,y] of [[50,133],[102,127],[142,233],[79,236],[482,205],[413,268],[480,62],[234,45]]) {
        g.circle(x+3,y+4,12,"#122c30");
        g.circle(x,y,10,"#2f685d","#669880");
        g.circle(x-3,y-3,4,"#84ab79");
      }
      const roads = [[[96,282],[210,282],[210,84],[445,84],[445,166]],[[210,166],[445,166]]];
      for (const road of roads) {
        g.path(road,"#202c2e",23);
        g.path(road,"#7e755e",17);
        g.path(road,"#ac9771",8);
      }
      for (const yy of [84,166]) {
        const c = closed && yy===166 ? "#705249" : "#e3bd84";
        g.rect(249,yy-13,88,26,"#614839",c,2);
        for(let x=253;x<337;x+=8) g.line(x,yy-9,x,yy+9,c,5);
      }
      if (closed) {
        g.circle(245,166,17,"#3a2630",coral,3);
        g.line(237,158,253,174,coral,4);
        g.line(253,158,237,174,coral,4);
      }
      g.rect(65,265,27,35,"#28383b",brass,3);
      g.line(65,265,92,265,ivory,5);
      g.line(75,282,75,300,ivory,5);
      g.text(78,252,"Kapı",20,paper,"center");
      for (let x=426;x<=464;x+=12) g.rect(x,120,6,25,ivory);
      g.path([[415,119],[445,101],[475,119]],brass,2,ivory,true);
      g.line(417,146,473,146,brass,5);
      g.text(447,207,"Tapınak",20,paper,"center");
      const lengths = path.slice(1).map(([x,y],i)=>Math.hypot(x-path[i][0],y-path[i][1]));
      const distance = lengths.reduce((sum,len)=>sum+len,0)*t;
      let remains = distance, point = path[0];
      for (let i=0;i<lengths.length;i++) {
        const [x,y]=path[i], [xx,yy]=path[i+1], f=Math.min(1,remains/lengths[i]);
        point=[x+(xx-x)*f,y+(yy-y)*f];
        g.line(x,y,...point,"#123e43",10);
        g.line(x,y,...point,teal,5);
        g.circle(x,y,5,teal);
        remains-=lengths[i];
        if (remains<=0) break;
      }
      g.circle(...point,15+3*Math.sin(14*Math.PI*t),null,gold,2);
      g.circle(...point,9,gold,black,3);
      g.text(546,62,"Orta köprü",23,paper);
      g.text(546,103,closed?"Kapalı":"Açık",29,closed?coral:teal);
      g.line(546,128,768,128,"#4e6a70",2);
      const crossed=lengths[0]+lengths[1]+127;
      const log = [[0,"Kent kapısı"],[114,"İlk kavşak"],[crossed,closed?"Üst köprü":"Orta köprü"],[lengths.reduce((a,b)=>a+b,0),"Tapınak"]];
      g.line(558,165,558,288,"#4e6a70",4);
      for (const [j,[at,what]] of log.entries()) {
        const y=165+j*41, reached=distance>=at;
        g.circle(558,y,8,reached?teal:black,reached?teal:stone,2);
        g.text(581,y+7,what,22,reached?paper:muted);
      }
      g.text(400,370,point[0]<260 ? "Hangi geçit açık?" : point[0]<=326 ? "İki kıyı arasında" : "Aynı adrese hangi yoldan geldin?",24,gold,"center");
    },
    ["İlk güzergâh", "Kestirme kapalı"],
    [
      "Rehber orta köprüden geçti ve tapınağa ulaştı. Doğru bir tahmin de seni buraya getirebilirdi. Hangi soruyla yolu nasıl bulduğunu öğrenirsin?",
      "Orta köprü kapalıyken rehber üst köprüden geçip tapınağa indi. Yeni yol da işe yaradı. Seçimini hangi bağlantılara dayanarak yaptığını hâlâ sorman gerekiyor.",
    ],
  );
  add(
    "pragmatizm",
    "İki sulama ölçütü",
    "“En iyi sulama” iddiasını iki farklı gözlenebilir sonuca çevir.",
    [
      ["İki deneme", "Dört eş kabı aynı süre boyunca doldur. Baştaki soru, suyun kaplara eşit dağılıp dağılmadığı."],
      ["Eşitlik", "Her kapta üç birim su var. Dört kabın yüzeyini bir çizgiyle birleştirdiğinde çizginin eğimi ne oluyor?"],
      [
        "Tasarruf",
        "En dolu ve en boş kap arasındaki fark sıfır. Bu koşulda toplam on iki birim su kullanıldı. Daha az suyla aynı eşitliği koruyup koruyamayacağını nasıl sınarsın?",
      ],
    ],
    (g, t) => {
      const units = g.choice ? [1, 2, 2, 3] : [3, 3, 3, 3];
      const fill = g.phase(t, 0.09, 0.8);
      const total = units.reduce((sum, n) => sum + n, 0);
      const xs = [161, 315, 469, 623];
      g.line(140, 87, 646, 87, stone, 8);
      units.forEach((n, i) => {
        const x = xs[i], y = 259 - 30 * n * fill;
        g.line(x, 87, x, 111, brass, 12);
        g.path([[x - 42, 143], [x - 42, 263], [x + 42, 263], [x + 42, 143]], ivory, 3);
        if (fill > 0) {
          g.rect(x - 39, y, 78, 259 - y, "#4888ab");
          g.line(x - 38, y, x + 38, y, g.colors.teal, 3);
        }
        const front = g.phase(t, 0, 0.09), end = g.phase(t, 0.71, 0.8);
        if (end < 1) g.line(x, 113 + end * (y - 113), x, 113 + front * (y - 113), g.colors.blue, 3 * n);
        for (let j = 1; j <= 3; j++) g.line(x - 40, 259 - 30 * j, x - 27, 259 - 30 * j, ivory, 2);
        if (fill === 1) label(g, x, 292, n + " birim");
      });
      const q = g.phase(t, 0.8, 0.99);
      if (q) {
        const y = 259 - 30 * units[0];
        g.line(xs[0], y, xs[0] + 462 * q, y, brass, 3);
        if (g.choice) g.line(xs[3], y, xs[3], y - 60 * q, brass, 4);
      }
      cap(g, fill < 1 ? "Her çentik bir birim" :
        "Toplam  " + total + " birim     •     Düzey farkı  " + (units[3] - units[0]) + " birim");
    },
    ["Eşit dağıtım", "Az su"],
    [
      "Dört kabın her birinde üç birim var. Eşit dağılım için toplam 12 birim harcanıyor.",
      "Kaplarda sırasıyla 1, 2, 2 ve 3 birim var. Toplam harcama sekize düşerken en dolu ve en boş kap arasında iki birim fark oluşuyor.",
    ],
  );
  scenes.pragmatizm.choices.captions = [null, [
    "Aynı dört kabı bu kez daha az su harcayan düzenekle doldur. Ölçüm süresi yine aynı.",
    "İlk kapta bir, ortadaki iki kapta ikişer, son kapta üç birim var. En az su alan kaptan yatay bir çizgi çek.",
    "Sekiz birim su kullandın. Yatay çizgi ile son kaptaki suyun yüzeyi arasında iki birim var. Eşitlik ve tasarruf ölçütleri aynı düzeni seçtiriyor mu?",
  ]];
  add(
    "rasyonalist-felsefe",
    "Kitap başka yerde olabilir mi?",
    "Kitabın yerine ve yukarıdaki pulların toplamına bak. Hangi yargı eşyanın yer değiştirmesinden etkilenir?",
    [
      ["Olgu", "Kitap masanın üzerindedir. Bu, gösterilen ilk durumda doğrudur."],
      ["Olası durum", "Kitabı rafa taşımayı düşünmek çelişki doğurmaz. Pulların yerini de değiştir. İki pula iki pul eklediğinde toplam yine dört mü?"],
      [
        "Gerekçe",
        "Kitabın masada oluşu olumsaldır, başka türlü olabilirdi. Oysa olağan aritmetikte 2 + 2 = 4 zorunlu bir doğrudur. Bunu yalnızca örnekleri sayarak kanıtlamış olmayız.",
      ],
    ],
    (g, t) => {
      const { colors, choice } = g;
      const combine = g.phase(t, .20, .89);
      g.text(400, 41, "Pulların sayısı ile kitabın yerini izle", 23, ivory, "center");
      for (let j = 0; j < 4; j++) {
        const x = 346 + 36 * j + (j < 2 ? -93 : 93) * (1 - combine);
        g.circle(x, 97, 15, j < 2 ? brass : colors.teal, ivory, 2);
        g.circle(x, 97, 9, null, black);
      }
      if (combine < .68) g.text(400, 107, "+", 30, ivory, "center");
      if (combine === 1) g.text(566, 106, "2 + 2 = 4", 24, ivory, "center");
      g.rect(115, 240, 247, 14, "#ac7152");
      g.rect(137, 254, 13, 48, "#ad7f62");
      g.rect(330, 254, 13, 48, "#ad7f62");
      g.rect(495, 185, 190, 13, "#ac7152");
      for (const x of [515, 655]) g.path([[x, 199], [x + 15, 199], [x, 218]], null, 0, stone, true);
      const landing = g.phase(t, .03, .33);
      const f = choice ? g.phase(t, .42, .92) : 0;
      const p = f * f * (3 - 2 * f);
      book(g, 165 + 74 * landing + 351 * p, 164 + 60 * landing - 55 * p - 42 * Math.sin(p * Math.PI));
      label(g, 239, 288, "Masa");
      label(g, 590, 245, "Raf");
      if (f > 0) {
        for (let i = 0; i < 13 * p; i++) {
          const u = i/13;
          g.circle(239 + 351 * u, 226 - 55 * u - 42 * Math.sin(u * Math.PI), 2.5, colors.gold);
        }
      }
      cap(g, landing < 1 ? "Kitap masaya iniyor" : f > 0
        ? f < 1 ? "Kitap rafa taşınıyor" : "Kitap artık rafta. Peki toplam değişti mi?"
        : "Kitap masada. Başka yerde olabilir miydi?");
    },
    ["Masa", "Raf"],
    [
      "Kitap masada kalıyor. Görünen yerleşim, kitapla rafın başka türlü düzenlenemeyeceğini göstermiyor.",
      "Kitap rafa taşınıyor. Çizim, başlangıçta doğru olan “Kitap masadadır” önermesinin başka bir durumda yanlış olabileceğini gösteriyor.",
    ],
  );
  add(
    "sokrates-oncesi-felsefe",
    "Gözden kaybolan ne?",
    "Aynı odun parçasının yanışına iki ayrı çerçeveden bak. Gördüğün değişimle varlık hakkında vardığın sonuç arasına hangi varsayımı koydun?",
    [
      ["İlk sınırı işaretle", "Kesik çizgi başlangıçtaki odunun yerini gösteriyor. Çizginin dışında kalan alanı da görebiliyorsun."],
      ["Bir izi takip et", "Odun kararırken duman halkaları çizginin dışına taşıyor. Odunun yerinde küçük kül parçaları beliriyor."],
      ["Savını denetle", "Odunun eski biçimi kayboldu. Bu gözlem neyin kalıcı olduğunu tek başına söylemiyor. Atomcu bir açıklama, görünmeyen parçaların yeniden düzenlendiğini öne sürer."],
    ],
    (g, t) => {
      const narrow = g.choice === 1, burn = g.phase(t, .05, .94);
      g.text(400, 45, narrow ? "Yalnız ilk sınırın içi" : "İlk sınır ve çevresi", 22, ivory, "center");
      g.rect(60, 71, 680, 226, narrow ? "#12232c" : "#253e48");
      const frame = [235, 197, 330, 91];
      g.ctx.save();
      if (narrow) {
        g.ctx.beginPath();
        g.ctx.rect(...frame);
        g.ctx.clip();
        g.rect(...frame, "#253e48");
      }
      for (let i = 0; i < 16; i++) {
        const u = (t - .04 * i) * 1.45;
        if (u < 0 || u >= 1) continue;
        const x = 410 + 44 * u + (i % 2 ? 1 : -1) * (35 + 115 * u + 23 * Math.sin(8 * u + i));
        const y = 239 - 137 * u - 16 * Math.sin(4 * u + i);
        g.ctx.globalAlpha = Math.sin(Math.PI * u);
        g.circle(x, y, 5 + 16 * u, "#8dabad", "#c7d6d2", 2);
        g.circle(x + 12, y - 5, 4 + 9 * u, "#8dabad");
      }
      g.ctx.globalAlpha = 1;
      for (let j = 0; j < 29; j++) {
        const x = 254 + j * 10, h = burn * (8 + 10 * (1 + Math.sin(j * 7)));
        g.path([[x - 9, 281], [x, 281 - h], [x + 14, 281]], null, 0, j % 2 ? stone : ivory, true);
      }
      if (burn < 1) {
        g.ctx.save();
        g.ctx.translate(400, 280);
        g.ctx.scale(1 - burn, 1 - burn);
        const bark = burn < .36 ? "#985436" : "#4c3931";
        g.rect(-125, -75, 244, 75, bark, "#bc7a54", 3);
        g.circle(119, -37, 37, bark, "#bc7a54", 3);
        for (let i = 1; i < 5; i++) g.line(-115, -i * 15, 98, -i * 15 - 3, "#2d2525", 3);
        g.circle(-122, -37, 37, "#e2a65f", "#6f402c", 4);
        for (let i = 0; i < 4; i++) g.circle(-122, -37, 5 + i * 8, null, "#86513a", 2);
        g.ctx.restore();
      }
      for (let j = -2; j <= 2; j++) {
        const x = 400 + 47 * j * (1 - burn), y = 215 + 56 * burn;
        const f = Math.sin(burn * Math.PI), h = f * (40 + 16 * Math.cos(26 * t + j * 5));
        g.path([[x - 24 * f, y], [x - 17 * f, y - h * .5], [x + 15 * Math.sin(27 * t + j), y - h], [x + 23 * f, y]], null, 0, "#ff894d", true);
        g.circle(x, y - 5 * f, 12 * f, "#ffd974");
      }
      g.ctx.restore();
      g.ctx.save();
      g.ctx.setLineDash([10, 7]);
      g.rect(...frame, null, brass, 2);
      g.ctx.restore();
      cap(g, t < .38 ? "Kesik çizgi odunun ilk yerini gösteriyor." : narrow ? "Çizginin ötesi hakkında ne söyleyebilirsin?" : "Duman yükselirken ilk sınırı nerede aşıyor?");
    },
  );
  scenes["sokrates-oncesi-felsefe"].choices = {
    label: "Gözlem alanı",
    options: ["Gövde ve çevresi", "Yalnız gövde"],
    results: [
      "Gövdenin yerinde kül, ilk sınırın üstünde duman görüyorsun. Bir biçimin ortadan kalkması, varlığın yokluğa dönüştüğünü göstermez.",
      "Dar çerçevede kül görüyorsun. Dumanın nereye yayıldığı görünmüyor. Görüş sınırını, var olanın sınırı sayamazsın.",
    ],
    captions: [
      null,
      [
        "Aynı yanışı yalnız odunun başladığı alandan izliyorsun. Dışarıdaki koyu renk gözlem sınırını gösteriyor.",
        "Odunun kapladığı alan daralıyor. Yükselen izler kesik çizgiye varınca görüş alanından çıkıyor.",
        "Eski biçimin kalmadığını söyleyebilirsin. Çerçevenin dışındaki izler hakkında karar vermek için daha geniş bir gözlem gerekir.",
      ],
    ],
  };
  add(
    "yapisalcilik-ve-sonrasi",
    "Üç kart, kaç ses?",
    "Ada, Ece ve Can aynı toplantıya katılıyor. Kartlarına bakarak kimin konuşacağını tahmin edebilir misin?",
    [
      ["Kartları karşılaştır", "Üç kartta da “katılımcı” yazıyor. Bu ad onları örneğin konuklardan ayırabilir. Konuşma sırasını kartların üstünde göremezsin."],
      ["Söz sırasını izle", "Ada’dan Ece’ye geçen mikrofonu izle. Ses izleri, bu oturumda kimlerin konuştuğunu kayda geçiriyor."],
      ["Bir belge daha iste", "Can’ın kartı ötekilerle aynı. Konuşmadığını görebiliyorsun. Bunun nedenini anlamak için oturumun söz verme kuralını incele."],
    ],
    (g, t) => {
      const end = g.choice ? 2 : 1, teal = g.colors.teal;
      const move = g.phase(t, .27, .395) + g.choice * g.phase(t, .6, .725);
      const progress = move % 1;
      const mic = 180 + 220 * move, height = 193 + Math.sin(progress * Math.PI) * 14;
      let n = 0;
      ["Ada", "Ece", "Can"].forEach((name, j) => {
        const x = 180 + j * 220, start = j * .33;
        const p = j <= end ? g.phase(t, start + .07, start + .27) : 0;
        if (p > 0) n++;
        g.rect(x - 83, 74, 166, 36, "#f2dfbb");
        g.text(x, 99, "katılımcı", 21, black, "center");
        person(g, x - 40, 193, j === 2 ? clay : stone, 1.25);
        g.text(x + 28, 158, name, 21, ivory, "center");
        g.rect(x - 84, 219, 168, 62, "#13242e");
        if (t <= .6 || j <= end) {
          const play = g.phase(t, start + .07, start + .27), right = x - 84 + 168 * play;
          g.rect(x - 84, 219, 168 * play, 62, "#234a52");
          if (play > 0 && play < 1) g.line(right, 219, right, 281, brass, 3);
        }
        g.line(x - 84, 250, x + 84, 250, stone, 2);
        for (let k = 0; k < 33 * p; k++) {
          const h = 4 + Math.abs(Math.sin(k * .33 + j) * Math.cos(k * 1.75 + j)) * 26;
          g.line(x - 80 + k * 5, 250 - h, x - 80 + k * 5, 250 + h, teal, 3);
        }
        if (t > .94 && !p) g.text(x, 299, "Ses kaydı yok", 18, ivory, "center");
      });
      g.line(mic - 16, height - 9, mic + 11, height + 13, brass, 9);
      g.circle(mic - 17, height - 11, 11, g.colors.paper, black, 2);
      g.text(400, 46, "3 katılımcı  ·  " + n + " ses izi", 22, ivory, "center");
      if (t > .6 && !g.choice) {
        const w = g.phase(t, .66, .99) * 168;
        g.rect(536, 219, w, 62, "#674944");
        g.line(536, 250, 536 + w, 250, brass, 3);
      }
      cap(g, t < .6 ? "Kartları ve oluşan ses izlerini ayrı ayrı say." : "Tutanak kimin konuştuğunu gösterir. Nedenini de söyler mi?");
    },
  );
  scenes["yapisalcilik-ve-sonrasi"].choices = {
    label: "Mikrofon sırası",
    options: ["İki kişiye veriliyor", "Üç kişi de konuşuyor"],
    results: [
      "Ada ve Ece konuştu, Can’a mikrofon ulaşmadı. Üç kartta da “katılımcı” yazması bu oturumdaki iki sesi açıklamaya yetmiyor.",
      "Aynı üç kartla bu kez Ada, Ece ve Can’ın ses izleri oluştu. Söz sırasındaki değişikliği ses kayıtlarında bulabiliyorsun.",
    ],
    captions: [
      null,
      [
        "Aynı kişiler aynı kartları taşıyor. Bu kez oturum başkanı sırayı üçüncü kişiye kadar sürdürecek.",
        "Mikrofon Ece’ye geldiğinde iki kaydı karşılaştır. O ana dek adlarda ya da konuşma sırasında bir fark var mı?",
        "Can da konuştu. Üç ses izi üç kişiye söz verildiğini gösteriyor. Her birinin kararı ne ölçüde etkilediğini öğrenmek için başka kayıtlar gerekir.",
      ],
    ],
  };
  add(
    "din-felsefesi-ve-kelam",
    "Tek kanıt iki varsayımı nasıl etkiler?",
    "Bir gözlem iki açıklamayla da bağdaşabilir. Gözlemi E ile gösterelim. Renkli taşlar, E’nin her açıklamada ne sıklıkta beklendiğini temsil ediyor.",
    [
      ["Başlangıç", "Önce iki kutudan biri eşit olasılıkla seçiliyor. Sonra içindeki on taştan biri rastgele çekiliyor. Yalnızca çekilen taşın renkli olduğunu biliyorsun."],
      [
        "Olabilirlik",
        "Gözlenen E türü birinci kutudaki on taşın ikisinde, ikinci kutudaki on taşın altısında renkle işaretlidir.",
      ],
      [
        "Güncelle",
        "E gözlenince eşit başlangıç ağırlıkları 2’ye 6 oranına dönüşür. Sonuç seçilen sayılara bağlıdır, dünya görüşleri için ölçülmüş oranlar değildir.",
      ],
    ],
    (g, t) => {
      const choose = g.phase(t, 0.15, 0.57),
        merge = g.phase(t, 0.54, 0.96);
      [2, g.choice ? 2 : 6].forEach((n, i) => {
        let x = 218 + i * 359;
        g.rect(x - 103, 117, 206, 119, null, stone, 3);
        for (let k = 0; k < 10; k++) {
          const marked = k < n;
          const xx = x - 74 + (k % 5) * 36,
            yy = 154 + Math.floor(k / 5) * 47;
          const pos = i ? k + 2 : k,
            tx = 400 + (pos - (g.choice ? 1.5 : 3.5)) * 34;
          g.circle(
            marked ? xx + (tx - xx) * merge : xx,
            marked ? yy + (277 - yy) * merge : yy,
            12,
            marked ? (i ? clay : brass) : "#52626a",
          );
          if (!marked && choose > 0)
            g.line(xx - 8 * choose, yy - 7 * choose, xx + 8 * choose, yy + 7 * choose, black, 3);
        }
        label(g, x, 96, i ? "İkinci varsayım" : "Birinci varsayım");
        label(g, x, 56, n + " / 10 renkli taş");
        if (merge) {
          const total = g.choice ? 4 : 8;
          g.rect(264 + i * 2 * (272 / total), 315, 272 * n * merge / total, 9, i ? clay : brass);
        }
      });
      cap(
        g,
        merge > 0.5 && g.choice
          ? "İkinci kutunun payı · 2/4 = 1/2"
          : merge > 0.5
            ? "İkinci kutunun payı · 6/8 = 3/4"
            : "E ile uyumlu taşları kutularında bul.",
      );
    },
  );
  scenes["din-felsefesi-ve-kelam"].choices = {
    label: "Gözleme uyan ikinci kutudaki taş",
    options: ["10 taşın 6’sı", "10 taşın 2’si"],
    results: [
      "Eşit öncül ağırlıkla sekiz uyumlu taşın altısı ikinci kutudan gelir.",
      "Eşit başlangıçta kalan dört taşın ikisi her kutudan gelir. Bu gözlem artık iki varsayımı ayırmaz.",
    ],
    captions: [
      null,
      [
        "İki kutudan birini eşit olasılıkla seçip içindeki on taştan birini rastgele çek. Çekilen taşın renkli olduğunu öğrendin.",
        "İkinci kutudaki uyumlu taş sayısını ikiye indir. Birinci kutuda da iki uyumlu taş var.",
        "Eşit başlangıçta kalan dört taşın ikisi her kutudan gelir. Bu gözlem artık iki varsayımı ayırmaz.",
      ],
    ],
  };
  add(
    "karsilastirmali-dinler-tarihi",
    "İki takvimin yılları",
    "Ay’ın aynı evreye on iki kez dönmesiyle geçen süreyi bir güneş yılıyla karşılaştır.",
    [
      ["Aylar", "Bir sinodik ay yaklaşık 29,53 gündür. On iki ay yaklaşık 354,37 gün eder."],
      ["Güneş yılı", "Güneş yılı yaklaşık 365,24 gün sürer. İki uzunluk arasında yaklaşık 10,88 gün vardır."],
      [
        "Kayma",
        "Ay takvimindeki aynı tarih her güneş yılında mevsimler içinde yaklaşık on bir gün daha erkene gelir. Takvim uygulamalarında ay başlangıcı ayrıca belirlenir.",
      ],
    ],
    (g, t) => {
      for (let j = 0; j < 12; j++) {
        let a = (j * Math.PI) / 6 - Math.PI / 2;
        g.circle(402 + 103 * Math.cos(a), 180 + 103 * Math.sin(a), 4, stone);
      }
      ring(g, 402, 180, 85, t, brass);
      ring(
        g,
        402,
        180,
        64,
        t * (g.choice ? 1 - (3 * (365.242 - 354.367)) / 365.242 : 354.367 / 365.242),
        g.colors.teal,
      );
      if (g.choice) label(g, 625, 179, "3 yıllık kayma");
      g.circle(402, 180, 23, ivory);
      if (g.choice) cap(g, "Üç yılda biriken fark tek çemberde");
      else cap(g, "Güneş yılı 365,24 gün  •  Ay yılı 354,37 gün");
    },
  );
  scenes["karsilastirmali-dinler-tarihi"].choices = {
    label: "Karşılaştırma dönemi",
    options: ["Bir yıl", "Üç yıl"],
    results: [
      "Ay takvimindeki on iki ay, bir güneş yılından yaklaşık 10,88 gün kısa sürer.",
      "Üç ay yılı sonunda birikmiş fark yaklaşık 32,63 gündür. Uygulamadaki ay başlangıçları ayrı kayda bağlıdır.",
    ],
    captions: [
      null,
      [
        "Aynı başlangıç tarihinden üç güneş ve üç ay yılı say.",
        "Her on iki aylık devirde güneş yılı ile yaklaşık 10,88 günlük bir fark birikiyor.",
        "Üç ay yılı sonunda birikmiş fark yaklaşık 32,63 gündür. Uygulamadaki ay başlangıçları ayrı kayda bağlıdır.",
      ],
    ],
  };
  window.AcelyaScenes.register(scenes);
})();
