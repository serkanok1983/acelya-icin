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
    state.rows.forEach(([label,value],j)=>{
      const row=body.insertRow();
      const th=document.createElement("th"); th.scope="row"; th.textContent=(j+1)+". "+label;
      row.append(th);row.insertCell().textContent=fmt(value,config.yunit);
    });
    const comparison = root.querySelector("[data-comparison]");
    if (config.model === "mad" || config.model === "balance" || config.model === "scalebar") {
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
