// Aynı kararı farklı koşullarda sınayan on hareketli örnek.
(() => {
  const { C, U, part, ease, L, F, ink, dash, arrow, tile, node, token, pathFn, note, axis, define } =
    window.AcelyaSayisal;
  const book = {},
    cols = [C.ice, C.sun, C.sky, C.red];
  define(
    book,
    "minimaks-pismanlik",
    "Karar verildikten sonra görülen fark",
    "Açık hava etkinliği için iki yerleşim düzeni var. Sakin bir günde iyi işleyen düzen, kalabalık bir günde daha az getirebilir.",
    [
      [
        "Kazançları aç",
        "Kalabalık günde A düzeni 40, B düzeni 70 birim kazandırıyor. O günü önceden bilseydin hangi düzeni seçerdin?",
      ],
      [
        "Fırsat farkını ölç",
        "Kalabalık günde A’yı seçmenin fırsat kaybı 70 − 40 = 30 birimdir. Sakin gün için aynı hesabı bu kez B’nin kazancıyla yap.",
      ],
      [
        "En büyük kaybı karşılaştır",
        "Her satırdaki en büyük kayıp sağdaki çubuğa dönüşüyor. Kısa çubuğu seçersen en kötü durumda kaçırabileceğin kazancı en aza indirirsin.",
      ],
    ],
    (g, t) => {
      const gains = [
          [40, g.choice ? 50 : 80],
          [70, 30],
        ],
        best = gains[0].map((_, j) => Math.max(...gains.map(row => row[j]))),
        worst = gains.map(row => Math.max(...row.map((v, j) => best[j] - v))),
        winner = worst.indexOf(Math.min(...worst));
      ["Kalabalık gün", "Sakin gün", "En büyük fark"].forEach((v, i) => ink(g, 252 + i * 186, 62, v, 20));
      gains.forEach((row, i) => {
        const y = 110 + i * 102;
        ink(g, 76, y + 33, i ? "B" : "A", 31, cols[i]);
        row.forEach((v, j) => {
          const x = 175 + j * 186,
            delta = best[j] - v,
            k = part(t, 0.22, 0.65);
          const scan = part(t, j * 0.19, (j + 1) * 0.19);
          g.rect(x, y, 148, 66, C.tile, scan === 1 && v === best[j] ? C.sun : C.grid, 2);
          if (scan > 0 && scan < 1) {
            g.line(x - 6, y, x - 6, y + 66 * scan, C.sun, 4);
            g.line(x + 154, y, x + 154, y + 66 * scan, C.sun, 4);
          }
          ink(
            g,
            x + 74,
            y + 40,
            k < 0.55 ? String(v) : best[j] + " − " + v + " = " + delta,
            k < 0.55 ? 27 : 17,
          );
          g.rect(x, y + 59, ((148 * delta) / 70) * k, 7, C.red);
        });
        if (t > 0.52) {
          arrow(g, 515, y + 33, 540 + 34 * part(t, 0.52, 0.84), y + 33);
          const color = t < 0.86 ? C.sun : winner === i ? C.ice : C.red;
          g.rect(584, y + 55, 132, 9, C.tile);
          g.rect(584, y + 55, 132 * worst[i] / 50 * ease(part(t, 0.52, 0.86)), 9, color);
          ink(g, 628, y + 40, worst[i], 32, color);
        }
      });
      note(
        g,
        t < 0.4 ? "Kutularda olası kazançlar" : "Sağ sütunda her satırın en büyük farkı",
        t < 0.86 ? "" : "AB"[winner] + " seçilir",
      );
      if (t >= 0.86) ink(g, 400, 321, "En küçük üst sınır  ·  " + worst[winner] + " birim", 21, C.ice);
    },
    {
      label: "Sakin günde A’nın getirisi",
      options: ["80 birim", "50 birim"],
      results: [
        "A’nın en büyük fırsat kaybı 30, B’ninki 50 birimdir. En büyük kaybı küçük tutan seçim A olur.",
        "A’nın en büyük fırsat kaybı 30 birimde kalır. B’ninki 20’ye indiği için minimaks pişmanlık ölçütü B’yi seçer.",
      ],
    },
  );
  define(
    book,
    "pareto-siniri",
    "Bir tasarımın gölgesinde kalmak",
    "Bir ürünü hem erken hem ucuza teslim etmek istiyorsun. L’den daha pahalı olan M’yi listede tutmak için kaç gün kazanman gerekir?",
    [
      [
        "İki ekseni oku",
        "Sağa gitmek daha fazla zaman, yukarı çıkmak daha fazla para gerektiriyor. K kısa sürüyor, L daha ucuza geliyor.",
      ],
      [
        "M’yi hareket ettir",
        "M’yi önce L ile aynı güne koy. Sonra seçtiğin teslim gününe kaydır. Taralı bölgede kaldığı sürece M hem daha pahalı hem daha geç teslim ediliyor.",
      ],
      [
        "Baskın tasarımı bul",
        "Beyaz çizginin yatay kolu bir günü, düşey kolu bir birimi gösterir. L’ye geçince bir ölçüt iyileşir ve öteki kötüleşmezse M’yi eleyebilirsin.",
      ],
    ],
    (g, t) => {
      const x = v => 108 + 74 * v, y = v => 317 - 31 * v;
      const m = L(6, g.choice ? 7 : 5, part(t, 0.32, 0.72));
      const sweep = part(t, 0, 0.32), end = part(t, 0.72, 1);
      axis(g, 110, 317, 630, 281);
      ink(g, 82, 27, "Maliyet", 18);
      ink(g, 742, 337, "Gün", 18);
      for (let j = 4; j <= 8; j++) {
        ink(g, x(j), 339, j, 17, C.dim);
        ink(g, 91, y(j)+6, j, 17, C.dim);
        dash(g, x(4), y(j), x(8), y(j));
        dash(g, x(j), y(9), x(j), 317);
      }
      g.rect(x(6), y(5 + 4 * sweep), 163 * sweep, 124 * sweep, "#ffc46d35");
      ink(g, 135, 102, "K    4 gün · 8 birim", 20, C.ice, "left");
      ink(g, 135, 161, "L    6 gün · 5 birim", 20, C.sun, "left");
      ink(g, 135, 220, "M    " + F(m,1) + " gün · 6 birim", 20, C.sky, "left");
      if (t > 0.32) arrow(g, x(6), y(6), x(m), y(6), C.sky);
      if (end) {
        const x1 = x(L(6, m, end));
        g.line(x(6), y(5), x1, y(5), C.white, 3);
        g.line(x1, y(5), x1, y(5+end), C.white, 3);
      }
      [[4,8,"K"],[6,5,"L"],[m,6,"M"]].forEach(([a,b,s],i) => node(g,x(a),y(b),14,s,cols[i]));
      note(g, "Taralı alan · L’den pahalı ve yavaş", end < 0.8 ? "M sınırda mı?" : g.choice ? "L, M’yi eler" : "Üçü de sınırda");
    },
    {
      label: "M’nin teslim süresi",
      options: ["5 gün", "7 gün"],
      results: [
        "M beş günde, 6 birim maliyetle biter. K daha hızlı ama daha pahalı, L daha ucuz ama daha yavaştır. Üçü de Pareto sınırında kalır.",
        "M yedi günde, 6 birim maliyetle biter. L hem bir gün daha erken hem bir birim daha ucuza bitirdiği için M sınırdan çıkar.",
      ],
    },
  );
  define(
    book,
    "kritik-yol-ve-bolluk",
    "Bir serginin açılışını hangi ekip belirliyor?",
    "Panolar için önce üç gün hazırlık, sonra B işi var. Aydınlatma ekibi sekiz gün çalışıyor. İki ekip aynı sabah başlarsa son kuruluma kim önce hazır olur?",
    [
      ["Ekipleri başlat", "A bittiği anda B başlıyor. Aynı günlerde ışık ekibi de çalışıyor. Ortak cetvelde bir bölme bir gün."],
      ["Boş günleri bul", "Hazır olan ilk ekiple kuruluma başlanabilen an arasındaki taralı bölmeleri say. Kurulumu ertelemeden hangi ekip kaç gün gecikebilir?"],
      ["Kapıları aç", "Sergi ancak iki günlük kurulum da bitince açılabilir. Birinci ekibin B süresini değiştir. Bekleme payı kime geçti?"],
    ],
    (g, t) => {
      g.rect(0, 0, 800, 400, C.night);
      const b = g.choice ? 7 : 3, upper = b+3, join = Math.max(upper, 8);
      const day = t * (join + 2);
      const x = d => 181 + 48 * d;
      const assembly = part(day, join, join+2);
      const lighting = part(day, 0, 8);
      ink(g, 37, 47, F(day, 1) + " gün", 26, C.white, "left");
      ink(g, 37, 85, day < Math.min(upper, 8) ? "Hazırlık" : day < join ? "Bekleme" : day < join+2 ? "Kurulum" : "Açılış", 23, C.sun, "left");
      g.rect(181, 14, 576, 110, "#203846");
      g.rect(181, 119, 576, 7, C.grid);
      for (let i=0; i<4; i++) {
        const cx = 253 + 144*i;
        const on = lighting >= (i+1)/4;
        if (on) g.path([[cx-6,34],[cx+6,34],[cx+51,118],[cx-51,118]], null, 0, "#f6df9d22", true);
        g.line(cx, 14, cx, 24, C.grid, 3);
        g.path([[cx-5,22],[cx+5,22],[cx+13,34],[cx-13,34]], null, 0, on ? C.sun : C.grid, true);
        const y = 96 - 26 * ease(part(assembly, i*0.18, i*0.18+0.42));
        const framed = day >= 3 + b*(i+1)/4;
        g.rect(cx-36, y-22, 72, 44, day < 3 ? C.tile : "#335568", framed ? C.ice : C.grid, 3);
        if (framed) {
          g.circle(cx-16, y-6, 7, C.sun);
          g.path([[cx-33,y+19],[cx-7,y-9],[cx+5,y+1],[cx+18,y-12],[cx+33,y+4],[cx+33,y+19]], null, 0, C.ice, true);
        }
      }
      for (let j=0; j<=12; j++) {
        g.line(x(j), 163, x(j), 340, C.tile, 1.4);
        if (j%2===0 || j===3) ink(g,x(j),154,j,20,C.dim);
      }
      for (const [i, label] of ["Panolar", "Işıklar", "Kurulum"].entries()) ink(g, 36, 204 + 58*i, label, 22, C.white, "left");
      const block = (a, z, row, c, title) => {
        const y = 175 + row*58;
        g.rect(x(a), y, x(z)-x(a), 43, C.tile, c, 2);
        const f = part(day, a, z);
        if (f > 0) g.rect(x(a), y, (x(z)-x(a))*f, 43, c+"66");
        ink(g, (x(a)+x(z))/2, y+29, title, 22);
      };
      block(0,3,0,C.ice,"A · 3");
      block(3,upper,0,C.ice,"B · " + b);
      block(0,8,1,C.sun,"C · 8");
      block(join,join+2,2,C.red,"2 gün");
      const wait = Math.min(upper,8), yy = upper < 8 ? 175 : 233;
      for (let i=0; i<2; i++) {
        const x0 = x(wait+i);
        g.rect(x0, yy, 48, 43, "#1b303d", C.grid, 1);
        for (let j=0; j<5; j++) {
          const d = j*16;
          g.line(x0+Math.max(0,d-40)+4, yy+Math.min(40,d)+2, x0+Math.min(40,d)+4, yy+Math.max(0,d-40)+2,
            day >= wait+i ? C.white : C.grid, 2);
        }
      }
      dash(g,x(join),164,x(join),342,C.red);
      const now = x(day);
      g.line(now,159,now,342,C.white,2);
      for (const [i,v] of [upper,8].entries()) {
        const d = Math.min(v, day);
        token(g, x(d), 218+58*i, i ? C.sun : C.ice, 7);
      }
      if (day >= join) token(g,now,334,C.red,8);
      note(g, day < wait ? "Ekipler aynı anda çalışıyor" : (g.choice ? "Işık" : "Pano") + " ekibi   ·   " + F(Math.min(2,day-wait),1) + " gün bekleme",
        day < join ? "İki ekip de hazır mı?" : "Toplam   " + (join+2) + " gün");
    },
    {
      label: "B işinin süresi",
      options: ["3 gün", "7 gün"],
      results: [
        "Panolar altı günde, ışıklar sekiz günde hazır oldu. Pano ekibinin iki gün bolluğu var. İki günlük kurulumla toplam süre on gün.",
        "Işıklar sekiz günde, panolar on günde hazır oldu. Işık ekibinin iki gün bolluğu var. Kurulum bitince on iki gün geçmiş oluyor.",
      ],
    },
  );
  define(
    book,
    "montaj-hatti-dengeleme",
    "On dakikalık iş kaç tezgâha sığar?",
    "Dört işlemi sırayla yapacaksın. Bir tezgâha ayırdığın süre kısalınca hangi işlemleri ayrı tezgâhlara taşıman gerekir?",
    [
      [
        "İş şeridini oku",
        "Parçalar sırayla 3, 2, 4 ve 1 dakika sürüyor. Renkli parçaların enleri süreleriyle orantılı.",
      ],
      [
        "Tezgâhları doldur",
        "Sıradaki iş kalan süreye sığıyorsa aynı tezgâha yerleşiyor. Sığmadığında sonraki tezgâha geçiyor.",
      ],
      [
        "Boş süreyi say",
        "Her tezgâhın boş kalan çerçevesi çevrim başına kullanılmayan süreyi gösteriyor. Dört ve beş dakikalık çevrimleri karşılaştır.",
      ],
    ],
    (g, t) => {
      const cycle = g.choice ? 4 : 5,
        jobs = [3, 2, 4, 1],
        scale = g.choice ? 34 : 44,
        groups = [0],
        moves = [];
      jobs.forEach((d) => {
        if (groups.at(-1) + d > cycle) groups.push(0);
        moves.push([groups.length - 1, groups.at(-1)]);
        groups[groups.length - 1] += d;
      });
      const gap = 700 / groups.length;
      groups.forEach((sum, i) => {
        const x = 48 + i * gap;
        g.rect(x, 215, cycle * scale, 66, null, C.dim, 2);
        ink(g, x, 308, "Tezgâh " + (i + 1), 19, C.dim, "left");
      });
      let from = 40;
      jobs.forEach((d, i) => {
        const [idx, offset] = moves[i],
          v = part(t, 0.05 + 0.13 * i, 0.47 + 0.15 * i),
          x = L(from, 48 + idx * gap + offset * scale, v),
          y = L(72, 218, v) - 38 * Math.sin(Math.PI * v);
        tile(g, x, y, d * scale - 3, 58, d + " dk", cols[i], C.night);
        from += d * scale + 9;
      });
      note(g, "İş sırası korunuyor", groups.length + " tezgâh · " + (groups.length * cycle - 10) + " dk boş");
    },
    {
      label: "Bir tezgâhın çevrimi",
      options: ["5 dakika", "4 dakika"],
      results: [
        "3 ve 2 dakikalık işler ilk tezgâhı, 4 ve 1 dakikalık işler ikinciyi doldurur. İki tezgâhta da boş süre kalmaz.",
        "İş sırası korununca dört işlem ayrı tezgâhlara gider. Dört tezgâhın çevrim başına toplam 16 dakikasının 6 dakikası boş kalır.",
      ],
    },
  );
  define(
    book,
    "ekonomik-siparis-miktari",
    "Bir rafın yıllık hesabı",
    "Kırtasiye yılda 1.200 dosya satıyor. Her teslimatta raf doluyor. Dosyalar sabit hızla satıldıkça stok çizgisinin ucunu izle.",
    [
      ["Rafı doldur", "Sol rafta her tam kutu on dosya. Sağda her dik sıçrama yeni bir teslimat. Parti iki katına çıkınca bir kutunun boşalma süresi değişir mi?"],
      ["Ortalama stok", "Nokta aşağı inerken kesikli çizgiyi nerede kesiyor? Dosyalar aynı hızla satılırsa yarıdan çok stokla geçen süreyle yarıdan az stokla geçen süre eşittir."],
      ["Yılı kapat", "Her sipariş için 12 birim, ortalama stoktaki her dosya için yılda 2 birim ödüyorsun. Daha az teslimattan gelen kazanç ek raf giderini karşılıyor mu?"],
    ],
    (g, t) => {
      g.rect(0, 0, 800, 400, C.night);
      const q = g.choice ? 240 : 120, n = 1200 / q;
      const cycle = Math.min(n - 1, Math.floor(t*n));
      const remaining = Math.max(0, q * (1 - (t*n-cycle)));
      const x = v => 340 + 405*v;
      const y = v => 255 - 0.76 * v;
      ink(g, 154, 37, "Parti   ·   " + q + " dosya", 23);
      ink(g, 549, 37, "Teslimat   " + (cycle+1) + " / " + n, 23, C.sun);
      g.rect(39,57,230,204,"#09202c",C.grid,3);
      for (let j=0;j<24;j++) {
        const cx = 48 + 36*(j%6), cy = 248 - Math.floor(j/6)*49;
        const fill = part(remaining/10, j, j+1);
        if(j%6===0) g.rect(42,cy,224,6,C.grid);
        if (!fill) continue;
        const top = cy - 39 * fill;
        g.rect(cx, top, 30, cy - top, C.sun);
        g.rect(cx+18, top, 6, cy - top, "#de9149");
        if (fill > 0.6) g.rect(cx+4,top+8,10,6,C.white);
      }
      ink(g, 154, 296, F(remaining, 1) + " dosya", 24, C.ice);
      for (const v of [0, 120, 240]) {
        g.line(x(0),y(v),x(1),y(v),C.tile,2);
        ink(g,329,y(v)+6,v,19,C.dim,"right");
      }
      for (let i=0; i<n; i++) {
        const x0=x(i/n), x1=x((i+1)/n);
        g.path([[x0,y(0)], [x0,y(q)], [x1,y(0)]], C.grid, 2);
        if (i > cycle) continue;
        const f = part(t*n,i,i+1);
        const end = L(x0,x1,f), h=y(q*(1-f));
        g.path([[x0,y(0)],[x0,y(q)],[end,h],[end,y(0)]],null,0,"#28565d",true);
        g.path([[x0,y(0)],[x0,y(q)],[end,h]],C.ice,3);
        g.circle(x0,y(q),4,C.sun);
      }
      dash(g, x(0), y(q/2), x(1), y(q/2), C.white);
      token(g, x(t), y(remaining), C.red, 8);
      if (q === 120) {
        const p = Math.min(9, cycle);
        const p0 = x(p / n), p1 = x((p+1) / n);
        ink(g, 546, 109, "Bir teslimat  ·  120 dosya", 22);
        g.path([[p0,137],[p0,126],[p1,126],[p1,137]],C.sun,2.5);
      }
      ink(g, 546, 296, "Bir yıl   ·   ortalama " + (q/2) + " dosya", 22);
      const order = 12 * n, total = q + order;
      const w = 1.42;
      g.rect(41, 325, w*order, 48, C.ice);
      g.rect(41 + w*order, 325, w*q, 48, C.sun);
      ink(g, 41+w*order/2, 357, order, 24, C.night);
      ink(g, 41+w*(order+q/2), 357, q, 24, C.night);
      ink(g, 756, 340, "Sipariş + stok", 21, C.dim, "right");
      ink(g, 756, 374, total + " birim / yıl", 24, C.white, "right");
    },
    {
      label: "Teslimat başına",
      options: ["120 birim", "240 birim"],
      results: [
        "On kez sipariş verildi. Rafta ortalama 60 dosya kaldı. Sipariş için 120, stok için 120 birim ödenince yıllık gider 240 oldu.",
        "Beş kez sipariş verildi. Rafta ortalama 120 dosya kaldı. Sipariş için 60, stok için 240 birim ödenince yıllık gider 300 oldu.",
      ],
    },
  );
  define(
    book,
    "birim-ogrenme-egrisi",
    "Kaç saat kaldı, kaç saat kazandın?",
    "Her yeni satır önceki ürünün süresiyle başlıyor. Taralı parçayı ayırınca kalan süreyi bir sonraki satıra taşı.",
    [
      [
        "İlk ölçümü al",
        "İlk sandalye 100 saat sürdü. %80’ini koruduğunda çalışacağın saatleri ve kazandığın saatleri ayrı ayrı söyle.",
      ],
      [
        "İkinci kısalmayı izle",
        "Dördüncü ürün için 80 saatlik şeridi kullanıyorsun. Taralı parçayı üst satırdakiyle karşılaştır. Neden aynı uzunlukta değiller?",
      ],
      [
        "Son şeridi oku",
        "Sekizinci ürün için 64 saatin beşte birini ayırdın. Kalan süreyle taralı kısmı topladığında hangi ürünün süresini bulursun?",
      ],
    ],
    (g, t) => {
      const rate = g.choice ? 0.9 : 0.8;
      const x = 127, width = 3.8;
      ink(g, 70, 49, "Ürün", 20, C.dim);
      ink(g, 315, 49, "Süre (saat)", 20, C.dim);
      ink(g, 588, 49, "Kalan", 20, C.ice);
      ink(g, 708, 49, "Kazanç", 20, C.sun);
      for (let i = 0; i < 4; i++) {
        const y = 77 + 69 * i, prev = i ? 100 * rate ** (i - 1) : 100;
        const u = i ? part(3 * t, i - 1, i) : 1;
        const cut = ease(part(u, 0.23, 0.91));
        const val = i ? prev * rate : 100, end = x + val * width;
        ink(g, 70, y + 23, 2 ** i, 24);
        g.rect(x, y, width * 100, 31, C.night, C.grid, 1);
        if (!u) continue;
        const yy = y - (i ? 69 * (1 - ease(part(u, 0, 0.23))) : 0);
        if (i) dash(g, x + prev * width, y - 36, x + prev * width, y + 31, C.dim);
        g.rect(x, yy, prev * width, 31, C.ice);
        if (cut) {
          g.rect(end, y, (prev - val) * width, 31, C.night);
          g.rect(end, y + cut * 11, (prev - val) * width, 31, C.sun);
          for (let j = 2; j < (prev - val) * width - 8; j += 8)
            g.line(end + j, y + 27 + cut * 11, end + j + 6, y + 5 + cut * 11, C.night, 2);
          g.line(end, y - 7, end, y + 38, C.white, 2);
        }
        if (cut === 1) {
          ink(g, 588, y + 24, F(val, 1), 25, C.ice);
          ink(g, 708, y + 24, i ? F(prev - val, 1) : "—", 25, C.sun);
        }
      }
      const step = Math.min(2, Math.floor(3 * t));
      note(g, "Kalan pay  %" + Math.round(rate * 100), F(100 * rate ** step, 1) + " × " + F(rate, 1) + " = " + F(100 * rate ** (step + 1), 1));
    },
    {
      label: "Öğrenme oranı",
      options: ["%80", "%90"],
      results: [
        "Üç katlamada süre 100’den 80’e, 64’e ve 51,2 saate indi. Son kazanç 64 × 0,2 = 12,8 saat.",
        "Üç katlamada süre 100’den 90’a, 81’e ve 72,9 saate indi. Son kazanç 81 × 0,1 = 8,1 saat.",
      ],
      captions: [
        null,
        [
          "İkinci ürün ilk sürenin %90’ını koruyacak. Yüz saatlik şeridin kaç saatini ayırmalısın?",
          "90 saatten 9 saat çıkar. Kalan süre, bir sonraki kısaltmanın başlangıcı olacak. Kazanç neden 10 saatin altına indi?",
          "Sekizinci ürün 81 saatin %90’ında bitiyor. Bir önceki satıra dönmek için son iki sütunda hangi sayıları toplarsın?",
        ],
      ],
    },
  );
  define(
    book,
    "stok-devir-hizi",
    "Bir raf yıl içinde kaç kez boşalır?",
    "Bir kırtasiyede yıl boyunca satılan defterlerin toplam maliyeti 600 birim. Yılın başında ve sonunda rafta kalan defterleri de maliyetleriyle değerlendir.",
    [
      [
        "İki rafı say",
        "Başlangıçta 60 birimlik stok var. İkinci rafta seçtiğin dönem sonu stoğu görünüyor. Her kutu 10 birim.",
      ],
      [
        "Orta rafı kur",
        "İki ayrı tarihteki stokların ortalaması bu örneğin stok tahminidir. Ortadaki altın raf iki miktarın arasına yerleşir.",
      ],
      [
        "Yılı böl",
        "600’ü ortalama stoğa bölünce yıllık devir sayısı çıkar. Aynı satış için daha fazla stok tutmak devir hızını düşürür.",
      ],
    ],
    (g, t) => {
      const e = g.choice ? 100 : 40,
        avg = (60 + e) / 2;
      [60, avg, e].forEach((n, i) => {
        const x = 90 + 245 * i,
          col = cols[i],
          v = i === 1 ? n * part(t, 0.13, 0.72) : n;
        g.line(x - 21, 274, x + 155, 274, C.dim, 5);
        for (let j = 0; j < Math.round(v / 10); j++) {
          const xx = x + (j % 4) * 36,
            yy = 238 - Math.floor(j / 4) * 38;
          tile(g, xx, yy, 33, 33, "", col);
        }
        ink(g, x + 65, 310, ["Başlangıç", "Ortalama", "Dönem sonu"][i], 19);
        ink(g, x + 65, 85, F(v), 28, col);
      });
      note(
        g,
        "600 ÷ " + avg + " = " + F(600 / avg) + " devir",
        "Yaklaşık " + F((365 * avg) / 600, 1) + " gün",
      );
    },
    {
      label: "Dönem sonu stoku",
      options: ["40 birim", "100 birim"],
      results: [
        "60 ve 40 birimin ortalaması 50’dir. Satılan defterlerin toplam maliyeti, ortalama stok değerinin 12 katıdır.",
        "60 ve 100 birimin ortalaması 80’dir. Satılan defterlerin maliyeti aynı kalırsa stok yılda 600/80 = 7,5 kez döner.",
      ],
    },
  );
  define(
    book,
    "banzhaf-oy-gucu",
    "Kurulda sözü kim değiştiriyor?",
    "A’nın dört, B’nin üç, C’nin iki oyu var. Her satırda bir üye sonradan katılıyor. Katılmadan önce ve sonra eşik hangi tarafta kalıyor?",
    [
      ["A’nın dört denemesi", "A boş gruba, B’ye, C’ye ve son olarak ikisine birden katılıyor. Her kutuda solda önceki oy toplamı, sağda A katıldıktan sonraki toplam var."],
      ["Öteki üyeler", "B ve C’yi de aynı yoldan geçir. Öneri zaten kabul ediliyorsa sonradan gelen üye oy sayısını artırsa da sonucu değiştirmez."],
      ["Işıkları say", "Sarı kutular, bir üyenin katılmasıyla ret kararının kabule döndüğü gruplar. A’nın sayısını üç satırın toplamına böl. Ağırlığıyla aynı oranı mı buldun?"],
    ],
    (g, t) => {
      g.rect(0, 0, 800, 400, C.night);
      const quota = g.choice ? 6 : 5;
      const weights = [4,3,2], names = ["A","B","C"];
      const done = [0,0,0];
      ink(g, 36, 38, "Kabul eşiği   ·   " + quota + " oy", 24, C.sun, "left");
      ink(g, 757, 38, "Önce  →  Sonra", 22, C.dim, "right");
      weights.forEach((weight, i) => {
        const y = 68 + 90*i;
        const others = [0,1,2].filter(j=>j!==i);
        const col = [C.ice,C.sky,C.red][i];
        ink(g, 70, y+32, names[i], 26, col);
        ink(g, 70, y+62, weight+" oy", 19, C.dim);
        [[],[others[0]],[others[1]],others].forEach((members, j)=>{
          const x = 133 + j*139;
          const before = members.reduce((s, k) => s+weights[k], 0), after=before+weight;
          const k = i*4+j;
          const f = part(12*t, k,k+1);
          const swing = before < quota && after >= quota;
          const lit = f === 1 && swing;
          if(lit)done[i]++;
          const edge = lit ? C.sun : f > 0 && f < 1 ? col : C.grid;
          g.rect(x, y, 125, 78, lit ? "#564331" : "#1c3544", edge, lit ? 3 : 1.5);
          ink(g, x+63, y+25, members.map(m=>names[m]).join(" + ") || "Boş", 19, lit ? C.sun : C.dim);
          ink(g,x+21,y+55,before,22);
          if(f>0) {
            arrow(g,x+42,y+47,x+42+42*ease(f),y+47,edge,2);
            ink(g,x+103,y+55,after,22,C.white);
          }
          for(let h=0; h<9; h++) {
            const px=x+12+h*12;
            const color = h<before ? C.dim : h<before+weight*f ? col : C.grid;
            g.circle(px,y+67,4.3,color);
          }
          const gate = x + quota * 12 + 6;
          g.line(gate,y+59,gate,y+76,C.sun,2);
        });
        ink(g, 732, y+49, t >= (i+1)/3 ? done[i] : "…", 27, C.sun);
      });
      if (t < 1) {
        const i = Math.floor(t*12), member = names[Math.floor(i/4)];
        ink(g, 400, 377, member + " katılıyor   ·   " + (i%4+1) + ". grup", 24, C.white);
      } else {
        const total = done.reduce((s,n)=>s+n,0);
        ink(g, 400, 377, "A’nın güç payı    " + done[0] + " / " + total + "    ≈    %" + F(100*done[0]/total,1), 24, C.sun);
      }
    },
    {
      label: "Karar için gereken oy",
      options: ["5 oy", "6 oy"],
      results: [
        "B ile C’nin beş oyu zaten yeterli. A bu ikiliye katıldığında sonuç değişmiyor. Her satırda iki kritik katılım var. A’nın payı 2/6, yani üçte bir.",
        "B ile C’nin beş oyu bu kez yetmiyor. A bu ikiliye katılınca da sonucu değiştiriyor. Kritik sayılar 3, 1 ve 1. A’nın payı 3/5, yani %60.",
      ],
    },
  );
  define(
    book,
    "en-buyuk-kalan-yontemi",
    "Kesirli bir koltuğa kim oturabilir?",
    "Oyların yüzde 46, 33 ve 21’ini alan üç gruba koltukları dağıt. Önce tam kotaları yerleştir, sonra kalan parçaları ölç.",
    [
      [
        "Kotaları kes",
        "Her grubun oy payını koltuk sayısıyla çarp. Şeritlerin tam bölmeleri doğrudan verilebilecek koltukları gösteriyor.",
      ],
      [
        "Kesirleri karşılaştır",
        "Kota şeridinin sonundaki kısa parça kesirli kalandır. Bütün grupların kalanlarını aynı birimde karşılaştır.",
      ],
      [
        "Koltukları tamamla",
        "En büyük kalanları bul. Altın şeritler solda birer tam koltuğa dönüşür. Sekiz koltukta iki grup aynı kalana sahip. İkisine de yer var mı?",
      ],
    ],
    (g, t) => {
      // Yüzde birliklerle çalışmak eşit kalanların eşit görünmesini sağlar.
      const n = g.choice ? 8 : 5;
      const quota = [46,33,21].map(p => p * n);
      const seats = quota.map(q => Math.floor(q / 100));
      const extra = n - seats.reduce((a,b) => a+b);
      const winners = [0,1,2].sort((a,b) => quota[b] % 100 - quota[a] % 100).slice(0, extra);
      const grow = part(t, 0, 0.34), compare = part(t, 0.32, 0.67), award = part(t, 0.67, 1);
      ink(g, 247, 39, "Tam koltuklar", 21);
      ink(g, 572, 39, "Kalan pay", 21);
      quota.forEach((q,i) => {
        const y = 72 + 90*i, r = (q % 100) / 100;
        const won = winners.includes(i);
        ink(g, 47, y+33, "ABC"[i], 26, cols[i]);
        for (let j = 0; j < seats[i]; j++) {
          const x = 96 + 74*j;
          g.rect(x,y,65,49,C.tile);
          g.rect(x,y,65 * part(grow * seats[i], j, j+1),49,cols[i]);
        }
        const at = 96 + 74 * seats[i];
        const x = L(at,450,compare);
        const w = L(65,235,compare);
        g.rect(x,y,w,49,C.tile);
        g.rect(x,y,w*r*grow,49,cols[i]);
        if (compare > 0.5) ink(g,744,y+32,F(r),21,cols[i]);
        if (won && award) {
          g.rect(at,y,65,49,null,C.sun,2);
          g.rect(L(x,at,award),y,L(w*r,65,award),49,C.sun);
        }
      });
      note(g, award < 1 ? "Kalanlara göre dağıtılacak koltuk" : "Son dağılım · A, B, C",
        award < 1 ? extra + " / " + n : seats.map((s,i) => s + Number(winners.includes(i))).join(" · "));
    },
    {
      label: "Toplam koltuk",
      options: ["5", "8"],
      results: [
        "Tam kotalar A’ya 2, B’ye 1, C’ye 1 koltuk verir. Son koltuğu 0,65 kalanla B alır. Dağılım 2, 2, 1 olur.",
        "Tam kotalar 3, 2 ve 1 koltuktur. Kalan iki koltuğu 0,68’er kalanla A ve C alır. Son dağılım 4, 2, 2 olur.",
      ],
    },
  );
  define(
    book,
    "en-erken-teslim-tarihi",
    "Üç siparişi bir tezgâhta sıraya koymak",
    "A, B ve C işleri aynı anda hazır. Bir tezgâh bir seferde tek iş yapabiliyor. Teslim günlerini zaman şeridinin üstüne as.",
    [
      [
        "Kartları oku",
        "Kartın genişliği işlem süresidir. İnce çizgi o iş için söz verilen teslim gününü gösterir.",
      ],
      [
        "Tarihe göre sırala",
        "Her işin kendi satırı var. İlk teslim edilecek işi sıfırıncı günde başlat. Diğer şeritlerin sol uçlarını önceki işin bittiği güne kaydır.",
      ],
      [
        "Sapmayı ölç",
        "Kesikli çizgileri gün cetveline kadar izle. Bir iş beyaz çizgiyi geçerse geciktiği süre kırmızıya döner. B’nin teslim gününü değiştirince hangi iş etkileniyor?",
      ],
    ],
    (g, t) => {
      const jobs = [[0,4,7], [1,2,g.choice ? 9 : 4], [2,3,8]];
      const order = [...jobs].sort((a,b) => a[2] - b[2]);
      const x = d => 136 + d * 59;
      for (let i = 0; i <= 10; i++) {
        g.line(x(i), 282, x(i), 293, C.grid, 2);
        ink(g, x(i), 317, i, 18, C.dim);
      }
      g.line(x(0), 282, x(10), 282, C.dim, 2);
      let cursor = 0;
      order.forEach(([i,d,due],rank) => {
        const start = cursor;
        cursor += d;
        const y = 52 + i * 76;
        const k = part(t, rank * 0.19, 0.38 + rank * 0.19);
        const pos = x(start*k);
        ink(g, 32, y+28, "ABC"[i] + " · " + d + " gün", 19, cols[i], "left");
        dash(g, x(due), y-11, x(due), y+53, C.white);
        ink(g, x(due), y-16, due + ". gün", 18);
        tile(g, pos, y, d*59, 40, "", cols[i]);
        g.line(x(due), y-7, x(due), y+47, C.white, 3);
        if (t > 0.76) {
          const right = x(cursor);
          dash(g, right, y+42, right, L(y+42,282,part(t,0.76,1)), cols[i]);
          if (cursor > due) g.rect(x(due),y,59*(cursor-due)*part(t,0.76,1),40,C.red);
        }
      });
      note(g, "Beyaz çizgi · son teslim günü", t < 0.76 ? "İlk iş hangisi?" : "Sıra · " + order.map(j => "ABC"[j[0]]).join(" → "));
    },
    {
      label: "B’nin teslim günü",
      options: ["4. gün", "9. gün"],
      results: [
        "Teslim tarihine göre sıra B → A → C olur. İşler 2, 6 ve 9. günlerde tamamlanır. Yalnız C bir gün gecikir.",
        "Sıra A → C → B olur. İşler 4, 7 ve 9. günlerde tamamlanır. B tam teslim gününde biter ve hiçbir iş gecikmez.",
      ],
    },
  );
  window.AcelyaScenes.register(book);
})();
