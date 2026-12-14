(() => {
  "use strict";
  const root = document.querySelector("[data-olcum-model]");
  if (!root) return;
  const model = window.AcelyaOlcumModelleri[root.dataset.olcumModel];
  const config = JSON.parse(root.querySelector("script[type='application/json']").textContent);
  const control = root.querySelector("input[type=range]");
  const num = new Intl.NumberFormat("tr-TR", {maximumFractionDigits: 4});
  const fmt = (v, unit) => num.format(Math.abs(v) < 1e-10 ? 0 : v) + (unit ? " " + unit : "");
  const states = config.values.map(model);
  const allY = states.flatMap(s => s.rows.map(r => r[1]));
  const lo = Math.min(0, ...allY), hi = Math.max(0, ...allY);
  const minY = config.model === "profile" ? Math.min(...allY) - 10 : lo;
  const maxY = hi > minY ? hi : minY + 1;
  const svg = root.querySelector("[data-plot]");
  const plan = root.querySelector("[data-plan]");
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
    draw(state,x);
  }
  control.addEventListener("input",render);
  root.querySelector("[data-reset]").addEventListener("click",()=>{control.value=config.initial;render();control.focus();});
  render();
})();
