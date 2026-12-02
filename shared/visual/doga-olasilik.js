/* Sonlu örnek uzayları, örneklem değişkenliği ve çizge kanıtları. */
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
  add(
    "ayrik-olasilik-dagilimlari",
    "On altı sonucu beş kutuya topla",
    "Dört adil para atışının bütün sonuçlarını yazı sayısına göre yeniden yerleştir.",
    [
      [
        "Olası dizileri gör",
        "Dört atışın 16 eş olasılıklı sonucu var. Her ince şeritte dört yüz, yazı için sarı ve tura için mavi olarak kodlanır.",
      ],
      [
        "Yazıları say",
        "Şeritler, üzerlerindeki sarı nokta sayısına göre beş ayrı yığına kayar. Aynı sayı, farklı atış sıralarından gelebilir.",
      ],
      [
        "Kütleyi oku",
        "İki yazılı şeritler altı tanedir. Tam iki yazı olasılığı 6/16, dört yazı olasılığı ise 1/16'dır.",
      ],
    ],
    (p, t) => {
      const filled = [0, 0, 0, 0, 0],
        k = smooth(t);
      for (const i of seq(16)) {
        const bits = seq(4).map((j) => (i >> j) & 1),
          n = bits.reduce((a, b) => a + b),
          slot = filled[n]++,
          x = mix(139 + (i % 4) * 163, 112 + n * 141, k),
          y = mix(83 + Math.floor(i / 4) * 55, 263 - slot * 29, k);
        p.box(x - 32, y - 9, 64, 18, deep, dim, 6);
        bits.forEach((b, j) => p.dot(x - 22 + j * 15, y, 4.6, b ? sun : sky));
      }
      for (const i of seq(5)) p.text(112 + 141 * i, 311, i + " yazı", 17);
      p.text(400, 359, "1  :  4  :  6  :  4  :  1", 22, sun);
    },
  );
  add(
    "bayes-olasilik",
    "Uyarı alan düğmeleri tek sıraya al",
    "Bir atölyedeki yüz düğmeden bazıları kusurlu. Denetim uyarısı geldikten sonra ilgilendiğin grubun sınırını yeniden çiz.",
    [
      [
        "Partinin tamamını say",
        "Daireler sağlam, elmaslar kusurlu düğmeleri gösterir. Başlangıç kusurlu oranını seçerek aynı denetleyiciyi iki partide sınayabilirsin.",
      ],
      [
        "Uyarıları ayır",
        "Denetleyici kusurluların yüzde 80'ine ve sağlamların yüzde 10'una uyarı verir. Sarı çerçeveli grubun içinde iki tür de vardır.",
      ],
      [
        "Paydayı değiştir",
        "Uyarı sonrası kusur payı için payda bütün parti değil, çerçevedeki düğmelerdir. İlk partide 8/17, diğerinde 24/31 çıkar.",
      ],
    ],
    (p, t) => {
      const bad = p.choice ? 30 : 10,
        tp = 0.8 * bad,
        fp = (100 - bad) * 0.1,
        n = tp + fp,
        k = smooth(t);
      p.box(492, 78, 226, 211, deep, sun, 12);
      p.text(606, 55, "Uyarı alanlar", 18, sun);
      let yCount = 0,
        other = 0;
      for (const i of seq(100)) {
        const defect = i < bad,
          flag = defect ? i < tp : i - bad < fp,
          idx = flag ? yCount++ : other++,
          startI = (i * 37) % 100;
        const x = mix(91 + (startI % 10) * 27, flag ? 517 + (idx % 6) * 34 : 67 + (idx % 12) * 31, k),
          y = mix(
            90 + Math.floor(startI / 10) * 20,
            flag ? 109 + Math.floor(idx / 6) * 30 : 99 + Math.floor(idx / 12) * 24,
            k,
          );
        if (defect)
          p.path(
            [
              [x, y - 5.5],
              [x + 5.5, y],
              [x, y + 5.5],
              [x - 5.5, y],
            ],
            null,
            0,
            red,
          );
        else p.dot(x, y, 4.3, sky);
      }
      p.text(400, 344, "Uyarı alanlarda kusur   " + tp + " / " + n + "  ≈  %" + fmt((100 * tp) / n, 1), 21);
    },
    { label: "Başlangıçtaki kusurlu oranı", options: ["%10", "%30"] },
  );
  add(
    "hipotez-testi-ve-guven-araligi",
    "Hedef sabit, aralık hareketli",
    "Tek bir evren ortalamasından gelen yeni örneklemler için alt ve üst sınırları sırayla aç.",
    [
      [
        "Gerçek ortalamayı sabitle",
        "Sarı düşey çizgi örneklemi üreten modelin ortalamasıdır. Standart hatayı bildiğimiz normal ölçüm modelini kullanıyoruz.",
      ],
      [
        "Yeniden örnekle",
        "Her satır ayrı bir örneklem ortalaması ve onun ±1,96 standart hatalık aralığıdır. Bazı aralıklar sabit çizgiye ulaşmaz.",
      ],
      [
        "Kapsamayı yorumla",
        "Yüzde 95 uzun dönemli yöntem özelliğidir. Bu seçilmiş on örnekteki kapsama sayısı tam yüzde 95 olmak zorunda değildir.",
      ],
    ],
    (p, t) => {
      const z = [0.45, -1.05, 1.39, -0.4, 2.16, 0.72, -1.55, -0.21, 0.22, 1.06],
        x = (u) => 390 + 70 * u;
      p.dash(x(0), 49, x(0), 301, sun);
      let cover = 0,
        n = 0;
      z.forEach((v, i) => {
        const k = phase(t, i * 0.084, i * 0.084 + 0.19);
        if (!k) return;
        n++;
        if (Math.abs(v) <= 1.96) cover++;
        const y = 66 + i * 24,
          col = Math.abs(v) <= 1.96 ? sea : red,
          L = x(v - 1.96 * k),
          R = x(v + 1.96 * k);
        p.line(L, y, R, y, col, 3);
        p.line(L, y - 5, L, y + 5, col, 2);
        p.line(R, y - 5, R, y + 5, col, 2);
        p.dot(x(v), y, 4.5, white);
      });
      p.text(
        400,
        349,
        n
          ? "Gösterilen örneklerde kapsayan aralık   " + cover + " / " + n
          : "Sarı çizgi • modelin gerçek ortalaması",
        21,
      );
    },
  );
  const normalQuantiles = seq(121).map((i) => {
    const u = (i + 0.5) / 121;
    let a = -4,
      b = 4;
    for (let j = 0; j < 16; j++) {
      const z = (a + b) / 2;
      const v = Math.abs(z),
        h = 1 / (1 + 0.2316419 * v),
        tail =
          (Math.exp((-v * v) / 2) / Math.sqrt(tau)) *
          h *
          (0.31938153 + h * (-0.356563782 + h * (1.781477937 + h * (-1.821255978 + h * 1.330274429))));
      const cdf = z > 0 ? 1 - tail : tail;
      if (cdf < u) a = z;
      else b = z;
    }
    return (a + b) / 2;
  });
  add(
    "normal-dagilim",
    "Dağılımı iki cetvel arasında taşı",
    "Aynı ölçümleri önce milimetre, sonra standart sapma birimleriyle göster. Bir ölçümün sırası değişiyor mu?",
    [
      [
        "Ölçü cetvelini yerleştir",
        "Örnekte ortalama 50 mm ve standart sapma 5 mm. Boncukların birlikte oluşturduğu profil normal dağılımı yaklaşık örnekler.",
      ],
      [
        "Önce merkezi çıkar",
        "Ölçümler kendi ortalamalarına göre kaydırılır. Renkli iki çizgi ortalamanın bir standart sapma altını ve üstünü işaretler.",
      ],
      [
        "Standart sapmaya böl",
        "45, 50 ve 55 mm sırasıyla −1, 0 ve +1 standart puana karşılık gelir. Ölçek değişir, iki çizgi arasındaki gözlemler aynı kalır.",
      ],
    ],
    (p, t) => {
      const k = smooth(t),
        mean = mix(375, 420, k),
        unit = mix(88, 65, k);
      const bins = new Map();
      for (const i of seq(121)) {
        const z = normalQuantiles[i],
          bin = Math.round(z * 6),
          count = bins.get(bin) || 0;
        bins.set(bin, count + 1);
        const x = mean + (unit * bin) / 6,
          y = 259 - count * 10;
        p.dot(x, y, 4.4, Math.abs(z) <= 1 ? sea : sky);
      }
      for (const z of [-1, 0, 1]) {
        const x = mean + unit * z;
        p.dash(x, 107, x, 273, z ? sun : faint);
        p.text(x, 292, k < 0.5 ? 50 + 5 * z + " mm" : String(z), 18);
      }
      p.text(400, 351, k < 0.5 ? "Ölçü birimi • milimetre" : "Standart puan  z = (x − 50) / 5", 22);
    },
  );
  add(
    "rastgele-yuruyus",
    "İki adım geri dönmeye yeter mi?",
    "Aynı noktadan başlayan dört adımlık bütün eş olasılıklı yürüyüşleri bir zaman şeridine yerleştir.",
    [
      [
        "Bir adım at",
        "Her yürüyüşçü sağa veya sola bir birim ilerler. Yatay yön konumu, aşağı doğru ilerleyiş ise geçen adım sayısını gösterir.",
      ],
      [
        "Yolları aç",
        "Konuma farklı yollardan ulaşılabilir. Çakışan yolların sayısı arttıkça çizgi kalınlaşır.",
      ],
      [
        "Başlangıcı yeniden bul",
        "Dört adımda başlangıca dönen altı yol vardır. İlk adımların birbirini götürmesi tek olasılık değildir.",
      ],
    ],
    (p, t) => {
      const xy = (pos, step) => [400 + 72 * pos, 61 + 57 * step];
      let counts = new Map([[0, 1]]);
      for (const i of seq(4)) {
        const next = new Map(),
          k = phase(4 * t, i, i + 1);
        for (const [s, n] of counts)
          for (const d of [-1, 1]) {
            next.set(s + d, (next.get(s + d) || 0) + n);
            if (!k) continue;
            const a = xy(s, i),
              b = xy(s + d, i + 1);
            p.line(...a, mix(a[0], b[0], k), mix(a[1], b[1], k), d > 0 ? sea : sky, 1.5 + n);
            if (i === Math.min(3, Math.floor(4 * t))) p.dot(mix(a[0], b[0], k), mix(a[1], b[1], k), 4, sun);
          }
        counts = next;
      }
      p.dash(400, 62, 400, 301, dim);
      p.dot(400, 61, 7, sun);
      if (t > 0.93) p.dot(400, 289, 9, sun);
      p.text(400, 348, "Dört adım sonunda dönüş  6 / 16", 22);
    },
  );
  add(
    "regresyon-ve-korelasyon",
    "Hataların kareleri hangi doğruyu seçer?",
    "Altı ölçümün düşey artıklarını alanı ölçülebilen karelere dönüştür.",
    [
      [
        "Aday doğruyu gör",
        "Sarı çizgi, noktaların x değerlerinden y için tahmin üretir. Her noktanın çizgiye düşey uzaklığı artıktır.",
      ],
      [
        "Karelere dönüştür",
        "Her artığın büyüklüğünü bir karenin kenarı yap. Yanları farklı karelerin alanları aynı birimde toplanabilir.",
      ],
      [
        "Eğimi yerine getir",
        "Animasyon sıradan en küçük kareler doğrusuna ulaşır. Toplam kare alanı başlangıca göre küçülür, fakat her tek artık küçülmek zorunda değildir.",
      ],
    ],
    (p, t) => {
      const xs = [0, 1, 2, 3, 4, 5],
        ys = [1, 1.1, 2.6, 2.2, 3.8, 3.6],
        mx = 2.5,
        my = ys.reduce((a, b) => a + b) / 6,
        m = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / 17.5,
        beta = mix(-0.05, m, t),
        X = (x) => 154 + 92 * x,
        Y = (y) => 268 - 44 * y;
      let rss = 0;
      xs.forEach((x, i) => {
        const pred = my + beta * (x - mx),
          h = Y(ys[i]) - Y(pred),
          col = h > 0 ? sky : red;
        rss += (ys[i] - pred) ** 2;
        p.box(
          X(x),
          Math.min(Y(pred), Y(ys[i])),
          Math.abs(h),
          Math.abs(h),
          h > 0 ? "#273e53" : "#573e40",
          col,
          0,
        );
        p.line(X(x), Y(pred), X(x), Y(ys[i]), col, 3);
        p.dot(X(x), Y(ys[i]), 6, white);
      });
      p.line(X(-0.3), Y(my + beta * (-0.3 - mx)), X(5.5), Y(my + beta * (5.5 - mx)), sun, 3);
      p.text(400, 347, "Artık kareleri toplamı   " + fmt(rss, 2), 22);
    },
  );
  add(
    "veri-ve-ornekleme",
    "Gölün neresine kepçe indirdin?",
    "Bir göldeki sıcak ve serin ölçüm noktalarını tara. Kıyıdan alınan örneği gölü boydan boya geçen örnekle karşılaştır.",
    [
      [
        "Evreni tanı",
        "Hayalî gölün yüzeyi kırk eş alanlı hücreye ayrılmış. Sığ kıyı şeridinin suyu iç kesime göre sıcaktır.",
      ],
      [
        "Ölçüm yolunu seç",
        "Bir yol yalnız sıcak kıyıdan geçer. Diğer yol aynı sayıda ölçümle dört farklı sıraya uğrar.",
      ],
      [
        "Ortalama farkını oku",
        "İki örneklem de on noktadan oluşur. Ortalama farkı, seçimin göl içindeki temsilinden kaynaklanır.",
      ],
    ],
    (p, t) => {
      let pop = 0,
        sum = 0,
        n = 0;
      const stop = Math.floor(9 * t);
      for (const j of seq(4))
        for (const i of seq(10)) {
          const v = 22 - 1.9 * j + ((i + 2 * j) % 3) * 0.3,
            picked = i <= stop && j === (p.choice ? i % 4 : 0);
          pop += v;
          if (picked) {
            sum += v;
            n++;
          }
          const x = 96 + i * 65,
            y = 102 + j * 47;
          p.box(
            x - 24,
            y - 16,
            49,
            33,
            ["#946654", "#627675", "#477681", "#395a75"][j],
            picked ? sun : null,
            8,
          );
          if (picked) p.dot(x, y, 5, sun);
        }
      p.text(400, 330, "Örnek  " + fmt(sum / n) + " °C      Gölün tamamı  " + fmt(pop / 40) + " °C", 21);
    },
    { label: "Ölçüm yolu", options: ["Sığ kıyı", "Göl boyunca"] },
  );
  add(
    "kombinatorik-ve-sayma",
    "Bir tokalaşmayı iki kez mi saydın?",
    "Altı kişinin her çifti arasına tek bir bağ çek. Bir kişinin kendi kendisiyle veya aynı çiftle yeniden eşleşmesini önle.",
    [
      ["İlk kişiyi seç", "A kişisi başka beş kişiyle eşleşebilir. İlk beş bağ A'nın çevresinde görünür."],
      [
        "Sırayı devam ettir",
        "B'nin A ile olan bağı zaten çizildi. B yalnız dört yeni bağ ekler; sonraki kişiler üç, iki ve bir bağ ekler.",
      ],
      [
        "İki sayımı birleştir",
        "Toplam 5 + 4 + 3 + 2 + 1 = 15 olur. Altı kişinin beşer seçeneğini sayıp ikiye bölmek de aynı sonucu verir.",
      ],
    ],
    (p, t) => {
      const nodes = seq(6).map((i) => [
        400 + 158 * Math.cos((tau * i) / 6 - 0.5),
        181 + 106 * Math.sin((tau * i) / 6 - 0.5),
      ]);
      let count = 0;
      for (const i of seq(6))
        for (let j = i + 1; j < 6; j++) {
          const k = phase(15 * t, count, count + 1);
          if (k) {
            const a = nodes[i],
              b = nodes[j];
            p.line(...a, mix(a[0], b[0], k), mix(a[1], b[1], k), [sea, sky, sun, red, pink][i], 2.5);
          }
          count++;
        }
      nodes.forEach(([x, y], i) => {
        p.dot(x, y, 14, deep, white);
        p.text(x, y, String.fromCharCode(65 + i), 15);
      });
      p.text(400, 345, "Tamamlanan çiftler  " + Math.floor(15 * t) + " / 15", 23);
    },
  );
  add(
    "pascal-ucgeni",
    "Bir hücreye kaç yol var?",
    "Yalnız sağ alta veya sol alta ilerlenebilen bir üçgende bir hedef seç ve oraya ulaşan yolların hepsini çiz.",
    [
      [
        "Zirveden başla",
        "Her adımın yalnız iki yönü var. Dört adımda ikinci iç hücreye varmak için iki sağ ve iki sol adım gerekir.",
      ],
      [
        "Son adımı ayır",
        "Hedefe giriş iki üst komşudan biridir. Altı yolun üçü soldaki, üçü sağdaki komşudan gelir.",
      ],
      [
        "Katsayıyı gör",
        "Komşuların yol sayılarını toplamak hücrenin değerini verir: 3 + 3 = 6. Pascal kuralı bütün satırlarda aynı yolu izler.",
      ],
    ],
    (p, t) => {
      const xy = (step, r) => [400 + 55 * (2 * r - step), 66 + 55 * step];
      for (const j of seq(5))
        for (const i of seq(j + 1)) {
          const a = xy(j, i);
          if (j < 4) {
            p.line(...a, ...xy(j + 1, i), dim, 1);
            p.line(...a, ...xy(j + 1, i + 1), dim, 1);
          }
          p.dot(...a, 4, faint);
        }
      const masks = seq(16).filter((n) => seq(4).reduce((s, i) => s + ((n >> i) & 1), 0) === 2);
      masks.forEach((mask, j) => {
        let r = 0;
        const k = phase(6 * t, j, j + 1);
        if (!k) return;
        for (const step of seq(4)) {
          const a = xy(step, r),
            f = phase(4 * k, step, step + 1);
          r += (mask >> step) & 1;
          const b = xy(step + 1, r);
          if (f)
            p.line(
              a[0] + (j - 2.5) * 1.9,
              a[1],
              mix(a[0], b[0], f) + (j - 2.5) * 1.9,
              mix(a[1], b[1], f),
              mask & 8 ? sky : sea,
              2,
            );
        }
      });
      p.dot(...xy(4, 2), 10, sun);
      p.text(400, 350, "Hedefe tamamlanan yol  " + Math.floor(6 * t) + " / 6", 23);
    },
  );
  add(
    "cizge-teorisi",
    "Kalemi kaldırmadan beş köprüyü geç",
    "Dört adayı bağlayan beş köprünün her birini bir kez kullanan yolu elinle ilerlet.",
    [
      [
        "Tek dereceli adaları bul",
        "A ve C adalarında üçer köprü ucu, B ve D adalarında ikişer uç var. Bağlı çizgede tam iki düğüm tek derecelidir.",
      ],
      [
        "Girişle çıkışı eşle",
        "Ara bir adaya girmek ve oradan çıkmak iki farklı köprü kullanır. Yol bir köprüyü kullandığında rengi değişir.",
      ],
      [
        "Uçları kontrol et",
        "A’dan başlayıp C’de biten tur beş köprüyü birer kez geçer. Açık Euler yolunun iki ucu tek dereceli düğümlerdir.",
      ],
    ],
    (p, t) => {
      const pts = [
          [216, 179],
          [398, 68],
          [581, 181],
          [398, 271],
        ],
        edges = [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 0],
          [0, 2],
        ],
        k = t * 5;
      p.box(66, 49, 669, 253, water, null, 22);
      edges.forEach(([i, j], r) => {
        const a = pts[i],
          b = pts[j],
          f = phase(k, r, r + 1);
        p.line(...a, ...b, stone, 12);
        if (f) p.line(...a, mix(a[0], b[0], f), mix(a[1], b[1], f), sun, 5);
      });
      pts.forEach(([x, y], i) => {
        p.ellipse(x, y, 29, 18, deep, sea, 2);
        p.text(x, y, ["A", "B", "C", "D"][i], 17);
      });
      const idx = Math.min(4, Math.floor(k)),
        a = pts[edges[idx][0]],
        b = pts[edges[idx][1]],
        f = k - idx;
      p.dot(mix(a[0], b[0], f), mix(a[1], b[1], f) - 8, 6, red);
      p.text(400, 348, "Geçilen köprü  " + Math.floor(k) + " / 5", 22);
    },
  );
  publish();
})();
