(() => {
  const ivory = "#f5e5c0",
    navy = "#193849",
    rust = "#ba4a3f",
    ochre = "#e3aa42",
    sea = "#498e92";
  const rows = [
    [
      "negatif-alan-ve-siluet",
      "Bir parça kesmeden boşluğu büyüt",
      "Parçaları ölç",
      "İki lacivert dikdörtgenin her biri 60 birim genişliğinde. Aralarında kaç birim açıklık var?",
      "Ortaya bak",
      "İç kenarlar birbirinden uzaklaşıyor. Orta şeridi genişletmek için gereken alanı nereden aldın?",
      "Dış payları bul",
      "Kılavuzları aç. Ortanın kazandığı alanı solda ve sağda kaybettiğin paylarla karşılaştır.",
      [
        "Orta şerit 20 birimden 80 birime çıktı. Eni 60 birim kalan iki parçanın arasına artık aynı parçadan bir tane daha sığar.",
        "Dış paylar 80’er birimden 50’şer birime indi. Her iki yandan alınan 30’ar birim ortaya eklenince şerit 60 birim genişledi.",
      ],
    ],
    [
      "ortusme-ve-derinlik",
      "Bir kavşakta iki derinlik",
      "Yayı izle",
      "Beyaz noktayı izle. Sarı levhanın yatay kenarı diskin yayına gelince ne oluyor?",
      "Sırayı tersine çevir",
      "İkinci baskıda sarı levhayı üste koy. Aynı kavşaktan geçerken bu kez beyaz nokta hangi yolu izliyor?",
      "Örtülen bölümü bul",
      "Kılavuzları aç. Kesikli izi parmağınla kapat. Gözün, görünmeyen parçayı nerede tamamlıyor?",
      [
        "İlk baskıda beyaz nokta diskin yayını izledi. İkinci baskıda sarı levhanın düz kenarından geçti. İki baskıda da üst kavşak yerinde kaldı.",
        "İlk baskıda levhanın örtülen sol kenarı ve iki kısa yatay parça kesikli. İkinci baskıda kesikli iz, diskin sarının altında kalan yayını tamamlıyor.",
      ],
    ],
    [
      "tarama-cizgileri-ve-ton",
      "Bir çizgi daha, başka bir ton",
      "İlk geçiş",
      "İki vazonun üzerinde 12 birimde bir çizgi beliriyor. İzin eni 2 birim. Taramayı dış çizgilerden ayır.",
      "Aralara gir",
      "Yalnız sağdaki vazonun boşluklarına yeni çizgiler giriyor. Soldan sağa ilerleyen sınırı izle.",
      "Bir adım uzaklaş",
      "Sağdaki vazonun gövdesi koyulaştı. İlk geçişin çizgileri aynı kaldığına göre yeni ton nereden geldi?",
      [
        "İlk geçişte iki vazo aynı tondaydı. Yeni çizgiler sağdaki boşlukları bölünce gövde daha koyu göründü. Tek bir çizginin rengini değiştirmedik.",
        "Büyütülmüş kesitlerde solda 12 birimin 2’si, sağda 4’ü mürekkepli. İkinci çizgi de 2 birim kalınlığında. Koyu alanın payı iki katına çıktı."
      ]
    ],
    [
      "baski-kalibinda-ters-goruntu",
      "Sağdan sola geçen ok",
      "İki işaret seç",
      "Ok ucu sağda, nokta sol üstte. Bu ikisini birlikte izlemek ne işe yarayacak?",
      "Yüzü çevir",
      "Sağdaki çizim, karşılıklı iki yüzü karşılaştırmak için kalıp desenini düşey ekseni çevresinde çeviriyor. Tam yandan bakınca ok nereye gitti?",
      "İzi karşılaştır",
      "Kâğıttaki ok sola bakıyor. Nokta da sağa geçti. Peki üst kenara uzaklığı değişti mi?",
      [
        "Ok ucu sola, nokta sağa geçti. Nokta yine okun üstünde. Deseni kâğıt üzerinde yarım tur döndürseydin nokta aşağı inerdi.",
        "Kalıp yüzünde ucun konumu +83 birim. Son karede −83 birim. Noktaların hizasındaki yatay kılavuz aynı yükseklikte kaldı.",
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
      "Parkın ne kadarı kaldı?",
      "Kaynağı oku",
      "Geniş resimde bankın sağında bir tabela var. Tabelanın sağ kenarını ve direğini bul.",
      "Sağ sınırı izle",
      "Kesitin iki kenarı içeri kayıyor. Sağ kenar tabelayı keserken direk hâlâ görünür mü?",
      "İki bakışı ayır",
      "Yakın görüntüde bankın ayaklarını yeniden bul. Kılavuzları açıp soldaki beyaz çerçevenin dışında nelerin kaldığına bak.",
      [
        "Sağdaki kesitte önce tabelanın sağ kenarı, sonra direği kayboldu. Bankın iki ayağı da görünüyor. Kaynak resimde tabela yerinde.",
        "Çerçevenin sağ sınırı 300’den 171’e geldi. Tabelanın sol kenarı 214’te kaldı. Seçilen 144 birimlik kesitte tabelaya yer yok.",
      ],
    ],
    [
      "saydam-boya-katmanlari",
      "Son fırça izini nereden tanırsın?",
      "Alt katı bul",
      "Solda sarı, sağda mavi hazır. Her iz, altındaki kâğıdın görünümünü %58 oranında örtüyor.",
      "İkinci rengi izle",
      "İki fırça ters yönlerde ilerliyor. Kesişimde ilk renkten geriye ne kalacak?",
      "Üç yeri karşılaştır",
      "İki resmin sol uçları mavi, sağ uçları sarı. İkisinin de ortasına bak. Sırayı değiştirdiğimiz nereden belli?",
      [
        "Mavi son sürüldüğünde orta bölge maviye, sarı son sürüldüğünde sarıya yaklaştı. İki resmin tek katlı uçları aynı renkte kaldı.",
        "Ortadaki örnekte son rengin payı %58, ilk renginki yaklaşık %24, zeminin payı yaklaşık %18. Şeritlerde aynı uzunluktaki ilk bölümlerin rengi değişti."
      ]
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
      "Zincirin en alt halkası nereye gider?",
      "Aşağıya bak",
      "İki uç aynı yükseklikte. Zincirin tam ortasındaki kırmızı noktanın uçları birleştiren doğruya uzaklığını bul.",
      "Tam yandan izle",
      "Dönüş sırasında kırmızı nokta mesnetlerin hizasından geçiyor. Burada zincirin önden görünüşünü izliyorsun. Zincir gerilip kısalmıyor.",
      "Taşları yerleştir",
      "Sarkan eğrinin tersine taş diz. Kılavuzlarda başlangıçtaki eğriyle kemer ekseni arasındaki simetriyi bul. Atölyede yükü değiştirirsen aynı eğriye güvenebilir misin?",
      [
        "Başta en aşağıda olan kırmızı nokta kemer tepesine geldi. Sarı uçlar yerinde kaldı. Taşlar eğri boyunca iki uçtan tepeye doğru dizildi.",
        "Orta nokta başta mesnet hizasının yaklaşık 119 birim altında, sonda aynı miktarda üstünde. İki mesnet arasındaki 480 birimlik açıklık değişmedi.",
      ],
    ],
    [
      "perspektif-ve-simetri",
      "Raylar ufukta buluşur mu?",
      "Göz hizası",
      "Raylar arasındaki uzaklık gerçekte aynı. Görüntüde iki rayın birbirine en yakın durduğu yeri bul.",
      "Bir travers seç",
      "Sana yaklaştıkça uçları iki yana açılıyor. Seçtiğin traversle arkasındaki arasına da bak.",
      "Yönü uzat",
      "Aynı boydaki traverslerin görüntüleri öne geldikçe genişliyor. İki rayın yöneldiği ufuk noktası yerinde kaldı mı?",
      [
        "Öne gelen traversler genişledi, görüntüde araları açıldı. Uzakta raylar aynı noktaya yönelmeyi sürdürdü. Giderek daralan, rayların resimdeki aralığı.",
        "Son karede iki işaretli traversin görüntü genişlikleri 320 ve 160 birim. Uzaktakinin derinliği yakındakinin iki katı. İki rayın kaçış noktası sabit."
      ]
    ],
  ];
  // Afişin iki yanında kalan pay da ölçüye dahildir. 300 × 140 birimlik
  // atölye çiziminin her birimi burada iki tuval pikseli.
  function cutPaper(g, t, guide) {
    const width = 20 + Math.round(60 * t), margin = (180 - width) / 2;
    g.rect(100, 56, 600, 280, ivory);
    for (const left of [margin, margin + 60 + width]) {
      const x = 100 + 2 * left;
      g.rect(x, 100, 120, 192, navy);
      for (let i = 0; i < 20; i++) {
        const u = x + 6 + i * 43 % 100, v = 103 + i * 71 % 185;
        g.line(u, v, u + 5, v - 2, "#85adad44", 2);
      }
    }
    if (guide) {
      g.rect(400 - width, 100, 2 * width, 192, "#fad37f");
      for (let y = 110; y < 292; y += 12)
        g.line(405 - width, y, 395 + width, y - 7, "#cc7739", 2);
      for (const x of [400 - width, 400 + width]) g.line(x, 100, x, 292, rust, 4);
      g.text(100 + margin, 204, String(margin).replace(".", ","), 24, navy, "center");
      g.text(700 - margin, 204, String(margin).replace(".", ","), 24, navy, "center");
      g.text(400, 37, "Dış paylar ve orta şerit", 23, ivory, "center");
    } else g.text(400, 37, "İki parça, üç boşluk", 23, ivory, "center");
    for (const [x, w, label] of [[400 - width - 60, 120, 60], [400, width * 2, width], [460 + width, 120, 60]]) {
      const color = x === 400 ? rust : navy;
      g.line(x - w/2, 306, x + w/2, 306, color, 3);
      for (const u of [x - w/2, x + w/2]) g.line(u, 300, u, 312, color, 3);
      g.text(x, 88, Number(label).toFixed(0), 24, color, "center");
    }
    g.text(400, 377, "Orta şerit  ·  " + width.toFixed(0) + " birim", 25, g.colors.gold, "center");
  }

  // Solda baskı sırasını değiştir. Sağda aynı kavşağı büyük ölçekte izle.
  function occlusion(g, t, guide) {
    const ctx = g.ctx, front = t < 0.5, u = (t - (front ? 0 : 0.5)) * 2;
    const joint = Math.sqrt(40 ** 2 - 30 ** 2);
    function layers(scale, x, y, close) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      const disk = () => g.circle(0, 0, 40, "#1c5472");
      const plate = () => g.rect(13, -30, 90, 60, ochre);
      if (front) { plate(); disk(); } else { disk(); plate(); }
      if (guide) {
        ctx.setLineDash([6 / scale, 6 / scale]);
        if (front) g.path([[joint, -30], [13, -30], [13, 30], [joint, 30]], ivory, 3 / scale);
        else {
          const arc = Math.asin(30 / 40);
          g.path(Array.from({length: 45}, (_, i) => {
            const a = arc * (i / 22 - 1);
            return [40 * Math.cos(a), 40 * Math.sin(a)];
          }), navy, 3 / scale);
        }
        ctx.setLineDash([]);
      }
      // İz ucu iki durumda da üst kavşaktan aynı anda geçer.
      const a = -Math.asin(0.75) + (u - 0.5) * 1.06;
      const point = front ? [40 * Math.cos(a), 40 * Math.sin(a)] : [joint + (u - 0.5) * 26, -30];
      for (const dy of close ? [-30] : [-30, 30])
        g.circle(joint, dy, 5, null, rust, 3 / scale);
      g.circle(...point, 7 / scale, "#ffefe2", rust, 3 / scale);
      ctx.restore();
    }
    g.rect(28, 52, 744, 283, ivory);
    g.text(229, 36, front ? "Disk önde" : "Levha önde", 24, ivory, "center");
    g.text(607, 36, "Üst kavşak", 24, ivory, "center");
    layers(2.55, 144, 195, false);
    g.line(450, 194, 470, 194, sea, 3);
    g.path([[461, 185], [470, 194], [461, 203]], sea, 3);
    ctx.save();
    ctx.beginPath();
    ctx.arc(610, 194, 125, 0, Math.PI * 2);
    ctx.clip();
    g.rect(485, 69, 250, 250, "#fff5db");
    layers(6, 610 - 6 * joint, 374, true);
    ctx.restore();
    g.circle(610, 194, 125, null, navy, 4);
    g.text(400, 377, guide ? "Kesikli iz  ·  örtülen bölüm" : "Beyaz nokta hangi sınırda?", 23, g.colors.gold, "center");
  }

  // Okun üstündeki nokta, yatay yansıma ile düzlemde yarım turu ayırır.
  function reliefPrint(g, t, guide) {
    const c = g.ctx, k = Math.cos(Math.PI * t);
    const motif = () => {
      g.path([[-95,-13],[10,-13],[10,-41],[83,1],[10,43],[10,15],[-95,15]], null, 0, rust, true);
      g.circle(-79, -62, 10, navy);
    };
    for (const x of [210,590]) {
      g.rect(x - 166, 73, 332, 238, x === 210 ? "#deb384" : ivory);
      if (x === 210) {
        for (let i = 0; i < 18; i++) {
          const y = 82 + 13 * i;
          g.path(Array.from({length: 51}, (_, j) => [x - 160 + 6.4 * j, y + 3 * Math.sin(j * 0.32 + i)]), "#79533055", 1.5);
        }
      }
      if (guide) {
        g.line(x, 60, x, 274, g.colors.teal, 6);
        g.line(x, 73, x, 274, navy, 2);
        g.line(x - 155, 130, x + 155, 130, sea, 2);
      }
      c.save();
      c.translate(x, 192);
      if (x === 590) {
        // Yüzü üst kenarı yukarıda tutarak düşey eksen çevresinde çevir.
        if (Math.abs(k) > 0.0001) {
          c.scale(k, 1);
          g.rect(-148, -95, 296, 190, k > 0 ? "#d9a67399" : "#fff4cf77", navy, 2);
          motif();
        } else g.line(0, -95, 0, 95, navy, 5);
      } else motif();
      c.restore();
      if (guide) {
        const dx = 83 * (x === 210 ? 1 : k);
        g.line(x, 264, x + dx, 264, rust, 4);
        g.line(x + dx, 202, x + dx, 273, rust, 2);
        g.circle(x + dx, 264, 5, rust);
        g.rect(x - 37, 276, 74, 30, ivory);
        g.text(x, 300, (dx > 0.5 ? "+" : "") + Math.round(dx), 24, navy, "center");
      }
    }
    g.text(210, 46, "Kalıp yüzü", 24, ivory, "center");
    g.text(590, 46, t === 1 ? "Kâğıttaki iz" : "Yüzü çevir", 24, ivory, "center");
    g.text(400, 368, guide ? "Ok ucunun eksene göre konumu" : "Üstteki noktayı gözden kaçırma", 24, g.colors.gold, "center");
  }

  // İki görünüm aynı çizimin farklı kesitleri. Atölyedeki SVG viewBox
  // değerlerine kadar yaklaşırken sağ panelde hiçbir nesneyi yerinden oynatma.
  function parkCrop(g, t, guide) {
    const c = g.ctx, left = 27 * t, top = 40 * t, w = 300 - 156 * t, h = w * 140 / 300;
    function landscape() {
      g.rect(0, 0, 300, 140, "#efbd8e");
      g.circle(193, 44, 25, "#ffe8a0");
      g.path([[0,66],[70,36],[96,49],[151,23],[190,60],[221,47],[300,73],[300,140],[0,140]], null, 0, "#9b8c87", true);
      g.path([[0,48],[64,65],[125,64],[183,78],[300,41],[300,140],[0,140]], null, 0, "#4d8986", true);
      g.path([[0,72],[99,85],[187,87],[300,66],[300,140],[0,140]], null, 0, "#afbf7b", true);
      g.path([[0,117],[300,96],[300,102],[0,140]], null, 0, "#ecce93", true);
      for (const [x,y,r] of [[24,93,24],[39,99,15],[255,96,16],[279,88,25],[165,88,11]]) {
        g.line(x, y, x, y - r * 1.8, navy, 3);
        for (const a of [-1,1,0]) g.circle(x + a * 0.42*r, y - r*(a ? 1.5 : 2.15), 0.8*r, a === 0 ? "#408375" : "#285760");
      }
      g.line(55, 103, 139, 103, "#706e4e", 3);
      g.rect(53, 82, 81, 6, navy);
      g.rect(58, 65, 70, 10, navy);
      for (const x of [61,121]) {
        g.rect(x, 87, 5, 15, navy);
        g.circle(x + 2,70,1.3,ochre);
      }
      g.rect(226,44,5,58,rust);
      g.rect(214,32,31,15,rust);
      g.path([[221,40],[237,40],[233,36],[237,40],[233,44]], ivory, 1.8);
    }
    for (const x of [20,410]) {
      c.save();
      c.translate(x, 100);
      c.scale(370 / 300, 370 / 300);
      c.beginPath();
      c.rect(0, 0, 300, 140);
      c.clip();
      if (x === 410) {
        c.scale(300 / w, 300 / w);
        c.translate(-left, -top);
      }
      landscape();
      if (guide && x === 20) {
        c.beginPath();
        c.rect(0, 0, 300, 140);
        c.rect(left, top, w, h);
        c.fillStyle = "#0b1425a4";
        c.fill("evenodd");
        g.rect(left, top, w, h, null, "#fff5d9", 3);
      }
      c.restore();
      g.text(x + 185, 71, x === 20 ? "Kaynak" : "Seçilen kesit", 24, ivory, "center");
      g.text(x + 185, 324, Math.round(x === 20 ? 300 : w) + " birim", 25, g.colors.gold, "center");
    }
    if (guide) g.text(400, 373, "Sağ sınır  ·  " + Math.round(left + w), 23, g.colors.teal, "center");
    else g.text(400, 373, "Bankın iki ayağını da bul", 23, ivory, "center");
  }

  // İki mesnet çevresinde rijit dönüşün önden izdüşümü. Ara şekiller
  // yük altındaki denge biçimleri değildir. Eş yay uzunluklu noktalar kullan.
  function hangingArch(g, t, guide) {
    const a = 260, half = 240, axis = 200;
    const angle = Math.PI * g.phase(t, 0, 0.8);
    const factor = Math.cos(angle);
    const sag = x => a * (Math.cosh(half / a) - Math.cosh(x / a));
    const points = Array.from({ length: 41 }, (_, i) => {
      const x = a * Math.asinh((i / 20 - 1) * Math.sinh(half / a));
      return [400 + x, axis + sag(x) * factor];
    });
    const dusk = g.ctx.createLinearGradient(0,40,0,340);
    dusk.addColorStop(0,"#10202b");
    dusk.addColorStop(.57,"#244355");
    dusk.addColorStop(1,"#112534");
    g.rect(0,39,800,308,dusk);
    // Yandan izdüşümde orta halka, mesnet ekseni etrafında bir yarım çember çizer.
    if (t < .8 || guide) {
      g.circle(79,104,56,"#132c3a","#477481",2);
      const cx=62, cy=104, radius=42;
      const px=cx+radius*Math.sin(angle), py=cy+radius*factor;
      g.ctx.beginPath();
      g.ctx.arc(cx,cy,radius,-Math.PI/2,Math.PI/2);
      g.ctx.strokeStyle="#578598";
      g.ctx.lineWidth=3;
      g.ctx.stroke();
      g.line(cx,cy,cx,py,"#8fd7ce",3);
      g.line(cx,cy,px,py,ochre,3);
      g.circle(cx,cy,5,ochre);
      g.circle(px,py,7,rust,ivory,2);
      g.text(79,185,"Yandan",21,ivory,"center");
    }
    for (const x of [160,640]) {
      for (let j = 0; j < 4; j++) g.rect(x - 28, axis + j * 31, 56, 30, j % 2 ? "#8d6952" : "#ae8668", navy, 2);
      g.rect(x - 37, axis, 74, 13, ivory);
      g.rect(x - 40, 324, 80, 12, ivory);
    }
    if (t > 0.8) {
      // Taşların sınırları teğete dik kesitlerden geçer.
      const corner = (i, r) => {
        const [x,y] = points[i], angle = Math.atan(Math.sinh((x - 400) / a));
        return [x - r * Math.sin(angle), y + r * Math.cos(angle)];
      };
      for (let i = 0; i < 40; i += 2) {
        const thickness = 19 * g.phase(t, 0.8 + Math.min(i,38-i) / 130, 0.86 + Math.min(i,38-i) / 130);
        if (thickness) {
          g.path([corner(i,-thickness),corner(i+2,-thickness),corner(i+2,thickness),corner(i,thickness)], navy, 2, i % 4 ? "#edc28c" : ivory, true);
          g.line(...corner(i,thickness*.78),...corner(i+2,thickness*.78),"#865b48",3);
        }
      }
    }
    g.path(points, t > 0.8 ? rust : g.colors.teal, 4);
    points.forEach(([x,y], i) => {
      if (i % 2 === 0 && t <= 0.8) g.circle(x,y,5,navy,g.colors.teal,2);
    });
    if (guide) {
      const middle = points[20][1];
      g.ctx.setLineDash([8,8]);
      g.line(160,axis,640,axis,"#c39073",3);
      g.ctx.setLineDash([]);
      g.line(400,axis,400,middle,g.colors.gold,4);
      const gap = Math.round(Math.abs(middle - axis));
      g.rect(664, 160, 127, 36, "#10202b");
      g.text(727, 186, gap + " birim", 22, ivory, "center");
      if (factor < 0) g.path(points.map(([x]) => [x, axis + sag(x-400)]), "#599897", 2);
    }
    for (const i of [0,20,40]) g.circle(...points[i],9,i === 20 ? rust : ochre,ivory,3);
    g.text(400, 35, t < 0.18 ? "Asılı zincir" : t <= 0.8 ? "Eğriyi ters çevir" : "Taş kemer", 24, ivory, "center");
    g.text(400, 380, guide ? "Mesnetler arası  ·  480 birim" : "Ortadaki kırmızı noktayı izle", 24, g.colors.teal, "center");
  }

  const studies = { 0: cutPaper, 1: occlusion, 3: reliefPrint, 6: parkCrop, 11: hangingArch };
  function cross(g, x, y, r, c) {
    g.line(x - r, y, x + r, y, c, 2);
    g.line(x, y - r, x, y + r, c, 2);
  }
  const captions = [
    "İki kenar arasındaki açık alan",
    "Örtülen sınır derinlik ipucudur",
    "Aynı kalemle iki vazo",
    "Kalıptan kâğıda ters baskı",
    "İki mürekkebin kayıt işaretleri",
    "Desenin en küçük tekrar adımı",
    "Çerçeve dışına çıkan tabela",
    "Kesişen iki fırça izi",
    "Çizilmiş sınır ve tamamlanan aralık",
    "Dört açık ve dört koyu karo",
    "İki ağırlığın ortak merkezi",
    "Sarkan zincir ve ters kemer",
    "Sabit yön, değişen genişlik",
  ];
  const introductions = [
    "İki lacivert kâğıdı iki yana kaydır. Ortadaki boşluk tek bir parçanın eniyle ne zaman boy ölçüşür?",
    "Afişteki iki renkli kâğıdın yeri sabit. Baskı sırası değişince hangi kenar öne çıkacak? Sağda üst kavşağın büyütülmüş hâline bak.",
    "Vazoların üzerindeki izler aynı kalınlıkta. Kâğıdı hiç boyamadan bıraktığın alan ton farkını nasıl yaratır?",
    "Kalıp yüzüne ve baskıya üst kenarları yukarıda kalacak biçimde bak. Sivri uçla birlikte üstteki küçük noktayı da izle.",
    "İki renk kalıbı aynı kayıt işaretlerine oturmalı. Kayma en kolay hangi kenarda fark ediliyor?",
    "Komşu iki merkezin arası bir adım, yani 40 birim. Önce üçgenlerin yönünü izle. Sonra kılavuzları açıp aynı yönü tekrar bulduğun mesafeyi ölç.",
    "Solda kaynak resim, sağda aynı resimden alınan kesit var. Bankın ayaklarını izlerken sağ kenarın tabelayı nerede kestiğine de bak.",
    "İki resimde de mavi iz soldan, sarı iz sağdan geliyor. Üstteki rengi anlamak için fırçanın ucuna mı, izlerin kesiştiği yere mi bakarsın?",
    "Bir dikdörtgenin kenarında giderek büyüyen aralık var. Gözünün tamamladığı parça hangi iki uç arasında?",
    "Karoların yerini değiştirince koyu alan büyümüş gibi görünebilir. Koyu karoları ve iki ton arasındaki sınırları ayrı ayrı say.",
    "İki biçimin görsel ağırlığını bu çizimde iki ve üç birim kabul et. İkinci biçim kayınca denge noktası nereye gider?",
    "Kendi ağırlığıyla sarkan bir zincirin biçimini iki sabit ucun çevresinde çevir. Tepedeki taşı hangi halka işaretliyor?",
    "Düz yolda ileri bak. Rayların altındaki eş boyda ve eş aralıklı kirişlere travers denir. Hangi ikisinin arasından önce geçeceksin?",
  ];
  // Aynı vazoda ikinci geçiş yalnızca sağdaki çizgilerin arasını doldurur.
  function hatching(g, t, guide) {
    const c = g.ctx;
    for (const x of [258, 542]) {
      const right = x > 400;
      g.text(x, 78, right ? "İki geçiş" : "Tek geçiş", 19, navy, "center");
      c.save();
      c.translate(x, 0);
      const silhouette = () => {
        c.beginPath();
        c.moveTo(-31, 101);
        c.bezierCurveTo(-14, 139, -82, 130, -82, 180);
        c.bezierCurveTo(-82, 218, -43, 224, -35, 243);
        c.lineTo(35, 243);
        c.bezierCurveTo(43, 224, 82, 218, 82, 180);
        c.bezierCurveTo(82, 130, 14, 139, 31, 101);
        c.closePath();
      };
      for (let j = 0; j < 6; j++)
        g.line(-75 + j * 9, 245 + j * 2, 96 - j * 7, 245 + j * 2, "#936338", 1);
      silhouette();
      c.fillStyle = "#fff6d8";
      c.fill();
      c.strokeStyle = navy;
      c.lineWidth = 3;
      c.stroke();
      c.save();
      c.clip();
      for (let j = -13; j <= 13; j++) {
        const extra = j % 2 !== 0;
        if (extra && !right) continue;
        const start = (extra ? .38 : .01) + (j + 13) / 26 * (extra ? .49 : .26);
        const extent = g.phase(t, start, start + .12);
        g.rect(6 * j - 1, 101, 2, 144 * extent, navy);
        if (extent > 0 && extent < 1) g.circle(6 * j, 101 + 144 * extent, 3, rust);
      }
      c.restore();
      for (const y of [100, 108, 242]) {
        c.beginPath();
        c.ellipse(0, y, y === 108 ? 30 : 36, y === 100 ? 7 : 3, 0, 0, Math.PI * 2);
        c.fillStyle = y === 100 ? navy : rust;
        c.fill();
      }
      if (guide) {
        // 12 birimlik kesiti 8 kat büyüt.
        const base = g.phase(t, .14, .26) >= 72 / 144;
        const added = right && g.phase(t, .38 + 14 / 26 * .49, .50 + 14 / 26 * .49) >= 72 / 144;
        g.rect(-3, 173, 12, 7, null, rust, 2);
        g.line(-3, 180, -48, 275, rust, 1.5);
        g.line(9, 180, 48, 275, rust, 1.5);
        g.rect(-48, 275, 96, 17, "#fff6d8", rust, 2);
        if (base) g.rect(-32, 275, 16, 17, navy);
        if (added) g.rect(16, 275, 16, 17, navy);
        g.text(0, 318, (added ? 4 : base ? 2 : 0) + " / 12 birim", 18, navy, "center");
      } else {
        g.text(0, 305, right ? "Aralara da çiz" : "Her 12 birimde bir", 18, navy, "center");
      }
      c.restore();
    }
  }

  // Ters sırayla sürülen iki saydam fırça izi. Renkler atölyedekiyle aynı.
  function paintLayers(g, t, guide) {
    const c = g.ctx, yellow = "#e99a1a", blue = "#176aaa";
    const wipe = g.phase(t, .19, .92);
    for (const x of [258, 542]) {
      const left = x < 400;
      g.text(x, 81, left ? "Mavi üstte" : "Sarı üstte", 20, navy, "center");
      c.save();
      c.translate(x, 181);
      function brush(isBlue, progress) {
        c.save();
        c.scale(isBlue ? 1 : -1, 1);
        c.beginPath();
        c.rect(-110, -92, progress * 220, 184);
        c.clip();
        c.beginPath();
        c.moveTo(-110, -66);
        c.bezierCurveTo(-49, -103, -9, -40, 41, 7);
        c.quadraticCurveTo(74, 44, 110, 38);
        for (let k = 0; k < 9; k++) {
          c.lineTo(95 - 5 * k, 42 + 4 * k);
          c.lineTo(107 - 5 * k, 43 + 4 * k);
        }
        c.bezierCurveTo(-13, 80, -41, -18, -108, -9);
        c.closePath();
        c.globalAlpha = .58;
        c.fillStyle = isBlue ? blue : yellow;
        c.fill();
        for (let j = 0; j < 4; j++) {
          c.beginPath();
          c.moveTo(-98 + j * 4, -3 + j * 3);
          c.bezierCurveTo(-46, -3 + j * 3, -9, 86 + j * 2, 46 - j * 6, 82 + j * 2);
          c.strokeStyle = isBlue ? blue : yellow;
          c.lineWidth = 2;
          c.stroke();
        }
        c.restore();
      }
      brush(!left, 1);
      brush(left, wipe);
      if (guide) {
        // Üstteki iz bu örnek noktasını geçtiğinde payları güncelle.
        for (const [px, py] of [[-69, -40], [0, 0], [69, -40]]) {
          g.circle(px, py, 9, null, navy, 3);
          g.circle(px, py, 7, null, "#fff", 2);
        }
        const top = wipe >= .5 ? .58 : 0, lower = .58 * (1 - top);
        g.line(0, 10, 0, 100, navy, 1.5);
        g.rect(-105, 100, 210, 13, ivory, navy);
        g.rect(-105, 100, 210 * top, 13, left ? blue : yellow);
        g.rect(-105 + 210 * top, 100, 210 * lower, 13, left ? yellow : blue);
        g.text(0, 137, top ? "Üst %58  ·  Alt ≈ %24" : "Alt %58  ·  Zemin %42", 17, navy, "center");
      } else {
        g.text(0, 126, left ? "Önce sarı" : "Önce mavi", 18, navy, "center");
      }
      c.restore();
    }
  }

  function railway(g, t, guide) {
    const c = g.ctx, horizon = 132;
    const sky = c.createLinearGradient(0, 48, 0, 145);
    sky.addColorStop(0, "#68b1b7");
    sky.addColorStop(1, "#ffd290");
    g.rect(112, 48, 576, 98, sky);
    g.circle(400, 124, 48, "#fff0af");
    for (let j = 0; j < 2; j++) {
      const ridge = [[110, 142]];
      for (let x = 110; x <= 690; x += 4) {
        const height = Math.abs(x - 400) * (.15 - .064 * j);
        ridge.push([x, horizon - height * (1 + .20 * Math.sin(x / 19 + j) + .08 * Math.cos(x / 7))]);
      }
      ridge.push([690, 142]);
      g.path(ridge, null, 0, j ? "#43818a" : "#7fa5a0", true);
    }
    g.rect(112, horizon, 576, 201, "#d8a455");
    const point = (x, z) => [400 + x / z, horizon + 160 / z];
    const strip = (a, b, z, end, color) =>
      g.path([point(a,z), point(b,z), point(b,end), point(a,end)], null, 0, color, true);
    const travel = 2 * g.phase(t, 0, 1);
    strip(-210, 210, .78, 100, "#ae7950");
    c.save();
    c.lineCap = "butt";
    for (let j = 46; j >= -1; j--) {
      const z = 1 + j * .25 - travel;
      if (z < .7) continue;
      strip(-160, 160, z - .025, z + .025, "#3a3840");
      for (const s of [-1, 1]) {
        if (j % 3 === 0) {
          const [x, y] = point(s * 241, z);
          const size = (119 + 16 * Math.sin(j)) / z;
          g.line(x, y, x, y - size * .6, navy, 7 / z);
          for (let k = 0; k < 3; k++) {
            const top = y - size * (1 - k * .21), w = size * (.105 + k * .021);
            g.path([[x, top], [x+w, top + size*.46], [x-w, top + size*.46]], null, 0, k ? navy : "#235857", true);
          }
        }
        for (let k = 0; k < 7; k++) {
          const [x, y] = point(s * (178 + k * 26), z + .07 * Math.sin(j * k));
          g.line(x, y, x - s * 4 / z, y - 9 / z, "#f4c268", 2 / z);
        }
      }
    }
    c.restore();
    for (const sign of [-1, 1]) {
      strip(sign * 100 - 7, sign * 100 + 7, .78, 100, navy);
      strip(sign * 100 - 2, sign * 100 + 2, .78, 100, ivory);
    }
    // İşaretli traverslerin iki ucu da aynı derinlikte ilerler.
    if (!guide) {
      for (const z of [3 - travel,4 - travel]) {
        strip(-160,160,z-.025,z+.025,"#8f3d2e");
        for (const sign of [-1,1]) g.circle(...point(sign*154,z),4,ivory);
      }
      return;
    }
    g.line(112, horizon, 688, horizon, "#fff4be", 1.5);
    cross(g, 400, horizon, 11, rust);
    g.rect(322, 61, 156, 32, navy);
    g.text(400, 84, "Kaçış noktası", 21, ivory, "center");
    g.line(400, 93, 400, 119, navy, 1.5);
    // Son karede iki traversin derinlikleri 1 ve 2, genişlikleri 320 ve 160.
    for (const j of [3, 4]) {
      const z = j - travel, [l,y] = point(-160,z), [r] = point(160,z);
      g.line(l, y, r, y, "#fff4be", 4);
      for (const x of [l, r]) g.circle(x, y, 5, rust, ivory);
      const side = j === 3 ? -1 : 1, labelX = 400 + side * 219;
      g.line(side < 0 ? l : r, y, labelX, y, ivory, 2);
      g.rect(labelX - 55, y - 16, 110, 32, navy);
      g.text(labelX, y + 7, Math.round(320 / z) + " birim", 20, ivory, "center");
    }
  }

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
        if (studies[i]) {
          g.rect(0, 0, 800, 400, "#10202b");
          studies[i](g, t, guide);
          return;
        }
        const x = 112,
          y = 48,
          w = 576,
          h = 285;
        g.rect(x + 8, y + 8, w, h, "#071419");
        g.rect(x, y, w, h, ivory);
        ctx.save();
        if (i === 7) ctx.lineCap = "butt";
        for (let j = 0; j < 92; j++) {
          const xx = x + 6 + ((j * 97) % (w - 14)),
            yy = y + 5 + ((j * 79) % (h - 12));
          g.line(xx, yy, xx + 2, yy + 1, "#83745c36", 1);
        }
        ctx.restore();
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, w, h);
        ctx.clip();
        if (i === 2) hatching(g, t, guide);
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
        if (i === 7) paintLayers(g, t, guide);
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
          const mx = (2 * px + 3 * qx) / 5, my = (2 * py + 3 * qy) / 5;
          if (guide) {
            for (const v of [1 / 3, 2 / 3]) {
              g.line(x + v * w, y, x + v * w, y + h, "#8c8c71", 1);
              g.line(x, y + v * h, x + w, y + v * h, "#8c8c71", 1);
            }
            ctx.setLineDash([6,6]);
            g.line(400,y,400,290,"#a06944",2);
            g.line(mx,my,mx,290,navy,2);
            ctx.setLineDash([]);
            g.line(112,290,688,290,navy,2);
            g.circle(mx,290,7,navy);
            g.text(mx,318,"%" + ((mx-x)*100/w).toFixed(1).replace(".",","),21,navy,"center");
          }
          g.circle(px+4,py+4,29,"#6e402f44");
          g.rect(qx-25,qy-24,56,56,"#6e402f44");
          g.circle(px, py, 28, sea);
          g.rect(qx - 28, qy - 28, 56, 56, rust);
          g.line(px, py, qx, qy, navy, 3);
          g.circle(mx,my,14,ivory,navy,2);
          cross(g,mx,my,9,navy);
          g.text(px,py-39,"2",24,navy,"center");
          g.text(qx,qy+53,"3",24,navy,"center");
        }
        if (i === 12) railway(g, t, guide);
        ctx.restore();
        for (const [xx, yy] of [
          [86, 57],
          [714, 57],
          [86, 325],
          [714, 325],
        ])
          cross(g, xx, yy, 6, "#81969a");
        if (i === 10 || i === 12) {
          g.rect(112,342,576,48,navy);
          g.text(400,374,i === 10 && guide ? "Artının sol kenara uzaklığı" : captions[i],23,ivory,"center");
        } else g.text(400, 373, captions[i], 18, "#dac9ab", "center");
      },
    };
  });
  window.AcelyaScenes.register(scenes);
})();
