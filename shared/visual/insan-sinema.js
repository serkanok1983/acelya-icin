// Film şeridinde kadraj, zaman ve oyuncu hareketi.
(() => {
  "use strict";
  const scenes = {};
  function scene(slug, title, lead, chapters, draw, options, results) {
    scenes[slug] = { title, lead, steps: chapters.map(([title, text]) => ({ title, text })), draw };
    if (options) scenes[slug].choices = { label: "Prova", options, results };
  }
  function wash(g, top, bottom, from, to) {
    const tint = g.ctx.createLinearGradient(0, top, 0, bottom);
    tint.addColorStop(0, from);
    tint.addColorStop(1, to);
    return tint;
  }
  function actor(g, x, y, s, c, facing = 1, reach = 0) {
    const ctx = g.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * facing, s);
    ctx.beginPath();
    ctx.ellipse(-5, 0, 24, 3, 0, 0, 2 * Math.PI);
    ctx.fillStyle = "#07162550";
    ctx.fill();
    g.path(
      [
        [-16, 0],
        [-14, -52],
        [-5, -61],
        [8, -58],
        [17, -45],
        [15, 0],
      ],
      null,
      0,
      c,
      true,
    );
    g.path([[-12,-50], [-4,-60], [9,-58], [12,-47], [-1,-52]], null, 0, "#f5e8cb", true);
    g.path([[-16,0],[-12,-50],[-6,-40],[0,0]], null, 0, "#10344242", true);
    g.line(7,-48,12,-2,"#29374950",1.4);
    for (let i=0; i<3; i++) g.circle(8+i,-43+i*13,1.2,"#fff1ba");
    g.circle(1, -74, 13, "#edbc91");
    g.path([[11,-80],[17,-71],[13,-70],[11,-65],[7,-66]], null, 0, "#edbc91", true);
    g.line(10,-67,13,-67,"#96564a",1.2);
    g.path(
      [
        [-12, -77],
        [-10, -87],
        [4, -90],
        [14, -82],
        [8, -79],
      ],
      null,
      0,
      "#322e38",
      true,
    );
    g.circle(-8,-73,3.5,"#d69775");
    g.line(-7,-41,-4+9*reach,-27-5*reach,"#091f3660",10);
    g.line(-4+9*reach,-27-5*reach,3+23*reach,-25-12*reach,"#edbc91",6);
    g.line(5,-80,10,-81,"#513232",1);
    g.circle(8, -76, 1.8, "#263240");
    ctx.restore();
  }
  function door(g, x, y, w, h, open = 0) {
    g.rect(x, y, w, h, "#162331", "#d1a571", 5);
    g.path(
      [
        [x + 2, y + 2],
        [x + w * (1 - 0.85 * open) - 2, y + 2 + 14 * open],
        [x + w * (1 - 0.85 * open) - 2, y + h - 3],
        [x + 2, y + h - 3],
      ],
      "#6d5142",
      2,
      "#97684c",
      true,
    );
    if (!open) {
      for (const d of [.08,.62]) {
        g.rect(x+w*.13, y+h*d, w*.74, h*(d < .6 ? .38 : .28), "#845740", "#ca8f5c", 3);
      }
      g.line(x+w*.85,y+h*.55,x+w*.73,y+h*.55,"#ffe1a3",5);
    }
    g.circle(x + w * (0.87 - 0.76 * open), y + h * 0.55, 5, g.colors.gold,"#483536",1.6);
  }
  function clock(g, x, y, r) {
    g.circle(x+3, y+5, r+5, "#141c2a70");
    g.circle(x, y, r, g.colors.paper, "#6b634f", 4);
    g.circle(x,y,r*.92,null,"#bc8f5d",2);
    for (let i = 0; i < 12; i++) {
      let a = (i * Math.PI) / 6;
      g.line(
        x + r*.79 * Math.sin(a),
        y - r*.79 * Math.cos(a),
        x + r*.88 * Math.sin(a),
        y - r*.88 * Math.cos(a),
        "#394754",
        i % 3 ? 1.8 : 3,
      );
    }
    g.path(
      [
        [x - r * 0.47, y + r * 0.26],
        [x, y],
        [x + r * 0.15, y - r * 0.71],
      ],
      "#26323d",
      Math.max(2,r*.044),
    );
    g.circle(x,y,r*.05,"#a24a45");
  }
  function envelope(g, x, y, w) {
    g.rect(x, y, w, w * 0.61, "#efcf9d", "#463e37");
    g.path(
      [
        [x, y],
        [x + w * 0.5, y + w * 0.34],
        [x + w, y],
      ],
      "#775a46",
      2,
    );
  }
  function key(g, x, y, s = 1) {
    g.circle(x, y, 8 * s, null, g.colors.gold, 4 * s);
    g.line(x + 8 * s, y, x + 33 * s, y, g.colors.gold, 4 * s);
    g.line(x + 27 * s, y, x + 27 * s, y + 7 * s, g.colors.gold, 4 * s);
  }
  function pier(g, t, people = true) {
    const { teal } = g.colors;
    g.rect(0, 0, 800, 250, wash(g, 20, 210, "#383f68", "#f3a171"));
    for (const r of [76,57,42]) g.circle(638,89,r,r===42?"#ffdfa0":"#ffc58324");
    for (let i=0; i<5; i++) {
      const x = 310 + i*27 + t*33, y = 103 - 8*i + 7*Math.sin(t*5+i);
      const flap = Math.cos(i+t*20)*5;
      g.path([[x-8,y+flap],[x,y],[x+8,y+flap]],"#3c3d55",2);
    }
    [
      [0, 108],
      [130, 86],
      [298, 142],
      [470, 115],
      [630, 139],
      [800, 98],
    ].forEach(([x, y], i, a) => {
      if (i)
        g.path(
          [
            [a[i - 1][0], a[i - 1][1] + 45],
            [x, y + 45],
            [x, 224],
            [a[i - 1][0], 224],
          ],
          null,
          0,
          "#445f70",
          true,
        );
    });
    g.rect(0, 217, 800, 83, wash(g,217,294,"#579397","#25465c"));
    for (let i=0; i<13; i++) {
      const x=638+22*Math.sin(i*52+t*5), y=219+i*6;
      const length=8+17*(1+Math.cos(i*13+t*6));
      g.line(x-length,y,x+length,y,"#ffdc8e80",2);
    }
    for (let i = 0; i < 27; i++) {
      let x = ((i * 83 + t * 11) % 820) - 15;
      g.line(x, 229 + (i % 5) * 12, x + 16 + (i % 4) * 3, 229 + (i % 5) * 12, "#79a7a7", 1.4);
    }
    const bx = 462 + 20 * t;
    g.path(
      [
        [bx, 208],
        [bx + 148, 208],
        [bx + 123, 224],
        [bx + 18, 224],
      ],
      null,
      0,
      "#142735",
      true,
    );
    g.rect(bx + 31, 186, 83, 22, "#dfbd93");
    for(let i=0;i<6;i++) g.rect(bx+36+i*12,191,8,8,"#214058");
    g.line(bx+30,184,bx+116,184,"#fef1bc",3);
    g.rect(bx + 71, 176, 13, 12, "#a16c55");
    g.rect(0, 294, 800, 64, "#71534a");
    g.line(0, 291, 800, 291, "#d8b28c", 5);
    for (let i = 0; i < 8; i++) g.line(i * 120 - 13, 300, i * 120 - 6, 358, "#4b413e", 4);
    if (people)
      for (let i = 0; i < 10; i++)
        actor(
          g,
          30 + i * 71 + 18 * t * (i % 2 ? 1 : -1),
          291,
          0.56 + (i % 3) * 0.12,
          i % 3 ? teal : "#cd936b",
          i % 2 ? 1 : -1,
        );
  }
  function room(g) {
    g.rect(0, 0, 800, 278, wash(g,23,278,"#192a42","#4b5b70"));
    g.rect(0, 278, 800, 82, wash(g,278,342,"#795943","#3d3842"));
    g.line(0,272,800,272,"#1a2b3d",9);
    for (let i = 0; i < 11; i++) g.line(400 + (i - 5) * 58, 279, 400 + (i - 5) * 101, 359, "#766255");
    g.path([[43,179],[178,179],[552,342],[232,342]],null,0,"#ffd2991a",true);
    g.rect(43, 55, 135, 124, wash(g,55,178,"#648eab","#ffd5a0"), "#716352", 6);
    g.circle(147,133,19,"#fff2b2");
    for (let i=0;i<6;i++) {
      const y = 147-14*Math.sin(i*12);
      g.rect(46+i*21,y,20,177-y,"#374d62");
      g.rect(51+i*21,y+7,6,6,"#e7bd76");
    }
    g.line(111, 55, 111, 178, "#716352", 4);
    g.line(44, 113, 178, 113, "#716352", 4);
  }
  function film(g, label) {
    g.rect(0, 0, 800, 23, "#111a21");
    g.rect(0, 342, 800, 58, "#111a21");
    for (let i = 0; i < 22; i++) {
      g.rect(i * 38 + 5, 6, 18, 9, "#647078");
      g.rect(i * 38 + 5, 345, 18, 8, "#647078");
    }
    g.text(400, 385, label, 22, g.colors.paper, "center");
  }
  function wheel(g, x, y, r, a) {
    g.circle(x, y, r, null, "#e2b57c", 5);
    for (let i = 0; i < 8; i++) {
      let q = a + (i * Math.PI) / 4;
      g.line(x, y, x + (r - 3) * Math.cos(q), y + (r - 3) * Math.sin(q), "#c69869", 4);
    }
    g.circle(x, y, 6, "#f5ddae");
  }
  scene(
    "sinema-dili-ve-kurgu",
    "İleri dönen teker neden geri gider?",
    "Sekiz çubuğun arasındaki açı 45°. Teker iki kare arasında saat yönünde 40° dönüyor. Üstteki işaretin yanından hangi çubuk geçiyor?",
    [
      ["Önce ara hareket", "Solda çubukları dönüş boyunca izle. Sağda kamera yalnızca sayacın ilerlediği anları gösteriyor."],
      ["İki kareyi eşleştir", "Sağdaki kesik çizgiler önceki kareyi gösteriyor. Tekerin tepesine bak. Yeni çubuk eski izin solunda mı, sağında mı?"],
      ["Bir ipucu ekle", "En yakın iki izi eşleştirince desen 5° geri kayar. Tek bir çubuğu boyarsan o çubuğun gerçekten gittiği 40°’yi izleyebilirsin."],
    ],
    (g, t) => {
      const c = g.ctx, {paper, teal, gold, coral} = g.colors;
      const time = 9 * t, sample = Math.floor(time), marked = g.choice === 1;
      const angle = 40 * Math.PI / 180;
      for (const x of [222, 578]) {
        const camera = x > 400;
        const tint = c.createRadialGradient(x, 167, 20, x, 167, 165);
        tint.addColorStop(0, "#315062");
        tint.addColorStop(1, "#101e29");
        g.rect(x - 176, 23, 352, 318, tint);
        g.text(x, 48, camera ? "Kamera · " + (sample + 1) + ". kare" : "Kesintisiz dönüş", 20, paper, "center");
        g.circle(x, 179, 107, "#172935", "#667785", 2);
        g.circle(x, 179, 98, "#0b1926", "#b08356", 8);
        g.circle(x, 179, 102, null, "#eed3a0");
        c.save();
        c.lineCap = "butt";
        for (let k = 0; k < 72; k++) {
          const a = k * Math.PI / 36;
          const outer = k % 9 === 0 ? 117 : 111;
          g.line(x + 108 * Math.cos(a), 179 + 108 * Math.sin(a),
            x + outer * Math.cos(a), 179 + outer * Math.sin(a), k % 9 === 0 ? paper : "#778d92", 1.5);
        }
        c.restore();
        g.path([[x-7, 63], [x+7, 63], [x, 74]], null, 0, teal, true);
        for (let k = 0; k < 8; k++) {
          c.save();
          c.translate(x, 179);
          c.rotate((camera ? sample : time) * angle + k * Math.PI / 4);
          const colored = marked && k === 0;
          if (camera && sample > 0) {
            c.save();
            c.rotate(-angle);
            c.setLineDash([5, 4]);
            g.line(0, -37, 0, -93, colored ? coral : "#96abb8", colored ? 4 : 2);
            c.restore();
          }
          g.path([[-5, -14], [-2, -94], [2, -94], [5, -14]], null, 0, colored ? coral : gold, true);
          if (colored) {
            g.circle(0, -80, 10, coral, paper);
            g.circle(0, -80, 3, "#5e2620");
          }
          c.restore();
        }
        for (const [r, color] of [[21,"#71432a"],[17,gold],[11,"#101e29"],[5,paper]])
          g.circle(x, 179, r, color);
        // Yayın başlangıcı önceki karedeki izdir. İki koşulda da aynı çubuklar dönüyor.
        if (camera && sample) {
          const a = -Math.PI / 2 + (sample - 1) * (marked ? angle : -Math.PI/36);
          const b = a + (marked ? angle : -Math.PI/36);
          const color = marked ? coral : teal;
          c.beginPath();
          c.arc(x,179,119,a,b,!marked);
          c.strokeStyle = color;
          c.lineWidth = 5;
          c.stroke();
          g.circle(x+119*Math.cos(a),179+119*Math.sin(a),4,"#132537",paper);
          g.circle(x+119*Math.cos(b),179+119*Math.sin(b),5,color);
        }
        g.text(x, 326, camera ? (sample ? (marked ? "Boyalı çubuk  +40°" : "En yakın iz  −5°") : "İlk poz") : "Her kare aralığında  +40°", 21, marked && camera ? coral : paper, "center");
      }
      g.line(400, 52, 400, 322, "#466274", 1);
      film(g, marked ? "Halkalı işaret tek bir çubuğa bağlı" : "Kesik çizgiler önceki kareyi gösteriyor");
    },
    ["Özdeş çubuklar", "Bir çubuğu boya"],
    [
      "Sağda her çubuğun eski yerine en yakın yeni iz 5° geride kaldı. Saat yönünde 40° ilerleyen tekerin yan çubuğunu izleyince desen ters yöne gidiyor gibi göründü.",
      "Halkalı çubuğun yeri her yeni karede saat yönünde 40° değişti. Hemen geride görünen çubuk başka bir çubuk. Boya, iki kare arasında aynı parçayı bulmayı sağladı.",
    ],
  );
  scenes["sinema-dili-ve-kurgu"].choices.captions = [
    null,
    [
      "Halkalı çubuğu izle. Tekerin hızı ve kameranın kare aralığı ilk denemeyle aynı.",
      "Kesik kırmızı çizgi önceki karede boyalı çubuğun yeriydi. Yeni karede halka o çizgiden hangi yönde uzaklaştı?",
      "Halka saat yönünde 40° ilerledi. Önceki izin 5° gerisinde kalan ise işaretsiz komşu çubuk.",
    ],
  ];
  scene(
    "belgesel-ve-deneysel-sinema",
    "Kadrajın dışında kim kaldı?",
    "Aynı iskele kaydını iki kadrajla izle. Yıllık yolcu sayısını görüntüden çıkarabilir misin?",
    [
      ["Tanıklık", "Soldan sağa ilerleyen çizgi, aynı fotoğraftaki yolcuları birer kez saymana yardım ediyor. Çizginin geçtiği her başın üstünde bir işaret beliriyor."],
      [
        "Kırpma",
        "Altın çerçevenin içinde kalan işaretlerle iskeledeki yolcuları karşılaştır. Sayım değiştiyse kim iskeleden ayrıldı?",
      ],
      [
        "İddia",
        "Bu yıl daha az yolcu geçtiğini söyleyebilir misin? İki yılın aynı yöntemle tutulmuş geçiş kayıtlarını iste.",
      ],
    ],
    (g, t) => {
      // Her iki denemede de aynı anı dondur. Yalnız kadrajın kapsadığı alan değişir.
      pier(g, 0, false);
      const people = Array.from({ length: 10 }, (_, j) => 58 + 76 * j);
      people.forEach((x, j) => actor(g, x, 291, 0.65 + (j % 3) * 0.15,
        j % 3 ? g.colors.teal : g.colors.coral, j % 2 ? -1 : 1));
      const seenTo = 31 + 738 * g.phase(t, 0, 0.57);
      const k = g.choice ? g.phase(t, 0.55, 0.96) : 0;
      const edge = 15 + 219 * k * k * (3 - 2 * k);
      const visible = people.filter(x => x <= seenTo && x >= edge && x <= 800 - edge);
      for (const x of people) {
        if (x > seenTo) continue;
        g.line(x, 181, x, 202, g.colors.gold, 2);
        g.circle(x, 176, 6, g.colors.gold, "#322e38", 2);
      }
      if (t < 0.57) {
        g.rect(seenTo - 24, 123, 24, 182, "#ffc46d22");
        g.line(seenTo, 123, seenTo, 305, g.colors.gold, 3);
      }
      g.rect(0, 23, edge, 319, "#081219dc");
      g.rect(800 - edge, 23, edge, 319, "#081219dc");
      g.rect(edge, 26, 800 - 2 * edge, 312, null, g.colors.gold, 3);
      g.rect(263, 52, 274, 45, "#142735ed");
      g.text(400, 82, "Kadrajda sayılan  " + visible.length, 23, g.colors.paper, "center");
      if (seenTo >= people[9]) {
        for (let j=0; j<10; j++) {
          const inside = visible.includes(people[j]);
          const x=292+24*j;
          g.circle(x,321,7,inside ? g.colors.gold : "#102032",inside ? "#182838" : "#94a1b3");
          if (!inside) g.line(x-5,326,x+5,316,"#94a1b3",2);
        }
      }
      film(g, t < 0.57 ? "Çekim anı sabit    •    İlk sayım" :
        (g.choice ? "Dar kadraj" : "Geniş kadraj") + "    •    Aynı iskele, aynı an");
    },
    ["Geniş kadraj", "Dar kadraj"],
    [
      "Geniş kadrajda on yolcu sayılıyor. Bu sayı yalnızca çekim anındaki görüntüye ait.",
      "Çerçeve iki yandan üçer kişiyi dışarıda bırakıyor. Kadrajda dört kişi kaldı. Oysa on yolcu da aynı yerde duruyor.",
    ],
  );
  scene(
    "film-kuramlari",
    "Bakışın arkasına hangi plan gelir?",
    "Görevli kapıya bakıyor. Ardından gelen planı değiştirerek bakışın nasıl anlam kazandığını incele.",
    [
      ["Bakış", "İlk planda görevlinin bakış yönünü görebilirsin. Beklemesinin nedeni henüz açık değildir."],
      ["Nesne", "Bakışı izleyen yakın planda bir saat var. Görevlinin bir trenin vaktini kolladığını düşündüysen bu bağlantıyı hangi iki görüntü arasında kurdun?"],
      [
        "Karşı kanıt",
        "Peronda hem bekleyenler hem ayrılanlar var. Saat planı zamanla ilgili bir yorum öneriyor ama görevlinin hangi treni beklediğini göstermiyor.",
      ],
    ],
    (g, t) => {
      const i = Math.min(2, Math.floor(t * 3));
      const local = 3 * t - i;
      const insert = (x, y, scale) => {
        g.ctx.save();
        g.ctx.translate(x, y);
        g.ctx.scale(scale, scale);
        if (g.choice) {
          g.rect(-89, -106, 177, 77, "#996947", "#d1ad75", 4);
          g.rect(-104, 11, 207, 22, "#b07c52", "#e3be89", 3);
          for (const side of [-85, 85]) g.line(side, -32, side, 112, "#ae835c", 10);
        } else clock(g, 0, 0, 106);
        g.ctx.restore();
      };
      if (i === 2) {
        pier(g, local, false);
        for (let j = 0; j < 8; j++)
          actor(g, 160 + j * 62 + (j % 2 ? 100 * local : 0), 290, 0.74, j % 2 ? g.colors.coral : g.colors.teal);
        g.rect(50, 41, 198, 78, "#142735", g.colors.paper, 1);
        insert(91, 80, 0.29);
        g.text(180, 86, "2. plan", 19, g.colors.paper, "center");
      } else {
        room(g);
        if (!i) {
          door(g, 470, 74, 108, 204);
          actor(g, 274 + 13 * local, 296, 2.3, g.colors.teal, 1, 0.4 * local);
        } else {
          g.rect(0, 23, 800, 319, "#14223866");
          insert(400, 178, 0.74 + 0.38 * local);
        }
      }
      film(
        g,
        [
          "Görevlinin bakışı",
          g.choice ? "Boş sandalyenin yakın planı" : "Saatin yakın planı",
          "Peronda kalanlar ve gidenler",
        ][i],
      );
    },
  );
  scenes["film-kuramlari"].choices = {
    label: "Bakışı izleyen plan",
    options: ["Saat", "Boş sandalye"],
    results: [
      "Bakıştan sonra gelen saat, görevlinin zamanı kolladığı yorumuna dayanak verir.",
      "Aynı bakış şimdi beklenen bir kişiyi düşündürüyor. Peron görüntüsü, kimin beklendiğini doğrulamıyor.",
    ],
    captions: [
      null,
      [
        "Görevli kapıya doğru bakıyor. İlk planda bir bekleme nedeni görünmüyor.",
        "Bakışı izleyen yakın planda boş bir sandalye var. Sandalyeye kim oturabilirdi?",
        "Aynı bakış şimdi beklenen bir kişiyi düşündürüyor. Peron görüntüsü, kimin beklendiğini doğrulamıyor.",
      ],
    ],
  };
  // İki bağımsız hareketin başlangıçları değişir. Son poz ikisinde de aynı.
  function gesture(g, x, side, progress) {
    const c = g.ctx, skin = side > 0 ? "#f3c180" : "#d1b396",
      sleeve = side > 0 ? "#ae4640" : "#725669", ink = "#152431";
    c.save();
    c.translate(x, 121);
    c.scale(side, 1);
    // Profil, gömlek yakası ve kostüm.
    c.fillStyle = skin;
    c.beginPath();
    c.moveTo(-19, 52);
    c.lineTo(-14, 10);
    c.bezierCurveTo(-33, -48, 22, -54, 27, -14);
    c.lineTo(35, 0);
    c.lineTo(27, 2);
    c.quadraticCurveTo(29, 22, 13, 21);
    c.lineTo(15, 53);
    c.closePath();
    c.fill();
    g.circle(-21, -9, 29, ink);
    g.circle(-5, -31, 24, ink);
    g.circle(17, -32, 14, ink);
    g.circle(-43, -27, 19, ink);
    g.circle(0, 1, 8, skin);
    g.circle(0, 8, 4, "#fff2b1");
    g.line(14, -14, 23, -15, ink, 2);
    g.circle(21, -8, 2.5, ink);
    g.line(22, 9, 27, 8, "#8f3941", 2);
    g.path([[-14, 29], [17, 35], [42, 114], [31, 159], [-75, 159], [-67, 80], [-44, 46]], null, 0, sleeve, true);
    g.path([[-22, 28], [17, 35], [20, 73]], null, 0, "#fce5b7", true);
    g.path([[-43, 44], [-18, 29], [21, 88], [-24, 64]], null, 0, "#511f31", true);
    g.circle(27, 99, 3, "#fce5b7");
    // İki dönme hareketi dirsekle bileği her karede bitişik tutar.
    const eased = progress * progress * (3 - 2 * progress);
    const elbowX = -28 + 77 * Math.sin(.2 + .97 * eased);
    const elbowY = 64 + 77 * Math.cos(.2 + .97 * eased);
    g.line(-28, 64, elbowX, elbowY, ink, 39);
    g.line(-28, 64, elbowX, elbowY, sleeve, 34);
    g.circle(elbowX, elbowY, 17, sleeve);
    c.translate(elbowX, elbowY);
    c.rotate(-.22 - .94 * eased);
    g.line(0, 0, 70, 0, ink, 30);
    g.line(0, 0, 70, 0, sleeve, 26);
    g.rect(56, -13, 12, 26, "#fff2b1");
    g.rect(68, -7, 18, 14, skin);
    c.translate(86, 0);
    c.rotate(-.42 * eased);
    g.circle(0, 0, 11, skin);
    for (let i = 0; i < 4; i++) g.line(4, i * 5 - 7, 26 - Math.abs(i - 1) * 4, i * 7 - 10, skin, 4);
    g.line(0, -7, 10, -19, skin, 5);
    c.restore();
  }
  scene(
    "film-cozumleme-atolyesi",
    "İki el, tek hareket mi?",
    "Bir sahne taslağında karşılıklı iki profil görüyorsun. İkinci görüntüyü açıklamak için yüzlerin benzerliğinden başka hangi ipucunu ararsın?",
    [
      ["Kadrajı aç", "Kamera geri çekilirken sağdaki çerçeveye bak. Bunun bir ayna olabileceğini düşündüren ayrıntı hangisi?"],
      ["Başlangıcı yakala", "İki elin kalkmaya başladığı anları karşılaştır. Aşağıdaki şeritler yalnızca ellerin hareket ettiği süreleri kaydediyor."],
      ["Son pozu sorgula", "İki el birlikte kalktı ve birlikte durdu. Bu zamanlama bir aynayla uyumlu. Aynı hareketi prova eden iki kişi de böyle görünebilir."],
    ],
    (g, t) => {
      const c = g.ctx, second = g.choice ? .61 : .32;
      const scale = 1 + .14 * (1 - g.phase(t, .01, .31));
      c.save();
      c.beginPath();
      c.rect(0, 23, 800, 257);
      c.clip();
      c.translate(400, 140);
      c.scale(scale, scale);
      c.translate(-400, -140);
      const glow = c.createRadialGradient(340, 140, 30, 340, 140, 360);
      glow.addColorStop(0, "#eeaf69");
      glow.addColorStop(1, "#442333");
      g.rect(0, 0, 800, 290, glow);
      for (let x = 0; x < 800; x += 28) g.line(x, 0, x, 280, "#5422332a", 3);
      g.rect(400, 39, 250, 253, "#6c8e97", "#492932", 14);
      g.rect(400, 39, 250, 253, null, "#fabd6d", 8);
      for (const x of [400, 650]) g.circle(x, 39, 9, "#ffe6a6", "#5b392e", 2);
      gesture(g, 274, 1, g.phase(t, .32, .62));
      gesture(g, 526, -1, g.phase(t, second, second + .3));
      for (const x of [565, 581, 630]) g.line(x, 47, x - 152, 262, "#fff9de30", x === 565 ? 15 : 4);
      c.restore();
      for (const [y, label, start, color] of [[297,"Sol",.32,"#f5b563"],[324,"Sağ",second,"#8edbe4"]]) {
        g.text(106, y+6, label, 17, color);
        g.rect(162, y-4, 533, 8, "#394b57");
        g.rect(162 + 533 * start, y - 5, 533 * .3 * g.phase(t, start, start + .3), 10, color);
      }
      g.line(162 + 533 * t, 286, 162 + 533 * t, 336, "#ffeed5", 2);
      film(g, "Elleri izle  ·  Hareket ne zaman başladı?");
    },
    ["Eşzamanlı", "İkincisi gecikiyor"],
    [
      "Şeritlerin iki ucu da hizalandı. İki el aynı anda kalkıp aynı anda durdu. Karşılıklı duruş ve çerçeveyle birlikte bu gözlem ayna yorumunu destekliyor.",
      "İki el son karede aynı yükseklikte. Sağdaki şerit soldakinden geç başladı. Bu gecikmeyi olağan bir ayna yansımasıyla açıklamak güç.",
    ],
  );
  scenes["film-cozumleme-atolyesi"].choices.label = "İki elin hareketi";
  scenes["film-cozumleme-atolyesi"].choices.captions = [
    null,
    [
      "Çerçeve aynı yerde. Bu kez aynaya benzeyen yüzeyin içindeki ele odaklan.",
      "Soldaki el yükselirken sağdaki elin durduğu yere bak. Alt şeritte hareket izi belirdi mi?",
      "Son pozlar eşleşti ama sağdaki el daha geç kalktı. Bu farkı tek karede göremezdin.",
    ],
  ];
  scene(
    "senaryo-ve-dramaturji",
    "Son vapur ve bir zarf",
    "Kapı kapanana kadar aynı planı iki kez izleyeceksin. Zarf el değiştirirse bir sonraki planda kimi takip edersin?",
    [
      ["Hedef", "Kuryenin elindeki zarfın kırmızı mührünü bul. Vapur hareket ederse kurye için hangi seçenek ortadan kalkar?"],
      ["Engel", "Kurye kapıda duruyor. Karşısında bir yolcu var. Şu anda yolcunun yapabileceği ama kuryenin yapamayacağı ne var?"],
      ["Karar", "Kırmızı mührün geçtiği tarafa bak. Bu anda yolcunun zarfı iletebileceğini söyleyebilirsin. Peki son alıcıya ulaştığını göstermek için bir plan daha gerekir mi?"],
    ],
    (g, t) => {
      pier(g, t, false);
      const { paper, teal, coral, gold } = g.colors;
      const walk = g.phase(t, 0, 0.43);
      const drop = g.phase(t, 0.36, 0.61);
      const decide = g.phase(t, 0.62, 0.85);
      const depart = g.phase(t, 0.85, 1);
      const give = !g.choice;
      const x = 88 + 278 * walk - (give ? 0 : 29 * depart);
      const y = 292 - 2.5 * Math.abs(Math.sin(walk * 8 * Math.PI));
      const passenger = 453 + (give ? 66 * depart : 0);
      g.rect(45, 45, 180, 45, "#122838");
      g.text(135, 75, "SON VAPUR", 22, paper, "center");
      g.line(410, 292, 410, 176, "#513a2e", 11);
      const angle = -Math.PI / 2 * (1 - drop);
      for (let k = 0; k < 8; k++) {
        const c = Math.cos(angle), s = Math.sin(angle);
        g.line(410 + k * 14 * c, 176 + k * 14 * s, 410 + (k + 1) * 14 * c, 176 + (k + 1) * 14 * s,
          k % 2 ? "#df7867" : paper, 9);
      }
      g.circle(410, 176, 9, gold, "#493d35");
      actor(g, x, y, 1.13, teal, 1, 0.56 + (give ? 0.6 : -0.5) * decide - (give ? depart : 0));
      actor(g, passenger, 292, 1.05, coral, depart > 0.2 ? 1 : -1, give ? decide * (1 - 0.57 * depart) : 0);
      const seal = give ? x + 22 + 39 * decide + 99 * depart : x + 22 - 13 * decide;
      const height = y - 36 - 12 * Math.sin(decide * Math.PI) - (give ? 4 : 14) * decide;
      envelope(g, seal - 19, height - 11, 38);
      g.circle(seal, height, 4, "#ad3a30");
      // Mührün konumu iskeledeki kapıyla aynı yatay ölçekte okunur.
      g.rect(0, 298, 800, 43, "#172f3d");
      g.text(28, 327, "Kurye", 21, teal);
      g.text(770, 327, "Yolcu", 21, coral, "right");
      g.line(110, 319, 685, 319, "#637580", 3);
      g.line(410, 303, 410, 335, paper, 3);
      g.line(110, 319, seal, 319, gold, 4);
      g.circle(seal, 319, 8, "#d45c4e", paper);
      g.ctx.save();
      g.ctx.setLineDash([4,5]);
      g.line(seal,height+14,seal,308,"#ffdeaa",2);
      g.ctx.restore();
      if (decide>0 && depart<1) g.circle(seal,height,17+4*Math.sin(decide*Math.PI),null,gold,2);
      film(g, t < 0.43 ? "Kurye zarfı vapura yetiştirmeye çalışıyor." : t < 0.69 ? "Kapı kapanıyor." :
        give ? "Zarfı yolcuya uzatıyor." : "Zarfı kendine çekiyor.");
    },
  );
  scenes["senaryo-ve-dramaturji"].choices = {
    label: "Kurye kapıda ne yapıyor?",
    options: ["Zarfı uzatıyor", "Zarfı geri çekiyor"],
    results: [
      "Zarf yolcunun eline geçti. Kurye kapının gerisinde kaldı. Teslimin tamamlanması şimdi bir başkasının ne yapacağına bağlı.",
      "Zarf kuryede kaldı. Yolcu bu sefer aracı olamıyor. Zarfı yetiştirme hedefi sürüyorsa kurye başka bir yol arayacak.",
    ],
    captions: [
      null,
      [
        "Kırmızı mührü izle. Zarf ve kurye aynı yöne ilerliyor. Vapuru gördüğünde kuryenin hedefini nasıl tarif edersin?",
        "Kapı kapanırken yolcunun konumu aynı kaldı. Kuryenin elini takip et. Mühür kapı çizgisine ne kadar yaklaşacak?",
        "Kurye geri çekilince mühür nerede kaldı? Yolcunun zarfı ulaştıracağı bir devam sahnesi yazmak için araya hangi eylemi eklemen gerekir?",
      ],
    ],
  };
  scene(
    "sinema-akimlari",
    "Bekleyişin ritmi",
    "Perondaki kuyruğu önce kesintisiz izle. Sonra teker ve kaşe planlarıyla kes.",
    [
      ["Bekleyen beden", "Altı yolcu da sağdaki gişeye dönük. Öndeki kişinin ayaklarının altındaki sarı çizgiyi aklında tut."],
      ["Planların ritmi", "Uzun planda beklerken arka plandaki treni izle. Öteki denemede tekerlek ve kaşe yakın planda görünüyor. Hangi ritim sana daha hızlı geliyor?"],
      [
        "Geri dönüş",
        "Öndeki yolcunun yerini sarı çizgiyle karşılaştır. Kurgu sana hız duygusu verdiyse bu duyguyu hangi iki hareket yarattı?",
      ],
    ],
    (g, t) => {
      const i = g.choice ? Math.min(3, Math.floor(t * 4)) : 0;
      if (i === 0 || i === 3) {
        // Sabit kamera, hareketli vagon. Gişenin ve kuyruğun koordinatları değişmez.
        g.rect(0, 23, 800, 319, wash(g,23,236,"#192a3c","#504558"));
        g.rect(0, 68, 800, 153, wash(g,68,217,"#6e9c9b","#275268"));
        const travel = 852 * t;
        for (let j = -8; j < 8; j++) {
          const x = 123 * j + travel;
          g.rect(x, 82, 102, 85, "#203847", "#ceb693", 4);
          g.path([[x + 8, 91], [x + 45, 91], [x + 90, 157], [x + 49, 157]], null, 0, "#405968", true);
          g.line(x + 51, 84, x + 51, 166, "#bfa587", 3);
        }
        g.rect(0, 182, 800, 9, "#d99568");
        g.rect(0, 245, 800, 97, wash(g,245,342,"#967253","#493c42"));
        for (let j = 0; j < 8; j++) g.line(94 + j * 102, 245, 40 + j * 122, 344, "#433d41", 2);
        g.rect(635, 43, 141, 253, "#724b3b", "#bf9878", 4);
        g.rect(649, 91, 113, 100, "#233041");
        g.text(706, 74, "GİŞE", 21, g.colors.paper, "center");
        g.rect(626, 192, 157, 11, "#bf9878");
        g.line(526, 296, 597, 296, g.colors.gold, 6);
        for(const x of [526,597]) g.line(x,287,x,302,g.colors.gold,4);
        for (let j = 0; j < 6; j++)
          actor(g, 146 + j * 83, 291, 1.22 + (j % 3) * 0.09, j % 2 ? g.colors.coral : g.colors.teal);
      } else if (i === 1) {
        g.rect(0, 23, 800, 319, wash(g,23,295,"#344e63","#162438"));
        g.rect(0, 290, 800, 18, "#968776");
        const a = (t - 0.25) * Math.PI * 8;
        for (const side of [-1,1]) wheel(g,400+side*295,169,119,a);
        wheel(g, 400, 169, 119, a);
        const x = 400 + 65 * Math.cos(a), y = 169 + 65 * Math.sin(a);
        g.line(x, y, 795, 169, "#b87557", 16);
        g.circle(x, y, 12, "#142735", g.colors.gold, 5);
      } else {
        const press = Math.sin(g.phase(t, 0.5, 0.75) * Math.PI);
        const y = 65 + 94 * press;
        g.rect(0, 23, 800, 319, wash(g,23,308,"#2f2635","#955d47"));
        g.rect(221, 221, 358, 85, g.colors.paper);
        g.text(260,269,"01",25,"#7f4b39","center");
        for(let j=0;j<10;j++)g.line(482+7*j,241,482+7*j,285,"#634335",j%3+1);
        for (let j = 0; j < 9; j++) g.line(291, 225 + 9 * j, 291, 229 + 9 * j, "#87503a", 2);
        if (t >= 0.625) {
          g.rect(349, 234, 102, 48, null, "#ac4838", 3);
          g.text(400, 267, "GEÇTİ", 21, "#ac4838", "center");
        }
        g.rect(336, y + 47, 128, 15, "#cd926a");
        g.rect(378, y, 44, 50, "#99755c");
        g.circle(400, y, 27, "#97684c", "#e2b57c", 3);
      }
      film(g, ["Peronda kuyruk", "Vagon tekeri", "Gişede kaşe", "Yine aynı kuyruk"][i]);
      if (g.choice) for (const x of [210, 400, 590]) g.line(x, 318, x, 337, g.colors.coral, 4);
      g.line(20, 328, 780, 328, "#132636", 6);
      g.line(20, 328, 20 + 760 * t, 328, g.colors.gold, 4);
    },
    ["Tek uzun plan", "Kesilmiş sıra"],
    [
      "Plan boyunca aynı altı yolcu sırada duruyor. Bekleyiş süresini kesinti olmadan izliyorsun.",
      "Tekerlek ve kaşe planlarından sonra yine aynı altı yolcu görünüyor. Kesme ritmi hızlansa da kuyruk ilerlemiyor.",
    ],
  );
  scene(
    "sinemada-kurgu-ve-zaman",
    "Anahtarın öyküsü iki sırada",
    "Üç planın olay saatleri sabit. Kurgu sırasını değiştirerek seyircinin bilgisine bak.",
    [
      ["İlk plan", "Saat 17.40. Bakıcı anahtarı masadaki kutunun içine bırakıyor. Anahtarın yerini artık biliyorsun."],
      ["İkinci plan", "Saat 18.00. Kapı görevlisi anahtarı kutudan alıyor. Yolcu geldiğinde ne bulmasını bekliyorsun?"],
      [
        "Son plan",
        "Saat 18.20. Yolcunun açtığı kutu boş. Anahtarın kimde olduğunu yolcudan önce biliyorsan bu bilgiyi hangi planda edindin?",
      ],
    ],
    (g, t) => {
      let k = Math.min(2, Math.floor(t * 3)),
        i = (g.choice ? [2, 0, 1] : [0, 1, 2])[k],
        u = t === 1 ? 1 : (t * 3) % 1;
      room(g);
      g.rect(212, 231, 335, 21, "#b98c64");
      g.rect(240, 252, 16, 80, "#916c58");
      g.rect(514, 252, 16, 80, "#916c58");
      const order = g.choice ? ["18.20", "17.40", "18.00"] : ["17.40", "18.00", "18.20"];
      for (let j = 0; j < 3; j++) {
        const x = 255 + 116 * j;
        g.text(x + 49, 66, order[j], 20, k === j ? g.colors.gold : g.colors.paper, "center");
        g.line(x, 81, x + 98, 81, "#1a2d3e", 4);
        if (j <= k) g.line(x, 81, x + 98 * (j === k ? u : 1), 81, g.colors.gold, 4);
      }
      g.rect(295, 184, 112, 46, "#503a36", "#e6ba81", 3);
      g.rect(295, 214, 112, 16, "#95684c", "#b98f68");
      if (i < 2) {
        const move = g.phase(u, 0.1, 0.84);
        const pull = i ? move : 1 - move;
        const who = 423 + 79 * pull;
        actor(g, who, 274, 1.5, i ? g.colors.teal : g.colors.gold, -1, 1.4*(1-pull));
        const kx = 336 + 158 * pull, ky = 199 - 36 * Math.sin(pull * Math.PI) + 26 * pull;
        g.line(who-5-48*(1-pull),236-22*(1-pull),kx+8,ky,"#edbc91",7);
        g.ctx.save();
        g.ctx.translate(kx,ky);
        g.ctx.rotate(pull * Math.PI / 2);
        key(g,0,0,1.12);
        g.ctx.restore();
        g.path([[who-24,238],[who+7,238],[who+4,261],[who-18,261]],"#ebd396",2,i?"#2b615e":"#996548",true);
        if (i && u>.84) g.circle(kx,ky,16,null,g.colors.gold,2);
      } else {
        actor(g, 509 - 53 * u, 284, 1.6, g.colors.coral, -1, 0.7 + 0.7 * u);
        const angle = g.phase(u, 0.08, 0.7) * 0.94;
        g.line(295, 183, 295 + 112 * Math.cos(angle), 183 - 112 * Math.sin(angle), "#d1a571", 6);
      }
      film(
        g,
        [
          "17.40  •  Bakıcı anahtarı kutuya bırakıyor",
          u>.84 ? "18.00  •  Anahtar görevlinin cebinde" : "18.00  •  Görevli anahtarı kutudan alıyor",
          "18.20  •  Kutuyu açan yolcu",
        ][i],
      );
    },
    ["Olay sırası", "Boş kutuyla başla"],
    [
      "Önce anahtarın bırakıldığını, sonra alındığını görüyorsun. 18.20’deki boş kutunun nedeni en son kareye gelmeden biliniyor.",
      "İlk karede kutu boş. Ardından 17.40 ve 18.00 görüntüleri, başlangıçta görülen boşluğun nasıl oluştuğunu açıklıyor.",
    ],
  );
  scenes["sinemada-kurgu-ve-zaman"].choices.captions = [
    null,
    [
      "Saat 18.20. Yolcu masanın üzerindeki kutuyu açıyor. Neden boş olduğunu şu anda söyleyebilir misin?",
      "Saat 17.40’a dönüyoruz. Bakıcı anahtarı aynı kutuya bırakıyor. Hangi olay hâlâ eksik?",
      "Saat 18.00. Görevli anahtarı kutudan alıyor. Açılıştaki soruya bu görüntüyle yanıt verebilirsin.",
    ],
  ];
  scene(
    "sinemada-mizansen",
    "Önce yüz mü, kapı mı?",
    "Oyuncu ile kapının yerini koru. Işık ikisinden hangisini ilk bakışta seçtiriyor?",
    [
      ["Yerleşim", "Solda yüzü kapıya dönük bir oyuncu var. Eşiğe olan uzaklığına ve ikisinin arasındaki boşluğa bak."],
      [
        "Işık",
        "Duvardaki ışık çemberi daralırken kenarını izle. Işık durduğunda hangi ayrıntı aydınlıkta kaldı?",
      ],
      [
        "Yorum",
        "Yüzdeki bakışla kapının eşiğini ayrı ayrı düşün. İki çekimde de yerleşim aynı kaldığı hâlde merak ettiğin şey değişti mi?",
      ],
    ],
    (g, t) => {
      room(g);
      g.rect(42,54,137,126,"#18304baf");
      door(g, 529, 65, 115, 212);
      actor(g, 230, 288, 1.65, "#a68573");
      const p = g.phase(t, 0.02, 0.93), u = p * p * (3 - 2 * p);
      g.path([[210,289],[244,289],[238-120*u,341],[134-120*u,341]], null,0,"#12233480",true);
      const x = 400 + u * (g.choice ? 180 : -167);
      const y = 126 + u * (g.choice ? 123 : 40);
      const radius = 244 - u * (g.choice ? 110 : 143);
      const shade = g.ctx.createRadialGradient(x, y, 12, x, y, radius);
      shade.addColorStop(0, "rgba(255,217,163,0.18)");
      shade.addColorStop(0.58, "rgba(255,210,140,0.08)");
      shade.addColorStop(0.85, "rgba(255,210,140,0.25)");
      shade.addColorStop(0.864, "rgba(7,14,27," + (0.26 + u * 0.41) + ")");
      shade.addColorStop(1, "rgba(7,14,27," + (0.32 + u * 0.46) + ")");
      g.rect(0, 22, 800, 321, shade);
      const beam = g.ctx.createLinearGradient(400, 22, x, y);
      beam.addColorStop(0, "#ffd79608");
      beam.addColorStop(1, "#ffdf991e");
      g.path([[373, 21], [427, 21], [x + radius * 0.64, y + 22],
        [x - radius * 0.64, y + 22]], null, 0, beam, true);
      if (g.choice) {
        g.ctx.save();
        g.ctx.globalAlpha = u;
        g.line(537, 276, 637, 276, "#fff4ba", 6);
        g.path([[537, 279], [637, 279], [683, 342], [493, 342]], null, 0, "#ffcd7b73", true);
        g.ctx.restore();
      }
      film(g, t < 0.78 ? "Sabit kamera   •   Işığın yönünü izle" :
        g.choice ? "Kapı eşiği   •   Kim gelebilir?" : "Oyuncunun yüzü   •   Kimi bekliyor?");
    },
    ["Yüze ışık", "Kapıya ışık"],
    [
      "Işık soldaki oyuncunun yüzünde toplanıyor. İzleyicinin dikkatini çekebilecek en aydınlık ayrıntı yüz oluyor.",
      "Oyuncu yerinde dururken aydınlık bölge sağdaki kapı eşiğine geçiyor. Aynı yerleşim bu kez kapıya dikkat çekiyor.",
    ],
  );
  scene(
    "sinemada-oyunculuk-yontemleri",
    "Zarf kimin görüş alanında?",
    "Aynı repliği iki kez izle. Dikey çizgi oyuncunun gövdesinin ön kenarını gösteriyor. Zarf bu çizgiden uzaklaşırken hangi yoruma yaklaşıyorsun?",
    [
      ["Yaklaşma", "Oyuncu kapıdaki görevliye yaklaşırken zarfı nerede tutuyor? Zarfın mühürlü yüzünü ve gövdeye uzaklığını aklında tut."],
      ["Replik", "“Ben beklerim.” sözü ekrana gelirken zarf hangi yöne gidiyor? Gövdenin önündeki çizgiyi referans al."],
      ["Durak", "Son karede görüneni tek cümleyle yaz. Sonra aynı harekete iki ayrı amaç bul. Hangisini sınamak için görevlinin karşılığını görmek isterdin?"],
    ],
    (g, t) => {
      const { paper, teal, gold } = g.colors;
      const c = g.ctx;
      const ease = (v) => v * v * (3 - 2 * v);
      const approach = ease(g.phase(t, 0, 0.39));
      const extend = ease(g.phase(t, 0.33, 0.9));
      const x = 162 + 86 * approach;
      const hand = x + 104 + (g.choice ? -110 : 85) * extend;
      const y = 232 - (g.choice ? -9 : 45) * extend - 14 * Math.sin(Math.PI * extend);
      const voice = t >= 0.34 && t <= 0.82;
      g.rect(0, 0, 800, 400, "#112130");
      g.rect(0, 22, 800, 305, "#294451");
      for (let i = 0; i < 16; i++) g.line(45*i, 22, 45*i, 327, "#233c49", 2);
      g.rect(526, 23, 206, 302, "#996950", "#172731", 12);
      g.rect(542, 30, 175, 297, wash(g,30,327,"#ed9867","#ffe9aa"));
      g.path([[542,30],[717,30],[717,327],[120,327]], null, 0, "#ffcd8533", true);
      for (let i = 0; i < 5; i++) g.line(545, 215 + i*20, 715, 215 + i*20, "#efbb79", 5);
      clock(g, 420, 80, 30);
      // Aynı kadraj ve replik zamanında değişen tek eylem zarfın hareketi.
      function profile(cx, cy, direction, jacket, collar, speaking) {
        c.save();
        c.translate(cx,cy);
        c.scale(direction,1);
        g.path([[-56,0],[-49,-118],[-18,-150],[21,-148],[45,-108],[46,0]],null,0,jacket,true);
        g.path([[-20,-153],[18,-159],[32,-105],[-2,-126]],null,0,collar,true);
        g.rect(-13,-182,28,39,"#c98462");
        g.circle(0,-192,34,"#edb988");
        g.path([[20,-208],[39,-181],[30,-178],[26,-160],[-5,-166]],null,0,"#edb988",true);
        g.path([[-34,-171],[-43,-207],[-23,-227],[16,-229],[36,-210],[14,-211],[-15,-180],[-18,-167]],null,0,"#29303c",true);
        g.circle(-13,-184,8,"#d89370");
        g.line(12,-202,23,-204,"#3c3940",3);
        g.circle(20,-195,3,"#202837");
        g.line(19,-171,28,-171,"#823c39",speaking ? 2 + 5 * Math.sin(32*t)**2 : 2);
        for (let j=0;j<3;j++) g.circle(24,-82+j*28,3,collar);
        c.restore();
      }
      profile(618,327,-1,"#934738","#f4b174",false);
      g.rect(585,209,28,17,paper);
      for (const j of [0,5]) g.line(591,215+j,607,215+j,"#6f6259",2);
      g.line(x+6,202,x+49+34*extend*(g.choice?-1:1),265,"#286466",35);
      g.line(x+49+34*extend*(g.choice?-1:1),265,hand-12,y+5,"#4ba69e",28);
      envelope(g, hand - 38, y - 24, 76);
      g.circle(hand,y+1,7,"#a3352b");
      g.line(hand-25,y+18,hand-12,y+11,"#de956e",11);
      profile(x,327,1,"#347b7c",teal,voice);
      c.setLineDash([6,8]);
      g.line(x+46,165,x+46,313,paper,2);
      c.setLineDash([]);
      if (voice) {
        g.rect(302,118,239,45,"#132634");
        g.text(421,149,"“Ben beklerim.”",26,paper,"center");
      }
      g.text(42,373,t < 0.34 ? "Yaklaşma" : voice ? "Replik" : "Durak",24,paper);
      g.line(215,365,750,365,"#637482",5);
      g.line(215+535*0.34,365,215+535*0.82,365,gold,6);
      g.circle(215+535*t,365,10,teal,"#122231",2);
    },
    ["Zarfı göster", "Zarfı sakla"],
    [
      "Replik sırasında mühür çizgiden uzaklaştı. Durakta zarf oyuncuyla görevli arasında, görünür kaldı. Görevlinin bunu nasıl yorumladığını henüz bilmiyoruz.",
      "Zarf gövdeye yaklaştı. Önce sol kenarı, sonra mührü örtüldü. Durakta zarfı göremiyoruz. İçeriğini gizlemek ve vermekten vazgeçmek bu jestin iki olası yorumu.",
    ],
  );
  scene(
    "sinemada-ses-ve-film-muzigi",
    "Kapıdaki el, ses izi ve bakış",
    "Üç ayrı anı izle. El tokmağa ne zaman değiyor, ses izi ne zaman yükseliyor, içerideki kişi ne zaman dönüyor? Çizgiler sesi duymadan da bu sırayı okumayı sağlıyor.",
    [
      ["El ve ses", "İlk vuruşta elin altındaki işaretle ses izinin ilk tepesini karşılaştır. Ortak zaman çizgisi ikisinden birden geçiyor mu?"],
      ["İkinci vuruş", "İkinci vuruşta çizgiyi durdur. Tokmağa değen el ile ikinci ses tepesini aynı hizada bulabiliyor musun?"],
      ["Bakış", "Dinleyicinin dönüşünü gösteren noktayı bul. İkinci ses ile bu nokta arasında ne kadar boşluk var? Öteki koşulda da aynı aralık korunuyor mu?"],
    ],
    (g, t) => {
      const { paper, teal, coral, gold } = g.colors;
      room(g);
      g.rect(324, 24, 476, 207, "#293c49");
      g.line(324, 24, 324, 230, "#122431", 6);
      door(g, 487, 42, 167, 190);
      const hits = [0.23, 0.49];
      const peaks = [hits[0], g.choice ? 0.76 : hits[1]];
      const turn = peaks[1] + 0.09;
      const pulse = (v, center, width) => Math.exp(-(((v - center) / width) ** 2));
      const strike = Math.max(...hits.map(a => pulse(t, a, 0.055)));
      const hand = 422 + 123 * strike;
      g.circle(574, 135, 22, "#483e36", gold, 4);
      g.circle(574, 124, 7, gold);
      g.line(338, 158, hand - 32, 135, "#497b86", 27);
      g.line(hand - 35, 135, hand, 135, "#dfa07a", 16);
      g.circle(hand, 135, 10, "#efbe97");
      for (let i = -1; i <= 1; i++) g.line(hand - 5, 134 + 5 * i, hand + 4, 134 + 5 * i, "#ab7652", 1);
      const look = g.phase(t, turn, turn + 0.07);
      actor(g, 231, 230, 1.55, teal, look < 0.5 ? -1 : 1);
      const dx = 2 * look - 1;
      g.line(231, 74, 231 + 55 * dx, 74, teal, 4);
      g.path([[231 + 46 * dx, 66], [231 + 55 * dx, 74], [231 + 46 * dx, 82]], teal, 4);
      const x = v => 162 + 590 * v;
      g.rect(0, 231, 800, 111, "#152b3b");
      ["El", "Ses", "Bakış"].forEach((label, i) => {
        const y = 251 + 35 * i;
        g.text(121, y + 7, label, 21, [coral, gold, teal][i], "right");
        g.line(x(0), y, x(1), y, "#4c6272", 2);
      });
      for (const hit of hits) g.path([[x(hit) - 8, 261], [x(hit), 240], [x(hit) + 8, 261]], null, 0, coral, true);
      const wave = Array.from({ length: 391 }, (_, n) => {
        const v = n / 390;
        const a = Math.max(...peaks.map(p => pulse(v, p, 0.026)));
        return [x(v), 286 - 15 * a * Math.cos(514 * (v - (v < 0.36 ? hits[0] : peaks[1])))];
      });
      g.path(wave, gold, 2.5);
      if (t >= turn) g.circle(x(turn), 321, 8, teal);
      const delay = Math.max(...peaks.map(p => pulse(t, p, 0.036)));
      if (delay>.03) {
        g.ctx.save();
        g.ctx.globalAlpha=delay;
        for(const r of [35,48]) {
          g.ctx.beginPath();
          g.ctx.arc(574,135,r,.78,2.36);
          g.ctx.strokeStyle=gold;
          g.ctx.lineWidth=3;
          g.ctx.stroke();
        }
        g.ctx.restore();
      }
      g.circle(x(t), 286, 4 + 10 * delay, null, gold, 2);
      g.line(x(t), 234, x(t), 337, paper, 2);
      film(g, t < hits[1] ? "İlk vuruşta el ve ses aynı hizada." :
        t < peaks[1] ? "El ikinci kez vurdu. Ses henüz gelmedi." :
        t < turn ? "İkinci sesin ardından bakışı izle." : "Dinleyici kapıya döndü.");
    },
  );
  scenes["sinemada-ses-ve-film-muzigi"].choices = {
    label: "İkinci sesin yeri",
    options: ["Vuruşla eşzamanlı", "Vuruştan sonra"],
    results: [
      "İki vuruşta da el işaretiyle ses tepesi alt alta geldi. Bakış hemen ardından kapıya döndü. Bu iki ipucu sesi öyküdeki kapıya bağlamayı kolaylaştırıyor.",
      "İkinci ses tepesi el işaretinin sağında kaldı. Bakış yine sesin hemen ardından döndü. Kişinin bir ses duyduğu yorumu hâlâ güçlü, ancak o sesi bu vuruşa bağlamak zorlaştı.",
    ],
    captions: [
      null,
      [
        "İlk vuruşta hangi iki işaret alt alta? İkinci el hareketinin yerini de işaretle.",
        "Elin ikinci vuruşunda altındaki ses çizgisine bak. İkinci ses tepesine ulaşmak için hangi yöne gitmen gerekiyor?",
        "Dinleyicinin dönüşü el hareketini mi, geciken sesi mi yakından izledi? Bu farkın kaynağa ilişkin yorumunu nasıl etkilediğini düşün.",
      ],
    ],
  };
  window.AcelyaScenes.register(scenes);
})();
