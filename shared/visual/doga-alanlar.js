(() => {
  "use strict";
  const { book, tau, mix, phase, seq, fmt, sea, sun, red, sky, pink, white, faint, dim, deep, water } =
    window.DogaCizim;
  const { add, publish } = book();
  function charge(p, x, y, r, s) {
    p.dot(x, y, r, s > 0 ? red : sky);
    p.line(x - r * 0.5, y, x + r * 0.5, y, deep, 3);
    if (s > 0) p.line(x, y - r * 0.5, x, y + r * 0.5, deep, 3);
  }
  function resistor(p, x, y, X) {
    p.path(
      [
        [x, y],
        ...seq(13).map((i) => [
          x + 13 + ((X - x - 26) * i) / 12,
          y + (i === 0 || i === 12 ? 0 : i % 2 ? -10 : 10),
        ]),
        [X, y],
      ],
      sun,
      3,
    );
  }
  add(
    "alternatif-akim",
    "Bir çeyrek turun süresi",
    "İki oku aynı hızla döndür. Sarı okun yüksekliği gerilimi, turkuaz okun yüksekliği akımı veriyor. Her ikisini kendi tepe değerine böldük. 50 Hz’lik bir çevrimde iki tepe arasına kaç milisaniye sığar?",
    [
      ["Beşinci milisaniyede dur", "Üstteki iz en yüksek noktasına geldiğinde beyaz çizgiyi aşağı doğru izle. Turkuaz nokta kendi sıfır çizgisinin neresinde?"],
      ["Tepeleri eşleştir", "İki izdeki ilk tepelerin altına birer işaret koy. Yatayda her büyük aralık 5 ms. İki işaret arasındaki süre, bir tam turun ne kadarı?"],
      ["Başlangıca dön", "Sağ uçtaki iki noktayı sol uçtakilerle eşleştir. Oklar bir tur attı. Aralarındaki açı, izlerin yatayda ne kadar kayacağını nasıl belirledi?"],
    ],
    (p, t) => {
      const lag = p.choice ? 0 : tau / 4, cx = 162, cy = 191;
      const X = u => 340 + 420 * u;
      p.text(cx, 30, p.choice ? "Direnç" : "İdeal bobin", 24);
      p.dot(cx, cy, 121, "#153141", dim);
      for (const j of seq(40)) {
        const a = j * tau / 40, r = j % 10 ? 115 : 103;
        p.line(cx+r*Math.cos(a), cy-r*Math.sin(a), cx+121*Math.cos(a), cy-121*Math.sin(a), j%10 ? dim : white, 2);
      }
      p.dash(cx-128, cy, cx+128, cy, faint);
      p.dash(cx, cy-128, cx, cy+128);
      if (lag) p.arc(cx, cy, 39, -t*tau, lag-t*tau, faint, 4);
      for (const j of seq(5)) {
        const x = X(j/4);
        p.line(x, 53, x, 320, dim, 1.5);
        p.text(x, 347, j*5, 21, faint);
      }
      p.box(332, 51, 436, 271, "#13324255", null);
      p.line(X(t), 53, X(t), 320, white, 2);
      for (const [delay, r, y, color, name] of [[0, 109, 105, sun, "Gerilim"], [lag, 81, 263, sea, "Akım"]]) {
        const a = tau*t - delay, value = Math.sin(a), x = cx+r*Math.cos(a), h = cy-r*value;
        const sign = Math.abs(value) < 0.005 ? "0" : fmt(value, 2);
        // Eş fazlı oklardan uzun olanın kenarları kısa okun altında görünür.
        p.arrow(cx, cy, x, h, color, r === 109 ? 10 : 5, 16);
        p.dash(x, h, cx + r + 8, h, color);
        p.line(334, y, 767, y, faint, 2);
        p.text(340, y-76, name, 22, color, "left");
        p.text(760, y-76, sign, 23, color, "right");
        const point = u => [X(u), y-52*Math.sin(tau*u-delay)];
        const pts = seq(81).map(i => point(t*i/80));
        p.path([[X(0),y], ...pts, [X(t),y]], null, 0, color+"21");
        p.path(pts, color, 4);
        const peak = .25 + delay/tau;
        if (t >= peak) p.dot(...point(peak), 7, deep, color, 3);
        p.dot(...point(t), 6, color, deep, 2);
      }
      p.dot(cx, cy, 6, white);
      p.text(cx, 360, "Faz farkı  " + (lag ? "90°" : "0°"), 25, white);
      p.text(550, 379, "Süre  " + fmt(20*t) + " ms", 23, white);
    },
    {
      label: "Devre elemanı",
      options: ["İdeal bobin", "Direnç"],
      results: [
        "Gerilim 5 ms’de tepeye ulaştığında akım sıfırdan geçti. Akım 10 ms’de tepeye ulaştı. Aradaki 5 ms, 20 ms’lik çevrimin dörtte biri.",
        "İki halka da 5 ms çizgisinde belirdi. Gerilimle akım aynı anda tepeye ulaşıp aynı anda sıfırdan geçti. Aralarında gecikme yok.",
      ],
    },
  );
  add(
    "elektrik-devresi-simulasyonu",
    "Bir düğümde yük say",
    "Aynı iki düğüm arasındaki kollara bak. Her altın çizgi bir sayım kapısı. Eşit miktarda yükü temsil eden noktalar bu çizgiyi geçtikçe sayaç bir artar.",
    [
      [
        "Düğümü bul",
        "Sol düğüme gelen toplam akım iki kola ayrılır. Noktalar eşit yük paketlerini simgeler.",
      ],
      [
        "İki kolu izle",
        "Kolların uçları arasında aynı gerilim vardır. R dirençli koldan 2R dirençli kola göre iki kat yük geçer.",
      ],
      [
        "Çıkışta birleştir",
        "Düğümde kalıcı yük birikmediği için sağdan ayrılan akım iki koldaki akımların toplamına eşittir.",
      ],
    ],
    (p, t) => {
      for (const [y, n, label, col] of [
        [132, 8, "R", sea],
        [261, p.choice ? 8 : 4, p.choice ? "R" : "2R", sky],
      ]) {
        p.path(
          [
            [188, 195],
            [188, y],
            [286, y],
          ],
          faint,
          3,
        );
        resistor(p, 286, y, 478);
        p.path(
          [
            [478, y],
            [616, y],
            [616, 195],
          ],
          faint,
          3,
        );
        p.text(389, y - 29, label, 22, col);
        const gate = 548, passed = Math.floor(n * t);
        p.line(gate, y - 19, gate, y + 19, sun, 3);
        p.text(548, y - 38, passed + " geçiş", 20, col);
        for (let j = 0; j < n; j++) {
          const u = (j / n + t + (gate - 190) / 424) % 1;
          p.dot(190 + 424 * u, y, 4, col);
        }
      }
      p.line(73, 195, 187, 195, white, 3);
      p.line(616, 195, 733, 195, white, 3);
      p.dot(188, 195, 7, sun);
      p.dot(616, 195, 7, sun);
      const up = Math.floor(t * 8), down = Math.floor(t * (p.choice ? 8 : 4));
      p.text(400, 52, "Eşit sürede geçen yük paketleri", 22);
      p.text(400, 339, "İki koldaki toplam · " + up + " + " + down + " = " + (up + down), 22, sun);
    },
    {
      label: "Alt kolun direnci",
      options: ["2R", "R"],
      results: [
        "Aynı sürede üst koldan sekiz, alt koldan dört yük paketi geçti. Üst koldaki akım alt koldakinin iki katıdır.",
        "Her koldan sekiz yük paketi geçti. Dirençler ve uçlar arasındaki gerilim eşit olduğu için akımlar da eşittir.",
      ],
      captions: [
        null,
        [
          "Paralel kollar aynı iki düğüme bağlıdır.",
          "Alt koldaki direnç R olduğunda aynı sürede geçen yük işaretlerini say.",
          "Dirençler eşitlenince iki kol eşit akım taşır. Her koldaki yük işaretlerinin sayısını karşılaştır.",
        ],
      ],
    },
  );
  add(
    "elektromanyetik-induksiyon",
    "Mıknatıs en yakındayken ibre nerede?",
    "Mıknatısı bobine yaklaştır, iki saniye beklet ve aynı yoldan geri çek. Sağdaki kayıtta üst iz akıyı, alt iz ibrenin sapmasını gösteriyor. Kutupları değiştirince hangi iz tersine döner?",
    [
      ["İbreyi izle", "Göstergenin bağlantılarını sabit tut. Mıknatıs yaklaşırken ibrenin hangi yana saptığını ve akı eğrisinin hangi yöne eğildiğini birlikte izle."],
      ["İki saniye bekle", "Üstteki iz yataylaşınca alttaki çizginin yüksekliğini oku. Mıknatıs hâlâ çok yakın. Sıfıra dönen büyüklük hangisi?"],
      ["İlk yolu geri al", "İbre ters yöne sapınca renkli alan sıfır çizgisinin öbür yanında büyüyor. İki hareket aynı hızla yapıldı. Alanların büyüklükleri nasıl karşılaştırılır?"],
    ],
    (p, t) => {
      // Sağa doğru akı pozitif. Dirençli devrede öz indüksiyonu ihmal ediyoruz.
      // Eksen üzerindeki dipolün halka akısı (R² + d²)^(-3/2) ile orantılı.
      const sign = p.choice ? -1 : 1, pos = u => (1-Math.cos(Math.PI*phase(Math.min(u,1-u), 0, 1/3)))/2;
      const distance = u => 240 - 151*pos(u), flux = u => sign * ((60**2+89**2)/(60**2+distance(u)**2))**1.5;
      const current = u => {
        const d = distance(u), velocity = Math.sin(3*Math.PI*Math.min(u,1-u)) * (u < 1/3 ? -1 : u > 2/3 ? 1 : 0);
        return 3 * d * flux(u) * velocity * 76 / (60**2+d*d);
      };
      const x = 318-distance(t), angle = current(t);
      p.text(183, 31, t < 1/3 ? "Yaklaşıyor" : t <= 2/3 ? "Bekliyor" : "Uzaklaşıyor", 24);
      for (const k of [-1, 1]) for (const j of [0,1,2]) {
        const span = 41 + j*11;
        const curve = u => [x + span*Math.cos(u), 134+k*(43+j*13)*Math.sin(u)];
        p.trace(curve, 0, Math.PI, "#95dcdf62", 2);
        const a = Math.PI*.38;
        p.arrow(...curve(a), ...curve(a+.17*sign), sea, 2, 7);
      }
      p.box(x-52, 107, 104, 54, sign > 0 ? sky : red);
      p.box(x, 107, 52, 54, sign > 0 ? red : sky);
      p.text(x-26, 134, p.choice ? "N" : "S", 25, deep);
      p.text(x+26, 134, p.choice ? "S" : "N", 25, deep);
      for (const i of seq(5)) p.ellipse(302+i*8, 134, 17, 60, null, i%2 ? "#be8247" : sun, 4);
      p.path([[302,194],[302,216],[107,216],[107,326],[142,326]], faint, 2);
      p.path([[334,194],[334,326],[250,326]], faint, 2);
      p.box(131, 229, 136, 115, "#10202b", dim, 12);
      p.arc(199, 312, 51, Math.PI, tau, white, 2);
      for(const j of seq(11)) {
        const a = (j-5)*Math.PI/10;
        p.line(199+42*Math.sin(a),312-42*Math.cos(a),199+50*Math.sin(a),312-50*Math.cos(a),faint,2);
      }
      p.text(199, 246, "0", 19);
      p.line(199, 312, 199+47*Math.sin(angle), 312-47*Math.cos(angle), sea, 5);
      p.dot(199, 312, 7, white);
      p.text(153, 329, "−", 22, sky);
      p.text(245, 329, "+", 22, sea);
      p.text(199, 368, Math.abs(angle)<1e-7 ? "İbre ortada" : angle>0 ? "Sağa sapıyor" : "Sola sapıyor", 22, sea);
      p.box(377, 12, 405, 369, "#10202b8c", dim, 14);
      const X = u => 410+342*u;
      p.box(X(1/3), 59, 114, 256, "#ffffff0e", null);
      for (const i of seq(4)) {
        const x0 = X(i/3);
        p.dash(x0, 59, x0, 315);
        p.text(x0, 337, i*2, 20, faint);
      }
      p.line(X(t), 59, X(t), 315, white, 1.5);
      for(const [f, y, name, shade, scale] of [[flux, 106, "Manyetik akı", sun, 49], [current, 261, "İbrenin sapması", sea, 45]]) {
        p.text(580, y-71, name, 22, shade);
        p.line(399, y, 763, y, faint, 2);
        const Y = u => y-scale*f(u);
        if (f === current) {
          // İki akım darbesini kendi sıfır çizgilerine kadar doldur.
          for (const start of [0, 2/3]) {
            if (t <= start) continue;
            const end = Math.min(t, start + 1/3);
            const side = current(start + 1/6) > 0 ? sea : sky;
            const points = seq(49).map(j => {
              const u = mix(start, end, j / 48);
              return [X(u), Y(u)];
            });
            p.path([[X(start), y], ...points, [X(end), y]], null, 0, side + "50");
          }
          p.text(392, y - 22, "+", 21, sea);
          p.text(392, y + 22, "−", 21, sky);
        }
        p.trace(u => [X(u), Y(u)], 0, t, shade, 4, 128);
        p.dot(X(t), Y(t), 6, shade);
      }
      p.text(580, 367, "Süre  "+fmt(6*t)+" s", 21);
    },
    {
      label: "Halkaya yaklaştırılan kutup",
      options: ["Kuzey", "Güney"],
      results: [
        "Kuzey kutbu yaklaşırken ibre sola, uzaklaşırken sağa saptı. İkinci saniyeden dördüncüye kadar akı en büyük değerinde sabit kaldı ve ibre ortayı gösterdi.",
        "Güney kutbu yaklaşırken ibre sağa, uzaklaşırken sola saptı. Akı bu kez negatifti. İki saniyelik bekleyişte yine değişmedi ve ibre ortada kaldı.",
      ],
    },
  );
  add(
    "elektronik-devre",
    "Dört saniye, kaç zaman sabiti?",
    "R = 10 kΩ ve C = 100 µF olsun. Direnci R ya da 2R seç. Dört saniyeye kaç zaman sabiti sığıyor?",
    [
      ["İlk akım", "Kaynağın 10 V gerilimi başlangıçta bütünüyle dirence düşer. Sarı ok akımın yönünü ve göreli büyüklüğünü gösterir."],
      ["Bir aralık", "Alt ölçekte bir çizgiden diğerine git. Her aralıkta kalan gerilim farkının yaklaşık üçte ikisi kapanıyor."],
      ["Kalan fark", "Dördüncü saniyede levhaların gerilimini 10 V’tan çıkar. Direnci değiştirince aynı saatte ne kadar fark kalıyor?"],
    ],
    (p, t) => {
      const duration = p.choice ? 2 : 1, elapsed = 4 * t;
      const fill = s => 1 - Math.exp(-s / duration);
      const q = fill(elapsed), x = s => 420 + 80 * s, y = s => 260 - 160 * fill(s);
      p.text(197, 55, p.choice ? "2R  ·  20 kΩ" : "R  ·  10 kΩ", 23, sun);
      p.path([[92,170],[92,110],[152,110]], faint, 3);
      resistor(p, 152, 110, 270);
      p.path([[270,110],[330,110],[330,160]], faint, 3);
      p.path([[330,204],[330,268],[92,268],[92,192]], faint, 3);
      p.line(68,170,116,170,red,5);
      p.line(79,192,105,192,sky,5);
      p.text(153,181,"10 V",22);
      p.arrow(96,88,96 + (90 / duration) * (1 - q),88,sun,4);
      p.line(276,160,384,160,red,5);
      p.line(276,204,384,204,sky,5);
      for (let i = 0; i < Math.round(7 * q); i++) {
        charge(p, 282 + 16 * i, 146, 6, 1);
        charge(p, 282 + 16 * i, 218, 6, -1);
      }
      p.text(580, 55, "Kalan fark  " + fmt(10 * (1 - q), 2) + " V", 23, red);
      p.dash(420,100,740,100,red);
      p.line(420,260,740,260);
      for (let s = 0; s <= 4; s++) {
        if (!(s % duration)) p.dash(x(s),100,x(s),260);
        p.text(x(s),285,s + " s",19,s % duration ? faint : white);
        if (s && !(s % duration) && s <= elapsed) p.dot(x(s),y(s),6,deep,sea);
      }
      p.trace(u => [x(u), y(u)], 0, elapsed, sea, 4);
      p.line(x(elapsed),100,x(elapsed),y(elapsed),red,4);
      p.dot(x(elapsed), y(elapsed), 6, white);
      p.text(199,323,fmt(10 * q,2) + " V   ·   %" + fmt(100 * q,1),25,sea);
      p.text(580,333,fmt(elapsed,2) + " s  =  " + fmt(elapsed / duration,2) + " τ",25,sun);
    },
    {
      label: "Kondansatörü besleyen direnç",
      options: ["R", "2R"],
      results: [
        "10 kΩ ile dört saniyede dört zaman sabiti geçti. Levhalar arasındaki gerilim 9,82 V’a, son değerin yaklaşık %98,2’sine ulaştı.",
        "20 kΩ ile dört saniyede iki zaman sabiti geçti. Gerilim 8,65 V’a, son değerin yaklaşık %86,5’ine ulaştı.",
      ],
    },
  );
  add(
    "elektrostatik",
    "Ölçüm noktasını taşı",
    "Sarı nokta alanı ölçtüğün yeri gösteriyor. Kaynaklar sabit. Sağdaki üç ok, iki katkıyı ve toplamı aynı ölçekte gösteriyor.",
    [
      ["İki kaynağa bak", "Nokta çemberin en altından hareket ediyor. Nokta bu konumda iki kaynağa eşit uzaklıkta. Hangi bileşenler birbirini götürüyor?"],
      ["Sol uç", "Sarı nokta soldaki artı yüke yaklaştı. Bu konumda hangi katkı daha büyük? Kaynakların işaretlerini değiştirince toplam okun yönünü ve uzunluğunu karşılaştır."],
      ["Sağ uç", "Gözünü yakın kaynağın işaretine çevir. Beyaz okun yönünü orta noktadaki alanla karşılaştır."],
    ],
    (p, t) => {
      const a = tau * (0.25 + 0.75 * t), dx = 3 * Math.cos(a), dy = 3 * Math.sin(a);
      const x = 220 + 41 * dx, y = 200 + 41 * dy;
      const field = (source, sign) => {
        const d = dx - source, k = 4 * sign / Math.hypot(d, dy) ** 3;
        return [k * d, k * dy];
      };
      const A = field(-1, 1), B = field(1, p.choice ? 1 : -1);
      const sum = [A[0] + B[0], A[1] + B[1]];
      p.dot(220, 200, 123, null, dim);
      p.trace(u => [220 + 123 * Math.cos(u), 200 + 123 * Math.sin(u)], tau / 4, a, sea, 3);
      p.dash(97, 200, 343, 200);
      p.line(179, 200, x, y, red, 1.5);
      p.line(261, 200, x, y, sky, 1.5);
      charge(p, 179, 200, 16, 1);
      charge(p, 261, 200, 16, p.choice ? 1 : -1);
      p.dot(220, 200, 4, faint);
      p.arrow(x, y, x + 47 * sum[0], y + 47 * sum[1], white, 4);
      p.dot(x, y, 7, sun);
      p.dot(46, 370, 6, sun);
      p.text(64, 370, "Ölçüm noktası", 19, sun, "left");
      for (const [i, v, color, label] of [
        [0, A, red, "Sol kaynak"], [1, B, sky, "Sağ kaynak"], [2, sum, white, "Toplam"],
      ]) {
        const cy = 89 + 104 * i;
        p.text(425, cy, label, 21, color, "left");
        p.dash(572, cy, 748, cy);
        p.dot(660, cy, 4, color);
        p.arrow(660, cy, 660 + 65 * v[0], cy + 65 * v[1], color, 4);
      }
    },
    {
      label: "Kaynak yükleri",
      options: ["Zıt işaretli", "Aynı işaretli"],
      results: [
        "Sağ uçta negatif kaynak dört birim sola, uzaktaki pozitif kaynak bir birim sağa katkı yaptı. Toplam üç birim sola bakıyor.",
        "Sağ uçta iki pozitif kaynağın da alanı sağa bakıyor. Yakındaki dört birimle uzaktaki bir birim birleşince toplam beş birim oldu.",
      ],
    },
  );
  add(
    "manyetik-alan",
    "Pusulanın çizdiği çember",
    "Telin kesitini tepeden görüyorsun. Pusulayı saat yönünde gezdirirken dört konumda ibrenin yönünü kaydet. Kırmızı uçların gösterdiği yönleri birleştirince teldeki akımı bulabilir misin?",
    [
      ["Soldan başla", "Ortadaki nokta sana doğru, çarpı senden uzağa akan akımı gösteriyor. Burada yalnız telin alanını hesaba katıyoruz. Kırmızı uç ile sarı yarıçap arasındaki açıya bak."],
      ["Sağ tarafa geç", "Soldaki işaretle sağdaki ibreyi karşılaştır. İki kırmızı uç birbirine göre nasıl duruyor? Telin üstünde bıraktığın kaydı da aynı kuralla okuyabilir misin?"],
      ["Çemberi oku", "Sağdaki çemberde dört kırmızı ucu sırayla izle. Akım yönünü tersine çevirdiğinde pusulayı aynı yoldan götür. Hangi okların yönü değişti?"],
    ],
    (p, t) => {
      const s = p.choice ? 1 : -1, a = Math.PI + tau*t, X = 195, Y = 201;
      const needle = (x, y, alpha, r) => {
        const u = Math.cos(alpha), v = Math.sin(alpha), point = (dx,dy) => [x+dx*u-dy*v, y+dx*v+dy*u];
        p.dot(x,y,r,deep,faint,2);
        for(const k of [1,-1]) p.path([point(k*.90*r,0),point(0,-.22*r),point(0,.22*r)],null,0,k===1 ? red : white);
        p.dot(x,y,r*.10,sun);
      };
      p.text(X, 28, p.choice ? "Akım içeri" : "Akım dışarı", 24);
      for (const r of [48,78,110,142]) p.dot(X,Y,r,null,dim,2);
      const x = X+110*Math.cos(a), y = Y+110*Math.sin(a);
      p.arc(X,Y,110,Math.PI,a,sky,4);
      p.line(X,Y,x,y,sun,3);
      const step = (r,h) => [X+r*Math.cos(a)-h*Math.sin(a),Y+r*Math.sin(a)+h*Math.cos(a)];
      p.path([step(58,0),step(58,18*s),step(76,18*s)],sun,2);
      p.dot(X,Y,22,water,sky,3);
      if (p.choice) {
        p.line(X-9,Y-9,X+9,Y+9,white,4);
        p.line(X-9,Y+9,X+9,Y-9,white,4);
      } else p.dot(X,Y,7,white);
      needle(x,y,a+s*tau/4,33);
      p.text(X, 373, "Konum  "+fmt(t*360,0)+"°", 23, sky);
      p.line(385, 34, 385, 366, dim, 1.5);
      p.text(594, 28, "Dört yönde alan", 24);
      p.dot(594,Y,100,null,dim,2);
      for (const i of seq(4)) {
        const b = Math.PI + i*tau/4, cx = 594+100*Math.cos(b), cy = Y+100*Math.sin(b);
        if (t < i/4) p.dot(cx,cy,31,deep,dim,2);
        else needle(cx,cy,b+s*tau/4,31);
        if (t >= (i+1)/4) {
          const mid = b+tau/8;
          p.arc(594,Y,100,b+.35,b+tau/4-.35,faint,3);
          p.arrow(594+100*Math.cos(mid),Y+100*Math.sin(mid),594+100*Math.cos(mid+s*.14),Y+100*Math.sin(mid+s*.14),red,4,12);
        }
      }
      p.text(594, Y, Math.min(4,1+Math.floor(t*4))+" / 4", 25, white);
      p.text(594, 373, t < 1 ? "Kırmızı uç · alan yönü" : p.choice ? "Saat yönü" : "Saat yönünün tersi", 22, red);
    },
    {
      label: "Akım",
      options: ["Sayfadan dışarı", "Sayfanın içine"],
      results: [
        "Sağda yukarı, solda aşağı bakan kırmızı uçların izlediği alan saat yönünün tersine dolanıyor. Pusulayı ise saat yönünde taşıdın.",
        "Sağda aşağı, solda yukarı bakan kırmızı uçlar saat yönünü gösteriyor. Dört konumda da iğne, merkeze uzanan çizgiye dik kaldı.",
      ],
    },
  );
  add(
    "lorentz-kuvveti",
    "Dönen hız, değişmeyen sürat",
    "Yüklü bir parçacık, düzgün bir manyetik alana dik doğrultuda giriyor. Yolu kıvrılırken hız ile kuvvet okları arasındaki açıyı izle.",
    [
      [
        "Alanı oku",
        "Çarpılar sayfa içine yönelen düzgün manyetik alanı gösterir. Hız başlangıçta sağa doğrudur.",
      ],
      [
        "Yörüngeyi bük",
        "Manyetik kuvvet hıza dik olduğundan parçacığın süratini değiştirmez, yörüngeyi büker.",
      ],
      [
        "Yükü değiştir",
        "Aynı kütle, yük büyüklüğü ve süratte işaret değişince çemberin dönme yönü tersine döner.",
      ],
    ],
    (p, t) => {
      for (let i = 0; i < 10; i++)
        for (let j = 0; j < 5; j++) {
          const x = 124 + i * 61,
            y = 68 + j * 62;
          p.line(x - 3, y - 3, x + 3, y + 3, dim);
          p.line(x - 3, y + 3, x + 3, y - 3, dim);
        }
      const s = p.choice ? 1 : -1,
        cy = 196,
        r = 91,
        pt = (u) => [394 + r * Math.sin(tau * u), cy - s * r * Math.cos(tau * u)];
      p.trace(pt, 0, t, sea, 4);
      const [x, y] = pt(t),
        a = tau * t;
      p.arrow(x, y, x + 57 * Math.cos(a), y + s * 57 * Math.sin(a), sun, 3);
      p.arrow(x, y, x - 43 * Math.sin(a), y + s * 43 * Math.cos(a), red, 3);
      charge(p, x, y, 9, p.choice ? -1 : 1);
      p.text(404, 349, "Sarı hız  ·  mercan manyetik kuvvet", 20, faint);
    },
    {
      label: "Yük işareti",
      options: ["Pozitif", "Negatif"],
      results: [
        "Başlangıçtaki hız sağa, kuvvet yukarı yönelir. Pozitif yükün izi yukarı kıvrılıp bir çember çizer.",
        "Aynı sağa dönük hızda kuvvet aşağı yönelir. Negatif yük, yarıçapı aynı olan çemberi ters yönde dolaşır.",
      ],
    },
  );
  add(
    "maxwell-denklemleri-ve-alanlar",
    "Levhalar arasında süreklilik",
    "Bir kondansatör yüklenirken teldeki iletim akımıyla levhalar arasındaki değişen elektrik alanı birlikte izle.",
    [
      [
        "Yük taşınır",
        "Soldaki tel üzerinden levhaya eşit yük paketleri gelir. Sağ levhada eşit büyüklükte karşı işaretli yük birikir.",
      ],
      [
        "Alan büyür",
        "İletim akımı telden geçer. Levhalar arasındaki boşluktan yük geçmez. Levhalardaki zıt yükler arttıkça elektrik alanı gösteren oklar uzar.",
      ],
      [
        "Artışı ölç",
        "Alan göstergesi %16’dan başlıyor. Son değerden bu başlangıcı çıkar. Levhalar arasındaki elektrik akısının değişim hızı, Maxwell’in yer değiştirme akımını belirler.",
      ],
    ],
    (p, t) => {
      const rate = p.choice ? 0.5 : 1,
        q = 0.16 + 0.84 * rate * t;
      const left = 185, span = 430;
      p.box(left, 61, span, 10, dim);
      p.box(left, 61, span * 0.16, 10, faint);
      p.box(left + span * 0.16, 61, span * (q - 0.16), 10, sea);
      p.line(left + span * 0.16, 55, left + span * 0.16, 77, white, 2);
      p.text(400, 32, "Alan · %16 + %" + fmt((q - 0.16) * 100, 0) + " = %" + fmt(q * 100, 0), 20, sea);
      p.line(71, 193, 307, 193, faint, 5);
      p.line(497, 193, 732, 193, faint, 5);
      p.box(305, 91, 9, 208, red);
      p.box(488, 91, 9, 208, sky);
      for (let i = 0; i < 6; i++) {
        charge(p, 301, 115 + 31 * i, 6 + 4 * q, 1);
        charge(p, 501, 115 + 31 * i, 6 + 4 * q, -1);
        p.dot(90 + ((i / 6 + rate * t) % 1) * 210, 193, 5, sun);
        p.arrow(324, 115 + 31 * i, 325 + 145 * q, 115 + 31 * i, sea, 2.5);
      }
      p.ellipse(238, 193, 19, 63, null, sun, 3);
      p.ellipse(405, 193, 19, 82, null, sky, 2);
      p.text(231, 337, "Telde akım", 20, sun);
      p.text(535, 337, "Aralıkta değişen alan", 20, sky);
    },
    {
      label: "Levhaların yüklenme hızı",
      options: ["Tam akım", "Yarı akım"],
      results: [
        "Başlangıçta tam ölçeğin %16’sı kadar olan alan 84 yüzde puan artarak %100’e ulaştı.",
        "Alan göstergesi %16’dan %58’e çıktı. Artış 42 yüzde puan oldu. Başlangıç değeri sıfır olmadığı için son değer tam ölçeğin yarısından büyük.",
      ],
    },
  );
  add(
    "yari-iletkenler-ve-bant-yapisi",
    "Bir elektronun boşalttığı yer",
    "Yedi elektron alt bandı dolduruyor. Kristale tek bir ışık paketi gönder. Turkuaz noktaları sayarak paketin soğurulup soğurulmadığını anlayabilir misin?",
    [
      [
        "Enerji ölçeğini oku",
        "Yukarı çıktıkça enerji artıyor. Alt sıradaki her turkuaz nokta bir elektronu gösteriyor. İki bant arasındaki aralıkta izinli enerji düzeyi yok.",
      ],
      [
        "Paketi izle",
        "Bu paketin enerjisi iki bant arasındaki farka eşit. Paket soğurulduğunda bir elektron iletim bandına geçiyor. Alt sırada sarı halkayla gösterilen boş bir yer kalıyor.",
      ],
      ["Boşluğu izle", "Komşu elektron sağa geçince kendi yerini boşaltıyor. Bu yüzden sarı halkayla izlediğin boşluk sola doğru ilerliyor. İki sırada toplam kaç elektron var?"],
    ],
    (p, t) => {
      const excited = !p.choice && t >= 0.43;
      const shift = excited ? phase(t, 0.6, 0.9) : 0;
      const vacancy = 398 - 69 * shift;
      p.arrow(87, 297, 87, 65, faint);
      p.text(87, 40, "Enerji", 19, faint);
      for (const y of [103, 264]) {
        p.box(139, y - 26, 520, 52, water, dim);
        for (let i = 0; i < 7; i++) p.dot(191 + 69 * i, y, 16, deep, dim);
      }
      p.line(682, 103, 682, 264, sky, 2);
      for (const y of [103, 264]) p.line(671, y, 693, y, sky, 3);
      p.text(728, 132, "Aralık", 18, sky);
      // Geçişi iki izinli durum arasında göster. Yasak aralıkta elektron çizme.
      if (excited) {
        p.dash(398, 130, 398, 237, sky);
        p.arrow(398, 185, 398, 133, sea);
        p.glow(398, 103, 16, sea);
        p.dot(vacancy, 264, 15, null, sun, 3);
        p.arrow(315, 221, 377, 221, sea, 2);
        p.arrow(410, 326, 342, 326, sun, 2);
      }
      for (let i = 0; i < 7; i++) {
        if (i === 3 && excited) continue;
        const x = 191 + 69 * i + (i === 2 ? 69 * shift : 0);
        const y = 264 - (i === 2 ? 14 * Math.sin(Math.PI * shift) : 0);
        p.dot(x, y, 11, sea);
      }
      if (!excited) {
        const x = t <= 0.43 ? mix(189, 398, t / 0.43) : mix(398, 664, phase(t, 0.43, 1));
        const waves = p.choice ? 2 : 4;
        p.trace((u) => [
          x + (u - 0.5) * 111,
          185 + 22 * Math.sin(Math.PI * u) * Math.sin(tau * (waves * u - 2 * t)),
        ], 0, 1, sun, 4);
        p.arrow(x + 59, 185, x + 82, 185, sun);
      }
      p.text(400, 44, "İletim bandı  ·  " + (excited ? 1 : 0), 22, sky);
      p.text(400, 368, "Değerlik bandı  ·  " + (excited ? 6 : 7), 22, white);
    },
    {
      label: "Gelen ışık paketinin enerjisi",
      options: ["Bant aralığına yeterli", "Aralığın altında"],
      results: [
        "İdeal modelde yeterli enerjiyle bir elektron iletim bandına çıkar, alt bantta boşluk kalır.",
        "Bant aralığının altındaki paket bu geçişi başlatmaz. Alt sıra dolu, üst sıra boş kalır.",
      ],
      captions: [
        null,
        [
          "Yukarı çıktıkça enerji artıyor. Alt sırada yedi elektron var. Üst sıraya geçiş için gereken enerjiyi sağdaki aralık gösteriyor.",
          "Bu paketin enerjisi aralıktan küçük. İki bant arasında elektronun geçebileceği bir ara düzey de yok.",
          "Bu modelde ışığın soğurulabileceği başka bir yol yok. Paket yoluna devam ederken yedi elektronun da alt sırada kaldığını görüyorsun.",
        ],
      ],
    },
  );
  publish();
})();
