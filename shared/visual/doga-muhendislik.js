/* Yapılar, makineler, taşınım ve malzeme modelleri. */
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
    "celik-yapilar",
    "Üç lifin boyunu izle",
    "Her lif 100 birimle başlıyor. Solda büyütülmüş eğilmeyi, sağda aynı çizgilerin düzleştirilmiş uzunluklarını izle.",
    [
      ["Üç çizgi", "Kesitin ortasındaki açık renkli çizgi tarafsız ekseni gösteriyor. Üç çizgide aynı iki kesit arasını ölçüyoruz."],
      ["Yayları karşılaştır", "Dik çizgiler birlikte dönüyor. Aynı açıyı tarayan iki liften hangisi daha büyük bir yarıçap üzerinde?"],
      ["Yönü değiştir", "Sağdaki dik çentikler ilk uzunluğu gösteriyor. Eğilme yönünü tersine çevirdiğinde hangi uçlar yer değiştiriyor?"],
    ],
    (p, t) => {
      const k = (p.choice ? -0.7 : 0.7) * t;
      const point = (u,h) => {
        const a = (u - 0.5) * k;
        const x = k ? 340 * Math.sin(a) / k : 340 * (u - 0.5);
        const y = k ? 340 * (1 - Math.cos(a)) / k : 0;
        return [227 + x - h * Math.sin(a), 192 + y + h * Math.cos(a)];
      };
      p.text(227, 53, "Kirişin yandan görünüşü", 22, faint);
      p.text(595, 53, "Lif uzunluğu", 22, faint);
      const strip = h => seq(51).map(i => point(i / 50,h));
      p.path([...strip(-34), ...strip(34).reverse()], null, 0, stone);
      for (const i of seq(11)) p.line(...point(i/10,-34),...point(i/10,34),faint,1.6);
      for (const y of [133,215,297]) p.line(690,y-11,690,y+11,faint,2);
      for (const [i,h] of [-34,0,34].entries()) {
        const length = 100 - h * k / 3.4, y = 110 + 82 * i;
        const color = !h ? white : (h > 0) === Boolean(p.choice) ? red : sky;
        p.trace(u => point(u,h),0,1,color,h ? 9 : 3);
        p.text(467,y,["Üst","Orta","Alt"][i],21,color,"left");
        p.text(747,y,fmt(length,1),22,color,"right");
        p.line(468,y+23,690,y+23,dim,9);
        p.line(468,y+23,468+2.22*length,y+23,color,6);
        p.dot(468+2.22*length,y+23,6,color);
      }
      p.text(400,348,"Şekil değişimi açıklama için büyütüldü.",21,faint);
    },
    {
      label: "Eğilmenin yönü",
      options: ["Bir yönde eğ", "Ters yönde eğ"],
      results: [
        "Üst lif 107, orta lif 100, alt lif 93 birim oldu. İlk uzunluğunu koruyan orta çizgi de eğrildi.",
        "Üst lif 93, orta lif 100, alt lif 107 birim oldu. Yön değişince uzama ile kısalma yer değiştirdi.",
      ],
    },
  );
  add(
    "gemi-makineleri-isletme-muhendisligi",
    "Yatınca kaldırma merkezi nereye kayar?",
    "Yüzen dikdörtgen bir gövdeyi küçük bir açıyla yatır. Su altında kalan kesitin merkezini alan hesabıyla bul.",
    [
      [
        "Dik duran gövdeyi oku",
        "Sarı nokta gövdeye bağlı ağırlık merkezidir. Mavi nokta su altında kalan kesitin merkezini gösterir. Tekne dikken iki ok aynı doğru üzerindedir.",
      ],
      [
        "Su kesitini değiştir",
        "Gövde hafifçe yatınca bir borda daha çok batar. Mavi nokta, su altındaki çokgenin gerçek alan merkezine taşınır.",
      ],
      [
        "Kuvvet çiftini gör",
        "Kesikli çizgiler arasındaki yatay uzaklık, kuvvet çiftinin moment koludur. Kaldırma kuvveti daha çok batan tarafı yukarı iter. Bu örnekte tekne doğrulma eğilimi gösterir.",
      ],
    ],
    (p, t) => {
      const a = (p.choice ? -0.27 : 0.27) * t,
        c = Math.cos(a),
        s = Math.sin(a),
        cx = 398,
        cy = 195,
        proj = (x, y) => [cx + x * c - y * s, cy + x * s + y * c];
      const hull = [
        [-127, -57],
        [127, -57],
        [127, 57],
        [-127, 57],
      ].map((q) => proj(...q));
      let poly = [];
      for (let i = 0; i < 4; i++) {
        const A = hull[i],
          B = hull[(i + 1) % 4];
        if (A[1] >= cy) poly.push(A);
        if (A[1] > cy !== B[1] > cy) {
          const f = (cy - A[1]) / (B[1] - A[1]);
          poly.push([mix(A[0], B[0], f), cy]);
        }
      }
      let sum = 0,
        X = 0,
        Y = 0;
      for (let i = 0; i < poly.length; i++) {
        const A = poly[i],
          B = poly[(i + 1) % poly.length],
          v = A[0] * B[1] - B[0] * A[1];
        sum += v;
        X += (A[0] + B[0]) * v;
        Y += (A[1] + B[1]) * v;
      }
      X /= 3 * sum;
      Y /= 3 * sum;
      p.box(61, cy, 678, 97, water);
      p.path([...hull, hull[0]], faint, 3);
      p.path(poly, sky, 2, "#327380");
      p.line(60, cy, 740, cy, sea, 2);
      const [gx, gy] = proj(0, -11);
      p.text(210, 52, "Ağırlık ↓", 21, sun);
      p.text(583, 52, "Kaldırma ↑", 21, sky);
      p.dash(gx, gy, gx, 316, sun);
      p.dash(X, Y, X, 316, sky);
      p.line(gx, 310, X, 310, white, 4);
      p.arrow(gx, gy, gx, gy + 93, sun, 4);
      p.arrow(X, Y, X, Y - 93, sky, 4);
      p.dot(gx, gy, 7, sun);
      p.dot(X, Y, 7, sky);
      p.text(229, 353, "Yatış  " + fmt(Math.abs(a) * 180 / Math.PI) + "°", 21);
      p.text(534, 353, "Moment kolu  " + fmt(Math.abs(X - gx)) + " birim", 21);
      p.text(400, 85, "Gövde kesiti", 18, faint);
    },
    {
      label: "Gövdenin yatış yönü",
      options: ["Sancağa", "İskeleye"],
      results: [
        "Sağ borda batarken mavi kaldırma doğrultusu sağa kayar. Bu örnekte doğrultular dik konuma döndürücü bir moment oluşturur.",
        "Sol borda batarken mavi ok sarı okun soluna geçer. Kaldırma kuvveti sol bordayı yukarı iter ve tekneyi saat yönünde döndürmeye çalışır.",
      ],
      captions: [
        null,
        [
          "Simetrik gövde dik durumdayken kuvvet doğrultuları çakışır.",
          "Bu kez su altında genişleyen kesit soldadır. Mavi kuvvetin doğrultusu da sola kayar.",
          "Sol borda batarken su altı kesitinin merkezi sola kayar. Döndürücü moment ilk seçenektekinin ters yönündedir.",
        ],
      ],
    },
  );
  add(
    "hidrolik-sistemler",
    "İki pistonda sekiz dilim yağ",
    "Sol pistonu 8 cm indir. Renkli her dilim 10 cm³ yağın kapladığı yeri gösteriyor. Sağ pistonun altında aynı hacim için ne kadar yükseklik gerekir?",
    [
      ["Kesiti oku", "Pistonların genişliği, yağın ittiği kesit alanını temsil ediyor. Solda 10 cm², sağda 20 cm² var. Kesikli çizgiler pistonların başlangıç düzeyinde."],
      ["Dilimleri say", "Sol piston 1 cm inince 10 cm³ yağ yer değiştiriyor. Sağda ilk dört dilim kaç santimetreye sığıyor?"],
      ["Hacmi doğrula", "İki tarafta da yer değiştirmeyi kesit alanıyla çarp. Sonuçlar eşitse aynı miktarda yağın iki farklı yüksekliği nasıl doldurduğunu açıklayabilirsin."],
    ],
    (p, t) => {
      const ratio = p.choice ? 1 : 2, n = 8 * t;
      const L = 112 + 18 * n, R = 254 - 18 * n / ratio;
      const color = p.c.createLinearGradient(0, 85, 0, 339);
      color.addColorStop(0, "#296889");
      color.addColorStop(1, "#163e59");
      p.box(176, 295, 448, 42, color, faint, 0);
      for (const j of seq(6)) {
        const x = 237 + 45 * ((j + 4 * t) % 6);
        p.path([[x, 306], [x + 12, 316], [x, 326]], sea, 4);
      }
      for (const side of [0, 1]) {
        const x = side ? 624 : 176, k = side ? ratio : 1, w = 100 * k;
        const h = side ? R : L, start = side ? 254 : 112;
        const v = side ? -1 : 1, a = x - w / 2, b = x + w / 2;
        const ink = side ? sun : sea, ruler = side ? b + 8 : a - 8;
        p.text(x, 30, (side ? "Sağ" : "Sol") + "  ·  " + 10 * k + " cm²", 24, ink);
        p.box(a, h, w, 313 - h, color, null, 0);
        p.box(a, 300, w, 37, color, null, 0);
        p.path([[a, 72], [a, 337], [b, 337], [b, 72]], faint, 3);
        const port = side ? a : b;
        p.line(port, 297, port, 335, "#193f59", 4);
        for (let j = 0; j < n; j++) {
          const step = 18 / k, height = step * Math.min(1, n - j);
          const y = start + v * j * step - (side ? height : 0);
          p.box(a + 3, y, w - 6, height, ink + (j % 2 ? "77" : "c0"), null, 0);
          p.line(a + 3, y, b - 3, y, deep, 1.5);
        }
        for (const j of seq(9)) {
          const y = start + v * j * 18;
          p.line(ruler, y, ruler - v * (j % 2 ? 8 : 17), y, j % 2 ? faint : white, 2);
          if (!(j % 2)) p.text(ruler - v * 34, y, String(j), 20, white);
        }
        p.dash(a - 3, start, b + 3, start, white);
        p.box(x - 10, h - 55, 20, 53, stone, faint, 3);
        p.line(x - 4, h - 51, x - 4, h - 14, white, 3);
        p.box(a + 2, h - 11, w - 4, 11, deep, ink, 2);
        p.line(x - 27, h - 57, x + 27, h - 57, ink, 8);
        p.text(x, 368, (side ? "↑  " : "↓  ") + fmt(n / k) + " cm", 28, ink);
      }
      p.text(397, 111, "Yer değiştiren yağ", 20, faint);
      p.text(397, 157, fmt(n * 10, 0) + " cm³", 34);
      p.line(315, 186, 479, 186, dim);
      p.text(397, 219, "1 dilim", 20, faint);
      p.text(397, 249, "10 cm³", 23);
    },
    {
      label: "Sağ pistonun kesit alanı",
      options: ["Sol alanın iki katı", "Sol alanla eşit"],
      results: [
        "Solda 10 cm² × 8 cm, sağda 20 cm² × 4 cm. Sekiz dilim iki tarafta da 80 cm³ yer kapladı. Geniş piston 4 cm yükseldi.",
        "İki kesit de 10 cm². Her iki taraftaki sekiz dilimin yüksekliği 8 cm. Sol piston 8 cm indi, sağ piston 8 cm yükseldi.",
      ],
      captions: [null, [
        "İki pistonun da kesit alanı 10 cm². Kesikli çizgilerden başlayarak sol cetveli aşağı, sağ cetveli yukarı doğru oku.",
        "Solda bir dilimlik hacim boşalırken sağda da bir dilim doluyor. İlk dört dilimin yüksekliğini iki cetvelde karşılaştır.",
        "Sağ pistondaki yükselmeyi alanla çarpıp aktarılan hacmi bul. Aynı hesabı solda yaparak yağın korunduğunu göster.",
      ]],
    },
  );
  add(
    "isi-transferi",
    "Duvarın ortasına bir termometre koy",
    "Sıcak yüzey 30 °C, soğuk yüzey 10 °C. İki katmanın kalınlığı eşit. Duvarın ortasındaki sıcaklık hangi koşulda bu iki sayının ortalaması olur?",
    [
      ["Renkleri oku", "Sıcaklıklar zamanla değişmiyor. Beyaz uç duvarı tararken renkler o konumdaki sıcaklığı gösteriyor. Birim alan için R = 1 m²·K/W."],
      ["Birleşim yerinde dur", "İlk katmanın direnci ikincinin üç katı. Çizginin daha dik olduğu bölümde aynı mesafeyi geçerken termometre nasıl değişiyor?"],
      ["Düşüşleri topla", "Ortada okuduğun sıcaklığı önce 30 °C’den çıkar. Ardından orta sıcaklıkla 10 °C arasındaki farkı bul. Bu iki düşüşün oranı dirençlerin oranını veriyor mu?"],
    ],
    (p, t) => {
      const k = p.choice ? 1 : 3, q = 20 / (k + 1), middle = 10 + q;
      const X = u => 112 + 576 * u, Y = T => 258 - 8.5 * (T - 10);
      const temp = u => u < 0.5 ? 30 - 2 * k * q * u : middle - 2 * q * (u - 0.5);
      const gradient = p.c.createLinearGradient(X(0), 0, X(1), 0);
      for (const j of seq(33)) {
        const f = (temp(j / 32) - 10) / 20;
        gradient.addColorStop(j / 32, "rgb(" + [mix(29, 163, f), mix(82, 67, f), mix(135, 52, f)].join(",") + ")");
      }
      p.box(X(0), 62, 576, 220, gradient, null, 1);
      for (const j of seq(17)) {
        const x = X(j / 16);
        p.line(x, 62, x, 282, "#ffffff16", 2);
      }
      p.line(400, 62, 400, 282, "#ffffffb0", 3);
      for (const T of [30, 25, 20, 15, 10]) {
        p.dash(X(0), Y(T), X(1), Y(T), "#ffffff47");
        p.text(95, Y(T), T + " °C", 21, T === 30 ? red : T === 10 ? sky : faint, "right");
      }
      p.text(256, 31, "İlk katman  ·  " + (p.choice ? "R" : "3R"), 24, red);
      p.text(544, 31, "İkinci katman  ·  R", 24, sky);
      const x = X(t), y = Y(temp(t));
      p.path([[112, 88], [400, Y(middle)], [688, 258]], "#ffffff69", 3);
      const curve = [[112, 88]];
      if (t > 0.5) curve.push([400, Y(middle)]);
      p.path([...curve, [x, y]], white, 5);
      p.line(x, 62, x, 282, white, 2);
      if (t >= .5) {
        // Aynı düşey ölçekte iki düşüşü art arda göster.
        p.path([[112, 88], [400, 88], [400, Y(middle)]], null, 0, "#ffda7038");
        p.dash(112, 88, 400, 88, sun);
        p.dash(400, Y(middle), 688, Y(middle), sky);
        p.line(400, 88, 400, Y(middle), sun, 4);
        p.line(688, Y(middle), 688, 258, sky, 4);
        p.dot(400, Y(middle), 7, sun, deep, 2);
      }
      p.dot(x, y, 10, white, deep, 3);
      p.dash(688, y, 733, y, white);
      p.box(732, 70, 16, 192, deep, white, 8);
      p.box(736, y, 8, 273 - y, red, null, 4);
      p.dot(740, 270, 12, red, white);
      p.text(400, 317, "Ölçülen sıcaklık   " + fmt(temp(t)) + " °C", 26);
      if (t >= .5) p.text(166, 365, "İlk düşüş  " + (30-middle) + " °C", 21, sun);
      p.text(400, 365, "Akı   →   " + q + " W/m²", 23, white);
      if (t >= 1) p.text(640, 365, "İkinci  " + (middle-10) + " °C", 21, sky);
    },
    {
      label: "İlk katmanın ısıl direnci",
      options: ["3R", "R"],
      results: [
        "İlk katmanda sıcaklık 30 °C’den 15 °C’ye, ikincide 15 °C’den 10 °C’ye düştü. Her iki katmandan da metrekare başına 5 watt geçti.",
        "Sıcaklık iki katmanda da 10 °C düştü. Birleşim yerinde termometre 20 °C gösterdi. Akı 10 W/m² oldu.",
      ],
      captions: [null, [
        "Her katmanın ısıl direnci 1 m²·K/W. Soldan sağa ilerleyen beyaz uç, sıcaklığı okuduğun konumu gösteriyor.",
        "Beyaz uç tam ortadayken termometreye bak. İki yüzeye olan sıcaklık farkları birbirine eşit mi?",
        "İki katmanda da çizginin eğimi aynı kaldı. İlk katman 3R iken bulduğun akıyla buradaki akıyı karşılaştır.",
      ]],
    },
  );
  add(
    "kimya-muhendisligi",
    "Tam karışan tankta bir renk izi",
    "Karıştırılmış boya çözeltisinin yerine aynı debide renksiz su girsin. İçeride kalan ilk boyayı takip et.",
    [
      [
        "Dolu tankla başla",
        "Tank 100 litre, ilk debi dakikada 10 litre. Bu örnekte karışım her yerde aynı derişimde. Giren ve çıkan su miktarları eşit olduğu için seviye değişmiyor.",
      ],
      [
        "İzi yıka",
        "Temiz su girerken çıkıştaki boya derişimi o andaki tank derişimine eşittir. İlk anda daha çok, ileride daha az boya çıkar.",
      ],
      [
        "Bir kalış süresini oku",
        "İlk debiyle bir tank hacmi su 10 dakikada geçer. O zaman bile tankta ilk boyanın yaklaşık %37’si kalır. Çıkıştan yalnız boya değil, eklediğin su da gidiyor.",
      ],
    ],
    (p, t) => {
      const q = p.choice ? 20 : 10, u = q * t / 5;
      const fraction = Math.exp(-u);
      const color = "rgba(255,180,66," + fraction + ")";
      p.text(400, 33, "100 L      ·      " + q + " L/dk      ·      " + fmt(20*t) + " dk", 25);
      p.box(203, 89, 302, 197, deep, sky, 15);
      p.box(209, 128, 290, 152, water, null, 10);
      p.box(209, 128, 290, 152, color, null, 10);
      p.path([[57, 94], [267, 94], [267, 133]], sky, 11);
      p.text(117, 65, "Temiz su", 20, sky);
      p.line(500, 244, 740, 244, water, 16);
      p.line(500, 244, 740, 244, color, 16);
      for (const i of seq(5)) {
        const a = ((i + 9*u) % 5) / 5;
        p.dot(60 + 201*a, 94, 3, white);
        p.dot(506 + 230*a, 244, 3, white);
      }
      p.line(354, 71, 354, 214, deep, 8);
      p.line(354, 71, 354, 214, white, 4);
      p.ellipse(354, 214, 58, 14, null, "#ffffff77");
      const cos = Math.cos(13*t), sin = Math.sin(13*t);
      p.line(354 - 58*cos, 214 - 14*sin, 354 + 58*cos, 214 + 14*sin, deep, 12);
      p.line(354 - 58*cos, 214 - 14*sin, 354 + 58*cos, 214 + 14*sin, white, 5);
      for (const i of seq(Math.round(80*fraction))) {
        const x = 229 + (i*73 % 243) + 12 * wave(t * 2 + i / 80);
        const y = 145 + (i*37 % 116) + 8 * wave(t * 2 - i / 80);
        p.dot(x, y, 3, "#693d19");
      }
      p.text(625, 99, "Kalan boya", 23);
      p.arc(628, 166, 49, -tau/4, 3*tau/4, dim, 10);
      p.arc(628, 166, 49, -tau/4, tau*(fraction-0.25), sun, 10);
      p.text(628, 166, "%" + fmt(100 * fraction, 0), 26, sun);
      p.text(625, 278, "Çıkan karışım", 20, faint);
      for (const i of seq(4)) {
        p.box(144 + i*130, 314, 121, 12, dim);
        if (u > i) p.box(144 + i*130, 314, 121 * phase(u,i,i+1), 12, sky);
      }
      p.text(400, 360, "Giren su    " + fmt(100*u,0) + " L     ·     " + fmt(u,2) + " tank hacmi", 24, sky);
    },
    {
      label: "Sabit hacimde giriş ve çıkış debisi (Q = 10 L/dk)",
      options: ["Q", "2Q"],
      results: [
        "Gösterilen sürede iki tank hacmi temiz su geçer. Başlangıç boyasının yaklaşık %14’ü tankta kalır.",
        "Süre aynıyken iki kat debiyle dört tank hacmi su geçer. Başlangıç boyasının yaklaşık %2’si kalır.",
      ],
      captions: [
        null,
        [
          "Tank hacmi ve ilk boya miktarı değişmiyor. Giriş ve çıkış debileri birlikte iki katına çıkar.",
          "On dakikada iki tank hacmi su geçiyor. Bir tank hacmi su artık beş dakikada geçiyor.",
          "Süre aynıyken iki kat debiyle dört tank hacmi su geçer. Başlangıç boyasının yaklaşık %2’si kalır.",
        ],
      ],
    },
  );
  add(
    "maden-muhendisligi",
    "Kayanın ortalamasını kimin görme şansı var?",
    "Bu kesitte her kutu aynı büyüklükte bir kaya parçasını temsil ediyor. Hattın uğradığı kutulardan hangileri aşağıdaki örnek sırasına sarı bir iz bırakıyor?",
    [
      [
        "Kesiti tanı",
        "Sarı nokta, o hücrede aranan mineralin bulunduğunu gösterir. Sağ üstte yoğunlaşan noktaların haritanın geri kalanında ne kadar seyrek olduğuna bak.",
      ],
      [
        "Örnek hattını tara",
        "Hareketli çerçeve her sütunda bir hücreden örnek alıyor. Alttaki sırada sarı nokta gördüğünde örneğin haritadaki yerini bul.",
      ],
      [
        "Örnekleme etkisini gör",
        "Bütün kesitte 105 hücrenin 26’sında mineral var. Topladığın 15 örnekte bu payı yüksek mi, düşük mü tahmin ettin? Hücreleri saymak mineralin kütlesini ölçmeye yetmez.",
      ],
    ],
    (p, t) => {
      const rowAt = i => p.choice ? Math.round(6*i/14) : 0;
      const hasOre = (i,j) => {
        const row = i===3 && (j===0 || j===2) ? 2-j : j;
        return (i*7 + row*13) % 19 < (row<2 && i>6 ? 14 : 3);
      };
      const X = i => 86 + 45*i, Y = j => 61 + 30*j;
      const pos = 15*t, n = Math.floor(pos);
      let total = 0, chosen = 0;
      for (const i of seq(15)) {
        for (const j of seq(7)) {
          const ore = hasOre(i,j);
          total += Number(ore);
          const pick = j === rowAt(i) && i < n;
          if (pick && ore) chosen++;
          p.box(X(i)-18, Y(j)-12, 36, 24, pick ? water : stone, pick ? white : null, 3);
          if (ore) p.dot(X(i),Y(j),6,sun);
        }
        p.box(X(i)-18,291,36,24,deep,dim,3);
        if (i<n) {
          p.box(X(i)-18,291,36,24,water,white,3);
          if (hasOre(i,rowAt(i))) p.dot(X(i),303,6,sun);
        }
      }
      if (n<15) {
        const k = smooth(phase(pos-n, 0, 0.68));
        const x = X(n), y = Y(rowAt(n));
        const next = Math.min(14,n+1);
        const motion = phase(pos-n,0.68,1);
        p.box(mix(x,X(next),motion)-20,mix(y,Y(rowAt(next)),motion)-14,40,28,null,sun);
        const h = mix(y,303,k);
        p.box(x-17,h-11,34,22,water,sky);
        if (hasOre(n,rowAt(n))) p.dot(x,h,6,sun);
      }
      p.text(219, 361, n ? "Örnekler  " + chosen + " / " + n : "İlk örneği al", 22, sun);
      p.text(579, 361, "Tüm kesit  " + total + " / 105", 22);
    },
    {
      label: "Örnekleme hattı",
      options: ["Üst sıra", "Çapraz hat"],
      results: [
        "Üst hattan alınan 15 hücrenin 7’si mineral içerir. Bu oran, kesitin tamamındaki 26/105 payından yüksektir.",
        "Çapraz hat 15 hücrenin 3’ünde minerale rastlar. Bu örnekte 3/15, bütün kesitin 26/105 payının altında kalır.",
      ],
    },
  );
  add(
    "makine-muhendisligi",
    "Yay titreşimi ne kadar geçirir?",
    "Sağdaki iki kalem, makine ile kızağın düşey hareketlerini aynı ölçekte çiziyor. Her izin kendi orta çizgisinden ne kadar uzaklaştığını karşılaştır.",
    [
      [
        "Tabanı işaretle",
        "Mavi kızağın hareketini alttaki izde görüyorsun. Makine kızağa bir yayla ve titreşimin enerjisini azaltan bir sönümleyiciyle bağlı.",
      ],
      [
        "İki izi karşılaştır",
        "Makine ve kızak neredeyse aynı anda yön değiştiriyor. Üstteki izin kesikli çizgiden ne kadar uzaklaştığını alttakiyle karşılaştır.",
      ],
      [
        "Genlik oranını oku",
        "Kızak doğal frekansın 0,45 katında titreşiyor. Makine kızağa göre yaklaşık yüzde 24 daha fazla sapıyor. Burada hareketin düzenli biçimde tekrarlandığı evreyi izledin.",
      ],
    ],
    (p, t) => {
      const r = p.choice ? 3 : 0.45,
        z = 0.18,
        A = 32,
        angle = (s) => tau * s * (p.choice ? 3 : 1),
        theta = angle(t),
        h = Math.sqrt((1 + (2 * z * r) ** 2) / ((1 - r * r) ** 2 + (2 * z * r) ** 2)),
        lag = Math.atan2(2 * z * r, 1 - r * r) - Math.atan(2 * z * r),
        base = 267 + A * Math.sin(theta),
        mass = 150 + A * h * Math.sin(theta - lag);
      p.c.save();
      p.c.translate(-202, 0);
      p.box(234, base, 336, 14, water, sky);
      p.box(316, mass - 28, 172, 46, stone, sea);
      p.spring(349, mass + 18, 349, base, 8, 12, sea);
      p.line(449, mass + 18, 449, base - 26, sun, 4);
      p.box(438, base - 35, 22, 28, deep, sun);
      p.line(449, base - 7, 449, base, sun, 4);
      p.c.restore();
      for (const [Y, color, d, amp, title] of [[150, sea, lag, h, "Makine"], [267, sky, 0, 1, "Kızak"]]) {
        const point = (s) => [416 + 332 * s, Y + A * amp * Math.sin(angle(s) - d)];
        p.text(416, Y - 63, title, 22, color, "left");
        p.dash(416, Y, 748, Y, faint);
        p.trace(point, 0, t, color, 4, 120);
        p.glow(...point(t), 10, color);
        p.dash(Y === 150 ? 286 : 368, point(t)[1], 410, point(t)[1], color);
      }
      p.text(400, 355, t < 0.85 ? "Sönüm oranı  0,18" : "Genlik oranı  " + fmt(h, 2), 25);
    },
    {
      label: "Uyarım frekansı",
      options: ["Doğal frekansın 0,45 katı", "Doğal frekansın 3 katı"],
      results: [
        "Kütle kızağın salınımını izler. Kütlenin hareket genliği tabanınkinin yaklaşık 1,24 katıdır.",
        "Kızak hızlı salınırken kütlenin hareketi küçülür. Genliği taban genliğinin yaklaşık 0,18 katında kalır.",
      ],
      captions: [
        null,
        [
          "Mavi kızak bu kez makinenin doğal frekansının üç katında titreşiyor. Yay ve sönümleyici aynı.",
          "Kızak en yüksek konumuna geldiğinde makine nerede? Yukarıdaki izin tepeleri ile alttaki izin tepeleri farklı anlara denk geliyor.",
          "Makinenin en büyük sapması kızağınkinin yaklaşık yüzde 18’i. Bu düzende hızlı titreşimin büyük bölümü makineye ulaşmıyor.",
        ],
      ],
    },
  );
  add(
    "metalurji-ve-malzeme-muhendisligi",
    "Sınırın yerini kim belirler?",
    "Sarı halkanın tam ortasındaki noktayı izle. Kristaller aynı anda, her yönde aynı hızla büyüyor. Hangi iki çekirdek bu noktaya ilk ulaşacak?",
    [
      ["Yönleri ayır", "Solda mavi, sağda turkuaz, üstte kırmızı, altta sarı çekirdekler var. Her renk bir kristal yönelimini gösteriyor. Çekirdeklerin sarı noktaya uzaklıklarını karşılaştır."],
      ["İlk teması bul", "Üst ve alt çekirdekten çıkan cepheler ortada buluşunca büyüme yanlara doğru sürüyor. Tanenin içindeki çizgilerin yönü sınırda nasıl değişiyor?"],
      ["Sınırdan geriye git", "Beyaz bir sınır üzerinde nokta seç. O noktaya aynı anda ulaşan iki komşu çekirdeği bul. Daha uzaktaki çekirdekler neden bu noktaya kadar büyüyemedi?"],
    ],
    (p, t) => {
      const seeds = [[160, 190, sky, 0.25], [640, 190, sea, -0.86]];
      if (!p.choice) seeds.push([400, 100, red, 1.11], [400, 280, sun, -0.24]);
      const r = 300 * t, c = p.c;
      p.text(400, 28, "Serbest büyüme yarıçapı   " + fmt(r, 0) + " µm", 24);
      p.box(45, 58, 710, 264, deep, dim, 6);
      c.save();
      c.beginPath();
      c.rect(45, 58, 710, 264);
      c.clip();
      for (const [x, y, col, angle] of seeds) {
        c.save();
        c.translate(x, y);
        // Her komşunun orta dikmesi, büyümenin duracağı yarı düzlemi belirler.
        for (const [X, Y] of seeds) {
          if (X === x && Y === y) continue;
          const a = Math.atan2(Y - y, X - x);
          c.save();
          c.rotate(a);
          c.beginPath();
          c.rect(-1000, -1000, 1000 + Math.hypot(Y - y, X - x) / 2, 2000);
          c.restore();
          c.clip();
        }
        p.dot(0, 0, r, col + "42", col, 3);
        c.beginPath();
        c.arc(0, 0, r, 0, tau);
        c.clip();
        c.rotate(angle);
        c.beginPath();
        for (let i = -r + r % 14; i < r; i += 14) {
          c.moveTo(-r, i);
          c.lineTo(r, i);
        }
        c.strokeStyle = col + "a6";
        c.lineWidth = 3;
        c.stroke();
        c.restore();
      }
      // Bir sınır yalnız iki cephe de oraya ulaştıysa ve üçüncü bir tane daha yakın değilse görünür.
      for (const [i, [x, y]] of seeds.entries()) {
        for (const [X, Y] of seeds.slice(i + 1)) {
          const dx = X - x, dy = Y - y, d = Math.hypot(dx, dy);
          if (d > 2 * r) continue;
          const a = (x + X) / 2, b = (y + Y) / 2;
          const point = s => [a - dy * s / d, b + dx * s / d];
          let hi = Math.sqrt(r * r - d * d / 4), lo = -hi;
          for (const [u, v] of seeds) {
            if ((u === x && v === y) || (u === X && v === Y)) continue;
            const slope = 2 * (dy * (u - x) - dx * (v - y)) / d;
            const mid = (a - u) ** 2 + (b - v) ** 2 - d * d / 4;
            if (slope > 0) lo = Math.max(lo, -mid / slope);
            else if (slope < 0) hi = Math.min(hi, -mid / slope);
            else if (mid < 0) hi = lo;
          }
          if (hi > lo) p.line(...point(lo), ...point(hi), white, 4);
        }
      }
      c.restore();
      for (const [x, y, col] of seeds) {
        p.dash(x, y, 400, 190, "#092431");
        p.dot(x, y, 11, col, deep, 3);
      }
      const dist = p.choice ? 240 : 90;
      p.dot(400, 190, 10, deep, sun, 4);
      if (r >= dist) p.dot(400, 190, 4, white);
      p.text(400, 358, (r >= dist ? "Merkezde temas" : "Merkeze kalan yol") + "  ·  " +
        (r >= dist ? dist : fmt(dist - r, 0)) + " µm", 23, sun);
    },
    {
      label: "Başlangıçtaki çekirdek sayısı",
      options: ["Dört çekirdek", "İki çekirdek"],
      results: [
        "Merkeze 90 µm uzaktaki üst ve alt çekirdekler önce buluştu. Ortada yatay bir sınır, kesitte dört ayrı tane oluştu.",
        "İki yandaki çekirdekler 240’ar µm büyüdüğünde merkezde buluştu. İki taneyi ayıran düşey sınırın her noktası bu iki çekirdeğe eşit uzaklıkta.",
      ],
      captions: [null, [
        "Yalnız soldaki ve sağdaki çekirdekler büyüyor. İkisi arasındaki uzaklık 480 µm. Sarı halka bu uzaklığın tam ortasında.",
        "Serbest büyüme yarıçapı 150 µm olduğunda sarı halka henüz boş. İki cephenin arasında toplam kaç mikrometre kaldı?",
        "İlk temastan sonra sınır yukarı ve aşağı uzuyor. Bir sınır noktasını iki çekirdeğe bağlayan çizgilerin uzunluklarını karşılaştır.",
      ]],
    },
  );
  add(
    "mukavemet",
    "Cetveli çevirince ne değişir?",
    "Cetvelin sol ucu sabit. Sağ ucuna aynı yükü iki farklı kesit yönünde uygula. Ucun ne kadar indiğine sehim diyoruz. Çizimde sehimleri büyüterek gösterdik.",
    [
      ["Kesite bak", "Soldaki dikdörtgen, cetvelin ucundan bakınca gördüğün kesit. Yatay kesikli çizgi, boyu değişmeyen liflerin hizasında. Malzeme bu çizgiden ne kadar uzağa yayılıyor?"],
      ["Yükü izle", "Kırmızı ok yükle birlikte uzuyor. Cetvelin sağ ucundaki noktayı ölçekten oku. Yük yarıya geldiğinde tam yükteki sehimin ne kadarını görmeyi beklersin?"],
      ["İkinci izi bul", "İnce çizgi aynı yükteki yatık cetveli gösteriyor. Tam yükte dik cetvelin uçtaki düşüşünü birim kabul et. İki nokta arasındaki açıklık kaç birim?"],
    ],
    (p, t) => {
      const flat = p.choice === 1;
      const k = flat ? 4 : 1, w = flat ? 116 : 58, h = flat ? 58 : 116;
      p.text(121, 33, flat ? "Yatık kesit" : "Dik kesit", 23, sea);
      p.box(121 - w / 2, 176 - h / 2, w, h, water, sea, 4);
      for (const j of seq(11)) {
        const y = 176 - h / 2 + h * (j + 1) / 12;
        p.line(125 - w / 2, y, 117 + w / 2, y, y < 176 ? sky : red, 2);
      }
      p.dash(34, 176, 208, 176, white);
      p.text(121, 154 - h / 2, flat ? "2" : "1", 23);
      p.text(97 - w / 2, 145, flat ? "1" : "2", 23);
      p.text(121, 285, "Alan  2 birim²", 20, faint);
      p.box(233, 72, 20, 141, stone, faint, 2);
      for (const j of seq(7)) p.line(213, 91 + j * 19, 233, 72 + j * 19, faint, 2);
      const shape = (u, ratio) => [253 + 416 * u, 135 + 40 * ratio * t * u * u * (3 - u) / 2];
      const mark = shape(1, k), alt = shape(1, 5 - k);
      p.dash(253, 135, 714, 135, faint);
      p.trace(u => shape(u, 5 - k), 0, 1, sun, 4);
      p.dot(...alt, 7, sun);
      p.trace(u => shape(u, k), 0, 1, sea, flat ? 8 : 16);
      for (const j of seq(17)) {
        const [x, y] = shape(j / 16, k);
        p.line(x, y - (flat ? 3 : 6), x, y + 1, deep, 2);
      }
      p.dot(...mark, 8, sea, white, 2);
      p.dash(...mark, 722, mark[1], sea);
      p.arrow(669, mark[1] - 16 - 69 * t, 669, mark[1] - 16, red, 5, 14);
      p.text(475, 35, "Yük  %" + fmt(t * 100, 0), 24, red);
      for (const i of seq(9)) {
        const y = 135 + 20 * i;
        p.line(i % 2 ? 727 : 715, y, 737, y, faint, 2);
        if (!(i % 2)) p.text(760, y, String(i / 2), 22);
      }
      p.text(224, 356, (flat ? "Yatık" : "Dik") + "   " + fmt(t * k, 2) + " birim", 24, sea);
      p.text(570, 356, (flat ? "Dik" : "Yatık") + "   " + fmt(t * (5 - k), 2) + " birim", 24, sun);
    },
    {
      label: "Kesit yönü",
      options: ["Dik", "Yatık"],
      results: [
        "Dik cetvelin ucu 1 birim indi. Malzeme yatay orta çizgiden daha uzağa yayıldığı için bu yönde eğilme rijitliği dört kat büyük.",
        "Yatık cetvelin ucu 4 birim indi. Yükseklik yarıya inerken genişlik iki katına çıktı. Kesit alanı korundu, alanın ikinci momenti dörtte bire indi.",
      ],
      captions: [null, [
        "Uzun kenar yatay. Kesitin iki eş parçası orta çizgiye ne kadar yakın? Turkuaz çizgi seçtiğin yatık cetveli gösteriyor.",
        "Yük yarıdayken iki noktanın başlangıca uzaklığını karşılaştır. Aynı yük artışı yatık cetvelde kaç kat büyük düşüş yaratıyor?",
        "Sarı iz dik cetvelin aynı kuvvet altında aldığı biçim. Cetveli yatık konuma getirince kesitin hangi boyutu küçüldü, hangisi büyüdü?",
      ]],
    },
  );
  add(
    "otomotiv-muhendisligi",
    "Krank açısı ile piston konumu",
    "Dönen krankı, uzunluğu sabit biyeli ve düz bir eksende giden pistonu aynı anda izle.",
    [
      [
        "Merkezleri belirt",
        "Sarı nokta krank milinin merkezi, mercan nokta krank pimidir. Piston yatay kılavuzda ilerler.",
      ],
      [
        "Çubuğu takip et",
        "Biyel denen çubuğun iki ucu arasındaki uzaklık sabittir. Uç konumlarda çubuk yatay olduğunda piston merkezinin yerini cetvele taşı.",
      ],
      [
        "Ölü noktaları karşılaştır",
        "Pim sol ve sağ uçlardayken biyel aynı uzunluğu ekler. İki konumun farkını aldığında geriye krank çemberinin çapı kalır. Pistonun bu tek yönlü yoluna strok denir.",
      ],
    ],
    (p, t) => {
      const a = -tau * t,
        r = p.choice ? 36 : 59,
        L = 222,
        cx = 290,
        cy = 185,
        x = cx + r * Math.cos(a),
        y = cy + r * Math.sin(a),
        X = x + Math.sqrt(L * L - (r * Math.sin(a)) ** 2);
      p.wheel(cx, cy, r, a, sky, 4);
      p.dot(cx, cy, 6, sun);
      p.line(cx, cy, x, y, sun, 8);
      p.line(x, y, X, cy, sea, 10);
      p.dot(x, y, 8, red);
      p.box(X - 19, cy - 31, 39, 62, stone, faint);
      p.line(420, cy - 39, 650, cy - 39, faint, 3);
      p.line(420, cy + 39, 650, cy + 39, faint, 3);
      const left = cx + L - r, right = cx + L + r;
      for (const end of [left, right]) {
        p.dash(end, 113, end, 285, faint);
        p.line(end, 261, end, 279, sun, 3);
      }
      p.line(left, 270, right, 270, dim, 4);
      p.line(X, 270, right, 270, sea, 5);
      p.dot(X, 270, 6, white);
      p.dot(X, cy, 5, white);
      p.text(cx, 79, "Yarıçap  " + r, 20, sun);
      p.text(512, 79, "Uçlar arası  " + 2 * r, 20, sea);
      p.text(400, 345, fmt(360 * t, 0) + "°   ·   Sağ uçtan uzaklık  " + fmt(right - X) + " birim", 21);
    },
    {
      label: "Krank yarıçapı",
      options: ["59 çizim birimi", "36 çizim birimi"],
      results: [
        "Pistonun iki uç konumu arasındaki strok, krank yarıçapının iki katı olan 118 çizim birimidir.",
        "Krank küçülünce pim daha dar bir çember çizer. Biyel uzunluğu aynı kalsa da piston stroku 72 çizim birimine iner.",
      ],
      captions: [
        null,
        [
          "Daha küçük çember üzerindeki mercan pim aynı uzunluktaki biyeli sürer.",
          "Pimin ve pistonun iki uç konumu birbirine yaklaşır.",
          "Krank küçülünce pim daha dar bir çember çizer. Biyel uzunluğu aynı kalsa da piston stroku 72 çizim birimine iner.",
        ],
      ],
    },
  );
  add(
    "statik",
    "Sandığın yerini iki tartıdan bul",
    "Altı metrelik hafif bir kirişin uçları birer tartının üzerinde. 12 kN ağırlığındaki sandığı ilerletip her konumda durduruyoruz. Yalnız sağ tartıyı görebilseydin sandığın yerini nasıl bulurdun?",
    [
      ["Sol ucu sıfır al", "Sandığın ağırlığı tek bir kırmızı okla gösteriliyor. Kirişin ağırlığını hesaba katmıyoruz. Soldaki desteğe göre sandığın kuvvet kolunu üst cetvelden oku."],
      ["İki cetveli eşleştir", "Alttaki şeridin her bölmesi 1 kN. Üstteki bir metreye altta kaç bölme karşılık geliyor? Sağ tartıdaki her artışın sol tartıdaki karşılığını kontrol et."],
      ["Dönme etkisini ölç", "Sandığın ağırlığını soldan uzaklığıyla çarp. Bunu sağ tartının gösterdiği kuvvetle 6 metrenin çarpımıyla karşılaştır. Bu iki çarpımın eşitliği sana ne söylüyor?"],
    ],
    (p, t) => {
      const position = (p.choice ? 3 : 6) * t, x = 100 + position * 100;
      const right = 2 * position, left = 12 - right;
      p.c.fillStyle = "#10202b";
      p.c.fillRect(0, 0, 800, 400);
      p.text(400, 24, "Soldan " + fmt(position, 2) + " m", 22, white);
      p.line(100, 53, 700, 53, dim, 3);
      p.line(100, 53, x, 53, sun, 5);
      for (let i = 0; i <= 6; i++) {
        p.line(100 + 100 * i, 46, 100 + 100 * i, 60, faint);
        if (i === 0 || i === 6) p.text(100 + 100 * i, 24, i + " m", 20, faint);
      }
      p.dot(x, 53, 6, sun);
      p.box(x - 46, 82, 92, 76, "#5b3c37", red, 3);
      for (let i = 1; i <= 3; i++) p.line(x - 43, 82 + 19 * i, x + 43, 82 + 19 * i, "#b76d61", 2);
      p.line(x - 44, 84, x + 44, 156, red, 4);
      p.line(x + 44, 84, x - 44, 156, red, 4);
      p.box(x - 43, 104, 86, 32, deep);
      p.text(x, 120, "12 kN", 22, white);
      p.box(76, 160, 648, 14, stone, faint);
      p.line(76, 160, 724, 160, white, 3);
      p.arrow(x, 138, x, 163, red, 4);
      for (const [X, kN, color, name] of [[100, left, sea, "Sol"], [700, right, sun, "Sağ"]]) {
        p.path([[X, 175], [X - 17, 197], [X + 17, 197]], faint, 2, stone);
        p.line(X - 28, 201, X + 28, 201, faint, 3);
        p.arrow(X, 203 + kN * 7, X, 203, color, 5);
        p.text(X, 311, name + "  " + fmt(kN, 2) + " kN", 21, color);
      }
      p.text(400, 217, "Sol uca göre moment", 21, faint);
      p.text(400, 256, "12 × " + fmt(position, 3) + " = " + fmt(right, 3) + " × 6", 24);
      p.text(400, 297, fmt(12 * position, 2) + " kN·m", 23);
      // Sağ tepkiyi soldan başlayarak çizince iki cetvelin ayrım çizgileri çakışır.
      if (right) p.box(100, 342, x - 100, 28, sun, null, 0);
      if (left) p.box(x, 342, 700 - x, 28, sea, null, 0);
      for (let i = 0; i <= 12; i++) p.line(100 + 50 * i, 342, 100 + 50 * i, 370, deep, 3);
      p.path([[x - 7, 379], [x, 368], [x + 7, 379]], white, 2, white);
    },
    {
      label: "Yükün izlediği yol",
      options: ["Sol uçtan sağ uca", "Sol uçtan ortaya"],
      results: [
        "Sandık 6 m ilerledi. Sağ tartı her metrede 2 kN daha gösterdi. Sağ uçta bütün yükü sağ destek taşıdı. İki tartının toplamı yol boyunca 12 kN kaldı.",
        "Sandığı 3 m’de durdurdun. Sağdaki 6 kN kuvvetin kolu 6 m. Soldan bakınca 6 × 6 ile 12 × 3 aynı büyüklükte, ters yönlü dönme etkileri veriyor. Sol destek de 6 kN taşıyor.",
      ],
      captions: [null, [
        "Sandığı kirişin ortasına kadar götüreceğiz. Başlangıçta iki tartının toplamını bul. Sandık ilerlerken bu toplamın değişip değişmediğini kontrol et.",
        "Gidilecek yolun yarısı, kirişin ne kadarı? Üst cetveldeki sarı noktanın konumunu bul. Alt şeritteki sarı bölmeleri sayarak sağ tepkiyi oku.",
        "Sandık tam ortada durdu. Sağ tartının kuvvet kolu, sandığın kuvvet kolunun kaç katı? Bu orandan sağ tartının göstergesini hesapla.",
      ]],
    },
  );
  add(
    "ucak-muhendisligi-ve-aerodinamik",
    "Havanın izi, kanadın kuvveti",
    "Her saniye 5 kg hava yatay giriyor. Çıkışta ne kadar aşağı yöneldiğini bul. Bu şemada dış sınırdaki net basınç kuvvetini ihmal ediyoruz.",
    [
      ["Bir iz seç", "Soldaki yatay kesik çizgi, işaretli hava izinin giriş doğrultusu. Turkuaz noktayı kanadın üstünden çıkışa kadar izle."],
      ["Hızları ayır", "Sağa doğru hız 20 m/s. Sağdaki sarı ok, çıkış hızının yalnız aşağı yönlü bileşenini gösteriyor. Çıkışta iki okun uzunlukları hangi oranda?"],
      ["Kuvveti bul", "Saniyede 5 kg havaya 4 m/s aşağı hız kazandırmak için gereken düşey kuvveti bul. Kanada etkiyen kuvvetin yönü neden ters?"],
    ],
    (p, t) => {
      const speed = p.choice ? 2 : 4, force = 5 * speed;
      const flow = (u, i) => {
        const x = 32 + 720 * u, j = i - 2.5;
        const offset = 40 * Math.exp(-(((x - 360) / 115) ** 2)) / (1 + Math.abs(j));
        const run = Math.max(0, x - 409);
        const fall = (run < 100 ? run ** 2 / 200 : run - 50) * speed / 20;
        return [x, 184 + 30 * j + (j < 0 ? -1.3 : 1) * offset + fall];
      };
      p.text(115, 36, "Giriş  5 kg/s", 23, sky);
      p.text(400, 36, "Kaldırma  " + force + " N", 25, sun);
      p.text(672, 36, "Çıkış  ↓ " + speed + " m/s", 23, sea);
      p.dash(32, 169, 752, 169, faint);
      for (const i of seq(6)) {
        p.trace(u => flow(u, i), 0, 1, i === 2 ? sea : dim, i === 2 ? 3 : 2);
        for (const j of seq(7)) {
          const u = (j + t * (i < 3 ? 2.5 : 2.2) + i * 0.17) / 7 % 1;
          p.trace(v => flow(v, i), Math.max(0, u - 0.019), u, i < 3 ? sky : faint, 3, 4);
        }
      }
      const c = p.c;
      c.beginPath();
      c.moveTo(495, 198);
      c.bezierCurveTo(357, 148, 280, 155, 265, 175);
      c.bezierCurveTo(255, 200, 375, 179, 495, 198);
      c.fillStyle = water;
      c.fill();
      c.strokeStyle = white;
      c.lineWidth = 3;
      c.stroke();
      p.arrow(356, 166, 356, 166 - force * 5, sun, 6, 15);
      const [x, y] = flow(t, 2);
      p.glow(x, y, 13, sea);
      p.dot(x, y, 5, white);
      p.arrow(60, 338, 260, 338, sky, 4);
      p.text(160, 372, "Yatay  20 m/s", 22, sky);
      p.arrow(498, 325, 698, 325, sky, 3);
      p.arrow(698, 325, 698, 325 + 10 * speed, sun, 4);
      p.arrow(498, 325, 698, 325 + 10 * speed, sea, 4);
      p.text(470, 366, "Çıkış hızı", 22, sea);
    },
    {
      label: "Akımın kanat gerisindeki sapması",
      options: ["Belirgin aşağı sapma", "Daha küçük aşağı sapma"],
      results: [
        "Her saniye 5 kg havanın aşağı yönlü hızı 4 m/s arttı. Hava kanada yukarı doğru 5 × 4 = 20 N kuvvet uyguladı.",
        "Aynı debide aşağı hız 2 m/s oldu. Kanattaki kuvvet yukarı doğru 5 × 2 = 10 N. Kaldırma oku yarı uzunlukta kaldı.",
      ],
      captions: [null, [
        "Giriş değişmedi. Turkuaz noktayı yatay başlangıç çizgisine göre izle. Kanadın arkasında çizgiye ne kadar yakın kalıyor?",
        "Çıkışta aşağı doğru 2 m/s, yatayda 20 m/s oku var. Turkuaz ok yataya ilk durumdakinden daha mı yakın?",
        "Çıkıştaki düşey bileşeni ve kaldırma okunu önceki koşulla karşılaştır. İkisi aynı oranda mı kısaldı?",
      ]],
    },
  );
  add(
    "yapi-fizigi",
    "Ses duvardan mı geçiyor, yarıktan mı?",
    "30 dB’lik duvara gelen gücü 100 kabul et. Sağdaki iki renk, karşıya geçen miktarı aynı ölçekte gösteriyor. Yarık çizimde büyütüldü.",
    [
      ["Kapalı duvar", "Yarık açılmadan önce de karşı tarafa ses geçiyor. Duvar gelen gücün binde birini iletiyor."],
      ["İki yolu izle", "Üstteki şerit kapalı yüzeyin, alttaki şerit yarığın katkısını gösteriyor. Hangisinin uzunluğu daha hızlı değişiyor?"],
      ["Payları topla", "Yarığın yüzdesiyle toplam iletimi karşılaştır. Aradaki küçük fark hangi yüzeyden geliyor?"],
    ],
    (p, t) => {
      const gap = (p.choice ? 0.25 : 1) * t;
      const wall = (100 - gap) * 0.001;
      p.box(224, 64, 31, 124 - 23 * gap, stone, faint, 0);
      p.box(224, 188 + 23 * gap, 31, 124 - 23 * gap, stone, faint, 0);
      for (const i of seq(5)) {
        const radius = 12 + 30 * ((i + 2 * t) % 5);
        p.arc(52, 188, radius, -0.72, 0.72, sky, 3);
        // Küçük de olsa duvardan geçen katkı açıklık sıfırken de sürer.
        for (const y of [105, 271]) p.line(253 + radius * .78, y-21, 253 + radius * .78, y+21, "#92c9ff80", 2);
        if (gap > 0) p.arc(255, 188, radius * 0.86, -0.52, 0.52, sun, 1 + gap * 3);
      }
      for (const [i,amount,name,color] of [[0,wall,"Duvar",sky],[1,gap,"Yarık",sun]]) {
        const y = 94 + 96 * i;
        p.text(425,y,name,22,color,"left");
        p.text(742,y,"%" + fmt(amount, 4),22,color,"right");
        p.box(425,y+24,317,20,dim);
        if (amount > 0) p.box(425,y+24,317*amount,20,color);
      }
      const mark = 425 + 317 * wall;
      p.dash(mark, 137, mark, 244, sky);
      p.text(584, 302, "Toplam   %" + fmt(wall + gap,4),25);
      p.text(223, 355, "Yarık alanı   %" + fmt(gap,3),21,sun);
    },
    {
      label: "Açılan yarığın son alan payı",
      options: ["%1", "%0,25"],
      results: [
        "Gelen gücün %1’i yarıktan, %0,099’u kapalı kısımdan geçti. İki katkının toplamı %1,099 oldu.",
        "Gelen gücün %0,25’i yarıktan, yaklaşık %0,10’u duvardan geçti. Toplam iletim yaklaşık %0,35 oldu.",
      ],
    },
  );
  add(
    "zemin-mekanigi",
    "Kil tabakasında yük el değiştiriyor",
    "Dört metre kalınlığında doygun kile bir anda 40 kPa yük ekliyoruz. Mavi, suyun taşıdığı ek basıncı gösteriyor. Sağdaki eğrinin en geniş kaldığı yeri bul. Bu bölge suyun çıkabileceği en yakın yüze ne kadar uzak?",
    [
      ["Çıkışı bul", "Üstteki delikli şerit su geçiriyor. Taralı taban geçirimsiz. Başlangıçta yük artışının tamamını su taşıyor. Mavi bölgenin önce hangi kenarda daraldığına bak."],
      ["Derinliği oku", "Kesitteki bir sıra yarım metre. Sarı çizgi, en uzun drenaj yolunu gösteriyor. Basınç grafiğinde aynı derinlikte suyun hâlâ taşıdığı ek yükü sağa doğru ölç."],
      ["İki tarihi eşleştir", "Tek yüz açıkken 240. günün oturmasını not et. İkinci yüzü açıp 60. güne dön. Karşılaştırmak için iki denemede de yükü ve tabaka kalınlığını sabit tuttuk."],
    ],
    (p, t) => {
      // Atölyeyle aynı bir boyutlu model. İki yüz açıkken orta düzleme göre simetri var.
      const two = p.choice === 1, H = two ? 2 : 4, day = 240 * t;
      const Tv = 0.02 * day / (H * H);
      const modes = Tv > 0 ? seq(Math.min(128, Math.ceil(2 / Math.sqrt(Tv)))).map(i => {
        const m = (i + 0.5) * Math.PI;
        return [m, 2 * Math.exp(-m * m * Tv) / m];
      }) : [];
      const dissipated = Tv < 0.01 ? 2 * Math.sqrt(Tv / Math.PI) :
        1 - modes.reduce((u, [m, a]) => u + a / m, 0);
      const excess = z => {
        const d = two ? Math.min(z, 4 - z) : z;
        if (!Tv) return d === 0 ? 0 : 1;
        return Math.min(1, Math.max(0, modes.reduce((u, [m, a]) => u + a * Math.sin(m * d / H), 0)));
      };
      const Y = z => 99 + 51 * z, X = u => 486 + 254 * u;
      p.text(186, 25, "Ek yük 40 kPa", 23);
      p.text(615, 25, "Ek su basıncı (kPa)", 22, sky);
      for (let i = 0; i < 6; i++) p.arrow(60 + 50 * i, 50, 60 + 50 * i, 73, red, 4);
      p.box(37, 99, 297, 204, "#805b40", null, 0);
      for (let i = 0; i < 8; i++) {
        const u = excess(i / 2 + 0.25);
        p.c.save();
        p.c.globalAlpha = u;
        p.box(37, Y(i / 2), 297, 26, "#397cc3", null, 0);
        p.c.restore();
        for (let j = 0; j < 8; j++) {
          const x = 56 + j * 37 + 3 * wave(i * 0.34 + j / 3), y = Y(i / 2 + 0.25);
          p.ellipse(x, y, 13, 6, "#583d34", "#efc69e", 1.5, 0.25 * wave(j / 5 + i / 3));
        }
      }
      for (const [y, open] of [[83, true], [303, two]]) {
        p.box(37, y, 297, 16, open ? sky : dim);
        for (let j = 0; j < 12; j++) {
          const x = 49 + 25 * j;
          if (open) p.dot(x, y + 8, 4, deep);
          else p.line(x - 5, y + 14, x + 5, y + 2, faint);
        }
      }
      for (const z of [0, 1, 2, 3, 4]) {
        p.line(336, Y(z), 351, Y(z), faint);
        p.text(392, Y(z), z + " m", 20, white);
      }
      const routeY = Y(H);
      p.dash(187, routeY, 326, routeY, white);
      p.line(187, routeY, 187, Y(0), deep, 11);
      p.arrow(187, routeY, 187, Y(0), sun, 5);
      if (two) {
        p.line(187, routeY, 187, Y(4), deep, 11);
        p.arrow(187, routeY, 187, Y(4), sun, 5);
      }
      p.dot(187, routeY, 8, sun, deep);
      for (let i = 0; i <= 4; i++) {
        p.text(X(i / 4), 74, i * 10, 19, faint);
        p.line(X(i / 4), Y(0), X(i / 4), Y(4), dim);
        p.line(X(0), Y(i), X(1), Y(i), dim);
      }
      const curve = seq(81).map(i => [X(excess(i / 20)), Y(i / 20)]);
      p.path([[X(0), Y(0)], ...curve, [X(0), Y(4)]], null, 0, sky + "44");
      p.path(curve, sky, 4);
      p.line(X(0), routeY, X(excess(H)), routeY, sun, 4);
      p.dot(X(excess(H)), routeY, 7, sun);
      const labelX = X(excess(H)) > 610 ? X(excess(H))-64 : X(excess(H))+64;
      p.box(labelX-55, routeY-39, 110, 31, deep, null, 8);
      p.text(labelX, routeY-24, fmt(40 * excess(H), 1) + " kPa", 21, sun);
      p.text(186, 354, "En uzun yol  " + H + " m", 23, sun);
      p.text(435, 354, fmt(day, 1) + " gün", 23);
      p.text(652, 354, "Oturma  " + fmt(80 * dissipated, 1) + " mm", 23, sea);
    },
    {
      label: "Drenaj sınırı",
      options: ["Yalnız üst yüz", "İki yüz"],
      results: [
        "En uzak nokta tabanda. Yukarıya kadar 4 m yol var. Bu örnekte oturma 60. günde 24,7 mm, 240. günde 49,1 mm oldu. Dengeye doğru 80 mm’ye yaklaşacak.",
        "İki yüze de 2 m uzaktaki orta düzlemde ek basınç en geç azalıyor. Oturma 60. günde 49,1 mm, 240. günde 76,6 mm. Uzun vadede yine 80 mm’ye yaklaşacak.",
      ],
      captions: [null, [
        "İki delikli şerit de su geçiriyor. Üst ve alt yüzlerde ek basınç sıfır. İki kenarda mavi alanın nasıl daraldığını karşılaştır.",
        "İki sarı ok aynı noktadan başlıyor. Oradan üst yüze ve alt yüze olan uzaklıkları ayrı ayrı bul. Bu iki uzunluğu toplamak neden drenaj yolunu vermez?",
        "İki yüz açıkken 60. günün oturmasını tek yüz açıkken 240. günün değeriyle karşılaştır. En uzun yol yarıya indiğinde süre hangi oranda değişti?",
      ]],
    },
  );
  publish();
})();
