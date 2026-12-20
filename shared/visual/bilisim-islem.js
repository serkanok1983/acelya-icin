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
    "Puanı hangi sayıdan başlayarak güncellersin?",
    "Her kart bir tur sürüyor. Üstte üç kartı, altta her turun sonunda kalan puanı görüyorsun.",
    [
      ["İlk kartı aç", "Puan başlangıçta 0. İlk karttan gelen 2’yi ekle. Yeni puan 2 olunca iki nokta yanar."],
      ["Yeni puanı bir sonraki tura taşı", "İkinci kartta 5 yazıyor. Önceki turdan kalan 2 ile 5’i topla. Bir sonraki turun başlangıç puanı 7 olur."],
      ["Son kartın işaretine bak", "Son karttaki 3’ü, ikinci turdan kalan 7’ye ekle. Alttaki sırada üç nokta daha yanar."],
    ],
    (g, t) => {
      const cards = [2, 5, g.choice ? -3 : 3];
      const scores = [0];
      for (const value of cards) scores.push(scores.at(-1) + value);
      const n = Math.min(2, Math.floor(t * 3)), u = t * 3 - n;
      const ready = u >= 0.74, value = cards[n], color = value < 0 ? coral : amber;
      const x = i => 282 + 118 * i;
      for (let i = 0; i < cards.length; i++) {
        card(g, x(i) - 44, 32, 88, 54, cards[i] < 0 ? "−3" : "+" + cards[i], i === n ? color : faint);
        if (i === n) arrow(g, x(i), 95, x(i), 114, color);
      }
      caption(g, 135, 68, "Kartlar", paper, 25);
      caption(g, 650, 68, n + 1 + ". tur", paper, 25);

      caption(g, 148, 143, "Önce", blue, 25);
      caption(g, 652, 143, "Sonra", mint, 25);
      chip(g, 89, 160, 118, 66, scores[n], blue);
      chip(g, 593, 160, 118, 66, ready ? scores[n + 1] : "?", ready ? mint : faint);
      const term = value < 0 ? "(−3)" : value;
      caption(g, 400, 203, scores[n] + " + " + term, color, 32);
      signal(g, [[218, 193], [299, 193]], phase(u, 0, 0.32), blue);
      signal(g, [[501, 193], [582, 193]], phase(u, 0.32, 0.74), color);

      const filled = lerp(scores[n], scores[n + 1], smooth(phase(u, 0.32, 0.74)));
      for (let i = 0; i < 10; i++) {
        const xx = 220 + 40 * i;
        dot(g, xx, 271, 13, board, edge);
        if (filled > i) dot(g, xx, 271, 13 * cap(filled - i), i >= scores[n] ? amber : mint);
        if (value < 0 && i >= scores[n + 1] && i < scores[n] && filled <= i) {
          g.line(xx - 8, 279, xx + 8, 263, coral, 4);
        }
      }
      caption(g, 400, 355, "Puan     " + scores.map((v, i) => i <= n + Number(ready) ? v : "…").join("   →   "), paper, 28);
    },
    {
      label: "Listenin sonundaki değer",
      options: ["3", "−3"],
      results: [
        "Puan 0’dan 2’ye, oradan 7’ye ve sonunda 10’a çıktı. Son kart üç puan kazandırdı.",
        "Puan 0’dan 2’ye, sonra 7’ye çıktı. Son kart üç puan götürdü. Göstergede 4 kaldı.",
      ],
      captions: [[], [
        null,
        null,
        "Son kartta −3 yazıyor. İkinci turdan kalan 7’ye −3 ekleyince üç nokta söner. Üzerlerini çizen çizgiler kaybettiğin puanları gösterir.",
      ]],
    },
  );
  add(
    "algoritmalar",
    "Hangi kartları açmaya gerek kalmadı?",
    "Küçükten büyüğe dizilmiş sekiz kartı tara. İlk yoklamadan sonra hangi kartlar hâlâ aday?",
    [
      ["İlk kartı aç", "İki orta kartın soldakini aç. Üzerinde 7 yazıyor. Hedef 13 daha büyük. 7 ile solundaki üç kartı birlikte ele."],
      ["Daha dar bir aralıkta ara", "Sağda dört aday kaldı. Ortadaki iki karttan soldakinde 11 yazıyor. 11 de küçük. Adayların altındaki çizgi yine kısalıyor."],
      ["Açtıklarını say", "İki adayın soldakinde 13 var. Sekiz karttan yalnız üçünü açtın. Hangi beşini kapalı bıraktın?"],
    ],
    (g, t) => {
      const target = g.choice ? 3 : 13;
      const cards = [1,3,5,7,9,11,13,15], probes = [];
      let lo = 0, hi = cards.length-1;
      while (lo <= hi) {
        const mid = Math.floor((lo+hi)/2);
        probes.push({lo,hi,mid});
        if (cards[mid] === target) break;
        if (cards[mid] < target) lo = mid+1;
        else hi = mid-1;
      }
      const k = Math.min(probes.length-1,Math.floor(3*t));
      const u = cap(3*t-k), turn = smooth(phase(u,0.07,0.4));
      const now = probes[k], next = probes[k+1] || now;
      const shrink = smooth(phase(u,0.5,0.87));
      const x = i => 85 + i*90;
      const hit = k===probes.length-1 && turn===1;
      caption(g,400,47,"Aranan sayı "+target,paper,28);
      for (const [i,v] of cards.entries()) {
        const current = now.mid===i, opened = probes.slice(0,k).some(p=>p.mid===i);
        const out = i<now.lo || i>now.hi ? 1 : i<next.lo || i>next.hi ? shrink : 0;
        const width = current ? 10+62*Math.abs(2*turn-1) : 72;
        const y = 129+out*35-(hit && current ? shrink*20 : 0);
        const face = opened || (current && turn>=0.5);
        const color = current ? amber : out>0.5 ? faint : mint;
        if (width>21) card(g,x(i)-width/2,y,width,81,width<48 ? null : face ? v : "?",color);
        else rect(g,x(i)-width/2,y,width,81,board,color);
        if (out>0.5) g.line(x(i)-27,y+69,x(i)+27,y+69,coral,4);
        if (current) arrow(g,x(i),72,x(i),y-10,amber,13);
      }
      const left = x(lerp(now.lo,next.lo,shrink))-36, right = x(lerp(now.hi,next.hi,shrink))+36;
      if (hit) halo(g,x(now.mid),169-shrink*20,27,amber);
      else g.path([[left,263],[left,275],[right,275],[right,263]],mint,4);
      const count = (shrink===1 ? next : now);
      const trail = probes.slice(0,k+Number(turn>=0.5)).map(p=>cards[p.mid]).join(" → ");
      caption(g,400,315,hit ? target+" bulundu" : (count.hi-count.lo+1)+" aday",mint,27);
      caption(g,400,368,"Açılan kartlar   "+(trail || "…"),amber,26);
    },
    {
      label: "Aranan tek sayı",
      options: ["13", "3"],
      results: [
        "7 ve 11 hedeften küçüktü. Üçüncü yoklamada 13’ü buldun.",
        "7 ve sağındaki dört kart elendi. Kalan üç kartın ortasında 3’ü buldun. İki yoklama yetti.",
      ],
      captions: [[], [
        "İlk açılan kart yine 7. Aradığın 3 daha küçük. 7 ile sağındaki dört kartı birlikte ele.",
        "Soldaki üç kartın ortasındakini aç. Hedefinle aynı değeri görünce arama biter.",
        "İlk yoklamada 7’yi, ikinci yoklamada 3’ü gördün. Altı kart kapalı kaldı.",
      ]],
    },
  );
  add(
    "siralama-algoritmalari",
    "Sırada kim vardı?",
    "A ve B aynı puanı almış. Biletlerdeki harfler ilk sırayı hatırlatıyor. C’nin puanını değiştirirsen A ile B’nin birbirine göre sırası ne olur?",
    [
      ["İlk çifti dene", "Sayılar puanı, harfler bileti gösteriyor. Eklemeli sıralama önce A ve B’yi karşılaştırıyor. Sol puan daha büyükse yer değiştirecekler."],
      ["C’yi sıraya al", "C’yi solundaki biletle karşılaştır. Köprüden geçen bilet, yanındakiyle yer değiştiriyor. Eşitlikte ne oluyor?"],
      ["Harfleri oku", "Puanları kapattığını düşün. A ile B’nin adlarını soldan sağa oku. Kesikli çizgileri ilk yerlere kadar izle. A ve B’nin izleri birbirini kesiyor mu?"],
    ],
    (g, t) => {
      const equal = g.choice === 1;
      const swaps = equal ? [] : [[0.42, 0.61, 1], [0.7, 0.9, 0]];
      const checks = [[0.03, 0.22, 0, "A", "B"], [0.23, 0.42, 1, "B", "C"]];
      if (!equal) checks.push([0.61, 0.7, 0, "A", "C"]);
      const slot = n => 166 + n * 234;
      const now = checks.find(([a,b]) => a <= t && t < b);
      const compared = checks.filter(([,b]) => b <= t).length;
      const changed = swaps.filter(([,b]) => b <= t).length;
      const cols = [mint, amber, blue];
      g.rect(0, 0, 800, 400, ink);
      // İlk sıra yukarıda sabit. İnce izler, iki eş puanlı biletin yolunu tutar.
      for (let i=0;i<3;i++) {
        const x = slot(i);
        caption(g,x,34,"İlk yer · " + "ABC"[i],cols[i],22);
        dot(g,x,48,5,cols[i]);
      }
      for (let i = 0; i < 3; i++) {
        const x = slot(i);
        g.line(x - 78, 262, x + 78, 262, edge, 3);
        if (now && (i === now[2] || i === now[2] + 1)) {
          const q = smooth(phase(t, now[0], now[1]));
          g.line(x - 78, 262, x - 78 + 156*q, 262, paper, 5);
        }
      }
      const path = (k, u, dir) => [
        slot(k) + 117 * (1 - dir * Math.cos(u * Math.PI)),
        174 + 74 * dir * Math.sin(u * Math.PI),
      ];
      for (const [a,b,k] of swaps) {
        if (t < a || t >= b) continue;
        for (const dir of [1,-1]) {
          g.path(Array.from({length:37}, (_,j) => path(k,j/36,dir)), dir === 1 ? edge : blue, 3);
        }
      }
      const tickets = [0,1,2].map(i => {
        let x = slot(i), y = 174;
        for (const [a,b,k] of swaps) {
          if (t < a || (i !== 2 && i !== k)) continue;
          [x,y] = path(k, smooth(phase(t,a,b)), i === 2 ? -1 : 1);
        }
        if (now && now.slice(3).includes("ABC"[i])) y -= 14 * Math.sin(Math.PI * phase(t, now[0], now[1]));
        const source = slot(i), s = y-43;
        g.ctx.save();
        g.ctx.globalAlpha = .78;
        g.ctx.setLineDash([6,6]);
        g.path([[source,48],[source,57],[x,s]],cols[i],3);
        g.ctx.restore();
        return [x,y];
      });
      for (const [i,[x,y]] of tickets.entries()) {
        const color = cols[i], score = i === 2 && !equal ? 1 : 2;
        const id = "ABC"[i];
        if (equal && t >= 0.42) {
          const u = phase(t, 0.42+i*0.18, 0.60+i*0.18);
          g.line(x-78,262,x-78+156*u,262,color,5);
          if (u===1) caption(g,x,286,"✓",color,21);
        }

        g.rect(x-74, y-42, 148, 84, color);
        for (const shift of [-1,1]) dot(g, x+shift*74, y, 8, ink);
        for (let j = -3; j <= 3; j++) g.line(x+10, y+j*11-2, x+10, y+j*11+2, ink, 2);
        caption(g,x-30,y+15,score,ink,43);
        caption(g,x+38,y+12,id,ink,33);
      }
      const status = t < 0.23 ? "2 = 2    ·    A ve B yerinde" :
        equal ? "2 = 2    ·    C, B’nin arkasında" :
        t < 0.61 ? "2 > 1    ·    B ile C" : t < 0.9 ? "2 > 1    ·    A ile C" : "1C    ·    2A    ·    2B";
      caption(g,400,321,status,paper,25);
      caption(g,400,371,compared + " karşılaştırma     ·     " + changed + " takas     ·     " + 2*changed + " yazma",mint,23);
    },
    {
      label: "Sağdan eklenecek kayıt",
      options: ["1C", "2C"],
      results: [
        "1C önce B, sonra A ile yer değiştirir. Son sıra 1C, 2A, 2B olur. Üç karşılaştırma ve iki takas yaptın. A yine B’nin solunda.",
        "C’nin puanı da 2. B ve C karşılaştırılınca arama durur. İki karşılaştırma, sıfır takas. Son sıra 2A, 2B, 2C.",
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
      const initial = g.choice ? [2,1,3] : [3,2,1];
      const step = Math.min(2, Math.floor(3*t)), clock = 3*t-step;
      const shift = smooth(phase(clock, .35, .84));
      const color = [null,mint,amber,blue];
      const slot = i => 231 + 113*i;
      g.rect(0,0,800,400,ink);
      g.line(32,200,768,200,edge,1.5);
      for (const [lane,title] of ["Komşu takası","Seçmeli"].entries()) {
        const y = 99 + lane*200, cards = initial.slice();
        const events = [];
        let low = 0;
        for (let k=0; k<3; k++) {
          // İlk turda seçmeli sıralama iki adayı da görmeden takas yapmaz.
          const a = lane ? low : k%2, b = k===2 ? (lane ? 2 : 1) : k+1;
          if (lane && cards[b]<cards[a]) low=b;
          const i = lane ? (k===2 ? 1 : 0) : a;
          const j = lane ? (!k ? 0 : low) : (cards[a]>cards[b] ? b : a);
          const before = cards.slice();
          [cards[i],cards[j]]=[cards[j],cards[i]];
          events.push({a,b,before,after:cards.slice(),swap:i!==j});
          if (k===1) low=1;
        }
        const frame = events[step];
        const seen = step + Number(clock>=.35);
        const writes = 2*events.slice(0,step+Number(clock>=.84)).filter(e=>e.swap).length;
        caption(g,111,y-17,title,paper,23);
        caption(g,111,y+18,seen+" karşılaştırma",faint,20);
        if (clock<.35) {
          const left = slot(frame.a)+41, right = slot(frame.b)+41;
          g.line(left,y-42,right,y-42,amber,3);
          for(const x of [left,right]) dot(g,x,y-42,5,amber);
        }
        for (let i=0; i<3; i++) rect(g,slot(i),y-27,82,54,ink,edge);
        for (let i=0; i<3; i++) {
          const v = frame.before[i], to = frame.after.indexOf(v);
          const lift = Math.sign(to-i)*60*Math.sin(Math.PI*shift);
          const x = lerp(slot(i),slot(to),smooth(shift));
          if (to!==i && clock>=.84) g.line(slot(i),y+36,slot(i)+82,y+36,mint,4);
          if ((frame.a===i || frame.b===i) && clock<.35) rect(g,x-4,y-31,90,62,board,amber);
          card(g,x,y-27+lift,82,54,v,color[v]);
        }
        caption(g,678,y-13,writes+" yazma",paper,25);
        for (let i=0;i<6;i++) rect(g,597+28*i,y+11,21,18,i<writes?mint:ink,i<writes?mint:edge);
      }
    },
    {
      label: "Başlangıç dizilişi",
      options: ["3 · 2 · 1", "2 · 1 · 3"],
      results: [
        "Üstte üç takasla altı, altta tek takasla iki yazma yapıldı. İki yöntem de üç karşılaştırma yaptı.",
        "Tek ters çift vardır. İki yöntem de yalnız 2 ile 1’i değiştirir. Üç karşılaştırma ve iki yazmayla sonuca varırlar.",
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
    "Sırayı ne belirliyor?",
    "B’yi eklerken dizide kayan kayıtlarla listede yön değiştiren okları karşılaştır.",
    [
      ["Dizide yer aç", "Önce D sağa kayıp son yuvaya yerleşir. Sonra C onun boşalttığı yuvaya geçer. Böylece A’nın yanında B için yer açılır."],
      ["Sonraki şarkıyı koru", "Listede A’nın oku hâlâ C’ye gidiyor. A’nın okunu değiştirmeden önce B’nin okunu C’ye bağla."],
      ["Baştan oku", "A’nın oku artık B’yi gösteriyor. Okları izleyerek A, B, C, D sırasını oku. C ve D’yi taşımadın."],
    ],
    (g, t) => {
      const end = Boolean(g.choice);
      const x = i => 186 + 143 * i;
      const d = end ? 0 : smooth(phase(t, 0.03, 0.18));
      const c = end ? 0 : smooth(phase(t, 0.18, 0.33));
      const fall = smooth(phase(t, 0.35, 0.49));
      caption(g, 85, 125, "Dizi", blue, 27);
      for (let i = 0; i < 4; i++) rect(g, x(i) - 4, 82, 108, 71, ink, edge);
      for (const [letter, slot] of [["A",0],["C",1+c],["D",2+d]]) card(g, x(slot), 86, 100, 63, letter, blue);
      card(g, x(end ? 3 : 1), lerp(11, 86, fall), 100, 63, "B", amber);
      if (!end) {
        for (const [slot, move] of [[1,c],[2,d]]) {
          if (move > 0) arrow(g, x(slot) + 50, 169, x(slot) + 50 + 143 * move, 169, blue, 12);
        }
      }
      caption(g, 85, 258, "Liste", mint, 27);
      const a = 197, b = end ? 686 : 345, last = end ? 576 : 672;
      const linked = t >= (end ? 0.66 : 0.76);
      arrow(g, 491, 248, last - 38, 248, mint, 12);
      if (end || !linked) arrow(g, a + 36, 248, 418, 248, mint, 13);
      if (t >= 0.47) {
        const link = (x1,y1,x2,y2,u) => {
          if (u > 0) arrow(g,x1,y1,lerp(x1,x2,u),lerp(y1,y2,u),amber,13);
        };
        card(g,b-35,310,70,56,"B",amber);
        if (end) link(last+25,278,b-33,308,phase(t,0.66,0.86));
        else {
          link(b+34,312,432,278,phase(t,0.5,0.65));
          link(a+33,278,b-36,314,phase(t,0.76,0.96));
        }
      }
      for (const [letter, pos] of [["A",a],["C",454],["D",last]]) card(g,pos-35,220,70,56,letter,mint);
      caption(g,end ? 325 : 579,350,(Number(c===1)+Number(d===1))+" kaydırma",blue,25);
    },
    {
      label: "Yeni kaydın ekleneceği yer",
      options: ["A ile C arasına", "D’den sonra"],
      results: [
        "Dizide C ve D kaydı. Listede B önce C’ye bağlandı, ardından A’nın oku B’ye döndü.",
        "Dizinin sonunda boş bir yuva vardı. Hiçbir kayıt kaymadı. Listede D’den B’ye bir ok çizildi.",
      ],
      captions: [[], [
        "D’den sonraki yuva zaten boş. Bu kez C ve D yerlerinde kalıyor.",
        "Dizinin sonuna B’yi yaz. Bağlı listede son düğüm D’nin adresi elimizde.",
        "D’nin okunu B’ye bağla. B’den sonra şarkı yok. İki gösterimde de A, C, D, B sırasını oku.",
      ]],
    },
  );
  add(
    "yol-bulma-algoritmalari",
    "İki adım fazla yürümeye değer mi?",
    "B’den H’ye git. Her sarı hücreye giriş beş, öteki hücrelere giriş bir birim. Haritanın bu kesitinde kaç adım attığını ve ne ödediğini ayrı ayrı izle.",
    [
      ["İlk ödemeyi yap", "Başladığın B hücresi ücretsiz. İlk adımın üstteki sokağa mı, sağdaki pahalı bölgeye mi gidiyor? Her girişte fişe eklenen tutarı oku."],
      ["Fişi denetle", "Köşeli işaret gezgini gösteriyor. Beşinci adımda dur. Fişte neden beş küçük parça ya da beş uzun parça görüyorsun?"],
      ["Hedefi de say", "H hücresine girmek bir birim tutar. Hesabı bitirince aynı haritada öteki yolu dene. İki fazla adım toplam hesabı ne kadar değiştiriyor?"],
    ],
    (g,t) => {
      // Atölyedeki 9 × 13 haritanın 3–5. satırları, 1–11. sütunları.
      const detour = g.choice === 1;
      const cell = (j,r) => [90+62*j,80+65*r];
      const direct = Array.from({length:11}, (_,j) => cell(j,1));
      const path = detour ? [direct[0], ...direct.map((_,j)=>cell(j,0)), direct[10]] : direct;
      const length = path.length-1, progress = t * length, n = Math.floor(progress + 1e-8);
      const entries = path.slice(1).map(([,y],i) => y === 145 && i < length - 1 ? 5 : 1);
      g.rect(0,0,800,400,ink);
      caption(g, 400, 32, detour ? "Dijkstra   ·   en düşük maliyet" : "BFS   ·   en az adım", paper, 24);
      for (let r = 0; r < 3; r++) {
        for (let j = 0; j < 11; j++) {
          const [x,y] = cell(j,r), heavy = r === 1 && j > 0 && j < 10;
          const mark = r === 1 && !j ? "B" : r === 1 && j === 10 ? "H" : heavy ? 5 : 1;
          g.rect(x-29,y-29,58,58,heavy ? "#614723" : board,heavy ? amber : edge,1.5);
          caption(g,x,y+18,mark,heavy ? amber : paper,22);
        }
      }
      const route = path.map(([x,y]) => [x,y-15]);
      const q = point(route,t);
      // Ödenen hücreleri işaretle. Fişteki son bölüm ancak girişte tamamlanır.
      for (const [x,y] of route.slice(1,n+1)) g.rect(x-27,y-12,54,54,null,mint,2);
      g.path([...route.slice(0,n+1),q],mint,4);
      for (const p of route.slice(0,n)) dot(g,...p,4,mint);
      gem(g,...q,10,mint);
      const paid = entries.slice(0,n);
      const total = paid.reduce((a,b)=>a+b,0);
      const expensive = paid.filter(v=>v===5).length;
      const pos = v => 77+v*14;
      caption(g,400,267,"Fiş     "+expensive+" × 5     +     "+(n-expensive)+" × 1     =     "+total,paper,23);
      let x = pos(0);
      for (const [j,fee] of entries.entries()) {
        const w = fee*14;
        if (j<n) g.rect(x,280,w-2,23,fee===1?mint:amber);
        else if (j===n) {
          g.rect(x,280,w-2,23,board);
          g.rect(x,280,(w-2)*(progress-n),23,edge);
        }
        x+=w;
      }
      g.line(pos(0),308,pos(46),308,edge,2);
      for (const v of [0,12,25,35,46]) {
        g.line(pos(v),307,pos(v),315,faint,2);
        caption(g,pos(v),335,v,faint,18);
      }
      const delta = total-n;
      caption(g,400,379,n+" adım   ·   "+total+" birim   ·   Ek ücret "+delta,mint,24);
    },
    {
      label: "Yolu neye göre seçiyorsun?",
      options: ["En az adım", "En düşük maliyet"],
      results: [
        "BFS on adımla karşıya geçti. Dokuz pahalı hücreye 45, hedefe 1 birim ödedi. Toplam maliyet 46.",
        "Dijkstra üst sokağa çıktı. On iki adımın her biri bir birim tuttu. İki fazla adımla 34 birim tasarruf etti.",
      ],
    },
  );
  add(
    "algoritma-karmasikligi",
    "Bir tariften iki tarif çıkar",
    "Her kutu bir malzemeyi gösteriyor. 0 yazarsan o malzemeyi atla, 1 yazarsan ekle. Son malzemeye sıra geldiğinde eski menüye ne oluyor?",
    [
      ["Kutuları doldur", "Bir kutuya yazılan 0 ya da 1 bir bittir. Peynir, domates, zeytin ve marul için dört kutu doldur. Her seçimin ardından tarif sayısı ikiye katlanıyor."],
      ["Son kutuda dur", "1011, domatessiz bir tarif. Son malzeme biber. Bu tarifin biberli ve bibersiz hâllerini ayrı satırlara yaz."],
      ["İki grubu say", "Eski on altı tarifin her biri için aynı işlemi yap. Biberli ve bibersiz iki grubun neden eşit sayıda tarifi var?"],
    ],
    (g,t) => {
      const n = g.choice ? 4 : 5;
      const prefix = "1011".slice(0,n-1);
      const clock = phase(t,0,0.4)*(n-1);
      const done = Math.floor(clock);
      const split = smooth(phase(t,0.53,0.88));
      const count = 2**done;
      for (let i=0; i<n; i++) {
        const x = 400 + (i-(n-1)/2)*145;
        const u = i===n-1 ? split : cap(clock-i);
        const c = i===n-1 ? amber : mint;
        caption(g,x,41,["Peynir","Domates","Zeytin","Marul","Biber"][i],paper,24);
        card(g,x-44,58,88,52,u<1 ? "·" : i===n-1 ? "0 / 1" : prefix[i],u ? c : faint);
        g.rect(x-44,118,88*u,5,c);
      }
      const code = prefix.slice(0,done) || "—";
      caption(g,168,186,"Bir tarif",paper,24);
      card(g,80,199,176,62,code,mint);
      for (let i=0; i<2; i++) {
        const y = 181+i*100;
        const path = [[267,230],[329,230],[433,y],[495,y]];
        if (split>0) signal(g,path,split,i ? amber : mint);
        else g.path(path,edge,3);
        card(g,507,y-30,209,60,null,split ? (i ? amber : mint) : edge);
        caption(g,594,y+9,split ? prefix : "·",split ? paper : faint,29);
        caption(g,677,y+9,split===1 ? i : "?",i ? amber : mint,29);
      }
      const footer = split===1 ? count+" + "+count+" = "+2*count+" tarif" :
        done===n-1 ? count+" tarif   ·   son kutu bekliyor" : done+" karar   ·   "+count+" tarif";
      caption(g,400,371,footer,paper,28);
    },
    {
      label: "Malzeme başına bir bit",
      options: ["5 bit", "4 bit"],
      results: [
        "Dört malzemeyle 16 tarif vardı. 1011 satırı 10110 ve 10111 oldu. Beşinci malzemeyle 16 bibersiz ve 16 biberli tarif var.",
        "Üç malzemeyle 8 tarif vardı. 101 satırı 1010 ve 1011 oldu. Dördüncü malzemeyle 8 marulsuz ve 8 marullu tarif var.",
      ],
      captions: [[],[
        "Peynir, domates ve zeytin için üç kutu doldur. Her kutuda 0 ya da 1 seçebilirsin. Bu iki değerden birini taşıyan işarete bit denir.",
        "101, peynirli ve zeytinli bir tarif. Son malzeme marul. Bu tarifin marullu ve marulsuz hâllerini ayrı satırlara yaz.",
        "Üç kararla oluşan sekiz tarifin her birine bir bit daha ekle. Kaç tarifte son bit 1 olur?",
      ]],
    },
  );
  add(
    "veritabanlari",
    "İki kitap, üç ödünç kaydı",
    "Ortadaki iki kitap satırına kaç çizgi geliyor? Her çizginin sağda hangi satıra ulaştığını izle.",
    [
      ["Duru’nun kaydını bul", "Ödünç kaydında Duru’nun yanında K2 yazıyor. Ortadaki listede K2’yi bul. Kitabın adı Ada."],
      ["Ekin’in kodunu izle", "Ekin de K2’yi ödünç almış. Aynı kitap satırına iki çizgi geliyor. Sağda Duru ve Ekin için birer satır açılıyor."],
      ["Can’ın satırını ekle", "Can’ın K1 kodu Göl’e gidiyor. Ödünç listesindeki üç satırın her birinin katalogda bir karşılığı var."],
    ],
    (g, t) => {
      const books = {K1: "Göl", K2: "Ada"};
      const loans = [["Duru", "K2"], ["Ekin", g.choice ? "K1" : "K2"], ["Can", "K1"]];
      const counts = {K1: 0, K2: 0};
      const y = i => 104 + i * 93;
      const active = Math.min(2, Math.floor(t * loans.length));
      const color = key => key === "K1" ? amber : mint;
      caption(g, 120, 43, "Ödünç", paper, 25);
      caption(g, 400, 43, "Kitaplar", paper, 25);
      caption(g, 679, 43, "Sonuç", paper, 25);
      loans.forEach(([person, code], i) => {
        const u = phase(t * loans.length, i, i + 1);
        const cy = code === "K1" ? 133 : 260;
        const col = color(code), ready = u >= 0.82;
        if (ready) counts[code]++;
        card(g, 34, y(i) - 28, 172, 56, person + " · " + code, i === active ? col : blue);
        card(g, 590, y(i) - 28, 178, 56, ready ? person + " · " + books[code] : "…", ready ? col : faint);
        if (u > 0) {
          const from = [[209, y(i)], [241, y(i)], [289, cy + (i - 1) * 12], [317, cy + (i - 1) * 12]];
          const to = [[483, cy + (i - 1) * 12], [513, cy + (i - 1) * 12], [556, y(i)], [586, y(i)]];
          signal(g, from, phase(u, 0.04, 0.42), col);
          if (u >= 0.42) signal(g, to, phase(u, 0.42, 0.82), col);
        }
      });
      card(g, 320, 105, 160, 56, "K1 · Göl", amber);
      card(g, 320, 232, 160, 56, "K2 · Ada", mint);
      caption(g, 400, 366, "K1 × " + counts.K1 + "      +      K2 × " + counts.K2 + "      →      " +
        (counts.K1 + counts.K2) + " satır", paper, 26);
    },
    {
      label: "Ekin’in ödünç aldığı kitap",
      options: ["K2 · Ada", "K1 · Göl"],
      results: [
        "Duru ve Ekin, Ada’yı ayrı ayrı ödünç almış. Can’ın kitabı Göl. Katalogda iki kitap varken sonuçta üç satır var.",
        "Ekin ve Can, Göl’ü ayrı ayrı ödünç almış. Duru’nun kitabı yine Ada. Sonuçta yine üç satır var.",
      ],
      captions: [[], [
        null,
        "Ekin’in K1 kodu üstteki Göl satırına ulaşıyor. Ortadaki iki kitaba da şimdi birer çizgi geliyor.",
        "Can da K1’i ödünç almış. Sonuçta Göl iki ayrı okuyucunun yanında yazıyor.",
      ]],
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
    "Hazır toplamlar ve bekleyen işlemler",
    "Solda kâğıttaki toplamı değiştir. Sağda ilk kartı ayır, kalan kartların toplamını bekle. Boş listenin değeri hangi toplama işlemini başlatıyor?",
    [
      ["Kartı oku", "İki tarafta da kartları aynı sırayla oku. Solda sıradaki değeri toplama ekle. Sağda aynı değeri bir karta yaz ve listenin geri kalanını bekle."],
      ["Sıfıra ulaş", "Solda 1, 3 ve 6 hazır. Sağda boş listeye kadar üç işlem birikti. Boş listenin toplamı 0 olduğuna göre en üstteki karta ne yazarsın?"],
      ["Yığından dön", "En üstte 3 + 0 işlemiyle başla. Bulduğun 3’ü bir alt satıra aktar. İki tarafta da aynı ara sonuçları mı görüyorsun?"],
    ],
    (g,t) => {
      const n = g.choice ? 2 : 3;
      const read = phase(t,0,0.44)*n;
      const back = phase(t,0.56,0.95)*n;
      const sum = k => k*(k+1)/2;
      const total = sum(n);
      caption(g,400,38,n===3 ? "Kartlar   1, 2, 3" : "Kartlar   1, 2",paper,27);
      caption(g,196,91,"Döngü",mint,26);
      caption(g,603,91,"Özyineleme",amber,26);
      g.line(400,67,400,323,edge,2);
      for (let i=0; i<n; i++) {
        const y = 112 + 70*i + (3-n)*35;
        const u = smooth(cap(read-i));
        const j = n-1-i;
        const v = smooth(cap(back-j));
        const stackY = 112 + 70*j + (3-n)*35;
        const left = sum(i)+" + "+(i+1)+" = "+(u===1 ? sum(i+1) : "…");
        const right = (i+1)+" + "+(v===1 ? (total-sum(i+1))+" = "+(total-sum(i)) : "□");
        card(g,65,y,265,52,u>0 ? left : "·",u>0 ? mint : edge);
        card(g,470,stackY,265,52,u>0 ? right : "·",v===1 ? mint : u>0 ? amber : edge);
        if (u>0) g.rect(65,y+56,u*265,4,mint);
        if (v>0) g.rect(470,stackY+56,v*265,4,mint);
      }
      const current = sum(Math.floor(read));
      const pending = Math.floor(read)-Math.floor(back);
      caption(g,196,364,"Toplam   "+current,mint,27);
      const status = back===n ? "Toplam   "+total :
        read===n && back<1 ? "Boş liste   →   0" : pending+" işlem bekliyor";
      caption(g,603,364,status,back===n ? mint : amber,27);
    },
    {
      label: "Toplanacak listenin uzunluğu",
      options: ["Üç öğe", "İki öğe"],
      results: [
        "Döngüde sırayla 1, 3 ve 6 çıktı. Bekleyen kartlar yukarıdan aşağı çözülürken önce 3, sonra 5 ve 6 bulundu.",
        "İlk iki kartı kullandın. Döngü önce 1, sonra 3 buldu. Özyinelemede önce 2 + 0 = 2, sonra 1 + 2 = 3 tamamlandı.",
      ],
      captions: [[],[
        null,
        "Solda iki kartın toplamı hazır. Sağda 1 ve 2 ile başlayan iki işlem bekliyor. Boş listenin toplamını hangi karta vereceksin?",
        "Önce 2 + 0 işlemini tamamla. Sonucu 1 ile başlayan karta götür. İlk işlemde iki taraf hangi değerleri buldu?",
      ]],
    },
  );
  add(
    "derleyici-ve-yorumlayicilar",
    "Artı işareti ağacın neresinde?",
    "Üstteki ifadeyi soldan sağa oku. Ağacı kurduğunda hangi iki sayı aynı dalın ucunda buluşuyor?",
    [
      ["İşaretleri ayır", "Soldan sağa 2, artı, 3, çarpı ve 4 görüyorsun. Artı işareti çarpmadan önce yazılmış."],
      ["İlk işlemi dalda bul", "Çarpma daha sıkı bağlanır. Bu yüzden 3 ve 4 aynı dalın uçlarında duruyor. En üstteki artı, çarpımın sonucunu bekliyor."],
      ["Değerleri yukarı taşı", "Çarpma dalından 12 gelir. En üstteki artı, soldaki 2 ile sağdan gelen 12’yi toplar."],
    ],
    (g, t) => {
      const grouped = Boolean(g.choice);
      const symbols = ["2", "+", "3", "×", "4"];
      const root = grouped ? 3 : 1, inner = grouped ? 1 : 3;
      const paths = grouped ? [[3, 1], [3, 4], [1, 0], [1, 2]] : [[1, 0], [1, 3], [3, 2], [3, 4]];
      const tree = grouped
        ? [[102, 303], [185, 207], [265, 303], [280, 110], [386, 207]]
        : [[106, 207], [212, 110], [225, 303], [306, 207], [388, 303]];
      const move = smooth(phase(t, 0.16, 0.48));
      const centers = tree.map(([x, y], i) => [lerp(110 + 68 * i, x, move), lerp(197, y, move)]);
      const colors = [blue, mint, blue, amber, blue];
      const first = grouped ? 5 : 12, result = grouped ? 20 : 14;
      const lower = phase(t, 0.61, 0.77), upper = phase(t, 0.80, 0.94);
      caption(g, 245, 48, grouped ? "(2 + 3) × 4" : "2 + 3 × 4", paper, 30);
      if (grouped && t < 0.23) {
        caption(g, 65, 207, "(", mint, 33);
        caption(g, 280, 207, ")", mint, 33);
      }
      if (move > 0.5) for (const [a,b] of paths) {
        const progress = a === inner ? lower : upper;
        if (progress > 0) signal(g, [centers[b], centers[a]], progress, colors[a]);
        else g.line(...centers[a], ...centers[b], edge, 4);
      }
      centers.forEach(([x, y], i) => {
        const number = i === root && upper === 1 ? result : i === inner && lower === 1 ? first : symbols[i];
        card(g, x - 28, y - 26, 56, 52, number, colors[i]);
      });
      g.line(465, 58, 465, 343, edge, 2);
      caption(g, 620, 94, "Alt dal", colors[inner], 25);
      caption(g, 620, 146, t < 0.48 ? "…" : (grouped ? "2 + 3" : "3 × 4") + " = " + (lower === 1 ? first : "?"), paper, 28);
      caption(g, 620, 230, "Kök", colors[root], 25);
      caption(g, 620, 282, lower < 1 ? "…" : (grouped ? "5 × 4" : "2 + 12") + " = " + (upper === 1 ? result : "?"), paper, 28);
      caption(g, 400, 377, move < 1 ? "Simgelerden dallara" : "Kökteki işlem   " + symbols[root], paper, 24);
    },
    {
      label: "İfadenin gruplanışı",
      options: ["2 + 3 × 4", "(2 + 3) × 4"],
      results: [
        "Önce 3 ile 4 çarpılır. Kök, 2 ile 12’yi toplar ve 14 verir.",
        "Parantez 2 ile 3’ü aynı dala alır. Kök, 5 ile 4’ü çarpar ve 20 verir.",
      ],
      captions: [[], [
        "Parantezler 2, artı ve 3’ü çevreliyor. Bu grup çarpmanın solunda tek bir değer verecek.",
        "Şimdi artı bir alt dalda. 2 ile 3’ü birleştiriyor. Ağacın kökünde çarpma var.",
        "Toplama dalından 5 gelir. En üstteki çarpma 5 ile 4’ü birleştirir.",
      ]],
    },
  );
  add(
    "tasarim-desenleri",
    "Bir ölçümden kaç bildirim çıkar?",
    "Her birimin son aldığı sıcaklığı ve iki ölçümün teslim işaretlerini izle. Defterin aboneliği iki ölçüm arasında değişebilir.",
    [
      ["Ölçümü gönder", "Ölçüm 20 derece. Ekran, defter ve uyarı birimi başlangıçta aynı listeye kayıtlı. Kaç bağlantı görüyorsun?"],
      ["Aboneliğe bak", "Üç birim ilk bildirimi aldı. Defter şimdi listeden ayrılıyor. İlk ölçümün işaretine ve ikinci ölçüm için kalan bağlantılara bak."],
      ["Teslimleri say", "Yeni ölçüm 21 derece. Defterin son aldığı değerle ikinci sütundaki teslim işaretlerini karşılaştır. Birinci sütunda kaç işaret kaldı?"],
    ],
    (g,t) => {
      const second = t>=0.55;
      const removed = !g.choice && t>=0.44;
      const first = phase(t,0.03,0.35);
      const next = phase(t,0.56,0.90);
      const delivered = first===1 ? 3 : 0;
      const total = delivered + (next===1 ? (removed ? 2 : 3) : 0);
      caption(g,128,139,"Ölçüm",paper,25);
      chip(g,55,160,146,65,second ? "21 °C" : "20 °C",second ? amber : mint);
      caption(g,128,264,second ? "2. olay" : "1. olay",paper,24);
      caption(g,516,36,"Son değer",paper,23);
      caption(g,680,36,"1.",mint,23);
      caption(g,746,36,"2.",amber,23);
      for (let i=0; i<3; i++) {
        const y = 84+108*i;
        const active = !(i===1 && removed);
        const path = [[217,192],[260,192],[325,y],[395,y]];
        if (active) signal(g,path,second ? next : first,second ? amber : mint);
        else {
          g.ctx.setLineDash([5,7]);
          g.path(path.slice(1),faint,2);
          g.ctx.setLineDash([]);
          g.line(321,y-12,345,y+12,coral,4);
          g.line(321,y+12,345,y-12,coral,4);
        }
        const received = active && next===1;
        const value = received ? "21°" : first===1 ? "20°" : "·";
        card(g,405,y-28,221,56,["Ekran","Defter","Uyarı"][i]+"   "+value,received ? amber : active ? mint : paper);
        for (let j=0; j<2; j++) {
          const ok = j ? received : first===1;
          const color = j ? amber : mint;
          const x = 680+66*j;
          dot(g,x,y,18,ok ? color : ink,ok ? color : edge);
          if (ok) g.path([[x-9,y],[x-2,y+7],[x+10,y-7]],ink,4);
        }
      }
      caption(g,400,375,(removed ? "2 abone" : "3 abone")+"    ·    "+total+" bildirim ulaştı",paper,27);
    },
    {
      label: "İlk olaydan sonra kayıt aboneliği",
      options: ["Abonelikten ayrıl", "Abone kal"],
      results: [
        "Defter ilk bildirimi aldıktan sonra ayrıldı. Son aldığı ölçüm 20 derece. İkinci ölçüm yalnız ekrana ve uyarı birimine ulaştı. Toplam beş bildirim gitti.",
        "Defter listede kaldığı için 21 derecelik ölçümü de aldı. İki ölçümde üçer bildirim gitti. İki sütunda toplam altı teslim işareti var.",
      ],
      captions: [[],[null,"İlk ölçüm üç birime de ulaştı. Defter abone kalınca ikinci ölçüm için kaç bağlantı açık?","Yeni ölçümün üç satıra da ulaşmasını bekle. İki ölçümün teslim işaretlerini say."]],
    },
  );
  add(
    "makine-ogrenmesi-derin-ogrenme-llm",
    "Bir tahmin nasıl düzelir?",
    "Sarı noktayı izle. Hedef 3. Model her adımda hedefe ne kadar yaklaşıyor?",
    [
      ["İlk tahmini düzelt", "Soldaki 0’dan başla. İlk adımda tahmin 1,5’e gelir. Hedefe kalan uzaklığı alttaki çizgide oku."],
      ["Uzaklığı tekrar ölç", "Hedefe 1,5 birim kalmıştı. İkinci adımda bunun yarısı kadar ilerlersin. Tahmin 2,25 olur."],
      ["Son adımı karşılaştır", "İlk adımda 1,5 birim ilerledin. Üçüncüde yalnızca 0,375 birim. Hedefe kalan uzaklık küçüldükçe düzeltme de küçülüyor."],
    ],
    (g, t) => {
      const rate = g.choice ? 0.5 : 0.25;
      const guesses = [0];
      for (let i = 0; i < 3; i++) {
        const w = guesses[i];
        guesses.push(w - rate * 2 * (w - 3));
      }
      const step = Math.min(2, Math.floor(t * 3));
      const u = phase(3 * t - step, 0.08, 0.8);
      const w = lerp(guesses[step], guesses[step + 1], smooth(u));
      const x = v => 70 + 91 * v, y = v => 257 - 18 * (v - 3) ** 2;
      const tr = v => Number(v.toFixed(3)).toLocaleString("tr-TR");
      caption(g, 337, 45, "Hedef 3", mint, 27);
      for (let j = 61; j < 321; j += 14) g.line(x(3), j, x(3), j + 6, mint, 2);
      g.path(Array.from({length: 61}, (_, i) => [x(i / 10), y(i / 10)]), faint, 3);
      caption(g, 104, 58, "Kayıp", faint, 22);
      for (let j = 0; j <= step; j++) dot(g, x(guesses[j]), y(guesses[j]), 6, blue);
      halo(g, x(3), y(3), 16, mint);
      g.line(x(w), y(w), x(w), 303, amber, 2);
      dot(g, x(w), y(w), 10, amber);
      g.line(70, 303, 616, 303, edge, 3);
      g.line(x(w), 303, x(3), 303, amber, 7);
      gem(g, x(w), 303, 10);
      for (const v of [0, 3, 6]) caption(g, x(v), 338, v, v === 3 ? mint : paper, 23);
      for (let i = 0; i < 3; i++) {
        const at = 107 + i * 81, done = i < step || (i === step && u === 1);
        caption(g, 704, at - 17, (i + 1) + ". adım", faint, 21);
        caption(g, 704, at + 12, done ? tr(guesses[i + 1]) : "·", done ? paper : faint, 25);
        g.line(647, at + 27, 761, at + 27, edge, 4);
        g.line(647, at + 27, 647 + 114 * cap(3 * t - i), at + 27, mint, 4);
      }
      caption(g, 400, 379, "Tahmin " + tr(w) + "    ·    Uzaklık " + tr(3 - w), amber, 26);
    },
    {
      label: "Öğrenme oranı",
      options: ["0,25", "0,5"],
      results: [
        "Her adım uzaklığı yarıya indirdi. Üçüncü adımda tahmin 2,625 oldu. Hedefe 0,375 birim kaldı.",
        "Bu modelde 0,5 oranı ilk adımda tam 3’e ulaştırdı. Kayıp sıfır olduğu için sonraki iki adım tahmini değiştirmedi.",
      ],
      captions: [[], [
        "Bu kez ilk adım üç birim. Tahmin tam hedefte, kayıp eğrisinin en alt noktasında duruyor.",
        "Şimdi düzeltilecek fark yok. İkinci adımın sonunda da tahmin 3.",
        "Üçüncü adımda da tahmin değişmedi. Sağdaki üç değerin aynı kaldığını kontrol et.",
      ]],
    },
  );
  add(
    "sezar-sifre",
    "Z’den sonra bir adım daha",
    "Dış halkada Y sabit. İç halkayı kaydırırken Y’nin karşısından geçen harfleri sırayla oku. Alfabenin sonunu geçince kaç adımın kalacak?",
    [
      ["Y’yi sıfırda tut", "Başlarken Y ile Y karşı karşıya. Saymaya aynı harften başlarsan bir adım eksik gidersin. İlk adımı Z karşıya gelince say."],
      ["Başa dön", "A harfi ikinci adımda Y ile hizalanıyor. Sağda o ana kadar katettiğin yolu bul. A’nın alfabedeki numarası sıfır."],
      ["Kalanı oku", "Y’nin numarası 24. Tam bir alfabelik 26 adımı çıkardıktan sonra elinde hangi numara kaldı? Sağdaki harf dizisiyle denetle."],
    ],
    (g,t) => {
      const shift = g.choice ? 5 : 3;
      const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const step = shift*t, at = Math.floor(step + 1e-8);
      const angle = at + smooth(cap(step-at));
      const x = 218, y = 200;
      const pos = (i,r) => {
        const a = (i-24)*Math.PI/13;
        return [x + r*Math.sin(a), y - r*Math.cos(a)];
      };
      g.rect(0,0,800,400,ink);
      dot(g,x,y,186,board,edge);
      dot(g,x,y,142,ink,edge);
      dot(g,x,y,100,board,edge);
      for (let i=0;i<26;i++) {
        const [a,b]=pos(i,163), [c,d]=pos(i-angle,121);
        if (i === 24) dot(g,a,b,17,amber);
        caption(g,a,b+8,alpha[i],i===24 ? ink : paper,22);
        g.line(...pos(i+0.5,149),...pos(i+0.5,177),edge,1);
        if (i===(24+at)%26) dot(g,c,d,14,mint);
        caption(g,c,d+7,alpha[i],i===(24+at)%26 ? ink : faint,20);
      }
      polygon(g,[[x-8,56],[x+8,56],[x,65]],amber,amber);
      caption(g,x,180,"Y",amber,36);
      arrow(g,x,192,x,214,mint,8);
      caption(g,x,253,alpha[(24+at)%26],mint,36);
      caption(g,600,68,"Y’den "+shift+" harf ileri",paper,26);
      const start=600-shift*28;
      g.line(start,144,start+shift*56,144,edge,4);
      g.line(start,144,start+angle*56,144,mint,4);
      for (let i=0;i<=shift;i++) {
        const xx=start+i*56;
        const c=i===0 ? amber : i<=at ? mint : edge;
        dot(g,xx,144,20,i<=at ? c : ink,c);
        caption(g,xx,152,i<=at ? alpha[(i+24)%26] : "·",i<=at ? ink : faint,24);
        caption(g,xx,198,String(i),i===at ? mint : faint,21);
      }
      caption(g,600,243,"Atılan adım",faint,20);
      const sum=24+at;
      caption(g,600,304,"24 + "+at+" = "+sum,paper,28);
      caption(g,600,354,sum>=26 ? sum+" − 26 = "+(sum-26)+"    ·    "+alpha[sum-26] :
        "A = 0    ·    Z = 25",mint,24);
    },
    {
      label: "Halka üzerindeki kaydırma",
      options: ["3 harf", "5 harf"],
      results: [
        "Üç adımda Y’den Z, A ve B’ye geçtin. 24 + 3 = 27. Bir turu çıkarınca 1 kaldı. A sıfır olduğu için 1, B’yi gösterir.",
        "Beş adımda Y’den Z, A, B, C ve D’ye geçtin. 24 + 5 = 29. Bir turu çıkarınca 3 kaldı. 3, D’nin numarasıdır.",
      ],
    },
  );
  add(
    "enigma-makinesi",
    "Peş peşe iki A",
    "Atölyedeki AAAAA örneğinin ilk iki tuşunu ayrı ayrı izle. I–II–III dizilişinde pencere ve halkalar başlangıçta AAA, yansıtıcı B. Her basışta önce hangi pencere değişiyor?",
    [
      ["Önce hareket", "İlk tuşta sağ rotor A’dan B’ye, ikinci tuşta B’den C’ye geçer. Harf bu hareket bittikten sonra eşlenir. Çizim yolu izleyebilmen için sağ rotoru ilk sırada gösterir."],
      ["Gidişteki harfleri tut", "Altın iz sırasıyla III, II ve I rotorlarından geçer. Sonra yansıtıcıya varır. Yansıtıcıya hangi harf girdi, oradan hangisi döndü?"],
      ["Ters yolu izle", "Turkuaz iz I, II ve III üzerinden geri gelir. Sağ rotor bir adım döndükten sonra yolun nerede ayrıldığını bul. Lambayı atölyedeki adım tablosuyla denetle."],
    ],
    (g,t) => {
      // AAAAA referansının ilk iki satırı. Fiş çiftleri yok, yansıtıcı UKW B.
      const j = g.choice;
      const trace = ["ACDFSSEB","ADKNKBJD"][j];
      const turn = smooth(phase(t,0,0.16));
      const windowText = ["AAA","AAB","AAC"][j+(turn===1 ? 1 : 0)];
      const columns=[80,225,370,515,673];
      const forward=columns.slice(0,4).map(x=>[x,140]);
      const back=columns.slice(0,4).reverse().map(x=>[x,276]);
      const path=[...forward,[662,140],[705,178],[705,238],[662,276],...back];
      const p = phase(t,0.16,1)*11;
      const door = [0,1,2,3,8,9,10,11];
      const q = point(path,p/11);
      g.rect(0,0,800,400,ink);
      caption(g,180,40,(j+1)+". tuş    ·    A",paper,24);
      caption(g,555,40,"Pencereler     "+windowText.split("").join("    "),paper,25);
      for (let k=1;k<=3;k++) {
        const x=columns[k], col=k===1 ? amber : faint;
        caption(g,x,86,["","III","II","I"][k],col,23);
        dot(g,x,208,69,board,edge);
        dot(g,x,208,52,ink,edge);
        for (let tick=0;tick<26;tick++) {
          const a = ((tick+(k===1 ? j+turn : 0))*Math.PI)/13;
          const rim = r => [x + r*Math.sin(a), 208 - r*Math.cos(a)];
          g.line(...rim(56), ...rim(65),tick===7 ? col : edge,tick===7 ? 5 : 2);
        }
        caption(g,x,218,k===1 ? windowText[2] : "A",col,28);
      }
      caption(g,columns[0],86,"Tuş",amber,21);
      caption(g,columns[0],335,"Lamba",mint,21);
      caption(g,678,86,"Yansıtıcı",paper,21);
      caption(g,642,217,"B",faint,25);
      g.path(path,edge,4);
      if (p>0) {
        const lines=[...path.slice(0,Math.floor(p)+1),q];
        g.path(lines.slice(0,8),amber,5);
        if (p>=7) g.path(lines.slice(7),mint,5);
      }
      door.forEach((at,i)=>{
        const [x,y]=path[at];
        const reached=p>=at;
        const c=i<4 ? amber : mint;
        dot(g,x,y,23,reached ? c : ink,reached ? c : edge);
        caption(g,x,y+9,reached ? trace[i] : "·",reached ? ink : faint,27);
      });
      if (p>0 && p<11) {
        const r = Math.abs(p - Math.round(p));
        if (r>0.18 || p>=4 && p<=7) gem(g,...q,8,p<7?amber:mint);
      }
      caption(g,417,367,t<0.16 ? "Önce sağ rotor ilerler" : p<4 ? "Gidiş     III   →   II   →   I" :
        p<7 ? "Yansıtıcı     "+trace[3]+"   →   "+trace[4] :
        p<11 ? "Dönüş     I   →   II   →   III" : windowText+"      A   →   "+trace[7],p<7?amber:mint,25);
    },
    {
      label: "Rotor konumu",
      options: ["Birinci konum", "İkinci konum"],
      results: [
        "İlk tuşta pencere AAA’dan AAB’ye gelir. III’ten C çıkar. Yansıtıcı F’yi S’ye bağlar. Geri dönen iz B lambasına varır.",
        "İkinci tuşta pencere AAB’den AAC’ye gelir. Bu kez III’ten D çıkar. Yansıtıcı N’yi K’ye bağlar. D lambası yanar.",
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
