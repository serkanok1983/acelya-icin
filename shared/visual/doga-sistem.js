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
    "Yavaşlayan araçtan bataryaya",
    "İdealize edilen bir yavaşlamada hareket enerjisinin azalışını ve bataryaya dönen payını ayrı izle.",
    [
      [
        "Hareket enerjisini doldur",
        "Araç başlangıçta seçilen hızda ilerler. Başlangıç hareket enerjisi yüz birim olarak ölçeklenmiştir.",
      ],
      [
        "Hızı yarıla",
        "Hız yarıya düştüğünde ilk hareket enerjisinin dörtte biri kalır. Tekerlekten alınan enerji farkı elektrik enerjisine dönüşebilir.",
      ],
      [
        "Geri alınanı say",
        "Model sabit yüzde 70 geri kazanım varsayar. Araç durduğunda bataryada 70, kayıplarda 30 birim vardır.",
      ],
    ],
    (p, t) => {
      const efficiency = p.choice ? 0.4 : 0.7;
      const x = 144 + 469 * (2 * t - t * t),
        remaining = (1 - t) ** 2,
        returned = efficiency * (1 - remaining);
      p.line(70, 203, 738, 203, dim, 3);
      p.cart(x, 193, 89, sea, 26 * (2 * t - t * t));
      p.box(228, 261, 276, 37, deep, sky, 8);
      p.box(233, 267, 266 * returned, 25, sea, null, 4);
      p.box(504, 270, 9, 19, sky);
      p.text(400, 111, "Hareket enerjisi  " + fmt(100 * remaining, 0) + " / 100", 22, sun);
      p.text(
        400,
        347,
        "Bataryaya dönen  " +
          fmt(100 * returned, 0) +
          "       Kayıp  " +
          fmt(100 * (1 - efficiency) * (1 - remaining), 0),
        20,
      );
    },
    {
      label: "Fren enerjisinin geri kazanım oranı",
      options: ["%70", "%40"],
      results: [
        "Başlangıçtaki 100 birimin 70’i bataryaya döner, kalan 30 birim kayıp olarak ayrılır.",
        "Aynı hız değişimiyle araç yine durur. Bataryaya 40 birim dönerken 60 birim geri kazanılamaz.",
      ],
      captions: [
        null,
        [
          "İlk hareket enerjisini yine 100 birim al. Sabit geri kazanım oranı bu kez %40’tır.",
          "Aynı hızdaki araç aynı hareket enerjisine sahiptir. Batarya çubuğu daha yavaş dolar.",
          "Aynı hız değişimiyle araç yine durur. Bataryaya 40 birim dönerken 60 birim geri kazanılamaz.",
        ],
      ],
    },
  );
  add(
    "elektronik-muhendisligi",
    "Diyotun boşalma bölgesini izle",
    "Bir p–n birleşimine uygulanan gerilimin yönünü değiştir. Hareketli yüklerin az olduğu bölge nasıl tepki verir?",
    [
      [
        "Birleşimi bul",
        "Modelde p ve n bölgelerinin ortasında hareketli taşıyıcıların az olduğu bir boşalma bölgesi bulunur.",
      ],
      [
        "Sınırları izle",
        "İleri kutuplama seçtiğinde iki sınır merkeze doğru gelir. Ters kutuplamada aynı okların uçlarına bak. Şeridin genişliği nasıl değişiyor?",
      ],
      [
        "Taşıyıcıları karşılaştır",
        "Soldaki halkalar delikleri, sağdaki noktalar elektronları temsil ediyor. Ortadaki bölgede hareketli taşıyıcı sayısı her iki yandakinden çok daha azdır.",
      ],
    ],
    (p, t) => {
      const w = 64 + (p.choice ? 67 : -39) * t;
      p.box(89, 118, 311, 121, "#634846", null, 0);
      p.box(400, 118, 311, 121, water, null, 0);
      p.box(400 - w, 118, 2 * w, 121, stone, null, 0);
      for (const i of seq(24)) {
        const X = 104 + (i % 12) * 23,
          Y = 141 + Math.floor(i / 12) * 55;
        if (X < 391 - w) p.ellipse(X, Y, 5, 5, null, red, 2);
        const N = 792 - X;
        if (N > 409 + w) p.dot(N, Y, 4, sky);
      }
      p.text(173, 68, "p   ·   Delikler", 22, red);
      p.text(618, 68, "n   ·   Elektronlar", 22, sky);
      p.arrow(400, 96, 400 - w, 96, sun);
      p.arrow(400, 96, 400 + w, 96, sun);
      p.line(400 - w, 97, 400 - w, 251, sun, 2);
      p.line(400 + w, 97, 400 + w, 251, sun, 2);
      p.text(389, 285, "Boşalma bölgesi", 19, sun);
      p.text(400, 349, p.choice ? "Ters kutup • genişleyen bölge" : "İleri kutup • daralan bölge", 22);
    },
    {
      label: "Kutuplama",
      options: ["İleri", "Ters"],
      results: [
        "İleri kutuplama arttıkça birleşme bölgesindeki iki sınır birbirine yaklaşır. Taşıyıcıların az olduğu şerit daralır.",
        "Ters kutuplamada sınırlar birbirinden uzaklaşır. Birleşme çevresindeki boşalma bölgesi genişler.",
      ],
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
      p.box(60,139,680,19,stone,null,8);
      for (const i of seq(10)) {
        const r = 20 + d[i];
        p.dot(X(i),139-r,r,i<=n ? sky : deep,dim,2);
        p.dot(X(i),139-r,6,deep);
      }
      p.line(60,99,740,99,sun,2);
      p.dash(60,83,740,83,faint);
      p.dash(60,115,740,115,faint);
      p.box(x-19,53,38,12,sea);
      p.line(x-9,65,x,78,sea,2);
      p.line(x+9,65,x,78,sea,2);
      const Y = v => 251 - 6*v;
      for (const v of [-8,0,8]) {
        if (v) p.dash(63,Y(v),737,Y(v),faint);
        else p.line(63,Y(v),737,Y(v),sun,2);
        p.text(35,Y(v),v ? value(v) : "0",17,faint);
      }
      p.line(x,158,x,308,dim,2);
      for (const i of seq(n+1)) {
        const color = i<5 ? sky : sea;
        if (i>0) p.line(X(i-1),Y(d[i-1]),X(i),Y(d[i]),color,3);
        p.dot(X(i),Y(d[i]),7,color,white);
      }
      p.text(400,29,"Şartname  ·  hedef ±8 µm",20,faint);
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
    "Hedefe giden iki gösterge",
    "Aynı basamak emrine karşı düşük sönümlü ve kritik sönümlü iki ikinci dereceden sistemin çıkışlarını izle.",
    [
      ["Aynı emri ver", "İki gösterge aynı anda aynı hedefe çağrılır. İkisinin doğal frekansı eşittir."],
      [
        "İlk geçişi bul",
        "Düşük sönümlü kadran hedefin ötesine geçebilir. Kritik sönümlü kadranın birim basamak yanıtı aşım yapmadan ilerler.",
      ],
      [
        "Yerleşmeyi karşılaştır",
        "Küçük sönümün daha erken hedef kesişimi, daha erken yerleşme anlamına gelmeyebilir. Sapmayı son ana kadar izle.",
      ],
    ],
    (p, t) => {
      const u = 9 * t,
        z = p.choice ? 0.7 : 0.26,
        b = Math.sqrt(1 - z * z),
        ys = [
          1 - Math.exp(-z * u) * (Math.cos(b * u) + (z / b) * Math.sin(b * u)),
          1 - (1 + u) * Math.exp(-u),
        ];
      ys.forEach((val, i) => {
        const x = 228 + i * 345,
          y = 213,
          angle = Math.PI + (val / 1.65) * Math.PI;
        p.arc(x, y, 90, Math.PI, tau, dim, 7);
        const goal = Math.PI + Math.PI / 1.65;
        p.line(
          x + 79 * Math.cos(goal),
          y + 79 * Math.sin(goal),
          x + 102 * Math.cos(goal),
          y + 102 * Math.sin(goal),
          sun,
          3,
        );
        p.arrow(x, y, x + 73 * Math.cos(angle), y + 73 * Math.sin(angle), i ? sea : red, 4);
        p.dot(x, y, 7, white);
        p.labelPair(
          x,
          270,
          i ? "Kritik sönüm" : p.choice ? "Sönüm oranı 0,70" : "Sönüm oranı 0,26",
          "Çıkış  " + fmt(val, 2),
          i ? sea : red,
        );
      });
    },
    {
      label: "Sol kadranın sönüm oranı",
      options: ["0,26", "0,70"],
      results: [
        "Düşük sönümlü sol kadran hedefi yaklaşık %43 aşar. Kritik sönümlü sağ kadran aşağıdan yaklaşır.",
        "Sönüm 0,70 olunca soldaki ilk aşım yaklaşık %5’e iner. Sağdaki kritik sönümlü gösterge karşılaştırma için aynı kalır.",
      ],
      captions: [
        null,
        [
          "Aynı hedef ve doğal frekansta yalnızca sol kadranın sönümü artar.",
          "Sol ibrenin sarı hedefin ötesine hangi uzaklıkta geçtiğini izle.",
          "Sönüm 0,70 olunca soldaki ilk aşım yaklaşık %5’e iner. Sağdaki kritik sönümlü gösterge karşılaştırma için aynı kalır.",
        ],
      ],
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
      p.box(491, 88, 97, 127, stone, faint, 6);
      p.text(540, 68, "Gişe", 21);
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
      p.line(85, 273, 715, 273, dim, 9);
      for (let i = 0; i <= 15; i++) {
        p.line(xAt(i), 282, xAt(i), 289, faint);
        if (i % 5 === 0) p.text(xAt(i), 309, i, 20, faint);
      }
      if (wait) p.line(xAt(fifth.a), 273, xAt(fifth.a + wait), 273, sun, 12);
      if (service) p.line(xAt(fifth.start), 273, xAt(fifth.start + service), 273, sea, 12);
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
    "Bir servis aracının belirsizlik payı",
    "Kapalı bir müze koridorundaki servis arabasının konum kestirimini izle. Yeni konum ölçümü geldiğinde belirsizlik aralığı nasıl değişir?",
    [
      [
        "Başlangıç izini gör",
        "Üstte araba, altta beyaz noktayla konum tahmini var. Turkuaz çizgi, tahminin ne kadar belirsiz olduğunu gösteriyor.",
      ],
      [
        "Teker sayımıyla ilerle",
        "Tekerlek hareketinden hesap yapılırken küçük hatalar birikir ve aralık genişler.",
      ],
      [
        "Yer işaretini oku",
        "Araba işareti okuyunca konum tahminini düzeltir. Daralan aralığın yolun kalanında yeniden genişlemesine dikkat et.",
      ],
    ],
    (p, t) => {
      const event = 0.58,
        x = 119 + 451 * t,
        corrected = !p.choice && t >= event,
        age = corrected ? t - event : t,
        w = (corrected ? 12 : 16) + age * 103,
        shift = corrected ? -4 + 14 * (t - event) : 26 * t;
      p.box(62, 133, 680, 99, deep, dim, 12);
      p.line(87, 211, 720, 211, faint, 3);
      const marker = 119 + 451 * event;
      p.path(
        [
          [marker, 215],
          [marker - 9, 229],
          [marker + 9, 229],
        ],
        sun,
        2,
        sun,
      );
      if (p.choice) p.box(marker - 14, 213, 28, 20, stone);
      p.cart(x, 199, 57, sky, 14 * t);
      p.line(x + shift - w, 263, x + shift + w, 263, sea, 6);
      p.dot(x + shift, 263, 8, white);
      p.dash(x, 212, x, 293, sky);
      for (const edge of [x + shift - w, x + shift + w]) p.line(edge, 251, edge, 275, sea, 3);
      p.text(400, 63, "Belirsizlik aralığı", 21, white);
      p.line(274, 98, 526, 98, dim, 4);
      p.line(400 - w, 98, 400 + w, 98, sea, 6);
      p.text(547, 98, fmt(w * 2, 0) + " birim", 19, sea, "left");
      p.text(
        400,
        335,
        t < event ? "Tekerlek dönüşleri sayılıyor" : corrected ? "İşaret okundu · tahmin düzeltildi" : "İşaret örtülü · yeni ölçüm yok",
        20,
      );
    },
    {
      label: "Zemindeki konum işaretinin okunması",
      options: ["İşaret okunuyor", "İşaret örtülü"],
      results: [
        "Araba işareti okuduğunda konum tahminini düzeltir. Turkuaz aralık daralır, yolun kalanında yeniden genişler.",
        "İşaretin üstünden ölçüm almadan geçince aralık daralmaz. Model teker sayımından gelen belirsizliği biriktirmeye devam eder.",
      ],
      captions: [
        null,
        [
          "Teker sayımından yararlanan araç, konumu bilinen ama örtülü işarete yaklaşır.",
          "Gri örtü nedeniyle yeni bir yer ölçümü gelmez. Turkuaz aralığı izlemeyi sürdür.",
          "İşaretin üstünden ölçüm almadan geçince aralık daralmaz. Model teker sayımından gelen belirsizliği biriktirmeye devam eder.",
        ],
      ],
    },
  );
  add(
    "plc-hidrolik-pnomatik-cnc-cadcam",
    "Bant üzerindeki parçayı bir taramada yakala",
    "Bir sensörün altından geçen parçanın sürekli fiziksel konumunu ve denetleyicinin ayrı okuma anlarını eşleştir.",
    [
      [
        "Sensör alanına yaklaş",
        "Taşıma bandındaki parçanın merkezi sabit ışık perdesine yaklaşır. Parçanın genişliği algılama süresini belirler.",
      ],
      [
        "Okuma anını karşılaştır",
        "Denetleyici girişini belli aralıklarla okur. Alt sıradaki işaretler her okumadaki sensör durumudur.",
      ],
      [
        "Bellekteki sonucu oku",
        "Parça çıktıktan sonra bile son örnek okuma bir sonraki taramaya dek korunur. Sürekli olay ve örneklenmiş sinyal farklı zaman çözünürlüklerine sahiptir.",
      ],
    ],
    (p, t) => {
      const x = 110 + 580 * t,
        on = (u) => Math.abs(110 + 580 * u - 400) <= 44;
      const n = p.choice ? 5 : 10,
        read = Math.floor(n * t) / n;
      p.box(75, 210, 653, 35, stone, faint, 14);
      p.box(x - 44, 172, 88, 35, sea, null, 6);
      p.box(385, 78, 30, 26, sky);
      p.line(400, 105, 400, 211, on(t) ? sun : dim, 4);
      for (const i of seq(n + 1)) {
        p.dot(105 + i * (590 / n), 286, 6, i / n <= t ? (on(i / n) ? sun : sky) : dim);
      }
      p.text(400, 346, "Son örnek  " + (on(read) ? "parça var" : "alan boş"), 22);
    },
    {
      label: "Bir geçiş boyunca örnekleme aralıkları",
      options: ["On aralık", "Beş aralık"],
      results: [
        "On eş aralıkla tarandığında orta andaki okuma parçanın ışık perdesinden geçtiğini kaydeder.",
        "Beş eş aralıkla taramada parça iki okuma arasında girip çıkar. Işık perdesi gerçek geçişi görse de kaydedilen tüm örnekler boş kalır.",
      ],
      captions: [
        null,
        [
          "Bandın ve parçanın hızı aynıdır. Alt sıradaki altı nokta beş aralığa ayrılmış okuma anlarıdır.",
          "Canlı sensör çizgisi yanarken alt sıraya yeni bir okuma düşüp düşmediğini izle.",
          "Beş eş aralıkla taramada parça iki okuma arasında girip çıkar. Işık perdesi gerçek geçişi görse de kaydedilen tüm örnekler boş kalır.",
        ],
      ],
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
    "Örnekler hangi dalgaya ait?",
    "İki farklı sinüsü aynı zamanlarda örnekle ve noktaların nasıl çakışabileceğini gör.",
    [
      [
        "Yavaş dalgayı izle",
        "Mavi eğri üç saniyede üç tam çevrim yapar. Sabit örnekleme hızı saniyede dört ölçümdür.",
      ],
      [
        "İkinci dalgayı ekle",
        "Mercan eğri saniyede üç çevrim yapar ve uygun fazda başlar. Sabit örnekleme anlarında iki eğrinin değeri aynı olur.",
      ],
      [
        "Ara anları karşılaştır",
        "Sarı noktalar iki sinyali ayırt edemez. Örnekleme öncesi bant sınırlaması ve yeterli örnekleme hızı bu belirsizliği gidermeye yardımcı olur.",
      ],
    ],
    (p, t) => {
      const samples = p.choice ? 24 : 12;
      const X = (u) => 84 + 632 * u,
        Y = (v) => 184 - 63 * v;
      p.line(74, 184, 732, 184, dim);
      p.trace((u) => [X(u), Y(wave(3 * u))], 0, 1, sky, 3, 130);
      p.trace((u) => [X(u), Y(-wave(9 * u))], 0, t, red, 2.5, 180);
      for (const i of seq(samples + 1)) {
        const u = i / samples;
        if (u <= t) {
          p.dot(X(u), Y(wave(3 * u)), 5, sun);
          if (p.choice) p.ellipse(X(u), Y(-wave(9 * u)), 7, 7, null, red, 2);
        }
      }
      p.text(400, 335, "1 Hz ve 3 Hz · örnekleme " + (p.choice ? 8 : 4) + " Hz", 22);
    },
    {
      label: "Örnekleme hızı",
      options: ["4 Hz", "8 Hz"],
      results: [
        "Saniyede dört örnekte 1 Hz sinüs ile ters fazlı 3 Hz sinüs aynı değerleri verir. Noktalar çakışır.",
        "Saniyede sekiz örnek alındığında ara anlarda iki sinyalin değerleri ayrılır. Mercan halkalar ile sarı noktalar artık bütün ölçümlerde çakışmaz.",
      ],
      captions: [
        null,
        [
          "Üç saniyelik pencerede 1 ve 3 Hz sinyaller sabit kalsın. Örnek sayısı iki katına çıkar.",
          "Sarı noktalar yavaş, mercan halkalar hızlı dalganın örneklerini gösterir.",
          "Saniyede sekiz örnek alındığında ara anlarda iki sinyalin değerleri ayrılır. Mercan halkalar ile sarı noktalar artık bütün ölçümlerde çakışmaz.",
        ],
      ],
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
        if (height > 0) p.box(x,y + 41 - height,48,height,sun);
      }
      p.line(57,280,306,280,faint,3);
      const X = val => 379 + 10.8 * val, Y = count => 280 - 12 * count;
      p.line(X(0),Y(0),X(32),Y(0),faint,2);
      p.line(X(0),Y(0),X(0),Y(17),faint,2);
      for (const level of [0,8,16]) p.text(354,Y(level),level,18,faint);
      p.dash(X(0),Y(batch/2),X(32),Y(batch/2),sky);
      const path = [[X(0),Y(batch)]];
      for (let v=batch; v<=used && v<32; v+=batch) path.push([X(v),Y(0)],[X(v),Y(batch)]);
      path.push([X(used),Y(stock)]);
      p.path(path,sea,4);
      p.dot(X(used),Y(stock),6,sun);
      p.text(182,54,"Stok  " + fmt(stock),21,sun);
      p.text(563,54,"Toplam satış  " + fmt(used),21);
      p.text(400, 337, "Parti " + batch + "     ·     Ortalama stok " + batch / 2, 22);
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
    "Bir değişiklik kaç parçaya ulaşır?",
    "Müze bilet uygulamasında değişen parçayı seç ve onu kullanan modüllerin izini sür.",
    [
      [
        "Kaynağı işaretle",
        "Altın düğüm ortak bilet biçimidir. Çizgiler bu biçimi doğrudan veya dolaylı kullanan modüllere uzanır.",
      ],
      [
        "Bir halkayı aç",
        "Önce kayıt ve okuma modüllerini denetle. Hangi modüllerin etkilenebileceği yalnız dosya sayısıyla anlaşılmaz.",
      ],
      [
        "Dolaylı yolları izle",
        "Raporlar ve giriş ekranı birer ara modüle bağlıdır. Değişikliğin gerçekten davranışı bozup bozmadığı, sözleşme ve senaryo testleriyle anlaşılır.",
      ],
    ],
    (p, t) => {
      const nodes = [
          [129, 178, "Bilet"],
          [341, 111, "Kayıt"],
          [341, 249, "Okuma"],
          [619, 82, "Gün sonu"],
          [619, 186, "Kasa"],
          [619, 279, "Giriş"],
        ],
        edges = [
          [0, 1],
          [0, 2],
          [1, 3],
          [1, 4],
          [2, 5],
        ];
      edges.forEach(([i, j]) => {
        const [x, y] = nodes[i],
          [X, Y] = nodes[j],
          k = i ? phase(t, 0.48, 1) : phase(t, 0, 0.49);
        p.line(x, y, X, Y, dim, 2);
        if (!p.choice || i === 1) {
          const u = p.choice ? smooth(t) : k;
          p.line(x, y, mix(x, X, u), mix(y, Y, u), sea, 4);
        }
      });
      nodes.forEach(([x, y, n], i) => {
        p.box(x - 50, y - 17, 100, 34, deep, i === (p.choice ? 1 : 0) ? sun : sky, 12);
        p.text(x, y, n, 16);
      });
      p.text(400, 351, "Olası etki alanı • bağımlılık yönü boyunca", 19);
    },
    {
      label: "Değiştirilen modül",
      options: ["Ortak bilet biçimi", "Kayıt modülü"],
      results: [
        "Ortak biçimin iki doğrudan kullanıcısı vardır. Zinciri izleyince beş modül olası etki alanına girer.",
        "Yalnız kayıt modülü değiştiğinde bu şemada gün sonu ve kasa ona bağlıdır. Okuma ve giriş kolları bu değişiklikten doğrudan veya dolaylı etkilenmez.",
      ],
      captions: [
        null,
        [
          "Altın çerçeve bu kez kayıt modülünü gösterir. Gri çizgiler bütün bağımlılıkları korur.",
          "Kayıttan çıkan turkuaz çizgiler gün sonu ve kasa modüllerine ulaşır.",
          "Yalnız kayıt modülü değiştiğinde bu şemada gün sonu ve kasa ona bağlıdır. Okuma ve giriş kolları bu değişiklikten doğrudan veya dolaylı etkilenmez.",
        ],
      ],
    },
  );
  add(
    "yoneylem-arastirmasi",
    "Bir kâr doğrusunu son köşeye yasla",
    "İki ürünün üretim miktarını koşulları sağlayan bölgede seç. Eş kâr doğrusunu artırarak en son temas ettiği noktayı bul.",
    [
      [
        "Uygun seçimleri boya",
        "Bu örnekte x ve y sıfırdan küçük olamaz, x ≤ 4, y ≤ 3 ve x + y ≤ 5 olur. Çokgen bütün uygun planları kapsar.",
      ],
      [
        "Aynı değerde kal",
        "Sarı doğrunun bütün noktalarında 2x + 3y aynıdır. Doğru paralel ilerlerken amaç değeri artar.",
      ],
      [
        "Son teması doğrula",
        "En son temas x = 2, y = 3 köşesindedir. Burada değer 13 olur. Komşu köşelerdeki değerler daha küçüktür.",
      ],
    ],
    (p, t) => {
      const cx = p.choice ? 3 : 2,
        cy = p.choice ? 2 : 3,
        bestX = p.choice ? 4 : 2,
        bestY = p.choice ? 1 : 3;
      const X = (x) => 219 + 70 * x,
        Y = (y) => 288 - 58 * y,
        v = (p.choice ? 14 : 13) * t,
        pts = [
          [0, 0],
          [4, 0],
          [4, 1],
          [2, 3],
          [0, 3],
        ].map(([x, y]) => [X(x), Y(y)]);
      p.path(pts, sea, 3, water);
      p.line(X(0), Y(0), X(5.4), Y(0), faint);
      p.line(X(0), Y(0), X(0), Y(3.9), faint);
      const a = Math.max(0, (v - cy * 3.7) / cx),
        b = Math.min(5.25, v / cx);
      p.line(X(a), Y((v - cx * a) / cy), X(b), Y((v - cx * b) / cy), sun, 4);
      p.dot(X(bestX), Y(bestY), 7, red);
      p.text(X(bestX) + 6, Y(bestY) - 23, p.choice ? "(4, 1)" : "(2, 3)", 18);
      p.text(400, 348, (p.choice ? "3x + 2y = " : "2x + 3y = ") + fmt(v, 2), 22);
    },
    {
      label: "Amaç fonksiyonundaki ağırlıklar",
      options: ["2x + 3y", "3x + 2y"],
      results: [
        "Uygun bölgeye son temas (2, 3) köşesindedir. 2x + 3y burada en büyük değer olan 13’e ulaşır.",
        "x’in ağırlığını artırınca son temas (4, 1) köşesine geçer. Aynı uygun bölgede 3x + 2y en çok 14 olur.",
      ],
      captions: [
        null,
        [
          "Çokgen aynı kalır. x’in katsayısını 3, y’ninkini 2 yap.",
          "Sarı doğru üzerindeki noktaların 3x + 2y değeri aynıdır. Artan değerle son temas köşesini izle.",
          "x’in ağırlığını artırınca son temas (4, 1) köşesine geçer. Aynı uygun bölgede 3x + 2y en çok 14 olur.",
        ],
      ],
    },
  );
  publish();
})();
