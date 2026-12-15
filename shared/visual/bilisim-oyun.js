(() => {
  "use strict";
  const {
    ink,
    board,
    edge,
    faint,
    paper,
    mint,
    amber,
    coral,
    blue,
    violet,
    cap,
    phase,
    smooth,
    lerp,
    caption,
    rect,
    dot,
    polygon,
    arrow,
    card,
    chip,
    point,
    signal,
    gem,
    halo,
    lattice,
    scene,
  } = window.AcelyaBilisim;
  const scenes = {};
  function add(id, ...spec) {
    scenes[id] = scene(...spec);
  }
  add(
    "pong",
    "Bir sekmeyi açıp düzleştir",
    "Topu sağ duvardan sektir. Duvarın ötesinde aynalanmış bir saha açıldığında kırık yolun tek bir doğru üzerinde birleştiğini gör.",
    [
      [
        "Topu gönder",
        "Turkuaz top sağa ve yukarı gidiyor. Turkuaz ok yatay, altın ok düşey hızı gösteriyor. Kesikli çizgi, top hiç sekmeseydi izleyeceği yol.",
      ],
      [
        "Duvarda bir bileşeni çevir",
        "Dikey duvarda yatay hız işaret değiştirir, düşey hız aynı kalır. Topun önceki ve sonraki yönlerini altın köşede karşılaştır.",
      ],
      [
        "Ayna topunu izle",
        "Çarpışmadan sonra gerçek top sola dönerken hayalî top sağa devam eder. İkisi de aynı yüksekliktedir. Duvara olan yatay uzaklıklarını karşılaştır.",
      ],
    ],
    (g, t) => {
      const rise = g.choice ? 80 : 165,
        x = 115 + 505 * t,
        y = 282 - rise * t,
        wall = 391,
        real = x <= wall ? x : 2 * wall - x,
        hitY = 282 - ((wall - 115) * rise) / 505;
      rect(g, 71, 66, 320, 245, ink, edge);
      rect(g, wall, 66, 324, 245, "#192e3b", edge);
      g.ctx.setLineDash([5, 7]);
      g.line(115, 282, 620, 282 - rise, edge, 2);
      g.ctx.setLineDash([]);
      g.line(wall, 68, wall, 307, amber, 4);
      g.path(
        x < wall
          ? [
              [115, 282],
              [real, y],
            ]
          : [
              [115, 282],
              [wall, hitY],
              [real, y],
            ],
        mint,
        3,
      );
      if (x > wall) {
        g.line(real, y, x, y, edge, 1);
        halo(g, x, y, 8, blue);
      }
      const vx = x < wall ? 66 : -66;
      const vy = -66 * rise / 505;
      arrow(g, real, y, real + vx, y, mint, 8);
      arrow(g, real + vx, y, real + vx, y + vy, amber, 6);
      arrow(g, real, y, real + vx, y + vy, paper, 7);
      dot(g, real, y, 8, mint);
      caption(g, 229, 41, x < wall ? "Yatay hız sağa" : "Yatay hız sola", mint, 20);
      caption(g, 564, 41, "Düşey hız yukarı", amber, 20);
      caption(g, 398, 359, "Sahanın sağ kenarı bir simetri ekseni", faint);
    },
    {
      label: "Başlangıçtaki düşey hız",
      options: ["Daha dik atış", "Daha yatık atış"],
      results: [
        "Daha dik atışta top duvarın daha yüksek bir noktasına çarpar. Yatay hızı değişmediği için daha yatık atışla aynı anda duvara ulaşır.",
        "Yatay hız aynı kalırken düşey hız azalır. Top duvara daha aşağıda aynı anda ulaşır ve daha yatık bir açıyla seker.",
      ],
    },
  );
  add(
    "asteroids",
    "Yol uzuyor, konum başa dönüyor",
    "İki iz aynı hareketi gösteriyor. Üstte konumu hiç sıfırlamayan bir cetvel, altta karşı kenarları birleşen bir alan var. İki nokta ne zaman ayrılacak?",
    [
      ["Başlangıcı bul", "Nokta sıfırdan 76 birim uzakta başlıyor. İki izde de sağa doğru 650 birim ilerleyecek. Üstteki sayaca başlangıç payını da kat."],
      ["Sınırı izle", "Mavi çizgiye vardığında alttaki nokta soldan devam eder. Sınırın iki yanındaki küçük işaretlere bak. Hareketin hangi özelliği korunuyor?"],
      ["Kalanı oku", "Üstteki toplamdan tam bir alan genişliğini çıkar. İki noktayı bağlayan kesikli çizginin yatay uzunluğu bu farkı gösteriyor."],
    ],
    (g, t) => {
      const w = g.choice ? 400 : 520, left = 37, distance = 76 + 650 * t;
      const actual = distance % w, pass = distance >= w;
      const rawX = left + distance, x = left + actual, y = 277 - 69 * t;
      const number = n => Number(n.toFixed(1)).toLocaleString("tr-TR");
      caption(g, 200, 38, "Kesintisiz konum", paper, 23);
      caption(g, 598, 38, "76 + " + number(650*t) + " = " + number(distance), mint, 24);
      const boundary = left + w;
      g.line(left, 100, 766, 100, edge, 2);
      for (let k = 0; k <= 36; k++)
        g.line(left + 20*k, 100, left + 20*k, k%5 ? 107 : 116, faint, 1.6);
      caption(g, left, 142, "0", faint);
      caption(g, left+76, 142, "76", paper);
      caption(g, boundary, 142, w, blue, 23);
      rect(g, left, 169, w, 142, ink, edge);
      for (let k = 0; k < 72; k++)
        dot(g, left + 7 + (137*k) % (w-12), 175 + (k*47) % 129, k%8 ? 0.9 : 2, edge);
      for (const xx of [left,boundary]) {
        g.line(xx, 168, xx, 312, blue, 4);
        for (let j=0;j<7;j++) g.line(xx-5,180+j*20,xx+5,180+j*20,blue,2);
      }
      const ctx = g.ctx;
      ctx.setLineDash([4,5]);
      g.line(rawX,100,rawX,y,faint,1.6);
      if (pass) g.line(rawX,y,x,y,blue,1.6);
      ctx.setLineDash([]);
      g.line(left+76, 100, left+Math.min(w,distance), 100, mint, 5);
      if (pass) g.line(boundary,100,rawX,100,amber,5);
      g.line(boundary,74,boundary,115,blue,3);
      dot(g, left+76,100,5,paper);
      dot(g, rawX,100,8,pass?amber:mint,paper);
      if (pass) dot(g,rawX,y,6,ink,blue);
      const slope = 69/650, crossY = 277 - (w-76)*slope;
      g.line(left+76,277,Math.min(rawX,boundary),Math.max(y,crossY),mint,3);
      if (pass) g.line(left,crossY,x,y,amber,3);
      for (let k = 0; 76 + 50*k <= distance; k++)
        dot(g,left+(76+50*k)%w,277-50*k*slope,3,paper);
      const pulse = 1 - Math.min(1, Math.abs(distance-w)/46);
      if (pulse) for (const xx of [left,boundary]) dot(g,xx,crossY,10+18*pulse,null,blue);
      dot(g,x,y,10,pass?amber:mint,paper);
      arrow(g,x+12,y-1.3,x+50,y-5.3,paper,10);
      caption(g,400,364,pass ? number(distance)+" − "+w+" = "+number(actual)+" birim" :
        "Sınıra kalan yol  "+number(w-distance)+" birim", pass?amber:blue,26);
    },
    {
      label: "Alan genişliği",
      options: ["520 birim", "400 birim"],
      results: [
        "76 + 650 = 726. Bir tam genişliği çıkarınca 726 − 520 = 206 birim kalır. Nokta sağa ilerlemeyi sürdürür.",
        "Nokta 324 birim yol alınca kenara varır. Kalan 650 − 324 = 326 birimi soldan başlayarak gider.",
      ],
    },
  );
  add(
    "snake",
    "Baş ilerlerken kuyruk ne zaman kalır?",
    "Her adımda başın kapladığı yeni hücreyi ve kuyruğun boşalttığı yeri izle. Hangi adımda gövdeye bir hücre eklenir?",
    [
      ["Kuyruğu sıraya diz", "Baş sağa bakıyor, en soldaki hücre kuyruk. Her adım öne yeni bir baş ekler."],
      [
        "Yol ile yemi karşılaştır",
        "İlk adımda kuyruk silinir. İkinci adımda baş yemin hücresine girer ve eski kuyruk o tur korunur.",
      ],
      [
        "Uzunluğu denetle",
        "Sonraki olağan adım bir baş ekler ve bir kuyruk siler. Dört hücrelik başlangıç bu örnekte beş hücreye çıkmıştır.",
      ],
    ],
    (g, t) => {
      const n = Math.floor(4 * t),
        positions = [
          [4, 3],
          [3, 3],
          [2, 3],
          [1, 3],
        ],
        moves = [
          [5, 3],
          [6, 3],
          [6, 2],
          [7, 2],
        ],
        x = 133,
        y = 64,
        s = 51;
      lattice(g, x, y, 5, 10, s);
      for (let i = 0; i < n; i++) {
        positions.unshift(moves[i]);
        if (g.choice || i !== 1) positions.pop();
      }
      if (g.choice || n < 2) gem(g, x + 6.5 * s, y + (g.choice ? 4.5 : 3.5) * s, 11, amber);
      positions.forEach(([cx, cy], i) => {
        // Sıradaki her parça önündekinin bıraktığı hücreye kayar.
        const [nx, ny] = i ? positions[i - 1] : moves[n] || positions[0];
        const amount = smooth(4 * t - n);
        const left = x + lerp(cx, nx, amount) * s;
        const top = y + lerp(cy, ny, amount) * s;
        if (!g.choice && n === 1 && i === positions.length - 1) {
          rect(g, x + cx * s + 4, y + cy * s + 4, s - 8, s - 8, board, amber);
        }
        rect(g, left + 4, top + 4, s - 8, s - 8, i === 0 ? mint : board, mint);
        if (i === 0) dot(g, left + 0.65 * s, top + 0.4 * s, 3, ink);
      });
      caption(g, 400, 369, "Uzunluk " + positions.length + " hücre", mint, 23);
    },
    {
      label: "Yemin konumu",
      options: ["İkinci adımda yolun üstünde", "Yolun bir hücre altında"],
      results: [
        "Baş ikinci adımda yemi alınca kuyruk yerinde kalır. Dört hücrelik gövde beşe çıkar.",
        "Yem izlenen yolun dışında kalır. Her adımda bir baş eklenir, bir kuyruk çıkar ve uzunluk dört kalır.",
      ],
      captions: [
        [],
        [
          null,
          "Baş yemin bir hücre üstünden geçer. Yeni baş eklenirken eski kuyruk hücresi boşalır.",
          "Dördüncü adımda gövde yine dört hücredir ve yem tahtadadır.",
        ],
      ],
    },
  );
  // Aynı geliş vektörü iki dik yüzeyde sınanır. Ekranda +y aşağıya bakar.
  add(
    "breakout",
    "Bir hız oku iki aynada",
    "Beyaz top her iki denemede de dört birim sağa, üç birim aşağıya ilerliyor. Yüzeyi değiştir. Çarpışmanın ardından hangi sayının işareti değişecek?",
    [
      ["İki adımı ayır", "Karelerin bir kenarı bir birim. Yatayda dört, düşeyde üç kare ilerlersen eğik çizginin uzunluğunu nasıl bulursun?"],
      ["Temasta dur", "Sarı çizgi aynanın yüzünü, ince kesikli çizgi topun ayna olmasaydı izleyeceği yolu gösteriyor. Aynaya dik doğrultuyu bul."],
      ["Aynayı katla", "Soluk çizgiyi ayna boyunca geriye katladığını düşün. Çıkış izini örtebildin mi? Sağdaki iki okun uzunluğunu karşılaştır."],
    ],
    (g,t) => {
      const side = !!g.choice, contact = [248,197];
      const sx = side ? -1 : 1, sy = side ? 1 : -1;
      const start = [88,77];
      const incoming = t < .5, q = 2*t-1, k = Math.max(0,q);
      const x = 248 + 160*q*(incoming?1:sx), y = 197 + 120*q*(incoming?1:sy);
      g.rect(0,0,800,400,"#0b1b2a");
      for(let i=0;i<=10;i++) g.line(48+40*i,56,48+40*i,335,"#213e4e",1);
      for(let i=0;i<=6;i++) g.line(38,77+i*40,456,77+i*40,"#213e4e",1);
      caption(g,248,36,side?"Düşey ayna":"Yatay ayna",paper,23);
      // Aynanın yüzü topun merkezinden bir yarıçap uzakta.
      if(side) {
        g.rect(258,119,16,156,"#554335");
        for(let j=126;j<272;j+=12)g.rect(262,j,10,3,"#af8c59");
        g.rect(256,119,4,156,amber);
      } else {
        g.rect(170,207,156,16,"#554335");
        for(let j=176;j<323;j+=12)g.rect(j,211,3,10,"#af8c59");
        g.rect(170,205,156,4,amber);
      }
      g.ctx.save();
      g.ctx.setLineDash([6,7]);
      g.line(...contact,408,317,faint,2);
      if(incoming) g.line(x,y,...contact,mint,2);
      g.ctx.restore();
      dot(g,408,317,6,null,faint);
      dot(g,...start,7,mint,ink);
      if(!incoming) {
        g.line(...start,...contact,mint,4);
        g.line(...contact,x,y,coral,4);
        dot(g,...contact,5,amber);
        if(k < .18) dot(g,...contact,11+90*k,null,amber);
      } else g.line(...start,x,y,mint,4);
      // Gerçek uç nokta ve aynanın arkasındaki sanal eş aynı normale düşer.
      if(k>0) {
        g.ctx.save();
        g.ctx.setLineDash([3,6]);
        g.line(x,y,248+160*k,197+120*k,"#aec4ca88",1.8);
        g.ctx.restore();
        dot(g,248+160*k,197+120*k,4,faint);
      }
      for(const a of [.03,.02,.01]){
        const v = Math.max(-1,q-a*2);
        dot(g,248+160*v*(v<0?1:sx),197+120*v*(v<0?1:sy),9-120*a,"#f7e7bf55");
      }
      dot(g,x,y,10,paper,ink);
      g.line(480,35,480,360,edge,1);
      caption(g,631,49,incoming?"Geliş":"Yansıma",incoming?mint:coral,25);
      const dx = incoming?1:sx, dy = incoming?1:sy;
      const X = 634+dx*92, Y = 156+dy*69;
      g.line(506,156,762,156,edge,1.4);
      g.line(634,74,634,240,edge,1.4);
      arrow(g,634,156,X,156,blue,11);
      arrow(g,X,156,X,Y,amber,11);
      if(!incoming) g.line(634,156,726,225,"#67e1c766",3);
      arrow(g,634,156,X,Y,incoming?mint:coral,15);
      dot(g,634,156,5,paper);
      caption(g,566,273,"Yatay",blue,22);
      caption(g,700,273,"Düşey",amber,22);
      caption(g,566,310,dx<0?"−4":"+4",blue,30);
      caption(g,700,310,dy<0?"−3":"+3",amber,30);
      caption(g,633,367,"Hız   √(16 + 9) = 5",paper,22);
      caption(g,248,374,incoming?"Temasa doğru":side?"Sola ve aşağı":"Sağa ve yukarı",incoming?mint:coral,23);
    },
    {
      label:"Temas yüzü",options:["Üst yüz","Sol yüz"],
      results:[
        "Dört birim sağa giderken üç birim aşağı iniyordun. Üst yüze çarpınca yine dört birim sağa, bu kez üç birim yukarı gittin. Hızın büyüklüğü 5 kaldı.",
        "Sol yüze çarpınca yatay bileşen +4’ten −4’e geçti. Düşey bileşen hâlâ +3. İki yolun da uzunluğu 5 birim.",
      ],
    },
  );
  add(
    "oyun-2048",
    "Dört sayının soy ağacı",
    "Sayıları soldan sağa oku. İki yolun birleştiği yerde yeni bir sayı doğar. Yan yana duran iki 4’ün geçmişi aynı mı?",
    [
      ["Adayları bul", "Üst sıradaki her sayıdan bir yol çıkacak. Bir sayıyı eşleştirdikten sonra onu başka bir çifte katamazsın."],
      ["İzleri birleştir", "Birleşen yolları takip et. Yeni 4’ün altına iki nokta konuyor. Bu noktalar yukarıdaki iki kaynağı gösteriyor."],
      ["İki hesap tut", "Alt sıradaki tüm sayıları bir kez topla. Sonra yalnız iki kaynaktan gelenleri topla. Hangisi puana yazılır?"],
    ],
    (g,t) => {
      const row=g.choice?[2,2,4,8]:[2,2,2,2], groups=[];
      for(let i=0;i<row.length;) {
        const size=row[i]===row[i+1]?2:1;
        groups.push({first:i,size,value:size*row[i]});
        i+=size;
      }
      const total=row.reduce((a,b)=>a+b,0);
      const X=i=>94+119*i;
      const colors=[mint,amber,blue];
      g.rect(0,0,800,400,"#0b1b2a");
      caption(g,269,38,"Başlangıç   ·   "+row.join(" + "),paper,22);
      caption(g,269,374,"Sola kaydırdıktan sonra",faint,21);
      g.line(523,38,523,359,edge,1.5);
      let score=0, written=0;
      for(let i=0;i<4;i++) rect(g,X(i)-39,251,78,71,"#112634","#304c5a");
      groups.forEach(({first,size,value},j) => {
        const color=colors[j], mid=(X(first)+X(first+size-1))/2;
        const u=phase(t,.025+.40*j/(groups.length-1),.52+.40*j/(groups.length-1));
        const ready=u===1;
        for(let i=first;i<first+size;i++) {
          const x=X(i);
          card(g,x-37,59,74,57,null,color);
          caption(g,x,98,row[i],color,30);
          const route=[[x,117],[x,144],[mid,182],[X(j),218],[X(j),250]];
          if(ready) g.path(route,color,3);
          else signal(g,route,u,color);
        }
        if(size===2)dot(g,mid,182,8,u>=.5?color:ink,color);
        if(ready){
          written+=value;
          if(size===2)score+=value;
          card(g,X(j)-39,251,78,71,null,color);
          caption(g,X(j),294,value,paper,31);
          for(let z=0;z<size;z++) dot(g,X(j)+(z-(size-1)/2)*16,309,4,color);
        }
      });
      caption(g,652,58,"Sayıların toplamı",faint,22);
      caption(g,652,107,total,paper,38);
      caption(g,652,160,"Alta ulaşan",faint,22);
      caption(g,652,202,written,blue,32);
      caption(g,652,265,"Hamle puanı",faint,22);
      caption(g,652,314,"+"+score,mint,38);
      g.line(555,345,753,345,edge,7);
      if(written)g.line(555,345,555+198*written/total,345,blue,7);
    },
    {
      label:"Başlangıç satırı",options:["2 · 2 · 2 · 2","2 · 2 · 4 · 8"],
      results:[
        "İki 4’ün altında da ikişer nokta var. İkisi de bu hamlede doğdu. Toplam 8 kaldı, puan 4 + 4 = 8 arttı. Yeni rastgele taş henüz eklenmedi.",
        "Soldaki 4’ün iki, yanındakinin tek kaynağı var. Birinci bu hamlede doğduğu için ikisi yeniden birleşemez. 4 + 4 + 8 = 16 korunur, puan yalnız 4 artar.",
      ],
    },
  );
  add(
    "yasam-oyunu",
    "Bir örüntü ne zaman değişir?",
    "Solda bir kuşağın tamamını, sağda sarı çerçevedeki hücrenin sekiz komşusunu görüyorsun. Kararı vermeden önce turkuaz hücreleri say.",
    [
      [
        "İlk kuşağı kur",
        "Üç canlı hücre yan yana. Sarı çerçevenin ortası boş. Çerçevedeki her canlı komşu işaretlendiğinde sağdaki sayının nasıl değiştiğine bak.",
      ],
      [
        "Komşuları say",
        "Boş orta hücrenin üç canlı komşusu var. Karşı taraftaki boş hücre de aynı durumda. İkisi birden doğarken yalnız birer komşusu olan uç hücreler ölür.",
      ],
      [
        "İkinci kuşağı al",
        "Düşey üçlüde aynı kuralı yeniden uygula. İki uç yine söner, iki yan hücre doğar ve yatay çizgi geri gelir. Bu örüntünün dönemi ikidir.",
      ],
    ],
    (g, t) => {
      const n = Math.min(2, Math.floor(t * 2.15));
      const u = Math.min(1, t * 2.15 - Math.min(n, 1));
      const cells = g.choice ? [[2, 2], [2, 3], [3, 2], [3, 3]]
        : [-1, 0, 1].map(k => n % 2 ? [3 + k, 3] : [3, 3 + k]);
      const active = (r, c) => cells.some(([a, b]) => r === a && c === b);
      const r = g.choice ? 2 : n % 2 ? 3 : 2, c = g.choice || n % 2 ? 2 : 3;
      const neighbors = [[-1,-1],[-1,0],[-1,1],[0,1],[1,1],[1,0],[1,-1],[0,-1]];
      const count = (row, col) => neighbors.filter(([a,b]) => active(row+a, col+b)).length;
      const x = 54, y = 35, s = 45;
      lattice(g, x, y, 7, 7, s);
      for (let row = 1; row <= 5; row++) {
        for (let col = 1; col <= 5; col++) {
          const live = active(row, col), near = count(row, col);
          const next = near === 3 || (live && near === 2);
          const X = x + col*s + s/2, Y = y + row*s + s/2;
          const k = n === 2 ? 0 : smooth(phase(u, 0.78, 1));
          const size = 37 * lerp(Number(live), Number(next), k);
          if (size) rect(g, X-size/2, Y-size/2, size, size, mint, mint);
          if (near && !k) caption(g, X, Y+6, near, live ? ink : faint, 17);
        }
      }
      caption(g, 211, 381, n + ". kuşak", paper, 20);
      if (n === 2) {
        caption(g, 587, 176, g.choice ? "Kare değişmedi" : "Çizgi geri geldi", mint, 26);
        caption(g, 587, 223, g.choice ? "Dönem  1" : "Dönem  2", paper, 22);
        return;
      }
      rect(g, x+(c-1)*s, y+(r-1)*s, 3*s, 3*s, null, amber);
      caption(g, 586, 63, "Sekiz komşu", amber, 22);
      lattice(g, 490, 95, 3, 3, 64);
      if (active(r,c)) rect(g, 562, 167, 48, 48, mint, mint);
      dot(g, 586, 191, 9, amber, ink);
      const q = 8 * phase(u, 0, 0.78);
      let sum = 0;
      neighbors.forEach(([dr,dc],i) => {
        const X = 586+64*dc, Y = 191+64*dr;
        if (active(r+dr,c+dc)) {
          rect(g, X-23, Y-23, 46, 46, mint, mint);
          if (i < q) caption(g, X, Y+8, ++sum, ink, 24);
        }
      });
      if (q < 8) {
        const [a,b] = point([...neighbors,neighbors[0]], q/8);
        dot(g, 586+64*b, 191+64*a, 27, null, amber);
      }
      caption(g, 586, 331, "Sayılan canlı komşu  " + sum, paper, 22);
      if (q === 8) caption(g, 586, 367, g.choice ? "Merkez canlı kalır" : "Merkezde hücre doğar", mint, 20);
    },
    {
      label: "İlk canlı hücreler",
      options: ["Üçlü çizgi", "Dörtlü kare"],
      results: [
        "Üçlü çizginin iki ucu ölürken iki yeni hücre doğar. İkinci kuşakta başlangıç çizgisi geri gelir.",
        "Karenin her canlı hücresi üç komşu görür. Dışarıdaki hiçbir hücre üç komşuya ulaşmaz ve kare her kuşakta aynı kalır.",
      ],
      captions: [
        [],
        [
          "İkiye iki bir kare kur. Bu kez sarı çerçevenin ortasındaki hücre canlı. Sayarken onu atla.",
          "Her canlı hücrenin tam üç canlı komşusu vardır. Komşu boş hücrelerin ise en çok iki canlı komşusu vardır.",
          "Birinci ve ikinci kuşakta aynı dört hücre canlıdır.",
        ],
      ],
    },
  );
  add(
    "tetris",
    "Dört kareden kaçı tabana değer?",
    "Parçada dört kare var. Döndükten sonra yalnız yere değecek olanları bul. Bu sayı iki oyuk için de yeterli mi?",
    [
      ["Merkezi seç", "Halkalı kareyi sabit tut. Ona bağlı her bir kare merkezi çevresinde çeyrek tur dönüyor. Başta en sağda duran iki kareyi izle."],
      ["İzi indir", "İnce çerçeve parçanın ineceği yeri gösteriyor. İki sarı kare tabana ulaşacak. Diğer ikisinin hangi sütuna geldiğine bak."],
      ["Satırı say", "Sağdaki sırada her dolu hücre bir çizgi bırakır. Onuncu çizgiye ulaşınca alttaki satır kaldırılır. Yukarıdaki karelerden hangileri yer değiştiriyor?"],
    ],
    (g,t) => {
      const gaps=g.choice?3:2, size=41, left=32, top=43;
      const turn=smooth(phase(t,.03,.365)), fall=smooth(phase(t,.405,.665));
      const angle=(turn-1)*Math.PI/2;
      const landed=t>=.665, clear=gaps===2 && t>=.875;
      const lower=clear?smooth(phase(t,.875,.99)):0;
      const x=i=>left+(i+.5)*size, y=i=>top+(i+.5)*size;
      const blocks=[[0,-1],[0,0],[0,1],[1,1]];
      const cell=(X,Y,c)=>{
        rect(g,X-18,Y-18,36,36,c,ink);
        g.line(X-13,Y-13,X+12,Y-13,"#ffffff99",2);
        g.line(X-14,Y+13,X+14,Y+13,"#10233155",3);
      };
      g.rect(0,0,800,400,"#0d1b2a");
      lattice(g,left,top,7,10,size);
      for(let i=0;i<10;i++) {
        const gap=i>=4&&i<4+gaps;
        if(!gap&&!clear)cell(x(i),y(6),blue);
        if(gap&&!clear)dot(g,x(i),y(6),5,null,coral);
        if(i===6&&gaps===3&&landed)rect(g,x(i)-18,y(6)-18,36,36,null,coral);
      }
      if(!landed)for(const [dx,dy] of blocks)rect(g,x(4+dx)-17,y(5+dy)-17,34,34,"#ffd08112",amber);
      if(turn<1){
        g.ctx.save();
        g.ctx.setLineDash([4,5]);
        g.ctx.beginPath();
        g.ctx.arc(x(4),y(2),size*Math.SQRT2,-Math.PI/4,Math.PI/4);
        g.ctx.strokeStyle=paper;g.ctx.stroke();
        g.ctx.restore();
      }
      g.ctx.save();
      g.ctx.translate(x(4),y(2+3*fall+lower));
      g.ctx.rotate(angle);
      for(const [dx,dy] of blocks) if(!(clear&&dy===1)) cell(dx*size,dy*size,dy===1?amber:mint);
      dot(g,0,0,9,ink,paper);
      dot(g,0,0,3,paper);
      g.ctx.restore();
      if(landed&&!clear){
        const scan=phase(t,.665,.875);
        g.line(left+410*scan,y(6)-19,left+410*scan,y(6)+19,paper,3);
      }
      caption(g,616,56,"Alt sıra",paper,26);
      caption(g,616,106,"Başta   "+(10-gaps)+" / 10",blue,23);
      caption(g,616,163,"Tabana inen",faint,22);
      caption(g,616,209,landed?"+2":"?",amber,37);
      for(let i=0;i<10;i++){
        const added=i===4||i===5, empty=added?!landed:i===6&&gaps===3;
        rect(g,484+27*i,239,21,37,empty?null:added?amber:blue,empty?coral:ink);
      }
      caption(g,616,318,landed?"İnişte   "+(12-gaps)+" / 10":"Boş yer   "+gaps,paper,23);
      caption(g,400,378,clear?"On kare silindi   ·   İki kare bir sıra indi":landed&&g.choice?"Bir yer boş   ·   Satır yerinde kaldı":landed?"Sıra doldu":turn<1?"Dönüş   ·   "+Math.round(turn*90)+"°":"İki sarı kareyi izle",paper,23);
    },
    {
      label:"Alt sıradaki açık hücreler", options:["İki boşluk","Üç boşluk"],
      results:[
        "Sekiz mavi kareye iki sarı kare eklendi. Tamamlanan on hücre silindi. Turkuaz çift bir sıra aşağı indi. Önce 8 + 4, sonra 12 − 10 = 2 kare kaldı.",
        "Yedi mavi ve iki sarı kare tabanda. Onuncu yer boş kaldığı için satır silinmedi. Üstteki iki kareyle birlikte tahtada 11 kare var.",
      ],
    },
  );
  add(
    "gezegen-savunmasi",
    "Aynı konum, ters hız",
    "Bir uyduyu iki yönde dolaştır. Solda izlediği yolu, sağda hız okunun ucunun çizdiği izi görüyorsun. Uydu tepedeyken hangi ok iki denemede de aynı yöne bakar?",
    [
      ["Yolu izle", "Kesikli yarıçapın boyu sabit. Uydu çember üzerinde ilerlerken turkuaz hız oku yarıçapa hep dik kalıyor."],
      ["Hızları taşı", "Sağda hız oklarının başlangıçlarını tek noktada topladık. Uçları aynı çemberde kalıyor. Bu, hızın hangi özelliğinin değişmediğini gösterir?"],
      ["Tepeye dön", "İvme okunu iki turda aynı konumda karşılaştır. Hareketin yönü tersine dönse de ivme hâlâ merkeze doğru. Hızın değişen yönünü sağdaki izden okuyabilirsin."],
    ],
    (g, t) => {
      const cx = 212, cy = 207, r = 134, direction = g.choice ? -1 : 1;
      const angle = -Math.PI/2 + direction*2*Math.PI*t;
      const u = Math.cos(angle), v = Math.sin(angle), dx = -direction*v, dy = direction*u;
      const x = cx+r*u, y = cy+r*v, X = 607, Y = 207, R = 98;
      for (let i=0;i<96;i++) dot(g,24+(i*237)%750,51+(i*131)%300,i%6?0.9:1.7,edge);
      caption(g,cx,35,"Uydu yörüngesi",paper,23);
      caption(g,X,35,"Hız okunun izi",mint,23);
      const ctx = g.ctx;
      dot(g,cx,cy,r,null,edge);
      dot(g,X,Y,R,null,edge);
      g.line(X-R-24,Y,X+R+24,Y,edge,1.6);
      g.line(X,Y-R-23,X,Y+R+23,edge,1.6);
      ctx.setLineDash([4,6]);
      g.line(cx,cy,x,y,faint,2);
      ctx.setLineDash([]);
      const globe = ctx.createRadialGradient(cx-17,cy-20,3,cx,cy,47);
      globe.addColorStop(0,"#9ff4e5"); globe.addColorStop(0.48,"#3978b0"); globe.addColorStop(1,"#14233b");
      dot(g,cx,cy,46,globe,blue);
      ctx.beginPath();
      ctx.ellipse(cx,cy,45,13,-.22,0,Math.PI*2);
      ctx.strokeStyle="#b7eef383";ctx.lineWidth=1.6;ctx.stroke();
      dot(g,cx,cy,4,paper);
      for(let i=0;i<=t*24;i++) {
        const q = -Math.PI/2 + direction*2*Math.PI*i/24;
        dot(g,cx+r*Math.cos(q),cy+r*Math.sin(q),3,amber);
        dot(g,X-direction*R*Math.sin(q),Y+direction*R*Math.cos(q),3,mint);
      }
      for(const [h,k,rad,shift,tint] of [[cx,cy,r,0,amber],[X,Y,R,direction*Math.PI/2,mint]]) {
        ctx.beginPath();
        ctx.arc(h,k,rad,angle+shift-direction*Math.min(t*2*Math.PI,0.64),angle+shift,direction<0);
        ctx.strokeStyle=tint;ctx.lineWidth=4;ctx.stroke();
      }
      g.path([[x+15*dx,y+15*dy],[x+15*dx-15*u,y+15*dy-15*v],[x-15*u,y-15*v]],paper,2);
      arrow(g,x,y,x+R*dx,y+R*dy,mint,12);
      arrow(g,x,y,x-66*u,y-66*v,coral,11);
      dot(g,x,y,8,amber,paper);
      arrow(g,X,Y,X+R*dx,Y+R*dy,mint,12);
      dot(g,X,Y,5,paper);
      caption(g,cx,380,"İvme merkeze doğru",coral,22);
      caption(g,X,380,"Sürat sabit",mint,22);
    },
    {
      label: "Yörüngedeki hareket yönü",
      options: ["Saat yönünde", "Saat yönünün tersine"],
      results: [
        "Tepede uydu sağa doğru ilerler. İvme aşağıya, merkeze bakar. Sağdaki turkuaz okun uzunluğu bir tur boyunca değişmez.",
        "Tepede hız sola, ivme yine aşağıya bakar. Hız okunun ucu aynı çemberi bu kez ters yönde tarar.",
      ],
    },
  );
  add(
    "formul-hafiza",
    "Eş kartı tanımak için bir iz bırak",
    "İlk denemede gördüğün formülün yerini hatırla. İkinci denemede daire alanı açılacak. Yarıçap santimetreyle ölçülüyorsa hangi kart santimetrekare verir?",
    [
      [
        "İlk iki kartı aç",
        "Solda A = πr², hemen yanında çevre kartı belirir. Farklı kavram oldukları için bu çift tekrar kapanır.",
      ],
      [
        "Alan kartının izini bul",
        "Sağdaki kart dairenin alanını söyler. İlk turda görülen formülün yerini zihninde işaretle.",
      ],
      [
        "Kart çiftini denetle",
        "A = πr² ile daire alanı eşleşir. Santimetreyi kendisiyle çarptığında santimetrekare elde edersin. Dolayısıyla aradığın formül uzunluğu değil alanı verir.",
      ],
    ],
    (g, t) => {
      const v = ["A = πr²", "Çevre", "C = 2πr", "Küp hacmi", "V = a³", "Daire alanı"],
        targets =
          t < 0.32 ? [0, 1] : t < 0.55 ? [] : t < 0.76 ? [5] : g.choice ? (t < 0.93 ? [2, 5] : []) : [0, 5];
      for (let i = 0; i < 6; i++) {
        const x = 138 + (i % 3) * 181,
          y = 77 + Math.floor(i / 3) * 113,
          on = targets.includes(i),
          rise = on ? 5 * Math.sin(Math.PI * t) : 0;
        card(g, x, y - rise, 157, 83, on ? v[i] : "◇", on ? (i === 1 || i === 2 ? amber : mint) : edge);
      }
      // Birim kare yüzeyi, çember yayı ise yalnız kenarı temsil eder.
      const unit = t < 0.32 || (t >= 0.76 && t < 0.93 && g.choice);
      if (targets.includes(5)) {
        const u = phase(t, 0.55, 0.76);
        g.circle(709, 231, 28, "#67e1c733", mint, 2);
        g.rect(709 - 15 * u, 231 - 15 * u, 30 * u, 30 * u, mint);
        caption(g, 710, 287, "cm²", mint, 20);
      }
      if (unit || (t >= 0.76 && !g.choice)) {
        const p = t < 0.32 ? phase(t, 0, 0.32) : phase(t, 0.76, 0.93);
        const col = unit ? amber : mint;
        if (unit) {
          const arc = Array.from({length: 45}, (_, i) => {
            const angle = 2 * Math.PI * p * i / 44;
            return [709 + 28 * Math.cos(angle), 114 + 28 * Math.sin(angle)];
          });
          g.path(arc, col, 4);
        } else g.rect(694, 129 - p * 30, 30, p * 30, col);
        caption(g, 710, 166, unit ? "cm" : "cm²", col, 20);
      }
      caption(
        g,
        400,
        346,
        t < 0.32
          ? "İlk deneme"
          : t < 0.55
            ? "Kartlar yeniden kapalı"
            : t < 0.76
              ? "Alan kartı bulundu"
              : g.choice
                ? t < 0.93
                  ? "Çevre formülü alan kartıyla eşleşmedi"
                  : "İki kart yeniden kapandı"
                : "Eşleşme doğrulandı",
        paper,
        20,
      );
    },
    {
      label: "Hatırlanan kartın konumu",
      options: ["Sol üstü hatırla", "Sağ üstü dene"],
      results: [
        "Daire alanı açıldığında sol üstteki A = πr² hatırlanır. İkinci denemede eş bulunur.",
        "Sağ üst kart C = 2πr bağıntısını taşır. Daire alanıyla eşleşmez ve iki kart yeniden kapanır.",
      ],
      captions: [
        [],
        [
          null,
          null,
          "Sağ üstte C = 2πr var. Bu ifade santimetre cinsinden bir uzunluk verir. Dairenin alanı için santimetrekare gerektiğinden çift kapanır.",
        ],
      ],
    },
  );
  add(
    "mayin-tarlasi",
    "İki komşuluk kümesini birbirinden çıkar",
    "Soldaki ipucu iki kareyi, ortadaki üç kareyi görüyor. İkisinin ortak gördüğü kareleri çıkarınca C hakkında ne söyleyebilirsin?",
    [
      [
        "Kapalı üç hücreyi bul",
        "Üst sırada A, B, C kapalı. Çerçeve dışı yeni komşu yok. Alt sıradaki açık hücrelerin sayıları komşu gizli işaret adedini verir.",
      ],
      [
        "İki ipucunu birleştir",
        "Alttaki sol ipucu A ve B’de toplam bir işaret bulunduğunu söyler. Orta ipucu A, B ve C’de toplam bir işaret olduğunu söyler.",
      ],
      [
        "Fazla hücreyi ayır",
        "Aynı bir işaret A ile B arasında kullanıldığı için C’de işaret olamaz. A ile B’nin hangisi olduğu hâlâ belirsizdir.",
      ],
    ],
    (g, t) => {
      const x = 241,
        y = 86,
        s = 101;
      lattice(g, x, y, 2, 3, s);
      for (let i = 0; i < 3; i++)
        card(
          g,
          x + 5 + i * s,
          y + 6,
          s - 10,
          s - 12,
          t > 0.76 && i === 2 ? (g.choice ? "İşaretli" : "Açık") : "ABC"[i],
          i === 2 && t > 0.76 ? (g.choice ? amber : mint) : blue,
        );
      for (let i = 0; i < 3; i++) {
        if (i < 2) caption(g, x + (i + 0.5) * s, y + 1.63 * s, g.choice && i === 1 ? "2" : "1", amber, 35);
        else caption(g, x + (i + 0.5) * s, y + 1.59 * s, "açık", faint, 17);
      }
      const a = x + s * 0.5,
        b = x + s * 1.5;
      for (const [start, count, color, delay] of [[a, 2, amber, 0], [b, 3, mint, 0.32]]) {
        for (let i = 0; i < count; i++) {
          const progress = phase(t - delay - 0.08 * i, 0, 0.24);
          const end = x + (i + 0.5) * s;
          const dx = lerp(start, end, progress);
          const dy = y + lerp(1.36, 0.87, progress) * s;
          g.line(start, y + 1.36 * s, dx, dy, color, 3);
          if (progress) dot(g, dx, dy, 5, color);
        }
      }
      const common = phase(t, 0.68, 0.96);
      if (common) {
        g.line(x, y-9, x + 2*s*common, y-9, mint, 4);
        g.line(x, y-17, x + 2*s*common, y-17, amber, 4);
      }
      caption(
        g,
        400,
        350,
        t > 0.76 ? "C = (A + B + C) − (A + B) = " + (g.choice ? 1 : 0) : "A + B = 1",
        paper,
        22,
      );
    },
    {
      label: "İkinci ipucundaki işaret sayısı",
      options: ["Bir işaret", "İki işaret"],
      results: [
        "A ile B’de toplam bir işaret, A, B, C’de de bir işaret varsa C boştur.",
        "A ile B’nin toplamı birken A, B, C’nin toplamı iki olursa fark tam birdir. C mutlaka işaretlidir.",
      ],
      captions: [
        [],
        [
          null,
          "Sol ipucu A + B = 1, orta ipucu A + B + C = 2 diyor.",
          "İki eşitlik çıkarılınca C = 1 kalır. A ile B’nin hangisinde işaret bulunduğu hâlâ bilinmiyor.",
        ],
      ],
    },
  );
  // Hamle şeridi ve diskler aynı özyinelemeli çözümü izler.
  function moveTower(n, from=0, to=2) {
    if (!n) return [];
    const spare=3-from-to;
    return [...moveTower(n-1,from,spare),[n,from,to],...moveTower(n-1,spare,to)];
  }
  const towers=[moveTower(3),moveTower(2)];
  add(
    "hanoi-kuleleri",
    "Kulenin tam ortasındaki hamle",
    "En geniş diski izle. Sol çubuktan sağa tek hamlede geçebilir. Öyleyse neden hemen yola çıkamıyor?",
    [
      ["Orta çubuğu hazırla", "Küçük diskler hem en büyük diskin üstünden hem gideceği yerden çekilmeli. Alttaki çizelgede her dikdörtgen tek bir hamle."],
      ["Bir hamleyi ayır", "En geniş disk havadayken durdur. Diğer diskler hangi çubukta? Alt sıradaki uzun çizginin solunda ve sağında kaçar hamle kaldı?"],
      ["Küçük kuleyi taşı", "Şimdi orta çubuktaki kuleyi sağa al. Çizelgenin iki yarısında disk boyları aynı sırayla geliyor. Başlangıç ve hedef çubukları da aynı mı?"],
    ],
    (g,t) => {
      const count=g.choice?2:3, moves=towers[g.choice], mid=(moves.length-1)/2;
      const k=Math.min(moves.length-1,Math.floor(t*moves.length)), u=t*moves.length-k;
      const stacks=[Array.from({length:count},(_,i)=>count-i),[],[]];
      for(let j=0;j<k;j++){
        const [,a,b]=moves[j];
        stacks[b].push(stacks[a].pop());
      }
      const [disk,from,to]=moves[k];
      stacks[from].pop();
      const px=[154,400,646], tint=[null,mint,blue,amber];
      const level=h=>223-31*h, high=84, lift=level(stacks[from].length), lower=level(stacks[to].length);
      const x=lerp(px[from],px[to],smooth(phase(u,.25,.75)));
      const y=lerp(lift,high,smooth(phase(u,0,.25)))+(lower-high)*smooth(phase(u,.75,1));
      const ellipse=(cx,cy,r,h,c)=>{
        const ctx=g.ctx;
        ctx.beginPath();ctx.ellipse(cx,cy,r,h,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();
      };
      function drawDisk(n,X,Y) {
        const r=37+20*n, color=tint[n];
        ellipse(X,Y+11,r,9,color);
        g.rect(X-r,Y-7,2*r,18,color);
        g.rect(X-r,Y-7,2*r,16,"#0b1b2985");
        ellipse(X,Y-7,r,9,color);
        ellipse(X,Y-7,12,4,ink);
        for(let z=0;z<n;z++)dot(g,X+10*(z-(n-1)/2),Y+4,2.6,paper);
      }
      g.rect(0,0,800,400,"#0b1b2a");
      caption(g,400,36,(k+1)+". hamle   ·   "+["Sol","Orta","Sağ"][from]+" → "+["Sol","Orta","Sağ"][to],tint[disk],25);
      for(let j=0;j<3;j++){
        const X=px[j];
        ellipse(X,242,106,12,"#416073");
        ellipse(X,238,106,12,"#243f52");
        g.line(X,118,X,236,edge,10);
        dot(g,X,119,5,faint);
        stacks[j].forEach((n,h)=>drawDisk(n,X,level(h)));
      }
      drawDisk(disk,x,y);
      const spacing=84, first=400-mid*spacing;
      for(let i=0;i<moves.length;i++){
        const [n]=moves[i], w=12+n*18, center=first+i*spacing;
        if(i===mid) rect(g,center-39,270,78,56,null,amber);
        rect(g,center-w/2,311-n*10,w,n*10,i<k||t===1?tint[n]:board,tint[n]);
      }
      dot(g,first+spacing*(k+u-.5),331,5,paper);
      caption(g,400,375,mid+" hamle   +   1   +   "+mid+" hamle   =   "+moves.length,paper,24);
    },
    {
      label:"Başlangıçtaki disk sayısı", options:["3 disk","2 disk"],
      results:[
        "Ortada toplanan iki küçük disk üç hamle bekletti. En büyüğü dördüncü hamlede geçti. Küçük kuleyi üstüne almak da üç hamle sürdü. Toplam yedi.",
        "Küçük disk ortaya geçince iki çubuk arasında engel kalmadı. Büyük disk ikinci hamlede sağa geçti. Son hamlede küçük diski üzerine koydun.",
      ],
    },
  );
  // Gerçek güncelleme önce hıza 0,75 ekler, ardından konumu değiştirir.
  // X hızı bu kısa karşılaştırmada sabit tutulur. Eğri örnekleri doğrularla bağlanır.
  const jumpHeight = n => .375*n*(35-n);
  add(
    "uzay-kosucusu",
    "Tepeye iki kez mi vardın?",
    "Aynı sıçrayışı iki yatay hızda izle. Her nokta bir hesap adımı. Yan yana duran en yüksek iki noktanın arasındaki düşey farkı bul.",
    [
      ["Beşer adım say", "Büyük halkaların arası beş adım. Yatay hız yarıya indiğinde halkaların yüksekliği değişiyor mu? Sağdaki çubuklar son adımlardaki yükselişi gösteriyor."],
      ["17 ile 18’i karşılaştır", "On sekizinci adımda düşey hız sıfır. O adımda gemi yatayda ilerliyor. Yüksekliği on yedinci adımla karşılaştır."],
      ["İnişi eşleştir", "Kalktığın yüksekliğe dönene kadar geçen adımları say. Soluk iz öteki hızın yolu. Aynı anda yere inen iki geminin yatayda aldığı yolları karşılaştır."],
    ],
    (g,t) => {
      const speed=g.choice?5:10, n=Math.min(35,Math.floor(35*t+1e-9)), part=35*t-n;
      const h=jumpHeight(n), scale=1.32;
      const Y=v=>276-scale*v, X=(i,v)=>48+i*v*scale;
      const x=X(35*t,speed), y=Y(lerp(h,jumpHeight(n+1),part));
      const f=value=>String(value).replace(".",",");
      g.rect(0,0,800,400,"#0a192b");
      for(let i=0;i<66;i++) dot(g,28+(i*257)%503,57+(i*113)%207,i%4===0?1.5:.7,"#44617b");
      caption(g,286,36,"Yatay hız   ·   "+speed+" piksel/adım",paper,23);
      g.line(29,277,533,277,edge,3);
      for(let j=0;j<3;j++) {
        g.line(X(17+j,speed),Y(jumpHeight(17+j)),X(17+j,speed),277,"#355568",1);
      }
      g.line(32,Y(114.75),530,Y(114.75),"#665641",1);
      caption(g,280,98,"Tepe   114,75",amber,22);
      for(let i=0;i<=35;i++){
        const other=X(i,15-speed), yy=Y(jumpHeight(i));
        dot(g,other,yy,2.6,"#516379");
        if(i<=n) {
          dot(g,X(i,speed),yy,2.7,mint);
          if(i%5===0) dot(g,X(i,speed),yy,6,null,mint);
        }
      }
      const trail=Array.from({length:n+1},(_,i)=>[X(i,speed),Y(jumpHeight(i))]);
      g.path([...trail,[x,y]],mint,2.5);
      g.line(x,277,x,y,"#ffc86888",1.5);
      // Küçük araç yola teğet ilerler. Sağ panel yalnız tamamlanmış adımı okur.
      g.ctx.save();
      g.ctx.translate(x,y);
      g.ctx.rotate(Math.atan2(.75*(Math.min(n+1,35)-18),speed));
      polygon(g,[[-10,-5],[-25,0],[-10,5]],coral,coral);
      polygon(g,[[17,0],[-14,-11],[-8,0],[-14,11]],paper,blue,1.4);
      dot(g,2,0,4,ink,mint);
      g.ctx.restore();
      g.line(547,43,547,344,edge,1.5);
      caption(g,669,46,"Yükseklik",faint,22);
      caption(g,669,91,f(h)+" px",paper,29);
      caption(g,669,141,"Son beş adım",faint,21);
      g.line(568,226,772,226,edge,2);
      for(let j=0;j<5;j++){
        const i=n-4+j;
        if(i<1)continue;
        const up=13.5-.75*i, color=up<0?coral:up?mint:amber;
        const xx=588+40*j;
        if(up)g.rect(xx-10,Math.min(226,226-5*up),20,5*Math.abs(up),color);
        else dot(g,xx,226,6,color);
      }
      const delta=n===0?null:13.5-.75*n;
      caption(g,669,329,n?"Son fark   "+(delta>0?"+":"")+f(delta):"Kalkış",delta===0?amber:paper,21);
      caption(g,275,329,"Yatay yol   "+n*speed+" piksel",mint,23);
      caption(g,400,378,n+". adım   /   35",paper,23);
    },
    {
      label:"Yatay çıkış hızı",options:["Tam hız","Yarım hız"],
      results:[
        "Adım başına 10 piksel ilerleyince 35 adımda 350 piksel gittin. En yüksek iki kayıt 17 ve 18. adımlarda. Her ikisi de 114,75 piksel.",
        "Adım başına 5 piksel ilerleyince yol 175 piksele indi. Yine 17 ve 18. adımlarda aynı yüksekliğe ulaştın. İniş yine 35. adımda.",
      ],
    },
  );
  add(
    "isik-sondurme",
    "İki hamlenin kesiştiği lamba",
    "Her basış, seçtiğin lamba ile onun dört yan komşusunu değiştiriyor. İkinci basışın hangi lambalara tekrar ulaşacağını artı biçimindeki izden takip et.",
    [
      [
        "Başlangıçta ışıkları söndür",
        "Bütün lambalar sönük. A’ya basınca önce artı biçimindeki alanı belirle. Bu alandaki beş lambanın tümü yanacak.",
      ],
      [
        "İkinci hamleyi yap",
        "B’nin etkilediği beş lamba arasında daha önce yananları bul. İkinci basışta bunlar sönerken üç yeni lamba yanacak.",
      ],
      [
        "Ortak parçayı çıkar",
        "İki ortak lambayı her iki hamleden de çıkar. İlk hamleden üç, ikinciden üç lamba kalır. Böylece altı lamba yanar.",
      ],
    ],
    (g, t) => {
      const x = 85, y = 39, s = 60;
      const second = g.choice ? 2 : 3;
      const a = smooth(phase(t, 0.18, 0.38));
      const b = smooth(phase(t, 0.69, 0.91));
      lattice(g, x, y, 5, 5, s);
      for (const [col, start, color] of [[2,0,mint],[second,0.47,amber]]) {
        if (t < start) continue;
        const cx = x + (col + 0.5)*s, cy = y + 2.5*s;
        const q = phase(t, start, start + 0.24);
        for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
          signal(g, [[cx,cy],[cx+dx*s,cy+dy*s]], q, color);
        }
      }
      for (let j = 0; j < 5; j++) {
        for (let i = 0; i < 5; i++) {
          const first = Math.abs(j-2)+Math.abs(i-2) <= 1;
          const next = Math.abs(j-2)+Math.abs(i-second) <= 1;
          const xx = x + (i + 0.5)*s, yy = y + (j + 0.5)*s;
          const light = first ? a * (next ? 1-b : 1) : next ? b : 0;
          const twice = first && next && b > 0;
          const color = first ? mint : amber;
          dot(g, xx, yy, 15, ink, twice ? coral : edge);
          if (light > 0) dot(g, xx, yy, 21*light, color);
          if (twice) dot(g, xx, yy, 26 - 9*b, null, coral);
          if (j === 2 && (i === 2 || (!g.choice && i === 3)))
            caption(g, xx, yy + 6, i === 2 ? "A" : "B", light > 0.7 ? ink : paper, 17);
        }
      }
      const cx = 585;
      caption(g, cx, 75, t < 0.47 ? "İlk basış" : "İkinci basış", paper, 23);
      const col = t < 0.47 ? 2 : second;
      const index = phase(t, 0.47, 0.69);
      const px = x + (2.5 + (col - 2) * index)*s;
      dot(g, px, y+2.5*s, 27, null, t < 0.47 ? mint : amber);
      for (let i=0; i<5; i++) {
        const X = cx-100+50*i;
        const common = g.choice || i<2;
        const k = phase(t, 0.50 + 0.05*i, 0.71 + 0.05*i);
        if (a) dot(g, X, 146, 14*a, mint);
        if (k) dot(g, X, lerp(241, common ? 146 : 214, k), 13*k, amber);
        if (k === 1 && common) {
          dot(g, X, 146, 16, ink, coral);
          g.line(X-7,139,X+7,153,coral,3);
          g.line(X-7,153,X+7,139,coral,3);
        }
      }
      caption(g, cx, 291, b === 1 ? (g.choice ? "5 ortak  ·  0 yanık" : "2 ortak  ·  6 yanık")
        : t < 0.47 ? "A’nın etkisi" : "İki kez değişen söner", paper, 20);
      caption(g, 400, 378, "Turkuaz  ·  ilk basış       Sarı  ·  ikinci basış", faint, 18);
    },
    {
      label: "İkinci basışın yeri",
      options: ["Yan düğme", "Aynı düğme"],
      results: [
        "İki komşu düğmenin beşer hücrelik etkisi iki yerde örtüşür. Altı lamba açık kalır.",
        "Aynı düğmeye iki kez basınca ilk beş lambanın hepsi yeniden söner. Tahta başlangıç durumuna döner.",
      ],
      captions: [
        [],
        [
          null,
          "Aynı düğmeye yeniden bas. Her iki basışta da aynı beş lamba durum değiştirir.",
          "İki artı tam olarak üst üste gelir. Beş lambanın her birine iki kez dokunduğundan hepsi söner.",
        ],
      ],
    },
  );
  window.AcelyaScenes.register(scenes);
})();
