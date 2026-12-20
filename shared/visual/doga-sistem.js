/* Devre, zamanlama, kontrol ve karar geometrisi. */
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
    "elektrik-muhendisligi",
    "Faz güçleri nasıl toplanır?",
    "Bağlı fazlardan gelen anlık güçleri çemberin ayrı dilimleri olarak birleştir.",
    [
      [
        "Bir fazı izle",
        "Saf dirençli yükte anlık güç sinüsün karesiyle değişir. Tek bir fazın katkısı çevrim içinde sıfıra kadar inebilir.",
      ],
      [
        "Fazları birleştir",
        "İkinci ve üçüncü fazın gerilim açıları 120 derece kaymıştır. Güç katkıları farklı anlarda büyür.",
      ],
      [
        "Toplamı ölç",
        "Dengeli üç fazda sin² terimlerinin toplamı her açıda 3/2'dir. Dilimler el değiştirirken tam çemberin büyüklüğü korunur.",
      ],
    ],
    (p, t) => {
      let a = -Math.PI / 2,
        total = 0;
      p.arc(341, 184, 94, 0, tau, dim, 27);
      (p.choice ? [sea, sun] : [sea, sun, red]).forEach((c, i) => {
        const val = Math.sin(tau * (t + i / 3)) ** 2,
          span = (val * tau) / 1.5;
        p.arc(341, 184, 94, a, a + span, c, 27);
        a += span;
        total += val;
        p.dot(546, 122 + i * 52, 8, c);
        p.text(566, 122 + i * 52, "Faz " + (i + 1) + "   " + fmt(val, 2), 19, white, "left");
      });
      p.text(341, 186, "Σ = " + fmt(total, 2), 24);
      p.text(400, 342, "Eşit tepe gücüne göre bağıl katkılar", 21);
    },
    {
      label: "Devreye bağlı dirençli fazlar",
      options: ["Üç faz", "İki faz"],
      results: [
        "120° kaymış üç eşit fazın anlık güçleri toplamı, tek fazın tepe gücünün 1,5 katında sabit kalır.",
        "Üçüncü faz çıkarıldığında halka artık dolu kalmaz. İki fazın anlık toplam gücü referansın 0,5 ile 1,5 katı arasında değişir.",
      ],
      captions: [
        null,
        [
          "Kadranın tam çevresi tek faz tepe gücünün 1,5 katını gösterir. İki renk iki etkin fazı temsil eder.",
          "Aralarında 120° kayma olan iki fazın anlık güçleri birbirlerinin bütün değişimini karşılayamaz.",
          "Üçüncü faz çıkarıldığında halka artık dolu kalmaz. İki fazın anlık toplam gücü referansın 0,5 ile 1,5 katı arasında değişir.",
        ],
      ],
    },
  );
  add(
    "elektrikli-araclar",
    "Fren anında yüz birimin yolculuğu",
    "80 km/sa hızla giden otomobil dört saniyede düzgün biçimde yavaşlayıp duruyor. Başlangıçtaki hareket enerjisine 100 birim diyelim. Bataryaya giden pay ile aracın üzerinde kalan pay aynı hızda mı değişir?",
    [
      ["Freni izle", "Yolun altındaki işaretler birer saniye arayla aracın merkezinin bulunduğu yerleri gösteriyor. Aralıklar neden küçülüyor?"],
      ["Hızı yarıla", "Hız 40 km/sa olduğunda üst şeritteki sarı kısmı ölç. İlk hareket enerjisinden ne kadar kaldı? Bataryaya dönen payı hesaplarken geride kalan kısmı çıkar."],
      ["Üç payı topla", "Araç durdu. Şimdi alt iki şeridi üstteki 100 birimle karşılaştır. Geri kazanım oranını değiştirince hangi ikisi değişiyor?"],
    ],
    (p, t) => {
      const efficiency = p.choice ? 0.4 : 0.7;
      const travel = u => 2 * u - u * u;
      const x = 96 + 608 * travel(t), v = 1 - t;
      const amount = [100 * v * v, 100 * travel(t) * efficiency, 100 * travel(t) * (1 - efficiency)];
      p.text(32, 30, "Hız   " + fmt(80 * v) + " km/sa", 23, sun, "left");
      p.text(400, 30, fmt(4 * t, 2) + " sn", 23);
      p.text(768, 30, "Geri kazanım   %" + efficiency * 100, 22, sea, "right");
      p.box(24, 143, 752, 20, stone);
      p.box(96, 147, x - 96, 12, "#6de1d46b");
      for (let j = 0; j <= 4; j++) {
        const mark = 96 + 608 * travel(j / 4);
        p.dot(mark, 153, 5, t >= j / 4 ? sea : faint);
        p.line(mark, 163, mark, 174, faint, 2);
        p.text(mark, 189, j, 17, t >= j / 4 ? white : faint);
      }
      p.path([[x-70,121],[x-68,93],[x-51,88],[x-24,65],[x+12,65],[x+43,89],[x+65,95],[x+70,121]], sea, 3, water);
      p.path([[x-42,88],[x-22,70],[x-10,70],[x-10,88]], null, 0, sky);
      p.path([[x-5,70],[x+10,70],[x+34,88],[x-5,88]], null, 0, sky);
      p.box(x-68, 97, 10, 10, red);
      p.box(x+54, 97, 10, 8, sun);
      for (const sign of [-1, 1]) p.wheel(x + 44 * sign, 126, 16, (x - 96) / 16, white, 5);
      p.box(x-20, 104, 40, 19, deep, sea);
      p.box(x-17, 107, 34 * amount[1] / 100, 13, sea);
      p.box(x+20, 110, 4, 7, sea);
      const colors = [sun, sea, red];
      amount.forEach((n, i) => {
        const y = 237 + 56 * i;
        p.text(30, y, ["Hareket", "Batarya", "Kayıp"][i], 22, colors[i], "left");
        p.box(157, y-13, 477, 26, deep);
        p.box(157, y-13, 477 * n / 100, 26, colors[i]);
        for (const j of seq(9)) p.box(156 + 47.7 * (j + 1), y-13, 2, 26, deep);
        p.text(760, y, fmt(n, 1), 24, white, "right");
      });
    },
    {
      label: "Fren enerjisinin geri kazanım oranı",
      options: ["%70", "%40"],
      results: [
        "Hız yarıya indiğinde 25 birim hareket enerjisi kaldı. Bataryaya 52,5 birim dönmüştü. Durduğunda geri kazanılan enerji 70 birime, kayıp 30 birime ulaştı.",
        "Hız yarıya indiğinde hareket enerjisi yine 25 birimdi. Bataryaya 30 birim döndü. Durduğunda batarya 40 birim kazandı, 60 birim geri kazanılamadı.",
      ],
      captions: [null, [
        "Dört saniyelik frenleme aynı. Bu kez hareket enerjisindeki azalmanın %40’ı bataryaya dönüyor. Birinci saniyenin sonundaki konumu işaretle.",
        "İkinci saniyede hız yarıya düştü. 75 birimlik azalmayı iki alt şerit nasıl bölüşüyor?",
        "Kayıp şeridi baştan beri batarya şeridinden daha hızlı uzadı. İki değerin oranı frenleme boyunca değişti mi?",
      ]],
    },
  );
  add(
    "elektronik-muhendisligi",
    "Diyotun içinde iki sınır",
    "Ortadaki şeritte hareket edebilen yükler seyrek. Sarı işaretlere bakarak gerilimin bu şeridi nasıl değiştirdiğini izle.",
    [
      ["Birleşimi bul", "Solda delikler, sağda elektronlar çoğunlukta. Şeritte gördüğün küçük eksi ve artı işaretleri kristale bağlı iyonları gösteriyor."],
      ["Gerilimi artır", "Kaynağın artı ucu p tarafına bağlı. İleri gerilim artarken hareketli yükler birleşime yaklaşıyor. Sarı sınırlar arasındaki uzaklığı izle."],
      ["İlk genişlikle karşılaştır", "İleri yönde enerji engeli azalıyor. Aynı yönde akım hızla büyüyebilir. Çizim genişliğin nasıl değiştiğini gösteriyor, akımın büyüklüğünü ölçmüyor."],
    ],
    (p, t) => {
      // Ani p–n eklemi, eşit katkılama. W / W0 = √(1 − V / Vbi).
      const ratio = Math.sqrt(1 - (p.choice ? -1.25 : .75)*t);
      const w = 80 * ratio;
      p.box(75,103,325,137,"#5e3d43",null,0);
      p.box(400,103,325,137,water,null,0);
      p.box(400-w,103,2*w,137,"#243448",null,0);
      for (const sign of [-1,1]) {
        const col = sign < 0 ? red : sky;
        const terminal = sign * (p.choice ? 1 : -1);
        p.text(400+sign*222,52,(terminal>0 ? "+  " : "−  ") + (sign < 0 ? "p  ·  Delikler" : "n  ·  Elektronlar"),24,col);
        for (let row=0;row<3;row++) {
          const y = 128+row*43;
          for(let i=0;i<8;i++) {
            const u=(i+.5+.16*Math.sin(8*t+i+row*2))/8, x=400+sign*(w+10+(306-w)*u);
            if(sign<0) p.ellipse(x,y,6,6,null,col,3);
            else p.dot(x,y,5,col);
          }
          for(let offset=14; offset<w-4; offset+=26) {
            const x=400+sign*offset;
            p.line(x-6,y,x+6,y,white,2);
            if(sign>0) p.line(x,y-6,x,y+6,white,2);
          }
        }
        p.line(400+sign*w,88,400+sign*w,254,sun,3);
        p.arrow(400,86,400+sign*w,86,sun,3);
        p.dash(400+sign*80,259,400+sign*80,289,faint);
      }
      p.line(400-w,273,400+w,273,sun,5);
      p.text(400,320,"Genişlik   × " + fmt(ratio,2),26,sun);
      p.text(400,362, "Kesikli izler başlangıç sınırları",21,faint);
    },
    {
      label: "Kutuplama",
      options: ["İleri", "Ters"],
      results: [
        "İleri gerilim, yerleşik gerilimin dörtte üçüne ulaştı. İdeal eklem modelinde şeridin genişliği başlangıcın yarısına indi.",
        "Ters gerilimin büyüklüğü yerleşik gerilimin 1,25 katına ulaştı. Şerit ilk genişliğinin 1,5 katına çıktı. Sabit iyonlar yerlerinde kaldı.",
      ],
      captions: [null, [
        "Bu kez kaynağın eksi ucu p tarafında. Başlangıç genişliğini taşıyan kesikli izlere bak.",
        "Ters kutuplamada elektronlar ve delikler birleşimden uzaklaşıyor. Hareketli yüklerin azaldığı bölge genişliyor.",
        "Daha geniş bir bölgede kristale bağlı iyonları görüyorsun. Bu modelde ters gerilim, kırılma bölgesine ulaşmıyor.",
      ]],
    },
  );
  add(
    "kalite-kontrol-ve-istatistiksel-surec-kontrolu",
    "Ölçüm sırasını koruyunca ne görünür?",
    "Her parçanın üst kenarını sarı çizgiyle karşılaştır. Ölçüm başlığı ilerledikçe aşağıda aynı sırayla oluşan noktaları izle. Hangi noktalar sıfırın üstünde kalıyor?",
    [
      [
        "Referansı işaretle",
        "Bu çizimde hedef çaptan 8 mikrometreye kadar sapmaya izin veriliyor. Kesikli çizgiler bu iki sınırı gösteriyor. Küçük farkları görebilmen için çap değişimi büyütüldü.",
      ],
      [
        "Sırayı takip et",
        "İlk beş noktada artı ve eksi sapmalar var. Sonraki beş noktayı sırayla izle. Sarı çizginin üstündeki noktaları say.",
      ],
      [
        "Sinyali yorumla",
        "Son beş çapın tümü hedefin üzerinde. Hiçbiri şartnameyi aşmıyor. Ölçüm düzenini ve makine ayarını incelemeye değer mi? Daha uzun bir seriden ne öğrenirsin?",
      ],
    ],
    (p, t) => {
      const d = [-2,3,-3,2,-1,...(p.choice ? [-2,3,-1,2,-3] : [4,6,7,5,6])];
      const X = i => 94 + 68*i;
      const elapsed = 9*t, n = Math.floor(elapsed), x = X(elapsed);
      const value = v => (v>0 ? "+" : "−") + Math.abs(v);
      const recent = d.slice(5, n+1);
      const count = recent.filter(v => v > 0).length;
      p.box(60,139,680,19,stone,null,8);
      for (const i of seq(10)) {
        const r = 20 + d[i];
        p.dot(X(i),139-r,r,i<=n ? sky : deep,dim,2);
        p.arc(X(i),139-r,r-4,3.45,5.12,i<=n ? white : dim,2);
        p.dot(X(i),139-r,6,deep);
      }
      p.line(60,99,740,99,sun,2);
      p.dash(60,83,740,83,faint);
      p.dash(60,115,740,115,faint);
      p.box(x-19,53,38,12,sea);
      p.line(x-9,65,x,78,sea,2);
      p.line(x+9,65,x,78,sea,2);
      const Y = v => 251 - 6*v;
      if (recent.length) {
        p.box(X(5)-26,Y(8),X(n)-X(5)+52,48,sea+"24");
        p.box(X(5)-26,Y(0),X(n)-X(5)+52,48,red+"19");
      }
      for (const v of [-8,0,8]) {
        if (v) p.dash(63,Y(v),737,Y(v),faint);
        else p.line(63,Y(v),737,Y(v),sun,2);
        p.text(35,Y(v),v ? value(v) : "0",17,faint);
      }
      p.line(x,158,x,308,dim,2);
      for (const i of seq(n+1)) {
        const color = i<5 ? sky : sea;
        if (i>0) p.line(X(i-1),Y(d[i-1]),X(i),Y(d[i]),color,3);
        p.dot(X(i),Y(d[i]),8,color,white);
        if (i>=5) p.text(X(i), d[i]>0 ? 182 : 321, value(d[i]), 21, white);
      }
      p.text(55,29,"Şartname  ·  hedef ±8 µm",21,faint,"left");
      p.text(740,29, recent.length ? "Hedef üstünde  " + count + " / " + recent.length : "Son beş parçayı izle",21,sea,"right");
      p.text(400,352,(n+1)+". parça   ·   Hedeften sapma  "+value(d[n])+" µm",23,white);
    },
    {
      label: "Son beş parçanın üretim dizisi",
      options: ["Hedefin üzerinde kümelenme", "Hedef çevresinde değişim"],
      results: [
        "Son beş parçanın beşi de hedefin üzerinde kalır. Bu sıra, sınır içinde bile olası bir merkez kaymasını araştırmaya değer kılar.",
        "Son beş sapma −2, +3, −1, +2 ve −3 µm’dir. Hedefin aynı tarafında süren önceki kümelenme kaybolur.",
      ],
      captions: [
        null,
        [
          "İlk beş ölçüm ve sarı hedef çizgisi her iki seçenekte aynıdır.",
          "Son beş parçanın üst kenarlarını sırayla hedefin iki yanında bul.",
          "Son beş sapma −2, +3, −1, +2 ve −3 µm’dir. Hedefin aynı tarafında süren önceki kümelenme kaybolur.",
        ],
      ],
    },
  );
  add(
    "kontrol-kurami",
    "Önce varan mı önce durulur?",
    "İki göstergenin hedefi 100. İbreleri izlerken altta bıraktıkları izlere bak. İlk kez 100’e değen ibreyle 98–102 aralığına girip orada kalan ibre aynı mı?",
    [
      ["Hedefi işaretle", "Doğal frekansı 1 rad/sn olan iki sistem aynı anda hareket ediyor. Kadranlardaki sarı çizgiler ve alttaki kesikli çizgi 100’ü gösteriyor."],
      ["İlk tepeyi oku", "Sol ibrenin en uzağa gittiği konumda bir işaret kalıyor. İbre geri dönerken izdeki ilk tepeyi bul."],
      ["Son geçişi bul", "Alt şeritlerde sarı çizgi çevresindeki 98–102 bandına bak. Soldaki iz oraya ilk kez girdikten sonra kaç kez daha dışarı taşıyor?"],
    ],
    (p, t) => {
      const time = 16 * t, z = p.choice ? 0.7 : 0.26, b = Math.sqrt(1 - z * z);
      const outputs = [
        u => 100 * (1 - Math.exp(-z * u) * (Math.cos(b * u) + z * Math.sin(b * u) / b)),
        u => 100 * (1 - (1 + u) * Math.exp(-u)),
      ];
      const angle = val => Math.PI * (1 + val / 160);
      const peak = Math.PI / b;
      outputs.forEach((output, i) => {
        const x = 203 + 394 * i, y = 167, c = i ? sea : red;
        const pt = (v, r) => [x + r * Math.cos(angle(v)), y + r * Math.sin(angle(v))];
        const val = output(time);
        p.text(x, 28, i ? "Kritik sönüm   1" : "Sönüm   " + (p.choice ? "0,70" : "0,26"), 22, c);
        p.arc(x, y, 104, Math.PI, tau, stone, 9);
        p.arc(x, y, 104, Math.PI, angle(val), c, 9);
        for (const v of seq(17).map(k => k * 10))
          p.line(...pt(v, v % 20 ? 91 : 85), ...pt(v, 99), faint, 2);
        p.line(...pt(100, 79), ...pt(100, 119), sun, 5);
        p.arrow(x, y, ...pt(val, 94), c, 5, 12);
        if (i === 0 && time >= peak) p.dot(...pt(output(peak), 104), 6, white, deep, 2);
        p.dot(x, y, 8, white);
        p.text(x, 197, fmt(val, 1), 26, c);
        const X = u => x - 169 + u * 338 / 16, Y = v => 329 - v * 0.67;
        p.box(X(0), 225, 338, 106, deep, dim, 8);
        p.box(X(0), Y(102), 338, Y(98) - Y(102), "#ffd77a82", null, 0);
        p.dash(X(0), Y(100), X(16), Y(100), sun);
        p.trace(u => [X(u), Y(output(u))], 0, time, c, 3, 120);
        p.dot(X(time), Y(val), 5, white);
      });
      p.text(30, 366, fmt(time, 1) + " sn", 22, white, "left");
      p.text(345, 366, "Hedef  100", 22, sun);
      p.text(770, 366, time < peak ? "İlk tepe bekleniyor" : "Sol tepe   " + fmt(outputs[0](peak), 1), 22, red, "right");
    },
    {
      label: "Sol kadranın sönüm oranı",
      options: ["0,26", "0,70"],
      results: [
        "Soldaki ilk tepe 142,9 oldu. Sağ ibre yaklaşık 5,83 saniyede 98’e ulaştı ve bantta kaldı. Sol ibrenin kalıcı olarak banda girmesi yaklaşık 14 saniye sürdü.",
        "Soldaki ilk tepe 104,6’ya indi. İki ibre de yaklaşık altı saniyede banda yerleşti. Soldaki gösterge hedefi aştı, sağdaki ise hep aşağıdan yaklaştı.",
      ],
      captions: [null, [
        "Soldaki sönüm oranı artık 0,70. İki ibreyi birlikte izle. İlk kez 100’e gelmeden önce aralarındaki fark nasıl değişiyor?",
        "Sol ibrenin ucunda kalan beyaz işaret ile 100 çizgisi arasındaki açıklığı önceki denemenle karşılaştır.",
        "Şeritlerin son bölümlerinde iki iz neredeyse aynı görünüyor. İlk altı saniyeye geri dönüp hangisinin hedefi aştığını bul.",
      ]],
    },
  );
  add(
    "kuyruk-kurami-ve-benzetim",
    "Beşinci yolcunun sırası ne zaman gelir?",
    "Sarı halkalı beşinci yolcuyu izle. Alttaki zaman çizgisinde sarı bölüm beklemeyi, turkuaz bölüm gişedeki işlemi gösteriyor. Her birim bir dakika.",
    [
      [
        "İlk yolcuyu izle",
        "İlk yolcu geldiğinde gişe boş. İşlemi üç dakika sürüyor. Bu sırada gelenlerin kaç numaralı yolcuyu beklediğine dikkat et.",
      ],
      [
        "Sarı bölümü ölç",
        "Beşinci yolcu 5,5’inci dakikada geliyor. Dördüncü yolcunun işlemi tamamlanana dek sarı çizgi uzuyor. Gişeye geçtiği anda bekleme sona eriyor.",
      ],
      [
        "Son iki varışı karşılaştır",
        "Beşinci yolcu ancak 10. dakikada gişeye geçiyor. Altıncı yolcu 13. dakikada geldiğinde ise gişe boş. İkisinin bekleme süresini belirleyen, geliş anlarında önlerinde kalan iş miktarı.",
      ],
    ],
    (p, t) => {
      const arr = [0, 1, 2, 5, 5.5, 13],
        dur = p.choice ? [1, 1, 1, 1, 1, 1] : [3, 2, 2, 3, 2, 2],
        sim = 15 * t;
      let prev = 0;
      const records = arr.map((a, i) => {
        const start = Math.max(a, prev);
        prev = start + dur[i];
        return { a, start, end: prev };
      });
      const active = records.find(r => r.start <= sim && sim < r.end);
      // İşlem sürerken gişenin üzerinde kalan süreyi göster.
      p.box(493,32,94,10,dim);
      if (active) p.box(493,32,94*(active.end-sim)/(active.end-active.start),10,sea);
      p.box(491, 88, 97, 127, stone, faint, 6);
      p.box(501,98,77,52,deep);
      p.text(540,124,active ? fmt(active.end-sim)+" dk" : "Boş",19,sea);
      p.text(540, 68, "Gişe", 21);
      p.text(675, 112, "Çıkış", 20, sky);
      p.line(77, 221, 715, 221, dim, 3);
      let queue = 0;
      records.forEach((r, i) => {
        if (sim < r.a) return;
        let x,
          y = 184,
          c;
        if (sim < r.start) {
          queue++;
          x = 474 - 55 * queue;
          c = sun;
        } else if (sim < r.end) {
          x = 519 + 30 * phase(sim, r.start, r.end);
          c = sea;
        } else {
          x = 631 + (i % 3) * 44;
          y = 155 + Math.floor(i / 3) * 44;
          c = sky;
        }
        if (i === 4) p.ellipse(x, y, 20, 20, null, sun, 3);
        p.dot(x, y, 15, c);
        p.text(x, y, i + 1, 16, deep);
      });
      const fifth = records[4],
        wait = Math.max(0, Math.min(sim, fifth.start) - fifth.a),
        service = Math.max(0, Math.min(sim, fifth.end) - fifth.start),
        xAt = (minute) => 85 + 42 * minute;
      p.text(80, 70, "Zaman  " + fmt(sim) + " dk", 24, white, "left");
      p.text(80, 108, "Sırada  " + queue, 22, faint, "left");
      if (sim >= fifth.a) {
        const until = Math.max(0, fifth.start-sim);
        p.text(80,32,until > 0 ? "5. yolcunun önünde  "+fmt(until)+" dk iş" :
          sim < fifth.end ? "5. yolcu gişede" : "5. yolcu ayrıldı",22,sun,"left");
        p.line(xAt(fifth.a),246,xAt(fifth.a),281,sun,2);
        if (sim >= fifth.start) p.line(xAt(fifth.start),246,xAt(fifth.start),281,sea,2);
      }
      p.line(85, 273, 715, 273, dim, 9);
      for (let i = 0; i <= 15; i++) {
        p.line(xAt(i), 282, xAt(i), 289, faint);
        if (i % 5 === 0) p.text(xAt(i), 309, i, 20, faint);
      }
      if (wait) p.line(xAt(fifth.a), 273, xAt(fifth.a + wait), 273, sun, 12);
      if (service) p.line(xAt(fifth.start), 273, xAt(fifth.start + service), 273, sea, 12);
      if (sim >= fifth.a) p.text(400,241,"Geliş  5,5" + (sim >= fifth.start ? "    ·    Başlangıç  "+fifth.start : "") +
        (sim >= fifth.end ? "    ·    Çıkış  "+fifth.end : ""),20,white);
      p.dot(xAt(sim), 273, 8, white);
      p.text(400, 358, "5. yolcu   ·   " + (sim < fifth.a ? "Henüz gelmedi" : "Bekleme  " + fmt(wait) + " dk"), 25, sun);
    },
    {
      label: "Gişedeki işlem süresi",
      options: ["Kayıtlı işlem süreleri", "Her işlem bir zaman birimi"],
      results: [
        "Beşinci kişi 5,5’te gelir, hizmeti 10’da başlar. Tek gişede 4,5 zaman birimi bekler.",
        "Herkesin işlemi bir birim sürünce beşinci kişi 5,5’te gelip 6’da hizmete başlar. Beklemesi 0,5 birime iner.",
      ],
      captions: [
        null,
        [
          "Aynı altı kişi aynı anlarda gelir. Bu kez bütün işlemler bir zaman birimi sürer.",
          "Beşinci kişi geldiğinde gişede dördüncü kişinin işlemi henüz bitmemiştir.",
          "Herkesin işlemi bir birim sürünce beşinci kişi 5,5’te gelip 6’da hizmete başlar. Beklemesi 0,5 birime iner.",
        ],
      ],
    },
  );
  add(
    "mekatronik-muhendisligi",
    "Dönen mil ne zaman bir sayıma değer?",
    "Açısal konumu sürekli değişen bir enkoder diskini sabit algılayıcıdan geçir.",
    [
      [
        "İşareti seç",
        "Disk çevresindeki on iki eş aralıklı başlangıç çizgisi, tur başına on iki sayım üretir.",
      ],
      [
        "Aralığı geç",
        "Mil iki çizgi arasında da hareket eder. Yeni bir kenar algılayıcıyı geçtiğinde sayım bir artar.",
      ],
      [
        "Çözünürlüğü ölç",
        "Bir sayım 30 dereceye karşılık gelir. Yalnız kümülatif kenar sayısını kullanan kestirim ara konumu bu adım içinde ayırt edemez.",
      ],
    ],
    (p, t) => {
      const marks = p.choice ? 24 : 12;
      const a = tau * t,
        x = 326,
        y = 185;
      p.dot(x, y, 102, stone, sky, 3);
      for (const i of seq(marks)) {
        const q = a + (tau * i) / marks;
        p.line(
          x + 69 * Math.cos(q),
          y + 69 * Math.sin(q),
          x + 99 * Math.cos(q),
          y + 99 * Math.sin(q),
          i === 0 ? red : sea,
          5,
        );
      }
      p.path(
        [
          [439, y],
          [460, y - 9],
          [460, y + 9],
        ],
        null,
        0,
        sun,
      );
      p.dot(x, y, 9, sun);
      p.labelPair(585, 163, Math.floor(marks * t + 1e-8) + " sayım", fmt(t * 360, 0) + "° gerçek açı", sun);
      p.text(400, 345, "Açısal adım = 360° / " + marks, 23);
    },
    {
      label: "Kodlayıcı diskindeki çizgi sayısı",
      options: ["12 çizgi", "24 çizgi"],
      results: [
        "Tur başına on iki sayımda iki kenar arasındaki açı 30° olur.",
        "Çizgi sayısı iki katına çıkınca bir turda 24 kenar sayılır. Ara konumu sınırlayan açısal adım 15°’ye iner.",
      ],
      captions: [
        null,
        [
          "Disk üzerinde eş aralıklı yirmi dört çizgi bulunur.",
          "Sabit sarı algılayıcının yanından geçen kenarları biriktir.",
          "Çizgi sayısı iki katına çıkınca bir turda 24 kenar sayılır. Ara konumu sınırlayan açısal adım 15°’ye iner.",
        ],
      ],
    },
  );
  add(
    "otonom-araclar-ve-iha",
    "Arabanın izini ne kadar daraltabilirsin?",
    "Müze koridorunda her metreyi tekerlek dönüşlerinden kestir. Beyaz nokta tahmini, turkuaz çizgi her iki yönde bir standart sapmayı gösteriyor.",
    [
      ["İki konumu ayır", "Araba ile beyaz nokta birlikte yola çıkıyor. Mavi çizgi, gerçek konumu görebilmen için çizildi. Arabanın kendi sayacında bu bilgi yok."],
      ["Tekerlek sayacını izle", "Bu yolculukta tekerlek sayacı fazla yol yazıyor. Araba altıncı metreye yaklaştıkça tahmin ne kadar öne geçti? Aralığın genişliğine de bak."],
      ["Zemin işaretini oku", "Sayaç 6,6 m derken işaret 6 m gösterdi. Ölçüme %80 ağırlık verildi. Tahmin 6,12 metreye çekildi. Sonraki metrelerde yeni bilgi gelmiyor."],
    ],
    (p, t) => {
      const distance = 10*t, known = !p.choice && t >= .6;
      // Her metrede süreç varyansı 0,5 m² artar. 6. metrede P = 4 m²,
      // ölçüm varyansı 1 m². Tek bir skaler güncelleme yapılıyor.
      const estimate = 1.1*distance - (known ? .48 : 0);
      const sigma = Math.sqrt(known ? .8 + .5*(distance-6) : 1 + .5*distance);
      const X = value => 105 + 46*value, x = X(distance), center = X(estimate);
      p.box(28,88,744,136,deep,dim,12);
      for (let i=0; i<5; i++) {
        const u=105+148*i;
        p.box(u-49,101,98,83,water,dim,6);
        p.path([[u-12,105],[u+12,105],[u+39,179],[u-39,179]],null,0,"#ffda7c12");
        p.line(u-12,106,u+12,106,sun,3);
        if(i%2) p.path([[u-16,167],[u,133],[u+16,167]],sea,3,"#66d7e343");
        else p.dot(u,151,15,"#ffc57533",sun,2);
      }
      p.line(51,206,746,206,faint,3);
      for(let i=0;i<=13;i++) {
        p.line(X(i),207,X(i),i%2 ? 215 : 222,dim,2);
        if(i%2===0) p.text(X(i),246,String(i),19,faint);
      }
      const m = X(6);
      p.path([[m,209],[m-10,225],[m+10,225]],sun,2,sun);
      if (p.choice) p.box(m-15,209,30,19,stone);
      p.cart(x,194,57,sky,14*t);
      p.dash(x,211,x,308,sky);
      p.line(center-46*sigma,285,center+46*sigma,285,sea,7);
      for(const edge of [-1,1]) p.line(center+edge*46*sigma,271,center+edge*46*sigma,299,sea,3);
      p.dot(center,285,8,white);
      p.text(33,51,"Konum  " + fmt(distance,1) + " m",24,sky,"left");
      p.text(768,51,"Tahmin  " + fmt(estimate,2) + " ± " + fmt(sigma,2) + " m",24,sea,"right");
      p.text(400,351,t < .6 ? "Yeni ölçüm bekleniyor" : known ? "6. metrede tahmin düzeltildi" : "İşaret örtülü kaldı",23,white);
    },
    {
      label: "Zemindeki konum işaretinin okunması",
      options: ["İşaret okunuyor", "İşaret örtülü"],
      results: [
        "İşaret okununca hata payı 2 metreden yaklaşık 0,89 metreye düştü. Onuncu metreye gelindiğinde tahmin 10,52 m, hata payı 1,67 m oldu.",
        "Düzeltme yapılmadı. Araba 10 metre ilerlediğinde sayaç 11 metreyi gösterdi. Hata payı yaklaşık 2,45 metreye çıktı.",
      ],
      captions: [null, [
        "Bu kez altıncı metredeki işaret kapalı. Tekerlek sayacının tek başına ne söyleyeceğini tahmin et.",
        "Turkuaz çizgi iki yana uzuyor. Mavi kılavuz ile beyaz nokta arasındaki açıklığı da izle.",
        "İşaretin üzerindeki örtü okumayı engelledi. Beyaz nokta önde kaldı ve belirsizlik artmayı sürdürdü.",
      ]],
    },
  );
  add(
    "plc-hidrolik-pnomatik-cnc-cadcam",
    "Geçen parça kayıtta görünecek mi?",
    "Bu geçiş 100 milisaniye sürüyor. Işık demeti kesildiğinde algılayıcı hemen yanar. Denetleyici ise yalnızca alttaki dairelerin belirttiği anlarda okur. Sarı ışığın yanmasıyla kayda geçmesi arasında fark var mı?",
    [
      ["Saati başlat", "Parçanın ortasını izleyen düşey çizgi alt cetvelde zamanı gösteriyor. Her küçük daire bir okuma anı. Önce iki komşu daire arasındaki süreyi bul."],
      ["İki sırayı karşılaştır", "Işık kesilince sürekli iz sarıya döner. Okuma çizgisinde bu aralığa düşen noktaları say. Parça çıktıktan sonra son kayıt hemen değişti mi?"],
      ["Belleği kontrol et", "Son kayıt boş olsa da geçmişteki sarı nokta yerinde duruyor. Denetleyicinin yalnızca son değerini okusan geçişi anlayabilir miydin?"],
    ],
    (p, t) => {
      const n = p.choice ? 5 : 10, on = v => v >= 0.425 && v <= 0.575;
      const X = v => 110 + v * 580, x = X(t), done = Math.floor(t * n);
      const seen = on(done / n);
      p.text(28, 27, "Algılayıcı  " + (on(t) ? "1" : "0"), 22, on(t) ? sun : white, "left");
      p.text(400, 27, fmt(t * 100, 1) + " ms", 23);
      p.text(771, 27, "Son kayıt  " + (seen ? "1" : "0"), 22, seen ? sun : sky, "right");
      p.box(38, 152, 724, 42, deep, dim, 21);
      for (const j of seq(15)) p.wheel(64 + j * 48, 173, 15, 580 * t / 15, faint, 4);
      p.box(381, 55, 38, 29, stone, faint, 7);
      p.dot(400, 69, 8, on(t) ? sun : sky);
      p.box(x - 43.5, 109, 87, 43, sea, null, 4);
      p.box(x - 12, 109, 24, 43, "#309284", null, 0);
      p.line(400, 85, 400, on(t) ? 109 : 152, on(t) ? sun : sky, 4);
      if (on(t)) p.glow(400, 109, 10, sun);
      p.box(X(.425), 215, 87, 100, "#ffd77a16", null, 3);
      p.line(X(0), 244, X(1), 244, dim, 2);
      p.text(90, 239, "Işık", 19, faint, "right");
      p.text(90, 287, "Kayıt", 19, faint, "right");
      p.line(X(0), 244, Math.min(X(.425), x), 244, sky, 4);
      if (t >= .425) p.path([[X(.425),244],[X(.425),219],[Math.min(X(.575),x),219]], sun, 4);
      if (t >= .575) p.path([[X(.575),219],[X(.575),244],[x,244]], sky, 4);
      p.dash(x, 151, x, 309, white);
      let count = 0;
      for (const j of seq(n + 1)) {
        const active = j <= done, pos = X(j / n), yes = on(j / n);
        if (yes && active) count++;
        p.dot(pos, 287, 11, !active ? deep : yes ? sun : sky, j === done ? white : dim, 2);
        if (j % (n / 5) === 0) p.text(pos, 322, j * (100 / n), 18, faint);
      }
      p.text(400, 366, "Okuma aralığı   " + 100 / n + " ms      Dolu kayıt   " + count, 22, white);
    },
    {
      label: "Bir geçiş boyunca örnekleme aralıkları",
      options: ["On aralık", "Beş aralık"],
      results: [
        "Işık 42,5 ile 57,5 ms arasında kesildi. 50 ms’deki okuma bu aralığa denk geldi. Bir kayıt dolu, on kayıt boş. Bellek 60 ms’de yeniden sıfırlandı.",
        "40 ms’de henüz parça gelmemişti. 60 ms’de çoktan geçmişti. Algılayıcı 15 ms boyunca yanmasına rağmen altı okumanın tümü boş kaldı.",
      ],
      captions: [null, [
        "Okumalar artık 20 milisaniye aralıklı. Beş aralıkta, başlangıç ve bitişi birlikte sayınca kaç okuma anı var?",
        "Parçanın ortası ışığın tam altında. Canlı değer 1 iken son kaydın 0 olmasını bir önceki okuma anıyla açıkla.",
        "Üst sıradaki sarı çizginin altına bak. Hangi iki okumanın arasına bir okuma daha eklesen bu geçişi yakalardın?",
      ]],
    },
  );
  add(
    "robotik-ve-kinematik",
    "Aynı noktaya iki dirsek yolu",
    "Eşit uzunluktaki iki çubukla aynı hedefe eriş. Dirseği yansıtınca uç noktanın yerinde kaldığını gör.",
    [
      [
        "İki çember çiz",
        "Dirseğin tabana ve hedefe olan uzaklığı bir kol boyudur. Bu koşullar iki eş yarıçaplı çemberle gösterilir.",
      ],
      [
        "Kesişimleri bul",
        "İki çember kesiştiğinde iki olası dirsek noktası vardır. Seçtiğin çözümde iki kol bu noktada birleşir.",
      ],
      [
        "Sınıra yaklaş",
        "İki çember birbirine dıştan teğet olduğunda kol dümdüz uzanır. Dirseğin gelebileceği tek bir nokta kalır. İki başlangıçta da son konum aynı. İzler nasıl farklılaşıyor?",
      ],
    ],
    (p, t) => {
      const A = 222,
        Y = 192,
        L = 127,
        X = A + 100 + 154 * t,
        m = (A + X) / 2,
        h = Math.sqrt(Math.max(0, L * L - ((X - A) / 2) ** 2)),
        el = Y + (p.choice ? 1 : -1) * h;
      p.ellipse(A, Y, L, L, null, dim);
      p.ellipse(X, Y, L, L, null, dim);
      p.dash(m, Y - h, m, Y + h, sky);
      const sign = p.choice ? 1 : -1;
      p.trace(v => {
        const offset = 50 + 77 * v;
        return [A + offset, Y + sign * Math.sqrt(Math.max(0, L ** 2 - offset ** 2))];
      }, 0, t, sun, 4);
      p.dot(A + 50, Y + sign * Math.sqrt(L ** 2 - 50 ** 2), 6, sun);
      p.text(695, 139, "İki dirsek", 18);
      p.text(695, 164, "arası", 18);
      p.text(695, 205, fmt(2 * h, 0) + " birim", 21, sky);
      p.line(635, 238, 755, 238, dim, 5);
      p.line(635, 238, 635 + 120 * h/L, 238, sky, 5);
      p.path(
        [
          [A, Y],
          [m, el],
          [X, Y],
        ],
        sea,
        9,
      );
      p.dot(A, Y, 10, white);
      p.dot(m, el, 11, sun);
      p.dot(m, 2 * Y - el, 6, null, sky);
      p.dot(X, Y, 10, red);
      p.text(400, 352, "Taban–hedef aralığı / kol boyu   " + fmt((X - A) / L, 2), 20);
    },
    {
      label: "Dirsek konumu",
      options: ["Üst çözüm", "Alt çözüm"],
      results: [
        "Dirsek üst kesişimi izler. Hedef uzaklaştıkça dirsek aşağı inip tam uzamada taban ile hedef arasındaki doğruya oturur.",
        "Dirsek alt kesişimden yukarı çıkar. Hedef iki kol boyu uzağa eriştiğinde iki çözüm aynı düz kolda buluşur.",
      ],
    },
  );
  add(
    "sinyal-isleme-ve-modulasyon",
    "İki dalga aynı kaydı bırakabilir mi?",
    "İki kalem iki saniye boyunca aynı kâğıda yazıyor. Mavi kalem saniyede bir, mercan kalem üç kez salınıyor. Alttaki kayıt şeridinde yalnızca ölçüm anları var.",
    [
      ["Kalemleri izle", "İlk kalem yukarı, ikincisi aşağı gidiyor. Soldan başlayan dik çizgi kâğıdı tararken ilk çeyrek saniyenin sonunda kalemlerin nerede buluştuğuna bak."],
      ["Ölçümü işaretle", "Her ölçümde sarı nokta mavi eğrinin, içi boş halka mercan eğrinin yüksekliğini alıyor. İki işaret aynı yerdeyse altta tek bir halkalı nokta beliriyor."],
      ["Kaydı tek başına oku", "İkinci saniyenin sonuna da bir ölçüm koyduk. Şeride bakarak hangi kalemin hangi izi bıraktığına karar verebilir misin?"],
    ],
    (p,t) => {
      const count=p.choice ? 16 : 8, stop=2*t;
      const X=s=>68+336*s, Y=v=>157-75*v;
      const slow=s=>wave(s), fast=s=>-wave(3*s);
      for(const [x,col,name] of [[66,sky,"1 Hz"],[222,red,"3 Hz"]]) {
        p.line(x,35,x+30,35,col,4);
        if(col===sky)p.dot(x+15,35,6,sun);
        else p.ellipse(x+15,35,8,8,deep,red,3);
        p.text(x+45,35,name,21,col,"left");
      }
      p.text(745,35,fmt(stop,3)+" s",23,white,"right");
      for (const i of [-1,0,1]) {
        p.text(34,Y(i),i,20,faint);
        p.line(68,Y(i),740,Y(i),i ? dim : faint);
      }
      for(const i of seq(count+1)) {
        const x=X(2*i/count);
        p.dash(x,66,x,247,dim);
        p.line(x,294,x,302,dim,2);
      }
      for(const i of seq(5)) p.text(X(i/2),268,fmt(i/2)+" s",19,faint);
      p.trace(s=>[X(s),Y(slow(s))],0,2,sky+"61",3,256);
      p.trace(s=>[X(s),Y(fast(s))],0,2,red+"58",3,256);
      p.trace(s=>[X(s),Y(slow(s))],0,stop,sky,4,192);
      p.trace(s=>[X(s),Y(fast(s))],0,stop,red,3,256);
      p.line(X(stop),62,X(stop),245,white,2);
      p.glow(X(stop),Y(slow(stop)),9,sky);
      p.glow(X(stop),Y(fast(stop)),9,red);
      p.box(42,290,724,56,deep,dim,9);
      let both=0,total=0;
      for(const i of seq(count+1)) {
        const s=2*i/count,x=X(s),a=slow(s),b=fast(s),same=Math.abs(a-b)<1e-8;
        if(s>stop+1e-9){p.dot(x,318,3,dim); continue;}
        total++; if(same)both++;
        if(!same)p.dash(x,Y(a),x,Y(b),white);
        for(const [yy,r] of [[157,75],[318,17]]) {
          p.dot(x,yy-a*r,5.5,sun,deep,1);
          p.ellipse(x,yy-b*r,9,9,null,red,3);
        }
      }
      p.text(402,373,"Çakışan ölçümler   "+both+" / "+total,22,sun);
    },
    {
      label:"Örnekleme hızı",
      options:["4 Hz","8 Hz"],
      results:[
        "İki uç dâhil 9 ölçümün 9’u çakıştı. Kalemler arada ayrı yollar izlese de her çeyrek saniyede aynı yüksekliğe döndü. Bu kayıt tek başına frekansı belirlemiyor.",
        "17 ölçümün 9’u çakıştı. Eklenen 8 ölçümde halka ile nokta sıfırın karşı taraflarında kaldı. 1 Hz ile 3 Hz’i artık ayırt edebilirsin.",
      ],
      captions:[null,[
        "Kalemler aynı hızlarda. Şimdi iki eski ölçümün tam ortasına bir ölçüm daha koy. Saniyenin sekizde birinde sıfırın üstünde hangi kalem var?",
        "İki yükseklik farklıysa kesikli beyaz çizgi aralarını gösteriyor. Kayıt şeridinde sarı nokta ile boş halkanın ayrıldığı sütunları say.",
        "Bir tam saniyelik deseni ikinci saniyede de bul. Çeyrek saniyelerdeki ortak ölçümler duruyor. Aralarına eklenen ölçümler hangi bilgiyi geri getirdi?",
      ]],
    },
  );
  add(
    "uretim-planlama-ve-endustri-muhendisligi",
    "Sipariş küçülünce stokta ne değişir?",
    "Sabit tüketimli bir depoda aynı talebi büyük ve küçük partilerle karşıla.",
    [
      [
        "Rafı doldur",
        "Mal anlık partilerle gelir, tüketim ise sabittir. Teslim gecikmesi ve güvenlik stoku bu çizimde yoktur.",
      ],
      [
        "Rafı boşalt",
        "Her kutu satıldığında soldaki rafı ve sağdaki izi birlikte oku. Anında teslimat dik bir sıçrama yaratır. Satış sürdükçe aşağı inen çizgi bir testere dişini tamamlar.",
      ],
      [
        "Döngü ortalamasını say",
        "Her çevrimde stok eşit hızla azalır. Bu yüzden zamana göre ortalama stok en yüksek ve en düşük düzeyin tam ortasındadır. Kesikli çizginin yerini iki teslimat büyüklüğü için karşılaştır.",
      ],
    ],
    (p, t) => {
      const batch = p.choice ? 8 : 16,
        used = 32 * t,
        stock = used === 32 ? 0 : batch - (used % batch);
      for (const i of seq(16)) {
        const x = 66 + (i % 4) * 59, y = 234 - Math.floor(i / 4) * 48;
        p.box(x,y,48,41,deep,dim);
        const height = 41 * phase(stock,i,i+1);
        if (height > 0) {
          p.box(x,y + 41 - height,48,height,sun);
          if (height>8) p.line(x+24,y+43-height,x+24,y+38,"#c18742",5);
        }
      }
      p.line(57,280,306,280,faint,3);
      const X = val => 379 + 10.8 * val, Y = count => 280 - 12 * count;
      p.line(X(0),Y(0),X(32),Y(0),faint,2);
      p.line(X(0),Y(0),X(0),Y(17),faint,2);
      for (const level of [0,8,16]) p.text(354,Y(level),level,18,faint);
      p.dash(X(0),Y(batch/2),X(32),Y(batch/2),sky);
      const path = [[X(0),Y(batch)]];
      for (let v=0; v<used; v+=batch) {
        const end = Math.min(v+batch,used);
        p.path([[X(v),Y(0)],[X(v),Y(batch)],[X(end),Y(batch-end+v)],[X(end),Y(0)]],null,0,sun+"30");
      }
      for (let v=batch; v<=used && v<32; v+=batch) path.push([X(v),Y(0)],[X(v),Y(batch)]);
      path.push([X(used),Y(stock)]);
      p.path(path,sea,4);
      p.dot(X(used),Y(stock),6,sun);
      const shipments = Math.min(32/batch,1+Math.floor(used/batch));
      for (const i of seq(shipments)) {
        p.dot(X(i*batch),Y(batch),6,sky,white);
        p.text(X(i*batch),302,i*batch,18,faint);
      }
      p.text(X(32),302,"32",18,faint);
      p.text(182,54,"Stok  " + fmt(stock),21,sun);
      p.text(563,54,"Toplam satış  " + fmt(used),21);
      p.text(400, 354, "Parti  " + batch + "     ·     Teslimat  " + shipments + "     ·     Çevrim ortalaması  " + batch / 2, 22);
    },
    {
      label: "Sipariş partisi",
      options: ["16 birim", "8 birim"],
      results: [
        "Her teslimatta stok 16’ya çıkar, ardından sabit hızla tükenir. Bir çevrim boyunca ortalama stok 8 birimdir.",
        "Stok 8’er birimle daha sık yenilenir. Testere dişlerinin yüksekliği ve çevrim ortalaması yarıya iner, ortalama stok 4 birim olur.",
      ],
    },
  );
  add(
    "yazilim-muhendisligi",
    "Bir biletin iki yolu",
    "Müze bileti kasada satılıyor, kapıda okutuluyor. Sarı çerçeve değişikliğin yapıldığı yeri gösteriyor. Bir okun ucundaki parça, okun çıktığı parçayı kullanıyor.",
    [
      ["Bilet numarasını değiştir", "Numaranın başına M harfi geldi. Satış kaydını yazan kod da kapıdaki okuma yazılımı da bu numarayı alıyor. İki koldan birini seçip ilk durağını bul."],
      ["Doğrudan kullananı bul", "M053 kodunun sonundaki üç rakamı saklayan bir kayıt ile dört karakteri birden arayan bir okuyucu düşün. Hangi ikisini birlikte denersin?"],
      ["Son kullanıcıya ulaş", "Kayıt 053’ü sakladı. Okuyucu M053 arıyor. Tek bir satış görüyorsun ama kapı kapalı. Hangi deneme farkı ortaya çıkardı?"],
    ],
    (p,t) => {
      // WebKit’te önceki karenin izi kalmasın diye zemini de her karede boya.
      p.c.fillStyle = "#10202b";
      p.c.fillRect(0, 0, 800, 400);
      const from=p.choice?1:0;
      const nodes=[[109,190,"Bilet"],[371,108,"Kayıt"],[371,282,"Okuma"],[669,85,"Gün sonu"],[669,198,"Kasa"],[669,311,"Giriş"]];
      const links=[[0,1],[0,2],[1,3],[1,4],[2,5]];
      const depth=[0,1,1,2,2,2].map((d,j)=>from ? (j===1 ? 0 : [3,4].includes(j) ? 1 : -1) : d);
      const now=phase(t,0,0.88)*(from?1:2), lit=i=>depth[i]>=0&&depth[i]<=now;
      p.text(398,27,from?"Kayıt değişti   ·   Satış saati eklendi":"Biçim değişti   ·   053 → M053",22,sun);
      for(const [i,j] of links){
        const [x,y]=nodes[i], [xx,yy]=nodes[j], d=depth[i];
        const start=x+74, end=xx-90;
        const point=u=>[mix(start,end,u),mix(y,yy,smooth(u))];
        p.trace(point,0,1,dim,4,36);
        p.arrow(end,yy,end+15,yy,dim,3);
        if(!lit(i)) continue;
        const u=phase(now,d,d+1), col=d===1?sky:sea;
        p.trace(point,0,u,col,4,36);
        if(u>=1) p.arrow(end,yy,end+15,yy,col,3);
        else {
          const [a,b]=point(u);
          p.box(a-12,b-9,24,18,col,white,3);
          for(const v of [-6,-2,4,7])p.line(a+v,b-5,a+v,b+5,deep,2);
        }
      }
      for(const [i,[x,y,n]] of nodes.entries()){
        const col=i===from?sun:!lit(i)?dim:depth[i]===2?sky:sea;
        p.box(x-73,y-39,146,78,deep,col,12);
        if(i===0){
          for(const u of seq(18))p.line(x-51+6*u,y-21,x-51+6*u,y-5,u%4===1?dim:col,1+u%4);
        }else if(i===1){
          p.ellipse(x,y-8,21,6,water,col);
          for(const v of [-23,-16])p.box(x-21,y+v,42,9,water,col,4);
          p.ellipse(x,y-23,21,5,deep,col);
        }else if(i===2){
          for(const s of [-1,1])p.path([[x+s*12,y-26],[x+s*22,y-26],[x+s*22,y-4],[x+s*12,y-4]],col,3);
          p.line(x-17,y-15,x+17,y-15,col,3);
        }else if(i===3){
          for(const [j,h] of [9,16,23,14].entries())p.box(x-22+j*12,y-3-h,8,h,col);
        }else if(i===4){
          p.box(x-23,y-12,46,10,col);
          p.box(x-15,y-27,30,14,deep,col);
          p.line(x-5,y-7,x+5,y-7,deep,3);
        }else{
          p.path([[x-18,y-1],[x-18,y-26],[x+18,y-26],[x+18,y-1]],col,3);
          p.arrow(x-9,y-13,x+10,y-13,col,3,7);
        }
        p.text(x,y+16,n,21,lit(i)?white:faint);
        if (i===1 && lit(i)) p.text(x,y-58,from?"00.00":"053",21,sun);
        if (i===2 && lit(i)) p.text(x,y-58,"M053",21,sea);
      }
      // Bir modüle ulaşmak ve iş kuralının sağlanması ayrı bulgulardır.
      if(t>=0.88){
        const results=from?["30 Nisan","1 Mayıs",""] : ["1 satış","M053","Kapalı"];
        for (let j=0; j<3; j++) {
          if(!results[j])continue;
          const [,y] = nodes[j+3];
          const failed = from ? j===0 : j===2;
          p.box(457,y-18,124,36,deep,failed?red:sea,8);
          p.text(519,y,results[j],21,failed?red:sea);
        }
      }
      const count=d=>nodes.filter((_,j)=>lit(j)&&depth[j]===d).length;
      p.text(44,368,"Doğrudan  "+count(1),21,sea,"left");
      p.text(269,368,"Dolaylı  "+count(2),21,sky,"left");
      p.text(752,368,"İncelenecek  "+(count(1)+count(2)),22,white,"right");
    },
    {
      label:"Değiştirilen modül",
      options:["Ortak bilet biçimi","Kayıt modülü"],
      results:[
        "Ortak biçimi kullanan Kayıt ve Okuma ile bunlara bağlı üç ekranı buldun. Beş parçayı incelemek gerekir. Hangisinde hata olduğunu öğrenmek için beklenen sonuçla gerçek sonucu karşılaştır.",
        "Kayıt modülünün iki kullanıcısı var. Satış saatini kasa fişinde ve gün sonu hesabında dene. Bu şemada kayıttan giriş ekranına giden bir yol yok.",
      ],
      captions:[null,[
        "Bu kez satış kaydına işlem saati ekledik. Bilet numarası aynı. Sarı çerçeveden çıkıp ok yönünde ilerleyen iki paketi izle.",
        "İşlem gece yarısına denk gelirse satış hangi güne yazılır? Fişteki saatle gün sonu raporunu karşılaştırmayı düşün. Gri kalan kolu izle.",
        "Kasada 1 Mayıs yazıyor. Aynı satış gün sonu raporunda 30 Nisan’a kaydı. Giriş kolu bu hatayı gösterebilir mi?",
      ]],
    },
  );
  add(
    "yoneylem-arastirmasi",
    "Beş saati iki işe paylaştır",
    "Bir saatte bir birim boya hazırlanıyor. Mavi için en çok dört, yeşil için en çok üç saat var. İki işin toplamı beş saati aşamıyor. Kâr hedefi yükseldikçe hangi planlar geride kalır?",
    [
      ["Sınırları çiz", "Yatay eksende mavi boya, düşey eksende yeşil boya var. Her noktası bir üretim planı olan çokgeni incele. Eğik kenarda beş saatin tamamı kullanılıyor."],
      ["Kârı artır", "Sarı çizgideki her planın kârı eşit. Maviden saatte iki, yeşilden üç birim kazanılıyor. Bir saati maviden yeşile ayırınca kâr nasıl değişir?"],
      ["Son planı sına", "Sarı çizgi ilerledikçe üzerinde kalan uygun planlar arasındaki beyaz parça kısalıyor. Son köşede hangi iki sınır aynı anda doldu?"],
    ],
    (p,t) => {
      const a=p.choice?3:2, b=5-a;
      const X=x=>74+66*x, Y=y=>310-66*y;
      const corners=[[0,0],[4,0],[4,1],[2,3],[0,3]];
      const value=([x,y])=>a*x+b*y, z=corners.map(value);
      const target=t*Math.max(...z);
      const project=([x,y])=>[X(x),Y(y)];
      for(let i=0;i<6;++i) p.line(X(i),Y(0),X(i),Y(4),dim,1);
      for(let i=0;i<5;++i) p.line(X(0),Y(i),X(5),Y(i),dim,1);
      p.path(corners.map(project),faint,2,water);
      // Eş kâr doğrusu ilerlerken hedefi hâlâ karşılayan planlar aydınlık kalır.
      const viable = [];
      corners.forEach((point,i) => {
        const j = (i+1)%corners.length;
        if (z[i] >= target) viable.push(project(point));
        if ((z[i]-target)*(z[j]-target) < 0) {
          const f = (target-z[i])/(z[j]-z[i]);
          viable.push(project(point.map((v,k) => mix(v,corners[j][k],f))));
        }
      });
      p.path(viable,null,0,sea+"40");
      for (let x=0; x<=4; x++) for (let y=0; y<=Math.min(3,5-x); y++)
        p.dot(X(x),Y(y),4, value([x,y]) >= target ? white : faint+"66");
      p.line(X(4),Y(0),X(4),Y(1),sky,4);
      p.line(X(0),Y(3),X(2),Y(3),sea,4);
      p.line(X(2),Y(3),X(4),Y(1),white,3);
      for(let i=0;i<=4;i++) p.text(X(i),338,i,20,sky);
      for(let j=1;j<=3;j++) p.text(44,Y(j),j,20,sea);
      p.text(74,27,"Yeşil (y)",20,sea,"left");
      p.text(409,338,"Mavi (x)",20,sky);
      p.text(597,39,a+"x + "+b+"y  =  "+fmt(target,2),25,sun);
      p.text(592,88,"Plan  (x, y)",20,faint);
      p.text(740,88,"Kâr",20,faint);
      const bounds=[];
      corners.forEach(([x,y],i)=>{
        const at=Math.abs(z[i]-target)<1e-8, left=z[i]<target;
        const col=at?sun:left?faint:white;
        p.dot(X(x),Y(y),at?9:6,col,deep);
        if(i){
          const yy=80+52*i;
          p.text(550,yy,"("+x+", "+y+")",21,col);
          p.box(612,yy-6,100,12,dim);
          if(left||at){
            p.box(612,yy-6,x*a*7,12,sky);
            p.box(612+x*a*7,yy-6,y*b*7,12,sea);
          }
          p.text(740,yy,at||left?z[i]:"?",22,col);
        }
        const j=(i+1)%corners.length;
        if((z[i]-target)*(z[j]-target)<=0) {
          const f=(target-z[i])/(z[j]-z[i]);
          bounds.push([X(mix(x,corners[j][0],f)),Y(mix(y,corners[j][1],f))]);
        }
      });
      const x0=Math.max(0,(target-4*b)/a),x1=Math.min(5,target/a);
      p.line(X(x0),Y((target-a*x0)/b),X(x1),Y((target-a*x1)/b),sun,4);
      if(bounds.length) {
        p.line(...bounds[0],...bounds[bounds.length-1],white,3);
        for(const point of bounds)p.dot(...point,6,sun,deep);
      }
      p.text(636,337,t===1?"En yüksek kâr  "+target:"Hedef yükseliyor",21,sun);
      p.text(400,378,"Bir saatin getirisi     Mavi  "+a+"     ·     Yeşil  "+b,21,white);
    },
    {
      label:"Amaç fonksiyonundaki ağırlıklar",
      options:["2x + 3y","3x + 2y"],
      results:[
        "En iyi planda maviye 2, yeşile 3 saat ayrıldı. Kâr 4 + 9 = 13. Beş saati de kullandın. Bir saat daha yeşil üretmek için gereken yeşil boya kapasitesi yok.",
        "Mavinin getirisi daha yüksek olunca 4 saat mavi, 1 saat yeşil en çok kazandırdı. Kâr 12 + 2 = 14. Bir saati maviden yeşile aktarırsan 1 birim kaybedersin.",
      ],
      captions:[null,[
        "Kaynaklar ve köşeler aynı. Bu kez mavi bir saatte üç, yeşil iki birim kazandırıyor. Sarı doğrunun eğimi hangi katsayılara bağlı?",
        "Beş saati kullanan iki uç plan arasında bir saati yeşilden maviye aktar. Sarı doğru hangi plana doğru ilerliyor?",
        "Sağdaki satırlarda mavinin ve yeşilin kâra katkılarını topla. Sarı doğrunun son kez değdiği köşede hangi boya kendi sınırına ulaştı?",
      ]],
    },
  );
  publish();
})();
