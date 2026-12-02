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
    "Diyaframın aşağı hareketini akciğer kesitindeki genişlemeyle birlikte izle.",
    [
      [
        "Kubbenin yerini bul",
        "Gevşek diyafram göğüs boşluğuna doğru kubbeleşir. Mavi sınırlar akciğerleri şematik olarak gösterir.",
      ],
      [
        "Hacmi aç",
        "Diyafram kasılıp alçalırken göğüs boşluğunun hacmi artar. Basınç farkı havayı içeri yöneltir.",
      ],
      [
        "Çıkışı izle",
        "Diyafram gevşerken kubbe yeniden yükselir. Sakin soluk vermede akciğerlerin elastik geri çekilmesi de önem taşır.",
      ],
    ],
    (p, t) => {
      const k = (1 - Math.cos(tau * t)) / 2;
      for (const s of [-1, 1]) {
        const x = 400 + s * 72;
        p.ellipse(x, 183 + 13 * k, 44 + 7 * k, 86 + 17 * k, water, sky, 3, s * 0.17);
        p.line(400, 117, x, 152, sky, 9);
        for (const j of [-1, 0, 1]) p.line(x, 152, x + j * 25, 194 + k * 19, sky, 3);
      }
      p.line(400, 60, 400, 117, sky, 11);
      const d = (x) => 290 + 29 * k - (1 - k) * 39 * Math.sin((Math.PI * (x - 237)) / 326);
      p.trace((x) => [x, d(x)], 237, 563, red, 8);
      p.dash(250, 288, 550, 288, dim);
      p.arrow(459, t < 0.5 ? 60 : 105, 459, t < 0.5 ? 106 : 60, sun);
      p.text(400, 355, t < 0.5 ? "Soluk alma • diyafram alçalır" : "Soluk verme • diyafram yükselir", 21);
    },
  );
  add(
    "bagisiklik-ve-mikrobiyoloji",
    "Bellekte kalan hücreler",
    "İki karşılaşmanın arasındaki dönemde aynı özgüllükteki hücre grubunun nasıl değişebildiğini izle.",
    [
      [
        "İlk karşılaşmayı işaretle",
        "Şemadaki tek hücre belirli bir işareti tanıyan grubu temsil eder. Gösterim zamanı ve sayıları ölçeklendirmez.",
      ],
      [
        "Yanıtın ardından say",
        "Grup önce büyür, ardından küçülür. Bu aşamada az sayıda uzun ömürlü bellek hücresi kalabilir.",
      ],
      [
        "İkinci karşılaşmayı oku",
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
        [0.84, 29],
        [1, 22],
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
        const a = i * 2.39996,
          r = Math.sqrt(i) * 13.5,
          x = 237 + 1.35 * r * Math.cos(a),
          y = 171 + r * Math.sin(a),
          s = n < 5 ? 15 : 10;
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
        [0.63, "II"],
      ]) {
        p.dash(X(v), 90, X(v), 251, dim);
        p.text(X(v) + 4, 272, name, 18, sun);
      }
      p.trace((u) => [X(u), Y(size(u))], 0, t, sea, 3, 100);
      p.dot(X(t), Y(size(t)), 6, sun);
      p.text(568, 67, "Grubun zaman içindeki izi", 17);
      p.text(591, 297, "I ve II • karşılaşma anları", 16, faint);
      p.text(
        400,
        349,
        t < 0.51
          ? "İlk karşılaşma ve yanıt"
          : t < 0.64
            ? "İki karşılaşma arasında bellek hücreleri kalır"
            : "İkinci karşılaşmada yanıt daha hızlı büyür",
        20,
        sun,
      );
    },
  );
  add(
    "biyomekanik-ve-eklem-kaldiraci",
    "Kasın çekiş çizgisini uzat",
    "Önkolun yataya göre açısını değiştir ve dirseğe göre yükün dik moment kolunu ölç.",
    [
      [
        "Dönme noktasını işaretle",
        "Dirsek eklemi sabit dönme noktasıdır. Elde tutulan yükün ağırlığı her konumda düşey aşağı etkir.",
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
      const X = 256 + 215 * Math.cos(a),
        Y = 276 - 215 * Math.sin(a);
      p.line(186, 102, 256, 276, stone, 21);
      p.line(256, 276, X, Y, sky, 18);
      p.dot(256, 276, 15, sun);
      p.box(X - 14, Y - 12, 28, 24, red);
      p.dash(X, Y, X, 305, faint);
      p.arrow(X + 6, Y + 2, X + 6, Y + 72, red, 4);
      p.dash(256, 311, X, 311, sun);
      p.text(400, 357, "Yük momenti / yatay konumdaki moment = " + fmt(Math.cos(a), 2), 20);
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
      const perm = [0, 1, 2, 5, 6, 9, 10, 14, 3, 4, 7, 8, 11, 12, 13, 15],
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
      const left = 32 * 2 ** (-3 * t);
      p.tank(188, 73, 242, 217, left / 32);
      seq(3).forEach((i) => {
        const n = 16 / 2 ** i,
          y = 290 - (217 * n) / 32;
        p.dash(434, y, 502, y, sky);
        p.text(512, y, n + " birim", 17, sky, "left");
      });
      p.text(400, 345, fmt(3 * t, 1) + " yarı ömür     ·     " + fmt(left, 1) + " birim kalır", 23);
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
      const x = 150 + 490 * (1 - Math.abs(2 * t - 1));
      p.box(154, 97, 488, 157, water);
      p.box(641, 97, 66, 157, stone);
      p.box(113, 122, 34, 104, sky, faint, 12);
      p.line(641, 95, 641, 256, red, 4);
      p.dash(151, 175, 641, 175, faint);
      p.trace(
        (f) => [x + 22 * f - 11, 175 + 18 * Math.sin(Math.PI * f) * wave(2 * f)],
        0,
        1,
        t < 0.5 ? sun : sea,
        4,
        30,
      );
      p.text(400, 299, t < 0.5 ? "Gidiş" : "Dönüş", 22, t < 0.5 ? sun : sea);
      p.text(400, 343, "d = c Δt / 2", 25);
    },
  );
  publish();
})();
