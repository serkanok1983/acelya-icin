(() => {
  "use strict";
  const { book, tau, mix, phase, seq, fmt, sea, sun, red, sky, pink, white, faint, dim, deep, water } =
    window.DogaCizim;
  const { add, publish } = book();
  add(
    "entropi-ve-istatistiksel-fizik",
    "Aynı sayım kaç düzenden çıkar?",
    "Bir taneciğin tarafını değiştirerek bütün yerleşimleri sırayla kur. Bu bir sayım yöntemi. Her yeni düzeni sağdaki tanecik sayısına göre işaretle.",
    [
      [
        "Bir düzen seç",
        "A, B, C ve D taneciklerinin her biri solda ya da sağda bulunabilir. Dört seçimin sonucunda 2 × 2 × 2 × 2 = 16 yerleşim elde edersin.",
      ],
      [
        "Düzenleri gruplandır",
        "Sağ bölmedeki harfler değişse bile sayıları aynı kalabilir. Böyle düzenlerin işaretleri aynı sütunda üst üste birikir.",
      ],
      [
        "Olasılığı say",
        "İkişer tanecikli bölüşüme altı düzen, hepsinin solda olduğu bölüşüme bir düzen karşılık gelir. Bütün düzenler eş olasılıklıysa bu iki olasılık 6/16 ve 1/16 olur.",
      ],
    ],
    (p, t) => {
      const N = p.choice ? 3 : 4, total = 2 ** N;
      const frame = Math.min(total-1, Math.floor(t * total));
      const k = t * total - frame;
      // Gray sırası, bir yerleşimden ötekine sadece tek taneciği geçirir.
      const gray = n => n ^ (n >> 1);
      const side = (n, i) => (gray(n) >> i) & 1;
      const right = n => seq(N).reduce((acc, i) => acc + side(n,i), 0);
      const counts = seq(N+1).map(() => 0);
      for (let m=0; m<frame; m++) counts[right(m)]++;
      const current = right(frame);
      const color = i => 2 * Math.abs(i - N/2) <= 1 ? sun : sea;
      const X = i => 608 + 58 * (i-N/2);
      p.box(50, 91, 338, 202, deep, faint);
      p.dash(219, 94, 219, 290);
      p.text(132, 63, "Sol", 22, faint);
      p.text(304, 63, "Sağ", 22, faint);
      const q = phase(k, 0, 0.46);
      for (const i of seq(N)) {
        const prev = side(Math.max(0,frame - 1),i), next = side(frame,i);
        const x = 99 + (i%2) * 68 + 169 * mix(prev, next, q);
        const y = 145 + 91 * Math.floor(i/2);
        // Aynı sıradaki diğer taneciğin üstünden veya altından geç.
        const lift = prev !== next ? (i<2 ? -1 : 1) * 36 * Math.sin(Math.PI*q) : 0;
        p.dot(x, y+lift, 17, [sun, sea, red, sky][i]);
        p.text(x, y+lift, "ABCD"[i], 18, deep);
      }
      for (let j=0; j<=N; j++) {
        const x = X(j);
        p.text(x, 291, j, 21, j===current && q===1 ? white : faint);
        for (let i=0; i<counts[j]; i++) p.dot(x, 255-i*26, 10, color(j));
        if (t===1) p.text(x, 65, counts[j]+Number(current===j), 23, color(j));
      }
      const u = phase(k, 0.46, 1);
      if (q===1) {
        p.dot(mix(390,X(current),u), mix(186,255-counts[current]*26,u)-70*Math.sin(u*Math.PI), 10, color(current), white);
      }
      p.text(220, 342, (frame+1) + ". yerleşim   /   " + total, 21);
      p.text(608, 342, "Sağ bölmedeki tanecik sayısı", 19, faint);
    },
    {
      label: "Ayrı ayrı izlenen tanecikler",
      options: ["Dört", "Üç"],
      results: [
        "Dört ayırt edilebilir tanecik için 16 yerleşim vardır. İkişer tanecikli bölüşüm altı yerleşimde çıkar.",
        "Üç tanecikte sekiz yerleşim vardır. Sağda bir veya iki tanecik olması üçer yerleşimle eşit çokluktadır.",
      ],
      captions: [
        null,
        [
          "Üç ayırt edilebilir taneciğin her biri kutunun soluna veya sağına geçebilir.",
          "Sekiz yerleşimi sırayla aç. Her birini sağdaki tanecik sayısına göre yığına ekle.",
          "Üç tanecikte sekiz yerleşim vardır. Sağda bir veya iki tanecik olması üçer yerleşimle eşit çokluktadır.",
        ],
      ],
    },
  );
  add(
    "fotoelektrik",
    "Parlaklık mı, foton enerjisi mi?",
    "Aynı temsili yüzeye iki farklı renkte ışık gönder. Her fotonun etkisini tek tek gör.",
    [
      [
        "Tek paketi izle",
        "Her kıvrımlı ışık paketi bir fotonu temsil eder. Bir fotonun enerjisi frekansıyla artar.",
      ],
      [
        "Yüzeyle buluşma",
        "Bu yüzey için sarı diye çizilen düşük frekans eşik altındadır. Diğer örnekte foton eşik enerjisini aşar.",
      ],
      [
        "Çıkanı say",
        "Eşik altındaki tek fotonlu modelde parlaklığı artırmak elektron koparmaz. Eşik üstünde elektron yüzeyden ayrılabilir.",
      ],
    ],
    (p, t) => {
      const high = p.choice === 0,
        col = high ? sky : sun;
      p.box(348, 112, 68, 172, water, faint);
      for (let i = 0; i < 4; i++) {
        const u = (t + i / 4) % 1,
          y = 133 + 40 * i,
          x = 84 + 265 * Math.min(u / 0.56, 1);
        if (u < 0.56)
          p.trace((v) => [x + 20 * v, y + 6 * Math.sin(tau * (high ? 3 : 1.5) * v)], 0, 1, col, 3, 25);
        if (high && u > 0.56) {
          const k = phase(u, 0.56, 1);
          p.dot(414 + 237 * k, y - 35 * k, 6, sea);
          p.dash(418, y, 414 + 237 * k, y - 35 * k, dim);
        }
      }
      p.labelPair(202, 306, high ? "Eşik üstü" : "Eşik altı", "Gelen fotonlar", col);
      p.text(581, 306, high ? "Elektron ayrılıyor" : "Elektron çıkışı yok", 20, white);
    },
    {
      label: "Frekans",
      options: ["Eşik üstü", "Eşik altı"],
      results: [
        "Işık paketi yüzeye ulaştığında enerjisi eşiği aşar. Çizimde bir elektron yüzeyden ayrılır.",
        "Paketler yüzeye gelir, elektron yüzeyde kalır. Bu modelde tek bir fotonun enerjisi kopma eşiğinin altındadır.",
      ],
    },
  );
  add(
    "gorelilik-uzayzaman",
    "Hareketli bir ışık saati",
    "Hareketli saatin iki aynası arasında gidip gelen ışığı farklı gözlemcilerin bakışından izle.",
    [
      ["İki ayna kur", "Saatin kendi çerçevesinde ışık iki paralel ayna arasında dik gidip gelir."],
      [
        "Işık izini çiz",
        "Yerdeki gözlemci aynı darbeyi eğik bir yol üzerinde görür. Aynalar, ışık yol alırken sağa kaymıştır.",
      ],
      [
        "Bir turu karşılaştır",
        "Her eylemsiz gözlemci ışık için aynı sürati ölçer. Daha uzun ışık yolu, yerdeki gözlemci için daha uzun tik süresi demektir.",
      ],
    ],
    (p, t) => {
      const drift = p.choice ? 0 : 355,
        dx = drift * t,
        x = 163 + dx,
        u = t * 2,
        y = 273 - 153 * (1 - Math.abs(u - 1));
      p.line(x - 41, 114, x + 41, 114, sky, 6);
      p.line(x - 41, 278, x + 41, 278, sky, 6);
      p.dash(x, 121, x, 270, dim);
      p.trace((v) => [163 + drift * v, 273 - 153 * (1 - Math.abs(2 * v - 1))], 0, t, sun, 3);
      p.glow(x, y, 9, sun);
      p.arrow(143, 326, 612, 326, faint, 2);
      p.text(622, 79, p.choice ? "Saat çerçevesi" : "Zemin çerçevesi", 19, faint);
    },
    {
      label: "Saati izleyen gözlemci",
      options: ["Zeminde duran", "Saatle birlikte giden"],
      results: [
        "Zeminden bakıldığında aynalar hareket eder ve ışığın izi iki eğik parçadır.",
        "Saatle giden gözlemci aynaları durgun görür. Işık aynı iki yansıma arasında düşey bir yol izler. İki sahne tam bir atımı gösterir.",
      ],
      captions: [
        null,
        [
          "Gözlemci saatle birlikte hareket ettiğinde aynalar aynı yatay konumda kalır.",
          "Işık saatin dinlenim çerçevesinde dikey olarak gider ve geri döner.",
          "Saatle giden gözlemci aynaları durgun görür. Işık aynı iki yansıma arasında düşey bir yol izler. İki sahne tam bir atımı gösterir.",
        ],
      ],
    },
  );
  add(
    "ideal-gaz",
    "Duvara çarpan izleri sıklaştır",
    "Aynı sayıda tanecik ve aynı sıcaklıkta piston içeri ilerler. Her çarpışmada duvarın aldığı darbeyi izle.",
    [
      [
        "Hacmi gör",
        "Noktalar gazın tamamını temsil eden örnek taneciklerdir. Hareket yönleri duvarda tersine döner.",
      ],
      [
        "Sınırı yaklaştır",
        "Piston kullanılabilir hacmi azaltır. Aynı sıcaklıkta ortalama molekül hızının ölçeği korunur.",
      ],
      [
        "Basıncı karşılaştır",
        "Daha küçük hacimde aynı sayıda tanecik duvarlara daha sık çarpar. Sabit sıcaklıktaki ideal gazda hacim yarıya indiğinde basınç iki katına çıkar.",
      ],
    ],
    (p, t) => {
      const width = 430 * (1 - (p.choice ? 0.25 : 0.5) * t),
        x = 160,
        y = 105,
        h = 165,
        fold = (u) => 1 - Math.abs((u % 2) - 1);
      p.box(x, y, width, h, deep, faint);
      p.box(x + width - 2, y - 12, 16, h + 24, sky);
      p.line(x + width + 10, y + h / 2, 701, y + h / 2, faint, 8);
      for (let i = 0; i < 27; i++) {
        const px =
            x +
            9 +
            (width - 18) *
              fold(
                i * 0.619 +
                  (p.choice ? 4.8 : 2.4) *
                    Math.log(1 / (1 - (p.choice ? 0.25 : 0.5) * t)) *
                    (1 + (i % 3) / 3),
              ),
          py = y + 9 + (h - 18) * fold(i * 0.371 + t * (1.25 + (i % 4) * 0.19));
        p.dot(px, py, 4, i % 6 ? sea : sun);
        if (px > x + width - 16) p.dot(x + width - 3, py, 5, sun);
      }
      p.text(
        394,
        330,
        "V / V₀ = " +
          fmt(1 - (p.choice ? 0.25 : 0.5) * t, 2) +
          "      p / p₀ = " +
          fmt(1 / (1 - (p.choice ? 0.25 : 0.5) * t), 2),
        23,
        white,
      );
    },
    {
      label: "İzotermal sıkıştırma sonundaki hacim",
      options: ["İlk hacmin yarısı", "İlk hacmin dörtte üçü"],
      results: [
        "Sıcaklık ve tanecik sayısı sabitken hacim yarıya düştüğünde basınç iki kat olur.",
        "Hacim ilk değerin dörtte üçünde kalınca son basınç başlangıcın 4/3 katıdır.",
      ],
      captions: [
        null,
        [
          "Her iki kaptaki başlangıç hacmi, sıcaklık ve tanecik sayısı aynıdır.",
          "Piston başlangıç hacminin dörtte birini süpürür. Duvara ulaşan tanecik izlerini takip et.",
          "Hacim ilk değerin dörtte üçünde kalınca son basınç başlangıcın 4/3 katıdır.",
        ],
      ],
    },
  );
  add(
    "kara-cisim-isimasi",
    "Isındıkça tepe maviye yürür",
    "İdeal kara cismin renk dağılımını bir dalga boyu cetvelinde izle. Yükseklik her sıcaklık için kendi tepesine göre ölçeklenmiştir.",
    [
      [
        "Kırmızı tarafı bul",
        "Düşük sıcaklıkta en güçlü dalga boyu görünür aralığın kırmızı ucuna yakın veya ötesinde kalabilir.",
      ],
      ["Sıcaklığı artır", "Tepe daha kısa dalga boyuna kayar. Eğrinin tamamı tek bir renge toplanmaz."],
      [
        "Tepeyi ölç",
        "Wien bağıntısında sıcaklık iki katına çıkınca tepe dalga boyu yarıya iner. Normalleştirilmiş çizgi toplam çıkan gücü göstermez.",
      ],
    ],
    (p, t) => {
      const T = 3400 + (p.choice ? 1700 : 3400) * t,
        peak = 2897772 / T,
        xx = (l) => 123 + (l - 290) * 0.66,
        B = (l) => l ** -5 / Math.expm1(14387769 / (l * T)),
        height = (l) => (156 * B(l)) / B(peak);
      for (let i = 0; i < 130; i++) {
        const l = 380 + 3 * i;
        p.box(xx(l), 282, 2.2, 11, `hsl(${270 * (1 - i / 130)} 78% 55%)`, null, 0);
      }
      p.line(100, 281, 725, 281, dim, 2);
      p.trace((l) => [xx(l), 280 - height(l)], 290, 1180, sea, 4, 160);
      p.dash(xx(peak), 126, xx(peak), 280, sun);
      p.dot(xx(peak), 124, 7, sun);
      p.labelPair(590, 103, fmt(T, 0) + " K", "Tepe " + fmt(peak, 0) + " nm", sun);
      p.text(401, 331, "Dalga boyu  →", 21, faint);
    },
    {
      label: "Son sıcaklık",
      options: ["6.800 K", "5.100 K"],
      results: [
        "6.800 K için tepe dalga boyu yaklaşık 426 nm olur.",
        "5.100 K’de tepe yaklaşık 568 nm’dedir. Daha düşük son sıcaklık tepeyi daha uzun dalga boyunda bırakır.",
      ],
      captions: [
        null,
        [
          "Başlangıç sıcaklığı iki koşulda da 3.400 K’dir. Eğri kendi tepesine göre ölçeklenir.",
          "Isınma 5.100 K’de durur. Dalga boyu ekseninde tepe işaretinin yerini izle.",
          "5.100 K’de tepe yaklaşık 568 nm’dedir. Daha düşük son sıcaklık tepeyi daha uzun dalga boyunda bırakır.",
        ],
      ],
    },
  );
  add(
    "kepler-yasalari",
    "Eşit sürelerde taranan dilimler",
    "Gezegenin yörüngesinde eşit süreyle taranan iki alan dilimini karşılaştır. Yörünge biçimi yayların uzunluğunu nasıl değiştirir?",
    [
      ["Odağı yerleştir", "Güneş elipsin odağındadır. Çizilen yarıçap gezegenin bulunduğu noktaya uzanır."],
      [
        "Yakın geçişi izle",
        "Gezegen Güneş’e yakınken eşit sürede daha uzun bir yay alır ve kısa yarıçapıyla geniş açılı bir dilim tarar.",
      ],
      [
        "Uzak dilimi karşılaştır",
        "Uzakta yarıçap uzar, açı küçülür. Kepler’in ikinci yasasında eşit zaman dilimleri eşit alan tarar.",
      ],
    ],
    (p, t) => {
      const e = p.choice ? 0 : 0.5,
        a = 226,
        b = a * Math.sqrt(1 - e * e) * 0.58,
        cx = 400,
        cy = 193,
        star = [cx - a * e, cy];
      const pt = (u) => {
        const M = tau * u;
        let E = M;
        for (let k = 0; k < 7; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
        return [cx - a * Math.cos(E), cy + b * Math.sin(E)];
      };
      p.ellipse(cx, cy, a, b, null, dim, 3);
      for (const [u, col] of [
        [0, "#a4763e"],
        [0.5, "#37696b"],
      ]) {
        const n = phase(t, u, u + 0.11);
        if (n) p.path([star, ...seq(26).map((i) => pt(u + (0.11 * n * i) / 25))], null, 0, col);
      }
      p.line(...star, ...pt(t), faint, 2);
      p.glow(...star, 14, sun);
      p.dot(...pt(t), 9, sea, white);
      p.text(397, 340, "İki dilimin süresi de periyodun %11’i", 20, white);
    },
    {
      label: "Yörünge biçimi",
      options: ["Dışmerkezlik 0,5", "Dairesel yörünge"],
      results: [
        "Elipste yıldıza yakın yay daha uzundur. Eş süredeki iki dilimin alanı yine aynıdır.",
        "Dairesel yörüngede yıldız merkezde kalır. Eş süredeki alanlar, açılar ve yay uzunlukları eşit olur.",
      ],
      captions: [
        null,
        [
          "Yörünge izdüşümü çizimde basık görülür. Daire koşulunda yıldız yolun merkezindedir.",
          "Eş süre tutulan iki yayı karşılaştır. Yıldıza uzaklık bu yörüngede sabittir.",
          "Dairesel yörüngede yıldız merkezde kalır. Eş süredeki alanlar, açılar ve yay uzunlukları eşit olur.",
        ],
      ],
    },
  );
  add(
    "kuantum-dalga",
    "Genişleyen bir dalga paketi",
    "Bu kez parçacığı sınırlayan duvarlar yok. Serbest paket ilerlerken sarı aralığın genişliğini ve eğrinin tepe yüksekliğini karşılaştır.",
    [
      [
        "Bir bölgeye yoğunlaştır",
        "Başlangıçta olasılık yoğunluğu dar bir bölgededir. Parlak bölge yüksek yoğunluğu temsil eder.",
      ],
      ["Serbest bırak", "Momentum bileşenleri farklı fazlarla ilerledikçe paket genişler."],
      [
        "Alanı koru",
        "Tepe alçalırken paket genişler. Tüm eğrinin altındaki alan birdir. Merkezin iki yanında birer standart sapmaya uzanan sarı aralık da dağılımın hep aynı payını kapsar.",
      ],
    ],
    (p, t) => {
      const s0 = p.choice ? 80 : 40,
        sig = s0 * Math.sqrt(1 + (2.4 * t * (40 / s0) ** 2) ** 2),
        mu = 259 + 170 * t,
        gauss = (x) => (40 / sig) * Math.exp(-0.5 * ((x - mu) / sig) ** 2);
      for (let j = 0; j < 184; j++) {
        const x = 80 + j * 3.5,
          col = Math.round(25 + 200 * gauss(x));
        p.box(x, 95, 3.6, 50, `rgb(37 ${col} ${Math.min(240, col + 20)})`, null, 0);
      }
      const pts = seq(161).map((i) => [80 + i * 4, 299 - 110 * gauss(80 + i * 4)]);
      p.path([[80, 299], ...pts, [720, 299]], null, 0, water);
      const bound = (x) => 299 - 110 * gauss(x);
      const band = seq(49).map(i => {
        const x = mu + sig * (i / 24 - 1);
        return [x, bound(x)];
      });
      p.path([[mu - sig, 299], ...band, [mu + sig, 299]], null, 0, "#ffd77a55");
      p.line(mu - sig, 299, mu + sig, 299, sun, 4);
      p.dash(mu, bound(mu), mu, 299, sun);
      p.text(400, 51, "Başlangıca göre genişlik × " + fmt(sig / s0, 2), 22, sun);
      p.path(pts, sea, 3);
      p.text(400, 336, "Konum olasılık yoğunluğu", 21, sea);
    },
    {
      label: "Başlangıç paketinin genişliği",
      options: ["Dar paket", "İki kat geniş paket"],
      captions: [
        null,
        [
          "İkinci paket iki kat geniş başlar. Toplam olasılığı korumak için yoğunluk tepesi daha alçaktır.",
          "İki başlangıç genişliğini aynı süre ilerleterek tepedeki düşüş ve tabandaki genişlemeyi karşılaştır.",
          "İlk genişliğe göre yayılma bu kez daha yavaş. Sarı aralık her iki örnekte de merkezin iki yanında birer standart sapmaya uzanır ve aynı olasılığı kapsar.",
        ],
      ],
      results: [
        "Başlangıçta dar olan serbest Gauss paketi daha hızlı yayılır.",
        "Başlangıç genişliği iki katına çıkınca göreli yayılma daha yavaştır. Aynı olasılık daha geniş alana dağıldığı için ilk tepe daha alçaktır.",
      ],
    },
  );
  add(
    "kuantum-mekanigi",
    "Bir kutuda tek tek beliren noktalar",
    "Aynı durumu yeniden hazırlayıp her seferinde bir kez konum ölç. Ortadaki dar şeritte kaç nokta birikeceğini sarı eğriden kestirmeye çalış.",
    [
      [
        "Kutuyu seç",
        "İki duvar arasındaki sarı eğri olasılık yoğunluğunu gösterir. Kesikli çizgi kuyunun ortasını işaretler. Eğrinin tabana değdiği noktalara dikkat et.",
      ],
      [
        "Noktaları biriktir",
        "Her noktanın yatay konumu tek bir ölçümü gösterir. Düşeydeki dağılım yalnızca izleri ayırmak içindir. Ortadaki şerit kuyunun beşte birini kaplar.",
      ],
      [
        "Sıklığı karşılaştır",
        "Sarı eğrinin yüksek olduğu yerlerde daha çok iz birikir. Bir düğümde yoğunluk sıfır olsa bile çevresindeki sonlu genişlikteki şeride noktalar düşebilir.",
      ],
    ],
    (p, t) => {
      const n = p.choice ? 1 : 2;
      const xx = (u) => 125 + 550 * u;
      p.box(xx(0.4), 75, 110, 231, "#ffd77a19", null, 0);
      p.dash(400, 74, 400, 306, faint);
      p.line(125, 197, 675, 197, dim);
      p.text(400, 42, "Merkez şeridi · kuyu genişliğinin ⅕’i", 20, sun);
      p.line(125, 77, 125, 306, sky, 5);
      p.line(675, 77, 675, 306, sky, 5);
      p.trace((u) => [xx(u), 197 - 90 * Math.sin(n * Math.PI * u) ** 2], 0, 1, sun, 3);
      const m = Math.floor(t * 180);
      let count = 0;
      for (let j = 0; j < m; j++) {
        const v = (j * 0.61803398875 + 0.19) % 1;
        let lo = 0,
          hi = 1;
        for (let k = 0; k < 13; k++) {
          const u = (lo + hi) / 2;
          if (u - Math.sin(2 * n * Math.PI * u) / (2 * n * Math.PI) < v) lo = u;
          else hi = u;
        }
        const u = (lo + hi) / 2, middle = u >= 0.4 && u < 0.6;
        if (middle) count++;
        p.dot(xx(u), 237 + 48 * ((j * 0.4142) % 1), 3.3, middle ? sun : sea);
      }
      p.text(238, 341, m + " ölçüm · n = " + n, 21);
      p.text(551, 341, "Şeritte " + count + " iz", 21, sun);
    },
    {
      label: "Durağan durum",
      options: ["İkinci", "Temel"],
      results: [
        "180 konum ölçümünün izleri iki bölgede yoğunlaşır. Kuyunun ortasındaki düğümde olasılık yoğunluğu sıfıra iner.",
        "İzler kuyunun ortasında yoğunlaşır. Olasılık eğrisinin tek tepesi merkezde, sıfırları iki duvardadır.",
      ],
    },
  );
  add(
    "lazer-ve-uyarilmis-salim",
    "Bir ışık paketi ne zaman eş bulur?",
    "Uyarılmış tek bir atomun yanından enerjisini seçtiğin bir ışık paketi geçsin.",
    [
      [
        "Üst düzeyi doldur",
        "Atom başlangıçta daha yüksek enerji düzeyindedir. Çizimde iki yatay basamak bu enerji farkını gösterir.",
      ],
      ["Paket geçsin", "Uygun frekanstaki gelen alan, atomun alt düzeye geçişini uyarabilir."],
      [
        "Çıkıştaki paketleri say",
        "İkinci paketin enerjisini atom sağlıyor. İki paketin tepeleri aynı hizada. Ayrı ayrı sayabilmen için çizimde aralarına biraz mesafe koyduk.",
      ],
    ],
    (p, t) => {
      const level = p.choice ? 0 : phase(t, 0.4, 0.52),
        x = 110 + 572 * t;
      p.line(327, 90, 455, 90, sky, 3);
      p.line(327, 192, 455, 192, sea, 3);
      p.text(391, 55, "Üst düzey", 22, sky);
      p.text(391, 231, "Alt düzey", 22, sea);
      p.glow(391, 90 + 102 * level, 14, sun);
      if (level > 0) p.arrow(302, 90, 302, 90 + 102 * level, sun, 3);
      const pulse = (X, Y, col) =>
        p.trace(
          (u) => [X + 54 * u, Y + 11 * Math.sin(tau * (p.choice ? 2 : 3) * u) * Math.sin(Math.PI * u)],
          0,
          1,
          col,
          3,
          48,
        );
      pulse(x, 142, sky);
      if (!p.choice && t > 0.6) pulse(x, 142 + 44 * phase(t, 0.6, 0.75), sea);
      p.text(
        390,
        335,
        t < 0.5
          ? "Gelen alan ve uyarılmış atom"
          : p.choice
            ? "Tek paket · üst düzey korunur"
            : "Aynı yönde, aynı fazda katkı",
        22,
        white,
      );
    },
    {
      label: "Gelen paketin enerji uyumu",
      options: ["Geçişe uyumlu", "Geçişten uzakta"],
      results: [
        "İdeal iki düzeyli şemada uyumlu paket uyarılmış atomun alt düzeye inmesine eşlik eder.",
        "Geçişten uzaktaki paket bu ideal örnekte uyarılmış salım doğurmaz. Atom üst düzeyde ve tek paket yolda kalır.",
      ],
      captions: [
        null,
        [
          "Atom iki koşulda da üst enerji düzeyindedir.",
          "Gelen paketin enerjisi bu ideal geçişin aralığından uzaktadır.",
          "Geçişten uzaktaki paket bu ideal örnekte uyarılmış salım doğurmaz. Atom üst düzeyde ve tek paket yolda kalır.",
        ],
      ],
    },
  );
  add(
    "nukleer-fizik",
    "Proton sayısı aynı, kütle sayısı farklı",
    "Seçtiğin elementin iki çekirdeğini sayım panosunda karşılaştır. Önce kırmızı protonları eşleştir. Sonra mavi nötronların hangi sütunda arttığına bak.",
    [
      [
        "Protonları seç",
        "Her çekirdekte altı mercan renkli proton bulunur. Proton sayısı elementi belirler.",
      ],
      [
        "Nötronları ekle",
        "Solda altı, sağda yedi nötron var. Beyaz çerçeve, sağdaki çekirdeğin fazladan nötronunu gösterir. Sıralar saymayı kolaylaştırır, gerçek çekirdek düzenini göstermez.",
      ],
      [
        "İzotopu tanı",
        "Karbon-12 ile karbon-13 aynı elementin farklı izotoplarıdır. Kütle sayıları bir nötron kadar farklıdır.",
      ],
    ],
    (p, t) => {
      const protons = p.choice ? 8 : 6;
      for (const [cx, n] of [
        [246, p.choice ? 8 : 6],
        [552, p.choice ? 10 : 7],
      ]) {
        const name = p.choice ? "Oksijen" : "Karbon";
        p.box(cx - 138, 45, 276, 275, deep, dim, 16);
        let counted = 0;
        for (const [total, offset, color, title] of [[protons, 94, red, "Proton"], [n, 196, sky, "Nötron"]]) {
          const progress = color === red ? phase(t, 0, 0.29) : phase(t, 0.3, 0.87);
          const value = Math.floor(progress * total);
          counted += value;
          p.text(cx, offset - 23, title + " · " + value, 19, color);
          for (const j of seq(total)) {
            const scale = phase(progress * total, j, j + 1);
            const pos = cx - 88 + j % 5 * 44, y = offset + 11 + Math.floor(j / 5) * 35;
            p.dot(pos, y, 12, dim);
            p.dot(pos, y, 12 * scale, color);
            if (color === sky && j >= protons && scale === 1) p.dot(pos, y, 16, null, white);
          }
        }
        p.text(cx, 289, counted === protons + n ? name + "–" + counted : "Sayılan · " + counted, 21, white);
      }
      p.text(400, 356, "Kütle sayısı = proton sayısı + nötron sayısı", 20, white);
    },
    {
      label: "İzotop çiftinin elementi",
      options: ["Karbon", "Oksijen"],
      results: [
        "Altışar proton ve sırasıyla altı, yedi nötron karbon-12 ile karbon-13’ü verir.",
        "Sekizer proton ve sırasıyla sekiz, on nötron oksijen-16 ile oksijen-18’i verir. Bir elementin izotoplarında proton sayısı sabittir.",
      ],
      captions: [
        null,
        [
          "İki çekirdeğe de sekiz proton yerleştir. Elementi bu sayı belirler.",
          "Solda sekiz, sağda on nötron say. Beyaz çerçeveler sağdaki iki fazla nötronu çevreliyor.",
          "Sekizer proton ve sırasıyla sekiz, on nötron oksijen-16 ile oksijen-18’i verir. Bir elementin izotoplarında proton sayısı sabittir.",
        ],
      ],
    },
  );
  add(
    "radyoaktif-bozunma",
    "Yarısı kalan çekirdekler",
    "Birçok özdeş başlangıç çekirdeğinde bozunmamışların sayısını, art arda gelen yarı ömürlerle birlikte gör.",
    [
      [
        "Başlangıç kümesi",
        "Parlak noktalar henüz bozunmamış çekirdekleri işaretler. Belirli tek bir çekirdeğin zamanını yarı ömür vermez.",
      ],
      [
        "Bir yarı ömür",
        "Üstel modelde büyük topluluğun ortalama yarısı kalır. Çizim beklenen sayıyı en yakın tam noktaya yuvarlar.",
      ],
      [
        "Son sayımı yap",
        "İkinci yarı ömürden sonra başlangıç sayısının dörtte biri kalır. Her aralıkta aynı sayıyı çıkarmak bu davranışı vermez.",
      ],
    ],
    (p, t) => {
      const left = Math.round(112 * 2 ** (-(p.choice ? 1 : 2) * t));
      for (let i = 0; i < 112; i++) {
        const rank = (i * 43) % 112,
          x = 112 + 36 * (i % 14),
          y = 77 + 28 * Math.floor(i / 14);
        p.dot(x, y, rank < left ? 7.3 : 5.4, rank < left ? sea : dim);
      }
      p.labelPair(690, 170, left + "", "kalan", sun);
      p.text(400, 331, "Geçen süre  " + fmt((p.choice ? 1 : 2) * t, 2) + " yarı ömür", 22, white);
    },
    {
      label: "Aynı gözlem süresindeki yarılanma",
      options: ["İki yarı ömür", "Bir yarı ömür"],
      results: [
        "112 işaretin iki yarı ömür sonunda beklenen kalan sayısı 28’dir.",
        "Yarı ömrü iki kat uzun örnekte aynı süre yalnız bir yarı ömürdür. Beklenen kalan sayı 56 olur.",
      ],
      captions: [
        null,
        [
          "İki koşulda da 112 çekirdeği temsil eden işaret bulunur.",
          "Aynı duvar saati boyunca daha uzun yarı ömür seçilince dönüşenlerin beklenen payı azalır.",
          "Yarı ömrü iki kat uzun örnekte aynı süre yalnız bir yarı ömürdür. Beklenen kalan sayı 56 olur.",
        ],
      ],
    },
  );
  add(
    "termodinamik",
    "Pistonun dışarıya verdiği iş",
    "Aynı miktar ideal gaz sabit basınçta genleşsin. Pistonun yer değiştirmesiyle basınç–hacim düzlemindeki alanı eşleştir.",
    [
      [
        "Pistonun yükü",
        "Burada gazın çevreye yaptığı işi pozitif sayıyoruz. Genleşirken gazın hacmi artar. Sıkıştırmada ise hacim değişimi ve bu kuralla hesaplanan iş negatiftir.",
      ],
      ["Gaz yer açar", "Kesit sabit. Piston yükseldikçe alttaki yeni hacim turkuaza boyanıyor. Sağdaki dikdörtgenin genişliği de aynı hacim artışını izliyor."],
      [
        "Alanı işe bağla",
        "Dikdörtgenin alanı, basınç ile hacim artışının çarpımıdır. Bir kilopaskal ile bir litrenin çarpımı bir joule eder. Dikdörtgenin boyu yarıya inerse işe ne olur?",
      ],
    ],
    (p, t) => {
      const top = 220 - 100 * t;
      p.box(138, top, 164, 299 - top, water);
      p.box(138, top, 164, 220 - top, "#337a78");
      p.dash(138, 220, 302, 220, sea);
      const pressure = p.choice ? 50 : 100;
      p.text(220, 342, "Ek hacim  " + fmt(t,2) + " L", 21, sea);
      p.path(
        [
          [137, 79],
          [137, 300],
          [303, 300],
          [303, 79],
        ],
        faint,
        4,
      );
      p.box(130, top - 9, 180, 12, sky);
      p.line(220, top - 9, 220, top - 49, faint, 6);
      p.arrow(336, top + 7, 336, top - 32, sun);
      p.line(447, 296, 695, 296, faint);
      p.line(447, 296, 447, 84, faint);
      const barY = p.choice ? 229.5 : 166;
      p.box(479, barY, 177 * t, 293 - barY, water);
      p.line(479, barY, 479 + 177 * t, barY, sun, 4);
      p.dot(479 + 177 * t, barY, 6, sun);
      p.text(668, 325, "Hacim", 18, faint);
      p.text(461, 66, "Basınç", 18, faint);
      p.text(563, barY - 23, pressure + " kPa", 21, sun);
      p.text(400, 381, "Gazın yaptığı iş  +" + fmt(pressure * t, 1) + " J", 21);
      p.dash(479 + 177 * t, barY, 479 + 177 * t, 293, sea);
    },
    {
      label: "Genişleme boyunca sabit dış basınç",
      options: ["Yüksek basınç", "Yarı basınç"],
      results: [
        "Gaz 100 kPa basınca karşı 1 litre genleşir. Dikdörtgenin alanı gazın yaptığı 100 J işi gösterir.",
        "Hacim yine 1 litre artar. Basınç 50 kPa olduğunda alan yarıya iner ve gaz 50 J iş yapar.",
      ],
    },
  );
  add(
    "yenilenebilir-enerji",
    "Rüzgâr kesitinden geçen enerji",
    "Aynı sürede türbin düzleminden geçen hava parçalarını say. Daha hızlı rüzgâr hem daha çok kütle hem her parçada daha çok hareket enerjisi taşır.",
    [
      [
        "Düzlemi tanı",
        "Aynı büyüklükteki hava paketlerini izle. Birim zamanda geçen kütle hızla orantılı. Sağdaki her sıra, aynı kütleyi temsil ediyor.",
      ],
      [
        "Bir kilogramı izle",
        "Bir kilogram havanın hareket enerjisi hızın karesiyle orantılı. Hız iki katına çıkarsa bir sıradaki enerji kutularının sayısı kaça çıkar?",
      ],
      [
        "Çarpanları birleştir",
        "Sıra sayısını bir sıradaki kutu sayısıyla çarp. Bu, rüzgârın taşıdığı gücün referansa oranı. Türbinin elektrik çıkışını bulmak için verimini ve çalışma sınırlarını da bilmek gerekir.",
      ],
    ],
    (p, t) => {
      const v = p.choice ? 2 : 1,
        x = 244,
        y = 181;
      p.line(x, y, x, 315, faint, 6);
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 9; i++) {
          const q = (i / 9 + t * (4 / 9) * v + j * 0.033) % 1;
          p.line(55 + 376 * q, 100 + j * 38, 55 + 376 * q + 9, 100 + j * 38, sky, 2);
        }
      for (let k = 0; k < 3; k++) {
        const a = tau * (t * v + k / 3),
          X = x + 85 * Math.cos(a),
          Y = y + 85 * Math.sin(a);
        p.path(
          [
            [x, y],
            [x + 16 * Math.cos(a + 0.7), y + 16 * Math.sin(a + 0.7)],
            [X, Y],
            [x + 29 * Math.cos(a - 0.2), y + 29 * Math.sin(a - 0.2)],
          ],
          sea,
          1,
          sea,
        );
      }
      p.dot(x, y, 9, white);
      p.text(595, 77, "Kütle akışı ×" + v, 22, sky);
      p.text(595, 111, "Birim kütlede enerji ×" + v ** 2, 19, sea);
      for (let j = 0; j < v; j++) {
        const rowY = 150 + j * 60;
        p.line(474, rowY + 24, 498, rowY + 24, sky, 5);
        for (let k = 0; k < v ** 2; k++) {
          const left = 509 + 48 * k;
          p.box(left, rowY, 40, 47, deep, dim);
          const f = phase(t, 0.18 + 0.12 * k, 0.54 + 0.12 * k);
          if (f) p.box(left, rowY + 47 * (1 - f), 40, 47 * f, sea);
        }
      }
      p.text(595, 294, v + " × " + v ** 2 + " = " + v ** 3, 24);
      p.text(395, 350, "Hız " + v + " kat  ·  Taşınan güç " + v ** 3 + " kat", 22, sun);
    },
    {
      label: "Rüzgâr hızı",
      options: ["Referans", "İki katı"],
      results: [
        "Referans hızında tek sıra ve tek enerji kutusu var. Bu gücü karşılaştırma için bir birim kabul ediyoruz.",
        "Hız iki katına çıktığında aynı sürede geçen hava kütlesi iki, birim kütlenin kinetik enerjisi dört katına çıkar. Taşınan güç sekiz kat olur.",
      ],
    },
  );
  publish();
})();
