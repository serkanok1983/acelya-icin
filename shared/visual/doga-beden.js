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
    "Dirsekten yükün doğrultusuna",
    "Önkolun yataya göre açısını değiştir ve dirseğe göre yükün dik moment kolunu ölç.",
    [
      [
        "Dönme noktasını işaretle",
        "Dirsek eklemi sabit dönme noktasıdır. Önkola etkiyen yükün ağırlığı her konumda düşey aşağı etkir.",
      ],
      [
        "Dik uzaklığı çiz",
        "Sarı kesik, dirsekten ağırlığın etkime doğrultusuna yatay uzaklığı gösterir. Önkol yükseldikçe bu mesafe kısalır.",
      ],
      [
        "Momenti karşılaştır",
        "Önkol yatayken yük momenti en büyüktür, düşeye yaklaşırken azalır. Gösterim yalnız yükün dirseğe göre momentini hesaplar.",
      ],
    ],
    (p, t) => {
      const a = 1.36 * t;
      const handX = 256 + 215 * Math.cos(a),
        handY = 276 - 215 * Math.sin(a);
      const arm = p.choice ? 0.5 : 1,
        X = mix(256, handX, arm),
        Y = mix(276, handY, arm);
      p.line(186, 102, 256, 276, stone, 21);
      p.line(256, 276, handX, handY, sky, 18);
      p.dot(256, 276, 15, sun);
      p.box(X - 14, Y - 12, 28, 24, red);
      p.dash(X, Y, X, 305, faint);
      p.arrow(X + 6, Y + 2, X + 6, Y + 72, red, 4);
      p.dash(256, 311, X, 311, sun);
      p.text(400, 357, "Elde yatay referansa göre moment · " + fmt(arm * Math.cos(a), 2), 20);
    },
    {
      label: "Yükün önkoldaki yeri",
      options: ["Elde", "Dirseğe yarı uzaklıkta"],
      results: [
        "Eldeki yükün moment kolu, yatay konumda en uzundur.",
        "Aynı ağırlık dirseğe yarı uzaklıkta tutulduğunda her açıda yük momenti yarıya iner.",
      ],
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
    "Bir yankının gidiş dönüşünü ayır",
    "Doku kesitindeki tek bir yansıtıcıya gönderilen soyut ses darbesinin iki yolunu izle.",
    [
      [
        "Gönderimi başlat",
        "Darbe soldaki dönüştürücüden çıkar. Burada ses hızının bütün ortamda sabit olduğu kabul edilir.",
      ],
      [
        "Yansımayı bul",
        "Doku sınırına ulaşan enerjinin bir bölümü geri yansır. İzdeki renk değişimi gidiş ve dönüşü ayırt eder.",
      ],
      [
        "Derinliği hesapla",
        "Geçen süre iki yolu içerir. Derinlik, hız ile gidiş dönüş süresinin çarpımının yarısıdır.",
      ],
    ],
    (p, t) => {
      const span = p.choice ? 245 : 490,
        u = Math.min(1, (t * 490) / span),
        x = 150 + span * (1 - Math.abs(2 * u - 1));
      p.box(154, 97, span - 2, 157, water);
      p.box(151 + span, 97, 66, 157, stone);
      p.box(113, 122, 34, 104, sky, faint, 12);
      p.line(151 + span, 95, 151 + span, 256, red, 4);
      p.dash(151, 175, 151 + span, 175, faint);
      p.trace(
        (f) => [x + 22 * f - 11, 175 + 18 * Math.sin(Math.PI * f) * wave(2 * f)],
        0,
        1,
        u < 0.5 ? sun : sea,
        4,
        30,
      );
      p.text(400, 299, u < 0.5 ? "Gidiş" : u >= 1 ? "Yankı ulaştı" : "Dönüş", 22, u < 0.5 ? sun : sea);
      p.text(400, 343, "d = c Δt / 2", 25);
    },
    {
      label: "Yansıtıcı yüzeyin uzaklığı",
      options: ["Uzak yüzey", "Yarı uzaklık"],
      results: [
        "Darbe aynı yolu gidişte ve dönüşte kat eder.",
        "Yüzey yarı uzaklığa gelince yankı aynı hızla süren saatte başlangıç süresinin yarısında geri döner.",
      ],
    },
  );
  publish();
})();
