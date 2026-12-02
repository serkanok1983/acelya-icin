(() => {
  "use strict";
  const { book, tau, mix, phase, seq, fmt, sea, sun, red, sky, pink, white, faint, dim, deep, water } =
    window.DogaCizim;
  const { add, publish } = book();
  add(
    "entropi-ve-istatistiksel-fizik",
    "Dört tanecik için on altı oda",
    "Dört seçilebilir taneciği iki bölmeye paylaştır. Aynı sayım sonucuna kaç farklı ayrıntılı düzenin yol açtığını gör.",
    [
      [
        "Bir düzen seç",
        "Her harfli tanecik sol ya da sağ bölmede bulunabilir. Dört tanecik için on altı ayrıntılı düzen vardır.",
      ],
      [
        "Aynı sayıya topla",
        "Sağdaki her işaret o bölüşüme ait bir düzeni sayar. İkiye iki bölüşüm birden çok yoldan oluşur.",
      ],
      [
        "Olasılığı say",
        "Eş olasılıklı bu örnekte ikiye iki bölüşümün altı düzeni vardır. Tüm taneciklerin aynı belirli tarafta olması tek düzendir.",
      ],
    ],
    (p, t) => {
      const mask = Math.min(15, Math.floor(16 * t)),
        counts = [0, 0, 0, 0, 0];
      for (let m = 0; m <= mask; m++) counts[m.toString(2).replace(/0/g, "").length]++;
      p.box(85, 106, 329, 174, deep, faint);
      p.dash(250, 112, 250, 278);
      for (let i = 0; i < 4; i++) {
        const side = (mask >> i) & 1,
          x = (side ? 290 : 125) + (i % 2) * 58,
          y = 151 + Math.floor(i / 2) * 74;
        p.dot(x, y, 18, [sun, sea, red, sky][i]);
        p.text(x, y, "ABCD"[i], 16, deep);
      }
      for (let k = 0; k < 5; k++) {
        p.text(495 + 46 * k, 290, k, 19, white);
        for (let i = 0; i < counts[k]; i++) p.dot(495 + 46 * k, 262 - i * 23, 8, k === 2 ? sun : sea);
      }
      p.text(589, 329, "Sağdaki tanecik sayısı", 18, faint);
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
    { label: "Frekans", options: ["Eşik üstü", "Eşik altı"] },
  );
  add(
    "gorelilik-uzayzaman",
    "Hareketli bir ışık saati",
    "İki aynalı saat sağa giderken bir ışık darbesinin izini zeminden takip et.",
    [
      ["İki ayna kur", "Saatin kendi çerçevesinde ışık iki paralel ayna arasında dik gidip gelir."],
      [
        "Dışarıdan izle",
        "Yerdeki gözlemci aynı darbeyi eğik bir yol üzerinde görür. Aynalar, ışık yol alırken sağa kaymıştır.",
      ],
      [
        "Bir turu karşılaştır",
        "Her eylemsiz gözlemci ışık için aynı sürati ölçer. Daha uzun ışık yolu, yerdeki gözlemci için daha uzun tik süresi demektir.",
      ],
    ],
    (p, t) => {
      const dx = 355 * t,
        x = 163 + dx,
        u = t * 2,
        y = 273 - 153 * (1 - Math.abs(u - 1));
      p.line(x - 41, 114, x + 41, 114, sky, 6);
      p.line(x - 41, 278, x + 41, 278, sky, 6);
      p.dash(x, 121, x, 270, dim);
      p.trace((v) => [163 + 355 * v, 273 - 153 * (1 - Math.abs(2 * v - 1))], 0, t, sun, 3);
      p.glow(x, y, 9, sun);
      p.arrow(143, 326, 612, 326, faint, 2);
      p.text(622, 79, "Zemin çerçevesi", 19, faint);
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
      const width = 430 * (1 - 0.5 * t),
        x = 160,
        y = 105,
        h = 165,
        fold = (u) => 1 - Math.abs((u % 2) - 1);
      p.box(x, y, width, h, deep, faint);
      p.box(x + width - 2, y - 12, 16, h + 24, sky);
      p.line(x + width + 10, y + h / 2, 701, y + h / 2, faint, 8);
      for (let i = 0; i < 27; i++) {
        const px =
            x + 9 + (width - 18) * fold(i * 0.619 + 2.4 * Math.log(1 / (1 - 0.5 * t)) * (1 + (i % 3) / 3)),
          py = y + 9 + (h - 18) * fold(i * 0.371 + t * (1.25 + (i % 4) * 0.19));
        p.dot(px, py, 4, i % 6 ? sea : sun);
        if (px > x + width - 16) p.dot(x + width - 3, py, 5, sun);
      }
      p.text(
        394,
        330,
        "V / V₀ = " + fmt(1 - 0.5 * t, 2) + "      p / p₀ = " + fmt(1 / (1 - 0.5 * t), 2),
        23,
        white,
      );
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
      const T = 3400 + 3400 * t,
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
  );
  add(
    "kepler-yasalari",
    "Eşit sürelerde taranan dilimler",
    "Gezegenin elips üzerinde Güneş'e yaklaşırken hızlanmasını, aynı süreyle çizilmiş alan dilimlerini karşılaştırarak gör.",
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
      const e = 0.5,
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
  );
  add(
    "kuantum-dalga",
    "Genişleyen bir dalga paketi",
    "Serbest bir parçacığı temsil eden dalga paketinde konum olasılığının yayılmasını izle.",
    [
      [
        "Bir bölgeye yoğunlaştır",
        "Başlangıçta olasılık yoğunluğu dar bir bölgededir. Parlak bölge yüksek yoğunluğu temsil eder.",
      ],
      ["Serbest bırak", "Momentum bileşenleri farklı fazlarla ilerledikçe paket genişler."],
      [
        "Alanı koru",
        "Tepe alçalırken toplam olasılık korunur. Gölgeli kesitin altında kalan alan bu normalleşmeyi gösterir.",
      ],
    ],
    (p, t) => {
      const sig = 40 * Math.sqrt(1 + (2.4 * t) ** 2),
        mu = 259 + 170 * t,
        gauss = (x) => (40 / sig) * Math.exp(-0.5 * ((x - mu) / sig) ** 2);
      for (let j = 0; j < 184; j++) {
        const x = 80 + j * 3.5,
          col = Math.round(25 + 200 * gauss(x));
        p.box(x, 95, 3.6, 50, `rgb(37 ${col} ${Math.min(240, col + 20)})`, null, 0);
      }
      const pts = seq(161).map((i) => [80 + i * 4, 299 - 110 * gauss(80 + i * 4)]);
      p.path([[80, 299], ...pts, [720, 299]], null, 0, water);
      p.path(pts, sea, 3);
      p.text(400, 336, "Konum olasılık yoğunluğu", 21, sea);
    },
  );
  add(
    "kuantum-mekanigi",
    "Bir kutuda tek tek beliren noktalar",
    "Aynı kuantum durumunu birçok kez hazırlayıp birer konum ölç. Birikmiş izlerin desenini incele.",
    [
      [
        "Kutuyu seç",
        "İdeal sonsuz kuyuda duvarlarda olasılık yoğunluğu sıfırdır. İkinci durumda ayrıca ortada bir düğüm bulunur.",
      ],
      [
        "Noktaları biriktir",
        "Her örnek aynı hazırlanmış durumun tek bir ölçümüdür. Noktalar bir parçacığın yörüngesini anlatmaz.",
      ],
      [
        "Sıklığı karşılaştır",
        "Çok sayıda örnekte yoğun bölgeler dalga fonksiyonunun mutlak karesiyle uyumlu biçim alır.",
      ],
    ],
    (p, t) => {
      const n = p.choice ? 1 : 2;
      const xx = (u) => 125 + 550 * u;
      p.line(125, 77, 125, 306, sky, 5);
      p.line(675, 77, 675, 306, sky, 5);
      p.trace((u) => [xx(u), 197 - 90 * Math.sin(n * Math.PI * u) ** 2], 0, 1, sun, 3);
      const m = Math.floor(t * 180);
      for (let j = 0; j < m; j++) {
        const v = (j * 0.61803398875 + 0.19) % 1;
        let lo = 0,
          hi = 1;
        for (let k = 0; k < 13; k++) {
          const u = (lo + hi) / 2;
          if (u - Math.sin(2 * n * Math.PI * u) / (2 * n * Math.PI) < v) lo = u;
          else hi = u;
        }
        p.dot(xx((lo + hi) / 2), 237 + 48 * ((j * 0.4142) % 1), 3.3, sea);
      }
      p.text(400, 335, m + " ölçüm  ·  n = " + n, 22, white);
    },
    { label: "Durağan durum", options: ["İkinci", "Temel"] },
  );
  add(
    "lazer-ve-uyarilmis-salim",
    "Bir ışık paketi aynı fazda eş bulur",
    "Uyarılmış tek bir atomun yanından enerji düzeylerine uygun bir ışık paketi geçsin.",
    [
      [
        "Üst düzeyi doldur",
        "Atom başlangıçta daha yüksek enerji düzeyindedir. Çizimde iki yatay basamak bu enerji farkını gösterir.",
      ],
      ["Paket geçsin", "Uygun frekanstaki gelen alan, atomun alt düzeye geçişini uyarabilir."],
      [
        "İki paketi karşılaştır",
        "İdealize edilmiş olayda ek ışık, gelen alanla aynı moda katılır. Artan ışık enerjisi atomun kaybettiği enerjiye karşılık gelir.",
      ],
    ],
    (p, t) => {
      const level = phase(t, 0.48, 0.62),
        x = 110 + 572 * t;
      p.line(327, 90, 455, 90, sky, 3);
      p.line(327, 192, 455, 192, sea, 3);
      p.glow(391, 90 + 102 * level, 10, sun);
      const pulse = (X, Y, col) =>
        p.trace(
          (u) => [X + 54 * u, Y + 11 * Math.sin(tau * 3 * u) * Math.sin(Math.PI * u)],
          0,
          1,
          col,
          3,
          48,
        );
      pulse(x, 249, sky);
      if (t > 0.53) pulse(x, 281, sea);
      p.text(390, 335, t < 0.5 ? "Gelen alan ve uyarılmış atom" : "Aynı yönde, aynı fazda katkı", 22, white);
    },
  );
  add(
    "nukleer-fizik",
    "Proton sayısı aynı, kütle sayısı farklı",
    "İki karbon çekirdeğini karşılaştır. Atom numarasını bulmak için yalnız protonları, kütle sayısını bulmak için bütün nükleonları say.",
    [
      [
        "Protonları seç",
        "Her çekirdekte altı mercan renkli proton bulunur. Proton sayısı elementi belirler.",
      ],
      [
        "Nötronları ekle",
        "Soldaki şemaya altı, sağdakine yedi mavi nötron eklenir. Daireler ölçekli bir çekirdek fotoğrafı değildir.",
      ],
      [
        "İzotopu tanı",
        "Karbon-12 ile karbon-13 aynı elementin farklı izotoplarıdır. Kütle sayıları bir nötron kadar farklıdır.",
      ],
    ],
    (p, t) => {
      for (const [cx, n] of [
        [246, 6],
        [552, 7],
      ]) {
        for (let i = 0; i < 6 + n; i++) {
          const a = i * 2.39996,
            r = 13 * Math.sqrt(i),
            z = i < 6 ? phase(t, 0, 0.27) : phase(t, 0.28, 0.84);
          if (!z) continue;
          const x = cx + (r + 53 * (1 - z)) * Math.cos(a),
            y = 184 + (r + 53 * (1 - z)) * Math.sin(a);
          p.dot(x, y, 14 * z, i < 6 ? red : sky, deep, 1);
        }
        p.text(cx, 290, "Karbon-" + (6 + n), 24, white);
        p.text(cx, 320, "6 proton  ·  " + n + " nötron", 18, faint);
      }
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
        "Bir kez daha yarıla",
        "İkinci yarı ömürden sonra başlangıç sayısının dörtte biri kalır. Her aralıkta aynı sayıyı çıkarmak bu davranışı vermez.",
      ],
    ],
    (p, t) => {
      const left = Math.round(112 * 2 ** (-2 * t));
      for (let i = 0; i < 112; i++) {
        const rank = (i * 43) % 112,
          x = 112 + 36 * (i % 14),
          y = 77 + 28 * Math.floor(i / 14);
        p.dot(x, y, rank < left ? 7.3 : 5.4, rank < left ? sea : dim);
      }
      p.labelPair(690, 170, left + "", "kalan", sun);
      p.text(400, 331, "Geçen süre  " + fmt(2 * t, 2) + " yarı ömür", 22, white);
    },
  );
  add(
    "termodinamik",
    "Pistonun dışarıya verdiği iş",
    "Aynı miktar ideal gaz sabit basınçta genleşsin. Pistonun yer değiştirmesiyle basınç–hacim düzlemindeki alanı eşleştir.",
    [
      [
        "Pistonun yükü",
        "Yavaş genleşme sırasında dış basınç sabit tutulur. Sarı ok pistonun hareket yönünü gösterir.",
      ],
      ["Gaz yer açar", "Ek hacim, kesit alanı ile pistonun yer değiştirmesinin çarpımıdır."],
      [
        "Alanı işe bağla",
        "Sabit basınçta p–V eğrisinin altındaki dikdörtgenin alanı pΔV’dir. Bu, gazın çevreye yaptığı iştir.",
      ],
    ],
    (p, t) => {
      const top = 220 - 100 * t;
      p.box(138, top, 164, 299 - top, water);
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
      p.box(479, 166, 177 * t, 127, water);
      p.line(479, 166, 479 + 177 * t, 166, sun, 4);
      p.dot(479 + 177 * t, 166, 6, sun);
      p.text(668, 325, "Hacim", 18, faint);
      p.text(471, 86, "Basınç", 18, faint);
    },
  );
  add(
    "yenilenebilir-enerji",
    "Rüzgâr kesitinden geçen enerji",
    "Aynı sürede türbin düzleminden geçen hava parçalarını say. Daha hızlı rüzgâr hem daha çok kütle hem her parçada daha çok hareket enerjisi taşır.",
    [
      [
        "Düzlemi tanı",
        "Aynı rotor alanını ve aynı hava yoğunluğunu koruyoruz. Çizgiler temsili hava paketlerinin izleridir.",
      ],
      [
        "Hızı ikiye katla",
        "İki kat hızda aynı sürede iki kat hava kütlesi geçer. Her birim kütlenin kinetik enerjisi dört katına çıkar.",
      ],
      [
        "Çarpanları birleştir",
        "Havada taşınan güç sekiz katına çıkar. Gerçek türbinin ürettiği güç ayrıca dönüşüm verimine ve işletme sınırlarına bağlıdır.",
      ],
    ],
    (p, t) => {
      const v = p.choice ? 2 : 1,
        x = 444,
        y = 181;
      p.line(x, y, x, 315, faint, 6);
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 9; i++) {
          const q = (i / 9 + t * 0.51 * v + j * 0.033) % 1;
          p.line(75 + 642 * q, 100 + j * 38, 75 + 642 * q + 9 * v, 100 + j * 38, sky, 2);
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
      p.text(395, 350, "Hız " + v + " kat  ·  Taşınan güç " + v ** 3 + " kat", 22, sun);
    },
    { label: "Rüzgâr hızı", options: ["Referans", "İki katı"] },
  );
  publish();
})();
