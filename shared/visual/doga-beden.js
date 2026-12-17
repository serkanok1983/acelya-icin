/* İnsan bedeninin gözlenebilir fiziksel ve istatistiksel modelleri. */
(() => {
  "use strict";
  const {
    book,
    tau,
    mix,
    phase,
    smooth,
    wave,
    seq,
    fmt,
    sea,
    sun,
    red,
    sky,
    white,
    faint,
    dim,
    deep,
    water,
    stone,
  } = window.DogaCizim;
  const { add, publish } = book();
  add(
    "anatomi-ve-fizyoloji",
    "Soluk alırken hacim nereden gelir?",
    "Akciğerlerin altındaki kırmızı kubbe diyaframı gösteriyor. Bir soluk boyunca kubbenin tepesini izle. En aşağı indiği anda hava hangi yönde hareket ediyor?",
    [
      [
        "Kubbenin yerini bul",
        "Gevşek diyafram göğüs boşluğuna doğru kubbeleşir. Soluk alırken kasılır ve alçalır. Sağdaki çizgi kubbenin tepesinin hareketini kaydediyor.",
      ],
      [
        "Hava akışını izle",
        "Göğüs boşluğu genişleyince akciğerler de genişler. İçlerindeki basınç dışarıdaki hava basıncının biraz altına düşer ve hava içeri girer. Basınçlar eşitlenince akış durur.",
      ],
      [
        "İnişin izini karşılaştır",
        "Sakin soluk verirken diyafram gevşer, akciğerler esneklikleri sayesinde küçülür ve hava dışarı çıkar. Sağdaki izin en alt noktasını diğer denemeyle karşılaştır.",
      ],
    ],
    (p, t) => {
      const descent = (u) => ((1 - Math.cos(tau * u)) / 2) * (p.choice ? 0.35 : 1);
      const k = descent(t);
      const dome = (x) => 310 + 10 * k - (1 - k) * 57 * Math.cos((Math.PI * (x - 365)) / 354);
      // Genişleyen akciğerlerin tabanı diyafram eğrisini izler.
      for (const s of [-1, 1]) {
        const X = (x) => 365 + s * x * (1 + 0.1 * k);
        const outline = seq(41).map((i) => {
          const a = Math.PI * i / 40;
          const x = X(82 + 61 * Math.cos(a) - 14 * Math.sin(a));
          return [x, dome(x) - 12 - (187 + 44 * k) * Math.sin(a)];
        });
        const base = seq(21).map((i) => {
          const x = X(21 + 122 * i / 20);
          return [x, dome(x) - 12];
        });
        p.path([...outline, ...base], sky, 3, water);
        p.line(365, 120, X(72), 163, sky, 11);
        for (const j of [-1, 0, 1]) {
          const x = 72 + 32 * j;
          const y = 205 + k * 35;
          p.line(X(72), 163, X(x), y, sky, 5);
          for (const branch of [-1, 1]) {
            const xx = X(x + branch * 11);
            p.line(X(x), y, xx, y + 24, sky, 3);
            p.dot(xx, y + 24, 5 + 2 * k, sea);
          }
        }
      }
      p.line(365, 43, 365, 120, sky, 20);
      p.line(365, 43, 365, 120, deep, 12);
      p.trace((x) => [x, dome(x)], 188, 542, red, 8);
      p.dot(365, dome(365), 7, white);
      const flow = Math.sin(tau * t) * (p.choice ? 0.35 : 1);
      p.text(123, 137, "Hava akışı", 21, sun);
      p.arrow(123, 206 - 42 * flow, 123, 206 + 42 * flow, sun, 5);
      if (Math.abs(flow) > 0.01)
        for (let i = 0; i < 3; i++) p.dot(365, 49 + ((76 * k + 23 * i) % 69), 4, sun);
      p.text(664, 115, "Kubbenin izi", 20, red);
      p.dash(573, 159, 756, 159, faint);
      p.dash(573, 250, 756, 250, dim);
      const trace = (u) => [573 + 183 * u, 159 + 91 * descent(u)];
      p.trace(trace, 0, t, red, 4);
      p.dot(...trace(t), 6, white);
      p.text(664, 279, "Zaman →", 18, faint);
      p.text(365, 362, t < 0.5 ? "Soluk alma · diyafram alçalır" : "Soluk verme · diyafram yükselir", 21);
    },
    {
      label: "Diyaframın hareket genliği",
      options: ["Geniş hareket", "Sınırlı hareket"],
      results: [
        "Kubbe daha çok alçalınca göğüs kesitinde daha büyük hacim değişimi görülür.",
        "Aynı süre içinde daha az alçalan diyafram, çizimde daha küçük bir genişleme oluşturur.",
      ],
    },
  );
  add(
    "bagisiklik-ve-mikrobiyoloji",
    "Bellekte kalan hücreler",
    "Aynı işareti tanıyan hücreleri izle. Soldaki simgelerle sağda çizilen eğriyi eşleştir. İlk tepeden sonra sarı çerçeveyle hangi grup işaretleniyor?",
    [
      [
        "İlk karşılaşmayı işaretle",
        "Şemadaki simgeler ve zaman aralıkları temsilîdir. İlk karşılaşmayı I işaretiyle gösteriyoruz. Mavi kesikli çizgi ilk tepenin yüksekliğini kaydeder.",
      ],
      [
        "Yanıtın ardından say",
        "Grup önce büyür, ardından küçülür. Sarı çerçeveli üç simge, ilk yanıtın ardından kalan uzun ömürlü bellek hücrelerini temsil eder.",
      ],
      [
        "Son kaydı oku",
        "Aynı işaret tekrar görüldüğünde bellekte kalan hücreler daha hızlı bir ikincil yanıta katkı verir.",
      ],
    ],
    (p, t) => {
      // Aynı özelliğe sahip hücre grubunun seçilmiş anları; gerçek hücre sayısı değildir.
      const stops = [
        [0, 1],
        [0.25, 12],
        [0.51, 3],
        [0.63, 3],
        [0.84, p.choice ? 3 : 29],
        [1, p.choice ? 3 : 22],
      ];
      const size = (u) => {
        let j = stops.findIndex((q) => q[0] >= u);
        if (j < 1) j = 1;
        const A = stops[j - 1],
          B = stops[j];
        return mix(A[1], B[1], phase(u, A[0], B[0]));
      };
      const n = Math.round(size(t)),
        memory = t >= 0.51;
      // Aynı antijen işareti, alıştırmadaki yıldızın karşılığı.
      const star = (x, y, since) => {
        const flash = 1 - phase(since, 0, 0.16);
        if (flash > 0) p.dot(x, y, 16 + 14 * (1 - flash), null, sun, 3 * flash);
        p.path(seq(10).map(i => {
          const a = tau * (i / 10 - 1 / 4), r = (i % 2 ? 6 : 14) + flash * 3;
          return [x + r * Math.cos(a), y + r * Math.sin(a)];
        }), null, 0, sun);
      };
      p.ellipse(237, 170, 133, 102, deep, dim, 3);
      const since = !p.choice && t >= 0.63 ? t - 0.63 : t;
      if (since < 0.22) {
        const radius = 85 * phase(since, 0, 0.22);
        p.ellipse(237, 170, radius * 1.28, radius, "#ffd77a0c", "#ffd77a52", 3);
      }
      for (const i of seq(n)) {
        // İçteki üç simge aynı yerde kalsın. Yeni simgeleri çevrelerine sırala.
        const [start, slots, radius] = i < 3 ? [0, 3, 20] : i < 13 ? [3, 10, 48] : [13, 16, 77];
        const a = tau * (i - start) / slots - Math.PI / 2,
          x = 237 + 1.28 * radius * Math.cos(a),
          y = 171 + radius * Math.sin(a),
          s = (i < 3 ? 12 : 10) * (0.65 + 0.35 * phase(size(t) - i, 0.5, 1.5));
        if (memory && i < 3) p.dot(x, y, s + 4, "#ffd77a44");
        p.dot(x, y, s, water, memory && i < 3 ? sun : sea, memory && i < 3 ? 3.5 : 2.4);
        p.ellipse(x + 2, y - 1, s * 0.52, s * 0.35, sky, null, 0, -0.45);
        for (const q of [0, 2, 4]) {
          const d = a + q;
          p.line(
            x + s * Math.cos(d),
            y + s * Math.sin(d),
            x + (s + 3) * Math.cos(d),
            y + (s + 3) * Math.sin(d),
            sea,
            1.5,
          );
        }
      }
      p.text(237, 297, n + " temsilî hücre işareti", 21, white);
      p.text(237, 39, memory ? "Sarı halka  ·  bellek hücresi" : "İlk yanıt", 21, memory ? sun : white);
      const X = (u) => 428 + 281 * u,
        Y = (v) => 242 - 4.95 * v;
      p.arrow(417, 245, 727, 245, faint, 2);
      p.line(428, 246, 428, 87, dim, 2);
      for (const [v, name] of [
        [0, "I"],
        [0.63, p.choice ? "—" : "II"],
      ]) {
        p.dash(X(v), 90, X(v), 251, dim);
        p.text(X(v) + 4, 272, name, 20, sun);
        if (name !== "—" && t >= v) star(X(v), 67, t - v);
        else p.dot(X(v), 67, 12, null, faint);
      }
      const area = seq(101).map(i => [X(t*i/100), Y(size(t*i/100))]);
      p.path([...area, [X(t),242], [X(0),242]], null, 0, "#6de1d41b");
      if (t >= 0.25) {
        p.text(406, Y(12), "12", 20, sky);
        p.dash(X(0.25), Y(12), X(t), Y(12), sky);
        p.dot(X(0.25), Y(12), 5, sky);
      }
      if (memory) {
        p.box(X(0.51), Y(3), X(t) - X(0.51), 242 - Y(3), "#ffd77a40", null, 0);
        p.line(X(0.51), Y(3), X(t), Y(3), sun, 2);
      }
      p.path(area, sea, 4);
      p.glow(X(t), Y(size(t)), 10, sun);
      p.text(578, 27, "Hücre grubunun izi", 21);
      p.text(591, 297, p.choice ? "I • tek karşılaşma" : "I ve II • karşılaşma anları", 19, faint);
      p.text(
        400,
        349,
        t < 0.51
          ? "İlk karşılaşma ve yanıt"
          : t < 0.64
            ? "İlk yanıtın ardından bellek hücreleri kalır"
            : p.choice
              ? "Bellek grubu sürer"
              : "İkinci karşılaşmada yanıt daha hızlı büyür",
        20,
        sun,
      );
    },
    {
      label: "İkinci gözlem döneminde aynı işaretle karşılaşma",
      options: ["Yeniden karşılaşma var", "Yeniden karşılaşma yok"],
      results: [
        "İkinci karşılaşmada şemadaki hücre grubu yeniden büyür.",
        "Yeni karşılaşma olmayınca ikinci tepe oluşmaz. Bellek hücreleri zaman izinde kalır.",
      ],
      captions: [
        null,
        [
          "İlk karşılaşma iki gözlemde de aynıdır. Sayılar şematik hücre işaretleridir.",
          "Birinci tepeyi izleyen azalmada uzun ömürlü grup kalır.",
          "Yeni karşılaşma olmayınca ikinci tepe oluşmaz. Bellek hücreleri zaman izinde kalır.",
        ],
      ],
    },
  );
  add(
    "biyomekanik-ve-eklem-kaldiraci",
    "Ağırlık aynı. Dirseği döndüren etki neden değişiyor?",
    "Her kareyi ayrı bir duruş gibi düşün. Kırmızı ok 20 N ağırlığı gösteriyor. Dirsekten okun doğrultusuna uzanan sarı çizgiyi izle. Kolun kendi ağırlığını bu kez hesaba katmıyoruz.",
    [
      ["Düşeyi bul", "Yük dirseğin tam üstündeyken ağırlığın doğrultusu dirsekten geçer. Ön kol düşeyden ayrılırken kırmızı okun boyu mu değişiyor, dirseğe uzaklığı mı?"],
      ["Dik uzaklığı ölç", "Ön kol düşeyle 30° açı yaptığında 30 cm’nin yarısı yatay doğrultuya düşer. Kesikli sarı çizginin uzunluğunu cetvelden oku."],
      ["Yataya getir", "Ön kol yataya geldiğinde sarı çizgi, dirsekten ele kadar uzanır. Ağırlığın döndürme etkisini bulmak için cetveldeki santimetreyi metreye çevir."],
    ],
    (p, t) => {
      // İlk yarıda 30° işaretine ulaş. Sağdaki grafik zamanı değil açıyı izler.
      const angle = t <= 0.5 ? 60 * t : 30 + 120 * (t - 0.5);
      const a = angle * Math.PI / 180, r = p.choice ? 15 : 30;
      const x = 137, y = 262, X = x + r * 7 * Math.sin(a), Y = y - r * 7 * Math.cos(a);
      const arm = r * Math.sin(a), moment = 0.2 * arm;
      p.text(44, 36, fmt(angle, 0) + "°", 25, sky);
      // Ön kol, yükün doğrultusu ve moment kolunun kurduğu dik üçgen.
      p.path([[x,y], [X,Y], [X,y]], null, 0, "#ffd77a23");
      if (X - x > 38 && y - Y > 32) {
        p.line(x,y,X,y,sun,3);
        p.path([[X-15,y], [X-15,y-15], [X,y-15]], sun, 2);
      }
      p.arc(x, y, 210, -tau / 4, 0, dim, 2);
      for (let i = 0; i <= 18; i++) {
        const q = i * Math.PI / 36;
        const tick = radius => [x + radius * Math.sin(q), y - radius * Math.cos(q)];
        p.line(...tick(220), ...tick(i % 3 ? 225 : 233), 5*i <= angle ? sky : dim, 2);
      }
      p.dash(x, y, x, 36, faint);
      p.line(50, 113, x, y, stone, 32);
      p.line(50, 113, x, y, faint, 5);
      const Xh = x + 210 * Math.sin(a), Yh = y - 210 * Math.cos(a);
      p.line(x, y, Xh, Yh, water, 31);
      p.line(x, y, Xh, Yh, sky, 13);
      p.dot(Xh, Yh, 14, sky);
      p.arc(x, y, 64, -tau / 4, a - tau / 4, sky, 4);
      p.dot(x, y, 16, deep, white, 3);
      p.dot(x, y, 5, white);
      p.text(61, y, "Dirsek", 22);
      p.dash(X, Y, X, 347, red);
      p.box(X - 16, Y - 13, 32, 26, red, null, 6);
      p.arrow(X, Y, X, Y + 65, red, 5, 13);
      p.text(X + 16, Y + 45, "20 N", 21, red, "left");
      p.dash(x, y, x, 335, faint);
      p.dash(x, 341, X, 341, sun);
      for (let i = 0; i < arm - 1e-6; i += 5) {
        const w = 7 * Math.min(5, arm-i);
        p.box(x + 7*i, 331, w, 10, i % 10 ? "#cc993e" : sun, null, 1);
      }
      p.line(x, 349, x + 210, 349, dim);
      for (let i = 0; i <= 30; i++) p.line(x + i * 7, 349, x + i * 7, 349 + (i % 5 ? 5 : 12), i <= arm + 1e-6 ? sun : faint, 1.6);
      p.dot(X, 341, 5, sun);
      p.text(242, 381, fmt(arm) + " cm", 23, sun);
      p.line(436, 30, 436, 370, dim);
      p.text(615, 39, "Yük momenti  ·  N·m", 23);
      const tx = 494 + angle * 3, ty = 277 - 31 * moment;
      for (const m of [0, 3, 6]) {
        p.text(469, 277 - m * 31, m, 20, faint);
        p.dash(493, 277 - m * 31, 764, 277 - m * 31);
      }
      for (const deg of [0, 30, 60, 90]) {
        p.text(494 + deg * 3, 303, deg + "°", 20, faint);
        p.line(494 + deg * 3, 92, 494 + deg * 3, 277, dim, 1.3);
      }
      p.trace(u => [494 + u * 3, 277 - 6.2 * r * Math.sin(Math.PI * u / 180)], 0, angle, sea, 5);
      if (angle > 0) p.dash(494, ty, tx, ty, sea);
      p.dash(tx, ty, tx, 277, sun);
      p.glow(tx, ty, 12, sea);
      p.text(622, 357, "20 × " + fmt(arm / 100, 3) + " ≈ " + fmt(moment, 2) + " N·m", 22, sea);
    },
    {
      label: "Yükün önkoldaki yeri",
      options: ["Elde", "Dirseğe yarı uzaklıkta"],
      results: [
        "Yükün moment kolu düşeyde sıfır, yatayda 30 cm. Yatay konumda en büyük moment 20 × 0,30 = 6 N·m.",
        "Yük ortadayken sarı çizgi yatay konumda 15 cm’ye ulaşır. En büyük moment 20 × 0,15 = 3 N·m.",
      ],
      captions: [null, [
        "Bu kez yük dirsekle elin tam ortasında. Ön kol düşeyken ağırlığın doğrultusu yine dirsekten geçiyor. Okun yerini, elin ucuyla karıştırma.",
        "Yük, dirsekten kol boyunca 15 cm uzakta. Düşeyden 30° ayrıldığında sarı çizgi bu 15 cm’nin ne kadarını kaplıyor?",
        "Kol yatayken kırmızı ok cetvelin ortasına denk gelir. 20 N ağırlığın momentini hesaplarken yükün bulunduğu noktayı kullan.",
      ]],
    },
  );
  add(
    "epidemiyoloji-ve-klinik-arastirma",
    "Sekize sekiz. Peki şekiller?",
    "On altı kişide bir başlangıç özelliğine bakıyorsun. Sekizinde üçgen, sekizinde daire var. İki gruba kimler düştü? Son iki kişi yerini almadan saymayı dene.",
    [
      ["Tek bir özellik", "Şekiller baştan belli. Henüz hiçbirinin sonucunu bilmiyorsun. Dıştaki boş yerler, her gruba sekiz kişinin düştüğü bu örnekteki yerleri gösteriyor."],
      ["Gelenleri say", "Her turda A ve B’ye birer kişi geliyor. Önce dolu yerleri, sonra her gruptaki üçgenleri say. İki sayım da aynı şeyi mi söylüyor?"],
      ["Son iki işaret", "Yedinci sıradan sonra ortadaki iki şekle bak. Grupların eşit büyüklükte olmasıyla, şekillerin eşit dağılması arasında nasıl bir fark var?"],
    ],
    (p, t) => {
      // Aynı kişilerin iki sabit kaydı. İkinci kayıtta her şekil kendi içinde ikiye ayrılır.
      const groups = p.choice
        ? [[0,4,8,12,3,7,11,15], [2,6,10,14,1,5,9,13]]
        : [[0,1,2,5,6,9,10,14], [3,4,7,8,11,12,13,15]];
      const progress = 8*t, done = Math.floor(progress);
      const origin = id => [328 + 48*(id%4), 126 + 48*Math.floor(id/4)];
      const shape = (x, y, id) => {
        if (id%2) p.dot(x,y,15,sea);
        else p.path([[x,y-17],[x+17,y+13],[x-17,y+13]], null, 0, sun);
      };
      p.box(0,0,800,400,"#0a1e2a",null,0);
      p.text(400,38,p.choice ? "Şekle göre dengele" : "Tek bir kura örneği",22);
      p.text(400,79,"Bekleyen   " + (16-2*done),21,faint);
      for (const id of seq(16)) p.dot(...origin(id),19,deep,dim,1);
      const counts = groups.map(group => group.slice(0,done).filter(id => !(id%2)).length);
      for (const side of [0,1]) {
        const cx = side ? 657 : 143, group = groups[side];
        const dest = i => [cx-81+54*(i%4), 135+62*Math.floor(i/4)];
        const triangles = counts[side];
        p.box(cx-119,91,238,150,deep,dim,14);
        p.text(cx,57,(side ? "B" : "A") + " grubu   ·   " + done + "/8",24);
        for (const i of seq(8)) {
          const [x,y] = dest(i);
          p.dot(x,y,21,"#122330",i===done ? white : dim,1.5);
          if (i < done) shape(x,y,group[i]);
          if (i > done) shape(...origin(group[i]),group[i]);
        }
        for (const j of [0,1]) {
          const x = cx-80 + j*109;
          shape(x,279,j);
          p.text(x+40,279,j ? done-triangles : triangles,29, j ? sea : sun);
        }
        const start = cx-110;
        for (const i of seq(8)) p.box(start+i*28,312,24,11,i<triangles ? sun : i<done ? sea : stone);
      }
      for (const side of [0,1]) {
        if (done === 8) break;
        const id = groups[side][done], [x,y] = origin(id);
        const X = (side ? 576 : 62) + 54*(done%4), Y = 135 + 62*Math.floor(done/4);
        const f = smooth(phase(progress-done,.05,1));
        const point = u => [mix(x,X,u),mix(y,Y,u)+(side ? 1 : -1)*34*Math.sin(Math.PI*u)];
        p.trace(point,0,f,id%2 ? "#377e7b" : "#977f49",3,22);
        p.dot(...point(f),21,"#0a1e2a",white);
        shape(...point(f),id);
      }
      p.text(400,320,done + " / 8 tur",22);
      // Çubuk üçgen sayısı fazla olan gruba uzanır. Her adım bir kişidir.
      const delta = counts[0] - counts[1];
      const tip = 400 - 39*delta;
      p.line(238,357,562,357,dim,4);
      for (let i=-4; i<=4; i++) p.line(400+39*i,350,400+39*i,364,faint,2);
      p.line(400,357,tip,357,sun,6);
      p.dot(tip,357,8,delta ? sun : sea,white,2);
      p.text(400,383, !done ? "Üçgen farkı" : delta ? (delta>0 ? "A’da " : "B’de ") + Math.abs(delta) + " üçgen fazla" : "Üçgen sayıları eşit",20,white);
      p.text(205,357,"A",22,delta>0 ? sun : faint);
      p.text(595,357,"B",22,delta<0 ? sun : faint);
    },
    {
      label: "Katılımcıları gruplara ayır",
      options: ["Bir basit rastgele atama", "Özelliğe göre dengeli atama"],
      results: [
        "Bu kurada A’ya beş üçgen ve üç daire, B’ye üç üçgen ve beş daire düştü. İki grubun büyüklüğü aynı. Üçgenlerin payları ise %62,5 ve %37,5.",
        "Her şekli kendi içinde yarı yarıya paylaştırdın. İki grupta da dört üçgen ve dört daire var. Dengeyi yalnız izlediğin özellik için doğruladın.",
      ],
    },
  );
  add(
    "farmakokinetik",
    "Dört birime ne zaman iner?",
    "Sarı çizgi dört birimi gösteriyor. İki başlangıcı sırayla dene. Turkuaz nokta çizgiye geldiğinde kaç yarı ömür geçti? Sağdaki izlerde her seferinde neyin yarısı kaldı?",
    [
      ["Aynı cetvel", "İki denemede de düşey cetvel 32 birime kadar çıkıyor. Önce başlangıçtaki miktarı bul. Yatay cetvelde bir aralık bir yarı ömür."],
      ["İki işaretin arası", "İnce kesikli çizgi ardışık ölçümleri düz bir yolla birleştiriyor. Turkuaz eğriyi izle. Sürenin tam ortasında miktar da iki ölçümün tam ortasında mı?"],
      ["Aynı miktar", "Sarı çizgiyi eğrinin kestiği anı bul. Şimdi sağdaki şeritleri karşılaştır. Dört birim, seçtiğin başlangıcın ne kadarı?"],
    ],
    (p, t) => {
      const start = p.choice ? 16 : 32, time = 3*t;
      const amount = u => start * 2**(-u);
      const X = u => 77 + 128*u, Y = v => 305 - v*7.45;
      const curve = u => [X(u),Y(amount(u))];
      const [x,y] = curve(time), hit = p.choice ? 2 : 3;
      p.box(0,0,800,400,"#0a1e2a",null,0);
      p.text(45,30,"Miktar   ·   " + fmt(amount(time),1) + " birim",23,sea,"left");
      p.text(634,31,"Kalan pay",23);
      for (const v of [0,4,8,16,24,32]) {
        p.text(56,Y(v),v,20,v===4 ? sun : faint,"right");
        p.line(X(0),Y(v),X(3),Y(v),v===4 ? sun : dim,v===4 ? 2.5 : 1);
      }
      for (const i of seq(4)) {
        p.line(X(i),Y(0),X(i),Y(32),dim,1);
        p.text(X(i),331,i,20,i<=time ? white : faint);
        if (i>0 && i-1<=time) p.dash(...curve(i-1),...curve(i),faint);
        const row = 87+66*i, full = i<=time;
        p.text(507,row,["Başlangıç","1. yarı ömür","2. yarı ömür","3. yarı ömür"][i],20,full ? white : faint,"left");
        p.text(760,row,full ? ["1","1/2","1/4","1/8"][i] : "…",21,full ? sea : faint,"right");
        p.box(507,row+18,253,19,deep,dim);
        if (i<=time+1) {
          const value = full ? amount(i) : amount(time);
          p.box(507,row+18,253 * value/start,19,full ? sea : sky);
          for (let j = 1; j < 8; j++) p.line(507+253*j/8,row+19,507+253*j/8,row+36,deep,1.5);
          if (i>0) p.line(507+253/2**i,row+14,507+253/2**i,row+41,white,2);
        }
      }
      const track = seq(91).map(i=>curve(time*i/90));
      p.path([...track,[x,Y(0)],[X(0),Y(0)]],null,0,"#6de1d41a");
      p.path(track,sea,4);
      p.dash(x,y,x,Y(0),sky);
      for (let i=0; i<=time; i++) p.dot(...curve(i),6,white,deep);
      if (time>=hit) p.dot(...curve(hit),12,null,sun,3);
      p.glow(x,y,11,time>=hit ? sun : sea);
      // Kesikli doğru ile üstel eğri arasındaki küçük farkı sayıyla görünür kıl.
      const k = Math.min(2, Math.floor(time));
      const straight = mix(amount(k), amount(k+1), time-k);
      p.box(237,52,220,85,"#142b38",dim,12);
      p.dash(250,78,284,78,faint);
      p.line(250,111,284,111,sea,4);
      p.text(295,78,"Doğru",19,faint,"left");
      p.text(295,111,"Eğri",19,sea,"left");
      p.text(445,78,fmt(straight,2),21,white,"right");
      p.text(445,111,fmt(amount(time),2),21,sea,"right");
      if (y - Y(straight) > 1.5) p.dot(x,Y(straight),3,white,deep,1.5);
      p.text(263,371,fmt(time,2)+" yarı ömür",23,white);
      p.text(634,371,time>=hit ? "4 birim   ·   " + hit + ". yarı ömür" : "4 birimin üstünde",22,sun);
    },
    {
      label: "Modelde başlangıçtaki işaret miktarı",
      options: ["32 birim", "16 birim"],
      results: [
        "32’den 16’ya, sonra 8’e ve en son 4’e indin. Dört birim, başlangıcın sekizde biri. Üç eşit sürede azalan miktarlar sırasıyla 16, 8 ve 4 birim.",
        "16’dan başladığın için ikinci yarı ömürde 4’e ulaştın. O sırada başlangıcın dörtte biri kalmıştı. Üçüncü yarı ömrün sonunda 2 birim, yani yine sekizde bir kalır.",
      ],
    },
  );
  add(
    "tibbi-goruntuleme-fizigi",
    "Bir yankıya iki yol sığar",
    "Bir ses darbesi gönder. Üstte darbenin nerede olduğunu, altta saatin ne kadar ilerlediğini görüyorsun. İki denemede de sesin hızı 1,54 mm/µs. Bir mikrosaniye, saniyenin milyonda biri.",
    [
      ["Saati başlat", "Sarı iz, darbenin probun yüzünden uzaklaştığı bölümü gösterir. İzin en sağındaki sınır yansıtıcı yüzey. Saat 10 µs gösterirken darbe nerede?"],
      ["Dönüşü ayır", "Yüzeyden geri yansıyan sesin izini görebilmen için dönüşü biraz aşağıda çizdik. İki yolun da uzunluğu aynı. Yüzeye varıldığı anda prob henüz bir yankı duymadı."],
      ["Uzaklığı çıkar", "İlk kayıt, darbe gönderildiğinde oluştu. İkinci kayıt geri gelen yankı. Aradaki süreyi hızla çarptığında iki yolun toplamını bulursun."],
    ],
    (p, t) => {
      // İki iz aynı ışın yolunu gösterir. Saat ve cetvel her iki koşulda ortaktır.
      const us = t * 40, oneWay = p.choice ? 10 : 20;
      const x = 129, X = x + 27 * oneWay, reach = Math.min(us, oneWay);
      const back = Math.max(0, Math.min(us - oneWay, oneWay));
      const done = us >= 2 * oneWay, col = us < oneWay ? sun : sea;
      p.text(47, 38, fmt(us) + " µs", 24, col, "left");
      p.text(407, 38, us < oneWay ? "Gidiş" : done ? "Yankı kaydedildi" : "Dönüş", 24, col);
      p.box(x, 72, X - x, 135, deep);
      p.box(X, 72, 751 - X, 135, stone);
      for (let j = 0; j < 190; j++) p.dot(142 + (j * 53 % 596), 79 + (j * 71 % 119), 1 + (j % 3), "#bdeaff17");
      p.line(X, 70, X, 209, red, 4);
      const reflection = Math.max(0, 1 - Math.abs(us - oneWay)/3);
      if (reflection > 0) {
        p.line(X,91,X,188,white, 3 + reflection * 5);
        p.arc(X,140,23+20*(1-reflection),tau/4,3*tau/4,sky,3*reflection);
      }
      p.box(49, 94, 76, 90, water, sky, 12);
      p.text(87, 139, "Prob", 22, white);
      p.line(x, 95, x, 183, sky, 6);
      p.arrow(x, 110, x + 27 * reach, 110, sun, 3);
      p.arrow(X, 169, X - 27 * back, 169, sea, 3);
      if (!done) {
        const q = us < oneWay ? x + 27 * reach : X - 27 * back;
        const y = us < oneWay ? 110 : 169;
        const direction = us < oneWay ? 1 : -1;
        const a = us < oneWay ? 0 : Math.PI;
        for (const gap of [10,21,32]) {
          if (q - direction*gap > x && q - direction*gap < X)
            p.arc(q-direction*(gap+44),y,44,a-0.65,a+0.65,col,2.5);
        }
        p.glow(q, y, 14, col);
        p.trace(f => [q + f * 17, y - (1 - f * f) * wave(1.6 * f) * 25], -1, 1, white, 3.5, 48);
      }
      p.line(x, 225, X, 225, faint);
      for (const z of [x, X]) p.line(z, 216, z, 233, faint);
      p.text((x + X) / 2, 248, fmt(oneWay * 1.54) + " mm", 23, white);
      p.text(73, 299, "Kayıt", 20, faint);
      const screen = u => x + 15 * u;
      // Saati, sesin yüzeye ulaştığı anda iki farklı renge ayır.
      for (const [from, span, color] of [[0,reach,sun],[oneWay,back,sea]]) {
        if (!span) continue;
        p.box(screen(from),276,15*span,46,color+"20",null,0);
        p.line(screen(from),320,screen(from+span),320,color,4);
      }
      if (us >= oneWay) p.dash(screen(oneWay),271,screen(oneWay),320,red);
      p.line(x, 300, screen(40), 300, dim);
      p.trace(u => [screen(u), 300 - 25 * Math.cos(4 * u) * Math.exp(-u * u)], -2, 2, sun, 3);
      if (done) {
        p.trace(u => [screen(2 * oneWay + u), 300 - 19 * Math.cos(4 * u) * Math.exp(-u * u)], -2, 2, sea, 3);
      }
      p.line(screen(us), 272, screen(us), 321, white, 2);
      for (const mark of [0, 10, 20, 30, 40]) {
        p.text(screen(mark), 340, mark + " µs", 19, faint);
      }
      p.text(400, 380, done ? "Yankı süresi   " + 2 * oneWay + " µs   ·   Toplam yol   " + fmt(oneWay * 3.08) + " mm" :
        "Alınan yol   " + fmt((reach + back) * 1.54) + " mm", 23, col);
    },
    {
      label: "Yansıtıcı yüzeyin uzaklığı",
      options: ["Uzak yüzey", "Yarı uzaklık"],
      results: [
        "Yankı 40 µs sonra geldi. Toplam yol 61,6 mm, yüzeyin proba uzaklığı bunun yarısı olan 30,8 mm.",
        "Yankı 20 µs sonra geldi. Toplam yol 30,8 mm, yüzeyin proba uzaklığı 15,4 mm. Saat çalışmaya devam etti.",
      ],
      captions: [null, [
        "Sınır artık cetvelin ortasında. Sarı izin yüzeye varması kaç mikrosaniye sürüyor? Sesin hızı yine aynı.",
        "Gidiş 10 µs sürdü. Dönüşte turkuaz çizgiyi takip et. İkinci kayıt oluşunca saat ilerlemeyi sürdürüyor.",
        "Saatin son değerini okursan geç kalırsın. İki kaydın arasındaki süreyi cetvelden oku. Darbe bu sürede iki kez aynı uzaklığı geçti.",
      ]],
    },
  );
  publish();
})();
