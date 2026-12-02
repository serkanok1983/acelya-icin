// Aynı kararı farklı koşullarda sınayan on hareketli örnek.
(() => {
  const { C, U, part, L, F, ink, dash, arrow, tile, node, token, pathFn, note, axis, define } =
    window.AcelyaSayisal;
  const book = {},
    cols = [C.ice, C.sun, C.sky, C.red];
  define(
    book,
    "minimaks-pismanlik",
    "Karar verildikten sonra görülen fark",
    "Açık hava etkinliği için iki yerleşim düzeni var. Sakin bir günde iyi işleyen düzen, kalabalık bir günde daha az getirebilir.",
    [
      [
        "Kazançları aç",
        "Sütunlar talep koşullarını, satırlar seçenekleri gösteriyor. Her sütunda ulaşılabilen en yüksek kazancı bul.",
      ],
      [
        "Fırsat farkını ölç",
        "Altın çerçeve sütunun en iyi sonucunu seçiyor. Her kutunun kazancını bu değerden çıkarınca kaçırılan fırsat ortaya çıkıyor.",
      ],
      [
        "En büyük kaybı karşılaştır",
        "Her seçeneğin en büyük farkını sağda gör. En küçük üst sınırı veren düzen, minimaks pişmanlık seçimidir.",
      ],
    ],
    (g, t) => {
      const gains = [
          [40, g.choice ? 50 : 80],
          [70, 30],
        ],
        best = [70, Math.max(...gains.map((r) => r[1]))];
      ["Kalabalık gün", "Sakin gün", "En büyük fark"].forEach((v, i) => ink(g, 252 + i * 186, 62, v, 20));
      gains.forEach((row, i) => {
        const y = 110 + i * 102;
        ink(g, 76, y + 33, i ? "B" : "A", 31, cols[i]);
        row.forEach((v, j) => {
          const x = 175 + j * 186,
            delta = best[j] - v,
            k = part(t, 0.22, 0.65);
          g.rect(x, y, 148, 66, C.tile, v === best[j] ? C.sun : C.grid, 2);
          ink(
            g,
            x + 74,
            y + 40,
            k < 0.55 ? String(v) : best[j] + " − " + v + " = " + delta,
            k < 0.55 ? 27 : 17,
          );
          g.rect(x, y + 59, ((148 * delta) / 70) * k, 7, C.red);
        });
        if (t > 0.52) {
          arrow(g, 515, y + 33, 540 + 34 * part(t, 0.52, 0.84), y + 33);
          ink(g, 628, y + 43, Math.max(...row.map((v, j) => best[j] - v)), 32, C.sun);
        }
      });
      note(
        g,
        t < 0.4 ? "Kutularda olası kazançlar" : "Sağ sütunda her satırın en büyük farkı",
        t < 0.78 ? "" : g.choice ? "B seçilir" : "A seçilir",
      );
      if (!g.choice && t > 0.79) ink(g, 400, 318, "A için 30, B için 50 birim", 19, C.dim);
    },
    {
      label: "Sakin günde A’nın getirisi",
      options: ["80 birim", "50 birim"],
      results: [
        "A’nın en büyük fırsat kaybı 30, B’ninki 50 birimdir. En büyük kaybı küçük tutan seçim A olur.",
        "A’nın en büyük fırsat kaybı 30 birimde kalır. B’ninki 20’ye indiği için minimaks pişmanlık ölçütü B’yi seçer.",
      ],
    },
  );
  define(
    book,
    "pareto-siniri",
    "Bir tasarımın gölgesinde kalmak",
    "Üç tasarımın teslim süresini ve maliyetini aynı zemine yerleştir. Her iki ölçütte de daha küçük değer isteniyor.",
    [
      [
        "İki ekseni oku",
        "Sağa gitmek daha fazla zaman, yukarı çıkmak daha fazla para gerektiriyor. K kısa sürüyor, L daha ucuza geliyor.",
      ],
      [
        "M’yi hareket ettir",
        "M’nin süresi değişince noktası yatay kayıyor. L’nin sağ üstündeki bölgeyi izle.",
      ],
      [
        "Baskın tasarımı bul",
        "M süre ve maliyet bakımından L’nin gerisinde kalırsa elenir. Bir eksende iyileşip diğerinde kötüleşen tasarımlar birlikte kalabilir.",
      ],
    ],
    (g, t) => {
      const x = (v) => 100 + 64 * v,
        y = (v) => 312 - 26 * v,
        m = L(7, g.choice ? 7 : 5, part(t, 0.19, 0.8));
      axis(g, 98, 313, 585, 260);
      g.rect(x(6), 55, 672 - x(6), y(5) - 55, "#ffc46d24");
      ink(g, 685, 338, "Süre", 18);
      ink(g, 74, 40, "Maliyet", 18);
      [
        [4, 8, "K"],
        [6, 5, "L"],
        [m, 6, "M"],
      ].forEach(([a, b, s], i) => {
        dash(g, x(a), y(b), x(a), 312);
        dash(g, 98, y(b), x(a), y(b));
        node(g, x(a), y(b), 18, s, cols[i]);
      });
      note(g, "L’nin sağ üstü daha yavaş ve daha pahalı", m >= 6 ? "M baskılanır" : "Üçü de sınırda");
    },
    {
      label: "M’nin teslim süresi",
      options: ["5 gün", "7 gün"],
      results: [
        "M beş günde, 6 birim maliyetle biter. K daha hızlı ama daha pahalı, L daha ucuz ama daha yavaştır. Üçü de Pareto sınırında kalır.",
        "M yedi günde, 6 birim maliyetle biter. L hem bir gün daha erken hem bir birim daha ucuza bitirdiği için M sınırdan çıkar.",
      ],
    },
  );
  define(
    book,
    "kritik-yol-ve-bolluk",
    "İki koldan gelen iş ne zaman birleşir?",
    "Bir serginin panoları ve aydınlatması ayrı ekiplerde hazırlanıyor. Son kurulum için iki ekibin de işi bitmeli.",
    [
      [
        "Kolları başlat",
        "Üst ekip önce üç günlük A işini yapar, sonra B’ye geçer. Alt ekip sekiz günlük C işine hemen başlayabilir.",
      ],
      [
        "Kavşakta bekle",
        "Her nokta aynı gün içinde ilerliyor. Erken gelen kolun kavşakta beklediği süre, o kolun bolluğudur.",
      ],
      [
        "Son işi bitir",
        "İki önkoşul da tamamlandığında iki günlük son iş başlar. B’nin süresini değiştirip hangi ekibin beklediğine bak.",
      ],
    ],
    (g, t) => {
      const b = g.choice ? 7 : 3,
        end = Math.max(3 + b, 8),
        day = t * (end + 2),
        X = 165,
        Y = 200,
        J = 596;
      [
        [X, Y, 240, 98],
        [240, 98, 383, 98],
        [383, 98, J, Y],
        [X, Y, 305, 283],
        [305, 283, J, Y],
        [J, Y, 708, Y],
      ].forEach((v) => g.line(...v, C.grid, 6));
      ink(g, 311, 83, "A · 3 gün", 20);
      ink(g, 478, 112, "B · " + b + " gün", 20);
      ink(g, 416, 303, "C · 8 gün", 20);
      ink(g, 666, 175, "Son · 2", 18);
      function at(p, v, col) {
        const s = Math.min(p.length - 1 - 0.00001, Math.max(0, v) * (p.length - 1)),
          i = Math.floor(s);
        token(g, L(p[i][0], p[i + 1][0], s - i), L(p[i][1], p[i + 1][1], s - i), col, 10);
      }
      at(
        day < 3
          ? [
              [X, Y],
              [240, 98],
              [383, 98],
            ]
          : [
              [383, 98],
              [J, Y],
            ],
        day < 3 ? day / 3 : Math.min(1, (day - 3) / b),
        C.ice,
      );
      at(
        [
          [X, Y],
          [305, 283],
          [J, Y],
        ],
        Math.min(1, day / 8),
        C.sun,
      );
      if (day >= end)
        at(
          [
            [J, Y],
            [708, Y],
          ],
          (day - end) / 2,
          C.red,
        );
      ink(g, 94, 206, F(day, 1) + ". gün", 22);
      note(g, "Kurulum iki kolu da bekler", "Bitiş · " + (end + 2) + ". gün");
    },
    {
      label: "B işinin süresi",
      options: ["3 gün", "7 gün"],
      results: [
        "A ve B altı günde biter. Bu kol C’yi iki gün bekler. Kurulum sekizinci gün başlayıp onuncu gün biter.",
        "A ve B on günde biter. Bu kez sekizinci günde biten C onları iki gün bekler. Son kurulumla toplam süre 12 gündür.",
      ],
    },
  );
  define(
    book,
    "montaj-hatti-dengeleme",
    "On dakikalık iş kaç tezgâha sığar?",
    "Dört işlem masadan masaya ilerliyor. Her masaya ayrılan süreyi değiştirerek işlerin nerede ayrıldığını gör.",
    [
      [
        "İş şeridini oku",
        "Parçalar sırayla 3, 2, 4 ve 1 dakika sürüyor. Renkli parçaların enleri süreleriyle orantılı.",
      ],
      [
        "Tezgâhları doldur",
        "Sıradaki iş kalan süreye sığıyorsa aynı tezgâha yerleşiyor. Sığmadığında sonraki tezgâha geçiyor.",
      ],
      [
        "Boş süreyi say",
        "Her tezgâhın boş kalan çerçevesi çevrim başına kullanılmayan süreyi gösteriyor. Dört ve beş dakikalık çevrimleri karşılaştır.",
      ],
    ],
    (g, t) => {
      const cycle = g.choice ? 4 : 5,
        jobs = [3, 2, 4, 1],
        scale = g.choice ? 34 : 44,
        groups = [0],
        moves = [];
      jobs.forEach((d) => {
        if (groups.at(-1) + d > cycle) groups.push(0);
        moves.push([groups.length - 1, groups.at(-1)]);
        groups[groups.length - 1] += d;
      });
      const gap = 700 / groups.length;
      groups.forEach((sum, i) => {
        const x = 48 + i * gap;
        g.rect(x, 215, cycle * scale, 66, null, C.dim, 2);
        ink(g, x, 308, "Tezgâh " + (i + 1), 19, C.dim, "left");
      });
      let from = 40;
      jobs.forEach((d, i) => {
        const [idx, offset] = moves[i],
          v = part(t, 0.05 + 0.13 * i, 0.47 + 0.15 * i),
          x = L(from, 48 + idx * gap + offset * scale, v),
          y = L(72, 218, v) - 38 * Math.sin(Math.PI * v);
        tile(g, x, y, d * scale - 3, 58, d + " dk", cols[i], C.night);
        from += d * scale + 9;
      });
      note(g, "İş sırası korunuyor", groups.length + " tezgâh · " + (groups.length * cycle - 10) + " dk boş");
    },
    {
      label: "Bir tezgâhın çevrimi",
      options: ["5 dakika", "4 dakika"],
      results: [
        "3 ve 2 dakikalık işler ilk tezgâhı, 4 ve 1 dakikalık işler ikinciyi doldurur. İki tezgâhta da boş süre kalmaz.",
        "İş sırası korununca dört işlem ayrı tezgâhlara gider. Dört tezgâhın çevrim başına toplam 16 dakikasının 6 dakikası boş kalır.",
      ],
    },
  );
  define(
    book,
    "ekonomik-siparis-miktari",
    "Depoya bir seferde kaç kutu gelsin?",
    "Bir yıl boyunca 1.200 birim satılıyor. Parti büyüyünce kamyon daha seyrek geliyor, rafta daha çok ürün bekliyor.",
    [
      [
        "Kamyonu karşıla",
        "Her teslimatta depoya aynı miktar giriyor. Bir sonraki teslimata kadar stok düzenli tüketiliyor.",
      ],
      [
        "Bir çevrimi izle",
        "Stok sıfırla parti büyüklüğü arasında değişir. Kesikli çizgi bu çevrimdeki ortalama stoğu işaretler.",
      ],
      [
        "İki bedeli tart",
        "Her siparişin sabit bedeli 12, bir birimin yıllık elde tutma bedeli 2. 120’lik partide iki yıllık gider de 120 olur.",
      ],
    ],
    (g, t) => {
      const q = g.choice ? 240 : 120,
        n = 1200 / q,
        phase = (Math.min(t, 0.999999) * n) % 1,
        level = q * (1 - phase);
      g.rect(57, 78, 211, 217, null, C.dim, 2);
      for (let i = 0; i < Math.ceil(level / 8); i++) {
        const x = 66 + (i % 5) * 38,
          y = 260 - Math.floor(i / 5) * 29;
        tile(g, x, y, 34, 25, "", C.sun);
      }
      ink(g, 161, 326, "Depo · " + Math.ceil(level) + " birim", 20);
      axis(g, 320, 293, 416, 218);
      const sy = (v) => 291 - v * 0.84;
      dash(g, 320, sy(q / 2), 720, sy(q / 2));
      for (let i = 0; i < n; i++) {
        const a = 320 + (i * 397) / n,
          b = 320 + ((i + 1) * 397) / n;
        g.line(a, sy(q), b, 291, C.ice, 2);
        g.line(b, 291, b, sy(q), C.ice, 1);
      }
      token(g, 320 + 397 * t, sy(level), C.red, 8);
      ink(g, 522, 326, "Bir yıllık teslimat düzeni", 18);
      note(g, "Sipariş · " + n * 12 + " / yıl", "Elde tutma · " + q + " / yıl");
    },
    {
      label: "Teslimat başına",
      options: ["120 birim", "240 birim"],
      results: [
        "Yılda 10 teslimat yapılır, ortalama stok 60 birimdir. Sipariş gideri ile elde tutma gideri yılda 120’şer birimde buluşur.",
        "Yılda 5 teslimat yapılır, ortalama stok 120 birime çıkar. Yıllık sipariş gideri 60, elde tutma gideri 240 birim olur.",
      ],
    },
  );
  define(
    book,
    "birim-ogrenme-egrisi",
    "Aynı ürünü sekizinci kez yapmak",
    "Üretim sayısı her iki katına çıktığında yeni birimin süresi belirli bir oranda kısalıyor. İlk birim 100 saat sürüyor.",
    [
      [
        "İlk kalıbı çıkar",
        "Birinci birimin süresi bir ölçü şeridiyle gösteriliyor. Bu şerit sonraki süreler için başlangıç ölçüsü.",
      ],
      [
        "İkiye katla",
        "İkinci, dördüncü ve sekizinci birime geçerken her yeni şerit bir önceki şeridin seçilen oranını koruyor.",
      ],
      [
        "Kalan parçayı oku",
        "Yüzde 80 koşulunda sekizinci birim 51,2 saat sürer. Her kısalmayı o andaki süre üzerinden hesapla.",
      ],
    ],
    (g, t) => {
      const rate = g.choice ? 0.9 : 0.8;
      [1, 2, 4, 8].forEach((v, i) => {
        const y = 62 + 67 * i,
          val = 100 * rate ** i,
          k = i ? part(t, (i - 1) * 0.23, 0.32 + (i - 1) * 0.23) : 1,
          prev = i ? 100 * rate ** (i - 1) : 100;
        ink(g, 124, y + 24, v + ". birim", 19, C.dim, "right");
        g.rect(143, y, 4.9 * prev, 33, null, C.grid, 1);
        g.rect(143, y, 4.9 * L(prev, val, k), 33, cols[i]);
        ink(g, 680, y + 24, F(L(prev, val, k), 2) + " sa.", 19);
      });
      note(g, "Üretim adedi · 1 → 2 → 4 → 8", "Korunan pay · %" + Math.round(rate * 100));
    },
    {
      label: "Öğrenme oranı",
      options: ["%80", "%90"],
      results: [
        "Birinci birim 100 saat sürer. Üretim sayısı ikiye katlandıkça ilgili birimin süresi 80, 64 ve son olarak 51,2 saate iner.",
        "İkinci birim 90, dördüncü 81 saat sürer. Sekizinci birimin şeridi 72,9 saatte biter.",
      ],
    },
  );
  define(
    book,
    "stok-devir-hizi",
    "Bir raf yıl içinde kaç kez boşalır?",
    "Bir defter dükkânında yıllık satış maliyeti 600 birim. Dönem başı ve sonu stoklarını aynı maliyet ölçüsüyle raflara diz.",
    [
      [
        "İki rafı say",
        "Başlangıçta 60 birimlik stok var. İkinci rafta seçtiğin dönem sonu stoğu görünüyor. Her kutu 10 birim.",
      ],
      [
        "Orta rafı kur",
        "İki ayrı tarihteki stokların ortalaması bu örneğin stok tahminidir. Ortadaki altın raf iki miktarın arasına yerleşir.",
      ],
      [
        "Yılı böl",
        "600’ü ortalama stoğa bölünce yıllık devir sayısı çıkar. Aynı satış için daha fazla stok tutmak devir hızını düşürür.",
      ],
    ],
    (g, t) => {
      const e = g.choice ? 100 : 40,
        avg = (60 + e) / 2;
      [60, avg, e].forEach((n, i) => {
        const x = 90 + 245 * i,
          col = cols[i],
          v = i === 1 ? n * part(t, 0.13, 0.72) : n;
        g.line(x - 21, 274, x + 155, 274, C.dim, 5);
        for (let j = 0; j < Math.round(v / 10); j++) {
          const xx = x + (j % 4) * 36,
            yy = 238 - Math.floor(j / 4) * 38;
          tile(g, xx, yy, 33, 33, "", col);
        }
        ink(g, x + 65, 310, ["Başlangıç", "Ortalama", "Dönem sonu"][i], 19);
        ink(g, x + 65, 85, F(v), 28, col);
      });
      note(
        g,
        "600 ÷ " + avg + " = " + F(600 / avg) + " devir",
        "Yaklaşık " + F((365 * avg) / 600, 1) + " gün",
      );
    },
    {
      label: "Dönem sonu stoku",
      options: ["40 birim", "100 birim"],
      results: [
        "60 ve 40 birimin ortalaması 50’dir. 600 birimlik yıllık satış maliyeti bu ortalama stoğun 12 katına karşılık gelir.",
        "60 ve 100 birimin ortalaması 80’dir. Aynı satış maliyetiyle stok yılda 600/80 = 7,5 kez döner.",
      ],
    },
  );
  define(
    book,
    "banzhaf-oy-gucu",
    "Bir katılım oylamayı hangi anda değiştirir?",
    "Kuruldaki üç üyenin 4, 3 ve 2 oyu var. Bir üyenin gücünü görmek için katıldığında sonucu değiştiren toplulukları say.",
    [
      [
        "Koalisyonu kur",
        "Her küçük nokta bir üyeyi gösteriyor. A’nın henüz katılmadığı dört olası topluluk solda sıralanıyor.",
      ],
      [
        "A’yı ekle",
        "A’nın dört oyu satırlara eklenir. Önce kaybedip sonra kazanan satırlarda altın işaret belirir.",
      ],
      [
        "Güç payını oku",
        "Aynı deneyi B ve C için de yapınca kritik katılım sayıları çıkar. Karar eşiği değişince aynı oy ağırlıkları farklı güç payları verebilir.",
      ],
    ],
    (g, t) => {
      const q = g.choice ? 6 : 5,
        vals = [4, 3, 2],
        sw = [0, 0, 0];
      for (let m = 0; m < 8; m++) {
        const v = vals.reduce((a, b, i) => a + ((m >> i) & 1) * b, 0);
        vals.forEach((d, i) => {
          if (!(m & (1 << i)) && v < q && v + d >= q) sw[i]++;
        });
      }
      [0, 3, 2, 5].forEach((v, i) => {
        const y = 69 + i * 63;
        ink(g, 97, y + 8, ["Boş", "B", "C", "B + C"][i], 20, C.white);
        for (let j = 0; j < v; j++) token(g, 164 + j * 24, y, C.sky, 8);
        const k = part(t, 0.07 + i * 0.06, 0.52 + i * 0.06);
        for (let j = 0; j < 4; j++) token(g, L(639, 164 + (v + j) * 24, k), y, C.ice, 8);
        if (t > 0.7)
          ink(
            g,
            530,
            y + 6,
            v < q && v + 4 >= q ? "Eşik aşıldı" : "Sonuç aynı",
            18,
            v < q && v + 4 >= q ? C.sun : C.dim,
          );
      });
      note(g, "Kritik katılımlar · A " + sw[0] + " / B " + sw[1] + " / C " + sw[2], "Karar eşiği · " + q);
    },
    {
      label: "Karar için gereken oy",
      options: ["5 oy", "6 oy"],
      results: [
        "Beş oy gerektiğinde A, B ve C ayrı ayrı ikişer topluluğu kaybeden taraftan kazanan tarafa geçirir. Üçünün güç payı eşittir.",
        "Altı oy gerektiğinde A üç toplulukta, B ve C birer toplulukta sonucu değiştirir. Beş kritik katılımın üçü A’ya aittir.",
      ],
    },
  );
  define(
    book,
    "en-buyuk-kalan-yontemi",
    "Kesirli bir koltuğa kim oturabilir?",
    "Oyların yüzde 46, 33 ve 21’ini alan üç gruba koltukları dağıt. Önce tam kotaları yerleştir, sonra kalan parçaları ölç.",
    [
      [
        "Kotaları kes",
        "Her grubun oy payını koltuk sayısıyla çarp. Şeritlerin tam bölmeleri doğrudan verilebilecek koltukları gösteriyor.",
      ],
      [
        "Kesirleri karşılaştır",
        "Kota şeridinin sonundaki kısa parça kesirli kalandır. Bütün grupların kalanlarını aynı birimde karşılaştır.",
      ],
      [
        "Son koltuğu yerleştir",
        "Eksik koltuklar en büyük kesirli kalandan başlayarak dağıtılır. Toplamı değiştirince son koltuğun sahibini yeniden bul.",
      ],
    ],
    (g, t) => {
      const n = g.choice ? 8 : 5,
        quot = [0.46, 0.33, 0.21].map((x) => n * x),
        seat = quot.map(Math.floor),
        order = [0, 1, 2].sort((a, b) => (quot[b] % 1) - (quot[a] % 1));
      const extra = n - seat.reduce((a, b) => a + b);
      quot.forEach((q, i) => {
        const y = 66 + 84 * i;
        ink(g, 103, y + 30, ["A", "B", "C"][i], 25, cols[i]);
        for (let j = 0; j < Math.floor(q); j++) tile(g, 150 + j * 71, y, 64, 49, "1", cols[i], C.night);
        const xx = 150 + Math.floor(q) * 71;
        g.rect(xx, y, 64, 49, null, C.grid, 2);
        g.rect(xx, y, (q % 1) * 64, 49, cols[i]);
        if (order.slice(0, extra).includes(i)) {
          g.rect(xx + (q % 1) * 64, y, (1 - (q % 1)) * 64 * part(t, 0.46, 0.92), 49, C.sun);
        }
        ink(g, 625, y + 31, "Kota " + F(q), 21);
      });
      note(g, "Altın parça ek koltuğu tamamlar", n + " koltuk");
    },
    {
      label: "Toplam koltuk",
      options: ["5", "8"],
      results: [
        "Tam kotalar A’ya 2, B’ye 1, C’ye 1 koltuk verir. Son koltuğu 0,65 kalanla B alır. Dağılım 2, 2, 1 olur.",
        "Tam kotalar 3, 2 ve 1 koltuktur. Kalan iki koltuğu 0,68’er kalanla A ve C alır. Son dağılım 4, 2, 2 olur.",
      ],
    },
  );
  define(
    book,
    "en-erken-teslim-tarihi",
    "Üç siparişi bir tezgâhta sıraya koymak",
    "A, B ve C işleri aynı anda hazır. Bir tezgâh bir seferde tek iş yapabiliyor. Teslim günlerini zaman şeridinin üstüne as.",
    [
      [
        "Kartları oku",
        "Kartın genişliği işlem süresidir. İnce çizgi o iş için söz verilen teslim gününü gösterir.",
      ],
      [
        "Tarihe göre sırala",
        "İlk sıraya teslim tarihi en yakın işi kaydır. Şeritler boşluk bırakmadan uç uca eklenir.",
      ],
      [
        "Sapmayı ölç",
        "Bir işin sağ ucu kendi teslim çizgisini geçiyorsa aradaki mesafe gecikmedir. B’nin tarihini değiştirip sırayı yeniden izle.",
      ],
    ],
    (g, t) => {
      const jobs = [
          [0, 4, 7],
          [1, 2, g.choice ? 9 : 4],
          [2, 3, 8],
        ],
        order = [...jobs].sort((a, b) => a[2] - b[2]),
        x = (d) => 118 + d * 59;
      let cursor = 0;
      for (let i = 0; i <= 10; i++) {
        g.line(x(i), 256, x(i), 268, C.grid, 2);
        ink(g, x(i), 293, i, 16, C.dim);
      }
      g.line(x(0), 256, x(10), 256, C.dim, 2);
      order.forEach(([i, d, due]) => {
        const target = cursor;
        cursor += d;
        const k = part(t, 0.1, 0.8),
          xx = L(83 + i * 232, x(target), k),
          y = L(73 + i * 13, 192, k);
        dash(g, x(due), 95 + i * 24, x(due), 251, cols[i]);
        ink(g, x(due), 86 + i * 24, "ABC"[i] + " · " + due, 16, cols[i]);
        tile(g, xx, y, d * 59 - 3, 48, "ABC"[i] + " · " + d + " gün", cols[i], C.night);
      });
      note(g, "Tamamlanma günü − teslim günü", "Sıra · " + order.map((j) => "ABC"[j[0]]).join(" → "));
    },
    {
      label: "B’nin teslim günü",
      options: ["4. gün", "9. gün"],
      results: [
        "Teslim tarihine göre sıra B → A → C olur. İşler 2, 6 ve 9. günlerde tamamlanır. Yalnız C bir gün gecikir.",
        "Sıra A → C → B olur. İşler 4, 7 ve 9. günlerde tamamlanır. B tam teslim gününde biter ve hiçbir iş gecikmez.",
      ],
    },
  );
  window.AcelyaScenes.register(book);
})();
