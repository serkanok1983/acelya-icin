/* İki icranın bu atlas için bestelenmiş nota, süre ve gürlük değerleri. */
(() => {
  const scores = {
    "ezgisel-cevrim": {
      options: ["Yukarı yürüyüş", "Aşağı çevrim"],
      results: [
        "Tuşlar re, mi, sol sırasıyla yukarı ilerliyor. İlk aralık iki, ikinci aralık üç yarım ses.",
        "Tuşlar re, do, la sırasıyla aşağı ilerliyor. İlk aralık yine iki, ikincisi üç yarım ses. Başlangıç aynı kalırken adımların yönü tersine dönüyor.",
      ],
      performances: [
        [
          [0.0, 62, 0.32, 0.7],
          [0.4, 64, 0.32, 0.7],
          [0.8, 67, 0.32, 0.7],
        ],
        [
          [0.0, 62, 0.32, 0.7],
          [0.4, 60, 0.32, 0.7],
          [0.8, 57, 0.32, 0.7],
        ],
      ],
    },
    "gurlesme-ve-dinamik-yay": {
      options: ["Gürleşen çizgi", "Sönen çizgi"],
      results: [
        "Aynı mi tuşunun üstündeki halka dört basış boyunca genişliyor. En güçlü basış sonda.",
        "Halka ilk mi’de en geniş, son mi’de en küçük. Vuruşların başlangıçları ve perdeleri aynı kalıyor.",
      ],
      performances: [
        [
          [0.0, 64, 0.32, 0.24],
          [0.4, 64, 0.32, 0.43],
          [0.8, 64, 0.32, 0.69],
          [1.2, 64, 0.32, 1],
        ],
        [
          [0.0, 64, 0.32, 1],
          [0.4, 64, 0.32, 0.69],
          [0.8, 64, 0.32, 0.43],
          [1.2, 64, 0.32, 0.24],
        ],
      ],
    },
    "icrada-vurgu-ve-aksan": {
      options: ["İlk sese vurgu", "Üçüncü sese vurgu"],
      results: [
        "En geniş halka ilk do basışında açılıyor. Dört basışın başlangıç aralıkları eşit.",
        "En geniş halka üçüncü do basışına kayıyor. Aynı tuşa aynı aralıklarla basılırken vurgunun yeri değişiyor.",
      ],
      performances: [
        [
          [0.0, 60, 0.28, 1],
          [0.4, 60, 0.28, 0.35],
          [0.8, 60, 0.28, 0.35],
          [1.2, 60, 0.28, 0.35],
        ],
        [
          [0.0, 60, 0.28, 0.35],
          [0.4, 60, 0.28, 0.35],
          [0.8, 60, 0.28, 1],
          [1.2, 60, 0.28, 0.35],
        ],
      ],
    },
    "kanonda-giris-araligi": {
      options: ["Bir vuruş sonra", "İki vuruş sonra"],
      results: [
        "Üst do, alttaki re ile birlikte başlıyor. İki ses ikinci ve üçüncü vuruşlarda üst üste geliyor.",
        "Üst do, alttaki mi ile birlikte başlıyor. İki ses yalnız üçüncü vuruşta üst üste geliyor.",
      ],
      performances: [
        [
          [0.0, 60, 0.4, 0.6],
          [0.4, 62, 0.4, 0.6],
          [0.8, 64, 0.4, 0.6],
          [0.4, 72, 0.4, 0.6],
          [0.8, 74, 0.4, 0.6],
          [1.2, 76, 0.4, 0.6],
        ],
        [
          [0.0, 60, 0.4, 0.6],
          [0.4, 62, 0.4, 0.6],
          [0.8, 64, 0.4, 0.6],
          [0.8, 72, 0.4, 0.6],
          [1.2, 74, 0.4, 0.6],
          [1.6, 76, 0.4, 0.6],
        ],
      ],
    },
    "legato-ve-staccato": {
      options: ["Bağlı icra", "Kesik icra"],
      results: [
        "Her nota 0,4 saniye sürüyor. Zaman şeridinde bir sesin bitişi sonrakinin başlangıcına değiyor.",
        "Her nota 0,16 saniyede bitiyor. Bir sonraki başlangıca kadar 0,24 saniyelik boşluk kalıyor.",
      ],
      performances: [
        [
          [0.0, 60, 0.4, 0.7],
          [0.4, 62, 0.4, 0.7],
          [0.8, 64, 0.4, 0.7],
          [1.2, 65, 0.4, 0.7],
        ],
        [
          [0.0, 60, 0.16, 0.7],
          [0.4, 62, 0.16, 0.7],
          [0.8, 64, 0.16, 0.7],
          [1.2, 65, 0.16, 0.7],
        ],
      ],
    },
    "motifte-geriye-okuma": {
      options: ["İleri sıra", "Geriye okuma"],
      results: [
        "İleri sırada re, fa, mi, la geliyor. Ortadaki iki nota fa’dan mi’ye yarım ses iniyor.",
        "Geriye okumada sıra la, mi, fa, re oluyor. Ortadaki iki nota mi’den fa’ya yarım ses çıkıyor. Dört notanın da yeri tersine döndü.",
      ],
      performances: [
        [
          [0.0, 62, 0.32, 0.7],
          [0.4, 65, 0.32, 0.7],
          [0.8, 64, 0.32, 0.7],
          [1.2, 69, 0.32, 0.7],
        ],
        [
          [0.0, 69, 0.32, 0.7],
          [0.4, 64, 0.32, 0.7],
          [0.8, 65, 0.32, 0.7],
          [1.2, 62, 0.32, 0.7],
        ],
      ],
    },
    "motifte-zamansal-genisleme": {
      options: ["Kısa biçim", "Genişletilmiş biçim"],
      results: [
        "Do ve re 0,25’er, fa 0,5 saniye sürüyor. Üç ses bir saniyeyi dolduruyor.",
        "Do ve re 0,5’er, fa 1 saniye sürüyor. Motif iki saniyeyi doldururken fa yine do’nun iki katı uzunlukta.",
      ],
      performances: [
        [
          [0, 60, 0.25, 0.7],
          [0.25, 62, 0.25, 0.7],
          [0.5, 65, 0.5, 0.7],
        ],
        [
          [0, 60, 0.5, 0.7],
          [0.5, 62, 0.5, 0.7],
          [1.0, 65, 1.0, 0.7],
        ],
      ],
    },
    "ostinato-ve-degisen-ezgi": {
      options: ["Yalnız bas kalıbı", "Bas ve üst ezgi"],
      results: [
        "Pes do ile sol üç kez sırayla aydınlanıyor. Bas çizgisi aynı iki sesi yineliyor.",
        "Pes do–sol kalıbı sürerken üstte do, si ve la sırasıyla beliriyor. Üst ses değişse de alttaki tekrarın aralığı korunuyor.",
      ],
      performances: [
        [
          [0.0, 48, 0.29, 0.55],
          [0.35, 55, 0.29, 0.55],
          [0.7, 48, 0.29, 0.55],
          [1.05, 55, 0.29, 0.55],
          [1.4, 48, 0.29, 0.55],
          [1.75, 55, 0.29, 0.55],
        ],
        [
          [0.0, 48, 0.29, 0.55],
          [0.35, 55, 0.29, 0.55],
          [0.7, 48, 0.29, 0.55],
          [1.05, 55, 0.29, 0.55],
          [1.4, 48, 0.29, 0.55],
          [1.75, 55, 0.29, 0.55],
          [0.0, 72, 0.54, 0.72],
          [0.7, 71, 0.54, 0.72],
          [1.4, 69, 0.54, 0.72],
        ],
      ],
    },
    "pedal-sesi-ve-armoni": {
      options: ["Tek pes do", "Hareketli bas"],
      results: [
        "Pes do üç akor boyunca 1,2 saniye tutuluyor. Üstteki ses çifti değiştiğinde klavyenin altındaki aynı tuş hâlâ etkin.",
        "Üstte aynı çiftler ilerlerken alttaki tuş her akorda değişiyor. Pes çizgi do, re, mi sırasını izliyor.",
      ],
      performances: [
        [
          [0.0, 60, 0.4, 0.45],
          [0.4, 62, 0.4, 0.45],
          [0.8, 64, 0.4, 0.45],
          [0.0, 64, 0.4, 0.4],
          [0.4, 65, 0.4, 0.4],
          [0.8, 67, 0.4, 0.4],
          [0, 48, 1.2, 0.65],
        ],
        [
          [0.0, 60, 0.4, 0.45],
          [0.4, 62, 0.4, 0.45],
          [0.8, 64, 0.4, 0.45],
          [0.0, 64, 0.4, 0.4],
          [0.4, 65, 0.4, 0.4],
          [0.8, 67, 0.4, 0.4],
          [0.0, 48, 0.4, 0.65],
          [0.4, 50, 0.4, 0.65],
          [0.8, 52, 0.4, 0.65],
        ],
      ],
    },
    "sus-isareti-ve-fraz": {
      options: ["Sonda sus", "Mi öncesinde sus"],
      results: [
        "Do, re ve mi ilk üç vuruşu dolduruyor. Dördüncü vuruşta hiçbir tuş yanmıyor.",
        "Do ve re’den sonra üçüncü vuruş boş kalıyor. Mi dördüncü vuruşta başlayınca sessizlik son sesin önüne geçmiş oluyor.",
      ],
      performances: [
        [
          [0, 60, 0.35, 0.7],
          [0.4, 62, 0.35, 0.7],
          [0.8, 64, 0.35, 0.7],
        ],
        [
          [0, 60, 0.35, 0.7],
          [0.4, 62, 0.35, 0.7],
          [1.2, 64, 0.35, 0.7],
        ],
      ],
    },
  };
  const notes = [
    [
      "ezgisel-cevrim",
      "Re sesinde ayna",
      "İlk adımı tanı",
      "Re'den mi'ye iki yarım ses yukarı çıkılır.",
      "Yönü tersine çevir",
      "Çevrimde re'den do'ya iki yarım ses aşağı inilir. Başlangıç perdesi sabit kalır.",
      "Son aralığı izle",
      "İkinci adımda mi’den sol sesine üç yarım ses çıkılır. Çevrimde do’dan la’ya üç yarım ses inilir. İki aralık aynı büyüklükte.",
    ],
    [
      "gurlesme-ve-dinamik-yay",
      "Aynı mi sesinin dört zarfı",
      "İlk halkayı ölç",
      "İlk icrada aynı perdedeki dört vuruş giderek daha büyük bir halka açar.",
      "Yayı tersine çevir",
      "İkinci icrada en güçlü mi başta gelir. Başlangıç araları ve süreler korunur.",
      "Perdeyi ayır",
      "Her seferinde aynı tuşa basıldığı için perde sabit kalır. Halkanın büyüklüğü sesin gürlüğünü gösterir.",
    ],
    [
      "pedal-sesi-ve-armoni",
      "Yerinde kalan pes do",
      "Pes teli izle",
      "Pedallı icrada alttaki do 1,2 saniye sürer.",
      "Üst çiftleri ayır",
      "Üstte do–mi, re–fa ve mi–sol çiftleri sırayla duyulur. Alttaki uzun şerit, pes do sesinin bu üç çift boyunca sürdüğünü gösterir.",
      "Alttaki sesi değiştir",
      "Öteki icrada pes ses de do–re–mi diye ilerler. Üst çiftlerin zamanlarını karşılaştır.",
    ],
    [
      "sus-isareti-ve-fraz",
      "Boş kalan vuruş",
      "Dört göz kur",
      "Gözler eşit aralıklarla ilerler. Bir göz boşken sonraki gözün yeri değişmez.",
      "Sessizliği taşı",
      "Sus üçüncü göze gelince mi dördüncü göze geçer. Klavyede üçüncü vuruş karanlık kalır.",
      "Cümleyi tart",
      "İki icranın notaları aynı sıradadır. Sessizliğin mi'den önce veya sonra gelmesi cümleyi değiştirir.",
    ],
    [
      "motifte-geriye-okuma",
      "İki orta nota ne söylüyor?",
      "Dört sesi sırala",
      "Üst satır çellistin notları, alt satır icra sırası. Her nota aynı sütuna mı indi? Re’den sonraki tuşa dikkat et.",
      "İkinci ve üçüncü vuruş",
      "Önce fa, ardından mi geliyor. Bu iki tuş komşu. Klavyede fa’dan mi’ye geçince ses yarım ses pesleşiyor.",
      "Sırayı denetle",
      "Üstteki her notayı alt satırda kendi sütununda buldun. Geriye okuma koşuluna geçince ortadaki iki çizginin ne yapmasını beklersin?",
    ],
  ];
  const leads = [
    "Re perdesinden çıkan iki çizgi birer ayna görüntüsü oluşturuyor. Notalar değişirken hangi uzaklıklar korunuyor?",
    "Dört mi notasını dinle. Klavyede basılan tuş ile tuşun üzerinde açılan halkayı karşılaştır.",
    "Üstteki ses çiftleri değişirken en alttaki teli izle. Pes ses yerinde kalınca ne duyuluyor?",
    "Dört vuruşluk bir cümlede bir vuruş sessiz geçiyor. Hangi vuruşta hiçbir tuşun yanmadığına bak.",
    "Üstteki dört notayı soldan sağa oku. Altta her vuruşta bir nota yerini bulacak. Sadece iki uç yer değiştirseydi ortadaki çizgiler nasıl görünürdü?",
  ];
  const scenes = {};
  const name = ["Do", "Do♯", "Re", "Re♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];
  const teal = "#83dec9",
    gold = "#f5bc74",
    blue = "#93c5e5",
    dim = "#526a75",
    light = "#e8dfc6";
  function note(g, x, y, r, color) {
    g.circle(x, y, r, color);
    g.line(x + r - 1, y, x + r - 1, y - 29, color, 3);
  }
  function notation(g, slug, list, time, limit, sc) {
    const cx = (s) => 91 + (610 * s) / limit;
    const ready = (a) => time >= a;
    const word = (x, y, s, color = light, size = 17) => g.text(x, y, s, size, color, "center");
    const cursor = () => {
      g.line(cx(time), 68, cx(time), 217, gold, 2);
      g.path(
        [
          [cx(time) - 5, 64],
          [cx(time) + 5, 64],
          [cx(time), 72],
        ],
        null,
        0,
        gold,
        true,
      );
    };
    if (slug === "gurlesme-ve-dinamik-yay") {
      g.line(86, 152, 716, 152, dim, 1.5);
      for (const [at, , d, v] of list) {
        let top = [],
          bottom = [];
        for (let j = 0; j <= 24; j++) {
          let p = j / 24,
            x = cx(at + p * d),
            h = v * 69 * Math.sin((Math.min(1, p * 5) * Math.PI) / 2) * Math.exp(-2.6 * p);
          top.push([x, 152 - h]);
          bottom.unshift([x, 152 + h]);
        }
        g.path([...top, ...bottom], ready(at) ? gold : dim, 2, ready(at) ? "#507e79" : "#283f49", true);
      }
      cursor();
    } else if (slug === "ezgisel-cevrim") {
      const pos = (n, i) => [185 + i * 216, 151 - (n - 62) * 13];
      g.line(96, 151, 707, 151, dim, 2);
      word(105, 136, "Re", light, 18);
      for (const [k, performance] of sc.performances.entries()) {
        let pts = performance.map((n, i) => pos(n[1], i));
        g.path(pts, k === g.choice ? teal : dim, k === g.choice ? 4 : 1.5);
        pts.forEach(([x, y], i) =>
          g.circle(x, y, k === g.choice ? 10 : 5, k === g.choice && ready(performance[i][0]) ? gold : dim),
        );
      }
    } else if (slug === "pedal-sesi-ve-armoni") {
      const voices = [
        list.filter((n) => n[1] < 60),
        list.filter((n) => n[1] >= 60).slice(0, 3),
        list.filter((n) => n[1] >= 60).slice(3),
      ];
      for (let k = 0; k < 3; k++) {
        let base = 205 - k * 55;
        for (const [at, n, d] of voices[k]) {
          let start = cx(at),
            end = cx(at + d),
            pts = [],
            active = time >= at && time < at + d;
          for (let i = 0; i <= 70; i++) {
            let v = i / 70;
            let amp = active ? 5 * (1 - (time - at) / d) + 2 : 0;
            pts.push([
              start + (end - start) * v,
              base + Math.sin(v * Math.PI * 6 - time * 20) * Math.sin(v * Math.PI) * amp,
            ]);
          }
          g.path(pts, k === 0 ? gold : teal, k === 0 ? 4 : 2);
          word((start + end) / 2, base - 9, name[n % 12], k === 0 ? gold : light);
        }
      }
      cursor();
    } else if (slug === "sus-isareti-ve-fraz") {
      for (let k = 0; k < 4; k++) {
        let x = 116 + k * 151,
          ev = list.find((n) => Math.abs(n[0] - 0.4 * k) < 0.01),
          current = time >= k * 0.4 && time < (k + 1) * 0.4;
        g.rect(x, 98, 117, 101, current ? "#39565d" : null, current ? gold : dim, current ? 3 : 1.5);
        if (ev) {
          note(g, x + 52, 153, 12, ready(ev[0]) ? teal : dim);
          word(x + 58, 185, name[ev[1] % 12]);
        } else {
          g.path(
            [
              [x + 51, 123],
              [x + 63, 134],
              [x + 51, 149],
              [x + 66, 157],
            ],
            gold,
            4,
          );
          word(x + 58, 187, "Sus");
        }
      }
    } else {
      // İki satır da soldan sağa okunur. İzler notanın hangi vuruşa taşındığını gösterir.
      const col = i => 191 + i * 164;
      const source = sc.performances[0];
      const colors = [blue, gold, teal, "#f39b98"];
      word(82, 81, "Defter", light, 22);
      word(82, 208, "İcra", light, 22);
      const beat = time / .4;
      const now = Math.floor(beat);
      for (let i = 0; i < 4; i++) {
        const from = g.choice ? 3 - i : i;
        const x = col(from), dest = col(i), color = colors[from];
        const u = g.phase(beat - i, 0, .87);
        const point = v => [x + (dest - x) * v * v * (3 - 2 * v), 101 + 72 * v];
        if (u) {
          const pts = Array.from({ length: 43 }, (_, j) => point(u * j / 42));
          g.path(pts, "#102631", 9);
          g.path(pts, color, i === now ? 5 : 3);
          if (u < 1) {
            g.circle(...point(u), 12, color + "40");
            g.circle(...point(u), 6, light);
          }
        }
        g.circle(x, 75, 26, color);
        word(x, 83, name[source[from][1] % 12], "#122530", 22);
        if (i === now) g.circle(x, 75, 32, null, light, 2);
        g.circle(dest, 200, 26, u === 1 ? color : "#152e3d", u === 1 ? color : dim, 2);
        word(dest, 208, u === 1 ? name[list[i][1] % 12] : String(i+1), u === 1 ? "#122530" : light, 22);
      }
      const stop = col(0) - 82 + 164 * beat;
      g.line(col(0)-82, 241, col(3)+82, 241, dim, 2);
      g.line(col(0)-82, 241, stop, 241, gold, 4);
      g.circle(stop, 241, 6, light);

    }
  }
  function keyboard(g, list, time) {
    const ctx = g.ctx,
      lo = Math.min(...list.map((n) => n[1]), 60) - 2,
      hi = Math.max(...list.map((n) => n[1]), 67) + 2;
    const white = (n) => ![1, 3, 6, 8, 10].includes(n % 12);
    const whites = [];
    for (let n = lo - 1; n <= hi + 1; n++) if (white(n)) whites.push(n);
    const ww = Math.min(45, 566 / whites.length),
      start = (800 - ww * whites.length) / 2;
    const keyX = (n) => {
      const below = whites.filter((v) => v <= n).length - 1;
      return start + (below + (white(n) ? 0.5 : 1)) * ww;
    };
    const active = list.filter((n) => time >= n[0] && time < n[0] + n[2]);
    function paintKey(n, b) {
      const x = keyX(n),
        k = active.find((a) => a[1] === n),
        w = b ? ww * 0.55 : ww - 1,
        h = b ? 41 : 74,
        base = 267;
      g.rect(
        x - w / 2,
        base,
        w,
        h,
        k ? (k[1] >= 70 ? "#e89a76" : "#6be4cc") : b ? "#203344" : "#eee3c9",
        "#24303b",
        1.2,
      );
      if (k) {
        const u = (time - k[0]) / k[2],
          rad = 4 + 19 * k[3] * Math.sin((0.15 + 0.75 * u) * Math.PI);
        g.circle(x, base - 5, rad, null, "#ffd289", 2);
      }
    }
    for (const n of whites) paintKey(n, false);
    for (let n = whites[0] + 1; n < whites.at(-1); n++) if (!white(n)) paintKey(n, true);
    g.text(
      400,
      376,
      active.length ? active.map((n) => name[n[1] % 12]).join(" + ") : "Sesler arasında",
      19,
      "#e2d6b9",
      "center",
    );
  }
  for (const [index, [slug, title, a, aa, b, bb, c, cc]] of notes.entries()) {
    const sc = scores[slug],
      durations = sc.performances.map((list) => Math.max(...list.map((n) => n[0] + n[2])));
    const limit = Math.max(...durations, slug === "sus-isareti-ve-fraz" || slug === "motifte-geriye-okuma" ? 1.6 : 0);
    scenes[slug] = {
      title,
      lead: leads[index],
      choices: { label: "İcra", options: sc.options, results: sc.results },
      steps: [
        { title: a, text: aa },
        { title: b, text: bb },
        { title: c, text: cc },
      ],
      draw(g, t) {
        const list = sc.performances[g.choice || 0];
        if (slug === "motifte-geriye-okuma") {
          g.text(400, 29, (g.choice ? "Geriye okuma" : "İleri sıra") + "   ·   " +
            Math.min(4, 1 + Math.floor(t * 4)) + ". vuruş", 21, light, "center");
        } else g.text(87, 43, sc.options[g.choice || 0], 23, g.colors.paper);
        const time = Math.min(limit - 0.0001, t * limit);
        notation(g, slug, list, time, limit, sc);
        keyboard(g, list, time);
      },
    };
  }
  scenes["motifte-geriye-okuma"].choices.captions = [
    null,
    [
      "Üst sıranın en sağındaki la, aşağıda en sola gidiyor. İkinci vuruş için gözünü üstteki üçüncü notaya çevir.",
      "Mi, fa’dan önce çalınıyor. Ortadaki iki çizginin kesiştiği yere bak. İkinci ve üçüncü notaların nasıl yer değiştirdiğini görebiliyor musun?",
      "Altta la, mi, fa, re var. Her iki satırda da fa’yı bul. Üstte ikinci, altta üçüncü sırada. İki dizinin ortadaki seslerini aşağıdaki uygulamada ayrı ayrı dinleyebilirsin.",
    ],
  ];
  // Olaylar sahnenin 0–1 zamanını kullanır. Hız değişince perdeler aynı kalır.
  function soundtrack(events) {
    return (rail, read) => {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "listen";
      rail.after(button);
      let context, clock;
      const active = new Set();
      function stop() {
        clock = null;
        for (const tone of active) {
          tone.stop();
          tone.disconnect();
        }
        active.clear();
      }
      function mode(on, failed = false) {
        button.setAttribute("aria-pressed", String(on));
        button.textContent = failed ? "Tekrar dene" : on ? "Sesi kapat" : "Sesi aç";
        button.title = failed ? "Ses başlatılamadı" : "Animasyonun müzik sesi";
        if (!on) stop();
      }
      const enabled = () => button.getAttribute("aria-pressed") === "true";
      function sync() {
        stop();
        const { playing, position, rate, choice, length } = read();
        if (!playing || !enabled()) return;
        if (context.state !== "running") {
          context.resume().then(() => {
            if (context.state === "running" && !clock) sync();
          }).catch(() => mode(false, true));
          return;
        }
        const seconds = length / 1000 / rate;
        const start = context.currentTime - position * seconds;
        clock = () => (context.currentTime - start) / seconds;
        for (const [at, end, hz, volume] of events(choice)) {
          const from = start + Math.max(position, at) * seconds;
          const to = start + end * seconds;
          if (to - from < 0.018) continue;
          const tone = context.createOscillator();
          const amp = context.createGain();
          tone.frequency.value = hz;
          amp.gain.setValueAtTime(0, from);
          amp.gain.linearRampToValueAtTime(volume * 0.095, from + 0.006);
          amp.gain.exponentialRampToValueAtTime(volume * 0.06, to - Math.min(0.06, (to - from) / 2));
          amp.gain.linearRampToValueAtTime(0, to);
          tone.connect(amp).connect(context.destination);
          tone.onended = () => active.delete(tone);
          active.add(tone);
          tone.start(from);
          tone.stop(to);
        }
      }
      mode(false);
      button.addEventListener("click", () => {
        if (enabled()) return mode(false);
        try {
          context ??= new Audio();
          mode(true);
          context.resume().then(sync).catch(() => mode(false, true));
        } catch {
          mode(false, true);
        }
      });
      const mute = () => mode(false);
      document.addEventListener("keydown", e => { if (e.key === "Escape") mute(); });
      document.querySelector("#stopAll")?.addEventListener("click", mute);
      window.addEventListener("acelya-sound-change", e => { if (e.detail.muted) mute(); });
      window.addEventListener("pagehide", mute);
      return { sync, stop, position: () => clock?.() };
    };
  }

  const ink = "#0e1b25";
  const center = (g, x, y, s, size = 22, color = light) => g.text(x, y, s, size, color, "center");
  const beatTime = (t, count) => (Math.min(t * 3, 2.999999) % 1) * count;
  function repeat(events) {
    return [0, 1, 2].flatMap(round => events.map(([at, end, hz, gain]) =>
      [(round + at) / 3, (round + end) / 3, hz, gain]));
  }
  function scoreSound(slug, beats) {
    return soundtrack(choice => repeat(scores[slug].performances[choice].map(([at, midi, d, v]) =>
      [at / (beats * 0.4), (at + d) / (beats * 0.4), 440 * 2 ** ((midi - 69) / 12), v])));
  }
  function pulse(g, x, y, phase, c, r) {
    if (phase < 0 || phase >= 1) return;
    g.ctx.save();
    g.ctx.globalAlpha = 1 - phase;
    g.circle(x, y, r * (1 + phase), null, c, 4);
    g.ctx.restore();
  }
  // Her bölümde aynı örneği iki kez çal. Birim hızda cetvelde geçen
  // bir saniye ile dinleme kartındaki bir saniye bire bir örtüşür.
  function phrase(slug, seconds, draw) {
    const sc = scores[slug];
    return {
      duration: 6000 * seconds,
      sound: soundtrack(choice => repeat([0, 1].flatMap(pass =>
        sc.performances[choice].map(([at, midi, d, v]) => [
          (pass + at / seconds) / 2, (pass + (at + d) / seconds) / 2,
          440 * 2 ** ((midi - 69) / 12), v,
        ])))),
      draw(g, t) {
        const time = t === 1 ? seconds : (t * 6 % 1) * seconds;
        g.rect(0, 0, 800, 400, ink);
        const list = sc.performances[g.choice];
        const playing = list.filter(([at, , d]) => time >= at && time < at + d - 1e-8);
        const sound = playing.map(n => name[n[1] % 12]).join(" + ");
        g.text(40, 40, sc.options[g.choice], 24, light);
        center(g, 400, 40, t === 1 ? "Bitiş" : sound || "Sessizlik", 25, sound ? gold : blue);
        g.text(760, 40, time.toFixed(2).replace(".", ",") + " sn", 23, light, "right");
        draw(g, time, list, sc.performances);
      },
    };
  }

  const touch = "legato-ve-staccato";
  scenes[touch] = {
    title: "Re bitti. Mi ne zaman başlıyor?",
    lead: "Dört sesi parmağınla say. Sesi açarsan her dinleyişte tuşların ne zaman bırakıldığını da duyabilirsin.",
    choices: { label: "İcra", options: scores[touch].options, results: scores[touch].results },
    steps: [
      { title: "Vuruşu tut", text: "Her dik çizgide yeni bir tuş yanar. Do ile re arasına kaç saniye sığıyor? Sonraki iki başlangıcın arasını da ölç." },
      { title: "Re’yi bırak", text: "Re tuşu söndüğünde imleci izle. Mi’ye kadar geçen sürenin ne kadarını ses, ne kadarını sessizlik dolduruyor?" },
      { title: "Arayı ölç", text: "İki icrayı da dene. Re’nin sol ucu sabitken sağ ucunun nereye geldiğini bul. Kısa çalmak vuruşu öne çekti mi?" },
    ],
    ...phrase(touch, 1.6, (g, time, list) => {
      const x = s => 64 + 420 * s;
      list.forEach(([at, n, d], i) => {
        const left = x(at), end = x(at + d), y = 198 - (n - 60) * 22;
        const p = (time - at) / d, down = p >= 0 && p < 1 - 1e-8;
        g.line(left, 72, left, 242, dim, 1.5);
        g.rect(left, y - 16, end - left, 32, "#23484d");
        if (p > 0) g.rect(left, y - 16, (end - left) * Math.min(p, 1), 32, down ? gold : teal);
        center(g, left + 33, y + 8, name[n % 12], 22, p > 0.73 || down && x(time) - left > 52 ? ink : light);
        if (g.choice && i < 3) {
          const next = x(list[i + 1][0]);
          g.line(end, y, next, y, blue, 2);
          for (const a of [end, next]) g.line(a, y - 6, a, y + 6, blue, 2);
          center(g, (end + next) / 2, y - 12, "0,24", 20, blue);
        }
        center(g, left, 267, at.toFixed(1).replace(".", ","), 21);
        const k = 212 + i * 94;
        g.rect(k, 287, 89, 84, "#536670");
        g.rect(k, 287, 89, down ? 84 : 77, down ? gold : light);
        center(g, k + 44, down ? 359 : 352, name[n % 12], 22, ink);
        pulse(g, k + 44, 308, p, gold, 13);
      });
      for (const k of [284, 378]) g.rect(k, 287, 38, 44, ink);
      g.line(736, 72, 736, 242, dim, 1.5);
      center(g, 736, 267, "1,6", 21);
      g.line(x(time), 63, x(time), 241, light, 3);
      g.circle(x(time), 64, 6, gold);
      center(g, 110, 318, "Ses süresi", 21);
      center(g, 110, 352, g.choice ? "0,16 sn" : "0,40 sn", 23, teal);
      center(g, 688, 318, "Boşluk", 21);
      center(g, 688, 352, g.choice ? "0,24 sn" : "0 sn", 23, blue);
    }),
  };

  const bass = "ostinato-ve-degisen-ezgi";
  scenes[bass] = {
    title: "Üç dönüş, tek bas kalıbı",
    lead: "Solda her tur pes do ile başlıyor. Sesi açıp sağdaki üç sütunda do’ya hangi sesin eşlik ettiğini izle.",
    choices: { label: "İcra", options: scores[bass].options, results: scores[bass].results },
    steps: [
      { title: "Dönüşü yakala", text: "İbre yukarıdayken do, aşağıdayken sol başlar. Bir tam dönüşte duyduğun iki sesi parmağınla vur." },
      { title: "Sütunları oku", text: "İkinci sütunda başlayan pes do’ya bak. Bir önceki do ile arasında kaç saniye var? Üst ses açıkken aynı anda hangi nota başlıyor?" },
      { title: "İki sesi ayır", text: "Üst ezgiyi ekleyip üç dönüşü izle. Alt sıradaki altı başlangıçtan hangileri üst sırayla çakışıyor?" },
    ],
    ...phrase(bass, 2.1, (g, time, list) => {
      const p = time / 0.7, a = p * Math.PI * 2;
      const point = (r, angle) => [161 + r * Math.sin(angle), 210 - r * Math.cos(angle)];
      for (let i = 0; i < 3; i++) {
        const r = 86 + i * 11, f = Math.max(0, Math.min(1, p - i));
        g.circle(161, 210, r, null, dim, 2);
        g.path(Array.from({ length: 73 }, (_, j) => point(r, j * f * Math.PI / 36)), teal, 5);
      }
      const tip = point(118, a);
      g.line(161, 210, ...tip, gold, 4);
      g.circle(...tip, 9, gold);
      g.circle(161, 210, 50, "#193744", teal);
      center(g, 161, 217, Math.min(3, 1 + Math.floor(p)) + ". tur", 23);
      center(g, 161, 82, "Do", 23, teal);
      center(g, 161, 352, "Sol", 23, teal);
      const x = s => 320 + 200 * s;
      for (let i = 0; i <= 3; i++) {
        const xx = x(0.7 * i);
        g.line(xx, 83, xx, 308, dim);
        center(g, xx, 339, (0.7 * i).toFixed(1).replace(".", ","), 21);
      }
      if (!g.choice) center(g, 530, 146, "Üst ses yok", 22, blue);
      list.forEach(([at, n, d]) => {
        const top = n >= 69, c = top ? gold : teal;
        const y = top ? 102 + 23 * (72 - n) : n === 48 ? 277 : 221;
        const active = time >= at && time < at + d;
        g.rect(x(at), y - 21, d * 200, 42, active ? c : time < at ? ink : "#263e49", c);
        center(g, x(at + d / 2), y + 8, name[n % 12], 22, active ? ink : c);
      });
      g.line(x(time), 68, x(time), 308, light, 3);
      g.circle(x(time), 69, 6, gold);
      center(g, 530, 380, "Bir tur   ·   0,70 sn", 22, teal);
    }),
  };

  const stretch = "motifte-zamansal-genisleme";
  scenes[stretch] = {
    title: "Fa’ya gelince saat kaç?",
    lead: "İki şerit de do ile başlıyor. Sesi açıp seçtiğin şeridi izle. Fa’yı duyduğun an saati durdurabilir misin?",
    choices: { label: "İcra", options: scores[stretch].options, results: scores[stretch].results },
    steps: [
      { title: "İki parçaya böl", text: "İlk iki sesi bir grup say, fa’yı tek başına bırak. Şeridi tam ortasından katlasan hangi notalar üst üste gelirdi?" },
      { title: "Bir saniyeyi bul", text: "Dikey çizgi bir saniyeye geldiğinde kısa biçim sona eriyor. Genişletilmiş biçimde aynı çizgide hangi nota başlıyor?" },
      { title: "Oranı dinle", text: "İki icrada da her küçük bölmede bir vuruş tut. Fa başladığında vurmayı sürdür. Bu ses kaç bölme boyunca duyuluyor?" },
    ],
    ...phrase(stretch, 2, (g, time, list, rows) => {
      const x = s => 88 + 312 * s;
      const colors = [teal, gold, blue];
      for (let i = 0; i < 3; i++) {
        const [at, , d] = rows[0][i], a = x(at), b = x(at + d), c = x(at * 2), e = x((at + d) * 2);
        g.path([[a, 136], [b, 136], [e, 239], [c, 239]], ink, 2, colors[i] + "36", true);
        const p = Math.max(0, Math.min(1, (time - at * 2) / (2 * d)));
        g.line(a + p * (b - a), 136, c + p * (e - c), 239, colors[i], 3);
      }
      rows.forEach((row, j) => {
        const y = 111 + 153 * j;
        row.forEach(([at, n, d], i) => {
          const c = colors[i], selected = g.choice === j, on = selected && time >= at && time < at + d;
          g.rect(x(at), y - 25, d * 312, 50, selected ? c : "#1c323e", ink, 2);
          if (i === 2) g.line(x(at + d / 2), y - 25, x(at + d / 2), y - 16, ink, 4);
          center(g, x(at + d / 2), y + 8, name[n % 12], 23, selected ? ink : c);
          if (on) g.circle(x(time), y - 35, 8, light);
        });
        if (g.choice === j) g.path([[44, y-11], [60, y], [44, y+11]], gold, 2, gold, true);
      });
      center(g, 575, 121, "1 + 1 + 2  =  4 birim", 24, light);
      for (let i = 0; i <= 8; i++) {
        const xx = x(i / 4);
        g.line(xx, 307, xx, i % 2 ? 314 : 321, dim, 2);
        if (i % 2 === 0) center(g, xx, 350, (i / 4).toFixed(1).replace(".", ","), 21);
      }
      g.line(88, 307, 712, 307, dim);
      g.line(x(time), 67, x(time), 316, light, 3);
      g.circle(x(time), 307, 6, gold);
      center(g, 400, 387, g.choice ? "Bir birim   ·   0,50 sn" : "Bir birim   ·   0,25 sn", 22, teal);
    }),
  };

  const accent = "icrada-vurgu-ve-aksan";
  scenes[accent] = {
    title: "Aynı do, dört ayrı dokunuş",
    lead: "Parmağınla düzenli bir vuruş tut. Sesi açıp çalmaya başladığında en gür do seni hızlandırıyor mu?",
    duration: 12000,
    sound: scoreSound(accent, 4),
    choices: {
      label: "İcra", options: scores[accent].options,
      results: [
        "İlk do en gür ses. Dört sesin izleri aynı genişlikte ve eşit aralıklarla başlıyor. İlk vuruşun daha uzun sürdüğüne dair bir işaret yok.",
        "Üçüncü do öne çıkıyor. İzinin yüksekliği artıyor ama sağ ucu yerinde kalıyor. Dördüncü do yine tam bir vuruş sonra başlıyor.",
      ],
    },
    steps: [
      { title: "Nabzı tut", text: "Her ışıkta masaya bir kez dokun. Ardışık dokunuşlar arasındaki eşit süreyi elinde hisset." },
      { title: "Gürlüğü izle", text: "Aynı tel her defasında aynı perdeyi veriyor. Titreşim en geniş yayı çizdiğinde hangi vuruştasın?" },
      { title: "Süreyi sına", text: "Alttaki izlerin iki ucuna bak. Daha gür ses daha uzun sürüyor mu? İcrayı değiştirip aynı tempoda yeniden dene." },
    ],
    draw(g, t) {
      const beat = beatTime(t, 4);
      const list = scores[accent].performances[g.choice];
      const [at, , d, v] = list[Math.floor(beat)];
      const p = (beat * 0.4 - at) / d;
      const envelope = u => u < 0 || u > 1 ? 0 : Math.min(1, u * 14, (1 - u) * 6) * (1 - 0.4 * u);
      center(g, 400, 37, "Do   ·   " + (1 + Math.floor(beat)) + ". vuruş", 24);
      g.line(65, 118, 735, 118, dim, 2);
      for (let k = 4; k >= 0; k--) {
        const h = 63 * v * envelope(p) * Math.sin(18 * p - k * 0.36);
        const points = Array.from({ length: 81 }, (_, j) => [65 + j * 670 / 80, 118 + h * Math.sin(j * Math.PI / 80)]);
        g.path(points, k ? "#426476" : gold, k ? 1.5 : 4);
      }
      for (const x of [65, 735]) g.circle(x, 118, 8, light);
      for (const [on, , dur, velocity] of list) {
        const j = Math.round(on / 0.4), x = 76 + 175 * j;
        const width = 175 * dur / 0.4;
        const strong = velocity === 1;
        const color = strong ? gold : teal;
        const elapsed = beat - j;
        const revealed = t >= 1 / 3 || elapsed >= 0;
        const top = [], bottom = [];
        for (let i = 0; i <= 60; i++) {
          const u = i / 60, h = 55 * velocity * envelope(u);
          top.push([x + width * u, 255 - h]);
          bottom.unshift([x + width * u, 255 + h]);
        }
        g.line(x, 193, x, 317, dim, 1);
        g.path([...top, ...bottom], revealed ? color : dim, 2, revealed ? (strong ? "#68482b" : "#1d504f") : null, true);
        g.line(x, 318, x + width, 318, revealed ? color : dim, 4);
        const hit = elapsed >= 0 && elapsed < 1 && t < 1;
        pulse(g, x + width / 2, 357, elapsed, color, 19);
        g.circle(x + width / 2, 357, 18, hit ? color : ink, revealed ? color : dim);
        center(g, x + width / 2, 364, j + 1, 21, hit ? ink : light);
      }
      g.line(76 + 175 * beat, 193, 76 + 175 * beat, 324, light, 3);
    },
  };
  const canon = "kanonda-giris-araligi";
  scenes[canon] = {
    title: "Üstteki do kiminle çalıyor?",
    lead: "Bir elinle pes sesin üç notasını say. Öteki elin bir ya da iki vuruş bekleyip aynı ezgiye katılsın.",
    duration: 15000,
    sound: scoreSound(canon, 5),
    choices: { label: "İkinci ses", options: scores[canon].options, results: scores[canon].results },
    steps: [
      { title: "İki giriş", text: "Alttaki do ile başla. Üst sıranın ilk notası duyulduğunda altta hangi nota var?" },
      { title: "Birlikte", text: "İki notayı bağlayan dik çizgileri say. Her bağlantı boyunca iki çalgı bir vuruşu paylaşıyor." },
      { title: "Son yankı", text: "Alttaki mi bittiğinde üstte kaç nota kalıyor? Son sütun boşsa bir sonraki tekrara kadar bir vuruş sus." },
    ],
    draw(g, t) {
      const beat = beatTime(t, 5);
      const delay = g.choice + 1;
      const x = j => 100 + 150 * j;
      const y = (j, upper) => (upper ? 140 : 282) - 20 * j;
      for (let j = 0; j < 5; j++) {
        const active = j === Math.floor(beat);
        const both = j >= delay && j < 3;
        if (active) g.rect(x(j) - 70, 55, 140, 260, "#203b48");
        center(g, x(j), 39, (j + 1) + ". vuruş", 20, active ? gold : light);
        if (both && (t >= 1/3 || beat >= j)) {
          const top = y(j - delay, true), bottom = y(j, false);
          g.line(x(j), top, x(j), bottom, gold, 4);
          g.circle(x(j), (top + bottom) / 2, 6, gold);
        }
        if (!g.choice && j === 4) center(g, x(j), 193, "Sus", 23, blue);
      }
      for (const upper of [false, true]) {
        const offset = upper ? delay : 0, color = upper ? gold : teal;
        for (let j = 0; j < 3; j++) {
          const a = offset + j, cy = y(j, upper), cx = x(a);
          const age = beat - a;
          const live = age >= 0 && age < 1 && t < 1;
          if (j < 2) g.line(cx + 34, cy, cx + 116, cy - 20, color, 3);
          pulse(g, cx, cy, age, color, 30);
          g.circle(cx, cy, 30, live ? color : ink, color, 3);
          center(g, cx, cy + 8, ["Do", "Re", "Mi"][j], 23, live ? ink : color);
        }
      }
      g.line(25 + beat * 150, 55, 25 + beat * 150, 315, light, 2);
      const count = Math.min(3 - delay, Math.max(0, Math.floor(beat) + 1 - delay));
      center(g, 400, 365, "Birlikte çaldıkları vuruş sayısı    " + count, 24);
    },
  };

  const fifth = choice => choice ? 700 : 1200 * Math.log2(1.5);
  const turn = (x, y, r, f) => [x + r * Math.sin(f * 2 * Math.PI), y - r * Math.cos(f * 2 * Math.PI)];
  scenes["muzik-kurami-ve-akort"] = {
    title: "Do’ya dönerken kaç sent yol aldın?",
    lead: "Bir tur bir oktav. Solda her beşlinin vardığı sesi, sağda eşit düzene göre biriken farkı izle. Sesi açarsan sonda iki perdeyi birlikte duyacaksın.",
    duration: 16000,
    sound: soundtrack(choice => {
      const cents = fifth(choice), notes = [];
      for (let j = 0; j < 12; j++) {
        notes.push([j / 16, (j + 0.82) / 16, 264 * 2 ** ((j * cents % 1200) / 1200), 0.66]);
      }
      for (const delta of [0, (cents - 700) * 12])
        notes.push([0.75, 1, 264 * 2 ** (delta / 1200), 0.46]);
      return notes;
    }),
    steps: [
      { title: "Bir adım", text: "Halkanın tepesinde do var. Beşli kadar yükselince sol notasına varıyorsun. Sağdaki ölçekte ilk adımda kaç sent fark doğdu?" },
      { title: "Farkı biriktir", text: "Her oktavda aynı halkaya dön. Beşlilerin her biri eşit düzenden biraz daha genişse altıncı adımda bu fazlalık kaç katına çıkar?" },
      { title: "İki sesi karşılaştır", text: "On ikinci adımda yedi oktavı çıkar. Bir saniyelik çizgiyi izle. Tepeler arasında sesin şiddeti nasıl değişiyor? Dilersen sesleri birlikte dinle." },
    ],
    choices: {
      label: "Beşli",
      options: ["Saf · 3/2", "Eşit düzen · 700 sent"],
      results: [
        "On iki saf beşli yedi oktavı 23,46 sent aşıyor. Başlangıçtaki 264 Hz ile yaklaşık 267,6 Hz üst üste gelince saniyede yaklaşık 3,6 kez kabarıp sönen bir ses duyuluyor.",
        "On iki beşli tam 8.400 sent ediyor. Yedi oktavı çıkarınca iki ses de 264 Hz. Çizgi düz kalıyor ve vuru duyulmuyor.",
      ],
    },
    draw(g, t) {
      const cents = fifth(g.choice), step = Math.min(12, t * 16);
      const to = j => turn(197, 183, 124, j * cents / 1200);
      const format = n => n.toFixed(2).replace(".", ",");
      const diff = (cents - 700) * Math.floor(step);
      g.circle(197, 183, 124, null, dim, 2);
      for (let k = 0; k < 12; k++) {
        const [x, y] = turn(197, 183, 152, k / 12);
        center(g, x, y + 7, name[k], 19, k === 0 ? gold : light);
        g.circle(...turn(197, 183, 124, k / 12), 5, dim);
      }
      for (let j = 0; j < step; j++) {
        const [x,y] = to(j), [u,v] = to(j + 1), f = Math.min(1, step - j);
        g.line(x, y, x + (u - x) * f, y + (v - y) * f, f === 1 ? teal : gold, 3);
        g.circle(x, y, 5, teal);
        if (f < 1) g.circle(x + (u - x) * f, y + (v - y) * f, 7, gold);
      }
      g.circle(...to(0), 10, null, light, 2);
      g.circle(...to(Math.floor(step)), 6, gold);
      center(g, 197, 382, Math.floor(step) + " / 12 beşli", 23, teal);
      // Yıldızdaki son durağın adını ve hedef notaya uzaklığını eşleştir.
      const current = Math.floor(step);
      g.circle(197, 183, 35, ink, current === 12 ? gold : teal, 2);
      center(g, 197, 191, name[current * 7 % 12], 23, light);
      center(g, 578, 44, "Bir beşli   " + format(cents) + " sent", 23);
      center(g, 578, 108, "Birikmiş fark   " + format(diff) + " sent", 22, gold);
      g.line(416, 147, 741, 147, dim, 3);
      for (let k = 0; k <= 25; k++) {
        const x = 416 + k * 13;
        g.line(x, 147, x, k % 5 ? 155 : 164, dim, 2);
        if (k % 5 === 0) center(g, x, 191, k, 19);
      }
      g.line(416, 147, 416 + diff * 13, 147, gold, 5);
      g.circle(416 + diff * 13, 147, 8, gold);
      const hz = 264 * (2 ** (diff / 1200) - 1);
      if (step < 12) {
        for (let j=0; j<12; j++) {
          const x = 420 + j*29;
          g.line(x, 238, x, 274, dim, 6);
          if (j < step) g.line(x, 274, x, 274 - 36*Math.min(1,step-j), teal, 6);
          if (j < current) g.circle(x, 238, 5, gold);
        }
        center(g, 578, 319, "Her adımda +" + format(cents-700) + " sent", 22, gold);
        center(g, 578, 366, "Başlangıç   264 Hz", 22, teal);
      } else {
        center(g, 578, 242, "Bir saniyede " + format(hz) + " vuru", 21);
        const u = 16 * t - 12;
        const h = x => Math.abs(Math.cos(Math.PI * hz * (u - 1 + x / 320)));
        g.line(418, 331, 738, 331, dim);
        const trace = Array.from({length:161}, (_,i) => [418 + i * 2, 331 - 65 * h(i * 2)]);
        const start = Math.max(0, Math.ceil((1-u)*160));
        for (let i=start; i<=160; i+=2) g.line(trace[i][0], 331, ...trace[i], "#28535a", 3);
        if (start<160) g.path(trace.slice(start), teal, 3);
        g.circle(738, 331 - 65 * h(320), 7, gold);
        center(g, 578, 382, "264 Hz   +   " + format(264 + hz) + " Hz", 22, teal);
      }
    },
  };
  function hits(choice) {
    const n = choice ? 4 : 3;
    return [2, n].map(count => Array.from({ length: count }, (_,j) => 12 * j / count));
  }
  scenes["ritim-olcu-ve-poliritmi"] = {
    title: "İki el tur ortasında buluşur mu?",
    lead: "Sol elinle iç halkadaki tok sesi, sağ elinle dış halkadaki ince sesi izle. Bir turu on iki eşit parçaya ayırdık.",
    duration: 12000,
    sound: soundtrack(choice => repeat(hits(choice).flatMap((row,k) =>
      row.map(j => [j / 12, j / 12 + (k ? 0.027 : 0.054), k ? 700 : 156, k ? 0.6 : 1])))),
    choices: {
      label: "Dış halkada bir tur",
      options: ["Üç vuruş", "Dört vuruş"],
      results: [
        "İç halka 0 ve 6’da, dış halka 0, 4 ve 8’de vuruyor. Ortada tok ses iki ince sesin arasına düşüyor. Ortak vuruş yalnız başlangıçta.",
        "İç halka 0 ve 6’da, dış halka 0, 3, 6 ve 9’da vuruyor. İki elde birden duyulan vuruşlar 0 ve 6. Bir turda iki buluşma var.",
      ],
    },
    steps: [
      { title: "Ellerini ayır", text: "İki elinle aynı anda başla. Tok ses turda iki kez geliyor. Dış halkadaki ince ses kaç kez duyuluyor?" },
      { title: "Yarıya gel", text: "Başlangıcı sıfır say. Altıncı çizgiye geldiğinde iki el de masaya değiyor mu? Sağdaki iki satırı aynı sütunda oku." },
      { title: "Bir turu say", text: "Üç vuruşta dörder, dört vuruşta üçer adım ilerlersin. Hangisinde tam altıya basabilirsin? On ikinci adım yeni turun sıfırıdır." },
    ],
    draw(g, t) {
      const beat = beatTime(t, 12), rows = hits(g.choice);
      const polar = (r, j) => turn(193, 196, r, j / 12);
      const x = j => 407 + j * 30;
      for (let j = 0; j < 12; j++) {
        g.line(...polar(136, j), ...polar(147, j), j % 6 ? dim : light, 2);
        const [a,b] = polar(167, j);
        if (j % 3 === 0) center(g, a, b + 7, j, 20);
        g.line(x(j), 102, x(j), 280, j % 6 ? "#314552" : blue, j % 6 ? 1 : 2);
        if (j % 3 === 0) center(g, x(j), 190, j, 19, light);
      }
      g.line(193, 196, ...polar(153, beat), light, 3);
      const shared = rows[0].filter(j => rows[1].includes(j));
      for (const j of shared) {
        g.line(...polar(75, j), ...polar(125, j), light, 6);
        if (beat >= j || t >= 1 / 3) g.rect(x(j) - 13, 88, 26, 200, null, light, 2);
        if (beat >= j && beat < j + 1) {
          const h = 41 * (beat-j);
          g.line(x(j), 119, x(j), 119 + h, teal, 5);
          g.line(x(j), 258, x(j), 258 - h, gold, 5);
        }
      }
      rows.forEach((row, k) => {
        const r = k ? 125 : 75, c = k ? gold : teal, y = k ? 119 : 258;
        g.circle(193, 196, r, null, c, 3);
        center(g, 578, k ? 54 : 339, (k ? "Sağ el" : "Sol el") + "   ·   " + row.join("   "), 22, c);
        for (const j of row) {
          const lit = beat >= j && beat < j + 0.6;
          pulse(g, ...polar(r, j), beat - j, c, 16);
          g.circle(...polar(r, j), 10, lit ? light : c);
          g.circle(x(j), y, lit ? 12 : 9, lit ? light : c);
        }
      });
      g.line(x(beat), 76, x(beat), 162, light, 2);
      g.line(x(beat), 205, x(beat), 302, light, 2);
      g.circle(193, 196, 37, ink, dim, 2);
      center(g, 193, 205, Math.floor(beat), 28);
      const met = shared.filter(j => j <= beat).length;
      center(g, 578, 379, Math.min(3, Math.floor(t * 3) + 1) + ". tur   ·   " + met + " ortak vuruş", 21, light);
    },
  };
  window.AcelyaScenes.register(scenes);
})();
