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
    "mantik-kapilari",
    "Elde hangi basamakta durur?",
    "Üst sırada başlangıç sayısı, alt sırada sonuç var. Altın renkli çizgiyi sağdan sola izle. Hangi basamağın ötesine geçemiyor?",
    [
      [
        "Birler basamağından başla",
        "En sağdaki 1’e bir ekle. İkilik düzende 1 + 1 = 10 eder. Sıfırı aşağıya yaz, eldeki biri sola gönder.",
      ],
      [
        "Eldeyi geçir",
        "Sağdan ikinci ve üçüncü basamaklarda da birer 1 var. Elde her birine ulaştığında o basamağın yeni değeri 0 olur.",
      ],
      [
        "Sonuç bitlerini oku",
        "En soldaki 0 ile gelen 1’in toplamı 1 eder. Buradan sola yeni bir elde çıkmaz. Alttaki dört bit birlikte 1000, yani sekizdir.",
      ],
    ],
    (g, t) => {
      const bits = g.choice ? [0, 1, 0, 1] : [0, 1, 1, 1];
      const at = i => 156 + i * 156;
      const clock = 4 * t;
      let carry = 1;
      const sums = [];
      for (let i = 3; i >= 0; i--) {
        const x = at(i), step = 3 - i, k = phase(clock, step, step + 1);
        const value = bits[i] ^ carry, next = bits[i] & carry;
        sums[i] = value;
        const color = carry ? mint : blue;
        const done = k >= 0.68;
        chip(g, x - 43, 94, 86, 60, bits[i], k > 0 ? color : faint);
        card(g, x - 43, 238, 86, 56, done ? value : "·", done ? color : edge);
        g.line(x, 155, x, 235, edge, 2);
        if (k > 0) {
          const u = phase(k, 0, 0.68);
          signal(g, [[x, 155], [x, 155 + u * 80]], 1, color);
          if (!done) gem(g, x, 155 + u * 80, 9, color);
        }
        if (next && i > 0 && k > 0.42) {
          signal(g, [[x - 51, 123], [at(i - 1) + 51, 123]], phase(k, 0.42, 1), amber);
          if (k >= 0.83) caption(g, x - 78, 102, "1", amber, 20);
        }
        carry = next;
      }
      caption(g, 400, 49, bits.join("") + " + 0001", paper, 27);
      caption(g, 712, 130, "+1", amber, 23);
      const current = Math.max(0, 3 - Math.floor(clock));
      const receiving = current === 3 || bits.slice(current + 1).every(Boolean);
      const info = !receiving ? "Elde kalmadı  ·  bit korunur" :
        bits[current] ? "1 + 1 = 10  ·  elde sola geçer" : "0 + 1 = 1  ·  elde burada durur";
      caption(g, 400, 354, clock >= 3.83 ? "Sonuç   " + sums.join("") : info, paper, 23);
    },
    {
      label: "Bir eklenecek dört bit",
      options: ["0111", "0101"],
      results: [
        "0111 + 0001 = 1000. Elde art arda üç basamaktan geçerek en soldaki 0’a ulaşır.",
        "0101 + 0001 = 0110. Elde sağdan ikinci basamaktaki 0’da durur ve üst iki bit korunur.",
      ],
      captions: [
        [],
        [
          "0101, beşin ikilik yazımıdır. En sağdaki 1’e bir eklenince toplam biti 0, elde 1 olur.",
          "Sağdan ikinci basamak 0 olduğu için gelen elde orada 1 yazar ve zincir sona erer.",
          "Başlangıçtaki üst iki bit korunur. Sonuç 0110, yani altıdır.",
        ],
      ],
    },
  );
  add(
    "mantik-devresi",
    "Bir giriş çifti, iki çıkış",
    "Tek bir lambayla yalnızca 0 ve 1 gösterebilirsin. İki sayıyı toplayınca ikinci bir lambaya ne zaman ihtiyaç duyarsın?",
    [
      [
        "İki giriş ayarla",
        "Üstteki giriş hep 1. Alttaki değeri sen belirliyorsun. Her iki kablonun da iki kapıya birden ulaştığını izle.",
      ],
      ["İki kuralı uygula", "XOR, girişler farklıysa toplam bitini yakar. AND, iki giriş de 1 olduğunda elde bitini yakar."],
      [
        "Çıkışları birlikte oku",
        "Önce elde bitini, sonra toplam bitini yaz. 1 + 0 için 01, 1 + 1 için 10 okursun. İkilik sistemde 10, iki demektir.",
      ],
    ],
    (g, t) => {
      const v = g.choice === 1 ? 0 : 1;
      for (let j = 0; j < 2; j++) {
        const y = 118 + 142 * j;
        card(g, 87, y - 25, 74, 52, j ? v : 1, blue);
        for (let k = 0; k < 2; k++)
          signal(
            g,
            [
              [162, y],
              [214 + 49 * j, y],
              [214 + 49 * j, 109 + 130 * k + 19 * j],
              [337, 109 + 130 * k + 19 * j],
            ],
            phase(t, 0.04 + 0.04 * j, 0.5),
            j && !v ? edge : blue,
          );
      }
      for (let k = 0; k < 2; k++) {
        let y = 118 + 130 * k,
          r = k ? v : 1 - v;
        chip(g, 345, y - 30, 122, 62, k ? "AND" : "XOR", amber);
        signal(
          g,
          [
            [474, y],
            [626, y],
          ],
          phase(t, 0.48, 0.91),
          r ? mint : edge,
        );
        const ready = t >= 0.91;
        card(g, 633, y - 26, 69, 54, ready ? r : "·", ready && r ? mint : faint);
        caption(g, 668, y + 60, k ? "elde" : "toplam", faint, 19);
        dot(g, 733, y, 12, ready && r ? mint : ink, ready && r ? mint : edge);
      }
      caption(g, 400, 351, t >= 0.91 ? "Elde ve toplam  ·  " + v + (1 - v) : "1 + " + v, paper, 24);
    },
    {
      label: "İkinci giriş",
      options: ["1", "0"],
      results: [
        "İki giriş de 1 olunca XOR çıkışında toplam 0, AND çıkışında elde 1 yanar. İkilik sonuç 10’dur.",
        "Girişler 1 ve 0 olunca yalnız toplam ucu yanar. Toplam 1, elde 0’dır.",
      ],
    },
  );
  add(
    "bilgisayar-sistemleri-ve-mimarisi",
    "Beş istasyonlu komut hattı",
    "Her renk bir komutu gösteriyor. Üç komutun aynı anda hangi sütunları kullandığını izle. Boş kalan bir istasyon sonraki çevrimi nasıl etkiler?",
    [
      [
        "İlk komutu getir",
        "K1 önce bellekten getirilir. Ardından komut çözülür, işlem yürütülür, gerekirse belleğe erişilir ve sonuç yazılır. Bu modelde her aşama bir çevrim sürer.",
      ],
      [
        "Üç komutu birlikte izle",
        "K1 yürütülürken K2 çözülüyor, K3 ise henüz getiriliyor. Farklı istasyonlarda oldukları için üçü de aynı çevrimde çalışabilir.",
      ],
      [
        "Son komutu çıkar",
        "K1 beşinci çevrimin sonunda biter. K2 ve K3 peşinden birer çevrim arayla çıkar. Üç komutun tamamı için yedi çevrim yeter.",
      ],
    ],
    (g, t) => {
      const names = ["Getir", "Çöz", "Yürüt", "Bellek", "Yaz"];
      const colors = [mint, amber, blue];
      const ticks = g.choice ? 8 : 7;
      const clock = t * ticks;
      const k = Math.min(ticks - 1, Math.floor(clock));
      const x = j => 119 + j * 138;
      for (let j = 0; j < names.length; j++) {
        const gap = g.choice && k === j + 1;
        chip(g, x(j) - 55, 42, 110, 47, names[j], gap ? coral : paper);
        g.line(x(j), 93, x(j), 276, edge, 1);
        if (gap) {
          caption(g, x(j), 115, "boş", coral, 19);
          g.line(x(j) - 48, 92, x(j) - 48 + 96 * (clock - k), 92, coral, 4);
        }
      }
      for (let i = 0; i < 3; i++) {
        const start = i + (g.choice && i ? 1 : 0);
        const z = clock - start;
        const y = 140 + i * 54;
        const color = colors[i];
        if (z < 0 || (i > 0 && z < 0.18)) {
          caption(g, 37, y + 6, "K" + (i + 1), faint, 19);
          continue;
        }
        for (let s = 0; s < 5; s++) {
          if (s >= z) break;
          const k = phase(z, s, s + 1);
          const end = x(s) - 49 + 98 * k;
          g.line(x(s) - 49, y + 21, end, y + 21, color, 4);
          if (k < 1) dot(g, end, y + 21, 5, color);
          else if (s < 4) dot(g, x(s), y, 4, color);
        }
        const col = Math.min(4, Math.floor(z));
        const fraction = phase(z, col, col + 0.28);
        const cx = col ? lerp(x(col - 1), x(col), smooth(fraction)) : i ? lerp(37, x(0), phase(z, 0.18, 0.32)) : x(0);
        card(g, cx - 32, y - 18, 64, 35, "K" + (i + 1), color);
        if (z >= 5) caption(g, x(4) + 65, y + 7, start + 5 + ".", color, 19);
      }
      caption(g, 400, 342, (k + 1) + ". çevrim   ·   " + (g.choice && k > 0 && k <= 5
        ? names[k - 1] + " aşaması boş" : "Tamamlanan komut  " + [0, 1, 2].filter(i => clock >= i + 5 + (g.choice && i ? 1 : 0)).length), paper, 21);
    },
    {
      label: "Komut getirme düzeni",
      options: ["Her çevrimde", "İlk iki komut arasında boş çevrim"],
      results: [
        "Bağımsız üç komut birer çevrim arayla girince sonuncusu yedinci çevrimde yazar.",
        "İlk komuttan sonra getir aşaması bir çevrim boş kalır. İkinci ve üçüncü komut birer çevrim gecikir, son yazım sekizinci çevrime kayar.",
      ],
      captions: [
        [],
        [
          null,
          "İkinci çevrimde yeni bir komut getirme. İlk komut çözülürken oluşan boşluk sonraki aşamalara taşınır.",
          "Son komut sekizinci çevrimde sonucunu yazar. Üç yararlı komuttan hiçbiri kaybolmamıştır.",
        ],
      ],
    },
  );
  add(
    "makine-dili-assembly-c",
    "Bir toplama komutunun üç görünümü",
    "İki sayıyı toplayan işlemi bir öğretim işlemcisinin komut sözcüğünde aç. Bit alanları, yazmaç adı ve aritmetik birim aynı anda görünür.",
    [
      ["İşi tarif et", "Önce R1’e 3, R2’ye 4 konmuş olsun. Küçük işlemci R1 ← R1 + R2 işlemini yapacak."],
      [
        "Sözcüğü çöz",
        "Bu sahnenin örnek sekiz bitlik kodunda 0001 toplama, 01 hedef R1, 10 kaynak R2 anlamına gelir. Bu kod yalnız gösterilen oyuncak işlemciye aittir.",
      ],
      ["Sonucu yaz", "ALU iki değeri alıp 7 üretir. R1 yeni değeri alır, R2 kendi değerini korur."],
    ],
    (g, t) => {
      const bits = g.choice ? "00011001" : "00010110",
        finish = t >= 0.98,
        first = g.choice ? amber : mint,
        second = g.choice ? mint : amber;
      caption(g, 268, 43, "İşlem", blue, 18);
      caption(g, 458, 43, "Hedef", first, 18);
      caption(g, 586, 43, "Kaynak", second, 18);
      for (let i = 0; i < 8; i++)
        card(g, 145 + i * 64, 64, 54, 42, bits[i], i < 4 ? blue : i < 6 ? first : second);
      const targetX = g.choice ? 632 : 180;
      signal(g, [[458,109], [458,119], [targetX,119], [targetX,210]], phase(t, 0, 0.25), first);
      caption(g, 400, 163, g.choice ? "ADD R2, R1" : "ADD R1, R2", paper, 24);
      chip(g, 126, 215, 107, 57, "R1 · " + (!g.choice && finish ? 7 : 3), mint);
      chip(g, 579, 215, 107, 57, "R2 · " + (g.choice && finish ? 7 : 4), amber);
      chip(g, 348, 210, 102, 71, t < 0.62 ? "+" : "7", blue);
      signal(
        g,
        [
          [237, 242],
          [343, 242],
        ],
        phase(t, 0.25, 0.62),
        mint,
      );
      signal(
        g,
        [
          [572, 242],
          [457, 242],
        ],
        phase(t, 0.25, 0.62),
        amber,
      );
      signal(
        g,
        [
          [398, 287],
          [398, 317],
          [g.choice ? 632 : 180, 317],
          [g.choice ? 632 : 180, 276],
        ],
        phase(t, 0.65, 0.98),
        first,
      );
    },
    {
      label: "Toplamın hedef yazmacı",
      options: ["R1 ← R1 + R2", "R2 ← R2 + R1"],
      results: [
        "Hedef alanı 01 ise 7 değeri R1’e gider. R2’de 4 kalır.",
        "Hedef alanı 10 olunca 7 değeri R2’ye döner. R1, başlangıçtaki 3 değerini korur.",
      ],
      captions: [
        [],
        [
          "R1 yine 3, R2 yine 4 içerir. Bu kez R2 ← R2 + R1 işlemi yapılacak.",
          "Sekiz bitlik öğretim kodunda 0001 toplama, 10 hedef R2 ve 01 kaynak R1 demektir.",
          "Toplamın geri dönüş hattı sağdaki R2’ye yönelir. Son yazmaç değerleri R1 = 3, R2 = 7 olur.",
        ],
      ],
    },
  );
  add(
    "isaretciler-ve-bellek-yonetimi",
    "Bir adım kaç bayt?",
    "Her kutu bir bayt, aynı renkli kutular bir öğe. Bir işaretçi sonraki öğeye geçtiğinde okun kaç kutu ilerlediğini say.",
    [
      [
        "Başlangıç adresini bul",
        "Dizinin ilk öğesi örnekte 100 numaralı adresten başlar. Kutuların her biri tek bayttır.",
      ],
      [
        "Bir adımı ölç",
        "İşaretçi bir sonraki rengin ilk kutusuna geçiyor. İki baytlık öğede bu adım 100’den 102’ye, dört baytlık öğede 100’den 104’e götürür.",
      ],
      [
        "Üçüncü öğeye gel",
        "İki adımın sonunda ilk adrese iki öğenin toplam genişliğini eklemiş oldun. Üçüncü öğenin ilk kutusundaki adresi bu hesapla karşılaştır.",
      ],
    ],
    (g, t) => {
      const w = g.choice === 1 ? 4 : 2,
        leg = Math.min(1, Math.floor(t * 2)),
        u = smooth(phase(2 * t - leg, 0.09, 0.89)),
        n = leg + (u === 1 ? 1 : 0),
        left = 400 - 3 * w * 53 / 2,
        s = 53;
      for (let i = 0; i < w * 3; i++) {
        const x = left + i * s,
          j = Math.floor(i / w);
        rect(g, x, 159, s - 2, 56, j === n ? board : ink, [mint, amber, blue][j]);
        caption(g, x + 25, 193, 100 + i, j === n ? paper : faint, 19);
      }
      const xx = left + 25 + (leg + u) * w * s;
      const lift = 37 * Math.sin(Math.PI * u);
      arrow(g, xx, 100 - lift, xx, 151 - lift, mint);
      caption(g, xx, 82 - lift, "p", mint, 22);
      for (let j = 0; j < 3; j++) {
        const a = left + j * w * s, b = a + w * s - 4;
        g.path([[a, 226], [a, 237], [b, 237], [b, 226]], [mint, amber, blue][j], 3);
        caption(g, (a + b) / 2, 266, (j + 1) + ". öğe", faint, 19);
      }
      caption(g, 400, 339, "100 + " + n + " × " + w + " = " + (100 + n * w), paper, 25);
    },
    {
      label: "Bir öğenin genişliği",
      options: ["2 bayt", "4 bayt"],
      results: [
        "Ok 100’den 102’ye, ardından 104’e geçer. Üçüncü öğenin ilk baytı 104 adresindedir.",
        "Ok her seferinde dört kutu ilerler. İlk öğe 100’de, ikinci 104’te, üçüncü 108’de başlar.",
      ],
    },
  );
  add(
    "isletim-sistemleri-ve-linux",
    "Bir işlemciyi üç işe paylaştır",
    "Zamanlayıcı her çevrimde kuyruğun başındaki işe sıra veriyor. C’nin ilk kez çalışmasına kadar geçen süreyi alttaki mor çizgide izle.",
    [
      [
        "İşleri kuyruğa koy",
        "A üç, B iki, C bir çevrim ister. Hepsi aynı anda hazırdır ve başlangıç sırası A, B, C’dir.",
      ],
      [
        "Birer çevrim çalıştır",
        "Bir çevrim sonunda işi kalan görev kuyruğun sonuna gider. C ilk çalışmasında tamamlanır.",
      ],
      [
        "Çalışma izini oku",
        "C iki çevrim bekledi ve üçüncü çevrimde bitti. A, B, C, A, B, A dizisinde işlerin süreleri toplamı 3 + 2 + 1 = 6 çevrimdir.",
      ],
    ],
    (g, t) => {
      const names = [],
        colors = { A: mint, B: amber, C: violet },
        rem = { A: 3, B: 2, C: 1 },
        q = g.choice ? ["C", "B", "A"] : ["A", "B", "C"],
        elapsed = t * 6,
        n = Math.floor(elapsed);
      for (let i = 0; i < n; i++) {
        const a = q.shift();
        names.push(a);
        if (--rem[a]) q.push(a);
      }
      caption(g, 208, 71, "İş · kalan çevrim", faint);
      caption(g, 548, 71, "İşlemci", faint);
      if (q.length) {
        const active = colors[q[0]];
        signal(g, [[358,143], [458,143]], elapsed - n, active);
        g.rect(478, 193, 132 * (elapsed - n), 5, active);
      }
      q.forEach((v, i) => card(g, 89 + i * 86, 116, 73, 54, v + "·" + rem[v], colors[v]));
      chip(g, 477, 104, 134, 78, n === 6 ? "Bitti" : "CPU " + q[0], n === 6 ? paper : colors[q[0]]);
      for (let i = 0; i < 6; i++)
        card(g, 115 + i * 96, 244, 79, 57, i < n ? names[i] : "·", i < n ? colors[names[i]] : edge);
      const wait = g.choice ? 0 : Math.min(2, elapsed);
      const finished = names.indexOf("C");
      if (wait > 0) g.line(115, 311, 115 + 96 * wait, 311, violet, 5);
      if (finished >= 0) {
        const at = 154 + 96 * finished;
        arrow(g, at, 211, at, 237, violet);
        caption(g, at, 202, "C bitti", violet, 18);
      }
      const cursor = 115 + Math.min(559, elapsed * 96);
      g.line(cursor, 233, cursor, 301, paper, 2);
      caption(g, 203, 358, "C’nin beklediği süre", violet, 19);
      caption(g, 416, 358, Math.floor(wait) + " çevrim", violet, 21);
      caption(g, 634, 358, "Toplam " + n + " / 6", paper, 21);
    },
    {
      label: "Hazır kuyruğunun ilk sırası",
      options: ["A · B · C", "C · B · A"],
      results: [
        "Birer çevrimlik zaman dilimleriyle A, B, C, A, B, A çalışır. Bir çevrim isteyen C üçüncü çevrimde biter.",
        "Kısa iş başa gelince sıra C, B, A, B, A, A olur. C ilk çevrimde biter. Toplam iş yine altı çevrimdir.",
      ],
      captions: [
        [],
        [
          "A, B, C için gereken süreler yine 3, 2, 1 çevrimdir. Bu kez C hazır kuyruğunun başındadır.",
          "C bir çevrimde tamamlanır. Kalan B ve A birer çevrim çalışıp sıralarını devreder.",
          "C beklemeden başladı ve ilk çevrimde bitti. C, B, A, B, A, A dizisinde toplam iş yükü yine altı çevrim.",
        ],
      ],
    },
  );
  add(
    "internet-ve-ag-teknolojileri",
    "Farklı yollardan gelen üç parça",
    "KALEM sözcüğünü üç parçaya bölüp gönder. Bir parça ötekileri geçerse alıcı, harflerin asıl sırasını nasıl bulabilir?",
    [
      [
        "Parçaları numarala",
        "Bu modelde KA birinci, LE ikinci, M üçüncü parçadır. Her satır ayrı bir yol. Kartın üzerindeki sayı parçanın sözcükteki yerini gösterir.",
      ],
      [
        "Varış sırasını izle",
        "LE henüz KA gelmeden ulaştı. Varış sütununda ilk sırayı alsa da sözcükteki yeri ikinci sıradır.",
      ],
      [
        "Özgün sıraya koy",
        "Alıcı önce LE, sonra KA, en son M parçasını aldı. Kartları kendi numaralarına göre okuduğunda yeniden KALEM elde eder.",
      ],
    ],
    (g, t) => {
      const paths = [
          [
            [108, 109],
            [235, 78],
            [423, 77],
            [590, 109],
          ],
          [
            [108, 183],
            [365, 183],
            [590, 183],
          ],
          [
            [108, 257],
            [221, 288],
            [427, 288],
            [590, 257],
          ],
        ],
        end = g.choice ? [0.78, 0.96, 0.42] : [0.78, 0.48, 0.96],
        word = ["KA", "LE", "M"],
        cols = [mint, amber, blue];
      caption(g, 108, 40, "Gönderen", faint);
      caption(g, 590, 40, "Alıcı", faint);
      caption(g, 710, 40, "Varış", faint);
      paths.forEach((pts, i) => {
        const q = phase(t, 0.03 * i, end[i]);
        signal(g, pts, q, cols[i]);
        for (const pt of pts.slice(1, -1)) halo(g, ...pt, 9, edge);
        const [x, y] = point(pts, q);
        const yy = pts[0][1];
        rect(g, 548, yy - 23, 84, 46, ink, edge);
        card(g, x - 42, y - 23, 84, 46, i + 1 + " · " + word[i], cols[i]);
        const rank = 1 + end.filter((v) => v < end[i]).length;
        caption(g, 710, yy + 7, q === 1 ? rank + "." : "·", q === 1 ? cols[i] : faint, 24);
      });
      caption(g, 400, 367, "Sözcük     " + word.map((s, i) => t >= end[i] ? s : "…").join("  "), paper, 25);
    },
    {
      label: "En hızlı ağ yolu",
      options: ["Ortadaki yol", "Alttaki yol"],
      results: [
        "2 numaralı LE önce gelir. Alıcı onu ikinci yuvaya yazar ve KA, LE, M parçalarını sırasıyla teslim eder.",
        "3 numaralı M önce gelir. Son yuvada bekler. KA ve LE gelince özgün KALEM iletisi aynı sırayla tamamlanır.",
      ],
      captions: [
        [],
        [
          null,
          "M en erken ulaştı. Varış sütununda ilk sırayı alan kart, sözcüğün son harfini taşıyor.",
          "Alıcı parçaları M, KA, LE sırasıyla aldı. Kartları kendi numaralarına göre okuduğunda yine KALEM elde eder.",
        ],
      ],
    },
  );
  add(
    "programlamaya-giris",
    "Döngünün taşıdığı küçük defter",
    "Listeyi soldan sağa oku. Her adımda sıradaki sayıyı defterdeki toplama ekle. Son sayıya geldiğinde defterde ne yazıyor?",
    [
      ["Sıfırdan başla", "Listede 2, 5 ve 3 var. Defterdeki toplam şimdilik 0. İlk sayıyı eklediğinde iki nokta yanacak."],
      [
        "Sayıları sırayla ekle",
        "Önce 0 + 2 işleminin sonucunu deftere yaz. İkinci sayıyı eklerken defterdeki bu 2’yi kullanırsın. 2 + 5 işlemiyle toplam 7’ye çıkar.",
      ],
      ["Son değeri oku", "Son karttan 3 gelir. Defterdeki 7’ye 3 eklenince 10 noktanın hepsi yanar. Baştaki üç kartın değerleri ise hiç değişmedi."],
    ],
    (g, t) => {
      const arr = [2, 5, g.choice ? -3 : 3],
        sum = [0, 2, 7, g.choice ? 4 : 10],
        n = Math.min(2, Math.floor(t * 3)),
        u = t * 3 - n;
      arr.forEach((v, i) => card(g, 106 + i * 85, 92, 68, 59, v < 0 ? "−3" : v, i === n ? amber : edge));
      const pts = [
        [139 + n * 85, 154],
        [139 + n * 85, 211],
        [487, 211],
      ];
      signal(g, pts, phase(u, 0, 0.63), amber);
      const current = sum[n + (u >= 0.74 ? 1 : 0)];
      chip(g, 496, 166, 129, 85, "Σ " + current, mint);
      const filled = lerp(sum[n], sum[n + 1], smooth(phase(u, 0.42, 0.74)));
      for (let i = 0; i < 10; i++) {
        dot(g, 301 + i * 22, 280, 7, edge);
        if (filled > i) dot(g, 301 + i * 22, 280, 7 * cap(filled - i), mint);
      }
      const term = arr[n] < 0 ? "(−3)" : arr[n];
      caption(g, 400, 338, sum[n] + " + " + term + " = " + (u >= 0.74 ? current : "?"), paper, 26);
    },
    {
      label: "Listenin sonundaki değer",
      options: ["3", "−3"],
      results: [
        "Ara toplamlar 2, 7, 10 olur. Üçüncü değer toplamı üç artırır.",
        "Ara toplamlar 2, 7, 4 olur. Negatif sayı eklenince son üç birim toplamdan geri çıkar.",
      ],
      captions: [
        [],
        [
          "Liste 2, 5 ve −3 içerir. Toplam değişkeni 0’dan başlar.",
          "2’nin üzerine 5 ekleyince yedi nokta yanar. Şimdi son karttaki eksi işaretine dikkat et.",
          "7 + (−3) = 4. Üç nokta söner ve defterde 4 kalır. Son sayının işareti, toplamın hangi yönde değişeceğini belirledi.",
        ],
      ],
    },
  );
  add(
    "algoritmalar",
    "Aranacak kartlar nasıl azalır?",
    "Sekiz kartın küçükten büyüğe dizildiğini biliyorsun. Ortadaki kartı açtığında hangi kartları tek tek incelemeden eleyebilirsin?",
    [
      [
        "Ortadaki kartı aç",
        "Ortada iki kart varsa soldakini seç. İlk baktığın kart 7. Hedef 13 olduğuna göre 7’yi ve solundaki tüm kartları birlikte eleyebilirsin.",
      ],
      ["Kalan aralığı böl", "Sağda 9, 11, 13 ve 15 kaldı. Ortadaki iki karttan soldakini aç. 11 de hedeften küçük. Arama şeridi şimdi nereye kadar daralacak?"],
      [
        "Hedefe ulaş",
        "İki adaydan soldaki 13 çıktı. Sekiz kart arasından hedefi bulmak için yalnızca üç karşılaştırma yaptın.",
      ],
    ],
    (g, t) => {
      const stages = g.choice
          ? [
              [0, 7, 3],
              [0, 2, 1],
            ]
          : [
              [0, 7, 3],
              [4, 7, 5],
              [6, 7, 6],
            ],
        k = Math.min(stages.length - 1, Math.floor(t * stages.length)),
        [lo, hi, mid] = stages[k],
        [nextLo, nextHi, nextMid] = stages[k + 1] || stages[k],
        u = t * stages.length - k,
        shrink = smooth(phase(u, 0.24, 1)),
        focus = lerp(mid, nextMid, shrink),
        X = (i) => 81 + 81 * i;
      for (let i = 0; i < 8; i++) {
        const lower = i < lo || i > hi ? 1 : i < nextLo || i > nextHi ? shrink : 0;
        const lift = k === stages.length - 1 && i === mid ? 29 * smooth(u) : 0;
        card(g, X(i), 158 + 26 * lower - lift, 66, 63, 2 * i + 1,
          i === mid && shrink < 0.5 ? amber : lower > 0.5 ? edge : mint);
      }
      const left = X(lerp(lo, nextLo, shrink)), right = X(lerp(hi, nextHi, shrink)) + 65;
      g.path([[left, 265], [left, 276], [right, 276], [right, 265]], mint, 3);
      const x = X(focus) + 33;
      caption(g, 400, 47, "Aranan  " + (g.choice ? 3 : 13), paper, 22);
      arrow(g, x, 76, x, 119, amber);
      caption(
        g,
        400,
        340,
        k === stages.length - 1
          ? g.choice
            ? "3 bulundu"
            : "13 bulundu"
          : "Aday aralığı " + (hi - lo + 1) + " kayıt",
        paper,
        23,
      );
    },
    {
      label: "Aranan tek sayı",
      options: ["13", "3"],
      results: [
        "Ortadaki kartlar sırasıyla 7, 11 ve 13’tür. Hedef üç karşılaştırmada bulunur.",
        "İlk kart 7’den küçük bir hedef aranır. Sol yarının ortasındaki 3 ile ikinci karşılaştırmada arama biter.",
      ],
      captions: [
        [],
        [
          "Sekiz sıralı kartın ilk orta değeri 7’dir. Aranan 3 daha küçüktür.",
          "Sağ taraf elenir. Soldaki üç aday 1, 3 ve 5’tir.",
          "Kalan aralığın orta kartı 3’tür. İkinci karşılaştırmada eşleşme bulunur.",
        ],
      ],
    },
  );
  add(
    "siralama-algoritmalari",
    "Aynı puanlı iki bilete ne olur?",
    "Aynı değeri taşıyan iki biletin farklı kimlikleri var. Yalnız daha büyük değerleri kaydıran eklemeli sıralamada iki biletin sırasını izle.",
    [
      [
        "Kimlikleri koru",
        "Başlangıçta 2A, 2B, 1C biletleri var. Sıralama anahtarı sayı, harf ise kaydın kimliğidir.",
      ],
      [
        "Eklenecek bileti yokla",
        "1C yerleşirken önce 2B, sonra 2A sağa kayar. Eş değerli biletler birbirinin üzerinden atlamaz.",
      ],
      [
        "Kararlılığı denetle",
        "Son sıra 1C, 2A, 2B olur. A, B’den önceydi ve ikisi aynı anahtarı taşıdığı için A yine önce kalır.",
      ],
    ],
    (g, t) => {
      const start = [204, 368, 532],
        names = ["2A", "2B", g.choice ? "2C" : "1C"],
        cols = [mint, amber, blue];
      for (let i = 0; i < 3; i++) {
        let xx,
          yy = 170;
        if (g.choice) {
          xx = start[i];
          if (i === 2) yy -= 35 * Math.sin(Math.PI * phase(t, 0.12, 0.8));
        } else if (i < 2) {
          xx = start[i] + 164 * smooth(phase(t, i === 1 ? 0.18 : 0.42, i === 1 ? 0.51 : 0.77));
        } else {
          xx = 532 - 328 * smooth(phase(t, 0.25, 0.83));
          yy -= 88 * Math.sin(Math.PI * phase(t, 0.02, 0.98));
        }
        card(g, xx - 54, yy - 30, 108, 67, names[i], cols[i]);
      }
      for (const x of start) g.line(x - 59, 242, x + 59, 242, edge, 3);
      caption(g, 400, 328, "Sayı değeri · harf kayıt kimliği", faint, 20);
    },
    {
      label: "Sağdan eklenecek kayıt",
      options: ["1C", "2C"],
      results: [
        "Sondaki 1C başa gider. 2A ve 2B sağa kayar, kendi aralarındaki sıra korunur.",
        "2C eşit puanlı 2B’nin arkasında kalır. Hiçbir kayıt kaydırılmaz ve özgün sıra 2A, 2B, 2C olarak korunur.",
      ],
      captions: [
        [],
        [
          "Üç kaydın da puanı 2, kimlikleri A, B ve C’dir.",
          "Kaldırılan 2C’nin solunda aynı puanı taşıyan 2B vardır. Kural yalnız daha büyük puanları sağa kaydırır.",
          "Eş puanlı üç kaydın sırası da korunur.",
        ],
      ],
    },
  );
  add(
    "siralama-yarisi",
    "Aynı üç karta yapılan işi say",
    "İki sırayı aynı kartlarla kur. Üstte ters duran komşuları değiştir, altta en küçük kartı başa taşı. Hangi sayaç daha çok ilerleyecek?",
    [
      [
        "Aynı girdiyi yerleştir",
        "İki sıra da 3, 2, 1 ile başlar. İki kart yer değiştirirken iki yuvaya yeni değer yazılır. Sayaç bu yüzden ikişer artar.",
      ],
      [
        "İki yolu izleyerek sırala",
        "Üstte 3 iki kez sağa kayar. Altta 1 ile 3 doğrudan yer değiştirir. Ortadaki 2 zaten yerinde olduğu için ona dokunulmaz.",
      ],
      [
        "Sayacı karşılaştır",
        "İki yöntem de kartları üç kez karşılaştırdı. Üstte üç kez yer değiştirildiği için altı yazma, altta tek seferde iki yazma gerekti.",
      ],
    ],
    (g, t) => {
      const sorted = [1, 2, 3],
        almost = [2, 1, 3];
      const seq = g.choice
          ? [
              [almost, sorted, sorted, sorted],
              [almost, almost, sorted, sorted],
            ]
          : [
              [
                [3, 2, 1],
                [2, 3, 1],
                [2, 1, 3],
                [1, 2, 3],
              ],
              [
                [3, 2, 1],
                [3, 2, 1],
                [1, 2, 3],
                [1, 2, 3],
              ],
            ],
        k = Math.min(2, Math.floor(3 * t)),
        u = smooth(3 * t - k);
      for (let j = 0; j < 2; j++) {
        const y = 74 + j * 193;
        caption(g, 158, y + 25, j ? "Seçmeli" : "Komşu takası", faint, 19);
        for (let i = 0; i < 3; i++) rect(g, 274 + i * 111, y, 83, 56, ink, edge);
        for (let v = 1; v <= 3; v++) {
          const from = seq[j][k].indexOf(v), to = seq[j][k + 1].indexOf(v);
          const pos = lerp(from, to, smooth(phase(u, 0.17, 0.83)));
          // Kartlar komşunun ya da ortada kalan kartın üstünü örtmeden geçsin.
          const lift = Math.sign(to - from) * 65 * smooth(phase(Math.min(u, 1 - u), 0, 0.18));
          card(g, 274 + pos * 111, y + lift, 83, 56, v, [null, mint, amber, blue][v]);
        }
        caption(
          g,
          661,
          y + 30,
          (j ? (t >= 2 / 3 ? 2 : 0) : 2 * Math.min(g.choice ? 1 : 3, Math.floor(3 * t))) + " yazma",
          paper,
          18,
        );
      }
    },
    {
      label: "Başlangıç dizilişi",
      options: ["3 · 2 · 1", "2 · 1 · 3"],
      results: [
        "Komşu takasında üç yer değişimi altı yuva yazımı yapar. Seçmeli yöntemin tek takası iki yazımdır.",
        "Tek ters çift vardır. Her iki yöntem yalnız 2 ile 1’i değiştirir ve ikişer yuva yazar.",
      ],
      captions: [
        [],
        [
          "İki sıra da 2, 1, 3 ile başlar. İki kart yer değiştirince iki yuvaya yazıldığı için sayaç ikişer artar.",
          "Komşu takası ilk karşılaştırmada iki kartı değiştirir. Seçmeli yöntem en küçüğü bulup ilk konuma taşır.",
          "Üstte de altta da tek takasla iki yuvaya yazıldı. İlk diziliş değişince yöntemlerin yaptığı iş eşitlendi.",
        ],
      ],
    },
  );
  add(
    "veri-yapilari",
    "Aynı harfi diziye ve listeye ekle",
    "B harfi için bir yer seç. Üstteki dizide hangi harflerin kaydığını, alttaki listede hangi bağlantıların değiştiğini izle.",
    [
      [
        "İki temsil kur",
        "Üstte A, C, D bitişik dizi yuvalarında. Altta her düğüm kendinden sonraki düğümü bir bağlantıyla gösterir.",
      ],
      [
        "Dizide yer aç",
        "Yeterli kapasite varsayımıyla önce D, sonra C birer yuva sağa kayar. Boşalan yuvaya B yazılabilir.",
      ],
      [
        "Bağlantıları güncelle",
        "Listedeki A düğümü zaten biliniyorsa yeni B önce C’ye, sonra A da B’ye bağlanır. C ve D’nin bellekteki yerleri değişmez.",
      ],
    ],
    (g, t) => {
      const xx = (i) => 127 + 136 * i,
        y = 85;
      for (let i = 0; i < 4; i++) rect(g, xx(i), y, 86, 57, ink, edge);
      for (const [v, i, mv] of [
        ["A", 0, 0],
        ["C", 1, g.choice ? 0 : smooth(phase(t, 0.29, 0.56))],
        ["D", 2, g.choice ? 0 : smooth(phase(t, 0.05, 0.33))],
      ])
        card(g, xx(i + mv), y, 86, 57, v, blue);
      const destination = xx(g.choice ? 3 : 1);
      const enter = smooth(phase(t, 0.02, g.choice ? 0.39 : 0.55));
      const drop = smooth(phase(t, g.choice ? 0.39 : 0.55, g.choice ? 0.56 : 0.72));
      card(g, lerp(47, destination, enter), lerp(13, y, drop), 86, 57, "B", amber);
      const A = [157, 253],
        B = g.choice ? [704, 310] : [320, 305],
        C = [466, 230],
        D = [627, 254];
      g.line(C[0], C[1], D[0], D[1], edge, 2);
      if (g.choice || t < 0.78) g.line(...A, ...C, mint, 2);
      if (!g.choice && t > 0.56) signal(g, [B, C], phase(t, 0.56, 0.78), amber);
      const connect = g.choice ? 0.57 : 0.78;
      if (t > connect) signal(g, [g.choice ? D : A, B], phase(t, connect, 0.97), mint);
      for (const [v, xy, col] of [
        ["A", A, mint],
        ["C", C, mint],
        ["D", D, mint],
        ["B", B, amber],
      ])
        if (v !== "B" || t > 0.56) card(g, xy[0] - 25, xy[1] - 19, 50, 38, v, col);
    },
    {
      label: "Yeni kaydın ekleneceği yer",
      options: ["A ile C arasına", "D’den sonra"],
      results: [
        "Araya eklemede dizide C ve D kayar. A’nın düğümü biliniyorsa bağlı listede B önce C’ye bağlanır, sonra A’nın bağlantısı B’ye döner.",
        "Sonda boş dizi kapasitesi varsa kaydırma gerekmez. Son düğüm D biliniyorsa bağlantısı B’ye çevrilir, B’nin ardılı boş kalır.",
      ],
      captions: [
        [],
        [
          null,
          "B, D’nin sağındaki boş dizi yuvasına yazılır. A, C ve D yerinde kalır.",
          "Son düğümün adresi bilindiği için D’den B’ye tek bağlantı eklemek yeterlidir.",
        ],
      ],
    },
  );
  add(
    "yol-bulma-algoritmalari",
    "Kısa yolun bedeli yüksek olabilir",
    "İki rota aynı hedefe bağlanır. En az kenar sayısını arayan gezgin ile en düşük toplam maliyeti arayan gezginin seçtiği yolu karşılaştır.",
    [
      [
        "Kenar bedellerini oku",
        "Üst güzergâhta iki kenarın her biri 5 birimdir. Alt güzergâh üç kenarlıdır ve her kenar 1 birim tutar.",
      ],
      [
        "Ölçüyü seç",
        "Bütün kenarları eş sayan arama iki adımlı üst rotayı seçer. Ağırlıkları toplayan en kısa yol araması alt rotayı seçer.",
      ],
      [
        "Seçilen bedeli gör",
        "Üstte 2 adım ve 10 birim bedel, altta 3 adım ve 3 birim bedel vardır. En uygun rota belirlediğin ölçüye bağlıdır.",
      ],
    ],
    (g, t) => {
      const S = [120, 192],
        E = [674, 192],
        upper = [S, [399, 81], E],
        lower = [S, [287, 278], [506, 278], E];
      for (const [route, val] of [
        [upper, 5],
        [lower, 1],
      ]) {
        g.path(route, edge, 4);
        for (let i = 1; i < route.length; i++)
          caption(
            g,
            (route[i][0] + route[i - 1][0]) / 2,
            (route[i][1] + route[i - 1][1]) / 2 - 10,
            val,
            faint,
            17,
          );
      }
      const chosen = g.choice === 1 ? lower : upper;
      signal(g, chosen, t, g.choice === 1 ? mint : amber);
      for (const pt of [...upper, ...lower.slice(1, -1)]) dot(g, ...pt, 8, board, paper);
      const q = point(chosen, t);
      gem(g, ...q, 9, g.choice === 1 ? mint : amber);
      caption(
        g,
        400,
        360,
        g.choice === 1 ? "Üç adım · toplam maliyet 3" : "İki adım · toplam maliyet 10",
        paper,
        22,
      );
    },
    {
      label: "Optimizasyon ölçüsü",
      options: ["En az adım", "En düşük maliyet"],
      results: [
        "Seçilen yol hedefe iki adımda varır. Bu iki kenarın maliyetleri toplamı 10’dur.",
        "Seçilen yol üç adımdan oluşur. Üç kenarın maliyetleri toplamı 3’tür.",
      ],
    },
  );
  add(
    "algoritma-karmasikligi",
    "Bir bit ekleyince arama ağacı ikiye katlanır",
    "Bir seçimi evet veya hayır diye ikiye ayır. Yeni bir seçim düzeyi eklendiğinde uçlardaki seçenek sayısını yapraklardan say.",
    [
      [
        "Boş seçimle başla",
        "Başlangıçta yalnız bir boş dizgi var. Birinci bitin iki seçeneği iki farklı uca götürür.",
      ],
      [
        "Her ucu çatalla",
        "Her yeni bit önceki her seçeneğin sonuna 0 veya 1 ekler. Bir düzey daha bütün uçların sayısını ikiye katlar.",
      ],
      [
        "Yaprakları say",
        "Beş bit 2⁵ = 32 ayrı seçim verir. Bütün seçenekleri tek tek gezen bir yöntem bu ailede her ek bitte iki kat adayla karşılaşır.",
      ],
    ],
    (g, t) => {
      const bits = g.choice ? 4 : 5,
        lev = bits * smooth(t);
      function xy(d, i) {
        return [110 + d * 111, 56 + ((i + 0.5) * 284) / 2 ** d];
      }
      for (let d = 0; d <= bits; d++) {
        for (let i = 0; i < 2 ** d; i++) {
          if (d === 0) {
            dot(g, ...xy(0, 0), 6, amber);
            continue;
          }
          const z = cap(lev - d + 1);
          if (!z) continue;
          const p = xy(d - 1, Math.floor(i / 2)),
            q = xy(d, i);
          g.line(...p, lerp(p[0], q[0], z), lerp(p[1], q[1], z), d === bits ? mint : edge, 2);
          if (z === 1) dot(g, ...q, d === bits ? 3 : 4, d === bits ? mint : amber);
        }
      }
      caption(
        g,
        400,
        374,
        Math.floor(lev) + " bit tamamlandı · " + 2 ** Math.floor(lev) + " seçenek",
        faint,
        20,
      );
    },
    {
      label: "İkili seçim sayısı",
      options: ["5 bit", "4 bit"],
      results: [
        "Her uç iki yeni uca ayrılır. Beş ikili seçim 32 ayrı dizi verir.",
        "Dördüncü düzeyde durulunca 16 ayrı dizi kalır. Beşinci seçim eklendiğinde bu sayı ikiye katlanır.",
      ],
      captions: [
        [],
        [
          null,
          null,
          "Dört ikili seçim için 2⁴ = 16 yaprak vardır. Her yaprak farklı bir dört bitlik dizidir.",
        ],
      ],
    },
  );
  add(
    "veritabanlari",
    "İki tabloyu anahtardan birleştir",
    "Ödünç kayıtlarında yalnızca ad ve kitap kodu var. Her koddan ilgili kitap satırına, oradan da sağdaki sonuç satırına uzanan yolu izle.",
    [
      [
        "Ayrı tabloları kur",
        "Ödünç tablosunda kişi ve kitap kodu vardır. Kitap tablosunda her kod bir kez geçer ve bir ad taşır.",
      ],
      [
        "Kodları eşleştir",
        "Duru ve Ekin aynı K2 kodunu taşıyabilir. İkisinin de çizgisi kitap tablosundaki aynı K2 satırında buluşur.",
      ],
      [
        "Sonuç satırlarını oku",
        "Eşitlik üzerinden iç birleştirme Duru–Ada, Ekin–Ada, Can–Göl satırlarını üretir. Kitap adını her ödünç kaydında ayrıca saklamak gerekmez.",
      ],
    ],
    (g, t) => {
      const books = { K1: "Göl", K2: "Ada" };
      const records = [
        ["Duru", "K2"],
        ["Ekin", g.choice ? "K1" : "K2"],
        ["Can", "K1"],
      ];
      const counts = { K1: 0, K2: 0 };
      for (let j = 0; j < 3; j++) {
        const y = 94 + j * 68;
        card(g, 79, y, 164, 49, records[j][0] + " · " + records[j][1], blue);
        const dest = records[j][1] === "K1" ? 112 : 194,
          u = phase(t, j * 0.16, 0.39 + j * 0.16);
        signal(
          g,
          [
            [248, y + 23],
            [314 + j * 12, y + 23],
            [337 + j * 13, dest],
            [408, dest],
          ],
          u,
          records[j][1] === "K1" ? amber : mint,
        );
        const code = records[j][1];
        const col = code === "K1" ? amber : mint;
        const returned = phase(t, 0.39 + j * 0.16, 0.68 + j * 0.16);
        if (u === 1) {
          counts[code]++;
          signal(g, [[551, dest], [568 + 11 * j, dest], [600, y + 24]], returned, col);
        }
        card(g, 608, y, 123, 49, returned === 1 ? books[code] : "·", col);
      }
      card(g, 413, 91, 135, 45, "K1 · Göl", amber);
      card(g, 413, 173, 135, 45, "K2 · Ada", mint);
      caption(g, 481, 266, "Eşleşen kayıt sayısı", faint, 17);
      caption(g, 435, 296, "K1 × " + counts.K1, amber, 19);
      caption(g, 527, 296, "K2 × " + counts.K2, mint, 19);
      caption(g, 165, 335, "Ödünç kayıtları", faint, 18);
      caption(g, 478, 335, "Kitaplar", faint, 18);
      caption(g, 670, 335, "Eşleşen ad", faint, 18);
    },
    {
      label: "Ekin’in ödünç aldığı kitap",
      options: ["K2 · Ada", "K1 · Göl"],
      results: [
        "Duru ve Ekin’in K2 kodları Ada satırına, Can’ın K1 kodu Göl satırına bağlanır. Üç sonuç satırı çıkar.",
        "Ekin’in kodu K1 olunca onun çizgisi Göl’e döner. Sonuç adları sırasıyla Ada, Göl, Göl olur.",
      ],
      captions: [
        [],
        [
          "Ödünç tablosunda Ekin’in kitap anahtarı K1’dir. Kitaplar tablosunda K1, Göl’ün kodudur.",
          "Duru’nun çizgisi Ada’ya, Ekin ve Can’ın çizgileri Göl’e gider.",
          "Göl iki kayıtta görünür. Aynı anahtarı iki kişinin kullanması iki ayrı ödünç satırı oluşturur.",
        ],
      ],
    },
  );
  add(
    "bicimsel-diller-ve-otomata-teorisi",
    "Birlerin sayısı tek mi, çift mi?",
    "Soldan sağa ilerle. Ç, o ana kadar çift sayıda 1 gördüğünü, T ise tek sayıda 1 gördüğünü söylüyor. Alt sırada her bitten sonra geldiğin durumu oku.",
    [
      [
        "Çift durumda başla",
        "Başlangıçta sıfır adet 1 görülmüştür. Sıfır çift olduğundan Ç durumunda başlarız.",
      ],
      [
        "Birde karşıya geç",
        "0 okunduğunda durum aynı kalır. 1 okunduğunda çift ve tek durumları arasında geçiş olur.",
      ],
      [
        "Son durumu oku",
        "1011 dizisinde üç adet 1 vardır ve sonuç T’dir. Son biti 0 seçersen 1010 iki adet 1 ile Ç durumunda biter.",
      ],
    ],
    (g, t) => {
      const input = g.choice === 1 ? "1010" : "1011",
        k = Math.min(3, Math.floor(t * 4)),
        u = t * 4 - k,
        par = [0];
      for (const ch of input) par.push((par.at(-1) + Number(ch)) % 2);
      const X = (p) => 268 + 268 * p;
      for (let j = 0; j < 4; j++)
        card(g, 253 + j * 76, 62, 58, 41, input[j], j === k ? amber : j < k ? mint : edge);
      g.line(X(0) + 42, 214, X(1) - 42, 214, edge, 3);
      for (let j = 0; j < 2; j++) {
        halo(g, X(j), 214, 48, j ? blue : mint);
        caption(g, X(j), 225, j ? "T" : "Ç", paper, 29);
      }
      const prev = par[k],
        next = par[k + 1],
        xx = lerp(X(prev), X(next), smooth(u)),
        yy = 151 - (prev !== next ? 30 : 14) * Math.sin(Math.PI * u);
      gem(g, xx, yy, 8, amber);
      const read = k + Number(u === 1);
      caption(g, 400, 307, "Okunan bölüm · " + (input.slice(0, read) || "ε (boş dizgi)"), faint, 19);
      for (let i = 0; i <= 4; i++) {
        const left = 160 + i * 120;
        if (i > 0) {
          const progress = phase(4 * t, i - 1, i);
          g.line(left - 90, 351, left - 30, 351, edge, 2);
          if (progress) g.line(left - 90, 351, left - 90 + 60 * progress, 351, amber, 3);
          caption(g, left - 60, 342, input[i - 1], progress ? amber : faint, 16);
        }
        const col = i > read ? edge : par[i] ? blue : mint;
        card(g, left - 24, 331, 48, 40, i > read ? "·" : par[i] ? "T" : "Ç", col);
      }
    },
    {
      label: "Girdi dizgisi",
      options: ["1011", "1010"],
      results: [
        "Son 1 okununca işaret Ç’den T’ye geçer. Dizide üç tane 1 vardır.",
        "Son 0 okununca işaret Ç’de kalır. Dizide iki tane 1 vardır.",
      ],
    },
  );
  add(
    "hesaplama-teorisi",
    "Şerit üzerinde bir artırma",
    "Bir Turing makinesinin kafasını tek tek hücreler üzerinde gezdir. Tekli gösterimde bir artırmak için ilk boş hücreyi bulup bir çizgi eklemesi yeter.",
    [
      [
        "Başlangıç işaretlerini oku",
        "Şeritte yan yana üç adet 1 var. Her 1 bir birimi temsil eder, nokta boş hücreyi gösterir.",
      ],
      [
        "Sağa tara",
        "Makine 1 okuduğunda onu olduğu gibi bırakır ve bir sağa gider. Kafanın bir anda yalnız tek hücre gördüğüne dikkat et.",
      ],
      [
        "Boşluğa yaz ve dur",
        "Üç adımda okunacak işaret kalmaz. Makine ilk boş hücreye 1 yazar ve durur. Başlangıçtaki her işaret için bir adım gerektiğinden sonlu bir girdiyle tarama da sonludur.",
      ],
    ],
    (g, t) => {
      const marks = g.choice ? 5 : 3,
        X = (i) => 92 + 86 * i,
        k = Math.min(marks, t * (marks + 1)),
        head = 1 + k,
        done = t >= 0.94;
      const passed = Math.floor(k);
      for (let i = 0; i < 7; i++) {
        const v = (i >= 1 && i <= marks) || (done && i === marks + 1) ? "1" : "·";
        card(g, X(i), 153, 78, 65, v, i >= 1 && i <= marks ? blue : done && i === marks + 1 ? mint : edge);
      }
      const xx = X(head) + 39;
      for (let i = 1; i <= marks; i++) {
        const next = phase(k, i - 1, i);
        g.rect(X(i), 133, 78, 7, blue);
        if (next) g.rect(X(i), 133, 78 * next, 7, mint);
      }
      if (k === marks) {
        const radius = 11 * phase(t, marks / (marks + 1), 0.94);
        g.line(xx - radius, 129, xx + radius, 129, amber, 4);
      }
      polygon(
        g,
        [
          [xx - 17, 266],
          [xx, 228],
          [xx + 17, 266],
        ],
        amber,
        amber,
      );
      g.line(xx, 266, xx, 280, amber, 4);
      caption(g, 224, 80, "Geçilen işaret · " + passed, mint, 21);
      caption(g, 554, 80, "Kalan işaret · " + (marks - passed), blue, 21);
      caption(g, 400, 340, done ? "Yeni işaret yazıldı · dur" : k === marks ? "Boş hücreye ulaşıldı" : "Kafa sağa ilerliyor", faint, 20);
    },
    {
      label: "Şeritteki başlangıç sayısı",
      options: ["Üç işaret", "Beş işaret"],
      results: [
        "Kafa üç işareti geçip ilk boş hücreye bir işaret daha yazar. Son sayı dörttür.",
        "Kafa beş işareti geçer ve altıncı işareti ekler. Aynı kural daha uzun bir taramayla altı üretir.",
      ],
      captions: [
        [],
        [
          "Şeritte beş ardışık 1 bulunur. Okuma kafası en soldaki 1 üzerindedir.",
          "Makine her 1 için bir hücre sağa ilerler. Beş işaretin ardından ilk boş hücreye ulaşır.",
          "Boşluğa altıncı 1 yazılır ve makine durur.",
        ],
      ],
    },
  );
  add(
    "bilgi-kurami-ve-sikistirma",
    "Sık gelen harfe kısa yol",
    "AAAABBCD dizisini kaydedeceksin. Ağaçta bir daldan geçmek bir bit tutuyor. Her harfe kaç dallık bir yol ayırırdın?",
    [
      [
        "Sıklıkları yerleştir",
        "A dört kez, B iki kez, C ve D birer kez geçiyor. Her A için bir bit kazanırsan bütün dizide dört bit kazanırsın.",
      ],
      [
        "Yukarı mı, aşağı mı?",
        "Üst dala 0, alt dala 1 yaz. A için 0 tek başına yeter. B için önce aşağıya, sonra yukarıya gidersin. Böylece B’nin kodu 10 olur.",
      ],
      [
        "Bitleri topla",
        "A’lardan dört bit kazandın, C ile D için birer bit fazladan harcadın. Kod tablosunu saymazsak sekiz harf 14 bit, harf başına ortalama 1,75 bit eder.",
      ],
    ],
    (g, t) => {
      const root = [100, 202],
        n1 = [293, 231],
        n2 = [484, 267],
        paths = g.choice
          ? [
              [root, [345, 133], [640, 70]],
              [root, [345, 133], [640, 159]],
              [root, [345, 265], [640, 239]],
              [root, [345, 265], [640, 328]],
            ]
          : [
              [root, [291, 84]],
              [root, n1, [484, 161]],
              [root, n1, n2, [679, 214]],
              [root, n1, n2, [679, 318]],
            ],
        codes = g.choice ? ["00", "01", "10", "11"] : ["0", "10", "110", "111"],
        freq = [4, 2, 1, 1],
        cur = Math.min(3, Math.floor(t * 4)),
        progress = 4 * t - cur;
      let bits = 0;
      paths.forEach((pts, i) => {
        g.path(pts, edge, 2);
        if (i === cur) signal(g, pts, progress, mint);
        const tip = pts.at(-1);
        const count = freq[i] * codes[i].length;
        if (i < cur || (i === cur && progress >= 0.8)) bits += count;
        card(
          g,
          tip[0] - 36,
          tip[1] - 19,
          72,
          38,
          "ABCD"[i] + "·" + freq[i],
          i === cur ? amber : faint,
        );
        if (i <= cur) caption(g, tip[0], tip[1] - 31, codes[i], i === cur ? amber : faint, 19);
      });
      caption(g, 190, 368, "ABCD"[cur] + "  ·  " + freq[cur] + " × " + codes[cur].length + " bit", paper, 22);
      caption(g, 475, 368, "Toplam  " + bits + " bit", mint, 22);
    },
    {
      label: "Aynı harflere verilen kod",
      options: ["Sıklığa göre değişken uzunluk", "Her harf iki bit"],
      results: [
        "Sık görülen A bir bit alır. Sekiz simge için toplam 14 bit gerekir. Ortalama kod uzunluğu 1,75 bittir.",
        "Dört harf aynı derinlikteki yapraklara yerleşir. Sekiz simge 16 bit tutar. Ortalama kod uzunluğu 2 bittir.",
      ],
      captions: [
        [],
        [
          null,
          "Üst dala 0, alt dala 1 yaz. İki kez yukarı gidince A’ya varırsın. Böylece A, B, C ve D için sırasıyla 00, 01, 10 ve 11 kodlarını elde edersin.",
          "Sekiz harfin her biri iki bit kullandığı için toplam 16 bit gerekir. Karşılaştırmada kod tablosunun maliyeti dışarıda tutulur.",
        ],
      ],
    },
  );
  add(
    "programlama-paradigmalari",
    "Aynı toplam, iki ayrı yürütme izi",
    "Solda tek bir kutudaki toplamı güncelle. Sağda her sayı, kalan listenin toplamını bekliyor. Bekleyen işlemler hangi sırayla tamamlanır?",
    [
      [
        "İki yoldan başla",
        "İki yöntem de 1, 2 ve 3’ü topluyor. Solda ilk sayıyı doğrudan sıfırla topla. Sağda ilk sayıyı bir karta yazıp kalan listenin toplamını iste.",
      ],
      [
        "İçeri doğru git",
        "Solda değerler birer kez toplanır. Sağda sonuca ulaşmadan önce 1 + (2 + (3 + 0)) biçiminde bekleyen işlemler birikir.",
      ],
      [
        "Bekleyenleri tamamla",
        "Boş listenin toplamı 0. Son kartta 3 + 0, altında 2 + 3, en altta 1 + 5 işlemlerini yap. Solda da sağda da 6 buldun. Ara toplamların sıraları aynı mı?",
      ],
    ],
    (g, t) => {
      const len = g.choice ? 2 : 3,
        part = 2 * len * phase(t, 0, 0.94),
        n = Math.floor(part),
        progress = smooth(part - n),
        acc = [0, 1, 3, 6][Math.min(len, n)],
        depth = n <= len ? n : 2 * len - n;
      chip(g, 130, 168, 152, 80, "Σ " + acc, mint);
      for (let i = 0; i < 3; i++) {
        if (i < depth) card(g, 456, 252 - 52 * i, 170, 42, i + 1 + " + □", amber);
      }
      if (n < len) {
        card(g, lerp(292, 456, progress), 252 - 52 * n, 170, 42, n + 1 + " + □", amber);
        caption(g, 206, 288, acc + " + " + (n + 1), mint, 22);
      } else {
        const result = (g.choice ? [0, 2, 3] : [0, 3, 5, 6])[n - len];
        const offset = 155 * smooth(phase(progress, 0, 0.6));
        const fall = 52 * smooth(phase(progress, 0.6, 1));
        card(g, 478 + offset, 252 - 52 * depth + fall, 126, 40, String(result), blue);
      }
      caption(g, 211, 86, "Tek hücre", faint);
      caption(g, 538, 86, "Çağrı yığını", faint);
      caption(
        g,
        400,
        350,
        n === 2 * len ? "İki sonuç da " + acc : g.choice ? "Aynı girdi  [1, 2]" : "Aynı girdi  [1, 2, 3]",
        paper,
        21,
      );
    },
    {
      label: "Toplanacak listenin uzunluğu",
      options: ["Üç öğe", "İki öğe"],
      results: [
        "1, 2 ve 3 için tek hücrede biriken toplam 6’dır. Özyineleme boş listeye kadar üç ekleme çerçevesi kurar.",
        "Son öğe çıkarılınca iki bekleyen ekleme kalır. Hem döngü hem özyineleme 1 + 2 = 3 sonucuna ulaşır.",
      ],
      captions: [
        [],
        [
          "Girdi [1, 2] listesidir. Bir yol tek toplam hücresini, öteki bekleyen çağrıları kullanır.",
          "Özyineleme boş listeye indiğinde 1 ve 2 için iki ekleme işlemi bekler.",
          "Boş listenin toplamı sıfırdır. Geri dönüşte önce 2, sonra 3 bulunur.",
        ],
      ],
    },
  );
  add(
    "derleyici-ve-yorumlayicilar",
    "Bir ifadeyi ağaçtan çalıştır",
    "İfadeyi önce simgelerine ayır, sonra dalları bağla. Hangi ara değerin önce hesaplanacağını ağacın yapısından oku.",
    [
      [
        "Simgeleri ayır",
        "Girdi sayılar ve iki işleçten oluşur. Karakter sırasındaki artı işareti ilk yapılacak işlemi tek başına belirlemez.",
      ],
      [
        "Önceliği dala çevir",
        "Çarpma daha sıkı bağlandığından 3 ve 4 aynı alt ağacın yapraklarıdır. Artı düğümü 2 ile bu alt ağacı birleştirir.",
      ],
      ["Alttan hesapla", "Çarpım 12’ye dönüşür. Son adımda 2 ve 12 kökte birleşir ve 14 çıkar."],
    ],
    (g, t) => {
      const tokens = ["2", "+", "3", "×", "4"],
        dst = g.choice
          ? [
              [202, 280],
              [282, 204],
              [352, 280],
              [400, 102],
              [532, 212],
            ]
          : [
              [270, 212],
              [400, 102],
              [446, 280],
              [520, 204],
              [602, 280],
            ],
        u = smooth(phase(t, 0.12, 0.61));
      const root = g.choice ? 3 : 1;
      const nested = g.choice ? 1 : 3;
      for (const [a, b] of g.choice
        ? [
            [3, 1],
            [3, 4],
            [1, 0],
            [1, 2],
          ]
        : [
            [1, 0],
            [1, 3],
            [3, 2],
            [3, 4],
          ])
        if (u > 0.25) {
          const end = point([dst[a], dst[b]], u);
          g.line(...dst[a], ...end, edge, 3);
          const v = a === nested ? phase(t, 0.61, 0.75) : phase(t, 0.75, 0.9);
          if (v > 0) signal(g, [dst[b], dst[a]], v, a === 1 ? mint : amber);
        }
      tokens.forEach((v, i) => {
        const x = lerp(170 + i * 108, dst[i][0], u),
          y = lerp(175, dst[i][1], u);
        card(
          g,
          x - 27,
          y - 22,
          54,
          44,
          t >= 0.9 && i === root
            ? g.choice
              ? "20"
              : "14"
            : t >= 0.75 && i === nested
              ? g.choice
                ? "5"
                : "12"
              : v,
          i === 1 ? mint : i === 3 ? amber : blue,
        );
      });
      caption(
        g,
        400,
        356,
        g.choice
          ? t >= 0.9 ? "5 × 4 = 20" : t >= 0.75 ? "2 + 3 = 5" : "(2 + 3) × 4"
          : t >= 0.9 ? "2 + 12 = 14" : t >= 0.75 ? "3 × 4 = 12" : "2 + 3 × 4",
        paper,
        24,
      );
    },
    {
      label: "İfadenin gruplanışı",
      options: ["2 + 3 × 4", "(2 + 3) × 4"],
      results: [
        "Çarpım alt ağaçta hesaplanır. Kök, 2 ile 12’yi toplar ve 14 verir.",
        "Parantez toplamanın önce yapılmasını sağlar. Kök çarpma olur, 5 × 4 = 20 çıkar.",
      ],
      captions: [
        [],
        [
          "Parantez 2 ve 3’ü aynı alt ifadeye toplar. Alt satırda bu gruplanışı gör.",
          "Artı, çarpmanın sol çocuğu olur. Sağ yaprak 4’tür.",
          "Önce 2 + 3 = 5 hesaplanır. Son çarpım 5 × 4 = 20’dir.",
        ],
      ],
    },
  );
  add(
    "tasarim-desenleri",
    "Bir olay kaç dinleyiciye ulaşır?",
    "Gözlemci deseninde tek olay kaynağına üç dinleyici bağla. Bir abonelik kaldırıldığında hangi dinleyicinin yeni değeri aldığına bak.",
    [
      [
        "Üç aboneyi bağla",
        "Bir sıcaklık kaynağı ekran, kayıt ve uyarı birimlerine olay bildiriyor. Kaynak mevcut aboneleri üzerinden iletişim kurar.",
      ],
      ["İlk bildirimi yay", "20 derece olayı üç birime ulaşır. Her birim o anda kendi çıktısını günceller."],
      [
        "İkinci bildirimi karşılaştır",
        "Kayıt birimi ayrıldıktan sonra 21 derece olayı kalan iki birime gider. Kayıt biriminde son alınan değer 20 olarak kalır.",
      ],
    ],
    (g, t) => {
      const src = [227, 190],
        ys = [83, 191, 297],
        det = t > 0.55;
      chip(g, 91, 159, 122, 65, det ? "21 °C" : "20 °C", paper);
      caption(g, 152, 139, "Kaynak", faint, 18);
      caption(g, 151, 248, det ? "2. olay" : "1. olay", det ? amber : mint, 18);
      caption(g, 730, 37, "Alınan", faint, 16);
      for (let i = 0; i < 3; i++) {
        const y = ys[i],
          active = !(!g.choice && i === 1 && det),
          pts = [src, [322, 190], [376, y], [518, y]],
          first = phase(t, 0.04, 0.45),
          second = phase(t, 0.58, 0.93);
        if (active) signal(g, pts, det ? second : first, det ? amber : mint);
        else {
          g.ctx.setLineDash([5, 7]);
          g.path(pts.slice(1), edge, 2);
          g.ctx.setLineDash([]);
        }
        const received = active && second === 1;
        const val = first < 1 ? "·" : received ? "21" : "20";
        dot(g, 716, y, 7, first === 1 ? mint : ink, mint);
        dot(g, 742, y, 7, received ? amber : ink, active ? amber : edge);
        card(g, 530, y - 23, 157, 48, ["Ekran", "Kayıt", "Uyarı"][i] + " · " + val, received ? amber : active ? mint : faint);
      }
      caption(
        g,
        400,
        368,
        det ? (g.choice ? "Kayıt aboneliği sürüyor" : "Kayıt birimi ayrıldı") : "Üç etkin abonelik",
        faint,
        19,
      );
    },
    {
      label: "İlk olaydan sonra kayıt aboneliği",
      options: ["Abonelikten ayrıl", "Abone kal"],
      results: [
        "Kayıt dinleyicisi ayrılınca sonraki olay yalnız Ekran ve Uyarı’ya ulaşır. Kayıt değeri 20’de kalır.",
        "Üç dinleyici de bağlı kalırsa 21 değeri üç kola da yayılır. Kayıt ekranındaki değer de güncellenir.",
      ],
      captions: [
        [],
        [null, null, "Kayıt aboneliğini açık bırak. İkinci olay üç dinleyicinin de değerini 21’e taşır."],
      ],
    },
  );
  add(
    "makine-ogrenmesi-derin-ogrenme-llm",
    "Tahminin eğim boyunca düzelmesi",
    "Doğrunun sabit terimini sıfırda tutup yalnız eğimini değiştir. Kayıp eğrisinde her adımı işaretle. Hedefe vardığını nasıl anlarsın?",
    [
      [
        "Örneği kur",
        "Model ŷ = w · x, örnek x = 1 ve hedef 3. Kayıp (w − 3)² olduğundan en düşük değer w = 3’te elde edilir.",
      ],
      [
        "Hatanın eğimini kullan",
        "Öğrenme oranı 0,25 ile her adım w ← w − 0,25 × 2(w − 3) olur. Sıfırdan başlayan ağırlık ilk adımda 1,5’e ulaşır.",
      ],
      [
        "Adımların küçülmesini izle",
        "Üç güncelleme sonrasında w = 2,625’tir. Tahmin hedefe yaklaşırken eğim ve adım uzunluğu küçülür.",
      ],
    ],
    (g, t) => {
      const ws = g.choice ? [0, 3, 3, 3] : [0, 1.5, 2.25, 2.625],
        k = Math.min(2, Math.floor(t * 3)),
        w = lerp(ws[k], ws[k + 1], smooth(3 * t - k)),
        X = (v) => 161 + 90 * v,
        Y = (v) => 275 - 20 * (v - 3) ** 2,
        pts = [];
      for (let j = 0; j <= 75; j++) {
        const x = j * 0.07;
        pts.push([X(x), Y(x)]);
      }
      g.path(pts, edge, 3);
      for (let j = 0; j <= k; j++) dot(g, X(ws[j]), Y(ws[j]), 5, blue);
      // Adımlar yerinde kalsa bile modelin eğimi yeniden değerlendirdiği görülsün.
      const slope = 2 * (w - 3);
      g.line(X(w - 0.58), Y(w) + 11.6 * slope, X(w + 0.58), Y(w) - 11.6 * slope, amber, 2);
      for (let i = 0; i < 3; i++) {
        const start = 530 + 73 * i;
        g.line(start, 302, start + 62, 302, edge, 5);
        g.line(start, 302, start + 62 * cap(3 * t - i), 302, mint, 5);
      }
      caption(g, 635, 335, "Adım " + (k + 1) + " · Eğim " + Number(slope.toFixed(2)).toLocaleString("tr-TR"), faint, 18);
      dot(g, X(w), Y(w), 11, amber);
      dot(g, X(3), Y(3), 5, mint);
      g.line(X(3), Y(3) + 9, X(3), 303, edge, 2);
      caption(g, X(3), 329, "w = 3", mint, 18);
      caption(g, 400, 60, "Kayıp (w − 3)²", paper, 23);
      caption(g, 400, 375, "Tahmin " + Number(w.toFixed(3)).toLocaleString("tr-TR"), amber, 21);
    },
    {
      label: "Öğrenme oranı",
      options: ["0,25", "0,5"],
      results: [
        "Kare kayıpta 0,25 oranı her güncellemede hatayı yarıya indirir. Üçüncü adımda tahmin 2,625’tir.",
        "Bu tek ağırlıklı kare kayıpta 0,5 oranı tek adımda w = 3’e ulaşır. Eğim sıfırlandığından sonraki adımlar yerinde kalır.",
      ],
      captions: [
        [],
        [
          null,
          "Öğrenme oranı 0,5 olunca ilk adım w = 0 − 0,5 × (−6) = 3 olur.",
          "Ağırlık kayıp eğrisinin dibindedir. Yeni eğim sıfır olduğu için diğer iki güncelleme tahmini değiştirmez.",
        ],
      ],
    },
  );
  add(
    "sezar-sifre",
    "Alfabenin ucu bir halka olur",
    "A–Z eğitim alfabesinin sonundan başlangıcına taşan bir kaydırmayı halka üzerinde izle. Aynı adım her harfte aynı mesafeyi korur.",
    [
      [
        "Y harfini bul",
        "Halkada 26 harf saat yönünde dizilir. Başlangıç Y harfidir ve anahtar üç adım olarak seçilmiştir.",
      ],
      [
        "Sınırı geç",
        "Y’den Z’ye, sonra A’ya geçilir. Alfabenin sonuna ulaşıldığında adım sayımı baştan devam eder.",
      ],
      [
        "Son harfi oku",
        "Y → Z → A → B olduğundan son harf B’dir. Modüler toplama halka üzerinde yer değiştirme olarak görünür.",
      ],
    ],
    (g, t) => {
      const cx = 399,
        cy = 196,
        r = 131,
        pos = (i) => [
          cx + r * Math.cos(-Math.PI / 2 + ((i - 24) * 2 * Math.PI) / 26),
          cy + r * Math.sin(-Math.PI / 2 + ((i - 24) * 2 * Math.PI) / 26),
        ];
      halo(g, cx, cy, r - 18, edge);
      for (let i = 0; i < 26; i++) {
        const [x, y] = pos(i);
        caption(
          g,
          x,
          y + 5,
          String.fromCharCode(65 + i),
          (i + 2) % 26 <= (g.choice ? 5 : 3) ? paper : faint,
          16,
        );
      }
      const curr = 24 + (g.choice ? 5 : 3) * t,
        [x, y] = pos(curr);
      dot(g, lerp(cx, x, 0.79), lerp(cy, y, 0.79), 6, amber);
      arrow(g, cx, cy, lerp(cx, x, 0.72), lerp(cy, y, 0.72), mint);
      caption(g, 400, 378, "Y + " + (g.choice ? 5 : 3) + " adım", paper, 23);
    },
    {
      label: "Halka üzerindeki kaydırma",
      options: ["3 harf", "5 harf"],
      results: [
        "Y’den üç adım atınca Z, A ve B’ye gelinir. Son harf B’dir.",
        "Beş adımda Y’den Z, A, B, C üzerinden D’ye varılır. Alfabenin sonunda halka yine başa sarar.",
      ],
      captions: [
        [],
        [
          null,
          "Y’den hareket et. İkinci adımda Z’den A’ya geçilir.",
          "Beşinci adımda D’ye ulaşırsın. Halka üzerinde 24 + 5 sayısının 26’ya göre kalanı 3’tür.",
        ],
      ],
    },
  );
  add(
    "enigma-makinesi",
    "Hareketli eşleme aynı tuşu değiştirir",
    "Tarihsel makinenin temel fikrini dört temaslı bir modelde izle. Hareketli bağlantı, sabit bir geri döndürme parçasına giden ve geri gelen yolu değiştirir.",
    [
      [
        "Dört temaslı modeli oku",
        "Soldan A girer. Hareketli bölüm dört hattı yeniden sıralar, sabit yansıtıcı karşılıklı iki çifti birbirine bağlar.",
      ],
      [
        "Yolu iki yönlü izle",
        "Giriş önce hareketli eşlemeden, sonra yansıtıcıdan, dönüşte eşlemenin tersinden geçer. Altın iz gidiş, turkuaz iz dönüştür.",
      ],
      [
        "Konumu değiştir",
        "İki farklı rotor konumunda aynı A’nın çıkışını karşılaştır. Her sabit konumda elde edilen eşleme kendi tersidir. Dört temaslı çizim tarihsel makinenin sadeleştirilmiş örneğidir.",
      ],
    ],
    (g, t) => {
      const offset = g.choice === 1 ? 1 : 0,
        base = [2, 0, 3, 1],
        perm = base.map((_, i) => (base[(i + offset) % 4] - offset + 4) % 4),
        reflect = [1, 0, 3, 2],
        f = perm[0],
        r = reflect[f],
        out = perm.indexOf(r),
        Y = (i) => 85 + i * 61;
      for (let i = 0; i < 4; i++) {
        caption(g, 123, Y(i) + 6, "ABCD"[i], paper, 20);
        g.line(151, Y(i), 251, Y(i), edge, 2);
        g.line(251, Y(i), 454, Y(perm[i]), edge, 2);
        g.line(454, Y(i), 552, Y(i), edge, 2);
        dot(g, 251, Y(i), 5, edge);
        dot(g, 454, Y(i), 5, edge);
      }
      for (let i = 0; i < 4; i += 2)
        g.path(
          [
            [552, Y(i)],
            [612, Y(i)],
            [612, Y(i + 1)],
            [552, Y(i + 1)],
          ],
          edge,
          3,
        );
      const forth = [
          [151, Y(0)],
          [251, Y(0)],
          [454, Y(f)],
          [552, Y(f)],
          [612, Y(f)],
          [612, Y(r)],
          [552, Y(r)],
        ],
        back = [
          [552, Y(r)],
          [454, Y(r)],
          [251, Y(out)],
          [151, Y(out)],
        ];
      signal(g, forth, phase(t, 0, 0.61), amber);
      if (t > 0.6) signal(g, back, phase(t, 0.61, 0.98), mint);
      caption(
        g,
        400,
        351,
        "Konum " + (offset + 1) + (t > 0.95 ? " · A → " + "ABCD"[out] : " · giriş A"),
        mint,
        22,
      );
    },
    {
      label: "Rotor konumu",
      options: ["Birinci konum", "İkinci konum"],
      results: [
        "Dört temaslı modelde A’dan çıkan iz, yansıtıcıdan döndüğünde C ucuna ulaşır.",
        "Rotor bir konum kayınca aynı A girişinin dönüş yolu B ucunda biter.",
      ],
    },
  );
  add(
    "siber-guvenlik",
    "Yedek kopya ne zaman işe yarar?",
    "Bir arşivin üç dosyasını bağımsız yedekten boş bir alana geri yükle. Geri yüklemenin doğrulanmasını, dosya varlığından ayrı bir adım olarak izle.",
    [
      [
        "Beklenen içeriği kaydet",
        "Her belgenin ilk özeti ayrı bir kayıtta saklanıyor. Soldaki kısa çubuk dizileri bu özetleri simgeliyor. Sağda geri gelen belgeler için aynı hesabı yapacağız.",
      ],
      [
        "Boş alana geri getir",
        "Yedek kopyadaki belgeleri sırayla geri yükle. Bir dosyanın adının yeniden görünmesi içeriğinin doğruluğunu henüz göstermez.",
      ],
      [
        "Bağımsız kayıtla karşılaştır",
        "Geri gelen her belgenin özeti yeniden hesaplanıp güvenilen değerle karşılaştırılır. Üç eşleşme bu örnekte geri gelen içeriklerin kayıtla uyuştuğunu gösterir.",
      ],
    ],
    (g, t) => {
      const cols = [mint, amber, blue];
      // Yalnızca gösterim için. Bu şeritler gerçek bir özet üretmez.
      const keys = ["1011010", "1100101", "0111011"];
      const strip = (x, y, bits, portion, color) => {
        [...bits].forEach((bit, j) => {
          const h = bit === "1" ? 28 : 11;
          const visible = phase(portion * bits.length - j, 0, 1);
          g.rect(x + 15 * j, y + 38 - h * visible, 10, h * visible, color);
        });
      };
      caption(g, 278, 56, "Kayıttaki özet", faint, 18);
      caption(g, 483, 56, "Yeni özet", faint, 18);
      for (let i = 0; i < 3; i++) {
        const mismatch = g.choice && i === 1,
          y = 92 + i * 72,
          u = phase(t, 0.05 + i * 0.11, 0.48 + i * 0.11),
          v = phase(t, 0.59 + i * 0.1, 0.76 + i * 0.1);
        card(g, 56, y, 126, 48, "Belge " + "ABC"[i], cols[i]);
        strip(226, y, keys[i], 1, cols[i]);
        signal(g, [[341, y + 24], [412, y + 24]], u, cols[i]);
        strip(431, y, mismatch ? "0010110" : keys[i], phase(t, 0.48 + i * 0.11, 0.59 + i * 0.1), mismatch ? coral : cols[i]);
        card(g, 573, y, 74, 48, u === 1 ? "ABC"[i] : "·", u === 1 ? cols[i] : edge);
        if (v > 0 && mismatch) {
          g.line(676, y + 15, 676 + 22 * v, y + 15 + 22 * v, coral, 3);
          g.line(698, y + 15, 698 - 22 * v, y + 15 + 22 * v, coral, 3);
        } else if (v > 0)
          g.path(
            [
              [675, y + 24],
              [684, y + 35],
              [684 + 15 * v, y + 35 - 25 * v],
            ],
            mint,
            3,
          );
      }
      caption(g, 146, 341, "Bağımsız yedek", faint, 18);
      caption(g, 573, 341, "Geri yükleme ve doğrulama", faint, 18);
    },
    {
      label: "Geri yüklenen B belgesi",
      options: ["Arşivle aynı içerik", "İçeriği farklı kopya"],
      results: [
        "Üç belgenin içeriği de bağımsız doğrulama kaydıyla eşleşir. Üç doğrulama işareti görünür.",
        "B dosyası geri gelir ama içeriği kayıtla uyuşmaz. A ve C doğrulanır. Ortadaki uyarı, dosyanın varlığının tek başına yeterli olmadığını gösterir.",
      ],
      captions: [
        [],
        [
          null,
          "Üç dosya da boş alana geri gelir. Ortadaki belgenin adı yine B. Özetini gösteren iki şeridi karşılaştır.",
          "Bağımsız kayda göre A ve C eşleşir. B için görülen çarpı, geri yüklenen kopyanın doğrulamadan geçmediğini gösterir.",
        ],
      ],
    },
  );
  add(
    "kuantum-hesaplama",
    "Hangi çıkışta oklar geri dönüyor?",
    "İki kapı arasında ölçüm yapma. Üst ve alt koldan gelen okları uç uca ekle. Ok çiftinin başlangıca döndüğü çıkışta ne beklersin?",
    [
      ["İki eşit genlik", "İlk Hadamard kapısı H, |0⟩ durumundan eşit iki genlik üretir. Z eklediğinde yalnız alt kolun işareti tersine döner."],
      ["Yarımşar adım", "İkinci H, her çıkışa iki katkı getirir. |1⟩ çıkışında alttan gelen katkının işaretini ayrıca çevirir. Sağa giden okun değeri +½, sola gideninki −½."],
      ["Önce topla", "Her satırda baştaki nokta ile son okun ucu arasına bak. |1⟩ satırında geri döndün. Ölçüm olasılığını bulmak için her toplamın mutlak değerinin karesini al."],
    ],
    (g, t) => {
      const z = g.choice === 1, split = phase(t, 0, 0.23), flip = smooth(phase(t, 0.23, 0.35));
      const join = phase(t, 0.35, 0.60), add = smooth(phase(t, 0.60, 0.78));
      const reveal = phase(t, 0.78, 0.93);
      caption(g, 179, 43, z ? "H  →  Z  →  H" : "H  →  H", paper, 26);
      caption(g, 517, 43, "Genlik", paper, 22);
      caption(g, 709, 43, "Olasılık", paper, 22);
      const low = z && flip >= 0.5 ? -1 : 1;
      caption(g, 44, 182, "|0⟩", paper, 25);
      chip(g, 26, 196, 42, 43, "H", blue);
      const rows = [113, 282];
      for (const [i, y] of rows.entries()) {
        const sign = i ? low : 1, col = sign > 0 ? mint : coral;
        signal(g, [[69,217],[104,217],[151,y],[224,y]], split, mint);
        if (i && z) {
          card(g, 165, y - 21, 39, 42, "Z", flip > 0 ? amber : faint);
          if (flip) g.line(205, y, 231, y, col, 4);
        }
        if (split > 0.75) caption(g, 184, y + (i ? 54 : -21), (sign < 0 ? "−" : "+") + "1/√2", col, 21);
        const otherY = rows[1 - i];
        for (const [out, endY] of [[i, y],[1 - i, otherY]]) {
          const step = i && out ? -sign : sign;
          const track = [[224, y], [242, y], [326, endY], [354, endY]];
          if (join) signal(g, track, join, step > 0 ? mint : coral);
          else g.path(track, edge, 2);
        }
      }
      chip(g, 265, 178, 39, 40, "H", blue);
      for (const [i, y] of rows.entries()) {
        const second = (i ? -1 : 1) * low;
        const end = 436 + 84 * (1 + second);
        caption(g, 381, y + 8, "|" + i + "⟩", paper, 25);
        g.line(436, y, 604, y, edge, 2);
        for (const x of [436, 520, 604]) g.line(x, y - 6, x, y + 6, faint, 2);
        dot(g, 436, y, 5, paper);
        const first = smooth(phase(t, 0.47, 0.60));
        if (first > 0) {
          arrow(g, 436, y - 11, 436 + 84 * first, y - 11, mint, 10);
          caption(g, 478, y - 25, "+½", mint, 22);
        }
        if (add > 0) {
          const col = second > 0 ? mint : coral;
          g.line(520, y - 11, 520, y + 11, faint);
          arrow(g, 520, y + 11, 520 + second * add * 84, y + 11, col, 10);
          caption(g, 520 + second * 42, y + 41, second > 0 ? "+½" : "−½", col, 22);
        }
        if (reveal > 0) {
          dot(g, end, y, 6, amber);
          g.line(end, y + 17, end, y + 37, amber, 1.5);
          caption(g, end, y + 60, second > 0 ? "1" : "0", amber, 21);
        }
        const chance = Number(second > 0);
        dot(g, 709, y, 42, ink, edge);
        if (t > 0.78) {
          if (chance) {
            const ctx = g.ctx;
            ctx.beginPath();
            ctx.arc(709, y, 42, -Math.PI / 2, 2 * Math.PI * reveal - Math.PI / 2);
            ctx.strokeStyle = amber;
            ctx.lineWidth = 6;
            ctx.stroke();
          }
          caption(g, 709, y + 8, chance ? "%100" : "%0", chance ? amber : faint, 22);
        }
      }
      caption(g, 400, 383, t < 0.78 ? "Sağ  +½     ·     Sol  −½" : "Olasılık = |toplam genlik|²", paper, 22);
    },
    {
      label: "İki Hadamard arasına ekle",
      options: ["Doğrudan geç", "Z kapısı"],
      results: [
        "Üstte +½ ve +½ birleşip 1 oldu. Altta +½ ile −½ birbirini götürdü. İdeal devrede her ölçüm 0 verir.",
        "Üstte +½ ile −½ birbirini götürdü. Altta iki eksi işareti birbirini kaldırdığı için ikinci ok da sağa gitti. Ölçüm 1 verir.",
      ],
      captions: [[], [null, null, "Z alt kolun işaretini değiştirdi. Son H, |1⟩ çıkışına giderken aynı işareti bir daha çevirdi. Üstteki oklar sönüyor, alttakiler birbirini güçlendiriyor."]],
    },
  );
  window.AcelyaScenes.register(scenes);
})();
