// Sözcükleri, sesleri ve anlatıdaki somut izleri hareketli sayfada oku.
(() => {
  "use strict";
  const scenes = {},
    ink = "#302d31",
    red = "#994b40",
    sea = "#26716b",
    honey = "#ab7732";
  function book(g) {
    g.rect(37, 43, 726, 310, "#493d37");
    g.rect(32, 36, 727, 310, "#c3a989");
    g.path(
      [
        [29, 31],
        [394, 38],
        [403, 47],
        [411, 38],
        [763, 31],
        [763, 337],
        [412, 345],
        [401, 349],
        [392, 344],
        [29, 338],
      ],
      "#997f64",
      2,
      "#f4e6c8",
      true,
    );
    g.line(401, 51, 401, 330, "#d4ba96", 1.5);
    for (let i = 0; i < 6; i++) {
      g.line(46, 44 + i * 3, 204 - i * 6, 45 + i * 3, "#e9d7ba", 1);
      g.line(603, 327 - i * 2, 749, 324 - i * 2, "#decaac", 1);
    }
  }
  function serif(g, x, y, s, size = 32, color = ink, align = "center") {
    let c = g.ctx;
    c.font = "italic " + size + "px Georgia, serif";
    c.fillStyle = color;
    c.textAlign = align;
    c.textBaseline = "alphabetic";
    c.fillText(s, x, y);
  }
  function add(slug, title, lead, steps, paint, options, results) {
    scenes[slug] = {
      title,
      lead,
      steps: steps.map(([title, text]) => ({ title, text })),
      draw(g, t) {
        book(g);
        paint(g, t);
      },
    };
    if (options) scenes[slug].choices = { label: "Okuma", options, results };
  }
  function caption(g, s) {
    g.text(400, 380, s, 18, g.colors.paper, "center");
  }
  function clock(g, x, y, r, t = 0, hourAngle = 0.7) {
    g.line(x, y + r, x, y + r + 57, ink, 6);
    g.circle(x, y, r, "#fcf4e1", ink, 3);
    for (let i = 0; i < 12; i++) {
      let a = (i * Math.PI) / 6;
      g.circle(x + (r - 6) * Math.sin(a), y - (r - 6) * Math.cos(a), 1.8, honey);
    }
    g.line(x, y, x + r * 0.43 * Math.sin(hourAngle), y - r * 0.43 * Math.cos(hourAngle), ink, 3);
    g.line(x, y, x + (r - 9) * Math.sin(t), y - (r - 9) * Math.cos(t), red, 2);
  }
  function bowl(g, x, y) {
    g.path(
      [
        [x - 46, y],
        [x + 46, y],
        [x + 31, y + 20],
        [x + 10, y + 28],
        [x - 12, y + 28],
        [x - 31, y + 20],
      ],
      ink,
      2,
      "#9baeb1",
      true,
    );
    g.line(x - 41, y + 2, x + 41, y + 2, "#d5edf0", 3);
  }
  function key(g, x, y, s = 1) {
    g.circle(x, y, 9 * s, null, honey, 4 * s);
    g.line(x + 9 * s, y, x + 39 * s, y, honey, 5 * s);
    g.line(x + 31 * s, y, x + 31 * s, y + 8 * s, honey, 4 * s);
  }
  function lantern(g, x, y, s = 1) {
    let c = g.ctx;
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    g.path(
      [
        [-26, -42],
        [26, -42],
        [34, 35],
        [-34, 35],
      ],
      ink,
      3,
      "#a8bdb2",
      true,
    );
    g.rect(-39, 36, 78, 8, "#6d5b50");
    g.rect(-32, -52, 64, 10, "#6d5b50");
    g.path(
      [
        [-20, -52],
        [-15, -73],
        [14, -73],
        [20, -52],
      ],
      ink,
      3,
    );
    g.path(
      [
        [-31, -38],
        [0, 31],
        [29, -38],
      ],
      "#718a83",
      2,
    );
    c.restore();
  }
  function plates(g, t, parts, explanation) {
    let c = g.ctx;
    c.font = "bold 28px Georgia,serif";
    let widths = parts.map((s) => Math.max(44, c.measureText(s).width + 13));
    let total = widths.reduce((a, b) => a + b, 0);
    let start = 400 - total / 2;
    parts.forEach((s, i) => {
      let p = g.phase(t, 0.05 + (i * 0.36) / parts.length, 0.52 + (i * 0.4) / parts.length);
      let x = start + (i - (parts.length - 1) / 2) * (1 - p) * 13,
        y = 174 + (1 - p) * (i % 2 ? -46 : 46);
      g.rect(x, y - 35, widths[i] - 2, 52, i ? "#e7cb9b" : "#bed5bf", "#a49878", 1);
      serif(g, x + widths[i] / 2, y + 1, s, 27);
      start += widths[i];
    });
    serif(g, 400, 277, explanation, 26, sea);
  }
  const lex = [
    [
      "sozdizimi-ve-dilbilgisi",
      "Bir sözcüğün içindeki basamaklar",
      "Okuma listesi hazırlıyorsun. “Bu ay okuyabileceklerimiz” ile “bu ay okuyabileceklerimizden biri” arasında hangi ek fark yaratıyor?",
      ["oku", "yabil", "ecek", "ler", "imiz", "den"],
      "okuyabileceklerimizden",
      "Eylem kökü",
      "“Oku” tek başına eylemi adlandırır.",
      "Yeterlik ve zaman",
      "“Okuyabilmek” bir işi yapabilecek durumda olmayı anlatır. “Okuyabilecek” dediğinde bunu geleceğe taşırsın. Aradaki y, iki ünlüyü birbirine bağlar.",
      "Bir grubun içinden",
      "Çoğul, iyelik ve ayrılma parçaları “okuyabileceklerimiz arasından” anlamını kurar.",
    ],
  ];
  const inflections = {
    "sozdizimi-ve-dilbilgisi": {
      parts: ["oku", "yabil", "ecek", "ler", "imiz"],
      result: "okuyabileceklerimiz",
      choices: {
        label: "Son ek",
        options: ["Ayrılma ekiyle", "Ayrılma eki olmadan"],
        results: [
          "“Okuyabileceklerimizden biri” derken -den eki listedeki kitaplar arasından birini seçtiğimizi gösteriyor.",
          "Son ek çıkınca “okuyabileceklerimiz” kalır. Artık grup içinden ayrılma anlamı yoktur.",
        ],
        captions: [
          null,
          [
            "Oku kökü eylemi gösterir.",
            "Yeterlik ve gelecek anlamı korunur. Çoğul ve iyelik ekleri bu eylemi adlaştıran yapıya katılır.",
            "Son ek çıkınca “okuyabileceklerimiz” kalır. Artık grup içinden ayrılma anlamı yoktur.",
          ],
        ],
      },
    },
  };
  lex.forEach(([slug, title, lead, parts, result, ...s]) => {
    const alternative = inflections[slug];
    add(
      slug,
      title,
      lead,
      [
        [s[0], s[1]],
        [s[2], s[3]],
        [s[4], s[5]],
      ],
      (g, t) => {
        plates(g, t, g.choice ? alternative.parts : parts, g.choice ? alternative.result : result);
        caption(g, "Okuma yönü  →");
      },
    );
    scenes[slug].choices = alternative.choices;
  });
  add(
    "anlambilim-ve-edimbilim",
    "Aynı ziyaretler, iki kapsam",
    "Her sütunun dolmasıyla tek satırın dolmasını ayrı ayrı denetle. Aynı cümlenin iki okuması hangi çizelgede birbirinden ayrılıyor?",
    [
      ["Satırı oku", "Her satır bir hemşire, her sütun bir hastadır. Bir mühür bir ziyareti gösterir."],
      [
        "Bir hemşire",
        "Aynı hemşirenin dört hastayı da ziyaret ettiği okumasını sına. Bunun için tek bir satırda dört mühür aramalısın.",
      ],
      [
        "Her hasta",
        "“Her hastayı bir hemşire ziyaret etti” diyebilmek için her sütunda en az bir mühür yeter. Aynı kişinin tüm sütunlarda bulunması gerekmez.",
      ],
    ],
    (g, t) => {
      let cells = g.choice
        ? [
            [0, 0],
            [1, 1],
            [2, 2],
            [1, 3],
          ]
        : [
            [1, 0],
            [1, 1],
            [1, 2],
            [1, 3],
          ];
      for (let x = 0; x < 4; x++) g.text(283 + x * 82, 99, "H" + (x + 1), 20, ink, "center");
      for (let y = 0; y < 3; y++) {
        g.text(186, 145 + y * 58, "Hemşire " + (y + 1), 18, ink, "right");
        for (let x = 0; x < 4; x++) g.rect(251 + x * 82, 115 + y * 58, 64, 44, null, "#b8a98e", 1.4);
      }
      const count = [0, 0, 0];
      g.text(648, 99, "Ziyaret", 18, ink, "center");
      cells.forEach(([r, c], i) => {
        const p = g.phase(t, i * 0.16, 0.3 + i * 0.16);
        const x = 283 + c * 82;
        if (p) {
          const y = 137 + r * 58;
          g.circle(x, y, 13 * p, sea);
          const trace = g.phase(t, 0.25 + i * 0.16, 0.48 + i * 0.16);
          if (trace > 0) {
            const end = y + (282 - y) * trace;
            g.line(x, y, x, end, "#26716b66", 3);
            if (trace < 1) g.circle(x, end, 6, sea);
          }
        }
        if (p === 1) count[r]++;
        if (t >= 0.48 + i * 0.16) {
          g.line(x - 9, 297, x - 1, 304, sea, 4);
          g.line(x - 1, 304, x + 12, 289, sea, 4);
        }
      });
      for (const [r, n] of count.entries()) {
        g.text(648, 145 + r * 58, n + " / 4", 20, n === 4 ? sea : ink, "center");
        if (n === 4) g.rect(245, 110 + r * 58, 322 * g.phase(t, 0.78, 0.98), 54, null, sea, 3);
      }
      g.text(186, 304, "Ziyaret edildi", 17, ink, "right");
      caption(
        g,
        t < 0.78 ? "Dört ziyaret aynı satırda mı?" : g.choice ? "Ziyaretler üç hemşireye dağıldı." : "Bir kişi dört hastayı da ziyaret etti.",
      );
    },
    ["Dolu satır", "Dağılmış ziyaretler"],
    [
      "İkinci hemşirenin satırında dört mühür var. Aynı kişi dört hastanın hepsini ziyaret etmiş.",
      "Her hastanın sütununda bir mühür var. Ziyaretler üç hemşireye dağıldığı için hiçbir satır baştan sona dolmuyor.",
    ],
  );
  add(
    "anlati-yapisi-ve-edebiyat-cozumlemesi",
    "Öykünün neresindeyiz?",
    "Odysseia’nın on iki parçasını okuma sırasından olay zamanına bağla. Aynı zamana gelen iki bağlantıyla kırmızı çizgileri karşılaştır.",
    [
      ["Anlatma sırası", "Üst sırayı soldan sağa oku. Her sayı metnin bir parçasını gösteriyor. Hareketli noktanın alt sırada hangi zamana ulaştığına bak."],
      [
        "Olay sırası",
        "Telemakhos ve Kalypso parçalarının ikisi de 7’ye bağlanıyor. Farklı olaylar aynı zamanda geçebilir. Bu iki parça arasında zaman geri gitmiyor.",
      ],
      [
        "Geri dönüş",
        "Yedinci parçada zaman 11, sekizinci parçada 6. Kırmızı bağlantı geriye sıçramayı gösteriyor. Aynı sıçramayı başka nerede görüyorsun?",
      ],
    ],
    (g, t) => {
      const order = g.choice ? [1, 2, 3, 4, 5, 6, 7, 7, 8, 9, 10, 11] : [7, 7, 2, 3, 4, 5, 11, 6, 8, 9, 1, 10];
      const done = Math.floor(t * 12);
      const last = order[done-1], prior = order[done-2];
      g.text(208, 73, "Okuma sırası", 24, ink, "center");
      const change = !done ? "Başlangıç" : done===1 ? "İlk olay zamanı  "+last :
        prior+"  →  "+last+"    "+(last===prior?"Aynı zaman":last<prior?"Geri":"İleri");
      g.text(582,73,change,23,last<prior?red:sea,"center");
      for (let j = 0; j < 11; j++) {
        const x = 83 + j * 63;
        g.circle(x, 262, 10, j === 6 ? honey : sea);
        if(j+1===last) g.circle(x,262,16,null,last<prior?red:sea,3);
        g.text(x, 300, j + 1, 22, ink, "center");
      }
      let reversals = 0;
      order.forEach((event, j) => {
        const x = 77 + j * 58, X = 83 + (event - 1) * 63;
        const q = g.phase(t * 12 - j, 0, 1);
        const back = j > 0 && order[j - 1] > event;
        const color = back ? red : event === 7 ? honey : sea;
        if (back && j < done) reversals++;
        g.circle(x, 126, 8, j <= done ? color : "#c4af90");
        g.text(x, 106, j + 1, 21, ink, "center");
        if (q === 0) return;
        const u = x + (X - x) * q, v = 138 + 111 * q;
        g.line(x, 138, u, v, q < 1 || back || event === 7 ? color : "#9bad9f", back ? 4 : 2.5);
        if (q < 1) g.circle(u, v, 9, color, "#fff0d3", 2);
      });
      g.text(207,331,"Olay zamanı",21,sea,"center");
      g.text(585,331,done+" / 12 parça",21,ink,"center");
      centered(g,400,384,"Geriye sıçrama sayısı  "+reversals,25);
    },
  );
  scenes["anlati-yapisi-ve-edebiyat-cozumlemesi"].choices = {
    label: "Anlatım düzeni",
    options: ["Geri dönüşlerle", "Olay sırasına göre"],
    results: [
      "7’den 2’ye, 11’den 6’ya ve 9’dan 1’e geçişte zaman geri gidiyor. 7’den 7’ye geçişte ise aynı zamanda kalıyoruz.",
      "Zaman geriye gitmiyor. Telemakhos ve Kalypso parçaları yine aynı zamana, 7’ye bağlanıyor.",
    ],
    captions: [
      null,
      [
        "Aynı on iki parçayı olay zamanına göre sırala.",
        "Telemakhos ile Kalypso parçalarının çizgileri aynı noktada buluşuyor. İki olay aynı zamanda geçiyor.",
        "Artık her çizgi ya bir öncekiyle aynı zamana ya da daha sonrasına varıyor. Geri dönüş sayısı sıfır.",
      ],
    ],
  };
  add(
    "anlatim-teknikleri",
    "Bakış açısının sınırı",
    "Defne masaya bakıyor. Anlatıcının hangi kişinin düşüncesine eriştiğini değiştir.",
    [
      ["Oda", "Masa ve anahtarın yokluğu dışarıdan gözlenebilir."],
      ["Bakış açısı", "Halka kimin çevresinde? Anlatıcı o kişinin zihninden geçenleri aktarabilir. Diğerinin davranışını dışarıdan görürüz."],
      ["Bilgi sınırı", "Defne’nin bakışında bekleyişin nedeni belirsiz kalır. Yusuf’un bakışında ise okur bu gerekçeye ulaşabilir. Odadaki eşyalardan hangisi bu ayrımı tek başına açıklayabilirdi?"],
    ],
    (g, t) => {
      light(g,"#111b30","#385367");
      const c=g.ctx;
      // Sabit sahne. Anlatıcının erişebildiği düşünceyi ışıkla izle.
      g.rect(516,90,212,238,"#537782","#9bb8b5",5);
      g.rect(530,104,184,224,"#193244");
      for (const y of [114,221]) g.rect(541,y,162,88,"#263e52","#52727b",2);
      g.circle(688,211,6,sunset);
      for (let k=0;k<11;k++) g.line(347+k*12,115,347+k*12,208,"#405f73",2);
      g.rect(268,233,270,14,"#dda575");
      for(const x of [285,510]) g.rect(x,247,12,79,"#ac7c56");
      const focus=smooth(g,t,.12,.47);
      for (let i=0;i<2;i++) {
        const x=i ? 606 : 184, active=Boolean(i)===Boolean(g.choice);
        const y=175+2*Math.sin(t*9+i);
        const facing=i ? -1 : 1;
        const color=i ? sunset : mint;
        c.save();
        c.translate(x,y);
        c.scale(facing,1);
        if(active) {
          g.circle(0,0,66+8*focus,"#ffc6811f");
          g.circle(0,0,44+16*focus,null,color,4);
        }
        g.path([[-52,96],[-46,54],[-9,33],[13,33],[45,57],[53,96]],midnight,3,i?"#af674e":"#378a85",true);
        g.circle(0,0,32,i?"#dfa77f":"#f3c692");
        g.path([[-31,11],[-34,-13],[-21,-33],[6,-38],[32,-20],[7,-12],[-9,-3],[-20,22]],null,0,"#1e1e32",true);
        if (!i) g.circle(-30,-14,14,"#1e1e32");
        g.circle(17,1,3,ink);
        g.line(15,16,23,16,"#804230",2);
        c.restore();
        centered(g,x,310,i?"Yusuf":"Defne",26,active?color:cream);
        if (active && focus>0) {
          c.save();
          c.globalAlpha=focus;
          g.circle(x,88,5,color);
          g.circle(x+facing*17,74,9,color);
          centered(g,i?552:219,49,i?"Kardeşimi bekliyorum.":"Kimi bekliyor?",31,color);
          c.restore();
        }
      }
      g.line(312,216,424,216,"#678991",2);
      g.line(424,216,414,210,"#678991",2);
      strip(g,t<.36 ? "Masada anahtar yok." : g.choice ? "Yusuf’un düşüncesi" : "Defne’nin düşüncesi");
    },
    ["Defne’nin bilgisi", "Yusuf’un bilgisi"],
    [
      "Halka Defne’yi çevreliyor. Yusuf’un bekleyişini görüyoruz, fakat neden beklediği Defne için açık kalıyor.",
      "Halka Yusuf’a geçiyor. Aynı odada bu kez bekleyişin nedenini bilen kişinin bakışına erişiyoruz.",
    ],
  );
  add(
    "aruz-ve-hece-olcusu",
    "Bir dizeye iki ayrı ölçü",
    "“Beni candan usandırdı” parçasında sayma ile ağırlıklandırmayı karşılaştır.",
    [
      ["Hecelere ayır", "Be-ni-can-dan-u-san-dır-dı sekiz hecedir."],
      [
        "Ağırlığı gör",
        "Hece sayısını izlerken her taş eşit büyüklükte. Açık ve kapalı heceleri ayırdığında ünsüzle biten “can” gibi heceler daha büyük bir taşla gösteriliyor.",
      ],
      [
        "Kalıpla karşılaştır",
        "Aruz uygulamasında hecenin mısradaki yeri, ulama ve imale gibi okumalar ayrıca tartışılır. Hece sayısı tek başına kalıbı vermez.",
      ],
    ],
    (g, t) => {
      light(g,"#142438","#263f55");
      const syllables=["be","ni","can","dan","u","san","dır","dı"];
      const covered=Math.min(8,Math.floor(t*8+1e-7));
      centered(g,400,53,"Beni candan usandırdı",35);
      g.line(55,212,745,212,"#557586",2);
      syllables.forEach((h,i)=>{
        const x=85+90*i, closed=[2,3,5,6].includes(i);
        const color=g.choice && closed ? sunset : mint;
        const radius=g.choice ? (closed ? 33 : 18) : 25;
        const progress=g.phase(t*8,i,i+1);
        const y=212-29*Math.sin(progress*Math.PI);
        const seen=i<covered;
        centered(g,x,120,h,31,seen ? color : cream);
        g.circle(x,y,radius,seen ? color : "#22364b",seen?color:"#73909d",2);
        if(seen && !g.choice) centered(g,x,y+7,i+1,22,midnight);
        if(seen && g.choice) {
          if(closed) g.line(x-12,y,x+12,y,midnight,4);
          else {
            g.ctx.beginPath();
            g.ctx.arc(x,y-4,9,0,Math.PI);
            g.ctx.strokeStyle=midnight;
            g.ctx.lineWidth=3;
            g.ctx.stroke();
          }
        }
        if(progress>0&&progress<1)g.circle(x,y,radius+6,null,cream,2);
      });
      g.line(40,277,760,277,"#476579",4);
      g.line(40,277,40+720*t,277,mint,5);
      g.circle(40+720*t,277,7,cream);
      centered(g,400,316,covered+" / 8 hece",24);
      strip(g,g.choice ? "Küçük taş açık, büyük taş kapalı." : "Her heceyi bir kez say.");
    },
    ["Hece sayısı", "Açık ve kapalı"],
    [
      "Dize boyunca sekiz eş büyüklükte taş beliriyor. Her taş bir heceyi sayıyor.",
      "“Can”, “dan”, “san” ve “dır” büyük, öteki dört hece küçük taşla gösteriliyor. Sekiz hecenin yapısı iki ayrı gruba ayrılıyor.",
    ],
  );
  // İki okumada ortak kalan ipuçlarını aynı yerde tut.
  function reading(slug, title, lead, label, options, chapters, results, draw) {
    scenes[slug] = {
      title,
      lead,
      draw,
      steps: chapters.map(([title, text]) => ({ title, text })),
      choices: {
        label,
        options,
        results,
        captions: [null, chapters.map(([, text, other]) => other || text)],
      },
    };
  }
  const midnight = "#132337",
    cream = "#fff2cf",
    mint = "#76ead2",
    sunset = "#ffb570";
  function light(g, upper, lower) {
    const sky = g.ctx.createLinearGradient(0, 0, 0, 400);
    sky.addColorStop(0, upper);
    sky.addColorStop(1, lower);
    g.rect(0, 0, 800, 400, sky);
  }
  function centered(g, x, y, value, size = 32, color = cream) {
    g.text(x, y, value, size, color, "center");
  }
  function strip(g, text) {
    g.rect(0, 332, 800, 68, midnight);
    centered(g, 400, 379, text, 33);
  }
  function smooth(g, t, a, b) {
    const p = g.phase(t, a, b);
    return p * p * (3 - 2 * p);
  }
  function brassKey(g, x, y, angle) {
    const c = g.ctx;
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    g.circle(0, 0, 18, null, "#c67832", 9);
    g.circle(0, -1, 18, null, "#ffdc86", 6);
    g.line(0, 18, 0, 76, "#c67832", 11);
    g.line(-2, 18, -2, 73, "#ffdf8e", 6);
    for (const h of [56, 72]) g.line(1, h, 15, h, "#ffca60", 8);
    c.restore();
  }
  reading(
    "turkce-dilbilgisinin-temelleri",
    "Atlas nerede, nereye gidiyor?",
    "Altın renkli atlası izle. Yerini tarif ederken ve onu rafa taşırken “kitaplıklarımız” sözcüğünün sonuna hangi eki getirirsin?",
    "Yer veya yön",
    ["Bulunma eki", "Yönelme eki"],
    [
      [
        "Adı kur",
        "Kitap, eline aldığın nesne. Kökün yanına -lık geldiğinde onu saklayabileceğin eşyanın adı oluşuyor.",
      ],
      [
        "Kimin?",
        "İkinci kitaplık belirdiğinde -lar ekleniyor. İki kitaplığı birlikte gösteren çizginin altında -ımız ekini ara. İkisi de bizim.",
      ],
      [
        "Yeri sor",
        "Atlasın bulunduğu rafı göster. “Nerede duruyor?” sorusunun yanıtında son parça -da.",
        "Altın renkli atlasın yolunu izle. “Nereye taşıyoruz?” sorusunun yanıtında son parça -a.",
      ],
    ],
    [
      "Atlas kitaplıklarımızda duruyor. Son ek -da, atlasın bulunduğu yeri bildiriyor.",
      "Atlası kitaplıklarımıza taşıyoruz. Son ek -a, hareketin hedefini gösteriyor.",
    ],
    (g, t) => {
      light(g, "#30273c", "#6d4144");
      const c = g.ctx,
        second = smooth(g, t, 0.28, 0.47),
        ours = g.phase(t, 0.44, 0.65),
        travel = smooth(g, t, 0.58, 0.98);
      function volume(x, y, w, h, tone) {
        g.rect(x, y - h, w, h, tone, midnight, 2);
        for (let d of [7, h - 9]) g.line(x + 4, y - d, x + w - 4, y - d, "#fff1c9b0", 2);
      }
      for (let j = 0; j < 2; j++) {
        const x = 100 + j * 323;
        c.save();
        c.globalAlpha = j ? second : 1;
        c.translate(x, j ? 32 * (1 - second) : 0);
        g.rect(0, 29, 277, 195, "#291d2c", "#ab654a", 11);
        for (let y of [123, 220]) {
          g.line(0, y, 277, y, "#d88d60", 8);
          for (let i = 0; i < 10; i++) {
            if (!j && y === 123 && (i === 4 || i === 5)) continue;
            volume(
              12 + i * 25,
              y - 6,
              24,
              48 + ((i * 17 + y + j * 11) % 32),
              ["#477075", "#a64648", "#517267", "#935c72", "#376786"][(i + y + j) % 5],
            );
          }
        }
        g.rect(-9, 21, 295, 10, "#e8b17c");
        c.restore();
      }
      const x = g.choice ? -70 + 190 * travel : 120,
        y = g.choice ? 216 - 99 * travel - 35 * Math.sin(travel * Math.PI) : 117;
      if (g.choice && travel > 0) {
        c.save();
        c.setLineDash([6, 10]);
        c.beginPath();
        c.moveTo(50, 216);
        c.quadraticCurveTo(145, 97, 240, 117);
        c.strokeStyle = cream;
        c.lineWidth = 4;
        c.stroke();
        c.restore();
      }
      if (!g.choice) {
        const radius = 27 + 9 * (Math.sin(t * 19) + 1);
        g.circle(240, 80, radius + 7, null, "#ffe99fbb", 4);
        g.circle(240, 80, radius, null, "#ffe99f88", 3);
      }
      c.save();
      c.translate(x + 120, y);
      c.rotate(g.choice ? (travel - 1) * 0.23 : 0);
      c.shadowBlur = 11 + 6 * Math.cos(20 * t);
      c.shadowColor = "#ffc257";
      volume(-7, 0, 43, 74, "#f29d28");
      c.shadowBlur = 0;
      g.circle(14, -38, 11, midnight, cream, 2);
      g.line(14, -46, 14, -30, cream, 2);
      g.line(6, -38, 22, -38, cream, 2);
      c.restore();
      if (ours)
        g.path(
          [
            [101, 236],
            [101, 248],
            [101 + 600 * ours, 248],
            [101 + 600 * ours, 236],
          ],
          mint,
          4,
        );
      const parts = ["kitap", "lık", "lar", "ımız", g.choice ? "a" : "da"];
      parts.forEach((v, i) => {
        const p = i ? smooth(g, t, [0, 0.1, 0.28, 0.44, 0.62][i], [0, 0.3, 0.47, 0.65, 0.82][i]) : 1;
        if (!p) return;
        c.save();
        c.globalAlpha = p;
        centered(
          g,
          [153, 290, 399, 518, 649][i],
          306 - 14 * (1 - p),
          v,
          46,
          [cream, sunset, mint, mint, sunset][i],
        );
        c.restore();
      });
      strip(
        g,
        t < 0.28
          ? "Hangi eşya?"
          : t < 0.6
            ? "Kaç tane?   Kimin?"
            : t < 0.82
              ? g.choice
                ? "Atlası nereye taşıyoruz?"
                : "Atlas nerede duruyor?"
              : g.choice
                ? "Kitaplıklarımıza taşıyoruz."
                : "Kitaplıklarımızda duruyor.",
      );
    },
  );
  reading(
    "turkcenin-ses-yapisi",
    "Bir ek iki harfi nasıl değiştirir?",
    "“Ağaçlıktan geçtim.” Bir de köyün ağaçlığından geçtiğini söyle. Aynı çıkış noktasından iki ayrı sözcüğe giden yolu izle.",
    "İyelik eki",
    ["İyelik eki var", "İyelik eki yok"],
    [
      ["Gövde", "Ağaç köküne -lık geldi. Kökteki ç yerinde duruyor. Gövdenin sonundaki k harfine bak."],
      [
        "Komşu",
        "Köyün ağaçlığı derken iyelik ünlüsü ı geliyor. Yazıda k, ğ oluyor. Hâl ekinden önce araya bir n giriyor.",
        "Ağaçlık sözcüğüne doğrudan ayrılma eki gelecek. Araya bir ünlü girmediği için k yerinde kalıyor.",
      ],
      [
        "Ayrılma",
        "Bağlantıyı sağlayan n’den sonra -dan geliyor. Bu iki yolda ekin ünlüsü aynı kaldı.",
        "Sert k’den sonra ek -tan biçimini alıyor. -dan ile -tan arasındaki seçimi gövdenin son ünsüzü belirledi.",
      ],
    ],
    [
      "Köyün ağaçlığından geçtim. İyelik ünlüsünden önce k, yazıda ğ oldu. Ardından gelen n, ayrılma ekinin d ile başlamasına yol açtı.",
      "Ağaçlıktan geçtim. Sert k korundu ve ona bitişen ayrılma eki t ile başladı.",
    ],
    (g, t) => {
      light(g, "#122538", "#234953");
      centered(g, 400, 55, "ağaç   +   lık", 38);
      const selected = g.choice ? 1 : 0;
      for (let j = 0; j < 2; j++) {
        const y = 134 + 132 * j,
          active = selected === j,
          col = active ? (j ? sunset : mint) : "#a9bcc6";
        const nodes = j ? ["k", "t", "a", "n"] : ["ğ", "ı", "n", "d", "a", "n"];
        const pos = nodes.map((v, i) => [i * 74 + 315 + (j && i ? 148 : 0), y]);
        const path = (p) => [160 + 155 * p, 200 + (y - 200) * (0.5 - 0.5 * Math.cos(Math.PI * p))];
        const curve = Array.from({ length: 41 }, (_, i) => path(i / 40));
        g.path([...curve, ...pos], active ? "#577878" : "#4a6070", 5);
        centered(g, 208, j ? 294 : 112, j ? "İyeliksiz" : "İyelikli", 25, col);
        if (active) {
          const p = g.phase(t, 0, 0.36);
          g.path(curve.slice(0, 1 + Math.ceil(40 * p)), col, 6);
          if (p < 1) g.circle(...path(p), 13, col, cream, 3);
          const to = 315 + 370 * g.phase(t, 0.36, 1);
          if (t >= 0.36) g.line(315, y, to, y, col, 6);
        }
        nodes.forEach((v, i) => {
          const [x, h] = pos[i];
          const on = active && t >= 0.36 + ((x - 315) / 370) * 0.62;
          const emphasis = on && (v === "t" || v === "d" || (v === "n" && i === 2));
          g.circle(x, h, on ? 31 : 28, on ? (emphasis ? cream : col) : midnight, col, 3);
          if (on || t > 0.92) centered(g, x, h + 11, v, 34, on ? midnight : col);
          else g.circle(x, h, 4, col);
        });
        if (active && t >= 0.36) {
          const to = 315 + 370 * g.phase(t, 0.36, 1);
          const flip = j ? 1 : -1;
          g.path(
            [
              [to - 10, y + 59 * flip],
              [to + 10, y + 59 * flip],
              [to, y + 39 * flip],
            ],
            null,
            1,
            cream,
            true,
          );
        }
      }
      g.rect(16, 164, 176, 72, midnight, cream, 3);
      centered(g, 104, 211, "ağaçlık", 37);
      const suffix =
        t < 0.34
          ? "Son harf  k"
          : t < 0.68
            ? selected
              ? "k korunur"
              : t < 0.48
                ? "k → ğ"
                : t < 0.6
                  ? "ğ + ı"
                  : "ğ + ı + n"
            : selected
              ? "k + tan"
              : "n + dan";
      strip(g, t < 0.9 ? suffix : selected ? "ağaçlıktan" : "köyün ağaçlığından");
    },
  );
  reading(
    "dram-ve-tiyatro",
    "Anahtar düşünce ne öğreniriz?",
    "İki provada da aynı sözler var. Kapıyı kimin kapattığını öğrendiğin anı, oyuncunun tepki verdiği andan ayır.",
    "Son sahne yönergesi",
    ["Anahtar düşer", "Anahtar elde kalır"],
    [
      ["Mühür", "Mühür kırılıyor. Üstündeki işarete bakarak onun kime ait olduğunu söyleyebilir misin?"],
      [
        "İki ses",
        "Bekçi mührün sahibini söylüyor. Giden kişinin “benmişim” sözü geçmişteki eylemi kimin yaptığını açığa vuruyor.",
      ],
      [
        "Sessizlik",
        "Oyuncu parmaklarını açıyor. Anahtarın düşüşü, biraz önce işittiğin sözün etkisini görünür kılabilir.",
        "Oyuncu anahtarı hâlâ tutuyor. Yeni bilgiyi hangi replikten edindiğini hatırla. Oyuncunun içinden ne geçtiğini kestirmek güçleşti mi?",
      ],
    ],
    [
      "“Kapıyı kapatan benmişim” sözüyle kişi geçmişteki payını anlıyor. Anahtarın ardından düşmesi, sarsıldığı yorumuna bir dayanak daha veriyor.",
      "Oyuncu anahtarı bırakmıyor. Tanımayı yine “benmişim” sözüne dayandırabilirsin. Tepkisini sakladığı yorumu için başka bir ipucu gerekir.",
    ],
    (g, t) => {
      light(g, "#1d162d", "#7e4046");
      const c = g.ctx;
      for (let j = 0; j < 2; j++) {
        let x = j ? 800 : 0;
        for (let i = 0; i < 5; i++) {
          const w = (j ? -1 : 1) * (96 - i * 19 - 35 * g.phase(t, 0, 0.35));
          g.path(
            [
              [x, 0],
              [x + w, 0],
              [x + w * 0.39, 179],
              [x + w, 315],
              [x, 315],
            ],
            null,
            1,
            i % 2 ? "#6d203d" : "#9e3041",
            true,
          );
        }
      }
      g.rect(0, 294, 800, 38, "#623034");
      for (let i = 0; i < 13; i++) g.line(i * 70, 294, i * 89 - 116, 332, "#311e32", 2);
      const beam = g.phase(t, 0.25, 0.78),
        drop = g.choice ? 0 : g.phase(t, 0.69, 0.935);
      const x = 184 + 369 * beam;
      g.path(
        [
          [354, 0],
          [426, 0],
          [x + 120, 296],
          [x - 120, 296],
        ],
        null,
        1,
        "#ffde8950",
        true,
      );
      for (let k = 0; k < 2; k++) {
        const dir = k ? 1 : -1,
          split = smooth(g, t, 0.035, 0.3);
        c.save();
        c.translate(199 + dir * 26 * split, 193);
        c.rotate(dir * 0.19 * split);
        c.beginPath();
        c.moveTo(0, -78);
        for (let i = 0; i < 7; i++) c.lineTo(i % 2 ? 11 : -8, -60 + 20 * i);
        c.lineTo(0, 78);
        c.lineTo(dir * 83, 78);
        c.lineTo(dir * 83, -78);
        c.clip();
        g.circle(0, 0, 69, "#b74142", "#692037", 6);
        g.circle(0, 0, 55, null, "#ffc797", 4);
        g.path(
          [
            [-37, 18],
            [-29, -17],
            [-12, 1],
            [0, -28],
            [12, 1],
            [29, -17],
            [37, 18],
          ],
          "#ffbe7a",
          6,
          null,
          true,
        );
        c.restore();
      }
      const open = g.choice ? 0 : smooth(g, t, 0.625, 0.72);
      g.rect(624, 93, 145, 61, "#343558", "#c1976c", 3);
      g.line(650, 123, 572, 107, "#efb488", 42);
      for (let i = 0; i < 3; i++)
        g.line(578 + i * 19, 103, 568 + i * 20 + 23 * open, 134 - 13 * open + i * 5, "#df9e78", 19);
      const after = g.phase(t, 0.935, 1),
        h = 141 + 141 * drop * drop - 8 * Math.sin(Math.PI * after);
      brassKey(g, 551 - 38 * drop, h, 0.11 * Math.sin(t * 13) - 1.55 * drop);
      g.line(601, 113, 552 + 24 * open, 126 - 27 * open, "#ffd3aa", 24);
      if (after && !g.choice)
        for (let i = 0; i < 5; i++) {
          const a = Math.PI * (0.16 + i * 0.17);
          g.line(
            522 + 28 * Math.cos(a),
            283 - 24 * Math.sin(a),
            522 + (44 + 27 * after) * Math.cos(a),
            283 - (37 + 22 * after) * Math.sin(a),
            sunset,
            4,
          );
        }
      const stage = t < 0.3 ? 0 : t < 0.49 ? 1 : t < 0.675 ? 2 : 3;
      if(stage===3){
        centered(g,222,104,"“Benmişim.”",25,sunset);
        g.line(127,116,127+190*smooth(g,t,.675,.855),116,sunset,3);
      }
      centered(
        g,
        400,
        57,
        ["Mühür kırılır.", "“Bu mühür senindi.”", "“Kapıyı kapatan benmişim.”", "Sessizlik"][stage],
        34,
      );
      strip(
        g,
        [
          "Mührü tanıdın mı?",
          "Bekçi konuşuyor.",
          "Giden kişi yanıtlıyor.",
          g.choice ? "Anahtar elde kalıyor." : drop < 1 ? "Parmaklar açılıyor." : "Anahtar yere düşüyor.",
        ][stage],
      );
    },
  );
  reading(
    "edebiyat-elestirisi-bicim-ve-gosterge",
    "Açılıştan sonraki sabah",
    "Öykü açılış günü bitiyor. Ertesi sabahı iki ayrı biçimde hayal et. Eski saatin altına her sabah bırakılan tasın izini sür.",
    "Meydandaki su tası",
    ["Tas bırakılıyor", "Tas kaldırılıyor"],
    [
      [
        "Geçmiş",
        "“Her sabah” ile “bırakılırdı” sözleri eski saatin altındaki su tasını bir alışkanlığa bağlıyor. Tası bırakanın adı geçiyor mu?",
      ],
      [
        "Açılış",
        "Saatin çerçevesi değişiyor. Yeni kadranla birlikte ertesi sabaha geçiyoruz. Bundan sonrasını metinde bulabilir misin?",
      ],
      [
        "Olasılık",
        "Yeni saatin altında tası yeniden görüyoruz. Bir sabah daha su bırakılmış olması her gün süreceğini gösterir mi?",
        "Tas gözden kayboluyor. Aynı alışkanlığın başka bir yerde sürüp sürmediğini bu meydandan anlayabilir misin?",
      ],
    ],
    [
      "Tas yeni saatin altında yine suyla dolu. Eski alışkanlığın bir sabah daha sürdüğünü hayal ettik. Öykü bize yalnız geçmişte yinelendiğini söylüyor.",
      "Yeni saatin altında tas görünmüyor. Bu olası devam sahnesi, başka bir yerde su bırakılıp bırakılmadığı konusunda bilgi vermiyor.",
    ],
    (g, t) => {
      light(g, "#273a5d", "#ffbf85");
      const dawn = g.phase(t, 0.3, 1),
        change = smooth(g, t, 0.32, 0.56),
        remove = g.choice ? smooth(g, t, 0.51, 0.9) : 0;
      const c = g.ctx;
      g.circle(615, 277 - 146 * dawn, 64, "#ffde92");
      g.circle(615, 277 - 146 * dawn, 82, "#ffe09733");
      for (let i = 0; i < 10; i++) {
        const x = i * 84,
          y = 198 + 31 * Math.sin(i * 13);
        g.rect(x, y, 80, 300 - y, "#493c57");
        g.path(
          [
            [x, y],
            [x + 40, y - 30],
            [x + 80, y],
          ],
          null,
          1,
          "#493c57",
          true,
        );
        for (let j = 0; j < 3; j++)
          g.rect(x + 10 + j * 23, y + 14, 11, 17, (j + i) % 2 ? "#997566" : "#f7b478");
      }
      g.rect(0, 268, 800, 64, "#92655b");
      for (let i = 0; i < 12; i++) g.line(i * 71, 269, i * 94 - 144, 330, "#694753", 3);
      g.rect(310, 102, 158, 184, "#966e56", midnight, 5);
      for (let i = 0; i < 4; i++) g.rect(325 + i * 37, 128, 17, 148, "#6f4c48");
      const frame = 89 - 16 * Math.sin(Math.PI * change);
      g.circle(389, 147, frame, change > 0.5 ? mint : "#bb7948", midnight, 5);
      clock(g, 389, 147, frame - 12, t * 2 * Math.PI, Math.PI * 1.5 + t * 0.52);
      g.rect(373, 220, 32, 48, "#73504a");
      c.save();
      c.translate(389 + 505 * remove, 271 - 44 * Math.sin(Math.PI * remove));
      c.scale(1.5, 1.5);
      bowl(g, 0, 0);
      c.restore();
      if (!g.choice && t > 0.55) {
        const fall = g.phase(t, 0.55, 0.82);
        if (fall < 1) g.circle(389, 222 + 49 * fall * fall, 7, "#a0edff");
        if (fall === 1) {
          c.save();
          c.translate(389, 273);
          c.scale(1, 0.2);
          g.circle(0, 0, 6 + 56 * g.phase(t, 0.82, 1), null, "#78ebff", 5);
          c.restore();
        }
      }
      centered(g, 149, 69, t < 0.45 ? "Eski saat" : "Yeni saat", 30);
      if(t>.56){
        g.rect(493,17,290,51,"#17263de6");
        centered(g,638,51,"Olası devam",26,mint);
      }
      strip(
        g,
        t < 0.32
          ? "Her sabah su bırakılırdı."
          : t < 0.56
            ? "Açılış günü"
            : g.choice
              ? "Ertesi sabah tası kaldırıyorlar."
              : "Ertesi sabah yine su var.",
      );
    },
  );
  reading(
    "karakter-ve-karakter-psikolojisi",
    "Defne hangi anda karar verdi?",
    "“Kural kuraldır.” Defne bekçinin sözünü tekrarlıyor. Paltonun cebine doğru ilerleyen anahtarı durdurup iki olası son düşün.",
    "Anahtara ne oluyor?",
    ["Arkadaşının cebine giriyor", "Geri çekiliyor"],
    [
      [
        "Söz",
        "Defne’nin sözü bekçiden aldığını biliyoruz. Bu sözü içtenlikle mi, alayla mı söylediğini anlatıcı açıklıyor mu?",
      ],
      [
        "Yaklaşma",
        "Anahtarın konumu değişiyor. Sarı iz yalnızca o ana kadar gördüğün hareketi gösteriyor. Henüz hangi karardan emin olamazsın?",
      ],
      [
        "Eşik",
        "Anahtarın ucu dikiş çizgisini geçiyor. Arkadaşına yardım ettiği yorumunu sınamak için kural hakkında ne öğrenmek istersin?",
        "İkinci iz ilkinden ayrılıyor. Anahtar geri döndü. Defne’nin korktuğu yorumunu destekleyecek bir ayrıntı düşünebilir misin?",
      ],
    ],
    [
      "Defne anahtarı arkadaşının cebine koydu. Kural anahtarı paylaşmayı yasaklıyorsa sözle davranış arasında gerilim var. Kuralın içeriği metinde açık kalıyor.",
      "Anahtar arkadaşının cebine girmedi. Defne’nin neden geri çekildiği açık kalıyor. Bekçiyi fark etmesi ile fikrini değiştirmesi iki ayrı olasılık.",
    ],
    (g, t) => {
      light(g, "#36283d", "#765054");
      const c = g.ctx;
      g.line(600, 0, 600, 41, "#e1b67f", 6);
      g.path(
        [
          [443, 119],
          [600, 36],
          [757, 119],
        ],
        "#dfae76",
        6,
        null,
        true,
      );
      g.path(
        [
          [448, 330],
          [411, 306],
          [462, 105],
          [562, 58],
          [629, 58],
          [736, 105],
          [784, 306],
          [738, 323],
          [704, 208],
          [722, 333],
          [474, 333],
          [488, 194],
        ],
        midnight,
        5,
        "#508586",
        true,
      );
      g.path(
        [
          [523, 78],
          [566, 48],
          [603, 165],
          [631, 47],
          [676, 80],
          [649, 104],
          [666, 119],
          [604, 177],
          [536, 119],
          [549, 104],
        ],
        midnight,
        4,
        "#97b49d",
        true,
      );
      g.line(606, 174, 606, 331, midnight, 3);
      for (let i = 0; i < 4; i++) g.circle(626, 188 + i * 37, 7, sunset, midnight, 2);
      centered(g, 204, 69, "“Kural kuraldır.”", 37);
      if (t>.69) centered(g,305,320,"Kural neydi?",25,mint);
      const point = (u) => {
        const p = smooth(g, u, 0.04, 0.62),
          end = smooth(g, u, 0.62, 0.99);
        return [
          100 + 433 * p - (g.choice ? 378 : 0) * end,
          180 - 49 * Math.sin(p * Math.PI) - 30 * p + (g.choice ? 111 : 84) * end,
        ];
      };
      const [x, y] = point(t);
      c.save();
      c.setLineDash([6, 12]);
      g.path(
        Array.from({ length: 90 }, (_, i) => point((i * t) / 89)),
        sunset,
        4,
      );
      c.restore();
      brassKey(
        g,
        x,
        y,
        -0.84 * (1 - smooth(g, t, 0.05, 0.6)) + (g.choice ? 0.73 : 0) * smooth(g, t, 0.63, 0.98),
      );
      g.path(
        [
          [481, 246],
          [588, 246],
          [582, 308],
          [533, 321],
          [487, 308],
        ],
        midnight,
        4,
        "#326065",
        true,
      );
      c.save();
      c.setLineDash([4, 6]);
      g.path(
        [
          [489, 254],
          [580, 254],
          [575, 302],
          [533, 313],
          [494, 302],
          [489, 254],
        ],
        cream,
        2,
      );
      c.restore();
      strip(
        g,
        t < 0.62
          ? "Defne’nin sözü değişmiyor."
          : g.choice
            ? "Anahtar geri dönüyor."
            : "Anahtar cebin içine kayıyor.",
      );
    },
  );
  reading(
    "siir-cozumleme",
    "Bir fiilin değdiği iki dize",
    "İlk dizeyi sesli oku. İkinci dizede yalnız bir sözcüğü değiştirince hem camın hareketi hem de dizenin uzunluğu nasıl değişiyor?",
    "Rüzgârın hareketi",
    ["Yalayan", "Sarsan"],
    [
      [
        "Tat",
        "“Dilimde bir tuz kıyısı.” Bir an için kıyının genişliğini dilinin ucunda hisset. Burada “dil” sözcüğünü hangi anlamda okudun?",
      ],
      [
        "Hareket",
        "Çizgiler cam boyunca kayıyor. “Yalayan” sözcüğünün her hecesinde bir ışık beliriyor. İlk dizedeki hangi sözcük bu hareketle yeniden canlanıyor?",
        "Çerçeve yerinde kalırken cam titreşiyor. “Sarsan” sözcüğünün hecelerini say ve aynı sözcüğü “yalayan” ile değiştir.",
      ],
      [
        "Ritim",
        "Üç hecenin ardından ikinci dize yedi heceye ulaşıyor. Yalama hareketinin ilk dizedeki tada nasıl bağlandığını düşün.",
        "İki heceli sözcükle ikinci dize altı heceye iniyor. Rüzgârı daha kesik duyduysan bunda anlamın ve hece sayısının payını ayrı ayrı tart.",
      ],
    ],
    [
      "“Yalayan” üç hece. Yedi heceli ikinci dizede dilin yaptığı bir hareket cama taşınıyor. İlk dizedeki tat, rüzgârın dokunuşuyla birleşebiliyor.",
      "“Sarsan” iki hece. Altı heceli ikinci dize, rüzgârın cama uyguladığı kuvveti öne çıkarıyor. Dille kurulan doğrudan bağ zayıflıyor.",
    ],
    (g, t) => {
      light(g, "#162138", "#26546a");
      const c = g.ctx,
        p = g.phase(t, 0.24, 0.86),
        move = g.choice ? 10 * Math.sin(9 * Math.PI * p) * Math.sin(Math.PI * p) : 0;
      serif(g, 218, 82, "Dilimde bir tuz kıyısı", 39, cream);
      g.line(46, 96, 46 + 128 * g.phase(t, 0, 0.24), 96, mint, 4);
      c.save();
      c.translate(move, 0);
      g.rect(469, 33, 282, 259, "#2a5065");
      g.circle(679, 99, 39, "#ffe4a0");
      for (let i = 0; i < 8; i++) {
        const points = Array.from({ length: 49 }, (_, k) => [
          469 + k * 5.875,
          161 + 15 * i + Math.sin(0.26 * k + t * 7 + i) * 10,
        ]);
        g.path([...points, [751, 292], [469, 292]], null, 1, ["#498795", "#306b7f", "#295069"][i % 3], true);
        g.path(points, "#bee6c697", 2);
      }
      g.line(607, 38, 607, 292, "#af8c6b", 10);
      g.rect(469, 33, 282, 259, null, "#d5b26f", 6);
      c.restore();
      g.rect(452, 20, 316, 286, null, "#78594b", 10);
      for (let i = 0; i < 4; i++) {
        const n = g.phase(t, 0.16 + i * 0.025, 0.81);
        const stop = g.choice ? 470 + move : 780;
        const x = 74 + (stop - 74) * n;
        const pts = Array.from({ length: 48 }, (_, k) => {
          const xx = x - k * (2 + 3 * n);
          return [xx, 155 + 26 * i + 13 * Math.sin(0.025 * xx - 9 * t + i * 0.75)];
        });
        if (n > 0) {
          c.save();
          c.globalAlpha = 0.45 + 0.49 * n;
          g.path(pts, i % 2 ? cream : mint, 3);
          g.circle(...pts[0], 5, cream);
          c.restore();
        }
      }
      const parts = g.choice
        ? ["Ca", "mı", "sar", "san", "rüz", "gâr"]
        : ["Ca", "mı", "ya", "la", "yan", "rüz", "gâr"];
      const count = Math.floor(g.phase(t, 0.21, 0.87) * parts.length);
      parts.forEach((v, i) => {
        const cx = 217 + (i - (parts.length - 1) / 2) * 55;
        if (i < count) g.circle(cx, 298, 23, i < 2 || i >= parts.length - 2 ? cream : sunset);
        centered(g, cx, 306, v, 23, i < count ? midnight : cream);
      });
      centered(g,218,263,count+" / "+parts.length+" hece",22,cream);
      strip(g, t < 0.23 ? "Dilimde bir tuz kıyısı" : g.choice ? "Camı sarsan rüzgâr" : "Camı yalayan rüzgâr");
    },
  );
  add(
    "edebiyat-akimlari",
    "Memurun iki yönü",
    "Tren uzaklaşırken anahtarın hangi yöne gittiğini izle.",
    [
      ["Yer", "Gişe memuru perondadır. Tren gidebileceği yönü gösterir."],
      ["Söz", "“Görevim burada kalmak” sözünün yanında trenin ayrılması görünür hâle gelir."],
      [
        "Eylem",
        "Memur anahtarı meydanda amirine veriyor. Bu hareket kalma sözüyle uyuşuyor. Memurun işini kaybetmekten korktuğunu söylemek için metinde başka hangi ipucunu arardın?",
      ],
    ],
    (g, t) => {
      let ctx = g.ctx;
      centered(g,400,74,"“Görevim burada kalmak.”",27,ink);
      ctx.save();
      ctx.beginPath();
      ctx.rect(47, 84, 704, 191);
      ctx.clip();
      for (let j=0; j<23; j++) g.line(49+j*33,181,42+j*33,194,"#c79a68",5);
      for (let i = 0; i < 3; i++) {
        let x = 78 + i * 176 + 210 * t;
        g.rect(x, 93, 168, 73, "#527d78", ink);
        for (let k = 0; k < 4; k++) g.rect(x + 9 + k * 39, 103, 25, 29, "#d5dcc9");
        for (const ax of [x+25,x+142]) {
          g.circle(ax,170,10,ink);
          g.line(ax,170,ax+8*Math.cos(21*t),170+8*Math.sin(21*t),cream,2);
        }
      }
      ctx.restore();
      g.line(54, 182, 746, 182, ink, 3);
      const walk = g.phase(t, 0.12, 0.93);
      const left = g.choice ? 371 + 185 * walk : 371 - 210 * walk;
      const y = g.choice ? 247 - 127 * smooth(g,t,.34,.83) : 247;
      g.line(399, 272, 399 + (g.choice ? 185 : -210) * walk, 272, sea, 3);
      g.circle(399, 272, 5, red);
      if (g.choice && walk > 0.6) g.rect(left - 20, y - 17, 91, 37, "#20323b");
      key(g, left, y, 1.15);
      g.text(177, 313, "← Meydan · amir", 24, ink, "center");
      g.text(609, 313, "Trenin yönü →", 24, ink, "center");
      caption(
        g,
        t < 0.35 ? "“Görevim burada kalmak.”" : g.choice ? "Anahtar trenin gittiği yönde ilerliyor." : "Tren sağa giderken anahtar meydana dönüyor.",
      );
    },
  );
  scenes["edebiyat-akimlari"].choices = {
    label: "Memurun kararı",
    options: ["Anahtarı meydana götür", "Anahtarla trene bin"],
    results: [
      "Tren uzaklaşırken anahtar ters yönde ilerler. Memurun davranışı meydanda kalma sözüyle uyumludur.",
      "Memurun trene binmesiyle söz ve eylem arasında gerilim doğar. Sözün içtenliği ve koşullar yeni yorumlara açılır.",
    ],
    captions: [
      null,
      [
        "Tren yine perondan ayrılır. Memurun görev hakkında söylediği söz değişmez.",
        "“Görevim burada kalmak” diyen memurun anahtarı trenle aynı yöne gidiyor. Sözle eylem arasındaki farkı izle.",
        "Memurun trene binmesiyle söz ve eylem arasında gerilim doğar. Sözün içtenliği ve koşullar yeni yorumlara açılır.",
      ],
    ],
  };
  add(
    "edebiyat-elestirisi-okur-ve-toplum",
    "Tası kim bıraktı?",
    "Soldaki cümle öyküden. Sağdaki resim bir okurun hayal ettiği sabahı gösteriyor. El çekilince saatin altında hangi iz kalacak?",
    [
      [
        "Cümleyi oku",
        "“Bırakılırdı” sözcüğü bir alışkanlığı anlatıyor. Bu işi yapan kişinin adını ya da meydana hangi yönden geldiğini cümlede bulabiliyor musun?",
      ],
      [
        "Eli izle",
        "Tas saatin altına inerken duraklat. Elin hangi kenardan uzandığını görebiliyor musun? Yönü bize anlatıcı mı verdi, sahneyi gözünde canlandıran okur mu?",
      ],
      [
        "Son kareye dön",
        "El çekilip su durulunca öteki koşulun son karesini de aç. İki resimde tas aynı yerde. Peki saati asan kurumun adını nasıl biliyoruz da suyu getirenin adını bilmiyoruz?",
      ],
    ],
    (g, t) => {
      const c = g.ctx;
      g.text(213, 82, "Metin", 21, sea, "center");
      g.text(581, 82, "Okurun hayalinde", 23, sea, "center");
      ["Eski saatin altına", "her sabah bir tas su", "bırakılırdı."].forEach((line, i) => {
        serif(g, 213, 141 + i * 43, line, 30);
      });
      const read = g.phase(t, 0, 0.28);
      g.line(142, 239, 142 + 142 * read, 239, red, 3);
      g.text(213, 295, "Yapanın adı geçiyor mu?", 21, red, "center");
      const dawn = c.createLinearGradient(0, 95, 0, 304);
      dawn.addColorStop(0, "#446679");
      dawn.addColorStop(0.72, "#d7a265");
      dawn.addColorStop(1, "#ffe7ac");
      c.save();
      c.beginPath();
      c.rect(425, 99, 310, 214);
      c.clip();
      g.rect(425, 99, 310, 214, dawn);
      g.circle(670, 245 - 93 * t, 31, "#ffe4a2");
      for (let j = 0; j < 10; j++) {
        const x = 421 + 33 * j, y = 216 - (j * 37 % 42);
        g.rect(x, y, 36, 315 - y, "#516067");
        g.path([[x, y], [x + 18, y - 13], [x + 36, y]], "#304957", 2, "#304957", true);
        for (const dx of [6, 20]) g.rect(x + dx, y + 9, 7, 12, j % 3 ? "#cfb88a" : "#304957");
      }
      g.rect(548, 141, 64, 132, "#7d5446");
      g.rect(558, 184, 44, 80, "#a67a5b");
      clock(g, 580, 150, 39, t * 0.8);
      g.rect(425, 252, 310, 61, "#ba996f");
      for (const x of [434, 510, 650, 726]) g.line(x, 254, x + (x - 580) * 0.27, 316, "#927754", 2);
      g.line(425, 281, 735, 281, "#927754", 2);
      const enter = g.phase(t, 0.17, 0.55);
      const down = g.phase(t, 0.49, 0.64);
      const leave = g.phase(t, 0.64, 0.86);
      const sign = g.choice ? 1 : -1;
      const x = 580 + sign * 214 * (1 - enter) ** 2, y = 197 + 48 * down;
      g.rect(x - 33, 272, 66, 5, "#664e3f");
      bowl(g, x, y);
      if (leave < 1) {
        c.save();
        c.translate(x + sign * (41 + 144 * leave), y + 10 - 35 * leave);
        c.scale(-sign, 1);
        g.path([[-167, -50], [-51, -26], [-54, 11], [-167, 4]], ink, 2, sea, true);
        g.path([[-56, -23], [-35, -20], [-9, -25], [3, -20], [-11, -13], [10, -8],
          [13, -2], [9, 6], [0, 11], [-24, 11], [-57, 5]], ink, 2, "#e1ad7a", true);
        g.line(-10, -3, 9, -1, "#9e6449", 2);
        g.line(-13, 4, 5, 6, "#9e6449", 2);
        c.restore();
      }
      const settle = g.phase(t, 0.6, 0.97);
      if (settle > 0) {
        const h = 5 * (1 - settle);
        g.path(Array.from({length: 31}, (_, i) => [
          x - 39 + i * 2.6, y + 2 + h * Math.sin(i * 0.5 + settle * 12),
        ]), "#d5edf0", 3);
      }
      c.restore();
      if(t>.85) centered(g,213,326,"Özne belirtilmemiş.",20,ink);
      caption(g, t < 0.22 ? "İki okur da aynı cümleden yola çıkıyor." :
        t < 0.84 ? (g.choice ? "Sağdan uzanan el" : "Soldan uzanan el") + " okurun eklediği bir ayrıntı." :
          "Son karede elin hangi yönden geldiğini anlayabilir misin?");
    },
    ["Soldan gelen el", "Sağdan gelen el"],
    [
      "El soldan uzanıp tası saatin altına bıraktı. Bu yönü yalnızca ara karelerde gördün. Cümlede suyu getirenin kimliği açık kalıyor.",
      "El sağdan uzanıp tası aynı yere bıraktı. İki okurun kurduğu hareketler farklı olsa da son görüntü ve öykünün cümlesi ikisiyle de uyumlu.",
    ],
  );
  add(
    "edebiyatta-imge-ve-soz-sanatlari",
    "Bir fener, iki benzetme",
    "Fenerin camına yakından bak. İki cümlede de aynı nesneyi görüyorsun. Benzetme değiştiğinde gözün nereye gidiyor?",
    [
      ["Nesne", "Fenerin camından küçük bir bölümü büyüt. Tuz tabakasında birbirinden ayrılmaya başlayan köşelere bak."],
      ["Doku", "Bir çatlağın nasıl dallandığını izle. Işık boyunca kesintiler mi var, yuvarlak yansımalar mı?"],
      [
        "Benzetme",
        "“Kabuk gibi” sözü sana hangi dokuyu düşündürdü? Aynı sözü parlak bir su damlasını anlatmak için kullansan okurun neyi gözden kaçırırdı?",
      ],
    ],
    (g, t) => {
      lantern(g, 200, 209, 1.6);
      centered(g,202,78,"Fenerin camı",23,ink);
      centered(g,568,72,t>.4 ? g.choice ? "Işık lekeleri" : "Çatlaklar" : "Yakından bak",23,ink);
      const zoom = g.phase(t, 0, 0.26);
      const cx = 202 + 365 * zoom, cy = 202 - 13 * zoom;
      const r = 32 + 76 * zoom;
      g.circle(202, 202, 32, null, sea, 2);
      g.line(202, 170, cx, cy - r, "#678885", 2);
      g.line(202, 234, cx, cy + r, "#678885", 2);
      const c = g.ctx;
      const glass = c.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      glass.addColorStop(0, "#4c777b");
      glass.addColorStop(0.52, "#99c0b8");
      glass.addColorStop(1, "#345860");
      g.circle(cx, cy, r, glass, ink, 4);
      c.save();
      c.beginPath();
      c.arc(cx, cy, r - 2, 0, 2 * Math.PI);
      c.clip();
      c.translate(cx, cy);
      c.scale(r / 108, r / 108);
      if (g.choice) {
        for (let i = 0; i < 12; i++) {
          const a = i * 2.4, len = 26 + i * 6;
          const p = g.phase(t, 0.17 + 0.037 * i, 0.6 + 0.035 * i);
          const x = len * Math.cos(a), y = len * Math.sin(a) - 32 * (1 - p);
          const size = (10 + i % 4 * 2.4) * p;
          if (!size) continue;
          g.circle(x, y + 3, size, "#396065");
          g.circle(x, y, size, "#c9e0d8", "#719695", 2);
          g.circle(x - size * 0.29, y - size * 0.35, size * 0.32, "#fff9d8");
        }
      } else {
        // Dallar, merkezden büyüyen çatlak kendi köklerine ulaştığında açılır.
        const points = [[0, 0], [34, -22], [49, -16], [83, -37], [115, -19]];
        for (let j = 0; j < 5; j++) {
          c.rotate(2 * Math.PI / 5);
          const age = g.phase(t, 0.2 + j * 0.055, 0.7 + j * 0.07);
          for (let k = 0; k < 4; k++) {
            const q = g.phase(age * 4 - k, 0, 1);
            if (!q) break;
            const [x, y] = points[k], [X, Y] = points[k + 1];
            const u = x + (X - x) * q, v = y + (Y - y) * q;
            g.line(x, y, u, v, "#fceccb", 4);
            if (k > 0) g.line(x, y, x + 13 * q, y + (k % 2 ? -30 : 30) * q, "#f9dfb5", 2);
          }
        }
      }
      c.restore();
      caption(g, g.choice ? "“Camda inci gibi damlalar dizildi.”" : "“Tuz, camın üzerinde ince bir kabuk gibi çatladı.”");
    },
  );
  scenes["edebiyatta-imge-ve-soz-sanatlari"].choices = {
    label: "Benzetmeye dayanak olan doku",
    options: ["Kırılgan tuz kabuğu", "Camda inci gibi damlalar"],
    results: [
      "Çatlakların köşeli çizgileri “kabuk gibi” sözünü destekler.",
      "“Camda inci gibi damlalar dizildi” sözü parlaklık ve yuvarlaklığı öne çıkarır. Kabuk imgesinin kırılganlığı bu kez dayanak bulmaz.",
    ],
    captions: [
      null,
      [
        "Aynı fenerin camına bak. Deniz kıyısı ve cam yerinde kalıyor.",
        "Bu betimlemede camdaki küçük damlalar yuvarlak ışık izleri taşıyor.",
        "“Camda inci gibi damlalar dizildi” sözü parlaklık ve yuvarlaklığı öne çıkarır. Kabuk imgesinin kırılganlığı bu kez dayanak bulmaz.",
      ],
    ],
  };
  add(
    "etimoloji-ve-dil-aileleri",
    "Bir ses denkliğinin izinde",
    "İngilizce ve Latince sözcükleri anlamlarına göre eşleştir. Karşılıklı sayfalarda hep aynı iki ses mi buluşuyor?",
    [
      ["İlk ipucu", "İngilizcede father, Latincede pater “baba” demek. Sözcüklerin ilk seslerini karşılaştır. Tek bir eşleşme rastlantı da olabilir."],
      ["İki yeni örnek", "“Balık” anlamındaki fish ve piscis çiftine bak. Sonra “ayak” anlamındaki foot ile Latince sözcüğün çekimlerinde görülen ped- gövdesini karşılaştır."],
      ["Yeni bir tahmin", "Üç satırda da baştaki f sesine p denk geliyor. Yeni bir sözcük çiftinde bu örüntüyü arayabilir, sözcüklerin bir dilden ötekine geçmiş olma ihtimalini de araştırabilirsin."],
    ],
    (g, t) => {
      const pairs = [["father", "pater", "baba"], ["fish", "piscis", "balık"], ["foot", "ped-", "ayak"]];
      const single = g.choice === 1;
      g.text(205, 83, "İngilizce", 22, sea, "center");
      g.text(595, 83, "Latince", 22, red, "center");
      pairs.forEach(([a, b, meaning], i) => {
        const y = 129 + 76 * i;
        if (single && i) {
          const wait = g.phase(t, 0.39 + i * 0.14, 0.68 + i * 0.14);
          g.ctx.save();
          g.ctx.globalAlpha = wait;
          for (const x of [205, 595]) {
            g.line(x - 80 * wait, y + 12, x + 80 * wait, y + 12, "#bca887", 2);
            serif(g, x, y, "?", 28, honey);
          }
          g.ctx.restore();
          return;
        }
        const progress = g.phase(t, i * 0.29, i * 0.29 + (single ? 0.79 : 0.32));
        const settle = g.phase(progress, 0, 0.54);
        const trace = g.phase(progress, 0.31, 0.87);
        const mark = g.phase(progress, 0.6, 1);
        g.ctx.save();
        g.ctx.globalAlpha = i ? settle : 1;
        const left = 155 - 58 * (1 - settle), right = 542 + 66 * (1 - settle);
        for (const [x, word, color] of [[left, a, sea], [right, b, red]]) {
          g.rect(x - 25, y - 33, 157, 49, "#fff3d6", "#dbbf90", 1);
          g.rect(x - 25, y - 33, 43 * mark, 49, color);
          serif(g, x - 5, y + 2, word[0], 36, mark > 0.7 ? "#fff3d6" : color);
          serif(g, x + 17, y + 2, word.slice(1), 34, ink, "left");
        }
        for (const [x, dir, color] of [[left + 132, 1, sea], [right - 25, -1, red]]) {
          const tip = x + (400 - x) * trace;
          g.line(x, y - 8, tip, y - 8, color, 3);
          g.circle(tip - dir * 3, y - 8, 6, color);
        }
        if (mark > 0) {
          g.ctx.globalAlpha = mark;
          g.rect(344, y - 26, 112, 37, "#f4e6c8");
          g.text(400, y, meaning, 23, ink, "center");
        }
        g.ctx.restore();
      });
      caption(g, single ? "Bir eşleşme  •  Başka örnek arayalım mı?" : "Aynı anlam  •  Sözcüğün ilk sesi");
    },
  );
  scenes["etimoloji-ve-dil-aileleri"].choices = {
    label: "Karşılaştırılan sözcük çiftleri",
    options: ["Üç çift", "Yalnız father ve pater"],
    results: [
      "Üç ayrı çiftte kelime başındaki f ile p denk düşer. Bu tekrar düzenli ses denkliği için dayanak sağlar.",
      "Bu çiftte baştaki f sesine p denk geliyor. Eşleşmenin düzenli olup olmadığını anlamak için başka sözcük çiftlerine de bakmak gerekir.",
    ],
    captions: [
      null,
      [
        "İngilizce father ile Latince pater “baba” anlamına geliyor. İki sözcüğün hangi sesle başladığına bak.",
        "Öteki satırları boş bıraktık. Elindeki tek çift, f ile p seslerinin başka sözcüklerde de karşılaşıp karşılaşmadığını söyleyebilir mi?",
        "Bir olasılık bulduk. Bunu sınamak için iki dilde aynı anlamı taşıyan başka sözcükler seçip yine ilk seslerini karşılaştırabiliriz.",
      ],
    ],
  };
  add(
    "metinlerarasilik-ve-uyarlama",
    "Saatin sustuğunu kim söylüyor?",
    "Aynı bilgi doğrudan anlatılabilir ya da bir defterdeki cümleye dayandırılabilir.",
    [
      ["Olay", "Saatin iki ibresini izle. Cümlenin nasıl aktarıldığını değiştirince saatin durduğu an da değişir mi?"],
      ["Ses", "İlk sürümde bilgi anlatıcının sözüdür. İkincisinde anlatıcı defterde yazılanı aktarır."],
      [
        "Dayanak",
        "Defter yazarı zamanı yanlış hatırlamış olabilir mi? Dış sesin olayı anlattığı sürümde aynı kuşkuyu kime yöneltirdin?",
      ],
    ],
    (g, t) => {
      const minute = 56 + 4 * g.phase(t, 0, 0.55);
      clock(g, 218, 166, 54, (minute * Math.PI) / 30, ((3 + minute / 60) * Math.PI) / 6);
      const progress = (minute - 56) / 4;
      g.line(100, 286, 336, 286, "#b6a785", 3);
      for (let i = 0; i <= 4; i++) g.line(100 + 59 * i, 279, 100 + 59 * i, 293, honey, 2);
      g.line(100, 286, 100 + 236 * progress, 286, red, 3);
      g.circle(100 + 236 * progress, 286, 7, red);
      g.text(100, 318, "03.56", 19, ink, "center");
      g.text(336, 318, "04.00", 19, ink, "center");
      if (g.choice) {
        g.rect(448, 95, 242, 153, "#e1c599", ink);
        for (let n = 0; n < 4; n++) g.line(466, 142 + 21 * n, 670, 142 + 21 * n, "#b6a785", 1);
      }
      const relay = g.phase(t, 0.55, 0.98);
      if (relay > 0) {
        g.line(288, 166, 288 + 146 * relay, 166, sea, 3);
        g.circle(288 + 146 * relay, 166, 6, sea);
      }
      g.text(562, 79, g.choice ? "Defter sayfası" : "Anlatıcının sesi", 23, ink, "center");
      centered(g,210,79,"Olay",23,ink);
      if(t>=.55)centered(g,306,254,"04.00",24,red);
      if(t>.75){
        centered(g,574,284,"Kaynak",20,red);
        centered(g,574,316,g.choice ? "Defteri yazan kişi" : "Anlatıcı",24,ink);
      }
      if (!g.choice) {
        for (let j = 0; j < 40; j++) {
          const x = 455 + j * 5.5;
          const h = 2 + 13 * Math.abs(Math.sin(j * 0.74) * Math.cos(j * 0.41));
          g.line(x, 121 - h, x, 121 + h, j < relay * 40 ? sea : "#b9ad9b", 3);
        }
      }
      g.ctx.save();
      g.ctx.beginPath();
      g.ctx.rect(447, 143, 240 * Math.min(relay * 1.6, 1), 36);
      g.ctx.rect(447, 179, 240 * g.phase(relay, 0.55, 1), 42);
      g.ctx.clip();
      serif(g, 559, 169, "Saat tam dörtte", 24);
      serif(g, 559, 205, "sustu.", 26, red);
      g.ctx.restore();
      caption(g, g.choice ? "Anlatıcı defterden aktarıyor." : "Anlatıcı olayı doğrudan bildiriyor.");
    },
    ["Anlatıcının sözü", "Defterdeki kayıt"],
    [
      "Saat dörtte duruyor. Olayı okura doğrudan anlatıcı bildiriyor.",
      "Saat yine dörtte duruyor. Bu sürümde bilginin kaynağı anlatıcının aktardığı defter kaydı.",
    ],
  );
  add(
    "turlerin-poetikasi",
    "Aynı kapı, farklı beklenti",
    "Kapıya üç kez vuruluyor. Görevlinin cebine baktığında aklına gelen ilk soru ne olacak?",
    [
      ["Olay", "Kapıya içeriden üç kez vurulur."],
      ["Geçmiş karar", "“Emri veren bendim” sözü görevlinin daha önce aldığı kararı açığa çıkarır."],
      [
        "Engel",
        "Anahtarın yokluğu yeni bir engeldir. Faili arayan okuma ile geçmiş kararın bedelini arayan okuma aynı izleri farklı tartar.",
      ],
    ],
    (g, t) => {
      light(g, "#202437", "#673f4c");
      const progress=g.phase(t,.04,.53)*3;
      const pulse=Math.sin(Math.PI*(progress%1));
      g.rect(0,290,800,42,"#3c303b");
      for(let k=0;k<12;k++)g.line(k*72,290,k*86-75,332,"#271e33",3);
      g.rect(71,24,240,275,"#573f40","#c99260",6);
      g.rect(85,38,212,259,"#985f44","#302c34",4);
      for(const y of [51,181]) g.rect(99,y,183,96,"#724431","#be8556",4);
      g.circle(261,165,12,"#ffd18a","#683a2c",3);
      g.line(261,165,227,165,"#ffc57d",9);
      for (let i=0;i<3;i++) {
        const x=142+49*i, on=progress>i;
        g.circle(x,239,17,on?"#ffe3af":"#553a34");
        centered(g,x,246,i+1,21,on?ink:cream);
      }
      if(pulse>0) for (const r of [19,34,49]) g.circle(188,103,r*pulse,null,"#ffd99c",3);
      centered(g,537,55,t<.54?"Kapının ardında…":"“Emri veren bendim.”",30);
      g.path([[448,104],[628,104],[618,251],[538,281],[458,251]],cream,3,"#305268",true);
      const c=g.ctx;
      c.save();
      c.setLineDash([7,7]);
      g.path([[460,125],[469,241],[538,267],[607,241],[617,125]],"#86c1bc",2);
      c.restore();
      const open=smooth(g,t,.59,.78);
      if(g.choice)brassKey(g,538,146,0);
      g.rect(450,105,176,144*(1-open),"#305268");
      g.rect(438,100-13*open,200,18,"#5a8790","#acd3cf",2);
      centered(g,538,315,open<1?"Görevlinin cebi":g.choice?"Anahtar cebinde":"Cep boş",24,g.choice?sunset:mint);
      strip(g,t<.54 ? "Kapıya vuruş  ·  "+Math.ceil(progress)+" / 3" : open<1 ? "Emri kim verdi?" :
        g.choice ? "Anahtar var. Kapıyı açacak mı?" : "Anahtar yok. Nerede olabilir?");
    },
  );
  scenes["turlerin-poetikasi"].choices = {
    label: "Görevlinin cebi",
    options: ["Cep boş", "Anahtar cebinde"],
    results: [
      "Anahtarın kayıp olması, kapıdaki üç vuruşa ve eski emre yeni bir engel ekler.",
      "Anahtarın varlığı kayıp nesne bilmecesini ortadan kaldırır. Görevlinin kapıyı açmayı seçip seçmeyeceği öne çıkar.",
    ],
    captions: [
      null,
      [
        "Kapının arkasından aynı üç vuruş gelir.",
        "Görevlinin eski emre ilişkin sözü değişmez. Bu kez ceketin cebinde anahtar görünür.",
        "Anahtarın varlığı kayıp nesne bilmecesini ortadan kaldırır. Görevlinin kapıyı açmayı seçip seçmeyeceği öne çıkar.",
      ],
    ],
  };
  add(
    "akademik-yazma-ve-kaynak-kullanimi",
    "Tırnağın dışında ne kaldı?",
    "Ömer Seyfettin’in Diyet öyküsünde Koca Ali’nin nasıl çalıştığını anlatan dört sözcüğü oku. Alıntıyı kısaltınca hangi yorumu hâlâ savunabilirsin?",
    [
      ["İki ipucu bul", "“Tek başına” ustanın yanında biri olup olmadığını, “gece gündüz” ise çalışma düzenini anlatıyor."],
      ["Sözleri aktar", "İki söz öbeğini de tırnak içine al. Yanında biri var mıydı? Ne kadar çok çalışıyordu? Her sorunun altına hangi sözleri yazardın?"],
      ["Yorumu sınırla", "Anlatıcı Koca Ali’nin tek başına ve çok çalıştığını söylüyor. Ustanın kendini yalnız hissettiği ya da kaç saat çalıştığı ayrıca tartışılmalı."],
    ],
    (g, t) => {
      const short = g.choice === 1;
      g.text(216, 87, "Diyet  ·  Ömer Seyfettin", 21, ink, "center");
      g.text(580, 87, "Not defterin", 21, ink, "center");
      for (const [j, s] of ["tek başına,", "gece gündüz"].entries()) {
        const y = 149 + j * 91, take = j || !short;
        const pick = g.phase(t, .04 + j * .11, .22 + j * .11);
        const copy = g.phase(t, .23 + j * .05, .43 + j * .05);
        const proof = g.phase(t, .61 + j * .12, .84 + j * .12);
        const x = 216 + 364 * copy, h = y - 22 * Math.sin(copy * Math.PI);
        g.line(73, y + 14, 361, y + 14, "#c8aa82", 1);
        g.line(444, y + 14, 716, y + 14, "#c8aa82", 1);
        if (take) g.rect(103, y - 31, pick * 226, 41, "#f1cf83");
        if (!take || copy === 0 || x > 423) serif(g, 216, y, s, 32, ink);
        if (take && copy > 0) {
          g.rect(x - 112, h - 31, 224, 40, "#fff5dc");
          serif(g, x, h, s, 32, sea);
          if (j === +short) serif(g, x - 108, h + 1, "“", 38, red);
          if (j) serif(g, x + 103, h + 1, "”", 38, red);
        }
        if (!take && t > .32) serif(g, 580, y, "dışarıda kaldı", 24, red);
        if (proof > 0) {
          const c = take ? sea : red;
          g.line(455, y + 14, 455 + proof * 250, y + 14, c, 3);
          if (proof > .45) g.text(580, y + 42, j ? "Çok çalışır." : take ? "Tek başına çalışır." : "Yanında biri var mı?", 21, c, "center");
        }
      }
      g.text(216, 308, "Koca Ali nasıl çalışır?", 20, ink, "center");
      caption(g, t < .49 ? "Alıntıya hangi sözler giriyor?" : t < .77 ? "Her yorumun altına bir dayanak bul." : "“Gece gündüz” tam bir saat sayısı verir mi?");
    },
  );
  scenes["akademik-yazma-ve-kaynak-kullanimi"].choices = {
    label: "Aktarılan bölüm",
    options: ["İfadenin tamamı", "Yalnız zaman ifadesi"],
    results: [
      "“Tek başına, gece gündüz” iki yoruma dayanak veriyor. Anlatıcı ustanın yanında kimse olmadığını ve çok çalıştığını vurguluyor.",
      "“Gece gündüz” ustanın çok çalıştığını düşündürüyor. Yanında biri olup olmadığını bu alıntıdan çıkaramazsın.",
    ],
    captions: [
      null,
      [
        "Öyküde iki ipucu var. Tırnağı “gece” sözcüğünden başlatırsan hangisini dışarıda bırakırsın?",
        "Aktardığın iki sözcük çalışma düzeni hakkında. “Tek başına” solda, kaynakta kaldı.",
        "Koca Ali’nin tek başına çalıştığını da söylemek istiyorsan okura alıntının öncesini göstermelisin.",
      ],
    ],
  };
  add(
    "uslup-istatistigi-ve-yazar-tanima",
    "On altı mı daha sık, altı mı?",
    "Federalist’in 49. yazısındaki “on” sözcüğüyle 500 sözcüklük kurmaca bir örnekteki “on” sözcüğünü karşılaştır. Hangi metinde daha sık karşına çıkar?",
    [
      ["Her izi say", "A metninde 1.646 sözcük, B metninde 500 sözcük var. Her renkli nokta İngilizcedeki “on” sözcüğünün bir kullanımını gösteriyor."],
      ["İki sayımı oku", "A’da sekizerli iki sıra doluyor. B’de ilk sırada altı iz var. Aynı metni iki kez art arda yazsaydın kullanım sayısı nasıl değişirdi?"],
      ["Birimini belirt", "A’da 16, B’de 6 kullanım saydın. Ham sayılar hangi metinde daha çok örnek bulacağını söyler. Okurken ne sıklıkla rastlayacağını karşılaştırmak için metin uzunluğunu hesaba kat."],
    ],
    (g, t) => {
      const rate = g.choice === 1, stretch = g.phase(t, .52, .85);
      for (let j = 0; j < 2; j++) {
        const x = 216 + 364 * j, n = j ? 6 : 16, size = j ? 500 : 1646;
        const score = rate ? n * 1000 / size : n;
        const c = j ? red : sea, fill = g.phase(t, 0, .4);
        g.text(x, 88, j ? "B  ·  Kurmaca" : "A  ·  Federalist 49", 22, ink, "center");
        g.text(x, 120, j ? "500 sözcük" : "1.646 sözcük", 20, ink, "center");
        for (let k = 0; k < n; k++) {
          const px = x - 126 + 36 * (k % 8), py = 151 + 30 * Math.floor(k / 8);
          g.circle(px, py, 10, null, "#b79873", 1);
          g.circle(px, py, 10 * g.phase(fill * n, k, k + 1), c);
        }
        g.text(x, 222, rate && t > .47 ? (j ? "6 ÷ 500 × 1.000" : "16 ÷ 1.646 × 1.000") : Math.floor(n * fill) + " kez “on”", 22, ink, "center");
        const w = 18 * (n * fill + (score - n) * stretch);
        g.rect(x - 144, 240, 288, 20, "#d6bc96");
        g.rect(x - 144, 240, w, 20, c);
        for (let k = 1; k < 16; k++) g.line(x - 144 + k * 18, 240, x - 144 + k * 18, 260, "#f4e6c8", 2);
        if (stretch === 1) {
          g.text(x, 301, rate ? (j ? "Binde 12" : "Yaklaşık binde 9,72") : n + " kullanım", 23, c, "center");
          g.line(x - 144, 311, x - 144 + w * g.phase(t, .85, .99), 311, c, 3);
        }
      }
      caption(g, t < .47 ? "Her nokta bir “on” sözcüğü." : rate ? "Her bölme bin sözcük başına bir kullanım." : "Her bölme metindeki bir kullanım.");
    },
  );
  scenes["uslup-istatistigi-ve-yazar-tanima"].choices = {
    label: "Sayımın birimi",
    options: ["Metindeki kullanım", "Bin sözcük başına"],
    results: [
      "A’da 16, B’de 6 kullanım var. A daha uzun olduğu için daha çok “on” örneği içermesi şaşırtıcı olmayabilir.",
      "Bin sözcük başına A’da yaklaşık 9,72, B’de 12 kullanım düşüyor. Daha az örnek bulduğun B’de “on” daha sık geçiyor.",
    ],
    captions: [
      null,
      [
        "İki metni değiştirmeden say. A’da 16, B’de 6 kez “on” geçiyor.",
        "Her sayımı kendi metninin uzunluğuna böl. Sonucu 1.000 ile çarptığında A’da yaklaşık 9,72, B’de 12 bulursun.",
        "Ortak ölçekte B öne geçti. Bu oranlar iki metni betimliyor. Yazarların kimliğini belirlemek için daha fazla kanıt gerekir.",
      ],
    ],
  };
  add(
    "zipf-yasasi-ve-dil-istatistigi",
    "Altı taşla iki ayrı sıralama",
    "Her sözcüğe bir taş ver. Aynı sözcükler bir araya geldiğinde en yüksek yığın tek başına mı kalacak?",
    [
      ["Metni böl", "“Kuş öter. Kuş uçar. Kuş konar.” Noktaları kaldır ve büyük harfleri küçült. Altı kullanım sayarsın."],
      ["Taşları eşleştir", "Her taş kendi sözcüğünün üstüne yerleşiyor. Beşinci taşın, daha önce kurulmuş bir yığına nasıl katıldığını izle."],
      ["Yükseklikleri oku", "Kuş üç kez, üç ayrı fiil birer kez geçiyor. Aynı yükseklikteki yığınları birbirleriyle değiştirsen sıklık dizisi değişmez."],
    ],
    (g, t) => {
      const words = g.choice ? ["çocuk", "kuş", "çizer", "bekler"] : ["kuş", "öter", "uçar", "konar"];
      const order = g.choice ? [0, 1, 2, 0, 1, 3] : [0, 1, 0, 2, 0, 3];
      const palette = [sea, red, "#585080", "#80541e"], counts = [0, 0, 0, 0];
      g.text(216, 86, "Metin sırası", 24, ink, "center");
      g.text(580, 86, "Sıklık sırası", 24, ink, "center");
      order.forEach((k, i) => {
        const x = 105 + 110 * (i % 3), y = 162 + 80 * Math.floor(i / 3);
        const p = g.phase(t, i * .15, i * .15 + .145);
        const tx = 455 + 82 * k, ty = 241 - 46 * counts[k];
        const c = palette[k];
        g.rect(x - 49, y - 24, 98, 43, p === 1 ? "#ebd8b5" : "#fff7dc", c, 2);
        serif(g, x, y + 7, words[k], 24, ink);
        if (p > 0) {
          const u = g.phase(p, 0, .55), v = g.phase(p, .55, 1);
          const rail = y - 42, px = x + (407 - x) * u + (tx - 407) * v;
          g.circle(px, rail + (ty - rail) * v - 67 * Math.sin(Math.PI * v), 13 + 7 * v, c, "#fff5dc", 2);
        }
        if (p === 1) counts[k]++;
      });
      words.forEach((word, i) => {
        const x = 455 + 82 * i;
        g.line(x - 32, 266, x + 32, 266, palette[i], 3);
        serif(g, x, 291, word, 21, ink);
        if (counts[i]) g.text(x, 248, counts[i], 21, "#fff7dc", "center");
      });
      const sum = counts.reduce((a, b) => a + b, 0);
      g.text(216, 299, sum + " taş  ·  " + counts.filter(Boolean).length + " tür", 21, ink, "center");
      if (sum === 6) {
        const y = 215 - 46 * (counts[0] - 1);
        g.line(431, y, 431 + (g.choice ? 130 : 48) * g.phase(t, .895, .99), y, ink, 3);
      }
      caption(g, sum < 6 ? "Sıradaki sözcük için yeni bir yığın gerekecek mi?" : "Yığınların toplamı hep altı. Peki en sık sözcük hangisi?");
    },
  );
  scenes["zipf-yasasi-ve-dil-istatistigi"].choices = {
    label: "Altı sözcüklük örnek",
    options: ["Kuş üç kez", "Kuş ve çocuk ikişer kez"],
    results: [
      "Kuş üç kez, öter, uçar ve konar birer kez geçiyor. Altı kullanım dört sözcük türüne dağılıyor.",
      "Çocuk ve kuş ikişer kez, çizer ve bekler birer kez geçiyor. Dört tür yine altı kullanım veriyor.",
    ],
    captions: [
      null,
      [
        "“Çocuk kuş çizer. Çocuk kuş bekler.” İki cümlede toplam kaç ayrı sözcük var?",
        "İkinci cümle “çocuk” ve “kuş” yığınlarını birer taş yükseltiyor. “Bekler” yeni bir yığın başlatıyor.",
        "Çocuk ve kuş ikişer kez geçiyor. Eşit sayıda kullanım ve eşit sayıda tür, aynı sıklık dizisini gerektirmiyor.",
      ],
    ],
  };
  window.AcelyaScenes.register(scenes);
})();
