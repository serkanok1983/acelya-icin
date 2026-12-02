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
    "Üç değişken güçten sabit toplam",
    "Dengeli üç fazın her birinden gelen anlık gücü bir çemberin üç ayrı parçası olarak birleştir.",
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
      let a = -Math.PI / 2;
      [sea, sun, red].forEach((c, i) => {
        const val = Math.sin(tau * (t + i / 3)) ** 2,
          span = (val * tau) / 1.5;
        p.arc(341, 184, 94, a, a + span, c, 27);
        a += span;
        p.dot(546, 122 + i * 52, 8, c);
        p.text(566, 122 + i * 52, "Faz " + (i + 1) + "   " + fmt(val, 2), 19, white, "left");
      });
      p.text(341, 186, "Σ = 1,50", 24);
      p.text(400, 342, "Eşit tepe gücüne göre bağıl katkılar", 21);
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
      const x = 144 + 469 * (2 * t - t * t),
        remaining = (1 - t) ** 2,
        returned = 0.7 * (1 - remaining);
      p.line(70, 203, 738, 203, dim, 3);
      p.cart(x, 193, 89, sea, 26 * (2 * t - t * t));
      p.box(228, 261, 276, 37, deep, sky, 8);
      p.box(233, 267, 266 * returned, 25, sea, null, 4);
      p.box(504, 270, 9, 19, sky);
      p.text(400, 111, "Hareket enerjisi  " + fmt(100 * remaining, 0) + " / 100", 22, sun);
      p.text(
        400,
        347,
        "Bataryaya dönen  " + fmt(100 * returned, 0) + "       Kayıp  " + fmt(30 * (1 - remaining), 0),
        20,
      );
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
        "İleri kutupla",
        "İleri kutuplamada engel ve boşalma genişliği azalır. Basitleştirilmiş çizimde sınırlar merkeze yaklaşır.",
      ],
      [
        "Ters kutbu karşılaştır",
        "Ters kutuplamada boşalma bölgesi genişler. Şema elektriksel davranışın uzamsal kökenini gösterir.",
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
      p.line(400 - w, 97, 400 - w, 251, sun, 2);
      p.line(400 + w, 97, 400 + w, 251, sun, 2);
      p.text(389, 285, "Boşalma bölgesi", 19, sun);
      p.text(400, 349, p.choice ? "Ters kutup • genişleyen bölge" : "İleri kutup • daralan bölge", 22);
    },
    { label: "Kutuplama", options: ["İleri", "Ters"] },
  );
  add(
    "kalite-kontrol-ve-istatistiksel-surec-kontrolu",
    "Ölçüm sırasını koruyunca ne görünür?",
    "Bir üretim şeridindeki parçaların çaplarını geçiş sırasıyla ölç. Ardışık kaymayı tek tek tolerans ihlalinden ayır.",
    [
      [
        "Referansı işaretle",
        "Sarı çizgi hedef çapı, soluk çizgiler bu örnekte seçilmiş şartname sınırlarını gösterir. Ölçüler görünürlük için büyütülür.",
      ],
      [
        "Sırayı takip et",
        "İlk beş parça hedef çevresine dağılırken sonraki beş ölçüm hep hedefin üzerinde kalır.",
      ],
      [
        "Sinyali yorumla",
        "Bu dizide bütün parçalar şartname içindedir. Yine de zaman sırasındaki örüntü sürecin araştırılmasını gerektiren bir ipucudur.",
      ],
    ],
    (p, t) => {
      const d = [-2, 3, -3, 2, -1, 4, 6, 7, 5, 6],
        n = Math.min(9, Math.floor(t * 10));
      p.box(65, 176, 669, 54, stone, null, 21);
      for (const i of seq(10)) {
        const x = 92 + i * 67,
          r = 18 + d[i] * 0.8;
        p.dot(x, 176 - r, r, i <= n ? (i === n ? sun : sky) : deep, dim, 2);
        p.dot(x, 176 - r, 5, deep);
      }
      p.line(77, 140, 725, 140, sun, 1);
      p.dash(75, 126, 724, 126, faint);
      p.dash(75, 154, 724, 154, faint);
      p.text(400, 74, "Ölçülen parça   " + (n + 1) + " / 10", 21);
      p.text(400, 326, "Hedeften sapma   " + (d[n] > 0 ? "+" : "") + d[n] + " µm", 22);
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
        z = 0.26,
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
        p.labelPair(x, 270, i ? "Kritik sönüm" : "Düşük sönüm", "Çıkış  " + fmt(val, 2), i ? sea : red);
      });
    },
  );
  add(
    "kuyruk-kurami-ve-benzetim",
    "Bir geliş hizmeti beklerken",
    "Tek gişeli bir durakta altı yolcunun geliş, hizmete giriş ve çıkış zamanlarını izle.",
    [
      [
        "İlk yolcuyu izle",
        "Geliş ve hizmet süreleri bu olay örneğinde önceden belirlenmiştir. Boş gişeye gelen kişi doğrudan hizmete alınır.",
      ],
      [
        "Sırayı oluştur",
        "Gişe doluyken gelenler geliş sırasıyla arkada bekler. Bekleme sayacı yalnız hizmet başlamadan önceki zamanı ölçer.",
      ],
      [
        "Son iki varışı karşılaştır",
        "Bir geliş anında boş gişe bulabilir. Gelişler arasındaki aralık ile hizmet süresi, bu örnekteki bekleme farklarını belirler.",
      ],
    ],
    (p, t) => {
      const arr = [0, 1, 2, 5, 5.5, 13],
        dur = [3, 2, 2, 3, 2, 2],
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
        p.dot(x, y, 15, c);
        p.text(x, y, i + 1, 16, deep);
      });
      p.text(400, 326, "Zaman  " + fmt(sim) + "       Bekleyen  " + queue, 22);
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
      const a = tau * t,
        x = 326,
        y = 185;
      p.dot(x, y, 102, stone, sky, 3);
      for (const i of seq(12)) {
        const q = a + (tau * i) / 12;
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
      p.labelPair(585, 163, Math.floor(12 * t + 1e-8) + " sayım", fmt(t * 360, 0) + "° gerçek açı", sun);
      p.text(400, 345, "Açısal adım = 360° / 12", 23);
    },
  );
  add(
    "otonom-araclar-ve-iha",
    "Bir servis aracının belirsizlik payı",
    "Kapalı bir müze koridorundaki servis arabasının konum kestirimini izle. Yeni konum ölçümü geldiğinde belirsizlik aralığı nasıl değişir?",
    [
      [
        "Başlangıç izini gör",
        "Turkuaz nokta arabanın konum kestirimi, çevresindeki aralık tek boyutlu belirsizliğin şematik ölçüsüdür.",
      ],
      [
        "Teker sayımıyla ilerle",
        "Tekerlek hareketinden hesap yapılırken küçük hatalar birikir ve aralık genişler.",
      ],
      [
        "Yer işaretini oku",
        "Araç zemindeki bilinen işaretten geçtiğinde yeni bir ölçüm gelir. Bu örnekte konum düzeltir ve belirsizlik aralığı daralır.",
      ],
    ],
    (p, t) => {
      const event = 0.58,
        x = 106 + 551 * t,
        age = t < event ? t : t - event,
        w = (t < event ? 16 : 12) + age * 103,
        shift = t < event ? 26 * t : -4 + 14 * (t - event);
      p.box(62, 133, 680, 99, deep, dim, 12);
      p.line(87, 211, 720, 211, faint, 3);
      const marker = 106 + 551 * event;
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
      p.cart(x, 199, 57, sky, 14 * t);
      p.line(x + shift - w, 263, x + shift + w, 263, sea, 6);
      p.dot(x + shift, 263, 8, white);
      p.text(
        400,
        335,
        t < event ? "Teker sayımından konum kestiriliyor" : "Yer işareti okundu • kestirim düzeltildi",
        20,
      );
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
      const read = Math.floor(10 * t) / 10;
      p.box(75, 210, 653, 35, stone, faint, 14);
      p.box(x - 44, 172, 88, 35, sea, null, 6);
      p.box(385, 78, 30, 26, sky);
      p.line(400, 105, 400, 211, on(t) ? sun : dim, 4);
      for (const i of seq(11)) {
        p.dot(105 + i * 59, 286, 6, i / 10 <= t ? (on(i / 10) ? sun : sky) : dim);
      }
      p.text(400, 346, "Son örnek  " + (on(read) ? "parça var" : "alan boş"), 22);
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
        "Hedef iki kol boyu uzağa yaklaşınca iki çözüm birbirine yaklaşır ve tam uzamada tek konuma iner.",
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
    { label: "Dirsek konumu", options: ["Üst çözüm", "Alt çözüm"] },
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
      const X = (u) => 84 + 632 * u,
        Y = (v) => 184 - 63 * v;
      p.line(74, 184, 732, 184, dim);
      p.trace((u) => [X(u), Y(wave(3 * u))], 0, 1, sky, 3, 130);
      p.trace((u) => [X(u), Y(-wave(9 * u))], 0, t, red, 2.5, 180);
      for (const i of seq(13)) {
        const u = i / 12;
        if (u <= t) p.dot(X(u), Y(wave(3 * u)), 5, sun);
      }
      p.text(400, 335, "1 Hz ve 3 Hz   ·   örnekleme 4 Hz", 22);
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
        "Büyük parti daha az sayıda teslimat, daha çok ortalama stok getirir. Küçük partiyle raf daha sık dolar.",
      ],
      [
        "Döngü ortalamasını say",
        "Her çevrimde seviye tam partiden sıfıra doğrusal iner. Ortalama stok parti büyüklüğünün yarısıdır.",
      ],
    ],
    (p, t) => {
      const batch = p.choice ? 8 : 16,
        used = 32 * t,
        stock = used === 32 ? 0 : batch - (used % batch);
      for (const i of seq(16)) {
        const X = 217 + (i % 8) * 48,
          Y = 219 - Math.floor(i / 8) * 53;
        p.box(X, Y, 36, 38, i + 0.5 <= stock ? sun : deep, i + 0.5 <= stock ? null : dim, 2);
      }
      p.line(200, 261, 606, 261, faint, 4);
      p.text(400, 114, "Geçen talep   " + fmt(used, 0) + " birim", 21);
      p.text(400, 337, "Parti " + batch + "     ·     Ortalama stok " + batch / 2, 22);
    },
    { label: "Sipariş partisi", options: ["16 birim", "8 birim"] },
  );
  add(
    "yazilim-muhendisligi",
    "Bir değişiklik kaç parçaya ulaşır?",
    "Müze bilet uygulamasındaki bir veri biçimi değişikliğinin doğrudan bağımlılıklar boyunca izini sür.",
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
        p.line(x, y, mix(x, X, k), mix(y, Y, k), sea, 4);
      });
      nodes.forEach(([x, y, n], i) => {
        p.box(x - 50, y - 17, 100, 34, deep, i === 0 ? sun : sky, 12);
        p.text(x, y, n, 16);
      });
      p.text(400, 351, "Olası etki alanı • bağımlılık yönü boyunca", 19);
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
      const X = (x) => 219 + 70 * x,
        Y = (y) => 288 - 58 * y,
        v = 13 * t,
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
      const a = Math.max(0, (v - 3 * 3.7) / 2),
        b = Math.min(5.25, v / 2);
      p.line(X(a), Y((v - 2 * a) / 3), X(b), Y((v - 2 * b) / 3), sun, 4);
      p.dot(X(2), Y(3), 7, red);
      p.text(X(2) + 6, Y(3) - 23, "(2, 3)", 18);
      p.text(400, 348, "2x + 3y = " + fmt(v, 2), 22);
    },
  );
  publish();
})();
