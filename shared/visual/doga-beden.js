/* İnsan bedeninin gözlenebilir fiziksel ve istatistiksel modelleri. */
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
    white,
    faint,
    dim,
    deep,
    water,
    stone,
  } = window.DogaCizim;
  const { add, publish } = book();
  add(
    "anatomi-ve-fizyoloji",
    "Soluk alırken hacim nereden gelir?",
    "Akciğerlerin altındaki kırmızı kubbe diyaframı gösteriyor. Bir soluk boyunca kubbenin tepesini izle. En aşağı indiği anda hava hangi yönde hareket ediyor?",
    [
      [
        "Kubbenin yerini bul",
        "Gevşek diyafram göğüs boşluğuna doğru kubbeleşir. Soluk alırken kasılır ve alçalır. Sağdaki çizgi kubbenin tepesinin hareketini kaydediyor.",
      ],
      [
        "Hava akışını izle",
        "Göğüs boşluğu genişleyince akciğerler de genişler. İçlerindeki basınç dışarıdaki hava basıncının biraz altına düşer ve hava içeri girer. Basınçlar eşitlenince akış durur.",
      ],
      [
        "İnişin izini karşılaştır",
        "Sakin soluk verirken diyafram gevşer, akciğerler esneklikleri sayesinde küçülür ve hava dışarı çıkar. Sağdaki izin en alt noktasını diğer denemeyle karşılaştır.",
      ],
    ],
    (p, t) => {
      const descent = (u) => ((1 - Math.cos(tau * u)) / 2) * (p.choice ? 0.35 : 1);
      const k = descent(t);
      const dome = (x) => 310 + 10 * k - (1 - k) * 57 * Math.cos((Math.PI * (x - 365)) / 354);
      // Genişleyen akciğerlerin tabanı diyafram eğrisini izler.
      for (const s of [-1, 1]) {
        const X = (x) => 365 + s * x * (1 + 0.1 * k);
        const outline = seq(41).map((i) => {
          const a = Math.PI * i / 40;
          const x = X(82 + 61 * Math.cos(a) - 14 * Math.sin(a));
          return [x, dome(x) - 12 - (187 + 44 * k) * Math.sin(a)];
        });
        const base = seq(21).map((i) => {
          const x = X(21 + 122 * i / 20);
          return [x, dome(x) - 12];
        });
        p.path([...outline, ...base], sky, 3, water);
        p.line(365, 120, X(72), 163, sky, 11);
        for (const j of [-1, 0, 1]) {
          const x = 72 + 32 * j;
          const y = 205 + k * 35;
          p.line(X(72), 163, X(x), y, sky, 5);
          for (const branch of [-1, 1]) {
            const xx = X(x + branch * 11);
            p.line(X(x), y, xx, y + 24, sky, 3);
            p.dot(xx, y + 24, 5 + 2 * k, sea);
          }
        }
      }
      p.line(365, 43, 365, 120, sky, 20);
      p.line(365, 43, 365, 120, deep, 12);
      p.trace((x) => [x, dome(x)], 188, 542, red, 8);
      p.dot(365, dome(365), 7, white);
      const flow = Math.sin(tau * t) * (p.choice ? 0.35 : 1);
      p.text(123, 137, "Hava akışı", 21, sun);
      p.arrow(123, 206 - 42 * flow, 123, 206 + 42 * flow, sun, 5);
      if (Math.abs(flow) > 0.01)
        for (let i = 0; i < 3; i++) p.dot(365, 49 + ((76 * k + 23 * i) % 69), 4, sun);
      p.text(664, 115, "Kubbenin izi", 20, red);
      p.dash(573, 159, 756, 159, faint);
      p.dash(573, 250, 756, 250, dim);
      const trace = (u) => [573 + 183 * u, 159 + 91 * descent(u)];
      p.trace(trace, 0, t, red, 4);
      p.dot(...trace(t), 6, white);
      p.text(664, 279, "Zaman →", 18, faint);
      p.text(365, 362, t < 0.5 ? "Soluk alma · diyafram alçalır" : "Soluk verme · diyafram yükselir", 21);
    },
    {
      label: "Diyaframın hareket genliği",
      options: ["Geniş hareket", "Sınırlı hareket"],
      results: [
        "Kubbe daha çok alçalınca göğüs kesitinde daha büyük hacim değişimi görülür.",
        "Aynı süre içinde daha az alçalan diyafram, çizimde daha küçük bir genişleme oluşturur.",
      ],
    },
  );
  add(
    "bagisiklik-ve-mikrobiyoloji",
    "Bellekte kalan hücreler",
    "Aynı işareti tanıyan hücreleri izle. Soldaki simgelerle sağda çizilen eğriyi eşleştir. İlk tepeden sonra sarı çerçeveyle hangi grup işaretleniyor?",
    [
      [
        "İlk karşılaşmayı işaretle",
        "Şemadaki simgeler ve zaman aralıkları temsilîdir. İlk karşılaşmayı I işaretiyle gösteriyoruz. Mavi kesikli çizgi ilk tepenin yüksekliğini kaydeder.",
      ],
      [
        "Yanıtın ardından say",
        "Grup önce büyür, ardından küçülür. Sarı çerçeveli üç simge, ilk yanıtın ardından kalan uzun ömürlü bellek hücrelerini temsil eder.",
      ],
      [
        "Son kaydı oku",
        "Aynı işaret tekrar görüldüğünde bellekte kalan hücreler daha hızlı bir ikincil yanıta katkı verir.",
      ],
    ],
    (p, t) => {
      // Aynı özelliğe sahip hücre grubunun seçilmiş anları; gerçek hücre sayısı değildir.
      const stops = [
        [0, 1],
        [0.25, 12],
        [0.51, 3],
        [0.63, 3],
        [0.84, p.choice ? 3 : 29],
        [1, p.choice ? 3 : 22],
      ];
      const size = (u) => {
        let j = stops.findIndex((q) => q[0] >= u);
        if (j < 1) j = 1;
        const A = stops[j - 1],
          B = stops[j];
        return mix(A[1], B[1], phase(u, A[0], B[0]));
      };
      const n = Math.round(size(t)),
        memory = t >= 0.5;
      p.ellipse(237, 170, 133, 102, deep, dim, 3);
      for (const i of seq(n)) {
        // İçteki üç simge aynı yerde kalsın. Yeni simgeleri çevrelerine sırala.
        const [start, slots, radius] = i < 3 ? [0, 3, 20] : i < 13 ? [3, 10, 48] : [13, 16, 77];
        const a = tau * (i - start) / slots - Math.PI / 2,
          x = 237 + 1.28 * radius * Math.cos(a),
          y = 171 + radius * Math.sin(a),
          s = i < 3 ? 12 : 10;
        p.dot(x, y, s, water, memory && i < 3 ? sun : sea, 2.4);
        p.ellipse(x + 2, y - 1, s * 0.52, s * 0.35, sky, null, 0, -0.45);
        for (const q of [0, 2, 4]) {
          const d = a + q;
          p.line(
            x + s * Math.cos(d),
            y + s * Math.sin(d),
            x + (s + 3) * Math.cos(d),
            y + (s + 3) * Math.sin(d),
            sea,
            1.5,
          );
        }
      }
      p.text(237, 297, n + " temsilî hücre işareti", 18, white);
      const X = (u) => 428 + 281 * u,
        Y = (v) => 242 - 4.95 * v;
      p.arrow(417, 245, 727, 245, faint, 2);
      p.line(428, 246, 428, 87, dim, 2);
      for (const [v, name] of [
        [0, "I"],
        [0.63, p.choice ? "—" : "II"],
      ]) {
        p.dash(X(v), 90, X(v), 251, dim);
        p.text(X(v) + 4, 272, name, 18, sun);
      }
      if (t >= 0.25) {
        p.dash(X(0.25), Y(12), X(t), Y(12), sky);
        p.dot(X(0.25), Y(12), 5, sky);
      }
      if (memory) {
        p.box(X(0.51), Y(3), X(t) - X(0.51), 242 - Y(3), "#ffd77a40", null, 0);
        p.line(X(0.51), Y(3), X(t), Y(3), sun, 2);
      }
      p.trace((u) => [X(u), Y(size(u))], 0, t, sea, 3, 100);
      p.dot(X(t), Y(size(t)), 6, sun);
      p.text(568, 67, "Grubun zaman içindeki izi", 17);
      p.text(591, 297, p.choice ? "I • tek karşılaşma" : "I ve II • karşılaşma anları", 16, faint);
      p.text(
        400,
        349,
        t < 0.51
          ? "İlk karşılaşma ve yanıt"
          : t < 0.64
            ? "İlk yanıtın ardından bellek hücreleri kalır"
            : p.choice
              ? "Bellek grubu sürer"
              : "İkinci karşılaşmada yanıt daha hızlı büyür",
        20,
        sun,
      );
    },
    {
      label: "İkinci gözlem döneminde aynı işaretle karşılaşma",
      options: ["Yeniden karşılaşma var", "Yeniden karşılaşma yok"],
      results: [
        "İkinci karşılaşmada şemadaki hücre grubu yeniden büyür.",
        "Yeni karşılaşma olmayınca ikinci tepe oluşmaz. Bellek hücreleri zaman izinde kalır.",
      ],
      captions: [
        null,
        [
          "İlk karşılaşma iki gözlemde de aynıdır. Sayılar şematik hücre işaretleridir.",
          "Birinci tepeyi izleyen azalmada uzun ömürlü grup kalır.",
          "Yeni karşılaşma olmayınca ikinci tepe oluşmaz. Bellek hücreleri zaman izinde kalır.",
        ],
      ],
    },
  );
  add(
    "biyomekanik-ve-eklem-kaldiraci",
    "Ağırlık aynı. Dirseği döndüren etki neden değişiyor?",
    "Her kareyi ayrı bir duruş gibi düşün. Kırmızı ok 20 N ağırlığı gösteriyor. Dirsekten okun doğrultusuna uzanan sarı çizgiyi izle. Kolun kendi ağırlığını bu kez hesaba katmıyoruz.",
    [
      ["Düşeyi bul", "Yük dirseğin tam üstündeyken ağırlığın doğrultusu dirsekten geçer. Ön kol düşeyden ayrılırken kırmızı okun boyu mu değişiyor, dirseğe uzaklığı mı?"],
      ["Dik uzaklığı ölç", "Ön kol düşeyle 30° açı yaptığında 30 cm’nin yarısı yatay doğrultuya düşer. Kesikli sarı çizginin uzunluğunu cetvelden oku."],
      ["Yataya getir", "Ön kol yataya geldiğinde sarı çizgi, dirsekten ele kadar uzanır. Ağırlığın döndürme etkisini bulmak için cetveldeki santimetreyi metreye çevir."],
    ],
    (p, t) => {
      // İlk yarıda 30° işaretine ulaş. Sağdaki grafik zamanı değil açıyı izler.
      const angle = t <= 0.5 ? 60 * t : 30 + 120 * (t - 0.5);
      const a = angle * Math.PI / 180, r = p.choice ? 15 : 30;
      const x = 137, y = 262, X = x + r * 7 * Math.sin(a), Y = y - r * 7 * Math.cos(a);
      const arm = r * Math.sin(a), moment = 0.2 * arm;
      p.text(44, 36, fmt(angle, 0) + "°", 25, sky);
      p.arc(x, y, 210, -tau / 4, 0, dim, 2);
      p.dash(x, y, x, 36, faint);
      p.line(50, 113, x, y, stone, 32);
      p.line(50, 113, x, y, faint, 5);
      const Xh = x + 210 * Math.sin(a), Yh = y - 210 * Math.cos(a);
      p.line(x, y, Xh, Yh, water, 31);
      p.line(x, y, Xh, Yh, sky, 13);
      p.dot(Xh, Yh, 14, sky);
      p.arc(x, y, 64, -tau / 4, a - tau / 4, sky, 4);
      p.dot(x, y, 16, deep, white, 3);
      p.dot(x, y, 5, white);
      p.text(61, y, "Dirsek", 22);
      p.dash(X, Y, X, 347, red);
      p.box(X - 16, Y - 13, 32, 26, red, null, 6);
      p.arrow(X, Y, X, Y + 65, red, 5, 13);
      p.text(X + 16, Y + 45, "20 N", 21, red, "left");
      p.dash(x, y, x, 335, faint);
      p.dash(x, 341, X, 341, sun);
      p.line(x, 349, x + 210, 349, dim);
      for (let i = 0; i <= 30; i++) p.line(x + i * 7, 349, x + i * 7, 349 + (i % 5 ? 5 : 12), i <= arm + 1e-6 ? sun : faint, 1.6);
      p.dot(X, 341, 5, sun);
      p.text(242, 381, fmt(arm) + " cm", 23, sun);
      p.line(436, 30, 436, 370, dim);
      p.text(615, 39, "Yük momenti  ·  N·m", 23);
      const tx = 494 + angle * 3, ty = 277 - 31 * moment;
      for (const m of [0, 3, 6]) {
        p.text(469, 277 - m * 31, m, 20, faint);
        p.dash(493, 277 - m * 31, 764, 277 - m * 31);
      }
      for (const deg of [0, 30, 60, 90]) {
        p.text(494 + deg * 3, 303, deg + "°", 20, faint);
        p.line(494 + deg * 3, 92, 494 + deg * 3, 277, dim, 1.3);
      }
      p.trace(u => [494 + u * 3, 277 - 6.2 * r * Math.sin(Math.PI * u / 180)], 0, angle, sea, 5);
      p.dash(tx, ty, tx, 277, sun);
      p.glow(tx, ty, 12, sea);
      p.text(622, 357, "20 × " + fmt(arm / 100, 3) + " ≈ " + fmt(moment, 2) + " N·m", 22, sea);
    },
    {
      label: "Yükün önkoldaki yeri",
      options: ["Elde", "Dirseğe yarı uzaklıkta"],
      results: [
        "Yükün moment kolu düşeyde sıfır, yatayda 30 cm. Yatay konumda en büyük moment 20 × 0,30 = 6 N·m.",
        "Yük ortadayken sarı çizgi yatay konumda 15 cm’ye ulaşır. En büyük moment 20 × 0,15 = 3 N·m.",
      ],
      captions: [null, [
        "Bu kez yük dirsekle elin tam ortasında. Ön kol düşeyken ağırlığın doğrultusu yine dirsekten geçiyor. Okun yerini, elin ucuyla karıştırma.",
        "Yük, dirsekten kol boyunca 15 cm uzakta. Düşeyden 30° ayrıldığında sarı çizgi bu 15 cm’nin ne kadarını kaplıyor?",
        "Kol yatayken kırmızı ok cetvelin ortasına denk gelir. 20 N ağırlığın momentini hesaplarken yükün bulunduğu noktayı kullan.",
      ]],
    },
  );
  add(
    "epidemiyoloji-ve-klinik-arastirma",
    "Atamayı sonuçtan önce yap",
    "Başlangıç özellikleri farklı on altı gönüllüyü önceden belirlenmiş bir atamayla iki gruba ayır.",
    [
      [
        "Başlangıç farkını gör",
        "Şekiller iki farklı başlangıç özelliğini kodlar. Hepsi önce tek bir gönüllü havuzunda görülür.",
      ],
      [
        "Atamanın sırasını izle",
        "Katılımcılar sonuçları henüz bilinmeden A ve B gruplarına ayrılır. Gösterim olası bir rastgele atama örneğidir.",
      ],
      [
        "Küçük grup farkını say",
        "Her iki grupta sekizer kişi bulunması özelliklerin de eşit dağılacağını garanti etmez. Karşılaştırmada bu örneklem dalgalanması hesaba katılır.",
      ],
    ],
    (p, t) => {
      const perm = p.choice
          ? [0, 3, 4, 7, 8, 11, 12, 15, 1, 2, 5, 6, 9, 10, 13, 14]
          : [0, 1, 2, 5, 6, 9, 10, 14, 3, 4, 7, 8, 11, 12, 13, 15],
        k = smooth(t);
      for (const i of seq(16)) {
        const ord = perm.indexOf(i),
          group = Math.floor(ord / 8),
          x = mix(252 + (i % 4) * 96, 92 + group * 388 + (ord % 4) * 69, k),
          y = mix(89 + Math.floor(i / 4) * 56, 125 + Math.floor((ord % 8) / 4) * 87, k);
        if (i % 2) p.dot(x, y, 13, sea);
        else
          p.path(
            [
              [x, y - 15],
              [x + 15, y + 12],
              [x - 15, y + 12],
            ],
            null,
            0,
            sun,
          );
      }
      p.labelPair(207, 307, "A grubu", "8 kişi", sea);
      p.labelPair(590, 307, "B grubu", "8 kişi", sky);
    },
    {
      label: "Katılımcıları gruplara ayır",
      options: ["Bir basit rastgele atama", "Özelliğe göre dengeli atama"],
      results: [
        "İlk atamada A’da beş üçgen ve üç daire, B’de üç üçgen ve beş daire bulunur.",
        "Örnekte başlangıç özelliğine göre dengeleme yapılınca her grupta dört üçgen ve dört daire vardır.",
      ],
      captions: [
        null,
        [
          "İki başlangıç özelliğini üçgen ve daire olarak ayır.",
          "Her özelliğin kendi içinden yarısı A grubuna, yarısı B grubuna yerleşir.",
          "Örnekte başlangıç özelliğine göre dengeleme yapılınca her grupta dört üçgen ve dört daire vardır.",
        ],
      ],
    },
  );
  add(
    "farmakokinetik",
    "Yarılanma sırasında hangi yarı gider?",
    "Kuramsal tek bölmeli bir modelde her eşit zaman aralığından sonra kalan miktarı gör.",
    [
      [
        "Bir başlangıç seç",
        "Kap, otuz iki eşit miktar birimiyle doludur. Model tek bölmeli ve birinci dereceden atılımlıdır.",
      ],
      [
        "Bir yarı ömür bekle",
        "İlk aralıkta miktar otuz ikiden on altıya, ikinci aralıkta on altıdan sekize iner.",
      ],
      [
        "Eşit zamanları karşılaştır",
        "Üçüncü aralık sonunda dört birim kalır. Eşit sürede kaybolan kesir aynıdır, mutlak miktar küçülür.",
      ],
    ],
    (p, t) => {
      const left = (p.choice ? 16 : 32) * 2 ** (-3 * t);
      p.tank(188, 73, 242, 217, left / 32);
      seq(3).forEach((i) => {
        const n = 16 / 2 ** i,
          y = 290 - (217 * n) / 32;
        p.dash(434, y, 502, y, sky);
        p.text(512, y, n + " birim", 17, sky, "left");
      });
      p.text(400, 345, fmt(3 * t, 1) + " yarı ömür     ·     " + fmt(left, 1) + " birim kalır", 23);
    },
    {
      label: "Modelde başlangıçtaki işaret miktarı",
      options: ["32 birim", "16 birim"],
      results: [
        "Üç yarı ömür sonra 32 birimlik işaretin 4 birimi kalır.",
        "Aynı yarılanma kuralı 16 birimlik işareti 2 birime indirir. Başlangıç miktarı yarılansa da kalan oran sekizde birdir.",
      ],
      captions: [
        null,
        [
          "Kapta başlangıçta 16 birimlik kuramsal iz var.",
          "Her eşit süre, o anda kalanın yarısını götürür.",
          "Aynı yarılanma kuralı 16 birimlik işareti 2 birime indirir. Başlangıç miktarı yarılansa da kalan oran sekizde birdir.",
        ],
      ],
    },
  );
  add(
    "tibbi-goruntuleme-fizigi",
    "Bir yankıya iki yol sığar",
    "Bir ses darbesi gönder. Üstte darbenin nerede olduğunu, altta saatin ne kadar ilerlediğini görüyorsun. İki denemede de sesin hızı 1,54 mm/µs. Bir mikrosaniye, saniyenin milyonda biri.",
    [
      ["Saati başlat", "Sarı iz, darbenin probun yüzünden uzaklaştığı bölümü gösterir. İzin en sağındaki sınır yansıtıcı yüzey. Saat 10 µs gösterirken darbe nerede?"],
      ["Dönüşü ayır", "Yüzeyden geri yansıyan sesin izini görebilmen için dönüşü biraz aşağıda çizdik. İki yolun da uzunluğu aynı. Yüzeye varıldığı anda prob henüz bir yankı duymadı."],
      ["Uzaklığı çıkar", "İlk kayıt, darbe gönderildiğinde oluştu. İkinci kayıt geri gelen yankı. Aradaki süreyi hızla çarptığında iki yolun toplamını bulursun."],
    ],
    (p, t) => {
      // İki iz aynı ışın yolunu gösterir. Saat ve cetvel her iki koşulda ortaktır.
      const us = t * 40, oneWay = p.choice ? 10 : 20;
      const x = 129, X = x + 27 * oneWay, reach = Math.min(us, oneWay);
      const back = Math.max(0, Math.min(us - oneWay, oneWay));
      const done = us >= 2 * oneWay, col = us < oneWay ? sun : sea;
      p.text(47, 38, fmt(us) + " µs", 24, col, "left");
      p.text(407, 38, us < oneWay ? "Gidiş" : done ? "Yankı kaydedildi" : "Dönüş", 24, col);
      p.box(x, 72, X - x, 135, deep);
      p.box(X, 72, 751 - X, 135, stone);
      for (let j = 0; j < 190; j++) p.dot(142 + (j * 53 % 596), 79 + (j * 71 % 119), 1 + (j % 3), "#bdeaff17");
      p.line(X, 70, X, 209, red, 4);
      p.box(49, 94, 76, 90, water, sky, 12);
      p.text(87, 139, "Prob", 22, white);
      p.line(x, 95, x, 183, sky, 6);
      p.arrow(x, 110, x + 27 * reach, 110, sun, 3);
      p.arrow(X, 169, X - 27 * back, 169, sea, 3);
      if (!done) {
        const q = us < oneWay ? x + 27 * reach : X - 27 * back;
        const y = us < oneWay ? 110 : 169;
        p.glow(q, y, 14, col);
        p.trace(f => [q + f * 17, y - (1 - f * f) * wave(1.6 * f) * 25], -1, 1, white, 3.5, 48);
      }
      p.line(x, 225, X, 225, faint);
      for (const z of [x, X]) p.line(z, 216, z, 233, faint);
      p.text((x + X) / 2, 248, fmt(oneWay * 1.54) + " mm", 23, white);
      p.text(73, 299, "Kayıt", 20, faint);
      const screen = u => x + 15 * u;
      p.line(x, 300, screen(40), 300, dim);
      p.trace(u => [screen(u), 300 - 25 * Math.cos(4 * u) * Math.exp(-u * u)], -2, 2, sun, 3);
      if (done) {
        p.trace(u => [screen(2 * oneWay + u), 300 - 19 * Math.cos(4 * u) * Math.exp(-u * u)], -2, 2, sea, 3);
      }
      p.line(screen(us), 272, screen(us), 321, white, 2);
      for (const mark of [0, 10, 20, 30, 40]) {
        p.text(screen(mark), 340, mark + " µs", 19, faint);
      }
      p.text(400, 380, done ? "Yankı süresi   " + 2 * oneWay + " µs   ·   Toplam yol   " + fmt(oneWay * 3.08) + " mm" :
        "Alınan yol   " + fmt((reach + back) * 1.54) + " mm", 23, col);
    },
    {
      label: "Yansıtıcı yüzeyin uzaklığı",
      options: ["Uzak yüzey", "Yarı uzaklık"],
      results: [
        "Yankı 40 µs sonra geldi. Toplam yol 61,6 mm, yüzeyin proba uzaklığı bunun yarısı olan 30,8 mm.",
        "Yankı 20 µs sonra geldi. Toplam yol 30,8 mm, yüzeyin proba uzaklığı 15,4 mm. Saat çalışmaya devam etti.",
      ],
      captions: [null, [
        "Sınır artık cetvelin ortasında. Sarı izin yüzeye varması kaç mikrosaniye sürüyor? Sesin hızı yine aynı.",
        "Gidiş 10 µs sürdü. Dönüşte turkuaz çizgiyi takip et. İkinci kayıt oluşunca saat ilerlemeyi sürdürüyor.",
        "Saatin son değerini okursan geç kalırsın. İki kaydın arasındaki süreyi cetvelden oku. Darbe bu sürede iki kez aynı uzaklığı geçti.",
      ]],
    },
  );
  publish();
})();
