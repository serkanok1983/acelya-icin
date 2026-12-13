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
      "icrada-vurgu-ve-aksan",
      "Vurgunun yürüdüğü klavye",
      "İlk do",
      "Eşit aralıklı dört basışın ilkinde tuşun üstündeki halka daha geniştir.",
      "Vurgu yer değiştirir",
      "Diğer icrayı seç. En güçlü atak bu kez üçüncü sesteyken başlangıç çizgileri yerinde kalır.",
      "Süreyi kontrol et",
      "Zaman şeridindeki eşit boylu izler, değişenin süre değil vurgu olduğunu gösterir.",
    ],
    [
      "legato-ve-staccato",
      "Sürenin ucundaki sessizlik",
      "Başlangıcı say",
      "Do, re, mi ve fa iki icrada da aynı vuruşlarda başlar.",
      "Tuş bırakılınca",
      "Kesik icrada ses 0,16 saniyede biter ve bir sonraki başlangıca kadar boşluk kalır.",
      "Şeridi izle",
      "Bağlı icranın bitişi bir sonraki notanın başlangıcına değiyor. Sessizlik ezginin perdelerini değiştirmedi.",
    ],
    [
      "ostinato-ve-degisen-ezgi",
      "Dönen çiftin üstünde üç ses",
      "Alt çifti izle",
      "Pes do ve sol dönüşümlü basıldığında klavyede aynı iki tuş yeniden aydınlanır.",
      "Üst sesi ekle",
      "İkinci icrada yinelenen çiftin üzerinde daha uzun do, si ve la duyulur.",
      "İki zamanı ayır",
      "Alt çizginin dönüş aralığı sürerken üst çizginin kendi cümlesini nasıl kurduğunu izle.",
    ],
    [
      "motifte-zamansal-genisleme",
      "Bir saniyeden iki saniyeye",
      "Kısa motifi izle",
      "İlk do ve re birer çeyrek saniye, fa yarım saniye sürer.",
      "Zamanı genişlet",
      "İkinci icrayı seçince tüm başlangıç araları ve ses süreleri iki katına çıkar.",
      "Oranları koru",
      "Fa yine ilk sesin iki katı uzundur; ezginin toplam süresi artık iki saniyedir.",
    ],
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
      "kanonda-giris-araligi",
      "İki do aynı anda başlamıyor",
      "Öncüyü izle",
      "Pes sesteki do–re–mi dizisi kanonu başlatır.",
      "Girişi kaydır",
      "Üst ses aynı diziyi bir oktav yukarıdan alır. İcra seçiminde gecikme bir ya da iki vuruştur.",
      "Ortak zamanı bul",
      "Geç girişte yalnız bir vuruş boyunca iki ayrı tuş birlikte basılı kalır.",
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
    "Dört tuş basışının iç halkalarını karşılaştır. Vurgu değiştiğinde başlama anları yerinde kalıyor mu?",
    "Nota şeritlerinde bitişten sonraki boşluğu bul. Sonraki tuş aynı anda mı başlıyor?",
    "Alt sesin döngüsünü izle. Üst ezgi eklenince ortak başlangıçları nerede buluyorsun?",
    "İki icrayı ortak zaman cetveline yerleştir. Notanın kendi süresiyle bütün cümlenin süresi arasındaki oranı gör.",
    "Re perdesinden çıkan iki çizgi birer ayna görüntüsü oluşturuyor. Notalar değişirken hangi uzaklıklar korunuyor?",
    "Öncü ve takipçi aynı ezgiyi ayrı zamanlarda söylüyor. İkinci giriş çizgisini kaydır.",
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
    if (slug === "icrada-vurgu-ve-aksan") {
      for (const [at, , d, v] of list) {
        const x = cx(at) + 30;
        const hit = time >= at && time < at + d;
        g.circle(x, 149, 16 + v * 29, null, ready(at) ? gold : dim, 3);
        g.circle(x, 149, 12 + v * 13, hit ? teal : dim);
        g.line(cx(at), 209, cx(at + d), 209, ready(at) ? teal : dim, 5);
      }
      cursor();
    } else if (slug === "gurlesme-ve-dinamik-yay") {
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
    } else if (slug === "legato-ve-staccato") {
      for (const [at, n, d] of list) {
        let x = cx(at),
          y = 196 - (n - 60) * 18;
        g.line(x, y, cx(at + d), y, ready(at) ? teal : dim, 11);
        note(g, x + 4, y, 7, ready(at) ? light : dim);
        g.line(x, 213, x, 222, dim, 2);
      }
      if (!g.choice) {
        const c = g.ctx;
        c.beginPath();
        c.moveTo(95, 142);
        c.quadraticCurveTo(362, 35, 670, 81);
        c.strokeStyle = gold;
        c.lineWidth = 2.5;
        c.stroke();
      }
      cursor();
    } else if (slug === "ostinato-ve-degisen-ezgi") {
      const x = 225,
        y = 148,
        r = 62;
      g.circle(x, y, r, null, dim, 2);
      [
        ["Do", 0],
        ["Sol", 1],
      ].forEach(([s, k]) => {
        let xx = x + (k ? 1 : -1) * r;
        g.circle(xx, y, 11, teal);
        word(xx, y + 38, s);
      });
      let a = Math.PI + (2 * Math.PI * time) / 0.7;
      g.circle(x + r * Math.cos(a), y + r * Math.sin(a), 8, gold);
      g.line(380, 176, 674, 176, dim, 1);
      const upper = list.filter((n) => n[1] >= 69);
      if (upper.length) {
        upper.forEach(([at, n, d]) => {
          let xx = 384 + at * 141,
            yy = 109 + (72 - n) * 25;
          g.line(xx, yy, xx + d * 141, yy, ready(at) ? gold : dim, 6);
          word(xx + 20, yy + 25, name[n % 12]);
        });
      } else word(531, 149, "Üst ses henüz girmedi", dim);
    } else if (slug === "motifte-zamansal-genisleme") {
      for (let k = 0; k < 2; k++) {
        let n = sc.performances[k],
          y = 112 + k * 79;
        for (let i = 0; i < n.length; i++) {
          let [at, pitch, d] = n[i],
            x = cx(at),
            w = (d / limit) * 610;
          g.rect(x, y - 20, w - 3, 40, k === g.choice ? [teal, gold, blue][i] : "#344a55");
          word(x + w / 2, y + 5, name[pitch % 12], k === g.choice ? "#17313d" : light);
        }
        g.line(91, y + 28, cx(n.at(-1)[0] + n.at(-1)[2]), y + 28, dim, 2);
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
    } else if (slug === "kanonda-giris-araligi") {
      for (let k = 0; k < 2; k++) {
        let y = 112 + k * 76;
        let seq = list.filter((n) => (k ? n[1] >= 72 : n[1] < 72));
        for (const [at, n, d] of seq) {
          let x = cx(at);
          g.rect(x, y - 16, cx(at + d) - x - 3, 33, ready(at) ? (k ? gold : teal) : dim);
          word(x + (cx(at + d) - x) / 2, y + 7, name[n % 12], "#112d38", 19);
        }
        g.line(91, y + 27, 704, y + 27, dim, 1);
      }
      cursor();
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
  scenes["muzik-kurami-ve-akort"] = {
    title: "On iki beşlinin kapanmayan halkası",
    lead: "Her saf beşli frekansı üç bölü ikiyle çarpar. Son noktayı başlangıçla karşılaştır.",
    steps: [
      {
        title: "İlk beşliyi atla",
        text: "Halkada bir tur bir oktavdır. Saf beşli, turun yaklaşık yüzde 58,5'ini kaplar.",
      },
      {
        title: "Zinciri sürdür",
        text: "Her adımda aynı oran uygulanır. Fazla oktavlar çıkarılırken uç noktalar aynı halkaya katlanır.",
      },
      {
        title: "Küçük aralığı büyüt",
        text: "On iki saf beşli yedi oktavı yaklaşık 23,46 sent aşar. Eşit aralıklı düzende on iki beşli tam kapanır.",
      },
    ],
    choices: {
      label: "Beşli",
      options: ["Saf · 3/2", "Eşit düzen · 700 sent"],
      results: [
        "On ikinci saf beşlinin ucu başlangıç işaretini biraz geçiyor. Yedi oktava göre kalan fark yaklaşık 23,46 sent.",
        "On iki kez 700 sent ilerlemek tam 8.400 sent, yani yedi oktav eder. Son çizgi halkadaki başlangıç noktasına dönüyor.",
      ],
    },
    draw(g, t) {
      const cents = g.choice ? 700 : 1200 * Math.log2(1.5),
        q = 12 * t,
        to = (i) => {
          const a = ((i * cents) / 1200) * 2 * Math.PI - Math.PI / 2;
          return [400 + 135 * Math.cos(a), 189 + 135 * Math.sin(a)];
        };
      g.circle(400, 189, 135, null, g.colors.muted, 2);
      for (let i = 0; i <= 12; i++) {
        const p = to(i);
        g.circle(...p, 4, "#bddad3");
      }
      for (let i = 0; i < Math.ceil(q); i++) {
        const a = to(i),
          b = to(i + 1),
          u = Math.min(1, q - i);
        g.line(...a, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, g.colors.teal, 2);
      }
      g.circle(...to(0), 7, null, g.colors.gold, 2);
      g.text(400, 368, Math.floor(q) + " beşli tamamlandı", 21, g.colors.paper, "center");
    },
  };
  scenes["ritim-olcu-ve-poliritmi"] = {
    choices: {
      label: "Dış halkanın vuruş sayısı",
      options: ["Üç vuruş", "Dört vuruş"],
      results: [
        "2’ye karşı 3’te ortak vurgu çevrimin yalnız başlangıcındadır.",
        "2’ye karşı 4’te başlangıç ve yarım çevrim ortak vurgudur. İç halkanın her vuruşu dış halkada da işaretlenen bir ana denk gelir.",
      ],
      captions: [
        null,
        [
          "İki halka aynı anda yola çıkar. İç ikiliyi sabit tut, dış halkaya dört vuruş yerleştir.",
          "Çevrimi dört eş aralığa ayır. Dış halka hepsinde, iç halka sıfır ve ikide vurur.",
          "İki işaret başlangıçta ve yarım turda kendi vurgularına aynı anda ulaşır. Çevrim bitince düzen yeniden başlar.",
        ],
      ],
    },
    title: "İki vuruşa karşı kaç vurgu?",
    lead: "İki halka aynı anda başlayıp aynı anda biter. İç halkanın iki vuruşunu dış halkanın vurgularıyla karşılaştır.",
    steps: [
      {
        title: "Ortak başlangıç",
        text: "İki işaret tepe noktasında üst üste gelir. Çevrimin süresini sabit tut.",
      },
      {
        title: "Aralıkları izle",
        text: "Üçlü dizi altı eş parçanın sıfır, iki ve dördünde; ikili dizi sıfır ve üçünde vurur.",
      },
      {
        title: "Yeniden buluş",
        text: "İç ve dış vuruşlar çevrimin başında birleşir. Aynı süreyi paylaşmak aralıklardaki vurguları eşitlemez.",
      },
    ],
    draw(g, t) {
      for (const [n, r, col] of [
        [g.choice ? 4 : 3, 139, g.colors.gold],
        [2, 82, g.colors.teal],
      ]) {
        g.circle(400, 190, r, null, col, 2);
        for (let i = 0; i < n; i++) {
          const a = (i / n) * 2 * Math.PI - Math.PI / 2;
          const delta = (t - i / n + 1) % 1;
          g.circle(400 + r * Math.cos(a), 190 + r * Math.sin(a), 7 + 11 * Math.max(0, 1 - delta * 12), col);
        }
        const a = t * 2 * Math.PI - Math.PI / 2;
        g.circle(400 + r * Math.cos(a), 190 + r * Math.sin(a), 7, g.colors.paper);
      }
      g.text(400, 375, g.choice ? "2 : 4" : "2 : 3", 24, g.colors.paper, "center");
    },
  };
  window.AcelyaScenes.register(scenes);
})();
