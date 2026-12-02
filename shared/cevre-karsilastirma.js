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
  function draw() {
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
    output.textContent = nf.format(row.x) + " " + root.dataset.inputUnit;
    slider.setAttribute("aria-valuetext",output.textContent);
    readout.textContent = labels[1] + " " + nf.format(row.values[0]) + " " + root.dataset.unit + " · " + labels[2] + " " + nf.format(row.values[1]) + " " + root.dataset.unit;
    rows.forEach((r, k) => { r.node.classList.toggle("cevre-selected", k===i); });
    draw();
  }
  slider.addEventListener("input",update);
  new ResizeObserver(draw).observe(canvas);
  new MutationObserver(draw).observe(document.documentElement, {attributes:true,attributeFilter:["data-theme"]});
  update();
})();
