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
    "Bir puan, kaç değişen bit?",
    "Puan tabelasında ışıkların değeri sağdan sola iki katına çıkıyor. Sarı ok her seferinde iki küçük birimi bir büyük birime dönüştürüyor.",
    [
      [
        "En sağa bir ekle",
        "Birler hanesi dolu. Gelen puanla birlikte iki birlik eder. Birler hanesine 0 yazıp ikiler hanesine bir elde gönder.",
      ],
      [
        "İkilikleri grupla",
        "İki tane ikilik bir dörtlük eder. Dörtler hanesi de dolu olduğu için bir kez daha elde çıkacak.",
      ],
      [
        "Yanan ışıkları say",
        "Sekizler hanesi boştu. Bir sekizlik oraya sığdı. Eski üç ışık söndü, en soldaki yandı.",
      ],
    ],
    (g, t) => {
      const bits = g.choice ? [0, 1, 0, 1] : [0, 1, 1, 1];
      const clock = 4 * t, current = Math.min(3, Math.floor(clock));
      const sums = [];
      let carry = 1, changed = 0, note;
      for (const [i, label] of ["Değer", "Önce", "Ekle", "Sonra"].entries()) {
        caption(g, 79, [47, 116, 197, 281][i], label, i === 2 ? amber : paper, 25);
      }
      for (let step = 0; step < 4; step++) {
        const x = 650 - 141 * step, bit = bits[3 - step], weight = 2 ** step;
        const k = phase(clock, step, step + 1), ready = k >= 0.58;
        const sum = bit ^ carry, next = bit & carry;
        const hue = carry ? mint : blue;
        sums.unshift(sum);
        changed += carry;
        caption(g, x, 47, weight, faint, 26);
        g.line(x, 143, x, 235, edge, 3);
        if (k > 0) {
          signal(g, [[x, 141], [x, 236]], phase(k, 0, 0.58), hue);
          if (carry && next && ready) {
            const end = lerp(x - 26, x - 115, smooth(phase(k, 0.58, 1)));
            arrow(g, x - 26, 189, end, 189, amber, 13);
          }
        }
        for (const [y, digit, col] of [[109, bit, paper], [273, ready ? sum : null, ready ? hue : edge]]) {
          card(g, x - 49, y - 34, 98, 68, null, col);
          if (digit) dot(g, x, y, 25, col);
          caption(g, x, y + 11, digit ?? "·", digit ? ink : digit === 0 ? col : faint, 33);
        }
        if (step <= current) {
          dot(g, x, 189, 22, carry ? amber : board, carry ? amber : blue);
          caption(g, x, 198, carry ? "+1" : "+0", carry ? ink : blue, 24);
        }
        if (step === current) {
          note = !carry ? "Elde yok  ·  üstteki bit korunur" :
            next ? weight + " + " + weight + " = " + 2 * weight + " puan  ·  sola bir elde" :
            "Boş hane  ·  elde burada durur";
        }
        carry = next;
      }
      caption(g, 400, 365, clock >= 3.65
        ? bits.join("") + " + 1 = " + sums.join("") + "   ·   " + changed + " bit değişti"
        : note, paper, 28);
    },
    {
      label: "Bir eklenecek dört bit",
      options: ["0111", "0101"],
      results: [
        "0111’den 1000’e geçerken dört bit değişti. Yanan üç ışığın değeri 4 + 2 + 1 = 7 idi. Şimdi yalnız sekizlik yanıyor.",
        "0101’den 0110’a geçerken iki bit değişti. Eldeyi ikiler hanesi aldı. Dörtlük yanmaya devam etti, yeni puan 4 + 2 = 6 oldu.",
      ],
      captions: [
        [],
        [
          null,
          "İkiler hanesinde 0 var. Bir ikilik buraya sığıyor. Dörtler hanesine gönderecek elde kalmadı.",
          "Soldaki iki ışık eski hâlini koruyor. Sağdaki ikisi yer değiştirdi. Yeni puanı bulmak için 4 ile 2’yi topla.",
        ],
      ],
    },
  );
  add(
    "mantik-devresi",
    "İki yuvadan gelen sinyaller",
    "Kuş gözlem evinde iki tünek var. Her birine en çok bir kuş konabiliyor. Tüneğin algılayıcısı doluyken 1, boşken 0 gönderiyor.",
    [
      [
        "Kabloları izle",
        "A tüneğinde bir kuş var. B’de de bir kuş var. Her algılayıcı iki kapıya birden bağlı. Dolu noktalar kablonun dallandığı yerler.",
      ],
      [
        "İki soruya cevap ver",
        "Üstteki AND kapısı iki tüneğin de dolu olduğunu görüyor. Alttaki XOR yalnız bir tünek doluysa 1 verir.",
      ],
      [
        "Önce ikilik, sonra birlik",
        "Üstteki lamba bir çift kuşu, alttaki tek kalanı sayıyor. Yukarıdan aşağıya 10 oku. İkilik yazımla iki kuş.",
      ],
    ],
    (g, t) => {
      const b = g.choice ? 0 : 1;
      const aWire = phase(t, 0, 0.37), bWire = phase(t, 0.05, 0.42);
      const colorB = b ? amber : faint;
      caption(g, 96, 46, "Tünek", paper, 25);
      caption(g, 407, 46, "Kapı", paper, 25);
      caption(g, 665, 46, "Lamba", paper, 25);
      // Noktalı çatallar bağlı, ortadaki köprünün iki hattı birbirinden yalıtılmıştır.
      signal(g, [[137, 105], [206, 105], [349, 105]], aWire, blue);
      signal(g, [[137, 273], [271, 273], [363, 273]], bWire, colorB);
      signal(g, [[206, 105], [206, 229], [363, 229]], phase(aWire, 0.5, 1), blue);
      g.line(271, 215, 271, 243, ink, 13);
      signal(g, [[271, 273], [271, 149], [349, 149]], phase(bWire, 0.5, 1), colorB);
      dot(g, 206, 105, 7, aWire >= 0.5 ? blue : edge);
      dot(g, 271, 273, 7, bWire >= 0.5 ? colorB : edge);
      for (const i of [0, 1]) {
        const y = 127 + 124 * i, value = i ? 1 - b : b;
        const inY = i ? 273 : 105, out = phase(t, 0.56, 0.89);
        const active = t >= 0.49 && value, color = active ? mint : faint;
        card(g, 30, inY - 32, 107, 64, null, i ? colorB : blue);
        caption(g, 84, inY + 10, i ? "B  " + b : "A  1", i ? colorB : blue, 30);
        const curve = Array.from({ length: 31 }, (_, j) => {
          const u = j / 15 - 1;
          return [347 + 21 * (1 - u * u), y + 44 * u];
        });
        if (i) g.path(curve.map(([x, v]) => [x - 12, v]), color, 3);
        const face = Array.from({ length: 31 }, (_, j) => {
          const u = j / 15 - 1;
          return [i ? 404 + 83 * (1 - Math.abs(u) ** 1.65) : 441 + 44 * Math.sqrt(1 - u * u), y - 44 * u];
        });
        polygon(g, [...(i ? curve : [[347, y - 44], [347, y + 44]]), ...face], board, color, 3);
        caption(g, 413, y + 9, i ? "XOR" : "AND", color, 27);
        signal(g, [[487, y], [612, y]], out, color);
        const lit = out === 1 && value;
        if (lit) halo(g, 650, y, 40 + 6 * phase(t, 0.89, 1), mint);
        dot(g, 650, y, 34, lit ? mint : ink, lit ? mint : edge);
        caption(g, 650, y + 12, out < 1 ? "?" : value, lit ? ink : paper, 34);
        caption(g, 740, y + 9, i ? "× 1" : "× 2", paper, 26);
      }
      caption(g, 400, 361, t < 0.89 ? "A + B   ·   1 + " + b + " kuş"
        : b + " × 2 + " + (1 - b) + " × 1 = " + (1 + b) + " kuş", paper, 29);
    },
    {
      label: "İkinci giriş",
      options: ["1", "0"],
      results: [
        "AND çıkışı 1, XOR çıkışı 0. Lambalar tek bir çift gösteriyor. İkilik 10, iki kuş demek.",
        "AND çıkışı 0, XOR çıkışı 1. Lambalardan yalnız birlik yandı. İkilik 01, bir kuş demek.",
      ],
      captions: [
        [],
        [
          "A dolu, B boş. B’nin iki kolundan da 0 okunuyor. Kablolar kesiştiğinde bağlantı noktası yoksa sinyaller birbirine karışmıyor.",
          "Bir çift oluşmadığı için AND çıkışı 0. Girişler farklı olduğu için XOR çıkışı 1.",
          "Üst lamba sönük, alt lamba yanıyor. Yukarıdan aşağıya 01 oku. Bir kuş var.",
        ],
      ],
    },
  );
  add(
    "bilgisayar-sistemleri-ve-mimarisi",
    "Üç komutun zaman çizelgesi",
    "Her satır bir komutun yolunu, her sütun bir saat çevrimini gösteriyor. Önce soldan sağa bir satırı, sonra yukarıdan aşağıya bir sütunu oku.",
    [
      [
        "Bir satırı izle",
        "İşlemci K1’i getirip çözüyor. Ardından yürütme, bellek ve yazma aşamaları var. Her kutu bir çevrim sürüyor.",
      ],
      [
        "Bir sütunu oku",
        "Üçüncü çevrimde K1 yürütülüyor, K2 çözülüyor, K3 getiriliyor. Üç komut aynı anda üç ayrı birimi kullanıyor.",
      ],
      [
        "Yazma anlarını karşılaştır",
        "Son kutuları bul. İlk komut beşinci çevrimin sonunda, diğerleri altıncı ve yedinci çevrimlerin sonunda bitiyor.",
      ],
    ],
    (g, t) => {
      const stages = ["Getir", "Çöz", "Yürüt", "Bellek", "Yaz"];
      const colors = [mint, amber, blue], skip = g.choice ? 1 : 0;
      const starts = [0, 1 + skip, 2 + skip], ticks = 7 + skip;
      const clock = ticks * t, now = Math.min(ticks - 1, Math.floor(clock));
      const x = j => 119 + j * 89;
      caption(g, 400, 42, (now + 1) + ". saat çevrimi", paper, 28);
      rect(g, x(now) - 44, 57, 88, 253, "#284653", paper);
      for (let col = 0; col < 8; col++) {
        caption(g, x(col), 90, col + 1, col === now ? paper : faint, 25);
      }
      for (const [i, start] of starts.entries()) {
        const y = 131 + 68 * i, hue = colors[i];
        caption(g, 40, y + 10, "K" + (i + 1), hue, 28);
        for (const [j, name] of stages.entries()) {
          const col = start + j, k = phase(clock, col, col + 1);
          const base = x(col) - 41, visited = col <= now;
          rect(g, base, y - 27, 82, 54, visited ? hue : ink, visited ? hue : edge);
          if (visited) caption(g, x(col), y + 8, name, ink, 23);
          if (col === now) g.line(base + 3, y + 22, base + 3 + k * 76, y + 22, ink, 4);
        }
      }
      if (skip) {
        rect(g, x(1) - 41, 172, 82, 54, ink, coral);
        caption(g, x(1), 207, "Boş", coral, 23);
      }
      const active = starts.filter(s => s <= now && s + 5 > now).length;
      const label = t === 1 ? "3 sonuç   ·   " + ticks + " çevrim" :
        skip && now === 1 ? "K1 çözülürken yeni komut gelmedi" :
        active + " komut çalışıyor   ·   " + starts.filter(s => s + 5 <= clock).length + " bitti";
      caption(g, 400, 361, label, paper, 27);
    },
    {
      label: "Komut getirme düzeni",
      options: ["Her çevrimde", "İlk iki komut arasında boş çevrim"],
      results: [
        "K1, K2 ve K3 sırasıyla 5, 6 ve 7. çevrimlerde sonuç yazdı. Her satırda beş kutu var, son yazıma kadar yedi çevrim geçti.",
        "Yazma çevrimleri 5, 7 ve 8 oldu. K1 aynı anda bitti. Araya giren tek boşluk hem K2’yi hem K3’ü birer çevrim geciktirdi.",
      ],
      captions: [
        [],
        [
          "İkinci çevrimde K1 çözülüyor. Aynı sütunda K2’nin satırı boş. Getirme birimi bir çevrim bekliyor.",
          "Üçüncü çevrimde K1 yürütülürken K2 ancak getiriliyor. K3 başlayınca takvim dördüncü çevrimi gösteriyor.",
          "K1 beşinci çevrimde sonucunu yazdı. Altıncı çevrimde yazan yok. K2 yedinci, K3 sekizinci çevrimde bitiyor.",
        ],
      ],
    },
  );
  add(
    "makine-dili-assembly-c",
    "Yedi hangi yazmaca dönecek?",
    "R1 ve R2 işlemcinin içinde iki küçük saklama yeri. Komutu oku, ardından ortadaki toplamın dönüş yolunu izle.",
    [
      [
        "Komutu çöz",
        "Bu öğretim işlemcisinde ADD R1, R2 iki bayt tutar. İlk beş bit toplama işlemini, sonraki üç bit hedefi seçer. 001 sayısı R1’i gösteriyor.",
      ],
      [
        "İki değeri oku",
        "İkinci baytta 00000010 var. Bu, ikinci sayının R2’den okunacağını söylüyor. R1’deki 3 ile R2’deki 4 toplanırken iki yazmaç da eski değerinde.",
      ],
      [
        "Sonucu geri yaz",
        "Toplam 7, ilk baytın seçtiği R1’e gider. R2’den tekrar okursan hâlâ 4 bulursun. Bir sonraki komut bu ayrımı kullanabilir.",
      ],
    ],
    (g, t) => {
      const dest = g.choice ? 2 : 1, src = 3 - dest;
      const target = g.choice ? amber : mint, source = g.choice ? mint : amber;
      const sum = t >= 0.61, written = t >= 0.9;
      caption(g, 400, 42, "ADD   R" + dest + ", R" + src, paper, 29);
      const fields = [
        [54, 207, "01000", "Topla", blue],
        [270, 124, dest.toString(2).padStart(3, "0"), "Hedef", target],
        [421, 325, "000000" + (src === 1 ? "01" : "10"), "Kaynak", source],
      ];
      fields.forEach(([x, w, bits, label, color], i) => {
        caption(g, x + w / 2, 79, label, color, 22);
        rect(g, x, 91, w, 47, ink, color);
        const step = w / bits.length;
        for (let j = 0; j < bits.length; j++) {
          if (j) g.line(x + step * j, 94, x + step * j, 135, edge, 1);
          caption(g, x + step * (j + 0.5), 123, bits[j], paper, 24);
        }
        const k = phase(t, i / 10, (i + 1) / 10);
        if (k) g.line(x, 145, x + w * k, 145, color, 4);
      });
      const read = smooth(phase(t, 0.34, 0.61));
      for (const [id, x, value, color] of [[1, 131, 3, mint], [2, 669, 4, amber]]) {
        const hit = dest === id && written;
        caption(g, x, 188, "R" + id, color, 24);
        chip(g, x - 65, 202, 130, 63, null, color);
        caption(g, x, 245, hit ? 7 : value, hit ? paper : color, 32);
        const dir = id === 1 ? 1 : -1;
        signal(g, [[x + dir * 78, 233], [400 - dir * 88, 233]], read, color);
      }
      card(g, 321, 202, 158, 63, sum ? "3 + 4 = 7" : "+", blue);
      const x = dest === 1 ? 131 : 669;
      const path = [[400, 268], [400, 310], [x, 310], [x, 270]];
      const u = phase(t, 0.65, 0.9);
      if (sum) signal(g, path, u, target);
      if (u > 0 && !written) gem(g, ...point(path, u), 10, target);
      caption(g, 400, 364, written ? (dest === 1 ? "R1 = 7     ·     R2 = 4" : "R1 = 3     ·     R2 = 7")
        : sum ? (dest === 1 ? "7 değeri R1’e yazılacak" : "7 değeri R2’ye yazılacak")
        : t < 0.34 ? "İlk bayt   ·   01000  " + fields[1][2] : "İki yazmaç da okunuyor", paper, 24);
    },
    {
      label: "Toplamın hedef yazmacı",
      options: ["R1 ← R1 + R2", "R2 ← R2 + R1"],
      results: [
        "Hedef bitleri 001. Toplam R1’e yazıldı. R2’deki 4 bir sonraki işlem için duruyor.",
        "Hedef bitleri 010. Toplam R2’ye yazıldı. R1’deki 3 bir sonraki işlem için duruyor.",
      ],
      captions: [
        [],
        [
          "ADD R2, R1 komutunda ilk beş bit yine 01000. Onları izleyen 010 hedef olarak bu kez R2’yi seçiyor.",
          "İkinci bayttaki 00000001, R1’i gösterir. R2’den 4, R1’den 3 okunur. Ortada yine 7 göreceksin.",
          "Dönüş yolu sağa kıvrılıyor. Yeni 7 değeri R2’deki 4’ün yerini alır. R1’deki 3 korunur.",
        ],
      ],
    },
  );
  add(
    "isaretciler-ve-bellek-yonetimi",
    "İki adımda hangi adrese geldin?",
    "Üç ölçüm aynı sırayla saklanıyor. Bir ölçüm için ayrılan bayt sayısı değişince üçüncü ölçümü bulacağın adresi nasıl hesaplarsın?",
    [
      [
        "İlk ölçümü bul",
        "p, dizinin başlangıcı olan 100 adresini tutuyor. Üstteki ok ilk baytı, altındaki ayraç ölçümün kapladığı iki baytı gösteriyor. Okuduğun değer 10.",
      ],
      [
        "İkinci ölçüme geç",
        "p + 1 ile bir öğe ilerle. 100 ve 101 ilk ölçüme ayrıldığı için ikinci ölçüm 102 adresinde başlıyor. Değeri 20.",
      ],
      [
        "İki adımı say",
        "Üçüncü ölçümün değeri 30. Ona ulaşmak için iki öğeyi, yani dört baytı geçtin. p + 2 bu dizide 104 adresini gösteriyor.",
      ],
    ],
    (g, t) => {
      const width = g.choice ? 4 : 2;
      const pitch = 57, left = 400 - 1.5 * width * pitch;
      const a = smooth(phase(t, 0.23, 0.4)), b = smooth(phase(t, 0.56, 0.73));
      const step = a + b, n = Math.round(step);
      const colors = [mint, amber, blue];
      const first = i => left + i * width * pitch + pitch / 2;
      caption(g, 400, 40, "Bir ölçüm   ·   " + width + " bayt", paper, 25);
      const x = first(step);
      const y = 119 - 24 * Math.sin(Math.PI * (step - Math.floor(step)));
      for (let i = 0; i < 3; i++) {
        const start = left + i * width * pitch, w = width * pitch;
        const col = colors[i];
        if (i < 2) g.line(first(i), 139, first(i + 1), 139, edge, 3);
        dot(g, first(i), 139, 5, col);
        for (let j = 0; j < width; j++) {
          const xx = start + j * pitch;
          rect(g, xx + 2, 159, pitch - 4, 52, n === i ? board : ink, col);
          caption(g, xx + pitch / 2, 193, 100 + width * i + j, j === 0 ? col : paper, 22);
        }
        g.path([[start + 4, 221], [start + 4, 231], [start + w - 4, 231], [start + w - 4, 221]], col, 3);
        const center = start + w / 2;
        caption(g, center, 263, "a[" + i + "]", col, 22);
        card(g, center - 41, 273, 82, 48, 10 * (i + 1), n === i ? col : faint);
      }
      if (step) signal(g, [[first(0), 139], [x, 139]], 1, colors[n]);
      arrow(g, x, y - 12, x, y + 14, colors[n], 11);
      caption(g, x, y - 20, n ? "p + " + n : "p", colors[n], 24);
      const moving = step !== Math.floor(step);
      caption(g, 400, 368, moving ? "Bir öğe ilerle   ·   +" + width + " bayt"
        : "Adres    100 + " + n + " × " + width + " = " + (100 + n * width), paper, 25);
    },
    {
      label: "Bir öğenin genişliği",
      options: ["2 bayt", "4 bayt"],
      results: [
        "Başlangıç adresleri 100, 102 ve 104. Üçüncü ölçüm için iki kez ikişer bayt ilerledin ve 30 okudun.",
        "Başlangıç adresleri 100, 104 ve 108. Üçüncü ölçüm yine 30. Bu kez ona ulaşmak için sekiz bayt geçtin.",
      ],
      captions: [
        [],
        [
          "İlk ölçümün değeri yine 10. Bu dizide ilk öğenin kapladığı dört baytın adresleri 100’den 103’e uzanıyor.",
          "İşaretçiye bir ekleyince dört kutu ilerledin. İkinci ölçüm 104 adresinde başlar. Önceki dizide aynı adreste hangi ölçüm başlıyordu?",
          "Üçüncü ölçümü bulmak için iki kez dörder bayt ilerledin. 108 adresinde başlayan öğenin değeri 30.",
        ],
      ],
    },
  );
  add(
    "isletim-sistemleri-ve-linux",
    "Kısa iş ne kadar bekler?",
    "Tek işlemci üç işe sırayla birer zaman birimi veriyor. C’nin ilk kez çalıştığı aralığı bul. Son işin bittiği ana kadar kaç birim geçiyor?",
    [
      [
        "İlk sırayı oku",
        "A üç, B iki, C bir birim çalışacak. Üçü de sıfır anında hazır. A bir birim çalışınca iki birim işi kalır ve kuyruğun sonuna geçer.",
      ],
      [
        "C’nin satırını izle",
        "A ve B’den sonra sıra C’ye gelir. Mor şerit 2 anında başlar, 3 anında biter. C işi tamamlandığı için kuyruğa dönmez.",
      ],
      [
        "Kalan işleri tamamla",
        "Son üç aralıkta sırasıyla A, B ve tekrar A çalışır. İşlemci hiç boş kalmadı ve geçişlere süre ayırmadık. Toplam altı birim geçti.",
      ],
    ],
    (g, t) => {
      const colors = { A: mint, B: amber, C: violet };
      const queue = g.choice ? ["C", "B", "A"] : ["A", "B", "C"];
      const rest = { A: 3, B: 2, C: 1 };
      const clock = 6 * t, done = Math.floor(clock), trace = [];
      for (let i = 0; i < done; i++) {
        const job = queue.shift();
        trace.push(job);
        if (--rest[job]) queue.push(job);
      }
      const active = queue.shift();
      if (active) trace.push(active);
      caption(g, 157, 42, "İşlemci", paper, 23);
      chip(g, 83, 58, 148, 52, active || "Bitti", colors[active] || paper);
      caption(g, 525, 42, "Bekleyenler  ·  kalan süre", paper, 22);
      if (queue.length) {
        arrow(g, 373, 84, 256, 84, colors[queue[0]]);
        queue.forEach((job, i) => card(g, 390 + i * 151, 58, 120, 52, job + "  ·  " + rest[job], colors[job]));
      } else caption(g, 525, 92, "Kuyruk boş", faint, 22);
      const x = i => 131 + 98 * i;
      const y = job => 151 + "ABC".indexOf(job) * 49;
      for (const job of "ABC") {
        caption(g, 85, y(job) + 26, job, colors[job], 26);
        g.line(x(0), y(job) + 18, x(6), y(job) + 18, edge, 2);
      }
      for (let i = 0; i <= 6; i++) {
        g.line(x(i), 140, x(i), 296, edge, 1);
        caption(g, x(i), 321, i, paper, 21);
      }
      trace.forEach((job, i) => {
        const w = 98 * Math.min(1, clock - i);
        if (w > 0) g.rect(x(i), y(job), w, 36, colors[job]);
        if (w > 57) caption(g, x(i) + 49, y(job) + 26, job, ink, 23);
      });
      const wait = g.choice ? 0 : Math.min(2, clock);
      if (wait) {
        g.line(x(0), y("C") + 18, x(wait), y("C") + 18, violet, 4);
        if (wait >= 1.5) caption(g, x(wait / 2), y("C") + 10, "bekledi", violet, 19);
      }
      g.line(x(clock), 136, x(clock), 296, paper, 2);
      gem(g, x(clock), 136, 7, paper);
      caption(g, 400, 367, "C’nin beklediği süre   " + Math.floor(wait) + "     ·     Geçen süre   " + done + " / 6", paper, 23);
    },
    {
      label: "Hazır kuyruğunun ilk sırası",
      options: ["A · B · C", "C · B · A"],
      results: [
        "A, B, C, A, B, A sırasıyla çalıştı. C iki birim bekleyip 3 anında, son iş ise 6 anında bitti.",
        "Sıra C, B, A, B, A, A oldu. C beklemeden çalışıp 1 anında bitti. A son iki birimi arka arkaya kullandı. Bütün işler yine 6 anında tamamlandı.",
      ],
      captions: [
        [],
        [
          "C ilk sırada. İhtiyacı olan tek birimi hemen alır. B ve A kendi sıralarını bekler.",
          "C artık kuyrukta yok. B’nin ilk birimi bittiğinde A çalışmaya başlar. B, son birimi için yeniden sıraya girer.",
          "B ikinci kez çalışıp 4 anında biter. A tek başına kalır ve kalan iki birimini kullanır. İlk sırayı değiştirsek de toplam iş miktarı aynı.",
        ],
      ],
    },
  );
  add(
    "internet-ve-ag-teknolojileri",
    "KALEM’in son harfi önce gelirse",
    "Üç kart aynı alıcıya gidiyor. Varış satırına her kartı geldiği anda ekle. Uygulamaya ise yalnız baştan itibaren eksiksiz okuyabildiğin harfleri ver.",
    [
      [
        "Kartlardaki sayıları oku",
        "İlk kart KA, ikinci kart LE, üçüncü kart M taşıyor. Her sayı, kartın sözcükteki yerini gösteriyor. En kısa sürede hangi kart alıcıya ulaşacak?",
      ],
      [
        "İlk boşluğu bul",
        "LE ikinci yuvaya yerleşti. İlk yuva boş kaldığı sürece alıcı LE’yi saklıyor. KA gelince iki parça birden okunabiliyor.",
      ],
      [
        "İki satırı karşılaştır",
        "Uygulama önce KALE’yi okuyabildi. M gelince sözcük tamamlandı. Solda varışları, sağda teslim edilen metni görüyorsun.",
      ],
    ],
    (g, t) => {
      const word = ["KA", "LE", "M"], colors = [blue, mint, amber];
      const order = g.choice ? [2, 0, 1] : [1, 0, 2];
      const times = [0.34, 0.62, 0.89];
      const received = order.slice(0, times.filter(time => t >= time).length);
      const gap = word.findIndex((_, i) => !received.includes(i));
      const prefix = gap < 0 ? word : word.slice(0, gap);
      caption(g, 108, 40, "Gönderen", paper, 25);
      caption(g, 400, 40, "Üç ayrı yol", faint, 23);
      caption(g, 682, 40, "Alıcı", paper, 25);
      word.forEach((part, i) => {
        const y = 91 + 73 * i, h = (i - 1) * 19;
        const path = [[108, y], [252, y + h], [405, y + h], [544, y], [682, y]];
        const u = phase(t, 0.02 + 0.027 * i, times[order.indexOf(i)]);
        signal(g, path, u, colors[i]);
        for (const [x, yy] of path.slice(1, -1)) {
          dot(g, x, yy, 10, ink, edge);
          dot(g, x, yy, 4, faint);
        }
        rect(g, 620, y - 26, 124, 52, ink, edge);
        caption(g, 682, y + 9, (i + 1) + " · —", faint, 24);
        const [x, yy] = point(path, u);
        card(g, x - 62, yy - 26, 124, 52, null, colors[i]);
        caption(g, x, yy + 9, (i + 1) + " · " + part, colors[i], 27);
        if (received.includes(i) && i < prefix.length) {
          g.line(752, y, 760, y + 8, mint, 4);
          g.line(760, y + 8, 775, y - 11, mint, 4);
        }
      });
      g.line(45, 282, 755, 282, edge, 2);
      caption(g, 210, 318, "Varış sırası", faint, 24);
      caption(g, 590, 318, "Uygulamaya teslim", faint, 24);
      caption(g, 210, 366, received.map(i => word[i]).join("  →  ") || "—", paper, 31);
      caption(g, 590, 366, prefix.join("") || "—", mint, 31);
    },
    {
      label: "En hızlı ağ yolu",
      options: ["Ortadaki yol", "Alttaki yol"],
      results: [
        "LE, KA, M sırasıyla geldi. KA gelir gelmez dört harf teslim edildi. M gelince KALEM tamamlandı.",
        "M, KA, LE sırasıyla geldi. KA ulaşınca iki harf teslim edildi. LE aradaki boşluğu kapatınca bekleyen M de okundu.",
      ],
      captions: [[], [
        null,
        "M son yuvayı dolduruyor. KA ulaştığında ortada hâlâ bir boşluk var. Alıcı o anda uygulamaya kaç harf verebilir?",
        "Uygulama KA’yı aldı. LE geldiğinde M zaten son yuvada bekliyordu. Böylece son üç harf de sırayla okunabildi.",
      ]],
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
    "Çift çembere geri dönecek misin?",
    "Kuralımız çift sayıda 1 içeren dizgileri kabul ediyor. Altın işaretin hangi okları izlediğine bak. Karar vermek için son simgeyi de oku.",
    [
      [
        "Başlangıcı seç",
        "Başta hiç 1 görmedik. Sıfır çift olduğu için işaret Ç’de. İlk 1 bizi T’ye götürüyor.",
      ],
      [
        "Dönüşü izle",
        "İkinci simge 0. T’nin yanındaki ok yine T’ye çıkıyor. Üçüncü simge 1 olduğu için bu kez Ç’ye dönüyoruz.",
      ],
      [
        "Son simgeyi oku",
        "101 okunduğunda Ç’deyiz. Sondaki 1 işareti T’ye geçiriyor. Girdi burada bittiği için makine dizgiyi reddediyor.",
      ],
    ],
    (g, t) => {
      const bits = g.choice ? "1010" : "1011";
      const states = [0];
      for (const bit of bits) states.push((states.at(-1) + Number(bit)) % 2);
      const clock = Math.min(4, t * 4.32);
      const k = Math.min(3, Math.floor(clock)), prev = states[k], next = states[k + 1];
      const u = smooth(phase(clock - k, 0.16, 0.83));
      const read = k + Number(u === 1);
      const centers = [251, 549], colors = [mint, blue];
      for (let j = 0; j < bits.length; j++) {
        const x = 262 + 92 * j;
        card(g, x - 35, 21, 70, 55, null, j < read ? mint : j === k ? amber : edge);
        caption(g, x, 59, bits[j], j === k && read < 4 ? amber : paper, 30);
      }
      for (let j = 0; j < 2; j++) {
        const x = centers[j], sign = j ? -1 : 1;
        const cross = [[x + 46 * sign, 192 - 24 * sign], [400, 192 - 69 * sign],
          [centers[1 - j] - 46 * sign, 192 - 24 * sign]];
        const loop = [[x - 45 * sign, 164], [x - 126 * sign, 130], [x - 161 * sign, 192],
          [x - 126 * sign, 254], [x - 45 * sign, 220]];
        for (const [i, path] of [loop, cross].entries()) {
          const active = j === prev && i === Number(bits[k]);
          const color = active ? amber : faint;
          g.path(path, color, active ? 4 : 2);
          arrow(g, ...path.at(-2), ...path.at(-1), color, 15);
          if (active) gem(g, ...point(path, u), 11, amber);
          caption(g, i ? 400 : x - 112 * sign, i ? 202 - 92 * sign : 202, i, color, 27);
        }
        dot(g, x, 192, 51, states[read] === j ? board : ink, colors[j]);
        if (j === 0) dot(g, x, 192, 44, null, mint);
        caption(g, x, 203, j ? "T" : "Ç", colors[j], 34);
        if (states[read] === j) g.line(x - 18, 221, x + 18, 221, amber, 4);
      }
      const prefix = bits.slice(0, read);
      const n = [...prefix].filter(b => b === "1").length;
      caption(g, 400, 335, "Okunan   " + (prefix || "ε") + "     ·     " + n + " tane 1", paper, 26);
      const result = states[read] ? "Tek" : "Çift";
      caption(g, 400, 376, read < 4 ? result + "   ·   okumaya devam" : result + (states[read] ? "   ·   ret" : "   ·   kabul"), colors[states[read]], 27);
    },
    {
      label: "Girdi dizgisi",
      options: ["1011", "1010"],
      results: [
        "1011’de üç tane 1 var. T tek çemberle gösteriliyor ve son durum T olduğu için karar ret.",
        "1010’da iki tane 1 var. Ç çift çemberle gösteriliyor ve son durum Ç olduğu için karar kabul.",
      ],
      captions: [[], [
        null,
        null,
        "101 okunduğunda Ç’deyiz. Son 0 bizi aynı çembere getiriyor. Girdi bitti ve Ç bir kabul durumu.",
      ]],
    },
  );
  add(
    "hesaplama-teorisi",
    "Bir çizgi daha ekle",
    "Her 1 bir birim sayılıyor. Alt çizgi boş hücre demek. Okuma kafası yalnız çerçevelediği hücreyi görür. İki kuraldan hangisini uygulayacağını bu hücre belirliyor.",
    [
      [
        "İlk hücreyi oku",
        "Burada 111, üç tane çizgiyi temsil ediyor. Kafa en soldaki çizginin üzerinde. Bu hücredeki 1’i koruyup bir sağa gidecek.",
      ],
      [
        "Aynı kuralı yinele",
        "Kafa bir 1 daha görüyor. Her sağa kayışta önündeki çizgilerden biri geride kalıyor. İkinci kuralı ne zaman kullanacak?",
      ],
      [
        "İlk boşluğu doldur",
        "Üç sağa geçişin ardından kafa boş hücreye ulaşır. Son kural oraya bir 1 yazar ve kafayı yerinde tutarak makineyi durdurur.",
      ],
    ],
    (g, t) => {
      const n = g.choice ? 5 : 3;
      const k = n * phase(t, 0.04, 0.76);
      const i = Math.floor(k), shift = smooth(phase(k - i, 0.42, 0.96));
      const x = j => 400 + (j - n / 2) * 86;
      const head = x(i + shift), done = t >= 0.91;
      const color = done ? mint : amber;
      caption(g, 400, 50, done ? "Durdu   ·   " + (n + 1) + " çizgi" : "Geçilen çizgi   " + i + " / " + n, paper, 29);
      for (let j = -1; j <= n + 1; j++) {
        const mark = j >= 0 && j < n, added = j === n && done;
        const col = added ? mint : mark ? blue : faint;
        rect(g, x(j) - 39, 110, 78, 78, added || mark ? board : ink, col);
        caption(g, x(j), 162, mark || added ? "1" : "_", col, 37);
        if (mark && j < i) g.line(x(j) - 19, 204, x(j) + 19, 204, mint, 5);
      }
      g.rect(head - 42, 105, 84, 88, null, color, 5);
      polygon(g, [[head - 14, 76], [head + 14, 76], [head, 95]], color, color);
      const lines = ["1 oku    →    1 bırak    →    sağa geç", "_ oku    →    1 yaz       →    dur"];
      lines.forEach((line, j) => {
        const active = j === Number(i === n), y = 241 + j * 67;
        rect(g, 134, y, 532, 55, active ? board : ink, active ? color : edge);
        if (active) gem(g, 109, y + 27, 10, color);
        caption(g, 400, y + 37, line, active ? color : faint, 26);
      });
    },
    {
      label: "Şeritteki başlangıç sayısı",
      options: ["Üç işaret", "Beş işaret"],
      results: [
        "Kafa üç kez sağa kaydı. Dördüncü adımda boş hücreye 1 yazdı ve durdu. Şeritte 1111 kaldı.",
        "Kafa beş kez sağa kaydı. Altıncı adımda boş hücreye 1 yazdı ve durdu. Şeritte 111111 kaldı.",
      ],
      captions: [[], [
        "Başta beş çizgi var. Kafa en soldaki çizgiyi görüyor. Yine ilk kuralla başlayacak.",
        "Beş çizgiyi geçmek için ilk kuralı beş kez kullanacak. Her seferinde okuduğu çizgiyi yerinde bırakıyor.",
        "Kafa beş kez sağa geçtikten sonra ilk boşluğu görüyor. Bu kez altıncı hücreye bir 1 yazarak duruyor.",
      ]],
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
    "Arşive hangi program döndü?",
    "Açılış, konser, söyleşi. Her belge için soldaki onay kaydıyla sağdaki kopyayı karşılaştır.",
    [
      ["Onay kaydını aç", "Onaylanan programda konser 19.00’da başlıyor. Her kartın altındaki renkli çentikler içerik özetini simgeliyor."],
      ["Kopyayı ayrı bir alana al", "Dosyalar geri gelirken adlarını ve içindeki bilgiyi ayrı ayrı okuyabilirsin. B adlı iki kopyanın da aynı saati vermesi gerekir mi?"],
      ["Sonuçları say", "B’nin saati onaylı kayıttakiyle aynı. Her satırdaki eşitlik işareti bir karşılaştırma sonucu. Yine de programın kullanılabildiğini ayrıca sınamak gerekir."],
    ],
    (g, t) => {
      const labels = ["Açılış", "19.00", "Söyleşi"];
      const marks = [29, 42, 37]; // Temsili işaretler. Gerçek özet hesabı yapılmıyor.
      let restored = 0, matched = 0;
      function file(x, y, i, previous, tint) {
        card(g, x, y, 202, 76, null, tint);
        rect(g, x+12, y+14, 42, 46, ink, tint);
        caption(g, x+33, y+46, "ABC"[i], tint, 25);
        caption(g, x+124, y+33, previous ? "18.00" : labels[i], paper, 23);
        const bits = previous ? 21 : marks[i];
        for (let j=0; j<6; j++) {
          const height = (bits >> j) & 1 ? 15 : 7;
          rect(g, x+72+j*18, y+61-height, 11, height, tint, tint);
        }
      }
      caption(g, 137, 35, "Onay kaydı", blue, 24);
      caption(g, 409, 35, "Geri yükleme", paper, 23);
      caption(g, 648, 35, "Kopya", mint, 24);
      labels.forEach((name, i) => {
        const y = 56 + i*97, offset = i*0.17;
        const moving = phase(t, 0.05 + offset, 0.35 + offset);
        const checking = phase(t, 0.40 + offset, 0.63 + offset);
        const different = i === 1 && g.choice === 1;
        const tint = checking < 1 ? amber : different ? coral : mint;
        file(36,y,i,false,blue);
        if (moving === 1) {
          restored++;
          file(547,y,i,different,tint);
          if (checking === 1 && !different) matched++;
        } else {
          rect(g,547,y,202,76,ink,edge);
          caption(g,648,y+45,"Bekliyor",faint,21);
        }
        const line = [[255,y+38],[530,y+38]];
        if (moving < 1) {
          g.path(line,edge,3);
          const x = lerp(266,509,smooth(moving));
          rect(g,x-12,y+21,24,34,board,amber);
          for (let k=0;k<3;k++) g.line(x-6,y+30+7*k,x+6,y+30+7*k,amber,2);
        } else {
          signal(g,line,checking,tint);
          if (checking === 1) {
            dot(g,392,y+38,26,ink,tint);
            caption(g,392,y+48,different ? "≠" : "=",tint,31);
          }
        }
      });
      caption(g,195,380,"Geri gelen   " + restored + " / 3",paper,23);
      caption(g,598,380,"Eşleşen   " + matched + " / 3",mint,23);
    },
    {
      label: "Geri yüklenen B belgesi",
      options: ["Arşivle aynı içerik", "İçeriği farklı kopya"],
      results: [
        "Üç belgenin içeriği de bağımsız doğrulama kaydıyla eşleşir. Üç eşitlik işareti görünür.",
        "B dosyası geri gelir ama içeriği kayıtla uyuşmaz. A ve C doğrulanır. Ortadaki uyarı, dosyanın varlığının tek başına yeterli olmadığını gösterir.",
      ],
      captions: [
        [],
        [
          null,
          "Üç dosya da boş alana geri gelir. Ortadaki belgenin adı yine B. Ancak 19.00 yerine 18.00 yazıyor. İki şeridi karşılaştır.",
          "Bağımsız kayda göre A ve C eşleşir. B için görülen eşitsizlik, geri yüklenen kopyanın doğrulamadan geçmediğini gösterir.",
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
        if (split > 0.75) caption(g, i ? 190 : 184, y + (i ? 47 : -21), (sign < 0 ? "−" : "+") + "1/√2", col, 21);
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
      // Okların bileşkesini önce çiz, sonra olasılığa geç.
      if (t > 0.60) {
        for (const [i, y] of rows.entries()) {
          const sign = (i ? -1 : 1) * low;
          const x = 520 + sign * 84 * add;
          if (x > 437) g.line(436, y, x, y, amber, 4);
          dot(g, x, y, 5, amber);
          if (add === 1 && !reveal) caption(g, x, y+61, sign > 0 ? "1" : "0", amber, 21);
        }
      }
      // Küçük kadranda alt kolun evresi. İşaret değişimi, yarım dönüşe karşılık geliyor.
      if (split === 1) {
        const angle = (z ? flip : 0) * Math.PI;
        dot(g, 125, 347, 25, ink, faint);
        arrow(g, 125, 347, 125+21*Math.cos(angle), 347-21*Math.sin(angle), low > 0 ? mint : coral);
        caption(g, 218, 357, Math.round(angle*180/Math.PI)+"°", paper, 21);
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
