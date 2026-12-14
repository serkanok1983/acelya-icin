// Aynı kararı farklı koşullarda sınayan on hareketli örnek.
(() => {
  const { C, U, part, ease, L, F, ink, dash, arrow, tile, node, token, pathFn, note, axis, define } =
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
        "Kalabalık günde A düzeni 40, B düzeni 70 birim kazandırıyor. O günü önceden bilseydin hangi düzeni seçerdin?",
      ],
      [
        "Fırsat farkını ölç",
        "Kalabalık günde A’yı seçmenin fırsat kaybı 70 − 40 = 30 birimdir. Sakin gün için aynı hesabı bu kez B’nin kazancıyla yap.",
      ],
      [
        "En büyük kaybı karşılaştır",
        "Her satırdaki en büyük kayıp sağdaki çubuğa dönüşüyor. Kısa çubuğu seçersen en kötü durumda kaçırabileceğin kazancı en aza indirirsin.",
      ],
    ],
    (g, t) => {
      const gains = [
          [40, g.choice ? 50 : 80],
          [70, 30],
        ],
        best = gains[0].map((_, j) => Math.max(...gains.map(row => row[j]))),
        worst = gains.map(row => Math.max(...row.map((v, j) => best[j] - v))),
        winner = worst.indexOf(Math.min(...worst));
      ["Kalabalık gün", "Sakin gün", "En büyük fark"].forEach((v, i) => ink(g, 252 + i * 186, 62, v, 20));
      gains.forEach((row, i) => {
        const y = 110 + i * 102;
        ink(g, 76, y + 33, i ? "B" : "A", 31, cols[i]);
        row.forEach((v, j) => {
          const x = 175 + j * 186,
            delta = best[j] - v,
            k = part(t, 0.22, 0.65);
          const scan = part(t, j * 0.19, (j + 1) * 0.19);
          g.rect(x, y, 148, 66, C.tile, scan === 1 && v === best[j] ? C.sun : C.grid, 2);
          if (scan > 0 && scan < 1) {
            g.line(x - 6, y, x - 6, y + 66 * scan, C.sun, 4);
            g.line(x + 154, y, x + 154, y + 66 * scan, C.sun, 4);
          }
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
          const color = t < 0.86 ? C.sun : winner === i ? C.ice : C.red;
          g.rect(584, y + 55, 132, 9, C.tile);
          g.rect(584, y + 55, 132 * worst[i] / 50 * ease(part(t, 0.52, 0.86)), 9, color);
          ink(g, 628, y + 40, worst[i], 32, color);
        }
      });
      note(
        g,
        t < 0.4 ? "Kutularda olası kazançlar" : "Sağ sütunda her satırın en büyük farkı",
        t < 0.86 ? "" : "AB"[winner] + " seçilir",
      );
      if (t >= 0.86) ink(g, 400, 321, "En küçük üst sınır  ·  " + worst[winner] + " birim", 21, C.ice);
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
    "Bir ürünü hem erken hem ucuza teslim etmek istiyorsun. L’den daha pahalı olan M’yi listede tutmak için kaç gün kazanman gerekir?",
    [
      [
        "İki ekseni oku",
        "Sağa gitmek daha fazla zaman, yukarı çıkmak daha fazla para gerektiriyor. K kısa sürüyor, L daha ucuza geliyor.",
      ],
      [
        "M’yi hareket ettir",
        "M’yi önce L ile aynı güne koy. Sonra seçtiğin teslim gününe kaydır. Taralı bölgede kaldığı sürece M hem daha pahalı hem daha geç teslim ediliyor.",
      ],
      [
        "Baskın tasarımı bul",
        "Beyaz çizginin yatay kolu bir günü, düşey kolu bir birimi gösterir. L’ye geçince bir ölçüt iyileşir ve öteki kötüleşmezse M’yi eleyebilirsin.",
      ],
    ],
    (g, t) => {
      const x = v => 108 + 74 * v, y = v => 317 - 31 * v;
      const m = L(6, g.choice ? 7 : 5, part(t, 0.32, 0.72));
      const sweep = part(t, 0, 0.32), end = part(t, 0.72, 1);
      axis(g, 110, 317, 630, 281);
      ink(g, 82, 27, "Maliyet", 18);
      ink(g, 742, 337, "Gün", 18);
      for (let j = 4; j <= 8; j++) {
        ink(g, x(j), 339, j, 17, C.dim);
        ink(g, 91, y(j)+6, j, 17, C.dim);
        dash(g, x(4), y(j), x(8), y(j));
        dash(g, x(j), y(9), x(j), 317);
      }
      g.rect(x(6), y(5 + 4 * sweep), 163 * sweep, 124 * sweep, "#ffc46d35");
      ink(g, 135, 102, "K    4 gün · 8 birim", 20, C.ice, "left");
      ink(g, 135, 161, "L    6 gün · 5 birim", 20, C.sun, "left");
      ink(g, 135, 220, "M    " + F(m,1) + " gün · 6 birim", 20, C.sky, "left");
      if (t > 0.32) arrow(g, x(6), y(6), x(m), y(6), C.sky);
      if (end) {
        const x1 = x(L(6, m, end));
        g.line(x(6), y(5), x1, y(5), C.white, 3);
        g.line(x1, y(5), x1, y(5+end), C.white, 3);
      }
      [[4,8,"K"],[6,5,"L"],[m,6,"M"]].forEach(([a,b,s],i) => node(g,x(a),y(b),14,s,cols[i]));
      note(g, "Taralı alan · L’den pahalı ve yavaş", end < 0.8 ? "M sınırda mı?" : g.choice ? "L, M’yi eler" : "Üçü de sınırda");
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
    "Dört işlemi sırayla yapacaksın. Bir tezgâha ayırdığın süre kısalınca hangi işlemleri ayrı tezgâhlara taşıman gerekir?",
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
    "Kaç saat kaldı, kaç saat kazandın?",
    "Her yeni satır önceki ürünün süresiyle başlıyor. Taralı parçayı ayırınca kalan süreyi bir sonraki satıra taşı.",
    [
      [
        "İlk ölçümü al",
        "İlk sandalye 100 saat sürdü. %80’ini koruduğunda çalışacağın saatleri ve kazandığın saatleri ayrı ayrı söyle.",
      ],
      [
        "İkinci kısalmayı izle",
        "Dördüncü ürün için 80 saatlik şeridi kullanıyorsun. Taralı parçayı üst satırdakiyle karşılaştır. Neden aynı uzunlukta değiller?",
      ],
      [
        "Son şeridi oku",
        "Sekizinci ürün için 64 saatin beşte birini ayırdın. Kalan süreyle taralı kısmı topladığında hangi ürünün süresini bulursun?",
      ],
    ],
    (g, t) => {
      const rate = g.choice ? 0.9 : 0.8;
      const x = 127, width = 3.8;
      ink(g, 70, 49, "Ürün", 20, C.dim);
      ink(g, 315, 49, "Süre (saat)", 20, C.dim);
      ink(g, 588, 49, "Kalan", 20, C.ice);
      ink(g, 708, 49, "Kazanç", 20, C.sun);
      for (let i = 0; i < 4; i++) {
        const y = 77 + 69 * i, prev = i ? 100 * rate ** (i - 1) : 100;
        const u = i ? part(3 * t, i - 1, i) : 1;
        const cut = ease(part(u, 0.23, 0.91));
        const val = i ? prev * rate : 100, end = x + val * width;
        ink(g, 70, y + 23, 2 ** i, 24);
        g.rect(x, y, width * 100, 31, C.night, C.grid, 1);
        if (!u) continue;
        const yy = y - (i ? 69 * (1 - ease(part(u, 0, 0.23))) : 0);
        if (i) dash(g, x + prev * width, y - 36, x + prev * width, y + 31, C.dim);
        g.rect(x, yy, prev * width, 31, C.ice);
        if (cut) {
          g.rect(end, y, (prev - val) * width, 31, C.night);
          g.rect(end, y + cut * 11, (prev - val) * width, 31, C.sun);
          for (let j = 2; j < (prev - val) * width - 8; j += 8)
            g.line(end + j, y + 27 + cut * 11, end + j + 6, y + 5 + cut * 11, C.night, 2);
          g.line(end, y - 7, end, y + 38, C.white, 2);
        }
        if (cut === 1) {
          ink(g, 588, y + 24, F(val, 1), 25, C.ice);
          ink(g, 708, y + 24, i ? F(prev - val, 1) : "—", 25, C.sun);
        }
      }
      const step = Math.min(2, Math.floor(3 * t));
      note(g, "Kalan pay  %" + Math.round(rate * 100), F(100 * rate ** step, 1) + " × " + F(rate, 1) + " = " + F(100 * rate ** (step + 1), 1));
    },
    {
      label: "Öğrenme oranı",
      options: ["%80", "%90"],
      results: [
        "Üç katlamada süre 100’den 80’e, 64’e ve 51,2 saate indi. Son kazanç 64 × 0,2 = 12,8 saat.",
        "Üç katlamada süre 100’den 90’a, 81’e ve 72,9 saate indi. Son kazanç 81 × 0,1 = 8,1 saat.",
      ],
      captions: [
        null,
        [
          "İkinci ürün ilk sürenin %90’ını koruyacak. Yüz saatlik şeridin kaç saatini ayırmalısın?",
          "90 saatten 9 saat çıkar. Kalan süre, bir sonraki kısaltmanın başlangıcı olacak. Kazanç neden 10 saatin altına indi?",
          "Sekizinci ürün 81 saatin %90’ında bitiyor. Bir önceki satıra dönmek için son iki sütunda hangi sayıları toplarsın?",
        ],
      ],
    },
  );
  define(
    book,
    "stok-devir-hizi",
    "Bir raf yıl içinde kaç kez boşalır?",
    "Bir kırtasiyede yıl boyunca satılan defterlerin toplam maliyeti 600 birim. Yılın başında ve sonunda rafta kalan defterleri de maliyetleriyle değerlendir.",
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
        "60 ve 40 birimin ortalaması 50’dir. Satılan defterlerin toplam maliyeti, ortalama stok değerinin 12 katıdır.",
        "60 ve 100 birimin ortalaması 80’dir. Satılan defterlerin maliyeti aynı kalırsa stok yılda 600/80 = 7,5 kez döner.",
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
        "Koltukları tamamla",
        "En büyük kalanları bul. Altın şeritler solda birer tam koltuğa dönüşür. Sekiz koltukta iki grup aynı kalana sahip. İkisine de yer var mı?",
      ],
    ],
    (g, t) => {
      // Yüzde birliklerle çalışmak eşit kalanların eşit görünmesini sağlar.
      const n = g.choice ? 8 : 5;
      const quota = [46,33,21].map(p => p * n);
      const seats = quota.map(q => Math.floor(q / 100));
      const extra = n - seats.reduce((a,b) => a+b);
      const winners = [0,1,2].sort((a,b) => quota[b] % 100 - quota[a] % 100).slice(0, extra);
      const grow = part(t, 0, 0.34), compare = part(t, 0.32, 0.67), award = part(t, 0.67, 1);
      ink(g, 247, 39, "Tam koltuklar", 21);
      ink(g, 572, 39, "Kalan pay", 21);
      quota.forEach((q,i) => {
        const y = 72 + 90*i, r = (q % 100) / 100;
        const won = winners.includes(i);
        ink(g, 47, y+33, "ABC"[i], 26, cols[i]);
        for (let j = 0; j < seats[i]; j++) {
          const x = 96 + 74*j;
          g.rect(x,y,65,49,C.tile);
          g.rect(x,y,65 * part(grow * seats[i], j, j+1),49,cols[i]);
        }
        const at = 96 + 74 * seats[i];
        const x = L(at,450,compare);
        const w = L(65,235,compare);
        g.rect(x,y,w,49,C.tile);
        g.rect(x,y,w*r*grow,49,cols[i]);
        if (compare > 0.5) ink(g,744,y+32,F(r),21,cols[i]);
        if (won && award) {
          g.rect(at,y,65,49,null,C.sun,2);
          g.rect(L(x,at,award),y,L(w*r,65,award),49,C.sun);
        }
      });
      note(g, award < 1 ? "Kalanlara göre dağıtılacak koltuk" : "Son dağılım · A, B, C",
        award < 1 ? extra + " / " + n : seats.map((s,i) => s + Number(winners.includes(i))).join(" · "));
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
        "Her işin kendi satırı var. İlk teslim edilecek işi sıfırıncı günde başlat. Diğer şeritlerin sol uçlarını önceki işin bittiği güne kaydır.",
      ],
      [
        "Sapmayı ölç",
        "Kesikli çizgileri gün cetveline kadar izle. Bir iş beyaz çizgiyi geçerse geciktiği süre kırmızıya döner. B’nin teslim gününü değiştirince hangi iş etkileniyor?",
      ],
    ],
    (g, t) => {
      const jobs = [[0,4,7], [1,2,g.choice ? 9 : 4], [2,3,8]];
      const order = [...jobs].sort((a,b) => a[2] - b[2]);
      const x = d => 136 + d * 59;
      for (let i = 0; i <= 10; i++) {
        g.line(x(i), 282, x(i), 293, C.grid, 2);
        ink(g, x(i), 317, i, 18, C.dim);
      }
      g.line(x(0), 282, x(10), 282, C.dim, 2);
      let cursor = 0;
      order.forEach(([i,d,due],rank) => {
        const start = cursor;
        cursor += d;
        const y = 52 + i * 76;
        const k = part(t, rank * 0.19, 0.38 + rank * 0.19);
        const pos = x(start*k);
        ink(g, 32, y+28, "ABC"[i] + " · " + d + " gün", 19, cols[i], "left");
        dash(g, x(due), y-11, x(due), y+53, C.white);
        ink(g, x(due), y-16, due + ". gün", 18);
        tile(g, pos, y, d*59, 40, "", cols[i]);
        g.line(x(due), y-7, x(due), y+47, C.white, 3);
        if (t > 0.76) {
          const right = x(cursor);
          dash(g, right, y+42, right, L(y+42,282,part(t,0.76,1)), cols[i]);
          if (cursor > due) g.rect(x(due),y,59*(cursor-due)*part(t,0.76,1),40,C.red);
        }
      });
      note(g, "Beyaz çizgi · son teslim günü", t < 0.76 ? "İlk iş hangisi?" : "Sıra · " + order.map(j => "ABC"[j[0]]).join(" → "));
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
