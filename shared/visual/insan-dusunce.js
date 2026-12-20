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
  // Bir nesne ile onun kaç kez kullanıldığını ayır. Her denemede aynı kilit başa döner.
  add(
    "analitik-felsefe",
    "Bir kapının üç kaydı",
    "Her anahtarın tek bir numarası var. Denemelerde aynı numarayı iki kez görürsen kaç anahtar sayarsın?",
    [
      ["Sabah", "17 numaralı paslı anahtar kilidi açıyor. Kapıyı tekrar kilitliyoruz. Deftere ilk kaydı düş."],
      ["Öğle", "Kapı yine açıldı. İki kayıttaki numaraları karşılaştır. Kilidi açan ikinci bir anahtar gördün mü?"],
      ["Akşam", "42 numaralı parlak anahtar da sürgüyü çekti. Açılış sayısıyla kilidi açan farklı anahtarların sayısını karşılaştır."],
    ],
    (g, t) => {
      const { ctx, colors: { ink, gold, coral, teal, paper, muted } } = g;
      const chapter = Math.min(2, Math.floor(t * 3));
      const p = t * 3 - chapter, bright = chapter === 2;
      const fits = !bright || !g.choice;
      const keyColor = bright ? gold : coral;
      const reach = g.phase(p, .02, .32) - g.phase(p, .64, .84);
      const turn = g.phase(p, .32, .51) - g.phase(p, .55, .69);
      const opened = fits ? g.phase(p, .52, .78) - (bright ? 0 : g.phase(p, .9, 1)) : 0;
      const sky = ctx.createLinearGradient(0, 30, 0, 330);
      sky.addColorStop(0, ["#af724d", "#276599", "#33296a"][chapter]);
      sky.addColorStop(1, ["#ffd484", "#a3e0ea", "#ffaf6d"][chapter]);
      g.rect(0, 0, 800, 400, "#101e29");
      g.rect(16, 18, 447, 298, sky);
      g.circle(63 + chapter * 160, chapter === 1 ? 60 : 109, 28, "#fff3c2");
      g.path([[16,202],[129,120],[243,200],[360,108],[463,174],[463,316],[16,316]], null, 0, "#476478", true);
      g.path([[16,244],[102,202],[220,241],[318,191],[463,225],[463,316],[16,316]], null, 0, "#254552", true);
      for (const [x, h] of [[45, 129], [87, 86], [131, 102], [418, 135], [449, 94]]) {
        g.path([[x-25,296],[x,296-h],[x+25,296]], null, 0, "#152c35", true);
      }
      // Taş kemer ve kapının gerisindeki avlu.
      g.circle(260, 140, 111, "#e1c5a0");
      g.rect(149, 140, 222, 160, "#e1c5a0");
      g.circle(260, 140, 91, ink);
      g.rect(169, 140, 182, 160, ink);
      for (let j = 0; j <= 8; j++) {
        const a = j * Math.PI / 8;
        g.line(260+90*Math.cos(a), 140-90*Math.sin(a), 260+111*Math.cos(a), 140-111*Math.sin(a), "#997963", 3);
      }
      g.rect(175, 140, 170, 156, "#ffe2a1");
      g.circle(260, 140, 85, "#ffe2a1");
      g.path([[175,220],[209,158],[238,178],[285,129],[345,216],[345,296],[175,296]], null, 0, "#43817b", true);
      g.path([[175,261],[217,216],[280,247],[345,201],[345,296],[175,296]], null, 0, "#245758", true);
      // Kanat sağ tarafta dönüyor, kapı açıldıkça anahtar geri çekiliyor.
      ctx.save();
      ctx.translate(345, 0);
      ctx.scale(Math.cos(1.31 * opened), 1);
      g.circle(-85, 140, 85, "#774132");
      g.rect(-170, 140, 170, 156, "#774132");
      for (let x = -151; x < -15; x += 22) {
        const y = 140 - Math.sqrt(85 ** 2 - (x+85) ** 2);
        g.line(x, y, x, 296, "#9a6142", 4);
      }
      for (const y of [116, 256]) {
        g.line(-7,y,-137,y,ink,13);
        for (let x = -21; x > -140; x -= 38) g.circle(x, y, 4, gold);
      }
      g.circle(-131, 188, 23, ink, brass, 5);
      g.line(-131, 180, -131, 197, gold, 5);
      ctx.restore();
      g.line(16, 300, 463, 300, "#dbc1a3", 9);
      if (opened) g.path([[175,296],[345-170*Math.cos(1.31*opened),296],[189+180*opened,316],[129,316]], null, 0, "#ffe7accc", true);
      const x = 63 + reach * 47 + (fits ? 0 : Math.sin(13*turn)*5);
      ctx.save();
      ctx.translate(x, 188);
      ctx.scale(1, fits ? Math.cos(Math.PI * turn) : 1);
      drawKey(g, 0, 0, 1.44, keyColor);
      ctx.restore();
      g.rect(x-31, 221, 62, 44, keyColor);
      g.text(x, 254, bright ? "42" : "17", 33, ink, "center");
      let successes = 0, different = 0;
      for (let i = 0; i < 3; i++) {
        const y = 30 + i*99;
        const done = i < chapter || (chapter === i && p >= .65);
        const good = i < 2 || !g.choice;
        if (done && good) {
          successes++;
          different = i === 2 ? 2 : 1;
        }
        g.rect(481, y, 302, 84, i === chapter ? "#304755" : "#1a303c");
        g.text(499, y+34, ["Sabah", "Öğle", "Akşam"][i], 29, paper);
        g.text(499, y+70, done ? good ? "Açtı" : "Açmadı" : i === chapter ? "Deneme" : "Sırada", 28, done ? good ? teal : coral : muted);
        g.text(723, y+56, i > chapter ? "?" : i === 2 ? "42" : "17", 42, i > chapter ? muted : i === 2 ? gold : coral, "center");
      }
      g.text(400, 373, successes+" açılış     ·     "+different+" farklı anahtar", 34, paper, "center");
    },
    ["İki anahtar", "Yalnız paslı anahtar"],
    [
      "Sabah ve öğle kayıtlarında 17, akşam kaydında 42 yazıyor. Üç açılışı iki farklı anahtar sağladı. “Tek” koşulu akşam bozuldu.",
      "17 numaralı anahtar iki kez açtı. 42 numaralı anahtar açmadı. Bu iki aday arasında kilidi açan tek anahtar paslı.",
    ],
  );
  scenes["analitik-felsefe"].choices.label = "Kilidi açan anahtarlar";
  scenes["analitik-felsefe"].choices.captions = [null, [
    "Paslı anahtarın numarası 17. İlk denemede kapıyı açtıktan sonra kapıyı tekrar kilitliyoruz.",
    "Defterde iki açılış var. Her ikisinde de aynı numara yazıyorsa kaç farklı anahtar sayarsın?",
    "Akşam 42 numaralı anahtar kilidi açamadı. İki açılışa rağmen teklik koşulu bu iki aday için neden sağlanıyor?",
  ]];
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
    "Bir radar, iki öngörü",
    "İki model ilk üç geçitte aynı hızları veriyor. Bir sonraki ölçümde modellerden biri mutlaka kazanır mı?",
    [
      ["Öngörüleri işaretle", "Beşinci geçit için artış modeli saatte 50, üçüncü geçitten sonra hızın sabitlendiği model 30 kilometre öngörüyor."],
      ["İbreyi izle", "Radar ibresi 40’a geldi. İbre ile iki modelin işaretleri arasındaki uzaklıkları karşılaştır."],
      ["Aralığı aç", "Hata en çok 2 km/sa ise gerçek hız 38 ile 42 arasında. İki model de bu aralığın dışında kalıyor."],
    ],
    (g, t) => {
      const {ctx, colors:{teal, gold, paper, muted, coral, ink}} = g;
      const gate = g.choice ? 3 : 5, speed = g.choice ? 30 : 40;
      const xy = (v, r) => [260 - r * Math.cos(v * Math.PI / 60), 286 - r * Math.sin(v * Math.PI / 60)];
      const reading = speed * (1 - (1 - g.phase(t, .24, .55)) ** 2);
      const delta = 2 * g.phase(t, .64, .82);
      g.text(400, 44, gate + ". geçitte hız  ·  km/sa", 29, paper, "center");
      ctx.beginPath();
      ctx.arc(260, 286, 207, Math.PI, Math.PI * 2);
      ctx.fillStyle = ink;
      ctx.fill();
      for (let v = 0; v <= 60; v += 2) {
        g.line(...xy(v, v % 10 ? 184 : 175), ...xy(v, 192), muted, v % 10 ? 2 : 4);
        if (v % 10 === 0) g.text(xy(v, 151)[0], xy(v, 151)[1] + 6, v, 26, paper, "center");
      }
      if (delta) {
        ctx.beginPath();
        ctx.arc(260, 286, 183, Math.PI * (1 + (speed - delta) / 60), Math.PI * (1 + (speed + delta) / 60));
        ctx.strokeStyle = paper;
        ctx.lineWidth = 13;
        ctx.stroke();
      }
      for (const [i, name, value, color] of [[0, "Artış", gate * 10, teal], [1, "Sabit", 30, gold]]) {
        const p = g.phase(t, i * .10, .10 + i * .10);
        const y = 116 + i * 57;
        const marker = (x, y) => i ? g.rect(x - 9, y - 9, 18, 18, color) : g.circle(x, y, 11, color);
        marker(507, y - 8);
        g.text(532, y, name, 28, color);
        g.text(722, y, value, 32, color, "right");
        marker(...xy(value * p, i ? 205 : 174));
      }
      g.line(...xy(reading, 0), ...xy(reading, 128), coral, 6);
      g.circle(260, 286, 15, ink, coral, 6);
      g.line(490, 199, 730, 199, stone, 2);
      g.text(608, 242, t < .55 ? "Ölçülüyor…" : speed + (delta === 2 ? " ± 2" : "") + " km/sa", 29, paper, "center");
      if (delta === 2) g.text(608, 289, (speed - 2) + " – " + (speed + 2), 31, paper, "center");
      g.text(400, 364, t < .55 ? "Öngörüler nerede?" : delta < 2 ? "Her işaret ibreden ne kadar uzakta?" :
        g.choice ? "İki öngörü de aralıkta" : "İki öngörü de aralığın dışında", 28, paper, "center");
    },
  );
  scenes["bilim-felsefesi"].choices = {
    label: "Radarın yeri",
    options: ["Ayrılan iz üzerinde", "Ortak iz üzerinde"],
    results: [
      "Beşinci geçitte 40 ± 2 km/sa ölçtün. Hem 30 hem 50 ölçümden 10 km/sa uzakta. İki öngörü de aralığın dışında.",
      "Üçüncü geçitte 30 ± 2 km/sa ölçtün. İki öngörü de 30. Bu ölçüm iki modelle de uyuşuyor.",
    ],
    captions: [
      null,
      [
        "Üçüncü geçitte artış modeliyle sabitlenecek hız modeli aynı değeri öngörüyor. Daire ve kare 30 çizgisine yerleşiyor.",
        "İbre 30’da durdu. İki modelin birden işaret ettiği hızla ölçüm aynı.",
        "28 ile 32 arasındaki değerler ölçümle bağdaşıyor. İki modelin sonraki geçitlerde birbirinden ayrılacağını bu ölçümden çıkarabilir misin?",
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
    "Hangisi adayı ele verir?",
    "İki adayla ilgili kayıtları karşılaştır. İkisinde de dört kuzgun ve dört beyaz ayakkabı var. B adasında bir kuzgun beyaz.",
    [
      ["İki ada", "A adasındaki dört kuzgun da siyah. B adasında üç siyah, bir beyaz kuzgun var. Fotoğrafçı adasındaki dört kuştan birini eşit şansla seçiyor."],
      ["Dört olasılık", "Halka her adada çekilebilecek dört ayrı fotoğrafı tarıyor. Siyah bir kuzgun görebileceğin kareleri say."],
      ["Son kare", "B adasının son kuşu beyaz. Siyah kuzgun fotoğrafı A adasında daha olası ama B adasında da çekilmiş olabilir."],
    ],
    (g, t) => {
      const { ctx, choice, colors: { paper, gold, teal, coral } } = g;
      g.rect(0,0,800,400,"#102333");
      g.text(400,38,choice ? "Beyaz ayakkabı çıkma şansı" : "Siyah kuzgun çıkma şansı",29,paper,"center");
      const scan = 3 * g.phase(t,.12,.72);
      for (let row = 0; row < 2; row++) {
        const y = 118 + 133 * row, accent = row ? gold : teal;
        g.circle(54,y,29,accent);
        g.text(54,y+11,row ? "B" : "A",33,black,"center");
        let matches = 0;
        for (let i = 0; i < 4; i++) {
          const x = 164 + 129*i, white = choice || (i === 3 && row);
          const hit = choice || !white;
          ctx.save();
          ctx.translate(x,y);
          g.rect(-55,-53,110,106,choice ? "#486980" : "#8aabbe");
          if (choice) {
            g.path([[-48,20],[-45,0],[-44,-24],[-31,-16],[-17,-17],[-10,-28],[18,-4],[42,5],[48,20]], null, 0, paper, true);
            g.path([[-18,-8],[-4,6],[30,10]], "#638399",5);
            for (let k=0;k<3;k++) g.line(-12+8*k,-14+6*k,-4+8*k,-22+6*k,"#345169",4);
            g.rect(-48,17,96,8,gold);
            g.line(-44,27,45,27,black,3);
          } else {
            const plumage = white ? "#fff6e7" : "#141d32";
            g.line(-50,32,51,32,"#4e3940",6);
            for (const k of [-6,6]) g.line(k,19,k-4,30,black,4);
            g.path([[-52,23],[-16,-10],[15,-29],[26,-14],[20,10],[3,24],[-12,15]],null,0,plumage,true);
            g.circle(17,-20,17,plumage);
            g.path([[29,-27],[51,-16],[30,-15]],null,0,"#232631",true);
            g.circle(21,-24,3,white ? black : paper);
            g.path([[-40,14],[-13,-7],[9,-6],[-8,8]],null,0,white ? "#cdc8c0" : "#36445f",true);
          }
          if (i <= scan && t >= .1) {
            matches += +!!hit;
            g.line(-48,51,48,51,hit ? teal : coral,6);
            if (!hit) g.circle(0,0,45,null,coral,5);
          }
          ctx.restore();
        }
        const cx = 164 + scan * 129;
        g.circle(cx,y,58,null,gold,5);
        g.line(cx+42,y+41,cx+63,y+61,gold,9);
        g.text(704,y+12, matches + " / 4",34,accent,"center");
      }
      g.text(400,370,t < .72 ? "Halka dört seçeneği tarıyor" :
        choice ? "İki adada da aynı" : "A’da daha olası",29,paper,"center");
    },
    ["Kuzgunu izle", "Ayakkabıyı izle"],
    [
      "Siyah kuzgun görme şansı A’da 4/4, B’de 3/4. Fotoğraf A’yı destekliyor. B hâlâ mümkün.",
      "Her adada dört ayakkabıdan dördü de beyaz. Yalnız ayakkabılar arasından yapılan bu seçim iki adayı ayırmıyor.",
    ],
  );
  scenes["epistemoloji"].choices.label = "Fotoğrafçı neyi seçiyor?";
  scenes["epistemoloji"].choices.captions = [
    null,
    [
      "A’da dört siyah kuzgun var. B’de biri beyaz. Bu defa fotoğrafçı yalnız ayakkabılardan birini rastgele seçiyor.",
      "Üst ve alt sıradaki beyaz ayakkabıları say. Kuşların renk farkı buradaki seçeneklere yansıyor mu?",
      "İki adadaki bütün ayakkabılar beyaz. Fotoğrafçı hangi adada olursa olsun bu yöntemle beyaz bir ayakkabı fotoğrafı getirecek.",
    ],
  ];
  add(
    "etik-ve-ahlak-felsefesi",
    "Belediyenin yeni otobüs tarifesi",
    "İki hatta da yolculuk eskiden 20 dakika sürüyordu. Yolcu başına bir dakikayı bir birim say. Kim kazanıyor, kim kaybediyor?",
    [
      ["Eski tarife", "İki otobüs aynı anda kalkıyor. Kesik çizgi eski varış saatini gösteriyor. Üstte elli, altta otuz yolcu var."],
      ["Yeni süreler", "Üst hattın yolculuğu 15 dakikaya indi. Elli yolcu beşer dakika kazandı. Alttaki otobüs eski varış çizgisini geçince kaç dakika daha gidecek?"],
      ["Yolcular", "Alt hat 24 dakikada vardı. Otuz kişi dörder dakika kaybetti. Toplam 130 dakika kazanıldığını duyunca bu yolculara ne sormak istersin?"],
    ],
    (g, t) => {
      const { ctx, choice, colors: { teal, gold, paper, coral, muted } } = g;
      const min = 30 * g.phase(t,0,.93), loss = choice ? 9 : 4;
      const x = m => 119 + 18 * m;
      g.rect(0,0,800,400,"#122433");
      g.text(28,41,"Süre   " + Math.floor(min) + " dk",29,paper);
      g.text(x(20),41,"Eski varış   20 dk",27,gold,"center");
      for (const row of [0,1]) {
        const y = row ? 241 : 112, end = row ? 20+loss : 15, color = row ? coral : teal;
        const reached = min >= end;
        g.rect(100,y-34,585,69,"#273e4d");
        g.line(119,y+18,x(30),y+18,"#607686",3);
        for (let m = 0; m <= 30; m++) g.line(x(m),y+18,x(m),y+(m%5 ? 24 : 32),muted,2);
        g.text(52,y,row ? "30" : "50",32,color,"center");
        g.text(52,y+25,"kişi",23,paper,"center");
        g.text(742,y+10,end+" dk",28,paper,"center");
        g.line(x(end),y-29,x(end),y+16,color,4);
        const distance = Math.min(end,min);
        g.line(x(0),y+18,x(distance),y+18,color,6);
        ctx.save();
        ctx.setLineDash([6,8]);
        g.line(x(20),y-55,x(20),y+36,gold,3);
        ctx.restore();
        const X = x(distance);
        g.path([[X-64,y+8],[X-64,y-28],[X-9,y-28],[X,y-9],[X,y+8]],null,0,color,true);
        for (const q of [55,38,21]) g.rect(X-q,y-22,12,14,"#132434");
        for (const q of [50,14]) g.circle(X-q,y+9,8,"#101c29",paper,3);
        if (reached) {
          const yy = y+42;
          g.line(x(20),yy,x(end),yy,color,4);
          for (const xx of [x(20),x(end)]) g.line(xx,yy-5,xx,yy+5,color,3);
          g.text(112,y+57,row ? "30 × "+loss+" dk kayıp" : "50 × 5 dk kazanç",24,color);
        }
      }
      g.text(400,369,min<20+loss ? "Bir dakika herkes için aynı mı?" :
        choice ? "250 − 270 = −20 dakika" : "250 − 120 = +130 dakika",30,gold,"center");
    },
    ["Kişi başı 4 birim", "Kişi başı 9 birim"],
    [
      "Elli yolcu toplam 250 dakika kazandı. Otuz yolcu toplam 120 dakika kaybetti. Net kazanç 130 dakika.",
      "Otuz yolcu toplam 270 dakika kaybetti. Elli kişinin kazancı bu kaybı karşılamıyor. Yolcuların toplam yolculuk süresi 20 dakika arttı.",
    ],
  );
  scenes["etik-ve-ahlak-felsefesi"].choices.label = "Alt hatta kişi başına ek süre";
  scenes["etik-ve-ahlak-felsefesi"].choices.captions = [
    null,
    [
      "Yolcu sayıları aynı. Bir öncekinden farklı olarak alt hattın yeni varış süresi 29 dakika. Kesik çizgiden sonraki yolu izle.",
      "Üst hatta yine elli kez beş dakika kazanılıyor. Alt hatta otuz kişinin her biri bu kez dokuz dakika daha yolculuk yapacak.",
      "Otuz kişinin kaybı 270 dakika oldu. Yolculuğu kısalanlar hâlâ çoğunlukta. Tüm yolcuların yolda geçirdiği toplam süreye ne oldu?",
    ],
  ];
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
    "Beş kapıdan hangisi senin?",
    "Önce bir düzen seçecek, hangi kapıdan gireceğini sonra öğreneceksin. Önündeki beş paydan hangisini kararına dayanak yaparsın?",
    [
      ["Kapıları aç", "A’da ilk iki kapı açılıyor. Her kapının arkasında bir kesimin payı var. Hepsinin aynı olduğunu söylemek için kaç kapı daha açılmalı?"],
      ["En azı bul", "İlk dört pay da 40. Son kapı açılana kadar en düşük pay için hangi olasılıklar var?"],
      ["Toplamı denetle", "Son kapının arkasında da 40 var. En küçük pay 40, toplam 200. İkisini de B’deki karşılığıyla kıyasla."],
    ],
    (g, t) => {
      const { ink, paper, teal, gold } = g.colors;
      const shares = g.choice ? [45, 50, 60, 75, 100] : [40, 40, 40, 40, 40];
      const seen = [];
      g.text(400, 44, (g.choice ? "B" : "A") + " düzeni  ·  Yerini henüz bilmiyorsun", 28, paper, "center");
      shares.forEach((v, i) => {
        const x = 120 + i * 140;
        const p = g.phase(t, .145 * i, .145 * i + .125);
        const color = v === shares[0] ? teal : gold;
        g.rect(x - 57, 75, 114, 214, ink, stone, 2);
        // Pullar beşer birim. Perde kalkarken içeriği sayabilirsin.
        for (let k = 0; k < v / 5; k++) {
          const y = 279 - k * 7.5;
          g.rect(x - 33, y - 6, 66, 6, color);
          g.line(x - 22, y - 5, x - 11, y - 5, paper, 2);
        }
        g.text(x, 113, v, 34, color, "center");
        const w = 56 * (1 - p);
        if (w > 0) {
          for (const side of [-1, 1]) {
            for (let k = 0; k < 7; k++) {
              const a = x + side * (56 - k * w / 7);
              g.rect(a, 76, -side * (w / 7 + .2), 211, ["#873947", "#ad5651", "#763247"][k % 3]);
            }
            g.line(x + side * 56, 269, x + side * (56 - w), 269, gold, 4);
          }
          if (p < .4) g.text(x, 198, "?", 38, paper, "center");
        } else seen.push(v);
        g.line(x - 58, 74, x + 58, 74, brass, 5);
      });
      if (seen.length < 5) {
        g.text(400, 365, seen.length + " / 5 kapı açık  ·  Her pul 5 birim", 28, paper, "center");
      } else {
        const y = 282 - 1.5 * Math.min(...seen);
        g.line(61, y, 61 + 678 * g.phase(t, .705, .855), y, paper, 3);
        g.text(210, 364, "En az  " + Math.min(...seen), 32, teal, "center");
        const n = Math.floor(5 * g.phase(t, .73, .95));
        g.text(575, 364, (n < 5 ? n + " pay  " : "Toplam  ") + seen.slice(0, n).reduce((a, b) => a + b, 0), 32, gold, "center");
      }
    },
  );
  scenes["felsefi-dusunce-deneyleri"].choices = {
    label: "Pay dağılımı",
    options: ["A düzeni", "B düzeni"],
    results: [
      "A’da beş kapının arkasında da 40 var. En az alan 40 alıyor. Toplam 200.",
      "B’de paylar 45, 50, 60, 75 ve 100. En az alan 45 alıyor. Toplam 330. Her iki ölçüte göre de B önde.",
    ],
    captions: [
      null,
      [
        "B’de ilk iki kapının arkasında farklı yükseklikte pul yığınları var. Hangi kararı vermek için ilk iki kapı yeter?",
        "Dört kapı açılınca 45, 50, 60 ve 75 görünüyor. Şimdilik en az alan 45 alıyor. Son pay bu sayıyı yükseltebilir mi?",
        "Beşinci pay 100. En düşük pay 45’te kalırken toplam 330’a çıktı. A ile B arasında iki ayrı gerekçeyle aynı kararı verebilirsin.",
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
    "Limanın uyarı ışığı",
    "Lambayı alarm da yakabiliyor, görevli de. Aynı kuleyi iki ayrı olayda izle.",
    [
      ["Kural", "Alarm çalarsa ışık yanar. Solda alarmı çalıştırıyoruz. Sağda alarm sessiz ve görevli düğmeye basmıyor."],
      ["İki deneme", "Solda işaret kuleye ulaştığında fener denizi aydınlatıyor. Sağdaki kule karanlıkta kaldı."],
      ["Eleme", "Sönük bir lamba gördüğünde soldaki olasılığı eleyebilirsin. Alarm çalmış olsaydı lamba yanardı."],
    ],
    (g, t) => {
      const { ctx, choice, colors: { paper, muted, coral, gold, teal } } = g;
      const sky = ctx.createLinearGradient(0, 38, 0, 280);
      sky.addColorStop(0, "#10182f");
      sky.addColorStop(1, "#405372");
      g.rect(0, 0, 800, 400, "#0f1d2d");
      g.text(400, 37, choice ? "Gözlem   •   Işık yanıyor" : "Gözlem   •   Işık sönük", 29, gold, "center");
      for (const side of [0, 1]) {
        const start = side ? .34 : .04, live = !side || !!choice;
        const p = g.phase(t, start, start + .26);
        const light = live && p === 1, fits = light === !!choice;
        const color = side ? teal : coral;
        ctx.save();
        ctx.translate(12 + side * 393, 56);
        g.rect(0, 0, 383, 235, sky);
        for (let i = 0; i < 24; i++) g.circle((i * 71) % 352 + 13, 10 + (i * 59) % 112, i % 3 ? 1.4 : 2, "#abc7db");
        g.circle(56, 40, 18, "#ffe7ad");
        g.circle(65, 32, 17, "#18223c");
        g.path([[0,161],[64,138],[130,153],[188,127],[278,169],[383,140],[383,178],[0,178]], null, 0, "#1e364c", true);
        g.rect(0, 174, 383, 61, "#15354b");
        for (let i = 0; i < 22; i++) {
          const x = 16 + 331 * ((i * .42 + t / 5) % 1), y = 179 + (i * 17) % 52;
          g.line(x, y, x + 13 + i % 14, y, light && x > 245 ? "#daa95e" : "#40728c", 2.5);
        }
        g.path([[212,183],[243,158],[307,154],[341,163],[374,183]], null, 0, "#101d2f", true);
        g.path([[260,167],[276,62],[315,62],[332,167]], null, 0, ivory, true);
        for (const [x,y,w] of [[272,91,48],[266,129,60]]) g.rect(x,y,w,17,"#d65a4c");
        g.rect(272, 37, 48, 33, light ? gold : "#0e2234", paper, 3);
        g.path([[263,36],[296,10],[329,36]], null, 0, "#eb7f64", true);
        g.line(261, 72, 331, 72, black, 8);
        g.circle(296, 54, 11, light ? "#fffea9" : stone);
        if (light) {
          const a = .16 + .18 * Math.sin(8 * t);
          const beam = ctx.createLinearGradient(10,0,296,0);
          beam.addColorStop(0, "#ffc46d0c");
          beam.addColorStop(1, "#fff4a4ed");
          g.path([[296,54],[0,54+290*a-40],[0,54+290*a+40]], null, 0, beam, true);
          g.circle(296,54,29,"#ffc46d44");
        }
        g.circle(62, 158, 40, "#122036", live ? color : muted, 4);
        if (side) {
          g.rect(40, 168, 44, 8, paper);
          g.rect(46, 143 + 13 * p * live, 32, 24 - 13 * p * live, live ? color : muted);
        } else {
          const x = 62 + 3 * Math.sin(t * 95) * (p < 1);
          g.circle(x, 177, 6, paper);
          g.path([[x-23,170],[x-16,162],[x-14,141],[x,134],[x+14,141],[x+16,162],[x+23,170]], null, 0, coral, true);
          for (const k of [-1,1]) g.line(x + 21*k,146,x + 27*k,158,paper,3);
        }
        g.line(105, 158, 255, 158, muted, 4);
        if (live && p) {
          g.line(105,158,105+150*p,158,color,6);
          g.circle(105+150*p,158,8,paper);
        }
        g.text(191,222, side ? choice ? "Yalnız düğme" : "İkisi de kapalı" : "Yalnız alarm",27,paper,"center");
        if (t > .66) {
          const mark = fits ? teal : coral;
          g.line(12,253,12+359*g.phase(t,.66,.9),253,mark,5);
          g.text(191,294,fits ? "Gözleme uyuyor" : "Elendi",27,mark,"center");
        }
        ctx.restore();
      }
      if (t < .67) g.text(400,350,"Alarm çalarsa ışık yanar.",28,paper,"center");
    },
    ["Işık sönük", "Işık yanıyor"],
    [
      "Alarmın çaldığı denemede ışık mutlaka yandı. Sönük ışık, alarmın çalmadığı sonucuna varmak için yeterli.",
      "Yalnız düğmeye basıldığında da ışık yandı. Gözlem her iki denemeye uyduğu için alarmın çaldığı sonucuna varamayız.",
    ],
  );
  scenes["mantik-ve-argumantasyon"].choices.label = "Kıyıdan gördüğün";
  scenes["mantik-ve-argumantasyon"].choices.captions = [
    null,
    [
      "Solda yalnız alarmı çalıştırıyoruz. Sağda görevli düğmeye basacak. Alarm o sırada sessiz kalacak.",
      "Sağdaki düğme aşağı inince ikinci ışık da yanıyor. Kıyıdan bakınca iki fenerin ışığı aynı görünüyor.",
      "Alarmın çalmadığı sağdaki deneme de gözleme uyuyor. Işıktan yola çıkarak alarmın çaldığını kesin olarak söyleyebilir misin?",
    ],
  ];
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
    "Dört fidanın suyu",
    "Aynı sürede toplanan suyu ölç. İki düzeni karşılaştırırken hem en düşük seviyeye hem toplam suya bak.",
    [
      ["Dört kap", "Çıkışların altına eş kaplar koyduk. Aynı anda açılan musluklardan gelen suyun tamamını bu kaplarda topluyoruz."],
      ["Alt sınır", "Sarı çizgiye ulaşan kapları izle. Bu bahçede her fidana en az iki birim su ayırmak istiyoruz."],
      ["Toplam", "Dört kapta da üçer birim var. Düzey farkı sıfır, toplam on iki. İki birimlik hedefe ulaşmak için bu kadar su gerekli mi?"],
    ],
    (g, t) => {
      const {ctx, colors:{gold, paper, teal, coral, muted}} = g;
      const amounts = g.choice ? [1,2,2,3] : [3,3,3,3];
      const front = g.phase(t, .04, .15), end = g.phase(t, .62, .73);
      const fraction = g.phase(t, .15, .73);
      const sky = ctx.createLinearGradient(0, 0, 0, 311);
      sky.addColorStop(0, "#293f52");
      sky.addColorStop(1, "#123135");
      g.rect(0,0,800,400,"#101e29");
      g.rect(0,0,800,310,sky);
      const water = ctx.createLinearGradient(0,140,0,293);
      water.addColorStop(0, "#3eafc4");
      water.addColorStop(1, "#17508a");
      g.line(0,58,705,58,"#946040",26);
      g.line(0,52,705,52,"#d09a6a",6);
      // Filizler işaret çizgisinin gerisinde, su dereceli kaplarda ölçülüyor.
      for (let i = 0; i < 4; i++) {
        const x = 95+188*i, q = amounts[i]*fraction, y = 286-q*47;
        const plant = x+90;
        g.line(plant, 300, plant, 182, "#70ae82", 6);
        for (let j=0; j<5; j++) {
          const cy = 270-j*21, sign = j%2 ? -1 : 1;
          ctx.save();
          ctx.translate(plant, cy);
          ctx.scale(sign,1);
          ctx.beginPath();
          ctx.moveTo(0,0);
          ctx.quadraticCurveTo(0,-33,34,-33);
          ctx.quadraticCurveTo(34,-4,0,0);
          ctx.fillStyle = j%2 ? "#46947b" : "#78b883";
          ctx.fill();
          ctx.restore();
        }
        g.rect(x-13, 47, 26, 45, "#d39a58");
        g.circle(x, 58, 17, "#4b4342", gold, 3);
        const angle = (front-end)*Math.PI*.5;
        g.line(x-19*Math.cos(angle),58-19*Math.sin(angle),x+19*Math.cos(angle),58+19*Math.sin(angle),gold,7);
        g.line(x-17,90,x+17,90,"#f5bf7a",8);
        g.rect(x-58, 121, 116, 166, "#233e52");
        g.rect(x-58, y, 116, 286-y, water);
        if (front > end) {
          const tip = 94 + (y-94)*front;
          g.line(x, 94+(y-94)*end, x, tip, "#83e6f7", amounts[i]*6);
          for (let k=0; k<4; k++) {
            const u = (t*11+k/4)%1;
            if (u>end && u<front) g.circle(x-3,94+(y-94)*u,3,"#daf9ff");
          }
          if (fraction>0) for (const side of [-1,1]) {
            const u = (t*13+.2*side)%1;
            g.circle(x+side*(9+29*u), y-20*Math.sin(Math.PI*u), 4, "#baf6ff");
          }
        }
        if (q) g.line(x-58,y,x+58,y,"#83e6f7",4);
        g.path([[x-61,115],[x-61,289],[x+61,289],[x+61,115]],"#d1e8ed",5);
        for (let j=1; j<=3; j++) g.line(x-59,286-j*47,x-41,286-j*47,paper,4);
        if (fraction === 1) g.text(x, 270, amounts[i], 42, paper, "center");
        g.text(x,35, fraction === 1 ? q < 2 ? "Eksik" : "Yeterli" : (i+1)+". kap",28,fraction === 1 ? q < 2 ? coral : teal : paper,"center");
      }
      ctx.save();
      ctx.setLineDash([14,10]);
      g.line(11,192,753,192,gold,5);
      ctx.restore();
      g.text(775,201,"2",32,gold,"center");
      g.rect(0,299,800,11,"#966747");
      const total = amounts.reduce((a,b) => a+b,0);
      const spread = Math.max(...amounts)-Math.min(...amounts);
      g.text(400,367,fraction === 1 ? "Toplam "+total+"    ·    Fark "+spread+"    ·    "+amounts.filter(n => n>=2).length+"/4 yeterli" : "Her kapta hedef en az 2 birim",32,paper,"center");
      g.rect(20,386,760,5,muted);
      g.rect(20,386,760*fraction,5,teal);
    },
    ["Eşit dağıtım", "Az su"],
    [
      "Her kapta üç birim var. Dördü de iki birimlik çizgiyi aştı. On iki birimin dördü hedefin üzerinde.",
      "Kaplarda bir, iki, iki ve üç birim var. Toplam sekiz birim. İlk kapta bir birim eksik, son kapta bir birim fazla.",
    ],
  );
  scenes.pragmatizm.choices.label = "Sulama düzeni";
  scenes.pragmatizm.choices.captions = [null, [
    "Süre ve kaplar aynı. Soldaki çıkıştan daha ince bir su akıyor. Her kabın çizgiye ulaşmasını bekliyor musun?",
    "Sarı çizgi her fidan için istediğimiz iki birimi gösteriyor. En soldaki ve en sağdaki kapların seviyesini karşılaştır.",
    "Sekiz birim toplandı. Soldaki kapta bir, sağdakinde üç birim var. Toplamı değiştirmeden ilk kaptaki açığı nasıl kapatırsın?",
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
    "Üç kartın altında iki ayrı kayıt",
    "Mikrofonun ve konuşma izinin ayrı kayıtlarını karşılaştır. Kimin söz istediğini bu kayıtlardan görebilir misin?",
    [
      ["Aynı sözcük", "Kartlar üçünü de konuklardan ayırıyor. İlk ses Ada’ya ait. Bir kartın hangi yetkileri verdiğini öğrenmek için neye bakardın?"],
      ["İkinci konuşmacı", "Ada’nın izi tamamlandı. Mikrofon Ece’de. Can’ın ses şeridinde henüz bir iz oluşmadı."],
      ["Kapanış", "İki konuşma kaydedildi. Can’ın neden sessiz kaldığını araştırmak için ses dosyasının yanına hangi belgeyi koyarsın?"],
    ],
    (g,t) => {
      const {teal,gold,paper}=g.colors;
      const count=g.choice ? 3 : 2;
      g.rect(0,0,800,400,"#0e1c28");
      let heard=0;
      const handoff=g.phase(t,.25,.38)+g.choice*g.phase(t,.58,.71);
      const mic=156+244*handoff;
      const top=166-49*Math.sin(Math.PI*(handoff%1));
      for(const [i,name] of ["Ada","Ece","Can"].entries()) {
        const x=156+i*244;
        const progress=i<count ? g.phase(t,.052+.33*i,.25+.33*i) : 0;
        const active=progress>0 && progress<1;
        if(progress>0) heard++;
        g.rect(x-108,55,216,238,active?"#153d43":"#1b303e",active?teal:"#395062",2);
        g.rect(x-87,71,174,37,ivory);
        g.text(x,97,"katılımcı",24,black,"center");
        const ink=[teal,"#b1b4fb","#f4b28c"][i];
        g.circle(x-55,152,30,"#102032",ink,2);
        g.circle(x-55,144,10,ink);
        g.path([[x-71,167],[x-66,158],[x-44,158],[x-39,167]],ink,4,ink,true);
        g.text(x+54,159,name,25,paper,"center");
        g.rect(x-98,202,196,78,"#0b1723");
        g.line(x-93,241,x+93,241,"#526879",2);
        for(let k=0;k<38*progress;k++){
          const h=4+Math.abs(Math.sin(k*.32+i)*Math.cos(k*1.75+i))*28;
          g.line(x-92+5*k,241-h,x-92+5*k,241+h,ink,3);
        }
        if(active) g.line(x-94+188*progress,206,x-94+188*progress,276,gold,2);
        if(i===2 && !g.choice && t>.71){
          const r=g.phase(t,.71,.96);
          g.line(x-94,241,x-94+188*r,241,gold,4);
        }
        g.text(x,329,progress===1?"Konuştu":active?"Konuşuyor":i===2&&!g.choice&&t>.71?"Ses yok":"Bekliyor",23,progress?ink:ivory,"center");
      }
      g.line(mic-8,top-14,mic+8,top+18,gold,8);
      g.circle(mic-9,top-15,12,paper,black,2);
      g.text(400,36,"3 katılımcı   ·   "+heard+" ses izi",25,paper,"center");
      g.line(56,369,744,369,"#435768",6);
      g.line(56,369,56+688*t,369,teal,6);
      for(let i=0;i<4;i++)g.circle(56+688*i/3,369,6,ivory);
      g.circle(56+688*t,369,9,gold);
    },
    ["İki kişiye veriliyor","Üç kişi de konuşuyor"],
    ["Mikrofon Ada’dan Ece’ye geçti. Can’ın kartı ötekilerle aynı ama onun ses izi yok. Söz isteyip istemediğini hâlâ bilmiyorsun.",
     "Üç ses izi var. Aynı kartlarla daha fazla kişi konuştu. Her sözün kararı ne kadar etkilediğini bulmak için konuşma içeriği ve karar metni gerekir."],
  );
  scenes["yapisalcilik-ve-sonrasi"].choices.captions=[null,[
    "Ada konuşmaya başladı. Üç kartı ilk oturumdaki kartlarla karşılaştır.",
    "Şu anda Ece konuşuyor. Can’ın sessiz kaldığı ilk oturumdan bir fark görebiliyor musun?",
    "Mikrofon Can’a geçti. Üçüncü ses izi, hangi oturumu dinlediğini ayırt etmeni sağlıyor."
  ]];
  add(
    "din-felsefesi-ve-kelam",
    "Yıldızlı taş hangi kutudan?",
    "Yirmi taşın her biri eşit olasılıkla seçiliyor. Seçilen taşta bir yıldız olduğunu öğrenince hangi taşları eleyebilirsin?",
    [
      ["İki kutu", "Her kutuda on taş var. Önce sadece birinci kutudan gelen yıldızları say."],
      ["Yıldız izi", "Yıldızsız taşları eledik. İlk kutuda iki, ikinci kutuda altı taş bu işareti taşıyor."],
      ["Kalanlar", "Alttaki sırada sekiz aday kaldı. İkinci kutudan gelen altı taş, ilk kutudan gelme olasılığını sıfıra indiriyor mu?"],
    ],
    (g,t) => {
      const {ctx, colors: {paper, gold, teal}} = g;
      const count = g.choice ? 2 : 6, total = count+2;
      const fade = g.phase(t,.24,.43), collect = g.phase(t,.46,.83);
      const ease = collect*collect*(3-2*collect);
      g.rect(0,0,800,400,"#101e29");
      // Her işaret aynı sekiz köşeli yıldız. Kutuları başlık ve kenar şeridi ayırır.
      function star(x,y,r,c) {
        const points = Array.from({length:16}, (_,k) => {
          const a = k*Math.PI/8, d = k%2 ? r*.56 : r;
          return [x+Math.cos(a)*d,y+Math.sin(a)*d];
        });
        g.path(points,null,0,c,true);
        g.circle(x,y,r*.25,"#ffe7af");
      }
      for (const side of [0,1]) {
        const x = side ? 413 : 19, color = side ? teal : gold;
        const n = side ? count : 2;
        g.rect(x,12,368,211,side ? "#173e42" : "#44322c",color,2);
        g.line(x+8,57,x+360,57,color,1);
        g.text(x+184,46,(side?"II":"I")+". kutu   ·   "+n+" / 10",31,color,"center");
        for (let k=0;k<10;k++) {
          const a = x+52+66*(k%5), b = 99+76*Math.floor(k/5);
          const index = [1,8,3,5,7,4].slice(0,n).indexOf(k);
          const marked = index>=0;
          const pos = (side?2:0)+index;
          const tx = 400+(pos-(total-1)*.5)*77;
          const u = marked ? ease : 0;
          const xx = a+(tx-a)*u, yy = b+(286-b)*u;
          g.rect(a-26,b-31,52,62,"#15232c");
          ctx.save();
          ctx.globalAlpha = marked ? 1 : 1-fade*.83;
          g.path([[-18,-29],[18,-29],[26,-21],[26,21],[18,29],[-18,29],[-26,21],[-26,-21]].map(([dx,dy]) => [xx+dx, yy+dy]),color,4,"#f8dfaf",true);
          g.circle(xx,yy,21,null,"#a0713e",2);
          if (marked) {
            star(xx, yy, 20+3*Math.sin(g.phase(t,.05,.38)*Math.PI), "#934335");
          } else {
            g.circle(xx,yy,15,null,"#98764e",3);
          }
          ctx.restore();
          if (marked && u===1) g.line(xx-25,326,xx+25,326,color,6);
        }
      }
      if (collect === 1) {
        const cut = 400 + (2-total*.5)*77;
        g.line(cut,247,cut,330,paper,2);
        g.text(400,379,"II. kutunun payı    "+count+" / "+total+"  =  "+(g.choice ? "1 / 2" : "3 / 4"),34,paper,"center");
      } else {
        g.text(400,379,fade < 1 ? "Hangi taşlarda yıldız var?" : "Yalnız yıldızlı taşları say",33,paper,"center");
        if (!collect) star(400,282,32,"#dd795b");
      }
    },
    ["10 taşın 6’sı", "10 taşın 2’si"],
    [
      "Sekiz yıldızlı taşın altısı ikinci kutudan. İkinci kutunun payı yarıdan dörtte üçe çıktı. İlk kutuda da iki aday kaldı.",
      "Her iki kutuda da iki yıldızlı taş var. İşaret dört adaya inmeyi sağladı. İki kutunun payı yine yarı yarıya.",
    ],
  );
  scenes["din-felsefesi-ve-kelam"].choices.label = "İkinci kutudaki yıldızlı taşlar";
  scenes["din-felsefesi-ve-kelam"].choices.captions = [null, [
    "İki kutunun toplam yirmi taşından biri eşit olasılıkla seçiliyor. İlk kutunun yine iki taşında yıldız var.",
    "İkinci kutuda da yalnız iki yıldız var. Yıldızsız taşları elediğinde bir kutu diğerinden daha çok aday kaybediyor mu?",
    "Geriye her kutudan ikişer taş kaldı. Aday taşlar azaldı. Kutuların payı değişti mi?",
  ]];
  add(
    "karsilastirmali-dinler-tarihi",
    "Aynı ay, başka bir mevsim",
    "Ayları aynı evreden bir sonrakine say. On iki ayın sonunda aynı mevsim noktasına ne kadar kaldı?",
    [
      ["Ayları say", "Her küçük daire bir ayı gösteriyor. Aynı evreye dönüş ortalama 29,53 gün sürüyor."],
      ["Yılı tamamla", "On iki ay yaklaşık 354,37 gün sürdü. Bir güneş yılı dolana kadar geçen günleri alttaki cetvelde say."],
      ["Farkı oku", "Yılları aynı gün başlattık. On iki ay, bir güneş yılından yaklaşık 10,88 gün önce bitti."],
    ],
    (g, t) => {
      const {ink, gold, teal, paper, muted} = g.colors;
      const years = g.choice ? 3 : 1, months = 12 * years;
      const elapsed = months * g.phase(t, 0, .54);
      const gap = years * (365.2421897 - 12 * 29.530588861);
      const x = days => 706 - 15 * days;
      g.text(400, 44, Math.floor(elapsed) + " / " + months + " ay", 29, paper, "center");
      for (let i = 0; i < months; i++) {
        const cx = 125 + (i % 12) * 50, cy = (years === 1 ? 128 : 85) + Math.floor(i / 12) * 42;
        const p = g.phase(elapsed, i, i + 1);
        g.circle(cx, cy, 15, p ? teal : ink, p ? teal : stone, 2);
        if (p) g.circle(cx + 7, cy - 5, 13, "#1c3039");
      }
      // Son 40 gün büyütülür. Alt cetvel her iki koşulda da aynı ölçekte.
      g.line(x(40), 243, x(0), 243, muted, 2);
      for (let d = 0; d <= 40; d++) {
        g.line(x(d), 243, x(d), d % 5 ? 250 : 258, muted, 2);
        if (!(d % 10)) g.text(x(d), 290, d, 25, paper, "center");
      }
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6;
        g.line(x(0) + 17 * Math.cos(a), 210 + 17 * Math.sin(a), x(0) + 23 * Math.cos(a), 210 + 23 * Math.sin(a), gold, 3);
      }
      g.circle(x(0), 210, 12, gold);
      if (elapsed === months) {
        const mx = x(gap);
        g.circle(mx, 212, 17, teal);
        g.circle(mx + 7, 206, 14, "#1c3039");
        g.line(mx, 232, mx, 252, teal, 4);
        g.line(mx, 243, mx + (x(0) - mx) * g.phase(t, .57, .9), 243, teal, 6);
      }
      const answer = gap.toFixed(2).replace(".", ",");
      g.text(400, 365, t < .9 ? "Güneş yılı sonuna kalan günler" : "Yaklaşık " + answer + " gün erken", 28, paper, "center");
    },
  );
  scenes["karsilastirmali-dinler-tarihi"].choices = {
    label: "Ek ay olmadan geçen süre",
    options: ["Bir yıl", "Üç yıl"],
    results: [
      "12 ay yaklaşık 354,37 gün. Bir güneş yılının sonuna yaklaşık 10,88 gün kala ay yılı doldu.",
      "36 ay yaklaşık 1063,10 gün. Üç güneş yılının sonuna yaklaşık 32,63 gün kala üçüncü ay yılı doldu.",
    ],
    captions: [
      null,
      [
        "Her sırada on iki ay var. Üç sırayı doldururken hiçbirine on üçüncü bir ay eklemiyoruz.",
        "Otuz altı ay geçti. Hilal işaretini alttaki cetvelde bul. Üçüncü güneş yılının sonuna kaç gün kalmış?",
        "Üç döngüde biriken fark yaklaşık 32,63 gün. Bir ay daha ekleyen başka bir takvimde fark hangi yöne değişir?",
      ],
    ],
  };
  window.AcelyaScenes.register(scenes);
})();
