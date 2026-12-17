/* Canlı sistemlerde tek bir izden popülasyon ve doku ölçeğine. */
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
    pink,
    white,
    faint,
    dim,
    deep,
    water,
    stone,
  } = window.DogaCizim;
  const { add, publish } = book();
  function leaf(p, x, y, s, col = sea) {
    p.c.save();
    p.c.translate(x, y);
    p.c.rotate(-0.35);
    const edge = (u, side) => [
      (2 * u - 1) * s,
      side * 0.45 * s * Math.sin(Math.PI * u) ** 0.9 * (0.85 + 0.15 * u),
    ];
    p.path(
      [...seq(25).map((i) => edge(i / 24, 1)), ...seq(25).map((i) => edge(1 - i / 24, -1))],
      col,
      1,
      col,
    );
    p.line(-s, 0, s, 0, deep, Math.max(1, s * 0.016));
    for (const i of [1, 2, 3, 4, 5])
      for (const side of [-1, 1]) {
        const u = i / 7,
          tip = edge(u + 0.12, side);
        p.line((2 * u - 1) * s, 0, tip[0], tip[1] * 0.87, deep, Math.max(0.7, s * 0.01));
      }
    p.c.restore();
  }
  function fish(p, x, y, size, col) {
    p.path(
      [
        [x - size * 0.7, y],
        [x - size * 1.32, y - size * 0.42],
        [x - size * 1.32, y + size * 0.42],
      ],
      null,
      0,
      col,
    );
    p.ellipse(x, y, size, size * 0.5, col);
    p.dot(x + size * 0.53, y - size * 0.1, size * 0.095, deep);
  }
  add(
    "av-avci-lotka-volterra",
    "Bir tepe ötekini ne zaman izler?",
    "Av ve avcı bolluğunu aynı gölette say. Denge başlangıcındaki sayımları dalgalanan örnekle karşılaştır.",
    [
      [
        "İlk sayımı al",
        "Turun başında avcı sayısı azdır. Av popülasyonu büyüdükçe avcı popülasyonunun besin kaynağı artar.",
      ],
      [
        "Sayımları izle",
        "Küçük balıkların sayısı önce tepe yapar. Üstteki iki izin tepe noktalarına bak. Avcı sayısı en yüksekken küçük balıkların sayısı hâlâ artıyor mu?",
      ],
      [
        "Geri dönüşü oku",
        "Turkuaz ve sarı izler modeldeki iki grubun ilk denge düzeylerine göre değişimini gösterir. Balık simgeleri yuvarlanmış sayıları temsil eder. Bir balığın yüzmesi tek başına bu sayıyı değiştirmez.",
      ],
    ],
    (p, t) => {
      let a = 1,
        b = p.choice ? 1 : 0.45;
      const n = Math.floor(t * 680);
      const trailA = [[59, 45 - a * 14]], trailB = [[59, 45 - b * 14]];
      for (let i = 0; i < n; i++) {
        const da = a * (1 - b),
          db = b * (a - 1);
        const A = a + 0.005 * da,
          B = b + 0.005 * db;
        a += 0.01 * A * (1 - B);
        b += 0.01 * B * (A - 1);
        if (i % 5 === 4 || i === n - 1) {
          const x = 59 + 682 * (i + 1) / 680;
          trailA.push([x, 45 - 14 * a]);
          trailB.push([x, 45 - 14 * b]);
        }
      }
      const prey = Math.round(17 * a),
        hunter = Math.round(5 * b);
      p.box(36, 59, 727, 251, water, dim, 32);
      p.dash(59, 31, 741, 31, dim);
      p.path(trailA, sea, 5);
      p.path(trailB, sun, 2);
      p.dot(...trailA.at(-1), 6, sea);
      p.dot(...trailB.at(-1), 3, sun);
      seq(prey).forEach((i) =>
        fish(
          p,
          72 + (i % 11) * 61 + 8 * wave(t + i * 0.18),
          91 + Math.floor(i / 11) * 40 + 5 * wave(t + i * 0.27),
          11,
          sea,
        ),
      );
      seq(hunter).forEach((i) =>
        fish(p, 99 + (i % 8) * 83 + 10 * wave(i * 0.2 + t), 266 - 30 * Math.floor(i / 8), 17, sun),
      );
      p.text(307, 347, "Av  " + prey, 23, sea);
      p.text(490, 347, "Avcı  " + hunter, 23, sun);
    },
    {
      label: "Başlangıçtaki avcı yoğunluğu",
      options: ["Düşük", "Denge değerinde"],
      results: [
        "Az avcıyla başlandığında av grubu önce artar, avcıların artışı bunu izler.",
        "Modelde iki grubun başlangıç yoğunluğu da denge değerindeyse sayılar sabit kalır. Tek tek bireyler hareket etmeyi sürdürür.",
      ],
      captions: [
        null,
        [
          "İki grup da boyutsuz denge değerinden başlar.",
          "Noktaların yeri değişse de sayıları denetle. Bu koşulda net büyüme iki tür için de sıfırdır.",
          "Modelde iki grubun başlangıç yoğunluğu da denge değerindeyse sayılar sabit kalır. Tek tek bireyler hareket etmeyi sürdürür.",
        ],
      ],
    },
  );
  add(
    "besin-agi",
    "Baykuşa ulaşan enerji",
    "Her durakta alınan enerjinin yalnızca bir bölümü bu yolun sonraki canlısına geçiyor. Alttaki büyütülmüş şerit her seferinde o anki canlının enerjisinin tamamını gösteriyor.",
    [
      [
        "Üreticiden başla",
        "Otun depoladığı enerji 1.000 birim. Şeritteki sarı dilim, bunun çekirgeye aktarılacak payını gösteriyor.",
      ],
      [
        "Her geçişin payını al",
        "Her adımda o anki enerjinin beşte biri aktarılır. Kalanın bir kısmı solunumla ısıya dönüşür, bir kısmı başka canlılara gidebilir.",
      ],
      [
        "Üç halkayı birleştir",
        "1.000 birim önce 200’e, sonra 40’a, sonunda 8’e iner. Buradaki sabit oran hesap yapmayı kolaylaştırır. Gerçek bir ağın her bağlantısında oran değişebilir.",
      ],
    ],
    (p, t) => {
      const den = p.choice ? 10 : 5;
      const names = ["Ot","Çekirge","Kurbağa","Baykuş"];
      const energy = i => 1000 / den**i;
      const X = i => 98 + 201*i;
      const step = Math.min(2,Math.floor(t*3));
      const k = t*3 - step;
      for (const i of seq(3)) {
        const x = X(i)+39, y = 113, end = X(i+1)-39;
        const progress = phase(t*3,i,i+1);
        p.line(x,y,end,y,dim,4);
        if (progress) p.arrow(x,y,mix(x,end,progress),y,sun,4);
        if (progress>0 && progress<1) p.dot(mix(x,end,progress),y,8,sun,white);
        p.text((x+end)/2,80,"× 1/"+den,18,progress ? sun : faint);
      }
      for (const i of seq(4)) {
        const x = X(i), y = 113;
        if (i===0) {
          p.line(x,y+25,x,y-26,sea,4);
          for (const dir of [-1,1]) leaf(p,x+dir*17,y-6,22,sea);
        } else if (i===1) {
          p.ellipse(x,y,23,9,sea);
          p.path([[x+5,y],[x-7,y-19],[x-22,y+7]],sea,4);
          p.line(x+16,y-6,x+28,y-19,sea);
          p.dot(x+14,y-3,3,deep);
        } else if (i===2) {
          p.ellipse(x,y,25,14,sea);
          p.dot(x+14,y-12,9,sea);
          p.dot(x+16,y-14,3,deep);
          p.path([[x-12,y],[x-24,y+13],[x+5,y+17]],water,4);
        } else {
          p.ellipse(x,y,25,32,stone,sun);
          for (const side of [-1,1]) {
            p.dot(x+10*side,y-8,8,white);
            p.dot(x+10*side,y-8,4,deep);
          }
          p.path([[x-4,y+2],[x+4,y+2],[x,y+10]],sun,2,sun);
        }
        p.labelPair(x,181,names[i],i<=t*3 ? fmt(energy(i),0)+" birim" : "?",i===3 ? sun : sea);
      }
      p.text(400,265,names[step]+"   →   "+names[step+1],20,white);
      const width = 640 / den;
      for (const j of seq(den)) p.box(80+width*j,289,width-4,24,water,dim,3);
      p.box(80,289,(width-4)*k,24,sun);
      p.text(400,356,fmt(energy(step),0)+" ÷ "+den+(k>0.94 ? " = "+energy(step+1) : " = ?"),24,sun);
    },
    {
      label: "Her halkadaki örnek aktarım payı",
      options: ["Beşte bir", "Onda bir"],
      results: [
        "1.000 birimden üç aktarım sonunda 8 birim baykuşa ulaşır.",
        "Her halkada onda bir aktarılırsa 1.000 birimden sırasıyla 100, 10 ve 1 birim kalır.",
      ],
      captions: [
        null,
        [
          "İki koşulda da otun başlangıç hesabı 1.000 enerji birimidir.",
          "Şeridin her on diliminden yalnızca biri sıradaki canlıya aktarılır. Bir sonraki adımda bu dilim yeni şeridin tamamıdır.",
          "Her halkada onda bir aktarılırsa 1.000 birimden sırasıyla 100, 10 ve 1 birim kalır.",
        ],
      ],
    },
  );
  add(
    "biyoinformatik-ve-dizi-hizalama",
    "Boşluk yanlış eşleri nasıl düzeltir?",
    "İki boncuk dizisini üst üste kaydır. Bir eklemenin sonraki bütün karşılaştırmaları nasıl etkilediğini gör.",
    [
      [
        "İki izi yan yana koy",
        "Üstte ve altta aynı sırayla dizilmiş renkler var. Alt dizinin ortasına yeni bir pembe taş eklenmiş.",
      ],
      [
        "Kaymayı bul",
        "Boşluk açılmadan konum konum karşılaştırınca eklemenin sağındaki renklerin hepsi yanlış eşleşmiş görünür.",
      ],
      [
        "Boşluğun bedelini düşün",
        "Üst sıraya tek boşluk eklenince sağdaki renkler yeniden çakışır. Bir hizalama, eşleşme puanıyla boşluk cezasını birlikte değerlendirir.",
      ],
    ],
    (p, t) => {
      const top = [sea, red, sun, sky, sea, sun], bottom = [sea, red, pink, sun, sky, sea, sun];
      const slot = p.choice ? 3 : 2, slide = smooth(phase(t, .24, .72));
      const x = i => 91 + 103 * i;
      const bead = (X, y, color) => {
        p.dot(X, y + 4, 30, "#0005");
        p.dot(X, y, 29, color, white + "88");
        p.arc(X, y, 23, 3.6, 4.9, "#ffffffaa", 4);
        if (color === sea) p.dot(X, y, 8, deep);
        if (color === red) p.path([[X,y-14],[X+12,y+9],[X-12,y+9]], null, 0, deep);
        if (color === sun) p.line(X - 11, y, X + 11, y, deep, 6);
        if (color === sky) p.box(X - 9, y - 9, 18, 18, deep);
        if (color === pink) p.path([[X-12,y],[X,y-14],[X+12,y],[X,y+14],[X-12,y]], deep, 5);
      };
      for (const y of [109, 259]) p.line(37, y, 763, y, faint, 4);
      bottom.forEach((color, i) => {
        const other = slide === 1 && i >= slot ? (i === slot ? null : top[i-1]) : top[i];
        p.text(x(i), 41, i+1, 22, faint);
        if (slide === 1 && !other) {
          p.box(x(i)-32, 77, 64, 64, deep, sun, 12);
          p.text(x(i), 109, "–", 34, sun);
        }
        if (slide === 1 || (slide === 0 && other) || i < slot) {
          const ink = !other ? sun : color === other ? sea : red;
          p.line(x(i),146,x(i),222,ink+"66",3);
          p.dot(x(i),184,23,deep,ink);
          p.text(x(i),184,!other ? "−2" : color === other ? "+2" : "−1",22,ink);
        }
        bead(x(i),259,color);
      });
      top.forEach((color,i)=>bead(x(i + (i >= slot ? slide : 0)),109,color));
      p.text(400, 345, slide < 1 ? "İlk iki çiftten sonra sırayı izle" : p.choice
        ? "5 eşleşme   ·   5 × 2 − 1 − 2 = 7 puan"
        : "6 eşleşme   ·   6 × 2 − 2 = 10 puan", 26);
    },
    {
      label: "Renk dizisinde boşluğun konumu",
      options: ["Fazladan pembe taşın karşısı", "Bir konum daha sağda"],
      captions: [
        null,
        [
          "Boncuk sıralarını ilk farklı renge kadar eşleştir. Alt sırada fazladan bir pembe taş vardır.",
          "Üst sıradaki boşluğu eklemenin bir konum sağına koyduğunda her karşılıklı çift aynı renkte olmaz.",
          "Boşluk bir konum sağa kayarsa sarı taş pembeye karşılık gelir. Eşleşen renk sayısı altıdan beşe düşer.",
        ],
      ],
      results: [
        "Pembe taş boşluğa karşı gelince altı renk çifti eşleşir.",
        "Boşluk bir konum sağa kayarsa sarı taş pembeye karşılık gelir. Eşleşen renk sayısı altıdan beşe düşer.",
      ],
    },
  );
  add(
    "dna-replikasyon",
    "Bir işaret eksilince hangi iplik kaybolur?",
    "Eski ipliklere konan işaretleri izle. Üstteki iplikte baklava, alttakinde seçimine göre halka var. Turkuaz parçalar sonradan oluşan eşleri gösteriyor.",
    [
      ["Başlangıcı dondur", "Sarmalı daha kolay izlemek için düz bir merdiven gibi açıyoruz. İki uzun kenarın her birinde hangi işaretleri görüyorsun?"],
      ["Bir basamağı izle", "Kesikli çizginin solunda aynı hizaya bak. İki yeni merdiven oluşuyor. Her birinde turkuaz kenarın karşısına hangi eski iplik geliyor?"],
      ["İz mi, iplik mi?", "İki çiftin de eski ipliklerini soldan sağa izle. İşaret sayısını azaltınca alt çifte ne oldu? İki denemede de kaç yeni iplik oluştu?"],
    ],
    (p, t) => {
      const left = 55, span = 690, n = 32, center = 197;
      const original = [red, p.choice ? faint : sky];
      const front = mix(-.13,1.16,phase(t,.15,1));
      const twist = 1-smooth(phase(t,0,.19));
      const turn = u => tau * (u * 3.5 - .5*t);
      const spread = u => smooth(phase(front-u,-.11,.11));
      const pair = u => smooth(phase(front-u,.06,.16));
      const X = u => left+span*u;
      const position = (u,side) => {
        const half = mix(19+76*spread(u),48*Math.cos(turn(u)),twist);
        return center + side*half;
      };
      const ribbon = (x,y,kind) => {
        if (kind===0) p.path([[x,y-9],[x+9,y],[x,y+9],[x-9,y],[x,y-9]],white,2.5,red);
        else if (!p.choice) p.dot(x,y,7,deep,sky,4);
      };
      p.box(0,0,800,400,"#091d29",null,0);
      p.text(42,34,t<.19 ? "Başlangıçtaki iki iplik" : "Kopyalanan bölümü izle",23,white,"left");
      p.text(758,34,p.choice ? "Tek iplik izli" : "İki iplik izli",22,sun,"right");
      for (const j of seq(n+1)) {
        const u=j/n, x=X(u);
        if (spread(u)<.015) p.line(x,position(u,-1),x,position(u,1),dim,4);
        if (pair(u)>0) for (const side of [-1,1]) {
          const y=position(u,side), z=y-side*37;
          p.line(x,y,x,y-side*18,stone,4);
          p.line(x,z,x,z+side*18*pair(u),sea,4);
        }
      }
      for (const side of [-1,1]) {
        const end = phase(front,.16,1.16);
        if (end>0) p.trace(u => [X(u),position(u,side)-side*37],0,end,sea,6,64);
      }
      // Derinliğe göre önce arkadaki şeridi çiz. İşaretler kendi ipliklerinden ayrılmaz.
      for (const shadow of [true,false]) for (const k of seq(128)) {
        const u=k/128, v=(k+1)/128, d=twist*Math.sin(turn((u+v)/2));
        for (const side of d>0 ? [-1,1] : [1,-1]) {
          const a=position(u,side), b=position(v,side);
          if (shadow) p.line(X(u),a,X(v),b,"#091d29",11+2*d*side);
          else p.line(X(u),a,X(v),b,original[side<0 ? 0 : 1],7+2*d*side);
        }
      }
      for (const j of [2,9,16,23,30]) {
        const u=j/n;
        for (const side of [-1,1]) ribbon(X(u),position(u,side),side<0 ? 0 : 1);
      }
      if (front>0 && front<1) {
        p.dash(X(front),68,X(front),317,sun);
        p.dot(X(front),68,5,sun);
        p.dot(X(front),317,5,sun);
      }
      ribbon(50,354,0);
      p.text(72,355,"Eski üst",21,red,"left");
      if (p.choice) p.line(250,355,278,355,faint,6);
      else ribbon(264,354,1);
      p.text(289,355,p.choice ? "Eski alt · izsiz" : "Eski alt",21,original[1],"left");
      p.line(576,355,605,355,sea,6);
      p.text(620,355,"Yeni eş",21,sea,"left");
    },
    {
      label: "Eski zincirlerdeki izleyici",
      options: ["İkisi de renkli", "Yalnız üst zincir izli"],
      results: [
        "Baklava üstteki, halka alttaki çifte geçti. İki çiftte de birer eski iplik ve birer yeni eş var. İşaretleri taşıyan eski iplikler birbirinden ayrıldı.",
        "Yalnız üst çiftte baklava var. Alttaki çiftin gri ipliğini başa kadar izle. İşaretsiz olsa da başlangıçtan geliyor. İki çift de birer eski iplik taşıyor.",
      ],
    },
  );
  add(
    "dogal-secilim",
    "Güvelerin rengi aynı, oranları değişebilir mi?",
    "Her sütunda bir açık, bir koyu ebeveyn var. Bu modelde yavru, ebeveyninin rengini alıyor. Açık renkli her ebeveynden bir yavru yeni kuşağa katılıyor. Koyu renkli aileler için bir koşul seç.",
    [
      [
        "Önce tahmin et",
        "Üst sırada sekiz açık, alt sırada sekiz koyu güve var. Koyu güveler başlangıçta topluluğun yarısını oluşturuyor. Seçtiğin koşulda yavrular arasında bu payın ne olacağını tahmin et.",
      ],
      [
        "Aileleri izle",
        "Bir sütun seç. Açık renkli güveden tek çizgi, koyu renkli güveden iki çizgi çıkıyor. Her çizginin sonunda küçük bir güve belirecek.",
      ],
      [
        "Yavruları say",
        "Son aileyi de bekle. Payı bulmak için küçük koyu güvelerin sayısını tüm küçük güvelerin sayısına böl. Alttaki şeridin ortasındaki çizgi başlangıçtaki payı gösteriyor.",
      ],
    ],
    (p, t) => {
      const pair = !p.choice;
      // Her sütun iki aileyi karşılaştırır. Büyük güveler ebeveyn kuşağında kalır.
      function moth(x, y, scale, dark, flap) {
        const ctx = p.c, edge = dark ? "#95d9ee" : "#f8dc9e";
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        for (const k of [-1, 1]) {
          ctx.save();
          ctx.scale(k * flap, 1);
          p.ellipse(12, 7, 12, 8, dark ? "#185174" : "#e2ad6c", edge, 2, 0.55);
          p.path([[1, -6], [15, -16], [27, -15], [23, -2], [16, 5], [2, 7]],
            edge, 2, dark ? "#193348" : "#ffe0aa");
          p.line(3, 0, 22, -12, dark ? "#45718b" : "#c99152", 1.4);
          p.dot(16, -5, 3, dark ? "#91bfcd" : "#936244");
          p.line(0, -7, 7, -17, edge, 1.5);
          ctx.restore();
        }
        p.ellipse(0, 2, 3.5, 12, deep, edge, 1);
        p.dot(0, -8, 4, edge);
        ctx.restore();
      }
      const finish = 0.82;
      const count = Math.min(8, 1 + Math.floor(phase(t, 0, 0.25) * 8));
      p.text(400, 28, t < 0.28 ? "İki sırada da sekiz ebeveyn" :
        t < finish ? "Çizgileri izle, küçük güveleri say" : "Yeni kuşakta koyu renklilerin payı", 23);
      for (const i of seq(8)) {
        const x = 85 + 90 * i;
        const a = smooth(phase(t, 0.28 + 0.06 * i, 0.40 + 0.06 * i));
        const active = t < 0.28 ? i === count - 1 : a > 0 && a < 1;
        if (active) p.box(x - 39, 56, 78, 232, "#234050");
        for (const dark of [false, true]) {
          const y = dark ? 198 : 84;
          const children = dark && pair ? [-19, 19] : [0];
          if (a > 0) {
            for (const offset of children) {
              const X = x + offset * a, Y = y + 64 * a;
              p.line(x, y + 8, X, Y, dark ? sky : sun, 2);
              moth(X, Y, 0.62 * a, dark, 1 - 0.45 * Math.sin(Math.PI * a));
            }
          }
          const flap = 1 - 0.28 * Math.max(0, 1 - Math.abs(t * 32 - i - 0.5));
          moth(x, y, 1, dark, flap);
        }
      }
      const k = smooth(phase(t, finish, 1));
      const edge = 400 - (pair ? 110 : 0) * k;
      p.box(70, 305, edge - 70, 25, "#ffe0aa", null, 2);
      p.box(edge, 305, 730 - edge, 25, "#367fa4", null, 2);
      p.line(400, 298, 400, 337, white, 3);
      if (t < finish) {
        p.text(235, 362, "8 açık ebeveyn", 22, sun);
        p.text(565, 362, "8 koyu ebeveyn", 22, sky);
      } else {
        p.text(400, 362, pair ? "8 açık, 16 koyu yavru     ·     16 / 24 = 2 / 3" :
          "8 açık, 8 koyu yavru     ·     8 / 16 = 1 / 2", 23);
      }
    },
    {
      label: "Ebeveyn başına yavru sayısı",
      options: ["Koyu biçimde iki kat", "İki biçimde eşit"],
      results: [
        "Sekiz koyu ebeveynden 16, sekiz açık ebeveynden 8 yavru geldi. Koyu renklilerin payı 8/16’dan 16/24’e, yani yarıdan üçte ikiye çıktı.",
        "Her ebeveyn bir yavru bıraktı. 16 yavrunun 8’i koyu renkli. Yeni kuşakta da iki biçimin payı eşit.",
      ],
      captions: [
        null,
        [
          "Başlangıçta sekiz açık ve sekiz koyu güve var. İki biçim de aynı sayıda yavru bırakırsa küçük güveler arasında nasıl bir dağılım beklersin?",
          "İki sırada da her ebeveynden tek çizgi çıkıyor. Bir sütunu baştan sona izleyerek yeni kuşağa hangi renklerden kaç güve katıldığını say.",
          "Son küçük güve de belirdiğinde koyu renkli yavruların payını hesapla. Bu kez şeridin sınırı ortadaki çizgiden ayrılıyor mu?",
        ],
      ],
    },
  );
  add(
    "enzim-kinetigi",
    "Bir cebin iki ürün arasındaki süresi",
    "Solda dört enzimin bağlanma cepleri, sağda her cebin zaman çizgisi var. Sarı parçanın gelmesini beklerken çizgi ince, cep doluyken kalın. Beyaz çentik bir ürünün ayrıldığı anı gösteriyor.",
    [
      ["Bir cep seç", "Üst sırayı izle. Sarı substrat cebe girmeden önce ne kadar süre geçiyor? Hareketli çizginin geçtiği boşluğa bak."],
      ["İki ürün arasını ölç", "Saat birimiyle boş bekleme 1,5, bağlı kalma da 1,5 sürüyor. Komşu iki çentiğin arasındaki süreyi bu iki parçaya ayır."],
      ["Dört sırayı topla", "Her sırada biriken ürünleri say. Substrat bollaştığında hangi parçanın kısalabileceğini düşün."],
    ],
    (p, t) => {
      // Bir zaman şeması. Moleküler rastlantıyı veya tek tek reaksiyon hızlarını temsil etmez.
      const wait = p.choice ? 0.5 : 1.5, bound = 1.5, cycle = wait + bound;
      const time = 13 * t, x = u => 288 + 31 * u;
      p.text(131, 33, "Bağlanma cebi", 21, sea);
      p.text(482, 33, "Süre   " + fmt(time, 2) + " birim", 22);
      p.text(743, 33, "Ürün", 21, pink);
      let total = 0;
      for (const i of seq(4)) {
        const y = 90 + 68 * i, start = i / 4;
        const u = Math.max(0, time - start), count = Math.floor(u / cycle);
        const f = u - cycle * count, busy = f >= wait;
        total += count;
        const c = p.c;
        c.beginPath();
        c.moveTo(111, y - 12);
        c.bezierCurveTo(84, y - 18, 112, y - 38, 136, y - 23);
        c.bezierCurveTo(170, y - 31, 181, y - 8, 168, y + 5);
        c.bezierCurveTo(163, y + 36, 115, y + 34, 103, y + 12);
        c.bezierCurveTo(130, y + 17, 130, y - 9, 111, y - 12);
        c.fillStyle = busy ? "#28756f" : water;
        c.fill();
        c.strokeStyle = busy ? sea : sky;
        c.lineWidth = 2;
        c.stroke();
        p.dot(148, y - 10, 7, busy ? sea : dim);
        p.dot(155, y + 3, 4, busy ? sea : dim);
        if (time >= start) {
          const r = phase(f, 0, wait);
          p.dot(mix(26, 110, r), y - 5 * Math.sin(Math.PI * r), 10, sun);
          if (busy) p.arc(110, y, 14, -tau / 4, tau * ((f - wait) / bound - 0.25), white, 3);
        }
        if (count && f < 0.46) {
          const r = f / 0.46, X = 110 - 89 * r, Y = y + 21 * Math.sin(Math.PI * r);
          p.path([[X - 10, Y], [X, Y - 10], [X + 10, Y], [X, Y + 10]], null, 0, pink);
        }
        p.line(288, y, x(13), y, dim, 2);
        if (time > start) p.line(x(start), y, x(time), y, sky, 3);
        for (let a = start + wait; a < time; a += cycle) {
          p.box(x(a), y - 9, x(Math.min(time, a + bound)) - x(a), 18, sea, null, 3);
          if (a + bound <= time) p.box(x(a + bound) - 2, y - 15, 4, 30, white);
        }
        p.text(743, y, count, 24, pink);
      }
      p.line(x(time), 60, x(time), 325, sun, 2);
      p.text(134, 363, "Boş   " + fmt(wait), 23, sky);
      p.text(389, 363, "Bağlı   1,5", 23, sea);
      p.text(661, 363, "Toplam   " + total + " ürün", 23, pink);
    },
    {
      label: "Substrat bolluğu",
      options: ["Az", "Bol"],
      results: [
        "Her cep 1,5 birim boş kaldı, 1,5 birim dolu kaldı. Her sırada dört çentik var. Dört cepte toplam 16 ürün oluştu.",
        "Boş bekleme 0,5 birime indi. Bağlı süre 1,5 birimde kaldı. Her sırada altı çentik, toplam 24 ürün var.",
      ],
      captions: [null, [
        "Sarı parçalar daha sık geliyor. İlk çizginin ince bölümü kısalırken kalın bölümün uzunluğunu izle.",
        "Bir ürünün ayrılmasıyla sonrakinin ayrılması arasında 0,5 birim boşluk ve 1,5 birim doluluk var. İkisinin toplamını iki çentik arasında bul.",
        "Ürün sayısını dört satırdan topla. Boş aralıklar bütünüyle kaybolsa bile iki çentiğin arasında ne kalır?",
      ]],
    },
  );
  add(
    "fotosentez-solunum",
    "Yaprağın net oksijen hesabı",
    "Aynı yapraktaki üretim ve tüketim akışlarını say. Ölçüm kabında bunların farkı görünür.",
    [
      [
        "Karanlıkta izle",
        "Solunum sürerken oksijen tüketilir. Çizimde içeri doğru mavi akış bu tüketimi temsil eder.",
      ],
      [
        "Işığı artır",
        "Işık arttıkça oksijen üretimini gösteren sarı akış büyür. İki akış eşit olduğu anda net değişim sıfırdır.",
      ],
      [
        "Net akışı bul",
        "İki mavi okun temsil ettiği tüketimi sarı okların gösterdiği üretimden çıkar. Pozitif fark dışarı, negatif fark içeri doğru net oksijen akışını gösterir.",
      ],
    ],
    (p, t) => {
      const out = (p.choice ? 1 : 6) * t,
        into = 2;
      const light = out / 6;
      for (const i of seq(5)) {
        const x = 299 + i * 35, y = 224 - i * 13;
        p.c.save();
        p.c.globalAlpha = light;
        p.path([[x-48,0],[x-17,0],[x+52,y],[x+35,y]], null, 0, sun+"36");
        const f = (5*t + .37*i) % 1;
        p.line(x-29+75*f, y*f, x-24+75*f, y*f+12, sun, 3);
        p.c.restore();
      }
      leaf(p, 405, 199, 113);
      for (const i of seq(2)) {
        const y = 156 + i * 64;
        p.arrow(134, y, 274, y, sky, 5);
        p.dot(134 + 119 * ((5*t + i*.5) % 1), y, 7, white, sky);
      }
      for (const i of seq(6)) {
        const k = phase(out, i, i + 1);
        if (k) {
          const y = 115 + i * 33;
          p.arrow(510, y, 510 + 146 * k, y, sun, 4);
          p.dot(510 + 124 * k * ((5*t + i*.23) % 1), y, 6*k, white, sun);
        }
      }
      const net = out - into;
      p.text(194, 70, "Tüketim  " + into, 20, sky);
      p.text(605, 70, "Üretim  " + fmt(out), 20, sun);
      p.line(176, 320, 624, 320, dim, 3);
      for (let i=-4; i<=4; i++) p.line(400+i*52,314,400+i*52,326,faint,2);
      if (Math.abs(net) < .05) p.dot(400, 320, 10, sea, white);
      else p.arrow(400, 320, 400 + net * 52, 320, net < 0 ? sky : sun, 5);
      p.text(400, 361, "Net O₂  " + fmt(Math.abs(net)) + " birim" +
        (Math.abs(net) < 0.05 ? "" : net < 0 ? " içeri" : " dışarı"), 22);
    },
    {
      label: "Yaprağa ulaşan ışık",
      options: ["Artan aydınlık", "Düşük aydınlık"],
      results: [
        "Son karedeki örnek net akış dışarı doğru dört birimdir.",
        "Düşük ışık örneğinde bir birimlik üretim iki birimlik tüketimi karşılamaz. Net akış bir birim içeri yönelir.",
      ],
      captions: [
        null,
        [
          "Solunumun kullandığı iki oksijen birimi iki koşulda da aynı kabul edilir.",
          "Düşük ışıkta tek bir sarı üretim oku belirir. Mavi tüketim oklarıyla karşılaştır.",
          "Düşük ışık örneğinde bir birimlik üretim iki birimlik tüketimi karşılamaz. Net akış bir birim içeri yönelir.",
        ],
      ],
    },
  );
  add(
    "gen-ifadesi-ve-molekuler-biyoloji",
    "Aynı gen, farklı protein sayısı",
    "Mercan çizgiler iletileri, sarı işaretler ürünleri temsil ediyor. İki sayıyı birlikte izle.",
    [
      [
        "İleti belirir",
        "Çekirdek çevresinden çıkan kısa, dalgalı izler etkin bir genin ürettiği RNA iletilerini temsil eder.",
      ],
      [
        "Ürünler birikir",
        "Mercan izlerle sarı ürünleri ayrı ayrı say. Tek bir anın görüntüsünden, daha önce kaç ürünün oluşup kaybolduğunu çıkarabilir misin?",
      ],
      [
        "İzleri ayır",
        "İletiler kaybolduktan sonra bazı proteinler hâlâ görünür. Aynı andaki RNA sayısı, önceki üretimin tüm geçmişini vermez.",
      ],
    ],
    (p, t) => {
      let messages = 0, products = 0, lost = 0;
      p.ellipse(400, 187, 327, 136, deep, sea, 3);
      p.ellipse(197, 185, 63, 73, stone, sky, 3);
      for (const i of seq(13)) {
        const h = 15 * wave(i/6 + .25);
        p.line(155 + i*7, 184-h, 155 + i*7, 184+h, faint, 2);
      }
      for (const side of [-1,1])
        p.trace(u => [155 + 84*u, 184 + side * 15 * wave(2*u+.25)], 0, 1, sky, 3);
      for (const i of seq(6)) {
        const u = (t - i * 0.073) / 0.45;
        if (u < 0 || u >= 1) continue;
        messages++;
        const x = 220 + 237 * u,
          y = 123 + i * 25;
        p.trace((f) => [x + 38 * f, y + 4 * wave(2 * f)], 0, 1, red, 3, 22);
      }
      for (const i of seq(14)) {
        const k = phase(t, 0.22 + i * 0.039, 0.31 + i * 0.039);
        if (!k) continue;
        const x = 435 + (i % 5) * 47,
          y = 122 + Math.floor(i / 5) * 47;
        const age = t - (0.49 + i * 0.039);
        if (p.choice && age > 0) {
          lost++;
          const f = phase(age, 0, .065);
          for (const j of seq(4))
            p.dot(x + 9*j, y + (j%2 ? -1 : 1) * (5 + 12*f), 3*(1-f), sun);
          continue;
        }
        p.dot(x+14, y, 20*k, sun+"16");
        products++;
        p.trace((f) => [x + 28 * f, y + 8 * wave(f * 1.4 + i)], 0, k, sun, 4, 22);
      }
      p.text(175, 356, "İleti  " + messages, 23, red);
      p.text(400, 356, "Görünen ürün  " + products, 23, sun);
      p.text(625, 356, "Ayrışan  " + lost, 23, faint);
      p.text(400, 26, messages ? "İletiler hareket ediyor" : "Son ileti kayboldu", 21, white);
    },
    {
      label: "Gözlenen ürünün ömrü",
      options: ["Ürünler birikiyor", "Eski ürünler ayrışıyor"],
      results: [
        "Üretilen sarı işaretlerin tümü son karede birikir.",
        "Aynı ileti akışı altında eski ürünlerin ayrışması, aynı anda görülen ürün sayısını azaltır.",
      ],
      captions: [
        null,
        [
          "Kalıp ve beliren ileti işaretleri iki koşulda da aynı sırayı izler.",
          "Sarı bir ürün bir süre görünür kaldıktan sonra çözünür. Yeni ürünler oluşmaya devam eder.",
          "Aynı ileti akışı altında eski ürünlerin ayrışması, aynı anda görülen ürün sayısını azaltır.",
        ],
      ],
    },
  );
  add(
    "gen-muhendisligi",
    "İlk gördüğün yaprak grubunu temsil eder mi?",
    "İki grubun yapraklarını saplarından hizala. Uçlarının ulaştığı yüksekliği karşılaştır. Aradaki fark ilk yapraklara baktığında düşündüğün kadar belirgin mi?",
    [
      [
        "İlk çifti gözle",
        "A grubunun ilk yaprağını B grubunun ilk yaprağıyla karşılaştır. Başlangıç çizgisi ve çizim ölçeği iki grup için de aynı.",
      ],
      [
        "Yeni yaprakları hizala",
        "Her gruptan bir yaprak daha geliyor. Her yaprağın ucu kendi renginde bir iz bırakıyor. İki grubun izleri hangi yüksekliklerde birbirine yaklaşıyor?",
      ],
      [
        "Kanıtın sınırını çiz",
        "Her grupta dört yaprak var. İki grubun en kısa ve en uzun yaprakları arasındaki aralıklar örtüşüyor. İlk örnekteki boy farkını bütün yapraklara genellemek için elinde yeterli kanıt var mı?",
      ],
    ],
    (p, t) => {
      const count = p.choice ? 2 : 4,
        progress = count * t,
        n = Math.min(count, 1 + Math.floor(progress)),
        sizes = [46, 40, 55, 32],
        settled = Math.floor(progress + .18);
      const marked = sizes.slice(0, settled);
      const low = Math.min(...marked), high = Math.max(...marked);
      if (settled > 1) {
        const gap = low + 8 - high;
        p.box(323, 255 - Math.max(high, low+8)*2.76, 152, Math.abs(gap)*2.76,
          gap > 0 ? red+"66" : sea+"66", null, 0);
        p.text(400, 32, gap > 0 ? "Aradaki açıklık   ·   " + gap + " birim"
          : "Ortak aralık   ·   " + (low+8) + " – " + high, 24, white);
      } else p.text(400, 32, "İlk iki ucu karşılaştır", 24, white);
      for (const height of [93, 135, 177, 219]) p.dash(94, height, 705, height);
      [0, 1].forEach((j) => {
        const X = 221 + j * 356;
        p.line(X - 99, 257, X + 105, 257, faint, 2);
        for (const i of seq(n)) {
          const s = sizes[i] + (j ? 8 : 0),
            u = smooth(phase(progress, i, i + .82)),
            col = j ? sun : sea,
            top = 255 - 2.76 * s,
            labelX = X + (j ? -102 : 102);
          p.line(X, top, mix(X, labelX, u), top, col + "88", 2);
          p.dot(labelX, top, 6 * u, col);
          p.c.save();
          p.c.globalAlpha = 0.65 + 0.35 * (1 - u);
          p.c.translate(X + (j ? 1 : -1) * (1 - u) * 91, 255 - 26 * (1 - u));
          p.c.rotate((j ? 1 : -1) * (1 - u) * 0.25);
          const edge = (u, side) => [
            side * 0.6 * s * Math.sin(Math.PI * u) ** 0.92 * (1 - 0.27 * u),
            -2.76 * s * u,
          ];
          const rim = [...seq(20).map((k) => edge(k / 19, 1)), ...seq(20).map((k) => edge(1 - k / 19, -1))];
          p.path(rim, col, i === n - 1 ? 3.5 : 2.4, col + "1f");
          if (i === n - 1) {
            p.line(0, 0, 0, -2.76 * s, j ? sun : sea, 1.5);
            for (const u of [0.16, 0.33, 0.51, 0.68])
              for (const side of [-1, 1]) {
                const tip = edge(u + 0.14, side);
                p.line(0, -2.76 * s * u, tip[0] * 0.91, tip[1], j ? sun : sea, 1.2);
              }
          }
          p.c.restore();
        }
        const col = j ? sun : sea, offset = j * 8;
        p.text(X, 304, (j ? "B" : "A") + " grubu   ·   " + (settled || "İlk") + " yaprak", 23, col);
        p.text(X, 345, marked.map(v => v + offset).join("   "), 26, white);
        if (settled > 1) {
          const side = X + (j ? -102 : 102);
          p.line(side, 255-(low+offset)*2.76, side, 255-(high+offset)*2.76, col, 3);
        }
      });
    },
    {
      label: "Örnekleme penceresi",
      options: ["Birlikte sekiz yaprak", "Her gruptan ilk iki yaprak"],
      results: [
        "Sekiz yaprağın üst üste binen sınırları iki grubun içindeki çeşitliliği gösterir.",
        "İki yaprak incelendiğinde gözlenen biçim aralığı daralır. Bu küçük örnek iki grubun bütün çeşitliliğini temsil etmeyebilir.",
      ],
      captions: [
        null,
        [
          "İki gruptan ilk yaprakları aynı tabana yerleştir.",
          "İkinci yaprak her grupta yeni bir iz bırakıyor. İlk iki yaprağın oluşturduğu aralığı incele.",
          "İki yaprak incelendiğinde gözlenen biçim aralığı daralır. Bu küçük örnek iki grubun bütün çeşitliliğini temsil etmeyebilir.",
        ],
      ],
    },
  );
  add(
    "genetik-caprazlama",
    "Dört kutu, kaç farklı sonuç?",
    "İlk ebeveynin verebileceği aleller sütunlarda, ikincisininkiler satırlarda. Aynı iki harfin kaç farklı yoldan buluştuğunu izle.",
    [
      [
        "Başlıkları oku",
        "İki ebeveyn de Aa. Her biri A veya a alelini eşit olasılıkla aktarabilir. A harfine sarı üçgen, a harfine mavi nokta eşlik ediyor.",
      ],
      [
        "İki yolu izle",
        "Üst sağdaki kutuya sütundan a, satırdan A geliyor. Alt soldaki kutuda geliş sırası tersine dönüyor. İkisinde de bir büyük, bir küçük harf var.",
      ],
      [
        "Aynı sonucu verenleri say",
        "Dört eş olasılıklı kutunun ikisi Aa. Harflerin hangi ebeveynden geldiği farklı olsa da bu iki kutu aynı genotipi temsil ediyor. Bir yavrunun Aa olma olasılığı ikide bir.",
      ],
    ],
    (p, t) => {
      const allele = (x, y, lower) => {
        const color = lower ? sky : sun;
        p.text(x, y, lower ? "a" : "A", 32, color);
        if (lower) p.dot(x, y + 24, 6, color);
        else p.path([[x, y + 16], [x + 7, y + 29], [x - 7, y + 29]], null, 0, color);
      };
      for (const j of [0, 1]) {
        allele(347 + 189 * j, 37, j);
        allele(194, 133 + 111 * j, p.choice || j);
      }
      for (const i of seq(4)) {
        const a = i % 2,
          b = Math.floor(i / 2),
          x = 347 + a * 189,
          y = 133 + b * 111,
          second = p.choice || b,
          k = smooth(phase(t, i * 0.225, i * 0.225 + 0.22)),
          mixed = Boolean(a) !== Boolean(second),
          active = k > 0 && k < 1;
        p.box(x - 79, y - 39, 158, 94, mixed && k === 1 ? water : deep, active ? white : mixed && k === 1 ? sea : dim, 12);
        if (active) {
          p.arrow(x - 30, 75, x - 30, mix(75, y - 24, k), a ? sky : sun, 3);
          p.arrow(220, y - 18, mix(220, x + 12, k), y - 18, second ? sky : sun, 3);
        }
        if (k > 0.53) {
          p.c.save();
          p.c.globalAlpha = phase(k, 0.53, 1);
          allele(x - 30, y, a);
          allele(x + 30, y, second);
          p.c.restore();
        }
      }
      p.text(400, 352, p.choice ? "Aa × aa" : "Aa × Aa", 27);
    },
    {
      label: "İkinci ebeveynin genotipi",
      options: ["Aa", "aa"],
      results: [
        "Aa × Aa için dört eş olasılıklı kutunun biri AA, ikisi Aa, biri aa olur.",
        "Aa × aa eşleşmesinde iki kutuda Aa, iki kutuda aa vardır. AA kutusu oluşmaz.",
      ],
      captions: [
        null,
        [
          "Birinci ebeveyn A veya a ile katkı yapabilir. İkinci ebeveyn yalnız a taşır.",
          "Sol sütunda A ile a bir araya geliyor. Sağ sütundaki kutularda hangi harfler yan yana duruyor?",
          "Aa × aa eşleşmesinde iki kutuda Aa, iki kutuda aa vardır. AA kutusu oluşmaz.",
        ],
      ],
    },
  );
  add(
    "homeostaz-ve-geri-besleme",
    "Sapmaya ters yönde cevap",
    "Basitleştirilmiş bir ısı dengesi modelinde kısa bir bozucu etki uygula. Ölçümün dengeye nasıl yaklaştığını gör.",
    [
      [
        "Hedefi işaretle",
        "Sarı çizgi hedef düzeyi gösterir. Mercan sıvının yüksekliği modelin anlık sıcaklığını temsil eder.",
      ],
      [
        "Bozucuyu uygula",
        "Mercan renkli sütun yükseldikçe sarı çizgiden uzaklaşır. Mavi okların boyu o andaki soğutma tepkisini gösterir. Aynı sapmada daha uzun ok, daha güçlü tepki demektir.",
      ],
      [
        "Düzeltmeyi izle",
        "Kesikli çizgiyle ölçüm arasındaki uzaklık azaldıkça düzeltme küçülür. Sağdaki izde, en büyük sapmanın ne kadarının kaldığını oku.",
      ],
    ],
    (p, t) => {
      const u = t < 0.3 ? t / 0.3 : Math.exp(-(p.choice ? 1.3 : 4) * (t - 0.3)),
        y = 221 - 97 * u;
      p.box(263, 73, 51, 221, deep, faint, 24);
      p.box(277, y, 23, 284 - y, red, null, 10);
      p.dot(289, 286, 27, red);
      p.dash(190, 221, 730, 221, sun);
      const curve = v => v < 0.3 ? v / 0.3 : Math.exp(-(p.choice ? 1.3 : 4) * (v - 0.3));
      p.dash(497, 124, 730, 124, dim);
      p.trace(v => [497 + 233 * v, 221 - 97 * curve(v)], 0, t, red, 3);
      p.dot(497 + 233 * t, y, 6, red);
      p.text(607, 81, "Göreli sapma  %" + fmt(u * 100, 0), 18, white);
      p.text(180, 221, "Hedef", 20, sun, "right");
      for (const i of seq(4))
        p.arrow(350 + i * 35, y, 350 + i * 35, y + (p.choice ? 1.3 : 4) * 20 * u, sky, 3);
      p.text(401, 347, "Mavi oklar · düzeltme    /    Mercan iz · ölçüm", 22);
    },
    {
      label: "Sıcaklık modelindeki geri dönüş",
      options: ["Güçlü düzeltme", "Zayıf düzeltme"],
      results: [
        "Isı girişi kesilince güçlü düzeltme sapmayı hızla azaltır. Son karede en büyük sapmanın yaklaşık %6’sı kalır.",
        "İlk sapma yine aynı büyüklüktedir. Düzeltme zayıf olduğunda gözlem sonunda bu sapmanın yaklaşık %40’ı kalır.",
      ],
    },
  );
  add(
    "hucre-biyolojisi",
    "Bir aralığın iki yüzü",
    "Küpü boyadığını düşün. İlk anda boyayabildiğin yüzler mavi. Parçaları ayırınca açılan yüzler altın rengi. Birbirine bakan iki yüzün ikisini de görebiliyor musun?",
    [
      ["Hacmi sakla", "Başta tek bir küpün kenarı iki birim. Her dış yüzde dört birimkare say. Altı yüzün toplamını sağa yazdık."],
      ["Bir katmanı aç", "İki parçayı ayırdığında gördüğün dört kareye karşı tarafta bir dört kare daha ekleniyor. Arayı genişletince alan bir kez daha artar mı?"],
      ["Paydayı denetle", "Altın kareleri başlangıçtaki mavi yüzlere ekle. Hacim hâlâ sekiz birimküp. Her birim hacme düşen dış yüzey ne kadar arttı?"],
    ],
    (p, t) => {
      const gap = [
        smooth(phase(t,.12,p.choice ? .81 : .32)),
        p.choice ? 0 : smooth(phase(t,.38,.63)),
        p.choice ? 0 : smooth(phase(t,.69,.96)),
      ];
      const opened = gap.filter(g=>g>0).length;
      const area = 24+8*opened;
      const angle = .39+.56*t, height = .43+.15*Math.sin(t*Math.PI);
      const cs=Math.cos(angle), sn=Math.sin(angle), sh=Math.sin(height), ch=Math.cos(height);
      const project = ([x,z,y]) => [
        222 + 59*(cs*x-sn*z),
        201 + 59*(sh*(sn*x+cs*z)-ch*y),
      ];
      const blocks = [];
      // Aralıktaki iki yüzeyden yalnız biri kameraya bakar. İkisi de alana katılır.
      for (const x of [-1,1]) for (const z of [-1,1]) for (const y of [-1,1]) {
        const signs = [x,z,y];
        const pos = signs.map((v,i)=>v*(.5+.45*gap[i]));
        const depth = ch*(sn*pos[0]+cs*pos[1])+sh*pos[2];
        blocks.push({pos,signs,depth});
      }
      p.box(0,0,800,400,"#0a1e2a",null,0);
      p.text(220,29,"Hacim   ·   8 birimküp",22,white);
      p.text(612,29,"Dış yüzey   ·   birimkare",21,white);
      const square = [[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]];
      for (const {pos,signs} of blocks.sort((a,b)=>a.depth-b.depth)) {
        for (const axis of [0,1,2]) {
          if (signs[axis]<0 && !gap[axis]) continue;
          const points=square.map(([u,v])=>{
            const q=pos.slice();
            q[axis]+=.5;
            q[(axis+1)%3]+=u*.5;
            q[(axis+2)%3]+=v*.5;
            return project(q);
          });
          const openedFace = signs[axis]<0;
          p.path(points,"#0e2330",2,openedFace ? ["#d89646","#edb850",sun][axis] : ["#5585ae","#386c97","#96c9ed"][axis]);
          if (openedFace) {
            const center = points[0].map((v,i) => (v + points[2][i])/2);
            p.dot(...center, 4, deep);
          }
        }
      }
      p.text(465,85,"Başlangıç",22,sky,"left");
      p.text(746,85,"24",25,sky,"right");
      for (const i of seq(3)) {
        const y=143+57*i, color=gap[i]>0 ? sun : dim;
        p.text(465,y,(i+1)+". aralık",21,gap[i]>0 ? white : faint,"left");
        for (const j of seq(2)) for (const k of seq(4)) {
          const X = 574+j*57+(k%2)*17+(j-.5)*gap[i]*13;
          const Y = y-16+Math.floor(k/2)*17;
          p.box(X,Y,15,15,color,null,2);
          if (gap[i] && !j) p.dot(X+7.5,Y+7.5,2.7,deep);
        }
        p.text(746,y,i<opened ? "+ 8" : "—",23,color,"right");
      }
      p.line(465,289,746,289,dim);
      p.text(465,321,"Toplam",22,white,"left");
      p.text(746,321,area,29,sea,"right");
      p.text(222,370,2**opened+" parça",22,white);
      p.text(605,370,area+" / 8 = "+area/8+" birim⁻¹",22,sea);
    },
    {
      label: "Parçaların ayrılma biçimi",
      options: ["Sekiz küp", "İki dikdörtgen prizma"],
      results: [
        "Üç yönde açılan aralıklardan her biri sekiz birimkare ekledi. Toplam alan 24’ten 48’e çıktı. Hacim değişmediği için alanın hacme oranı iki katına çıktı.",
        "İki prizmanın birbirine bakan iki yüzü var. Her biri dört birimkare. Dış alan 24 + 8 = 32 birimkareye çıktı. Arayı açmaya devam etmek yeni bir yüz ortaya çıkarmadı.",
      ],
    },
  );
  add(
    "kalp-dolasim",
    "Esnek damar atımlar arasında ne yapar?",
    "Bir atım sırasında aort modelinin genişlemesini ve kalp gevşerken kanı ileri itmesini izle.",
    [
      [
        "Akış içeri girer",
        "Kalbin kasılmasıyla kan, esnek büyük damara girer. Duvar bir miktar genişleyerek hacim depolar.",
      ],
      [
        "Basınç enerjisini depola",
        "Damar en geniş hâline geldiğinde sarı kesik çizgiler beliriyor. Duvarın sonraki konumlarını bu iki işarete göre izle.",
      ],
      [
        "Geri toplanmayı izle",
        "Giriş azalınca duvar eski çapına yaklaşır. Geri toplanma iki atım arasında ileri akışın sürmesine katkı sağlar.",
      ],
    ],
    (p, t) => {
      const u = t < 0.35 ? Math.sin(((t / 0.35) * Math.PI) / 2) : Math.exp(-3 * (t - 0.35)),
        bound = (x, s) =>
          192 + s * (31 + (p.choice ? 9 : 30) * u * Math.sin((Math.PI * (x - 100)) / 600) ** 2);
      for (const s of [-1, 1]) {
        p.dash(100, 192 + s * 31, 700, 192 + s * 31);
        if (t >= 0.35) {
          const peak = 192 + s * (31 + (p.choice ? 9 : 30));
          p.dash(322, peak, 478, peak, sun);
        }
        p.trace((x) => [x, bound(x, s)], 100, 700, red, 7);
      }
      if (t >= 0.35) p.text(398, 86, "En geniş konum", 21, sun);
      for (const i of seq(14)) {
        const x = 103 + 590 * ((t + i / 14) % 1);
        p.ellipse(x, 191 + 15 * wave(i * 0.31), 10, 5, red);
      }
      p.arrow(565, 102, 654, 102, sun);
      p.text(400, 330, "Duvarın hareketi ile ileri akışı birlikte izle", 21);
    },
    {
      label: "Model damarın esnekliği",
      options: ["Daha esnek", "Daha az esnek"],
      results: [
        "Aynı basınç atımı daha esnek duvarı daha fazla genişletir.",
        "Aynı basınç değişiminde daha az esnek duvar daha az genişler ve daha az hacim depolar.",
      ],
    },
  );
  add(
    "mitoz-mayoz",
    "Aynı sayıda çubuk, farklı yol arkadaşları",
    "Tek bir homolog çifte bakıyorsun. Her kromozomun iki kardeş kromatiti var. Altın halkalar kardeşlerin birleştiği yerleri gösteriyor. Halkaları izlersen hangi iki çubuğun birlikte gideceğini anlayabilir misin?",
    [
      ["Aynı renkten iki kardeş", "Mercan rengi kromozomda birer çizgi, mavi kromozomda ikişer çizgi var. Renkler ve çizgiler kökeni gösteriyor. Bu örnekte parça değişimi yok."],
      ["İplikleri takip et", "Hücrenin solundan gelen ince ipliklere bak. İki farklı renge mi bağlanıyorlar, aynı renkteki iki kardeşe mi?"],
      ["Bir kutba yaklaş", "Solda toplanan iki çubuğu say. Kaç renk, kaç halka var? Öteki kutupta hangi işaretlerin bulunması gerektiğini söyle."],
    ],
    (p,t) => {
      const move=smooth(phase(t,.34,.87)), join=smooth(phase(t,.06,.30));
      const drawIn=smooth(phase(t,.73,1));
      const first=Boolean(p.choice);
      const outline=seq(161).map(i=>{
        const a=tau*i/160, x=Math.cos(a);
        return [400+335*x,184+124*Math.sin(a)*(1-.58*drawIn*Math.exp(-15*x*x))];
      });
      p.box(0,0,800,400,"#091e2a",null,0);
      p.path(outline,"#7fabb5",3,"#102e3c");
      p.text(400,28,first ? "Mayoz I   ·   tek homolog çift" : "Mitoz   ·   tek homolog çift",23,white);
      p.dash(400,65,400,304,dim);
      for (const side of [-1,1]) {
        const pole=400+side*286;
        for (const i of seq(12)) {
          const a=tau*i/12;
          p.line(pole,184,pole+22*Math.sin(a),184+22*Math.cos(a),sky,1.5);
        }
        p.glow(pole,184,11,sky);
      }
      const bodies=[];
      for (const homolog of [-1,1]) for (const sister of [-1,1]) {
        const side=first ? homolog : sister;
        const x=mix(first ? 400+homolog*45+sister*9 : 400+sister*7,400+side*189+(first ? sister*9 : 0),move);
        const y=first ? 184 : 184+homolog*49;
        const pole=400+side*286;
        const color=homolog<0 ? red : sky;
        const bend=first ? 13*sister : mix(15*sister,-31*side,move);
        for (const k of [-1,1]) p.trace(v=>[mix(pole,x,v),mix(184,y,v)+k*22*Math.sin(Math.PI*v)],0,join,"#739397",2,22);
        bodies.push({x,y,bend,color,homolog,sister});
      }
      for (const {x,y,bend,color,homolog} of bodies) {
        for (const k of [-1,1]) {
          const arm=u=>[x+bend*smooth(u),y+k*36*u];
          p.trace(arm,0,1,"#081924",15,16);
          p.trace(arm,0,1,color,11,16);
          for (const u of homolog<0 ? [.72] : [.60,.84]) {
            const [X,Y]=arm(u);
            p.line(X-5,Y,X+5,Y,deep,3);
          }
        }
      }
      for (const {x,y,sister} of bodies) {
        if (first || move===0) {
          if (sister>0) {
            const offset=first ? 9 : 7;
            p.line(x-2*offset,y,x,y,sun,6);
            p.dot(x-offset,y,9,deep,sun,4);
          }
        } else p.dot(x,y,7,deep,sun,3);
      }
      for (const [side,caption] of [[-1,"Sol kutup"],[1,"Sağ kutup"]]) {
        const X=400+side*187;
        p.text(X,334,caption,21,faint);
        const count=first ? 1 : 2;
        p.text(X,368,move===1 ? count+" renk   ·   "+count+" halka" : move>0 ? "Kaç halka geliyor?" : "İplikleri izle",23,move===1 ? sun : white);
      }
    },
    {
      label: "Bölünme",
      options: ["Mitoz", "Mayoz I"],
      results: [
        "Kardeşler ayrıldı. Her kutba biri mercan rengi, öteki mavi iki çubuk ulaştı. Artık her çubuk başlı başına bir kromozom. Bir kutupta iki halka sayıyorsun.",
        "Her kutba aynı renkten iki kardeş birlikte ulaştı. İki çubuğu tek halka bağlıyor. Bir kutupta hâlâ iki kromatitli tek bir kromozom var. Kardeşler ikinci bölünmede ayrılacak.",
      ],
    },
  );
  add(
    "nufus-ekolojisi",
    "Kıyı doldukça büyüme",
    "Bir kıyı şeridindeki uygun yaşam alanlarını doldur. Nüfus arttıkça boş alanın ve artış hızının birlikte nasıl değiştiğini gör.",
    [
      [
        "Az sayıda bireyle başla",
        "Modelde başlangıçta beş birey ve toplam elli birimlik taşıma kapasitesi var. Boş halkalar kullanılabilir alanı gösterir.",
      ],
      [
        "Kıyıyı doldur",
        "Alttaki sütunlar eşit zaman aralıklarında nüfusa eklenen bireyleri gösterir. Her sütunda, o anki yuvarlanmış toplamdan önceki sayımı çıkar.",
      ],
      [
        "Boş alanı karşılaştır",
        "Boş yerler azken büyüme yavaşlar. En yüksek sütunun bulunduğu dönemi bul. O dönemin sonunda kaç yer boştu?",
      ],
    ],
    (p, t) => {
      const capacity = p.choice ? 25 : 50,
        population = time => Math.round(capacity / (1 + (capacity / 5 - 1) * Math.exp(-6 * time))),
        n = population(t);
      for (const i of seq(capacity)) {
        const x = 78 + (i % 10) * 71,
          y = 62 + Math.floor(i / 10) * 34 + 4 * wave(i * 0.2);
        p.ellipse(x, y, 13, 8, i < n ? sea : null, i < n ? null : dim, 2, -0.35);
      }
      p.line(60, 311, 724, 311, dim, 2);
      p.line(65, 322, 725, 322, dim, 2);
      for (let i = 0; i <= 6; i++) p.line(65 + 110 * i, 317, 65 + 110 * i, 327, faint, 2);
      p.line(65, 322, 65 + 660 * t, 322, sun, 3);
      p.dot(65 + 660 * t, 322, 6, sun);
      for (const j of seq(6)) {
        if (t <= j / 6) continue;
        const delta = population(Math.min(t, (j + 1) / 6)) - population(j / 6);
        const x = 84 + 110 * j, h = delta * 5;
        if (h > 0) p.box(x, 311 - h, 72, h, t < (j + 1) / 6 ? sun : sea);
        p.text(x + 36, 294 - h, "+" + delta, 17, white);
      }
      p.text(400, 356, n + " birey      ·      " + (capacity - n) + " boş yer", 23, sun);
    },
    {
      label: "Kıyıdaki kullanılabilir yer",
      options: ["50 yer", "25 yer"],
      results: [
        "Beş başlangıç bireyi için modelde üst sınır 50’dir.",
        "Aynı beş bireyle başlansa da kullanılabilir yer yarıya indiğinde yoğunluk sınırı 25’e iner.",
      ],
      captions: [
        null,
        [
          "Deney aynı beş bireyle başlıyor. Bu kez kıyıda 25 yer ayrılmış.",
          "Kıyıda boş yer azaldıkça sütunların boyu nasıl değişiyor? Her sütun bir zaman aralığındaki artışı gösteriyor.",
          "Aynı beş bireyle başlansa da kullanılabilir yer yarıya indiğinde yoğunluk sınırı 25’e iner.",
        ],
      ],
    },
  );
  add(
    "paleontoloji-ve-fosil-kaydi",
    "Fosil kaydındaki eksik sayfa",
    "Bir tortul kesitte fosilleri ve katman sınırlarını izle. Aşınmanın bıraktığı izi kesintisiz birikimle karşılaştır.",
    [
      [
        "Alt katmanı oku",
        "En alttaki tortu önce birikir. Kabuğu andıran iz, yaşamakta olan her bireyin fosilleşmediğini hatırlatan bir örnektir.",
      ],
      [
        "Katman sınırını incele",
        "Açık kahverengi katmanın önceki üst sınırı kesikli çizgide kalır. Aşınma başladığında çizgiyle yeni yüzey arasından ne kadar malzeme kalktığını izle.",
      ],
      [
        "Üst katmanı yerleştir",
        "Yeni tortu önce çukurları doldurup eski yüzeyi örter. Katmanların sırasını görebilirsin. Eksik kaydın kaç yıl sürdüğünü bu kesit tek başına söylemez.",
      ],
    ],
    (p, t) => {
      p.line(90, 307, 711, 307, faint, 3);
      const layers = ["#745749", "#98765a", "#ad9870", "#687e7f"];
      const cut = p.choice ? 0 : smooth(phase(t, 0.48, 0.68));
      const surface = i => 166 + cut * (13 + 10 * wave(i / 19));
      for (const j of seq(4)) {
        const k = j === 3 ? phase(t, 0.68, 1) : phase(t, j * 0.16, (j + 1) * 0.16);
        const Y = 307 - j * 47;
        if (!k) continue;
        const base = seq(70).map(i => [90 + i * 9, j === 3 ? surface(i) : Y]);
        const upper = base.map(([x, y], i) => [
          x, j === 3 ? Math.min(y, mix(189, 119, k)) : mix(Y, j === 2 ? surface(i) : Y - 47, k)
        ]);
        p.path([...upper, ...base.reverse()], dim, 1, layers[j]);
        // Taneler sabit kalır. Yüzey alçaldıkça yalnız üstte kalanlar kaybolur.
        for (const i of seq(170)) {
          const column = (i * 37 + 7*j) % 68 + 1;
          const x = 90 + column * 9;
          const y = Y - 3 - (i*i*11 + column*17 + j*19) % (j === 3 ? 69 : 41) + (j === 3 ? 23 : 0);
          if (y > upper[column][1] + 2 && y < (j === 3 ? surface(column) : Y) - 2)
            p.ellipse(x, y, 1.4 + (i%5)*.65, 1.1, i%2 ? "#f8e8c34d" : "#23192348");
        }
        if (j < 2 && k > 0.87) {
          const X = 268 + 135 * j;
          const shell = u => [X + (2 + 16*u) * Math.cos(tau * 2*u), Y - 21 + (2 + 16*u) * Math.sin(tau * 2*u)];
          for (const i of seq(13)) {
            const u = .5+i/24;
            p.line(...shell(u-.5),...shell(u),sun,1.5);
          }
          p.trace(shell, 0, 1, white, 2.5);
        }
      }
      if (t >= 0.48) {
        if (cut && t <= .68) {
          for (const i of seq(32)) {
            const f = (i*.37 + 2*cut) % 1, x = 5 + (i*31)%57;
            p.dot(90+9*x+f*52, surface(x) - 62*f, 3.5*(1-f), sun);
          }
        }
        p.dash(90, 166, 711, 166, white);
        p.path(seq(70).map(i => [90 + i * 9, surface(i)]), sun, 3);
      }
      p.text(400, 67, t < 0.48 ? "Tortular alttan üste birikiyor" :
        p.choice ? "Yüzey korunuyor" : "Kesikli çizgi · aşınma öncesi yüzey", 21);
      p.text(
        400,
        353,
        p.choice ? "Düz sınır · kesintisiz örnek birikim" : "Dalgalı sınır · aşınma yüzeyi",
        22,
      );
    },
    {
      label: "Katmanların temas biçimi",
      options: ["Aşınma yüzeyi", "Kesintisiz birikim örneği"],
      results: [
        "Dalgalı kesinti, kaydın bir bölümünün aşınmış olabileceğini gösterir.",
        "Bu öğretim kesitindeki yatay yüzeyler kesintisiz birikimi temsil eder. İki kesitte fosil bulduğun katmanlar aynı olsa da kaydın sürekliliği farklıdır.",
      ],
      captions: [
        null,
        [
          "Alt katmanlardaki iki fosili her iki örnekte de bul.",
          "Üçüncü katman düz yüzeye yerleşir. Burada modele bir aşınma evresi eklenmemiştir.",
          "Bu öğretim kesitindeki yatay yüzeyler kesintisiz birikimi temsil eder. İki kesitte fosil bulduğun katmanlar aynı olsa da kaydın sürekliliği farklıdır.",
        ],
      ],
    },
  );
  add(
    "populasyon-genetigi",
    "Aynı harf çifti kaç yoldan gelir?",
    "Karenin üst ve sol kenarı iki bağımsız seçimi gösteriyor. Her kenarın turkuaz kısmı A’nın payı. Sarı dikdörtgenlerde harflerin yerini değiştirince genotip değişiyor mu?",
    [
      ["İki sırayı bul", "Üstten A, soldan a seç. Sonra üstten a, soldan A seç. İki seçimin de Aa genotipine ulaştığı sarı alanları bul."],
      ["Denge noktasını yakala", "A ve a eşit paya ulaştığında kare dört eşit parçaya ayrılıyor. Sarı parçalar birlikte karenin ne kadarını kaplıyor?"],
      ["Başlangıca dön", "A’nın payı 0,8’e ulaşınca turkuaz kare büyüdü. Çubuklardaki beyaz başlangıç işaretleriyle karşılaştır. Hangi toplam eski değerine döndü?"],
    ],
    (p, t) => {
      const a = 0.2 + (p.choice ? 0.3 : 0.6) * t, b = 1 - a;
      const x = 54, y = 54, len = 298, l = len * a, r = len - l;
      const tiles = [
        [x, y, l, l, sea, "AA"], [x + l, y, r, l, sun, "aA"],
        [x, y + l, l, r, sun, "Aa"], [x + l, y + l, r, r, sky, "aa"],
      ];
      for (const [X, Y, w, h, color, name] of tiles) {
        p.box(X + 2, Y + 2, w - 4, h - 4, color, null, 5);
        const cy = Y + h / 2;
        p.text(X + w / 2, cy - (color === sun ? 12 : 0), name, 23, deep);
        if (color === sun) p.text(X + w/2, cy+12, "%" + fmt(100*a*b, 2), Math.min(21, w/4), deep);
      }
      for (const [off, w, color, letter] of [[0, l, sea, "A"], [l, r, sky, "a"]]) {
        p.box(x + off + 2, 18, w - 4, 28, color);
        p.box(18, y + off + 2, 28, w - 4, color);
        p.text(x + off + w / 2, 32, letter, 21, deep);
        p.text(32, y + off + w / 2, letter, 21, deep);
      }
      p.text(569, 37, "p = " + fmt(a, 3) + "    q = " + fmt(b, 3), 23);
      const bars = [["AA", a * a, 0.04, sea], ["Aa", 2 * a * b, 0.32, sun], ["aa", b * b, 0.64, sky]];
      bars.forEach(([name, value, initial, color], i) => {
        const Y = 106 + i * 88;
        p.text(435, Y, name, 23, color);
        p.box(469, Y - 13, 214, 26, dim);
        p.box(469, Y - 13, value * 214, 26, color);
        if (i === 1) p.line(469 + value * 107, Y - 13, 469 + value * 107, Y + 13, deep, 3);
        p.line(469 + initial * 214, Y - 19, 469 + initial * 214, Y + 19, white, 2);
        p.text(780, Y, "%" + fmt(100 * value, 1), 22, color, "right");
      });
      p.text(207, 378, "İki bağımsız seçim", 20, faint);
      p.text(592, 235, "2 × " + fmt(a, 4) + " × " + fmt(b, 4) + " ≈ %" + fmt(2*a*b*100, 1), 22, sun);
      p.text(590, 359, "Beyaz çizgi ilk payı gösterir", 20);
    },
    {
      label: "Alel payının izlediği aralık",
      options: ["0,2’den 0,8’e", "0,2’den 0,5’e"],
      results: [
        "A’nın payı %20 iken de %80 iken de iki sarı bölge %16’şar yer kaplıyor. Aa’nın beklenen payı iki uçta da %32. AA ile aa’nın payları yer değiştirdi.",
        "A ve a eşit sıklıkta. Sarı bölgelerin her biri karenin dörtte biri. Aa’nın toplam payı %50 ile en yüksek değerine ulaştı.",
      ],
      captions: [null, [
        "Üst ve sol kenardaki turkuaz parçalar birlikte uzuyor. Her sarı dikdörtgenin bir kenarı uzarken öteki kenarı ne yapıyor?",
        "A’nın payı 0,35 olduğunda her sarı alan 0,35 × 0,65 olur. Ortadaki çubuğun niçin iki parçalı olduğunu açıkla.",
        "Kare dört eşit parçaya ayrıldı. Aynı genotipe giden iki farklı seçimi birleştirirsen ortadaki çubuk hangi değere ulaşıyor?",
      ]],
    },
  );
  add(
    "salgin-modelleri-sir",
    "Aynı kişiyi iki kez sayma",
    "Kapalı bir grupta durumları birbirinden ayır. Her değişimde toplam kişi sayısının korunduğunu tek tek işaretlerden oku.",
    [
      [
        "Grubu sabitle",
        "On iki kişilik kurgusal bir izlemde tek bir kişi başlangıçta enfeksiyon geçiriyor. Her işaret baştan sona aynı kişiyi temsil eder.",
      ],
      [
        "Durumları izle",
        "Bir rengi sayarken aynı kişiyi iki kez sayma. Her simgenin altındaki kısa şeritte o kişinin daha önce hangi renklerle gösterildiğini görebilirsin.",
      ],
      [
        "Anlık sayımları ayır",
        "Her kişi aynı anda tek bir gruptadır. Gri bölüm varsa onu ayrıca say. Bu kurgusal kayıt, hangi bilgiyi kesin olarak okuyabildiğimizi gösteriyor.",
      ],
    ],
    (p, t) => {
      const events = [
          [-1, 0.36],
          [0.18, 0.64],
          [0.26, 0.74],
          [0.35, 0.85],
          [0.39, 0.88],
          [0.51, 0.93],
          [0.55, 0.97],
        ],
        counts = [0, 0, 0, 0];
      for (const i of seq(12)) {
        const e = events[i],
          s = p.choice && i === 6 && t >= 0.75 ? 3 : !e || t < e[0] ? 0 : t < e[1] ? 1 : 2;
        counts[s]++;
        const x = 99 + (i % 6) * 120,
          y = 100 + Math.floor(i / 6) * 108,
          col = [sky, red, sea, faint][s];
        if (s === 3) {
          p.dash(x - 21, y + 26, x + 21, y - 26, sun, 3);
          p.text(x + 32, y, "?", 21, sun);
        }
        p.dot(x, y - 14, 12, col);
        p.arc(x, y + 16, 18, Math.PI, 2 * Math.PI, col, 10);
        p.line(x - 40, y + 37, x + 40, y + 37, dim, 5);
        const stops = [0, ...(e || []), ...(p.choice && i === 6 ? [0.75] : []), t]
          .filter(v => v >= 0 && v <= t).sort((a,b) => a - b);
        for (let j = 1; j < stops.length; j++) {
          const from = stops[j - 1], to = stops[j];
          if (from === to) continue;
          const state = p.choice && i === 6 && from >= 0.75 ? 3 : !e || from < e[0] ? 0 : from < e[1] ? 1 : 2;
          p.line(x - 40 + 80 * from, y + 37, x - 40 + 80 * to, y + 37, [sky, red, sea, faint][state], 5);
        }
      }
      p.text(
        400,
        302,
        "Duyarlı " +
          counts[0] +
          "   Enfeksiyon geçiren " +
          counts[1] +
          "   İyileşmiş " +
          counts[2] +
          (p.choice ? "   Belirsiz " + counts[3] : ""),
        19,
      );
      p.text(400, 351, "Okunan kayıt  " + (12 - counts[3]) + " / 12", 21, sun);
    },
    {
      label: "Son gözlemin okunabilirliği",
      options: ["12 kayıt okunaklı", "Bir durum kaydı eksik"],
      results: [
        "Son anda beş kişi duyarlı, yedi kişi iyileşmiş olarak kayıtlıdır. On iki kişinin de durumu bilinir.",
        "Son gözlemde beş kişi duyarlı, altı kişi iyileşmiş olarak okunur. Yedinci kişinin son durumu belirsizdir. On iki kişilik grupta iyileşenlerin sayısı altı ya da yedi olabilir.",
      ],
      captions: [
        null,
        [
          "On iki kişiyi ekrandaki sabit yerlerinden izle. Başlangıç kayıtları her iki koşulda da okunaklıdır.",
          "Son gözleme gelindiğinde bir işaret griye döner. Kişi hâlâ kayıttadır, hangi durumda olduğu okunamaz.",
          "Son gözlemde beş kişi duyarlı, altı kişi iyileşmiş olarak okunur. Yedinci kişinin son durumu belirsizdir. On iki kişilik grupta iyileşenlerin sayısı altı ya da yedi olabilir.",
        ],
      ],
    },
  );
  add(
    "sinir-hucresi-ve-aksiyon-potansiyeli",
    "Uyarı ilerlerken zar yerinde kalır",
    "Akson boyunca beş sabit zar parçasına bak. Potansiyel değişimi bunlara aynı anda mı ulaşır?",
    [
      [
        "Bir bölgeyi seç",
        "Yalın akson kesitindeki beş istasyon birbirinden eşit uzaklıkta. Her küçük gösterge kendi yerindeki zar durumunu izler.",
      ],
      [
        "Cepheyi takip et",
        "Uyarılan bölge kısa süreliğine mercan rengine döner. Komşu bölümün yanıtı biraz sonra başlar.",
      ],
      [
        "Eski yerine bak",
        "Cephe ilerledikten sonra önceki bölge dinlenme durumuna döner. İlerleyen, zar parçasının kendisi değil yerel değişimlerin dizisidir.",
      ],
    ],
    (p, t) => {
      const x = 40 + (p.choice ? 360 : 720) * t;
      p.box(62, 151, 677, 69, deep, sky, 33);
      for (const i of seq(80)) {
        const X = 75 + 8.2 * i,
          z = Math.exp(-((X - x) ** 2) / 2600);
        p.line(X, 156, X, 166 + 14 * z, z > 0.2 ? red : sky, 4);
        p.line(X, 206 - 14 * z, X, 217, z > 0.2 ? red : sky, 4);
      }
      for (const i of seq(5)) {
        const X = 112 + i * 145,
          z = Math.exp(-((X - x) ** 2) / 2600);
        p.line(X, 220, X, 259, dim, 2);
        p.arc(X, 266, 20, Math.PI, tau, faint, 2);
        p.line(
          X,
          266,
          X + 17 * Math.cos(Math.PI * (1 - z)),
          266 - 17 * Math.sin(Math.PI * z),
          z > 0.2 ? red : sea,
          3,
        );
      }
      p.text(400, 342, "Yerel zar değişimi  →", 22);
    },
    {
      label: "İletinin modeldeki hızı",
      options: ["Tam yolu aynı sürede", "Aynı sürede yarım yol"],
      results: [
        "Sinyal gözlem süresinde zar şeridinin öteki ucuna ulaşır.",
        "İletim hızı yarıya düşünce aynı sürede sinyal yarı mesafeye ulaşır. Soldaki algılayıcılar önce sapar.",
      ],
    },
  );
  publish();
})();
