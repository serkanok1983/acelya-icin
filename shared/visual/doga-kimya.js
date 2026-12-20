/* Tanecik düzeninden ölçülebilir sonuca giden kimya sahneleri. */
(() => {
  "use strict";
  const {
    book,
    tau,
    mix,
    phase,
    smooth,
    wave,
    seq,
    fmt,
    sea,
    sun,
    red,
    sky,
    pink,
    white,
    faint,
    dim,
    deep,
    water,
    stone,
  } = window.DogaCizim;
  const { add, publish } = book();
  function bead(p, x, y, r, col, label) {
    p.dot(x, y, r, col);
    if (label) p.text(x, y, label, r, col === stone ? white : deep);
  }
  add(
    "asit-baz-titrasyonu",
    "Hangi damlada durmalı?",
    "Her damla bir birim asidi nötrleyebiliyor. Damla düşerken alttaki sırada artı, su ve eksi işaretlerini izle.",
    [
      [
        "Bir damlayı izle",
        "Sekiz artının her biri, bir damlanın nötrleyebildiği kadar asidi gösterir. Baz damlası yerine ulaşınca artının yerini bir su simgesi alır.",
      ],
      [
        "Kalanı say",
        "Beşinci damlada beş su simgesi var. Henüz üç artı duruyor. Kaç damla daha eklersen son artı da kaybolur?",
      ],
      [
        "Sınırı geç",
        "Sekizinci damlada son artı silinir. Dokuzuncu ve onuncu damlalardan gelen baz için eş kalmaz. İki eksi işareti bu fazlayı gösterir.",
      ],
    ],
    (p, t) => {
      // Bir göz, bir damlanın nötrleştirebildiği miktarı temsil eder.
      const acid = p.choice ? 5 : 8, dose = 10 * t;
      const count = Math.floor(dose), part = dose - count;
      const x = i => 80 + 71 * i;
      const tip = x(Math.max(0, Math.min(9, count - 1 + smooth(phase(part, 0, .25)))));
      const drop = phase(part, .32, 1);
      const tone = count < acid ? red : count > acid ? sky : sea;
      p.text(28, 37, count + " / 10 damla", 34, white, "left");
      p.text(770, 37, count === acid ? "Eşdeğerlik" : count < acid ? (acid - count) + " asit kaldı" :
        (count - acid) + " baz arttı", 34, tone, "right");
      p.line(37, 93, 763, 93, dim, 6);
      p.box(tip - 26, 69, 52, 51, deep, sky, 10);
      p.box(tip - 21, 114 - 4 * (10 - count), 42, 4 * (10 - count), sky, null, 4);
      p.path([[tip - 15, 120], [tip, 141], [tip + 15, 120]], sky, 3, water);
      p.tank(37, 186, 726, 112, .87);
      for (const i of seq(10)) {
        const X = x(i);
        if (i < Math.min(acid, count)) {
          p.molecule(X, 258, -Math.PI / 2, 1.05);
          if (i === count - 1 && part < .5) p.ellipse(X, 211, 10 + 40 * part, 5, null, sea, 3);
        } else if (i < acid || i < count) {
          const isAcid = i < acid;
          p.dot(X, 249, 26, isAcid ? red : sky);
          p.text(X, 248, isAcid ? "+" : "−", 39, deep);
        } else p.dot(X, 249, 23, water, dim, 3);
      }
      if (drop > 0) {
        const y = 161 + 88 * drop * drop;
        p.path([[tip, y - 23], [tip - 14, y - 5], [tip + 14, y - 5]], sky, 2, sky);
        p.dot(tip, y, 16, sky);
        p.text(tip, y, "−", 28, deep);
      }
      p.text(136, 350, "+  Asit", 32, red);
      p.molecule(346, 358, -Math.PI / 2, 1.08);
      p.text(416, 350, "Su", 32, sea);
      p.text(649, 350, "−  Baz", 32, sky);
    },
    {
      label: "Başlangıçtaki asit miktarı",
      options: ["8 eşdeğer", "5 eşdeğer"],
      results: [
        "On damlanın sekizi asidi nötrledi. Kapta iki damlalık baz fazlası var.",
        "İlk beş damla asidi nötrledi. Sonraki beş damlanın tamamı fazla kaldı.",
      ],
      captions: [
        null,
        [
          "Bu kez beş artı var. Damla hacmi ve baz derişimi aynı kaldı. Her damla yine bir artıyı siliyor.",
          "Beşinci damlada son artı da siliniyor. Bu anda kapta henüz bir eksi işareti yok.",
          "On damlanın beşi su simgesiyle eşleşti. Diğer beşindeki eksi işareti baz fazlasını gösteriyor.",
        ],
      ],
    },
  );
  // Ekvator kesitinde alan elemanı r dr dθ: 1s için r·exp(−2r/a), 2pₓ için r³·exp(−r/a)·cos²θ.
  // Koordinatları bir kez üretmek sarma sırasında aynı bağımsız örnek sırasını korur.
  const orbitalSamples = [0, 1].map((isP) => {
    const samples = [];
    const random = (i) => {
      const v = Math.sin(i * 78.233 + 5.21) * 43758.545;
      return v - Math.floor(v);
    };
    for (let i = 0; samples.length < 1400; i++) {
      const a = tau * random(6 * i + 1);
      if (isP && random(6 * i + 2) > Math.cos(a) ** 2) continue;
      let logSum = 0;
      for (let j = 0; j < (isP ? 4 : 2); j++) logSum -= Math.log(Math.max(1e-12, random(6 * i + 3 + j)));
      const r = logSum * (isP ? 23 : 11.5),
        x = r * Math.cos(a),
        y = r * Math.sin(a);
      if (Math.abs(x) <= 285 && Math.abs(y) <= 132) samples.push([x, y]);
    }
    return samples;
  });
  add(
    "atom-orbitalleri",
    "Tek noktadan olasılık bulutuna",
    "Aynı orbitalde hazırlanan elektronların konum ölçümlerini üst üste biriktir. Ortadaki kesitte düğümü ara.",
    [
      [
        "Bir ölçüm, bir iz",
        "Her nokta bağımsız bir konum ölçümünü temsil eder. Tek başına bir nokta orbitalin biçimini göstermez.",
      ],
      [
        "Örüntüyü biriktir",
        "Sayı arttıkça s orbitalinde küresel simetri, p orbitalinde iki ayrı lob belirir. Görüntü bir kesitin şematik örneklemidir.",
      ],
      [
        "Düğümü bul",
        "p orbitalinde lobları ayıran düzlemde olasılık yoğunluğu sıfırdır. Düğüm noktacıklar arasındaki rastgele boşluktan farklıdır.",
      ],
    ],
    (p, t) => {
      const dots = orbitalSamples[p.choice];
      const count = 55 + Math.floor(1345 * t);
      for (let i = 0; i < count; i++) {
        const [x, y] = dots[i];
        p.dot(400 + x, 192 + y, 1.8, p.choice ? (x < 0 ? sky : sea) : sky);
      }
      p.dot(400, 192, 4, sun);
      if (p.choice) p.dash(400, 42, 400, 342, faint);
      p.text(400, 357, p.choice ? "2p • düğüm düzleminin kesiti" : "1s • açısal simetri", 22);
    },
    {
      label: "Orbital",
      options: ["1s", "2p"],
      results: [
        "Noktalar çekirdeğin çevresinde bütün yönlere yayılan bir bulut oluşturur. Kesitte tercih edilen bir doğrultu görülmez.",
        "Noktalar iki ayrı lobda yoğunlaşır. Loblar arasında düğüm düzleminin boş kalan kesiti belirir.",
      ],
    },
  );
  add(
    "cozeltiler-ve-koligatif-ozellikler",
    "Sudaki dört grup",
    "İki kapta da 1 kg suya 0,05 mol madde katıyoruz. Her grup bu miktarın dörtte birini temsil ediyor. Tuzun iyonlarını üzerlerindeki yüklerden tanıyabilirsin.",
    [
      ["Başlangıçları eşleştir", "Solda dört şeker molekülü, sağda dört NaCl formül birimi çizdik. Simgeler eşit mol miktarlarını temsil ediyor. Çizimde su moleküllerini göstermiyoruz."],
      ["İyonların izini sür", "Şeker molekülleri bütün kalıyor. NaCl’nin her formül biriminden bir artı ve bir eksi yüklü iyon ayrılıyor. Sağdaki işaretleri tek tek say."],
      ["Donma noktasını oku", "Aynı miktar suda sağda iki kat tanecik var. Seyreltik ideal modelde donma noktasındaki düşüş de iki katına çıktı."],
    ],
    (p, t) => {
      const i = p.choice ? 3 : 2;
      const spread = smooth(phase(t, .28, .64));
      const cool = smooth(phase(t, .67, .93));
      for (const side of [0, 1]) {
        const x = 24 + side * 388, mid = x + 182, factor = side ? i : 1;
        const ink = side ? sun : sea;
        p.text(mid, 34, side ? "4 × " + (i === 2 ? "NaCl" : "MgCl₂") : "4 × şeker", 31, ink);
        p.tank(x + 1, 60, 362, 218, .95);
        for (const k of seq(4)) {
          const sign = k % 2 ? -1 : 1;
          const a = x + 96 + (k % 2) * 172 + 5 * wave(t + k * .25);
          const b = 123 + 98 * Math.floor(k / 2) + sign * 4 * wave(t);
          if (side) {
            const ion = (X, Y, label, color) => {
              p.dot(X, Y, 19, deep, color, 3);
              p.text(X, Y, label, label.length === 2 ? 21 : 27, color);
            };
            const distance = 21 + spread * 30;
            ion(a - sign * distance, b - 12 * spread, i === 2 ? "+" : "2+", sun);
            ion(a + sign * distance, b + 12 * spread - (i === 3 ? 22 : 0), "−", red);
            if (i === 3) ion(a + sign * distance * (1 - spread), b + 22 + 7 * spread, "−", red);
          } else {
            const ring = seq(7).map(j => [a + 24 * Math.cos(j * tau / 6 + .3 * wave(t)), b + 24 * Math.sin(j * tau / 6 + .3 * wave(t))]);
            p.path(ring, sea, 4, deep);
            p.dot(a, b, 8, sea);
          }
        }
        p.text(mid, 306, !side ? "4 molekül" : spread < 1 ? "İyonları say" : "4 × " + i + " = " + 4 * i + " iyon", 29, ink);
        const start = x + 15, end = start + 50 * factor * cool;
        p.line(start, 359, start + 150, 359, dim, 13);
        p.line(start, 359, end, 359, ink, 12);
        for (const tick of seq(4)) p.line(start + 50 * tick, 346, start + 50 * tick, 372, white, 2);
        p.dot(end, 359, 10, ink, white);
        p.text(x + 266, 359, t < .67 ? "Saf su 0 °C" : "−" + fmt(.093 * factor * cool, 3) + " °C", 27, white);
      }
    },
    {
      label: "Tuzun iyon oranı",
      options: ["1:1 tuz", "1:2 tuz"],
      results: [
        "Dört şeker molekülüne karşı sekiz iyon saydın. Bu modelde şekerli su −0,093 °C’de, NaCl çözeltisi −0,186 °C’de donmaya başlar.",
        "Dört Mg²⁺ ve sekiz Cl⁻ toplam on iki iyon eder. İdeal modelde donma noktası −0,279 °C’ye iner. Şekerli suda düşüş bunun üçte biridir.",
      ],
      captions: [null, [
        "Sol kapta aynı miktarda şeker var. Sağda aynı mol sayısında MgCl₂ kullanıyoruz. Her birimdeki iki eksi yükü hangi iyon dengeliyor?",
        "Bir Mg²⁺ ile iki Cl⁻ birbirinden uzaklaşıyor. Mg²⁺ üzerinde iki artı yük taşısa da tek iyondur. Dört grubun hepsini say.",
        "Sağda on iki iyon, solda dört molekül saydın. Alttaki cetvellerde her bölme donma noktasında 0,093 °C düşüş gösteriyor.",
      ]],
    },
  );
  add(
    "denklem-denklestirme",
    "İki oksijen atomu, iki ayrı iz",
    "O₂’deki iki atomu izlerken her birinin yanına kaç H gittiğini say. Çizgiler bir sayım şemasıdır. Gerçek tepkimenin basamaklarını göstermiyor.",
    [
      ["Soldan başla", "İki beyaz çiftin her biri bir H₂ molekülü. Ortadaki tek O₂ molekülünde ise iki O atomu var."],
      ["Bir suyu tamamla", "Üstteki O, bir H₂’nin iki H atomuyla eşleşiyor. Alt sıradaki O için geriye hangi atomlar kalıyor?"],
      ["Yeniden say", "Sağdaki iki su molekülünün her birinde iki H ve bir O bul. Dört H ile iki O, üç molekülden iki moleküle dağıldı."],
    ],
    (p, t) => {
      const u = smooth(phase(t, .06, .44)), v = smooth(phase(t, .56, .94));
      const ball = (x, y, label) => {
        const o = label === "O", r = o ? 32 : 25;
        const g = p.c.createRadialGradient(x - 8, y - 12, 1, x, y, r);
        g.addColorStop(0, o ? "#ffdaba" : "#ffffff");
        g.addColorStop(.7, o ? red : white);
        g.addColorStop(1, o ? "#c35a5d" : "#a7c6db");
        p.dot(x, y, r, g);
        p.text(x, y, label, o ? 34 : 29, deep);
      };
      p.text(215, 33, p.choice ? "3 H₂ + O₂" : "2 H₂ + O₂", 34);
      p.arrow(360, 33, 445, 33, sky, 4, 16);
      p.text(608, 33, t < .44 ? "?" : t < .94 ? "H₂O + …" : p.choice ? "2 H₂O + H₂" : "2 H₂O", 34, sea);
      p.box(25, 66, 750, 268, "#142f42", dim, 18);
      p.dash(400, 80, 400, 320, faint);
      if (t < .08) {
        for (const dx of [-6, 6]) p.line(290 + dx, 162, 290 + dx, 238, red, 4);
      }
      for (const side of [-1, 1]) {
        const k = side === -1 ? u : v, y = 200 + 85 * side;
        const ox = mix(290, 604, k), oy = mix(200 + 38 * side, 200 + 48 * side, k);
        const hx = mix(116, 604, k), hy = y + side * (6 * k + 12 * Math.sin(Math.PI * k));
        const gap = mix(31, 50, k);
        p.dash(290, 200 + 38 * side, 604, 200 + 48 * side, "#aa786e");
        p.dash(116, y, 604, y + 6 * side, "#7292a8");
        if (k < .1) p.line(hx - gap, hy, hx + gap, hy, white, 6);
        if (k > .93) {
          for (const sign of [-1, 1]) p.line(ox, oy, hx + sign * gap, hy, sea, 7);
        }
        ball(ox, oy, "O");
        for (const sign of [-1, 1]) ball(hx + sign * gap, hy, "H");
      }
      if (p.choice) {
        if (t > .44) p.box(45, 164, 142, 72, "#514634", sun, 28);
        p.line(85, 200, 147, 200, white, 6);
        ball(85, 200, "H");
        ball(147, 200, "H");
      }
      const h = p.choice ? 6 : 4;
      p.text(400, 369, v === 1 && p.choice ? "Suda 4 H, 2 O   ·   Artan 2 H" :
        "Toplam  " + h + " H  ve  2 O", 31, sun);
    },
    {
      label: "Başlangıçtaki hidrojen",
      options: ["2 H₂", "3 H₂"],
      results: [
        "İki H₂ ile bir O₂ tüketildi. İki H₂O oluştu. İki tarafta da dört H ve iki O var.",
        "İki H₂O oluştu ve ortadaki H₂ arttı. Kapta altı H var. Dördü suda, ikisi hâlâ H₂ molekülünde.",
      ],
      captions: [null, [
        "Beyaz çiftlerden biri ortada, diğerleri üstte ve altta. Altı H atomunun hepsi suya katılabilir mi?",
        "İlk suyu saydıktan sonra iki H₂ kaldı. Bir O daha var. Bu O ile eşleşen çifti bul ve diğer çifti gözden kaçırma.",
        "Çerçevedeki H₂ hiç yer değiştirmedi. Başlangıç ve son listesinden aynı H₂’yi çıkarınca hangi katsayılar kalır?",
      ]],
    },
  );
  add(
    "elektrokimya",
    "Bir pilde iki yol",
    "Çinko ve bakır levhalar arasındaki anahtarı dene. Üstteki telde işaretli iki elektronu, alttaki köprüde iki tür iyonu izle.",
    [
      [
        "Anahtara bak",
        "Anahtar telin iki ucunu birleştiriyor. Soldaki çinko levhadan bir atom iki elektron vererek çözeltiye Zn²⁺ olarak geçiyor.",
      ],
      [
        "Yolları ayır",
        "Sarı elektronlar dış devrede bakıra doğru ilerliyor. Tuz köprüsündeki eksi yüklü iyonlar sola, artı yüklüler sağa yöneliyor.",
      ],
      [
        "Levhaları karşılaştır",
        "Bakır iyonu iki elektron alıp levhaya katılıyor. Bir çinko atomu çözünürken bir bakır atomu birikiyor. Köprüdeki iyonlar iki kaptaki yükü dengeliyor.",
      ],
    ],
    (p, t) => {
      const open = !!p.choice, u = open ? 0 : smooth(phase(t, .09, .93));
      const travel = smooth(phase(u, .05, .95));
      p.tank(39, 158, 289, 157, .82);
      p.tank(472, 158, 289, 157, .82);
      p.path([[93, 138], [93, 63], [343, 63]], sun, 5);
      p.path([[457, 63], [707, 63], [707, 138]], sun, 5);
      p.line(343, 63, 457, open ? 19 : 63, sun, 7);
      for (const x of [343, 457]) p.dot(x, 63, 9, sun, deep, 2);
      p.text(400, 108, open ? "Açık devre" : "2 e⁻  →", 32, sun);
      for (const [x, metal, color] of [[93, "Zn", faint], [707, "Cu", red]]) {
        p.box(x - 22, 128, 44, 165, color, white, 6);
        p.line(x - 15, 139, x - 15, 278, "#ffffff70", 4);
        p.text(x, 164, metal, 26, deep);
      }
      const bridge = [[278, 239], [278, 153], [522, 153], [522, 239]];
      p.path(bridge, faint, 48);
      p.path(bridge, deep, 40);
      for (const sign of [-1, 1]) {
        const X = 400 + sign * mix(36, 122, phase(travel, 0, .5));
        const Y = mix(153, 246, phase(travel, .5, 1));
        const color = sign < 0 ? pink : sea;
        p.dot(X, Y, 17, color);
        p.text(X, Y, sign < 0 ? "−" : "+", 30, deep);
      }
      const loss = smooth(phase(u, 0, .35)), gain = smooth(phase(u, .65, 1));
      for (const [x, ion, color] of [[137 + loss * 49, loss > .25, faint], [614 + gain * 49, gain < .75, red]]) {
        p.dot(x, 249 + (open ? wave(t * 2) * 4 : 0), 22, ion ? deep : color, color, 4);
        if (ion) p.text(x, 249 + (open ? wave(t * 2) * 4 : 0), "2+", 26, white);
      }
      for (const i of seq(2)) {
        const x = mix(131 + 45 * i, 624 + 45 * i, u);
        p.glow(x, 63, 18, sun);
        p.text(x, 62, "−", 23, deep);
      }
      p.text(184, 354, open ? "Çinko sabit" : "Çinko çözünür", 30, white);
      p.text(616, 354, open ? "Bakır sabit" : "Bakır birikir", 30, red);
    },
    {
      label: "Dış devredeki anahtar",
      options: ["Kapalı", "Açık"],
      results: [
        "Telde elektronlar, tuz köprüsünde iyonlar yük taşıdı. Çinko levha kütle kaybetti, bakır levha kütle kazandı.",
        "Pil uçlarında gerilim kaldığı hâlde sürekli akım yok. İki levhada da net kütle değişimi görülmedi.",
      ],
      captions: [
        null,
        [
          "İki kap arasında tuz köprüsü hâlâ var. Yukarıdaki anahtar telin uçlarını ayırmış durumda.",
          "Sarı işaretler karşıya geçmiyor. Çözeltideki iyonların ısıl hareketi sürse de köprüde akımı sürdürecek net iyon akışı yok.",
          "Bakır iyonu çözeltide kaldı. İki levhanın da kütlesi sabit. Pilin uçlarında yine de bir gerilim ölçebilirsin.",
        ],
      ],
    },
  );
  add(
    "faz-diyagramlari-ve-hal-degisimleri",
    "Katı ile sıvının sınırında",
    "Isı aktarımının yönünü seç. Sarı sınır her iki çizimde de sağa ilerliyor. Farkı görmek için geride kalan taneciklerin kendi yerlerinden ne kadar uzaklaştığına bak.",
    [
      [
        "Kafesi tanı",
        "Düzenli sıralardaki noktalar denge yerlerinin çevresinde titreşir. Aynı basınçta saf maddenin erime noktasına ulaşıldı.",
      ],
      [
        "Sınırı ilerlet",
        "Sarı sınırın gerisinde tanecikler düzenli konumlarını kaybeder. Katı ve sıvı birlikte bulunur.",
      ],
      [
        "Platoyu açıkla",
        "Erime sürerken eklenen enerji faz değişimine gider. İdeal dengede sıcaklık sabit kalabilir.",
      ],
    ],
    (p, t) => {
      p.tank(77, 65, 645, 214, 0);
      const front = 83 + 633 * t;
      const left = p.choice ? "Katı" : "Sıvı", right = p.choice ? "Sıvı" : "Katı";
      p.text(400, 36, "Sınırın gerisinde " + left.toLocaleLowerCase("tr") + " · önünde " + right.toLocaleLowerCase("tr"), 23);
      p.box(78, 82, front - 78, 193, p.choice ? "#6de1d413" : "#8dbeff19", null, 0);
      p.box(front, 82, 643 - front, 193, p.choice ? "#8dbeff19" : "#6de1d413", null, 0);
      // Ortadaki iki komşu yalnız sıvıdayken yer değiştirebilir.
      // Donma sırasında aynı yolu ters yönde izleyip örgüye yerleşirler.
      const exchange = u => {
        const v = p.choice ? 1 - u : u;
        const angle = Math.PI * smooth(phase(v, .55, .96));
        const amplitude = 3 + 3 * phase(v, .5, .65);
        return [21 * Math.sin(angle) + amplitude * Math.sin(48 * v),
          -21 * Math.cos(angle) + amplitude * Math.cos(39 * v)];
      };
      const marked = u => {
        const [dx, dy] = exchange(u);
        return [389 + dx, 177 + dy];
      };
      for (const j of seq(4))
        for (const i of seq(13)) {
          let x = 113 + i * 46,
            y = 114 + j * 42;
          const advance = phase(front, x - 29, x + 25);
          const a = p.choice ? 1 - advance : advance;
          if (i === 6 && (j === 1 || j === 2)) {
            const [dx, dy] = exchange(t);
            if (j === 1) {
              p.trace(marked, 0, t, "#ffffffab", 2, 84);
              p.dot(...marked(t), 14, null, white, 2.5);
            }
            p.dot(x + (j === 1 ? dx : -dx), 177 + (j === 1 ? dy : -dy), 9, a > .5 ? sky : sea);
            continue;
          }
          x += (3 + (Math.abs(i-6) < 2 ? 3 : 10) * a) * Math.sin(t * 24 + i * 2.24 + j * 1.7);
          y += (3 + 8 * a) * Math.cos(t * 27 + i * 3.16 + j * 1.1);
          p.dot(x, y, 9, a > 0.5 ? sky : sea);
        }
      p.dash(front, 72, front, 274, sun);
      const liquid = p.choice ? 1-t : t;
      p.box(83, 300, 633, 10, sea);
      if (liquid > 0) p.box(p.choice ? front : 83, 300, 633 * liquid, 10, sky);
      p.text(82, 344, p.choice ? "Isı çıkıyor" : "Isı giriyor", 22, sun, "left");
      p.text(400, 344, "Sıcaklık sabit", 23);
      p.text(717, 344, "Sıvı  %" + Math.round(liquid * 100), 22, sky, "right");
    },
    {
      label: "Isı aktarımının yönü",
      options: ["Sisteme ısı ver", "Sistemden ısı çek"],
      results: [
        "Sıcaklık aynı kaldı. İşaretli tanecik erimeden önce yerinde titreşirken eridikten sonra komşusuyla yer değiştirebildi.",
        "Sınırın gerisinde hareket daralır ve tanecikler örgü noktalarına toplanır. Donarken çevreye ısı verilir.",
      ],
      captions: [
        null,
        [
          "Başlangıçta hareketli sıvı tanecikleri kabı doldurur.",
          "Isı çekildiğinde sarı sınırın arkasındaki tanecikler düzenli konumlar çevresinde titreşir.",
          "Sınırın gerisinde hareket daralır ve tanecikler örgü noktalarına toplanır. Donarken çevreye ısı verilir.",
        ],
      ],
    },
  );
  add(
    "kimyasal-denge-ve-gibbs-enerjisi",
    "Bir karışımın iki sayımı",
    "Aynı kaptaki tanecikleri biçimlerine göre ayırarak gösteriyoruz. Beyaz halkalar kimliğini izlediğin tanecikleri belirtiyor.",
    [
      ["İlk sayımı yap", "Solda dört A, sağda sekiz B var. Halkalı A üst yolu, halkalı B alt yolu izleyecek. Başlangıçta B sayısı A’nın kaç katı?"],
      ["Yolun ortasını izle", "Ortadaki çizgiyi geçen tanecik biçim değiştirir. Önce üstteki A, biraz sonra alttaki B değişecek. İki sayım arasındaki kısa süreye bak."],
      ["Geçişleri topla", "Bir A, B’ye dönüşürken bir B de A’ya dönüştü. Kimlerin yer değiştirdiğini halkalardan bul. Son sayım ilk sayımla neden aynı?"],
    ],
    (p, t) => {
      const n = p.choice + 1;
      const forward = smooth(phase(t, .22, .62));
      const reverse = smooth(phase(t, .38, .78));
      const ab = forward >= .5 ? n : 0, ba = reverse >= .5 ? n : 0;
      const mark = (x, y, isB, tracked = false) => {
        const col = isB ? red : sea;
        if (tracked) p.dot(x, y, 26, deep, white, 3);
        if (isB) p.box(x - 16, y - 16, 32, 32, col, null, 7);
        else p.dot(x, y, 18, col);
      };
      for (const [x, color, title] of [[32, sea, (4 - ab + ba) + " A"], [536, red, (8 + ab - ba) + " B"]]) {
        p.box(x, 72, 232, 236, deep, color, 25);
        p.text(x + 116, 36, title, 36, color);
      }
      p.text(400, 37, "A ⇌ B", 34);
      p.dash(400, 77, 400, 305, faint);
      for (const j of seq(4)) {
        mark(690, 103 + j * 58, true);
        if (j >= n) {
          mark(110, 103 + j * 58, false);
          if (j < 4 - n) mark(590, 103 + j * 58, true);
        }
      }
      // İki farklı anda biçim değiştir. Toplam sayı her karede on iki.
      for (const i of seq(n)) {
        const upper = s => [mix(210, 590, s), 103 + 58 * i - 16 * Math.sin(s * Math.PI)];
        const lower = s => [mix(590, 210, s), 277 - 58 * i + 16 * Math.sin(s * Math.PI)];
        p.trace(upper, 0, 1, dim, 3);
        p.trace(lower, 0, 1, dim, 3);
        p.trace(upper, 0, forward, sea, 4);
        p.trace(lower, 0, reverse, red, 4);
        mark(...upper(forward), !!ab, true);
        mark(...lower(reverse), !ba, true);
      }
      p.text(400, 190, "⇌", 46, white);
      p.text(147, 355, "A → B   " + ab, 31, sea);
      p.text(653, 355, "B → A   " + ba, 31, red);
      p.text(400, 355, "B farkı  " + (ab > ba ? "+" : "") + (ab - ba), 29, sun);
    },
    {
      label: "Bir zaman aralığındaki karşılıklı geçişler",
      options: ["Birer geçiş", "İkişer geçiş"],
      results: [
        "B bir tanecik kazandı, bir tanecik kaybetti. Başta da sonda da dört A ve sekiz B var.",
        "Dört tanecik biçim değiştirdi. İki ileri ve iki geri dönüşüm sonunda B’nin net kazancı sıfır. B sayısı yine A’nın iki katı.",
      ],
      captions: [null, [
        "Dört A ve sekiz B arasından bu kez her iki tarafta ikişer taneciği işaretledik. Dördü de biçim değiştirirse son sayım ne olur?",
        "Üstteki iki daire kareye dönüşürken alttaki iki kare hâlâ B biçiminde. Alttakiler çizgiyi geçince B sayısını yeniden oku.",
        "İki A ve iki B biçim değiştirdi. Sonuç yine dört A ve sekiz B. Dengede uzun sürede ortalama hızlar eşitlenir. Tekil olayların aynı anda gerçekleşmesi gerekmez.",
      ]],
    },
  );
  add(
    "kimyasal-kinetik",
    "İki yolun enerji engeli",
    "Yatay eksen tepkimenin aşamalarını gösteriyor. Mavi yol katalizsiz, yeşil yol katalizli. Düşey uzaklıkları aynı ölçekten oku.",
    [
      ["Başlangıcı işaretle", "A, sıfır çizgisinin 20 kJ/mol üzerinde. Sarı çizgi cetvelin başlangıcını gösteriyor. İki yolun da buradan çıktığına dikkat et."],
      ["Tepeleri ölç", "Yolun ortasında işaretler kısa bir süre bekler. Sarı çizgiden tepelere çıkan okları sağdaki iki cetvelle karşılaştır. Tepelerin düzeyleri 100 ve 60 kJ/mol."],
      ["Uçları karşılaştır", "İşaretler B’ye inerken cetvellerde en büyük çıkış kayıtlı kalıyor. Son düzey 0 kJ/mol. Katalizör hangi mesafeyi değiştirdi?"],
    ],
    (p, t) => {
      const back = p.choice, base = back ? 0 : 20;
      const travel = (smooth(phase(t, .08, .43)) + smooth(phase(t, .57, .92))) / 2;
      const u = back ? 1 - travel : travel;
      const x = v => 91 + 392 * v, y = h => 310 - 2.3 * h;
      const level = (v, peak) => v < .5 ? mix(20, peak, smooth(2 * v)) : mix(peak, 0, smooth(2 * v - 1));
      p.text(78, 32, "kJ/mol", 26, faint);
      p.text(303, 32, back ? "B → A" : "A → B", 32, sun);
      p.line(75, 68, 75, 316, faint);
      for (const h of [0, 20, 60, 100]) {
        p.text(59, y(h), h, 28, h === base ? sun : white, "right");
        p.dash(76, y(h), 505, y(h), h === base ? sun : dim);
      }
      p.text(92, 349, "A", 30);
      p.text(484, 349, "B", 30);
      p.arrow(x(back ? .88 : .12), 344, x(back ? .12 : .88), 344, sun, 4);
      p.text(285, 377, travel === 1 ? (back ? "Fark +20 kJ/mol" : "Fark −20 kJ/mol") : "Tepkime yönü", 26, sun);
      p.box(523, 16, 260, 367, deep, dim, 20);
      p.text(653, 48, "Engel (kJ/mol)", 28);
      for (const [h, col, title, center] of [[100, sky, "Katalizsiz", 142], [60, sea, "Katalizli", 293]]) {
        const point = v => [x(v), y(level(v, h))];
        const gain = Math.round((h - base) * smooth(Math.min(1, 2 * travel)));
        p.trace(point, 0, 1, col + "66", 6);
        p.trace(point, back ? 1 : 0, u, col, 6);
        const pos = h === 100 ? 258 : 316;
        p.arrow(pos, y(base), pos, y(base + gain), col, 4, 14);
        p.glow(...point(u), 17, col);
        p.dot(...point(u), 10, col, white, 3);
        p.text(653, center - 43, title, 28, col);
        p.box(552, center - 8, 202, 17, dim, null, 9);
        if (gain) p.box(552, center - 8, gain * 2.02, 17, col, null, 9);
        p.text(653, center + 47, travel < .5 ? "+" + gain : h + " − " + base + " = " + gain, 29);
      }
    },
    {
      label: "Tepkimenin yönü",
      options: ["İleri", "Geri"],
      results: [
        "A’dan B’ye engeller 80 ve 40 kJ/mol. İki yol da başladığı düzeyin 20 kJ/mol altında biter.",
        "B’den A’ya engeller 100 ve 60 kJ/mol. Her iki yol da başladığı düzeyin 20 kJ/mol üstünde biter.",
      ],
      captions: [null, [
        "B’den çıkarken sarı çizgi sıfırdan geçiyor. Tepeler yerinde kaldı. İleri yöndeki ölçüme göre her okun boyu nasıl değişecek?",
        "İki işaret tepeye vardığında çıkışın tamamını sağdaki cetvellerden oku. Sıfırdan ölçünce neden tepe düzeyiyle engel aynı sayıyı veriyor?",
        "İki yol da A’ya geliyor. B’ye göre 20 kJ/mol yukarıdasın. Tepeleri alçaltmak bu farkı değiştirir mi?",
      ]],
    },
  );
  add(
    "kristal-yapilar",
    "Bir atomun hücredeki payı",
    "Sol tarafta komşu küpler birlikte dönüyor. Sağdaki sekiz dilim tek bir atomu temsil ediyor. Seçilen hücrenin bu atomdan aldığı payı sarı dilimlerden oku.",
    [
      [
        "Bir örgü noktası seç",
        "Sarı küre basit kübik bir örgünün düğümünde. Çizgiler bu düğümün çevresindeki birim hücreleri gösterir.",
      ],
      [
        "Komşuları döndür",
        "Bakış yönü değişince düğümün önünde, arkasında, üstünde ve altında sekiz hücre bulunduğu seçilir.",
      ],
      [
        "Hücre başına say",
        "Bir köşe sekiz hücre arasında paylaşılır. Bir küpte sekiz köşe olduğu için basit kübik yapıda hücre başına bir örgü noktası düşer.",
      ],
    ],
    (p, t) => {
      const a = 0.25 + 1.2 * t,
        project = (x, y, z) => [
          263 + 100 * (x * Math.cos(a) - z * Math.sin(a)),
          181 + 67 * y + 36 * (x * Math.sin(a) + z * Math.cos(a)),
        ];
      for (const i of [-1, 0, 1])
        for (const j of [-1, 0, 1]) {
          p.line(...project(-1, i, j), ...project(1, i, j), sky, 2);
          p.line(...project(i, -1, j), ...project(i, 1, j), dim, 2);
          p.line(...project(i, j, -1), ...project(i, j, 1), sea, 2);
        }
      p.text(602, 79, "Bir hücrenin payı", 20, white);
      const shares = p.choice ? 8 : 1;
      for (const i of seq(8)) {
        const angle = i * tau / 8 - tau / 4;
        const k = Math.min(1, phase(t, 0.13, 0.89) * shares - i);
        p.arc(602, 177, 55, angle + 0.045, angle + tau / 8 - 0.045, dim, 19);
        if (k > 0) p.arc(602, 177, 55, angle + 0.045, angle + 0.045 + k * (tau / 8 - 0.09), sun, 19);
      }
      if (t >= 0.89) p.text(602, 177, shares + "/8", 22, sun);
      if (p.choice) {
        for (const i of [0, 1])
          for (const j of [0, 1]) {
            p.line(...project(0, i, j), ...project(1, i, j), sun, 2);
            p.line(...project(i, 0, j), ...project(i, 1, j), sun, 2);
            p.line(...project(i, j, 0), ...project(i, j, 1), sun, 2);
          }
        p.glow(...project(0.5, 0.5, 0.5), 17, sun);
      } else p.glow(...project(0, 0, 0), 17, sun);
      p.text(400, 348, t < 0.89 ? "Hangi atomlar ortak?" : p.choice ? "1 merkez + 8 × ⅛ = 2" : "8 köşe × ⅛ pay = 1", 24);
    },
    {
      label: "Vurgulanan örgü konumu",
      options: ["Sekiz hücrenin ortak köşesi", "Hücrenin gövde merkezi"],
      results: [
        "Sekiz komşu hücre aynı köşeyi paylaşır. Bir hücrenin sekiz köşe payı toplam bir örgü noktası eder.",
        "Sarı çerçevenin gövde merkezindeki atom bütünüyle o hücreye aittir. Köşe paylarıyla birlikte hacim merkezli küpte toplam iki atom bulunur.",
      ],
      captions: [
        null,
        [
          "Sarı kenarlar tek bir birim hücreyi seçer. Ortadaki atomu çevresindeki sekiz köşeden ayır.",
          "Hücre dönerken sarı atom daima seçili küpün içinde kalır.",
          "Sarı çerçevenin gövde merkezindeki atom bütünüyle o hücreye aittir. Köşe paylarıyla birlikte hacim merkezli küpte toplam iki atom bulunur.",
        ],
      ],
    },
  );
  add(
    "kromatografi-ve-ayirma-yontemleri",
    "Bir lekenin ortasını nereden ölçersin?",
    "Kâğıttaki tek nokta üç boyadan oluşuyor. Lekenin en koyu yerini bul. Başlangıç çizgisinden oraya kadar olan yolu, aynı sürede çözücünün aldığı yola böl. Bu orana Rf diyoruz.",
    [
      ["Başlangıcı bul", "Cetvelin sıfırı, karışımın bırakıldığı çizgide. Açık renkli bölgenin üst kenarı çözücü cephesi. Çözücü A ile hangi iz öne geçiyor?"],
      ["Oran kur", "Sarı lekenin ortasına kadar uzanan okla mavi cetveli karşılaştır. Cephe 50 mm’ye gelince sarı iz kaç milimetre yol almış olacak?"],
      ["En yakın çifti seç", "Cephe 100 mm ilerleyince her lekenin yolunu doğrudan yüzde olarak okuyabilirsin. İlk iki lekenin merkezleri arasındaki açıklığı üçüncüyle karşılaştır."],
    ],
    (p, t) => {
      const f = p.choice ? [.40, .47, .82] : [.23, .48, .75];
      const mm = 100 * t, y = v => 314 - 2.4 * v;
      const tone = ["#9850bf", "#c4423b", "#c48609"];
      p.box(83, 32, 251, 315, "#c4bca7", null, 5);
      p.box(83, y(mm), 251, 347 - y(mm), "#f1e8cf", null, 3);
      for (let j = 0; j < 180; j++) {
        const X = 87 + (j * 61 % 237), Y = 39 + (j * 47 % 298);
        p.line(X, Y, X + 5, Y - 2, "#76685c1e", 1.6);
      }
      p.line(83, y(mm), 334, y(mm), "#14607f", 4);
      p.dash(85, y(0), 332, y(0), stone);
      p.text(51, 33, "mm", 19, faint);
      for (let i = 0; i <= 100; i += 5) {
        p.line(i % 25 ? 72 : 63, y(i), 83, y(i), sky, 2);
        if (!(i % 25)) p.text(55, y(i), i, 20, faint, "right");
      }
      p.arrow(109, 314, 109, y(mm), "#14607f", 3, 9);
      p.arrow(303, 314, 303, y(mm * f[2]), tone[2], 3, 9);
      // Birbirine yaklaşan lekelerin genişliğiyle merkez aralığını ayır.
      const lo = y(mm * f[0]), hi = y(mm * f[1]);
      p.path([[169, lo], [151, lo], [151, hi], [169, hi]], "#41345b", 3);
      p.text(208, 373, "Başlangıç çizgisi  ·  0 mm", 20, faint);
      p.text(550, 40, "Cephe   " + fmt(mm) + " mm", 24, sky);
      const colors = ["#dcabff", red, sun];
      for (let j = 2; j >= 0; j--) {
        const h = y(mm * f[j]), width = 18 + 13 * t, height = 7 + 6 * t;
        for (let layer = 5; layer > 0; layer--) {
          const s = layer / 5;
          p.ellipse(205, h, width * s, height * s, tone[j] + (layer === 5 ? "42" : "78"));
        }
        p.dot(205, h, 3.5, "#282423");
        p.box(243, h - 1.5, 28, 3, tone[j], null, 0);
        const row = 100 + (2 - j) * 66;
        p.path([[334, h], [362, h], [414, row], [433, row]], colors[j], 2);
        p.dot(437, row, 5, colors[j]);
        p.text(456, row, ["Mor", "Kırmızı", "Sarı"][j], 21, colors[j], "left");
        p.text(647, row, fmt(mm * f[j], 2) + " mm", 21, white, "right");
        p.text(780, row, t ? "Rf " + fmt(f[j], 2) : "—", 21, colors[j], "right");
      }
      p.box(402, 281, 373, 95, deep, dim, 15);
      p.text(588, 307, "Mor ile kırmızı arasındaki fark", 20, faint);
      p.text(588, 349, fmt(mm * (f[1] - f[0]), 2) + " mm", 29);
    },
    {
      label: "Hareketli fazın bileşimi",
      options: ["Çözücü A", "Çözücü B"],
      results: [
        "Mor, kırmızı ve sarı izler sırasıyla 23, 48 ve 75 mm ilerledi. İlk iki merkez arasındaki fark 25 mm, son ikisi arasındaki fark 27 mm.",
        "Mor, kırmızı ve sarı izler sırasıyla 40, 47 ve 82 mm ilerledi. Mor ve kırmızı merkezlerin arasında yalnızca 7 mm kaldı.",
      ],
      captions: [null, [
        "Çözücü B ile de karışım aynı çizgide başlıyor. Mor ve kırmızı lekeler aynı mı, yoksa ortalarındaki siyah noktalar iki ayrı yerde mi?",
        "Sarı lekeyi izlerken cetvelin sıfırını başlangıç çizgisinde tut. Çözücü 50 mm’ye vardığında mor ve kırmızının merkezleri arasında ne kadar yer var?",
        "Sarı leke diğerlerinden uzaklaştı. Peki morla kırmızıyı ayırt etmek de kolaylaştı mı? Merkezlerinin aralığını ve lekelerin genişliğini birlikte değerlendir.",
      ]],
    },
  );
  add(
    "mol-ve-stokiyometri",
    "Beşinci B için yer var mı?",
    "Bir sütunda iki A ile bir B birleşince bir A₂B oluşuyor. Alttaki iki kalan sayısı henüz birleşmemiş tanecikleri gösteriyor.",
    [
      ["Çiftleri say", "Her turkuaz A çiftinin altında bir sarı B var. Beşinci sütunun üstünde ne eksik?"],
      ["İki sütunu karşılaştır", "Çerçeve kapanınca o sütundaki iki A ve bir B artık ürünün içinde. İki ürün tamamlandığında geriye kaç A çifti kalıyor?"],
      ["Son B’yi izle", "Son çerçeve de kapandığında sağdaki B’ye bak. Onu da ürüne katmak için kaç A eklemen gerekirdi?"],
    ],
    (p, t) => {
      const count = p.choice ? 4 : 5;
      const stages = seq(4).map(i => smooth(phase(t, .09 + .22 * i, .27 + .22 * i)));
      const done = stages.filter(v => v === 1).length;
      p.text(400, 34, "2 A  +  B  →  A₂B", 36);
      p.box(28, 68, 744, 246, "#132f41", dim, 20);
      for (const i of seq(5)) {
        const x = 110 + 145 * i;
        const v = stages[i] || 0;
        if (i) p.dash(x - 72, 86, x - 72, 295, "#496277");
        if (v === 1) p.box(x - 64, 133, 128, 128, "#14474f", sea, 22);
        for (const side of [-1, 1]) {
          const X = x + 32 * side;
          p.dot(X, 116, 26, null, "#547083", 2);
          if (i === 4) continue;
          const Y = mix(116, 177, v);
          if (v > .65) p.line(X, Y, x, mix(260, 221, v), white, 5);
          p.dot(X, Y, 25, sea);
          p.text(X, Y, "A", 30, deep);
        }
        p.dot(x, 260, 29, null, "#547083", 2);
        if (i < count) {
          const y = mix(260, 221, v);
          if (i === 4 && done === 4) p.ellipse(x, y, 44, 44, null, sun, 4);
          p.dot(x, y, 28, sun);
          p.text(x, y, "B", 32, deep);
        }
      }
      p.text(194, 356, "Kalan A  " + (8 - 2 * done), 30, sea);
      p.text(404, 356, "Kalan B  " + (count - done), 30, sun);
      p.text(618, 356, "Ürün  " + done, 32);
    },
    {
      label: "Başlangıçtaki B miktarı",
      options: ["5 B", "4 B"],
      results: [
        "Dört A₂B oluştu. Sekiz A’nın tamamı ürünlerde. Beşinci B için iki A daha gerekirdi.",
        "Dört A₂B oluştu. Sekiz A ile dört B tam gereken oranda birleşti. Boşta tanecik kalmadı.",
      ],
      captions: [null, [
        "Dört sütunda da birer A çiftiyle birer B var. En sağdaki sütun boş. Beşinci B’yi çıkarmak kaç çifti etkiledi?",
        "İki ürünün çerçevesi kapanınca geride dört A ve iki B kalır. İki yeni çerçeve daha kapanabilir mi?",
        "Son çerçeveyi izle. İki sayaç da sıfıra indiğinde ürün sayısını beş B ile elde ettiğin sayıyla karşılaştır.",
      ]],
    },
  );
  add(
    "molekul-sekli",
    "İki bağ, iki ok. Toplamları nereye bakıyor?",
    "Sarı yayı bir bağdan ötekine kadar tara. Sağda iki eş uzunlukta ok, elektronların hangi yana daha güçlü çekildiğini gösteriyor. Okları yönlerini bozmadan uç uca taşıyınca başlangıca dönecek misin?",
    [
      ["Merkezi seç", "CO₂’de açının köşesi karbon. Oksijenle kurulan her çift bağ, karbon çevresinde tek bir doğrultu kaplar. İki oksijen hangi taraflarda duruyor?"],
      ["Yayı tamamla", "Yayın merkezi karbon atomunda sabit. Bir oksijenden ötekine ulaşmak için yarım tur gerekiyor. Turkuaz ve mavi oklar aynı uzunlukta ve zıt yönlerde."],
      ["Okları birleştir", "Mavi okun kuyruğu ilk okun ucuna taşındı. Uçlar kapanınca net ok sıfır olur. Her C=O bağı kendi başına kutuplu olsa da düz ve simetrik dizilim sonucu değiştiriyor."],
    ],
    (p, t) => {
      const wet = p.choice, angle = wet ? 104.5 : 180;
      const a = angle * Math.PI / 180, first = -tau / 4 - a / 2;
      const sweep = phase(t, 0, .60), slide = smooth(phase(t, .61, .94));
      const cx = 213, cy = 231;
      const dir = [first, first + a].map(u => [Math.cos(u), Math.sin(u)]);
      const atom = (x, y, r, col, symbol) => {
        const grad = p.c.createRadialGradient(x - r / 3, y - r / 3, 1, x, y, r);
        grad.addColorStop(0, "#fff6dd");
        grad.addColorStop(.55, col);
        grad.addColorStop(1, col === stone ? "#152130" : col === red ? "#b14645" : "#a2baca");
        p.dot(x, y, r, grad, col, 2);
        p.text(x, y + 1, symbol, 23, deep);
      };
      p.text(cx, 34, wet ? "H₂O   ·   2 bağ + 2 serbest çift" : "CO₂   ·   2 bağ doğrultusu", 22);
      for (const [dx, dy] of dir) {
        if (wet) p.line(cx, cy, cx + 150 * dx, cy + 150 * dy, faint, 9);
        else for (const dy2 of [-7, 7]) p.line(cx, cy + dy2, cx + dx * 150, cy + dy2, faint, 5);
        atom(cx + 150 * dx, cy + 150 * dy, wet ? 23 : 30, wet ? white : red, wet ? "H" : "O");
      }
      p.arc(cx, cy, 82, first, first + a, dim, 3);
      const q = first + sweep * a;
      p.arc(cx, cy, 82, first, q, sun, 5);
      p.line(cx, cy, cx + 103 * Math.cos(q), cy + 103 * Math.sin(q), sun, 2);
      p.glow(cx + 82 * Math.cos(q), cy + 82 * Math.sin(q), 9, sun);
      atom(cx, cy, 34, wet ? red : stone, wet ? "O" : "C");
      if (wet) for (const k of [-1, 1]) {
        p.ellipse(cx + 38 * k, cy + 56, 30, 17, "#95c4f227", dim, 1.5, k * .55);
        for (const j of [-1, 1]) p.dot(cx + 38 * k + j * 7, cy + 56 + j * k * 4, 4.6, sky);
      }
      p.text(cx, 355, "Taranan açı   " + fmt(angle * sweep) + "°", 24, sun);
      p.line(425, 32, 425, 366, dim);
      p.text(609, 34, "Bağ oklarının toplamı", 23);
      const x = 610, y = wet ? 110 : 197, length = 128 * (wet ? -1 : 1);
      const [[ax, ay], [bx, by]] = dir.map(([dx, dy]) => [dx * length, dy * length]);
      p.dash(x, y, x + bx, y + by, faint);
      p.arrow(x, y, x + ax, y + ay, sea, 6, 16);
      // Zıt oklar kapanırken ayırt edilsin diye ikinci çizgiyi biraz yukarı al.
      const px = x + ax * slide, py = y + ay * slide - (wet ? 0 : 9 * slide);
      p.arrow(px, py, px + bx, py + by, sky, 5, 15);
      p.dot(x, y, 5, white);
      if (wet) p.arrow(x, y, x, y + (ay + by) * slide, sun, 4, 14);
      else p.arc(x, y, 16, -tau / 4, -tau / 4 + tau * slide, sun, 3);
      p.text(610, 317, slide < 1 ? "Mavi oku taşı" : wet ? "Toplam aşağı yönlü" : "Başlangıca döndün", 21, faint);
      p.text(610, 355, slide < 1 ? "Yönü sabit tut" : wet ? "Kutuplu" : "Net ok sıfır", 24, sun);
    },
    {
      label: "Molekül",
      options: ["Karbondioksit", "Su"],
      results: [
        "O–C–O açısı 180°. İki bağın çekim yönlerini gösteren eşit ve zıt oklar birbirini götürdü.",
        "H–O–H açısı yaklaşık 104,5°. İki okun yatay bileşenleri birbirini götürdü, oksijene doğru olan düşey bileşenler toplandı.",
      ],
      captions: [null, [
        "Oksijendeki iki ortaklanmamış elektron çiftini küçük mavi noktalarla simgeledik. Bağ açısını ölçmek için hidrojenlere uzanan iki doğrultuyu bul.",
        "Hidrojenler karşı karşıya gelmeden yay bitiyor. Oksijene doğru çizilen iki okun yatay ve düşey bileşenlerine ayrı ayrı bak.",
        "Okları uç uca taşıdığında başlangıç noktasının altına ulaştın. Yana doğru olan katkılar birbirini götürüyor. İki okun da aşağıya bir katkısı var.",
      ]],
    },
  );
  add(
    "molekul",
    "Kuvvet ne zaman yön değiştirir?",
    "Üstteki oklar çekirdeklere etki eden kuvvetin yönünü gösteriyor. Alttaki sarı nokta aynı anda bağın potansiyel enerjisini izliyor. İki koşulda da bir tam salınımı göreceksin. Dengeyi fark etmen için görüntüyü her geçişte kısa süre durduruyoruz.",
    [
      [
        "Uzaklığı izle",
        "İki çekirdek en uzak konumda. Oklar içeriye bakıyor. Aralık daralırken sarı noktanın altındaki kısa çizginin eğimi nasıl değişiyor?",
      ],
      [
        "Dengeyi geç",
        "Sarı nokta en alttayken çizgi yataylaşıyor, kuvvet sıfıra iniyor. Çekirdekler hızları olduğu için yaklaşmayı sürdürüyor. Dışa bakan oklar belirdiği hâlde bir süre daha yaklaşmaları seni şaşırttı mı?",
      ],
      [
        "Dönüşü bul",
        "Çekirdekler en yakın konumdan geri dönüp dengeyi bir kez daha geçiyor. Sarı nokta kesikli yatay çizgiye ulaştığında hareket bir an duruyor. İki uçta da potansiyel enerji aynı.",
      ],
    ],
    (p, t) => {
      // Morse yörüngesi. u = a(r − rₑ), e² kuyu tabanından ölçülen enerji payı.
      // İki büyüklükte de bir dönem gösterilir. Denge geçişlerinde kısa süre bekle.
      const e = p.choice ? 0.2 : 0.5;
      const cross = Math.acos(-e) / tau;
      const half = Math.min(t, 1 - t);
      const f = half < 0.27 ? cross * half / 0.27 :
        cross + (0.5 - cross) * phase(half, 0.33, 0.5);
      const u = Math.log((1 + e * Math.cos(tau * f)) / (1 - e * e));
      const x = q => 292 + 340 * q;
      const y = q => 306 - 218 * (1 - Math.exp(-q)) ** 2;
      const r = 105 * (1 + u / (1.942 * 0.74144));
      const atRestLength = Math.abs(u) < 1e-8;
      const col = atRestLength ? sun : u > 0 ? sea : red;
      p.text(400, 30, atRestLength ? "Dengeden geçiş  ·  kuvvet sıfır" :
        u > 0 ? "Çekim  ·  kuvvet içeri doğru" : "İtme  ·  kuvvet dışarı doğru", 24, col);
      p.line(400 - r, 100, 400 + r, 100, dim, 3);
      for (const sign of [-1, 1]) {
        const cx = 400 + sign * r;
        p.dot(400 + sign * 105, 100, 26, null, "#638899", 1.8);
        p.glow(cx, 100, 28, sky);
        p.dot(cx, 100, 21, "#337e9b", white, 2);
        p.dot(cx - 6, 94, 6, "#b2e6f0");
        if (!atRestLength) {
          const dir = u > 0 ? -sign : sign;
          p.arrow(cx + 30 * dir, 100, cx + 75 * dir, 100, col, 5, 14);
        }
      }
      const left = -Math.log(1 + e), right = -Math.log(1 - e);
      p.text(55, 152, "Potansiyel enerji", 20, white, "left");
      p.arrow(56, 337, 56, 177, faint, 2);
      p.arrow(56, 337, 750, 337, faint, 2);
      p.dash(x(0), 180, x(0), 341, faint);
      p.trace(q => [x(q), y(q)], -0.59, 1.29, dim, 5);
      p.trace(q => [x(q), y(q)], left, 0, red, 5);
      p.trace(q => [x(q), y(q)], 0, right, sea, 5);
      p.dash(x(left), y(left), x(right), y(right), white);
      for (const q of [left, right]) p.dot(x(q), y(q), 5, deep, white, 2);
      const slope = -436 * (1 - Math.exp(-u)) * Math.exp(-u) / 340;
      p.line(x(u) - 38, y(u) - 38 * slope, x(u) + 38, y(u) + 38 * slope, white, 3);
      p.glow(x(u), y(u), 12, sun);
      p.dot(x(0), 337, 5, sun);
      p.text(x(0), 368, "Denge", 21, sun);
      p.text(742, 368, "Çekirdekler arası uzaklık", 20, white, "right");
    },
    {
      label: "Modeldeki bağ titreşimi",
      options: ["Geniş salınım", "Dar salınım"],
      results: [
        "Kuvvet eğrinin dibinde yön değiştiriyor. Çekirdekler burada birbirine en hızlı yaklaşıyor veya birbirinden en hızlı uzaklaşıyor. Dönüşler kesikli çizginin iki ucunda.",
        "Dar salınımda da kuvvet aynı uzaklıkta yön değiştiriyor. Dönüş noktaları birbirine daha yakın ve potansiyel enerjideki değişim daha küçük.",
      ],
      captions: [
        null,
        [
          "Bu kez beyaz halkalarla işaretli iki dönüş noktası birbirine daha yakın. Sarı nokta çukurun hangi bölümünden yola çıkıyor?",
          "Küçük bir salınımda da kuvvet tam aynı noktada sıfıra iniyor. Dışarı bakan okları gördüğünde sarı noktanın ne kadar sola gittiğine bak.",
          "Kesikli çizginin uçları dengeye yaklaştı. İki salınım da bir çevrimi aynı ekran süresinde gösteriyor. Gerçek periyotları laboratuvarda ölçebilirsin.",
        ],
      ],
    },
  );
  add(
    "organik-kimya-ve-izomeri",
    "Dört karbon, hangi iskelet?",
    "Numaralar, aynı karbonu hareket boyunca tanımanı sağlıyor. Sarı bağı izle. Dördüncü karbonun komşusu değişiyor mu?",
    [
      [
        "Zinciri izle",
        "Bütanın karbon iskeleti dört düğümlü bir zincirdir. Hidrojenler her karbonun dört bağını tamamlar.",
      ],
      [
        "Son bağı takip et",
        "Uçtaki karbon başka bir karbona bağlanınca dallanmış bir iskelet elde edilir. Geçiş iki yapı çizimini karşılaştırıyor. Tepkime mekanizması göstermiyor.",
      ],
      [
        "Komşuları say",
        "İzobütanın ortasında üç karbon komşusu bulunur. İki modelin kapalı formülü C₄H₁₀ olmasına rağmen bağlantıları farklıdır.",
      ],
    ],
    (p, t) => {
      const k = smooth(phase(t, 0.1, 0.88)), branch = !p.choice && t >= 0.55;
      const start = [[120, 227], [292, 132], [467, 229], [632, 132]];
      const end = p.choice
        ? [[127, 125], [245, 255], [428, 246], [530, 101]]
        : [[181, 258], [365, 186], [554, 258], [365, 57]];
      const atoms = start.map(([x,y], i) => [mix(x, end[i][0], k), mix(y, end[i][1], k)]);
      const target = branch ? 1 : 2;
      const bonds = [[0,1],[1,2],[target,3]], neighbors = [0,0,0,0];
      for (const [a,b] of bonds) {
        neighbors[a]++;
        neighbors[b]++;
        p.line(...atoms[a], ...atoms[b], b === 3 ? sun : sky, 9);
      }
      atoms.forEach(([x,y], i) => {
        const col = i === 3 || i === target ? sun : sea;
        p.dot(x, y, 42, deep, col, 3);
        p.text(x, y - 10, "C" + (i+1), 23, col);
        p.text(x, y + 15, (4-neighbors[i]) + " H", 19);
      });
      p.text(678, 228, "C4’e bağlı", 20, faint);
      p.text(678, 263, "C" + (target+1), 30, sun);
      p.text(400, 337, "Hidrojenler   " + neighbors.map(n => 4-n).join(" + ") + " = 10", 22, sky);
      p.text(400, 374, (branch ? "2-metilpropan" : "Bütan") + "     ·     C₄H₁₀", 24);
    },
    {
      label: "Son çizimdeki komşuluk",
      options: ["Bir bağı yeniden bağla", "Zinciri yalnızca bük"],
      results: [
        "Dördüncü karbon ortadaki karbona bağlanır. Molekül formülü korunurken bağ komşuluğu değişir.",
        "Dört karbonun konumları değişse de her biri eski komşusuna bağlı kalır. Bükülmüş çizim aynı düz zincirli izomeri gösterir.",
      ],
      captions: [
        null,
        [
          "Karbonları zincir boyunca birden dörde kadar izle.",
          "Bağ çizgileri esnerken dördüncü karbon üçüncünün komşusu olarak kalır.",
          "Dört karbonun konumları değişse de her biri eski komşusuna bağlı kalır. Bükülmüş çizim aynı düz zincirli izomeri gösterir.",
        ],
      ],
    },
  );
  add(
    "periyodik-tablo",
    "Aynı sütunda ne tekrarlanır?",
    "Üç nötr atomun dış katmanlarını soldan sağa say. Sonra her birini tablonun diğer dönemindeki komşusuyla karşılaştır.",
    [
      [
        "Katmanları ayır",
        "Sodyum, magnezyum ve alüminyumun ilk iki katmanında toplam onar mavi nokta var. Her halka bir enerji katmanını temsil ediyor. Elektronları saymak için kullandığımız bu halkalar gerçek yörüngeleri göstermez.",
      ],
      [
        "Dışarıdaki sarı noktaları say",
        "Sodyumda bir, magnezyumda iki, alüminyumda üç sarı nokta görüyorsun. Her adımda çekirdekteki proton sayısı da bir artıyor.",
      ],
      [
        "Aynı sütunu oku",
        "Alüminyumun üstünde bor var. İkisinin de dış katmanında üçer elektron bulunuyor. Oksitlerinin formüllerini karşılaştırdığında aynı oranı görürsün. B₂O₃ ve Al₂O₃ formüllerinde üç oksijene iki atom eşlik eder.",
      ],
    ],
    (p, t) => {
      const period = p.choice ? 2 : 3,
        row = period - 2,
        compare = smooth(phase(t, 0.62, 1)),
        symbols = [["Li", "Be", "B"], ["Na", "Mg", "Al"]];
      for (const j of seq(3)) {
        const x = 150 + 250 * j,
          y = 138,
          n = j + 1,
          focus = smooth(phase(t, 0.22 * j, 0.22 * j + 0.26)),
          outerR = period === 2 ? 66 : 86,
          counts = period === 2 ? [2, n] : [2, 8, n];
        p.text(x, 23, [1, 2, 13][j] + ". grup", 22, faint);
        counts.forEach((count, k) => {
          const outer = k === row + 1,
            radius = outer ? outerR : [31, 55][k];
          p.ellipse(x, y, radius, radius, null, outer && focus > 0.5 ? sun : dim, 2);
          for (const i of seq(count)) {
            const a = tau * (i / count - 0.25) + (outer ? 0 : k * 0.38);
            const X = x + radius * Math.cos(a), Y = y + radius * Math.sin(a);
            if (outer) p.glow(X, Y, 9 + 5 * focus, sun);
            else p.dot(X, Y, 5, sky);
          }
        });
        p.dot(x, y, 21, deep, red);
        p.text(x, y, symbols[row][j], 21, white);
        p.text(x, 254, counts.join(" · "), 23, focus > 0.5 ? sun : faint);
        p.line(x, 273, x, 282, dim, 2);
        for (const k of [0, 1]) {
          const Y = 304 + 48 * k,
            own = k === row,
            show = own ? focus : compare;
          p.box(x - 83, Y - 21, 166, 42, own ? water : deep, own ? sky : dim, 9);
          p.text(x - 53, Y, symbols[k][j], 24, own ? white : faint);
          for (const i of seq(n)) {
            const X = x + 20 + (i - (n - 1) / 2) * 28;
            p.dot(X, Y, 8, deep, dim);
            if (show) p.dot(X, Y, 8 * show, sun);
          }
        }
      }
    },
    {
      label: "İzlenen dönem",
      options: ["Üçüncü dönem", "İkinci dönem"],
      results: [
        "Sodyum, magnezyum ve alüminyumun üçüncü katmanında sırasıyla bir, iki ve üç değerlik elektronu yer alır.",
        "Lityum, berilyum ve borun ikinci katmanındaki elektron sayısı yine birden üçe çıkar. Aynı gruptaki ana grup elementlerinin değerlik düzeni benzer.",
      ],
      captions: [
        null,
        [
          "Lityum, berilyum ve borun ilk katmanında ikişer mavi nokta var. Halkalar elektronları katmanlara göre saymaya yarar. Gerçek yörüngeleri göstermez.",
          "Dış katmanda lityumun bir, berilyumun iki, borun üç elektronu var. Nötr atomların proton sayıları da sırasıyla üç, dört ve beş.",
          "Lityum, berilyum ve borun ikinci katmanındaki elektron sayısı yine birden üçe çıkar. Aynı gruptaki ana grup elementlerinin değerlik düzeni benzer.",
        ],
      ],
    },
  );
  add(
    "ph-indikator",
    "İki biçimin buluştuğu pH",
    "Solda aynı göstergenin iki biçimini, sağda her biçimin toplam içindeki payını izle. Renkler ve şekiller birer simge.",
    [
      [
        "Protonu bul",
        "pH 5’ten başlıyor. Sarı halkaların üzerindeki küçük beyaz noktalar, göstergenin verebileceği protonları temsil eder.",
      ],
      [
        "Payları karşılaştır",
        "pH 7’ye geldiğinde sarı halkalarla mavi karelerin sayısı eşitlenir. Çemberin iki yayı da yarım dairedir.",
      ],
      [
        "Bir birim daha ilerle",
        "pH 8’de baz biçimi asit biçiminin on katına, pH 9’da yüz katına ulaşır. Yüzdeyi sağdaki çemberden oku.",
      ],
    ],
    (p, t) => {
      const ph = 5 + 4 * t, pk = p.choice ? 8 : 7;
      const fraction = 1 / (1 + 10 ** (pk - ph));
      const base = Math.round(100 * fraction);
      p.text(201, 40, "pH " + fmt(ph, 2), 38, white);
      p.text(588, 40, "pKa = " + pk, 34, white);
      p.tank(35, 77, 336, 202, .94);
      for (const i of seq(32)) {
        const X = 62 + 40 * (i % 8) + 2.5 * wave(i / 9 + t);
        const Y = 115 + 45 * Math.floor(i / 8) + 3 * wave(i / 5 + t * 2);
        const delta = fraction * 32 - (i * 13 % 32) - .5;
        if (delta >= 0) {
          p.box(X - 12, Y - 12, 24, 24, sky, null, 3);
          if (delta < 1) p.dot(X + 9, Y - 14 - 20 * delta, 5 * (1 - delta), white);
        } else {
          p.dot(X, Y, 12, sun);
          p.dot(X + 10, Y - 10, 6, white, water, 2);
        }
      }
      const start = -tau / 4;
      p.arc(588, 180, 87, start, start + tau, sun, 24);
      p.c.save();
      p.c.lineCap = "butt";
      p.arc(588, 180, 87, start, start + tau * fraction, sky, 24);
      p.c.restore();
      p.text(588, 161, "Baz", 29, sky);
      p.text(588, 203, "%" + base, 36, white);
      p.dot(75, 338, 14, sun);
      p.dot(85, 327, 7, white);
      p.text(111, 340, "Asit  %" + (100 - base), 32, sun, "left");
      p.box(456, 325, 27, 27, sky);
      p.text(507, 340, "Baz  %" + base, 32, sky, "left");
    },
    {
      label: "Göstergenin pKa değeri",
      options: ["pKa = 7", "pKa = 8"],
      results: [
        "İki biçim pH 7’de eşitlendi. pH 9’da baz biçiminin payı yaklaşık %99.",
        "İki biçim pH 8’de eşitlendi. pH 9’da baz biçiminin payı yaklaşık %91.",
      ],
      captions: [
        null,
        [
          "Yine pH 5’ten başlıyorsun. Bu göstergenin pKa değeri 8 olduğu için başlangıçta neredeyse tüm halkalar protonlu.",
          "pH 7’de çemberin yalnızca %9’u mavi. Aynı çözeltiye koyduğun öteki göstergede bu pay ne kadardı?",
          "Çember ancak pH 8’de iki eşit parçaya ayrılır. pH 9’da her on bir taneciğin yaklaşık onu baz biçimindedir.",
        ],
      ],
    },
  );
  add(
    "spektroskopi-beer-lambert",
    "Işık tabakalardan geçerken",
    "Eş kalınlıktaki her tabaka, kendisine ulaşan ışığın aynı kesrini geçirirse çıkışta kaç demet kalır?",
    [
      [
        "Işığı sekiz paya böl",
        "Çizgiler ışık şiddetinin eşit paylarını gösteriyor. Çok sayıda fotonun ortalama davranışını izliyorsun.",
      ],
      [
        "Her tabakada yarıla",
        "İlk tabakayı dört, ikinciyi iki demet geçer. Aynı malzeme her seferinde gelen ışığın yarısını tutar.",
      ],
      [
        "Çıkışı say",
        "Üç tabaka sonunda sekiz demetten biri geçer. Bu örnek ideal üstel zayıflamanın ½ × ½ × ½ biçimidir.",
      ],
    ],
    (p, t) => {
      const filters = p.choice ? [248, 404] : [248, 404, 560];
      const front = mix(68, 745, phase(t, 0.05, 0.91));
      const stages = filters.filter(x => front >= x).length;
      const count = 8 >> stages;
      p.text(400, 34, "Giriş   8 pay      ·      " + filters.length + " özdeş tabaka", 24);
      for (const [j, x] of filters.entries()) {
        p.path([[x-22, 78], [x-8, 65], [x+35, 65], [x+22, 78]], sky, 1, water);
        p.path([[x+22, 78], [x+35, 65], [x+35, 271], [x+22, 284]], sky, 1, deep);
        p.box(x-22, 78, 44, 206, "#215469", stages > j ? sea : sky, 2);
        p.text(x, 310, stages > j ? (8 >> j) + " → " + (4 >> j) : "½", 21, sea);
      }
      for (const i of seq(8)) {
        const layer = filters.findIndex((_, j) => (i >> j) % 2);
        const end = layer < 0 ? 728 : filters[layer];
        const x = Math.min(front, end), y = 93 + i * 25;
        p.line(65, y, x, y, "#ab823d", 5);
        p.line(65, y, x, y, sun, 2);
        if (x < end || layer < 0) {
          p.dot(x, y, 10, "#ffdb7d42");
          p.dot(x, y, 5, white);
        } else {
          const pulse = 1 - phase(front - x, 0, 102);
          p.dot(x, y, 4 + 6 * pulse, red);
        }
      }
      p.box(738, 78, 15, 206, deep, faint);
      if (front >= 728) p.box(738, 284 - 206 * count / 8, 15, 206 * count / 8, sun);
      p.text(400, 360, (front < 728 ? "İlerleyen ışık" : "Dedektöre ulaşan") + "    " + count + "/8     ·     %" + fmt(100 * count / 8), 26, sun);
    },
    {
      label: "Işık yolundaki özdeş tabaka sayısı",
      options: ["Üç tabaka", "İki tabaka"],
      results: [
        "Her tabaka ışığın yarısını geçirir. Üçüncü tabakadan sonra girişteki ışığın sekizde biri, yani %12,5’i kalır.",
        "İki tabakadan sonra ışığın dörtte biri kalır. Çıkan ışık bu modelde üç tabakalı örneğin iki katıdır.",
      ],
      captions: [
        null,
        [
          "Sekiz eşdeğer ışın iki özdeş soğurucu tabakaya yönelir.",
          "İlkinden dört ışın geçer, ikincisi bunlardan ikisini tutar.",
          "Aynı maddeden iki tabaka sekiz ışını ikiye düşürür. Çıkan ışık bu modelde üç tabakalı örneğin iki katıdır.",
        ],
      ],
    },
  );
  add(
    "termokimya-ve-hess-yasasi",
    "Silinen entalpi kaydı",
    "Sarı ok tek adımın kaydı. Mavi yolun ikinci ölçümü silinmiş. İki yol da aynı düzeyde bitiyorsa silinen sayı kaç olabilir?",
    [
      ["İlk kayıtları oku", "Her kısa çizgi 5 kJ/mol. Sarı ok ürüne doğru inerken ilk mavi ok yukarı çıkıyor. İkisi de sıfırdan başladı."],
      ["Eksik aralığı ölç", "Mavi okun ucundan ürün çizgisine kadar in. Kaç bölme başlangıç çizgisinin üstünde, kaç bölme altında kaldı?"],
      ["Toplamı denetle", "İkinci mavi ok ürün çizgisine ulaşınca iki mavi okun işaretli toplamını sarı okla karşılaştır. Çizim süresi bir tepkime hızı vermiyor."],
    ],
    (p, t) => {
      const mid = p.choice ? -15 : 30, change = -50 - mid;
      const first = smooth(phase(t, .03, .35)), last = smooth(phase(t, .59, .92));
      const Y = h => 148 - h * 3.3;
      const signed = v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v);
      p.text(99, 22, "kJ/mol", 27, faint);
      p.text(282, 22, "Tek adım", 27, sun);
      p.text(575, 22, "İki adım", 27, sky);
      p.box(115, 48, 653, 265, "#132e41", null, 6);
      for (let h = -50; h <= 30; h += 5) {
        const major = [0, mid, -50].includes(h);
        const color = h === mid ? sky : h === -50 ? sun : white;
        const y = Y(h);
        p.line(major ? 99 : 115, y, 142, y, major ? color : faint, 3);
        if (major) {
          p.text(87, y, signed(h), 30, color, "right");
          p.dash(146, y, 763, y, color);
        } else if (h % 10 === 0) p.line(148, y, 760, y, dim, 1);
      }
      function drawArrow(x, start, stop, u, color) {
        const from = Y(start), to = Y(mix(start, stop, u));
        p.dot(x, from, 6, white);
        p.arrow(x, from, x, to, color, 7, 16);
        if (u < 1) p.glow(x, to, 11, color);
        else {
          const labelY = (from + to) / 2;
          p.box(x + 15, labelY - 18, 84, 36, deep, null, 9);
          p.text(x + 57, labelY, signed(stop - start), 30, color);
        }
      }
      drawArrow(228, 0, -50, first, sun);
      drawArrow(423, 0, mid, first, sky);
      if (first === 1) {
        p.line(423, Y(mid), 604, Y(mid), sky, 5);
        for (let h = mid; h > -50; h -= 5) {
          const passed = h > mid + 5 * Math.round(change * last / 5);
          p.box(731, Y(h) + 2, 21, 12, passed ? sea : "#516e84", null, 2);
        }
        drawArrow(604, mid, -50, last, sky);
        if (last < 1) p.text(662, Y((mid - 50) / 2), "?", 38, sky);
      }
      p.text(400, 364, first < 1 ? "Bir bölme  ·  5 kJ/mol" :
        signed(mid) + "  +  " + (last === 1 ? "(" + signed(change) + ")" : "?") + "  =  −50 kJ/mol", 31);
    },
    {
      label: "Ara durumun entalpisi",
      options: ["Başlangıcın 30 kJ/mol üstü", "Başlangıcın 15 kJ/mol altı"],
      results: [
        "Ara durumdan ürüne on altı bölme indin. İkinci adım −80 kJ/mol. İlk adımın +30 kJ/mol değerini ekleyince toplam −50 kJ/mol.",
        "Ara durumdan ürüne yedi bölme indin. İkinci adım −35 kJ/mol. İlk adımla birlikte değişim yine −50 kJ/mol.",
      ],
      captions: [null, [
        "İki ok da sıfırdan başlıyor ve aşağı iniyor. Her kısa çizgi 5 kJ/mol. Mavi ok kaç çizgi sonra durdu?",
        "Üç bölmeyi zaten indin. Sağdaki küçük kutuları say. Ürün çizgisine ulaşmak için kaç bölme daha inmelisin?",
        "İki mavi ok da aşağı yöneliyor. İki azalmanın toplamını doğrudan ölçtüğün değişimle karşılaştır.",
      ]],
    },
  );
  publish();
})();
