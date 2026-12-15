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
    "Son damlanın hesabı",
    "Bir güçlü asidin karşısına eşdeğer baz birimleri koy. Renkli simgeler, karışımın içindeki fazlayı gösterir.",
    [
      [
        "Başlangıçtaki fazlayı say",
        "Kapta sekiz asit eşdeğeri var. Çözeltinin tamamını temsil eden her mercan halka, nötrleşebilecek bir eşdeğeri gösterir.",
      ],
      [
        "Eşleri izle",
        "Baz eklendikçe eşleşen simgeler su damlasına dönüşür. Yedinci eşten sonra hâlâ bir asit eşdeğeri vardır.",
      ],
      [
        "Eşdeğerliği geç",
        "Sekizinci eşte iki reaktif de tükenir. Dokuzuncu eşdeğerden itibaren kapta baz fazlası görülür.",
      ],
    ],
    (p, t) => {
      const acid = p.choice ? 5 : 8;
      const dose = 10 * t;
      p.tank(85, 90, 610, 212, 0.8);
      for (const i of seq(10)) {
        const x = 135 + i * 56,
          a = phase(dose, i, i + 1);
        if (i < acid) {
          if (a < 1) bead(p, x, 232, 17, red, "+");
          else p.molecule(x, 233, -Math.PI / 2, 0.78);
        }
        if ((a > 0 && a < 1) || (i >= acid && a >= 1)) bead(p, x, mix(75, 226, a), 15, sky, "−");
      }
      p.text(391, 48, "Asit havuzu + damlatılan baz", 24);
      p.text(390, 342, "Eklenen baz   " + fmt(dose) + " eşdeğer", 22, sun);
    },
    {
      label: "Başlangıçtaki asit miktarı",
      options: ["8 eşdeğer", "5 eşdeğer"],
      results: [
        "Sekiz damla asidin tamamını nötrler. Onuncu damladan sonra iki baz eşdeğeri kalır.",
        "Beşinci damlada eşdeğerliğe ulaşılır. Son beş baz eşdeğeri kapta mavi simgelerle kalır.",
      ],
      captions: [
        null,
        [
          "Beş asit eşdeğerinin her birini bir mercan halka gösterir.",
          "Damlayan baz ilk beş halkayı sırayla nötrler.",
          "Beşinci damlada eşdeğerliğe ulaşılır. Son beş baz eşdeğeri kapta mavi simgelerle kalır.",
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
    "Bir çözünen kaç tanecik eder?",
    "Solda dört molekül, sağda dört tuz formül birimi var. Eşit tuttuğumuz büyüklük çözünen birimlerin ilk sayısı. Kütleleri farklı olabilir.",
    [
      [
        "Eşit miktarla başla",
        "İki kapta su miktarı aynı. Solda birbirine bağlı her sarı ve mercan çifti tek molekülü simgeliyor. Sağdaki her grup bir tuz formül birimi.",
      ],
      [
        "Tanecikleri ayır",
        "Moleküler çözünen bir arada kalır. İdeal 1:1 tuz modelinde her formül birimi birbirinden ayrılan iki iyon verir.",
      ],
      [
        "Donma farkını oku",
        "Seyreltik ideal modelde donma noktasındaki düşüş tanecik molalitesiyle orantılıdır. Sağ kabın düşüşü bu nedenle iki kattır.",
      ],
    ],
    (p, t) => {
      const spread = 40 * smooth(t);
      [0, 1].forEach((j) => {
        const X = 55 + j * 385;
        p.tank(X, 78, 305, 211, 0.79);
        p.text(X + 152, 42, j ? "4 formül birimi" : "4 molekül", 21, j ? red : sun);
        for (const m of [0, 1, 2, 3]) {
          const count = j && t > 0.66 ? (p.choice ? 3 : 2) : 1;
          for (let k = 0; k < count; k++)
            p.dot(X + 59 + 63 * m + 13 * (k - (count - 1) / 2), 98, 5, k ? red : sun);
        }
        for (const i of seq(4)) {
          const x = X + 69 + (i % 2) * 133,
            y = 159 + Math.floor(i / 2) * 72;
          if (!j) {
            p.line(x, y, x + 18, y, sun, 6);
            p.dot(x, y, 13, sun);
            p.dot(x + 18, y, 10, red);
          } else {
            p.dot(x + 12 - spread * 0.6, y + spread * 0.25, 12, sun);
            p.dot(x + 25 + spread * 0.55, y - spread * 0.4, 12, red);
            if (p.choice) p.dot(x + 22 + spread * 0.39, y + 15 + spread * 0.28, 10, red);
          }
        }
        p.text(
          X + 152,
          335,
          j ? (t <= 0.66 ? "İyonları izle" : p.choice ? "4 × 3 = 12 iyon" : "4 × 2 = 8 iyon") : "4 × 1 = 4 tanecik",
          20,
          j ? red : sun,
        );
      });
    },
    {
      label: "Tuzun iyon oranı",
      options: ["1:1 tuz", "1:2 tuz"],
      results: [
        "İdeal ve tam ayrışmada dört formül birimi sekiz iyon verir. Moleküler çözeltide dört tanecik kalır.",
        "Dört formül birimi sekiz anyon ve dört katyon verir. Aynı çözücü miktarında on iki iyonun koligatif etkisi daha büyüktür.",
      ],
      captions: [
        null,
        [
          "Her kapta dört çözünmüş molekül veya dört tuz formül birimiyle başla.",
          "Sağdaki her birimden bir sarı ve iki mercan iyon ayrılır.",
          "Dört formül birimi sekiz anyon ve dört katyon verir. Aynı çözücü miktarında on iki iyonun koligatif etkisi daha büyüktür.",
        ],
      ],
    },
  );
  add(
    "denklem-denklestirme",
    "Bir oksijen çiftinin peşinde",
    "O₂ molekülündeki iki oksijeni izle. Her birinin yanına kaç hidrojen yerleşiyor?",
    [
      ["Çiftleri ayır", "Beyaz çiftlerin her biri bir H₂, mercan renkli çift ise bir O₂ molekülü. Önce bütün H ve O harflerini ayrı ayrı say."],
      [
        "Yeni bağları izle",
        "İki oksijen birbirinden uzaklaşıyor. Bir hidrojen çifti üstteki, diğeri alttaki oksijene doğru ilerliyor. Bu çizim atomları saymak için hazırlanmış bir şema. Tepkimenin gerçek basamaklarını göstermiyor.",
      ],
      [
        "İki kez say",
        "İki su molekülünün her birinde iki H ile bir O var. En baştaki dört hidrojen ve iki oksijeni yeniden buldun. Denklemin sağında bu iki molekülü 2 H₂O diye yazabilirsin.",
      ],
    ],
    (p, t) => {
      const k = smooth(phase(t, 0.14, 0.86)),
        spread = smooth(phase(t, 0.02, 0.46)),
        settle = smooth(phase(t, 0.42, 0.92));
      p.text(400, 23, p.choice ? "3 H₂ + O₂" : "2 H₂ + O₂", 29, white);
      const cx = mix(347, 566, k),
        gap = mix(27, 67, spread);
      if (t < 0.23) p.line(cx, 193 - gap, cx, 193 + gap, faint, 7);
      for (const sign of [-1, 1]) {
        const cy = 193 + sign * gap,
          hy = 193 + sign * (87 + 31 * Math.sin(Math.PI * k) + 12 * k),
          hx = mix(146, 566, k),
          dx = mix(25, 42, settle);
        if (t < 0.27) p.line(hx - dx, hy, hx + dx, hy, faint, 7);
        if (t > 0.72) {
          for (const side of [-1, 1]) p.line(hx + side * dx, hy, cx, cy, sea, 6);
        }
        bead(p, cx, cy, 24, red, "O");
        for (const side of [-1, 1]) bead(p, hx + side * dx, hy, 19, white, "H");
      }
      if (p.choice) {
        p.line(121, 193, 171, 193, faint, 7);
        bead(p, 121, 193, 19, white, "H");
        bead(p, 171, 193, 19, white, "H");
        if (t > 0.72) p.ellipse(146, 193, 62, 34, null, sun, 3);
      }
      p.text(400, 370, t < 0.87 ? (p.choice ? "6 H ve 2 O" : "4 H ve 2 O") :
        (p.choice ? "2 H₂O   ·   Artan H₂" : "2 H₂O"), 26, sun);
    },
    {
      label: "Başlangıçtaki hidrojen",
      options: ["2 H₂", "3 H₂"],
      results: [
        "İki hidrojen molekülü ile bir oksijen molekülünden iki su molekülü oluşur.",
        "Üçüncü hidrojen molekülü için oksijen kalmaz. İki suyun yanında bir H₂ molekülü artar.",
      ],
      captions: [
        null,
        [
          "Altı hidrojen atomunu üç çift, iki oksijen atomunu bir çift olarak say.",
          "Her oksijen atomu bir su molekülüne katılırken bir hidrojen çifti eşleşmeden kalır.",
          "Üçüncü hidrojen molekülü için oksijen kalmaz. İki suyun yanında bir H₂ molekülü artar.",
        ],
      ],
    },
  );
  add(
    "elektrokimya",
    "Pil devresinin iki ayrı yolu",
    "Telin üstündeki sarı noktalar elektronları, köprüdeki eksi ve artı işaretleri iyonları gösteriyor. Anahtarın konumu hangi hareketleri etkiler?",
    [
      [
        "İki yarı hücreyi kur",
        "Solda çinko, sağda bakır levha var. Sarı tel levhaları, ters U biçimindeki tuz köprüsü iki çözeltiyi birleştiriyor.",
      ],
      [
        "Elektronu izle",
        "Tel boyunca sağa giden sarı noktaları izle. Çinko atomlarının verdiği elektronları sağdaki bakır iyonları alır. Bakır levhaya yeni atomlar katılır.",
      ],
      [
        "İç yolu tamamla",
        "Çinko iyonları solda çoğalırken köprüden bu kaba eksi yüklü iyonlar gelir. Sağda bakır iyonları azaldıkça artı yüklü iyonlar o yöne ilerler. Böylece çözeltilerde yük birikmesi sınırlanır.",
      ],
    ],
    (p, t) => {
      p.tank(60, 159, 260, 144, 0.8);
      p.tank(478, 159, 260, 144, 0.8);
      p.box(145, 104, 24, 171, stone, faint);
      p.box(632, 104, 24, 171, red);
      p.path(
        [
          [157, 102],
          [157, 66],
          [644, 66],
          [644, 104],
        ],
        sun,
        4,
      );
      p.path(
        [
          [259, 235],
          [259, 140],
          [532, 140],
          [532, 235],
        ],
        sky,
        13,
      );
      p.path(
        [
          [259, 235],
          [259, 140],
          [532, 140],
          [532, 235],
        ],
        deep,
        8,
      );
      for (const i of seq(8)) {
        const side = i % 2,
          x = 93 + side * 416 + Math.floor(i / 2) * 49,
          y = 255 + 12 * Math.sin(i * 2 + tau * t);
        p.dot(x + 4 * Math.cos(i * 3 + tau * t), y, 4, side ? red : sky);
      }
      if (p.choice) {
        p.box(367, 48, 67, 27, deep);
        p.line(368, 66, 416, 44, sun, 4);
        p.dot(368, 66, 5, sun);
        p.dot(432, 66, 5, sun);
      } else
        for (const i of seq(5)) {
          p.dot(158 + 485 * ((t + i / 5) % 1), 66, 6, sun);
        }
      for (const dir of [-1, 1]) {
        const color = dir < 0 ? red : sea,
          progress = p.choice ? 0 : phase(t, 0.2, 0.96),
          X = mix(dir < 0 ? 364 : 427, dir < 0 ? 259 : 532, phase(progress, 0, 0.55)),
          Y = mix(140, 223, phase(progress, 0.55, 1));
        p.dot(X, Y, 19, deep, color, 3);
        p.text(X, Y, dir < 0 ? "−" : "+", 26, color);
        if (!p.choice) p.arrow(396 + dir * 27, 100, 396 + dir * 106, 100, color, 3);
      }
      p.text(400, 21, p.choice ? "Açık anahtar" : "Elektron akışı →", 22, sun);
      p.labelPair(190, 335, "Çinko", p.choice ? "açık devre" : "yükseltgenme", sky);
      p.labelPair(609, 335, "Bakır", p.choice ? "açık devre" : "indirgenme", red);
    },
    {
      label: "Dış devredeki anahtar",
      options: ["Kapalı", "Açık"],
      results: [
        "Kapalı tel elektronlara yol sağlar. Tuz köprüsünde iyon taşınması hücredeki yük dengesini korur.",
        "Açık anahtar elektronların geçişini keser. Kararlı devre akımı ve buna eşlik eden net iyon akışı durur.",
      ],
      captions: [
        null,
        [
          "Anahtarın iki ucu birbirine değmiyor. Tuz köprüsü iki çözeltiyi hâlâ birbirine bağlıyor.",
          "Tuz köprüsü yerinde dursa bile dış devrede elektron geçişi sürdürülemez.",
          "Açık anahtar elektronların geçişini keser. Kararlı devre akımı ve buna eşlik eden net iyon akışı durur.",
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
    "Dengedeki iki yön",
    "İki kutu aynı karışımdaki A ve B biçimlerini temsil ediyor. Renk biçimi, beyaz halka ise izlediğin taneciği gösteriyor.",
    [
      [
        "Başlangıç karışımını gör",
        "Modelde sekiz A ve sekiz B vardır. Sol ve sağ odalar iki kimyasal durumu temsil eder.",
      ],
      [
        "Karşılıklı geçişleri takip et",
        "Üst yoldaki tanecik A’dan B’ye, alt yoldaki ise B’den A’ya dönüşür. Renkler değişse de beyaz halkaları izleyerek aynı tanecikleri bulabilirsin.",
      ],
      [
        "Dengeyi yeniden say",
        "Başlangıçta sol kutunun üst yarısında gördüğün halkayı şimdi sağda bul. Sayım aynı kaldı. Gerçek dengede ileri ve geri hızlar ortalamada eşittir, her olayın eşzamanlı bir karşılığı olması gerekmez.",
      ],
    ],
    (p, t) => {
      const count = p.choice ? 2 : 1;
      for (const side of [0, 1]) {
        const center = side ? 594 : 206, color = side ? red : sea;
        p.box(center - 116, 76, 232, 238, deep, color, 26);
        p.text(center, 45, side ? "B biçimi" : "A biçimi", 24, color);
        for (let j = 0; j < 4; j++) {
          p.dot(side ? 652 : 148, 112 + j * 55, 13, color);
          if (j >= count) p.dot(side ? 538 : 262, 112 + j * 55, 13, color);
        }
      }
      for (const i of seq(count)) {
        const k = smooth(phase(t, 0.03 + 0.16 * i, count === 2 ? 0.8 + 0.16 * i : 0.97));
        const x = mix(262, 538, k), y = 112 + 55 * i;
        const lift = 22 * Math.sin(k * Math.PI);
        p.trace(u => [262 + 276 * u, y - 22 * Math.sin(u * Math.PI)], 0, k, sea, 2);
        p.trace(u => [538 - 276 * u, y + 22 * Math.sin(u * Math.PI)], 0, k, red, 2);
        p.dot(x, y - lift, 14, x < 400 ? sea : red, white, 3);
        p.dot(800 - x, y + lift, 14, x < 400 ? red : sea, white, 3);
      }
      p.text(400, 234, "A ⇌ B", 24);
      p.text(400, 275, "Net 0", 19, faint);
      p.text(400, 357, "A → B ve B → A · her yönde " + count + " geçiş", 20, sun);
    },
    {
      label: "Bir zaman aralığındaki karşılıklı geçişler",
      options: ["Birer geçiş", "İkişer geçiş"],
      results: [
        "Her yönde bir tanecik geçer. A ve B kaplarındaki toplam sayılar başlangıç değerine döner.",
        "Her yönde ikişer tanecik biçim değiştirdi. Son sayımda yine sekiz A ve sekiz B var.",
      ],
      captions: [
        null,
        [
          "İki kutuda da sekiz tanecik var. Bu kez her kutuda iki beyaz halka görüyorsun. Duran altı taneciği de sayıma kat.",
          "Her çiftte üst yoldaki tanecik sağa, alt yoldaki sola gider. Renk değişince taneciğin biçim değiştirdiğini anlayabilirsin.",
          "Aynı aralıkta her yönde iki tanecik geçer. İki akı birlikte arttığı için son sayılar yine başlangıçtaki gibidir.",
        ],
      ],
    },
  );
  add(
    "kimyasal-kinetik",
    "Aynı tepeye nereden tırmanıyorsun?",
    "A ile B arasındaki iki yolu aynı yönde izle. Düşey eksen enerjiyi gösteriyor. Yatayda ise tepkimenin hangi aşamasına baktığını görüyorsun. Noktaların ekrandaki hızı tepkime hızını ölçmez.",
    [
      ["Sıfırı seç", "İki işaret A’dan birlikte yola çıktı. A’nın enerjisi bu ölçekte 20 kJ/mol. Her tepenin başlangıçtan ne kadar yukarıda olduğunu ölç."],
      ["Engeli ölç", "Kesikli çizgiden başlayıp iki tepeye ayrı ayrı çık. Sağdaki cetvelde hangi büyüklüğü okuyoruz? Tepe düzeyini mi, ona ulaşmak için aşılacak farkı mı?"],
      ["Uçları kontrol et", "İki yol da B’de birleşiyor. A ile B arasındaki enerji farkını hesaplarken tepe yüksekliklerine ihtiyaç duydun mu?"],
    ],
    (p, t) => {
      // Sıfır eğimli iki yarım eğri birleşir. Tepe konumları tam ortada.
      const back = p.choice, start = back ? 0 : 20;
      const u = back ? 1 - t : t;
      const x = s => 88 + 394 * s, y = h => 311 - h * 2.35;
      const energy = (s, h) => s < .5 ? mix(20, h, smooth(2 * s)) : mix(h, 0, smooth(2 * s - 1));
      p.text(81, 35, "kJ/mol", 20, faint);
      p.text(327, 35, back ? "Geri   ·   B → A" : "İleri   ·   A → B", 23);
      p.line(67, 65, 67, 316, dim);
      for (const h of [0, 20, 60, 100]) {
        p.text(47, y(h), h, 20, faint, "right");
        p.dash(68, y(h), 515, y(h), start === h ? sun : dim);
      }
      p.dash(x(u), 70, x(u), 318, faint);
      p.text(90, 342, "A", 24);
      p.text(480, 342, "B", 24);
      p.arrow(x(back ? .83 : .17), 345, x(back ? .17 : .83), 345, sun, 3);
      p.text(285, 377, "Tepkime boyunca", 20, faint);
      p.line(529, 32, 529, 362, dim);
      p.text(662, 36, "Engel  ·  kJ/mol", 22);
      for (const [h, col, title, row] of [[100, sky, "Katalizsiz", 94], [60, sea, "Katalizli", 205]]) {
        const point = s => [x(s), y(energy(s, h))];
        p.trace(point, 0, 1, col + "55", 4);
        p.trace(point, back ? 1 : 0, u, col, 5);
        p.dot(...point(u), 9, col, white, 2);
        const pos = h === 100 ? 262 : 308;
        p.arrow(pos, y(start), pos, y(h), col, 2.7);
        p.text(663, row, title, 22, col);
        p.text(663, row + 41, h + " − " + start + " = " + (h - start), 24, white);
      }
      const delta = back ? "+20" : "−20";
      p.box(551, 292, 224, 82, deep, dim, 14);
      p.text(663, 316, "Bitiş − başlangıç", 19, faint);
      p.text(663, 351, delta + " kJ/mol", 23, sun);
    },
    {
      label: "Tepkimenin yönü",
      options: ["İleri", "Geri"],
      results: [
        "A’dan çıkınca engeller 80 ve 40 kJ/mol. Her iki yolda da B’nin enerjisi A’nınkinden 20 kJ/mol düşük.",
        "B’den çıkınca engeller 100 ve 60 kJ/mol. Bu kez iki yolun sonunda da enerji 20 kJ/mol yükseldi.",
      ],
      captions: [null, [
        "Sağdan sola okuyorsun. B’nin enerji düzeyi sıfır. Kesikli sarı çizgi hangi seviyeye denk geliyor?",
        "İleri yöndeki tepeler yerinde kaldı. B’den başlayınca her iki engele de neden 20 kJ/mol eklendiğini açıkla.",
        "Bu kez son durak A. Başlangıç ve bitiş düzeylerini iki yol için de oku. Katalizli yolun daha düşük engeli, bu farkı nasıl etkiledi?",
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
    "Kaç ürün paketi çıkar?",
    "İki turkuaz vida ve bir sarı plakayla bir takım kur. Tanecik modelinde her vida bir A, her plaka bir B, her tamamlanmış takım bir A₂B ürünü temsil ediyor.",
    [
      ["Stoku say", "Başlangıçta sekiz A ve beş B var. Her ürün iki A ve bir B gerektirir."],
      [
        "Ürünleri oluştur",
        "Her sütunda iki turkuaz vidayı bir sarı plakaya tak. Bir takım tamamlanınca onun iki A ve bir B içeren ürününe bak.",
      ],
      [
        "Sınırı bul",
        "Dört paket sonunda A tükenir ve bir B artar. Mol ölçeğinde de katsayı oranıyla aynı hesap yapılır.",
      ],
    ],
    (p, t) => {
      const ready = Math.floor(4 * t);
      p.text(400, 41, "2 A + B → A₂B", 26);
      for (const i of seq(4)) {
        const u = phase(4 * t, i, i + 1);
        const cx = 108 + i * 149;
        const plate = mix(156, 209, smooth(phase(u, 0.14, 0.8)));
        p.box(cx - 52, plate, 104, 21, sun);
        for (const j of [-1, 1]) {
          const sx = cx + j * 25;
          const y = mix(86, plate - 6, smooth(phase(u, 0, 0.8)));
          p.dot(sx, plate + 10, 6, deep);
          p.box(sx - 5, y, 10, 37, sea);
          p.box(sx - 15, y - 7, 30, 12, sea);
          p.line(sx - 8, y - 1, sx + 8, y - 1, deep);
        }
        const k = phase(u, 0.8, 1);
        if (k > 0) {
          p.dot(cx, 287, 15 * k, sun);
          for (const j of [-1, 1]) p.dot(cx + 21 * j, 270, 10 * k, sea);
        }
      }
      if (!p.choice) {
        p.box(652, 156, 104, 21, sun);
        for (const sx of [679, 729]) p.dot(sx, 166, 6, deep);
        if (ready === 4) p.text(704, 205, "Artan B", 19, sun);
      }
      p.text(400, 352, "Tamamlanan takım " + ready + " · Kullanılan A " + 2 * ready + " · Kullanılan B " + ready, 21);
    },
    {
      label: "Başlangıçtaki B miktarı",
      options: ["5 B", "4 B"],
      results: [
        "Sekiz A taneciği dört B taneciğini bağlar. Dört ürün oluşurken bir B artar.",
        "Dört B ile sekiz A tam oranında birleşir. Yine dört ürün oluşur ve iki reaktiften de artan olmaz.",
      ],
      captions: [
        null,
        [
          "Sekiz turkuaz vida A taneciklerini, dört sarı plaka da B taneciklerini temsil ediyor.",
          "Her plakanın iki yuvası var. Bir takım tamamlandığında altta A₂B tanecik modelini görürsün.",
          "Dört B ile sekiz A tam oranında birleşir. Yine dört ürün oluşur ve iki reaktiften de artan olmaz.",
        ],
      ],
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
        "Uçtaki karbon başka bir karbona bağlanınca dallanmış bir iskelet elde edilir. Geçiş iki çizimi karşılaştırır.",
      ],
      [
        "Komşuları say",
        "İzobütanın ortasında üç karbon komşusu bulunur. İki modelin kapalı formülü C₄H₁₀ olmasına rağmen bağlantıları farklıdır.",
      ],
    ],
    (p, t) => {
      const k = smooth(t),
        a = [
          [165, 228],
          [316, 151],
          [469, 230],
          [624, 152],
        ],
        b = [
          [237, 255],
          [401, 182],
          [564, 254],
          [p.choice ? 625 : 401, p.choice ? 125 : 67],
        ],
        v = a.map((q, i) => q.map((n, j) => mix(n, b[i][j], k)));
      const neighbor = !p.choice && k > 0.5 ? 1 : 2;
      p.line(...v[0], ...v[1], faint, 7);
      p.line(...v[1], ...v[2], faint, 7);
      p.line(...v[neighbor], ...v[3], sun, 7);
      v.forEach(([x, y], i) => {
        p.dot(x, y, 24, i === 3 ? sun : sea, i === neighbor ? sun : deep, 3);
        p.text(x, y, "C" + (i + 1), 19, deep);
      });
      p.text(400, 306, "C4’ün komşusu · C" + (neighbor + 1), 20, sun);
      p.text(400, 343, !p.choice && k > 0.5 ? "Dallanmış iskelet • C₄H₁₀" : "Düz zincir • C₄H₁₀", 24);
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
    "Bir rengin içinde iki tür",
    "Mercan rengi göstergenin protonlu, mavi ise protonunu vermiş biçimini temsil ediyor. Renkli şeridin ortasındaki çizgiyi iki biçimin payları eşitlendiğinde yakalarsın.",
    [
      [
        "Asit biçimini gör",
        "Göstergenin protonlu biçimi bu şemada mercan rengindedir. Noktalar eşit sayıda gösterge molekülünü temsil eder.",
      ],
      [
        "Orta noktayı yakala",
        "pH, pKa değerine eşitken iki formun derişimleri aynıdır. Gösterge rengi ikisinin katkısını içerir.",
      ],
      [
        "Oranı değiştir",
        "pH bir birim daha artınca baz biçiminin asit biçimine oranı on olur. Renk geçişi bir aralığa yayılır.",
      ],
    ],
    (p, t) => {
      const acidity = 5 + 4 * t,
        delta = acidity - (p.choice ? 8 : 7),
        ratio = 10 ** delta,
        f = ratio / (1 + ratio),
        n = Math.round(60 * f);
      p.tank(151, 70, 493, 223, 0.84);
      p.text(276, 36, "Asit biçimi · " + (60 - n), 19, red);
      p.text(535, 36, "Baz biçimi · " + n, 19, sky);
      p.box(156, 68, 484 * (1 - f), 15, red, null, 0);
      p.box(640 - 484 * f, 68, 484 * f, 15, sky, null, 0);
      p.line(398, 60, 398, 91, white, 3);
      seq(60).forEach((i) => {
        const order = (i * 17) % 60;
        p.dot(
          180 + (i % 12) * 39 + 3 * wave(t + i * 0.13),
          144 + Math.floor(i / 12) * 28,
          8,
          order < n ? sky : red,
        );
      });
      p.text(
        400,
        340,
        "pH " + fmt(acidity) + " · pH − pKa = " + fmt(delta) + "     ·     Baz biçimi ≈ %" + fmt(100 * f, 0),
        22,
      );
    },
    {
      label: "Göstergenin pKa değeri",
      options: ["pKa = 7", "pKa = 8"],
      results: [
        "pH 7’de iki biçimin oranı birdir. pH 9’da baz biçimi yaklaşık %99’a çıkar.",
        "Aynı pH taramasında eşit karışım pH 8’de görülür. pH 9’da baz biçiminin payı yaklaşık %91’dir.",
      ],
      captions: [
        null,
        [
          "pH 5’te başla. İkinci göstergenin pKa değeri 8 olduğu için asit biçimi baskındır.",
          "pH yükseldikçe baz biçimi çoğalır. Zaman çizgisinin dörtte üçünde, pH 8’e geldiğinde iki biçim eşitlenir.",
          "Aynı pH taramasında eşit karışım pH 8’de görülür. pH 9’da baz biçiminin payı yaklaşık %91’dir.",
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
        "Sekiz demet gönder",
        "Sekiz iz aynı şiddetteki ışık dilimlerini canlandırır. İlk tabakaya sekizi birlikte ulaşır.",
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
      (p.choice ? [254, 408] : [254, 408, 562]).forEach((x) => p.box(x, 69, 43, 236, "#275767", sky));
      for (const i of seq(8)) {
        const end = i % 2 ? 275 : i % 4 ? 429 : !p.choice && i % 8 ? 583 : 736;
        const x = Math.min(end, 70 + 666 * t),
          y = 94 + i * 27;
        p.line(66, y, x, y, i === 0 ? sun : sea, 3);
        p.dot(x, y, 5, i === 0 ? sun : sea);
      }
      p.text(399, 347, p.choice ? "8 → 4 → 2" : "8 → 4 → 2 → 1", 26, sun);
    },
    {
      label: "Işık yolundaki özdeş tabaka sayısı",
      options: ["Üç tabaka", "İki tabaka"],
      results: [
        "Her tabaka ışığın yarısını geçirir. Sekiz eşdeğer ışından üçüncü tabakayı geçen bir ışın kalır.",
        "Aynı maddeden iki tabaka sekiz ışını ikiye düşürür. Çıkan ışık bu modelde üç tabakalı örneğin iki katıdır.",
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
    "Saklı basamağın yüksekliği",
    "Bir mol için başlangıç düzeyini sıfır aldık. Sarı ok doğrudan ürüne gidiyor. Mavi ok önce bir ara durakta bekliyor. İkinci okun boyunu ve yönünü çizilmeden önce bulabilir misin?",
    [
      ["Sıfırı seç", "Düşey cetvelde iki küçük çizginin arası 5 kJ/mol. Yukarı gittiğinde entalpi artıyor. Okların çizilme hızı, tepkime hızı hakkında bilgi vermiyor."],
      ["Farkı ölç", "Mavi nokta başlangıcın üstünde. Önce sıfıra dönmek için kaç bölme inmen gerekir? Bir de sıfırdan sarı noktaya kadar olan bölmeleri say."],
      ["Yolu kapat", "İlk mavi okla ikinciyi işaretlerine dikkat ederek topla. Şimdi sarı oku ters yönde izle. Başladığın düzeye döndüğünde toplam kaç olmalı?"],
    ],
    (p, t) => {
      const mid = p.choice ? -15 : 30, delta = -50 - mid;
      const a = smooth(phase(t, 0, 0.46)), b = smooth(phase(t, 0.54, 1));
      const Y = h => 154 - h * 3.5;
      const signed = v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v);
      p.text(194, 21, "Doğrudan", 21, sun);
      p.text(509, 21, "Ara durum üzerinden", 21, sky);
      for (let h = -50; h <= 30; h += 5) {
        const key = [0, mid, -50].includes(h);
        const y = Y(h);
        p.line(key ? 78 : 92, y, 734, y, key ? (h === mid ? "#5683a7" : faint) : dim, key ? 2 : 1);
        if (key) p.text(66, y, signed(h), 21, white, "right");
      }
      // Yalnız sabit durumlar sayısallaştırılır. Okun uzaması bir ölçme işlemi.
      const step = (x, start, end, u, color) => {
        const y = Y(start), dest = Y(mix(start, end, u));
        p.dot(x, y, 5, white);
        p.arrow(x, y, x, dest, color, 5, 13);
        p.glow(x, dest, 9, color);
        if (u === 1) {
          p.box(x + 11, (y + dest) / 2 - 15, 61, 30, deep);
          p.text(x + 41, (y + dest) / 2, signed(end - start), 22, color);
        }
      };
      step(145, 0, -50, a, sun);
      step(338, 0, mid, a, sky);
      if (a === 1) {
        p.dash(352, Y(mid), 540, Y(mid), sky);
        step(547, mid, -50, b, sky);
        if (b < 1) {
          p.box(569, Y(mid + delta / 2) - 15, 40, 30, deep);
          p.text(589, Y(mid + delta / 2), "?", 24, sky);
        }
      }
      for (const [h, name] of [[0, "Başlangıç"], [mid, "Ara durak"], [-50, "Ürün"]]) {
        p.box(632, Y(h) - 16, 133, 32, deep, null, 6);
        p.text(698, Y(h), name, 21, h === mid ? sky : white);
      }
      p.text(106, 373, "ΔH (kJ/mol)", 21, faint);
      p.text(464, 373, a < 1 ? "1 bölme = 5 kJ/mol" : signed(mid) + "  +  " + (b === 1 ? "(" + signed(delta) + ")" : "?") + "  =  −50", 25);
    },
    {
      label: "Ara durumun entalpisi",
      options: ["Başlangıcın 30 kJ/mol üstü", "Başlangıcın 15 kJ/mol altı"],
      results: [
        "İlk adımda entalpi 30 kJ/mol arttı. İkinci adımda önce başlangıç düzeyine, sonra 50 kJ/mol daha aşağıya indin. İkinci değişim −80 kJ/mol, iki adımın toplamı −50 kJ/mol.",
        "İlk adımda entalpi 15 kJ/mol azaldı. Ürüne kadar yedi bölme daha indin. İkinci değişim −35 kJ/mol. İki adımda toplam 50 kJ/mol azalma var.",
      ],
      captions: [null, [
        "Aynı başlangıç ve ürün düzeylerini kullan. Ara durak bu kez başlangıcın üç küçük bölme altında. Her bölme 5 kJ/mol.",
        "İlk adımda sarı okun bir bölümünü zaten indin. Mavi noktanın hizasından ürün düzeyine kaç bölme kaldı?",
        "Bu kez iki okun yönü aynı. Mavi okların değerlerini toplarken iki işaretin de eksi olduğunu hesaba kat. Ara durağı değiştirmen hangi iki düzey arasındaki farkı korudu?",
      ]],
    },
  );
  publish();
})();
