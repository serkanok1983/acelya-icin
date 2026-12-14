(() => {
  "use strict";
  const root = document.querySelector("[data-olcum-model]");
  if (!root) return;
  const model = window.AcelyaOlcumModelleri[root.dataset.olcumModel];
  const config = JSON.parse(root.querySelector("script[type='application/json']").textContent);
  const control = root.querySelector("input[type=range]");
  const num = new Intl.NumberFormat("tr-TR", {maximumFractionDigits: 4});
  function fmt(v, unit) {
    const n = Math.abs(v) < 1e-10 ? 0 : v;
    if (unit === "%" && illustrate) return (n < 0 ? "−%" : "%") + num.format(Math.abs(n));
    if (unit === "°" && illustrate) return num.format(n) + "°";
    return num.format(n) + (unit ? " " + unit : "");
  }
  const states = config.values.map(model);
  const allY = states.flatMap(s => s.rows.map(r => r[1]));
  const lo = Math.min(0, ...allY), hi = Math.max(0, ...allY);
  const minY = config.model === "profile" ? Math.min(...allY) - 10 : lo;
  const maxY = hi > minY ? hi : minY + 1;
  const svg = root.querySelector("[data-plot]");
  const plan = root.querySelector("[data-plan]");
  // Ayrıntı çizimi ile sayısal çizelge aynı ölçüm satırlarını kullanır.
  function createIllustration() {
    const picture = document.createElementNS(svg.namespaceURI, "svg");
    picture.setAttribute("viewBox", "0 0 520 296");
    picture.setAttribute("aria-hidden", "true");
    const paper = "#fff1d8", muted = "#b9d1dd", navy = "#102534", grid = "#416271";
    const sea = "#62e1ca", gold = "#ffd080", rose = "#ff9b89", blue = "#91c8ff";
    const draw = (tag, attrs, label) => shape(tag, attrs, label, picture);
    const line = (x1, y1, x2, y2, stroke = grid, width = 2, dash = "none") =>
      draw("line", { x1, y1, x2, y2, stroke, "stroke-width": width, "stroke-dasharray": dash });
    const rect = (x, y, width, height, fill, rx = 0, stroke = "none") =>
      draw("rect", { x, y, width, height, fill, rx, stroke });
    const path = (d, fill, stroke = "none", width = 2) => draw("path", { d, fill, stroke, "stroke-width": width });
    const dot = (cx, cy, r, fill, stroke = "none") => draw("circle", { cx, cy, r, fill, stroke, "stroke-width": 2 });
    const text = (x, y, value, fill = paper, size = 21, anchor = "middle") =>
      draw("text", { x, y, fill, "text-anchor": anchor, "font-size": size, "font-weight": 600 }, value);
    const signed = v => (v > 0 ? "+" : "") + fmt(v);
    function ruler(x, y, w, count, large = 5) {
      line(x, y, x + w, y, muted);
      for (let i = 0; i <= count; i++) {
        const u = x + w * i / count;
        line(u, y, u, y + (i % large ? 6 : 13), muted);
      }
    }
    const sketches = {
      spread(x, values) {
        text(260, 31, "Ortalama   12 dk", sea, 23);
        line(260, 42, 260, 229, sea, 2, "4 5");
        values.forEach((v, i) => {
          const u = 260 + (v - 12) * 33, y = 62 + i * 35;
          line(42, y, 478, y);
          line(260, y, u, y, v < 12 ? blue : gold, 5);
          rect(u-25, y-15, 50, 26, v === 12 ? sea : v < 12 ? blue : gold, 7);
          text(u, y+5, fmt(v), navy, 19);
        });
        ruler(62, 232, 396, 12, 3);
        for (let i = 0; i < 5; i++) text(62 + 99*i, 273, (6 + 3*i) + " dk", muted, 18);
        return "En kısa yolculuk " + fmt(values[0], "dk") + ", en uzunu " + fmt(values[4], "dk") +
          ". Süreler arasındaki açıklık " + fmt(values[4] - values[0], "dk") + ". Beşinin toplamı 60 dakika.";
      },
      bins(x, values) {
        text(260, 32, "On kayıt   ·   Sınıf genişliği 5", paper, 22);
        const data = [10, 11, 11, 12, 14, 15, 15, 17, 18, 19];
        values.forEach((n, i) => {
          const u = 110 + 150*i, low = x + 5*i;
          rect(u-74, 58, 148, 168, "#193846", 3);
          const bin = data.filter(v => v >= low && v < low + 5);
          bin.forEach((v, j) => {
            const xx = u - 42 + 42*(j%3), yy = 200 - 44*Math.floor(j/3);
            dot(xx, yy, 19, v === low ? gold : sea);
            text(xx, yy+6, v, navy, 18);
          });
          text(u, 85, n + " kayıt", muted, 19);
          text(u, 263, "[" + low + ", " + (low+5) + ")", paper);
        });
        return "Soldan sağa " + values.join(", ") + " kayıt var. Tam alt sınıra denk gelen sayılar sarı. Üst sınırdaki değer bir sonraki sınıfa girer.";
      },
      quartile(x, values) {
        const pos = v => 37 + v*14.7;
        const [, q1, median, q3] = values, fence = q3 + 1.5*(q3-q1);
        text(260, 33, "Ortadaki yarı   5,5 – 12,5");
        rect(pos(fence), 68, pos(30)-pos(fence), 136, "#533c41");
        line(pos(fence), 58, pos(fence), 222, rose, 3, "6 5");
        line(pos(3), 141, pos(q1), 141, muted, 4);
        line(pos(3), 130, pos(3), 152, muted, 4);
        // Son süre çiti aşınca içerideki en büyük gözlem yedinci teslimattır.
        const whisker = x > fence ? 13 : x;
        line(pos(q3), 141, pos(whisker), 141, muted, 4);
        line(pos(whisker), 128, pos(whisker), 154, paper, 4).setAttribute("data-whisker", whisker);
        rect(pos(q1), 106, pos(q3)-pos(q1), 70, "#206458", 3, sea);
        line(pos(median), 106, pos(median), 176, paper, 4);
        text(pos(median), 89, "Ortanca 9", sea, 19);
        text(pos(fence), 248, "Çit 23", rose);
        if (x > fence) dot(pos(x), 141, 10, rose, paper);
        text(pos(x), 115, x, gold);
        ruler(pos(0), 209, pos(30)-pos(0), 30);
        text(260, 281, x === fence ? "Sınırda" : x > fence ? "Çitin dışında" : "Çitin içinde", gold);
        return "Sağ bıyık " + whisker + " dakikada bitiyor. " + (x > fence
          ? "Son teslimat " + x + " dakika sürdü. Çiti aştığı için ayrı bir nokta olarak gösteriliyor."
          : x === fence ? "Son teslimat çite tam denk geldiği için bıyığın ucunda kaldı."
          : "Son teslimat henüz 23 dakikalık çite ulaşmadı.");
      },
      trim(x, values) {
        text(260, 33, "Her uçtan bir süre çıkar", paper, 22);
        [4,5,6,7,8,9,10,11,12,x].forEach((v, i) => {
          const u = 44 + i*48, out = i === 0 || i === 9;
          rect(u-20, 61, 40, 40, out ? "#5e4144" : "#205e59", 7, out ? rose : sea);
          text(u, 88, v, paper, 19);
          if (out) line(u-18, 58, u+18, 105, rose, 3);
        });
        const pos = t => 46 + (t - 8) * 54;
        values.forEach((v,i) => {
          const y = 151 + 65*i, color = i ? sea : gold;
          line(46, y, 478, y);
          line(46, y, pos(v), y, color, 6);
          dot(pos(v), y, 7, color);
          text(260, y-13, (i ? "Kalan sekiz   " : "Tüm süreler   ") + fmt(v, "dk"), color);
        });
        ruler(46, 237, 432, 8, 2);
        for(let i=0;i<=4;i++) text(46+108*i, 278, 8+2*i, muted);
        return "Son süre " + fmt(x,"dk") + ". On sürenin ortalaması " + fmt(values[0],"dk") +
          " iken iki ucu çıkarınca ortalama " + fmt(values[1],"dk") + " oluyor.";
      },
      harmonic(x, values) {
        text(260, 30, "Aynı 12 km’lik yol", paper, 23);
        values.forEach((minutes,i) => {
          const cx = i ? 382 : 138, ink = i ? gold : sea;
          text(cx, 66, (i ? "Dönüş   " : "Gidiş   ") + fmt(i ? x : 12, "km/sa"), ink);
          dot(cx, 159, 75, navy, grid);
          for (let k=0;k<60;k++) {
            const angle = k * Math.PI / 30;
            const s = Math.sin(angle), c = -Math.cos(angle), r = k % 5 ? 68 : 62;
            line(cx+73*s,159+73*c,cx+r*s,159+r*c,k%5 ? grid : muted);
          }
          for(let k=0;k<minutes;k++) {
            const angle = k*Math.PI/30, r = k<60 ? 55 : 40;
            line(cx+r*Math.sin(angle),159-r*Math.cos(angle),cx+(r-11)*Math.sin(angle),159-(r-11)*Math.cos(angle),ink,4);
          }
          text(cx, 166, fmt(minutes), ink, 22);
          text(cx, 269, fmt(minutes,"dk"), ink);
        });
        return "Bir tam halka 60 dakika. İki yönde toplam 24 kilometreyi " + fmt(values[0]+values[1],"dk") + " içinde tamamlıyorsun.";
      },
      geometric(x, values) {
        const h = v => v*1.15;
        text(260, 30, "İkinci değişimin tabanı 125", gold, 22);
        values.forEach((v,i) => {
          const cx = 100 + i*160, y = 237 - h(v);
          rect(cx-48, y, 96, h(v), i === 2 && v < 100 ? "#844d49" : "#22655e", 4);
          for(let k=25;k<v;k+=25) line(cx-48,237-h(k),cx+48,237-h(k),navy);
          text(cx,y-9,fmt(v),paper);
          text(cx,271,["Başlangıç","+%25",(x < 0 ? "−%" : "+%")+Math.abs(x)][i],muted);
        });
        line(24,122,496,122,gold,2,"5 5");
        return "Kesikli çizgi ilk 100 birimi gösteriyor. İkinci dönemdeki değişim " + signed(values[2]-values[1]) +
          " birim. Başlangıçtan bu yana toplam değişim " + signed(values[2]-values[0]) + " birim.";
      },
      bootstrap(x, values, rows) {
        text(260, 31, "Üç çekiliş   ·   27 sıralama", paper, 23);
        const step = 438 / (x + 1), pitch = Math.min(21, 125 / Math.max(...values));
        for (let k=0;k<=x;k++) {
          const u = 41 + (k+.5)*step, n = rows.find(r => +r[0] === k)?.[1] || 0;
          for(let j=0;j<n;j++) dot(u,211-j*pitch,(pitch-1)/2,sea);
          text(u, 199-n*pitch, n, n ? gold : grid, 18);
          text(u, 250, k, muted, 18);
        }
        line(38,226,482,226,muted);
        text(260, 284, "Örneklem ortalaması", paper, 19);
        return "Her nokta bir çekiliş sırası. 0, 3 ve " + x + " yazılı üç karttan geri koyarak çekince " +
          rows.length + " farklı ortalama çıkıyor. En kalabalık sütunda " + Math.max(...values) + " nokta var.";
      },
      agreement(x, values) {
        text(260, 30, "İkinci ölçüm − ilk ölçüm", paper, 23);
        const pos = v => 260+v*39;
        line(260,46,260,220,muted,2,"4 5");
        values.forEach((v,i) => {
          const y = 64+i*34, color = v<0 ? rose : sea;
          line(pos(-5),y,pos(5),y);
          line(260,y,pos(v),y,color,5);
          dot(pos(v),y,9,color);
          text(29,y+6,i+1,muted,18);
        });
        line(pos(x),46,pos(x),215,gold,3);
        ruler(pos(-5),224,390,10);
        for(let k=-5;k<=5;k++) text(pos(k),258,signed(k),muted,17);
        text(260,285,"Ortalama fark   "+signed(x)+" mm",gold,19);
        return "Sarı çizgi beş farkın ortalaması. Tek tek farklar " + fmt(values[0],"mm") + " ile " + fmt(values[4],"mm") +
          " arasında. Kayma değişse de iki uç arasındaki mesafe 4 mm.";
      },
      stability(x, values) {
        const u = 68+3.84*x, v = 207 - x*1.34;
        text(260, 31, "Referansta okunan sapma", paper, 22);
        for(let k=0;k<3;k++) {
          line(68,207-67*k,452,207-67*k);
          text(40,214-67*k,(k+1),muted,18);
        }
        line(68,207,452,73,blue,4);
        line(u,v,u,230,gold,2,"4 5");
        line(68,v,u,v,gold,2,"4 5");
        for(const [cx,cy] of [[68,207],[452,73]]) dot(cx,cy,7,navy,blue);
        dot(u,v,9,gold,navy);
        text(260,264,"50 mm − "+fmt(values[1],"mm")+" = "+fmt(50-values[1],"mm"),gold,22);
        text(68,110,"İlk",muted,18);
        text(452,184,"Son",muted,18);
        return "Sapmanın 1 mm’den 3 mm’ye sabit hızla arttığını varsayıyoruz. Seçilen anda ham değerden " +
          fmt(values[1],"mm") + " çıkarıyoruz.";
      },
      covariance(x, values) {
        const angle = Math.acos(x), dx = 89*Math.cos(angle), dy = 89*Math.sin(angle);
        text(260, 32, "İki birim okun toplamı ve farkı", paper);
        const u = 192, v = 196;
        line(u,v,u+89,v,paper,4);
        line(u,v,u+dx,v-dy,paper,4);
        line(u+89,v,u+89+dx,v-dy,muted,2,"4 5");
        line(u+dx,v-dy,u+89+dx,v-dy,muted,2,"4 5");
        line(u,v,u+89+dx,v-dy,sea,5);
        line(u+89,v,u+dx,v-dy,gold,4,"7 4");
        for(const [cx,cy] of [[u,v],[u+dx,v-dy],[u+89,v],[u+89+dx,v-dy]]) dot(cx,cy,6,paper,navy);
        text(260,75,"Açı   "+fmt(angle*180/Math.PI)+"°",muted,20);
        text(134,244,"Toplam",sea);
        text(390,244,"Fark",gold);
        values.forEach((value,i)=>text(i?390:134,276,fmt(value,"mm"),i?gold:sea));
        return "İki okun arasındaki açının kosinüsü korelasyona eşit. Köşegenlerin uzunluğu toplamın ve farkın standart belirsizliğini gösteriyor. Oklar çakıştığında fark sıfır.";
      },
      gate(x, values) {
        const n = 12.4*x, lo = Math.floor(n), hi = Math.ceil(n);
        text(260, 30, "Pencere   " + fmt(x,"s"), paper, 24);
        [lo,hi].forEach((count,i) => {
          const y = 104 + i*93, color = i ? gold : sea;
          text(260,y-29,count+" darbe   ·   "+fmt(values[i],"Hz"),color);
          line(38,y+24,482,y+24);
          // İki olası fazı sınırın iki yanından örnekle. Pencere [0,T).
          const fraction = n-lo;
          const phase = i && fraction ? fraction/2 : (1+fraction)/2;
          for(let j=0;j<count;j++) {
            const u = 38 + (j+phase)*444/n;
            line(u,y-13,u,y+23,color,Math.min(4,200/n));
          }
        });
        for(const u of [38,482]) line(u,53,u,229,muted,2,"4 5");
        text(260,272,"Bir darbe   "+fmt(1/x,"Hz"),paper,22);
        return lo === hi ? "Pencereye tam " + lo + " dönem sığıyor. İki başlangıç evresi de aynı sayımı veriyor." :
          "Pencere " + fmt(n) + " dönem sürüyor. Başlangıç evresine göre " + lo + " veya " + hi + " darbe sayılabilir.";
      },
      roundoff(x, values) {
        text(260, 31, "Önce parçayı mı, toplamı mı?",paper,22);
        const pos = v => 55 + 820*(v-5);
        values.forEach((v,i) => {
          const y = i ? 184 : 102, color = i ? sea : gold;
          text(260,y-23,(i ? "Sonda   " : "Önce   ")+fmt(v,"cm"),color);
          line(55,y,465,y,grid,9);
          line(55,y,pos(v),y,color,9);
          dot(pos(v),y,8,color);
        });
        const exact = 5*x;
        line(pos(exact),89,pos(exact),121,paper,2,"4 5");
        line(pos(exact),171,pos(exact),223,paper,2,"4 5");
        ruler(55,221,410,10,2);
        for(let i=0;i<=5;i++) text(55+i*82,263,fmt(5+i/10),muted,19);
        return "Cetvel 5 cm’den başlıyor. Kesikli çizgi yuvarlanmamış toplamı gösteriyor. Beş kez " +
          fmt(x,"cm") + " tam olarak " + fmt(exact,"cm") + " eder.";
      },
      slope(x, values) {
        const end = 188-1.4*x;
        text(260,30,"Yatay mesafe   100 m",paper,22);
        path("M177 188 L317 "+end+" L317 188 Z","#215b54");
        line(145,188,350,188,muted,2,"5 4");
        line(317,188,317,end,gold,4);
        line(177,188,317,end,sea,5);
        dot(177,188,7,paper);
        dot(317,end,7,gold);
        text(89,195,"Batı  "+fmt(values[0],"m"),muted,20);
        text(419,end+7,"Doğu  "+fmt(values[1],"m"),gold,20);
        text(260,282,"Kot farkı   "+signed(x)+" m",gold,21);
        return "Doğu ucu " + (x ? fmt(Math.abs(x),"m") + (x > 0 ? " daha yüksek." : " daha alçak.") : "batı ucuyla aynı yükseklikte.") +
          " İki eksende de bir metre aynı uzunlukta çizildi.";
      },
      scalebar(x, values) {
        const w = 31*values[0], route = 31*values[1];
        text(260,34,"Kâğıtta ölçülen uzunluk",paper,23);
        text(260,83,"Yol   " + fmt(values[1],"cm"),gold);
        line(43,111,43+route,111,gold,7);
        for(const u of [43,43+route]) dot(u,111,9,gold,navy);
        text(260,163,"Ölçek   " + fmt(values[0],"cm"),sea);
        for(let i=0;i<4;i++) rect(43+i*w/4,186,w/4,24,i%2 ? navy : sea,0,sea);
        line(43+w,92,43+w,217,muted,2,"5 5");
        text(43,243,"0",muted,19);
        text(43+w,243,"2 km",sea,19);
        text(260,281,"Yol   1,75 ölçek uzunluğu",paper,21);
        return "Baskı çarpanı " + fmt(x) + ". Yolu ve ölçek çubuğunu aynı oranda büyütüp küçülttüğün için 7/4 oranı ve 3,5 km uzaklık korunuyor.";
      },
      bearing(x, values, rows, bearing) {
        const u = 260, v = 222, end = u+1.22*x;
        text(260,28,"Kuzey",paper,20);
        line(u,42,u,240,muted);
        path("M250 59 L260 36 L270 59 Z",paper);
        line(39,v,481,v,muted);
        line(u,100,end,100,gold,3,"5 4");
        line(u,100,u,v,gold,3,"5 4");
        if(bearing) {
          const a = bearing*Math.PI/180, X=u+39*Math.sin(a), Y=v-39*Math.cos(a);
          path("M260 183 A39 39 0 "+(bearing>180?1:0)+" 1 "+X+" "+Y,"none",rose,4);
        }
        line(u,v,end,100,sea,5);
        dot(u,v,6,paper);
        dot(end,100,10,sea,navy);
        text(53,258,"Batı",muted,19);
        text(463,258,"Doğu",muted,19);
        text(260,287,"Semt açısı   " + fmt(bearing) + "°",sea);
        return "Hedef başlangıcın 100 m kuzeyinde. Doğu bileşeni " + signed(x) + " m. " +
          (x < 0 ? "Hedef kuzeybatıda olduğundan kuzeyden saat yönünde yarım turdan fazla dönüyorsun." :
          x ? "Hedef kuzeydoğuda. Kuzeyden doğuya doğru çeyrek turdan az dönüyorsun." : "Hedef tam kuzeyde. Dönüş gerekmez.");
      },
      raster(x, values, rows, area) {
        text(260,29,"Su altında kalan pay",blue,22);
        values.forEach((pct,i) => {
          const u = 44 + 108*i;
          rect(u,47,108,66,"#615539",0,paper);
          rect(u,47,1.08*pct,66,"#27668a");
          line(u+54,47,u+54,113,paper,2,"5 4");
          text(u+54,140,"%"+pct,muted,20);
          rect(u,166,108,65,pct>=50 ? "#27668a" : "#615539",0,paper);
          text(u+54,205,pct>=50 ? "Su" : "Kara");
        });
        line(44+10.8*x,40,44+10.8*x,119,gold,4);
        text(260,272,"Haritada su   "+fmt(area,"m²"),blue,22);
        return "Gerçekte " + fmt(10*x,"m²") + " su var. Sarı sınır hücrenin yarısına ulaşınca haritada hücrenin tamamını su olarak işaretliyoruz.";
      },
      mercator(x, values) {
        text(260,30,"Eşit alanlı iki küçük bölge",paper,22);
        for(const [cx,k] of [[120,1],[380,values[0]]]) {
          const r = k*23;
          dot(cx,144,r,"#22625c",sea);
          for(let j=-2;j<=2;j++) {
            const m = r*j/3, h = Math.sqrt(r*r-m*m);
            line(cx+m,144-h,cx+m,144+h,"#539990",1.5);
            line(cx-h,144+m,cx+h,144+m,"#539990",1.5);
          }
          line(cx-r,144,cx+r,144,gold,3);
          text(cx,261,cx===120 ? "Ekvator" : x+"° enlem",paper);
        }
        return "Aynı küçük çap haritada " + fmt(values[0]) + " katına çıkıyor. İki doğrultuda da aynı büyütme olduğundan alan çarpanı " + fmt(values[1]) + ".";
      },
      traverse(x, values, rows, distance) {
        const ox = 141, oy = 149, X = 180, Y = oy-13*x;
        for(let i=-8;i<=8;i++) line(37,oy+13*i,245,oy+13*i,grid,1);
        for(let i=-8;i<=8;i++) line(ox+13*i,45,ox+13*i,253,grid,1);
        text(141,29,"Kuzey",muted,19);
        line(ox,oy,X,oy,gold,5);
        line(X,oy,X,Y,blue,5);
        line(ox,oy,X,Y,sea,3);
        dot(ox,oy,6,paper);
        dot(X,Y,7,sea,navy);
        text(385,67,"Doğu   +3 m",gold);
        text(385,112,"Kuzey   "+signed(x)+" m",blue);
        text(385,175,"Kapanmazlık",muted);
        text(385,216,fmt(distance,"m"),sea,25);
        text(141,281,"1 kare   1 m",muted,19);
        return "Beyaz nokta başlangıç, turkuaz nokta ölçülen bitiş. Doğuya 3 m sapma kaldığı için kuzey bileşeni sıfır olsa bile güzergâh kapanmıyor.";
      },
      exaggeration(x, values, rows, angle) {
        const end = 243-19*x;
        text(260,29,"Aynı yamaç   ·   Düşey ölçek ×"+x,paper,22);
        for(let i=0;i<=10;i++) line(155,243-19*i,345,243-19*i,grid,1.5);
        line(155,243,345,243,muted,3);
        line(345,243,345,end,gold,4);
        line(155,243,345,end,sea,5);
        line(155,243,345,224,gold,3,"6 4");
        for(const [cy,col] of [[end,sea],[224,gold]]) dot(345,cy,5,col);
        text(83,148,"Gerçek",gold);
        text(83,181,"%10",gold);
        text(433,148,"Çizim",sea);
        text(433,181,"%"+values[1],sea);
        text(260,280,"Görünen açı   "+fmt(angle)+"°",paper);
        return x === 1 ? "İki çizgi çakışıyor. Düşey ve yatay ölçek aynı." :
          "Kesikli çizgi arazinin %10 eğimini koruyor. Düşey ölçüyü " + x + " ile çarpınca yalnız çizimdeki eğim %" + values[1] + " oluyor.";
      },
    };
    const sketch = sketches[config.model];
    if (!sketch) return;
    const original = svg.closest("figure");
    const extra = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Sütun grafiğini incele";
    const figure = document.createElement("figure");
    figure.className = "olcum-kesit";
    const caption = document.createElement("figcaption");
    caption.setAttribute("role", "status");
    figure.append(picture, caption);
    original.before(figure, extra);
    extra.append(summary, original);
    return (state,x) => {
      picture.replaceChildren();
      caption.textContent = sketch(x, state.rows.map(r => r[1]), state.rows, state.result);
    };
  }
  const illustrate = createIllustration();

  function originalReadings(x) {
    if (config.model === "mad") return [7, 8, 9, 10, x];
    if (config.model === "quantize") return [10.12, 10.24, 10.37, 10.48];
  }
  function shape(name, attrs, label, parent = svg) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    if (label !== undefined) el.textContent = label;
    parent.append(el);
    return el;
  }
  function drawContourPlan(state, multiplier) {
    plan.replaceChildren();
    const middle = 245, routeY = 96, contourY = 65;
    const span = 180 * multiplier / Math.max(...config.values);
    const contours = [
      { rise: 100, at: span, ry: 60 },
      { rise: 120, at: span / 2, ry: 45 },
      { rise: 140, at: 0, ry: 31 }
    ];
    for (const {rise, at, ry} of contours) {
      const rx = at ? at / Math.sqrt(1 - ((routeY - contourY) / ry) ** 2) : span / 2.8;
      shape("ellipse", {cx:middle, cy:contourY, rx, ry, fill:"none", stroke:"var(--accent)", "stroke-width":2}, undefined, plan);
      shape("text", {x:middle, y:contourY-ry+10, "text-anchor":"middle", "font-size":11}, rise+" m", plan);
    }
    shape("line",{x1:middle-span-15, x2:middle+span+15, y1:routeY, y2:routeY, stroke:"currentColor","stroke-dasharray":"4 3"},undefined,plan);
    state.rows.forEach((row,i) => {
      const cx=middle-span+i*span/2;
      shape("circle",{cx,cy:routeY,r:3.5,fill:"currentColor"},undefined,plan);
    });
    shape("text",{x:middle-span-5,y:123,"text-anchor":"end"},"A",plan);
    shape("text",{x:middle+span+5,y:123},"B",plan);
    shape("text",{x:middle,y:141,"text-anchor":"middle"},"A–B · "+state.rows.at(-1)[0],plan);
  }
  function draw(state, x) {
    svg.replaceChildren();
    const ink = "currentColor", accent = "var(--accent)";
    const line = (x1, y1, x2, y2, stroke = ink, width = 2) =>
      shape("line", {x1, y1, x2, y2, stroke, "stroke-width": width, "stroke-linecap": "round"});
    const text = (x, y, value, fill = ink) =>
      shape("text", {x, y, fill, "text-anchor": "middle", "font-weight": 600, "font-size": 19}, value);
    if (config.model === "mad") {
      const lengths = originalReadings(x);
      const sorted = state.rows.map(([, delta], index) => ({delta, index})).sort((a, b) => a.delta - b.delta);
      const column = i => 118 + 64 * i;
      text(49, 33, "Ölçüm");
      text(49, 99, "Sapma");
      text(49, 208, "Sıralı");
      lengths.forEach((length, i) => {
        const cx = column(i);
        if (i === 2) shape("circle", {cx, cy:26, r:21, stroke:ink, fill:"none", "stroke-width":2});
        text(cx, 33, fmt(length));
        line(cx, 53, cx, 70, ink, 1.5);
        text(cx, 99, fmt(state.rows[i][1]));
      });
      sorted.forEach(({delta, index}, rank) => {
        const cx = column(rank), mid = rank === 2;
        const x0 = column(index);
        shape("path", {d:"M"+x0+" 112 C"+x0+" 145 "+cx+" 145 "+cx+" 169",
          stroke:mid ? accent : ink, "stroke-width":mid ? 4 : 2, opacity:mid ? 1 : 0.55, fill:"none"});
        if (mid) shape("rect", {x:cx-24,y:178,width:48,height:45,rx:9,stroke:accent,fill:"none","stroke-width":3});
        text(cx, 208, fmt(delta));
      });
      return;
    }
    if (config.model === "cluster") {
      text(90, 24, "20 sınıf");
      text(304, 24, "Bir sınıfta 5 kişi");
      // Her çerçeve ayrı bir sınıf. Sağda yalnız bir öğrencinin dört bağı gösteriliyor.
      for (let k = 0; k < 20; k++) {
        const u = 9 + 34 * (k % 5), v = 39 + 28 * Math.floor(k / 5);
        shape("rect", {x:u, y:v, width:29, height:23, rx:4, fill:"none",
          stroke:k ? ink : accent, opacity:k ? 0.56 : 1, "stroke-width":k ? 1 : 3});
        for (const [dx, dy] of [[7,6],[22,6],[14.5,11.5],[7,17],[22,17]]) {
          shape("circle", {cx:u+dx, cy:v+dy, r:2.4, fill:ink});
        }
      }
      for (const [cx, cy] of [[235,58],[369,58],[235,128],[369,128]]) {
        line(302, 93, cx, cy, accent, 1 + 8 * x).setAttribute("opacity", x ? 0.45 + 0.55 * x : 0);
        shape("circle", {cx, cy, r:15, stroke:ink, "stroke-width":2, fill:"var(--bg-card)"});
      }
      shape("circle", {cx:302, cy:93, r:16, fill:accent});
      text(205, 182, "Tasarım etkisi   ·   1 + 4 × " + fmt(x) + " = " + fmt(state.result));
      text(205, 219, "Etkin büyüklük   ·   100 / " + fmt(state.result) + " ≈ " + fmt(state.rows[1][1]));
      return;
    }
    if (config.model === "quantize") {
      const actual = originalReadings(x);
      const groups = [...new Set(state.rows.map(([, v]) => v))];
      text(58, 24, "Parça");
      text(229, 24, "Gösterge");
      text(351, 24, "Hata");
      const rowY = i => 58 + 42 * i;
      const target = i => 121 + (i - (groups.length - 1) / 2) * 42;
      state.rows.forEach(([, v], i) => {
        const from = rowY(i), to = target(groups.indexOf(v));
        const error = v - actual[i];
        const sign = Math.abs(error) < 1e-10 ? "" : error < 0 ? "−" : "+";
        text(58, from + 7, fmt(actual[i]));
        shape("path", {d:"M94 "+from+" C134 "+from+" 134 "+to+" 174 "+to,
          stroke:accent, "stroke-width":3, fill:"none"});
        text(351, from + 7, sign + fmt(Math.abs(error)));
      });
      groups.forEach((value, i) => {
        const cy = target(i);
        shape("rect", {x:174,y:cy-17,rx:6,width:110,height:34,fill:"none",stroke:accent,"stroke-width":2});
        text(229, cy + 7, fmt(value));
      });
      text(205, 237, "Adım  " + fmt(x, "mm") + "   ·   Sınır  ±" + fmt(x/2, "mm"));
      return;
    }
    if (config.model === "timing") {
      const total = state.rows[0][1], span = 350 / x;
      text(56, 24, "Başlat");
      text(205, 24, fmt(x) + " tur");
      text(354, 24, "Durdur");
      line(30, 71, 380, 71, ink, 1).setAttribute("opacity", 0.4);
      // Her dalga aynı yöndeki iki ardışık işaret geçişi arasında bir tam turdur.
      const trail = [];
      for (let i = 0; i <= x * 24; i++) {
        trail.push((30 + span * i / 24) + "," + (71 - 24 * Math.sin(i * Math.PI / 12)));
      }
      shape("polyline", {points:trail.join(" "), fill:"none", stroke:accent, "stroke-width":2.5});
      for (const cx of [30, 380]) {
        line(cx, 40, cx, 103);
        shape("circle", {cx,cy:71,r:5,fill:ink});
      }
      text(205, 132, "Toplam hata sınırı   " + fmt(total, "s"));
      for (let i = 0; i < x; i++) {
        shape("rect", {x:30 + i * span, y:150, width:span - 3, height:25, rx:3,
          stroke:accent, fill:i ? "none" : accent, "stroke-width":2});
      }
      const relation = Math.abs(state.result - Number(state.result.toFixed(4))) < 1e-10 ? " = " : " ≈ ";
      text(205, 213, fmt(total, "s") + " / " + x + relation + fmt(state.result, "s") + "   ·   bir tur");
      return;
    }
    if (config.model === "pairing") {
      const keys = "ABCD";
      text(64, 23, "İlk");
      text(269, 23, "Son");
      text(412, 23, "Fark");
      const y = i => 51 + 36 * i;
      state.rows.forEach(([, diff], i) => {
        const j = (i + x) % 4, first = 10 + i * 5;
        const row = (i + 4 - x) % 4;
        line(114, y(i) - 6, 214, y(row) - 6, i ? ink : accent, i ? 2 : 5);
        text(64, y(i), keys[i] + " · " + first, i ? ink : accent);
        text(269, y(i), keys[j] + " · " + (first + diff), j ? ink : accent);
        text(412, y(i), (diff > 0 ? "+" : "−") + Math.abs(diff));
      });
      return;
    }
    if (config.model === "parallax") {
      const offset = state.result * 12;
      const eye = 245 - offset, reading = 245 + offset;
      line(245, 10, 245, 142).setAttribute("stroke-dasharray", "4 5");
      line(eye, 22, reading, 142, accent, 3);
      shape("ellipse", { cx:eye, cy:22, rx:19, ry:10, fill:"var(--bg-input)", stroke:ink, "stroke-width":2 });
      shape("circle", {cx:eye, cy:22, r:6, fill:ink});
      line(91, 82, 245, 82, ink, 4);
      text(57, 88, "İbre");
      for (let j = -15; j <= 15; j++) {
        const pos = 245 + 12*j;
        line(pos, 142, pos, j % 5 ? 148 : 153);
        if (!(j % 5)) text(pos, 174, (j > 0 ? "+" : "") + j);
      }
      line(65, 142, 425, 142);
      text(455, 149, "mm");
      line(387, 82, 387, 142);
      for (const v of [82, 142]) line(379, v, 395, v);
      text(432, 118, "5 mm");
      shape("circle", {cx:reading, cy:142, r:6, fill:accent, stroke:ink});
      text(404, 35, x === 0 ? "Dik bakış" : x > 0 ? "Göz solda" : "Göz sağda");
      return;
    }
    if (config.model === "balance") {
      const pivot = 105 + 280 * x / (1 + x);
      state.rows.forEach(([, mass], i) => {
        const h = 32 + 85 * i;
        line(105, h, 385, h, ink, 3);
        shape("polygon", {points:[pivot+"," + h,(pivot-19)+","+(h+47),(pivot+19)+","+(h+47)].join(" "),fill:ink});
        for (const j of [0, 1]) {
          const cx = j ? 385 : 105;
          shape("path", {d:"M"+cx+" "+h+"l-36 48h72Z", stroke:ink, fill:"none", "stroke-width":2});
          if (i === j) shape("circle", {cx,cy:h+36,r:12,fill:accent,stroke:ink});
          else shape("rect", {x:cx-14,y:h+48-mass*.2,width:28,height:mass*.2,fill:ink});
          text(j ? 429 : 61, h-12, i === j ? "Taş" : fmt(mass,"g"));
        }
      });
      return;
    }
    const left = 73, top = 17, width = 390, height = 126;
    if (config.model === "ecdf") {
      const obs = state.rows.map(row => row[1]);
      const horizontal = v => left + width * v / Math.max(...obs);
      const vertical = pct => top + height * (1 - pct / 100);
      const points = [[left, vertical(0)]];
      let previous = 0;
      for (const threshold of [...new Set(obs)].sort((a,b) => a-b)) {
        const next = 100 * obs.filter(v => v <= threshold).length / obs.length;
        points.push([horizontal(threshold),vertical(previous)], [horizontal(threshold),vertical(next)]);
        previous = next;
      }
      for (const pct of [0,50,100]) {
        shape("line", {x1:left,x2:left+width,y1:vertical(pct),y2:vertical(pct),stroke:"currentColor",opacity:.3});
        shape("text", {x:left-6,y:vertical(pct)+5,"text-anchor":"end"},"%"+pct);
      }
      shape("polyline", {points:points.map(pair=>pair.join(",")).join(" "),fill:"none",stroke:"var(--accent)","stroke-width":3});
      shape("line", {x1:horizontal(x),x2:horizontal(x),y1:vertical(0),y2:vertical(state.result),stroke:"currentColor","stroke-dasharray":"3 3"});
      shape("circle", {cx:horizontal(x),cy:vertical(state.result),r:5,fill:"currentColor"});
      shape("text", {x:horizontal(x),y:167,"text-anchor":"middle"},x+" dk");
      return;
    }
    const y = v => top + height * (maxY - v) / (maxY - minY);
    for (const v of new Set([minY, maxY, ...(minY < 0 && maxY > 0 ? [0] : [])])) {
      shape("line", {x1:left,y1:y(v),x2:left+width,y2:y(v),stroke:"currentColor",opacity:v===0?.8:.35});
      shape("text", {x:left-6,y:y(v)+4,"text-anchor":"end"},num.format(v));
    }
    if (config.model === "profile") {
      drawContourPlan(state,x);
      const coords = state.rows.map((row,i) => [left+i*width*x/((state.rows.length-1)*Math.max(...config.values)), y(row[1])]);
      shape("polyline",{points:coords.map(c=>c.join(",")).join(" "),fill:"none",stroke:"var(--accent)","stroke-width":3});
      coords.forEach(([cx,cy],i)=>{
        shape("circle",{cx,cy,r:4,fill:"currentColor"});
        if (i===0 || i===coords.length-1) shape("text",{x:cx,y:166,"text-anchor":i===0?"start":"end"},state.rows[i][0]);
      });
      return;
    }
    const step = width / state.rows.length, zero=y(0);
    state.rows.forEach(([label,value],i)=>{
      const cx=left+(i+.5)*step;
      const rect = shape("rect",{x:cx-step*.32,y:Math.min(zero,y(value)),width:step*.64,height:Math.max(1,Math.abs(zero-y(value))),fill:"var(--accent)"});
      const title = document.createElementNS("http://www.w3.org/2000/svg","title"); title.textContent=label+" · "+fmt(value,config.yunit); rect.append(title);
      shape("text",{x:cx,y:165,"text-anchor":"middle"},String(i+1));
    });
  }
  function render() {
    const i=Number(control.value), x=config.values[i], state=states[i];
    const setting=fmt(x,config.unit);
    control.setAttribute("aria-valuetext", setting);
    root.querySelector("[data-setting]").textContent=setting;
    root.querySelector("[data-result]").textContent=fmt(state.result,config.resultUnit);
    const body=root.querySelector("tbody");
    body.replaceChildren();
    const originals = originalReadings(x);
    state.rows.forEach(([label,value],j)=>{
      const row=body.insertRow();
      const th=document.createElement("th"); th.scope="row";
      if (originals) th.textContent=(j+1)+". parça · "+fmt(originals[j],"mm");
      else if (config.model === "timing") th.textContent=j ? "Ortalama tur süresi" : "Toplam süre";
      else th.textContent=(j+1)+". "+label;
      row.append(th);row.insertCell().textContent=fmt(value,config.yunit);
    });
    const comparison = root.querySelector("[data-comparison]");
    if (config.model === "cluster" || config.model === "quantize" || config.model === "timing") {
      comparison.setAttribute("role","status");
      if (config.model === "cluster") {
        comparison.textContent = "100 öğrencinin etkin örneklem büyüklüğü " + fmt(state.rows[1][1]) + ".";
      } else if (config.model === "quantize") {
        comparison.textContent = "Adım " + fmt(x,"mm") + ". Yuvarlama hatasının mutlak değeri en fazla " + fmt(x/2,"mm") + ".";
      } else {
        comparison.textContent = x + " tam tur için başlangıç dâhil " + (x + 1) + " geçiş görürsün.";
      }
    } else if (config.model === "pairing" || config.model === "parallax") {
      comparison.setAttribute("role", "status");
      comparison.textContent = config.model === "pairing"
        ? "Ortalama fark +2 puan. " + (x ? "A’nın son puanı " + "ABCD"[4-x] + " ile aynı satırda." : "Bütün harfler eşleşti.")
        : !x ? "Göz, ibre ve sıfır aynı hizada." : x > 0 ? "Göz solda, okuma sıfırın sağında." : "Göz sağda, okuma sıfırın solunda.";
    } else if (config.model === "mad" || config.model === "balance" || config.model === "scalebar") {
      const readings = config.model === "mad"
        ? "Son parçanın ortancadan uzaklığı " + fmt(state.rows.at(-1)[1],config.yunit)
        : state.rows.map(([label,value]) => label + " " + fmt(value,config.yunit)).join(" · ");
      comparison.setAttribute("role","status");
      comparison.textContent=readings;
    } else {
      comparison.textContent=config.referenceLabel+" · "+fmt(states[config.initial].result,config.resultUnit);
    }
    illustrate?.(state,x);
    draw(state,x);
  }
  control.addEventListener("input",render);
  root.querySelector("[data-reset]").addEventListener("click",()=>{control.value=config.initial;render();control.focus();});
  render();
})();
