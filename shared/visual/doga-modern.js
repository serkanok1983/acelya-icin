(() => {
  "use strict";
  const { book, tau, mix, phase, seq, fmt, sea, sun, red, sky, pink, white, faint, dim, deep, water } =
    window.DogaCizim;
  const { add, publish } = book();
  add(
    "entropi-ve-istatistiksel-fizik",
    "Aynı sayım kaç düzenden çıkar?",
    "Bir taneciğin tarafını değiştirerek bütün yerleşimleri sırayla kur. Bu bir sayım yöntemi. Her yeni düzeni sağdaki tanecik sayısına göre işaretle.",
    [
      [
        "Bir düzen seç",
        "A, B, C ve D taneciklerinin her biri solda ya da sağda bulunabilir. Dört seçimin sonucunda 2 × 2 × 2 × 2 = 16 yerleşim elde edersin.",
      ],
      [
        "Düzenleri gruplandır",
        "Sağ bölmedeki harfler değişse bile sayıları aynı kalabilir. Böyle düzenlerin işaretleri aynı sütunda üst üste birikir.",
      ],
      [
        "Olasılığı say",
        "İkişer tanecikli bölüşüme altı düzen, hepsinin solda olduğu bölüşüme bir düzen karşılık gelir. Bütün düzenler eş olasılıklıysa bu iki olasılık 6/16 ve 1/16 olur.",
      ],
    ],
    (p, t) => {
      const N = p.choice ? 3 : 4, total = 2 ** N;
      const frame = Math.min(total-1, Math.floor(t * total));
      const k = t * total - frame;
      // Gray sırası, bir yerleşimden ötekine sadece tek taneciği geçirir.
      const gray = n => n ^ (n >> 1);
      const side = (n, i) => (gray(n) >> i) & 1;
      const right = n => seq(N).reduce((acc, i) => acc + side(n,i), 0);
      const counts = seq(N+1).map(() => 0);
      for (let m=0; m<frame; m++) counts[right(m)]++;
      const current = right(frame);
      const color = i => 2 * Math.abs(i - N/2) <= 1 ? sun : sea;
      const X = i => 608 + 58 * (i-N/2);
      p.box(50, 91, 338, 202, deep, faint);
      p.dash(219, 94, 219, 290);
      p.text(132, 63, "Sol", 22, faint);
      p.text(304, 63, "Sağ", 22, faint);
      const q = phase(k, 0, 0.46);
      for (const i of seq(N)) {
        const prev = side(Math.max(0,frame - 1),i), next = side(frame,i);
        const x = 99 + (i%2) * 68 + 169 * mix(prev, next, q);
        const y = 145 + 91 * Math.floor(i/2);
        // Aynı sıradaki diğer taneciğin üstünden veya altından geç.
        const lift = prev !== next ? (i<2 ? -1 : 1) * 36 * Math.sin(Math.PI*q) : 0;
        p.dot(x, y+lift, 17, [sun, sea, red, sky][i]);
        p.text(x, y+lift, "ABCD"[i], 18, deep);
      }
      for (let j=0; j<=N; j++) {
        const x = X(j);
        p.text(x, 291, j, 21, j===current && q===1 ? white : faint);
        for (let i=0; i<counts[j]; i++) p.dot(x, 255-i*26, 10, color(j));
        if (t===1) p.text(x, 65, counts[j]+Number(current===j), 23, color(j));
      }
      const u = phase(k, 0.46, 1);
      if (q===1) {
        p.dot(mix(390,X(current),u), mix(186,255-counts[current]*26,u)-70*Math.sin(u*Math.PI), 10, color(current), white);
      }
      p.text(220, 342, (frame+1) + ". yerleşim   /   " + total, 21);
      p.text(608, 342, "Sağ bölmedeki tanecik sayısı", 19, faint);
    },
    {
      label: "Ayrı ayrı izlenen tanecikler",
      options: ["Dört", "Üç"],
      results: [
        "Dört ayırt edilebilir tanecik için 16 yerleşim vardır. İkişer tanecikli bölüşüm altı yerleşimde çıkar.",
        "Üç tanecikte sekiz yerleşim vardır. Sağda bir veya iki tanecik olması üçer yerleşimle eşit çokluktadır.",
      ],
      captions: [
        null,
        [
          "Üç ayırt edilebilir taneciğin her biri kutunun soluna veya sağına geçebilir.",
          "Sekiz yerleşimi sırayla aç. Her birini sağdaki tanecik sayısına göre yığına ekle.",
          "Üç tanecikte sekiz yerleşim vardır. Sağda bir veya iki tanecik olması üçer yerleşimle eşit çokluktadır.",
        ],
      ],
    },
  );
  add(
    "fotoelektrik",
    "Üç foton, tek bir eşik",
    "Her ışık paketi sodyum yüzeyindeki ayrı bir elektrona ulaşıyor. Sağdaki cetvel bir fotonun enerjisini gösteriyor. Dikey işareti geçmeye ne kadar var?",
    [
      ["Bir fotonu ölç", "Mor ışığın dalga boyu 400 nm. Bir fotonun 3,10 eV enerjisini sodyumun 2,36 eV’luk kopma işiyle karşılaştır."],
      ["Çıkışı izle", "Turkuaz nokta yüzeyden ayrıldığında cetvelin eşik çizgisini geçen bölümüne bak. En hızlı elektronun hareketine en çok bu kadar enerji kalabilir."],
      ["Üçüncüyü bekle", "Fotonlar art arda geldikçe çıkan elektron sayısı değişiyor. Peki her birinin alabileceği en yüksek enerji artıyor mu?"],
    ],
    (p, t) => {
      const high = !p.choice, ink = high ? pink : red;
      const photon = 1239.842 / (high ? 400 : 620), work = 2.36;
      const hits = [0.2, 0.5, 0.8];
      p.text(202, 33, high ? "400 nm  ·  mor" : "620 nm  ·  kırmızı", 25, ink);
      p.box(40, 83, 96, 219, "#204359", sky, 12);
      for (const i of seq(14)) {
        const x = 62 + 43 * (i % 2), y = 101 + 30 * Math.floor(i / 2);
        p.dot(x, y, 10, dim, faint, 1);
        p.line(x - 4, y, x + 4, y, faint, 2);
        p.line(x, y - 4, x, y + 4, faint, 2);
      }
      p.text(90, 331, "Sodyum", 21, sky);
      p.text(270, 331, "Boşluk", 21, faint);
      for (const i of seq(3)) {
        const y = 120 + i * 73, dt = t - hits[i];
        if (dt >= -0.2 && dt < 0) {
          const x = 138 - 1090 * dt;
          const point = u => [x + 32 * u, y + 10 * Math.cos(u * Math.PI / 2) * Math.sin(u * Math.PI * (high ? 5 : 3.23))];
          p.trace(point, -1, 1, ink, 3, 58);
          p.arrow(x + 15, y - 18, x - 15, y - 18, ink, 2, 7);
        }
        if (dt >= 0 && dt < 0.105) {
          p.arc(138, y, 10 + dt * 190, 0, tau, ink, 3 - dt * 20);
        }
        const u = high ? phase(dt, 0, 0.19) : 0;
        if (u > 0) p.dash(143, y, 138 + 240 * u, y, sea);
        const electron = 138 + 240 * u;
        p.dot(electron, y, 10, sea);
        p.line(electron - 5, y, electron + 5, y, deep, 2.5);
      }
      p.box(414, 69, 365, 232, deep, dim, 17);
      p.text(596, 103, "Bir foton  ·  " + (high ? "3,10" : "2,00") + " eV", 24, ink);
      const x = v => 443 + 94 * v;
      p.box(443, 143, 307, 29, dim);
      p.box(443, 143, 94 * Math.min(photon, work), 29, ink);
      if (high) p.box(x(work), 143, 94 * (photon - work), 29, sea);
      p.line(x(work), 130, x(work), 184, white, 3);
      p.text(596, 205, "Kopma işi  ·  2,36 eV", 21);
      p.text(596, 260, high ? "En çok 0,74 eV kalır" : "0,36 eV eksik", 25, high ? sea : sun);
      const n = hits.filter(h => t >= h).length;
      p.text(400, 373, "Gelen foton   " + n + "     ·     Çıkan elektron   " + (high ? n : 0), 23);
    },
    {
      label: "Frekans",
      options: ["Eşik üstü", "Eşik altı"],
      results: [
        "Mor ışıkta üç örnek soğurmanın üçünde de elektron çıktı. Her birine en çok 0,74 eV kaldı. Çizimde kayıp yok, gerçek yüzeylerde her foton elektron çıkaramayabilir.",
        "Üç foton geldi, elektron çıkmadı. Her foton 2,00 eV taşıyor. Ayrı elektronlara aktarılan enerjileri tek bir elektronun hesabında toplayamazsın.",
      ],
      captions: [null, [
        "Kırmızı ışığın dalga boyu 620 nm. Cetvelde bir fotonun 2,00 eV enerjisi kopma çizgisinin solunda bitiyor.",
        "İlk iki foton ayrı elektronlara ulaştı. Yüzeyde beliren halkaların ardından boşluğa geçen bir nokta var mı?",
        "Üçüncü foton da aynı enerjiyi taşıyor. Bu tek fotonlu modelde daha çok foton göndermek, bir fotona eksik olan 0,36 eV’u sağlamıyor.",
      ]],
    },
  );
  add(
    "gorelilik-uzayzaman",
    "Bir ışık darbesiyle zamanı ölç",
    "Aynalar arası yarım ışık yılı. Alttaki ayna ışığı gönderip geri aldığında sayaç bir kez ilerleyecek. Alttaki cetvelde yatay yer değiştirmeyi izle.",
    [
      ["İlk izi bırak", "Saat sağa doğru ışık hızının %60’ıyla gidiyor. Yerdeki gözlemciye göre ışık üst aynaya ulaşıncaya kadar aynanın kendisi de ilerler."],
      ["Üçgeni ölç", "Üst aynaya varışta çizilen üçgende yatay kenar 0,375, düşey kenar 0,5 ışık yılı. Işığın izlediği köşegeni Pisagor bağıntısıyla bul."],
      ["Dönüşü ekle", "İkinci yarıda da ışık 0,625 ışık yılı yol alır. Gönderme ve geri alma yerlerindeki eşzamanlı saatlerin gösterdiği zamanları çıkar."],
    ],
    (p, t) => {
      // Bir ışık yılı 336 birim. İki filmde de t, seçilen gözlemcinin ölçtüğü tam sürenin kesri.
      const ground = !p.choice, L = 336, T = ground ? 1.25 : 1;
      const origin = ground ? 112 : 238, dx = ground ? .75 * L : 0;
      const x = origin + t * dx, y = 266 - .5 * L * (1 - Math.abs(2 * t - 1));
      const half = origin + dx / 2, elapsed = t * T;
      p.text(233, 38, ground ? "Zemindeki saatler" : "Aynanın yanındaki saat", 23);
      // İkinci çerçevede zemin sola gider. Hareket eden bir cetvelin ölçeğini kullanmıyoruz.
      const shift = ground ? 0 : -.6 * L * elapsed;
      for (const i of seq(22)) {
        const xx = 112 + (i - 4) * 31.5 + shift;
        if (xx < 38 || xx > 437) continue;
        p.line(xx, 309, xx - 10, 320, dim, 3);
      }
      p.line(33, 308, 437, 308, faint, 3);
      p.line(38, 80, 437, 80, dim, 1);
      if (ground) {
        p.path([[origin,266],[x,y],[x,266]], null, 0, "#6de1d41e");
        if (t >= .5) {
          p.path([[origin,266],[half,98],[half,266]], null, 0, "#ffd77a27");
          p.dash(half,98,half,266,faint);
          p.path([[half-14,266],[half-14,252],[half,252]],faint,2);
        }
        p.dash(origin,266,x,266,sea);
      }
      p.dash(x,98,x,266,faint);
      const mirror = (a,b) => {
        for (const side of [-1,1]) {
          const yy = side === 1 ? 266 : 98;
          p.box(a-39, yy+side*10-5, 78,10, b ? water : deep, b ? sky : dim);
          p.line(a-36,yy+side*4,a+36,yy+side*4,b ? white : dim, 3);
        }
      };
      if (ground && t > .33) mirror(origin,false);
      mirror(x,true);
      if (t < .5) p.line(origin,266,x,y,sun,4);
      else {
        p.line(origin,266,half,98,sun,4);
        p.line(half,98,x,y,sea,4);
        p.dot(half,98,5,sun);
      }
      p.glow(x,y,11,t < .5 ? sun : sea);
      p.dot(x,y,3,white);
      p.line(origin,301,origin,316,sun,4);
      p.line(origin,308,x,308,sea,4);
      p.dot(x,308,6,sea,white);
      p.text(236,354,"Yatay yer değiştirme  " + fmt(t * dx / L,3) + " ı.y.",21,sea);
      p.box(460,24,317,352,deep,dim,17);
      p.text(618,55,"Işığın aldığı yol",22);
      const leg = ground ? .625 : .5;
      for(const i of [0,1]) {
        const d = leg * phase(t,i/2,(i+1)/2), col = i ? sea : sun, yy = 102 + i * 80;
        p.text(485,yy,i ? "Dönüş" : "Gidiş",20,faint,"left");
        p.text(752,yy,fmt(d,3)+" ı.y.",22,col,"right");
        p.box(486,yy+19,264,10,dim);
        p.box(486,yy+19,d*400,10,col);
        p.line(686,yy+14,686,yy+34,white,2);
      }
      p.text(618,247,"Beyaz çizgi  0,5 ışık yılı",19,faint);
      p.line(488,276,750,276,dim,2);
      p.text(618,306,"Geçen süre",20,faint);
      p.text(618,344,fmt(elapsed,3)+" yıl",30,white);
    },
    {
      label: "Saati izleyen gözlemci",
      options: ["Zeminde duran", "Saatle birlikte giden"],
      results: [
        "Işık ilk aynaya 0,75 ışık yılı ileride döndü. Eğik yolun iki parçası 0,625’er ışık yılı. Yerdeki saatlere göre bir tam gidiş dönüş 1,25 yıl sürdü.",
        "Gönderme ve geri alma aynı yerde oldu. Işık yukarı ve aşağı 0,5’er ışık yılı gitti. Aynayla birlikte giden saatte 1 yıl geçti.",
      ],
      captions: [null, [
        "Alt aynanın yanında gidiyorsun. Yerdeki çizgiler sola kayıyor. Işık ilk işaretin üzerinden ayrılırken aynaların birbirine göre konumu nasıl değişiyor?",
        "Üst aynaya vardığında ışık yarım ışık yılı yol aldı. Gidiş şeridinin ucu beyaz çizgide. Geri dönerken bu kez hangi çizgiyi izleyecek?",
        "Dönüş izi gidiş izini örtüyor. Yarım ışık yılı yukarı, yarım ışık yılı aşağı. Tek saatin iki okumasını çıkardığında bir yıl bulursun.",
      ]],
    },
  );
  add(
    "ideal-gaz",
    "Duvara çarpan izleri sıklaştır",
    "Aynı sayıda tanecik ve aynı sıcaklıkta piston içeri ilerler. Her çarpışmada duvarın aldığı darbeyi izle.",
    [
      [
        "Hacmi gör",
        "Noktalar gazın tamamını temsil eden örnek taneciklerdir. Hareket yönleri duvarda tersine döner.",
      ],
      [
        "Sınırı yaklaştır",
        "Piston kullanılabilir hacmi azaltır. Aynı sıcaklıkta ortalama molekül hızının ölçeği korunur.",
      ],
      [
        "Basıncı karşılaştır",
        "Daha küçük hacimde aynı sayıda tanecik duvarlara daha sık çarpar. Sabit sıcaklıktaki ideal gazda hacim yarıya indiğinde basınç iki katına çıkar.",
      ],
    ],
    (p, t) => {
      const width = 430 * (1 - (p.choice ? 0.25 : 0.5) * t),
        x = 160,
        y = 105,
        h = 165,
        fold = (u) => 1 - Math.abs((u % 2) - 1);
      p.box(x, y, width, h, deep, faint);
      p.box(x + width - 2, y - 12, 16, h + 24, sky);
      p.line(x + width + 10, y + h / 2, 701, y + h / 2, faint, 8);
      for (let i = 0; i < 27; i++) {
        const px =
            x +
            9 +
            (width - 18) *
              fold(
                i * 0.619 +
                  (p.choice ? 4.8 : 2.4) *
                    Math.log(1 / (1 - (p.choice ? 0.25 : 0.5) * t)) *
                    (1 + (i % 3) / 3),
              ),
          py = y + 9 + (h - 18) * fold(i * 0.371 + t * (1.25 + (i % 4) * 0.19));
        p.dot(px, py, 4, i % 6 ? sea : sun);
        if (px > x + width - 16) p.dot(x + width - 3, py, 5, sun);
      }
      p.text(
        394,
        330,
        "V / V₀ = " +
          fmt(1 - (p.choice ? 0.25 : 0.5) * t, 2) +
          "      p / p₀ = " +
          fmt(1 / (1 - (p.choice ? 0.25 : 0.5) * t), 2),
        23,
        white,
      );
    },
    {
      label: "İzotermal sıkıştırma sonundaki hacim",
      options: ["İlk hacmin yarısı", "İlk hacmin dörtte üçü"],
      results: [
        "Sıcaklık ve tanecik sayısı sabitken hacim yarıya düştüğünde basınç iki kat olur.",
        "Hacim ilk değerin dörtte üçünde kalınca son basınç başlangıcın 4/3 katıdır.",
      ],
      captions: [
        null,
        [
          "Her iki kaptaki başlangıç hacmi, sıcaklık ve tanecik sayısı aynıdır.",
          "Piston başlangıç hacminin dörtte birini süpürür. Duvara ulaşan tanecik izlerini takip et.",
          "Hacim ilk değerin dörtte üçünde kalınca son basınç başlangıcın 4/3 katıdır.",
        ],
      ],
    },
  );
  add(
    "kara-cisim-isimasi",
    "Tepe yer değiştirirken güç ne oluyor?",
    "İki eğriyi tepeleri aynı yükseklikte olacak biçimde çizdik. Noktalı eğri 3.400 K’de kalıyor. Her kutu başlangıçta birim yüzeyden yayılan toplam gücü temsil ediyor.",
    [
      ["Başlangıç izini bul", "İlk tepe 852 nm’de, görünür kuşağın sağında. Sıcaklık artarken renk kuşağına ilk hangi taraftan girdiğini izle."],
      ["İki cetveli oku", "Tepeye kadar olan dalga boyu kısalıyor. Sağda ise kutular birer birer doluyor. Sıcaklık 5.100 K’ye geldiğinde iki ölçü de başlangıcın kaç katı?"],
      ["Gücü say", "Sıcaklık iki katına çıktı. Dört satırdaki kutuların hepsini say. Aynı değişim için tepe dalga boyu hangi oranda küçüldü?"],
    ],
    (p, t) => {
      const ratio = 1 + t * (p.choice ? 0.5 : 1), T = ratio * 3400;
      const peak = 2897772 / T, power = ratio ** 4;
      const x = l => 34 + 488 * (l - 200) / 1000;
      const y = (l, temp) => {
        const scale = w => w ** -5 / Math.expm1(14387769 / (w * temp));
        return 277 - 173 * scale(l) / scale(2897772 / temp);
      };
      p.text(145, 36, fmt(T, 0) + " K", 27, sun);
      p.text(374, 36, "Tepe   " + fmt(peak, 0) + " nm", 25, sea);
      const g = p.c.createLinearGradient(x(380), 0, x(780), 0);
      for (const [k, col] of [[0, "#7844c6"], [.14, "#534bed"], [.25, "#338ad7"], [.37, "#26cb89"], [.5, "#e6d74b"], [.6, "#ff9732"], [.77, "#ea433d"], [1, "#922939"]])
        g.addColorStop(k, col);
      p.box(x(380), 281, x(780) - x(380), 13, g, null, 0);
      p.c.save();
      p.c.globalAlpha = 0.2;
      p.box(x(380), 77, x(780) - x(380), 200, g, null, 0);
      p.c.restore();
      p.line(34, 278, 522, 278, faint, 2);
      for (let l = 200; l <= 1200; l += 200) {
        p.line(x(l), 295, x(l), 301, faint, 2);
        p.text(x(l), 319, fmt(l, 0), 19, faint);
      }
      p.text(280, 365, "Dalga boyu (nm)", 21);
      p.c.save();
      p.c.setLineDash([5, 9]);
      p.trace(l => [x(l), y(l, 3400)], 200, 1200, faint, 3, 128);
      p.c.restore();
      p.trace(l => [x(l), y(l, T)], 200, 1200, sea, 4, 144);
      p.line(x(peak), 105, x(peak), 293, sun, 2);
      p.dot(x(peak), 104, 8, sun, deep, 2);
      p.box(558, 66, 219, 283, deep, dim, 15);
      p.text(668, 99, "Toplam güç", 22);
      for (const i of seq(16)) {
        const X = 585 + i % 4 * 43, Y = 241 - Math.floor(i / 4) * 39;
        p.box(X, Y, 36, 32, dim);
        const h = 32 * phase(power - i, 0, 1);
        if (h > 0) p.box(X, Y + 32 - h, 36, h, i ? sun : white);
      }
      p.text(668, 310, fmt(power, 2) + " kat", 26, sun);
    },
    {
      label: "Son sıcaklık",
      options: ["6.800 K", "5.100 K"],
      results: [
        "Tepe 852 nm’den 426 nm’ye kaydı. Sıcaklık iki katına çıkınca birim yüzeyden yayılan toplam güç 16 katına ulaştı.",
        "Tepe 852 nm’den 568 nm’ye kaydı. Sıcaklık 1,5 katına çıkınca birim yüzeyden yayılan toplam güç yaklaşık 5,06 katına ulaştı.",
      ],
      captions: [null, [
        "Başlangıçta 3.400 K’de tepe kızılötesinde. Tepe hareket ederken kesikli çizgi başlangıçtaki dağılımı koruyor.",
        "İki tepeyi karşılaştır. Eğriler eşit yükseklikte çizildiği için güçteki artışı sağdaki kutulardan okumalısın.",
        "Tepe 568 nm’de duruyor. Eğride bu noktanın iki yanındaki dalga boylarından da ışık geldiğini nasıl anlarsın?",
      ]],
    },
  );
  add(
    "kepler-yasalari",
    "Bir gezegen, iki eşit süre",
    "Aynı yörüngenin iki kaydını üst üste izle. Sarı iz Güneş’e en yakın yerden, turkuaz iz en uzak yerden başlıyor. Küçük beyaz noktalar eşit zaman aralıklarını gösteriyor.",
    [
      ["İki kaydı başlat", "İki çekim arasında yarım tur var. Sarı iz kısa bir yarıçapla başlıyor. İlk beyaz noktaların aralıklarını karşılaştır."],
      ["Yayları aç", "Her yayı sağda düz bir şerit gibi ölç. Turkuaz yarıçap daha uzun, fakat daha dar bir açı tarıyor. Sence bu iki etki birbirini ne ölçüde dengeler?"],
      ["Dilimleri ölç", "Her çekim bir turun sekizde biri kadar sürdü. Renkli dilimlerin alanını bütün elipsin alanına böl. Yayları da aynı oranda mı?"],
    ],
    (p,t) => {
      const e = p.choice ? 0 : .5, a = 155, b = a * Math.sqrt(1-e*e);
      const cx=202, cy=200, sunX=cx+a*e;
      // İki kaydın zamanı aynı oranda ilerler. Her ikisinde de M = E − e sin E.
      const anomaly = m => {
        let E=m;
        for(let j=0;j<6;++j) E-=(E-e*Math.sin(E)-m)/(1-e*Math.cos(E));
        return E;
      };
      const pos = E => [cx+a*Math.cos(E),cy-b*Math.sin(E)];
      for(const j of seq(44)) p.dot(25+(j*107)%367,17+(j*53)%361,j%3===0?1.6:1,dim);
      p.ellipse(cx,cy,a,b,null,faint,2);
      p.line(cx-a-16,cy,cx+a+16,cy,dim,1);
      p.line(cx,cy-6,cx,cy+6,faint,2);
      p.text(590,36,"Turun geçen kısmı   %" + fmt(t*12.5,2),22);
      for (const k of [0,1]) {
        const m0 = Math.PI*k, M=m0+tau*t/8, end=anomaly(M);
        const col = k?sea:sun, y=86+146*k;
        const path=seq(65).map(j=>pos(mix(m0,end,j/64)));
        const arc=path.reduce((s,v,j)=>j ? s+Math.hypot(v[0]-path[j-1][0],v[1]-path[j-1][1]) : 0,0);
        const area=(end-e*Math.sin(end)-m0)/tau;
        p.path([[sunX,cy],...path],null,0,col+"40");
        p.line(sunX,cy,...path[0],col,2);
        p.line(sunX,cy,...pos(end),col,2);
        p.path(path,col,5);
        for (let j=0;j<=t*8;j++) p.dot(...pos(anomaly(m0+tau*j/64)),3.8,white);
        const [x,y1]=pos(end);
        p.glow(x,y1,13,col);
        p.dot(x,y1,7,col,white);
        p.text(420,y,p.choice ? (k ? "Soldan" : "Sağdan") : (k ? "Günöteden" : "Günberiden"),22,col,"left");
        p.text(765,y,fmt(arc/a,3)+" AU",22,white,"right");
        p.box(420,y+21,344,13,deep,dim);
        p.box(420,y+21,arc/a*244,13,col);
        for(let j=1;j<=5;j++)p.line(420+61*j,y+19,420+61*j,y+36,white,1.5);
        p.text(420,y+64,"Alan payı",20,faint,"left");
        p.text(765,y+64,"%"+fmt(area*100,2),22,col,"right");
        for(let j=0;j<8;j++) {
          p.box(420+43*j,y+86,38,15,deep,dim);
          p.box(420+43*j,y+86,38*phase(64*area,j,j+1),15,col);
        }
      }
      p.glow(sunX,cy,17,sun);
      p.dot(sunX-2,cy-2,6,white);
      p.text(590,366,"Yayda her aralık  0,25 AU",20,faint);
    },
    {
      label:"Yörünge biçimi",
      options:["Dışmerkezlik 0,5","Dairesel yörünge"],
      results:[
        "Sarı yay daha uzun. İki dilimin de alanı elipsin %12,5’i. Güneş’e yakın geçişteki kısa yarıçapı gezegenin daha geniş bir açı taraması dengeliyor.",
        "Yıldız çemberin merkezinde. İki iz de 45° dönüp yaklaşık 0,785 AU uzadı. İki dilim de dairenin %12,5’ini kaplıyor.",
      ],
      captions:[null,[
        "Aynı gezegeni çemberin karşılıklı iki noktasında filme al. Güneş artık merkezde. Her iki kayıt için başlangıç uzaklığı 1 astronomik birim (AU).",
        "Beyaz işaretlerin aralıklarını karşılaştır. Yarıçap sabitken eşit sürelerde eşit açılar taranıyor. İki yay ölçüsü nasıl değişiyor?",
        "Bir tam tur 360°. İki çekimde de aynı süre geçti. Çember üzerindeki izlerin uzunluğunu ve her bir dilimin alan payını oku.",
      ]],
    },
  );
  add(
    "kuantum-dalga",
    "Genişleyen bir dalga paketi",
    "Bu kez parçacığı sınırlayan duvarlar yok. Serbest paket ilerlerken sarı aralığın genişliğini ve eğrinin tepe yüksekliğini karşılaştır.",
    [
      [
        "Bir bölgeye yoğunlaştır",
        "Başlangıçta olasılık yoğunluğu dar bir bölgededir. Parlak bölge yüksek yoğunluğu temsil eder.",
      ],
      ["Serbest bırak", "Momentum bileşenleri farklı fazlarla ilerledikçe paket genişler."],
      [
        "Alanı koru",
        "Tepe alçalırken paket genişler. Tüm eğrinin altındaki alan birdir. Merkezin iki yanında birer standart sapmaya uzanan sarı aralık da dağılımın hep aynı payını kapsar.",
      ],
    ],
    (p, t) => {
      const s0 = p.choice ? 80 : 40,
        sig = s0 * Math.sqrt(1 + (2.4 * t * (40 / s0) ** 2) ** 2),
        mu = 259 + 170 * t,
        gauss = (x) => (40 / sig) * Math.exp(-0.5 * ((x - mu) / sig) ** 2);
      for (let j = 0; j < 184; j++) {
        const x = 80 + j * 3.5,
          col = Math.round(25 + 200 * gauss(x));
        p.box(x, 95, 3.6, 50, `rgb(37 ${col} ${Math.min(240, col + 20)})`, null, 0);
      }
      const pts = seq(161).map((i) => [80 + i * 4, 299 - 110 * gauss(80 + i * 4)]);
      p.path([[80, 299], ...pts, [720, 299]], null, 0, water);
      const bound = (x) => 299 - 110 * gauss(x);
      const band = seq(49).map(i => {
        const x = mu + sig * (i / 24 - 1);
        return [x, bound(x)];
      });
      p.path([[mu - sig, 299], ...band, [mu + sig, 299]], null, 0, "#ffd77a55");
      p.line(mu - sig, 299, mu + sig, 299, sun, 4);
      p.dash(mu, bound(mu), mu, 299, sun);
      p.text(400, 51, "Başlangıca göre genişlik × " + fmt(sig / s0, 2), 22, sun);
      p.path(pts, sea, 3);
      p.text(400, 336, "Konum olasılık yoğunluğu", 21, sea);
    },
    {
      label: "Başlangıç paketinin genişliği",
      options: ["Dar paket", "İki kat geniş paket"],
      captions: [
        null,
        [
          "İkinci paket iki kat geniş başlar. Toplam olasılığı korumak için yoğunluk tepesi daha alçaktır.",
          "İki başlangıç genişliğini aynı süre ilerleterek tepedeki düşüş ve tabandaki genişlemeyi karşılaştır.",
          "İlk genişliğe göre yayılma bu kez daha yavaş. Sarı aralık her iki örnekte de merkezin iki yanında birer standart sapmaya uzanır ve aynı olasılığı kapsar.",
        ],
      ],
      results: [
        "Başlangıçta dar olan serbest Gauss paketi daha hızlı yayılır.",
        "Başlangıç genişliği iki katına çıkınca göreli yayılma daha yavaştır. Aynı olasılık daha geniş alana dağıldığı için ilk tepe daha alçaktır.",
      ],
    },
  );
  add(
    "kuantum-mekanigi",
    "Bir kutuda tek tek beliren noktalar",
    "Aynı durumu yeniden hazırlayıp her seferinde bir kez konum ölç. Ortadaki dar şeritte kaç nokta birikeceğini sarı eğriden kestirmeye çalış.",
    [
      [
        "Kutuyu seç",
        "İki duvar arasındaki sarı eğri olasılık yoğunluğunu gösterir. Kesikli çizgi kuyunun ortasını işaretler. Eğrinin tabana değdiği noktalara dikkat et.",
      ],
      [
        "Noktaları biriktir",
        "Her noktanın yatay konumu tek bir ölçümü gösterir. Düşeydeki dağılım yalnızca izleri ayırmak içindir. Ortadaki şerit kuyunun beşte birini kaplar.",
      ],
      [
        "Sıklığı karşılaştır",
        "Sarı eğrinin yüksek olduğu yerlerde daha çok iz birikir. Bir düğümde yoğunluk sıfır olsa bile çevresindeki sonlu genişlikteki şeride noktalar düşebilir.",
      ],
    ],
    (p, t) => {
      const n = p.choice ? 1 : 2;
      const xx = (u) => 125 + 550 * u;
      p.box(xx(0.4), 75, 110, 231, "#ffd77a19", null, 0);
      p.dash(400, 74, 400, 306, faint);
      p.line(125, 197, 675, 197, dim);
      p.text(400, 42, "Merkez şeridi · kuyu genişliğinin ⅕’i", 20, sun);
      p.line(125, 77, 125, 306, sky, 5);
      p.line(675, 77, 675, 306, sky, 5);
      p.trace((u) => [xx(u), 197 - 90 * Math.sin(n * Math.PI * u) ** 2], 0, 1, sun, 3);
      const m = Math.floor(t * 180);
      let count = 0;
      for (let j = 0; j < m; j++) {
        const v = (j * 0.61803398875 + 0.19) % 1;
        let lo = 0,
          hi = 1;
        for (let k = 0; k < 13; k++) {
          const u = (lo + hi) / 2;
          if (u - Math.sin(2 * n * Math.PI * u) / (2 * n * Math.PI) < v) lo = u;
          else hi = u;
        }
        const u = (lo + hi) / 2, middle = u >= 0.4 && u < 0.6;
        if (middle) count++;
        p.dot(xx(u), 237 + 48 * ((j * 0.4142) % 1), 3.3, middle ? sun : sea);
      }
      p.text(238, 341, m + " ölçüm · n = " + n, 21);
      p.text(551, 341, "Şeritte " + count + " iz", 21, sun);
    },
    {
      label: "Durağan durum",
      options: ["İkinci", "Temel"],
      results: [
        "180 konum ölçümünün izleri iki bölgede yoğunlaşır. Kuyunun ortasındaki düğümde olasılık yoğunluğu sıfıra iner.",
        "İzler kuyunun ortasında yoğunlaşır. Olasılık eğrisinin tek tepesi merkezde, sıfırları iki duvardadır.",
      ],
    },
  );
  add(
    "lazer-ve-uyarilmis-salim",
    "Bir ışık paketi ne zaman eş bulur?",
    "Uyarılmış tek bir atomun yanından enerjisini seçtiğin bir ışık paketi geçsin.",
    [
      [
        "Üst düzeyi doldur",
        "Atom başlangıçta daha yüksek enerji düzeyindedir. Çizimde iki yatay basamak bu enerji farkını gösterir.",
      ],
      ["Paket geçsin", "Uygun frekanstaki gelen alan, atomun alt düzeye geçişini uyarabilir."],
      [
        "Çıkıştaki paketleri say",
        "İkinci paketin enerjisini atom sağlıyor. İki paketin tepeleri aynı hizada. Ayrı ayrı sayabilmen için çizimde aralarına biraz mesafe koyduk.",
      ],
    ],
    (p, t) => {
      const level = p.choice ? 0 : phase(t, 0.4, 0.52),
        x = 110 + 572 * t;
      p.line(327, 90, 455, 90, sky, 3);
      p.line(327, 192, 455, 192, sea, 3);
      p.text(391, 55, "Üst düzey", 22, sky);
      p.text(391, 231, "Alt düzey", 22, sea);
      p.glow(391, 90 + 102 * level, 14, sun);
      if (level > 0) p.arrow(302, 90, 302, 90 + 102 * level, sun, 3);
      const pulse = (X, Y, col) =>
        p.trace(
          (u) => [X + 54 * u, Y + 11 * Math.sin(tau * (p.choice ? 2 : 3) * u) * Math.sin(Math.PI * u)],
          0,
          1,
          col,
          3,
          48,
        );
      pulse(x, 142, sky);
      if (!p.choice && t > 0.6) pulse(x, 142 + 44 * phase(t, 0.6, 0.75), sea);
      p.text(
        390,
        335,
        t < 0.5
          ? "Gelen alan ve uyarılmış atom"
          : p.choice
            ? "Tek paket · üst düzey korunur"
            : "Aynı yönde, aynı fazda katkı",
        22,
        white,
      );
    },
    {
      label: "Gelen paketin enerji uyumu",
      options: ["Geçişe uyumlu", "Geçişten uzakta"],
      results: [
        "İdeal iki düzeyli şemada uyumlu paket uyarılmış atomun alt düzeye inmesine eşlik eder.",
        "Geçişten uzaktaki paket bu ideal örnekte uyarılmış salım doğurmaz. Atom üst düzeyde ve tek paket yolda kalır.",
      ],
      captions: [
        null,
        [
          "Atom iki koşulda da üst enerji düzeyindedir.",
          "Gelen paketin enerjisi bu ideal geçişin aralığından uzaktadır.",
          "Geçişten uzaktaki paket bu ideal örnekte uyarılmış salım doğurmaz. Atom üst düzeyde ve tek paket yolda kalır.",
        ],
      ],
    },
  );
  add(
    "nukleer-fizik",
    "Proton sayısı aynı, kütle sayısı farklı",
    "Seçtiğin elementin iki çekirdeğini sayım panosunda karşılaştır. Önce kırmızı protonları eşleştir. Sonra mavi nötronların hangi sütunda arttığına bak.",
    [
      [
        "Protonları seç",
        "Her çekirdekte altı mercan renkli proton bulunur. Proton sayısı elementi belirler.",
      ],
      [
        "Nötronları ekle",
        "Solda altı, sağda yedi nötron var. Beyaz çerçeve, sağdaki çekirdeğin fazladan nötronunu gösterir. Sıralar saymayı kolaylaştırır, gerçek çekirdek düzenini göstermez.",
      ],
      [
        "İzotopu tanı",
        "Karbon-12 ile karbon-13 aynı elementin farklı izotoplarıdır. Kütle sayıları bir nötron kadar farklıdır.",
      ],
    ],
    (p, t) => {
      const protons = p.choice ? 8 : 6;
      for (const [cx, n] of [
        [246, p.choice ? 8 : 6],
        [552, p.choice ? 10 : 7],
      ]) {
        const name = p.choice ? "Oksijen" : "Karbon";
        p.box(cx - 138, 45, 276, 275, deep, dim, 16);
        let counted = 0;
        for (const [total, offset, color, title] of [[protons, 94, red, "Proton"], [n, 196, sky, "Nötron"]]) {
          const progress = color === red ? phase(t, 0, 0.29) : phase(t, 0.3, 0.87);
          const value = Math.floor(progress * total);
          counted += value;
          p.text(cx, offset - 23, title + " · " + value, 19, color);
          for (const j of seq(total)) {
            const scale = phase(progress * total, j, j + 1);
            const pos = cx - 88 + j % 5 * 44, y = offset + 11 + Math.floor(j / 5) * 35;
            p.dot(pos, y, 12, dim);
            p.dot(pos, y, 12 * scale, color);
            if (color === sky && j >= protons && scale === 1) p.dot(pos, y, 16, null, white);
          }
        }
        p.text(cx, 289, counted === protons + n ? name + "–" + counted : "Sayılan · " + counted, 21, white);
      }
      p.text(400, 356, "Kütle sayısı = proton sayısı + nötron sayısı", 20, white);
    },
    {
      label: "İzotop çiftinin elementi",
      options: ["Karbon", "Oksijen"],
      results: [
        "Altışar proton ve sırasıyla altı, yedi nötron karbon-12 ile karbon-13’ü verir.",
        "Sekizer proton ve sırasıyla sekiz, on nötron oksijen-16 ile oksijen-18’i verir. Bir elementin izotoplarında proton sayısı sabittir.",
      ],
      captions: [
        null,
        [
          "İki çekirdeğe de sekiz proton yerleştir. Elementi bu sayı belirler.",
          "Solda sekiz, sağda on nötron say. Beyaz çerçeveler sağdaki iki fazla nötronu çevreliyor.",
          "Sekizer proton ve sırasıyla sekiz, on nötron oksijen-16 ile oksijen-18’i verir. Bir elementin izotoplarında proton sayısı sabittir.",
        ],
      ],
    },
  );
  // Aynı örneği yeniden oynatabilmek için bozunma anlarını bir kez üret.
  // Zaman birimi yarı ömür. P(T > u) = 2^(-u).
  let state = 3;
  const lifetimes = seq(112).map(() => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return -Math.log2((state + 0.5) / 4294967296);
  });
  const events = [...lifetimes].sort((a, b) => a - b);
  add(
    "radyoaktif-bozunma",
    "Yarı ömür dolunca tam 56 mı kalır?",
    "112 çekirdeğin bir örnek sayımını izle. Sarı eğri, aynı deneyi çok kez tekrarladığında bekleyeceğin ortalamayı gösteriyor. Tek sayımın turkuaz iziyle nerelerde kesişiyor?",
    [
      ["İlk değişimi yakala", "Parlak noktalar başlangıçtaki türden kalan çekirdekler. Biri dönüştüğünde turkuaz basamak tek bir birim iner. İki iniş arasındaki süreler eşit mi?"],
      ["Yarıda dur", "Saatin yarısında bir yarı ömür geçti. 112’nin yarısını bul. Tek sayımda bundan kaç eksik ya da fazla çekirdek var?"],
      ["Kalanı yeniden yarıla", "İkinci yarı ömürde beklenen azalmayı hesaplarken 112 ile mi, ilk aralığın sonunda beklenen 56 ile mi başlamalısın?"],
    ],
    (p, t) => {
      const span = p.choice ? 1 : 2, h = span * t;
      const n = lifetimes.filter(v => v > h).length;
      const expected = u => 112 * 2 ** -u;
      p.text(211, 36, "Tek sayım   " + n, 26, sea);
      p.text(604, 36, "Beklenen   " + fmt(expected(h)), 26, sun);
      for (const [i, end] of lifetimes.entries()) {
        const x = 32 + i % 14 * 28, y = 85 + 30 * Math.floor(i / 14), age = h - end;
        if (age < 0) {
          p.dot(x, y, 8, sea);
          p.dot(x - 2, y - 2, 3, "#c1fff0");
        } else {
          p.dot(x, y, 4, dim);
          if (age < 0.09) {
            const v = age / 0.09;
            p.arc(x, y, 5 + v * 10, 0, tau, white, 2.5 * (1 - v));
          }
        }
      }
      const x = v => 475 + v * 290 / span, y = m => 310 - 2 * m;
      for (const k of [112, 56, 28]) {
        p.text(459, y(k), k, 19, faint, "right");
        p.dash(473, y(k), 765, y(k));
      }
      p.dash(620, 86, 620, 310, dim);
      p.line(475, 310, 765, 310, dim);
      p.trace(u => [x(u), y(expected(u))], 0, h, sun, 3, 65);
      const stairs = [[475, 86]];
      for (let i = 0; i < 112 - n; i++) {
        const X = x(events[i]);
        stairs.push([X, y(112 - i)], [X, y(111 - i)]);
      }
      p.path([...stairs, [x(h), y(n)]], sea, 2.5);
      p.dot(x(h), y(expected(h)), 5, sun);
      p.dot(x(h), y(n), 5, sea, deep, 1);
      p.text(475, 335, "0", 18, faint);
      p.text(620, 335, fmt(span / 2), 18, faint);
      p.text(765, 335, span, 18, faint);
      p.text(205, 356, "Dönüşen   " + (112 - n), 22, faint);
      p.text(615, 371, fmt(h, 2) + " yarı ömür geçti", 21);
    },
    {
      label: "Aynı gözlem süresindeki yarılanma",
      options: ["İki yarı ömür", "Bir yarı ömür"],
      results: [
        "İki yarı ömrün sonunda beklenen sayı 28, bu örnekte kalan 25. Bir yarı ömrün sonunda ise beklenenden dört fazla çekirdek kalmıştı.",
        "Bir yarı ömür sonunda ortalama 56 çekirdek kalmasını bekleriz. Aynı rastgele sayıları kullanan bu örnekte 60 kaldı. Bu, öteki koşulun tam ortasındaki sayımla aynı.",
      ],
      captions: [null, [
        "Yarı ömrü iki kat uzun bir tür seçtin. Başlangıç sayısı ve gözlem süresi aynı. Basamaklar bu kez zaman ekseninin ne kadarını kaplıyor?",
        "Sürenin ortasında yarım yarı ömür geçti. Bu noktada sarı eğri 56 çizgisinin üzerinde mi, altında mı?",
        "Sürenin sonu ilk koşuldaki orta ana denk geliyor. Tek sayımı da ortalamayı da o kareyle karşılaştır.",
      ]],
    },
  );
  add(
    "termodinamik",
    "Pistonun dışarıya verdiği iş",
    "Aynı miktar ideal gaz sabit basınçta genleşsin. Pistonun yer değiştirmesiyle basınç–hacim düzlemindeki alanı eşleştir.",
    [
      [
        "Pistonun yükü",
        "Burada gazın çevreye yaptığı işi pozitif sayıyoruz. Genleşirken gazın hacmi artar. Sıkıştırmada ise hacim değişimi ve bu kuralla hesaplanan iş negatiftir.",
      ],
      ["Gaz yer açar", "Kesit sabit. Piston yükseldikçe alttaki yeni hacim turkuaza boyanıyor. Sağdaki dikdörtgenin genişliği de aynı hacim artışını izliyor."],
      [
        "Alanı işe bağla",
        "Dikdörtgenin alanı, basınç ile hacim artışının çarpımıdır. Bir kilopaskal ile bir litrenin çarpımı bir joule eder. Dikdörtgenin boyu yarıya inerse işe ne olur?",
      ],
    ],
    (p, t) => {
      const top = 220 - 100 * t;
      p.box(138, top, 164, 299 - top, water);
      p.box(138, top, 164, 220 - top, "#337a78");
      p.dash(138, 220, 302, 220, sea);
      const pressure = p.choice ? 50 : 100;
      p.text(220, 342, "Ek hacim  " + fmt(t,2) + " L", 21, sea);
      p.path(
        [
          [137, 79],
          [137, 300],
          [303, 300],
          [303, 79],
        ],
        faint,
        4,
      );
      p.box(130, top - 9, 180, 12, sky);
      p.line(220, top - 9, 220, top - 49, faint, 6);
      p.arrow(336, top + 7, 336, top - 32, sun);
      p.line(447, 296, 695, 296, faint);
      p.line(447, 296, 447, 84, faint);
      const barY = p.choice ? 229.5 : 166;
      p.box(479, barY, 177 * t, 293 - barY, water);
      p.line(479, barY, 479 + 177 * t, barY, sun, 4);
      p.dot(479 + 177 * t, barY, 6, sun);
      p.text(668, 325, "Hacim", 18, faint);
      p.text(461, 66, "Basınç", 18, faint);
      p.text(563, barY - 23, pressure + " kPa", 21, sun);
      p.text(400, 381, "Gazın yaptığı iş  +" + fmt(pressure * t, 1) + " J", 21);
      p.dash(479 + 177 * t, barY, 479 + 177 * t, 293, sea);
    },
    {
      label: "Genişleme boyunca sabit dış basınç",
      options: ["Yüksek basınç", "Yarı basınç"],
      results: [
        "Gaz 100 kPa basınca karşı 1 litre genleşir. Dikdörtgenin alanı gazın yaptığı 100 J işi gösterir.",
        "Hacim yine 1 litre artar. Basınç 50 kPa olduğunda alan yarıya iner ve gaz 50 J iş yapar.",
      ],
    },
  );
  add(
    "yenilenebilir-enerji",
    "Rüzgâr kesitinden geçen enerji",
    "Aynı sürede türbin düzleminden geçen hava parçalarını say. Daha hızlı rüzgâr hem daha çok kütle hem her parçada daha çok hareket enerjisi taşır.",
    [
      [
        "Düzlemi tanı",
        "Aynı büyüklükteki hava paketlerini izle. Birim zamanda geçen kütle hızla orantılı. Sağdaki her sıra, aynı kütleyi temsil ediyor.",
      ],
      [
        "Bir kilogramı izle",
        "Bir kilogram havanın hareket enerjisi hızın karesiyle orantılı. Hız iki katına çıkarsa bir sıradaki enerji kutularının sayısı kaça çıkar?",
      ],
      [
        "Çarpanları birleştir",
        "Sıra sayısını bir sıradaki kutu sayısıyla çarp. Bu, rüzgârın taşıdığı gücün referansa oranı. Türbinin elektrik çıkışını bulmak için verimini ve çalışma sınırlarını da bilmek gerekir.",
      ],
    ],
    (p, t) => {
      const v = p.choice ? 2 : 1,
        x = 244,
        y = 181;
      p.line(x, y, x, 315, faint, 6);
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 9; i++) {
          const q = (i / 9 + t * (4 / 9) * v + j * 0.033) % 1;
          p.line(55 + 376 * q, 100 + j * 38, 55 + 376 * q + 9, 100 + j * 38, sky, 2);
        }
      for (let k = 0; k < 3; k++) {
        const a = tau * (t * v + k / 3),
          X = x + 85 * Math.cos(a),
          Y = y + 85 * Math.sin(a);
        p.path(
          [
            [x, y],
            [x + 16 * Math.cos(a + 0.7), y + 16 * Math.sin(a + 0.7)],
            [X, Y],
            [x + 29 * Math.cos(a - 0.2), y + 29 * Math.sin(a - 0.2)],
          ],
          sea,
          1,
          sea,
        );
      }
      p.dot(x, y, 9, white);
      p.text(595, 77, "Kütle akışı ×" + v, 22, sky);
      p.text(595, 111, "Birim kütlede enerji ×" + v ** 2, 19, sea);
      for (let j = 0; j < v; j++) {
        const rowY = 150 + j * 60;
        p.line(474, rowY + 24, 498, rowY + 24, sky, 5);
        for (let k = 0; k < v ** 2; k++) {
          const left = 509 + 48 * k;
          p.box(left, rowY, 40, 47, deep, dim);
          const f = phase(t, 0.18 + 0.12 * k, 0.54 + 0.12 * k);
          if (f) p.box(left, rowY + 47 * (1 - f), 40, 47 * f, sea);
        }
      }
      p.text(595, 294, v + " × " + v ** 2 + " = " + v ** 3, 24);
      p.text(395, 350, "Hız " + v + " kat  ·  Taşınan güç " + v ** 3 + " kat", 22, sun);
    },
    {
      label: "Rüzgâr hızı",
      options: ["Referans", "İki katı"],
      results: [
        "Referans hızında tek sıra ve tek enerji kutusu var. Bu gücü karşılaştırma için bir birim kabul ediyoruz.",
        "Hız iki katına çıktığında aynı sürede geçen hava kütlesi iki, birim kütlenin kinetik enerjisi dört katına çıkar. Taşınan güç sekiz kat olur.",
      ],
    },
  );
  publish();
})();
