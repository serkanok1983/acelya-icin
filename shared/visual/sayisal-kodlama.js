// Bit, örnek, ışık ve pikselin fiziksel yerleşimleri.
(() => {
  const { C, part, ease, L, F, ink, dash, arrow, tile, node, token, pathFn, note, axis, define } =
    window.AcelyaSayisal;
  const book = {},
    cols = [C.ice, C.sun, C.sky, C.red];
  define(
    book,
    "unicode-yazibirimi",
    "Ekranda tek işaret, bellekte kaç parça?",
    "Büyütecin altındaki karakteri önce yazı olarak gör, sonra onu oluşturan Unicode kod noktalarını ve UTF-16 birimlerini ayır.",
    [
      [
        "İşareti gör",
        "Bir okur iki örneğin her birini tek bir yazıbirim kümesi olarak algılar. Alttaki şerit aynı kümenin bellekteki karşılığıdır.",
      ],
      [
        "Birleşimi çöz",
        "Aksanlı e, harfle onu izleyen birleştirici aksandan oluşur. Kadın ile bilgisayar simgelerini ZWJ adlı görünmez bir karakter bağlar.",
      ],
      [
        "Birimleri say",
        "Temel çokdilli düzlemin dışındaki bir kod noktası UTF-16’da iki birim tutar. Küme, kod noktası ve kod birimi sayılarını ayrı ayrı oku.",
      ],
    ],
    (g, t) => {
      const emoji = g.choice === 1,
        pieces = emoji ? ["👩", "ZWJ", "💻"] : ["e", "◌́"],
        codes = emoji ? ["1F469", "200D", "1F4BB"] : ["0065", "0301"],
        units = emoji ? [2, 1, 2] : [1, 1],
        whole = emoji ? "👩‍💻" : "é";
      ink(g, 400, 83, whole, 57);
      pieces.forEach((v, i) => {
        const dest = 400 + (i - (pieces.length - 1) / 2) * 207,
          k = part(t, 0.05, 0.55),
          x = L(400, dest, k);
        g.line(400, 95, x, 151, C.grid, 2);
        const w = 128 * k;
        tile(g, x - w / 2, 151, w, 58, w > 72 ? v : "");
        if (k > 0.67) ink(g, x, 239, "U+" + codes[i], 21, cols[i]);
        for (let j = 0; j < units[i]; j++) {
          const xx = x + (j - (units[i] - 1) / 2) * 67;
          const a = part(t, 0.46, 0.9);
          g.line(x, 248, L(x, xx, a), 248 + 33 * a, C.grid, 2);
          if (a > 0) tile(g, xx - 28, 280, 56, 30, "16 bit", cols[i], C.night);
        }
      });
      note(
        g,
        "1 yazıbirim kümesi",
        pieces.length + " kod noktası · " + units.reduce((a, b) => a + b) + " birim",
      );
    },
    {
      label: "Yazıbirim",
      options: ["e + aksan", "Kadın yazılımcı"],
      results: [
        "e ve birleştirici aksan birlikte tek bir yazıbirim kümesi oluşturur. İki kod noktasının her biri UTF-16’da birer birim kaplar.",
        "Kadın ve bilgisayar simgeleri görünmez bir bağlayıcıyla birleşir. Tek yazıbirim kümesinde üç kod noktası ve beş UTF-16 birimi sayılır.",
      ],
    },
  );
  define(
    book,
    "base64-bloklari",
    "Bir harfin sekiz biti ikiye ayrılırsa",
    "M’nin son iki bitini izlemek için rengini aklında tut. Yanına a ve n geldiğinde bu iki bitin yanına neler yerleşir?",
    [
      ["Sekizliyi aç", "Üstteki her harfin sekiz kutusu var. M’nin son iki kutusunu bul. İlk altı bit aşağıda yan yana kalıyor."],
      ["İkinci grubu izle", "İkinci altılının ilk iki biti M’den geliyor. Dört boş yeri başka bir baytın bitleri mi, grubu tamamlayan sıfırlar mı dolduracak?"],
      ["Dört yeri oku", "Her dolu altılı bir sayı verir. Bu sayının alfabedeki karşılığı aşağıda belirir. Dörtlüde hiç veri almayan yerleri hangi işaret kapatıyor?"],
    ],
    (g, t) => {
      const word = g.choice ? "M" : "Man";
      const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      const bits = [...word].map(ch => ch.charCodeAt(0).toString(2).padStart(8, "0")).join("");
      const count = Math.ceil(bits.length / 6);
      const source = i => 86 + 26 * i + 15 * Math.floor(i / 8);
      const target = i => 61 + 26 * i + 26 * Math.floor(i / 6);
      g.rect(0, 0, 800, 400, C.night);
      for (let j = 0; j < 3; j++) {
        const x = source(8 * j) + 91, col = word[j] ? cols[j] : C.grid;
        ink(g, x, 38, word[j] ? word[j] + "   ·   8 bit" : "Bayt yok", 23, word[j] ? col : C.dim);
        g.line(x - 103, 51, x + 103, 51, col, 3);
        for (let k = j * 8; k < j * 8 + 8; k++) {
          const a = source(k);
          g.rect(a - 11, 63, 22, 33, bits[k] ? col : C.tile);
          if (bits[k]) ink(g, a, 87, bits[k], 22, C.night);
        }
      }
      for (let j = 0; j < 4; j++) {
        const x = target(6 * j) + 65;
        const filled = j < count;
        const group = bits.slice(6 * j, 6 * j + 6).padEnd(6, "0");
        const value = parseInt(group, 2);
        const arrival = j * 0.07 + 0.43, flip = part(t, 0.66 + j * 0.08, 0.76 + j * 0.08);
        g.rect(x - 82, 192, 164, 51, "#142d3a", filled && t >= arrival ? C.dim : C.grid, 2);
        if (!filled) {
          ink(g, x, 225, "Veri yok", 20, C.dim);
        } else {
          for (let k = j * 6; k < j * 6 + 6; k++) {
            const pad = k >= bits.length, col = pad ? C.red : cols[Math.floor(k / 8)];
            const u = ease(part(t, 0.045 + j * 0.07, arrival));
            const a = pad ? target(k) : source(k), b = target(k);
            const y = L(pad ? 155 : 118, 217, u);
            if (pad && u < 0.2) continue;
            const xx = L(a, b, u);
            if (!pad) g.line(a, 99, xx, y - 17, col + "65", 2);
            g.rect(xx - 11, y - 16, 22, 32, pad ? C.night : col, col, 1.5);
            ink(g, xx, y + 8, bits[k] || "0", 22, pad ? C.red : C.night);
          }
          if (t >= arrival) ink(g, x, 271, String(value), 23, C.white);
        }
        if (flip > 0) {
          const h = 53 * ease(flip);
          const col = filled ? C.ice : C.red;
          g.rect(x - 36, 307 - h / 2, 72, h, col);
          if (h > 35) ink(g, x, 317, filled ? alphabet[value] : "=", 32, C.night);
        }
      }
      if (g.choice && t > 0.51) ink(g, 282, 155, "4 ek sıfır", 21, C.red);
      note(g, bits.length + " veri biti", t < 0.76 ? "Her grup 6 bit" : count + " simge  +  " + (4 - count) + " dolgu");
    },
    {
      label: "Giriş",
      options: ["Man", "M"],
      results: [
        "M’nin son iki biti a’nın ilk dört bitine katılıyor. İkinci altılı 010110, yani 22. Karşılığı W. Dört grup doldu ve TWFu çıktı.",
        "M’nin son iki biti 01. Sağlarına dört sıfır ekleyince 010000, yani 16 elde ediliyor. Karşılığı Q. İki boş yerle birlikte sonuç TQ== oluyor.",
      ],
    },
  );
  define(
    book,
    "genlik-nicemleme",
    "Ölçer hangi gerilimi kaydeder?",
    "Ölçülen değerleri sarı halkalarda tut. Turkuaz noktalar en yakın kayıt düzeyine yerleştikçe sağdaki cetvelde her birinin hatasını karşılaştır.",
    [
      [
        "Dört anı seç",
        "Dört gerilim örneğini sırayla oku. Her sarı halka iki kayıt düzeyinin arasında duruyor. Noktalar hangisine daha yakın?",
      ],
      [
        "Kaydedileni bul",
        "Turkuaz nokta en yakın çizgiye gidiyor. Sağdaki cetvelde kaydedilen değerden ölçümü çıkar. Sağa uzayan iz fazla, sola uzayan iz eksik kaydı gösterir.",
      ],
      [
        "İki adımı karşılaştır",
        "İlk ölçüm 0,13 volt. 0,25 ve 0,125 voltluk iki adımda hangi değerler kaydedildi? Dört ölçümün de kendi koşulunda neden aynı yönde kaydığını incele.",
      ],
    ],
    (g, t) => {
      const step = g.choice ? 1 / 8 : 1 / 4,
        Y = v => 286 - 216 * v,
        samples = [0.13, 0.38, 0.63, 0.88];
      for (let i = 0; i <= 1 / step; i++) {
        const y = Y(i * step);
        g.line(94, y, 470, y, C.grid, 1.5);
        ink(g, 80, y + 6, F(i * step, 3), 17, C.dim, "right");
      }
      ink(g, 282, 38, "Ölçüm ve kayıt  (V)", 21);
      ink(g, 628, 38, "Kayıt − ölçüm  (V)", 21);
      const pts = [];
      samples.forEach((d, i) => {
        const x = 130 + i * 100, q = Math.round(d / step) * step;
        const k = part(t, 0.21 * i, 0.31 + 0.21 * i);
        const y = Y(L(d, q, ease(k)));
        pts.push([x, y]);
        g.circle(x, Y(d), 10, null, C.sun, 3);
        g.line(x, Y(d), x, y, C.red, 4);
        if (k > 0) token(g, x, y, C.ice, 6);
        ink(g, x, 321, F(d), 19, C.sun);
        const row = 94 + 65 * i;
        g.line(524, row, 732, row, C.grid, 2);
        g.line(628, row - 8, 628, row + 8, C.dim, 2);
        if (k === 0) return;
        const trace = part(k, 0, 0.65);
        const xx = L(x, 520, trace), yy = L(y, row, trace);
        if (k < 1) {
          dash(g, x, y, xx, yy, C.ice);
          token(g, xx, yy, C.ice, 5);
        }
        const end = 628 + 820 * (q - d) * part(k, 0.65, 1);
        if (trace === 1) {
          g.line(628, row, end, row, C.red, 5);
          token(g, end, row, C.red, 5);
        }
        if (k === 1)
          ink(g, 628, row - 15, F(q, 3) + " − " + F(d) + " = " + (q < d ? "−" : "+") + F(Math.abs(q - d), 3), 18);
      });
      g.path(pts, C.ice, 1.7);
      note(g, "Adım  " + F(step, 3) + " V", t < 0.94 ? "Hata hangi yönde?" : "Mutlak hata  " +
        F(Math.abs(pts[0][1] - Y(samples[0])) / 216, 3) + " V");
    },
    {
      label: "Izgara adımı",
      options: ["1/4 V", "1/8 V"],
      results: [
        "Dört ölçüm sırasıyla 0,25, 0,50, 0,75 ve 1 volta yuvarlanır. Saklanan her değer halkayla gösterilen ölçümün 0,12 V üzerindedir.",
        "Dolu noktalar 0,125, 0,375, 0,625 ve 0,875 voltta durur. Her nokta kendi ölçüm halkasının 0,005 V altında kalır.",
      ],
    },
  );
  define(
    book,
    "dogrusal-isik-karisimi",
    "Griyi hangi cetvelde ölçüyorsun?",
    "İki pencerede de aynı payda beyaz var. Düz çizgiyi ve eğriyi yukarı doğru izle. Aynı noktadan yola çıkan iki hesap hangi grilere ulaşıyor?",
    [
      ["Payı seç", "Cetvelin sol ucunda siyah, sağ ucunda beyaz var. Düşey çizgi iki hesap için aynı payı gösteriyor."],
      ["İki kodu bul", "Turkuaz nokta sRGB kodlarını doğru boyunca karıştırıyor. Sarı nokta aynı paydaki ışığı ekran koduna çevirmek için eğriye çıkıyor."],
      ["Işığı geri oku", "İki griyi karşılaştır. Kodların altında, her bir grinin ideal sRGB modelinde beyaza göre ne kadar ışık verdiği yazıyor."],
    ],
    (g, t) => {
      const share = (g.choice ? 0.25 : 0.5) * ease(t);
      const enc = x => x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
      const dec = x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
      const X = u => 80 + 320 * u, Y = v => 303 - 220 * v;
      g.rect(0, 0, 800, 400, C.night);
      ink(g, 225, 39, "Beyaz payı   %" + F(share * 100, 1), 25);
      for (let j = 0; j <= 4; j++) {
        const u = j / 4;
        g.line(X(u), Y(0), X(u), Y(1), C.tile, 1);
        g.line(X(0), Y(u), X(1), Y(u), C.tile, 1);
        ink(g, X(u), 340, "%" + 25 * j, 20, C.dim);
      }
      ink(g, 46, 91, "255", 21, C.dim);
      ink(g, 46, 310, "0", 21, C.dim);
      g.line(X(0), Y(0), X(1), Y(1), C.ice + "80", 3);
      pathFn(g, x => [X(x), Y(enc(x))], 0, 1, C.sun + "80", 3);
      g.line(X(share), Y(0), X(share), Y(enc(share)), C.white, 2);
      for (const [j, f] of [(x => x), enc].entries()) {
        const val = f(share), code = Math.round(255 * val);
        const col = j ? C.sun : C.ice;
        pathFn(g, x => [X(x), Y(f(x))], 0, share, col, 5, 48);
        dash(g, X(share), Y(val), X(1), Y(val), col);
        token(g, X(share), Y(val), col, 8);
        const y = j ? 57 : 219;
        const rgb = "rgb(" + [code,code,code].join(",") + ")";
        g.rect(450, y, 118, 118, rgb, col, 3);
        ink(g, 678, y + 15, j ? "Işık karışımı" : "Kod karışımı", 22, col);
        ink(g, 678, y + 62, String(code), 39);
        ink(g, 678, y + 100, "Işık  %" + F(dec(code/255)*100, 1), 21, C.dim);
        g.rect(597, y + 113, 162, 6, C.tile);
        g.rect(597, y + 113, 162 * dec(code/255), 6, col);
      }
      ink(g, 241, 380, "0–255   ·   ekran kodu", 20, C.dim);
      ink(g, 609, 380, "Beyazın ışığı   %100", 20, C.dim);
    },
    {
      label: "Hedef beyaz payı",
      options: ["%50", "%25"],
      results: [
        "Kodların ortası 128. Bu kod ideal sRGB’de yaklaşık %21,6 ışık verir. Beyazın ışığının yarısına ulaşan karışım yuvarlandığında 188 çıkar.",
        "Beyaz payını dörtte bir aldın. Kodları karıştırınca 64 çıktı. Aynı payı ışıkta karıştırınca 137 elde ettin. İlk kod ancak yaklaşık %5,1 ışığa karşılık geliyor.",
      ],
    },
  );
  define(
    book,
    "metin-zemin-karsitligi",
    "Aynı görünen iki 4,5",
    "İki griyi beyaz üstünde karşılaştır. Cetvelde başlangıçta iki nokta birbirine çok yakın. Sonra aynı aralığı büyüt ve konumlarına yeniden bak.",
    [
      [
        "İki rengi ayır",
        "İlk sözcükte üç renk kanalı da 118, ikincide 119. Hangi sözcük beyaza daha yakın? Karşıtlığı daha yüksek olan hangisi?",
      ],
      [
        "Cetveli izle",
        "İki işaretin arasında küçük bir fark var. 4,5 çizgisi ikisinin arasında mı, ikisinin de aynı yanında mı?",
      ],
      [
        "Yakından bak",
        "Ölçek büyüdü, oranlar aynı kaldı. İki sayıyı da bir ondalık basamağa yuvarlasan karar için hangi bilgiyi kaybederdin?",
      ],
    ],
    (g, t) => {
      const ratio = v => 1.05 / (((v / 255 + 0.055) / 1.055) ** 2.4 + 0.05);
      const limit = g.choice ? 3 : 4.5;
      const zoom = ease(part(t, 0.42, 0.9));
      const left = L(2.8, 4.42, zoom), right = L(4.8, 4.58, zoom);
      const X = v => 71 + 658 * (v - left) / (right - left);
      g.line(71, 255, 729, 255, C.dim, 2);
      for (let i = 0; i <= 20; i++) {
        const x = 71 + 658 * i / 20;
        g.line(x, 255, x, i % 5 ? 263 : 270, C.dim, 2);
      }
      for (const v of [3, 4.5]) {
        if (v < left) continue;
        const col = v === limit ? C.sun : C.grid;
        g.line(X(v), 210, X(v), 296, col, 3);
        ink(g, X(v), 322, F(v, 1), 23, v === limit ? C.sun : C.dim);
      }
      [119, 118].forEach((v, i) => {
        const cx = 221 + 358 * i, r = ratio(v), col = r >= limit ? C.ice : C.red;
        g.rect(cx - 158, 39, 316, 88, "#fff");
        ink(g, cx, g.choice ? 100 : 94, "Gri " + v, g.choice ? 49 : 30, "rgb(" + v + "," + v + "," + v + ")");
        ink(g, cx, 160, F(r, 5) + " ∶ 1", 24);
        const f = ease(part(t, i * 0.17, 0.3 + i * 0.17)), px = X(r);
        const xx = L(cx, px, f), yy = L(179, 255, f);
        g.line(cx, 179, xx, yy, col, 3);
        token(g, xx, yy, col, 8);
        if (t > 0.89) ink(g, px, 292, r >= limit ? "Geçer" : "Geçmez", 20, col);
      });
      note(g, g.choice ? "Büyük metin  •  Eşik 3" : "Normal metin  •  Eşik 4,5", "Cetvel  " + F(left) + " – " + F(right));
    },
    {
      label: "Değerlendirilen yazı",
      options: ["Normal metin", "Büyük metin"],
      results: [
        "Gri 118’in oranı yaklaşık 4,542, gri 119’unki 4,478. Yalnızca gri 118 normal metin için gereken 4,5’e ulaştı.",
        "Büyük metin için gereken oran 3. Gri 118 ve gri 119 bu eşiği aştı. Yazı büyüdüğünde renklerin oranı değişmedi.",
      ],
      captions: [
        null,
        [
          "Yazı büyüdüğünde renk kodları yerinde kalıyor. Büyük metin için kullanacağın sınır 3. Hangi oranların değişmesini bekliyorsun?",
          "İki işareti de 3 çizgisinin sağında bul. Normal metin için kullanılan 4,5 çizgisi ise nerede?",
          "Büyütülen bölümde iki oran da 4,4’ten yüksek. Büyük metinde 3 eşiğinin bu bölümün dışında kalması ne anlama geliyor?",
        ],
      ],
    },
  );
  define(
    book,
    "kosu-uzunlugu-kodlamasi",
    "On iki boncuk kaç kayda sığar?",
    "Bir boncuğun rengini yazmak bir bayt tutuyor. Yan yana gelen aynı renkler için bir kez renk, bir kez tekrar sayısı yazmayı dene.",
    [
      [
        "İlk boncuğu gönder",
        "Rengin yanına tekrar sayısı için de bir bayt ayır. İlk boncuk tek başına iki bayt tuttu. Bu fazladan bayt ne zaman işe yarar?",
      ],
      [
        "Sayacı izle",
        "Sonraki boncuk aynı renkteyse son kutunun sayısını artır. Rengi değişmişse yeni bir kutu aç. Bir rengi aradan sonra yeniden gördüğünde hangi kutuya gittiğine bak.",
      ],
      [
        "Uzunluğu karşılaştır",
        "Her kutu iki bayt. Altı kutu ham şeritle aynı büyüklükte olur. Dörderli gruplarda ve her adımda renk değiştiren şeritte bu sınırın hangi tarafındasın?",
      ],
    ],
    (g, t) => {
      const s = g.choice ? "ABABABABABAB" : "AAAABBBBAAAA";
      const progress = 12 * t, n = Math.floor(progress), k = progress - n;
      const runs = s.slice(0, n).match(/(.)\1*/g) || [];
      const color = v => v === "A" ? C.ice : C.sun;
      const box = i => [44 + (i % 6) * 120, 173 + Math.floor(i / 6) * 63];
      [...s].forEach((v, i) => {
        const x = 70 + i * 59;
        token(g, x, 88, color(v), 21);
        ink(g, x, 95, v, 18, C.night);
        if (i < n) g.line(x - 17, 125, x + 17, 125, C.dim, 3);
      });
      runs.forEach((r, i) => tile(g, ...box(i), 100, 48, r[0] + " × " + r.length, color(r[0]), C.night));
      const next = n === 0 || s[n] !== s[n - 1];
      if (n < 12) {
        const x = 70 + n * 59, [X, Y] = box(runs.length - (next ? 0 : 1));
        g.circle(x, 88, 28, null, C.white, 3);
        g.rect(X - 4, Y - 4, 108, 56, null, C.white, 2);
        // Her boncuğu önce iki satır arasındaki geçide, sonra hedef kutusuna indir.
        const xx = L(x, X + 50, ease(part(k, 0.16, 0.78)));
        const yy = L(113, 143, part(k, 0, 0.16)) + (Y - 150) * part(k, 0.78, 1);
        token(g, xx, yy, color(s[n]), 9);
      }
      ink(g, 400, 37, n === 12 ? "Şerit tamamlandı" : next ? "Yeni kutu aç" : "Son sayacı artır", 22);
      g.rect(105, 309, 588, 13, C.tile);
      g.rect(105, 309, 49 * runs.length, 13, runs.length > 6 ? C.red : C.ice);
      g.line(399, 300, 399, 332, C.white, 3);
      note(g, "Beyaz çizgi  ·  12 bayt", runs.length + " kayıt  ·  " + 2 * runs.length + " bayt");
    },
    {
      label: "Boncuk düzeni",
      options: ["Dörderli koşular", "Sırayla iki renk"],
      results: [
        "On iki boncuk üç koşuda toplanır. A × 4, B × 4 ve A × 4 kayıtları bu gösterimde toplam 6 bayt tutar.",
        "Renk her boncukta değiştiği için 12 ayrı koşu oluşur. Her kayıt iki bayt olduğundan toplam 24 bayt gerekir.",
      ],
    },
  );
  define(
    book,
    "huffman-onek-agaci",
    "Birleşen dalları bit bit say",
    "A, B, C ve D’nin altında kaç kez kullanıldıkları yazıyor. İlk iki dalı sen seçseydin hangilerini birleştirirdin? Her birleşmede sağdaki yol uzunluklarına bak.",
    [
      [
        "İki yaprağı bağla",
        "C iki, D bir kez kullanılmış. İki yaprağın yolları birer kenar uzarken iletiye 2 + 1 = 3 bit ekleniyor. Artık bu dalın ağırlığı B’ninkiyle aynı.",
      ],
      [
        "Dalları birleştir",
        "B ile yeni dal birleşince üç harfin yolu uzar. Sıradaki iki ağırlık 6 ve 6. A’nın yolu ilk kez hangi birleşmede uzayacak?",
      ],
      [
        "Bitleri say",
        "Kökten bir harfe ulaşmak için solda 0, sağda 1 seç. D’ye giden yolu izleyip sağdaki kodu denetle. Bir harfin kaç kez geçtiği bit toplamını nasıl etkiliyor?",
      ],
    ],
    (g, t) => {
      const equal = g.choice === 1;
      const freq = equal ? [3, 3, 3, 3] : [6, 3, 2, 1];
      const points = equal
        ? [[53, 265], [163, 265], [291, 265], [401, 265], [108, 151], [346, 151], [227, 46]]
        : [[54, 265], [165, 265], [286, 265], [402, 265], [344, 193], [220, 118], [119, 46]];
      const pairs = equal ? [[0, 1], [2, 3], [4, 5]] : [[2, 3], [1, 4], [0, 5]];
      const weights = [...freq], codes = ["", "", "", ""], leaves = [[0], [1], [2], [3]];
      const clock = 3 * part(t, 0.01, 0.9), costs = [];
      pairs.forEach(([left, right], j) => {
        const id = 4 + j, u = part(clock, j, j + 1), total = weights[left] + weights[right];
        weights.push(total);
        leaves.push([...leaves[left], ...leaves[right]]);
        if (u === 1) costs.push(total);
        if (!u) return;
        const [X, Y] = points[id];
        [left, right].forEach((child, bit) => {
          if (u === 1) for (const h of leaves[child]) codes[h] = bit + codes[h];
          const [x, y] = points[child], a = L(x, X, u), b = L(y, Y, u);
          g.line(x, y, a, b, cols[j], 3.5);
          if (u < 1) token(g, a, b, C.white, 7);
          if (u > 0.59) {
            const mx = L(x, X, 0.54), my = L(y, Y, 0.54);
            g.circle(mx, my, 14, C.night);
            ink(g, mx, my + 7, bit, 20, C.white);
          }
        });
      });
      if (clock < 2) {
        const step = Math.floor(clock), [a, b] = pairs[step];
        const pair = [a, b].map(h => leaves[h].map(k => "ABCD"[k]).join("") + " (" + weights[h] + ")");
        ink(g, 220, 49, pair.join("  +  "), 25, cols[step]);
      }
      points.forEach(([x, y], i) => {
        if (i < 4) {
          node(g, x, y, 23, "ABCD"[i], C.white);
          ink(g, x, y + 52, freq[i] + " kez", 20, C.dim);
        } else if (clock >= i - 3) node(g, x, y, 22, weights[i], cols[i - 4]);
      });
      g.line(446, 22, 446, 319, C.grid, 2);
      ink(g, 563, 52, clock === 3 ? "Kod" : "Şimdiki yol", 21, C.dim);
      ink(g, 709, 52, "Bit sayısı", 21, C.dim);
      codes.forEach((code, i) => {
        const y = 109 + i * 62;
        ink(g, 481, y, "ABCD"[i], 22);
        ink(g, 566, y, code || "–", 24, C.ice);
        ink(g, 703, y, freq[i] + " × " + code.length + " = " + freq[i] * code.length, 21, C.sun);
      });
      g.line(30, 338, 770, 338, C.grid, 2);
      const total = costs.reduce((a, b) => a + b, 0);
      note(g, "Birleşme  " + costs.length + " / 3", (costs.length > 1 ? costs.join(" + ") + " = " : "") + total + " bit");
    },
    {
      label: "Harflerin sıklığı",
      options: ["6, 3, 2, 1", "Her harften üç"],
      results: [
        "C ile D, ardından B ile bu çift, son olarak A ile kalan dal birleşir. Kod uzunlukları 1, 2, 3 ve 3 bittir. İleti 3 + 6 + 12 = 21 bit tutar.",
        "Önce A ile B, sonra C ile D birleşir. Son adımda iki çift de köke bağlanır. Dört kod ikişer bittir ve ileti 6 + 6 + 12 = 24 bit tutar.",
      ],
      captions: [
        null,
        [
          "İlk dört ağırlık da 3. Örnek olarak A ile B’yi seçtik. İkisi birleştiğinde hangi iki yaprağın ağırlığı en küçük kalacak?",
          "C ile D de birleşince iki dalın ağırlığı 6 oluyor. Son birleşmede her harfin yolu birer kenar daha uzayacak.",
          "İki ayrım yaparak her yaprağa ulaşabilirsin. Dört harfin de kodu iki bit olduğuna göre on iki harf için kaç bit gerekir?",
        ],
      ],
    },
  );
  define(
    book,
    "ikinin-tumleyeni",
    "Aynı bitlerle iki yöne git",
    "Üstteki dört bit yerinde kalacak. Önce sağdaki üç basamağın toplamını sayı doğrusuna taşı. Ardından soldaki 1’i iki ayrı ağırlıkla oku.",
    [
      [
        "Ortak toplam",
        "Sağdaki 101 dizisinde 4 ve 1 katkı yapar, 2’nin üzerindeki bit kapalıdır. İki okuma da 5 noktasından başlayacak.",
      ],
      [
        "Sağa sekiz adım",
        "İşaretsiz değeri bulmak için 5’ten başlayıp sekiz birim sağa git. Ulaştığın noktayı aklında tut.",
      ],
      [
        "Sola sekiz adım",
        "Bu kez yine 5’ten başla. İkinin tümleyeninde −8 katkısı seni sıfırın soluna taşıyacak. İki ok ucunun arasındaki uzaklığı ölç.",
      ],
    ],
    (g, t) => {
      const bits = g.choice ? "1000" : "1101", base = parseInt(bits.slice(1), 2);
      const X = n => 310 + n * 28, y = 252;
      const move = part(t, 0.02, 0.31), plus = part(t, 0.32, 0.61), minus = part(t, 0.63, 0.92);
      [...bits].forEach((bit, i) => {
        const x = 177 + i * 149, active = bit === "1", col = i ? C.sky : C.sun;
        tile(g, x - 44, 19, 88, 48, bit, active ? col : C.tile, active ? C.night : C.dim);
        if (i) {
          const w = [0, 4, 2, 1][i];
          ink(g, x, 101, bit + " × " + w, 22, active ? C.sky : C.dim);
          const u = ease(part(move, 0.19 * (3 - i), 0.62 + 0.19 * (3 - i)));
          if (u > 0 && u < 1) token(g, L(x, X(base), u), L(116, y, u), col, 7);
        } else ink(g, x, 101, minus > 0 ? "+8  /  −8" : plus > 0 ? "+8" : "?", 23, col);
      });
      g.line(X(-8), y, X(15), y, C.dim, 2);
      for (let n = -8; n <= 15; n++) {
        const h = n % 4 === 0 ? 11 : 6;
        g.line(X(n), y - h, X(n), y + h, C.dim, 1.5);
        if (h === 11 || n === 15) ink(g, X(n), y + 41, String(n).replace("-", "−"), 20, C.dim);
      }
      if (move === 1) {
        ink(g, X(base), 163, "Ortak toplam  " + base, 22, C.sky);
        g.line(X(base), 177, X(base), y, C.sky, 2);
        token(g, X(base), y, C.sky, 8);
      }
      for (const [sign, u, color] of [[1, plus, C.ice], [-1, minus, C.sun]]) {
        if (!u) continue;
        const end = X(base + 8 * sign * u), direction = sign > 0 ? "+" : "−";
        arrow(g, X(base), 211, end, 211, color, 5);
        dash(g, end, 218, end, y, color);
        token(g, end, y, color, 7);
        ink(g, X(base + 4 * sign), 191, direction + "8", 22, color);
        if (u === 1) {
          const text = sign > 0 ? "İşaretsiz" : "İkinin tümleyeni";
          ink(g, X(base + sign * 8), 145, text, 21, color);
          const val = String(base + sign * 8).replace("-", "−");
          ink(g, X(base + sign * 8), 181, val, 25, color);
        }
      }
      if (minus === 1) {
        const left = X(base - 8), right = X(base + 8);
        g.path([[left, 314], [left, 329], [right, 329], [right, 314]], C.dim, 2.5);
        ink(g, X(base), 369, "16 birim", 23, C.white);
      } else ink(g, 400, 369, move < 1 ? "Önce sağdaki üç biti topla" :
        minus ? "İkinin tümleyeni     " + base + " − 8" : "İşaretsiz     " + base + " + 8", 22);
    },
    {
      label: "Bit dizisi",
      options: ["1101", "1000"],
      results: [
        "1101’in ortak toplamı 5’tir. İşaretsiz okumada 5 + 8 = 13, ikinin tümleyeninde 5 − 8 = −3 bulursun. İki sonuç arasında 16 birim var.",
        "1000’in sağındaki üç bitin toplamı sıfırdır. İşaretsiz değer 8, ikinin tümleyenindeki değer −8 olur. −8 dört bitlik bu gösterimin alt sınırıdır.",
      ],
      captions: [
        null,
        [
          "Sağdaki 000 dizisinin toplamı sıfır. Soldaki 1 henüz hesaba katılmadı.",
          "İşaretsiz yorumda 0’dan sekiz birim sağa ilerle. Bu okumada katkı yapan tek basamak hangisi?",
          "Sıfırdan sekiz birim sola git. Dört bitlik ikinin tümleyeninde bu noktanın daha soluna ulaşacak bir desen kurabilir misin?",
        ],
      ],
    },
  );
  define(
    book,
    "ikili-sabit-nokta",
    "0,3 hangi çentiğe düşer?",
    "Birim uzunluğu iki eşit parçaya, sonra yeniden ikiye böl. Noktanın en yakın ikili kesre uzaklığı temsil hatasını verir.",
    [
      [
        "Hedefi sabitle",
        "Altın çizgi 0,3’ü gösteriyor. Cetvelin görünen bölümü sıfırdan yarıma kadar uzanıyor. Hedefin iki yanındaki çentikleri bul.",
      ],
      [
        "İkili ızgarayı kur",
        "Üç kesir bitiyle adım 1/8, dört bitle 1/16 olur. Nokta en yakın çentiğe giderken alttaki büyütülmüş ölçekte kaymanın yönünü izle.",
      ],
      [
        "Yakına yuvarla",
        "Saklanan değerden 0,3’ü çıkar. Eksi işareti sola, artı işareti sağa kaydığını gösterir. Mutlak hata ise bu farkın işaretsiz büyüklüğüdür.",
      ],
    ],
    (g, t) => {
      const f = g.choice ? 16 : 8,
        q = Math.round(0.3 * f) / f,
        X = (v) => 78 + 1280 * v;
      g.line(78, 220, 718, 220, C.dim, 3);
      for (let i = 0; i <= f / 2; i++) {
        const x = X(i / f);
        g.line(x, 201, x, 239, C.ice, 3);
        ink(g, x, 268, i + "/" + f, 17);
      }
      const value = L(0.3, q, ease(part(t, 0.13, 0.86)));
      const x = X(value), zoom = 400 + 4600 * (value - 0.3);
      g.line(140, 312, 660, 312, C.grid, 3);
      g.line(400, 295, 400, 329, C.sun, 3);
      g.line(400, 312, zoom, 312, C.red, 6);
      token(g, zoom, 312, C.ice, 9);
      ink(g, 88, 319, "−", 26, C.dim);
      ink(g, 708, 319, "+", 26, C.dim);
      dash(g, X(0.3), 92, X(0.3), 106, C.sun);
      dash(g, X(0.3), 142, X(0.3), 219, C.sun);
      ink(g, X(0.3), 77, "0,3", 29, C.sun);
      g.line(X(0.3), 157, x, 157, C.red, 6);
      token(g, x, 177, C.ice, 9);
      if (t >= 0.86) {
        ink(g, x, 131, F(q, 4), 23, C.ice);
        note(g, "Fark  " + (q < 0.3 ? "−" : "+") + F(Math.abs(q - 0.3), 4),
          "Mutlak hata  " + F(Math.abs(0.3 - q), 4));
      } else note(g, "Kayma  ·  büyütülmüş ölçek", "Hedef  0,3");
    },
    {
      label: "Kesir alanı",
      options: ["3 bit", "4 bit"],
      results: [
        "0,3’e en yakın sekizde birlik değer 2/8 = 0,25’tir. İşaret sola kayar ve mutlak hata 0,05 olur.",
        "0,3’e en yakın on altıda birlik değer 5/16 = 0,3125’tir. İşaret sağa kayar ve mutlak hata 0,0125’e iner.",
      ],
    },
  );
  define(
    book,
    "goruntu-satir-hizasi",
    "Kırmızı, yeşil, mavi ve boş kalan bayt",
    "Bir piksel üç bayt tutuyor. Satırların dört baytın katı olan adreslerden başlaması için bellekte bırakılan aralığı gör.",
    [
      [
        "Pikselleri çöz",
        "Bir pikselin üç renk kanalı sırayla açılıyor. Her renk karesi bir baytlık konum tutuyor.",
      ],
      [
        "Sınırı bul",
        "Dört baytlık grupların sınırları kesikli çizgilerle gösteriliyor. Satır sonu bu sınıra denk gelmeyebilir.",
      ],
      [
        "Sonraki satıra geç",
        "Noktalı kutular dolgu baytlarını gösterir. İkinci satır nerede başlıyor? Satıra bir piksel eklediğinde dolgu için kalan yerleri yeniden say.",
      ],
    ],
    (g, t) => {
      const width = g.choice ? 4 : 3,
        raw = 3 * width,
        stride = 4 * Math.ceil(raw / 4),
        k = part(t, 0.05, 0.85);
      for (let r = 0; r < 2; r++) {
        const y = 88 + r * 132;
        ink(g, 45, y - 22, r + 1 + ". satır", 19, C.white, "left");
        for (let i = 0; i < stride; i++) {
          const xx = 53 + i * 57;
          if (i % 4 === 0) dash(g, xx - 5, y - 11, xx - 5, y + 56);
          const x = L(53 + Math.floor(i / 3) * 171 + (i % 3) * 35, xx, k),
            fill = [C.red, C.ice, C.sky][i % 3];
          tile(
            g,
            x,
            y + (i % 3) * 12 * (1 - k),
            L(31, 53, k),
            43,
            i < raw ? ["R", "G", "B"][i % 3] : "·",
            i < raw ? fill : C.tile,
            i < raw ? C.night : C.dim,
          );
        }
      }
      note(g, raw + " renk baytı + " + (stride - raw) + " dolgu", "Satır aralığı · " + stride + " bayt");
    },
    {
      label: "Satırın eni",
      options: ["3 piksel", "4 piksel"],
      results: [
        "Üç piksel 9 renk baytı tutar. Satırı dördün katına tamamlayan üç dolgu baytıyla sonraki satır 12 bayt ötede başlar.",
        "Dört pikselin renkleri 12 baytı doldurur. Dolgu gerekmez ve sonraki satır yine 12 bayt ötede başlar.",
      ],
    },
  );
  window.AcelyaScenes.register(book);
})();
