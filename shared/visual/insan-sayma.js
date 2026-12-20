// Yedi farklı sayma ve ispat sahnesi; her çizimde renk bir matematiksel ayrımı taşır.
(() => {
  "use strict";
  const scenes = {},
    ink = "#172b37",
    muted = "#9fb9bd",
    paper = "#f1e3be",
    jade = "#76d6bc",
    gold = "#f8c06f",
    clay = "#eb937e",
    blue = "#8fbde7",
    violet = "#b4a0d1";
  const palette = [jade, gold, clay, blue, violet, "#c5d788", "#7fc5cf"];
  function add(slug, title, lead, chapters, draw, choices, results) {
    scenes[slug] = { title, lead, steps: chapters.map(([title, text]) => ({ title, text })), draw };
    if (choices) scenes[slug].choices = { label: "Örneği değiştir", options: choices, results };
  }
  const center = (g, x, y, str, size = 20, color = paper) => g.text(x, y, str, size, color, "center");
  function formula(g, text) {
    center(g, 400, 372, text, 24);
  }
  function tilings(n, sofar = [], arr = []) {
    if (n === 0) arr.push(sofar);
    if (n >= 1) tilings(n - 1, [...sofar, 1], arr);
    if (n >= 2) tilings(n - 2, [...sofar, 2], arr);
    return arr;
  }
  function choose(n, k) {
    let a = 1;
    for (let i = 1; i <= k; i++) a = (a * (n - i + 1)) / i;
    return a;
  }
  add(
    "fibo+pascal",
    "Döşemelerin sığ köşegeni",
    "Seçtiğin şeridi kare ve domino taşlarıyla her olası biçimde döşe. Aynı örnekler Pascal üçgeninde nerede duruyor?",
    [
      ["Döşe", "Kare bir hücre, domino iki hücre kaplıyor. En alttaki döşemede yalnız kare var. Çizgi onu Pascal üçgenindeki hangi sayıyla birleştiriyor?"],
      [
        "Grupla",
        "Bir domino ve üç kare kullanırsan dört taş dizersin. Dominoyu dört farklı yere koyabilirsin. Üçgendeki 4 sayısına kaç çizgi ulaşıyor?",
      ],
      [
        "Köşegeni izle",
        "İki domino ve bir kare için üç sıra var. Hiç domino kullanmadığın tek sırayı ve bir dominolu dört sırayı ekle. İşaretli köşegenin toplamı 1 + 4 + 3 = 8.",
      ],
    ],
    (g, t) => {
      const length = g.choice ? 4 : 5;
      let sets = tilings(length).sort((a, b) => b.length - a.length),
        active = Math.min(2, Math.floor(t * 3)),
        pts = [];
      sets.forEach((tiles, j) => {
        let pos = 0,
          k = length - tiles.length;
        tiles.forEach((w) => {
          let x = 77 + pos * 35,
            y = 74 + (sets.length - j - 1) * 29;
          g.rect(x, y, w * 35 - 3, 20, w === 1 ? "#7ca9a6" : gold, k === active ? paper : ink, 1.4);
          if (w === 2) g.circle(x + w * 17.5, y + 10, 2, ink);
          pos += w;
        });
      });
      center(g, 164, 47, g.choice ? "Dört hücrelik şerit" : "Beş hücrelik şerit", 18);
      for (let k = 2; k >= 0; k--) {
        const n = length - k;
        pts.push([544 + (k - n / 2) * 43, 61 + n * 45]);
      }
      // Her döşemeyi domino sayısına karşılık gelen Pascal hücresine bağla.
      for (let j = 0; j < sets.length; j++) {
        const k = length - sets[j].length;
        if (k > active) break;
        const [x, y] = pts[2 - k];
        const row = 84 + (sets.length - j - 1) * 29;
        const start = 77 + length * 35;
        const phase = g.phase(t, k / 3, (k + 1) / 3);
        const tip = start + (x - 23 - start) * phase;
        const rise = phase * phase * (3 - 2 * phase);
        const point = row + (y - row) * rise;
        const line = [[start, row]];
        for (let u = 0.05; u < phase; u += 0.05)
          line.push([start + (x - 23 - start) * u, row + (y - row) * u * u * (3 - 2 * u)]);
        line.push([tip, point]);
        g.path(line, k === active ? palette[k] : "#426471", 2);
        if (k === active) g.circle(tip, point, 6, palette[k]);
      }
      for (let n = 0; n <= 5; n++)
        for (let k = 0; k <= n; k++) {
          let x = 544 + (k - n / 2) * 43,
            y = 61 + n * 45,
            is = n + k === length;
          g.circle(x, y, 16, is ? palette[k] : "#273f4a");
          center(g, x, y + 6, choose(n, k), 16, is ? ink : muted);
        }
      const a = pts[2 - active];
      g.circle(a[0], a[1], 21, null, paper, 2);
      formula(g, g.choice ? "F₅ = 1 + 3 + 1 = 5" : "F₆ = 1 + 4 + 3 = 8");
    },
  );
  scenes["fibo+pascal"].choices = {
    label: "Şeridin uzunluğu",
    options: ["Beş hücre", "Dört hücre"],
    results: [
      "Beş hücrenin sekiz döşemesi Pascal üçgeninde 1 + 4 + 3 biçiminde gruplanır.",
      "Komşu sığ köşegende C(4,0) + C(3,1) + C(2,2) = 1 + 3 + 1 = 5 elde edilir.",
    ],
    captions: [
      null,
      [
        "Dört hücreyi tekli kare ve ikili dominolarla boşluksuz ört.",
        "Hiç domino yoksa bir, bir domino varsa üç, iki domino varsa bir sıra bulunur.",
        "Komşu sığ köşegende C(4,0) + C(3,1) + C(2,2) = 1 + 3 + 1 = 5 elde edilir.",
      ],
    ],
  };
  add(
    "fibo",
    "Kareler büyürken alan nereye gider?",
    "Her yeni karenin kenarı önceki dikdörtgenin uzun kenarına tam oturur. Son kareyi değiştirip alanı karşılaştır.",
    [
      ["Başla", "Yan yana gelen iki birim kare 1 × 2 dikdörtgenini oluşturur."],
      ["Ekle", "Bir sonraki kareyi uzun kenara ekle. Yeni uzun kenar önceki iki kenarın toplamıdır."],
      [
        "Alan eşitliği",
        "Yedi karenin alanları toplamı son dikdörtgenin alanına eşittir. Uçtan uca aynı çizime bakarak 13 × 21 = 273 bulursun.",
      ],
    ],
    (g, t) => {
      const data = [
          [0, 0, 1],
          [1, 0, 1],
          [0, 1, 2],
          [-3, 0, 3],
          [-3, -5, 5],
          [2, -5, 8],
          [-3, 3, 13],
        ],
        scale = 19;
      const limit = g.choice ? 6 : 7;
      const progress = 2 + t * (limit - 2);
      const count = Math.floor(progress);
      const active = Math.min(limit - 1, count);
      data.slice(0, limit).forEach(([x, y, s], i) => {
        const xx = 69 + (y + 5) * scale, yy = 66 + (10 - x - s) * scale;
        const size = s * scale;
        g.rect(xx, yy, size, size, "#1f3540", "#40525a", 2);
        // Birleşme boyunca ortak kenarı sabit tut. Alanı kare tamamlandığında ekle.
        const f = g.phase(progress, i, i + 1);
        if (!f) return;
        const side = size * f;
        const px = xx + (i === 4 || i === 5 ? size - side : 0);
        const py = yy + (i === 5 ? size - side : 0);
        g.rect(px, py, side, side, palette[i], ink, 2);
        if (side > 26) center(g, px + side / 2, py + side / 2 + 7, s, side > 64 ? 27 : 17, ink);
      });
      let sum = data.slice(0, count).reduce((n, v) => n + v[2] ** 2, 0);
      center(g, 608, 125, "Eklenen kare", 20, muted);
      center(g, 608, 179, data[active][2] + " × " + data[active][2], 36, palette[active]);
      center(g, 608, 246, "Tamamlanan alan", 20, muted);
      center(g, 608, 289, sum, 34, paper);
      formula(g, g.choice ? "1² + 1² + 2² + 3² + 5² + 8² = 104" : "1² + 1² + 2² + 3² + 5² + 8² + 13² = 273");
    },
  );
  scenes["fibo"].choices = {
    label: "Son eklenen kare",
    options: ["13 × 13", "8 × 8"],
    results: [
      "Yedi karenin toplam alanı 13 × 21 = 273 birimkaredir.",
      "Altı karenin alanları toplamı 1 + 1 + 4 + 9 + 25 + 64 = 104’tür. Dikdörtgenin 8 × 13 alanı aynı sayıyı verir.",
    ],
    captions: [
      null,
      [
        "İki birim kareyi yine yan yana koy.",
        "Kenarı sekiz olan kareyi ekleyince dur. Dikdörtgenin kenarlarını kare parçalarıyla karşılaştır.",
        "Altı karenin alanları toplamı 1 + 1 + 4 + 9 + 25 + 64 = 104’tür. Dikdörtgenin 8 × 13 alanı aynı sayıyı verir.",
      ],
    ],
  };
  add(
    "tek-sayi-toplam3",
    "Köşe karosu kimin?",
    "Kareyi bir sıra ve bir sütun büyüt. Sağ alt köşedeki işaretli karoyu hangi parçayla birlikte saydığını izle.",
    [
      ["Kareyi ör", "Bir karodan başla. Her renkte bir L çizerek kenarı birer artır. Yeni katman bir öncekinden kaç karo fazla istiyor?"],
      ["Sağ kenarı tamamla", "Sağ kenara eski karenin yüksekliği kadar karo getir. Boş kalan alt köşeye dikkat et. Bir sütunun tamamını burada saydın mı?"],
      ["Köşeyi yerleştir", "Alt sırayı soldan sağa diz. İşaretli köşe en son yerleşiyor. İki kolu ayrı saydığında bu karonun hesabı hangi kola yazıldı?"],
    ],
    (g, t) => {
      const n = g.choice ? 8 : 5, a = n - 1, size = 274 / n, left = 63, top = 68;
      const formed = g.phase(t, 0, 1/3) * a;
      const column = g.phase(t, 1/3, 2/3) * a, row = g.phase(t, 2/3, 1) * n;
      const old = Math.floor(formed) ** 2;
      const h = Math.floor(formed), k = h + 1;
      const filling = Math.floor((formed - h) * (2 * k - 1));
      const done = old + filling + Math.floor(column) + Math.floor(row);
      center(g, 200, 37, n + " × " + n + " hedefi", 23);
      g.rect(left, top, 274, 274, "#10212b", muted, 1.5);
      const tile = (x,y,s,c,corner) => {
        g.rect(x-s/2+1.5, y-s/2+1.5, s-3, s-3, c);
        g.line(x-s/2+4, y-s/2+4, x+s/2-4, y-s/2+4, "#ffffff55", 2);
        if (corner) g.path([[x,y-8],[x+8,y],[x,y+8],[x-8,y]], ink, 2.5, paper, true);
      };
      for (let j=0; j<a; j++) for (let i=0; i<a; i++) {
        const layer = Math.max(i,j), order = i === layer ? j : 2 * layer - i;
        const p = g.phase((formed - layer) * (2 * layer + 1) - order, 0, 1);
        if (!p) continue;
        const s = size * (0.35 + 0.65*p);
        tile(left + (i+.5)*size, top + (j+.5)*size, s, layer % 2 ? "#377e82" : "#68b7aa");
      }
      const edge = (count, progress, side) => {
        const c = side ? gold : clay;
        const y = side ? 160 : 264;
        const label = side ? "Sağ sütun" : "Alt sıra";
        center(g, 530, y - 36, label, 22, c);
        center(g, 704, y - 36, Math.floor(progress) + " / " + count, 23, c);
        for (let i=0; i<count; i++) {
          const start = 586 + 35 * (i - (count-1)/2), corner = !side && i === n-1;
          const x1 = left + ((side ? a : i) + .5) * size;
          const y1 = top + ((side ? i : a) + .5) * size;
          const u = g.phase(progress - i, 0, 1), p = u * u * (3 - 2 * u);
          g.rect(start-14, y-14, 28, 28, ink, c, 1.5);
          if (p === 1) g.circle(start,y,5,c);
          if (t >= 1/3) tile(start + p * (x1 - start), y + p * (y1 - y) - 25*Math.sin(p*Math.PI),
            31 + (size - 31)*p, c, corner);
        }
      };
      center(g, 584, 44, done + " karo yerinde", 27, paper);
      if (t < 1/3) {
        center(g, 584, 96, "İlk " + a + " katman", 23, jade);
        for (let j=0; j<a; j++) {
          const y = 129 + 31*j, x = 459;
          for (let q=0; q<2*j+1; q++) g.rect(x + 17*q,y-12,14,14,
            q+1 <= (formed - j)*(2*j+1) ? jade : "#304650");
          center(g, 718, y+1, String(2*j+1), 20, j <= formed ? paper : muted);
        }
      } else {
        edge(a, column, true);
        edge(n, row, false);
        center(g, 584, 333, row === n ? "Köşe alt sırada" : "Köşeyi bir kez say", 22);
      }
      formula(g, t < 1/3 ? "Eski kare   ·   " + a + " × " + a :
        a ** 2 + "  +  " + Math.floor(column) + "  +  " + Math.floor(row) + "  =  " + done);
    },
    ["5 × 5", "8 × 8"],
    [
      "Eski karede 16 karo vardı. Sağa 4, alta köşeyle birlikte 5 karo geldi. Dokuz karoluk son katmanla kare 25 karoya ulaştı.",
      "Eski karede 49 karo vardı. Sağa 7, alta 8 karo geldi. Köşeyi tek kez sayınca yeni katman 15, bütün kare 64 karo eder.",
    ],
  );
  add(
    "tek-sayi-toplam4",
    "Ortak noktada iki farklı fark",
    "Kare sayıların merdivenindeki aynı basamaktan bir ileriye, sonra bir geriye bak.",
    [
      ["Ortak nokta", "Üçüncü basamağın yüksekliği 3² = 9 birim. Altın çizgiyi kutularla birlikte izle. Her kutu bir birim yüksekliği temsil ediyor."],
      ["İleri fark", "İleriye bakınca bir sonraki kare ile fark 4² − 3² = 7 olur."],
      [
        "Geri fark",
        "Geriye bakınca 3² − 2² = 5 elde edilir. Aynı noktadaki iki fark, art arda gelen iki ayrı aralığı ölçer.",
      ],
    ],
    (g, t) => {
      let levels = [1, 4, 9, 16, 25],
        y = (v) => 299 - v * 8.05;
      let pts = [[91, y(1)]];
      levels.forEach((v, i) => {
        let x = 104 + i * 126;
        if (i) {
          pts.push([x, y(levels[i - 1])], [x, y(v)]);
        }
        g.line(72, y(v), 709, y(v), "#304754", 1);
        center(g, 55, y(v) + 5, v, 15, muted);
        center(g, x + 44, 325, i + 1 + "²", 17, muted);
      });
      pts.push([708, y(25)]);
      g.path(pts, blue, 4);
      let a = g.choice ? 4 : 9,
        b = g.choice ? 9 : 16,
        xx = g.choice ? 356 : 482,
        yy = y(a) + (y(b) - y(a)) * t;
      g.line(xx + 19, y(a), xx + 19, yy, gold, 5);
      g.circle(xx + 19, yy, 7, gold);
      // Düşey aralığı birimlere aç. Her kutu tam bir yükseklik birimidir.
      const gap = b - a;
      center(g, 235, 69, a + " ile " + b + " arası", 23);
      for (let j = 0; j < gap; j++) {
        const x = 85 + 43 * j;
        const fill = g.phase(t * gap, j, j + 1);
        g.rect(x, 96, 37, 45, "#314751", muted, 1);
        g.rect(x, 141 - 45 * fill, 37, 45 * fill, gold);
        if (fill > 0.82) center(g, x + 18, 125, j + 1, 20, ink);
        g.line(xx + 12, y(a + j), xx + 26, y(a + j), gold, 2);
      }
      g.line(xx + 12, y(b), xx + 26, y(b), gold, 2);
      formula(g, g.choice ? "∇f(3) = f(3) − f(2) = 9 − 4 = 5" : "Δf(3) = f(4) − f(3) = 16 − 9 = 7");
    },
    ["İleri fark", "Geri fark"],
    [
      "Altın çizgi 9 düzeyinden 16’ya uzanıyor. İleri fark 16 − 9 = 7.",
      "Altın çizgi 4 ile 9 düzeylerini bağlıyor. Aynı üçüncü basamakta geri fark 9 − 4 = 5.",
    ],
  );
  add(
    "tek-sayi-toplam5",
    "Tek sayı büyür, birim pay küçülür",
    "Her satırda hücre sayısı iki artıyor. Her hücrenin alanı bir önceki satırdaki alanın r katı.",
    [
      ["Sayı", "Satırlarda sırayla 1, 3, 5, 7 ve 9 hücre var. Yalnız aynı satırdaki hücreler eş büyüklükte. Her satır tamamlandığında alanı toplama ekleniyor."],
      [
        "Ağırlık",
        "Üçüncü satırda beş hücre var. Her birinin alanı r² olduğundan bu satır toplama 5r² ekler. Aynı hesabı k. satır için yaparsan (2k − 1)rᵏ⁻¹ bulursun.",
      ],
      [
        "Kuyruk",
        "Beş satırın toplamı sonlu bir kısmi toplamdır. Sonsuza dek aynı kuralı sürdürünce toplam (1 + r)/(1 − r)² olur.",
      ],
    ],
    (g, t) => {
      const r = g.choice ? 0.25 : 0.5,
        count = Math.floor(t * 5),
        total = (1 + r) / (1 - r) ** 2;
      let partial = 0;
      for (let i = 0; i < 5; i++) {
        let w = 44 * Math.sqrt(r ** i),
          n = 2 * i + 1,
          y = 60 + i * 54;
        center(g, 80, y + 26, n + " ×", 17, muted);
        const phase = g.phase(5 * t, i, i + 1);
        for (let j = 0; j < n; j++) {
          const x = 146 + j * 47;
          const side = i ? w * (1 + (1 / Math.sqrt(r) - 1) * (1 - phase)) : w;
          if (i > count) g.rect(x - w / 2, y + 22 - w / 2, w, w, "#3a535d");
          else {
            const offset = i ? 30 * (1 - phase) : 0;
            g.rect(x - side / 2, y + 22 - side / 2 - offset, side, side, palette[i]);
          }
        }
        if (i === count) g.line(123, y + 46, 123 + phase * n * 47, y + 46, palette[i], 4);
        if (i < count) partial += n * r ** i;
      }
      center(g, 635, 124, "Kısmi toplam", 19, muted);
      center(g, 635, 164, partial.toLocaleString("tr-TR", { maximumFractionDigits: 5 }), 29);
      center(g, 635, 220, "Sonsuz toplam", 19, muted);
      center(g, 635, 260, total.toLocaleString("tr-TR", { maximumFractionDigits: 3 }), 29, gold);
      formula(g, "r = " + r.toLocaleString("tr-TR") + "     •     " + count + " satır toplandı");
    },
    ["r = 1/2", "r = 1/4"],
    [
      "Her yeni satırdaki tek hücrenin alanı yarıya iniyor. Beş satırın toplamı 5,1875. Aynı kuralla sonsuz toplam 6 olur.",
      "Hücre alanı her satırda dörtte bire iniyor. Beş satırın toplamı yaklaşık 2,207. Satırlar eklendikçe toplam 20/9’a yaklaşır.",
    ],
  );
  add(
    "ispat-yontemleri",
    "Son kareye bir eş bulabilir misin?",
    "“n² çiftse n çifttir.” Bu cümleyi sınamak için ters yönden yaklaş. Kenardaki hücre sayısı tek olsaydı bütün kareyi ikişer ikişer kaplayabilir miydin?",
    [
      ["Satırları kapla", "İki hücrelik yatay taşları soldan sağa koy. İlk satır bitince bir sonraki satırın da aynı biçimde biteceğini nasıl anlarsın?"],
      ["Sütunu kapla", "Artan hücreleri son sütunda topladın. Bu sütunun uzunluğunu ilk satırla karşılaştır. Taşları dikey yerleştirince ne kalır?"],
      ["İddiaya dön", "Kenar 2k + 1 ise her satırda k yatay, son sütunda k dikey taş vardır. Geriye kalan hücreyi de say. Bu sayım n² çift olduğunda neyi dışlar?"],
    ],
    (g, t) => {
      const n = g.choice ? 7 : 5, k = (n - 1) / 2;
      const x0 = 48, y0 = 60, size = 280 / n;
      const along = g.phase(t, 0, 1/3) * n*k, down = g.phase(t, 1/3, 2/3) * k;
      const horizontal = Math.floor(along), vertical = Math.floor(down);
      const pairs = horizontal + vertical, left = n*n - 2*pairs;
      const p = g.phase(t, 2/3, 1);
      center(g, 188, 35, n + " × " + n + " kare", 24);
      for (let y=0; y<n; y++) for (let x=0; x<n; x++)
        g.rect(x0+x*size+1, y0+y*size+1, size-2, size-2, x===n-1 ? "#524330" : "#304d5e");
      const domino = (i,j,turn,progress) => {
        if (!progress) return;
        const x = x0+(i+.5)*size, y = y0+(j+.5)*size;
        const dx = turn ? 0 : size, dy = turn ? size : 0;
        const c = turn ? gold : jade;
        g.rect(x-size/2+3,y-size/2+3, size-6+dx*progress, size-6+dy*progress, c);
        g.circle(x, y, size*.115, ink);
        if (progress < 1) {
          const mx=x+dx*progress, my=y+dy*progress;
          g.circle(mx,my,size*.28,ink,paper,2);
          g.circle(mx,my,size*.115,c);
        }
        if (progress > .62) g.circle(x+dx, y+dy, size*.115*g.phase(progress,.62,1), ink);
        if (progress === 1) g.line(x+dx*.5 - (turn ? 9 : 0), y+dy*.5 - (turn ? 0 : 9),
          x+dx*.5 + (turn ? 9 : 0), y+dy*.5 + (turn ? 0 : 9), ink, 2);
      };
      for (let i=0; i<n*k; i++) domino(2*(i%k),Math.floor(i/k),false,g.phase(along-i,0,1));
      for (let j=0; j<k; j++) domino(n-1,2*j,true,g.phase(down-j,0,1));
      // Her yeni taşın iki farklı renkten birer kare örttüğünü görünür kıl.
      // Aynı renk düzeni iki köşesi eksik tahta alıştırmasında da kullanılır.
      for (let row=0; row<n; row++) for (let col=0; col<n; col++) {
        const inPair = col < n-1 ? row*k+Math.floor(col/2) < horizontal : row < 2*vertical;
        const x=x0+(col+.5)*size, y=y0+(row+.5)*size;
        if ((row+col)%2) g.circle(x,y,size*.095,inPair?ink:gold);
        else if(inPair) g.circle(x,y,size*.067,col===n-1?gold:jade);
      }
      center(g, 572, 55, "Yerleşen taşlar", 25);
      for (const [label,c,y,count] of [["Yatay",jade,112,horizontal],["Dikey",gold,178,vertical]]) {
        g.text(419,y,label,23,c);
        g.text(718,y,count,26,c,"right");
      }
      g.line(418, 205, 722, 205, muted, 1.5);
      g.text(419,249,"Açık hücre",23,clay);
      g.text(718,249,left,26,clay,"right");
      if (t < 2/3) {
        center(g, 572, 315, "2 × " + pairs + " + " + left + " = " + n*n, 25);
        formula(g, t < 1/3 ? "Bir satıra kaç taş sığar?" : "Son sütun   ·   " + n + " hücre");
      } else {
        const x = 328-size/2, y=340-size/2;
        g.rect(x-size/2+3,y-size/2+3,size-6,size-6,clay);
        g.circle(x,y,size*.26,ink);
        center(g,x,y+6,"1",18,paper);
        // Önce köşeyi sayaca bağla. Ardından aynı sayımı her tek kenar için yaz.
        const u = g.phase(p,0,.57);
        const route = [[x+size*.26,y],[377,y],[377,265],[718,265],[718,258]];
        for (let j=0; j<4; j++) {
          const [a,b] = route[j], [c,d] = route[j+1];
          const q = g.phase(u, j/4, (j+1)/4);
          if (q>0) g.line(a,b,a+(c-a)*q,b+(d-b)*q,clay,3);
          if (q>0 && q<1) g.circle(a+(c-a)*q,b+(d-b)*q,7,clay);
        }
        const reveal = g.phase(p,.57,1);
        center(g,572,315,n*n + " = 2 × " + pairs + " + 1",26);
        if (reveal) {
          g.ctx.save();
          g.ctx.globalAlpha = reveal;
          formula(g, "n = 2k + 1      ⇒      n² = 2(nk + k) + 1");
          g.ctx.restore();
        }
      }
    },
    ["5 × 5", "7 × 7"],
    [
      "Beş satırın her birinde iki yatay taş, son sütunda iki dikey taş var. 25 = 2 × 12 + 1. Sayım bir hücre açıkta kalmasının nedenini gösteriyor.",
      "Yedi satırın her birinde üç yatay taş, son sütunda üç dikey taş var. 49 = 2 × 24 + 1. Yatay ve dikey taşların sayısı değişti, bir hücre yine arttı.",
    ],
  );
  add(
    "collatz",
    "Aynı sayıya kaç adımda?",
    "Üstteki yol 6 ile başlıyor. Alttaki yolun onunla ilk nerede birleştiğini bul. Sayılar yerine aradaki çizgileri sayarsan ne değişir?",
    [
      ["İki yol", "Her çizgide bir işlem yap. Çift sayıyı ikiye böl, tek sayıyı üçle çarpıp bir ekle. İlk sayıyı yazmak henüz bir adım sayılmıyor."],
      ["Buluşma", "Dalların birleştiği sayıyı iki yoldan da hesapla. Bu sayıya kadar üstte ve altta kaç işlem yaptın?"],
      ["Ortak yol", "İki yol aynı sayıya ulaştıktan sonra hangi kuralla ayrılabilir? Kalan altı adımı iki sayaca da ekle. Baştaki farkı son toplamda bul."],
    ],
    (g, t) => {
      const top = [[59, 123, 6], [179, 123, 3]];
      const bottom = g.choice ? [[179, 258, 20]] : [[48, 258, 13], [128, 258, 40], [208, 258, 20]];
      const joint = [10, 5, 16, 8, 4, 2, 1].map((n, i) => [306 + 71 * i, 189, n]);
      function route(points, progress, color) {
        for (let i = 0; i < points.length - 1; i++) {
          const [x, y] = points[i], [xx, yy] = points[i + 1];
          const p = g.phase(progress, i, i + 1);
          g.line(x, y, xx, yy, "#415360", 3);
          if (p > 0) g.line(x, y, x + p * (xx - x), y + p * (yy - y), color, 6);
          if (p > 0 && p < 1) g.circle(x + p * (xx - x), y + p * (yy - y), 8, color);
        }
        points.forEach(([x, y, n], i) => {
          if (i === points.length - 1 && points !== joint) return;
          const shown = i <= progress;
          g.circle(x, y, 25, shown ? color : ink, shown ? color : muted, 2);
          if (shown) center(g, x, y + 8, n, 23, ink);
          if (progress >= i && progress < i + 1 && i < points.length - 1) {
            const c = g.ctx;
            c.beginPath();
            c.arc(x, y, 31, -Math.PI / 2, (2 * (progress - i) - 0.5) * Math.PI);
            c.lineWidth = 3;
            c.strokeStyle = color;
            c.stroke();
          }
        });
      }
      const prefix = g.phase(t, 0, 0.5) * 3;
      const rest = g.phase(t, 0.53, 1) * (joint.length - 1);
      [top, bottom].forEach((row, j) => {
        const color = j ? blue : gold;
        const done = Math.min(prefix, row.length);
        route([...row, joint[0]], done, color);
        const count = Math.floor(done) + Math.floor(rest);
        const msg = done < row.length ? count + " adım" :
          row.length + " + " + Math.floor(rest) + " = " + count + " adım";
        center(g, 493, j ? 290 : 96, row[0][2] + " ile başlayan yol    " + msg, 22, color);
      });
      route(joint, prefix >= Math.min(top.length, bottom.length) ? rest : -1, jade);
      const a = Math.min(5, Math.floor(rest));
      const current = joint[a][2], next = joint[a + 1][2];
      formula(g, t < 0.5 ? "Çiftse ikiye böl, tekse üç katına bir ekle." :
        current + (current % 2 ? " × 3 + 1" : " ÷ 2") + " = " + next);
    },
  );
  scenes["collatz"].choices = {
    label: "İkinci dizinin başlangıcı",
    options: ["13", "20"],
    results: [
      "6’dan 10’a iki adımda, 13’ten 40 ve 20 üzerinden üç adımda geldin. 10’dan 1’e altı adım daha var. Yolların toplam uzunlukları 8 ve 9 adım.",
      "20’yi ikiye bölünce ilk adımda 10’a ulaştın. Üst yol için iki işlem gerekti. Ortak altı adımı ekleyince 6’dan 1’e sekiz, 20’den 1’e yedi adım saydın.",
    ],
    captions: [
      null,
      [
        "20’yi ikiye bölünce çıkan sayıyı işaretle. Üstte 6’dan sonra gelen 3 için hangi işlemi uygulayacaksın?",
        "Alttaki yol birleşme noktasına daha önce vardı. 6 ile başlayan yolda aynı sayıya ulaşmak için kaç çizgi geçtin?",
        "Her yolun sayacında buluşmadan önceki ve sonraki işlem sayıları ayrı duruyor. Toplamlar arasındaki fark nereden geliyor?",
      ],
    ],
  };
  window.AcelyaScenes.register(scenes);
})();
