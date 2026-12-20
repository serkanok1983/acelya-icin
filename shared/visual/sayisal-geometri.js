// Cebir ve geometride değişmezleri izleyen çizimler.
(() => {
  const { C, U, part, ease, clamp, L, F, ink, dash, arrow, tile, node, token, pathFn, note, axis, define } =
    window.AcelyaSayisal;
  const b = {},
    pi = Math.PI;
  define(
    b,
    "altin-oran",
    "Kareyi çıkarınca aynı dikdörtgen kalır mı?",
    "Bir doğramacı dikdörtgen bir levhadan kesebileceği en büyük kareyi çıkarıyor. Geri kalan parçanın biçimini başlangıçla karşılaştır.",
    [
      [
        "Kısa kenarı taşı",
        "Kısa kenar ölçüsünü uzun kenarın üzerine yatır. Bu işaret kareyi dikdörtgenden ayıran yer olacak.",
      ],
      [
        "Kareyi ayır",
        "Kesimin ardından sağdaki küçük dikdörtgeni çeyrek tur çevir. Uzun ve kısa kenarların rolleri değişti.",
      ],
      [
        "Oranı karşılaştır",
        "Altın dikdörtgende başlangıç oranı φ, kalanın oranı da 1/(φ−1) = φ. Uzun kenarı 1,8 seçince eşleşmenin bozulduğunu gör.",
      ],
    ],
    (g, t) => {
      const r = g.choice ? 1.8 : (1 + Math.sqrt(5)) / 2,
        s = 150,
        x = 95,
        y = 111;
      g.rect(x, y, s * r, s, "#285856", C.ice, 2);
      g.rect(x, y, s, s, "#315966", C.sky, 2);
      const p = part(t, 0.17, 0.83);
      g.ctx.save();
      g.ctx.translate(L(x + s + (s * (r - 1)) / 2, 555, p), y + s / 2);
      g.ctx.rotate((p * pi) / 2);
      g.rect((-s * (r - 1)) / 2, -s / 2, s * (r - 1), s, "#987444", C.sun, 3);
      g.ctx.restore();
      ink(g, x + s / 2, y + s / 2 + 5, "1 × 1", 23);
      ink(g, 220, 310, "Başlangıç · " + F(r, 3), 19);
      ink(g, 550, 310, "Kalan · " + F(1 / (r - 1), 3), 19, C.sun);
      note(g, "Her iki oran da uzun kenar / kısa kenar", g.choice ? "Oranlar ayrıldı" : "Oranlar eşleşti");
    },
    {
      label: "Başlangıç oranı",
      options: ["Altın oran", "1,8"],
      results: [
        "Kare çıkarılıp kalan dikdörtgen döndürüldüğünde uzun kenarın kısa kenara oranı yine yaklaşık 1,618’dir. İki dikdörtgen benzerdir.",
        "Kare çıkarıldığında geriye kenarları 1 ve 0,8 olan dikdörtgen kalır. Döndürülmüş parçanın oranı 1,25’tir. Başlangıçtaki 1,8 oranı korunmaz.",
      ],
    },
  );
  define(
    b,
    "aritmetik-ve-sayilar",
    "İki kurdeleye tek bir desen",
    "Aynı damgayı iki kurdele boyunca yan yana basacaksın. Ne boşluk bırakabilirsin ne de son deseni yarıda kesebilirsin. En geniş damgayı bul.",
    [
      [
        "Uçları hizala",
        "Alt kurdeleyi sola kaydırıp iki başlangıcı çakıştır. Üstteki kurdelenin sağında kaç birimlik bir fazlalık kaldı?",
      ],
      [
        "Farkı dene",
        "Üstten aldığın altı birimlik ölçüyü alt kurdeleye götür. İki baskı tam sığıyor mu? İlk baskının sağ kenarıyla ikincinin sol kenarına bak.",
      ],
      [
        "En büyüğünü bul",
        "Üst kurdeleye üç baskı sığdı. Daha geniş bir damga her iki uzunluğu da tam ölçseydi altı birimlik farkı da tam ölçerdi. Bu mümkün mü?",
      ],
    ],
    (g, t) => {
      const n = g.choice ? 15 : 12, width = 18 - n;
      const s = 34, x = 72, right = x + 18 * s, split = x + n * s;
      const align = ease(part(t, 0, 0.17)), transfer = ease(part(t, 0.27, 0.43));
      const w = width * s;
      const ribbons = [[x, 94, 18, part(t, 0.65, 0.95)], [L(right - n * s, x, align), 235, n, part(t, 0.43, 0.65)]];
      const start = split + w / 2;
      ink(g, 400, 37, align < 1 ? "Sol uçları eşleştir" : "18 − " + n + " = " + width + " birim", 24);
      if (align === 1) {
        dash(g, split, 68, split, 313, C.sun);
        g.line(split, 69, right, 69, C.sun, 3);
        for (const u of [split, right]) g.line(u, 61, u, 77, C.sun, 3);
      }
      for (const [left, y, length, fill] of ribbons) {
        const upper = length === 18;
        const color = upper ? C.ice : C.sky;
        const done = fill * (length / width);
        g.rect(left, y, length * s, 62, upper ? "#1a4647" : "#203c58", color, 2);
        for (let j = 1; j < length; j++) {
          const u = left + j * s;
          g.line(u, y, u, y + 8, C.dim, 1.5);
          g.line(u, y + 54, u, y + 62, C.dim, 1.5);
        }
        for (let j = 0; j < done; j++) {
          const f = ease(clamp(done - j)), u = left + j * w;
          g.rect(u + 1, y + 1, (w - 2) * f, 60, "#b77835");
          if (f > 0.98) {
            g.line(u, y, u, y + 62, C.sun, 3);
            g.line(u + w, y, u + w, y + 62, C.sun, 3);
          }
          g.ctx.save();
          g.ctx.globalAlpha = f;
          const cx = u + w / 2;
          g.path([[u + 11, y + 31], [cx, y + 8], [u + w - 11, y + 31], [cx, y + 54]], C.sun, 2, "#774821", true);
          ink(g, cx, y + 38, j + 1, 21, C.white);
          g.ctx.restore();
        }
        ink(g, 727, y + 39, length, 25, color);
      }
      if (align === 1) {
        // Farktan kopyalanan damganın izini, iki şerit dolduğunda da koru.
        g.rect(split + 1, 95, w - 2, 60, t < 0.95 ? "#ffc46d22" : "#ffc46d44", C.sun, 3);
        if (transfer === 1) {
          for (let j = 1; j < n / width; j++) {
            const u = x + j * w;
            dash(g, u, 156, u, 174, C.ice);
            dash(g, u, 216, u, 235, C.ice);
          }
          if (t >= 0.95) {
            for (let j = 0; j < n / width; j++) {
              const a = x + (j + 0.5) * w;
              g.line(a, 160, a, 230, C.ice, 2);
              token(g, a, 195, C.ice, 6);
            }
            ink(g, start, 202, "+1", 25, C.sun);
          }
        }
      }
      if (align === 1 && t < 0.43) {
        const X = L(start, x + w / 2, transfer);
        const Y = L(94, 235, transfer) - 12 * Math.sin(transfer * pi);
        g.rect(X - w / 2, Y, w, 62, "#684122", C.sun, 3);
        ink(g, X, Y + 39, width + " br", 23, C.sun);
      }
      if (transfer === 1) {
        const upper = t >= 0.65;
        const [left, y, size, f] = ribbons[upper ? 0 : 1];
        const u = left + size * s * f;
        g.line(u, y - 7, u, y + 69, C.white, 3);
        if (t < 0.95) {
          const stamped = Math.floor((size / width) * f);
          ink(g, 400, 204, (upper ? "Üst" : "Alt") + " kurdele  ·  " + stamped +
            " tam baskı  ·  " + stamped * width + " birim", 23);
        }
      }
      ink(g, 400, 367, t >= 0.95 ? "18 = " + (18 / width) + " × " + width + "     ·     " +
        n + " = " + (n / width) + " × " + width : "Her iki uçta da desen tam olmalı", 23, C.sun);
    },
    {
      label: "Alt şeridin uzunluğu",
      options: ["12 birim", "15 birim"],
      results: [
        "Altı birimlik damga üstte üç, altta iki tam baskı verdi. İki kurdeleyi de tam ölçen bir damga, aradaki altı birimlik farktan daha geniş olamaz.",
        "Üç birimlik damga üstte altı, altta beş kez sığdı. Alt kurdeleyi uzatınca fark üç birime indi. Bu yüzden kullanabildiğin en geniş damga da daraldı.",
      ],
      captions: [
        null,
        [
          null,
          "Üstteki üç birimlik fazlalığı damga yap. 15 birimlik kurdeleyi beşinci baskının sonunda tam dolduruyor musun?",
          "Üste altı, alta beş desen sığıyor. Alt kurdele daha uzun olduğu hâlde en geniş ortak damga neden küçüldü?",
        ],
      ],
    },
  );
  define(
    b,
    "asal-rsa",
    "Bileşik sayılar elekte nasıl iz bırakır?",
    "Bir asalın diğer katlarını eledikçe altlarına o asalın renginde bir çizgi çek. 25’in etrafındaki halkayı gözden kaçırma.",
    [
      [
        "İkinin yolunu aç",
        "2’yi halkaya al. 4’ten başlayarak diğer çift sayıların altını çiz. Çizgi, sayının kendisinden küçük bir asal bölenini bulduğunu gösterir.",
      ],
      [
        "Üç ve beşle sürdür",
        "3’ün katlarına 9’dan, 5’in katlarına 25’ten başla. Örneğin 5 × 4’ü yeniden işaretlemen gerekmez. Onu hangi renk elemişti?",
      ],
      [
        "Kalanları oku",
        "Bileşik bir sayının en küçük asal böleni karekökünü aşamaz. √30, 5 ile 6 arasında kalır. Bu yüzden 2, 3 ve 5 ile taramak yeterlidir.",
      ],
    ],
    (g, t) => {
      const primes = g.choice ? [2, 3] : [2, 3, 5],
        colors = [C.ice, C.sun, C.sky],
        threshold = t * primes.length;
      for (let n = 2; n <= 30; n++) {
        const x = 70 + ((n - 2) % 10) * 68,
          y = 90 + Math.floor((n - 2) / 10) * 77;
        if (n === 25) {
          const u = ease(part(t, 0.4, 0.68));
          g.circle(x, y - 7, 25 + 7 * (1 - u), null, threshold >= 2 && !g.choice ? C.sky : C.red, 2);
          if (u > 0) {
            const start = x + 36;
            g.line(start, 83, start, 83 + 154 * u, C.sky, 2);
            token(g, start, 83 + 154 * u, C.sky, 6);
          }
        }
        let hit = false;
        primes.forEach((p, j) => {
          if (n >= p * p && n % p === 0 && threshold >= j + ((n - p * p) / Math.max(1, 30 - p * p)) * 0.88) {
            g.line(x - 20, y + 14 + j * 5, x + 20, y + 14 + j * 5, colors[j], 3);
            hit = true;
          }
        });
        ink(g, x, y, n, 24, hit ? C.dim : C.white);
        if (primes.includes(n) && threshold >= primes.indexOf(n))
          g.circle(x, y - 7, 23, null, colors[primes.indexOf(n)], 2);
      }
      ink(g, 400, 317, t < 0.7 ? "Hangi asal 25’i eler?" :
        g.choice ? "25 = 5 × 5   ·   5 ile taranmadı" : "25 = 5 × 5   ·   elendi", 23, g.choice ? C.red : C.sky);
      note(g, "Alt çizgi · bir asalın katı", g.choice ? "Son tarama · 3" : "Son tarama · 5");
    },
    {
      label: "Eleğin son adımı",
      options: ["5’in katlarına kadar", "3’ün katlarında dur"],
      results: [
        "2’den 30’a kadar 10 sayının altı çizilmez. Hepsi asaldır.",
        "11 sayının altı çizilmez. Aralarında 5 × 5 = 25 de vardır.",
      ],
      captions: [
        null,
        [
          null,
          "9’dan itibaren üçün katlarını işle. Beşin katlarına geçmeden eleği durdur.",
          "25 hiçbir çizgi almadı. Bir sayının kısaltılmış elekten geçmesi, asallığını kanıtlamaya yetmez.",
        ],
      ],
    },
  );
  define(
    b,
    "birim-cember",
    "Hangi iki açı aynı yüksekliği verir?",
    "Yarıçapı 1 olan çemberin en sağından başla. Aynı büyüklükte iki açıdan biri yukarı, diğeri aşağı açılsın. Hangi koordinatlar eşit kalır?",
    [
      ["İki uç", "Parlak nokta seçtiğin yönde gidiyor. İçi boş halka ters yönde aynı açıyı tarıyor. İkisini birleştiren düşey çizginin yatay ekseni kestiği yere bak."],
      ["Yarı yolda dur", "Yolun yarısında yatay koordinat 0,5. Yönü değiştirince turkuaz çizginin hangi tarafı işaret ettiğine bak. Sarı çizginin yönü de değişiyor mu?"],
      ["Dik açıyı geç", "Dik açıda yatay bileşen sıfır. Son çeyrekteki kesik çizgi aynı yükseklikteki iki konumu birleştiriyor. Hareketin sonunda yatay bileşenlerin işaretlerini karşılaştır."],
    ],
    (g,t) => {
      const ox = 198, oy = 191, r = 139;
      const sign = g.choice ? -1 : 1, angle = t*2*pi/3;
      const x = Math.cos(angle), y = sign*Math.sin(angle);
      const X = ox+x*r, Y = oy-y*r;
      const point = a => [ox + r*Math.cos(a), oy-r*Math.sin(a)];
      g.circle(ox,oy,r,C.night,C.grid,3);
      g.ctx.lineCap = "butt";
      for(let i=0;i<24;i++) {
        const [a,h] = point(i*pi/12);
        g.line(a,h,ox+0.94*(a-ox),oy+0.94*(h-oy),C.grid,2);
      }
      g.line(36,oy,365,oy,C.dim,1.5);
      g.line(ox,30,ox,349,C.dim,1.5);
      g.path([[ox,oy],[X,oy],[X,Y]],null,0,"#316b6977",true);
      // Seçilen yönün izini, ters yöndeki noktanın yolundan ayır.
      pathFn(g,point,0,-angle*sign,C.sky,2,64);
      pathFn(g,point,0,angle*sign,C.ice,4,64);
      if (t > 0.75) {
        dash(g,X,Y,2*ox-X,Y,C.white);
        g.circle(2*ox-X,Y,6,C.night,C.ice,2);
      }
      dash(g,X,Y,X,2*oy-Y,C.sky);
      g.line(ox,oy,X,2*oy-Y,C.grid,2);
      g.line(ox,oy,X,oy,C.sun,6);
      g.line(X,oy,X,Y,C.ice,5);
      arrow(g,ox,oy,X,Y,C.white,3);
      g.circle(X,2*oy-Y,8,C.night,C.sky,3);
      token(g,X,Y,C.white,8);
      ink(g,196,382,"θ = " + F(sign*t*120,1) + "°",25);
      const right = 747, left = 427, width = right - left;
      for (const [cy,v,fn,col,title] of [[114,x,Math.cos,C.sun,"cos θ"],[278,y,a=>sign*Math.sin(a),C.ice,"sin θ"]]) {
        ink(g,left,cy-67,title+" = "+F(v,3),24,col,"left");
        g.line(left,cy,right,cy,C.grid,2);
        for (let k=0;k<=4;k++) g.line(left+k*width/4,cy-51,left+k*width/4,cy+51,C.grid,1);
        pathFn(g,u=>[left+width*u,cy-48*fn(u*2*pi/3)],0,t,col,4,60);
        if (col === C.ice && t > 0.75) {
          // sin(θ) = sin(π − θ). İki ölçü eş zamanlı okunabilir.
          const previous = left + (1.5 - t)*width;
          dash(g,previous,cy-v*48,left+t*width,cy-v*48,C.white);
          g.circle(previous,cy-v*48,6,C.night,C.ice,2);
        }
        token(g,left+t*width,cy-v*48,col,7);
      }
      for (let k=0;k<=4;k++) ink(g,left+k*width/4,375,F(sign*k*30)+"°",18,C.dim);
    },
    {
      label: "Dönme yönü",
      options: ["Saat yönünün tersi", "Saat yönü"],
      captions: [null, [null, null, "−90°’de nokta en altta. Geriye kalan yolda çizilen yatay kesik çizgi iki noktayı birleştiriyor. −120° ile −60° arasında hangi bileşen aynı kaldı?"]],
      results: [
        "90°’de nokta tam tepede. 120°’ye geldiğinde yatay koordinat −0,5, düşey koordinat yaklaşık 0,866. İlk 60°’deki yüksekliğe yeniden ulaştı.",
        "−90°’de nokta en altta. −120°’de yatay koordinat −0,5, düşey koordinat yaklaşık −0,866. Ters yöndeki noktaya göre yalnız düşey işaret değişti.",
      ],
    },
  );
  define(
    b,
    "cebirin-temelleri",
    "Bir kese kaç pul eder?",
    "Kefedeki keselerin hepsi eşit ağırlıkta. Her pul da bir birim. Keseleri açmadan bir kesenin ağırlığını nasıl bulursun?",
    [
      [
        "Yükleri oku",
        "Bir kefede iki kese ve üç pul, ötekinde bir kese ve sekiz pul var. Dengeyi koruyarak iki kefeden de ne alabilirsin?",
      ],
      [
        "Birer kese al",
        "Çizgili iki keseyi birlikte kaldır. Bir kesenin kaç pul ettiğini henüz bilmeden de iki kefeden aynı ağırlığı kaldırabildin.",
      ],
      [
        "Üçer pul çıkar",
        "Birbirine karşılık gelen pulları çift çift kaldır. Bir kese beş pulu dengeliyor. Baştaki eşitlikte her keseye beş pul desen her kefede kaç pul eder?",
      ],
    ],
    (g, t) => {
      const count = g.choice ? 6 : 8, answer = count - 3;
      const lift = ease(part(t, 0.21, 0.42)), settle = ease(part(t, 0.42, 0.54));
      const pairs = part(t, 0.55, 0.84) * 3, taken = Math.floor(pairs);
      const left = lift === 1 ? (taken === 3 ? "x" : "x + " + (3 - taken)) : "2x + 3";
      const right = lift === 1 ? count - taken : "x + " + count;
      const verify = part(t, 0.86, 0.99);
      ink(g, 400, 39, left + "  =  " + right, 30, C.white);
      const bag = (x, y, stripes, rise = 0) => {
        g.ctx.save();
        g.ctx.globalAlpha = 1 - part(rise, 0.45, 1);
        y -= 87 * rise;
        g.path([[x - 27, y], [x - 33, y - 16], [x - 31, y - 35], [x - 13, y - 57],
          [x - 21, y - 73], [x, y - 68], [x + 19, y - 73], [x + 13, y - 57],
          [x + 31, y - 35], [x + 33, y - 16], [x + 27, y]], C.sun, 2, "#896137", true);
        g.line(x - 15, y - 55, x + 15, y - 55, C.sun, 5);
        if (stripes) {
          g.line(x - 22, y - 33, x - 22, y - 12, C.sun, 3);
          g.line(x + 22, y - 33, x + 22, y - 12, C.sun, 3);
        }
        ink(g, x, y - 14, "x", 26);
        g.ctx.restore();
      };
      g.path([[400, 255], [360, 310], [440, 310]], C.dim, 2, C.tile, true);
      g.line(345, 313, 455, 313, C.dim, 5);
      g.line(207, 253, 593, 253, C.sky, 9);
      g.circle(400, 253, 12, C.night, C.sun, 4);
      for (const x of [207, 593]) {
        g.path([[x - 147, 220], [x - 108, 241], [x + 108, 241], [x + 147, 220]], C.sky, 2, "#254356", true);
        g.line(x, 242, x, 248, C.sky, 10);
        g.line(x - 148, 219, x + 148, 219, C.white, 4);
      }
      bag(L(115, 207, ease(part(t, 0.79, 0.93))), 213, false);
      bag(192, 213, true, lift);
      bag(492, 213, true, lift);
      for (let j = 0; j < 3; j++) {
        const f = ease(clamp(pairs - j)), y = 199 - 87 * f;
        g.ctx.save();
        g.ctx.globalAlpha = 1 - part(f, 0.45, 1);
        for (const x of [270, L(560, 513, settle)]) {
          const X = x + (2 - j) * 29;
          token(g, X, y, C.ice, 12);
          if (f > 0) g.circle(X, y, 16, null, C.white, 2);
        }
        g.ctx.restore();
      }
      const spread = ease(part(t, 0.84, 0.98));
      for (let j = 0; j < answer; j++) {
        const x = 656 + (j % 3) * 29;
        const y = j < 3 ? 199 : 169;
        token(g, L(x - 33 * settle, 593 + ((j % 3) * (answer === 5 ? 2 : 1) + Math.floor(j / 3) - (answer - 1) / 2) * 37, spread), L(y, 199, spread), C.ice, 12);
      }
      if (lift === 1 && taken < 3) {
        // Terazinin iki yanından aynı anda çıkan pulları birbirine bağla.
        const f = ease(clamp(pairs - taken)), offset = (2 - taken) * 29;
        const cx = 270 + offset, cy = 199 - 87 * f, rx = L(560, 513, settle) + offset;
        if (f < 0.88) {
          dash(g, cx, cy - 19, cx, cy - 35, C.ice);
          dash(g, cx, cy - 35, rx, cy - 35, C.ice);
          dash(g, rx, cy - 35, rx, cy - 19, C.ice);
        }
        ink(g, 400, 77, "Kaldırılan çift sayısı   " + taken + " / 3", 22, C.ice);
      }
      if (verify) {
        g.rect(119, 336, 562 * verify, 44, "#244b50");
        ink(g, 400, 366, "2 × " + answer + " + 3 = " + answer + " + " + count + " = " + (answer + count), 24);
        const unit = 14, span = unit * (answer + count);
        for (const [x, bags] of [[207, 2], [593, 1]]) {
          for (let j = 0; j < answer + count; j++) {
            const filled = clamp(verify * (answer + count) - j);
            g.rect(x - span / 2 + j * unit, 91, 12, 14 * filled, j < answer * bags ? C.sun : C.ice);
          }
        }
        ink(g, 400, 104, "İlk denge", 22, C.dim);
      } else ink(g, 400, 366, lift < 1 ? "Her iki kefeden birer kese" :
        "Her iki kefeden üçer pul", 22, C.sun);
    },
    {
      label: "Sağ kefedeki pul sayısı",
      options: ["8 pul", "6 pul"],
      results: [
        "Birer kese ve üçer pul kalkınca bir kesenin karşısında beş pul kaldı. İlk dengeyi 2 × 5 + 3 = 5 + 8 eşitliğiyle kontrol edebilirsin. İki taraf da 13.",
        "Aynı adımlarla sağda üç pul kaldı. Bir kese üç pul ediyor. Başta her iki kefenin ağırlığı da dokuz pul kadardı.",
      ],
      captions: [
        null,
        [
          "Bir kefede iki kese ve üç pul, ötekinde bir kese ve altı pul var. Çizgili keselerin ağırlıklarını bilmeden onları kaldırabilir misin?",
          null,
          "Üçer pul alınca bir kese üç pulu dengeliyor. Önceki denemeyle kıyasla. Sağdaki iki pul eksilince kesenin kaç pul hafiflemesi gerekti?",
        ],
      ],
    },
  );
  define(
    b,
    "geometrinin-temelleri",
    "Aynı parçalar, kaç sıra kare?",
    "Paralelkenarın sol ucunu kesip sağdaki boşluğa kaydır. Kenar boyunca giden bir karıncayla dümdüz aşağı inen bir damlanın aldığı yolu karşılaştır.",
    [
      [
        "Dik yolu bul",
        "İki işaret aynı köşeden çıkıyor. Damla tabana dik iniyor, karınca eğik kenarda yürüyor. Hangi yol iki paralel kenar arasındaki uzaklığı ölçüyor?",
      ],
      [
        "Üçgeni taşı",
        "Dik çizgi boyunca kes. Üçgeni çevirmeden, taban boyunca altı birim sağa kaydır. Üçgenin eğik kenarı nereye oturuyor?",
      ],
      [
        "Sıraları say",
        "Dikdörtgenin içinde bir sırada altı, yukarıdan aşağıya üç sıra birim kare var. Alanı bulmak için karıncanın yolunu ölçmen gerekti mi?",
      ],
    ],
    (g, t) => {
      const x = 110, y = 276, s = 66, d = 2 * s, w = 6 * s, n = g.choice ? 2 : 3, h = n * s;
      const top = y - h, u = x + d, v = x + w;
      const drop = ease(part(t, 0, 0.29)), move = ease(part(t, 0.34, 0.67));
      const reveal = part(t, 0.68, 0.98);
      const triangle = X => [[X, y], [X + d, top], [X + d, y]];
      ink(g, 400, 38, move === 0 ? "Eğik kenar mı, dik uzaklık mı?" :
        move < 1 ? "Döndürmeden sağa kaydır" : "Bir sırada altı kare", 24);
      g.line(48, top, 750, top, C.grid, 1.5);
      g.line(48, y, 750, y, C.grid, 1.5);
      g.path([[u, top], [v + d, top], [v, y], [u, y]], C.ice, 3, "#245658", true);
      g.path(triangle(v), C.grid, 2, "#142d39", true);
      if (move > 0) {
        dash(g, x, y, u, top, C.grid);
        dash(g, x, y, u, y, C.grid);
      }
      const pieceX = x + move * w, lift = Math.sin(move * pi);
      if (lift > 0.01) g.path(triangle(pieceX + 6), null, 0, "#06131a8c", true);
      const piece = triangle(pieceX).map(([a, b]) => [a, b - 25 * lift]);
      g.path(piece, C.sun, 3, "#8d5b36", true);
      if (t < 0.34) {
        const ax = u - d * drop, ay = top + h * drop;
        g.line(u, top, u, ay, C.sky, 4);
        g.line(u, top, ax, ay, C.sun, 4);
        g.ctx.save();
        g.ctx.translate(ax, ay);
        g.ctx.rotate(Math.atan2(h, -d));
        for (const j of [-1, 0, 1]) {
          g.line(5 * j, 0, 8 * j, 9, C.white, 2);
          g.line(5 * j, 0, 8 * j, -9, C.white, 2);
          g.circle(8 * j, 0, j < 0 ? 6 : 5, C.white, C.night, 1.5);
        }
        g.ctx.restore();
        g.path([[u, ay - 14], [u + 7, ay], [u - 7, ay]], null, 0, C.sky, true);
        token(g, u, ay + 1, C.sky, 7);
      }
      if (drop === 1) {
        g.path([[u, y - 17], [u + 17, y - 17], [u + 17, y]], C.white, 2);
        dash(g, u, y, u, top, C.white);
      }
      const right = v + d + 26;
      g.line(right, top, right, y, C.sky, 3);
      for (let j = 0; j <= n; j++) g.line(right - 6, y - s * j, right + 6, y - s * j, C.sky, 3);
      ink(g, right + 32, y - h / 2 + 8, n, 25, C.sky);
      if (move === 1) {
        for (let j = 0; j < n * 6; j++) {
          const X = u + (j % 6) * s, Y = top + Math.floor(j / 6) * s;
          const filled = ease(clamp(reveal * (n * 6 + 1) - j));
          g.rect(X, Y, s, s, null, "#e8f3e48c", 1.5);
          if (filled) {
            const row = Math.floor(j / 6);
            g.rect(X + 2, Y + 2, (s - 4) * filled, s - 4, row % 2 ? "#142d3980" : "#a7ecff20");
            g.circle(X + s / 2, Y + s / 2, 5 * filled, C.white);
          }
        }
      }
      if (move === 1) {
        // Her tamamlanan sırayı, o ana dek sayılan bütün karelerle ilişkilendir.
        for (let row = 1; row <= n; row++) {
          const f = ease(clamp(reveal * (n * 6 + 1) - row * 6));
          if (!f) continue;
          const r = top + (row - .5) * s;
          g.line(u - 13, r, u - 69 * f, r, C.ice, 2);
          ink(g, u - 83, r + 8, row + " × 6 = " + row * 6, 21, C.ice, "right");
        }
      }
      const start = x + d * move;
      g.line(start, y + 21, start + w, y + 21, C.dim, 2);
      for (let j = 0; j <= 6; j++) g.line(start + j * s, y + 16, start + j * s, y + 27, C.dim, 2);
      ink(g, start + w / 2, y + 55, "6 birim", 23);
      ink(g, 400, 376, reveal === 1 ? "6 × " + n + " = " + (6 * n) + " birimkare" :
        move === 0 ? "Aynı yükseklikten iki farklı yol" :
        move < 1 ? "Kayma   " + F(6 * move, 1) + " birim" : "Kaç sıra var?", 22, C.sun);
    },
    {
      label: "Tabana dik yükseklik",
      options: ["3 birim", "2 birim"],
      results: [
        "Dik uzaklık 3 birim. Taşınan üçgen, sağdaki boşluğu tam dolduruyor. Üç sıranın her birinde altı kare saydık. Alan 18 birimkare.",
        "Dik uzaklık 2 birime indi. Altı karelik iki sıra toplam 12 birimkare ediyor. İki düzen arasında bir sıra, yani 6 birimkare fark var.",
      ],
      captions: [
        null,
        [
          null,
          "Kestiğin üçgenin iki dik kenarı da 2 birim. Onu altı birim sağa taşı. Parçanın dik köşesi hangi boşluğu dolduruyor?",
          "İki sırada altışar kare var. Diğer düzenle karşılaştır. Tabandaki karelerin sayısı mı değişti, sıra sayısı mı?",
        ],
      ],
    },
  );
  define(
    b,
    "grup-teorisi",
    "İki hamle, iki sıra, tek sonuç mu?",
    "Sol üst köşeye 1 yaz. Kareyi saat yönünün tersine döndür. Kesikli köşegeni aynan olarak kullan. Sağdaki karede bu iki hareketin sırasını tersine çevir.",
    [
      [
        "İlk hamle",
        "Solda 1 numaralı köşe çeyrek tur dönüyor. Sağda aynı işaret ayna ekseninde kaldığı için yansıma onu yerinden oynatmıyor.",
      ],
      [
        "Sırayı değiştir",
        "Ayna masaya sabit. Soldaki kartı bu eksene göre yansıt, sağdakini döndür. Bir an üst üste görünen köşeler yansıma bitince ayrılacak.",
      ],
      [
        "İşaretleri oku",
        "Birinci köşe soldaki karede sağ üste, öbüründe sol alta geldi. Sıranın sonucu değiştirdiğini göstermek için tek bir köşedeki bu fark yeterli.",
      ],
    ],
    (g, t) => {
      const turn = g.choice ? pi : pi / 2;
      const first = ease(part(t, 0.02, 0.32)), second = ease(part(t, 0.36, 0.69));
      const corners = [[-76, -76], [-76, 76], [76, 76], [76, -76]];
      const colors = [C.sun, C.ice, C.red, C.sky];
      const middle = 168;
      for (const [j, cx] of [214, 586].entries()) {
        const r = j ? second : first, m = j ? first : second;
        const rotate = ([a, b], p) => {
          const u = turn * p;
          return [a * Math.cos(u) + b * Math.sin(u), b * Math.cos(u) - a * Math.sin(u)];
        };
        const reflect = ([a, b], p) => {
          const k = (1 - Math.cos(pi * p)) / 2;
          return [L(a, b, k), L(b, a, k)];
        };
        const project = (pt, angle, fold) => {
          const [x, y] = j ? rotate(reflect(pt, fold), angle) : reflect(rotate(pt, angle), fold);
          return [cx + x, middle + y];
        };
        const pts = corners.map(v => project(v, r, m));
        const phase = first < 1 ? 0 : second < 1 ? 1 : 2;
        const action = g.choice ? "180°" : "90°";
        ink(g, cx, 31, j ? "Yansıt → " + action + " döndür" : action + " döndür → yansıt", 22);
        g.rect(cx - 76, middle - 76, 152, 152, null, C.grid, 1.5);
        g.path(pts, C.white, 2, "#264251", true);
        for (let k = 0; k < 4; k++) {
          g.path([pts[k], pts[(k + 1) % 4], [cx, middle]], C.grid, 1.2, colors[k] + "38", true);
        }
        dash(g, cx - 114, middle - 114, cx + 114, middle + 114, C.white);
        if (r > 0) pathFn(g, u => project(corners[0], u, 0), 0, r, C.sun, 3, 42);
        if (!j && m > 0) g.line(...project(corners[0], r, 0), ...pts[0], C.sun, 3);
        for (const k of [3, 2, 1, 0]) {
          const [x, y] = pts[k];
          // Aynanın kenardan göründüğü anda izdüşen iki etiket birbiriyle yarışmasın.
          if (k > 0 && pts.some(([u, v], i) => i < k && Math.hypot(x - u, y - v) < 41)) continue;
          g.circle(x, y, k ? 16 : 19, colors[k], C.night, 2);
          ink(g, x, y + 7, k + 1, 21, C.night);
        }
        const final = g.choice ? "sağ altta" : j ? "sol altta" : "sağ üstte";
        const after = j ? "sol üstte" : g.choice ? "sağ altta" : "sol altta";
        const place = phase === 2 ? final : first === 1 && second === 0 ? after : "";
        if (phase < 2) ink(g, cx, 325, place ? "1  " + place :
          ((phase === j) ? "Dönüş" : "Yansıma"), 21, C.sun);
        else {
          const order = pts.map(([x, y], i) => ({ k: (y < middle ? 0 : 2) + (x < cx ? 0 : 1), i }));
          order.sort((a, b) => a.k - b.k).forEach(({ i }, idx) => {
            const u = cx - 78 + 52 * idx;
            const show = part(t, 0.69 + idx * 0.06, 0.76 + idx * 0.06);
            g.circle(u, 314, 17, show === 1 ? colors[i] : C.tile, colors[i], 2);
            if (show === 1) ink(g, u, 321, i + 1, 20, C.night);
          });
        }
      }
      ink(g, 400, 375, second < 1 ? "Kesikli çizgi iki kartın da sabit aynası" :
        t < 0.95 ? "Üst sırayı, sonra alt sırayı soldan sağa oku" :
        g.choice ? "Dört konum da aynı" : "1 numara farklı köşelerde", 21, C.dim);
    },
    {
      label: "Aynaya eşlik eden dönüş",
      options: ["Çeyrek tur", "Yarım tur"],
      results: [
        "Çeyrek turdan sonra yansıtınca 1 sağ üstte. Önce yansıtırsan son konumu sol alt. İşlemlerin sırası sonucu değiştirdi.",
        "Yarım turda 1 iki sırada da sağ altta. Kalan üç köşe de eşleşti. Yarım tur ile bu yansımayı istediğin sırada yapabilirsin.",
      ],
      captions: [
        null,
        [
          "Yarım dönüş, 1 numarayı ayna ekseninin öbür ucuna taşıyor. Sağdaki kartta yansıma yapıldığında 1 neden hiç kıpırdamıyor?",
          "Sol kartı yansıtırken 1’in yine eksende kaldığını gör. Sağ kartı yarım tur döndürünce 1 aynı yere varıyor. Peki diğer köşeler?",
          "Her kartı önce üst sıradan, sonra alt sıradan oku. Sırayla 3, 4, 2 ve 1’i buluyorsan iki işlemin bütün köşelerde aynı sonucu verdiğini kontrol ettin.",
        ],
      ],
    },
  );
  define(
    b,
    "karmasik-sayilar",
    "Aynı çemberde iki yön",
    "Okun ucu 2 + i noktasında. Her çarpımda bir çeyrek tur atacak. Birinci adımın nereye düştüğünü aklında tut, sonra çarpanı değiştir.",
    [
      [
        "İlk izi bul",
        "Başlangıçta iki birim sağa, bir birim yukarı gitmiştin. i ile çarpınca bir birim sola, iki birim yukarı gidersin. Ulaştığın noktayı ilk numaralı halkada bul.",
      ],
      [
        "Karşı noktaya geç",
        "İkinci çarpımda hem yatay hem düşey bileşen ilk değerinin ters işaretlisidir. −2 − i noktasını başlangıca bağlayan doğru neden merkezden geçiyor?",
      ],
      [
        "Dönüşü oku",
        "Dördüncü çarpım oku başa getiriyor. Yaylardaki ok uçlarını sırayla izle. Saat yönünün tersine gittiğini hangi iki işaretten çıkarabilirsin?",
      ],
    ],
    (g, t) => {
      const sign = g.choice ? -1 : 1, cx = 216, cy = 191, r = 126;
      const step = 4 * part(t, 0.02, 0.96), home = Math.atan2(1, 2);
      const point = (j, radius = r) => {
        const a = home + sign * pi / 2 * j;
        return [cx + radius * Math.cos(a), cy - radius * Math.sin(a)];
      };
      const places = g.choice
        ? ["2 + i", "1 − 2i", "−2 − i", "−1 + 2i", "2 + i"]
        : ["2 + i", "−1 + 2i", "−2 − i", "1 − 2i", "2 + i"];
      const color = [C.ice, C.sun, C.sky, C.red];
      arrow(g, 38, cy, 397, cy, C.grid, 2);
      arrow(g, cx, 340, cx, 22, C.grid, 2);
      g.circle(cx, cy, r, null, C.grid, 2);
      dash(g, ...point(0), ...point(2));
      ink(g, 602, 39, g.choice ? "−i ile çarp" : "i ile çarp", 24);
      for (let j = 0; j < 4; j++) {
        const u = part(step, j, j + 1), col = color[j], y = 134 + j * 58;
        if (u > 0) {
          pathFn(g, v => point(v), j, j + u, col, 5, 56);
          if (u > 0.53) {
            const [x, Y] = point(j + 0.53);
            const a = home + sign * pi / 2 * (j + 0.53);
            g.ctx.save();
            g.ctx.translate(x, Y);
            g.ctx.rotate(-a - sign * pi / 2);
            g.path([[10, 0], [-9, 10], [-9, -10]], null, 0, col, true);
            g.ctx.restore();
          }
        }
        if (u === 1 || j === 3) {
          const [hx, hy] = point(j + 1, 159);
          node(g, hx, hy, 19, j === 3 && u < 1 ? 0 : j + 1, u === 1 ? col : C.dim);
        }
        node(g, 491, y - 7, 19, j + 1, u ? col : C.grid);
        if (u === 1) ink(g, 630, y, places[j + 1], 25, col);
        else {
          g.line(557, y - 8, 703, y - 8, C.grid, 2);
          if (u) g.line(557, y - 8, 557 + u * 146, y - 8, col, 5);
        }
      }
      ink(g, 602, 80, "Başlangıç   2 + i", 21, C.dim);
      arrow(g, cx, cy, ...point(step), C.white, 4);
      token(g, ...point(step), C.white, 6);
      token(g, cx, cy, C.white, 4);
      note(g, "Okun uzunluğu   √5", g.choice ? "Saat yönünde" : "Saat yönünün tersine");
    },
    {
      label: "Çarpan",
      options: ["i", "−i"],
      results: [
        "İlk durak −1 + 2i, ikinci durak −2 − i. i ile dört kez çarptığında saat yönünün tersine bir tur atarak 2 + i noktasına dönersin.",
        "İlk durak 1 − 2i, ikinci durak −2 − i. −i ile dört kez çarptığında saat yönünde bir tur atarak 2 + i noktasına dönersin.",
      ],
      captions: [
        null,
        [
          "−i ile çarptığında bir birim sağa, iki birim aşağı gidersin. İlk numaralı halka bu kez gerçel eksenin hangi tarafında?",
          "İkinci çarpımda −2 − i noktasındasın. Bu noktada iki yönü ayırt edebilir misin? Birinci ve üçüncü halkaların yerlerini karşılaştır.",
          "Dördüncü çarpımda 2 + i noktasına dönüyorsun. İlk ve son noktalar aynı olsa da yaylardaki oklar saat yönünü gösteriyor.",
        ],
      ],
    },
  );
  define(
    b,
    "konik-kesitler",
    "İpin hangi kolu uzuyor?",
    "İpin uçlarını iki çiviye bağla. Toplam uzunluk 360 mm. Kalemi elipsin tepesinden sağa doğru gezdir. İki kol ne zaman eşit olur?",
    [
      ["Eşit iki kol", "Başlangıçta kalem çivilerin tam ortasının üzerinde. İp iki eş kola ayrılıyor. Kesik çizgili diğer elipsi karşılaştırma için ekledik. Hangi noktada iki elips birbirine değiyor?"],
      ["İpi paylaştır", "Kalemin sol çiviye uzaklığı arttıkça sağ çiviye uzaklığı kısalıyor. Sağdaki iki renk arasında hareket eden çizginin nerede yön değiştirdiğini izle."],
      ["Sağ uca var", "Kalem iki çivinin hizasına döndü. Uzun koldan kısa kolu çıkar. Sonucu çivilerin arasındaki uzaklıkla karşılaştır."],
    ],
    (g,t) => {
      const a=180, c=g.choice ? 52 : 125, h=Math.sqrt(a*a-c*c);
      const k=0.82, ox=218, oy=194;
      const f=u=>[ox+k*a*Math.cos(u),oy-k*h*Math.sin(u)];
      const first=pi/2, angle=first-2.5*pi*t;
      const [x,y]=f(angle);
      const left=a+c*Math.cos(angle), right=360-left;
      const x1=ox-c*k, x2=ox+c*k;
      g.ctx.save();
      g.ctx.beginPath();
      g.ctx.ellipse(ox,oy,k*a,k*h,0,0,U);
      g.ctx.fillStyle="#1b3742";
      g.ctx.fill();
      g.ctx.restore();
      // Aynı ipin diğer çivi düzeninde çizdiği elips de aynı iki uçtan geçer.
      const other = g.choice ? 125 : 52;
      g.ctx.save();
      g.ctx.setLineDash([6,6]);
      pathFn(g,u=>[ox+k*a*Math.cos(u),oy-k*Math.sqrt(a*a-other*other)*Math.sin(u)],0,U,C.sky,2,124);
      g.ctx.restore();
      dash(g,ox-k*a,oy,ox+k*a,oy);
      dash(g,ox,oy-k*h,ox,oy+k*h);
      pathFn(g,f,first,angle,C.white,3,156);
      g.line(x1,oy,x,y,C.sun,4);
      g.line(x2,oy,x,y,C.ice,4);
      token(g,x1,oy,C.sun,8);
      token(g,x2,oy,C.ice,8);
      // Cetvelde iki ip üst üste geldiğinde de kollar ayrı okunur.
      const cut=432+left*0.88;
      ink(g,590,62,"Gergin ip   360 mm",24);
      ink(g,590,122,"Sol kol   "+F(left,1)+" mm",23,C.sun);
      g.rect(432,147,left*0.88,27,C.sun);
      g.rect(cut,147,right*0.88,27,C.ice);
      g.line(cut,139,cut,182,C.white,4);
      for(let j=0;j<=12;j++) g.line(432+j*26.4,174,432+j*26.4,179+(j%3===0?6:0),C.dim,2);
      ink(g,590,221,"Sağ kol   "+F(right,1)+" mm",23,C.ice);
      ink(g,590,270,"Fark   "+F(Math.abs(left-right),1)+" mm",24);
      ink(g,590,331,"Yarı yükseklik",21,C.dim);
      ink(g,590,370,F(h,1)+" mm",26,C.ice);
      ink(g,218,378,"İki çivinin arası   "+2*c+" mm",21,C.sky);
      g.ctx.save();
      g.ctx.translate(x,y);
      g.ctx.rotate(0.45);
      g.rect(-5,-43,10,31,C.sun);
      g.rect(-5,-48,10,6,C.red);
      g.path([[-5,-12],[0,0],[5,-12]],null,0,C.white,true);
      g.ctx.restore();
      g.circle(x,y,4,C.white);
    },
    {
      label: "Merkezden çiviye",
      options: ["125 mm", "52 mm"],
      results: [
        "Sağ uçta kollar 305 ve 55 mm. Fark 250 mm, tam iki çivi arası kadar. Toplam 360 mm kaldı. En üstte kalemin merkezden yüksekliği yaklaşık 129,5 mm.",
        "Sağ uçta kollar 232 ve 128 mm. Fark 104 mm. Aynı 360 mm ip, birbirine yakın çivilerle daha yuvarlak bir elips çizdi. En üstte yükseklik yaklaşık 172,3 mm.",
      ],
    },
  );
  define(
    b,
    "kumeler-bagintilar-ve-fonksiyonlar",
    "İki farklı girdi aynı yere varabilir mi?",
    "Bir kütüphanede üç kitap iki rafa yerleşecek. Her kitabın bir raf adresi olmalı. Okları tek tek çizerek kuralı denetle.",
    [
      [
        "Girdileri say",
        "Kataloğa A, B ya da C kodunu yazıyorsun. Soldaki her kitap kodundan sağdaki raf numaralarına kaç ok gittiğini say.",
      ],
      ["Okları bağla", "A ve B için arama yaptığında ikisi de 1. rafı gösteriyor. Yine de her kod için tek bir yanıt aldın."],
      [
        "Kuralı sına",
        "Şimdi C’nin sayacına bak. Her koddan tam bir ok çıkıyorsa kitap kodundan raf numarasına bir fonksiyon tanımlayabilirsin.",
      ],
    ],
    (g, t) => {
      const left = [
          [236, 91],
          [236, 188],
          [236, 281],
        ],
        right = [
          [554, 123],
          [554, 251],
        ],
        edges = [[0, 0], [1, 0], [2, 1], ...(g.choice ? [[2, 0]] : [])];
      const counts = [0, 0, 0], shelves = [[], []];
      ink(g, 236, 37, "Kitap kodu", 22);
      ink(g, 554, 37, "Raf", 22);
      ink(g, 685, 37, "Kayıtlar", 22);
      edges.forEach(([i, j], n) => {
        const k = ease(part(t, n * 0.21, n * 0.21 + 0.29)),
          [x, y] = left[i],
          [X, Y] = right[j];
        const endX = L(x + 24, X - 25, k), endY = L(y, Y, k);
        const color = n === 3 ? C.red : C.ice;
        arrow(g, x + 24, y, endX, endY, color, n === 3 ? 5 : 3);
        if (k > 0 && k < 1) token(g, endX, endY, color, 8);
        if (k === 1) {
          counts[i]++;
          shelves[j].push(i);
        }
      });
      left.forEach(([x, y], i) => {
        const color = counts[i] > 1 ? C.red : counts[i] ? C.ice : C.dim;
        node(g, x, y, 21, "ABC"[i], color);
        ink(g, 114, y + 7, counts[i] + " adres", 22, color);
      });
      right.forEach(([x, y], i) => {
        node(g, x, y, 23, i + 1, C.sun);
        g.rect(612, y+29, 146, 8, "#b98a67");
        shelves[i].forEach((book, slot) => {
          const u=624+slot*42, h=62+book*7;
          const tone=counts[book]>1 ? C.red : [C.ice,C.sky,C.sun][book];
          g.rect(u,y+29-h,35,h,tone);
          g.rect(u+4,y+20-h,27,2,C.night);
          ink(g,u+17,y+8,"ABC"[book],22,C.night);
        });
      });
      note(
        g,
        "Her girdinin çıkış sayısına bak",
        t < 0.92 ? "" : g.choice ? "C iki rafta kayıtlı" : "Her kitabın tek adresi var",
      );
    },
    {
      label: "Kitap C",
      options: ["Tek raf", "İki ayrı raf"],
      results: [
        "A ve B birinci rafa, C ikinci rafa bağlanır. Her kitabın tek adresi olduğundan bu eşleme bir fonksiyondur.",
        "C’den hem birinci hem ikinci rafa ok gider. Aynı girdinin iki çıktısı olduğu için bu bağıntı bir fonksiyon değildir.",
      ],
    },
  );
  define(
    b,
    "lineer-cebir-ve-ozdegerler",
    "Hangi ok kendi çizgisinde kalır?",
    "Bir çember ve merkezinden çıkan oklar çiz. Düzlemi gerdiğinde her okun ucunun ilk doğrusu üzerinde kalıp kalmadığına bak.",
    [
      ["İlk izi bırak", "İnce çizgiler başlangıçtaki doğruları gösteriyor. Yatay ve düşey okların yanı sıra çapraz oka dikkat et."],
      ["İki bileşeni oku", "Çapraz okun başlangıçta yatayda ve düşeyde birer birimlik bileşeni vardı. Şimdi bu iki uzunluğu sağdaki küçük üçgende karşılaştır."],
      ["Yönü sına", "Son durumda bir ok eski doğrusunda kaldıysa bir özvektör buldun. Bu örnekte ok ters dönmediği için yeni uzunluğunu eskiye bölerek özdeğeri okuyabilirsin."],
    ],
    (g,t) => {
      const sx=1+ease(t), sy=g.choice ? sx : 1;
      const ox=210, oy=193, r=72;
      const ellipse=a=>[ox+r*sx*Math.cos(a), oy-r*sy*Math.sin(a)];
      g.circle(ox,oy,r,null,C.grid,2);
      g.path(Array.from({length:121},(_,j)=>ellipse(j*U/120)),C.sky,3,"#21527445",true);
      g.ctx.lineCap="butt";
      for(let j=0;j<16;j++){
        const a=j*pi/8, dx=Math.cos(a), dy=Math.sin(a);
        const [x,y]=ellipse(a);
        const ref=144/Math.max(Math.abs(dx),Math.abs(dy));
        dash(g,ox,oy,ox+ref*dx,oy-ref*dy);
        const axial=j%4===0;
        const onLine=axial || g.choice || t===0;
        const color=onLine?C.ice:C.sun;
        if(j!==2) arrow(g,ox,oy,x,y,color,axial ? 4 : 1.6);
        g.circle(x,y,4,color);
      }
      const X=ox+r*sx,Y=oy-r*sy;
      arrow(g,ox,oy,X,Y,C.white,4);
      token(g,X,Y,C.white,8);
      g.circle(ox,oy,6,C.night,C.white,2);
      ink(g,210,383,"Birim çemberin görüntüsü",21,C.sky);
      ink(g,580,41,"İlk ok   (1, 1)",24,C.white);
      const x=480+91*sx, y=262-91*sy;
      dash(g,480,262,677,65);
      g.path([[480,262],[x,262],[x,y]],null,0,"#35504f",true);
      g.line(480,262,x,262,C.sun,5);
      g.line(x,262,x,y,C.ice,5);
      arrow(g,480,262,x,y,C.white,3);
      ink(g,(480+x)/2,296,F(sx),23,C.sun);
      ink(g,x+42,(262+y)/2+7,F(sy),23,C.ice);
      ink(g,582,344,"Eğim   "+F(sy/sx,3),23);
      ink(g,582,381,g.choice||t===0?"İlk doğru üzerinde":"İlk doğrunun altında",21,g.choice||t===0?C.ice:C.sun);
    },
    {
      label:"Gerilen eksenler",
      options:["Yalnız yatay","İki eksen birlikte"],
      results:[
        "Çapraz ok (1, 1) iken (2, 1) oldu. Eğim 1’den 0,5’e indi. Yatay doğrultuda özdeğer 2, düşey doğrultuda 1. Çapraz ok kendi doğrusundan ayrıldı.",
        "Çapraz ok (2, 2) oldu ve eğimi 1 kaldı. İki bileşen de iki katına çıktığı için sıfırdan farklı her ok bir özvektör, hepsinin özdeğeri 2.",
      ],
    },
  );
  define(
    b,
    "matris-donusumleri",
    "Kare eğildiğinde alan nereye gider?",
    "Desenli bir camın alt kenarını sabitle. Üst kenarı yana iterken her sıranın ne kadar kaydığına bak. Şekli iki parçaya ayırıp yeniden bir kare kurabilir misin?",
    [
      ["Yüksekliğe bak", "Tabandaki noktalar yerinde duruyor. Üst kenar ilerlerken orta sıranın ne kadar kaydığına bak. İki kenar arasındaki düşey mesafe ne oldu?"],
      ["Kesilecek yeri bul", "Kesikli çizginin dışına taşan üçgeni gözünle ayır. Karşı kenardaki boşluk onu alacak kadar büyük mü?"],
      ["Parçayı taşı", "Sağdaki kopyada taşan parçayı döndürmeden taşıdık. Tam kareyi örten iki üçgenin toplam alanı, soldaki paralelkenarın alanını veriyor."],
    ],
    (g,t) => {
      const dir=g.choice?-1:1, shift=dir*ease(part(t,0,0.62));
      const size=154, bx=dir===1?73:227, top=107, bottom=top+size;
      const xy=(x,y)=>[bx+size*(x+y*shift),bottom-size*y];
      ink(g,224,50,"Kayma   "+F(shift,2),24,C.sun);
      g.rect(bx,top,size,size,null,C.grid,2);
      for(let row=0;row<4;row++)for(let col=0;col<4;col++){
        const x=col/4, y=row/4;
        const pts=[xy(x,y),xy(x+0.25,y),xy(x+0.25,y+0.25),xy(x,y+0.25)];
        g.path(pts,C.night,1.5,(row+col)%2 ? "#2f807b" : "#205057",true);
        g.path([xy(x+0.125,y+0.04),xy(x+0.21,y+0.125),xy(x+0.125,y+0.21),xy(x+0.04,y+0.125)],
          null,0,(row+col)%2?C.ice:C.sky,true);
      }
      const edge=dir>0?1:0, cut=bx+edge*size;
      g.path([[cut,bottom],[cut,top],xy(edge,1)],null,0,"#ffc46d66",true);
      g.line(...xy(0,1),...xy(1,1),C.sun,4);
      g.line(...xy(0,0),...xy(1,0),C.ice,4);
      dash(g,cut,top-12,cut,bottom+11,C.white);
      for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]) token(g,...xy(u,v),C.white,5);
      const cy=bottom-size/2;
      g.line(...xy(0,0.5),...xy(1,0.5),C.white,2);
      g.line(41,top,41,bottom,C.dim,2);
      for (const y of [top,bottom])g.line(34,y,48,y,C.dim,2);
      ink(g,24,cy+7,1,19,C.dim);
      ink(g,224,318,"Orta sıra   "+F(shift/2),21,C.dim);
      ink(g,594,50,"Aynı şeklin kopyası",22,C.white);
      const move=ease(part(t,0.64,1));
      const base=dir>0?440:594;
      const seam=base+edge*size, dx=move*dir*size;
      const slope=shift*size;
      g.rect(base,top,size,size,null,C.grid,2);
      g.path([[base,bottom],[base+size,bottom],[base+size+Math.min(0,slope),top],[base+Math.max(0,slope),top]],C.ice,2,"#285c60",true);
      const lift=18*Math.sin(pi*move);
      g.path([[seam-dx,bottom-lift],[seam-dx,top-lift],[seam+slope-dx,top-lift]],C.sun,2,"#976338ce",true);
      dash(g,seam,top,seam,bottom,C.white);
      ink(g,594,318,t>=0.995?"Kare tamamlandı":"Taban 1   ·   yükseklik 1",21,C.dim);
      ink(g,400,376,"Alan   1 × 1 = 1 birimkare",25);
    },
    {
      label:"Kayma",
      options:["Sağa","Sola"],
      results:[
        "Üst sıra sağa 1, orta sıra 0,5 birim kaydı. Sağdan taşan üçgeni sola taşıyınca kare yeniden doldu. Taban ve yükseklik 1, alan 1 birimkare.",
        "Üst sıra sola 1, orta sıra 0,5 birim kaydı. Bu kez soldan taşan parça sağdaki boşluğa sığdı. Ters yöndeki kayma da alanı korudu.",
      ],
    },
  );
  define(
    b,
    "pisagor",
    "Tek boşluktan iki kareye",
    "Soldaki düzeni sağa kopyaladık. Dört üçgenden hiçbirini kesmeden kaydıracağız. Geriye kalan yerin biçimi değişince alanı da değişir mi?",
    [
      [
        "Ortayı incele",
        "Solda dört hipotenüsün çevrelediği boşluğu bul. Karenin bir köşesine gelen iki dar açı birlikte 90° eder. Bu yüzden aradaki açı da diktir.",
      ],
      [
        "Çapraz kaydır",
        "Sağ alttaki üçgeni izle. Köşeleri komşu üçgenlerin kenarları boyunca ilerliyor. Sol üstteki eşiyle birleşince çerçevesi çizilen dikdörtgenin alanını oku.",
      ],
      [
        "İki kareyi topla",
        "Öteki iki üçgen sağ altta buluştu. Küçük karede 3 × 3, büyük karede 4 × 4 hücre var. Soldaki karenin alanını bu iki sayıyla bulabilir misin?",
      ],
    ],
    (g, t) => {
      const a = g.choice ? 2 : 3, h = 7 - a;
      const s = 38, top = 59, copies = [62, 472];
      const f = ease(part(t, 0.22, 0.51)), q = ease(part(t, 0.53, 0.82));
      const corners = [[0, 0], [7, 0], [7, 7], [0, 7]];
      const inner = [[a, 0], [7, a], [h, 7], [0, h]];
      const fills = ["#24595b", "#2d506e", "#34877f", "#40749a"];
      const point = (k, x, y) => [copies[k] + x * s, top + y * s];
      copies.forEach((x, k) => {
        ink(g, x + 3.5 * s, 34, k ? "Aynı dört üçgen" : "İlk düzen", 23);
        g.rect(x, top, 7 * s, 7 * s, "#463927", C.white);
        for (let j = 1; j < 7; j++) {
          g.line(x + j * s, top, x + j * s, top + 7 * s, "#806847", 1);
          g.line(x, top + j * s, x + 7 * s, top + j * s, "#806847", 1);
        }
        // Çapraz taşıma boyunca iki sivri uç, komşu hipotenüslerden ayrılmaz.
        const shifts = [[0, 0], [0, h * q], [-h * f, -a * f], [a * q, 0]];
        corners.forEach(([u, v], j) => {
          const [dx, dy] = shifts[j];
          const P = ([px, py]) => point(k, px + k * dx, py + k * dy);
          const p = P([u, v]), r = P(inner[j]), l = P(inner[(j + 3) % 4]);
          g.path([p, r, l], "#9ac7c5", 2, fills[j], true);
          const ax = u ? -11 : 11, ay = v ? -11 : 11;
          g.path([[p[0] + ax, p[1]], [p[0] + ax, p[1] + ay], [p[0], p[1] + ay]], C.white, 1.7);
          if (k && j === 2 && f < 1) {
            token(g, ...r, C.sun, 6);
            token(g, ...l, C.sun, 6);
          }
        });
        if (!k) {
          const ring = inner.map(v => point(k, ...v));
          const count = part(t, 0, 0.22) * 4;
          ring.forEach(([u, v], j) => {
            const [X, Y] = ring[(j + 1) % 4], a = clamp(count - j);
            if (a > 0) g.line(u, v, L(u, X, a), L(v, Y, a), C.sun, 4);
          });
          // Hipotenüsler arasındaki açının dik olduğunu göster.
          if (count >= 1) {
            const [u,v] = ring[0], k = 16 / Math.hypot(a,h);
            g.path([[u+h*k,v+a*k],[u+(h-a)*k,v+(a+h)*k],[u-a*k,v+h*k]],C.white,2.5);
          }
          ink(g, x + 3.5 * s, top + 3.5 * s + 11, "c²", 37, C.sun);
          ink(g, x + 3.5 * s, 372, "49 − 4 × " + (a * h / 2) + (t >= 0.94 ? " = " + (a * a + h * h) : ""), 24, C.sun);
        } else if (q === 1) {
          const p = part(t, 0.82, 0.97);
          for (const [sx, sy, n] of [[0, h, a], [a, 0, h]]) {
            const [u, v] = point(1, sx, sy);
            g.rect(u, v, n * s, n * s, null, C.sun, 3);
            for (let i = 0; i < n * n * p; i++) {
              g.rect(u + (i % n) * s + 2, v + Math.floor(i / n) * s + 2, s - 4, s - 4, "#ffc46d32");
            }
            g.rect(u + n * s / 2 - 22, v + n * s / 2 - 20, 44, 40, "#463927");
            ink(g, u + n * s / 2, v + n * s / 2 + 9, n + "²", 26, C.sun);
          }
        }
        if (k && f === 1) {
          const stamp = (dx,dy,w,vh) => {
            const [u,v] = point(k,dx,dy);
            g.rect(u,v,w*s,vh*s,null,C.ice,2);
            const mx = u+w*s/2, my = v+vh*s/2;
            g.rect(mx-22,my-19,44,38,C.night);
            ink(g,mx,my+9,String(a*h),25,C.ice);
          };
          stamp(0,0,a,h);
          if (q === 1) stamp(a,h,h,a);
        }
      });
      ink(g, 400, 205, "=", 38, C.white);
      ink(g, 605, 372, q === 1 ? a + "² + " + h + "²" + (t >= 0.94 ? " = " + (a * a + h * h) : "") : "Dik kenarlar   " + a + " ve " + h, 24, C.sun);
    },
    {
      label: "Üçgenin dik kenarları",
      options: ["3 ve 4", "2 ve 5"],
      results: [
        "Solda 49 birimkareden dört üçgenin kapladığı 24 birimkareyi çıkarınca 25 kalır. Sağda 9 ile 16’yı topladığında da 25 bulursun. Hipotenüs 5 birim uzunluğunda.",
        "Dış kare yine 49 birimkare. Üçgenlerin toplam alanı 20’ye indi. Ortadaki kare 4 + 25 = 29 birimkare kaplıyor. Hipotenüs √29 birim, yani 5 ile 6 arasında.",
      ],
      captions: [
        null,
        [
          "Her dik üçgende kenarlar 2 ve 5 birim. Dış karenin bir kenarı yine 7 birim. Ortadaki dört kenarın her biri bir hipotenüs.",
          null,
          "Sağdaki iki boşluk 2 × 2 ve 5 × 5 birim kareyle doluyor. Toplam alanı 49’dan dört üçgenin alanını çıkararak da bulabilir misin?",
        ],
      ],
    },
  );
  define(
    b,
    "vektorler",
    "Salın burnu nereye bakıyor, sal nereye gidiyor?",
    "100 m genişliğinde bir nehirde salı suya göre 5 m/s hızla tam karşıya sür. Akıntı kıyı boyunca 3 m/s. İlk hedefin işaretli iskele.",
    [
      ["İskeleyi hedefle", "Turkuaz ok durgun suda ne kadar ilerleyeceğini gösteriyor. Kıyıda suya bıraktığın yeşil yaprağa bak. Sal hangi yönde yaprağı geride bırakıyor?"],
      ["Akıntıyı ekle", "Altın ok suyun seni aynı sürede yana taşıdığı mesafe. Saldan aşağı inen kesikli çizgi yaprağa ulaşıyor. Sal ile yaprak aynı miktarda yana kayıyor."],
      ["İki rotayı karşılaştır", "Soluk iz, aynı hızdaki akıntı ters yönde olsaydı izleyeceğin yolu gösteriyor. İki rotanın aynı anda karşı kıyıya varmasını hangi bileşen açıklıyor?"],
    ],
    (g,t) => {
      const d=g.choice?-1:1, x=397, y=295, dx=138*t*d, dy=-230*t;
      const cx=x+dx,cy=y+dy;
      const river=g.ctx.createLinearGradient(0,65,0,295);
      river.addColorStop(0,"#235868");river.addColorStop(0.55,"#123b50");river.addColorStop(1,"#23616d");
      g.rect(20,65,760,230,river);
      g.ctx.lineCap="butt";
      for(let k=0;k<9;k++) for(let j=0;j<7;j++){
        const u=32+((j*103+53*k+720+d*t*138)%720), v=79+25*k;
        g.path([[u,v],[u+10,v-2],[u+20,v+1],[u+28,v]],"#7ac7c854",2);
      }
      for (const b of [65,295]){
        const sign=b===65?-1:1;
        g.line(20,b,780,b,"#b08c69",6);
        for(let j=0;j<41;j++)g.circle(33+18*j,b+sign*9,4+(j*17)%6,j%3?"#316153":"#468268");
        for(let j=0;j<6;j++)g.rect(x-25,b+sign*(6+5*j)-2,50,4,"#d5ae7e");
      }
      g.line(x,31,x,65,C.white,2);
      g.path([[x,30],[x+31,37],[x,45]],null,0,C.red,true);
      ink(g,135,34,"Süre   "+F(t*20,1)+" s",22);
      ink(g,654,34,g.choice?"Akıntı   ←   3 m/s":"Akıntı   3 m/s   →",22,C.sun);
      dash(g,x,65,x,y);
      dash(g,cx,cy,cx,y,C.dim);
      // Aynı anda ters akıntıdaki konumu ve beşer saniyelik izleri göster.
      const mirror = x-dx;
      dash(g,x,y,mirror,cy,"#a5d5e6");
      for(let i=1;i<=4*t;i++) g.circle(x-d*i*34.5,y-57.5*i,4,C.night,"#a5d5e6",1.5);
      if(t>.14) {
        g.circle(mirror,cy,8,C.night,"#a5d5e6",3);
        dash(g,mirror,cy,x,cy,"#a5d5e6");
      }
      for(let i=1;i<=3;i++) {
        const mark=y-57.5*i;
        g.line(22,mark,38,mark,C.dim,2);
        ink(g,47,mark+6,(25*i)+" m",19,C.white,"left");
      }
      arrow(g,x,y,x,cy,C.ice,5);
      arrow(g,x,cy,cx,cy,C.sun,5);
      arrow(g,x,y,cx,cy,C.red,4);
      for(let i=1;i<=4*t;i++)token(g,x+d*i*34.5,y-57.5*i,C.white,4);
      // Yaprak kıyı boyunca yalnız akıntıyla ilerler. Sal ile aynı x bileşenine sahip.
      g.ctx.save();
      g.ctx.translate(cx, y-7);
      g.ctx.rotate(-0.16 + 0.17*Math.sin(t*6*pi));
      g.path([[-16,0],[-8,-7],[3,-9],[16,0],[4,8],[-5,7]],C.night,2,"#ccf593",true);
      g.line(-18,1,10,0,"#417346",2);
      g.line(0,1,4,-5,"#417346",2);
      g.ctx.restore();
      g.ctx.save();
      g.ctx.translate(cx,cy);
      for(let j=-2;j<=2;j++)g.rect(j*6-3,-14,6,31,Math.abs(j)===1?"#ba8047":"#e9b977",C.night,1);
      for(const h of [-9,10])g.line(-16,h,16,h,C.night,2);
      g.path([[-6,-17],[0,-26],[6,-17]],null,0,C.white,true);
      g.ctx.restore();
      ink(g,135,368,"Karşıya   "+F(t*100,1)+" m",21,C.ice);
      ink(g,399,368,"Yana   "+F(d*60*t,1)+" m",21,C.sun);
      ink(g,661,368,"Toplam   "+F(Math.hypot(60,100)*t,1)+" m",21,C.red);
    },
    {
      label:"Akıntı yönü",options:["Sağa","Sola"],
      results:[
        "20 saniyede karşıya 100 m ilerledin. Akıntı aynı anda sağa 60 m taşıdı. İskelenin sağında kıyıya vardın. Kıyıdan ölçülen yol yaklaşık 116,6 m.",
        "Sal bu kez iskelenin 60 m solunda karaya ulaştı. Karşıya hızın değişmediği için süre yine 20 saniye. Kıyıdan ölçülen yol yine yaklaşık 116,6 m.",
      ],
    },
  );
  window.AcelyaScenes.register(b);
})();
