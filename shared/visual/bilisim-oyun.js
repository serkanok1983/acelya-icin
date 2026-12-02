(() => {
  "use strict";
  const {
    ink,
    board,
    edge,
    faint,
    paper,
    mint,
    amber,
    coral,
    blue,
    violet,
    cap,
    phase,
    smooth,
    lerp,
    caption,
    rect,
    dot,
    polygon,
    arrow,
    card,
    chip,
    point,
    signal,
    gem,
    halo,
    lattice,
    scene,
  } = window.AcelyaBilisim;
  const scenes = {};
  function add(id, ...spec) {
    scenes[id] = scene(...spec);
  }
  add(
    "pong",
    "Bir sekmeyi açıp düzleştir",
    "Topu sağ duvardan sektir. Duvarın ötesinde aynalanmış bir saha açıldığında kırık yolun tek bir doğru üzerinde birleştiğini gör.",
    [
      [
        "Topu gönder",
        "Turkuaz top duvara sağa ve yukarı yönlenir. Noktalı iz açılmış, hayalî ikinci sahaya uzanır.",
      ],
      [
        "Duvarda bir bileşeni çevir",
        "Dikey duvarda yatay hız işaret değiştirir, düşey hız aynı kalır. Topun önceki ve sonraki yönlerini altın köşede karşılaştır.",
      ],
      [
        "Ayna topunu izle",
        "Gerçek top geri dönerken hayalî eş düz yoluna devam eder. İki konum her anda duvara göre simetriktir.",
      ],
    ],
    (g, t) => {
      const x = 115 + 505 * t,
        y = 282 - 165 * t,
        wall = 391,
        real = x <= wall ? x : 2 * wall - x,
        hitY = 282 - ((wall - 115) * 165) / 505;
      rect(g, 71, 66, 320, 245, ink, edge);
      rect(g, wall, 66, 324, 245, "#192e3b", edge);
      g.ctx.setLineDash([5, 7]);
      g.line(115, 282, 620, 117, edge, 2);
      g.ctx.setLineDash([]);
      g.line(wall, 68, wall, 307, amber, 4);
      g.path(
        x < wall
          ? [
              [115, 282],
              [real, y],
            ]
          : [
              [115, 282],
              [wall, hitY],
              [real, y],
            ],
        mint,
        3,
      );
      if (x > wall) {
        g.line(real, y, x, y, edge, 1);
        halo(g, x, y, 8, blue);
      }
      dot(g, real, y, 8, mint);
      caption(g, 398, 359, "Sahanın sağ kenarı bir simetri ekseni", faint);
    },
  );
  add(
    "asteroids",
    "Kenardan kaybolan aracın komşu kopyası",
    "Dikdörtgen bir oyun alanının karşı kenarlarını eşleştir. Araç sağdan çıkarken kendi hızını koruyarak soldan içeri girer.",
    [
      [
        "Hızı bir kez belirle",
        "Aracın konumu her adımda aynı hız vektörü kadar ilerler. Örnekte sürtünme ve ek itki yoktur.",
      ],
      [
        "Sınırı katla",
        "Sağdaki soluk kopya, tekrar eden oyun alanını gösterir. Sağ ve sol kenar aynı geçidin iki yanıdır.",
      ],
      [
        "İzi tamamla",
        "Aracın yönü ve hızı geçişte korunur. Ekrandaki x koordinatı yalnız sahanın genişliği kadar sarılır.",
      ],
    ],
    (g, t) => {
      const left = 106,
        right = 626,
        w = right - left,
        yy = 203 - 80 * t,
        raw = 182 + 650 * t;
      rect(g, left, 76, w, 214, ink, edge);
      for (let i = 0; i < 39; i++)
        dot(g, left + 10 + ((i * 103) % 495), 86 + ((i * 47) % 190), i % 6 === 0 ? 1.9 : 1, edge);
      for (const x of [left, right]) {
        g.line(x, 82, x, 285, blue, 3);
        for (let y = 109; y < 280; y += 43) g.line(x - 4, y, x + 4, y, blue, 2);
      }
      for (let k = 0; k < 30; k++) {
        const tt = Math.max(0, t - k * 0.0048),
          x = left + ((182 - left + 650 * tt) % w);
        dot(g, x, 203 - 80 * tt, 2.2, mint);
      }
      const x = left + ((raw - left) % w);
      polygon(
        g,
        [
          [x + 14, yy - 2],
          [x - 9, yy - 7],
          [x - 5, yy],
          [x - 8, yy + 8],
        ],
        mint,
        paper,
      );
      arrow(g, x + 19, yy - 2, x + 58, yy - 7, amber);
      caption(g, 400, 350, "Sağ kenar ↔ sol kenar", faint);
    },
  );
  add(
    "snake",
    "Baş ilerlerken kuyruk ne zaman kalır?",
    "Yılanın gövdesini sıralı hücreler olarak izle. Yem alındığında aynı hareket adımında kuyruğun yerinde kalması büyümeyi açıklar.",
    [
      ["Kuyruğu sıraya diz", "Baş sağa bakıyor, en soldaki hücre kuyruk. Her adım öne yeni bir baş ekler."],
      [
        "Yeme ulaş",
        "İlk adımda kuyruk silinir. İkinci adımda baş yemin hücresine girer ve eski kuyruk o tur korunur.",
      ],
      [
        "Uzunluğu denetle",
        "Sonraki olağan adım bir baş ekler ve bir kuyruk siler. Dört hücrelik başlangıç bu örnekte beş hücreye çıkmıştır.",
      ],
    ],
    (g, t) => {
      const n = Math.min(4, Math.floor(5 * t)),
        positions = [
          [4, 3],
          [3, 3],
          [2, 3],
          [1, 3],
        ],
        moves = [
          [5, 3],
          [6, 3],
          [6, 2],
          [7, 2],
        ],
        x = 133,
        y = 64,
        s = 51;
      lattice(g, x, y, 5, 10, s);
      for (let i = 0; i < n; i++) {
        positions.unshift(moves[i]);
        if (i !== 1) positions.pop();
      }
      if (n < 2) gem(g, x + 6.5 * s, y + 3.5 * s, 11, amber);
      positions.forEach(([cx, cy], i) => {
        rect(g, x + cx * s + 4, y + cy * s + 4, s - 8, s - 8, i === 0 ? mint : board, mint);
        if (i === 0) dot(g, x + (cx + 0.65) * s, y + (cy + 0.4) * s, 3, ink);
      });
      caption(g, 400, 369, "Uzunluk " + positions.length + " hücre", mint, 23);
    },
  );
  add(
    "breakout",
    "Temas edilen yüz yönü belirler",
    "Tuğlanın üst yüzünde ve yan yüzünde gerçekleşen temasları ayrı ayrı göster. Topun yalnız yüzeye dik hız bileşeni tersine döner.",
    [
      [
        "Temas yüzünü seç",
        "Bir dikdörtgen tuğlanın üst kenarına veya sol kenarına yaklaş. İki örnekte de top köşelerden uzakta tek bir yüze değer.",
      ],
      [
        "Normali gör",
        "Altın ok temas yüzüne diktir. Hareketi yüz boyunca ve yüzeye dik olmak üzere iki bileşene ayır.",
      ],
      [
        "Yansımayı izle",
        "Üst kenarda düşey hız, sol kenarda yatay hız tersine döner. İdeal sekmede hızın büyüklüğü korunur.",
      ],
    ],
    (g, t) => {
      const side = g.choice === 1,
        pts = side
          ? [
              [167, 159],
              [384, 199],
              [167, 239],
            ]
          : [
              [214, 76],
              [395, 186],
              [576, 76],
            ],
        hit = pts[1];
      rect(g, side ? 392 : 320, side ? 156 : 194, 154, 70, board, blue);
      signal(g, pts, t, mint);
      arrow(g, ...hit, hit[0] - (side ? 66 : 0), hit[1] - (side ? 0 : 66), amber);
      dot(g, ...point(pts, t), 9, paper);
      caption(
        g,
        400,
        335,
        side ? "Sol yüz · yatay hız yön değiştirir" : "Üst yüz · düşey hız yön değiştirir",
        faint,
        21,
      );
    },
    { label: "Temas yüzü", options: ["Üst yüz", "Sol yüz"] },
  );
  add(
    "oyun-2048",
    "Bir satırın birleşme muhasebesi",
    "Dört komşu taşı sola sür. Eş taşlar çiftler hâlinde birleşir ve bir hamlede yeni oluşan taş ikinci kez birleşemez.",
    [
      [
        "Dört ikiliyi gör",
        "Başlangıç satırı 2, 2, 2, 2. Bu sahnede yeni rastgele taş eklenmeden yalnız kaydırma kuralı uygulanır.",
      ],
      [
        "Komşuları eşleştir",
        "En soldaki iki taş ilk çifti, sağdaki iki taş ikinci çifti oluşturur. İki çiftin sonuçları aynı hamlede birbirini yutmaz.",
      ],
      [
        "Toplamı koru",
        "Son satır 4, 4, boş, boş olur. Taşların değer toplamı 8 kalırken birleşmeler bu hamlede skora toplam 8 puan ekler.",
      ],
    ],
    (g, t) => {
      const x = 151,
        s = 124,
        first = smooth(phase(t, 0.03, 0.47)),
        next = smooth(phase(t, 0.49, 0.91));
      for (let i = 0; i < 4; i++) rect(g, x + i * s, 134, 111, 111, ink, edge);
      for (let i = 0; i < 4; i++) {
        if (i % 2 === 1 && first === 1) continue;
        const k = i % 2 === 1 ? i - first : i,
          xx = x + (k - (i >= 2 ? next : 0)) * s + 5;
        card(g, xx, 139, 101, 101, first === 1 ? 4 : 2, i < 2 ? mint : amber);
      }
      caption(g, 400, 80, "Taş değerlerinin toplamı 8", faint, 20);
      caption(g, 400, 332, "Hamle skoru " + (first === 1 ? 8 : 0), mint, 23);
    },
  );
  add(
    "yasam-oyunu",
    "Üç hücre nasıl çeyrek tur döner?",
    "Bir yanıp sönen örüntünün komşularını say. Üç hücrelik sabit bir çizginin yerine bir sonraki kuşakta dik bir çizgi geçer.",
    [
      [
        "Yatay üçlüden başla",
        "Yaşayan hücreler aynı satırda yan yana. Her hücrenin sekiz komşusu aynı eski tahtadan okunur.",
      ],
      [
        "Komşuları say",
        "Yukarıdaki ve aşağıdaki boş orta hücreler üçer komşuyla doğar. Uçtaki iki canlı yalnız bir komşu gördüğü için söner.",
      ],
      [
        "İkinci kuşağı al",
        "Ortadaki hücre iki komşuyla kalır. Düşey üçlü bir sonraki güncellemede yeniden yataya döner, dönem ikidir.",
      ],
    ],
    (g, t) => {
      const x = 239,
        y = 40,
        s = 45,
        n = t < 0.43 ? 0 : t < 0.83 ? 1 : 2;
      lattice(g, x, y, 7, 7, s);
      for (let row = 1; row < 6; row++)
        for (let col = 1; col < 6; col++) {
          const active = n % 2 ? col === 3 && Math.abs(row - 3) <= 1 : row === 3 && Math.abs(col - 3) <= 1,
            xx = x + col * s,
            yy = y + row * s;
          if (active) rect(g, xx + 3, yy + 3, s - 6, s - 6, mint, mint);
          let neighbors = 0;
          for (let k = -1; k <= 1; k++) {
            const rr = n % 2 ? 3 + k : 3,
              cc = n % 2 ? 3 : 3 + k;
            if (Math.max(Math.abs(rr - row), Math.abs(cc - col)) === 1) neighbors++;
          }
          if (neighbors && t % 0.4 > 0.12)
            caption(g, xx + s / 2, yy + s / 2 + 6, neighbors, active ? ink : faint, 17);
        }
      caption(g, 400, 385, n + ". kuşak", paper, 20);
    },
  );
  add(
    "tetris",
    "Dört kareyi bir boşluğa çevir",
    "L biçimli dört kareyi çeyrek tur döndür. Dönüşten sonra alttaki oyukla örtüşen parça bir satırı tamamlar.",
    [
      [
        "Gövdeyi tanı",
        "Parçada birbirine kenardan bağlı dört kare var. Hedefte alttaki sırada yalnız iki bitişik hücre boş.",
      ],
      [
        "Çeyrek tur döndür",
        "Parçayı işaretli merkezi etrafında döndür. Dört karenin kenar komşulukları dönüşte korunur.",
      ],
      [
        "Oyuğa indir",
        "Son konumda alttaki iki hücre dolunca yatay sıra tamamlanır. Yanındaki sütunda kalan iki kare bir sonraki duruma aktarılır.",
      ],
    ],
    (g, t) => {
      const x = 218,
        y = 44,
        s = 37,
        drop = smooth(phase(t, 0.55, 0.94)),
        u = smooth(phase(t, 0.13, 0.47)),
        ang = ((-1 + u) * Math.PI) / 2,
        cx = x + 4.5 * s,
        cy = y + (3.5 + 2 * drop) * s,
        cleared = t > 0.97;
      lattice(g, x, y, 7, 10, s);
      const offsets = [
        [0, -1],
        [0, 0],
        [0, 1],
        [1, 1],
      ];
      for (let k = 0; k < 10; k++)
        if (k !== 4 && k !== 5 && !cleared) rect(g, x + k * s + 2, y + 6 * s + 2, s - 4, s - 4, board, blue);
      g.ctx.save();
      g.ctx.translate(cx, cy);
      g.ctx.rotate(ang);
      for (const [dx, dy] of offsets) {
        if (cleared && dy === 1) continue;
        rect(g, (dx - 0.5) * s + 2, (dy - 0.5 + (cleared ? 1 : 0)) * s + 2, s - 4, s - 4, amber, paper);
      }
      g.ctx.restore();
      caption(g, 400, 376, cleared ? "Tamamlanan satır kaldırıldı" : "Dönüş, ardından düşüş", faint, 20);
    },
  );
  add(
    "gezegen-savunmasi",
    "Yörünge neden sürekli eğrilir?",
    "Bir gökcismini çevreleyen soyut oyun alanında dairesel bir yörüngeyi izle. Hareketin teğeti ile merkez yönünü ayrı oklarla gör.",
    [
      [
        "Merkezi sabitle",
        "Mavi gövdenin etrafındaki altın cisim ideal dairesel yörüngede ilerler. Merkeze uzaklığı sabittir.",
      ],
      [
        "İki oku ayır",
        "Hız turkuaz okla yola teğet, ivme mercan okla merkeze doğrudur. İki ok her anda diktir.",
      ],
      [
        "Bir turu tamamla",
        "Hızın büyüklüğü sabitken yönü sürekli değişebilir. Düz gidiş teğet boyunca, oyun alanındaki hareket ise eğri üzerindedir.",
      ],
    ],
    (g, t) => {
      const cx = 400,
        cy = 193,
        r = 122,
        A = -Math.PI / 2 + 2 * Math.PI * t;
      for (let i = 0; i < 66; i++)
        dot(g, 63 + ((i * 129) % 680), 28 + ((i * 79) % 325), i % 6 === 0 ? 1.8 : 0.9, edge);
      dot(g, cx, cy, 40, board, blue);
      g.path(
        [
          [373, 181],
          [389, 166],
          [402, 177],
          [415, 167],
          [429, 186],
        ],
        blue,
        2,
      );
      halo(g, cx, cy, r, edge);
      const xx = cx + r * Math.cos(A),
        yy = cy + r * Math.sin(A);
      arrow(g, xx, yy, xx - 57 * Math.sin(A), yy + 57 * Math.cos(A), mint);
      arrow(g, xx, yy, xx - 43 * Math.cos(A), yy - 43 * Math.sin(A), coral);
      gem(g, xx, yy, 9, amber);
      caption(g, 400, 376, "Hız teğet boyunca  ·  ivme merkeze doğru", faint, 19);
    },
  );
  add(
    "formul-hafiza",
    "Eş kartı tanımak için bir iz bırak",
    "Kapalı üç çiftte bir önceki açılışı hatırla. Formülle niceliğin eşleşmesi, konum bilgisiyle birleşince ikinci denemeyi değiştirir.",
    [
      [
        "İlk iki kartı aç",
        "Solda A = πr², hemen yanında çevre kartı belirir. Farklı kavram oldukları için bu çift tekrar kapanır.",
      ],
      [
        "Alan kartının izini bul",
        "Sağdaki kart dairenin alanını söyler. İlk turda görülen formülün yerini zihninde işaretle.",
      ],
      [
        "Eşi doğrula",
        "Soldaki formül ve sağdaki daire alanı aynı ilişkiyi anlatır. Bir kez görülen konum bir sonraki denemede kanıta dönüşür.",
      ],
    ],
    (g, t) => {
      const v = ["A = πr²", "Çevre", "C = 2πr", "Küp hacmi", "V = a³", "Daire alanı"],
        targets = t < 0.32 ? [0, 1] : t < 0.55 ? [] : t < 0.76 ? [5] : [0, 5];
      for (let i = 0; i < 6; i++) {
        const x = 138 + (i % 3) * 181,
          y = 77 + Math.floor(i / 3) * 113,
          on = targets.includes(i),
          rise = on ? 5 * Math.sin(Math.PI * t) : 0;
        card(g, x, y - rise, 157, 83, on ? v[i] : "◇", on ? (i === 1 ? amber : mint) : edge);
      }
      caption(
        g,
        400,
        346,
        t < 0.32
          ? "İlk deneme"
          : t < 0.55
            ? "Kartlar yeniden kapalı"
            : t < 0.76
              ? "Alan kartı bulundu"
              : "Eşleşme doğrulandı",
        paper,
        20,
      );
    },
  );
  add(
    "mayin-tarlasi",
    "İki komşuluk kümesini birbirinden çıkar",
    "Kareli bulmacada gizli işaretleri say. Bir ipucunun komşuları ötekinin içinde kalınca fark hücresi hakkında kesin bilgi doğar.",
    [
      [
        "Kapalı üç hücreyi bul",
        "Üst sırada A, B, C kapalı. Çerçeve dışı yeni komşu yok. Alt sıradaki açık hücrelerin sayıları komşu gizli işaret adedini verir.",
      ],
      [
        "İki ipucunu birleştir",
        "Alttaki sol ipucu A ve B’de toplam bir işaret bulunduğunu söyler. Orta ipucu A, B ve C’de toplam bir işaret olduğunu söyler.",
      ],
      [
        "Fazla hücreyi ayır",
        "Aynı bir işaret A ile B arasında kullanıldığı için C’de işaret olamaz. A ile B’nin hangisi olduğu hâlâ belirsizdir.",
      ],
    ],
    (g, t) => {
      const x = 241,
        y = 86,
        s = 101;
      lattice(g, x, y, 2, 3, s);
      for (let i = 0; i < 3; i++)
        card(
          g,
          x + 5 + i * s,
          y + 6,
          s - 10,
          s - 12,
          t > 0.76 && i === 2 ? "Açık" : "ABC"[i],
          i === 2 && t > 0.76 ? mint : blue,
        );
      for (let i = 0; i < 3; i++) {
        if (i < 2) caption(g, x + (i + 0.5) * s, y + 1.63 * s, "1", amber, 35);
        else caption(g, x + (i + 0.5) * s, y + 1.59 * s, "açık", faint, 17);
      }
      const a = x + s * 0.5,
        b = x + s * 1.5;
      for (let i = 0; i < 2; i++) g.line(a, y + 1.36 * s, x + (i + 0.5) * s, y + 0.9 * s, amber, 2);
      if (t > 0.36)
        for (let i = 0; i < 3; i++) g.line(b, y + 1.36 * s, x + (i + 0.5) * s, y + 0.9 * s, mint, 2);
      caption(g, 400, 350, t > 0.76 ? "C = (A + B + C) − (A + B) = 0" : "A + B = 1", paper, 22);
    },
  );
  add(
    "hanoi-kuleleri",
    "Üç diskin yedi hamlesi",
    "En büyük diski hedefe götürmek için üstteki iki diski geçici direğe topla. Her hamlede tek bir disk taşınır.",
    [
      [
        "İki diske yer aç",
        "Küçüğü hedefe, ortancayı geçici direğe, küçüğü onun üstüne taşı. Büyük disk artık serbesttir.",
      ],
      [
        "Büyüğü hedefe geçir",
        "Dördüncü hamlede en büyük disk tek başına hedef direğine gider. Daha büyük bir diskin küçük üzerine konmasına hiçbir adımda izin verilmez.",
      ],
      [
        "Üst kuleyi tamamla",
        "Aynı iki disk hareketi bu kez geçici direkten hedefe yapılır. Toplam 3 + 1 + 3 = 7 hamle gerekir.",
      ],
    ],
    (g, t) => {
      const moves = [
          [0, 2],
          [0, 1],
          [2, 1],
          [0, 2],
          [1, 0],
          [1, 2],
          [0, 2],
        ],
        k = Math.min(6, Math.floor(t * 7)),
        u = t * 7 - k,
        pegs = [[3, 2, 1], [], []],
        px = [180, 399, 619],
        col = [null, amber, mint, blue],
        draw = (n, x, y) => card(g, x - 20 - n * 13, y, 40 + 26 * n, 19, null, col[n]);
      for (let i = 0; i < k; i++) {
        const [f, d] = moves[i];
        pegs[d].push(pegs[f].pop());
      }
      const [f, d] = moves[k],
        n = pegs[f].pop();
      px.forEach((x, j) => {
        g.line(x, 122, x, 279, edge, 7);
        g.line(x - 83, 279, x + 83, 279, faint, 4);
        pegs[j].forEach((v, i) => draw(v, x, 257 - i * 20));
      });
      const from = 257 - pegs[f].length * 20,
        to = 257 - pegs[d].length * 20,
        pts = [
          [px[f], from],
          [px[f], 102],
          [px[d], 102],
          [px[d], to],
        ];
      draw(n, ...point(pts, u));
      caption(g, 400, 345, (t === 1 ? 7 : k + 1) + ". hamle", paper, 23);
    },
  );
  add(
    "uzay-kosucusu",
    "Zıplamanın tepesi neden yavaş görünür?",
    "Bir koşucunun sıçrayışını eş zaman aralıklarında işaretle. Yatay aralıklar sabit kalırken düşey aralıklar değişir.",
    [
      [
        "Yere basarken ayrıl",
        "Örnek zıplayış yatayda sabit hızla başlar. Düşey ilk hız yukarı, yerçekimi ivmesi aşağı yönlüdür.",
      ],
      [
        "Tepeye yaklaş",
        "Eş süreli durakların arasındaki düşey mesafe küçülür. Tepede düşey hız sıfırdır ve ivme sürer.",
      ],
      [
        "Yere dön",
        "Kalkış ve iniş yüksekliği bu örnekte eşittir. İniş sırasındaki düşey aralıklar giderek büyür.",
      ],
    ],
    (g, t) => {
      const X = (u) => 97 + 604 * u,
        Y = (u) => 270 - 163 * 4 * u * (1 - u);
      g.line(65, 289, 738, 289, edge, 4);
      for (let i = 0; i < 21; i++) g.line(72 + i * 32, 290, 64 + i * 32, 300, edge, 1);
      for (let i = 0; i <= 10; i++) if (i / 10 <= t) halo(g, X(i / 10), Y(i / 10), 5, blue);
      const xx = X(t),
        yy = Y(t);
      card(g, xx - 11, yy - 12, 22, 22, null, mint);
      dot(g, xx + 5, yy - 5, 2, paper);
      if (Math.abs(t - 0.5) > 0.04) arrow(g, xx + 19, yy, xx + 19, yy + 62 * (2 * t - 1), amber, 6);
      caption(g, 400, 351, "Eş zaman aralıklarındaki konum izleri", faint, 20);
    },
  );
  add(
    "isik-sondurme",
    "İki hamlenin kesiştiği lamba",
    "Bir anahtara basınca kendisi ve kenar komşuları durum değiştirir. İki komşu anahtarın etki alanlarını ayrı renklerde izle.",
    [
      [
        "Başlangıçta ışıkları söndür",
        "Tahtada bütün lambalar sönük. A düğmesinin artı biçimli komşuluğu ilk hamlede yanar.",
      ],
      [
        "Komşu düğmeye bas",
        "B’nin artısı ilk desenle iki hücrede kesişir. İkinci kez çevrilen bu iki lambaya dikkat et.",
      ],
      [
        "Ortak parçayı çıkar",
        "İki kez çevrilen lambalar başlangıçtaki sönük durumuna döner. Yalnız bir kez dokunulan altı lamba yanık kalır.",
      ],
    ],
    (g, t) => {
      const x = 247,
        y = 46,
        s = 60,
        l = t > 0.18,
        r = t > 0.58;
      lattice(g, x, y, 5, 5, s);
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 5; i++) {
          const a = l && Math.abs(j - 2) + Math.abs(i - 2) <= 1,
            b = r && Math.abs(j - 2) + Math.abs(i - 3) <= 1,
            xx = x + (i + 0.5) * s,
            yy = y + (j + 0.5) * s;
          dot(g, xx, yy, 14, a !== b ? (a ? mint : amber) : ink, a && b ? coral : edge);
          if (j === 2 && (i === 2 || i === 3))
            caption(g, xx, yy + 5, i === 2 ? "A" : "B", a !== b ? ink : paper, 13);
        }
      caption(
        g,
        400,
        377,
        r ? "6 yanık · 2 kesişim sönük" : l ? "İlk anahtarın beş lambası" : "İlk hamleden önce",
        paper,
        19,
      );
    },
  );
  window.AcelyaScenes.register(scenes);
})();
