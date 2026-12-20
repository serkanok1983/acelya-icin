// Eğri üzerindeki her işaret, tablodaki bir hesap satırına karşılık gelir.
(() => {
  "use strict";
  const root = document.querySelector(".cevre-lab");
  if (!root) return;
  const rows = [...root.querySelectorAll("tbody tr")].map(tr => ({
    node: tr, x: Number(tr.dataset.x), values: [Number(tr.dataset.a), Number(tr.dataset.b)]
  }));
  const slider = root.querySelector("input");
  const output = root.querySelector("output");
  const readout = root.querySelector("[data-reading]");
  const canvas = root.querySelector("canvas");
  const nf = new Intl.NumberFormat("tr-TR", {maximumFractionDigits: 3});
  const labels = [...root.querySelectorAll("thead th")].map(el => el.textContent);
  // Sürgünün seçtiği tablo satırını dersin kendi birimleriyle çiz.
  function illustration(slug) {
    const ink = "#102430", muted = "#b5cbd5", paper = "#fff3d7", edge = "#406072",
      teal = "#65e5cf", gold = "#ffd183", rose = "#ff9f8a", blue = "#8fc7ff";
    const fmt = num => nf.format(num);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    function element(tag, attrs) {
      const node = document.createElementNS(ns, tag);
      for (const key of Object.keys(attrs)) node.setAttribute(key, attrs[key]);
      svg.append(node);
      return node;
    }
    const rect = (x, y, width, height, fill, rx = 0, stroke = "none") =>
      element("rect", { x, y, width, height, fill, rx, stroke });
    const line = (x1, y1, x2, y2, stroke, width = 2, dash = "none") =>
      element("line", { x1, y1, x2, y2, stroke, "stroke-width": width, "stroke-dasharray": dash });
    const circle = (cx, cy, r, fill, stroke = "none") => element("circle", { cx, cy, r, fill, stroke });
    const path = (d, fill, stroke = "none", width = 2) =>
      element("path", { d, fill, stroke, "stroke-width": width });
    const text = (x, y, value, fill = paper, size = 21, anchor = "middle") => {
      element("text", { x, y, fill, "text-anchor": anchor, "font-size": size }).textContent = value;
    };
    const drawings = {
      "kok-bolgesi-su-deposu"(x, a, b) {
        text(260, 32, "Yağış  " + x + " mm   ·   Sınır  60 mm", paper, 22);
        for (const [cx, initial, stored] of [[134, 15, a], [386, 45, b]]) {
          const drain = initial + x - stored;
          rect(cx - 92, 78, 184, 123, "#543f38", 4);
          rect(cx - 92, 201 - 2 * stored, 184, 2 * (stored - initial), "#338585");
          rect(cx - 92, 201 - 2 * initial, 184, 2 * initial, "#28577b");
          for (const offset of [-62, 0, 62]) {
            const u = cx + offset;
            path("M" + u + " 82 q-26 -5 -20 -25 q17 1 20 25 q2 -29 19 -29 q6 20 -19 29", teal);
            path("M" + u + " 82 q-9 39 2 103 m-4 -63 l-19 24 m19 -11 l14 25 m-14 -51 l13 10", "none", paper);
            if (drain) path("M" + u + " 203 v" + drain * 0.64 + " l-4 -5 m4 5 l4 -5", "none", blue, 3);
          }
          line(cx - 92, 80, cx + 92, 80, gold, 3);
          text(cx, 254, "İlk su  " + initial + " mm", blue);
          text(cx, 282, "Sızan  " + drain + " mm", paper);
        }
        return "Mavi bölüm ilk suyu, yeşil bölüm yağıştan tutulanı gösteriyor. İki parsel sırasıyla " +
          (a - 15) + " ve " + (b - 45) + " mm su kazandı.";
      },
      "cati-sarnici-ve-tasma"(x, a, b) {
        const incoming = x * 80;
        text(260, 33, "Oluktan gelen su  " + fmt(incoming) + " L", paper, 23);
        for (const [cx, old, fresh] of [[115, 0, a], [366, 1200, b]]) {
          const excess = incoming - fresh;
          path("M" + (cx - 73) + " 88 v127 h146 v-127", "none", muted, 4);
          rect(cx - 70, 213 - old * 0.06, 140, old * 0.06, "#28577b");
          rect(cx - 70, 213 - (old + fresh) * 0.06, 140, fresh * 0.06, teal);
          path("M" + (cx - 90) + " 56 h90 v25", "none", edge, 10);
          if (incoming) line(cx, 81, cx, 213 - (old + fresh) * 0.06, blue, 5);
          if (excess) path("M" + (cx + 69) + " 95 q35 -15 35 14 v88", "none", blue, 5);
          line(cx - 80, 93, cx + 80, 93, gold, 2, "6 5");
          text(cx, 248, "Depoda  " + fmt(old + fresh) + " L", paper, 20);
          text(cx, 279, "Taşan  " + fmt(excess) + " L", excess ? gold : muted);
        }
        return "Koyu mavi eski su, turkuaz yeni su. Sağdaki sarnıçta yağmurdan önce " +
          "800 L yer vardı. " + (incoming > 800 ? "Geri kalanı taştı." : "Gelen suyun tamamı sığdı.");
      },
      "karin-su-esdegeri"(x, a, b) {
        text(260, 34, "Aynı kar kalınlığı  ·  " + x + " cm", paper, 23);
        for (const [cx, rho, melt] of [[128, 100, a], [385, 300, b]]) {
          text(cx, 70, rho + " kg/m³", muted);
          rect(cx - 87, 88, 72, 130, "#233e52", 4, edge);
          rect(cx - 87, 218 - x * 3, 72, x * 3, paper);
          for (let j = 0; j < x / 5; j++)
            for (let k = 0; k < rho / 50; k++) circle(cx - 81 + k * 11 + (j % 2) * 3, 210 - j * 15, 3, "#85aace");
          path("M" + (cx - 7) + " 162 h30 l-8 -7 m8 7 l-8 7", "none", gold, 3);
          rect(cx + 32, 88, 72, 130, "#233e52", 4, edge);
          rect(cx + 32, 218 - melt * 0.3, 72, melt * 0.3, blue);
          text(cx, 261, fmt(melt) + " mm su", blue, 24);
        }
        return x ? "Aynı ölçekte çizilen kaplarda sağdaki su yüksekliği soldakinin üç katı. Yoğun kar aynı hacme üç kat kütle sığdırıyor." :
          "Kar yokken iki kap da boş. Kalınlığı bir basamak artır.";
      },
      "akiferde-ozgul-verim"(x, a, b) {
        text(260, 33, "Su tablası düşümü  " + fmt(x) + " m", paper, 22);
        for (const [cx, rate, water] of [[133, "0,10", a], [386, "0,25", b]]) {
          const y = 95 + x * 56;
          rect(cx - 102, 66, 122, 156, "#775942", 4);
          rect(cx - 102, y, 122, 222 - y, "#275b72");
          for (let j = 0; j < 7; j++)
            for (let k = 0; k < 5; k++) circle(cx - 89 + k * 22 + (j % 2) * 5, 79 + j * 21, 8, "#bb9f7c");
          line(cx - 105, 95, cx + 24, 95, paper, 2, "5 5");
          line(cx - 105, y, cx + 24, y, blue, 4);
          rect(cx + 44, 67, 59, 155, "#183541", 4, muted);
          rect(cx + 45, 221 - water * 0.3, 57, water * 0.3, blue);
          for (let k = 1; k <= 5; k++) line(cx + 44, 221 - k * 30, cx + 58, 221 - k * 30, paper, 2);
          text(cx, 254, "Verim  " + rate, muted);
          text(cx, 283, fmt(water) + " m³", blue, 23);
        }
        return "Kesikli çizgi başlangıç seviyesini, mavi çizgi yeni seviyeyi gösteriyor. Her kapta bir bölme 100 m³. Çıkan hacimler arasındaki fark " + fmt(b - a) + " m³.";
      },
      "aktarma-penceresi-ve-esgudum"(x, a, b) {
        const X = m => 36 + 18.5 * m;
        text(260, 32, "Varış  " + x + " dk   ·   Peronda  " + (x + 2) + " dk", paper, 22);
        for (const [y, start, wait, color] of [[111, 0, a, teal], [228, 6, b, gold]]) {
          text(28, y - 32, "İlk sefer  " + start + ". dk", color, 20, "start");
          text(492, y - 32, "Bekleme  " + wait + " dk", paper, 20, "end");
          line(X(0), y, X(24), y, edge, 4);
          line(X(x), y, X(x + 2), y, paper, 9);
          line(X(x + 2), y, X(x + 2 + wait), y, color, 8);
          for (let m = start; m <= 24; m += 12) {
            circle(X(m), y, 10, m === x + 2 + wait ? color : ink, color);
            text(X(m), y + 35, m, color);
          }
          path("M" + X(x + 2) + " " + (y - 5) + " l-8 -14 h16Z", paper);
        }
        return "Beyaz çizgi iki dakikalık yürüyüş. Üçgen perona varışını, dolu daire binebileceğin ilk seferi gösteriyor. " +
          (a === 0 || b === 0 ? "Bir seferi tam kalkış anında yakaladın." : "Tarifeler arasında " + Math.abs(a - b) + " dakika fark var.");
      },
      "yaya-gecidinde-dolambac"(x, a, b) {
        const cross = 72 + 3.8 * x;
        text(260, 35, "Geçidin kapıya uzaklığı  " + x + " m", paper, 22);
        rect(22, 95, 476, 76, "#294250");
        line(22, 133, 498, 133, muted, 2, "17 17");
        for (let k = 0; k < 6; k++) rect(cross - 20, 98 + k * 12, 40, 7, "#d4e4df");
        line(72, 95, 72, 171, teal, 5, "6 5");
        for (const y of [65, 171]) rect(57, y, 30, 30, teal, 3);
        path("M72 171 H" + cross + " V95 H72", "none", ink, 10);
        path("M72 171 H" + cross + " V95 H72", "none", gold, 5);
        text(260, 241, x + " + 20 + " + x + " = " + b + " m", gold, 25);
        text(260, 276, "Ek yürüyüş  " + (b - a) + " m", paper);
        return "İki kapı arasındaki yolun genişliği hep 20 m. Yana açıldığın mesafeyi karşı kaldırımda geri yürüyorsun.";
      },
      "yuk-sure-egrisi"(x, a, b) {
        text(260, 33, "En yoğun " + x + " saatin enerjisi", paper, 23);
        for (const [y, value, color, fixed] of [[148, a, teal, false], [255, b, gold, true]]) {
          for (let j = 0; j < 24; j++) {
            const kw = fixed ? 7 : j < 6 ? 12 : j < 14 ? 6 : 2;
            rect(32 + 19 * j, y - 7 * kw, 17, 7 * kw, j < x ? color : edge);
          }
          line(32, y + 2, 488, y + 2, muted);
          text(488, y - 68, value + " kWh", color, 21, "end");
          if (x < 24) line(32 + x * 19, y - (x < 15 ? 92 : 54), 32 + x * 19, y + 3, paper, 2, "5 3");
        }
        text(260, 286, "Her sütun bir saat", muted, 20);
        return "Üstte 12, 6 ve 2 kW, altta sabit 7 kW var. Renkli alanların enerji farkı " + Math.abs(a - b) + " kWh.";
      },
      "panel-duzleminde-isik-acisi"(x, a, b) {
        const angle = x * Math.PI / 180;
        const w = 94 * Math.cos(angle), h = 94 * Math.sin(angle);
        text(260, 32, "Normalle açı  " + x + "°", paper, 23);
        for (let offset = -90; offset <= 90; offset += 18) {
          const hit = Math.abs(offset) < w - 0.001;
          line(150 + offset, 53, 150 + offset, hit ? 160 + offset * Math.tan(angle) : 260, hit ? gold : edge, 2);
        }
        line(150 - w, 160 - h, 150 + w, 160 + h, teal, 9);
        line(150, 160, 150 + h, 160 - w, paper, 3, "6 4");
        line(56, 272, 244, 272, edge, 5);
        line(150 - w, 272, 150 + w, 272, gold, 6);
        text(390, 92, "Doğrudan", gold);
        text(390, 124, fmt(a) + " W/m²", paper, 22);
        text(390, 179, "+ 100 W/m²", blue);
        line(292, 198, 488, 198, edge);
        text(390, 234, fmt(b) + " W/m²", paper, 22);
        return "Kesikli çizgi yüzeye dik. Sarı izin başlangıç genişliğine oranı %" + fmt(a / 8) + ". Örnekte yayılı ışığın katkısı sabit kalıyor.";
      },
      "bekleme-gucu-ve-yillik-tuketim"(x, a, b) {
        text(260, 33, "Her gün " + x + " saat beklemede", paper, 23);
        for (const [cx, power, total, color] of [[134, 4, a, teal], [386, 0.5, b, gold]]) {
          for (let j = 0; j < 24; j++) {
            const r = (j + 0.5) * Math.PI / 12;
            line(cx + 47 * Math.sin(r), 135 - 47 * Math.cos(r), cx + 76 * Math.sin(r), 135 - 76 * Math.cos(r), j < x ? color : edge, 8);
          }
          text(cx, 143, fmt(power) + " W", color, 22);
          rect(cx - 93, 230, 186, 8, edge, 3);
          rect(cx - 93, 230, 186 * total / 35.04, 8, color, 3);
          text(cx, 274, fmt(total) + " kWh", paper, 23);
        }
        return "Çemberde her çizgi bir saat. Alt şeritler aynı ölçekte bir yıllık enerjiyi gösteriyor. Yıllık fark " + fmt(a - b) + " kWh.";
      },
      "sacak-geometrisi-ve-golge"(x, a, b) {
        text(260, 32, "Güneş yüksekliği  " + x + "°", gold, 23);
        for (const [cx, d, shade] of [[123, 0.5, a], [377, 1, b]]) {
          const left = cx - 70, tip = left - 64 * d, bottom = 96 + shade * 64;
          const end = Math.min(left, tip + 128 / Math.tan(x * Math.PI / 180));
          rect(left, 96, 161, 128, "#ba864b", 2);
          rect(left, 96, 161, shade * 64, "#295474");
          for (const k of [0, 0.5, 1]) {
            line(left + k * 161, 96, left + k * 161, 224, muted, 3);
            line(left, 96 + k * 128, left + 161, 96 + k * 128, muted, 2);
          }
          line(tip, 96, end, bottom, gold, 3);
          line(left, bottom, left + 161, bottom, paper, 3);
          line(tip, 92, left + 165, 92, paper, 8);
          text(cx, 68, fmt(d) + " m saçak", paper, 21);
          text(cx, 265, fmt(shade) + " m gölge", blue, 23);
        }
        return "Mavi bölüm gölgede. " + (b === 2 ? "Sağda ışın pencerenin altına kadar indi. Gölge payı %100’ü aşamaz." :
          "Aydınlık kalan yükseklikler solda " + fmt(2 - a) + " m, sağda " + fmt(2 - b) + " m.");
      },
      "catida-gunes-sogurmasi"(x, a, b) {
        text(260, 33, "1 m² çatıya gelen güç  " + fmt(x) + " W", paper, 22);
        for (const [cx, value, roof] of [[128, a, "#535673"], [388, b, "#d9d9c9"]]) {
          const count = value / 62.5, total = x / 62.5;
          rect(cx - 96, 153, 192, 65, "#2a3b45");
          rect(cx - 101, 137, 202, 18, roof, 3, muted);
          for (let j = 0; j < total; j++) {
            const u = cx - 85 + 11 * j;
            line(u - 18, 60, u, 137, gold, 2);
            if (j < count) {
              line(u, 155, u, 192, rose, 3);
              circle(u, 192, 4, rose);
            } else {
              line(u, 137, u + 18, 60, teal, 2);
              circle(u + 18, 60, 4, teal);
            }
          }
          text(cx, 249, "Soğurulan  " + fmt(value) + " W", rose, 20);
          text(cx, 279, "Yansıyan  " + fmt(x - value) + " W", teal, 20);
        }
        return "Her çizgi 62,5 W’ı temsil ediyor. Turkuaz uçlar yansıyan, mercan renkli uçlar çatıda kalan pay. Güç farkı " + fmt(a - b) + " W.";
      },
      "levha-kesiminde-fire"(x, a, b) {
        text(260, 34, fmt(x) + " × 60 cm   ·   Bir parça 24 × 18 cm", paper, 22);
        for (const [cx, w, h, value, color] of [[132, 24, 18, a, teal], [388, 18, 24, b, gold]]) {
          rect(cx - x, 67, 2 * x, 120, "#784637", 0, rose);
          for (let i = 0; i + w <= x; i += w)
            for (let j = 0; j + h <= 60; j += h)
              rect(cx - x + 2 * i, 67 + 2 * j, 2 * w, 2 * h, color, 0, ink);
          text(cx, 224, value + " tam parça", color, 23);
          text(cx, 261, fmt(x * 60 - value * 432) + " cm² fire", rose, 21);
        }
        return "Kahverengi şeritler, bu yerleşimden arta kalan alan. " +
          (a === b ? "İki düzende aynı sayıda parça çıkıyor." : (a > b ? "Yatay" : "Düşey") + " düzende " + Math.abs(a - b) + " parça fazla çıkıyor.");
      },
      "geri-kazanimda-iki-verim"(x, a, b) {
        text(260, 33, "Başlangıç  1.000 kg", paper, 24);
        text(260, 69, "Toplanan  " + fmt(10 * x) + " kg", blue, 22);
        rect(35, 86, 450, 23, edge, 3);
        rect(35, 86, 4.5 * x, 23, blue, 3);
        for (const [y, rate, value, color] of [[164, 90, a, teal], [248, 60, b, gold]]) {
          text(35, y - 13, "%" + rate + " ayırma", color, 20, "start");
          text(485, y - 13, fmt(value) + " kg", paper, 22, "end");
          rect(35, y, 450, 23, edge, 3);
          rect(35, y, 4.5 * x, 23, "#a15a4c", 3);
          rect(35, y, 0.45 * value, 23, color, 3);
        }
        for (const y of [86, 164, 248]) line(35 + 4.5 * x, y, 35 + 4.5 * x, y + 23, paper, 2);
        return "Gri pay toplanmayan " + fmt(1000 - x * 10) + " kg. Kırmızı pay ayırma sırasında çıkışa ulaşmayan kütle. Üst hatta " +
          fmt(10 * x - a) + " kg, altta " + fmt(10 * x - b) + " kg.";
      },
      "karbon-geri-odeme-suresi"(x, a, b) {
        text(260, 36, (x ? x + ". yıl" : "Başlangıç") + "   ·   Birikimli salım", paper, 23);
        for (const [y, amount, rate, cost, color] of [[100, a, 100, 0, teal], [209, b, 70, 120, gold]]) {
          text(35, y - 14, cost ? "İyileştirme" : "Mevcut düzen", color, 21, "start");
          text(485, y - 14, fmt(amount) + " kg CO₂e", paper, 22, "end");
          rect(35, y, 450, 39, edge, 3);
          if (cost) {
            rect(35, y, 0.56 * cost, 39, rose);
            text(68, y + 27, "120", ink, 20);
          }
          for (let j = 0; j < x; j++) rect(35 + (cost + j * rate) * 0.56, y, 0.56 * rate - 1, 39, color);
        }
        text(260, 283, "Her renkli işletme dilimi bir yıl", muted, 19);
        return "İlk pembe dilim başlangıç salımı. " + (a === b ? "Bu yıl iki toplam eşitlendi." :
          "İyileştirilmiş binanın birikimli salımı " + Math.abs(a - b) + " kg CO₂e " + (a > b ? "daha az." : "daha fazla."));
      },
      "kapida-binis-ve-durus"(x, a, b) {
        text(260, 34, "Bir yolcu  ·  2 saniye", paper, 24);
        for (const [title, n, y, color] of [["Ön", x, 74, teal], ["Arka", 24 - x, 162, gold]]) {
          text(32, y, title + " kapı  ·  " + n + " yolcu", color, 22, "start");
          text(488, y, 2 * n + " sn", paper, 23, "end");
          for (let i = 0; i < 24; i++) {
            const cx = 40 + i * 19;
            if (i < n) {
              circle(cx, y + 18, 5, color);
              path("M" + (cx - 7) + "," + (y + 39) + " v-7 a7,7 0 0 1 14,0 v7Z", color);
            } else line(cx - 6, y + 38, cx + 6, y + 38, edge, 4);
          }
          rect(31, y + 45, 19 * n, 5, color);
        }
        const slow = Math.max(x, 24 - x);
        const end = 31 + slow * 19;
        line(end, 86, end, 223, paper, 2, "4 5");
        text(260, 264, 2 * slow + " sn biniş + 4 sn kapı = " + fmt(a) + " sn", paper, 23);
        const which = x === 12 ? "İki sıra aynı anda bitiyor." : (x > 12 ? "Ön" : "Arka") + " sıra son bitiyor.";
        return which + (b === a ? " Tek kapıyla aynı süre." : " Tek kapıya göre " + (b - a) + " saniye kazandın.");
      },
      "bisiklet-erisim-izi"(x, a, b) {
        text(260, 33, "Her iki rotada " + fmt(x * 0.2) + " km yol", paper, 23);
        for (const [k, dist, y, color] of [[1.2, a, 134, teal], [1.6, b, 260, gold]]) {
          const leg = (x * 0.2 * 100) / 12, dx = leg / k, dy = Math.sqrt(leg ** 2 - dx ** 2);
          text(38, y - 61, "Katsayı " + fmt(k), color, 22, "start");
          text(482, y - 61, fmt(dist) + " km", paper, 23, "end");
          let d = "M42," + y;
          for (let i = 1; i <= 12; i++) d += " L" + (42 + i * dx) + "," + (y - (i % 2) * dy);
          path(d, "none", color, 4);
          const end = 42 + dx * 12;
          line(42, y + 10, end, y + 10, paper, 2, "6 4");
          for (const cx of [42, end]) circle(cx, y, 5, paper);
        }
        return "Kesikli çizgiler uçlar arasındaki uzaklığı gösteriyor. Aralarındaki fark yaklaşık " +
          fmt(Math.round((a - b) * 1000)) + " metre.";
      },
      "meydanda-golgeli-oturma"(x, a, b) {
        const X = h => 43 + (h - 9) * 54;
        text(260, 32, "Gölge  " + String(x).padStart(2, "0") + ".00–" + (x + 2) + ".00", paper, 23);
        for (let h = 9; h <= 17; h++) {
          text(X(h), 70, h, muted, 20);
          line(X(h), 80, X(h), 275, edge, 1);
        }
        rect(X(x), 82, 108, 28, blue, 4);
        for (const [h, y, color, total, group] of [[10, 163, teal, a, "Sabah"], [13, 248, gold, b, "Öğleden sonra"]]) {
          rect(20, y - 45, 480, 30, ink);
          text(38, y - 22, group, color, 21, "start");
          text(482, y - 22, fmt(total) + " koltuk-saat", paper, 21, "end");
          rect(X(h), y, 108, 26, edge, 2, color);
          const start = Math.max(x, h);
          if (total) {
            rect(X(start), y, 54 * total / 10, 26, color);
            for (let k = 0; k < total / 10; k++) text(X(start + k) + 27, y + 20, "10", ink, 19);
          }
        }
        return "Renkli her 10, on kişinin gölgede geçirdiği bir saati gösterir. " +
          (a + b ? "İki grupta toplam " + fmt(a + b) + " koltuk-saat birikti." : "Gölge geldiğinde iki grup da ayrılmıştı.");
      },
      "kapasite-faktoru-ve-tam-yuk-saati"(x, a, b) {
        text(260, 31, "24 saatlik üretim kadranı", paper, 23);
        for (const [cx, power, hours, share, color] of [[135, 2, x, a, teal], [385, 1, x / 2, b, gold]]) {
          text(cx, 65, power + " MW", color, 22);
          // Dış çentikler geçen çalışma saatlerini, iç halka eşdeğer süreyi gösterir.
          const point = (r, h) => {
            const angle = Math.PI * h / 12;
            return [cx + r * Math.sin(angle), 154 - r * Math.cos(angle)];
          };
          for (let i = 0; i < 24; i++) {
            line(...point(68, i + 0.5), ...point(76, i + 0.5), i < x ? paper : edge, 4);
            path("M" + point(57, i + 0.04) + " A57,57 0 0 1 " + point(57, i + 0.96), "none", i < hours ? color : edge, 10);
          }
          text(cx, 149, "%" + fmt(share), color, 24);
          text(cx, 176, fmt(hours) + " sa.", paper, 19);
          text(cx, 261, fmt(hours * 2) + " MWh", color, 23);
        }
        return x + " saatlik çalışmayı iki kadranın dışındaki açık renkli çizgilerden, " +
          "tam yük saatlerini iç halkalardan oku. " + fmt(x) + " ve " + fmt(x / 2) + " tam yük saati elde ettin.";
      },
      "yerinde-elektrik-kullanimi"(x, a, b) {
        // Her sütun iki aynı dilime ayrılır. Güneşten karşılanan miktar iki tarafta ortaktır.
        text(137, 34, "Çatının üretimi", paper, 22);
        text(385, 34, "Evin tüketimi", paper, 22);
        for (const [cx, name, color] of [[137, "Şebekeye", blue], [385, "Şebekeden", gold]]) {
          for (let i = 0; i < 12; i++) {
            const left = cx - 88 + i % 4 * 46, top = 58 + Math.floor(i / 4) * 39;
            rect(left, top, 38, 31, i < a ? teal : color, 4);
            if (i < a) {
              path("M" + (left + 9) + "," + (top + 14) + " l10,-8 10,8 v10 h-20 Z", ink);
            } else {
              const offset = cx === 137 ? top + 24 : top + 7;
              const k = cx === 137 ? -1 : 1;
              line(left + 19, offset, left + 19, offset + k * 16, ink, 3);
              path("M" + (left + 11) + "," + (offset + k * 9) + " l8," + k * 9 + " 8," + -k * 9 + " Z", ink);
            }
          }
          text(cx, 205, name, muted);
          text(cx, 236, fmt(b) + " kWh", color, 24);
        }
        line(260, 22, 260, 242, edge);
        text(260, 277, "Evde kullanılan güneş elektriği  " + fmt(a) + " kWh", teal, 21);
        return "Her kutu 1 kWh. Çatının üretiminden " + fmt(x) + " kWh evde kullanılıyor. Gündüz verilen ve gece alınan miktarlar " +
          fmt(b) + " kWh ile birbirine eşit.";
      },
      "ruzgar-hizinin-dagilimi"(x, a, b) {
        text(260, 31, "Küpün kenarı hıza göre değişir", paper, 22);
        // Aynı izdüşüm altında kenar uzunluğu hızla, küpün hacmi v³ ile orantılıdır.
        for (const [cx, v, color] of [[91, 6, teal], [260, 6 - x, gold], [428, 6 + x, gold]]) {
          const size = 8.5 * v, dx = size * 0.38, dy = size * 0.28;
          const left = cx - (size + dx) / 2, y = 155 - size;
          rect(left, y, size, size, color);
          path("M" + left + "," + y + " l" + dx + ",-" + dy + " h" + size + " l-" + dx + "," + dy + " Z", paper);
          path("M" + (left + size) + "," + y + " l" + dx + ",-" + dy + " v" + size + " l-" + dx + "," + dy + " Z",
            color === gold ? "#b67e3c" : "#368b82");
          text(cx, 184, v + " m/s", color, 22);
          text(cx, 213, fmt(0.6 * v ** 3) + " W/m²", paper, 19);
        }
        line(178, 54, 178, 276, edge);
        line(200, 230, 480, 230, gold);
        text(91, 266, "Sabit hız", teal);
        text(345, 266, "Ortalama  " + fmt(b) + " W/m²", gold);
        return "İki günün de ortalama hızı 6 m/s. Hız " + fmt(6 - x) + " ve " + fmt(6 + x) + " m/s iken güç yoğunluklarının ortalaması, " +
          (x ? "sabit hızdaki değeri " + fmt(b - a) + " W/m² aşıyor." : "sabit hızdaki " + fmt(a) + " W/m² değerine eşit.");
      },
      "pompajli-depolamada-enerji"(x, a, b) {
        const y = 170 - x * 0.54;
        text(260, 30, "İki hazne arasında 1.000 m³ su", paper, 22);
        for (const [left, surface] of [[30, y], [337, 170]]) {
          rect(left, surface, 153, 30, "#245778");
          line(left, surface, left + 153, surface, blue, 3);
          path("M" + left + "," + (surface - 9) + " v41 h153 v-41", "none", muted, 3);
        }
        line(183, y, 306, y, muted, 1.5, "5 5");
        line(337, 170, 183, 170, muted, 1.5, "5 5");
        if (x) {
          line(206, y, 206, 170, paper);
          path("M200," + (y + 9) + " l6,-9 6,9 Z M200,161 l6,9 6,-9 Z", paper);
        }
        text(271, x ? (y + 170) / 2 + 7 : 152, x + " m", paper, 21);
        for (const [left, amount, color, title] of [[29, a, teal, "Suda"], [277, b, gold, "Elektrik"]]) {
          rect(left, 223, 214, 12, edge, 3);
          rect(left, 223, 214 * amount / 545, 12, color, 3);
          text(left + 107, 270, title + "  " + fmt(amount) + " kWh", color, 20);
        }
        return "İki şerit de 545 kWh üzerinden ölçeklendi. Elektriğe dönüşmeyen pay " + fmt(a - b) + " kWh.";
      },
      "birlesimlerde-isil-kopru"(x, a, b) {
        text(260, 33, "Yüzey ve birleşim birlikte", paper, 23);
        for (const [y, total, color, name] of [[88, a, gold, "0,20"], [200, b, teal, "0,05"]]) {
          text(36, y - 12, name + " W/(m·K)", color, 20, "start");
          text(484, y - 12, fmt(total) + " W", paper, 23, "end");
          rect(36, y, 448, 32, "#1a3745", 3);
          rect(36, y, 192, 32, muted);
          text(132, y + 23, "120 W", ink, 20);
          // Sağda her bölme 10 m birleşimin getirdiği ek ısı kaybını temsil eder.
          for (let i = 0; i < x / 10; i++) {
            const step = y === 88 ? 64 : 16;
            rect(228 + step * i, y, step, 32, color);
            line(228 + step * i, y, 228 + step * i, y + 32, ink, 2);
          }
          text(484, y + 60, "Ek kayıp  " + fmt(total - 120) + " W", color, 20, "end");
        }
        return x + " m birleşimde gri bölüm iki cephede de 120 W. Her renkli bölme 10 m uzunluğa karşılık geliyor. Toplamlar arasındaki fark " + fmt(a - b) + " W.";
      },
    };
    if (!Object.hasOwn(drawings, slug)) return;
    const figure = canvas.closest("figure");
    const graph = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Tüm ayarları grafikte karşılaştır";
    figure.replaceWith(svg);
    svg.classList.add("cevre-kesit");
    svg.setAttribute("role", "img");
    svg.setAttribute("viewBox", "0 0 520 300");
    svg.setAttribute("aria-label", root.querySelector("h2").textContent);
    const explanation = document.createElement("span");
    explanation.className = "cevre-aciklama";
    graph.append(summary, figure);
    readout.after(graph);
    graph.addEventListener("toggle", () => { if (graph.open) draw(); });
    return (row) => {
      svg.replaceChildren();
      explanation.textContent = drawings[slug](row.x, ...row.values);
      readout.append(explanation);
    };
  }
  const illustrate = illustration(document.body.dataset.page);
  const circleLink = root.querySelector("[data-circle-link]");
  if (circleLink) {
    const angle = new URLSearchParams(location.search).get("aci");
    const index = rows.findIndex(row => String(row.x) === angle);
    if (index >= 0) slider.value = String(index);
  }

  function draw() {
    if (!canvas.clientWidth) return;
    const width = Math.max(1, canvas.clientWidth), height = 225;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    const styles = getComputedStyle(root);
    const ink = styles.getPropertyValue("--text").trim() || "#9aa5b1";
    const palette = [styles.getPropertyValue("--cevre-a").trim(), styles.getPropertyValue("--cevre-b").trim()];
    const all = rows.flatMap(row => row.values);
    const lo = Math.min(0, ...all), hi = Math.max(0, ...all);
    const left = Math.max(47, Math.max(nf.format(lo).length, nf.format(hi).length) * 8 + 6), right = width - 14, top = 12, bottom = height - 27;
    const X = val => left + (val - rows[0].x) / (rows.at(-1).x - rows[0].x) * (right - left);
    const Y = val => top + (hi - val) / (hi - lo || 1) * (bottom - top);
    ctx.font = "12px system-ui"; ctx.fillStyle = ink;
    for (let i = 0; i <= 4; i++) {
      const v = lo + (hi - lo) * i / 4, y = Y(v);
      ctx.globalAlpha = .24; ctx.strokeStyle = ink; ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
      ctx.globalAlpha = 1; ctx.textAlign = "right"; ctx.fillText(nf.format(v), left - 5, y + 4);
    }
    const selected = Number(slider.value);
    ctx.lineWidth = 1; ctx.strokeStyle = ink; ctx.setLineDash([2,4]); ctx.beginPath();
    ctx.moveTo(X(rows[selected].x), top); ctx.lineTo(X(rows[selected].x), bottom); ctx.stroke();
    for (const series of [0,1]) {
      ctx.strokeStyle = palette[series]; ctx.fillStyle = palette[series];
      ctx.lineWidth = 2.2; ctx.setLineDash(series ? [5,4] : []);
      ctx.beginPath();
      rows.forEach((row, i) => i ? ctx.lineTo(X(row.x),Y(row.values[series])) : ctx.moveTo(X(row.x),Y(row.values[series])));
      ctx.stroke(); ctx.setLineDash([]);
      for (let i=0; i<rows.length; i++) {
        const x=X(rows[i].x), y=Y(rows[i].values[series]), r=i===selected?5:2.5;
        ctx.beginPath();
        if (series) ctx.rect(x-r,y-r,2*r,2*r); else ctx.arc(x,y,r,0,Math.PI*2);
        if (series) ctx.stroke(); else ctx.fill();
      }
    }
    ctx.fillStyle = ink; ctx.textAlign = "left"; ctx.fillText(nf.format(rows[0].x),left,bottom+19);
    ctx.textAlign = "right"; ctx.fillText(nf.format(rows.at(-1).x),right,bottom+19);
  }
  function update() {
    const i=Number(slider.value), row=rows[i];
    output.textContent = document.body.dataset.page === "meydanda-golgeli-oturma" ?
      String(row.x).padStart(2, "0") + ".00" : nf.format(row.x) + " " + root.dataset.inputUnit;
    slider.setAttribute("aria-valuetext",output.textContent);
    if (circleLink) {
      circleLink.href = "birim-cember.html?aci=" + row.x + "#labPanel";
      circleLink.textContent = "Birim çemberde yatay izdüşümü gör (" + row.x + "°)";
    }
    const quantity = n => root.dataset.unit === "%" ? "%" + nf.format(n) : nf.format(n) + " " + root.dataset.unit;
    readout.textContent = labels[1] + " " + quantity(row.values[0]) + " · " + labels[2] + " " + quantity(row.values[1]);
    illustrate?.(row);
    rows.forEach((r, k) => { r.node.classList.toggle("cevre-selected", k===i); });
    draw();
  }
  slider.addEventListener("input",update);
  // Tuvalin piksel boyutunu WebKit'in ölçüm döngüsü bittikten sonra ayarla.
  let resizeFrame;
  new ResizeObserver(() => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(draw);
  }).observe(canvas);
  new MutationObserver(draw).observe(document.documentElement, {attributes:true,attributeFilter:["data-theme"]});
  update();
})();
