(() => {
  "use strict";
  const { C, part, ease, L, F, ink, dash, arrow, tile, node, token, note, axis, define } =
    window.AcelyaSayisal;
  const book = {};
  const add = (...a) => define(book, ...a);
  const prog = (t) => ease(part(t, 0.13, 0.89));
  function person(g, x, y, color, scale = 1) {
    g.circle(x, y - 9 * scale, 5.5 * scale, color);
    g.path(
      [
        [x - 8 * scale, y + 12 * scale],
        [x - 6 * scale, y],
        [x, y - 2 * scale],
        [x + 6 * scale, y],
        [x + 8 * scale, y + 12 * scale],
      ],
      null,
      0,
      color,
      true,
    );
  }
  add(
    "lorenz-egrisi-ve-gini",
    "Gelir el değiştirince eğri nereye gider?",
    "Dört kişinin gelirini tek tek say. Sonra soldaki iki kişinin payını eğrinin ortasında ara.",
    [
      [
        "Payları diz",
        "En küçük gelir 10, en büyük gelir 40 pul. Dört kişinin toplamı 100. Alt yarı başlangıçta 35 pul alıyor.",
      ],
      [
        "Aktarımı izle",
        "Sağdaki kişiden ayrılan her pul soldakine gidiyor. Eğrinin ortası bu aktarımın alt yarıya ulaşan kısmını izliyor.",
      ],
      [
        "Köşegene bak",
        "Toplam gelir değişmediği için eğrinin sağ ucu aynı yerde. Düşük gelirli grubun payı arttıkça eğri eşitlik doğrusuna yaklaşıyor.",
      ],
    ],
    (g, t) => {
      const max = g.choice ? 15 : 5,
        u = prog(t),
        sent = Math.min(max, Math.floor(u * (max + 1))),
        amounts = [10 + sent, 25, 25, 40 - sent];
      for (let i = 0; i < 4; i++) {
        let x = 61 + i * 81;
        person(g, x + 16, 291, C.dim, 1.1);
        ink(g, x + 17, 330, amounts[i], 23, i === 0 ? C.ice : C.white);
        for (let j = 0; j < amounts[i]; j++)
          token(
            g,
            x + (j % 4) * 9,
            263 - Math.floor(j / 4) * 11,
            i === 0 ? C.ice : i === 3 ? C.sun : C.sky,
            4.2,
          );
      }
      if (sent < max && u > 0) {
        let q = (u * (max + 1)) % 1;
        token(g, L(323, 73, q), 153 - Math.sin(q * Math.PI) * 71, C.sun, 7);
      }
      axis(g, 422, 290, 318, 225);
      dash(g, 422, 290, 722, 80, C.dim);
      let sum = 0,
        pts = [[422, 290]];
      amounts.forEach((v, i) => {
        sum += v;
        pts.push([422 + (i + 1) * 75, 290 - 2.1 * sum]);
      });
      g.path(pts, C.ice, 4);
      g.circle(...pts[2], 5, C.sun);
      ink(g, pts[2][0], pts[2][1] - 15, "%" + (amounts[0] + 25), 22, C.sun);
      ink(g, 586, 325, "Birikimli nüfus payı", 18);
      ink(g, 445, 53, "Gelir payı (%)", 18, C.dim, "left");
      note(g, "Toplam 100 pul", "Aktarılan  " + sent);
    },
    {
      label: "En yüksek gelirden en düşüğe",
      options: ["5 pul", "15 pul"],
      results: [
        "Aktarım sonunda paylar 15, 25, 25 ve 35 puldur. Alt yarının payı %35’ten %40’a çıkar ve eğrinin orta noktası köşegene yaklaşır.",
        "Her kişide 25 pul kalır. Alt yarı toplam gelirin %50’sini alır ve Lorenz eğrisi eşitlik köşegeniyle çakışır.",
      ],
    },
  );
  add(
    "yoksulluk-acigi",
    "Eşiğin altında kalan boşluk",
    "Her evde gelirin ulaştığı basamağı işaretle. Açık, dört evin her birinde eşiğe kadar eksik kalan kısımdır.",
    [
      [
        "Eşiği yerleştir",
        "Dört hanede karşılaştırma çizgisi 100 birim. A 40, B 80, C 120 ve D 160 birimle başlıyor.",
      ],
      [
        "Boşluğu doldur",
        "A’nın geliri arttıkça bu hanedeki taralı açıklık küçülüyor. C ve D’deki fazla gelir hesapta başka haneye taşınmıyor.",
      ],
      [
        "İki sayımı ayır",
        "A 80’e geldiğinde hâlâ iki hane eşiğin altındadır. Dört hane için ortalama göreli açık %20’den %10’a iner.",
      ],
    ],
    (g, t) => {
      const av = 40 + (g.choice ? 60 : 40) * prog(t),
        vs = [av, 80, 120, 160];
      vs.forEach((v, i) => {
        const x = 100 + 155 * i;
        g.path(
          [
            [x - 48, 99],
            [x, 54],
            [x + 48, 99],
            [x + 48, 296],
            [x - 48, 296],
          ],
          C.dim,
          2,
          "#203642",
          true,
        );
        const level = 286 - v * 1.08;
        g.rect(x - 38, level, 76, 286 - level, [C.ice, C.sky, C.sun, C.red][i]);
        let roof = 178;
        for (let y = roof + 4; y < level - 4; y += 9) g.line(x - 35, y, x + 35, y, C.red, 2);
        ink(g, x, 326, "ABCD"[i] + " · " + F(v, 0), 19);
      });
      dash(g, 40, 178, 708, 178, C.white);
      ink(g, 749, 184, "100", 20, C.white);
      note(
        g,
        "Eşik altında " + vs.filter((v) => v < 100).length + " hane",
        "Ortalama açık  %" + F((120 - av) / 4, 1),
      );
    },
    {
      label: "A hanesine gelir desteği",
      options: ["40 birim", "60 birim"],
      results: [
        "A’nın geliri 80 olur. Eşiğin altında iki hane kalır ve dört hanenin ortalama göreli açığı %10’a iner.",
        "A’nın geliri tam 100’e ulaşır. Açığı kalan tek hane B’dir. Ortalama göreli açık %5 olur.",
      ],
      captions: [
        null,
        [
          null,
          null,
          "A tam 100’e ulaşınca sınırın altında yalnız B kalır. B’nin 20 birimlik açığı dört haneye yayıldığında ortalama göreli açık %5 olur.",
        ],
      ],
    },
  );
  add(
    "esdeger-hane-geliri",
    "Bir masayı kaç kişi paylaşır?",
    "Evdeki 4.200 birimi iki farklı paydaya böl. Eşdeğerlik ölçeği her yeni sandalyeye aynı ağırlığı vermez.",
    [
      [
        "Masayı kur",
        "İki yetişkin için kişi sayısı iki, değiştirilmiş OECD ölçeğinde tüketim birimi 1 + 0,5’tir.",
      ],
      [
        "Sandalyeleri ekle",
        "Bu örnekte 14 yaşından küçük her çocuk kişi sayısına bir, bu ölçekte tüketim birimine 0,3 ekler. Ortak kullanılan ev giderleri bu farkın gerekçesidir.",
      ],
      [
        "Aynı geliri böl",
        "İki çocukla kişi başı gelir 4.200 / 4 olur. Eşdeğer gelir ise 4.200 / 2,1 olduğundan 2.000’dir.",
      ],
    ],
    (g, t) => {
      const weight = g.choice ? 0.5 : 0.3;
      const q = prog(t) * 2,
        n = (q > 0.08 ? 1 : 0) + (q > 1.08 ? 1 : 0);
      g.ctx.save();
      g.ctx.translate(265, 204);
      g.ctx.scale(1, 0.53);
      g.circle(0, 0, 134, "#775a42", C.sun, 3);
      g.ctx.restore();
      [
        [164, 108, 1],
        [357, 108, 0.5],
        [168, 278, weight],
        [355, 278, weight],
      ].forEach(([x, y, weight], i) => {
        if (i < 2 || i < 2 + n) {
          const sc = i < 2 ? 1.8 : Math.min(g.choice ? 1.8 : 1.4, (q - (i - 2)) * 3);
          person(g, x, y, i < 2 ? C.sky : C.ice, sc);
          ink(g, x, y + 43, F(weight), 19);
        }
      });
      ink(g, 266, 210, "4.200", 34);
      ink(g, 588, 113, "Kişi başına", 22, C.dim);
      ink(g, 588, 163, F(4200 / (2 + n), 0), 39, C.sky);
      ink(g, 588, 229, "Eşdeğer gelir", 22, C.dim);
      ink(g, 588, 279, F(4200 / (1.5 + weight * n), 0), 39, C.ice);
      // Her üyenin paylaşım hesabına ne kadar eklendiğini aynı cetvelde göster.
      [1, 0.5, weight, weight].forEach((v,i) => {
        const x = 467 + 95 * [0, 1, 1.5, 1.5 + weight][i];
        const f = i < 2 ? 1 : part(t, (i-2) * 0.45, (i-1) * 0.45);
        g.rect(x, 299, (95 * v - 2) * f, 13, i < 2 ? C.sky : C.ice);
      });
      note(g, "Hane geliri sabit", F(1.5 + n * weight) + " tüketim birimi");
    },
    {
      label: "Sofraya katılan iki kişinin yaşı",
      options: ["14 yaşından küçük", "14 yaş ve üzeri"],
      results: [
        "İki yetişkin ve iki küçük çocuk 2,1 tüketim birimidir. 4.200 birim gelir, kişi başına 1.050 ve eşdeğer kişi başına 2.000 eder.",
        "14 yaş ve üzerindeki iki yeni üye için katsayı 0,5’tir. Aynı dört kişi bu kez 2,5 tüketim birimi eder ve eşdeğer gelir 1.680’e iner.",
      ],
      captions: [
        null,
        [
          null,
          "Bu iki üyenin her biri 14 yaş veya üzerindedir. Kişi sayısı birer, tüketim birimi 0,5’er artar.",
          "Kişi sayısı dört, tüketim birimi 2,5 olur. 4.200 / 2,5 = 1.680.",
        ],
      ],
    },
  );
  add(
    "laspeyres-ve-paasche",
    "Aynı iki fiyat, farklı iki sepet",
    "Bir ürün pahalanınca ondan daha az alabilirsin. Fiyat artışını geçen yıl aldığın miktarlarla ölçersen ne bulursun? Peki ya bu yılın sepetiyle?",
    [
      [
        "Eski sepet",
        "İlk sepette iki üründen onar birim bulunur. İlk ürünün başlangıç fiyatı 2, ikincisininki 4 birimdir.",
      ],
      [
        "Yeni sepet",
        "İkinci sepette ilk üründen beş, ikinciden on beş birim vardır. İlk üründeki fiyat artışı bu sepete daha az ağırlıkla girer.",
      ],
      [
        "İki tabanı koru",
        "İlk ürünün fiyatı 4’e çıktığında eski sepet 60’tan 80’e, yeni sepet kendi eski fiyatlarıyla 70’ten 80’e çıkar. Endeksler ayrılır.",
      ],
    ],
    (g, t) => {
      const price = 2 + 2 * prog(t);
      [
        [185, 10],
        [585, g.choice ? 15 : 5],
      ].forEach(([x, num], j) => {
        g.path(
          [
            [x - 116, 132],
            [x - 94, 278],
            [x + 94, 278],
            [x + 116, 132],
          ],
          C.sun,
          6,
          "#483c31",
          true,
        );
        for (let i = 0; i < 20; i++) {
          const xx = x - 69 + (i % 5) * 35,
            yy = 245 - Math.floor(i / 5) * 31;
          g.circle(xx, yy, 12, i < num ? C.ice : C.red);
          g.line(xx, yy - 10, xx + 4, yy - 17, C.dim, 2);
        }
        ink(g, x, 101, j ? "Güncel sepet" : "Baz sepet", 25);
        ink(
          g,
          x,
          319,
          "Endeks  " +
            F(
              j
                ? (100 * (num * price + (20 - num) * 4)) / (num * 2 + (20 - num) * 4)
                : (100 * (10 * price + 40)) / 60,
              1,
            ),
          22,
          C.sun,
        );
      });
      note(g, "İlk ürünün fiyatı  " + F(price, 1), "Baz dönem = 100");
    },
    {
      label: "Güncel sepette ilk üründen kaç tane var?",
      options: ["5 birim", "15 birim"],
      results: [
        "İlk ürün pahalılaştığında baz sepet endeksi 133,3 olur. Güncel sepette bu üründen beş tane olduğu için Paasche endeksi yalnızca 114,3’e çıkar.",
        "Güncel sepetin 15 birimi pahalılaşan üründür. Paasche endeksi 160’a ulaşır ve baz sepetin 133,3 değerini aşar.",
      ],
      captions: [
        null,
        [
          null,
          "Sağ sepette birinci üründen on beş, ikinciden beş tane var. İlk ürünün fiyatı bu sepeti baz sepetten daha çok etkiler.",
          "Güncel sepet eski fiyatlarla 50, yeni fiyatlarla 80 tutar. 80 / 50 × 100 = 160.",
        ],
      ],
    },
  );
  add(
    "buyumeye-katki",
    "İki atölyenin parçalarını yeniden say",
    "Yüz parçayı iki atölyeye dağıt. Birinin üretimi artıp diğerininki azalınca toplamı hangi atölye ne kadar oynatır?",
    [
      [
        "Başlangıcı say",
        "Altmış turkuaz parça birinci atölyeden, kırk altın renkli parça ikinciden geliyor.",
      ],
      [
        "Parçaları değiştir",
        "Birinci atölyenin üretimi %10 büyüyünce altı parça eklenir. İkinci atölye %5 küçülünce iki parça çıkar.",
      ],
      [
        "Katkıları topla",
        "Toplamdaki değişim +6 ve −2 parçanın toplamıdır. Başlangıç yüz parça olduğu için dört parça toplamda %4 büyüme demektir.",
      ],
    ],
    (g, t) => {
      const u = prog(t);
      for (let i = 0; i < 100; i++) {
        const drop = i >= (g.choice ? 92 : 98);
        let x = 74 + (i % 20) * 32,
          y = 93 + Math.floor(i / 20) * 37;
        if (drop) {
          y += u * 80;
          x += u * 24;
        }
        g.rect(x, y, 23, 23, i < 60 ? C.ice : drop ? C.red : C.sun);
      }
      for (let i = 0; i < 6; i++) {
        let x = 74 + i * 32;
        g.rect(L(x + 180, x, u), L(322, 279, u), 23, 23, C.ice);
      }
      note(g, "60 × %10 = +6", g.choice ? "40 × (−%20) = −8" : "40 × (−%5) = −2");
    },
    {
      label: "İkinci atölyedeki üretim kaybı",
      options: ["%5", "%20"],
      results: [
        "İkinci atölyeden iki parça eksilirken birinci atölye altı parça ekler. Toplam üretim 104 olur.",
        "İkinci atölyeden sekiz parça eksilir. Birinci atölye altı parça eklese de toplam üretim 98’e düşer.",
      ],
      captions: [
        null,
        [
          null,
          "İkinci atölyenin kırk parçasından sekizi ayrılır. Birinci atölyede yine altı parça eklenir.",
          "Başlangıçtaki yüz parçadan iki parça eksildi. Alt grupların katkıları +6 ve −8 yüzde puandır.",
        ],
      ],
    },
  );
  add(
    "dis-ticaret-hadleri",
    "Bir sandığın alım gücü",
    "Bir sandık mal satıp geliriyle yurt dışından ürün alıyorsun. İki fiyat da artarsa sandığın satın alma gücü nasıl değişir?",
    [
      [
        "Ortak başlangıç",
        "İhracat ve ithalat fiyat endekslerini aynı baz dönemde 100’e eşitle. Bu seçim sepetlerin parasal maliyetlerini eşitlemez.",
      ],
      [
        "Fiyatları değiştir",
        "İthalat fiyat endeksi 120. İhracat fiyat endeksini 90’dan 150’ye doğru yükseltirken oranı izle.",
      ],
      [
        "Kapasiteyi karşılaştır",
        "150 / 120 = 1,25. Sabit bir ihracat miktarıyla alınabilen ithalat miktarı baz dönemdekinden dörtte bir fazladır.",
      ],
    ],
    (g, t) => {
      const ex = 90 + 60 * prog(t),
        imports = g.choice ? 150 : 120,
        r = ex / imports;
      function crate(x, y, w, h, col) {
        g.rect(x, y, w, h, "#37372e", col, 3);
        g.line(x + 5, y + 5, x + w - 5, y + h - 5, col, 3);
        g.line(x + w - 5, y + 5, x + 5, y + h - 5, col, 3);
      }
      crate(91, 132, 139, 100, C.sun);
      ink(g, 160, 108, "İhracat", 25);
      arrow(g, 258, 184, 394, 184, C.dim, 4);
      ink(g, 330, 156, F(ex, 0) + " / " + imports, 19);
      g.ctx.save();
      g.ctx.beginPath();
      g.ctx.rect(421, 122, 144 * r, 132);
      g.ctx.clip();
      crate(421, 132, 144, 100, C.ice);
      crate(565, 132, 144, 100, C.ice);
      g.ctx.restore();
      dash(g, 565, 100, 565, 270, C.dim);
      ink(g, 559, 302, "Baz dönemdeki karşılık", 18, C.dim);
      note(g, "İthalat fiyat endeksi " + imports, "Dış ticaret haddi  " + F(100 * r, 1));
    },
    {
      label: "İthalat fiyat endeksi",
      options: ["120", "150"],
      results: [
        "İhracat endeksi 150 olduğunda bir sandığın ithalat karşılığı baz dönemin 1,25 katına çıkar.",
        "Her iki fiyat endeksi de 150 olunca ihracatın ithalat karşılığı baz dönemdeki düzeye döner.",
      ],
      captions: [
        null,
        [
          null,
          "İthalat fiyat endeksi bu kez 150. İhracat fiyatı aynı yolu izlerken sandığın ithalat karşılığını izle.",
          "150 / 150 = 1. Çizimdeki sandık, baz dönem işaretiyle tam örtüşür.",
        ],
      ],
    },
  );
  add(
    "isgucune-katilim",
    "On kişi işgücüne katılırsa",
    "Yüz kişilik toplulukta işgücü dışından katılanların rengini değiştir. Üç oranın payı ve paydası aynı şekilde davranmıyor.",
    [
      [
        "Üç durumu ayır",
        "60 çalışan, 10 iş arayan ve işgücü dışında 30 kişi var. İşgücü ilk iki grubun toplamıdır.",
      ],
      [
        "Katılanları izle",
        "On kişi işgücü dışından iş arayan gruba geçiyor. Çalışanların sayısı aynı kalıyor.",
      ],
      [
        "Paydaları değiştir",
        "Katılım %70’ten %80’e çıkar. İşsizlik oranı yeni durumda 20 / 80 = %25’tir. İstihdam oranı yine %60’tır.",
      ],
    ],
    (g, t) => {
      const n = Math.round(10 * prog(t));
      const workers = 60 + (g.choice ? n : 0),
        seeking = 70 + n - workers;
      for (let i = 0; i < 100; i++) {
        const x = 58 + (i % 20) * 35,
          y = 106 + Math.floor(i / 20) * 38;
        person(
          g,
          x,
          y,
          i < 60 || (g.choice && i >= 70 && i < 70 + n) ? C.ice : i < 70 + n ? C.sun : "#536773",
          0.85,
        );
      }
      ink(g, 197, 55, "Çalışan " + workers, 23, C.ice);
      ink(g, 518, 55, "İş arayan " + seeking, 23, C.sun);
      note(g, "İşgücü  " + (70 + n) + " / 100", "İşsizlik  %" + F((100 * seeking) / (70 + n), 1));
    },
    {
      label: "İşgücüne katılan on kişi",
      options: ["İş aramaya başlıyor", "İşte çalışmaya başlıyor"],
      results: [
        "İşgücü 80 kişiye çıkar. İş arayan 20 kişi olduğundan işsizlik oranı %25, istihdam oranı %60 olur.",
        "Yeni gelenlerin hepsi çalışır. İşgücü yine 80 kişi olur ama iş arayan 10 kişi kalır. İşsizlik %12,5, istihdam %70 olur.",
      ],
      captions: [
        null,
        [
          null,
          "İşgücü dışında kalan on kişi doğrudan çalışan gruba geçiyor. İş arayan on kişinin durumunu izle.",
          "Katılım yine %80 olur. Çalışan 70 kişiye çıkarken iş arayan 10 kişinin işgücü içindeki payı %12,5’e iner.",
        ],
      ],
    },
  );
  add(
    "girdi-cikti-gereksinimi",
    "Atölyenin kendi kullandığı parça",
    "Atölyenin kendisi için ürettiği her birim yeni bir malzeme ihtiyacı doğuruyor. Her turda bu ihtiyacın ne kadar küçüldüğünü izle.",
    [
      [
        "Siparişi ayır",
        "Turkuaz dilim müşteriye gidecek 80 birimi gösteriyor. Her dört birim üretim için atölyenin bir birim de kendi ürününden kullanması gerekiyor.",
      ],
      [
        "İç gereksinimi izle",
        "İlk 80 birim için 20, o 20 için de 5 birim gerekir. Sıradaki 1,25 birimi eklediğinde dört dilimin toplamını oku.",
      ],
      [
        "Döngüyü kapat",
        "Dört dilim 106,25 birim eder. Kalan küçük dilimleri de eklersen toplam üretim 80 / (1 − 0,25) ≈ 106,67 birime yaklaşır.",
      ],
    ],
    (g, t) => {
      const share = g.choice ? 0.5 : 0.25;
      const vals = Array.from({ length: 4 }, (_, i) => 80 * share ** i);
      const colors = [C.ice, C.sun, C.sky, C.red];
      const limit = 80 / (1 - share), scale = 4.2;
      const radius = (i) => 22 + 30 * Math.sqrt(vals[i] / 80);
      let sum = 0;
      g.rect(64, 294, limit * scale, 18, C.tile, C.grid, 1);
      for (let i = 0; i < 4; i++) {
        const fill = i === 0 ? 1 : ease(part(t, 0.2 + (i - 1) * 0.25, 0.45 + (i - 1) * 0.25));
        if (!fill) continue;
        g.rect(64 + sum * scale, 294, vals[i] * fill * scale, 18, colors[i]);
        sum += vals[i] * fill;
        const x = 102 + i * 192,
          y = 160 + (i % 2) * 66,
          r = radius(i);
        node(g, x, y, r, F(vals[i]), colors[i]);
        if (fill < 1) g.circle(x, y, r + 6, null, colors[i], 2);
        if (i < 3) {
          const X = x + 192,
            Y = 160 + ((i + 1) % 2) * 66,
            target = X - radius(i + 1) - 5;
          arrow(g, x + r + 5, y, target, Y, C.grid, 3);
          const u = part(t, 0.03 + i * 0.25, 0.22 + i * 0.25);
          if (u > 0 && u < 1) token(g, L(x + r + 5, target, u), L(y, Y, u), C.sun, 6);
        }
      }
      ink(g, 64, 66, "Birikmiş üretim  " + F(sum), 26, C.white, "left");
      ink(g, 736, 66, "İç kullanım  " + (g.choice ? "½" : "¼"), 23, C.sun, "right");
      const end = 64 + limit * scale;
      g.line(end, 286, end, 320, C.sun, 3);
      note(g, "Teslimat 80 birim", t < 0.96 ? "Toplam kaça yaklaşır?" : "Tüm turlar  " + (g.choice ? "= " : "≈ ") + F(limit));
    },
    {
      label: "Üretimdeki ara girdi katsayısı",
      options: ["Dörtte bir", "Yarı"],
      results: [
        "Nihai talep 80’dir. Atölye üretimin dörtte birini kendisi kullanırsa toplam üretim 80 / 0,75 ≈ 106,67 olur.",
        "Her yeni tur öncekinin yarısı kadardır. 80 + 40 + 20 + 10 + … toplamı 160’tır. Bunun 80’i iç kullanıma gider.",
      ],
      captions: [
        null,
        [
          "Dışarı teslim edilecek ürün sayısı yine 80. Bu kez üretilen her iki birim için bir birim ara girdi gerekiyor.",
          "80’e önce 40, sonra 20 ve 10 ekle. Dört dilimin toplamını ilk koşuldaki toplamla karşılaştır.",
          "Dört dilim 150 birim eder. Sonraki dilimler kalan 10 birimi tamamlar. Toplam gereksinim 80 / (1 − 0,5) = 160 birimdir.",
        ],
      ],
    },
  );
  add(
    "shapley-ile-maliyet-paylasimi",
    "Depoya kim önce giriyor?",
    "İki giriş sırasını aynı anda takip et. Her üyenin payı, iki sırada da getirdiği ek maliyetin ortalamasıdır.",
    [
      [
        "Birinci sıra",
        "A tek başına 60 birim maliyet getirir. B gelince ortak maliyet 80 olur, B’nin katkısı 20’dir.",
      ],
      [
        "Sırayı ters çevir",
        "B önce gelirse ilk 40 birimi getirir. A katıldığında kalan 40 birim A’nın marjinal katkısıdır.",
      ],
      [
        "İki izi birleştir",
        "A için (60 + 40) / 2 = 50, B için (20 + 40) / 2 = 30. İki pay toplamda ortak maliyeti karşılar.",
      ],
    ],
    (g, t) => {
      [
        [110, [60, g.choice ? 40 : 20], ["A", "B"]],
        [240, [40, g.choice ? 60 : 40], ["B", "A"]],
      ].forEach(([y, arr, names], j) => {
        ink(g, 42, y + 27, names.join("→"), 22, C.white, "left");
        let x = 160;
        arr.forEach((v, i) => {
          const col = names[i] === "A" ? C.ice : C.sun;
          const q = part(t, i * 0.34 + j * 0.07, i * 0.34 + j * 0.07 + 0.36);
          g.rect(x, y, v * 6 * q, 42, col);
          if (q > 0.35) ink(g, x + v * 3 * q, y + 28, names[i] + "  " + v, 22, C.night);
          x += v * 6;
        });
      });
      note(
        g,
        g.choice ? "Ortak depo 100 birim" : "Ortak depo 80 birim",
        g.choice ? "A  60   ·   B  40" : "A  50   ·   B  30",
      );
    },
    {
      label: "İki üye için ortak depo maliyeti",
      options: ["80 birim", "100 birim"],
      results: [
        "Birlikte çalışmanın 20 birimlik tasarrufu eşit paylaşılır. A 50, B 30 öder.",
        "Ortak maliyet tek başlarına ödeyecekleri 60 + 40’a eşittir. Sıra hiçbir üyenin ek maliyetini değiştirmez. A 60, B 40 öder.",
      ],
      captions: [
        null,
        [
          "A önce geldiğinde 60 öder. B katılınca 100’e erişmek için 40 daha gerekir.",
          "B önce gelirse 40 getirir. A’nın katılımıyla 60 daha eklenir.",
          "İki sıra da aynı maliyet dağılımını verir. A 60, B 40 birim öder.",
        ],
      ],
    },
  );
  add(
    "piyasa-yogunlasmasi",
    "Bir payın karesi ne kadar yer kaplar?",
    "Dört eşit pazar payını dört kareyle kur. Bir kare büyürken diğerinin kaybettiği alan onu tam karşılıyor mu?",
    [
      [
        "Eşit kareler",
        "Başlangıçta dört firmanın her biri %25 pay alıyor. Dört karenin alanları toplamı 2.500’dür.",
      ],
      [
        "Bir kenarı uzat",
        "B’den A’ya on yüzde puan geçsin. A’nın kenarı 35, B’nin kenarı 15 olur. Diğer iki kenar aynı kalır.",
      ],
      [
        "Alan farkını say",
        "Paylar yine 100’e ulaşır. Kareler toplamı 2.700 olur, çünkü büyük kareye eklenen alan küçük kareden çıkan alandan fazladır.",
      ],
    ],
    (g, t) => {
      const x = (g.choice ? 20 : 10) * prog(t),
        v = [25 + x, 25 - x, 25, 25];
      v.forEach((n, i) => {
        const col = [C.ice, C.sun, C.sky, C.red][i],
          scale = n * 3.5,
          left = 72 + i * 180;
        g.rect(left, 265 - scale, scale, scale, col + "77", col, 3);
        g.ctx.save();
        g.ctx.setLineDash([4, 6]);
        g.rect(left, 265 - 87.5, 87.5, 87.5, null, C.white, 1);
        g.ctx.restore();
        ink(g, left + 50, 297, "ABCD"[i] + "  %" + F(n, 0), 20);
      });
      note(
        g,
        "Kesikli kenarlar başlangıç payları",
        "HHI  " +
          F(
            v.reduce((s, v) => s + v * v, 0),
            0,
          ),
      );
    },
    {
      label: "B’den A’ya geçen pazar payı",
      options: ["10 yüzde puan", "20 yüzde puan"],
      results: [
        "Paylar %35, %15, %25, %25 olur. Kareler toplamı 2.500’den 2.700’e çıkar.",
        "Paylar %45, %5, %25, %25 olur. Kareler toplamı 3.300’e çıkar. Aktarım iki katına çıktığında endeksteki artış dört katına çıkar.",
      ],
      captions: [
        null,
        [
          null,
          "B’den A’ya yirmi yüzde puan geçer. A’nın kenarı 45’e çıkar, B’ninki 5’e iner.",
          "Büyük karedeki ek alan küçük karedeki kaybı 800 birim aşar. Endeks 3.300 olur.",
        ],
      ],
    },
  );
  window.AcelyaScenes.register(book);
})();
