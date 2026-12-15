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
    "Yüz pulun gölgesi",
    "Kişi başına 25 pul düşüyor. İlk iki kişinin elinde kaç pul var? Sağdaki şeklin tam ortasında onların toplamını bul.",
    [
      ["İki kişiyi seç", "Küçükten büyüğe doğru ilerle. İkinci kişiye geldiğinde dört kişiden ikisini saydın. Onların 10 ve 25 pulunu bir araya getir."],
      ["Bir pulu izle", "En sağdaki yığından bir pul alıp en sola taşı. İkinci kişinin kendi geliri değişmedi. Peki ya eğrinin ortasındaki nokta?"],
      ["Boşluğu ölç", "Eşit paylaşıma uzanan kesikli çizgiyle eğri arasındaki boyalı alana bak. Hangi aktarımda alan bütünüyle kayboluyor?"],
    ],
    (g, t) => {
      g.rect(0, 0, 800, 400, C.night);
      const count = g.choice ? 15 : 5;
      const moved = count * part(t, 0.28, 0.78);
      const sent = Math.floor(moved), flying = moved > sent;
      const amounts = [10 + sent, 25, 25, 40 - sent];
      const spot = (i, j) => [39 + 93 * i + (j % 5) * 14, 248 - Math.floor(j / 5) * 16];
      ink(g, 206, 41, "En azdan en çoğa", 24);
      ink(g, 594, 41, "Birikimli gelir", 24);
      const cover = 4 * part(t, 0, 0.28);
      amounts.forEach((v, i) => {
        const [x] = spot(i, 2);
        const col = (i < cover || i === 0) ? (i < 2 ? C.ice : C.sun) : C.grid;
        person(g, x, 285, col, 1.46);
        ink(g, x, 335, v, 25, i < 2 ? C.ice : C.sun);
        for (let j = 0; j < v - Number(i === 3 && flying); j++) {
          const [cx, cy] = spot(i, j);
          token(g, cx, cy, i === 0 && j >= 10 ? C.sun : col, 6.5);
        }
      });
      if (flying) {
        const [x, y] = spot(3, amounts[3] - 1);
        const [X, Y] = spot(0, amounts[0]);
        const q = moved - sent;
        for (let j = 5; j >= 0; j--) {
          const f = Math.max(0, q - j * 0.03);
          g.circle(L(x, X, f), L(y, Y, f) - 86 * 4 * f * (1 - f), 8 - j, j ? "#f9d28c66" : C.sun);
        }
      }
      g.line(34, 351, 195, 351, C.ice, 3);
      ink(g, 199, 385, sent + " / " + count + " pul ulaştı", 22, C.sun);
      const X = i => 447 + 75 * i, Y = v => 294 - 2.22 * v;
      const pts = [[0, 0]];
      let sum = 0;
      amounts.forEach((v,i) => pts.push([i + 1, sum += v]));
      const progress = Math.min(4, cover);
      const route = pts.slice(0, Math.floor(progress) + 1);
      const k = route.length - 1;
      if (progress > k) route.push([progress, pts[k][1] + (progress - k) * amounts[k]]);
      const projected = route.map(([i, v]) => [X(i), Y(v)]);
      for (let i = 0; i <= 4; i++) {
        g.line(X(i), Y(0), X(i), Y(100), C.tile, 1.5);
        g.line(X(0), Y(i * 25), X(4), Y(i * 25), C.tile, 1.5);
      }
      for (const v of [0, 50, 100]) {
        ink(g, 434, Y(v) + 6, "%" + v, 18, C.dim, "right");
        ink(g, X(v / 25), 321, "%" + v, 18, C.dim);
      }
      if (progress === 4) g.path(projected, null, 0, "#e88f4c9c", true);
      dash(g, X(0), Y(0), X(4), Y(100), C.dim);
      if (sent) g.path([0,10,35,60,100].map((v,i) => [X(i),Y(v)]), C.grid, 2);
      g.path(projected, C.ice, 4);
      token(g, ...projected.at(-1), C.ice);
      if (progress >= 2) {
        const v = amounts[0] + 25;
        dash(g, X(2), Y(0), X(2), Y(v), C.sun);
        token(g, X(2), Y(v), C.sun, 8);
        ink(g, X(2) - 12, Y(v) - 17, "%" + v, 25, C.sun, "right");
      }
      if (t > 0.78) {
        const x = part(t, 0.78, 1) * 4;
        const i = Math.min(3, Math.floor(x));
        const v = pts[i][1] + (x - i) * amounts[i];
        g.line(X(x), Y(25 * x), X(x), Y(v), C.sun, 5);
        token(g, X(x), Y(v), C.sun, 6);
      }
      ink(g, 600, 351, "Nüfus payı", 19, C.dim);
      const gini = amounts.reduce((s, a, i) => s + a * (2 * i - 3), 0) / 400;
      ink(g, 598, 385, progress === 4 ? "Gini   " + F(gini, 3) : "İlk iki kişiyi bul", 24, C.ice);
    },
    {
      label: "En yüksek gelirden en düşüğe",
      options: ["5 pul", "15 pul"],
      results: [
        "Soldaki iki kişi artık 15 + 25 = 40 pul alıyor. Eğrinin orta noktası %40’a yükseldi. Eşitlik çizgisine hâlâ 10 puan var. Gini 0,15 oldu.",
        "Dört kişiye de 25 pul düştü. İlk iki kişi 50 pulu paylaşıyor. Eğri eşitlik çizgisinin üstüne oturdu. Arada alan kalmadı, Gini sıfıra indi.",
      ],
    },
  );
  add(
    "yoksulluk-acigi",
    "Dört evde ne kadar eksik var?",
    "Kırık çizgi 100 birimlik sınır. A’ya destek geldikçe evin içindeki taralı alanı ve sağdaki hesabı izle.",
    [
      [
        "Açıkları bul",
        "A’nın 40, B’nin 80 birimi var. İkisi de çizginin altında. Açıkların toplamını bulurken C’nin ve D’nin fazla gelirleri nereye gitti?",
      ],
      [
        "Yarıda dur",
        "A’ya 20 birim ulaştı. Kalan açığı B’ninkiyle karşılaştır. Eşiğin altında hâlâ iki hane varken endeks neden küçülüyor?",
      ],
      [
        "İki ölçüyü oku",
        "40 birim desteğin tamamı A’ya ulaştı. A ve B’nin taralı kısımları eşitlendi. İlk hâle göre toplam ne kadar eksik kaldı?",
      ],
    ],
    (g, t) => {
      const support = g.choice ? 60 : 40;
      const sent = Math.floor(support * t), incomes = [40 + sent, 80, 120, 160];
      const gaps = incomes.map(v => Math.max(0, 100 - v));
      const total = gaps[0] + gaps[1], count = gaps.filter(v => v > 0).length;
      const y = v => 267 - v;
      incomes.forEach((v, i) => {
        const x = 87 + 105 * i;
        g.path([[x - 40, 94], [x, 61], [x + 40, 94], [x + 40, 267], [x - 40, 267]], C.dim, 2, C.night, true);
        g.rect(x - 33, y(v), 66, v, i ? C.sky : C.ice);
        if (gaps[i]) {
          g.rect(x - 33, y(100), 66, gaps[i], "#ff9b8633");
          for (let j = 0; j < gaps[i] - 5; j += 8) g.line(x - 31, y(100) + j + 5, x + 31, y(100) + j + 1, C.red, 2);
        }
        ink(g, x, 131, v, 22, v >= 145 ? C.night : C.white);
        ink(g, x, 300, "ABCD"[i], 24, C.dim);
        ink(g, x, 254, gaps[i], 23, C.night);
      });
      dash(g, 29, y(100), 465, y(100), C.white);
      ink(g, 242, 35, "Üstte gelir, altta açık", 20, C.dim);
      g.rect(493, 54, 272, 259, C.night, C.grid, 1);
      ink(g, 629, 89, "Açıkların toplamı", 20, C.dim);
      ink(g, 629, 128, gaps.join(" + "), 25, C.red);
      ink(g, 629, 165, total + " birim", 23);
      g.line(517, 187, 739, 187, C.grid, 2);
      ink(g, 629, 223, total + " / 400 = %" + F(total / 4), 23, C.ice);
      ink(g, 629, 257, "Eşik altında", 19, C.dim);
      ink(g, 629, 293, count + " / 4 = %" + count * 25, 23);
      g.rect(48, 327, 405, 8, C.grid);
      g.rect(48, 327, 405 * t, 8, C.ice);
      token(g, 48 + 405 * t, 331, C.ice, 7);
      note(g, "Ödenen destek  " + sent + " / " + support, "Eşik 100    •    Açık endeksi  %" + F(total / 4));
    },
    {
      label: "A hanesine gelir desteği",
      options: ["40 birim", "60 birim"],
      results: [
        "A ve B’nin her birinde 20 birim açık kaldı. Dört hanenin ikisi sınır altında. Açık endeksi 40/400 = %10’a indi.",
        "A eşiğe ulaştı, B’nin 20 birim açığı kaldı. Dört hanenin biri sınır altında. Açık endeksi 20/400 = %5’e indi.",
      ],
      captions: [
        null,
        [
          "Bu kez 60 birim destek var. A’nın eşiğe kadar olan boşluğunu tek başına doldurmaya yetecek mi?",
          "Desteğin yarısında A’nın geliri 70’e çıkar. A ve B’nin açıklarını topladığında bulduğun sayıyı neden 400’e bölersin?",
          "A çizgiye tam olarak ulaştı. B’deki taralı boşluğa ne oldu? Sağdaki iki göstergede değişen sayıları bul.",
        ],
      ],
    },
  );
  add(
    "esdeger-hane-geliri",
    "Aynı sofraya iki kişi daha oturursa",
    "Mutfak, buzdolabı ve ısınma giderleri ortak. Eve iki kişi daha geldiğinde kişi başına geliri ve eşdeğer geliri hesaplarken paydaya ne ekleyeceğini izle.",
    [
      [
        "İki yetişkinle başla",
        "Hanede 4.200 birim gelir var. Kişi sayısı iki. Değiştirilmiş OECD ölçeğinde ilk yetişkin 1, ikinci yetişkin 0,5 birim sayılıyor. İki paydanın uzunluklarını karşılaştır.",
      ],
      [
        "Yeni üyeleri izle",
        "Sofraya önce bir çocuk, sonra öteki katılıyor. Her çocuk üstteki şeride bir tam birim ekliyor. İkisi de 14 yaşından küçük olduğu için alttaki şeride her seferinde 0,3 birim ekleniyor.",
      ],
      [
        "İki paydayı karşılaştır",
        "Dört kişi için üstte 4.200 / 4 = 1.050, altta 4.200 / 2,1 = 2.000 bulursun. İkinci sayı ortak giderleri hesaba katan bir karşılaştırma ölçüsü. Ailenin eline geçen para değişmedi.",
      ],
    ],
    (g, t) => {
      const weight = g.choice ? 0.5 : 0.3;
      const weights = [1, 0.5, weight, weight];
      const q = part(t, 0.04, 0.94) * 2, members = 2 + Math.floor(q);
      const units = 1.5 + (members - 2) * weight;
      g.ctx.save();
      g.ctx.translate(222, 196);
      g.ctx.scale(1, 0.52);
      g.circle(0, 0, 141, "#775a42", C.sun, 3);
      g.ctx.restore();
      ink(g, 222, 191, "4.200", 30, C.white);
      ink(g, 222, 221, "Hane geliri", 18, C.dim);
      const scale = 76, start = 428;
      const bar = (y, label, total, col) => {
        ink(g, start, y - 24, label, 21, C.dim, "left");
        ink(g, 749, y - 24, F(4200 / total, 0), 28, col, "right");
        g.rect(start, y, 4 * scale, 16, C.tile);
        for (let i = 0; i <= 4; i++)
          g.line(start + scale * i, y - 4, start + scale * i, y + 21, C.grid, 2);
        ink(g, 580, y + 53, "4.200 / " + F(total), 21, C.white);
      };
      bar(104, "Kişi başına gelir", members, C.sky);
      bar(250, "Eşdeğer gelir", units, C.ice);
      let position = 0;
      weights.forEach((w, i) => {
        const k = part(q, i - 2, i - 1);
        const x = i % 2 ? 317 : 127, y = i < 2 ? 92 : 271;
        if (i < 2 || k > 0) {
          const arrive = ease(part(k, 0, 0.58));
          const from = i % 2 ? 388 : 42;
          person(g, L(from, x, arrive), y, i < 2 ? C.sky : C.ice, i < 2 || g.choice ? 1.65 : 1.35);
          if (arrive === 1) ink(g, x, y + 40, F(w), 21, i < 2 ? C.sky : C.ice);
        }
        // Aynı üyenin iki paydaya eklediği farklı uzunlukları birlikte göster.
        if (k > 0) {
          for (const [row, offset, amount, color] of [[104, i, 1, C.sky], [250, position, w, C.ice]]) {
            const left = start + offset * scale, width = amount * scale - 2;
            if (k === 1) g.rect(left, row, width, 16, color);
            else if (k > 0.58) {
              const u = ease(part(k, 0.58, 1));
              g.rect(left, row, width * u, 16, color);
              token(g, left + width * u, row + 8, color, 7);
            }
          }
        }
        position += w;
      });
      note(g, members + " kişi", F(units) + " tüketim birimi");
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
          "Bu iki üyenin her biri en az 14 yaşındadır. Her yeni kişi üstteki şeride 1, alttakine 0,5 birim ekler.",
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
    "Altı yeni parça kaybı karşılar mı?",
    "İki atölye aynı parçayı üretiyor. İlkinde 60, ikincisinde 40 parça var. Biri daha çok üretirken öteki yavaşlarsa toplam hangi yöne gider?",
    [
      ["Önce tabanı bul", "Birinci atölyedeki altı sıranın her birinde on parça var. Üretimi %10 arttığında alttaki yeni sıraya kaç parça gelir?"],
      ["Kaybı say", "İkinci atölyenin kırk parçasından ayrılanları izle. Kaybın yüzdesini yüz parçaya uygulasaydın neyi yanlış saymış olurdun?"],
      ["Bire bir eşleştir", "Altta her eksi işaretini bir artıyla eşleştir. Griye dönen çiftleri çıkarınca hangi işaretten kaç tane kalıyor?"],
    ],
    (g, t) => {
      g.rect(0, 0, 800, 400, C.night);
      const loss = g.choice ? 8 : 2;
      const arrived = 6 * part(t, 0, 0.34);
      const left = loss * part(t, 0.34, 0.68);
      const pairs = Math.min(6, loss) * part(t, 0.68, 0.98);
      const column = i => 264 + 40 * i;
      const partAt = (x, y, c) => {
        g.path([[x-11,y-5],[x-6,y-9],[x+6,y-9],[x+11,y-5],[x+11,y+5],[x+6,y+9],[x-6,y+9],[x-11,y+5]], null, 0, c, true);
        g.circle(x, y, 4, C.night);
      };
      for (const i of [0,1]) {
        const x = 35 + i * 390, c = i ? C.sun : C.ice;
        const qty = i ? 40 - Math.floor(left) : 60 + Math.floor(arrived);
        const rate = i ? (g.choice ? "−%20" : "−%5") : "+%10";
        ink(g, x, 34, (i + 1) + ". atölye   " + rate, 23, c, "left");
        ink(g, x + 340, 34, qty + " parça", 23, C.white, "right");
        g.path([[x,221],[x,73],[x+85,47],[x+85,73],[x+170,47],[x+170,73],[x+255,47],[x+255,73],[x+340,47],[x+340,221]], C.grid, 2, "#1d3744", true);
        for (let j = 0; j < (i ? 40 : 60); j++) {
          const slot = 39 - j;
          const removed = i && slot < left;
          const X = x + 26 + 32 * (j % 10), Y = 204 - 22 * Math.floor(j / 10);
          if (removed) {
            g.circle(X, Y, 7, null, C.red, 2);
            const q = ease(part(left, slot, slot + 1));
            if (q < 1) partAt(L(X,column(slot),q), L(Y,311,q), C.red);
          } else partAt(X, Y, c);
        }
      }
      ink(g, 45, 276, "Eklenen", 22, C.ice, "left");
      ink(g, 45, 320, "Eksilen", 22, C.red, "left");
      for (let j = 0; j < Math.max(6,loss); j++) {
        const x = column(j);
        const pair = part(pairs, j, j + 1);
        for (const i of [0,1]) {
          if (j >= (i ? loss : 6)) continue;
          const y = 268 + 43 * i, visible = j < Math.floor(i ? left : arrived);
          const c = pair === 1 ? C.grid : i ? C.red : C.ice;
          g.circle(x, y, 15, visible ? c : C.tile, c, 2);
          if (visible) {
            g.line(x-7, y, x+7, y, C.night, 3);
            if (!i) g.line(x, y-7, x, y+7, C.night, 3);
          }
        }
        if (pair > 0) g.line(x, 283, x, 283 + 13 * pair, C.white, 3);
        if (j < arrived) {
          const q = ease(part(arrived, j, j + 1));
          partAt(L(x,61+32*j,q),L(268,243,q),C.ice);
        }
      }
      const total = 100 + Math.floor(arrived) - Math.floor(left);
      ink(g, 680, 271, "Toplam", 21, C.dim);
      ink(g, 680, 318, total, 42, C.white);
      g.line(36, 343, 764, 343, C.grid, 1.5);
      ink(g, 400, 381, t < 0.34 ? "60 parçanın onda biri" : t < 0.68 ? "Kayıp 40 parça üzerinden hesaplanır" :
        "100 + 6 − " + loss + " = " + total + " parça", 25, t < 0.68 ? C.white : total > 100 ? C.ice : C.red);
    },
    {
      label: "İkinci atölyedeki üretim kaybı",
      options: ["%5", "%20"],
      results: [
        "Altı artıdan ikisi birer eksiyle eşleşti. Dört ek parça kaldı. Yeni toplam 66 + 38 = 104, büyüme %4.",
        "Altı artının hepsi birer eksiyle eşleşti. İki eksik kaldı. Yeni toplam 66 + 32 = 98, küçülme %2.",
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
    "İşgücüne katılan on kişi nereye gidiyor?",
    "Yüz kişi arasında önce çalışanları ve iş arayanları bul. Gri gruptan çıkan on kişi aynı işgücüne iki farklı yoldan katılabilir. Renk değiştirirken hangi grubun büyüdüğünü izle.",
    [
      [
        "Paydayı belirle",
        "60 kişi çalışıyor. İş arayan ve çalışmaya hazır 10 kişi daha var. İşsizlik oranını hesaplarken bu iki gruptaki toplam 70 kişiyi paydaya yaz.",
      ],
      [
        "Geçişi izle",
        "İşgücü dışında kalan on kişi sırayla iş aramaya başlıyor. Her katılan hem iş arayanların sayısını hem işgücünü bir artırıyor. Peki çalışanların sayısı değişiyor mu?",
      ],
      [
        "Oranları ayır",
        "İşgücüne katılım 80 / 100 = %80. İşsizlik 20 / 80 = %25. Çalışanların tüm nüfus içindeki payı olan istihdam oranı ise hâlâ %60.",
      ],
    ],
    (g, t) => {
      const progress = part(t, 0.04, 0.94) * 10, n = Math.floor(progress);
      const workers = 60 + (g.choice ? n : 0), seeking = 70 + n - workers;
      const grey = "#97a7b3", active = g.choice ? C.ice : C.sun;
      const seat = (col, i) => {
        const x = [53, 386, 616][col], row = [10, 5, 6][col];
        return [x + 26 * (i % row), 96 + 27 * Math.floor(i / row)];
      };
      [[60, C.ice], [10, C.sun], [30, grey]].forEach(([size, color], group) => {
        for (let i = 0; i < size; i++) {
          if (group === 2 && i >= 20) continue;
          person(g, ...seat(group, i), color, 0.74);
        }
      });
      const target = g.choice ? 0 : 1;
      for (let i = 0; i < 10; i++) {
        const u = ease(part(progress, i, i + 1));
        const [x, y] = seat(2, 20 + i);
        const [X, Y] = seat(target, (g.choice ? 60 : 10) + i);
        if (u === 0) person(g, x, y, grey, 0.74);
        else if (u === 1) person(g, X, Y, active, 0.74);
        else {
          g.circle(X, Y - 2, 12, null, active, 2);
          const xx = L(x, X, u), yy = L(y, Y, u) + (g.choice ? 54 : 73) * Math.sin(Math.PI * u);
          g.circle(xx, yy - 3, 15, C.night, active, 2);
          person(g, xx, yy, active, 0.85);
        }
      }
      ink(g, 170, 48, "Çalışan  " + workers, 22, C.ice);
      ink(g, 438, 48, "İş arayan  " + seeking, 22, C.sun);
      ink(g, 665, 48, "İşgücü dışında  " + (30 - n), 19, C.dim);
      g.line(41, 312, 505, 312, C.sky, 3);
      for (const x of [41, 505]) g.line(x, 304, x, 312, C.sky, 3);
      ink(g, 273, 338, "İşgücü  " + (70 + n) + "    ·    Katılım  %" + (70 + n), 19, C.sky);
      const relation = (1000 * seeking) % (70 + n) ? " ≈ %" : " = %";
      note(g, "İstihdam  %" + workers, "İşsizlik  " + seeking + " / " + (70 + n) + relation + F(100 * seeking / (70 + n), 1));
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
    "Aynı depo, iki ayrı sıra",
    "A ve B kütüphaneleri ortak bir depo kuracak. Her kitap sırtı 10 birim maliyeti temsil ediyor. İkinci gelen, rafın ne kadarını dolduracak?",
    [
      ["İlk gelen kim?", "Üst rafta A tek başına 60 birimlik, alt rafta B tek başına 40 birimlik yer kaplıyor. İki rafta da aynı toplamı tamamlayacaksın."],
      ["Boşluğu tamamla", "A’yı bu kez ikinci sıraya al. Alttaki boşluk için kaç turkuaz kitap daha gerekiyor? A’nın iki satırda kapladığı yerleri karşılaştır."],
      ["İki sırayı eşitle", "Rafları aynı hizada göstermek için A’nın kitaplarını sola topla. İki ayraç ortada buluştuğunda A’nın ortalama payını okuyabilirsin."],
    ],
    (g, t) => {
      g.rect(0, 0, 800, 400, C.night);
      const cost = g.choice ? 100 : 80;
      const n = cost / 10, mid = (6 + n - 4) / 2;
      const start = 163, dx = 48, end = start + n * dx;
      const bookAt = j => start + dx * j;
      const sort = ease(part(t, 0.58, 0.77));
      const meet = ease(part(t, 0.77, 1));
      ink(g, 36, 38, "Ortak depo   " + cost + " birim", 25, C.white, "left");
      ink(g, 763, 38, "Bir kitap   ·   10 birim", 21, C.dim, "right");
      for (let j = 0; j < 2; j++) {
        const y = 110 + j * 134;
        ink(g, 84, y + 7, j ? "B → A" : "A → B", 25);
        g.rect(start-5, y-44, n*dx+10, 92, "#0a1922", C.grid);
        g.rect(start-11, y+46, n*dx+22, 7, "#9d775b");
        for (let k = 0; k < n; k++) {
          const first = k < (j ? 4 : 6);
          const a = j ? !first : first;
          const time = first ? part(t, 0, 0.27) : part(t, 0.28, 0.58);
          const split = j ? 4 : 6;
          const index = first ? k : k - split;
          const f = part(time * (first ? split : n - split), index, index + 1);
          const c = a ? C.ice : C.sun;
          if (f === 0) continue;
          const x = bookAt(j ? k + sort * (a ? -4 : n - 4) : k);
          const lane = j ? Math.min(1, sort * 12, (1 - sort) * 12) : 0;
          const h = f * (81 - lane * 43);
          const yy = y + 43 - (a ? 43 * lane : 0);
          g.rect(x+2, yy-h, dx-4, h, c, C.night, 2);
          if (f > 0.72) {
            if (h > 55) for (const v of [8, h-8]) g.line(x+8, yy-v, x+40, yy-v, C.night, 2);
            ink(g, x+24, yy-h/2+8, a ? "A" : "B", 23, C.night);
          }
        }
        ink(g, 716, y+8, (j ? "B  40" : "A  60"), 22, j ? C.sun : C.ice);
        if (t >= 0.58) ink(g, 716, y+39, j ? "A  " + (cost-40) : "B  " + (cost-60), 22, j ? C.ice : C.sun);
      }
      if (t >= 0.77) {
        for (const j of [0,1]) {
          const x = bookAt(j ? n - 4 : 6);
          const y = j ? 200 : 163;
          g.line(x, y, L(x, bookAt(mid), meet), L(y, 181, meet), C.white, 3);
          token(g, L(x, bookAt(mid), meet), L(y, 181, meet), j ? C.ice : C.white, 7);
        }
      }
      if (t < 0.77) ink(g, 400, 363, t < 0.28 ? "İlk sıradaki kütüphane" : t < 0.58 ? "İkinci gelen kalan maliyeti ekler" : "Turkuaz kitapları solda hizala", 23);
      else {
        const x = bookAt(mid);
        g.rect(start, 325, x-start, 50, C.ice);
        g.rect(x, 325, end-x, 50, C.sun);
        ink(g, 83, 358, "Pay", 22);
        ink(g, (start+x)/2, 358, "A   " + mid*10, 24, C.night);
        ink(g, (x+end)/2, 358, "B   " + (cost-mid*10), 24, C.night);
        g.line(x, 325, x, 375, C.white, 3);
      }
    },
    {
      label: "İki üye için ortak depo maliyeti",
      options: ["80 birim", "100 birim"],
      results: [
        "A’nın iki ek maliyeti 60 ile 40. Ortalamaları 50. B’nin 20 ve 40 biriminin ortalaması 30. Her kütüphane 10 birim tasarruf etti.",
        "A hangi sırada gelirse gelsin 60, B ise 40 birim ekliyor. Toplam 100 olunca ayrı depolara göre tasarruf kalmıyor.",
      ],
    },
  );
  add(
    "piyasa-yogunlasmasi",
    "Satış yer değiştirince alan neden büyür?",
    "Dört yayınevinin her biri 100 kitaptan 25’ini satmıştı. B’nin kaybettiği satışları A kazanıyor. Üstteki şeritten payları, alttaki karelerden endekse katkılarını oku.",
    [
      [
        "İlk kareleri ölç",
        "A ve B’nin başlangıçtaki karelerinin kenarı 25 birim. Kesikli çizgiler bu sınırları koruyor. B’den çıkan her satış, A’nın payını bir yüzde puan artırıyor.",
      ],
      [
        "İki kenarı izle",
        "B’nin payı %15’e inerken A’nın payı %35’e çıkıyor. A’nın eklediği turkuaz alanla B’nin kaybettiği taralı alanı karşılaştır.",
      ],
      [
        "Alanları topla",
        "C ve D’nin toplam katkısı hep 1.250 puan. Aktarım tamamlanınca A’nın kazancından B’nin kaybını çıkar. Kalan farkı başlangıçtaki 2.500’e ekle.",
      ],
    ],
    (g, t) => {
      const target = g.choice ? 20 : 10, clock = target * part(t, 0.02, 0.92);
      const x = Math.floor(clock), u = clock - x, a = 25 + x, b = 25 - x;
      const gain = a * a - 625, loss = 625 - b * b, scale = 4.4;
      const paint = [C.ice, C.sun, C.sky, C.dim];
      for (let i = 0; i < 100; i++) {
        const j = i < a ? 0 : i < 50 ? 1 : i < 75 ? 2 : 3;
        if (i !== a || x === target) g.rect(41 + i * 7.2, 55, 5.6, 19, paint[j]);
      }
      if (x < target) {
        // Devredilen satış, B'nin ilk yerinden A'nın yeni sağ ucuna geçer.
        g.rect(41 + a * 7.2, 55 - 30 * Math.sin(Math.PI * u), 5.6, 19, u < 0.5 ? C.sun : C.ice);
      }
      ink(g, 41, 32, "B’den A’ya  " + x + " puan", 21, C.white, "left");
      ink(g, 490, 32, "C  %25", 20, C.sky);
      ink(g, 670, 32, "D  %25", 20, C.dim);
      [43, 303].forEach((left, i) => {
        const s = (i ? b : a) * scale, init = 25 * scale;
        g.rect(left, 297 - init, init, init, C.tile);
        if (i) {
          for (let j = 0; j < 11; j++) g.line(left, 297 - j * 10, left + init - j * 10, 297 - init, C.sun, 2);
          for (let j = 1; j < 11; j++) g.line(left + j * 10, 297, left + init, 297 - init + j * 10, C.sun, 2);
        }
        g.rect(left, 297 - s, s, s, i ? "#805d32" : "#26877e", paint[i], 2.5);
        if (!i) g.rect(left, 297 - init, init, init, "#24515b");
        g.ctx.save();
        g.ctx.setLineDash([6, 5]);
        g.rect(left, 297 - init, init, init, null, C.white, 2);
        g.ctx.restore();
        const delta = x === 0 ? "0" : i ? "−" + loss : "+" + F(gain);
        ink(g, left, 330, (i ? "B  %" + b : "A  %" + a) + "    " + delta, 22, paint[i], "left");
      });
      ink(g, 628, 129, "Karelerin toplamı", 21, C.dim);
      ink(g, 628, 181, "2.500", 24);
      ink(g, 628, 218, "+ " + F(gain) + " − " + loss, 23);
      g.line(529, 237, 727, 237, C.grid, 2);
      ink(g, 628, 278, F(2500 + gain - loss), 32, C.sun);
      ink(g, 400, 376, "Toplam pay  %100      ·      HHI artışı  " + (gain - loss) + " puan", 22);
    },
    {
      label: "B’den A’ya geçen pazar payı",
      options: ["10 yüzde puan", "20 yüzde puan"],
      results: [
        "B’den A’ya 10 yüzde puan geçince A’nın katkısı 600 artar, B’ninki 400 azalır. HHI 200 puan artarak 2.700’e çıkar.",
        "B’den A’ya 20 yüzde puan geçince A’nın katkısı 1.400 artar, B’ninki 600 azalır. HHI 800 puan artarak 3.300’e çıkar.",
      ],
      captions: [
        null,
        [
          null,
          "A’nın payı %45’e çıkarken B’ninki %5’e iniyor. Aktarım iki katına çıktığında alan farkının kaç katına çıkacağını tahmin et.",
          "A’nın alanındaki artışı ve B’nin kaybını ayrı ayrı oku. İki alanın farkını 10 puan aktardığın denemeyle karşılaştır.",
        ],
      ],
    },
  );
  window.AcelyaScenes.register(book);
})();
