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
  add(
    "breakout",
    "Temas edilen yüz yönü belirler",
    "Tuğlanın üst yüzünde ve yan yüzünde gerçekleşen temasları ayrı ayrı göster. Topun yalnız yüzeye dik hız bileşeni tersine döner.",
    [
      [
        "Temas yüzünü seç",
        "Bir dikdörtgen tuğlanın üst kenarına veya sol kenarına yaklaş. İki örnekte de top köşelerden uzakta tek bir yüze değer.",
      ],
      [
        "Normali gör",
        "Altın ok temas yüzüne diktir. Hareketi yüz boyunca ve yüzeye dik olmak üzere iki bileşene ayır.",
      ],
      [
        "Yansımayı izle",
        "Üst kenarda düşey hız, sol kenarda yatay hız tersine döner. İdeal sekmede hızın büyüklüğü korunur.",
      ],
    ],
    (g, t) => {
      const side = g.choice === 1,
        pts = side
          ? [
              [167, 159],
              [384, 199],
              [167, 239],
            ]
          : [
              [214, 76],
              [395, 186],
              [576, 76],
            ],
        hit = pts[1];
      rect(g, side ? 392 : 320, side ? 156 : 194, 154, 70, board, blue);
      signal(g, pts, t, mint);
      arrow(g, ...hit, hit[0] - (side ? 66 : 0), hit[1] - (side ? 0 : 66), amber);
      dot(g, ...point(pts, t), 9, paper);
      caption(
        g,
        400,
        335,
        side ? "Sol yüz · yatay hız yön değiştirir" : "Üst yüz · düşey hız yön değiştirir",
        faint,
        21,
      );
    },
    {
      label: "Temas yüzü",
      options: ["Üst yüz", "Sol yüz"],
      results: [
        "Top üst yüze değince düşey hız bileşeni tersine döner. Yatay hareket aynı yönde sürer.",
        "Top sol yüze değince yatay hız bileşeni tersine döner. Düşey hareket aynı yönde sürer.",
      ],
    },
  );
  add(
    "oyun-2048",
    "Bir satırın birleşme muhasebesi",
    "Dört komşu taşı sola sür. Eş taşlar çiftler hâlinde birleşir ve bir hamlede yeni oluşan taş ikinci kez birleşemez.",
    [
      [
        "Başlangıç satırını oku",
        "Başlangıç satırı 2, 2, 2, 2. Bu sahnede yeni rastgele taş eklenmeden yalnız kaydırma kuralı uygulanır.",
      ],
      [
        "Komşuları eşleştir",
        "En soldaki iki taş ilk çifti, sağdaki iki taş ikinci çifti oluşturur. İki çiftin sonuçları aynı hamlede birbirini yutmaz.",
      ],
      [
        "Toplamı koru",
        "Son satır 4, 4, boş, boş olur. Taşların değer toplamı 8 kalırken birleşmeler bu hamlede skora toplam 8 puan ekler.",
      ],
    ],
    (g, t) => {
      const values = g.choice ? [2, 2, 4, 8] : [2, 2, 2, 2],
        x = 151,
        s = 124,
        first = smooth(phase(t, 0.03, 0.47)),
        next = smooth(phase(t, 0.49, 0.91));
      for (let i = 0; i < 4; i++) rect(g, x + i * s, 134, 111, 111, ink, edge);
      for (let i = 0; i < 4; i++) {
        const donor = i === 1 || (!g.choice && i === 3);
        if (donor && first === 1) continue;
        const merged = first === 1 && (i === 0 || (!g.choice && i === 2));
        const k = donor ? i - first : i,
          xx = x + (k - (i >= 2 ? next : 0)) * s + 5;
        card(g, xx, 139, 101, 101, merged ? values[i] * 2 : values[i], i < 2 ? mint : amber);
      }
      caption(g, 400, 80, "Taş değerlerinin toplamı " + (g.choice ? 16 : 8), faint, 20);
      caption(g, 400, 332, "Hamle skoru " + (first === 1 ? (g.choice ? 4 : 8) : 0), mint, 23);
    },
    {
      label: "Başlangıç satırı",
      options: ["2 · 2 · 2 · 2", "2 · 2 · 4 · 8"],
      results: [
        "İki ayrı çift birleşir. Son satır 4, 4, boş, boş ve hamle skoru 8 olur.",
        "Yalnız ilk iki taş birleşir. Yeni 4 aynı hamlede yanındaki 4 ile birleşemez. Son satır 4, 4, 8, boş ve skor 4’tür.",
      ],
      captions: [
        [],
        [
          "Başlangıç satırında iki ikili, bir dörtlü ve bir sekizli vardır.",
          "İlk iki taş 4’e dönüşür, sağdaki iki taş boşalan yeri doldurur.",
          "Taşların toplamı 16’dır. Yalnız bir çift birleştiği için hamle skoru 4’tür.",
        ],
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
    "Dört kareyi bir boşluğa çevir",
    "L biçimli dört kareyi çeyrek tur döndür. Dönüşten sonra alttaki oyukla parçanın tabanını karşılaştır.",
    [
      [
        "Gövdeyi tanı",
        "Parçada birbirine kenardan bağlı dört kare var. Hedefte alttaki sırada yalnız iki bitişik hücre boş.",
      ],
      [
        "Çeyrek tur döndür",
        "Parçayı işaretli merkezi etrafında döndür. Dört karenin kenar komşulukları dönüşte korunur.",
      ],
      [
        "Oyuğa indir",
        "Son konumda alttaki iki hücre dolunca yatay sıra tamamlanır. Yanındaki sütunda kalan iki kare bir sonraki duruma aktarılır.",
      ],
    ],
    (g, t) => {
      const x = 218,
        y = 44,
        s = 37,
        drop = smooth(phase(t, 0.55, 0.94)),
        u = smooth(phase(t, 0.13, 0.47)),
        ang = ((-1 + u) * Math.PI) / 2,
        cx = x + 4.5 * s,
        cy = y + (3.5 + 2 * drop) * s,
        cleared = !g.choice && t > 0.97;
      lattice(g, x, y, 7, 10, s);
      const offsets = [
        [0, -1],
        [0, 0],
        [0, 1],
        [1, 1],
      ];
      for (let k = 0; k < 10; k++)
        if (k !== 4 && k !== 5 && !(g.choice && k === 6) && !cleared)
          rect(g, x + k * s + 2, y + 6 * s + 2, s - 4, s - 4, board, blue);
      g.ctx.save();
      g.ctx.translate(cx, cy);
      g.ctx.rotate(ang);
      for (const [dx, dy] of offsets) {
        if (cleared && dy === 1) continue;
        rect(g, (dx - 0.5) * s + 2, (dy - 0.5 + (cleared ? 1 : 0)) * s + 2, s - 4, s - 4, amber, paper);
      }
      g.ctx.restore();
      caption(
        g,
        400,
        376,
        cleared
          ? "Tamamlanan satır kaldırıldı"
          : g.choice && t > 0.97
            ? "Bir boşluk kaldı"
            : "Dönüş, ardından düşüş",
        faint,
        20,
      );
    },
    {
      label: "Alt sıradaki açık hücreler",
      options: ["İki boşluk", "Üç boşluk"],
      results: [
        "L parçasının tabanı iki açıklığı kapatır. On hücre dolunca alt sıra silinir.",
        "L parçası iki hücreyi kapatır, üçüncü açıklık kalır. Satır silinmez ve dört kare tahtada durur.",
      ],
      captions: [[], [null, null, "Üç hücrelik açıklığın ikisi kapanır. Sırada bir boş hücre hâlâ görünür."]],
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
  add(
    "hanoi-kuleleri",
    "Kuleyi en az kaç hamlede taşırsın?",
    "En büyük diski sağ direğe götürmek için üstündeki diskleri önce ortadaki direğe taşı. Her hamlede tek bir disk taşınır.",
    [
      [
        "Büyük diske yer aç",
        "Küçüğü hedefe, ortancayı geçici direğe, küçüğü onun üstüne taşı. Büyük disk artık serbesttir.",
      ],
      [
        "Büyüğü hedefe geçir",
        "Dördüncü hamlede en büyük disk tek başına hedef direğine gider. Daha büyük bir diskin küçük üzerine konmasına hiçbir adımda izin verilmez.",
      ],
      [
        "Üst kuleyi tamamla",
        "Aynı iki disk hareketi bu kez geçici direkten hedefe yapılır. Toplam 3 + 1 + 3 = 7 hamle gerekir.",
      ],
    ],
    (g, t) => {
      const moves = g.choice
          ? [
              [0, 1],
              [0, 2],
              [1, 2],
            ]
          : [
              [0, 2],
              [0, 1],
              [2, 1],
              [0, 2],
              [1, 0],
              [1, 2],
              [0, 2],
            ],
        k = Math.min(moves.length - 1, Math.floor(t * moves.length)),
        u = t * moves.length - k,
        pegs = [g.choice ? [2, 1] : [3, 2, 1], [], []],
        px = [180, 399, 619],
        col = [null, amber, mint, blue],
        draw = (n, x, y) => card(g, x - 20 - n * 13, y, 40 + 26 * n, 19, null, col[n]);
      for (let i = 0; i < k; i++) {
        const [f, d] = moves[i];
        pegs[d].push(pegs[f].pop());
      }
      const [f, d] = moves[k],
        n = pegs[f].pop();
      px.forEach((x, j) => {
        g.line(x, 122, x, 279, edge, 7);
        g.line(x - 83, 279, x + 83, 279, faint, 4);
        pegs[j].forEach((v, i) => draw(v, x, 257 - i * 20));
      });
      const from = 257 - pegs[f].length * 20,
        to = 257 - pegs[d].length * 20,
        pts = [
          [px[f], from],
          [px[f], 102],
          [px[d], 102],
          [px[d], to],
        ];
      draw(n, ...point(pts, u));
      caption(g, 400, 345, k + 1 + ". hamle", paper, 23);
    },
    {
      label: "Başlangıçtaki disk sayısı",
      options: ["3 disk", "2 disk"],
      results: [
        "Üç disk en az yedi hamlede taşınır. En büyük diske yol açmak üç hamle alır.",
        "İki disk üç hamlede taşınır. Küçüğü önce ortadaki direğe, büyüğü sağa, sonra küçüğü büyüğün üstüne koy.",
      ],
      captions: [
        [],
        [
          "Küçük diski sol direkten orta direğe taşı. Büyük diskin üstü açılır.",
          "Büyük diski doğrudan sağ direğe geçir.",
          "Küçük diski orta direkten sağa taşı. İki disk üç hamlede hedefe ulaştı.",
        ],
      ],
    },
  );
  add(
    "uzay-kosucusu",
    "Zıplamanın tepesi neden yavaş görünür?",
    "Bir koşucunun sıçrayışını eş zaman aralıklarında işaretle. Yatay aralıklar sabit kalırken düşey aralıklar değişir.",
    [
      [
        "Yere basarken ayrıl",
        "Örnek zıplayış yatayda sabit hızla başlar. Düşey ilk hız yukarı, yerçekimi ivmesi aşağı yönlüdür.",
      ],
      [
        "Tepeye yaklaş",
        "Eş süreli durakların arasındaki düşey mesafe küçülür. Tepede düşey hız sıfırdır ve ivme sürer.",
      ],
      [
        "Yere dön",
        "Kalkış ve iniş yüksekliği bu örnekte eşittir. İniş sırasındaki düşey aralıklar giderek büyür.",
      ],
    ],
    (g, t) => {
      const X = (u) => 97 + (g.choice ? 302 : 604) * u,
        Y = (u) => 270 - 163 * 4 * u * (1 - u);
      g.line(65, 289, 738, 289, edge, 4);
      for (let i = 0; i < 21; i++) g.line(72 + i * 32, 290, 64 + i * 32, 300, edge, 1);
      for (let i = 0; i <= 10; i++) if (i / 10 <= t) halo(g, X(i / 10), Y(i / 10), 5, blue);
      const xx = X(t),
        yy = Y(t);
      card(g, xx - 11, yy - 12, 22, 22, null, mint);
      dot(g, xx + 5, yy - 5, 2, paper);
      if (Math.abs(t - 0.5) > 0.04) arrow(g, xx + 19, yy, xx + 19, yy + 62 * (2 * t - 1), amber, 6);
      caption(g, 400, 351, "Eş zaman aralıklarındaki konum izleri", faint, 20);
    },
    {
      label: "Yatay çıkış hızı",
      options: ["Tam hız", "Yarım hız"],
      results: [
        "Eş süreli noktalar yatayda eşit aralıklarla sıralanır. Koşucu tam yatay mesafeyi alır.",
        "Düşey ilk hız ve yerçekimi aynı kalır. Koşucu aynı yüksekliğe çıkıp aynı sürede inerken yatayda yarı mesafe gider.",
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
