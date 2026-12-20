/* Kayacın katmanından yıldız ışığına, mekânsal ve zamansal kesitler. */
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
  function stars(p) {
    seq(63).forEach((i) =>
      p.dot(37 + ((i * 163) % 730), 41 + ((i * i * 71) % 245), i % 6 === 0 ? 1.9 : 1, i % 4 ? faint : white),
    );
  }
  add(
    "atmosfer-ve-hava",
    "Yamaçta bir litre hava",
    "Kıyıda bir litre kuru havayı izlemeye başla. Sarı kesik çizgi ilk sıcaklığı gösteriyor. Dağa tırmandıkça aşağıdaki iki ölçüden hangisi büyüyor?",
    [
      ["Havayı işaretle", "Kesikli çemberi esnek bir sınır gibi düşün. İçindeki havayı yol boyunca izliyoruz. Bu hava çevresiyle karışmıyor ve ısı alışverişi yapmıyor."],
      ["Yarım kilometre", "Dış basınç azaldıkça hava genişliyor. Çevresini iterken yaptığı iş için gereken enerjiyi nereden buluyor? Termometredeki düşüşü oku."],
      ["Aynı yolu tekrarla", "Başlangıç sıcaklığını değiştir. Son sıcaklıklar farklı olsa da termometrenin ilk işaretten ne kadar uzaklaştığını karşılaştır."],
    ],
    (p, t) => {
      const start = p.choice ? 15 : 20, temperature = start - 9.8 * t;
      // Kuru ideal gazda T V^(γ−1) sabit. γ ≈ 1,4. Sıcaklık oranı kelvin cinsinden.
      const volume = ((start + 273.15) / (temperature + 273.15)) ** 2.5;
      const y = 266 - 188 * t, x = 139 + 322 * t, r = 36 * Math.cbrt(volume);
      const air = p.c.createLinearGradient(0, 22, 0, 304);
      air.addColorStop(0, "#153552");
      air.addColorStop(1, "#3d777a");
      p.box(24, 24, 530, 290, air, null, 16);
      p.path([[25, 277],[117, 230],[186, 266],[298, 160],[374, 188],[470, 102],[554, 131],[554, 301],[25, 301]], null, 0, "#335466");
      p.path([[25, 296],[161, 293],[237, 261],[310, 224],[445, 176],[513, 121],[554, 146],[554, 314],[25, 314]], null, 0, "#183e48");
      p.path([[460, 164],[513, 121],[554, 146],[554, 157],[517, 143],[499, 156],[498, 146]], null, 0, "#bdd6d4");
      for (const [h, title] of [[78, "1 km"], [172, "0,5 km"], [266, "0 km"]]) {
        p.dash(104, h, 541, h, "#b6e0e144");
        p.text(93, h, title, 19, white, "right");
      }
      p.line(139, 266, x, y, sea, 4);
      p.dash(139, 266, 461, 78, white);
      p.dot(x, y, r, deep);
      p.c.save();
      p.c.setLineDash([6, 5]);
      p.dot(x, y, r, null, white, 3);
      p.c.restore();
      for (const i of seq(12)) {
        const a = tau * (i / 12 + (i % 2 ? t : -t));
        const b = r * (0.5 + 0.26 * wave(i / 6 + 2 * t));
        p.dot(x + b * Math.cos(a), y + b * Math.sin(a), 3.6, temperature > 15 ? sun : sky);
      }
      const mark = n => 305 - n * 12;
      p.box(611, 40, 18, 248, deep, dim, 9);
      p.box(616, mark(temperature), 8, 292 - mark(temperature), sea);
      p.dot(620, 294, 15, sea, deep, 3);
      for (let n = 5; n <= 20; n++) {
        p.line(634, mark(n), n % 5 ? 643 : 655, mark(n), faint);
        if (!(n % 5)) p.text(668, mark(n), n + " °C", 20, white, "left");
      }
      p.dash(567, mark(start), 659, mark(start), sun);
      p.dot(620, mark(temperature), 8, sea, white, 2);
      p.text(138, 356, Math.round(1000 * t) + " m", 25);
      p.text(406, 356, "Hacim  " + Math.round(volume * 1000) + " mL", 23, sun);
      p.text(671, 356, fmt(temperature, 1) + " °C", 26, sea);
    },
    {
      label: "Kuru paketin başlangıç sıcaklığı",
      options: ["20 °C", "15 °C"],
      results: [
        "Bir kilometrede sıcaklık 20 °C’den 10,2 °C’ye indi. Başlangıçtaki 1.000 mL hava artık yaklaşık 1.089 mL yer kaplıyor.",
        "Sıcaklık 15 °C’den 5,2 °C’ye indi. Başlangıçtaki 1.000 mL hava artık yaklaşık 1.090 mL yer kaplıyor. Sıcaklıktaki düşüş yine 9,8 °C.",
      ],
    },
  );
  add(
    "depremler-ve-sismik-dalgalar",
    "Kayıttan başlangıç saati silinirse",
    "Bir istasyonda aynı kaynaktan birlikte çıkan iki dalgayı kaydet. P dalgası saniyede 6 km, S dalgası 3 km yol alıyor. Kaynak saatini bilmeden yalnız alttaki çizgiden uzaklığı bulabilir misin?",
    [
      ["Cepheleri yarıştır", "Kayaç boyunca hızları sabit tuttuk. Sarı ve mavi yayların kesikli yolu kestiği yerlere bak. Hangi dalga, ötekinin iki katı yol alıyor?"],
      ["İlk izi bul", "Bir cephe istasyona vardığı anda alt şeritte bir çizgi beliriyor. Henüz ikinci çizgi yoksa süreyi biraz ilerlet. İki kaydın başladığı yerleri işaretle."],
      ["Aradaki süreyi ölç", "Alt şeritte iki başlangıç arasındaki küçük aralıkları say. Her biri bir saniye. İstasyonu yaklaştırdığında aralık sayısıyla uzaklık aynı oranda mı küçülüyor?"],
    ],
    (p, t) => {
      const sec = 24*t, d = p.choice ? 30 : 60, first = d/6, second = d/3;
      const scale = 9, x = 106, y = 181, sy = 84, sx = x+Math.sqrt((d*scale)**2-(y-sy)**2);
      p.text(29, 28, "P   6 km/s", 22, sun, "left");
      p.text(207, 28, "S   3 km/s", 22, sky, "left");
      p.text(766, 28, "Yol  "+d+" km", 23, white, "right");
      p.c.save();
      p.c.beginPath();
      p.c.rect(27,sy,746,144);
      p.c.clip();
      p.box(23,78,754,157,"#253b48");
      // Aynı hız modelinde kayaç dokusu yalnızca kesiti ayırt ettirir.
      for(const i of seq(90)) {
        const xx = 31+(i*113)%738, yy = 91+(i*53)%131;
        p.line(xx,yy,xx+6+(i%3)*3,yy-2,"#62819466",2);
      }
      p.line(x,y,sx,sy,"#dae4dc5e",3);
      p.dash(x,y,sx,sy,white);
      for(const [speed,c] of [[6,sun],[3,sky]]) {
        const r = speed*scale*sec, u = r/(d*scale);
        for (let i = 2; i >= 0; i--) p.arc(x,y,r-10*i,0,tau,i ? c+"54" : c, i ? 2 : 4);
        if (u <= 1) p.dot(mix(x,sx,u), mix(y,sy,u), 7, c, deep);
      }
      p.c.restore();
      p.line(27,sy,773,sy,"#71b9a5",4);
      p.glow(x,y,13,red);
      p.text(x, 210, "Kaynak", 19, white);
      p.box(sx-21, sy-23,42,22, deep, faint);
      p.line(sx,sy-23,sx,sy-37,white,3);
      p.dot(sx,sy-37,6,sec<first ? white : sec<second ? sun : sky);
      p.dot(sx,sy,6,white);
      p.text(sx+31,sy-21,"İstasyon",20,white,"left");
      const X = z => 52+29*z;
      p.box(28,239,744,109,"#0c222e",dim,10);
      for (const j of seq(25)) {
        const big = j%5===0;
        p.line(X(j), big ? 250 : 330, X(j), 340, big ? dim : faint,1.8);
        if (big) p.text(X(j),365,j,19,faint);
      }
      p.text(729, 365, "s", 19, faint);
      p.line(X(0),298,X(24),298,dim,2);
      // Yapay kayıt, ilk varışların yerini gösterir. Genlikler şematiktir.
      const pulse = (u, f) => u < 0 ? 0 : Math.exp(-.76*u)*Math.sin(tau*f*u);
      const signal = z => 298-23*pulse(z-first,2.6)-32*pulse(z-second,1.75);
      p.trace(z => [X(z),signal(z)],0,sec,white,2.5,Math.max(1,Math.ceil(sec*30)));
      if (sec >= first) {
        p.line(X(first),263,X(Math.min(sec,second)),263,sea,3);
        p.line(X(first),251,X(first),331,sun,3);
        p.text(X(first)-19,261,"P",22,sun);
      }
      if (sec >= second) {
        p.line(X(second),251,X(second),331,sky,3);
        p.text(X(second)+19,261,"S",22,sky);
        p.text((X(first)+X(second))/2,252,(second-first)+" s",20,sea);
      }
      p.dot(X(sec),signal(sec),6,sea,deep);
      p.box(588,179,164,38,"#10202bf0",dim,11);
      p.text(670,198,"Süre  "+fmt(sec)+" s",21);
    },
    {
      label: "Kaynak ile istasyon arası",
      options: ["60 km", "30 km"],
      results: [
        "P dalgası 10. saniyede, S dalgası 20. saniyede geldi. Bu modelde her 6 km için bir saniye gecikme oluşur. İki çizgi arasındaki 10 saniye 60 km’lik bir yola karşılık gelir.",
        "İlk çizgi 5. saniyeye, ikincisi 10. saniyeye düştü. 5 saniyelik fark 30 km’lik bir yola karşılık geliyor. Kayıttan yönü çıkaramıyoruz.",
      ],
    },
  );
  add(
    "derin-zaman-ve-radyometrik-tarihleme",
    "Kristalin içinde iki türlü sarı nokta",
    "Kristal kapandığında 64 ana atom var. Mavi bir nokta sarıya döndüğünde bir ürün atomu oluşuyor. Başlangıçta da ürün varsa hangilerini yaş hesabına katarsın?",
    [
      ["İlk sayımı yap", "Kristal kapandıktan sonra içeriye atom girmiyor, dışarıya atom çıkmıyor. Daha ilk karede sarı bir nokta gördüysen çevresindeki halkayı aklında tut."],
      ["İlk yarı ömrü bitir", "Mavi noktaların yarısı sarıya döndü. Çubuklarda kalanlarla yeni oluşanları karşılaştır. Gösterilen sayılar, çok sayıda özdeş kristalde beklenen ortalamanın en yakın tam sayıya yuvarlanmış hâli."],
      ["İkinci yarıyı say", "Şimdi yalnız bir önceki sayımda kalan mavi noktaların yarısı dönüşüyor. Toplam üründen ilk karedeki halkalıları çıkar. Bulduğun sayıyla son mavi noktaları topladığında kaç ediyor?"],
    ],
    (p, t) => {
      const age = 2*t, expected = 64*Math.pow(.5,age), n = Math.round(expected), old = p.choice ? 8 : 0;
      p.text(184,30,"Kapalı kristal",23);
      const corners = [[19,117],[84,60],[287,60],[358,107],[358,280],[298,343],[71,343],[19,283]];
      const tones = ["#31616d","#487987","#2a5062","#214356","#2e5a68","#325568","#204a5e","#427784"];
      for (const i of seq(8)) p.path([corners[i],corners[(i+1)%8],[182,188]],dim,1,tones[i]);
      p.path(corners,sky,2,"#1526392b");
      p.box(60,82,259,238,"#10202bda",dim,17);
      // En yakın tam sayıya geçildiği anda ilgili noktayı kısa süre aydınlat.
      for (const i of seq(64)) {
        const rank = (i*29)%64, u = 84+(i%8)*28+(Math.floor(i/8)%2)*12, v = 100+Math.floor(i/8)*25;
        const dt = age - Math.log2(64/(rank+.5));
        if (dt >= 0 && dt < .09) p.dot(u,v,8+dt*75,null,"#ffd77a89",2);
        p.dot(u,v,7.5,rank<n ? sky : sun);
      }
      p.line(72,288,306,288,dim,1.5);
      for (const i of seq(8)) p.dot(91+i*28,304,8,i<old ? sun : null,i<old ? white : dim,2);
      p.text(184,373,old ? "Halkalı ürün  8" : "Başlangıç ürünü  0",21,white);
      const X = z => 420+5*z;
      for (const [row,name,count,c] of [[0,"Kalan ana atom",n,sky],[1,"Yeni ürün",64-n,sun],[2,"Tüm ürünler",64-n+old,white]]) {
        const y = 36 + row*79;
        p.text(420,y,name,22,c,"left");
        p.text(773,y,count,25,c,"right");
        p.box(420,y+19,320,21,dim);
        if(row===2 && old) p.box(420,y+19,old*5,21,"#b29550",white);
        if(count) p.box(X(row===2 ? old : 0), y+19, (row===0 ? n : 64-n)*5,21,row===0 ? sky : sun);
        for (let j=1;j<8;j++) p.line(X(8*j),y+19,X(8*j),y+40,deep,2);
      }
      p.text(584,279,"Geçen yarı ömür  "+fmt(age,2),22,white);
      p.line(428,317,740,317,dim,4);
      p.line(428,317,428+312*t,317,sea,5);
      for (const j of seq(3)) {
        p.line(428+156*j,306,428+156*j,328,white,2);
        p.text(428+156*j,357,j,22,white);
      }
      p.dot(428+312*t,317,9,sea,deep);
    },
    {
      label: "Kapalı kristalde başlangıç ürünü",
      options: ["Ürün başlangıçta yok", "Başlangıçtan kalan 8 ürün"],
      results: [
        "İlk yarı ömürde 32, ikinci yarı ömürde 16 yeni ürün atomu oluştu. Toplam 48 ürün ve 16 ana atom var. Başlangıçtaki ana atomların dörtte biri kaldı.",
        "56 sarı noktanın 8’i başlangıçtan beri oradaydı. Yeni oluşan 48 ürün ve kalan 16 ana atom, başlangıçtaki 64 ana atomu veriyor. Geçen süre yine iki yarı ömür.",
      ],
    },
  );
  add(
    "iklim-ve-sera-etkisi",
    "Yüzeyden çıkanla uzaya ulaşan aynı mı?",
    "İki gezegen de Güneş’ten metrekare başına 240 watt soğuruyor. Dengedeki iki gezegenin kızılötesi ışınımını izle. Uzaya gidenle yüzeyden çıkanı iki ayrı yerde ölçeceğiz.",
    [
      ["Güneş’ten geleni say", "Yansıyan ışığı hesaptan çıkardık. Sarı ok yüzeyin soğurduğu gücü gösteriyor. Modelde tek katman var ve bu katman güneş ışığını geçiriyor."],
      ["Katmanı izle", "Mercan renkli ok yüzeyin kızılötesi yayımını gösteriyor. Katmanda durursa, katmanın kendi yayımını izle. Okun kalınlığı birim alandan geçen gücü gösteriyor."],
      ["Yüzeyde hesabı kapat", "Yüzeye inen okların değerlerini topla. Yüzeyin yaydığı güçle karşılaştır. Şimdi uzaya çıkan okun yanındaki sayıya bak. Aynı enerji hesabını bu sınırda nasıl kurarsın?"],
    ],
    (p, t) => {
      const open = !!p.choice, surface = open ? 240 : 480;
      stars(p);
      p.box(18,149,764,60,open ? "#22445995" : "#315472ee",dim,18);
      p.box(18,276,764,48,"#2c605c",null,14);
      p.path([[30,301],[65,269],[97,290],[153,242],[205,292],[273,301],[340,309],[30,309]],null,0,"#3f8176");
      p.path([[128,264],[153,242],[173,261],[152,257],[144,261]],null,0,white);
      for(const i of seq(6)) p.line(481+i*42,296-i%2*7,503+i*42,296-i%2*7,sea,2);
      p.glow(64,49,32,sun);
      p.text(649,178,open ? "Geçirgen" : "Soğurucu",23,white);
      p.text(220,35,"Akı  (W/m²)",22,faint);
      p.text(647,32,"Uzaya",21,faint);
      p.text(401,302,"Yüzey",22,white);
      const flow = (x,y,X,Y,c,w,from,to) => {
        const z = phase(t,from,to);
        if (!z) return;
        const end = [mix(x,X,z),mix(y,Y,z)];
        p.arrow(x,y,...end,c,w,18);
        // Sürekli akıda nokta aralıkları zaman akışını izlemeyi kolaylaştırır.
        for (let k = 0; k<4; k++) {
          const u = (k/4+t*1.65)%1;
          if (u<z*.91) p.dot(mix(x,X,u),mix(y,Y,u),w*.25,white);
        }
      };
      flow(88,67,234,272,sun,9,0,.23);
      p.text(92,124,"240",26,sun);
      if (t>.23) {
        flow(333,272,333,open ? 37 : 178,red,open ? 9 : 18,.23,open ? .95 : .51);
        p.text(270,234,surface,26,red);
      }
      if (!open && t>=.51) {
        p.glow(333,178,16,red);
        flow(354,157,481,37,pink,9,.51,.97);
        flow(354,196,481,272,pink,9,.51,.97);
        p.text(510,226,"240",26,pink);
      }
      if (t >= (open ? .95 : .97)) p.text(647,68,"240 W/m²",25,open ? red : pink);
      const caption = t<.23 ? "Alınan güneş enerjisi" : t<.51 ? "Yüzeyden kızılötesi yayım" :
        open ? "Doğrudan geçiş" : "Katmandan iki yöne yayım";
      if(t<.97) p.text(400,361,caption,24);
      else {
        p.text(224,361,open ? "240 = 240 W/m²" : "240 + 240 = 480 W/m²",24);
        p.text(591,361,"Yüzey  ≈ "+(open ? 255 : 303)+" K",24,sun);
      }
    },
    {
      label: "Seçilen uzun dalga için katmanın davranışı",
      options: ["Soğurup yeniden yayıyor", "Geçiriyor"],
      results: [
        "Yüzey 240 W/m² güneş ışığına ek olarak katmandan 240 W/m² aldı. Yaydığı 480 W/m²’yi katman soğurdu. Katmanın uzaya yaydığı 240 W/m² dışarıdan geleni dengeledi.",
        "Geçirgen katman bu modelde kızılötesi ışınımı soğurmuyor ve yaymıyor. Yüzeyden çıkan 240 W/m² doğrudan uzaya ulaştı. İki gezegenin uzaya yaydığı güç aynı.",
      ],
    },
  );
  add(
    "karbon-dongusu-ve-rezervuarlar",
    "Bir yaprakta iki dönüş yolu",
    "Sarı nokta bir karbon atomu. Yol boyunca noktanın yanında ne zaman iki oksijen atomu, ne zaman bir yaprak gördüğüne dikkat et.",
    [
      ["Havadan yaprağa", "Bitki fotosentez sırasında havadan karbondioksit alıyor. İzlediğin karbon atomu yaprağın ürettiği şekerin yapısına katılıyor."],
      ["Yol ayrımı", "Sarı izin toprak çizgisini geçip geçmediğini kontrol et. Yaprakla taşınan karbon ile bitkinin solunumla verdiği karbon farklı yollar izliyor."],
      ["Son durağı bul", "Karbon yeniden bir karbondioksit molekülünde. Aynı son kareyi görmen iki yolun aynı sürede tamamlandığını gösterir mi?"],
    ],
    (p, t) => {
      const direct = p.choice === 1, a = smooth(phase(t, 0, 0.32));
      const fall = smooth(phase(t, 0.36, 0.64)), rise = smooth(phase(t, 0.71, 1));
      const leaf = u => [324 + 170 * u + 24 * wave(u), 148 + 125 * u];
      const position = u => {
        if (u < 0.34) {
          const k = smooth(phase(u, 0, 0.32));
          return [91 + 233 * k, 105 + 43 * k - 36 * Math.sin(Math.PI * k)];
        }
        const k = smooth(phase(u, 0.36, 0.64));
        if (!direct && u <= 0.71) return leaf(k);
        const f = smooth(phase(u, 0.71, 1));
        if (direct) return [324 + 195 * k + 187 * f, 148 - 69 * k + 16 * f - 24 * Math.sin(Math.PI * k)];
        return [494 + 212 * f, 273 - 178 * f - 42 * Math.sin(Math.PI * f)];
      };
      p.box(25, 247, 750, 66, "#66483e", null, 9);
      for (const i of seq(55)) p.dot(32 + (i * 61) % 735, 257 + (i * i * 47) % 52, 2 + i % 3, "#9e6e4d");
      p.line(26, 247, 774, 247, sea, 2);
      const drawLeaf = (x, y, angle, color) => {
        p.c.save();
        p.c.translate(x, y);
        p.c.rotate(angle);
        p.c.beginPath();
        p.c.moveTo(-52, 0);
        p.c.bezierCurveTo(-30, -32, 16, -27, 52, 0);
        p.c.bezierCurveTo(16, 27, -30, 32, -52, 0);
        p.c.fillStyle = color;
        p.c.fill();
        p.c.lineCap = "butt";
        p.line(-51, 0, 48, 0, deep, 2);
        for (const j of [-1, 1]) for (const k of [-27, -7, 13]) p.line(k, 0, k + 16, j * (k === 13 ? 11 : 16), deep, 2);
        p.c.restore();
      };
      p.path([[272, 247],[263, 196],[283, 170]], sea, 7);
      for (const side of [-1, 1]) p.path([[272,247],[272 + side * 23,283],[272 + side * 56,295]], "#c49770", 3);
      drawLeaf(220, 177, 0.41, "#59ab90");
      drawLeaf(309, 208, -0.23, "#4c997b");
      drawLeaf(...leaf(direct ? 0 : fall), -0.48 + (direct ? 0 : fall * 3.7), !direct && fall > 0.25 ? "#d4885c" : sea);
      if (!direct && t > .58) {
        // Ayrıştırıcılar dökülen yaprağın çevresinde. Aynı işaretli karbonu izle.
        p.c.save();
        p.c.globalAlpha = phase(t, .58, .69);
        for (const i of seq(8)) {
          const a = i * tau / 8, radius = 36 + 5 * wave(4 * t + i / 8);
          const x = 494 + 53 * Math.cos(a), y = 279 + .65 * radius * Math.sin(a);
          p.ellipse(x, y, 8, 3, "#bbd798", null, 1, a + t * 4);
        }
        p.c.restore();
      }
      p.trace(position, 0, t, sun, 3, 90);
      const [x, y] = position(t);
      const gas = t < 0.32 ? 1 - phase(a, 0.65, 1) : direct ? phase(fall, 0, 0.35) : phase(rise, 0, 0.3);
      if (gas > 0) for (const s of [-1, 1]) {
        p.line(x, y, x + s * 30 * gas, y, white, 3);
        p.dot(x + s * 30 * gas, y, 12 * gas, red, white, 1);
      }
      p.glow(x, y, 15, sun);
      p.dot(x, y, 12, sun, deep, 2);
      p.text(x, y, "C", 17, deep);
      p.text(82, 40, "Hava", 22, sky);
      p.text(105, 281, "Toprak", 22);
      p.text(400, 355, t < 0.32 ? "Fotosentez" : t < 0.36 ? "Yaprakta" : direct
        ? (t < 0.64 ? "Bitkinin solunumu" : "Havadaki CO₂")
        : t < 0.64 ? "Yaprak dökümü" : t <= 0.71 ? "Topraktaki yaprak" : t < 1 ? "Ayrıştırıcıların solunumu" : "Havadaki CO₂", 24, sun);
    },
    {
      label: "Yapraktan sonraki karbon yolu",
      options: ["Toprağa, ardından havaya", "Doğrudan solunuma"],
      results: [
        "İşaretli atom yaprakla toprağa indi. Yaprağı parçalayan canlıların solunumuyla karbondioksit içinde havaya döndü.",
        "Bitki solunum yaparken işaretli karbon atomu karbondioksitle havaya döndü. Sarı iz hep toprak çizgisinin üstünde kaldı.",
      ],
    },
  );
  add(
    "kent-planlama",
    "Köprünün iki ucunda",
    "Okul ve ev aynı hizada. Öğrenci karşı kıyıya geçmek için yolunu nerede uzatıyor? Yürüdükçe haritada renklenen yolu alttaki cetvelde birleştir.",
    [
      ["İki sabit nokta", "Evin ve okulun arasını cetvelle ölçersen 524 birim bulursun. Bu çizginin hangi bölümü yürünebilir bir sokak?"],
      ["Nehrin ortası", "Köprüye gelene kadar doğuya ve kuzeye kaç birim yürüdün? Karşı kıyıya geçtiğinde okulla aynı hizaya dönmek için hangi yönde yürümen gerekecek?"],
      ["Yolu aç", "Alt şeritte sarı parçalar doğuya, mavi parçalar kuzeye veya güneye yürüdüğün mesafeler. Kuzeye ve güneye attığın adımların toplama etkisi nedir?"],
    ],
    (p, t) => {
      const bridge = p.choice ? 241 : 73;
      const points = [[138, 241], [315, 241], [315, bridge], [485, bridge], [485, 241], [662, 241]];
      const total = 524 + 2 * (241 - bridge);
      const steps = t * total;
      p.box(47, 36, 706, 238, "#162f39");
      p.box(348, 35, 104, 240, water);
      for (const i of seq(16)) {
        const yy = 41 + (i * 37 + 85 * t) % 226, xx = 356 + (i * 37) % 69;
        p.line(xx, yy, xx + 15, yy, "#5793a7", 2);
      }
      for (const l of [49, 485]) {
        for (const y of [73, 157, 241]) p.line(l, y, l + 266, y, "#496273", 6);
        for (const x of [l, l + 89, l + 177, l + 266]) p.line(x, 36, x, 272, "#496273", 6);
        for (const i of seq(3)) for (const j of seq(2)) {
          const x = l + 11 + 89 * i, y = 85 + 84 * j;
          p.box(x, y, 65, 59, (i + j) % 2 ? "#265155" : "#314653", null, 6);
          if ((i + j) % 2) {
            for (const k of seq(3)) p.dot(x + 14 + 17 * k, y + (k === 1 ? 18 : 39), 9, "#437d70");
          } else {
            p.box(x + 10, y + 11, 16, 37, "#4b6271");
            p.box(x + 33, y + 11, 23, 18, "#526e78");
          }
        }
      }
      for (const y of p.choice ? [73, 241] : [73]) {
        p.box(311, y - 11, 178, 22, stone, faint);
        p.dash(319, y, 481, y, white);
      }
      p.dash(138, 241, 662, 241, faint);
      p.arrow(25, 103, 25, 61, white, 2);
      p.text(25, 41, "K", 17);
      for (const [x, name] of [[138, "Ev"], [662, "Okul"]]) {
        p.box(x - 16, 212, 32, 25, white);
        p.path([[x - 23, 212], [x, 194], [x + 23, 212]], null, 0, x === 138 ? red : sea);
        p.box(x - 5, 222, 10, 15, deep);
        p.box(x - 32, 165, 64, 28, deep, null, 8);
        p.text(x, 179, name, 20);
      }
      const ruler = n => 56 + n * 0.8;
      p.box(56, 294, 688, 13, deep, dim, 6);
      p.path(points, "#887e62", 4);
      let ran = 0, east = 0;
      let dot = points[0];
      for (const [[x, y], [X, Y]] of points.slice(1).map((q, i) => [points[i], q])) {
        const length = Math.abs(X - x) + Math.abs(Y - y);
        if (!length || steps <= ran) continue;
        const d = Math.min(length, steps - ran);
        const color = x === X ? sky : sun;
        if (x !== X) east += d;
        dot = [mix(x, X, d / length), mix(y, Y, d / length)];
        p.line(x, y, ...dot, color, 6);
        p.box(ruler(ran), 294, d * 0.8, 13, color, null, 1);
        ran += d;
      }
      p.line(ruler(steps), 287, ruler(steps), 316, white, 2);
      // Düz mesafenin bittiği çizgi, kuzeye çıkılan rotadaki ek yolu görünür kılar.
      p.line(ruler(524), 284, ruler(524), 319, sun, 3);
      if (steps > 524) p.line(ruler(524), 319, ruler(steps), 319, sky, 3);
      p.dot(...dot, 11, red, white, 3);
      p.text(136, 352, "Doğu  " + Math.round(east), 22, sun);
      p.text(396, 352, "Kuzey + güney  " + (Math.round(steps) - Math.round(east)), 22, sky);
      p.text(663, 352, "Toplam  " + Math.round(steps), 23);
    },
    {
      label: "Yaya bağlantısı",
      options: ["Mevcut köprü", "Yakın köprü açık"],
      results: [
        "Doğuya 524 birim, kuzeye 168 ve güneye 168 birim. Öğrenci toplam 860 birim yürüdü. İki dikey yol parçası öğrenciyi başlangıç hizasına geri getirdi.",
        "Öğrenci doğuya doğru 524 birim yürüdü. Yeni köprü, 168 birimlik iki yol parçasını da ortadan kaldırdığı için yol 336 birim kısaldı.",
      ],
    },
  );
  add(
    "levha-tektonigi",
    "Sırtın iki yanındaki şeritler",
    "Sırtın iki yanında aynı anda oluşan kabuk parçalarını sarı noktalarla izle. İşaretli parçalar yaşlandıkça sırtla aralarındaki uzaklık nasıl değişiyor?",
    [
      [
        "Sırttan başla",
        "Ortadaki sırt yeni okyanus kabuğunun oluştuğu yerdir. İki yanındaki kabuk ters yönlere uzaklaşır.",
      ],
      [
        "Kayıt yönünü değiştir",
        "Açık ve koyu şeritler oluşum anındaki karşıt manyetik kutuplulukları simgeler. Her renk aralığı aynı uzunlukta olmak zorunda değildir.",
      ],
      [
        "Eş şeritleri bul",
        "Sabit ve iki yana eşit yayılma varsayımında yaşı eşit kayıtlar sırta eşit uzaklıktadır. Sırtın en yakınındaki kayıt en gençtir.",
      ],
    ],
    (p, t) => {
      const bounds = [0, 30, 67, 96, 149, 169, 215, 272, 318],
        width = 20 + 298 * t;
      for (const j of seq(8)) {
        const a = bounds[j],
          b = Math.min(width, bounds[j + 1]);
        if (a >= b) break;
        for (const s of [-1, 1]) {
          const spread = p.choice ? 0.5 : 1,
            x1 = 400 + s * spread * (width - a),
            x2 = 400 + s * spread * (width - b);
          p.box(Math.min(x1, x2), 152, Math.abs(x2 - x1), 100, j % 2 ? water : "#79858b", null, 0);
        }
      }
      const scale = p.choice ? 0.5 : 1;
      for (const side of [-1, 1]) {
        const x = 400 + side * scale * (width - 10);
        p.dot(x, 175, 5, sun, deep, 1);
        p.dash(x, 251, x, 293, sun);
        p.line(400, 286, x, 286, sun, 3);
        p.dot(x, 286, 4, sun);
      }
      p.line(400, 275, 400, 297, faint, 2);
      p.text(400, 51, "Aynı yaşta iki kayıt", 22, sun);
      p.path(
        [
          [370, 251],
          [400, 208],
          [430, 251],
        ],
        red,
        3,
        stone,
      );
      p.arrow(345, 111, p.choice ? 305 : 265, 111, sea);
      p.arrow(455, 111, p.choice ? 495 : 535, 111, sea);
      p.text(400, 340, "İki yanda da sırta eşit uzaklık", 22);
    },
    {
      label: "İki yana açılma hızı",
      options: ["Başvuru hızı", "Yarı hız"],
      results: [
        "Eş süreli manyetik kayıtlar başvuru hızında daha geniş şeritlere yayılır.",
        "Aynı terslenme zamanlarında daha yavaş açılan tabanda şeritler yarı genişliktedir. İki yandaki dizilim yine simetriktir.",
      ],
    },
  );
  add(
    "okyanus-ve-gelgitler",
    "Ay her noktayı kendine çekiyor",
    "Üç oku aynı çizgiden başlat. Her birinden Dünya’nın merkezindeki ivmeyi çıkarırsan geriye hangi yöne bakan oklar kalır?",
    [
      ["Üç çekim", "Ay sağda. Uzak kıyıda da Ay’a doğru bir ivme var. İlk üç okun ucunu merkez satırındaki okun ucuyla karşılaştır."],
      ["Ortak pay", "Kesikli çizgi merkezdeki okun ucunda başlıyor. Bu çizgi ile her okun ucu arasındaki farkı izle. Çizgi sıfıra taşındığında orta sırada ne kalıyor?"],
      ["Farkı büyüt", "Küçük farkları görmek için üç satıra aynı büyütmeyi uyguluyoruz. Sağa artı, sola eksi işareti verdik. Kıyılar arasındaki fark Ay uzaklaştığında nasıl değişti?"],
    ],
    (p, t) => {
      const d = p.choice ? 405500 : 363300;
      // SI birimlerinden µm/s² değerine geç. Konum şeması ölçekli değil.
      const a = delta => 4.903e18 / ((d - delta * 6371) * 1000) ** 2;
      const center = a(0), zero = 346;
      const remove = smooth(phase(t, 0.18, 0.62));
      const scale = mix(6, 112, smooth(phase(t, 0.64, 0.93)));
      const boundary = zero + center * (1 - remove) * scale;
      p.dot(140, 68, 39, water, sky, 2);
      p.ellipse(140, 68, 16, 39, null, dim);
      p.line(100, 68, 180, 68, faint, 1);
      for (const [x, color] of [[101, sky], [140, sea], [179, sun]]) p.dot(x, 68, 6, color, deep, 1);
      const moon = p.choice ? 718 : 650;
      p.dot(moon, 68, 24, "#ccd7e1");
      for (const [x, y, r] of [[-7,-9,5],[4,6,8],[13,-8,3]]) p.dot(moon + x, 68 + y, r, "#94a7bc");
      p.dash(197, 69, moon - 36, 69);
      p.text(401, 43, "Ay’a uzaklık  " + fmt(d, 0) + " km", 22);
      p.text(401, 96, "Şema ölçekli değildir", 17, faint);
      p.line(zero, 125, zero, 300, faint, 2);
      if (remove < 1) p.dash(boundary, 125, boundary, 300, sea);
      [-1, 0, 1].forEach((delta, i) => {
        const y = 152 + 60 * i;
        const acceleration = a(delta) - remove * center;
        const color = delta < 0 ? sky : delta > 0 ? sun : sea;
        const end = zero + acceleration * scale;
        p.text(36, y, ["Uzak kıyı", "Merkez", "Yakın kıyı"][i], 21, color, "left");
        p.line(173, y, 618, y, dim, 1);
        p.arrow(zero, y, end, y, color, 5, 13);
        p.dot(zero, y, 5, white);
        if (remove < 1 && delta) p.line(boundary, y + 15, end, y + 15, color, 4);
        p.text(754, y, (acceleration > 0.005 ? "+" : "") + fmt(Math.abs(acceleration) < 0.005 ? 0 : acceleration, 2), 23, color, "right");
      });
      p.text(400, 348, (remove === 0 ? "Ay’ın çekimi" : remove < 1 ? "Ortak ivme çıkarılıyor" : "Merkeze göre fark") + "  ·  µm/s²", 23);
    },
    {
      label: "Ay’ın Dünya’ya uzaklığı",
      options: ["Ay daha yakın", "Ay daha uzak"],
      results: [
        "363.300 km’de uzak kıyının farkı −1,27 µm/s², yakın kıyınınki +1,34 µm/s² oldu. Her iki ok da merkezden dışarı bakıyor.",
        "405.500 km’de iki ok yine dışarı bakıyor. Uzak kıyıda −0,92 µm/s², yakın kıyıda +0,96 µm/s² kaldı. İki farkın da büyüklüğü azaldı.",
      ],
    },
  );
  add(
    "ay-evreleri",
    "Aynı Ay’a iki yönden bak",
    "Solda Ay’ın yörüngesine kuzeyden, sağda Ay’a Dünya’dan bakıyorsun. Solda güneş gören yarıyı bul. Bu yarının ne kadarını Dünya’dan göreceksin?",
    [
      ["İki bakışı ayır", "Güneş sağda. Küçük Ay’ın hep sağ yarısı aydınlık. Büyük diski kuzey yukarıda kalacak biçimde çizdik. Tutulmaları ve yörünge eğikliğini bu çizimde dışarıda bıraktık."],
      ["Yarım çevrimi bul", "Dünya’dan Ay’a uzanan çizginin Güneş’e göre yönüne bak. Başlangıca göre yarım tur döndüğünde Dünya’dan gördüğün aydınlık alan ne kadar değişti?"],
      ["Dördünleri karşılaştır", "Sayaçta 90° ve 270° konumlarına dön. Her ikisinde de diskin yarısı aydınlık. Büyüyen Ay ile küçülen Ay’ı ayırt etmek için hangi kenara bakarsın?"],
    ],
    (p, t) => {
      const angle = tau*(t+(p.choice ? .5 : 0)), k = Math.cos(angle);
      const x = 200+132*Math.cos(angle), y = 194-132*Math.sin(angle);
      // Yeniden çizimde bir önceki evrenin parlak kenarını da ört.
      p.c.fillStyle = "#10202b";
      p.c.fillRect(0, 0, 800, 400);
      stars(p);
      p.text(200,28,"Yörüngeye bakış",23);
      p.text(601,28,"Dünya’dan görünüm",23);
      for(const i of [-1,0,1]) p.arrow(411,194+i*37,369,194+i*37,sun,3);
      p.dot(200,194,132,null,dim,3);
      p.arc(200,194,132, -angle, p.choice ? -Math.PI : 0, sky, 3);
      p.line(200,194,x,y,sea,3);
      const hemisphere = (X,Y,r,shade,lit) => {
        p.dot(X,Y,r,shade);
        p.c.beginPath();
        p.c.arc(X,Y,r,-Math.PI/2,Math.PI/2);
        p.c.fillStyle = lit;
        p.c.fill();
        p.dot(X,Y,r,null,faint,1.5);
      };
      hemisphere(200,194,30,"#173656","#53b2cb");
      p.path([[206,170],[215,174],[213,181],[228,189],[210,196],[204,210],[200,197]],null,0,"#89c787");
      hemisphere(x,y,17,stone,"#fee6ad");
      // Elips kesiti üzerindeki yatay genişliği cos(E) oranında daralt.
      // Yarıçapın işareti hilal ile şişkin evreyi ayırır.
      const X=601, Y=194, r=129, side=Math.sin(angle)>=0 ? 1 : -1;
      const disc = (color, border) => {
        p.dot(X,Y,r,color,border,2);
        for (const [dx,dy,rad] of [[-63,-33,31],[-23,-9,19],[16,-66,27],[51,5,25],[80,35,17],[-48,62,13],[-31,53,8],[8,82,19],[65,-46,8]]) {
          p.dot(X+dx,Y+dy,rad,"#18223721");
          p.arc(X+dx,Y+dy,rad,.15,2.1,"#f7f2de26",2);
        }
      };
      disc("#233445",dim);
      p.c.save();
      p.c.beginPath();
      p.c.moveTo(X,Y-r);
      for (const b of seq(121)) {
        const a = Math.PI*b/120;
        p.c.lineTo(X+side*r*Math.sin(a),Y-r*Math.cos(a));
      }
      for (const b of seq(121)) {
        const a = Math.PI*(120-b)/120;
        p.c.lineTo(X+side*k*r*Math.sin(a),Y-r*Math.cos(a));
      }
      p.c.closePath();
      p.c.clip();
      const light = p.c.createRadialGradient(X+side*43,Y-43,12,X,Y,r);
      light.addColorStop(0,"#fff6d6");
      light.addColorStop(1,"#d3b68d");
      disc(light);
      p.c.restore();
      p.text(200,370,"Dönüş   "+fmt(360*t,0)+"°",23,sky);
      p.text(X,370,"Aydınlık alan   %"+fmt(50*(1-k),1),23,sun);
    },
    {
      label: "Aynı çevrimin başlangıç evresi",
      options: ["Yeniay", "Dolunay"],
      results: [
        "Yeniaydan dolunaya giderken diskin önce sağ yarısı aydınlandı. Yarım turda aydınlık payı %100’e çıktı. İkinci yarıda solda kalan aydınlık bölüm küçüldü.",
        "Dolunaydan sonra ilk çeyrek turda diskin sol yarısı aydınlık kaldı. Yarım turda yeniaya ulaştın. Bu kez sağdan büyüyen hilal bir tam turun sonunda dolunaya dönüştü.",
      ],
    },
  );
  add(
    "gunes-sistemi",
    "Aynı cetvelde dört iç gezegen",
    "Gezegenler yerinde dursun. Cetvelin sıfırını değiştirince dört yörüngenin altında yazan değerlerin nasıl değiştiğini izle.",
    [
      [
        "Sıfırı yerleştir",
        "Çizgi, ortalama yörünge ölçeğini astronomik birimle tarar. Bir astronomik birim yaklaşık Dünya–Güneş uzaklığıdır.",
      ],
      [
        "İç yörüngeleri geç",
        "Merkür yaklaşık 0,39, Venüs yaklaşık 0,72 astronomik birimdedir. Simgelerin çapları okunabilmek için büyütülmüştür.",
      ],
      [
        "Mars'a var",
        "Dünya 1,00, Mars yaklaşık 1,52 astronomik birimdedir. Bu ortak ölçek, gezegenlerin belirli bir andaki dizilişini vermez.",
      ],
    ],
    (p, t) => {
      if (p.choice) {
        p.dash(490, 90, 490, 297, sun);
        p.text(490, 78, "Referans · Dünya yörüngesi", 17, sun);
      }
      stars(p);
      const ticks = [
          ["Merkür", 0.387, 7, faint],
          ["Venüs", 0.723, 12, sun],
          ["Dünya", 1, 13, sky],
          ["Mars", 1.524, 10, red],
        ],
        X = (u) => 90 + 400 * u;
      p.glow(91, 190, 21, sun);
      p.line(92, 190, 723, 190, dim, 2);
      ticks.forEach(([n, d, r, c], i) => {
        p.dot(X(d), 190, r, c);
        p.line(X(d), 208, X(d), i % 2 ? 248 : 229, dim);
        p.text(X(d), i % 2 ? 262 : 244, n, 18, c);
        const offset = d - p.choice;
        if (1.524 * t >= d) p.text(X(d), 298, (offset > 0 && p.choice ? "+" : "") + fmt(offset, 2), 19, c);
      });
      const q = 1.524 * t;
      p.arrow(X(p.choice), 117, X(q), 117, sea, 3);
      p.dash(X(q), 121, X(q), 190, sea);
      p.dot(X(q), 117, 5, sea);
      p.line(X(p.choice), 107, X(p.choice), 127, sun, 3);
      p.text(
        400,
        345,
        (p.choice ? "Dünya yörüngesine göre fark " : "Taranan uzaklık ") +
          fmt(q - (p.choice ? 1 : 0), 2) +
          " AB",
        23,
      );
    },
    {
      label: "Uzaklık cetvelinin sıfır noktası",
      options: ["Güneş", "Dünya’nın yörünge uzaklığı"],
      results: [
        "Güneş’ten Mars’ın ortalama yörünge uzaklığı yaklaşık 1,52 AB’dir.",
        "Dünya’nın ortalama yörünge yarıçapını sıfır alırsan Mars’ın yarıçap farkı yaklaşık +0,52 AB çıkar. Bu işaretler gezegenlerin o andaki uzay mesafesi değildir.",
      ],
      captions: [
        null,
        [
          "Gezegenler aynı yerlerinde kalır. Cetvelin başlangıcı Dünya yörüngesi işaretine taşınır.",
          "İşaret bu referansın içindeyken fark eksi, dışına geçince artı olur.",
          "Dünya’nın ortalama yörünge yarıçapını sıfır alırsan Mars’ın yarıçap farkı yaklaşık +0,52 AB çıkar. Bu işaretler gezegenlerin o andaki uzay mesafesi değildir.",
        ],
      ],
    },
  );
  add(
    "kozmoloji-ve-evrenin-genislemesi",
    "İki tepe arasına bir cetvel koy",
    "Aynı ışığın dalga boyunu yola çıktığı anda ve daha sonra ölç. Karşılaştırmak için iki görüntüde de ortadaki tepeyi sabit tuttuk.",
    [
      ["İlk görüntü", "İki sarmal, gökadaları temsil ediyor. Aralarındaki işaretli bölgeye başlangıçta kaç tam dalga sığıyor? Tepeler arasındaki boşlukları say."],
      ["Tepeyi işaretle", "Üstteki dalga ilk ölçüm. Alttaki dalgada ortadaki tepeyle sağındaki tepe arasını ölç. İşaretli aralık uzarken ekrana yeni bir tepe eklendi mi?"],
      ["Kaymayı oku", "Cetveldeki son dalga boyundan 400 nm’yi çıkar. Farkı yine 400 nm’ye bölersen kırmızıya kaymayı, yani z değerini bulursun."],
    ],
    (p, t) => {
      const ratio = 1 + t * (p.choice ? 0.25 : 0.5);
      const step = 105 * ratio, lambda = 400 * ratio;
      const color = "hsl(" + (258 - 228 * phase(lambda, 400, 600)) + ", 82%, 74%)";
      const galaxy = x => {
        p.c.save();
        p.c.translate(x, 215);
        p.c.rotate(-0.48);
        p.c.scale(1, 0.67);
        for (const sign of [-1, 1]) {
          for (const i of seq(42)) {
            const r = 3 + i * 0.81, a = i / 8;
            p.dot(sign * r * Math.cos(a), sign * r * Math.sin(a), (i % 3 + 2) / 2, i % 4 ? sky : white);
          }
        }
        p.glow(0, 0, 10, sun);
        p.c.restore();
      };
      for (const i of [-2, -1, 0, 1, 2]) {
        p.line(400 + i * 105, 73, 400 + i * step, 179, dim, 2);
        p.dash(400 + i * step, 179, 400 + i * step, 254);
        p.dot(400 + i * 105, 73, 4, faint);
        p.dot(400 + i * step, 179, 5, color);
      }
      // Tek bir tepe aralığının her iki ölçümdeki karşılığı.
      p.path([[400,73], [505,73], [400+step,179], [400,179]], null, 0, "#7dded91f");
      for (const [y, dx, col] of [[100, 105, "#c4acf8"], [206, step, color]]) {
        p.line(400 - 2 * dx, y, 400 + 2 * dx, y, dim, 1);
        p.trace(u => [400 + dx * u, y - 27 * Math.cos(tau * u)], -2, 2, col, 4, 140);
        p.line(400, y - 42, 400 + dx, y - 42, white, 2);
        for (const x of [400, 400 + dx]) p.line(x, y - 47, x, y - 37, white, 2);
      }
      p.text(137, 50, "İlk ölçüm", 22, faint);
      p.text(452, 32, "400 nm", 21);
      p.text(400 + step / 2, 143, fmt(lambda, 0) + " nm", 21);
      galaxy(365 - 2 * step);
      galaxy(435 + 2 * step);
      const spectrum = p.c.createLinearGradient(100, 0, 700, 0);
      ["#8565e3", "#536cea", "#1db9db", "#4fd9a8", "#d0e45e", "#ffc34a", "#ed7560"].forEach((col, i) => spectrum.addColorStop(i / 6, col));
      p.box(100, 282, 600, 18, spectrum, null, 4);
      p.line(100, 278, 100, 306, white, 2);
      const mark = 100 + 2 * (lambda - 400);
      p.line(mark, 278, mark, 306, white, 4);
      p.path([[mark - 7, 263], [mark, 273], [mark + 7, 263]], null, 0, white);
      for (const n of [400, 500, 600, 700]) p.text(100 + 2 * (n - 400), 320, n + " nm", 18, faint);
      p.text(400, 364, "Uzama  %" + fmt((ratio - 1) * 100, 1) + "     ·     z = " + fmt(ratio - 1, 3), 24);
    },
    {
      label: "Son ölçek çarpanı",
      options: ["1,50", "1,25"],
      results: [
        "İşaretli aralık 400 nm’den 600 nm’ye çıktı. Dalga boyu %50 uzadı ve z = 0,50 oldu. Gökadaların arasına hâlâ dört dalga sığıyor.",
        "Dalga boyu 400 nm’den 500 nm’ye çıktı. Aradaki 100 nm ilk değerin %25’i. Dört dalganın her biri uzadı ve z = 0,25 oldu.",
      ],
    },
  );
  add(
    "otegezegenler-ve-yasanabilir-bolge",
    "Gölgenin ışık eğrisindeki izi",
    "Soldaki gezegenin yıldızın kenarını geçtiği anı sağdaki eğride bul. Yıldızın bütün yüzeyini eşit parlaklıkta kabul ediyoruz.",
    [
      ["İlk temas", "Gezegenin önü yıldızın kenarına değince ışık azalmaya başlar. Hangi noktada azalma duruyor?"],
      ["Tam geçiş", "Gezegen hâlâ ilerliyor. Kapatılan alanın sabit kaldığını eğrinin hangi bölümünden anlayabilirsin?"],
      ["Son temas", "Yıldız yeniden tam parlaklığına kavuştuğunda grafiğin en alt noktasına dön. İki gezegenin bıraktığı çukurların derinliğini karşılaştır."],
    ],
    (p, t) => {
      stars(p);
      const R = 99, r = R * (p.choice ? 0.2 : 0.1);
      const pos = u => 210 + 308 * (u - 0.5);
      const angle = u => Math.acos(Math.max(-1, Math.min(1, u)));
      // Giriş ve çıkışta iki dairenin kesişim alanını iki daire parçasından hesapla.
      const loss = u => {
        const d = Math.abs(pos(u) - 210);
        if (d >= R + r) return 0;
        if (d <= R - r) return 100 * (r / R) ** 2;
        const a = angle((d*d + r*r - R*R) / (2*d*r));
        const b = angle((d*d + R*R - r*r) / (2*d*R));
        const segment = v => v - Math.sin(2*v) / 2;
        return 100 * (r*r * segment(a) + R*R * segment(b)) / (Math.PI * R*R);
      };
      p.glow(210, 188, 99, sun);
      p.dot(210, 188, R, sun);
      p.dash(53, 188, 367, 188, "#49342083");
      p.dot(pos(t), 188, r, deep, sky, 1.5);
      p.text(210, 49, p.choice ? "Yarıçap oranı 0,2" : "Yarıçap oranı 0,1", 23);
      p.text(610, 49, "Kalan ışık", 23, sea);
      for (const n of [0, 1, 2, 3, 4]) {
        const y = 104 + n * 43;
        p.text(452, y, "%" + (100 - n), 20, faint, "right");
        p.dash(468, y, 754, y);
      }
      const xy = u => [468 + 286 * u, 104 + 43 * loss(u)];
      // Tam örtüşmenin başlangıcı ve sonu doğrudan iki yarıçaptan gelir.
      const enter = .5 - (R - r) / 308;
      const leave = 1 - enter;
      if (t > enter) {
        const end = Math.min(t, leave);
        p.box(xy(enter)[0], 104, 286 * (end-enter), xy(.5)[1]-104, "#5cddc72b", null, 0);
        p.dash(xy(enter)[0], 94, xy(enter)[0], 288, "#a7d5df91");
        if (t >= leave) p.dash(xy(leave)[0], 94, xy(leave)[0], 288, "#a7d5df91");
      }
      p.trace(xy, 0, t, sea, 4, 140);
      p.dot(...xy(t), 6, white);
      p.text(210, 338, "Kayıp  %" + fmt(loss(t), 2), 24, sun);
      p.text(610, 338, "Parlaklık  %" + fmt(100 - loss(t), 2), 24, sea);
    },
    {
      label: "Gezegen / yıldız yarıçapı",
      options: ["0,1", "0,2"],
      results: [
        "Yarıçap oranı 0,1 iken ışığın %1’i kesildi. Eğrinin düz tabanında parlaklık %99’du.",
        "Yarıçap oranı 0,2 olunca ışığın %4’ü kesildi. Parlaklık %96’ya indi. Yarıçap iki katına, çukurun derinliği dört katına çıktı.",
      ],
    },
  );
  add(
    "takimyildiz-haritasi",
    "A ile B yer değiştirir mi?",
    "Dört yıldızı karşıdan izliyorsun. İlk desenin noktalı izi kalsın. Şimdi yıldızların çevresinde dolanarak aynı desene yandan bak.",
    [
      ["Deseni kaydet", "Soldan sağa A, B, C ve D. Karşıdan bakınca yıldızların derinliğini ayırt edemiyorsun. Alttaki cetvelde ilk iki harfi bul."],
      ["Bakışını döndür", "B, A’nın soluna geçebiliyor. Yıldızlar yerlerinde duruyor. Değişen, onlara hangi doğrultudan baktığın."],
      ["Sırayı oku", "Alttaki cetvelde B artık A’nın solunda. Gökte birbirine yakın gördüğün iki yıldızın uzayda da komşu olduğunu söylemek için uzaklıklarını bilmen gerekir."],
    ],
    (p, t) => {
      stars(p);
      const angle = t * Math.PI / 3, c = Math.cos(angle), s = Math.sin(angle);
      // Uzak gözlemci için paralel izdüşüm. Yatay düzlemde konumu döndür,
      // yıldızın düşey koordinatını koru.
      const dots = [[-120, 39, 80], [-40, -48, -80], [40, 46, 40], [120, -42, -40]];
      const skyPos = dots.map(([x,y,z]) => [394 + 1.95 * (x*c + (p.choice ? 0 : z)*s), 160+y]);
      const before = dots.map(([x,y]) => [394 + 1.95*x, 160+y]);
      p.text(400, 41, "Bakış açısı  " + fmt(60*t, 0) + "°", 25, white);
      p.path(before, "#96c4ff66", 2);
      before.forEach(([x,y],i) => {
        p.dot(x, y, 6, deep, faint, 2);
        p.dash(x,y,...skyPos[i],"#9bbcdd99");
      });
      p.path(skyPos, dim, 3);
      skyPos.forEach(([x,y],i) => {
        const tint = [sun,sea,pink,sky][i];
        p.glow(x,y,11,tint);
        p.dot(x,y,4,white);
        p.text(x, y + (i%2 ? -22 : 39), "ABCD"[i], 25, tint);
      });
      p.box(52,262,696,112,deep,dim,12);
      p.text(185,302,"Soldan sağa",22,faint);
      p.text(185,342,skyPos.map(([x],i) => ({x,id:"ABCD"[i]})).sort((a,b) => a.x - b.x).map(o => o.id).join("   "),26,white);
      const xA = 520 + (skyPos[0][0]-394)*.68, xB = 520 + (skyPos[1][0]-394)*.68;
      p.line(315,317,715,317,dim,3);
      p.line(xA,317,xB,317,white,3);
      p.dot(xA,308,7,sun); p.text(xA,294,"A",23,sun);
      p.dot(xB,326,7,sea); p.text(xB,356,"B",23,sea);
    },
    {
      label: "Yıldızların görüş doğrultusundaki yerleri",
      options: ["Farklı derinlikler", "Aynı derinlik"],
      captions: [null, [
        "Dört yıldızı aynı düzlemde düşün. İlk bakışta desen öncekiyle aynı. Cetvelde A solda, B sağda.",
        "Yıldızların yatay aralıkları birlikte daralıyor. Cetvelde iki noktayı ayıran çizgi kısaldı. Yönleri değişti mi?",
        "İlk desen kısaldı ama harfler sırasını korudu. Dört yıldızın başlangıçtaki derinliği aynıydı.",
      ]],
      results: [
        "60° dönünce soldan sağa B, A, D, C sırasını gördün. Başta gizli kalan derinlik farkları yatay sırayı değiştirdi.",
        "60° dönünce A, B, C, D sırası korundu. Yıldızlar aynı düzlemde. Yatay aralıklar başlangıçtakinin yarısı kadar.",
      ],
    },
  );
  add(
    "yildiz-yasam-dongusu",
    "Büyüyen yıldızın yüzeyini say",
    "Sağdaki her karenin alanı ilk yıldızın yüzeyini temsil ediyor. Her karenin aydınlık kısmı, o kadar alandan çıkan gücün başlangıca göre payını gösteriyor.",
    [
      ["Bir kare", "Yıldızın ilk yarıçapını ve kelvin cinsinden yüzey sıcaklığını birer birim al. Başlangıçta bir kare dolu. Bu, yıldızın ilk ışıtması."],
      ["Dört kare", "Yarıçap iki katına çıkınca dört kareye ulaştın. Her kare ne kadar dolu? Yıldızın gücünü bulmak için aydınlık bölümleri topla."],
      ["Dokuz kare", "Dokuz karedeki aydınlık bölümlerin hepsini birleştir. Aynı büyüklükte iki yıldız, yüzey sıcaklıkları farklıyken ne kadar güç yayar?"],
    ],
    (p, t) => {
      stars(p);
      const r = 1 + 2 * t, temp = p.choice ? 1 : 1 - 0.25 * t;
      const rad = 37 * r, flux = temp ** 4;
      const warmth = p.choice ? 0 : t;
      // Renk şematik. Sağdaki alan ve aydınlık payı R² ve T⁴ ile ölçeklenir.
      const col = "#" + [255, 221 - warmth * 95, 126 - warmth * 38]
        .map(ch => Math.round(ch).toString(16).padStart(2, "0")).join("");
      p.glow(199, 184, rad, col);
      const glow = p.c.createRadialGradient(174, 161, 0, 199, 184, rad);
      glow.addColorStop(0, "#fff7d9");
      glow.addColorStop(0.77, col);
      glow.addColorStop(1, "#e5794d");
      p.dot(199, 184, rad, glow);
      for (const i of seq(48)) {
        const angle = i * 2.4;
        const dist = rad * Math.sqrt(i / 51);
        p.dot(199 + dist * Math.cos(angle), 184 + dist * Math.sin(angle), 1 + 0.018 * rad, "#a73d212b");
      }
      p.c.save();
      p.c.setLineDash([4, 6]);
      p.dot(199, 184, 37, null, "#9c5120", 2);
      p.c.restore();
      p.arrow(199, 184, 199 + rad, 184, deep, 4);
      p.dot(199, 184, 4, deep);
      p.text(200, 38, "Yarıçap  × " + fmt(r, 2), 23);
      p.text(200, 346, "Sıcaklık  × " + fmt(temp, 3), 23);
      const x = 477, base = 288, unit = 71;
      p.text(585, 38, "Alan  × " + fmt(r * r, 2), 23);
      for (const i of seq(3)) for (const j of seq(3)) {
        const left = x + i * unit, bottom = base - j * unit;
        p.box(left, bottom - unit, unit, unit, deep, dim, 0);
        const w = unit * phase(r, i, i + 1), h = unit * phase(r, j, j + 1);
        if (w > 0 && h > 0) {
          p.box(left, bottom - h, w, h, "#473e40", null, 0);
          p.box(left, bottom - h * flux, w, h * flux, col, null, 0);
          p.box(left, bottom - h, w, h, null, deep, 0);
        }
      }
      p.text(585, 319, "Birim alan başına  × " + fmt(flux, 3), 21, faint);
      p.text(585, 360, "Toplam güç  × " + fmt(r * r * flux, 2), 24, sun);
    },
    {
      label: "Genişleme boyunca yüzey sıcaklığı",
      options: ["Dörtte bir azalıyor", "Sabit kalıyor"],
      results: [
        "Dokuz karenin her biri yaklaşık %31,6 dolu. Toplam güç, başlangıçtaki gücün 9 × 0,75⁴ ≈ 2,85 katına ulaştı.",
        "Dokuz karenin hepsi dolu. Her birim alan aynı gücü yaymayı sürdürdü. Yıldızın toplam gücü yüzey alanıyla birlikte dokuz katına çıktı.",
      ],
    },
  );
  publish();
})();
