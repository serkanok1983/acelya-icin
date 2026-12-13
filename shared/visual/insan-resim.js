(() => {
  const ivory = "#f5e5c0",
    navy = "#193849",
    rust = "#ba4a3f",
    ochre = "#e3aa42",
    sea = "#498e92";
  const rows = [
    [
      "negatif-alan-ve-siluet",
      "Boşluğun da bir eni var",
      "Parçaları kes",
      "İki lacivert kâğıdın her biri aynı genişlikte.",
      "Kenarları ayır",
      "Açık şerit büyürken iki koyu parçanın yüzeyi korunuyor.",
      "Boşluğu ölç",
      "Aralık 20 birimden 80'e çıkar. Bir kez de yalnız ortadaki açık şekli izle.",
      [
        "İki lacivert parça aynı büyüklükte kalıyor. Altlarındaki ölçüye göre aralarındaki açık şerit 20 birimden 80 birime genişliyor.",
        "Çapraz tarama yalnız iki parçanın arasında kalan yeri dolduruyor. Genişleyen bölgenin enini 80 birim olarak okuyabilirsin.",
      ],
    ],
    [
      "ortusme-ve-derinlik",
      "Hangi kenar kayboldu?",
      "İki biçimi ayır",
      "Daire ile levha birbirine dokunmadan önce iki sınır da bütündür.",
      "Levhaları kaydır",
      "Buluşmada sarı kenarın bir bölümü dairenin altında kaybolur.",
      "Sırayı değiştir",
      "Sarı levha üstten geçtiğinde bu kez dairenin yayı kesilir. Önde olma ipucunu kesilen sınır verir.",
      [
        "Sonunda sarı levhanın kenarı kesintisiz görünüyor. Dairenin yayının bir bölümü levhanın arkasında kalıyor.",
        "İnce çember dairenin örtülen yayını da izliyor. Kılavuzu takip edince sarı levhanın hangi sınırı kestiği görülüyor.",
      ],
    ],
    [
      "tarama-cizgileri-ve-ton",
      "Aynı mürekkeple iki ton",
      "İğneyi izle",
      "Her baskı izi aynı kalınlıkta dikey bir çizgi bırakır.",
      "Aralığı küçült",
      "Çizgi merkezleri arasındaki uzaklığı 12 birimden 6 birime indir.",
      "Kâğıdın payını oku",
      "Aynı yüzeye daha çok mürekkep düştü. Uzakta koyulaşan ton, kalan açık aralıklardan doğuyor.",
      [
        "Sabit genişlikte daha çok çizgi yan yana geliyor. Aralarında daha az kâğıt kaldığı için taranan yüzey koyulaşıyor.",
        "Alttaki ölçü işareti ilk iki çizginin merkezlerini birleştiriyor. İşaret yarı uzunluğa inerken çizgilerin kalınlığı korunuyor.",
      ],
    ],
    [
      "baski-kalibinda-ters-goruntu",
      "Kalıbı kâğıda çevir",
      "Kalıba bak",
      "Ok kalıbın sağ kenarını gösteriyor; üçgen ucunu aklında tut.",
      "Temas yüzünü çevir",
      "Kalıp dikey eksen çevresinde döner. Kenardan baktığında eni bir çizgiye iner.",
      "Baskıyı kaldır",
      "Sivri uç bu kez soldadır. Kâğıttaki iz, kalıbın temas yüzünün ayna görüntüsüdür.",
      [
        "Kalıp yan dönerken ince bir çizgiye daralıyor. Yeniden açıldığında sağa bakan ok sola bakıyor.",
        "Dikey çizgi yerinde kalıyor. Kalıp o çizginin çevresinde çevrilince ok ucu eksenin karşı tarafına geçiyor.",
      ],
    ],
    [
      "iki-renkli-baskida-hizalama",
      "İki kalıp aynı yere mi basıyor?",
      "İki rengi üst üste bas",
      "Üçgenin iki yanındaki artılar kayıt işaretleri. Başta kırmızı mürekkep maviyle tam üst üste geliyor. Maviyi neden göremiyorsun?",
      "Kırmızı kalıbı kaydır",
      "Kırmızı kalıp sağa kayarken üçgenin tepesine bak. Aynı anda iki yandaki kırmızı artılar hangi yönde ilerliyor?",
      "İki ucu karşılaştır",
      "Kılavuzları açarak iki yandaki aralıkları karşılaştır. İki kayma da yedi birim. Sence kalıp bir köşesi çevresinde dönseydi aynı sonucu görür müydün?",
      [
        "Kırmızı üçgenle iki kırmızı artı birlikte sağa kayıyor. Üçgenin kenarında mavi kontur açıkta kalıyor.",
        "İki yandaki kayıt işaretleri de yedi birim sağa kayıyor. Üçgenin tepesinde aynı kayma görülüyor.",
      ],
    ],
    [
      "doseme-motifi-ve-oteleme",
      "Desen kendine ne zaman döner?",
      "Temel taşı izle",
      "Altı üçgenin tümü sağa bakarken bir adım sonraki motif ilkine uyar.",
      "Her ikinci taşı çevir",
      "Merkezler sabit aralıklarla kalır. Her ikinci üçgen ters döner.",
      "İlk eşleşmeyi bul",
      "İlk üçgenin kopyasını sağa kaydır. Bir adımda merkezi oturuyor ama ucu ters düşüyor. İki adımda hem merkez hem yön eşleşiyor.",
      [
        "Son dizide üçgenler sırayla sağa ve sola bakıyor. Bir üçgen aynı yöne bakan komşusuyla iki adım sonra eşleşiyor.",
        "İlk üçgenin saydam kopyası 40 birimde ters yönlü bir üçgene, 80 birimde aynı yönlü bir üçgene denk geliyor.",
      ],
    ],
    [
      "goruntude-kirpma-ve-kadraj",
      "Bank kalırken tabela nereye gitti?",
      "Çevreyi oku",
      "Geniş görünümde bank ve direkli tabela aynı arazide yer alır.",
      "Kadrajı daralt",
      "Bakış bankın üzerinde yoğunlaşırken sağ sınır sola doğru kayıyor.",
      "Dışarıda kalanı bul",
      "Banka yaklaşılması tabelanın yerinden söküldüğünü göstermez. Karede görülebilen alan değişmiştir.",
      [
        "Bank büyüyerek görünür kalıyor. Tabela sağ sınırdan dışarı çıktığında yeni kareden tabelanın konumunu okuyamıyoruz.",
        "Artı, bankın yakınındaki sabit bakış merkezini gösteriyor. Kadraj buraya daraldıkça sağdaki tabela görünür alanın dışında kalıyor.",
      ],
    ],
    [
      "saydam-boya-katmanlari",
      "Aynı boyaların iki yüzü",
      "İlk tabakayı boya",
      "Kâğıdın üstünde önce sarı leke kurulur.",
      "Maviyi bindir",
      "Örtücülük yüzde 58 iken alttaki renk ortak alana katkı yapar.",
      "Tabaka sırasını çevir",
      "Aynı iki renk ters sırayla uygulandığında ortak bölgede üstteki boyanın payı artar.",
      [
        "Mavi sarının üstündeyken ve sarı mavinin üstüne geldiğinde kesişimde iki farklı ton görülüyor. Boyaların kapladığı ortak alan aynı.",
        "İnce çerçeve tam kesişim alanını ayırıyor. Çerçevenin içindeki ton üstteki renge yaklaşırken dışındaki tek katlı bölgeler aynı kalıyor.",
      ],
    ],
    [
      "kesik-kontur-ve-tamamlama",
      "Bir sınırın eksik bölümü",
      "İki ucu izle",
      "İki renkli ucun arasında çizgi var mı? Önce kılavuzları kapatıp sağ kenarı gözünle tamamlamayı dene.",
      "Aralığı aç",
      "Yukarıdaki uç yükselirken aşağıdaki uç iniyor. Üst ve alt köşelerin arasındaki uzaklık aynı. Peki iki ucun hizası değişiyor mu?",
      "Görülen ile tamamlanan",
      "Başta on iki birim olan açıklık şimdi altmış birim. Kesikli kılavuz yalnız gözünün tamamlayabileceği yolu gösteriyor. Bu yolun tamamını gerçekten çizilmiş gibi gördün mü?",
      [
        "Sağ kenardaki iki renkli uç arasındaki boşluk büyüyor. Öteki üç kenar yerinde kalıyor.",
        "İki uç arasındaki ince kesikli çizgi, gözün tamamlayabileceği yolu işaretliyor. Gerçek kontur, renkli uçlarda bitiyor.",
      ],
    ],
    [
      "acik-koyu-kutleleri",
      "Sekiz karoyla iki düzen",
      "İç kenarları say",
      "Her karonun kenarı bir birim. İlk dizilişte her komşu çifti farklı tonda. Üstte üç, altta üç, iki sıra arasında dört kenar var.",
      "Koyuları izle",
      "Karolar yer değiştirirken koyu olanları gözden kaçırma. Kılavuzları açarsan 1, 3, 6 ve 8 numaralı karoları izleyebilirsin.",
      "Sınırları karşılaştır",
      "Son dizilişte koyu karolar yine yüzeyin yarısını kaplıyor. Artık açıkla koyu yalnız ortadaki iki kenarda buluşuyor. Sınır on birimden iki birime indi.",
      [
        "Dört koyu karo soldaki iki sütunda toplanıp tek koyu bölge oluşturuyor. Koyu alanın toplamı başlangıçtakiyle aynı.",
        "Numaraları izleyince 1, 3, 6 ve 8’in solda birleştiği görülüyor. Tek kütle gibi görünen bölüm hâlâ dört ayrı karodan oluşuyor.",
      ],
    ],
    [
      "gorsel-sanatlar-ve-kompozisyon",
      "İki görsel ağırlığın denge noktası",
      "İlk odağı seç",
      "Dairenin ağırlığı iki, ikinci öğenin ağırlığı üç birimdir.",
      "İkinci öğeyi taşı",
      "Denge noktası iki öğeyi birleştiren doğru üzerinde ağır olana daha yakındır.",
      "Çerçeveyle karşılaştır",
      "Kavşaklar üçler çizgilerini gösterir. Ağırlıklı merkezin çerçeve merkezinden farklı yerde olabileceğini izle.",
      [
        "Kare sağa giderken iki biçimi birleştiren doğru üzerindeki denge işareti de sağa kayıyor. İşaret, ağırlığı üç birim olan kareye daha yakın.",
        "Üçler çizgileri yerinde kalıyor. Ağırlıklı merkezi gösteren artı ise kareyle birlikte hareket ediyor ve çerçevenin sağ yarısında duruyor.",
      ],
    ],
    [
      "mimarlik-tarihi-ve-yapi",
      "Sarkan zincirden taş kemere",
      "Zinciri as",
      "Eş aralıklı yatay örneklerin oluşturduğu zincirin en alt noktasını bul.",
      "Biçimi ters çevir",
      "Çekme altında sarkan zincir biçiminin tersini taş kemerin ekseni olarak düşün.",
      "Yük yolunu takip et",
      "Kemerin iki ayağı yükü mesnetlere iletir. Bu kesit tek başına üç boyutlu kubbenin çember kuvvetini vermez.",
      [
        "Sarkmış zincirin orta noktası iki sabit uç arasından yukarı dönüyor. Başlangıçta en altta olan nokta kemerin tepesini oluşturuyor.",
        "Yatay kılavuz iki mesnedi birleştiriyor. Orta nokta önce bu çizginin altında, sonra aynı uzaklıkta üstünde görülüyor.",
      ],
    ],
    [
      "perspektif-ve-simetri",
      "Rayların buluştuğu çizgi",
      "Traversleri diz",
      "Eşit aralıklı traversler yerde birbirine paraleldir.",
      "Derinliği izdüşür",
      "Uzak traverslerin görüntü aralığı küçülür. Ray izleri ortak kaçış noktasına yönelir.",
      "Ufku denetle",
      "Kılavuzları uzattığında aynı doğrultudaki iki izin nerede buluştuğunu görebilirsin.",
      [
        "Uzağa doğru traverslerin hem boyu hem aralığı küçülüyor. Rayların iki izi ufukta birbirine yaklaşıyor.",
        "Ufuktaki artı iki ray izinin yöneldiği ortak kaçış noktasını işaretliyor. Yakındaki traversler görüntüde daha geniş aralıklarla kalıyor.",
      ],
    ],
  ];
  function bench(g, x, y, k) {
    g.ctx.save();
    g.ctx.translate(x, y);
    g.ctx.scale(k, k);
    g.rect(-54, -41, 108, 10, navy);
    g.rect(-56, -18, 112, 10, navy);
    g.line(-41, -9, -45, 23, navy, 5);
    g.line(40, -8, 44, 23, navy, 5);
    g.ctx.restore();
  }
  function cross(g, x, y, r, c) {
    g.line(x - r, y, x + r, y, c, 2);
    g.line(x, y - r, x, y + r, c, 2);
  }
  const captions = [
    "İki kenar arasındaki açık alan",
    "Örtülen sınır derinlik ipucudur",
    "Taramada değişen çizgi aralığı",
    "Kalıptan kâğıda ters baskı",
    "İki mürekkebin kayıt işaretleri",
    "Desenin en küçük tekrar adımı",
    "Çerçeve dışına çıkan tabela",
    "Ortak alanda iki saydam katman",
    "Çizilmiş sınır ve tamamlanan aralık",
    "Dört açık ve dört koyu karo",
    "İki ağırlığın ortak merkezi",
    "Sarkan zincir ve ters kemer",
    "Paralel rayların kaçış noktası",
  ];
  const introductions = [
    "İki koyu biçim arasında kalan açık şekli izle. Boşluğun genişliğini, kâğıdın alanını değiştirmeden büyütebilir misin?",
    "Daire ve levha yer değiştirirken kesintiye uğrayan kenara bak. Öndeki biçimi hangi ipucu ele veriyor?",
    "Aynı mürekkebi koruyarak taramaların arasını daralt. Kâğıt uzaktan neden daha koyu görünür?",
    "Bir kalıbı kâğıda kapat. Okun yönü, basılacak yüzün öbür yanından bakınca nasıl değişiyor?",
    "İki renk kalıbı aynı kayıt işaretlerine oturmalı. Kayma en kolay hangi kenarda fark ediliyor?",
    "Komşu iki merkezin arası bir adım, yani 40 birim. Önce üçgenlerin yönünü izle. Sonra kılavuzları açıp aynı yönü tekrar bulduğun mesafeyi ölç.",
    "Çerçeveyi banka doğru daralt. Başta görülen tabelaya ilişkin hangi bilgi kadrajla birlikte kayboluyor?",
    "İki saydam boya tabakasını ters sırada uygula. Ortak bölgenin rengi aynı kalıyor mu?",
    "Bir dikdörtgenin kenarında giderek büyüyen aralık var. Gözünün tamamladığı parça hangi iki uç arasında?",
    "Karoların yerini değiştirince koyu alan büyümüş gibi görünebilir. Koyu karoları ve iki ton arasındaki sınırları ayrı ayrı say.",
    "İki biçimin görsel ağırlığını bu çizimde iki ve üç birim kabul et. İkinci biçim kayınca denge noktası nereye gider?",
    "Bir zincirin asılı biçimini iki mesnet arasında tersine çevir. Kemerin hangi özelliğini bu düşünce modeliyle inceleyebilirsin?",
    "Uzağa giden raylar ve eş aralıklı traversler aynı zeminde. Görüntüde hangi aralıkların küçüldüğünü karşılaştır.",
  ];
  const scenes = {};
  rows.forEach(([slug, title, a, aa, b, bb, c, cc, results], i) => {
    scenes[slug] = {
      title,
      lead: introductions[i],
      steps: [
        { title: a, text: aa },
        { title: b, text: bb },
        { title: c, text: cc },
      ],
      choices: { label: "Çizim katmanı", options: ["Yalnız çizim", "Kılavuzları göster"], results },
      draw(g, t) {
        const ctx = g.ctx,
          p = g.phase(t, 0.12, 0.88),
          d = p * p * (3 - 2 * p),
          guide = g.choice === 1;
        const x = 112,
          y = 48,
          w = 576,
          h = 285;
        g.rect(x + 8, y + 8, w, h, "#071419");
        g.rect(x, y, w, h, ivory);
        for (let j = 0; j < 92; j++) {
          const xx = x + 6 + ((j * 97) % (w - 14)),
            yy = y + 5 + ((j * 79) % (h - 12));
          g.line(xx, yy, xx + 2, yy + 1, "#83745c36", 1);
        }
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, w, h);
        ctx.clip();
        if (i === 0) {
          const gap = 30 + 90 * d;
          g.rect(400 - gap / 2 - 90, 99, 90, 171, navy);
          g.rect(400 + gap / 2, 99, 90, 171, navy);
          if (guide) {
            const xx = 400 - gap / 2;
            g.rect(xx, 99, gap, 171, "#d6bc91");
            ctx.save();
            ctx.beginPath();
            ctx.rect(xx, 99, gap, 171);
            ctx.clip();
            for (let k = -171; k < gap; k += 14) g.line(xx + k, 270, xx + k + 171, 99, rust, 1.7);
            ctx.restore();
          }
          g.line(400 - gap / 2, 287, 400 + gap / 2, 287, rust, 2);
          cross(g, 400 - gap / 2, 287, 5, rust);
          cross(g, 400 + gap / 2, 287, 5, rust);
          g.text(400, 315, Math.round(gap / 1.5) + " birim", 18, navy, "center");
        }
        if (i === 1) {
          const xx = 296 + 104 * d;
          const rect = () => g.rect(394, 117, 144, 132, ochre);
          const circ = () => g.circle(xx, 173, 72, sea);
          if (t < 0.64) {
            rect();
            circ();
          } else {
            circ();
            rect();
          }
          if (guide) {
            g.circle(xx, 173, 74, null, navy, 1);
          }
        }
        if (i === 2) {
          const delta = 22 - 11 * d;
          for (let j = 0; j < 55; j++) {
            const xx = 176 + j * delta;
            if (xx <= 628) g.line(xx, 95, xx, 279, navy, 3.7);
          }
          if (guide) {
            g.line(176, 295, 176 + delta, 295, rust, 3);
            cross(g, 176, 295, 5, rust);
            cross(g, 176 + delta, 295, 5, rust);
          }
        }
        if (i === 3) {
          ctx.save();
          ctx.translate(400, 185);
          ctx.scale(Math.cos(Math.PI * d), 1);
          g.rect(-146, -91, 292, 182, "#b88761", navy, 2);
          g.path(
            [
              [-85, -18],
              [26, -18],
              [26, -50],
              [89, 0],
              [26, 50],
              [26, 18],
              [-85, 18],
            ],
            navy,
            3,
            navy,
            true,
          );
          ctx.restore();
          if (guide) g.line(400, 71, 400, 301, rust, 2);
        }
        if (i === 4) {
          for (const [dx, color] of [
            [0, "#2680a5"],
            [42 * d, "#ce4b51"],
          ]) {
            cross(g, 210 + dx, 202, 12, color);
            cross(g, 579 + dx, 202, 12, color);
            g.path(
              [
                [305 + dx, 253],
                [398 + dx, 105],
                [492 + dx, 253],
              ],
              color,
              7,
              null,
              true,
            );
          }
          // Bir baskı birimi çizimde altı birim. İki kayıt artısını aynı ölçekle ölç.
          for (const left of [210, 579]) {
            const right = left + 42 * d;
            g.circle(left + 21, 202, 53, null, "#ab9872", 2);
            if (guide) {
              g.line(left, 221, left, 275, "#2680a5", 2);
              g.line(right, 221, right, 275, rust, 2);
              g.line(left, 269, right, 269, navy, 3);
              for (let j = 0; j <= 7; j++) {
                const xx = left + 6 * j;
                g.line(xx, 265, xx, 273, navy, 1.2);
              }
              g.text(left + 21, 303, (7 * d).toLocaleString("tr-TR", {maximumFractionDigits: 1}) + " birim", 20, navy, "center");
            }
          }
          if (guide) {
            g.line(398, 89, 398 + 42 * d, 89, navy, 2);
            g.circle(398 + 42 * d, 89, 4, rust);
          }
        }
        if (i === 5) {
          for (let j = 0; j < 6; j++) {
            ctx.save();
            ctx.translate(207 + j * 77, 183);
            ctx.rotate(j % 2 ? Math.PI * g.phase(t, 0.12, 0.48) : 0);
            g.path(
              [
                [-25, -34],
                [27, 0],
                [-25, 34],
              ],
              navy,
              3,
              navy,
              true,
            );
            ctx.restore();
            if (guide) g.circle(207 + j * 77, 263, 3, navy);
          }
          const step = g.phase(t, 0.5, 0.66) + g.phase(t, 0.76, 0.96);
          if (guide) {
            const end = 207 + 77 * step;
            g.path([[end - 25, 149], [end + 27, 183], [end - 25, 217]], rust, 4, "#ba4a3f44", true);
            g.line(207, 279, end, 279, sea, 3);
            for (let k = 0; k < 3; k++) {
              g.line(207 + k * 77, 274, 207 + k * 77, 285, sea, 2);
              g.text(207 + k * 77, 309, k * 40, 17, navy, "center");
            }
            g.text(415, 92, "Bir adım = 40 birim", 21, navy, "center");
          } else {
            const left = 207 + 77 * step;
            g.line(left - 24, 235, left + 24, 235, rust, 4);
          }
        }
        if (i === 6) {
          const z = 1 + d * 0.82;
          ctx.save();
          ctx.translate(312, 212);
          ctx.scale(z, z);
          ctx.translate(-312, -212);
          g.rect(90, 55, 650, 158, "#b9d4ce");
          g.path(
            [
              [90, 218],
              [248, 128],
              [345, 188],
              [502, 112],
              [750, 218],
            ],
            null,
            0,
            "#708e83",
            true,
          );
          g.rect(90, 218, 680, 145, "#b3ad7c");
          bench(g, 316, 231, 1);
          g.line(570, 141, 570, 257, navy, 8);
          g.rect(529, 129, 84, 29, ochre, navy, 3);
          ctx.restore();
          if (guide) cross(g, 312, 212, 13, rust);
        }
        if (i === 7) {
          const q = g.phase(t, 0.1, 0.51);
          const layer = (xx, yy, w, h, color) => {
            ctx.save();
            ctx.globalAlpha = 0.58;
            g.rect(xx, yy, w, h, color);
            ctx.restore();
          };
          const yl = () => layer(243, 106, 199, 145, "#e4a70e");
          const bl = () => layer(518 - 150 * q, 151, 167, 116, "#146fa0");
          if (t < 0.67) {
            yl();
            bl();
          } else {
            bl();
            yl();
          }
          if (guide) {
            g.rect(369, 151, 73, 100, null, navy, 2);
          }
        }
        if (i === 8) {
          const gap = 18 + 72 * d;
          const top = 185 - gap / 2, bottom = 185 + gap / 2;
          // İkinci küçük çizimde uçların başlangıç konumunu dondur.
          g.path([[232, 176], [232, 96], [147, 96], [147, 273], [232, 273], [232, 194]], navy, 4);
          g.circle(232, 176, 6, rust);
          g.circle(232, 194, 6, "#267582");
          g.text(190, 80, "Başlangıç", 18, navy, "center");
          g.path(
            [
              [505, 185 - gap / 2],
              [505, 96],
              [293, 96],
              [293, 273],
              [505, 273],
              [505, 185 + gap / 2],
            ],
            navy,
            7,
          );
          g.circle(505, top, 9, rust);
          g.circle(505, bottom, 9, "#267582");
          if (guide) {
            ctx.setLineDash([2, 7]);
            g.line(505, top, 505, bottom, rust, 2);
            ctx.setLineDash([]);
            g.line(522, top, 594, top, rust, 2);
            g.line(522, bottom, 594, bottom, sea, 2);
            g.line(587, top, 587, bottom, navy, 3);
            g.text(627, 191, (gap / 1.5).toLocaleString("tr-TR", { maximumFractionDigits: 1 }), 21, navy, "center");
            g.text(627, 214, "birim", 16, navy, "center");
            g.text(190, 306, "12 birim", 18, navy, "center");
          }
        }
        if (i === 9) {
          // İki sırayı sırayla aç. Numaralar geçişte de kendi karolarında kalsın.
          const end = [0, 2, 1, 3, 7, 5, 6, 4];
          const spread = g.phase(t, 0.08, 0.18) - g.phase(t, 0.81, 0.91);
          const side = 70 - 26 * spread;
          for (let j = 0; j < 8; j++) {
            const row = Math.floor(j / 4), column = j % 4;
            const shift = end[j] - j, u = t - row * 0.32;
            const lift = g.phase(u, 0.18, 0.25) - g.phase(u, 0.42, 0.49);
            const slide = g.phase(u, 0.25, 0.42);
            const px = 295 + (column + shift * slide) * 70;
            const py = 148 + row * 70 + (row ? 18 : -18) * spread - Math.sign(shift) * 54 * lift;
            const black = (row + column) % 2 === 0;
            g.rect(px - side / 2, py - side / 2, side, side, black ? navy : "#edcb89", ivory, 1);
            if (guide) g.text(px, py + 7, String(j + 1), 21, black ? ivory : navy, "center");
          }
          if (t < 0.08 || t >= 0.91) {
            const first = t < 0.08;
            const mark = first ? g.phase(t, 0, 0.07) : g.phase(t, 0.91, 0.98);
            for (const px of first ? [330, 400, 470] : [400])
              g.line(px, 113, px, 113 + 140 * mark, rust, 4);
            if (first) g.line(260, 183, 260 + 280 * mark, 183, rust, 4);
            g.text(400, 299, first ? "3 + 3 + 4 = 10" : "1 + 1 = 2", 23, navy, "center");
          }
        }
        if (i === 10) {
          const px = x + 0.67 * w,
            py = y + 0.33 * h,
            qx = x + (0.28 + 0.44 * d) * w,
            qy = y + 0.55 * h;
          g.circle(px, py, 28, sea);
          g.rect(qx - 28, qy - 28, 56, 56, rust);
          g.line(px, py, qx, qy, navy, 2);
          cross(g, (2 * px + 3 * qx) / 5, (2 * py + 3 * qy) / 5, 12, navy);
          if (guide)
            for (const v of [1 / 3, 2 / 3]) {
              g.line(x + v * w, y, x + v * w, y + h, "#8c8c71", 1);
              g.line(x, y + v * h, x + w, y + v * h, "#8c8c71", 1);
            }
        }
        if (i === 11) {
          const points = [];
          for (let j = 0; j <= 30; j++) {
            const xx = -205 + (j * 410) / 30,
              yy = 92 * (1 - (Math.cosh(xx / 160) - 1) / (Math.cosh(205 / 160) - 1));
            points.push([400 + xx, 191 + yy * Math.cos(Math.PI * d)]);
          }
          g.path(points, navy, 3);
          points.forEach(([xx, yy], j) => {
            if (j % 2 === 0) {
              g.circle(xx, yy, t < 0.53 ? 5 : 9, t < 0.53 ? sea : ochre, navy, 2);
            }
          });
          for (const xx of [195, 605]) {
            g.rect(xx - 12, 191, 24, 87, navy);
          }
          if (guide) {
            const middle = points[15][1];
            g.line(195, 191, 605, 191, rust, 3);
            g.line(400, 191, 400, middle, rust, 4);
            for (const end of [195, 605]) g.circle(end, 191, 8, ivory, rust, 3);
            g.circle(400, middle, 8, rust);
            g.text(420, 306, "Mesnetleri birleştiren doğru", 18, navy, "center");
          }
        }
        if (i === 12) {
          const horizon = 115;
          g.rect(112, 49, 576, 66, "#adceca");
          g.line(112, horizon, 688, horizon, sea, 2);
          for (const side of [-1, 1]) g.line(400 + side * 188, 333, 400 + side * 6, horizon + 7, navy, 5);
          for (let j = 0; j < 17; j++) {
            const z = 0.72 + j * 0.48 + d * 0.48,
              yy = horizon + 171 / z,
              hh = 149 / z;
            g.line(400 - hh, yy, 400 + hh, yy, navy, Math.max(1, 5 / z));
          }
          if (guide) {
            cross(g, 400, horizon, 12, rust);
            g.text(422, 104, "Kaçış noktası", 18, navy);
          }
        }
        ctx.restore();
        for (const [xx, yy] of [
          [86, 57],
          [714, 57],
          [86, 325],
          [714, 325],
        ])
          cross(g, xx, yy, 6, "#81969a");
        g.text(400, 373, captions[i], 18, "#dac9ab", "center");
      },
    };
  });
  window.AcelyaScenes.register(scenes);
})();
