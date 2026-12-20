// Türev, integral ve yaklaşımı birbirinden farklı geometrik deneylerle oku.
(() => {
  const { C, U, part, ease, clamp, L, F, ink, dash, arrow, tile, node, token, pathFn, note, axis, define } =
    window.AcelyaSayisal;
  const b = {},
    pi = Math.PI;
  define(
    b,
    "cok-degiskenli-kalkulus",
    "Dağın neresinde pusula hangi yönü gösterir?",
    "Yürüyüşçü yerinde duruyor. Yalnız bakış yönünü çevir. Eş yükselti eğrisi boyunca, zirveye doğru ve zirveden uzağa bakarken eğimi karşılaştır.",
    [
      ["Haritada yerini bul", "Açık renkli halka boyunca yükseklik aynı. Haritada doğu sağda ve kuzey yukarıda. Açıyı doğudan başlayarak saat yönünün tersine ölçüyoruz."],
      ["Yönü tara", "Sarı ok bakış yönünü gösteriyor. Sağdaki iz sıfır çizgisini kestiğinde ok bulunduğun halkaya teğet. Bir an için yükselmiyor, alçalmıyorsun."],
      ["Çıkış yönünü seç", "İzin en yüksek noktasına dön. Haritadaki okla eğrinin kesiştiği yerde bir dik açı bulabilir misin? Aynı yükseklikteki öteki yamaçta bu yönü yeniden ara."],
    ],
    (g, t) => {
      const north = g.choice === 1, angle = U*t, peak = north ? 270 : 180;
      const cx = 216, cy = 193, px = cx+(north ? 0 : 93), py = cy-(north ? 62 : 0);
      const slope = u => north ? -4.5*Math.sin(u) : -3*Math.cos(u);
      const height = slope(angle);
      g.ctx.lineCap = "butt";
      ink(g,216,33,north ? "Kuzey yamacı" : "Doğu yamacı",24);
      // z = 9 − x² − (1,5y)². İki konumda da z = 6,75.
      const shades = ["#193b53","#194859","#1d555d","#216361","#2e7061","#477b5f","#60875b","#879859","#b8ac68","#dabe80","#ecd59c","#ffebbd"];
      for(let j=12;j>0;j--) {
        const r = j*15.5;
        const ctx = g.ctx;
        ctx.beginPath();
        ctx.ellipse(cx,cy,r,r/1.5,0,0,U);
        ctx.fillStyle = shades[12-j];
        ctx.fill();
        ctx.strokeStyle = j===6 ? C.white : "#a2d6be69";
        ctx.lineWidth = j===6 ? 3 : 1;
        ctx.stroke();
      }
      token(g,cx,cy,C.night,5);
      if (north) dash(g,px-112,py,px+112,py,C.white);
      else dash(g,px,py-102,px,py+102,C.white);
      const x = px+77*Math.cos(angle), y = py-77*Math.sin(angle);
      arrow(g,px,py,x,y,C.night,10);
      arrow(g,px,py,x,y,C.sun,5);
      const tip = offset => [x-18*Math.cos(angle+offset),y+18*Math.sin(angle+offset)];
      g.path([[x,y],tip(.49),tip(-.49)],C.night,1,C.sun,true);
      token(g,px,py,C.white);
      ink(g,216,369,"Yön   "+F(360*t,1)+"°",25,C.sun);
      const X = u => 460+300*u/U, Y = v => 186-23*v;
      ink(g,607,37,"Yön türevi",23);
      for(let j=0;j<=4;j++){
        const u = j*pi/2;
        g.line(X(u),70,X(u),302,C.grid,1.5);
        ink(g,X(u),331,j*90+"°",17,C.dim);
      }
      g.line(450,186,769,186,C.dim,2);
      ink(g,432,192,"0",18,C.dim);
      pathFn(g,u=>[X(u),Y(slope(u))],0,angle,C.ice,4,120);
      const pos = X(angle), top = Y(height);
      g.line(pos,186,pos,top,height<0 ? C.red : C.ice,5);
      token(g,pos,top,C.sun,7);
      if (t*360 >= peak) {
        token(g,X(peak*pi/180),Y(north ? 4.5 : 3),C.white,5);
      }
      ink(g,608,376,"Eğim   "+F(height,2),24,height < -1e-8 ? C.red : C.ice);
    },
    {
      label: "Gözlemcinin konumu",
      options: ["Doğu yamacı", "Kuzey yamacı"],
      results: [
        "Doğu yamacında batıya dönünce, 180°’de, eğim +3 ile en büyük değerini aldı. Kuzeye ve güneye bakarken yön türevi sıfırdı.",
        "Kuzey yamacında en dik çıkış güneye, 270° yönüne bakıyor. Eğim +4,5. Aynı yükseklikteki doğu yamacına göre halkalar burada daha sık.",
      ],
    },
  );
  define(
    b,
    "diferansiyel-denklemler",
    "Eğimi ne zaman yenilersin?",
    "Kalemi (0, 1) noktasından başlat. Yüksekliğin aynı zamanda eğimin. Yatay adımın sonuna kadar bu eğimi korursan altın eğriyi izleyebilir misin?",
    [
      [
        "Üçgeni kur",
        "İlk eğim 1. Yatay kenar 1/4 ise düşey kenarın da 1/4 olur. İkinci üçgenin düşey kenarı neden daha uzun?",
      ],
      [
        "Yarı yolda dur",
        "İki adım attın. İlkinde 0,25 yükseldin, ikincisinde 0,3125. Sağdaki değerleri kullanarak altın eğriyle arandaki farkı bul.",
      ],
      [
        "Aralığı tamamla",
        "Sağa aynı uzaklığı giderken yükseklik artıyor. Dört adımdan sekiz adıma geçtiğinde hangi eğimleri daha erken ölçebilirsin?",
      ],
    ],
    (g, t) => {
      const n = g.choice ? 8 : 4, h = 1 / n;
      const X = x => 60 + x * 414, Y = y => 315 - (y - 0.8) * 125;
      const i = Math.min(n - 1, Math.max(0, Math.ceil(n * t) - 1));
      const local = n * t - i, y = (1 + h) ** i;
      const x = (i + local) * h, current = y * (1 + local * h);
      // Yön alanı sabit bir katman. Her işareti aynı çizgi uçlarıyla tek seferde çiz.
      const ctx = g.ctx;
      ctx.save();
      ctx.beginPath();
      ctx.lineCap = "butt";
      ctx.strokeStyle = C.grid;
      ctx.lineWidth = 1.6;
      for (let a = 0; a <= 8; a++)
        for (let b = 0.8; b < 2.9; b += 0.35) {
          const dx = 13 / Math.hypot(1, b * 125 / 414), dy = dx * b * 125 / 414;
          ctx.moveTo(X(a / 8) - dx, Y(b) + dy);
          ctx.lineTo(X(a / 8) + dx, Y(b) - dy);
        }
      ctx.stroke();
      ctx.restore();
      pathFn(g, u => [X(u), Y(Math.exp(u))], 0, 1, C.sun, 4);
      const trail = Array.from({ length: i + 1 }, (_, j) => [X(j * h), Y((1 + h) ** j)]);
      const a = X(i * h), b = Y(y), cx = X(x), cy = Y(current);
      g.path([[a, b], [cx, b], [cx, cy]], C.dim, 2, "#91bdff44", true);
      g.path([...trail, [cx, cy]], C.ice, 4);
      for (const p of trail) token(g, ...p, C.ice, 5);
      g.line(cx, cy, cx, Y(Math.exp(x)), C.red, 4);
      token(g, cx, Y(Math.exp(x)), C.sun, 5);
      token(g, cx, cy, C.ice, 7);
      ink(g, 48, 53, "y′ = y", 25, C.white, "left");
      ink(g, 48, 91, "Adım " + (i + 1) + " / " + n, 21, C.dim, "left");
      ink(g, 48, 127, "Eğim  " + F(y, 3), 21, C.ice, "left");
      g.rect(513, 45, 252, 271, C.night, C.grid);
      ink(g, 639, 87, "x = " + F(x, 3), 24);
      for (const [j, label, value, color] of [
        [0, "Tam çözüm", Math.exp(x), C.sun],
        [1, "Euler", current, C.ice],
        [2, "Fark", Math.exp(x) - current, C.red],
      ]) {
        ink(g, 639, 124 + j * 72, label, 19, C.dim);
        ink(g, 639, 155 + j * 72, F(value, 3), 26, color);
      }
      note(g, "Yatay adım  1/" + n, "Yükseliş  " + F(y * h * local, 4));
    },
    {
      label: "[0, 1] aralığı",
      options: ["4 adım", "8 adım"],
      results: [
        "Dört adımın sonunda 1,25⁴ ≈ 2,441 buldun. Gerçek çözüm yaklaşık 2,718 olduğundan aşağıda kalan fark yaklaşık 0,277.",
        "Sekiz adımın sonunda 1,125⁸ ≈ 2,566 buldun. Yaklaşık 0,152’lik fark kaldı. Eğimi daha sık yenilemek bu örnekte kaybı azalttı.",
      ],
      captions: [
        null,
        [
          "İlk adım 1/8 birim. İlk yükselişten sonra eğim 1,125. İkinci üçgenin yüksekliğini hangi iki sayıyı çarparak bulursun?",
          "Dört kısa adımla x = 0,5’e vardın. İki uzun adımla geldiğin noktaya göre altın eğriye ne kadar yaklaştın?",
          "Her yeni ölçümde eğimi güncelledin. Yine de iki ölçüm arasında gerçek eğri dikleşmeyi sürdürüyor. Son fark neden sıfırlanmadı?",
        ],
      ],
    },
  );
  define(
    b,
    "fonksiyon-grafigi",
    "Parabolü kaydır, aynı yüksekliği yakala",
    "Yarı saydam bir kâğıda y = x² eğrisini çiz. Tepesine ve (1, 1) noktasına birer raptiye tak. Kâğıdı yana çektiğinde bu iki noktanın birbirine uzaklığı değişir mi?",
    [
      ["İki noktayı seç", "Turkuaz nokta tepe. Sarı nokta tepenin bir birim sağında ve bir birim yukarıda. Kesikli eğri ilk çizimin izi. Üçgenin dik kenarları birer kare."],
      ["Yatay hareketi izle", "Aynı renkteki iki işaret arasında yatay kaç kare var? Sağdaki işlemde yeni x değerinden kaymayı çıkardığında ne kalıyor?"],
      ["Yeni girdiyi dene", "Son noktayı yeni kuralda yerine koy. Parantezin içindeki sayı 1 kaldığında çıktı da 1 kalıyor. Kayma yönünü tersine çevirip tepeyi kontrol et."],
    ],
    (g,t) => {
      const h = (g.choice ? -2 : 2)*ease(t);
      const X = v => 242+54*v, Y = v => 282-54*v;
      g.ctx.lineCap = "butt";
      for(let i=-4;i<=4;i++) {
        g.line(X(i),53,X(i),Y(-0.4),C.grid,1);
        ink(g,X(i),334,F(i),18,C.dim);
      }
      for(let j=0;j<=4;j++) g.line(X(-4),Y(j),X(4),Y(j),C.grid,1);
      arrow(g,X(-4),Y(0),X(4.25),Y(0),C.dim,2);
      arrow(g,X(0),Y(-0.4),X(0),44,C.dim,2);
      g.ctx.setLineDash([6,6]);
      pathFn(g,v=>[X(v),Y(v*v)],-2,2,C.dim,2.5);
      g.ctx.setLineDash([]);
      pathFn(g,v=>[X(v+h),Y(v*v)],-2,2,C.ice,4);
      for(const [start,y,color] of [[0,0,C.ice],[1,1,C.sun]]){
        const x = start+h;
        g.circle(X(start),Y(y),6,C.night,color,2);
        arrow(g,X(start),Y(y),X(x),Y(y),color,4);
        token(g,X(x),Y(y),color,8);
      }
      // Eşit yatay ve düşey uzaklıkların oluşturduğu dik üçgeni birlikte taşı.
      dash(g,X(h),Y(0),X(h),Y(1),C.white);
      dash(g,X(h),Y(1),X(1+h),Y(1),C.white);
      g.path([[X(h),Y(0)],[X(h),Y(1)],[X(1+h),Y(1)]],C.white,1,"#75ded02c",true);
      token(g,X(h),Y(0),C.ice,8);
      token(g,X(1+h),Y(1),C.sun,8);
      ink(g,X(h+0.5),Y(1)-10,"1",18);
      ink(g,X(h)-14,Y(0.5)+5,"1",18);
      ink(g,242,32,"Bir kare   1 birim",20,C.dim);
      ink(g,242,380,"Tepe   x = "+F(h,1),22,C.ice);
      ink(g,631,53,"Sarı noktanın girdisi",21,C.sun);
      // Birlikte yuvarla ki ekrandaki fark, kayma boyunca da tam 1 olsun.
      const shown = Math.round(h * 10) / 10;
      ink(g,631,104,"x = "+F(1+shown,1),31,C.sun);
      ink(g,631,165,"Kaymayı geri al",21,C.dim);
      ink(g,631,214,F(1+shown,1)+(g.choice ? " + " : " − ")+F(Math.abs(shown),1)+" = 1",26);
      ink(g,631,278,"Çıktı   1² = 1",23);
      g.line(505,314,751,314,C.grid,2);
      ink(g,631,365,"y = (x "+(g.choice ? "+ " : "− ")+F(Math.abs(h),1)+")²",26,C.ice);
    },
    {
      label: "Son kayma",
      options: ["Sağa 2", "Sola 2"],
      results: [
        "Tepe (2, 0), sarı nokta (3, 1) oldu. Yeni girdiden 2 çıkarınca eski girdi olan 1’i buldun. Yeni kural y = (x − 2)².",
        "Tepe (−2, 0), sarı nokta (−1, 1) oldu. Yeni girdiye 2 ekleyince eski girdi olan 1’i buldun. Yeni kural y = (x + 2)².",
      ],
    },
  );
  // Türev ve integral sahneleri aynı dört metrelik rayı kullanır.
  function track(g) {
    for(let i=0;i<=32;i++) {
      const x = 80+20*i;
      g.rect(x-3,312,6,14,"#9a7154");
      if(i%8===0) {
        g.line(x,332,x,344,C.dim,2);
        ink(g,x,372,(i/8)+" m",21,C.white);
      }
    }
    for(const y of [313,324]) g.line(52,y,750,y,C.dim,3);
  }
  function trolley(g,meters,color) {
    const x = 80+160*meters;
    g.rect(x-25,281,50,20,color,C.night,2);
    g.rect(x-20,271,24,10,color);
    for(const u of [x-15,x+15]){
      g.circle(u,304,9,C.night,color,2);
      const angle = 160*meters/9;
      g.line(u,304,u+7*Math.cos(angle),304+7*Math.sin(angle),color,2);
    }
  }
  define(
    b,
    "integral",
    "Hız grafiğinden raydaki konuma",
    "Vagon duruştan başlıyor. Saat ilerledikçe hız doğrusunun altında kalan üçgeni ve rayda boyanan mesafeyi birlikte izle. İkinci saniyede ilkinden ne kadar fazla yol alacak?",
    [
      ["Hızın birimini oku", "Yatayda saniyeler, düşeyde saniyede alınan metreler var. Küçük bir zaman aralığındaki hızla o aralığın süresini çarptığında hangi birim kalır?"],
      ["Bir saniyeyi ayır", "İlk saniyede biriken turkuaz üçgenin yüksekliğini ve tabanını oku. Altındaki rayda vagon nerede? Bu alanı aklında tut."],
      ["Son saniyeyi ölç", "İkinci saniyede eklenen sarı yamuk, ilk üçgenin kaç katı? İki rengin toplamını raydaki konumla karşılaştır."],
    ],
    (g,t) => {
      const a = g.choice ? 1 : 2, s = 2*t, v = a*s, d = a*s*s/2;
      const X = u => 74+153*u, Y = speed => 224-42*speed;
      g.ctx.lineCap = "butt";
      ink(g,207,30,"Hız   (m/s)",20,C.dim);
      for(let j=0;j<=4;j++){
        g.line(X(0),Y(j),X(2),Y(j),C.grid,1);
        ink(g,49,Y(j)+6,j,17,C.dim);
      }
      for(let j=0;j<=2;j++){
        g.line(X(j),Y(0),X(j),Y(4),C.grid,1);
        ink(g,X(j),251,j+" s",18,C.dim);
      }
      const first = Math.min(s,1);
      g.path([[X(0),Y(0)],[X(first),Y(0)],[X(first),Y(a*first)]],C.ice,2,"#296d65",true);
      if(s>1) g.path([[X(1),Y(a)],[X(s),Y(v)],[X(s),Y(0)],[X(1),Y(0)]],C.sun,2,"#805c37",true);
      for(let j=1;j<8*s;j++) {
        const u = j/8;
        g.line(X(u),Y(0),X(u),Y(a*u),u<=1 ? C.ice : C.sun,1);
      }
      g.line(X(0),Y(0),X(s),Y(v),C.white,3);
      token(g,X(s),Y(v),C.white,6);
      ink(g,590,39,"Süre   "+F(s)+" s",24);
      ink(g,590,82,"Hız   "+F(v)+" m/s",23,C.sky);
      ink(g,590,142,"İlk saniye   "+F(a*first**2/2,3)+" m",22,C.ice);
      ink(g,590,180,"İkinci saniye   "+F(Math.max(0,d-a/2),3)+" m",22,C.sun);
      ink(g,590,236,"Yol   "+F(d,3)+" m",28);
      track(g);
      g.line(80,319,80+160*Math.min(d,a/2),319,C.ice,7);
      if(s>1) g.line(80+80*a,319,80+160*d,319,C.sun,7);
      trolley(g,d,C.sun);
    },
    {
      label: "Sabit ivme",
      options: ["2 m/s²", "1 m/s²"],
      results: [
        "İlk saniyede 1 m, ikincide 3 m yol aldın. Son hız 4 m/s. İki saniyelik üçgenin alanı 2 × 4 / 2 = 4 metre.",
        "İlk saniyede 0,5 m, ikincide 1,5 m yol aldın. Son hız 2 m/s. İki saniyelik üçgenin alanı 2 × 2 / 2 = 2 metre.",
      ],
    },
  );
  define(
    b,
    "limit-ve-sureklilik",
    "İkinci saniyede top nerede?",
    "Topun yüksekliği, ikinci saniye dışında geçen sürenin bir fazlası. Soldaki mavi ve sağdaki turkuaz işareti aynı anda izle.",
    [
      ["Bir kareyi sakla", "Sarı noktayı bir an kapattığını düşün. İki yandan gelen çizgiler ikinci saniyede hangi yüksekliğe ulaşır?"],
      ["İki yandan yaklaş", "İşaretleri merkeze eşit uzaklıkta tutuyoruz. Zaman farkı yarıya inince ortadaki yatay çizgiye uzaklıkları nasıl değişiyor?"],
      ["Kaydı yerine koy", "İki yandaki yükseklikler 3’e yaklaşıyor. Tam ikinci saniyedeki kaydı değiştirince bu yaklaşma da değişiyor mu?"],
    ],
    (g, t) => {
      const X = x => 84 + 126 * x, Y = y => 304 - 49 * y;
      const center = g.choice ? 3 : 1;
      // Uzaklık 0,9’dan 0,1’e iner. Yarı yolda komşular 1,5 ve 2,5 saniyede.
      const d = L(0.9, 0.1, ease(t));
      for (let n = 1; n <= 5; n++) {
        g.line(X(0), Y(n), X(4), Y(n), C.grid, 1);
        ink(g, 57, Y(n) + 6, n, 20, n === 3 ? C.white : C.dim);
      }
      for (let n = 1; n <= 4; n++) {
        g.line(X(n), Y(0), X(n), Y(5), C.grid, 1);
        ink(g, X(n), 332, n, 20, n === 2 ? C.sun : C.dim);
      }
      g.rect(X(2 - d), Y(5), 252 * d, 245, "#75ded028");
      g.rect(X(0), Y(3 + d), 504, 98 * d, "#ffcd7922");
      axis(g, X(0), Y(0), 526, 258);
      g.line(X(0), Y(1), X(2), Y(3), C.sky, 3);
      g.line(X(2), Y(3), X(4), Y(5), C.ice, 3);
      dash(g, X(0), Y(3), X(4), Y(3), C.white);
      for (const sign of [-1, 1]) {
        const value = 2 + sign * d, x = X(value), y = Y(value + 1);
        const color = sign < 0 ? C.sky : C.ice;
        dash(g, x, y, x, Y(0), color);
        dash(g, X(0), y, x, y, color);
        token(g, x, y, color, 7);
        ink(g, sign < 0 ? 194 : 556, 31, F(value) + " s   →   " + F(value + 1), 24, color);
      }
      g.circle(X(2), Y(3), 7, C.night, C.white, 2);
      dash(g, X(2) + 9, Y(center), 634, Y(center), C.sun);
      token(g, X(2), Y(center), C.sun, 7);
      ink(g, 706, Y(center) + 6, "f(2) = " + center, 23, C.sun);
      if (!g.choice) ink(g, 690, Y(3) + 7, "Limit  3", 23);
      note(g, "2’ye uzaklık   " + F(d) + " s", "3’e uzaklık   " + F(d));
    },
    {
      label: "Merkezdeki fonksiyon değeri",
      options: ["f(2) = 1", "f(2) = 3"],
      results: [
        "Limit 3 iken f(2) = 1. İkinci saniyede topun kaydı beklenenin iki birim altındadır. Burada süreklilik yoktur.",
        "Limit ve f(2) birlikte 3 olur. İşaretli nokta deliği doldurur ve fonksiyon burada süreklidir.",
      ],
      captions: [
        null,
        ["Sarı işaret ikinci saniyede 3 yüksekliğinde. İki yanındaki kayıtlardan yola çıkarak bu değeri tahmin edebilir miydin?", null, null],
      ],
    },
  );
  define(
    b,
    "optimizasyon-ve-gradyan-inisi",
    "Dibe yaklaşmak için yamacı aşmalı mısın?",
    "Bir boncuk x² eğrisinde 2 noktasından başlıyor. Her durakta eğimi ölçüp yatayda eğimin tersi yönünde adım at. İki adım büyüklüğünü aynı sayıda adım sonunda karşılaştır.",
    [
      ["Başlangıç eğimini ölç", "Eğim 2x olduğu için ilk değer 4. Bu sayıyı adım büyüklüğüyle çarp. Sağa mı, sola mı ve kaç birim gideceksin?"],
      ["İşareti izle", "Her nokta bir hesabı, aradaki hareket iki hesap arasındaki geçişi gösteriyor. Adımları sıfırın hangi tarafında bitirdiğini sağdan oku."],
      ["Uzaklıkları karşılaştır", "Son şeridin boyunu ilk şeritle karşılaştır. Noktanın her adımda taraf değiştirmesi sıfırdan uzaklaştığını gösterir mi?"],
    ],
    (g,t) => {
      const alpha = g.choice ? .9 : .2, ratio = 1-2*alpha;
      const value = i => 2*ratio**i, step = 6*t, n = Math.floor(step);
      const X = x => 224+93*x, Y = x => 305-59*x*x;
      const v = L(value(n),value(n+1),ease(step-n));
      g.ctx.lineCap = "butt";
      ink(g,218,31,"Kayıp   x²",22);
      for(let j=-2;j<=2;j++){
        g.line(X(j),67,X(j),312,C.grid,1);
        ink(g,X(j),338,j,19,C.dim);
      }
      g.line(32,305,418,305,C.dim,1.5);
      pathFn(g,u=>[X(u),Y(u)],-2,2,C.sky,4);
      for(let j=0;j<6;j++){
        const f = part(step,j,j+1), from = value(j), to = L(from,value(j+1),ease(f));
        if(f>0) {
          g.line(X(from),Y(from),X(to),Y(to),C.grid,2);
          if(f===1) token(g,X(from),Y(from),C.dim,4);
        }
      }
      const dx = Math.min(.45,2.12-Math.abs(v));
      g.line(X(v-dx),Y(v)+118*v*dx,X(v+dx),Y(v)-118*v*dx,C.sun,3);
      token(g,X(v),Y(v),C.sun,9);
      ink(g,615,32,"Adım sonundaki konum",20);
      g.line(598,51,598,322,C.grid,2);
      for(let j=0;j<=6;j++){
        const y = 67+40*j, done = j<=n, col = value(j)>0 ? C.ice : C.red;
        ink(g,465,y+6,j,19,done ? C.white : C.grid);
        if(!done) continue;
        const u = 598+47*value(j);
        g.line(598,y,u,y,col,8);
        g.circle(u,y,4,col);
        ink(g,762,y+6,F(value(j),3),18,col,"right");
      }
      ink(g,225,380,"α = "+F(alpha)+"    ·    "+n+" adım",21,C.dim);
      ink(g,619,380,"Her adımda kalan   %"+F(Math.abs(ratio)*100),21,C.ice);
    },
    {
      label: "Adım büyüklüğü α",
      options: ["0,2", "0,9"],
      results: [
        "İlk iki konum 1,2 ve 0,72. Her adımda uzaklığın %60’ı kaldı. Altıncı adımda hâlâ sağ yamaçtasın ama sıfıra uzaklığın yalnız 0,093312.",
        "İlk iki konum −1,6 ve 1,28. Her adımda karşı yamaca geçtin. Uzaklığın %80’i kaldığı için altı adım sonunda sıfıra uzaklığın 0,524288.",
      ],
    },
  );
  define(
    b,
    "pi-yaklasimi",
    "Bir çemberi iki çokgen arasında sıkıştır",
    "Bir kasnak etrafına iki düzgün çokgen yerleştir. Birinin kenarları içeride kalır, ötekinin kenarları çembere dışarıdan dokunur.",
    [
      [
        "İki sınırı kur",
        "İki komşu köşeyi birleştiren doğru parçası, yani kiriş, beyaz yaydan kısadır. İki teğet boyunca gidersen yaydan daha uzun bir yol alırsın.",
      ],
      [
        "Kenarları ikiye böl",
        "Sağda bir kenarın büyütülmüş kesitini izle. Kirişin ortası yaya yükselirken dıştaki sivri köşeyi yeni bir teğet kesiyor. Her turda kenar sayısı iki katına çıkıyor.",
      ],
      [
        "Aralığı oku",
        "Yarıçapı bir olan çemberde yarım çevre π’dir. İç ve dış çokgenlerin yarım çevreleri ekrandaki sayısal aralığı verir.",
      ],
    ],
    (g, t) => {
      // Yeni iç köşeyi kirişten yaya taşı. Dış köşeyi iki teğet boyunca kes.
      const phase = Math.min(3, Math.floor(t * 4));
      const n = (g.choice ? 3 : 6) * 2 ** phase;
      const k = part(t * 4 - phase, 0.04, 0.98);
      const a = pi / n, c = Math.cos(a), s = Math.sin(a);
      const inner = L(c, 1, k), outer = L(1 / c, 1, k);
      const tangent = (1 - c * outer) / s;
      const point = (i, r, d = 0) => {
        const angle = (2 * i + 1) * a - pi / 2;
        return [202 + 83 * (r * Math.cos(angle) - d * Math.sin(angle)),
          180 + 83 * (r * Math.sin(angle) + d * Math.cos(angle))];
      };
      const inside = [], outside = [];
      for (let i = 0; i < n; i++) {
        inside.push(point(i, c, -s), point(i, inner));
        outside.push(point(i, outer, -tangent), point(i, outer, tangent));
      }
      g.path(outside, C.sun, 3, "#ffc46d20", true);
      g.circle(202, 180, 83, C.night, C.white, 2);
      g.path(inside, C.ice, 3, "#75ded022", true);
      // Tek dilimi büyüt. İlk kiriş ile eski dış köşe her turda aynı yüksekliğe ölçeklenir.
      ink(g, 567, 44, "Bir kenara yakından bak", 21);
      const y = v => L(211, 76, (v - c) / (1 / c - c));
      const edge = (v, d) => [567 + 162 * d / s, y(v)];
      dash(g, 405, 211, 729, 211);
      pathFn(g, d => edge(Math.sqrt(1 - d * d), d), -s, s, C.white, 2);
      g.path([edge(c,-s), edge(inner,0), edge(c,s)], C.ice, 4);
      g.path([edge(c,-s), edge(outer,-tangent), edge(outer,tangent), edge(c,s)], C.sun, 4);
      token(g, ...edge(inner,0), C.ice);
      token(g, ...edge(outer,tangent), C.sun);
      token(g, ...edge(outer,-tangent), C.sun);
      const low = n * Math.hypot(s, inner - c);
      const high = n * (Math.hypot(s - tangent, outer - c) + tangent);
      ink(g, 463, 274, F(low, 6), 21, C.ice);
      ink(g, 567, 274, "< π <", 20);
      ink(g, 672, 274, F(high, 6), 21, C.sun);
      note(g, k === 1 ? 2 * n + " kenar" : n + " → " + 2 * n + " kenar", "Fark ≈ " + F(high - low, 6));
    },
    {
      label: "Başlangıç çokgeni",
      options: ["Altıgen", "Üçgen"],
      results: [
        "Dört kez ikiye katlayınca 96 kenara ulaşırsın. Alt ve üst sınır arasındaki fark yaklaşık 0,00168 olur.",
        "Dört kez ikiye katlayınca 48 kenara ulaşırsın. Sınırların arasındaki fark yaklaşık 0,00674 olur.",
      ],
    },
  );
  define(
    b,
    "riemann-toplamlari",
    "Eğriyle basamaklar arasındaki alan",
    "x² eğrisinin altında kalan alanı basamaklarla ölç. Altın noktalar her yüksekliği nereden aldığını, mercan rengi bölgeler ölçümün nerede yanıldığını gösteriyor.",
    [
      [
        "Bir yükseklik seç",
        "0 ile 1 arasını önce üçe böl. Her dilimde eğri boyunca yükseldikçe seçebileceğin yükseklik değişir. Sol uçla sağ uçtan hangisi daha yüksek?",
      ],
      [
        "Araya yeni bir sınır koy",
        "Dilimleri ikiye bölerken yeni uçlar eğri üzerinde ilerliyor. Sol uçtan ölçersen boşluklar küçülür. Sağ uçtan ölçersen taşan bölgeler daralır.",
      ],
      [
        "Farkın işaretini oku",
        "Her bölme bittiğinde eşit genişlikte 6, 12 ve sonunda 24 dilim elde edersin. Toplamdan gerçek alanı çıkardığında fark hangi yönden sıfıra yaklaşıyor?",
      ],
    ],
    (g, t) => {
      const stage = Math.min(2, Math.floor(t * 3)),
        n = 3 * 2 ** stage, k = ease(t * 3 - stage),
        X = v => 90 + 484 * v, Y = v => 294 - 233 * v;
      let sum = 0;
      const points = [];
      function strip(a, b) {
        if (b <= a) return;
        const u = g.choice ? b : a, val = u * u;
        sum += val * (b - a);
        g.rect(X(a), Y(val), X(b) - X(a), Y(0) - Y(val), "#68c6b64d", C.ice, 1.2);
        const gap = [[X(a), Y(val)], [X(b), Y(val)]];
        for (let j = 8; j >= 0; j--) {
          const x = L(a, b, j / 8);
          gap.push([X(x), Y(x * x)]);
        }
        g.path(gap, null, 0, "#ff9076b0", true);
        points.push([X(u), Y(val)]);
      }
      for (let i = 0; i < n; i++) {
        const a = i / n, b = (i + 1) / n;
        // Yeni sınır örneklenen uçtan ortaya doğru ilerler.
        const split = L(g.choice ? b : a, (a + b) / 2, k);
        strip(a, split);
        strip(split, b);
      }
      axis(g, 90, 294, 510, 253);
      pathFn(g, u => [X(u), Y(u * u)], 0, 1, C.sun, 3);
      for (const p of points) token(g, ...p, C.sun, 4);
      ink(g, 91, 322, "0", 18);
      ink(g, 574, 322, "1", 18);
      ink(g, 184, 77, "y = x²", 25, C.sun);
      ink(g, 208, 120, g.choice ? "Sağ uç" : "Sol uç", 22);
      ink(g, 684, 128, "Toplam", 20, C.dim);
      ink(g, 684, 163, F(sum, 4), 27, C.ice);
      ink(g, 684, 221, "Fark", 20, C.dim);
      ink(g, 684, 254, (g.choice ? "+" : "−") + F(Math.abs(sum - 1 / 3), 4), 23, C.red);
      note(g, (k === 1 ? 2 * n : n + " → " + 2 * n) + " dilim", "Gerçek alan  1/3");
    },
    {
      label: "Örnekleme noktası",
      options: ["Sol uç", "Sağ uç"],
      results: [
        "Sol uçtan alınan yükseklikler artan eğrinin altında kalır. Son karede 24 dikdörtgenin alanı yaklaşık 0,3128’dir.",
        "Sağ uçtan alınan yükseklikler eğriyi aşar. Son karede toplam yaklaşık 0,3545’tir ve gerçek alan olan 1/3’ün üzerindedir.",
      ],
    },
  );
  define(
    b,
    "sayisal-analiz",
    "Kökü hangi yarıda aramalısın?",
    "Bir ile iki arasında bir sayı tut. Karesinin 2’ye ya da 3’e eşit olması gerekiyor. Her adımda yalnızca bir karşılaştırma yaparak aradığın aralığı daraltabilirsin.",
    [
      [
        "Ortayı dene",
        "İlk orta nokta 1,5. Karesi 2,25 eder. Aradığın sayı pozitif olduğundan karesi de kendisiyle birlikte büyür. Hangi yarıyı eleyebilirsin?",
      ],
      [
        "Yarısını sakla",
        "Orta noktanın karesi hedeften küçükse sol ucu, büyükse sağ ucu ortaya taşı. Üstte daralan aralık, altta her adımda yeniden büyütülüyor.",
      ],
      [
        "Hatayı sınırla",
        "Yedi kesimden sonra aralık 1/128 genişliğinde. Son iki ucun tam ortasını tahmin olarak seçersen kökten en fazla 1/256 uzakta olabilirsin.",
      ],
    ],
    (g, t) => {
      const target = g.choice ? 3 : 2,
        n = Math.min(7, Math.floor(7 * t)),
        X = v => 103 + 594 * (v - 1);
      let a = 1, b = 2;
      for (let i = 0; i <= n; i++) {
        const mid = (a + b) / 2, left = mid * mid > target, y = 74 + 17 * i;
        g.line(X(a), y, X(b), y, C.grid, 4);
        if (i === n) break;
        g.line(X(left ? a : mid), y, X(left ? mid : b), y, C.ice, 5);
        token(g, X(mid), y, C.sun, 4);
        if (left) b = mid;
        else a = mid;
      }
      const mid = (a + b) / 2, left = mid * mid > target;
      ink(g, 103, 51, "1", 21);
      ink(g, 697, 51, "2", 21);
      ink(g, 400, 48, "x² = " + target + "    ·    " + n + " kesim", 24, C.ice);
      dash(g, X(a), 74 + 17 * n, 103, 263);
      dash(g, X(b), 74 + 17 * n, 697, 263);
      g.line(103, 270, 697, 270, C.grid, 7);
      if (n < 7) {
        const k = ease(t * 7 - n);
        const x = left ? L(697, 400, k) : L(103, 400, k);
        g.line(left ? 103 : x, 270, left ? x : 697, 270, C.ice, 7);
        token(g, 400, 270, C.sun, 8);
        arrow(g, left ? 697 : 103, 252, x, 252, C.red, 3);
        ink(g, 400, 312, F(mid, 7) + "² " + (left ? "> " : "< ") + target, 21, C.sun);
      } else {
        g.line(103, 270, 697, 270, C.ice, 7);
        token(g, 400, 270, C.sun, 8);
        ink(g, 400, 312, "En büyük hata  1/256", 21, C.sun);
      }
      note(g, F(a, 7) + " < √" + target + " < " + F(b, 7), "Genişlik  " + (n ? "1/" + 2 ** n : "1"));
    },
    {
      label: "Kökü aranan denklem",
      options: ["x² = 2", "x² = 3"],
      results: [
        "Yedi kesim √2’yi 1,4140625 ile 1,421875 arasında bırakır.",
        "Yedi kesim √3’ü 1,7265625 ile 1,734375 arasında bırakır. İki aralığın genişliği eşittir.",
      ],
    },
  );
  define(
    b,
    "taylor-serisi",
    "Sinüsü iki düzeltmeyle yakala",
    "Açılar radyan cinsinden. Altın eğri sinüsü, turkuaz çizgi yaklaşımı gösteriyor. Sağdaki hesapta farkın işareti ne zaman değişiyor?",
    [
      [
        "Teğetten başla",
        "x = 2’de teğet 2 verir. Sinüsün değeri en fazla 1 olabileceğine göre bu tahmin hangi yönde düzeltilmeli?",
      ],
      [
        "Küpü çıkar",
        "8/6’yı çıkardığında 2/3 kalır. Sağdaki farkın önündeki eksi işareti iki eğrinin hangi sırada olduğunu anlatıyor?",
      ],
      [
        "Beşinci kuvveti ekle",
        "32/120 ekle. Bu düzeltme aradaki boşluğu biraz aşar. Farkın işareti değişirken büyüklüğü nasıl değişti?",
      ],
    ],
    (g, t) => {
      const x = g.choice ? 1 : 2;
      const a = ease(part(t, 0.04, 0.47)), b = ease(part(t, 0.53, 0.96));
      const p = u => u - a * u ** 3 / 6 + b * u ** 5 / 120;
      const X = u => 255 + 83 * u, Y = v => 182 - 67 * v;
      const target = Math.sin(x), value = p(x), error = value - target;
      const signed = v => (v < 0 ? "−" : "+") + F(Math.abs(v), 5);
      g.ctx.save();
      g.ctx.beginPath();
      g.ctx.rect(33, 32, 448, 300);
      g.ctx.clip();
      g.line(31, Y(0), 481, Y(0), C.grid, 2);
      g.line(X(0), 31, X(0), 335, C.grid, 2);
      for (const s of [-1, 1]) {
        dash(g, 34, Y(s), 480, Y(s));
        pathFn(g, u => [X(u), Y(s === -1 ? u : u - u ** 3 / 6)], -2.8, 2.8, C.grid, 1.5);
      }
      pathFn(g, u => [X(u), Y(Math.sin(u))], -2.8, 2.8, C.sun, 4);
      pathFn(g, u => [X(u), Y(p(u))], -2.8, 2.8, C.ice, 3);
      dash(g, X(x), Y(0), X(x), Y(Math.max(target, value)), C.dim);
      arrow(g, X(x), Y(target), X(x), Y(value), C.red, 5);
      token(g, X(x), Y(target), C.sun, 7);
      g.circle(X(x), Y(value), 10, null, C.ice, 3);
      g.ctx.restore();
      ink(g, X(x), Y(0) + 29, "x = " + x, 20, C.white);
      g.rect(500, 32, 266, 302, C.night, C.grid);
      for (const [j, label, amount, color] of [
        [0, "x", x, C.white],
        [1, "Küp terimi", -a * x ** 3 / 6, C.red],
        [2, "5. kuvvet", b * x ** 5 / 120, C.ice],
        [3, "Toplam", value, C.ice],
        [4, "Sinüs", target, C.sun],
      ]) {
        const line = 73 + j * 43;
        ink(g, 515, line, label, 19, color, "left");
        ink(g, 748, line, F(amount, 5), 21, color, "right");
      }
      g.line(516, 173, 749, 173, C.dim, 1);
      ink(g, 633, 306, "Fark  " + signed(error), 25, C.white);
      note(g, "Altın · sinüs     Turkuaz · toplam", t < 0.04 ? "Teğet" : t < 0.53 ? "Kübik düzeltme" : "Beşinci derece");
    },
    {
      label: "Hatayı ölçtüğün nokta",
      options: ["x = 2", "x = 1"],
      results: [
        "x = 2’de kübik yaklaşım 0,66667 ile aşağıda kaldı. Beşinci derecede 0,93333’e çıktın. Gerçek değeri yaklaşık 0,02404 aştın.",
        "x = 1’de kübik yaklaşım 0,83333 ile aşağıda kaldı. Beşinci derecede 0,84167’ye çıktın. Gerçek değeri yaklaşık 0,00020 aştın.",
      ],
      captions: [
        null,
        [
          "x = 1’de teğet 1, sinüs yaklaşık 0,84147. Başlangıçtaki farkı daha uzak noktadakiyle karşılaştır.",
          "1/6 çıkarınca 5/6 elde edersin. Eğriler bu ölçekte birbirine çok yakın. Gerçek değere hangi yönden yaklaştığını farkın işaretinden oku.",
          "1/120 ekledikten sonra çizgiler üst üste görünebilir. Sağdaki küçük pozitif fark hangi değerin daha büyük olduğunu söylüyor?",
        ],
      ],
    },
  );
  define(
    b,
    "turev",
    "Bir kareden hız okunur mu?",
    "İntegral dersindeki vagon aynı rayda ilerliyor. Konumu t² metre. İlk fotoğrafı sabitle ve ikinci fotoğrafı ona yaklaştır. İki ölçümden tek bir anın hızını nasıl çıkarırsın?",
    [
      ["İki zamanı işaretle", "İlk kare turkuaz, sonraki sarı. İki konumun farkını raydan oku. Ortalama hız için bu mesafeyi fotoğraflar arasındaki süreye böl."],
      ["Aralığı daralt", "Sarı vagon ilkine yaklaşırken konum grafiğinde aynı renkteki noktayı izle. İki noktadan geçen doğrunun eğimi nasıl değişiyor?"],
      ["Sınırı oku", "İki nokta birleştiğinde aralık sıfır. Bölme işlemi burada tanımsız. Ekrandaki son eğim, önceki karelerdeki eğimlerin yaklaştığı değer."],
    ],
    (g,t) => {
      const s = g.choice ? .5 : 1, h = (1-t)**2, end = s+h, v = 2*s+h;
      const X = u => 68+146*u, Y = z => 221-41*z;
      g.ctx.lineCap = "butt";
      ink(g,201,33,"Konum   (m)",20,C.dim);
      for(let j=0;j<=4;j++) {
        g.line(X(0),Y(j),X(2),Y(j),C.grid,1);
        ink(g,45,Y(j)+6,j,17,C.dim);
      }
      for(let i=0;i<=4;i++) {
        g.line(X(i/2),Y(0),X(i/2),Y(4),C.grid,1);
        ink(g,X(i/2),248,F(i/2)+" s",17,C.dim);
      }
      pathFn(g,u=>[X(u),Y(u*u)],0,2,C.sky,3);
      const at = u => s*s + v*(u-s);
      const start = Math.max(0,s-s*s/v), stop = Math.min(2,s+(4-s*s)/v);
      dash(g,X(s),Y(s*s),X(end),Y(s*s),C.dim);
      dash(g,X(end),Y(s*s),X(end),Y(end*end),C.dim);
      g.line(X(start),Y(at(start)),X(stop),Y(at(stop)),t===1 ? C.ice : C.sun,3);
      g.circle(X(s),Y(s*s),10,C.ice);
      if(t<1) token(g,X(end),Y(end*end),C.sun,6);
      ink(g,581,39,"İlk kare   "+F(s)+" s",24,C.ice);
      ink(g,581,82,"İkinci kare   "+F(end,6)+" s",22,C.sun);
      ink(g,581,135,t===1 ? "Aralık sıfır" : "Aralık   "+F(h,6)+" s",21,C.dim);
      ink(g,581,179,t===1 ? "Teğetin eğimi" : "Kesenin eğimi",22,C.white);
      ink(g,581,228,F(v,6)+" m/s",29,t===1 ? C.ice : C.sun);
      track(g);
      trolley(g,s*s,C.ice);
      if(t<1) {
        g.ctx.save();
        g.ctx.globalAlpha = .3+.7*clamp((end*end-s*s)*3);
        trolley(g,end*end,C.sun);
        g.ctx.restore();
      }
    },
    {
      label: "İlk fotoğrafın zamanı",
      options: ["1 saniye", "0,5 saniye"],
      results: [
        "Birinci saniyede vagon 1 metre ilerideydi. Sonraki h saniye için ortalama hız 2 + h. Aralık kısaldıkça eğim 2 m/s’ye yaklaştı.",
        "Yarım saniyede konum 0,25 metre. Bir sonraki kareye kadar hızın ortalaması 1 + h. İki kare birbirine yaklaşırken eğim 1 m/s’ye yaklaştı.",
      ],
    },
  );
  define(
    b,
    "us-ve-logaritma",
    "Katmanları sayarak katlamaları bul",
    "Bütün yaprakları birlikte ortadan katla. Solda kesiti, sağda her katlamanın ardından ulaştığın sayıyı izle. Kesit her adımda yeniden büyütülüyor.",
    [
      [
        "İlk katlama",
        "Başlangıçta tek yaprak var. Sarı kenarın nasıl döndüğünü izle. Kâğıdın iki yarısı üst üste gelince aynı yapraktan kaç katman görüyorsun?",
      ],
      [
        "Bir önceki sayıyı kullan",
        "Üçüncü katlamanın sonunda 8 katman var. Bir sonraki katlamada sekizinin de sağ yarısı üstüne kapanır. Bu kez kaç katman eklenir?",
      ],
      [
        "Başa doğru say",
        "Beşinci katlamanın sonunda 32 katmana ulaşacaksın. Her adımda ikiye bölerek ilk satıra dön. 32’den 1’e kaç adımda indin?",
      ],
    ],
    (g, t) => {
      const sheets = g.choice + 1;
      const time = Math.min(5, t * 5.25);
      const k = Math.min(4, Math.floor(time)), u = time - k;
      const n = sheets * 2 ** k, count = k + Number(u >= 0.83);
      const angle = pi * ease(part(u, 0, 0.83));
      const half = 137 * (1 + ease(part(u, 0.83, 1)));
      const pivot = 48 + half, base = 329, gap = 3.2;
      const hinge = base - gap * (n - 0.5);
      ink(g, 190, 37, sheets === 1 ? "1 yaprak" : "2 yaprak", 25, C.white);
      // Geçmiş satırlarda 32 katmana ilk ulaşan adımı yan yana karşılaştırmada da tut.
      const goal = sheets === 1 ? 5 : 4;
      if (count >= goal) {
        ink(g, 190, 81, "32 katman", 28, C.sun);
        ink(g, 190, 114, goal + " katlamada", 23);
      } else {
        ink(g, 190, 81, "Hedef   32 katman", 23, C.dim);
      }
      g.line(36, 340, 362, 340, C.grid, 2);
      if (u < 0.83) {
        // Uç noktanın bundan sonra izleyeceği yayı kesikli çiz.
        g.ctx.save();
        g.ctx.setLineDash([5, 6]);
        pathFn(g, a => [
          pivot + half * Math.cos(a) + (base - hinge) * Math.sin(a),
          hinge + (base - hinge) * Math.cos(a) - half * Math.sin(a),
        ], angle, pi, C.dim, 1.8, 48);
        g.ctx.restore();
      }
      // Kesitte her katman, üst kenardaki ortak menteşenin çevresinde yarım tur döner.
      for (let j = 0; j < n; j++) {
        const dy = base - j * gap - hinge;
        const x = pivot + dy * Math.sin(angle), y = hinge + dy * Math.cos(angle);
        g.line(48, hinge + dy, pivot, hinge + dy, C.ice, 2.1);
        g.line(x, y, x + half * Math.cos(angle), y - half * Math.sin(angle), C.sun, 2.1);
        if (dy > 0) {
          const arc = Array.from({ length: 20 }, (_, m) => {
            const a = angle * m / 19;
            return [pivot + dy * Math.sin(a), hinge + dy * Math.cos(a)];
          });
          g.path(arc, C.dim, 1.4);
        }
      }
      if (u < 0.83) {
        token(g, pivot, hinge, C.ice, 5);
        token(g, pivot + half * Math.cos(angle) + (base - hinge) * Math.sin(angle),
          hinge + (base - hinge) * Math.cos(angle) - half * Math.sin(angle), C.sun, 7);
      }
      ink(g, 193, 373, "Kesit  ·  " + (sheets * 2 ** count) + " katman", 23, C.ice);
      ink(g, 480, 37, "Katlama", 21, C.dim);
      ink(g, 663, 37, "Katman", 21, C.dim);
      for (let j = 0; j <= 5; j++) {
        const y = 73 + j * 44;
        if (j === count) g.rect(417, y - 25, 345, 36, C.tile);
        if (j === goal && count >= goal) {
          g.rect(417, y - 25, 345, 36, null, C.sun, 2);
          token(g, 440, y - 7, C.sun, 6);
        }
        const col = j === count ? C.sun : j > count ? C.dim : C.white;
        ink(g, 480, y, j, 22, col);
        if (j <= count) ink(g, 663, y, sheets + " × 2" + "⁰¹²³⁴⁵"[j] + " = " + sheets * 2 ** j, 22, col);
        else dash(g, 612, y - 6, 713, y - 6);
      }
      if (count > 0) {
        const y = 73 + count * 44;
        arrow(g, 538, y - 34, 538, y - 12, C.ice, 2);
        ink(g, 566, y - 17, "×2", 19, C.ice);
      }
      ink(g, 590, 368, "log₂(" + sheets * 2 ** count + " / " + sheets + ") = " + count, 25, C.sun);
    },
    {
      label: "Başlangıçtaki kâğıt sayısı",
      options: ["Bir yaprak", "İki yaprak üst üste"],
      results: [
        "Bir yaprak beş katlamada 32 katman verir. 32 / 1 = 2⁵ olduğu için katlama sayısı log₂(32) = 5’tir.",
        "İki yaprak beş katlamada 64 katman verir. 64 / 2 = 2⁵ olduğundan yine beş kez katladın. Dördüncü katlamada tam 32 katman vardı.",
      ],
      captions: [
        null,
        [
          "Başlangıçta üst üste iki yaprak var. İkisinin de sağ yarısı birlikte dönüyor. Sarı kenar kapanınca kesitte kaç katman görüyorsun?",
          "Üçüncü katlamanın sonunda 16 katman var. Tek yaprakla başlayan denemede bu sayıya kaçıncı katlamada ulaşırsın?",
          "64 katmandan başlayarak ikiye böl. İlk satırda iki yaprak olduğu için 2’ye geldiğinde dur. Tek yaprakla başlayan denemeye göre adım sayısı değişti mi?",
        ],
      ],
    },
  );
  window.AcelyaScenes.register(b);
})();
