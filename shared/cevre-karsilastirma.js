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
    const quantity = n => root.dataset.unit === "%" ? "%" + nf.format(n) : nf.format(n) + " " + root.dataset.unit;
    readout.textContent = labels[1] + " " + quantity(row.values[0]) + " · " + labels[2] + " " + quantity(row.values[1]);
    illustrate?.(row);
    rows.forEach((r, k) => { r.node.classList.toggle("cevre-selected", k===i); });
    draw();
  }
  slider.addEventListener("input",update);
  new ResizeObserver(draw).observe(canvas);
  new MutationObserver(draw).observe(document.documentElement, {attributes:true,attributeFilter:["data-theme"]});
  update();
})();
