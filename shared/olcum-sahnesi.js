// İki değişkenli ders çizimleri. Her dersin modeli ve açıklaması kendi sayfasında.
(() => {
  "use strict";
  const mint = "#73efda", gold = "#ffd282", blue = "#96c3ff", red = "#ff958e", ink = "#f0f5ff", grid = "#456482";
  const tr = new Intl.NumberFormat("tr-TR", {maximumFractionDigits: 2});
  const fmt = x => tr.format(Math.abs(x) < .005 ? 0 : x).replace("-", "−");
  const pi = Math.PI;
  const points = pairs => pairs.map(([x,y]) => x.toFixed(2) + "," + y.toFixed(2)).join(" ");

  window.AcelyaOlcum = function (id, model) {
    const root = document.getElementById(id);
    const svg = root.querySelector("svg");
    const scene = svg.querySelector("[data-drawing]");
    const inputs = [...root.querySelectorAll("input")];
    const output = root.querySelector("output");
    const play = root.querySelector("button");
    const speed = root.querySelector("select");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const [control] = inputs;
    const min = +control.min, max = +control.max;
    let markup, frame, elapsed, last;
    const pen = {
      mint, gold, blue, red, ink, grid, pi, fmt,
      line(x,y,u,v,c=grid,w=2,dash="") {
        markup += `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash || "none"}" stroke-linecap="round"/>`;
      },
      path(p,c=mint,w=2,fill="none") {
        markup += `<polyline points="${points(p)}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round"/>`;
      },
      dot(x,y,r,c,edge="none",w=1.5) {
        markup += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`;
      },
      box(x,y,w,h,c,r=5) {
        markup += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
      },
      label(x,y,s,c=ink,size=15) {
        markup += `<text x="${x}" y="${y}" fill="${c}" font-size="${size}">${s}</text>`;
      },
      arrow(x,y,u,v,c=gold) {
        const a = Math.atan2(v-y,u-x);
        if (Math.hypot(v-y,u-x) < 2) return;
        pen.line(x,y,u,v,c,3);
        for (const d of [-.49,.49]) pen.line(u,v,u-8*Math.cos(a+d),v-8*Math.sin(a+d),c,3);
      }
    };
    function render() {
      markup = "";
      const values = inputs.map(input => {
        if (input.type === "checkbox") return input.checked;
        const suffix = input.dataset.unit || "";
        const value = input.dataset.values?.split("|")[input.valueAsNumber - +input.min];
        const number = value ?? fmt(input.valueAsNumber);
        const display = suffix.trim() === "%" ? "%" + number : number + suffix;
        input.labels[0].querySelector("b").textContent = display;
        input.setAttribute("aria-valuetext", display);
        return input.valueAsNumber;
      });
      const result = model(pen, ...values);
      // Yalnızca dersin sayısal modelinden üretilen çizim öğeleri.
      scene.innerHTML = markup;
      output.textContent = result;
    }
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      play.textContent = reduce.matches ? "Bir adım ilerle" : play.dataset.action;
      speed.disabled = reduce.matches;
      output.removeAttribute("aria-live");
    }
    function tick(time) {
      elapsed += Math.max(0, time-last) * +speed.value;
      last = time;
      const previous = control.value;
      control.value = min + (max-min) * Math.min(1, elapsed / 5400);
      if (control.value !== previous) render();
      if (elapsed >= 5400) stop();
      else frame = requestAnimationFrame(tick);
    }
    play.addEventListener("click", () => {
      if (frame) return stop();
      if (reduce.matches) {
        control.value = +control.value >= max ? min : +control.value + +control.step;
        render();
        return;
      }
      if (+control.value >= max) control.value = min;
      elapsed = 5400 * (+control.value - min) / (max-min);
      last = performance.now();
      play.textContent = "Duraklat";
      output.setAttribute("aria-live","off");
      render();
      frame = requestAnimationFrame(tick);
    });
    for (const input of inputs) input.addEventListener("input", () => { stop(); render(); });
    root.addEventListener("keydown", event => event.stopPropagation());
    reduce.addEventListener("change", stop);
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
    stop();
    render();
  };
})();
