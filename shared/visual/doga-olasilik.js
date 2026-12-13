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
    "Atış sonuçlarını kutulara topla",
    "Adil para atışlarının bütün sonuçlarını yazı sayısına göre yeniden yerleştir.",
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
      const tosses = p.choice ? 3 : 4;
      const filled = [0, 0, 0, 0, 0],
        k = smooth(t);
      for (const i of seq(2 ** tosses)) {
        const bits = seq(tosses).map((j) => (i >> j) & 1),
          n = bits.reduce((a, b) => a + b),
          slot = filled[n]++,
          x = mix(139 + (i % 4) * 163, 112 + n * 141, k),
          y = mix(83 + Math.floor(i / 4) * 55, 263 - slot * 29, k);
        p.box(x - 32, y - 9, 64, 18, deep, dim, 6);
        bits.forEach((b, j) => p.dot(x - 22 + j * 15, y, 4.6, b ? sun : sky));
      }
      for (const i of seq(tosses + 1)) p.text(112 + 141 * i, 311, i + " yazı", 17);
      p.text(400, 359, p.choice ? "1 : 3 : 3 : 1" : "1 : 4 : 6 : 4 : 1", 22, sun);
    },
    {
      label: "Adil para atışlarının sayısı",
      options: ["Dört atış", "Üç atış"],
      results: [
        "On altı eş olasılıklı dizilişin altısı iki yazı içerir. Beş sütuna 1, 4, 6, 4, 1 diziliş düşer.",
        "Üç atışın sekiz dizilişi dört sütunda 1, 3, 3, 1 olarak toplanır. Bir ve iki yazı eşit olasılığa sahiptir.",
      ],
      captions: [
        null,
        [
          "Sekiz kartın her birinde üç atışın sıralı sonucu yer alır.",
          "Yazı sayısı aynı olan dizilişler aynı sütunda toplanır.",
          "Üç atışın sekiz dizilişi dört sütunda 1, 3, 3, 1 olarak toplanır. Bir ve iki yazı eşit olasılığa sahiptir.",
        ],
      ],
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
      p.text(194, 55, t < 0.9 ? "Parti" : "Uyarı almayanlar", 20, faint);
      if (t < 0.9) p.text(400, 344, "Kusurlu " + bad + "   ·   Sağlam " + (100 - bad), 22);
      else p.text(400, 344, "Uyarı alanlarda kusur   " + tp + " / " + n + "  ≈  %" + fmt((100 * tp) / n, 1), 21);
    },
    {
      label: "Başlangıçtaki kusurlu oranı",
      options: ["%10", "%30"],
      results: [
        "100 düğmenin 17’si uyarı alır. Çerçeve içindeki 8 kusurlu düğme, uyarı alanların yaklaşık %47,1’ini oluşturur.",
        "Bu partide 31 düğme uyarı alır. Bunların 24’ü kusurludur ve uyarı alanlardaki kusur payı yaklaşık %77,4’e çıkar.",
      ],
    },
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
        "Her beyaz nokta yeni bir örneklemin ortalaması. İki yana 1,96 standart hata kadar uzan. Aralık tamamlandığında çizgiye değiyorsa onu kapsayanlar arasında say.",
      ],
      [
        "Kapsamayı yorumla",
        "Aynı yöntemle çok sayıda örneklem alsaydık aralıkların yaklaşık %95’i gerçek ortalamayı kapsardı. Karşılık gelen iki yönlü testin anlamlılık düzeyi %5’tir. Bu on örneğin oranı farklı çıkabilir.",
      ],
    ],
    (p, t) => {
      const critical = p.choice ? 2.576 : 1.96;
      const z = [0.45, -1.05, 1.39, -0.4, 2.16, 0.72, -1.55, -0.21, 0.22, 1.06],
        x = (u) => 390 + 70 * u;
      p.dash(x(0), 49, x(0), 301, sun);
      p.text(400, 25, p.choice ? "%99 güven  ·  α = %1" : "%95 güven  ·  α = %5", 20);
      p.text(53, 162, "5.", 20, sun);
      p.box(81, 151, 635, 22, "#ffd77a13");
      let cover = 0,
        n = 0;
      z.forEach((v, i) => {
        const k = phase(t, i * 0.084, i * 0.084 + 0.19);
        if (!k) return;
        if (k === 1) {
          n++;
          if (Math.abs(v) <= critical) cover++;
        }
        const y = 66 + i * 24,
          col = k < 1 ? faint : Math.abs(v) <= critical ? sea : red,
          L = x(v - critical * k),
          R = x(v + critical * k);
        p.line(L, y, R, y, col, 3);
        p.line(L, y - 5, L, y + 5, col, 2);
        p.line(R, y - 5, R, y + 5, col, 2);
        p.dot(x(v), y, 4.5, white);
      });
      p.text(
        400,
        349,
        n
          ? "Tamamlananlarda ortalamayı kapsayan   " + cover + " / " + n
          : "Sarı çizgi • modelin gerçek ortalaması",
        21,
      );
    },
    {
      label: "Aralığın güven düzeyi",
      options: ["%95", "%99"],
      results: [
        "Gösterilen on örnekten dokuzunda ±1,96 standart hatalık tamamlanmış aralık gerçek ortalamayı kapsar.",
        "Aynı merkezler çevresinde ±2,576 standart hatalık daha geniş aralıklar kurulur. Bu on örneğin tamamı gerçek ortalamayı kapsar.",
      ],
      captions: [
        null,
        [
          "Her noktanın yatay konumu aynı örnek ortalamasını gösterir.",
          "Aralıklar her iki yönde 2,576 standart hata uzanıyor. Bu modelde iki yönlü testin anlamlılık düzeyi %1. Beşinci aralığın sol ucunu izle.",
          "Aynı merkezler çevresinde ±2,576 standart hatalık daha geniş aralıklar kurulur. Bu on örneğin tamamı gerçek ortalamayı kapsar.",
        ],
      ],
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
        "Her boncuk tek bir ölçümü temsil ediyor. Orta çizgide 50 mm, iki yanda ortalamadan 5 mm uzaklıktaki değerler var.",
      ],
      [
        "Önce merkezi çıkar",
        "Aralık içindeki turkuaz boncukları gözden ayırma. Üstte milimetre değerleri, altta ortalamaya uzaklığın kaç standart sapma ettiği yazıyor.",
      ],
      [
        "Standart sapmaya böl",
        "45, 50 ve 55 mm sırasıyla −1, 0 ve +1 standart puana karşılık gelir. Ölçek değişir, iki çizgi arasındaki gözlemler aynı kalır.",
      ],
    ],
    (p, t) => {
      const k = smooth(t),
        mean = mix(375, 420, k),
        unit = mix(p.choice ? 130 : 88, 65, k);
      const bins = new Map();
      for (const i of seq(121)) {
        const z = normalQuantiles[i],
          bin = Math.round(z * 5.5),
          count = bins.get(bin) || 0;
        bins.set(bin, count + 1);
        const x = mean + (unit * bin) / 5.5,
          y = 259 - count * 10;
        p.dot(x, y, 4.4, Math.abs(z) <= 1 ? sea : sky);
      }
      for (const z of [-1, 0, 1]) {
        const x = mean + unit * z;
        p.dash(x, 107, x, 273, z ? sun : faint);
        p.text(x, 76, 50 + (p.choice ? 8 : 5) * z + " mm", 17, z ? sun : white);
        p.text(x, 292, z === 1 ? "+1" : String(z), 20, z ? sun : white);
        p.line(x, 87, x, 101, z ? sun : faint, 2);
      }
      p.text(
        400,
        351,
        p.choice ? "Standart puan z = (x − 50) / 8"
            : "Standart puan z = (x − 50) / 5",
        22,
      );
    },
    {
      label: "Ölçümlerin standart sapması",
      options: ["5 mm", "8 mm"],
      results: [
        "45 ile 55 mm arasındaki turkuaz noktalar standartlaştırıldığında −1 ile +1 arasına düşer.",
        "Fiziksel dağılım genişler ve turkuaz aralık 42–58 mm olur. Kendi standart sapmasıyla bölünce yine −1 ile +1 arasına yerleşir.",
      ],
      captions: [
        null,
        [
          "Merkez 50 mm’dir. Bir standart sapmalık uzaklık bu kez 8 mm’dir.",
          "42 ile 58 mm arasındaki noktaların standartlaştırma boyunca rengini izle.",
          "Fiziksel dağılım genişler ve turkuaz aralık 42–58 mm olur. Kendi standart sapmasıyla bölünce yine −1 ile +1 arasına yerleşir.",
        ],
      ],
    },
  );
  add(
    "rastgele-yuruyus",
    "Kaç yol başlangıca döner?",
    "Aynı noktadan başlayan aynı sayıda adımdan oluşan eş olasılıklı yürüyüşleri bir zaman şeridine yerleştir.",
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
      const steps = p.choice ? 3 : 4;
      const xy = (pos, step) => [400 + 72 * pos, 61 + 57 * step];
      let counts = new Map([[0, 1]]);
      for (const i of seq(steps)) {
        const next = new Map(),
          k = phase(steps * t, i, i + 1);
        for (const [s, n] of counts)
          for (const d of [-1, 1]) {
            next.set(s + d, (next.get(s + d) || 0) + n);
            if (!k) continue;
            const a = xy(s, i),
              b = xy(s + d, i + 1);
            p.line(...a, mix(a[0], b[0], k), mix(a[1], b[1], k), d > 0 ? sea : sky, 1.5 + n);
            if (i === Math.min(steps - 1, Math.floor(steps * t)))
              p.dot(mix(a[0], b[0], k), mix(a[1], b[1], k), 4, sun);
          }
        counts = next;
      }
      p.dash(400, 62, 400, 301, dim);
      p.dot(400, 61, 7, sun);
      if (!p.choice && t > 0.93) p.dot(400, 289, 9, sun);
      p.text(400, 348, p.choice ? "Üç adım sonunda dönüş 0 / 8" : "Dört adım sonunda dönüş 6 / 16", 22);
    },
    {
      label: "Gözlem ufku",
      options: ["Dört adım", "Üç adım"],
      results: [
        "Dört adımın on altı eş olasılıklı yolundan altısı başlangıç sütununa döner.",
        "Üç adım sonunda olası konumlar −3, −1, +1 ve +3’tür. Sekiz yolun hiçbiri sıfıra dönmez.",
      ],
      captions: [
        null,
        [
          "Orijinden başlayan okur her adımda bir sütun sağa veya sola gider.",
          "Üç karar noktasından sonra bütün yollar tek sayılı bir konumda biter.",
          "Üç adım sonunda olası konumlar −3, −1, +1 ve +3’tür. Sekiz yolun hiçbiri sıfıra dönmez.",
        ],
      ],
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
        ys = [1, 1.1, 2.6, 2.2, 3.8, p.choice ? 0.6 : 3.6],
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
    {
      label: "Son gözlemin yüksekliği",
      options: ["Gözlenen değer 3,6", "Gözlenen değer 0,6"],
      results: [
        "Son nokta yükselen örüntüyü izler. En küçük kareler doğrusunun eğimi yaklaşık 0,59’dur.",
        "Yalnızca son noktayı aşağı çekince doğrunun eğimi yaklaşık 0,16’ya iner. En sağdaki artık karesi büyür.",
      ],
      captions: [
        null,
        [
          "İlk beş noktayı sabit bırakıp son gözlemi aşağı taşı.",
          "Doğrunun eğimini bütün noktaların artık kareleri birlikte belirler.",
          "Yalnızca son noktayı aşağı çekince doğrunun eğimi yaklaşık 0,16’ya iner. En sağdaki artık karesi büyür.",
        ],
      ],
    },
  );
  add(
    "veri-ve-ornekleme",
    "Gölün neresine kepçe indirdin?",
    "Kırk ölçüm noktasından onuna uğrayacaksın. Her yeni sıcaklık okumasının, o ana kadarki ortalamayı göl ortalamasına yaklaştırıp yaklaştırmadığını izle.",
    [
      [
        "Evreni tanı",
        "Göl yüzeyini eşit alanlı kırk parçaya ayır. Üst sıradaki sığ kıyı daha sıcak. Gölün tamamını temsil eden ortalamada her parçanın ağırlığı eşit.",
      ],
      [
        "Ölçüm yolunu seç",
        "Altın çemberin işaretlediği sıcaklıkları topla ve ölçüm sayısına böl. Alttaki işaretin yeri bu ortalamayı gösterir.",
      ],
      [
        "Ortalama farkını oku",
        "Her iki yolda da on ölçüm var. Dört sırayı gezen örneklem gölün ortalamasına daha yakın. Sığ kıyıdaki on ölçümün yanına aynı kıyıdan on tane daha eklesen fark kapanır mı?",
      ],
    ],
    (p, t) => {
      const row = i => p.choice ? i%4 : 0;
      const X = i => 84 + i*70, Y = j => 65 + j*49;
      const temp = (i,j) => 22 - 1.9*j + ((i+2*j)%3)*0.3;
      const u = 9*t, stop = Math.floor(u), next = Math.min(9,stop+1);
      let pop = 0, sum = 0;
      for (const i of seq(10)) {
        if (i<=stop) sum += temp(i,row(i));
        for (const j of seq(4)) {
          const v = temp(i,j), picked = i<=stop && row(i)===j;
          pop += v;
          p.box(X(i)-30,Y(j)-20,60,40,["#946654","#546F72","#426679","#345171"][j],picked ? sun : null,7);
          if (picked) p.text(X(i),Y(j),fmt(v),18,white);
        }
      }
      const x = mix(X(stop),X(next),u-stop);
      const y = mix(Y(row(stop)),Y(row(next)),smooth(u-stop));
      p.dot(x,y,26,null,sun,3);
      const gauge = v => 80 + 90*(v-16);
      p.line(80,284,710,284,dim,3);
      for (let k=16; k<=23; k++) {
        p.line(gauge(k),278,gauge(k),290,faint,2);
        p.text(gauge(k),310,k+"°",17,faint);
      }
      const ref = gauge(pop/40), avg = gauge(sum/(stop+1));
      p.line(ref,263,ref,294,white,3);
      p.line(ref,284,avg,284,sun,4);
      p.dot(avg,284,7,sun);
      p.text(210,358,"Örnek  " + fmt(sum/(stop+1)) + " °C",22,sun);
      p.text(579,358,"Göl  " + fmt(pop/40) + " °C",22,white);
    },
    {
      label: "Ölçüm yolu",
      options: ["Sığ kıyı", "Göl boyunca"],
      results: [
        "On kıyı ölçümünün ortalaması 22,3 °C’dir. Ölçümler sıcak sırada toplandığı için örnek, göl ortalaması olan 19,4 °C’nin üzerinde kalır.",
        "On ölçüm dört sıraya yayılınca ortalama 19,8 °C olur. Bu örnek gölün 19,4 °C’lik ortalamasına daha yakındır.",
      ],
    },
  );
  add(
    "kombinatorik-ve-sayma",
    "Bir tokalaşmayı iki kez mi saydın?",
    "Bir gruptaki her kişi çifti arasına tek bir bağ çek. Bir kişinin kendi kendisiyle veya aynı çiftle yeniden eşleşmesini önle.",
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
      const people = p.choice ? 5 : 6,
        pairs = (people * (people - 1)) / 2;
      const nodes = seq(people).map((i) => [
        400 + 158 * Math.cos((tau * i) / people - 0.5),
        181 + 106 * Math.sin((tau * i) / people - 0.5),
      ]);
      let count = 0;
      for (const i of seq(people))
        for (let j = i + 1; j < people; j++) {
          const k = phase(pairs * t, count, count + 1);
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
      p.text(400, 345, "Tamamlanan çiftler  " + Math.floor(pairs * t) + " / " + pairs, 23);
    },
    {
      label: "Kümedeki kişi sayısı",
      options: ["Altı kişi", "Beş kişi"],
      results: [
        "Altı kişiden sırasız 15 çift seçilir. Her kenar daha önce karşılaşmamış bir çifti birleştirir.",
        "Bir kişiyi çıkarınca ona bağlı beş kenar da kaybolur. Beş kişi arasında 10 ayrı çift kalır.",
      ],
      captions: [
        null,
        [
          "Beş harf beş kişiyi çevre üzerinde gösterir.",
          "Her kişiden daha ilerideki harflere birer kenar çiz.",
          "Bir kişiyi çıkarınca ona bağlı beş kenar da kaybolur. Beş kişi arasında 10 ayrı çift kalır.",
        ],
      ],
    },
  );
  add(
    "pascal-ucgeni",
    "Bir hücreye kaç yol var?",
    "Tepeden başla ve dört adımda sarı hedefe in. Son adımdan hemen önce hangi düğümde bulunduğuna bak. Sağdaki iki gruptan hangisine bir yol daha eklenecek?",
    [
      [
        "Zirveden başla",
        "Tepeyi sıfırıncı sıra say. Dördüncü sıranın ortasına ulaşmak için iki kez sağa, iki kez sola gitmen gerekiyor.",
      ],
      [
        "Son adımı ayır",
        "Mavi yollar hedefe sol üstten, turkuaz yollar sağ üstten giriyor. Rengi belirlemek için yalnızca son adıma bak.",
      ],
      [
        "Katsayıyı gör",
        "Soldan üç, sağdan üç yol geliyor. Altı yolun her birini yalnız bir kez saydın. Pascal üçgeninde 3 + 3 = 6 toplamının geometrik anlamı bu.",
      ],
    ],
    (p, t) => {
      const rights = p.choice ? 1 : 2;
      const xy = (step, r) => [295 + 53*(2*r-step), 63 + 62*step];
      const masks = seq(16).filter(n => seq(4).reduce((s,i) => s+((n >> i)&1),0) === rights);
      for (const j of seq(5)) {
        for (const i of seq(j+1)) {
          const a = xy(j,i);
          if (j<4) {
            p.line(...a,...xy(j+1,i),dim,2);
            p.line(...a,...xy(j+1,i+1),dim,2);
          }
          p.dot(...a,5,faint);
        }
      }
      p.dot(...xy(4,rights),14,null,sun,3);
      const count = [0,0];
      const clock = masks.length * t;
      masks.forEach((mask,j) => {
        const u = phase(clock,j,j+1);
        if (!u) return;
        const side = mask & 8 ? 0 : 1, color = side ? sea : sky;
        let r=0;
        for (const step of seq(4)) {
          const f = phase(u*4,step,step+1);
          const a = xy(step,r);
          r += (mask >> step)&1;
          const b = xy(step+1,r);
          if (f) {
            const x = mix(a[0],b[0],f), y = mix(a[1],b[1],f);
            p.line(...a,x,y,color,u<1 ? 5 : 2);
            if (u < 1 && 4 * u <= step + 1) p.dot(x, y, 10, sun, white, 2);
          }
        }
        if (u===1) count[side]++;
      });
      // Her rota ayrı bir iz bırakır. Ortak kenarlar üst üste gelse de sayım görünür kalır.
      count.forEach((n,side) => {
        const y = 115 + 126*side, color = side ? sea : sky;
        p.text(646,y-34,(side ? "Sağ üstten  " : "Sol üstten  ") + n,21,color);
        for (let j=0;j<n;j++) p.dot(585+61*j,y+13,12,color,white);
      });
      p.text(400,365,t===1 ? count[0]+" + "+count[1]+" = "+masks.length+" yol" :
        "Tamamlanan yol  " + Math.floor(clock),23,white);
    },
    {
      label: "Dört kararda sağa dönüş",
      options: ["İki kez", "Bir kez"],
      results: [
        "İki sağ dönüşün sırası altı farklı biçimde seçilir. Altı yol dördüncü sıranın orta düğümüne ulaşır.",
        "Hedefe sol üstten bir, sağ üstten üç yol girer. Tek sağ adımın yerini dört farklı biçimde seçebilirsin.",
      ],
      captions: [
        null,
        [
          "Sarı hedef dördüncü sırada, tam bir sağ dönüş uzaklıktadır.",
          "Tek sağ adımı sona bırakırsan hedefe sol üstten girersin. Daha önce sağa gidersen son adımın sol alta olur.",
          "Hedefe sol üstten bir, sağ üstten üç yol girer. Tek sağ adımın yerini dört farklı biçimde seçebilirsin.",
        ],
      ],
    },
  );
  add(
    "cizge-teorisi",
    "Kalemi kaldırmadan köprüleri geç",
    "Dört adayı bağlayan açık köprülerin her birini bir kez kullanan yolu izle.",
    [
      [
        "Adaların derecesini say",
        "A ve C adalarında üçer köprü ucu, B ve D adalarında ikişer uç var. Bağlı çizgede tam iki düğüm tek derecelidir.",
      ],
      [
        "Girişle çıkışı eşle",
        "Bir adaya girip oradan çıkınca o adadaki iki köprü ucunu kullanırsın. Kenardaki sayıların her geçişte nasıl azaldığını izle. Son köprüye gelmeden hangi iki adada birer uç kalıyor?",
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
        k = t * (p.choice ? 4 : 5);
      if (p.choice) edges.pop();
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
      const remaining = pts.map((_, i) => edges.slice(Math.floor(k)).filter(e => e.includes(i)).length);
      p.text(400, 24, "Kullanılmamış köprü uçları", 19);
      pts.forEach(([x,y],i) => {
        const X = x + [ -64, 63, 64, 63 ][i];
        p.dot(X, y, 17, deep, remaining[i] % 2 ? sun : faint);
        p.text(X, y, remaining[i], 19, remaining[i] % 2 ? sun : white);
      });
      const idx = Math.min(edges.length - 1, Math.floor(k)),
        a = pts[edges[idx][0]],
        b = pts[edges[idx][1]],
        f = k - idx;
      p.dot(mix(a[0], b[0], f), mix(a[1], b[1], f) - 16, 6, red);
      p.text(400, 348, "Geçilen köprü  " + Math.floor(k) + " / " + edges.length + "     ·     " + ["A", ...edges.slice(0, Math.floor(k)).map(e => "ABCD"[e[1]])].join(" → "), 22);
    },
    {
      label: "A ile C arasındaki köprü",
      options: ["Köprü açık", "Köprü kapalı"],
      results: [
        "Beş köprü birer kez geçilir. İki tek dereceli düğüm olduğu için yol A’da başlayıp C’de biter.",
        "Köşegen çıkarılınca her düğümün derecesi ikidir. Dört köprüyü birer kez geçen tur A’da kapanır.",
      ],
      captions: [
        null,
        [
          "A ve C arasında doğrudan geçiş bulunmadığı için dört kıyı bir halka oluşturur.",
          "A’dan dış kenarları sırayla geçerek ilerle.",
          "Köşegen çıkarılınca her düğümün derecesi ikidir. Dört köprüyü birer kez geçen tur A’da kapanır.",
        ],
      ],
    },
  );
  publish();
})();
