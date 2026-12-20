/* Aynı ölçekte iki hesap. Her ders karşılaştırılacak değerleri ve birimi tanımlar. */
window.AcelyaKarsilastirma = (() => {
  "use strict";
  const format = (number, digits = 3) => new Intl.NumberFormat("tr-TR", { maximumFractionDigits: digits }).format(number === 0 ? 0 : number);
  function mount(model) {
    const config = JSON.parse(document.querySelector("#deney-verisi").textContent);
    const section = document.getElementById("karsilastirma");
    const control = section.querySelector("[name=ayar]");
    const keep = section.querySelector("[data-keep]");
    const note = section.querySelector("[data-status]");
    const currentReading = section.querySelector("[data-setting]");
    const sampleLabel = x => config.options ? config.options[x] : format(x) + (config.unit ? " " + config.unit : "");
    let reference = Number(control.value);
    const draw = () => {
      const current = Number(control.value);
      currentReading.textContent = sampleLabel(current);
      if (control.type === "range") control.setAttribute("aria-valuetext", sampleLabel(current));
      const records = [model(reference), model(current)];
      const bottom = Math.min(0, ...records.flatMap(r => r.values));
      const top = Math.max(0, ...records.flatMap(r => r.values));
      const span = top - bottom || 1;
      section.querySelectorAll(".compare-panel").forEach((panel, i) => {
        const r = records[i];
        panel.querySelector("[data-parameter]").textContent = sampleLabel(i ? current : reference);
        panel.querySelector("output").textContent = r.answer;
        const list = document.createDocumentFragment();
        r.values.forEach((v, j) => {
          const line = document.createElement("div");
          line.className = "compare-line";
          const label = document.createElement("dt");
          label.textContent = r.labels[j];
          const value = document.createElement("dd");
          const track = document.createElement("span");
          track.className = "compare-track";
          track.setAttribute("aria-hidden", "true");
          const fill = document.createElement("i");
          fill.style.left = (Math.min(v, 0) - bottom) / span * 100 + "%";
          fill.style.width = Math.abs(v) / span * 100 + "%";
          const zero = document.createElement("b");
          zero.style.left = -bottom / span * 100 + "%";
          track.append(fill, zero);
          value.append(track, document.createTextNode(format(v, Math.abs(v) > 0 && Math.abs(v) < 0.01 ? 7 : 3)));
          line.append(label, value);
          list.append(line);
        });
        panel.querySelector("dl").replaceChildren(list);
        if (config.curve) drawLorenz(panel.querySelector("canvas"), r.values);
        if (config.diagram) drawExample(panel.querySelector("canvas"), config.diagram, i ? current : reference, r);
      });
    };
    function drawLorenz(canvas, shares) {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (!width || !height) return;
      const scale = Math.min(devicePixelRatio || 1, 2);
      canvas.width = width * scale; canvas.height = height * scale;
      const ctx = canvas.getContext("2d");
      ctx.scale(scale, scale);
      const css = getComputedStyle(section);
      const left = 37, base = height - 27, right = width - 14, head = 13;
      const x = n => left + (right - left) * n / 100;
      const y = n => base - (base - head) * n / 100;
      ctx.strokeStyle = css.getPropertyValue("--text-muted");
      ctx.beginPath(); ctx.moveTo(left,head); ctx.lineTo(left,base); ctx.lineTo(right,base); ctx.stroke();
      ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(left,base); ctx.lineTo(right,head); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = css.getPropertyValue("--accent");
      ctx.lineWidth = 2.8; ctx.beginPath(); ctx.moveTo(left,base);
      shares.forEach((v,i) => ctx.lineTo(x((i+1)*100/shares.length),y(v))); ctx.stroke();
      ctx.fillStyle = css.getPropertyValue("--text"); ctx.font = "12px system-ui";
      ctx.fillText("100", 4, head+4); ctx.fillText("0",left-7,base+15); ctx.fillText("100",right-19,base+15);
    }
    function drawExample(canvas, diagram, x, record) {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      const ctx = canvas.getContext("2d");
      ctx.scale(ratio, ratio);
      const theme = getComputedStyle(section);
      const ink = theme.getPropertyValue("--text").trim();
      const blue = theme.getPropertyValue("--accent").trim();
      const gold = theme.getPropertyValue("--accent-warm").trim();
      function line(ax, ay, bx, by, color, weight = 2) {
        ctx.strokeStyle = color;
        ctx.lineWidth = weight;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
      }
      function disc(cx, cy, r, color) {
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.fill();
      }
      if (diagram === "karisim" || diagram === "metin") {
        if (diagram === "metin") {
          ctx.fillStyle = "white"; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "rgb(" + [x,x,x].join(",") + ")";
          ctx.font = "20px system-ui"; ctx.fillText("Örnek metin", 14, h / 2 + 6);
        } else {
          record.values.forEach((v, i) => {
            ctx.fillStyle = "rgb(" + [v,v,v].join(",") + ")";
            ctx.fillRect(i * w / 2, 0, w / 2, h);
          });
        }
      } else if (diagram === "kafes") {
        const step = Math.min((w - 24) / Math.max(5, x), (h - 30) / 2);
        const left = (w - x * step) / 2, top = (h - 2 * step) / 2;
        ctx.fillStyle = blue; ctx.globalAlpha = .14; ctx.fillRect(left, top, x * step, 2 * step); ctx.globalAlpha = 1;
        ctx.strokeStyle = blue; ctx.strokeRect(left, top, x * step, 2 * step);
        for (let col = 0; col <= x; col++) for (let row = 0; row <= 2; row++) {
          const inside = row === 1 && col > 0 && col < x;
          disc(left + col * step, top + row * step, inside ? 4 : 3, inside ? gold : ink);
        }
      } else if (diagram === "alti-nokta") {
        const radius = Math.min(w, h) * .38;
        const dots = Array.from({ length: 6 }, (_, i) => {
          const angle = Math.PI * i / 3 - Math.PI / 2;
          return [w / 2 + radius * Math.cos(angle), h / 2 + radius * Math.sin(angle)];
        });
        for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) {
          const red = b - a === 1 || b - a === 5 || (b - a === 2 && a < x);
          ctx.setLineDash(red ? [] : [4, 3]);
          line(...dots[a], ...dots[b], red ? "#eb665b" : "#4084dd", red ? 2.7 : 1.7);
        }
        ctx.setLineDash([]);
        for (const dot of dots) disc(...dot, 4, ink);
      } else if (diagram === "kod") {
        const run = ["AAAAAAAAAAAA","AAAABBBBAAAA","AABBAABBAABB","ABABABABABAB"][x];
        const cell = Math.min((w - 8) / run.length, 32);
        ctx.textAlign = "center"; ctx.font = "bold 13px system-ui";
        Array.from(run).forEach((symbol, i) => {
          const left = (w - run.length * cell) / 2 + i * cell;
          ctx.fillStyle = symbol === "A" ? blue : gold;
          ctx.fillRect(left, h / 2 - 14, cell - 1, 28);
          ctx.fillStyle = "#092027"; ctx.fillText(symbol, left + cell / 2, h / 2 + 5);
        });
      }
    }
    control.addEventListener("input", () => { draw(); note.textContent = ""; });
    keep.addEventListener("click", () => {
      reference = Number(control.value); draw();
      note.textContent = sampleLabel(reference) + " karşılaştırma için sabitlendi.";
    });
    // Varsa animasyondaki iki ayarı tek adımda yükle. İkinci ayar değiştirilebilir.
    const pair = section.querySelector("[data-pair]");
    pair?.addEventListener("click", () => {
      const [first, second] = pair.dataset.pair.split(" ").map(Number);
      reference = first;
      control.value = String(second);
      draw();
      note.textContent = "Sabit örnek · " + sampleLabel(first) + " / Seçtiğin örnek · " + sampleLabel(second);
    });
    if (config.curve || config.diagram) {
      let resizeFrame;
      new ResizeObserver(() => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(draw);
      }).observe(section);
      new MutationObserver(draw).observe(document.documentElement, { attributes:true, attributeFilter:["data-theme"] });
    }
    draw();
  }
  return Object.freeze({ format, mount });
})();
